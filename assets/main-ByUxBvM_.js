import{s as Jr}from"./index-DklmrLH1.js";const za="180",ou=0,bl=1,au=2,ka=1,lu=2,Pn=3,Zn=0,ze=1,Ye=2,Yn=0,Zi=1,xi=2,El=3,Tl=4,cu=5,ui=100,hu=101,uu=102,fu=103,du=104,pu=200,mu=201,gu=202,_u=203,Go=204,Wo=205,vu=206,xu=207,yu=208,Mu=209,Su=210,bu=211,Eu=212,Tu=213,wu=214,Xo=0,qo=1,Yo=2,$i=3,jo=4,Zo=5,Jo=6,Ko=7,Ha=0,Au=1,Ru=2,jn=0,Cu=1,Pu=2,Lu=3,$c=4,Iu=5,Du=6,Uu=7,wl="attached",Nu="detached",Qc=300,Qi=301,ts=302,$o=303,Qo=304,qr=306,Nn=1e3,pi=1001,ta=1002,je=1003,Fu=1004,Zs=1005,Be=1006,Kr=1007,Dn=1008,Ou=1008,xn=1009,th=1010,eh=1011,As=1012,Va=1013,yi=1014,gn=1015,Gs=1016,Ga=1017,Wa=1018,Rs=1020,nh=35902,ih=35899,sh=1021,rh=1022,nn=1023,Cs=1026,Ps=1027,oh=1028,Xa=1029,ah=1030,qa=1031,Ya=1033,wr=33776,Ar=33777,Rr=33778,Cr=33779,ea=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,la=37808,ca=37809,ha=37810,ua=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,_a=37817,va=37818,xa=37819,ya=37820,Ma=37821,Sa=36492,ba=36494,Ea=36495,Ta=36283,wa=36284,Aa=36285,Ra=36286,Bu=3200,zu=3201,ja=0,ku=1,Xn="",Ee="srgb",es="srgb-linear",Dr="linear",se="srgb",wi=7680,Al=519,Hu=512,Vu=513,Gu=514,lh=515,Wu=516,Xu=517,qu=518,Yu=519,Ca=35044,Rl="300 es",_n=2e3,Ur=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cl=1234567;const Ms=Math.PI/180,Ls=180/Math.PI;function un(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Za(i,t){return(i%t+t)%t}function ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function Ju(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function Ku(i,t=1){return t-Math.abs(Za(i,t*2)-t)}function $u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ef(i,t){return i+Math.random()*(t-i)}function nf(i){return i*(.5-Math.random())}function sf(i){i!==void 0&&(Cl=i);let t=Cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rf(i){return i*Ms}function of(i){return i*Ls}function af(i){return(i&i-1)===0&&i!==0}function lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Is={DEG2RAD:Ms,RAD2DEG:Ls,generateUUID:un,clamp:Jt,euclideanModulo:Za,mapLinear:ju,inverseLerp:Zu,lerp:Ss,damp:Ju,pingpong:Ku,smoothstep:$u,smootherstep:Qu,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:lf,floorPowerOfTwo:cf,setQuaternionFromProperEuler:hf,normalize:ne,denormalize:hn};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==m){let g=1-a;const f=l*d+c*p+h*m+u*_,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const I=Math.sqrt(S),C=Math.atan2(I,f*E);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}const x=a*E;if(l=l*g+d*x,c=c*g+p*x,h=h*g+m*x,u=u*g+_*x,g===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new H,Pl=new Ue;class Yt{constructor(t,e,n,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=s[0],g=s[3],f=s[6],E=s[1],S=s[4],x=s[7],I=s[2],C=s[5],M=s[8];return r[0]=o*_+a*E+l*I,r[3]=o*g+a*S+l*C,r[6]=o*f+a*x+l*M,r[1]=c*_+h*E+u*I,r[4]=c*g+h*S+u*C,r[7]=c*f+h*x+u*M,r[2]=d*_+p*E+m*I,r[5]=d*g+p*S+m*C,r[8]=d*f+p*x+m*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new Yt;function ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){const i=Ds("canvas");return i.style.display="block",i}const Ll={};function Us(i){i in Ll||(Ll[i]=!0,console.warn(i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Il=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){const i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Il,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Il,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}const te=df();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=Ds("canvas")),Ai.width=t.width,Ai.height=t.height;const s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class Ja{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(to(s[o].image)):r.push(to(s[o]))}else r=to(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;const eo=new H;class Te extends rs{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=pi,s=pi,r=Be,o=Dn,a=nn,l=xn,c=Te.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=un(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Qc;Te.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(p+1)/2,I=(f+1)/2,C=(h+d)/4,M=(u+_)/4,b=(m+g)/4;return S>x&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=M/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=b/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=M/r,s=b/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Te(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ja(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends _f{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hh extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ks.subVectors(this.max,ls),Ri.subVectors(t.a,ls),Ci.subVectors(t.b,ls),Pi.subVectors(t.c,ls),Fn.subVectors(Ci,Ri),On.subVectors(Pi,Ci),ei.subVectors(Ri,Pi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-ei.z,ei.y,Fn.z,0,-Fn.x,On.z,0,-On.x,ei.z,0,-ei.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-ei.y,ei.x,0];return!no(e,Ri,Ci,Pi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!no(e,Ri,Ci,Pi,Ks))?!1:($s.crossVectors(Fn,On),e=[$s.x,$s.y,$s.z],no(e,Ri,Ci,Pi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bn=[new H,new H,new H,new H,new H,new H,new H,new H],rn=new H,Js=new Si,Ri=new H,Ci=new H,Pi=new H,Fn=new H,On=new H,ei=new H,ls=new H,Ks=new H,$s=new H,ni=new H;function no(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);const a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const xf=new Si,cs=new H,io=new H;class bi{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(io)),this.expandByPoint(cs.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const En=new H,so=new H,Qs=new H,Bn=new H,ro=new H,tr=new H,oo=new H;class Ka{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(so);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Bn.dot(this.direction),l=-Bn.dot(Qs),c=Bn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(so).addScaledVector(Qs,d),p}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){ro.subVectors(e,t),tr.subVectors(n,t),oo.crossVectors(ro,tr);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,t);const l=a*this.direction.dot(tr.crossVectors(Bn,tr));if(l<0)return null;const c=a*this.direction.dot(ro.cross(Bn));if(c<0||l+c>o)return null;const h=-a*Bn.dot(oo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,m,_,g){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,m,_,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,Mf)}lookAt(t,e,n){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),zn.crossVectors(n,Ge),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),zn.crossVectors(n,Ge)),zn.normalize(),er.crossVectors(Ge,zn),s[0]=zn.x,s[4]=er.x,s[8]=Ge.x,s[1]=zn.y,s[5]=er.y,s[9]=Ge.y,s[2]=zn.z,s[6]=er.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],E=n[3],S=n[7],x=n[11],I=n[15],C=s[0],M=s[4],b=s[8],y=s[12],v=s[1],A=s[5],D=s[9],R=s[13],O=s[2],V=s[6],P=s[10],X=s[14],z=s[3],$=s[7],U=s[11],T=s[15];return r[0]=o*C+a*v+l*O+c*z,r[4]=o*M+a*A+l*V+c*$,r[8]=o*b+a*D+l*P+c*U,r[12]=o*y+a*R+l*X+c*T,r[1]=h*C+u*v+d*O+p*z,r[5]=h*M+u*A+d*V+p*$,r[9]=h*b+u*D+d*P+p*U,r[13]=h*y+u*R+d*X+p*T,r[2]=m*C+_*v+g*O+f*z,r[6]=m*M+_*A+g*V+f*$,r[10]=m*b+_*D+g*P+f*U,r[14]=m*y+_*R+g*X+f*T,r[3]=E*C+S*v+x*O+I*z,r[7]=E*M+S*A+x*V+I*$,r[11]=E*b+S*D+x*P+I*U,r[15]=E*y+S*R+x*X+I*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+_*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+g*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],E=u*g*c-_*d*c+_*l*p-a*g*p-u*l*f+a*d*f,S=m*d*c-h*g*c-m*l*p+o*g*p+h*l*f-o*d*f,x=h*_*c-m*u*c+m*a*p-o*_*p-h*a*f+o*u*f,I=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,C=e*E+n*S+s*x+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/C;return t[0]=E*M,t[1]=(_*d*r-u*g*r-_*s*p+n*g*p+u*s*f-n*d*f)*M,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*f+n*l*f)*M,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*M,t[4]=S*M,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*M,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*f-e*l*f)*M,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*M,t[8]=x*M,t[9]=(m*u*r-h*_*r-m*n*p+e*_*p+h*n*f-e*u*f)*M,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*f+e*a*f)*M,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*M,t[12]=I*M,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*M,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*M,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*M,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,_=o*h,g=o*u,f=a*u,E=l*c,S=l*h,x=l*u,I=n.x,C=n.y,M=n.z;return s[0]=(1-(_+f))*I,s[1]=(p+x)*I,s[2]=(m-S)*I,s[3]=0,s[4]=(p-x)*C,s[5]=(1-(d+f))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(m+S)*M,s[9]=(g-E)*M,s[10]=(1-(d+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=_n,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===_n)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ur)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_n,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===_n)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ur)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new H,on=new $t,yf=new H(0,0,0),Mf=new H(1,1,1),zn=new H,er=new H,Ge=new H,Ul=new $t,Nl=new Ue;class sn{constructor(t=0,e=0,n=0,s=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sf=0;const Fl=new H,Ii=new Ue,Tn=new $t,nr=new H,hs=new H,bf=new H,Ef=new Ue,Ol=new H(1,0,0),Bl=new H(0,1,0),zl=new H(0,0,1),kl={type:"added"},Tf={type:"removed"},Di={type:"childadded",child:null},ao={type:"childremoved",child:null};class me extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new H,e=new sn,n=new Ue,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Yt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(hs,nr,this.up):Tn.lookAt(nr,hs,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new H(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new H,wn=new H,lo=new H,An=new H,Ui=new H,Ni=new H,Hl=new H,co=new H,ho=new H,uo=new H,fo=new le,po=new le,mo=new le;class en{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),wn.subVectors(n,e),lo.subVectors(t,e);const o=an.dot(an),a=an.dot(wn),l=an.dot(lo),c=wn.dot(wn),h=wn.dot(lo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),wn.subVectors(t,e),an.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),an.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return en.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),co.subVectors(t,n);const l=Ui.dot(co),c=Ni.dot(co);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);const h=Ui.dot(ho),u=Ni.dot(ho);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);uo.subVectors(t,r);const p=Ui.dot(uo),m=Ni.dot(uo);if(m>=0&&p<=m)return e.copy(r);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ni,a);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Hl.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Hl,a);const f=1/(g+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Za(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=go(o,r,t+1/3),this.g=go(o,r,t),this.b=go(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return te.workingToColorSpace(Ae.copy(this),t),Math.round(Jt(Ae.r*255,0,255))*65536+Math.round(Jt(Ae.g*255,0,255))*256+Math.round(Jt(Ae.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ae.copy(this),e);const n=Ae.r,s=Ae.g,r=Ae.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Ee){te.workingToColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,s=Ae.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(ir);const n=Ss(kn.h,ir.h,e),s=Ss(kn.s,ir.s,e),r=Ss(kn.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Gt;Gt.NAMES=fh;let wf=0;class Kn extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Zi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vn extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new H,sr=new xt;let Af=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ca&&(t.usage=this.usage),t}}class $a extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rf=0;const Ke=new $t,_o=new me,Fi=new H,We=new Si,us=new Si,Se=new H;class de extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?dh:$a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(We.min,us.min),We.expandByPoint(Se),Se.addVectors(We.max,us.max),We.expandByPoint(Se)):(We.expandByPoint(us.min),We.expandByPoint(us.max))}We.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Se.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),Se.add(Fi)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new H,l[b]=new H;const c=new H,h=new H,u=new H,d=new xt,p=new xt,m=new xt,_=new H,g=new H;function f(b,y,v){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,y),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),m.sub(d);const A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(A),a[b].add(_),a[y].add(_),a[v].add(_),l[b].add(g),l[y].add(g),l[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let b=0,y=E.length;b<y;++b){const v=E[b],A=v.start,D=v.count;for(let R=A,O=A+D;R<O;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const S=new H,x=new H,I=new H,C=new H;function M(b){I.fromBufferAttribute(s,b),C.copy(I);const y=a[b];S.copy(y),S.sub(I.multiplyScalar(I.dot(y))).normalize(),x.crossVectors(C,y);const A=x.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,A)}for(let b=0,y=E.length;b<y;++b){const v=E[b],A=v.start,D=v.count;for(let R=A,O=A+D;R<O;R+=3)M(t.getX(R+0)),M(t.getX(R+1)),M(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new $t,ii=new Ka,rr=new bi,Gl=new H,or=new H,ar=new H,lr=new H,vo=new H,cr=new H,Wl=new H,hr=new H;class xe extends me{constructor(t=new de,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(vo.fromBufferAttribute(u,t),o?cr.addScaledVector(vo,h):cr.addScaledVector(vo.sub(e),h))}e.add(cr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(rr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(rr,Gl)===null||ii.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=E,I=S;x<I;x+=3){const C=a.getX(x),M=a.getX(x+1),b=a.getX(x+2);s=ur(this,f,t,n,c,h,u,C,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const E=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=ur(this,o,t,n,c,h,u,E,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=E,I=S;x<I;x+=3){const C=x,M=x+1,b=x+2;s=ur(this,f,t,n,c,h,u,C,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const E=g,S=g+1,x=g+2;s=ur(this,o,t,n,c,h,u,E,S,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Cf(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,or),i.getVertexPosition(l,ar),i.getVertexPosition(c,lr);const h=Cf(i,t,e,n,or,ar,lr,Wl);if(h){const u=new H;en.getBarycoord(Wl,or,ar,lr,u),s&&(h.uv=en.getInterpolatedAttribute(s,a,l,c,u,new xt)),r&&(h.uv1=en.getInterpolatedAttribute(r,a,l,c,u,new xt)),o&&(h.normal=en.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};en.getNormal(or,ar,lr,d.normal),h.face=d,h.barycoord=u}return h}class Ei extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function m(_,g,f,E,S,x,I,C,M,b,y){const v=x/M,A=I/b,D=x/2,R=I/2,O=C/2,V=M+1,P=b+1;let X=0,z=0;const $=new H;for(let U=0;U<P;U++){const T=U*A-R;for(let F=0;F<V;F++){const j=F*v-D;$[_]=j*E,$[g]=T*S,$[f]=O,c.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[f]=C>0?1:-1,h.push($.x,$.y,$.z),u.push(F/M),u.push(1-U/b),X+=1}}for(let U=0;U<b;U++)for(let T=0;T<M;T++){const F=d+T+V*U,j=d+T+V*(U+1),G=d+(T+1)+V*(U+1),W=d+(T+1)+V*U;l.push(F,j,W),l.push(j,G,W),z+=6}a.addGroup(p,z,y),p+=z,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function Pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Lf={clone:ns,merge:De};var If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mh extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new H,Xl=new xt,ql=new xt;class Fe extends mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,ql),e.subVectors(ql,Xl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Bi=1;class Uf extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fe(Oi,Bi,t,e);s.layers=this.layers,this.add(s);const r=new Fe(Oi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new Fe(Oi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new Fe(Oi,Bi,t,e);a.layers=this.layers,this.add(a);const l=new Fe(Oi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gh extends Te{constructor(t=[],e=Qi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nf extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Yn});r.uniforms.tEquirect.value=e;const o=new xe(s,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Be),new Uf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class qn extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ff={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Qa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pa extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Of{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ca,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pe=new H;class Nr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ns extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const fs=new H,ki=new H,Hi=new H,Vi=new xt,ds=new xt,_h=new $t,fr=new H,ps=new H,dr=new H,Yl=new xt,yo=new xt,jl=new xt;class Fr extends me{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new de;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Of(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Nr(n,3,0,!1)),zi.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),_h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Hi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;pr(fr.set(-.5,-.5,0),Hi,o,ki,s,r),pr(ps.set(.5,-.5,0),Hi,o,ki,s,r),pr(dr.set(.5,.5,0),Hi,o,ki,s,r),Yl.set(0,0),yo.set(1,0),jl.set(1,1);let a=t.ray.intersectTriangle(fr,ps,dr,!1,fs);if(a===null&&(pr(ps.set(-.5,.5,0),Hi,o,ki,s,r),yo.set(0,1),a=t.ray.intersectTriangle(fr,dr,ps,!1,fs),a===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:en.getInterpolation(fs,fr,ps,dr,Yl,yo,jl,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ds.x=r*Vi.x-s*Vi.y,ds.y=s*Vi.x+r*Vi.y):ds.copy(Vi),i.copy(t),i.x+=ds.x,i.y+=ds.y,i.applyMatrix4(_h)}const mr=new H,Zl=new H;class Bf extends me{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){mr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(mr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){mr.setFromMatrixPosition(t.matrixWorld),Zl.setFromMatrixPosition(this.matrixWorld);const n=mr.distanceTo(Zl)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}const Jl=new H,Kl=new le,$l=new le,zf=new H,Ql=new $t,gr=new H,Mo=new bi,tc=new $t,So=new Ka;class La extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingBox.expandByPoint(gr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingSphere.expandByPoint(gr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(s),t.ray.intersectsSphere(Mo)!==!1&&(tc.copy(s).invert(),So.copy(t.ray).applyMatrix4(tc),!(this.boundingBox!==null&&So.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,So)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Kl.fromBufferAttribute(s.attributes.skinIndex,t),$l.fromBufferAttribute(s.attributes.skinWeight,t),Jl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=$l.getComponent(r);if(o!==0){const a=Kl.getComponent(r);Ql.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(zf.copy(Jl).applyMatrix4(Ql),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class vh extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ws extends Te{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,h=je,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ec=new $t,kf=new $t;class tl{constructor(t=[],e=[]){this.uuid=un(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new $t;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:kf;ec.multiplyMatrices(a,e[r]),ec.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new tl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ws(e,t,t,nn,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vh),this.bones.push(o),this.boneInverses.push(new $t().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}const bo=new H,Hf=new H,Vf=new Yt;class ci{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=bo.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new bi,Gf=new xt(.5,.5),_r=new H;class el{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],_=r[9],g=r[10],f=r[11],E=r[12],S=r[13],x=r[14],I=r[15];if(s[0].setComponents(c-o,p-h,f-m,I-E).normalize(),s[1].setComponents(c+o,p+h,f+m,I+E).normalize(),s[2].setComponents(c+a,p+u,f+_,I+S).normalize(),s[3].setComponents(c-a,p-u,f-_,I-S).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,p-d,f-g,I-x).normalize();else if(s[4].setComponents(c-l,p-d,f-g,I-x).normalize(),e===_n)s[5].setComponents(c+l,p+d,f+g,I+x).normalize();else if(e===Ur)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);const e=Gf.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xh extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Or=new H,Br=new H,nc=new $t,ms=new Ka,vr=new bi,Eo=new H,ic=new H;class Wf extends me{constructor(t=new de,e=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Or.fromBufferAttribute(e,s-1),Br.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Or.distanceTo(Br);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;nc.copy(s).invert(),ms.copy(t.ray).applyMatrix4(nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const f=h.getX(_),E=h.getX(_+1),S=xr(this,t,ms,l,f,E,_);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(p),f=xr(this,t,ms,l,_,g,m-1);f&&e.push(f)}}else{const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const f=xr(this,t,ms,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=xr(this,t,ms,l,m-1,p,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Or.fromBufferAttribute(a,s),Br.fromBufferAttribute(a,r),e.distanceSqToSegment(Or,Br,Eo,ic)>n)return;Eo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Eo);if(!(c<t.near||c>t.far))return{distance:c,point:ic.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Xs extends Te{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yh extends Te{constructor(t,e,n=yi,s,r,o,a=je,l=je,c,h=Cs,u=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ja(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mh extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class is extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let m=0;const _=[],g=n/2;let f=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function E(){const x=new H,I=new H;let C=0;const M=(e-t)/n;for(let b=0;b<=r;b++){const y=[],v=b/r,A=v*(e-t)+t;for(let D=0;D<=s;D++){const R=D/s,O=R*l+a,V=Math.sin(O),P=Math.cos(O);I.x=A*V,I.y=-v*n+g,I.z=A*P,u.push(I.x,I.y,I.z),x.set(V,M,P).normalize(),d.push(x.x,x.y,x.z),p.push(R,1-v),y.push(m++)}_.push(y)}for(let b=0;b<s;b++)for(let y=0;y<r;y++){const v=_[y][b],A=_[y+1][b],D=_[y+1][b+1],R=_[y][b+1];(t>0||y!==0)&&(h.push(v,A,R),C+=3),(e>0||y!==r-1)&&(h.push(A,D,R),C+=3)}c.addGroup(f,C,0),f+=C}function S(x){const I=m,C=new xt,M=new H;let b=0;const y=x===!0?t:e,v=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*v,0),d.push(0,v,0),p.push(.5,.5),m++;const A=m;for(let D=0;D<=s;D++){const O=D/s*l+a,V=Math.cos(O),P=Math.sin(O);M.x=y*P,M.y=g*v,M.z=y*V,u.push(M.x,M.y,M.z),d.push(0,v,0),C.x=V*.5+.5,C.y=P*.5*v+.5,p.push(C.x,C.y),m++}for(let D=0;D<s;D++){const R=I+D,O=A+D;x===!0?h.push(O,O+1,R):h.push(O+1,O,R),b+=3}c.addGroup(f,b,x===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nl extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const S=new H,x=new H,I=new H;for(let C=0;C<e.length;C+=3)p(e[C+0],S),p(e[C+1],x),p(e[C+2],I),l(S,x,I,E)}function l(E,S,x,I){const C=I+1,M=[];for(let b=0;b<=C;b++){M[b]=[];const y=E.clone().lerp(x,b/C),v=S.clone().lerp(x,b/C),A=C-b;for(let D=0;D<=A;D++)D===0&&b===C?M[b][D]=y:M[b][D]=y.clone().lerp(v,D/A)}for(let b=0;b<C;b++)for(let y=0;y<2*(C-b)-1;y++){const v=Math.floor(y/2);y%2===0?(d(M[b][v+1]),d(M[b+1][v]),d(M[b][v])):(d(M[b][v+1]),d(M[b+1][v+1]),d(M[b+1][v]))}}function c(E){const S=new H;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(E),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const E=new H;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];const x=g(E)/2/Math.PI+.5,I=f(E)/Math.PI+.5;o.push(x,1-I)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){const S=o[E+0],x=o[E+2],I=o[E+4],C=Math.max(S,x,I),M=Math.min(S,x,I);C>.9&&M<.1&&(S<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),I<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,S){const x=E*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function m(){const E=new H,S=new H,x=new H,I=new H,C=new xt,M=new xt,b=new xt;for(let y=0,v=0;y<r.length;y+=9,v+=6){E.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),C.set(o[v+0],o[v+1]),M.set(o[v+2],o[v+3]),b.set(o[v+4],o[v+5]),I.copy(E).add(S).add(x).divideScalar(3);const A=g(I);_(C,v+0,E,A),_(M,v+2,S,A),_(b,v+4,x,A)}}function _(E,S,x,I){I<0&&E.x===1&&(o[S]=E.x-1),x.x===0&&x.z===0&&(o[S]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.vertices,t.indices,t.radius,t.details)}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],o=[],a=new H,l=new $t;for(let p=0;p<=t;p++){const m=p/t;s[p]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class il extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xf extends il{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const yr=new H,To=new sl,wo=new sl,Ao=new sl;class Sh extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),To.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),wo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Ao.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ao.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(To.calc(l),wo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qf(i,t){const e=1-i;return e*e*t}function Yf(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function bs(i,t,e,n){return qf(i,t)+Yf(i,e)+jf(i,n)}function Zf(i,t){const e=1-i;return e*e*e*t}function Jf(i,t){const e=1-i;return 3*e*e*i*t}function Kf(i,t){return 3*(1-i)*i*i*t}function $f(i,t){return i*i*i*t}function Es(i,t,e,n,s){return Zf(i,t)+Jf(i,e)+Kf(i,n)+$f(i,s)}class bh extends Mn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qf extends Mn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eh extends Mn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Mn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Mn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Mn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y),bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ah extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sc(a,l.x,c.x,h.x,u.x),sc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var zr=Object.freeze({__proto__:null,ArcCurve:Xf,CatmullRomCurve3:Sh,CubicBezierCurve:bh,CubicBezierCurve3:Qf,EllipseCurve:il,LineCurve:Eh,LineCurve3:td,QuadraticBezierCurve:Th,QuadraticBezierCurve3:wh,SplineCurve:Ah});class ed extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new zr[s.type]().fromJSON(s))}return this}}class rc extends ed{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Eh(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Th(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new bh(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new il(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rh extends rc{constructor(t){super(t),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new rc().fromJSON(s))}return this}}function nd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ch(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ad(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const p=i[d],m=i[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Fs(r,o,e,a,l,c,0),o}function Ch(i,t,e,n,s){let r;if(s===vd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=oc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=oc(o/n|0,i[o],i[o+1],r);return r&&ss(r,r.next)&&(Bs(r),r=r.next),r}function Mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||ue(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?sd(i,n,s,r):id(i)){t.push(l.i,i.i,c.i),Bs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rd(Mi(i),t),Fs(i,t,e,n,s,r,2)):o===2&&od(i,t,e,n,s,r):Fs(Mi(i),t,e,n,s,r,1);break}}}function id(i){const t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&xs(s,a,r,l,o,c,m.x,m.y)&&ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ue(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),f=Ia(p,m,t,e,n),E=Ia(_,g,t,e,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=f&&x&&x.z<=E;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&xs(a,h,l,u,c,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&xs(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&xs(a,h,l,u,c,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&xs(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function rd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ss(n,s)&&Lh(n,e,e.next,s)&&Os(n,s)&&Os(s,n)&&(t.push(n.i,e.i,s.i),Bs(e),Bs(e.next),e=i=s),e=e.next}while(e!==i);return Mi(e)}function od(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&md(o,a)){let l=Ih(o,a);o=Mi(o,o.next),l=Mi(l,l.next),Fs(o,t,e,n,s,r,0),Fs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ad(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ch(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pd(c))}s.sort(ld);for(let r=0;r<s.length;r++)e=cd(s[r],e);return e}function ld(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cd(i,t){const e=hd(i,t);if(!e)return t;const n=Ih(e,i);return Mi(n,n.next),Mi(e,e.next)}function hd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ss(i,e))return e;do{if(ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ph(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Os(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ud(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ud(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function fd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ia(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dd(s)}function dd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ia(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ph(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ph(i,t,e,n,s,r,o,a)}function md(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gd(i,t)&&(Os(i,t)&&Os(t,i)&&_d(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||ss(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ss(i,t){return i.x===t.x&&i.y===t.y}function Lh(i,t,e,n){const s=Sr(ue(i,t,e)),r=Sr(ue(i,t,n)),o=Sr(ue(e,n,i)),a=Sr(ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||o===0&&Mr(e,i,n)||a===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function gd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Os(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function _d(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ih(i,t){const e=Da(i.i,i.x,i.y),n=Da(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oc(i,t,e,n){const s=Da(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Da(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class xd{static triangulate(t,e,n=2){return nd(t,e,n)}}class Yi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Yi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ac(t),lc(n,t);let o=t.length;e.forEach(ac);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,lc(n,e[l]);const a=xd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ac(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class rl extends de{constructor(t=new Rh([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:yd;let S,x=!1,I,C,M,b;f&&(S=f.getSpacedPoints(h),x=!0,d=!1,I=f.computeFrenetFrames(h,!1),C=new H,M=new H,b=new H),d||(g=0,p=0,m=0,_=0);const y=a.extractPoints(c);let v=y.shape;const A=y.holes;if(!Yi.isClockWise(v)){v=v.reverse();for(let ht=0,ot=A.length;ht<ot;ht++){const at=A[ht];Yi.isClockWise(at)&&(A[ht]=at.reverse())}}function R(ht){const at=10000000000000001e-36;let tt=ht[0];for(let mt=1;mt<=ht.length;mt++){const ft=mt%ht.length,Mt=ht[ft],kt=Mt.x-tt.x,Bt=Mt.y-tt.y,N=kt*kt+Bt*Bt,w=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(tt.x),Math.abs(tt.y)),J=at*w*w;if(N<=J){ht.splice(ft,1),mt--;continue}tt=Mt}}R(v),A.forEach(R);const O=A.length,V=v;for(let ht=0;ht<O;ht++){const ot=A[ht];v=v.concat(ot)}function P(ht,ot,at){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ot,at)}const X=v.length;function z(ht,ot,at){let tt,mt,ft;const Mt=ht.x-ot.x,kt=ht.y-ot.y,Bt=at.x-ht.x,N=at.y-ht.y,w=Mt*Mt+kt*kt,J=Mt*N-kt*Bt;if(Math.abs(J)>Number.EPSILON){const nt=Math.sqrt(w),ut=Math.sqrt(Bt*Bt+N*N),it=ot.x-kt/nt,Ct=ot.y+Mt/nt,yt=at.x-N/ut,Lt=at.y+Bt/ut,Pt=((yt-it)*N-(Lt-Ct)*Bt)/(Mt*N-kt*Bt);tt=it+Mt*Pt-ht.x,mt=Ct+kt*Pt-ht.y;const dt=tt*tt+mt*mt;if(dt<=2)return new xt(tt,mt);ft=Math.sqrt(dt/2)}else{let nt=!1;Mt>Number.EPSILON?Bt>Number.EPSILON&&(nt=!0):Mt<-Number.EPSILON?Bt<-Number.EPSILON&&(nt=!0):Math.sign(kt)===Math.sign(N)&&(nt=!0),nt?(tt=-kt,mt=Mt,ft=Math.sqrt(w)):(tt=Mt,mt=kt,ft=Math.sqrt(w/2))}return new xt(tt/ft,mt/ft)}const $=[];for(let ht=0,ot=V.length,at=ot-1,tt=ht+1;ht<ot;ht++,at++,tt++)at===ot&&(at=0),tt===ot&&(tt=0),$[ht]=z(V[ht],V[at],V[tt]);const U=[];let T,F=$.concat();for(let ht=0,ot=O;ht<ot;ht++){const at=A[ht];T=[];for(let tt=0,mt=at.length,ft=mt-1,Mt=tt+1;tt<mt;tt++,ft++,Mt++)ft===mt&&(ft=0),Mt===mt&&(Mt=0),T[tt]=z(at[tt],at[ft],at[Mt]);U.push(T),F=F.concat(T)}let j;if(g===0)j=Yi.triangulateShape(V,A);else{const ht=[],ot=[];for(let at=0;at<g;at++){const tt=at/g,mt=p*Math.cos(tt*Math.PI/2),ft=m*Math.sin(tt*Math.PI/2)+_;for(let Mt=0,kt=V.length;Mt<kt;Mt++){const Bt=P(V[Mt],$[Mt],ft);rt(Bt.x,Bt.y,-mt),tt===0&&ht.push(Bt)}for(let Mt=0,kt=O;Mt<kt;Mt++){const Bt=A[Mt];T=U[Mt];const N=[];for(let w=0,J=Bt.length;w<J;w++){const nt=P(Bt[w],T[w],ft);rt(nt.x,nt.y,-mt),tt===0&&N.push(nt)}tt===0&&ot.push(N)}}j=Yi.triangulateShape(ht,ot)}const G=j.length,W=m+_;for(let ht=0;ht<X;ht++){const ot=d?P(v[ht],F[ht],W):v[ht];x?(M.copy(I.normals[0]).multiplyScalar(ot.x),C.copy(I.binormals[0]).multiplyScalar(ot.y),b.copy(S[0]).add(M).add(C),rt(b.x,b.y,b.z)):rt(ot.x,ot.y,0)}for(let ht=1;ht<=h;ht++)for(let ot=0;ot<X;ot++){const at=d?P(v[ot],F[ot],W):v[ot];x?(M.copy(I.normals[ht]).multiplyScalar(at.x),C.copy(I.binormals[ht]).multiplyScalar(at.y),b.copy(S[ht]).add(M).add(C),rt(b.x,b.y,b.z)):rt(at.x,at.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){const ot=ht/g,at=p*Math.cos(ot*Math.PI/2),tt=m*Math.sin(ot*Math.PI/2)+_;for(let mt=0,ft=V.length;mt<ft;mt++){const Mt=P(V[mt],$[mt],tt);rt(Mt.x,Mt.y,u+at)}for(let mt=0,ft=A.length;mt<ft;mt++){const Mt=A[mt];T=U[mt];for(let kt=0,Bt=Mt.length;kt<Bt;kt++){const N=P(Mt[kt],T[kt],tt);x?rt(N.x,N.y+S[h-1].y,S[h-1].x+at):rt(N.x,N.y,u+at)}}}k(),K();function k(){const ht=s.length/3;if(d){let ot=0,at=X*ot;for(let tt=0;tt<G;tt++){const mt=j[tt];lt(mt[2]+at,mt[1]+at,mt[0]+at)}ot=h+g*2,at=X*ot;for(let tt=0;tt<G;tt++){const mt=j[tt];lt(mt[0]+at,mt[1]+at,mt[2]+at)}}else{for(let ot=0;ot<G;ot++){const at=j[ot];lt(at[2],at[1],at[0])}for(let ot=0;ot<G;ot++){const at=j[ot];lt(at[0]+X*h,at[1]+X*h,at[2]+X*h)}}n.addGroup(ht,s.length/3-ht,0)}function K(){const ht=s.length/3;let ot=0;st(V,ot),ot+=V.length;for(let at=0,tt=A.length;at<tt;at++){const mt=A[at];st(mt,ot),ot+=mt.length}n.addGroup(ht,s.length/3-ht,1)}function st(ht,ot){let at=ht.length;for(;--at>=0;){const tt=at;let mt=at-1;mt<0&&(mt=ht.length-1);for(let ft=0,Mt=h+g*2;ft<Mt;ft++){const kt=X*ft,Bt=X*(ft+1),N=ot+tt+kt,w=ot+mt+kt,J=ot+mt+Bt,nt=ot+tt+Bt;At(N,w,J,nt)}}}function rt(ht,ot,at){l.push(ht),l.push(ot),l.push(at)}function lt(ht,ot,at){Xt(ht),Xt(ot),Xt(at);const tt=s.length/3,mt=E.generateTopUV(n,s,tt-3,tt-2,tt-1);B(mt[0]),B(mt[1]),B(mt[2])}function At(ht,ot,at,tt){Xt(ht),Xt(ot),Xt(tt),Xt(ot),Xt(at),Xt(tt);const mt=s.length/3,ft=E.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);B(ft[0]),B(ft[1]),B(ft[3]),B(ft[1]),B(ft[2]),B(ft[3])}function Xt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function B(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Md(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zr[s.type]().fromJSON(s)),new rl(n,t.options)}}const yd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-u),new xt(d,1-m),new xt(_,1-f)]:[new xt(a,1-l),new xt(h,1-u),new xt(p,1-m),new xt(g,1-f)]}};function Md(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ol extends nl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class $n extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){const E=f*d-o;for(let S=0;S<c;S++){const x=S*u-r;m.push(x,-E,0),_.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){const S=E+c*f,x=E+c*(f+1),I=E+1+c*(f+1),C=E+1+c*f;p.push(S,x,C),p.push(x,I,C)}this.setIndex(p),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class al extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new H,m=new xt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const f=r+g/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let f=0;f<n;f++){const E=f+g,S=E,x=E+n+1,I=E+n+2,C=E+1;a.push(S,x,C),a.push(x,I,C)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ll extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new H,d=new H,p=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){const E=[],S=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){const C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(C+x,1-S),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){const S=h[f][E+1],x=h[f][E],I=h[f+1][E],C=h[f+1][E+1];(f!==0||o>0)&&p.push(S,x,C),(f!==n-1||l<Math.PI)&&p.push(x,I,C)}this.setIndex(p),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cl extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new H,u=new H,d=new H;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){const _=m/s*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){const _=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,E=(s+1)*p+m;o.push(_,g,E),o.push(g,f,E)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hl extends de{constructor(t=new wh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new xt;let h=new H;const u=[],d=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),E(),f()}function g(S){h=t.getPointAt(S/e,h);const x=o.normals[S],I=o.binormals[S];for(let C=0;C<=s;C++){const M=C/s*Math.PI*2,b=Math.sin(M),y=-Math.cos(M);l.x=y*x.x+b*I.x,l.y=y*x.y+b*I.y,l.z=y*x.z+b*I.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){const I=(s+1)*(S-1)+(x-1),C=(s+1)*S+(x-1),M=(s+1)*S+x,b=(s+1)*(S-1)+x;m.push(I,C,b),m.push(C,M,b)}}function E(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hl(new zr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mi extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fi extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sd extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bd extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ro={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ed{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Td=new Ed;class ul{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi=new WeakMap;class wd extends ul{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ro.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Gi.get(o);u===void 0&&(u=[],Gi.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Ds("img");function l(){h(),e&&e(this);const u=Gi.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}Gi.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ro.remove(`image:${t}`);const d=Gi.get(this)||[];for(let p=0;p<d.length;p++){const m=d[p];m.onError&&m.onError(u)}Gi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ro.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Ad extends ul{constructor(t){super(t)}load(t,e,n,s){const r=new Te,o=new wd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Dh extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Uh extends Dh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Co=new $t,cc=new H,hc=new H;class Rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fl extends mh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cd extends Rd{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zs extends Dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Cd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pd extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function uc(i,t,e,n){const s=Ld(n);switch(e){case sh:return i*t;case oh:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(t,8)/4;case ea:case ia:return Math.max(i,8)*Math.max(t,8)/2;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case ba:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ta:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(i){switch(i){case xn:case th:return{byteLength:1,components:1};case As:case eh:case Gs:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case yi:case Va:case gn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);function Nh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,L0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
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
}`,om=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Dd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Kd,color_fragment:$d,color_pars_fragment:Qd,color_pars_vertex:t0,color_vertex:e0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:T0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:_0,fog_fragment:v0,fog_pars_fragment:x0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:E0,lights_toon_fragment:w0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:L0,lights_fragment_begin:I0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:z0,map_pars_fragment:k0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:j0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:K0,normal_pars_fragment:$0,normal_pars_vertex:Q0,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:op,packing:ap,premultiplied_alpha_fragment:lp,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:_p,skinbase_vertex:vp,skinning_pars_vertex:xp,skinning_vertex:yp,skinnormal_vertex:Mp,specularmap_fragment:Sp,specularmap_pars_fragment:bp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:wp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Pp,worldpos_vertex:Lp,background_vert:Ip,background_frag:Dp,backgroundCube_vert:Up,backgroundCube_frag:Np,cube_vert:Fp,cube_frag:Op,depth_vert:Bp,depth_frag:zp,distanceRGBA_vert:kp,distanceRGBA_frag:Hp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:jp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:Kp,meshnormal_vert:$p,meshnormal_frag:Qp,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:om,points_frag:am,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:um},Et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},mn={basic:{uniforms:De([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:De([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:De([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:De([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:De([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:De([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:De([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:De([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:De([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:De([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:De([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:De([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:De([Et.lights,Et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};mn.physical={uniforms:De([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const br={r:0,b:0,g:0},ri=new sn,fm=new $t;function dm(i,t,e,n,s,r,o){const a=new Gt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const I=m(S);I===null?f(a,l):I&&I.isColor&&(f(I,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,x){const I=m(x);I&&(I.isCubeTexture||I.mapping===qr)?(h===void 0&&(h=new xe(new Ei(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ns(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ri.copy(x.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(ri)),h.material.toneMapped=te.getTransfer(I.colorSpace)!==se,(u!==I||d!==I.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new xe(new $n(2,2),new yn({name:"BackgroundMaterial",uniforms:ns(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(I.colorSpace)!==se,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,d=I.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,x){S.getRGB(br,ph(i)),n.buffers.color.setClear(br.r,br.g,br.b,x,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:_,addToRenderList:g,dispose:E}}function pm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(v,A,D,R,O){let V=!1;const P=u(R,D,A);r!==P&&(r=P,c(r.object)),V=p(v,R,D,O),V&&m(v,R,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(v,A,D,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,A,D){const R=D.wireframe===!0;let O=n[v.id];O===void 0&&(O={},n[v.id]=O);let V=O[A.id];V===void 0&&(V={},O[A.id]=V);let P=V[R];return P===void 0&&(P=d(l()),V[R]=P),P}function d(v){const A=[],D=[],R=[];for(let O=0;O<e;O++)A[O]=0,D[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:R,object:v,attributes:{},index:null}}function p(v,A,D,R){const O=r.attributes,V=A.attributes;let P=0;const X=D.getAttributes();for(const z in X)if(X[z].location>=0){const U=O[z];let T=V[z];if(T===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(T=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(T=v.instanceColor)),U===void 0||U.attribute!==T||T&&U.data!==T.data)return!0;P++}return r.attributesNum!==P||r.index!==R}function m(v,A,D,R){const O={},V=A.attributes;let P=0;const X=D.getAttributes();for(const z in X)if(X[z].location>=0){let U=V[z];U===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(U=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(U=v.instanceColor));const T={};T.attribute=U,U&&U.data&&(T.data=U.data),O[z]=T,P++}r.attributes=O,r.attributesNum=P,r.index=R}function _(){const v=r.newAttributes;for(let A=0,D=v.length;A<D;A++)v[A]=0}function g(v){f(v,0)}function f(v,A){const D=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;D[v]=1,R[v]===0&&(i.enableVertexAttribArray(v),R[v]=1),O[v]!==A&&(i.vertexAttribDivisor(v,A),O[v]=A)}function E(){const v=r.newAttributes,A=r.enabledAttributes;for(let D=0,R=A.length;D<R;D++)A[D]!==v[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function S(v,A,D,R,O,V,P){P===!0?i.vertexAttribIPointer(v,A,D,O,V):i.vertexAttribPointer(v,A,D,R,O,V)}function x(v,A,D,R){_();const O=R.attributes,V=D.getAttributes(),P=A.defaultAttributeValues;for(const X in V){const z=V[X];if(z.location>=0){let $=O[X];if($===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){const U=$.normalized,T=$.itemSize,F=t.get($);if(F===void 0)continue;const j=F.buffer,G=F.type,W=F.bytesPerElement,k=G===i.INT||G===i.UNSIGNED_INT||$.gpuType===Va;if($.isInterleavedBufferAttribute){const K=$.data,st=K.stride,rt=$.offset;if(K.isInstancedInterleavedBuffer){for(let lt=0;lt<z.locationSize;lt++)f(z.location+lt,K.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let lt=0;lt<z.locationSize;lt++)S(z.location+lt,T/z.locationSize,G,U,st*W,(rt+T/z.locationSize*lt)*W,k)}else{if($.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)f(z.location+K,$.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<z.locationSize;K++)g(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,j);for(let K=0;K<z.locationSize;K++)S(z.location+K,T/z.locationSize,G,U,T*W,T/z.locationSize*K*W,k)}}else if(P!==void 0){const U=P[X];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(z.location,U);break;case 3:i.vertexAttrib3fv(z.location,U);break;case 4:i.vertexAttrib4fv(z.location,U);break;default:i.vertexAttrib1fv(z.location,U)}}}}E()}function I(){b();for(const v in n){const A=n[v];for(const D in A){const R=A[D];for(const O in R)h(R[O].object),delete R[O];delete A[D]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const D in A){const R=A[D];for(const O in R)h(R[O].object),delete R[O];delete A[D]}delete n[v.id]}function M(v){for(const A in n){const D=n[A];if(D[v.id]===void 0)continue;const R=D[v.id];for(const O in R)h(R[O].object),delete R[O];delete D[v.id]}}function b(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function mm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==nn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const b=M===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==xn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==gn&&!b)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:I,maxSamples:C}}function _m(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ci,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const E=r?0:n,S=E*4;let x=f.clippingState||null;l.value=x,x=h(m,d,S,p);for(let I=0;I!==S;++I)x[I]=e[I];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const f=p+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=p;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function vm(i){let t=new WeakMap;function e(o,a){return a===$o?o.mapping=Qi:a===Qo&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$o||a===Qo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ji=4,fc=[.125,.215,.35,.446,.526,.582],di=20,Po=new fl,dc=new Gt;let Lo=null,Io=0,Do=0,Uo=!1;const hi=(1+Math.sqrt(5))/2,Wi=1/hi,pc=[new H(-hi,Wi,0),new H(hi,Wi,0),new H(-Wi,0,hi),new H(Wi,0,hi),new H(0,hi,-Wi),new H(0,hi,Wi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],xm=new H;class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=xm}=r;Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Io,Do),this._renderer.xr.enabled=Uo,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Gs,format:nn,colorSpace:es,depthBuffer:!1},s=gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(r)),this._blurMaterial=Mm(r,t,e)}return s}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,s,r){const l=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(dc),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new vn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new xe(new Ei,_);let f=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,f=!0):(_.color.copy(dc),f=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const I=this._cubeSize;Er(s,x*I,S>2?I:0,I,I),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=E}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pc[(s-r-1)%pc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):di;g>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);const f=[];let E=0;for(let M=0;M<di;++M){const b=M/_,y=Math.exp(-b*b/2);f.push(y),M===0?E+=y:M<g&&(E+=2*y)}for(let M=0;M<f.length;M++)f[M]=f[M]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;const x=this._sizeLods[s],I=3*x*(s>S-ji?s-S+ji:0),C=4*(this._cubeSize-x);Er(e,I,C,3*x,2*x),l.setRenderTarget(e),l.render(u,Po)}}function ym(i){const t=[],e=[],n=[];let s=i;const r=i-ji+1+fc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ji?l=fc[o-i+ji-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,f=1,E=new Float32Array(_*m*p),S=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let C=0;C<p;C++){const M=C%3*2/3-1,b=C>2?0:-1,y=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];E.set(y,_*m*C),S.set(d,g*m*C);const v=[C,C,C,C,C,C];x.set(v,f*m*C)}const I=new de;I.setAttribute("position",new ke(E,_)),I.setAttribute("uv",new ke(S,g)),I.setAttribute("faceIndex",new ke(x,f)),t.push(I),s>ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gc(i,t,e){const n=new Jn(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mm(i,t,e){const n=new Float32Array(di),s=new H(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function _c(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function vc(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function Sm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===$o||l===Qo,h=l===Qi||l===ts;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new mc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new mc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,m=u.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let S=0,x=E.length;S<x;S+=3){const I=E[S+0],C=E[S+1],M=E[S+2];d.push(I,C,C,M,M,I)}}else if(m!==void 0){const E=m.array;_=m.version;for(let S=0,x=E.length/3-1;S<x;S+=3){const I=S+0,C=S+1,M=S+2;d.push(I,C,C,M,M,I)}}else return;const g=new(ch(d)?dh:$a)(d,1);g.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Tm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*o,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,m);let f=0;for(let E=0;E<m;E++)f+=p[E]*_[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,t,e){const n=new WeakMap,s=new le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const C=new Float32Array(x*I*4*u),M=new hh(C,x,I,u);M.type=gn,M.needsUpdate=!0;const b=S*4;for(let v=0;v<u;v++){const A=g[v],D=f[v],R=E[v],O=x*I*4*v;for(let V=0;V<A.count;V++){const P=V*b;p===!0&&(s.fromBufferAttribute(A,V),C[O+P+0]=s.x,C[O+P+1]=s.y,C[O+P+2]=s.z,C[O+P+3]=0),m===!0&&(s.fromBufferAttribute(D,V),C[O+P+4]=s.x,C[O+P+5]=s.y,C[O+P+6]=s.z,C[O+P+7]=0),_===!0&&(s.fromBufferAttribute(R,V),C[O+P+8]=s.x,C[O+P+9]=s.y,C[O+P+10]=s.z,C[O+P+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new xt(x,I)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Fh=new Te,xc=new yh(1,1),Oh=new hh,Bh=new vf,zh=new gh,yc=[],Mc=[],Sc=new Float32Array(16),bc=new Float32Array(9),Ec=new Float32Array(4);function os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yc[s];if(r===void 0&&(r=new Float32Array(s),yc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yr(i,t){let e=Mc[t];e===void 0&&(e=new Int32Array(t),Mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function Dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),Me(e,n)}}function Um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),Me(e,n)}}function Nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Sc.set(n),i.uniformMatrix4fv(this.addr,!1,Sc),Me(e,n)}}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function Wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xc.compareFunction=lh,r=xc):r=Fh,e.setTexture2D(t||r,s)}function Xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bh,s)}function qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function Ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oh,s)}function jm(i){switch(i){case 5126:return Cm;case 35664:return Pm;case 35665:return Lm;case 35666:return Im;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(i,t){i.uniform1fv(this.addr,t)}function Jm(i,t){const e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Km(i,t){const e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){const e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function Qm(i,t){const e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tg(i,t){const e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function eg(i,t){const e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ng(i,t){i.uniform1iv(this.addr,t)}function ig(i,t){i.uniform2iv(this.addr,t)}function sg(i,t){i.uniform3iv(this.addr,t)}function rg(i,t){i.uniform4iv(this.addr,t)}function og(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function lg(i,t){i.uniform3uiv(this.addr,t)}function cg(i,t){i.uniform4uiv(this.addr,t)}function hg(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fh,r[o])}function ug(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bh,r[o])}function fg(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zh,r[o])}function dg(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Oh,r[o])}function pg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return $m;case 35674:return Qm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}}class gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}}class _g{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function Tc(i,t){i.seq.push(t),i.map[t.id]=t}function vg(i,t,e){const n=i.name,s=n.length;for(No.lastIndex=0;;){const r=No.exec(n),o=No.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tc(e,c===void 0?new mg(a,i,t):new gg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _g(a),Tc(e,u)),e=u}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);vg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function wc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const xg=37297;let yg=0;function Mg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ac=new Yt;function Sg(i){te._getMatrix(Ac,te.workingColorSpace,i);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(t),a)}else return r}function bg(i,t){const e=Sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,t){let e;switch(t){case Cu:e="Linear";break;case Pu:e="Reinhard";break;case Lu:e="Cineon";break;case $c:e="ACESFilmic";break;case Du:e="AgX";break;case Uu:e="Neutral";break;case Iu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new H;function Tg(){te.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Ag(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function Cc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(i){return i.replace(Cg,Lg)}const Pg=new Map;function Lg(i,t){let e=jt[t];if(e===void 0){const n=Pg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(i){return i.replace(Ig,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ug(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ka?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ng(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Og(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ha:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function Bg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ug(e),c=Ng(e),h=Fg(e),u=Og(e),d=Bg(e),p=wg(e),m=Ag(r),_=s.createProgram();let g,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),f.length>0&&(f+=`
`)):(g=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),f=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?jt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Ua(o),o=Cc(o,e),o=Pc(o,e),a=Ua(a),a=Cc(a,e),a=Pc(a,e),o=Lc(o),a=Lc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=E+g+o,x=E+f+a,I=wc(s,s.VERTEX_SHADER,S),C=wc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,I),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(A){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",R=s.getShaderInfoLog(I)||"",O=s.getShaderInfoLog(C)||"",V=D.trim(),P=R.trim(),X=O.trim();let z=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,C);else{const U=Rc(s,I,"vertex"),T=Rc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+U+`
`+T)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(P===""||X==="")&&($=!1);$&&(A.diagnostics={runnable:z,programLog:V,vertexShader:{log:P,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(I),s.deleteShader(C),b=new Pr(s,_),y=Rg(s,_)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,xg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=C,this}let kg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vg(t),e.set(t,n)),n}}class Vg{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}}function Gg(i,t,e,n,s,r,o){const a=new uh,l=new Hg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,A,D,R){const O=D.fog,V=R.geometry,P=y.isMeshStandardMaterial?D.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),z=X&&X.mapping===qr?X.image.height:null,$=m[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const U=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,T=U!==void 0?U.length:0;let F=0;V.morphAttributes.position!==void 0&&(F=1),V.morphAttributes.normal!==void 0&&(F=2),V.morphAttributes.color!==void 0&&(F=3);let j,G,W,k;if($){const ee=mn[$];j=ee.vertexShader,G=ee.fragmentShader}else j=y.vertexShader,G=y.fragmentShader,l.update(y),W=l.getVertexShaderID(y),k=l.getFragmentShaderID(y);const K=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),rt=R.isInstancedMesh===!0,lt=R.isBatchedMesh===!0,At=!!y.map,Xt=!!y.matcap,B=!!X,ht=!!y.aoMap,ot=!!y.lightMap,at=!!y.bumpMap,tt=!!y.normalMap,mt=!!y.displacementMap,ft=!!y.emissiveMap,Mt=!!y.metalnessMap,kt=!!y.roughnessMap,Bt=y.anisotropy>0,N=y.clearcoat>0,w=y.dispersion>0,J=y.iridescence>0,nt=y.sheen>0,ut=y.transmission>0,it=Bt&&!!y.anisotropyMap,Ct=N&&!!y.clearcoatMap,yt=N&&!!y.clearcoatNormalMap,Lt=N&&!!y.clearcoatRoughnessMap,Pt=J&&!!y.iridescenceMap,dt=J&&!!y.iridescenceThicknessMap,bt=nt&&!!y.sheenColorMap,Ht=nt&&!!y.sheenRoughnessMap,Nt=!!y.specularMap,Tt=!!y.specularColorMap,qt=!!y.specularIntensityMap,q=ut&&!!y.transmissionMap,vt=ut&&!!y.thicknessMap,St=!!y.gradientMap,It=!!y.alphaMap,gt=y.alphaTest>0,ct=!!y.alphaHash,Ut=!!y.extensions;let Wt=jn;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Wt=i.toneMapping);const oe={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:j,fragmentShader:G,defines:y.defines,customVertexShaderID:W,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:lt,batchingColor:lt&&R._colorsTexture!==null,instancing:rt,instancingColor:rt&&R.instanceColor!==null,instancingMorph:rt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:es,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:Xt,envMap:B,envMapMode:B&&X.mapping,envMapCubeUVHeight:z,aoMap:ht,lightMap:ot,bumpMap:at,normalMap:tt,displacementMap:d&&mt,emissiveMap:ft,normalMapObjectSpace:tt&&y.normalMapType===ku,normalMapTangentSpace:tt&&y.normalMapType===ja,metalnessMap:Mt,roughnessMap:kt,anisotropy:Bt,anisotropyMap:it,clearcoat:N,clearcoatMap:Ct,clearcoatNormalMap:yt,clearcoatRoughnessMap:Lt,dispersion:w,iridescence:J,iridescenceMap:Pt,iridescenceThicknessMap:dt,sheen:nt,sheenColorMap:bt,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:Tt,specularIntensityMap:qt,transmission:ut,transmissionMap:q,thicknessMap:vt,gradientMap:St,opaque:y.transparent===!1&&y.blending===Zi&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:gt,alphaHash:ct,combine:y.combine,mapUv:At&&_(y.map.channel),aoMapUv:ht&&_(y.aoMap.channel),lightMapUv:ot&&_(y.lightMap.channel),bumpMapUv:at&&_(y.bumpMap.channel),normalMapUv:tt&&_(y.normalMap.channel),displacementMapUv:mt&&_(y.displacementMap.channel),emissiveMapUv:ft&&_(y.emissiveMap.channel),metalnessMapUv:Mt&&_(y.metalnessMap.channel),roughnessMapUv:kt&&_(y.roughnessMap.channel),anisotropyMapUv:it&&_(y.anisotropyMap.channel),clearcoatMapUv:Ct&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(y.sheenRoughnessMap.channel),specularMapUv:Nt&&_(y.specularMap.channel),specularColorMapUv:Tt&&_(y.specularColorMap.channel),specularIntensityMapUv:qt&&_(y.specularIntensityMap.channel),transmissionMapUv:q&&_(y.transmissionMap.channel),thicknessMapUv:vt&&_(y.thicknessMap.channel),alphaMapUv:It&&_(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(tt||Bt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!V.attributes.uv&&(At||It),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:F,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===se,decodeVideoTextureEmissive:ft&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ut&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&y.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function f(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(E(v,y),S(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function E(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const v=m[y.type];let A;if(v){const D=mn[v];A=Lf.clone(D.uniforms)}else A=y.uniforms;return A}function I(y,v){let A;for(let D=0,R=h.length;D<R;D++){const O=h[D];if(O.cacheKey===v){A=O,++A.usedTimes;break}}return A===void 0&&(A=new zg(i,v,y,r),h.push(A)),A}function C(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function M(y){l.remove(y)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:I,releaseProgram:C,releaseShaderCache:M,programs:h,dispose:b}}function Wg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,m,_,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=g),t++,f}function a(u,d,p,m,_,g){const f=o(u,d,p,m,_,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,_,g){const f=o(u,d,p,m,_,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Xg),n.length>1&&n.sort(d||Dc),s.length>1&&s.sort(d||Dc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Uc,i.set(n,[o])):s>=r.length?(o=new Uc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Gt};break;case"SpotLight":e={position:new H,direction:new H,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){const t=new Yg,e=jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new $t,o=new $t;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,E=0,S=0,x=0,I=0,C=0,M=0;c.sort(Jg);for(let y=0,v=c.length;y<v;y++){const A=c[y],D=A.color,R=A.intensity,O=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*R,u+=D.g*R,d+=D.b*R;else if(A.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(A.sh.coefficients[P],R);M++}else if(A.isDirectionalLight){const P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,z=e.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=A.shadow.matrix,E++}n.directional[p]=P,p++}else if(A.isSpotLight){const P=t.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(D).multiplyScalar(R),P.distance=O,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,n.spot[_]=P;const X=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,X.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=V,x++}_++}else if(A.isRectAreaLight){const P=t.get(A);P.color.copy(D).multiplyScalar(R),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=P,g++}else if(A.isPointLight){const P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){const X=A.shadow,z=e.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=A.shadow.matrix,S++}n.point[m]=P,m++}else if(A.isHemisphereLight){const P=t.get(A);P.skyColor.copy(A.color).multiplyScalar(R),P.groundColor.copy(A.groundColor).multiplyScalar(R),n.hemi[f]=P,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==p||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==g||b.hemiLength!==f||b.numDirectionalShadows!==E||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==I||b.numLightProbes!==M)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=M,b.directionalLength=p,b.pointLength=m,b.spotLength=_,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=E,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=I,b.numLightProbes=M,n.version=Zg++)}function l(c,h){let u=0,d=0,p=0,m=0,_=0;const g=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const S=c[f];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(S.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Nc(i){const t=new Kg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $g(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Nc(i),t.set(s,[a])):r>=o.length?(a=new Nc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`;function e1(i,t,e){let n=new el;const s=new xt,r=new xt,o=new le,a=new Sd({depthPacking:zu}),l=new bd,c={},h=e.maxTextureSize,u={[Zn]:ze,[ze]:Zn,[Ye]:Ye},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Qg,fragmentShader:t1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new de;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let f=this.type;this.render=function(C,M,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Yn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const R=f!==Pn&&this.type===Pn,O=f===Pn&&this.type!==Pn;for(let V=0,P=C.length;V<P;V++){const X=C[V],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||R===!0||O===!0){const T=this.type!==Pn?{minFilter:je,magFilter:je}:{};z.map!==null&&z.map.dispose(),z.map=new Jn(s.x,s.y,T),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const U=z.getViewportCount();for(let T=0;T<U;T++){const F=z.getViewport(T);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),D.viewport(o),z.updateMatrices(X,T),n=z.getFrustum(),x(M,b,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Pn&&E(z,b),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(y,v,A)};function E(C,M){const b=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(M,null,b,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(M,null,b,p,_,null)}function S(C,M,b,y){let v=null;const A=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)v=A;else if(v=b.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const D=v.uuid,R=M.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let V=O[R];V===void 0&&(V=v.clone(),O[R]=V,M.addEventListener("dispose",I)),v=V}if(v.visible=M.visible,v.wireframe=M.wireframe,y===Pn?v.side=M.shadowSide!==null?M.shadowSide:M.side:v.side=M.shadowSide!==null?M.shadowSide:u[M.side],v.alphaMap=M.alphaMap,v.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,v.map=M.map,v.clipShadows=M.clipShadows,v.clippingPlanes=M.clippingPlanes,v.clipIntersection=M.clipIntersection,v.displacementMap=M.displacementMap,v.displacementScale=M.displacementScale,v.displacementBias=M.displacementBias,v.wireframeLinewidth=M.wireframeLinewidth,v.linewidth=M.linewidth,b.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=b}return v}function x(C,M,b,y,v){if(C.visible===!1)return;if(C.layers.test(M.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Pn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);const R=t.update(C),O=C.material;if(Array.isArray(O)){const V=R.groups;for(let P=0,X=V.length;P<X;P++){const z=V[P],$=O[z.materialIndex];if($&&$.visible){const U=S(C,$,y,v);C.onBeforeShadow(i,C,M,b,R,U,z),i.renderBufferDirect(b,null,R,U,C,z),C.onAfterShadow(i,C,M,b,R,U,z)}}}else if(O.visible){const V=S(C,O,y,v);C.onBeforeShadow(i,C,M,b,R,V,null),i.renderBufferDirect(b,null,R,V,C,null),C.onAfterShadow(i,C,M,b,R,V,null)}}const D=C.children;for(let R=0,O=D.length;R<O;R++)x(D[R],M,b,y,v)}function I(C){C.target.removeEventListener("dispose",I);for(const b in c){const y=c[b],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const n1={[Xo]:qo,[Yo]:Jo,[jo]:Ko,[$i]:Zo,[qo]:Xo,[Jo]:Yo,[Ko]:jo,[Zo]:$i};function i1(i,t){function e(){let q=!1;const vt=new le;let St=null;const It=new le(0,0,0,0);return{setMask:function(gt){St!==gt&&!q&&(i.colorMask(gt,gt,gt,gt),St=gt)},setLocked:function(gt){q=gt},setClear:function(gt,ct,Ut,Wt,oe){oe===!0&&(gt*=Wt,ct*=Wt,Ut*=Wt),vt.set(gt,ct,Ut,Wt),It.equals(vt)===!1&&(i.clearColor(gt,ct,Ut,Wt),It.copy(vt))},reset:function(){q=!1,St=null,It.set(-1,0,0,0)}}}function n(){let q=!1,vt=!1,St=null,It=null,gt=null;return{setReversed:function(ct){if(vt!==ct){const Ut=t.get("EXT_clip_control");ct?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),vt=ct;const Wt=gt;gt=null,this.setClear(Wt)}},getReversed:function(){return vt},setTest:function(ct){ct?K(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(ct){St!==ct&&!q&&(i.depthMask(ct),St=ct)},setFunc:function(ct){if(vt&&(ct=n1[ct]),It!==ct){switch(ct){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=ct}},setLocked:function(ct){q=ct},setClear:function(ct){gt!==ct&&(vt&&(ct=1-ct),i.clearDepth(ct),gt=ct)},reset:function(){q=!1,St=null,It=null,gt=null,vt=!1}}}function s(){let q=!1,vt=null,St=null,It=null,gt=null,ct=null,Ut=null,Wt=null,oe=null;return{setTest:function(ee){q||(ee?K(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ee){vt!==ee&&!q&&(i.stencilMask(ee),vt=ee)},setFunc:function(ee,Sn,fn){(St!==ee||It!==Sn||gt!==fn)&&(i.stencilFunc(ee,Sn,fn),St=ee,It=Sn,gt=fn)},setOp:function(ee,Sn,fn){(ct!==ee||Ut!==Sn||Wt!==fn)&&(i.stencilOp(ee,Sn,fn),ct=ee,Ut=Sn,Wt=fn)},setLocked:function(ee){q=ee},setClear:function(ee){oe!==ee&&(i.clearStencil(ee),oe=ee)},reset:function(){q=!1,vt=null,St=null,It=null,gt=null,ct=null,Ut=null,Wt=null,oe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,S=null,x=null,I=null,C=null,M=new Gt(0,0,0),b=0,y=!1,v=null,A=null,D=null,R=null,O=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,X=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=X>=2);let $=null,U={};const T=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),j=new le().fromArray(T),G=new le().fromArray(F);function W(q,vt,St,It){const gt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(q,ct),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<St;Ut++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(vt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ct}const k={};k[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc($i),at(!1),tt(bl),K(i.CULL_FACE),ht(Yn);function K(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function st(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function rt(q,vt){return u[q]!==vt?(i.bindFramebuffer(q,vt),u[q]=vt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function lt(q,vt){let St=p,It=!1;if(q){St=d.get(vt),St===void 0&&(St=[],d.set(vt,St));const gt=q.textures;if(St.length!==gt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ut=gt.length;ct<Ut;ct++)St[ct]=i.COLOR_ATTACHMENT0+ct;St.length=gt.length,It=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,It=!0);It&&i.drawBuffers(St)}function At(q){return m!==q?(i.useProgram(q),m=q,!0):!1}const Xt={[ui]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};Xt[fu]=i.MIN,Xt[du]=i.MAX;const B={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(q,vt,St,It,gt,ct,Ut,Wt,oe,ee){if(q===Yn){_===!0&&(st(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),q!==cu){if(q!==g||ee!==y){if((f!==ui||x!==ui)&&(i.blendEquation(i.FUNC_ADD),f=ui,x=ui),ee)switch(q){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}E=null,S=null,I=null,C=null,M.set(0,0,0),b=0,g=q,y=ee}return}gt=gt||vt,ct=ct||St,Ut=Ut||It,(vt!==f||gt!==x)&&(i.blendEquationSeparate(Xt[vt],Xt[gt]),f=vt,x=gt),(St!==E||It!==S||ct!==I||Ut!==C)&&(i.blendFuncSeparate(B[St],B[It],B[ct],B[Ut]),E=St,S=It,I=ct,C=Ut),(Wt.equals(M)===!1||oe!==b)&&(i.blendColor(Wt.r,Wt.g,Wt.b,oe),M.copy(Wt),b=oe),g=q,y=!1}function ot(q,vt){q.side===Ye?st(i.CULL_FACE):K(i.CULL_FACE);let St=q.side===ze;vt&&(St=!St),at(St),q.blending===Zi&&q.transparent===!1?ht(Yn):ht(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const It=q.stencilWrite;a.setTest(It),It&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ft(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(q){v!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),v=q)}function tt(q){q!==ou?(K(i.CULL_FACE),q!==A&&(q===bl?i.cullFace(i.BACK):q===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),A=q}function mt(q){q!==D&&(P&&i.lineWidth(q),D=q)}function ft(q,vt,St){q?(K(i.POLYGON_OFFSET_FILL),(R!==vt||O!==St)&&(i.polygonOffset(vt,St),R=vt,O=St)):st(i.POLYGON_OFFSET_FILL)}function Mt(q){q?K(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function kt(q){q===void 0&&(q=i.TEXTURE0+V-1),$!==q&&(i.activeTexture(q),$=q)}function Bt(q,vt,St){St===void 0&&($===null?St=i.TEXTURE0+V-1:St=$);let It=U[St];It===void 0&&(It={type:void 0,texture:void 0},U[St]=It),(It.type!==q||It.texture!==vt)&&($!==St&&(i.activeTexture(St),$=St),i.bindTexture(q,vt||k[q]),It.type=q,It.texture=vt)}function N(){const q=U[$];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ut(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(q){j.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function Ht(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function Nt(q,vt){let St=c.get(vt);St===void 0&&(St=new WeakMap,c.set(vt,St));let It=St.get(q);It===void 0&&(It=i.getUniformBlockIndex(vt,q.name),St.set(q,It))}function Tt(q,vt){const It=c.get(vt).get(q);l.get(vt)!==It&&(i.uniformBlockBinding(vt,It,q.__bindingPointIndex),l.set(vt,It))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,U={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,S=null,x=null,I=null,C=null,M=new Gt(0,0,0),b=0,y=!1,v=null,A=null,D=null,R=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:rt,drawBuffers:lt,useProgram:At,setBlending:ht,setMaterial:ot,setFlipSided:at,setCullFace:tt,setLineWidth:mt,setPolygonOffset:ft,setScissorTest:Mt,activeTexture:kt,bindTexture:Bt,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:Pt,texImage3D:dt,updateUBOMapping:Nt,uniformBlockBinding:Tt,texStorage2D:yt,texStorage3D:Lt,texSubImage2D:nt,texSubImage3D:ut,compressedTexSubImage2D:it,compressedTexSubImage3D:Ct,scissor:bt,viewport:Ht,reset:qt}}function s1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,w){return p?new OffscreenCanvas(N,w):Ds("canvas")}function _(N,w,J){let nt=1;const ut=Bt(N);if((ut.width>J||ut.height>J)&&(nt=J/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const it=Math.floor(nt*ut.width),Ct=Math.floor(nt*ut.height);u===void 0&&(u=m(it,Ct));const yt=w?m(it,Ct):u;return yt.width=it,yt.height=Ct,yt.getContext("2d").drawImage(N,0,0,it,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+it+"x"+Ct+")."),yt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,w,J,nt,ut=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let it=w;if(w===i.RED&&(J===i.FLOAT&&(it=i.R32F),J===i.HALF_FLOAT&&(it=i.R16F),J===i.UNSIGNED_BYTE&&(it=i.R8)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.R8UI),J===i.UNSIGNED_SHORT&&(it=i.R16UI),J===i.UNSIGNED_INT&&(it=i.R32UI),J===i.BYTE&&(it=i.R8I),J===i.SHORT&&(it=i.R16I),J===i.INT&&(it=i.R32I)),w===i.RG&&(J===i.FLOAT&&(it=i.RG32F),J===i.HALF_FLOAT&&(it=i.RG16F),J===i.UNSIGNED_BYTE&&(it=i.RG8)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RG8UI),J===i.UNSIGNED_SHORT&&(it=i.RG16UI),J===i.UNSIGNED_INT&&(it=i.RG32UI),J===i.BYTE&&(it=i.RG8I),J===i.SHORT&&(it=i.RG16I),J===i.INT&&(it=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGB8UI),J===i.UNSIGNED_SHORT&&(it=i.RGB16UI),J===i.UNSIGNED_INT&&(it=i.RGB32UI),J===i.BYTE&&(it=i.RGB8I),J===i.SHORT&&(it=i.RGB16I),J===i.INT&&(it=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),J===i.UNSIGNED_INT&&(it=i.RGBA32UI),J===i.BYTE&&(it=i.RGBA8I),J===i.SHORT&&(it=i.RGBA16I),J===i.INT&&(it=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),w===i.RGBA){const Ct=ut?Dr:te.getTransfer(nt);J===i.FLOAT&&(it=i.RGBA32F),J===i.HALF_FLOAT&&(it=i.RGBA16F),J===i.UNSIGNED_BYTE&&(it=Ct===se?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(N,w){let J;return N?w===null||w===yi||w===Rs?J=i.DEPTH24_STENCIL8:w===gn?J=i.DEPTH32F_STENCIL8:w===As&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yi||w===Rs?J=i.DEPTH_COMPONENT24:w===gn?J=i.DEPTH_COMPONENT32F:w===As&&(J=i.DEPTH_COMPONENT16),J}function I(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==je&&N.minFilter!==Be?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function C(N){const w=N.target;w.removeEventListener("dispose",C),b(w),w.isVideoTexture&&h.delete(w)}function M(N){const w=N.target;w.removeEventListener("dispose",M),v(w)}function b(N){const w=n.get(N);if(w.__webglInit===void 0)return;const J=N.source,nt=d.get(J);if(nt){const ut=nt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(N),Object.keys(nt).length===0&&d.delete(J)}n.remove(N)}function y(N){const w=n.get(N);i.deleteTexture(w.__webglTexture);const J=N.source,nt=d.get(J);delete nt[w.__cacheKey],o.memory.textures--}function v(N){const w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ut=0;ut<w.__webglFramebuffer[nt].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[nt][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const J=N.textures;for(let nt=0,ut=J.length;nt<ut;nt++){const it=n.get(J[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(J[nt])}n.remove(N)}let A=0;function D(){A=0}function R(){const N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function O(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function V(N,w){const J=n.get(N);if(N.isVideoTexture&&Mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const nt=N.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,N,w);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function P(N,w){const J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){k(J,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function X(N,w){const J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){k(J,N,w);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function z(N,w){const J=n.get(N);if(N.version>0&&J.__version!==N.version){K(J,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}const $={[Nn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},U={[je]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},T={[Hu]:i.NEVER,[Yu]:i.ALWAYS,[Vu]:i.LESS,[lh]:i.LEQUAL,[Gu]:i.EQUAL,[qu]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function F(N,w){if(w.type===gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Be||w.magFilter===Kr||w.magFilter===Zs||w.magFilter===Dn||w.minFilter===Be||w.minFilter===Kr||w.minFilter===Zs||w.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,$[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,$[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,$[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,U[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,U[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,T[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===je||w.minFilter!==Zs&&w.minFilter!==Dn||w.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(N,w){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",C));const nt=w.source;let ut=d.get(nt);ut===void 0&&(ut={},d.set(nt,ut));const it=O(w);if(it!==N.__cacheKey){ut[it]===void 0&&(ut[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ut[it].usedTimes++;const Ct=ut[N.__cacheKey];Ct!==void 0&&(ut[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&y(w)),N.__cacheKey=it,N.__webglTexture=ut[it].texture}return J}function G(N,w,J){return Math.floor(Math.floor(N/J)/w)}function W(N,w,J,nt){const it=N.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,nt,w.data);else{it.sort((dt,bt)=>dt.start-bt.start);let Ct=0;for(let dt=1;dt<it.length;dt++){const bt=it[Ct],Ht=it[dt],Nt=bt.start+bt.count,Tt=G(Ht.start,w.width,4),qt=G(bt.start,w.width,4);Ht.start<=Nt+1&&Tt===qt&&G(Ht.start+Ht.count-1,w.width,4)===Tt?bt.count=Math.max(bt.count,Ht.start+Ht.count-bt.start):(++Ct,it[Ct]=Ht)}it.length=Ct+1;const yt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let dt=0,bt=it.length;dt<bt;dt++){const Ht=it[dt],Nt=Math.floor(Ht.start/4),Tt=Math.ceil(Ht.count/4),qt=Nt%w.width,q=Math.floor(Nt/w.width),vt=Tt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,qt,q,vt,St,J,nt,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,yt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function k(N,w,J){let nt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=i.TEXTURE_3D);const ut=j(N,w),it=w.source;e.bindTexture(nt,N.__webglTexture,i.TEXTURE0+J);const Ct=n.get(it);if(it.version!==Ct.__version||ut===!0){e.activeTexture(i.TEXTURE0+J);const yt=te.getPrimaries(te.workingColorSpace),Lt=w.colorSpace===Xn?null:te.getPrimaries(w.colorSpace),Pt=w.colorSpace===Xn||yt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let dt=_(w.image,!1,s.maxTextureSize);dt=kt(w,dt);const bt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type);let Nt=S(w.internalFormat,bt,Ht,w.colorSpace,w.isVideoTexture);F(nt,w);let Tt;const qt=w.mipmaps,q=w.isVideoTexture!==!0,vt=Ct.__version===void 0||ut===!0,St=it.dataReady,It=I(w,dt);if(w.isDepthTexture)Nt=x(w.format===Ps,w.type),vt&&(q?e.texStorage2D(i.TEXTURE_2D,1,Nt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,bt,Ht,null));else if(w.isDataTexture)if(qt.length>0){q&&vt&&e.texStorage2D(i.TEXTURE_2D,It,Nt,qt[0].width,qt[0].height);for(let gt=0,ct=qt.length;gt<ct;gt++)Tt=qt[gt],q?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Nt,Tt.width,Tt.height,0,bt,Ht,Tt.data);w.generateMipmaps=!1}else q?(vt&&e.texStorage2D(i.TEXTURE_2D,It,Nt,dt.width,dt.height),St&&W(w,dt,bt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,bt,Ht,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){q&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Nt,qt[0].width,qt[0].height,dt.depth);for(let gt=0,ct=qt.length;gt<ct;gt++)if(Tt=qt[gt],w.format!==nn)if(bt!==null)if(q){if(St)if(w.layerUpdates.size>0){const Ut=uc(Tt.width,Tt.height,w.format,w.type);for(const Wt of w.layerUpdates){const oe=Tt.data.subarray(Wt*Ut/Tt.data.BYTES_PER_ELEMENT,(Wt+1)*Ut/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Wt,Tt.width,Tt.height,1,bt,oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,dt.depth,bt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Nt,Tt.width,Tt.height,dt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,dt.depth,bt,Ht,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Nt,Tt.width,Tt.height,dt.depth,0,bt,Ht,Tt.data)}else{q&&vt&&e.texStorage2D(i.TEXTURE_2D,It,Nt,qt[0].width,qt[0].height);for(let gt=0,ct=qt.length;gt<ct;gt++)Tt=qt[gt],w.format!==nn?bt!==null?q?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Nt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Nt,Tt.width,Tt.height,0,bt,Ht,Tt.data)}else if(w.isDataArrayTexture)if(q){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Nt,dt.width,dt.height,dt.depth),St)if(w.layerUpdates.size>0){const gt=uc(dt.width,dt.height,w.format,w.type);for(const ct of w.layerUpdates){const Ut=dt.data.subarray(ct*gt/dt.data.BYTES_PER_ELEMENT,(ct+1)*gt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,bt,Ht,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,Ht,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,dt.width,dt.height,dt.depth,0,bt,Ht,dt.data);else if(w.isData3DTexture)q?(vt&&e.texStorage3D(i.TEXTURE_3D,It,Nt,dt.width,dt.height,dt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,Ht,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,dt.width,dt.height,dt.depth,0,bt,Ht,dt.data);else if(w.isFramebufferTexture){if(vt)if(q)e.texStorage2D(i.TEXTURE_2D,It,Nt,dt.width,dt.height);else{let gt=dt.width,ct=dt.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Nt,gt,ct,0,bt,Ht,null),gt>>=1,ct>>=1}}else if(qt.length>0){if(q&&vt){const gt=Bt(qt[0]);e.texStorage2D(i.TEXTURE_2D,It,Nt,gt.width,gt.height)}for(let gt=0,ct=qt.length;gt<ct;gt++)Tt=qt[gt],q?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,bt,Ht,Tt):e.texImage2D(i.TEXTURE_2D,gt,Nt,bt,Ht,Tt);w.generateMipmaps=!1}else if(q){if(vt){const gt=Bt(dt);e.texStorage2D(i.TEXTURE_2D,It,Nt,gt.width,gt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ht,dt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,bt,Ht,dt);g(w)&&f(nt),Ct.__version=it.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function K(N,w,J){if(w.image.length!==6)return;const nt=j(N,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);const it=n.get(ut);if(ut.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+J);const Ct=te.getPrimaries(te.workingColorSpace),yt=w.colorSpace===Xn?null:te.getPrimaries(w.colorSpace),Lt=w.colorSpace===Xn||Ct===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let ct=0;ct<6;ct++)!Pt&&!dt?bt[ct]=_(w.image[ct],!0,s.maxCubemapSize):bt[ct]=dt?w.image[ct].image:w.image[ct],bt[ct]=kt(w,bt[ct]);const Ht=bt[0],Nt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),qt=S(w.internalFormat,Nt,Tt,w.colorSpace),q=w.isVideoTexture!==!0,vt=it.__version===void 0||nt===!0,St=ut.dataReady;let It=I(w,Ht);F(i.TEXTURE_CUBE_MAP,w);let gt;if(Pt){q&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,qt,Ht.width,Ht.height);for(let ct=0;ct<6;ct++){gt=bt[ct].mipmaps;for(let Ut=0;Ut<gt.length;Ut++){const Wt=gt[Ut];w.format!==nn?Nt!==null?q?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,0,0,Wt.width,Wt.height,Nt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,qt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,0,0,Wt.width,Wt.height,Nt,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,qt,Wt.width,Wt.height,0,Nt,Tt,Wt.data)}}}else{if(gt=w.mipmaps,q&&vt){gt.length>0&&It++;const ct=Bt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,qt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){q?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,bt[ct].width,bt[ct].height,Nt,Tt,bt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,qt,bt[ct].width,bt[ct].height,0,Nt,Tt,bt[ct].data);for(let Ut=0;Ut<gt.length;Ut++){const oe=gt[Ut].image[ct].image;q?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,0,0,oe.width,oe.height,Nt,Tt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,qt,oe.width,oe.height,0,Nt,Tt,oe.data)}}else{q?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Nt,Tt,bt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,qt,Nt,Tt,bt[ct]);for(let Ut=0;Ut<gt.length;Ut++){const Wt=gt[Ut];q?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,0,0,Nt,Tt,Wt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,qt,Nt,Tt,Wt.image[ct])}}}g(w)&&f(i.TEXTURE_CUBE_MAP),it.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function st(N,w,J,nt,ut,it){const Ct=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),Lt=S(J.internalFormat,Ct,yt,J.colorSpace),Pt=n.get(w),dt=n.get(J);if(dt.__renderTarget=w,!Pt.__hasExternalTextures){const bt=Math.max(1,w.width>>it),Ht=Math.max(1,w.height>>it);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,it,Lt,bt,Ht,w.depth,0,Ct,yt,null):e.texImage2D(ut,it,Lt,bt,Ht,0,Ct,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ut,dt.__webglTexture,0,mt(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ut,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(N,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){const nt=w.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,it=x(w.stencilBuffer,ut),Ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=mt(w);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,it,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,it,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,it,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,N)}else{const nt=w.textures;for(let ut=0;ut<nt.length;ut++){const it=nt[ut],Ct=r.convert(it.format,it.colorSpace),yt=r.convert(it.type),Lt=S(it.internalFormat,Ct,yt,it.colorSpace),Pt=mt(w);J&&ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Lt,w.width,w.height):ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const ut=nt.__webglTexture,it=mt(w);if(w.depthTexture.format===Cs)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(w.depthTexture.format===Ps)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function At(N){const w=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const nt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){const ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=nt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const nt=N.texture.mipmaps;nt&&nt.length>0?lt(w.__webglFramebuffer[0],N):lt(w.__webglFramebuffer,N)}else if(J){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=i.createRenderbuffer(),rt(w.__webglDepthbuffer[nt],N,!1);else{const ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,it)}}else{const nt=N.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rt(w.__webglDepthbuffer,N,!1);else{const ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(N,w,J){const nt=n.get(N);w!==void 0&&st(nt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&At(N)}function B(N){const w=N.texture,J=n.get(N),nt=n.get(w);N.addEventListener("dispose",M);const ut=N.textures,it=N.isWebGLCubeRenderTarget===!0,Ct=ut.length>1;if(Ct||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=w.version,o.memory.textures++),it){J.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[yt]=[];for(let Lt=0;Lt<w.mipmaps.length;Lt++)J.__webglFramebuffer[yt][Lt]=i.createFramebuffer()}else J.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)J.__webglFramebuffer[yt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let yt=0,Lt=ut.length;yt<Lt;yt++){const Pt=n.get(ut[yt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ft(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let yt=0;yt<ut.length;yt++){const Lt=ut[yt];J.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[yt]);const Pt=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),bt=S(Lt.internalFormat,Pt,dt,Lt.colorSpace,N.isXRRenderTarget===!0),Ht=mt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,bt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,J.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),F(i.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)st(J.__webglFramebuffer[yt][Lt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Lt);else st(J.__webglFramebuffer[yt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(w)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let yt=0,Lt=ut.length;yt<Lt;yt++){const Pt=ut[yt],dt=n.get(Pt);let bt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,dt.__webglTexture),F(bt,Pt),st(J.__webglFramebuffer,N,Pt,i.COLOR_ATTACHMENT0+yt,bt,0),g(Pt)&&f(bt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(yt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),F(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)st(J.__webglFramebuffer[Lt],N,w,i.COLOR_ATTACHMENT0,yt,Lt);else st(J.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,yt,0);g(w)&&f(yt),e.unbindTexture()}N.depthBuffer&&At(N)}function ht(N){const w=N.textures;for(let J=0,nt=w.length;J<nt;J++){const ut=w[J];if(g(ut)){const it=E(N),Ct=n.get(ut).__webglTexture;e.bindTexture(it,Ct),f(it),e.unbindTexture()}}}const ot=[],at=[];function tt(N){if(N.samples>0){if(ft(N)===!1){const w=N.textures,J=N.width,nt=N.height;let ut=i.COLOR_BUFFER_BIT;const it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(N),yt=w.length>1;if(yt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Lt=N.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);const dt=n.get(w[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,J,nt,0,0,J,nt,ut,i.NEAREST),l===!0&&(ot.length=0,at.length=0,ot.push(i.COLOR_ATTACHMENT0+Pt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ot.push(it),at.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);const dt=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function mt(N){return Math.min(s.maxSamples,N.samples)}function ft(N){const w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(N){const w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function kt(N,w){const J=N.colorSpace,nt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==es&&J!==Xn&&(te.getTransfer(J)===se?(nt!==nn||ut!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=P,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Xt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ft}function r1(i,t){function e(n,s=Xn){let r;const o=te.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===nn)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===wr||n===Ar||n===Rr||n===Cr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ma)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===ba||n===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===wa||n===Aa||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`;class l1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Mh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yn({vertexShader:o1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c1 extends rs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new l1,f={},E=e.getContextAttributes();let S=null,x=null;const I=[],C=[],M=new xt;let b=null;const y=new Fe;y.viewport=new le;const v=new Fe;v.viewport=new le;const A=[y,v],D=new Pd;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=I[k];return K===void 0&&(K=new xo,I[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=I[k];return K===void 0&&(K=new xo,I[k]=K),K.getGripSpace()},this.getHand=function(k){let K=I[k];return K===void 0&&(K=new xo,I[k]=K),K.getHandSpace()};function V(k){const K=C.indexOf(k.inputSource);if(K===-1)return;const st=I[K];st!==void 0&&(st.update(k.inputSource,k.frame,c||o),st.dispatchEvent({type:k.type,data:k.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",X);for(let k=0;k<I.length;k++){const K=C[k];K!==null&&(C[k]=null,I[k].disconnect(K))}R=null,O=null,g.reset();for(const k in f)delete f[k];t.setRenderTarget(S),p=null,d=null,u=null,s=null,x=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",X),E.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,rt=null,lt=null;E.depth&&(lt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=E.stencil?Ps:Cs,rt=E.stencil?Rs:yi);const At={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Jn(d.textureWidth,d.textureHeight,{format:nn,type:xn,depthTexture:new yh(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const st={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Jn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(k){for(let K=0;K<k.removed.length;K++){const st=k.removed[K],rt=C.indexOf(st);rt>=0&&(C[rt]=null,I[rt].disconnect(st))}for(let K=0;K<k.added.length;K++){const st=k.added[K];let rt=C.indexOf(st);if(rt===-1){for(let At=0;At<I.length;At++)if(At>=C.length){C.push(st),rt=At;break}else if(C[At]===null){C[At]=st,rt=At;break}if(rt===-1)break}const lt=I[rt];lt&&lt.connect(st)}}const z=new H,$=new H;function U(k,K,st){z.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(st.matrixWorld);const rt=z.distanceTo($),lt=K.projectionMatrix.elements,At=st.projectionMatrix.elements,Xt=lt[14]/(lt[10]-1),B=lt[14]/(lt[10]+1),ht=(lt[9]+1)/lt[5],ot=(lt[9]-1)/lt[5],at=(lt[8]-1)/lt[0],tt=(At[8]+1)/At[0],mt=Xt*at,ft=Xt*tt,Mt=rt/(-at+tt),kt=Mt*-at;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(kt),k.translateZ(Mt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),lt[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Bt=Xt+Mt,N=B+Mt,w=mt-kt,J=ft+(rt-kt),nt=ht*B/N*Bt,ut=ot*B/N*Bt;k.projectionMatrix.makePerspective(w,J,nt,ut,Bt,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function T(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,st=k.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(st=g.depthFar)),D.near=v.near=y.near=K,D.far=v.far=y.far=st,(R!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,O=D.far),D.layers.mask=k.layers.mask|6,y.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;const rt=k.parent,lt=D.cameras;T(D,rt);for(let At=0;At<lt.length;At++)T(lt[At],rt);lt.length===2?U(D,y,v):D.projectionMatrix.copy(y.projectionMatrix),F(k,D,rt)};function F(k,K,st){st===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(st.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ls*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(k){return f[k]};let j=null;function G(k,K){if(h=K.getViewerPose(c||o),m=K,h!==null){const st=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let rt=!1;st.length!==D.cameras.length&&(D.cameras.length=0,rt=!0);for(let B=0;B<st.length;B++){const ht=st[B];let ot=null;if(p!==null)ot=p.getViewport(ht);else{const tt=u.getViewSubImage(d,ht);ot=tt.viewport,B===0&&(t.setRenderTargetTextures(x,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(x))}let at=A[B];at===void 0&&(at=new Fe,at.layers.enable(B),at.viewport=new le,A[B]=at),at.matrix.fromArray(ht.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ht.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ot.x,ot.y,ot.width,ot.height),B===0&&(D.matrix.copy(at.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),rt===!0&&D.cameras.push(at)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const B=u.getDepthInformation(st[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<st.length;B++){const ht=st[B].camera;if(ht){let ot=f[ht];ot||(ot=new Mh,f[ht]=ot);const at=u.getCameraImage(ht);ot.sourceTexture=at}}}}for(let st=0;st<I.length;st++){const rt=C[st],lt=I[st];rt!==null&&lt!==void 0&&lt.update(rt,K,c||o)}j&&j(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const W=new Nh;W.setAnimationLoop(G),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}}const oi=new sn,h1=new $t;function u1(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ph(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,E,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const E=t.get(f),S=E.envMap,x=E.envMapRotation;S&&(g.envMap.value=S,oi.copy(x),oi.x*=-1,oi.y*=-1,oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(oi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,E,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const E=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const x=S.program;n.uniformBlockBinding(E,x)}function c(E,S){let x=s[E.id];x===void 0&&(m(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",g));const I=S.program;n.updateUBOMapping(E,I);const C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){const S=u();E.__bindingPointIndex=S;const x=i.createBuffer(),I=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const S=s[E.id],x=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,M=x.length;C<M;C++){const b=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,v=b.length;y<v;y++){const A=b[y];if(p(A,C,y,I)===!0){const D=A.__offset,R=Array.isArray(A.value)?A.value:[A.value];let O=0;for(let V=0;V<R.length;V++){const P=R[V],X=_(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,D+O,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,x,I){const C=E.value,M=S+"_"+x;if(I[M]===void 0)return typeof C=="number"||typeof C=="boolean"?I[M]=C:I[M]=C.clone(),!0;{const b=I[M];if(typeof C=="number"||typeof C=="boolean"){if(b!==C)return I[M]=C,!0}else if(b.equals(C)===!1)return b.copy(C),!0}return!1}function m(E){const S=E.uniforms;let x=0;const I=16;for(let M=0,b=S.length;M<b;M++){const y=Array.isArray(S[M])?S[M]:[S[M]];for(let v=0,A=y.length;v<A;v++){const D=y[v],R=Array.isArray(D.value)?D.value:[D.value];for(let O=0,V=R.length;O<V;O++){const P=R[O],X=_(P),z=x%I,$=z%X.boundary,U=z+$;x+=$,U!==0&&I-U<X.storage&&(x+=I-U),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}const C=x%I;return C>0&&(x+=I-C),E.__size=x,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function g(E){const S=E.target;S.removeEventListener("dispose",g);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class d1{constructor(t={}){const{canvas:e=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let I=!1;this._outputColorSpace=Ee;let C=0,M=0,b=null,y=-1,v=null;const A=new le,D=new le;let R=null;const O=new Gt(0);let V=0,P=e.width,X=e.height,z=1,$=null,U=null;const T=new le(0,0,P,X),F=new le(0,0,P,X);let j=!1;const G=new el;let W=!1,k=!1;const K=new $t,st=new H,rt=new le,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Xt(){return b===null?z:1}let B=n;function ht(L,Y){return e.getContext(L,Y)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){const Y="webgl2";if(B=ht(Y,L),B===null)throw ht(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ot,at,tt,mt,ft,Mt,kt,Bt,N,w,J,nt,ut,it,Ct,yt,Lt,Pt,dt,bt,Ht,Nt,Tt,qt;function q(){ot=new bm(B),ot.init(),Nt=new r1(B,ot),at=new gm(B,ot,t,Nt),tt=new i1(B,ot),at.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),mt=new wm(B),ft=new Wg,Mt=new s1(B,ot,tt,ft,at,Nt,mt),kt=new vm(x),Bt=new Sm(x),N=new Id(B),Tt=new pm(B,N),w=new Em(B,N,mt,Tt),J=new Rm(B,w,N,mt),dt=new Am(B,at,Mt),yt=new _m(ft),nt=new Gg(x,kt,Bt,ot,at,Tt,yt),ut=new u1(x,ft),it=new qg,Ct=new $g(ot),Pt=new dm(x,kt,Bt,tt,J,p,l),Lt=new e1(x,J,at),qt=new f1(B,mt,at,tt),bt=new mm(B,ot,mt),Ht=new Tm(B,ot,mt),mt.programs=nt.programs,x.capabilities=at,x.extensions=ot,x.properties=ft,x.renderLists=it,x.shadowMap=Lt,x.state=tt,x.info=mt}q();const vt=new c1(x,B);this.xr=vt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const L=ot.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ot.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(P,X,!1))},this.getSize=function(L){return L.set(P,X)},this.setSize=function(L,Y,Q=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,X=Y,e.width=Math.floor(L*z),e.height=Math.floor(Y*z),Q===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(P*z,X*z).floor()},this.setDrawingBufferSize=function(L,Y,Q){P=L,X=Y,z=Q,e.width=Math.floor(L*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(T)},this.setViewport=function(L,Y,Q,et){L.isVector4?T.set(L.x,L.y,L.z,L.w):T.set(L,Y,Q,et),tt.viewport(A.copy(T).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(F)},this.setScissor=function(L,Y,Q,et){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,Y,Q,et),tt.scissor(D.copy(F).multiplyScalar(z).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(L){tt.setScissorTest(j=L)},this.setOpaqueSort=function(L){$=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,Q=!0){let et=0;if(L){let Z=!1;if(b!==null){const _t=b.texture.format;Z=_t===Ya||_t===qa||_t===Xa}if(Z){const _t=b.texture.type,wt=_t===xn||_t===yi||_t===As||_t===Rs||_t===Ga||_t===Wa,Dt=Pt.getClearColor(),Rt=Pt.getClearAlpha(),zt=Dt.r,Vt=Dt.g,Ft=Dt.b;wt?(m[0]=zt,m[1]=Vt,m[2]=Ft,m[3]=Rt,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=zt,_[1]=Vt,_[2]=Ft,_[3]=Rt,B.clearBufferiv(B.COLOR,0,_))}else et|=B.COLOR_BUFFER_BIT}Y&&(et|=B.DEPTH_BUFFER_BIT),Q&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Pt.dispose(),it.dispose(),Ct.dispose(),ft.dispose(),kt.dispose(),Bt.dispose(),J.dispose(),Tt.dispose(),qt.dispose(),nt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",fn),vt.removeEventListener("sessionend",_l),Qn.stop()};function St(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const L=mt.autoReset,Y=Lt.enabled,Q=Lt.autoUpdate,et=Lt.needsUpdate,Z=Lt.type;q(),mt.autoReset=L,Lt.enabled=Y,Lt.autoUpdate=Q,Lt.needsUpdate=et,Lt.type=Z}function gt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ct(L){const Y=L.target;Y.removeEventListener("dispose",ct),Ut(Y)}function Ut(L){Wt(L),ft.remove(L)}function Wt(L){const Y=ft.get(L).programs;Y!==void 0&&(Y.forEach(function(Q){nt.releaseProgram(Q)}),L.isShaderMaterial&&nt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,Q,et,Z,_t){Y===null&&(Y=lt);const wt=Z.isMesh&&Z.matrixWorld.determinant()<0,Dt=tu(L,Y,Q,et,Z);tt.setMaterial(et,wt);let Rt=Q.index,zt=1;if(et.wireframe===!0){if(Rt=w.getWireframeAttribute(Q),Rt===void 0)return;zt=2}const Vt=Q.drawRange,Ft=Q.attributes.position;let Kt=Vt.start*zt,ie=(Vt.start+Vt.count)*zt;_t!==null&&(Kt=Math.max(Kt,_t.start*zt),ie=Math.min(ie,(_t.start+_t.count)*zt)),Rt!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,Rt.count)):Ft!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Ft.count));const fe=ie-Kt;if(fe<0||fe===1/0)return;Tt.setup(Z,et,Dt,Q,Rt);let ae,re=bt;if(Rt!==null&&(ae=N.get(Rt),re=Ht,re.setIndex(ae)),Z.isMesh)et.wireframe===!0?(tt.setLineWidth(et.wireframeLinewidth*Xt()),re.setMode(B.LINES)):re.setMode(B.TRIANGLES);else if(Z.isLine){let Ot=et.linewidth;Ot===void 0&&(Ot=1),tt.setLineWidth(Ot*Xt()),Z.isLineSegments?re.setMode(B.LINES):Z.isLineLoop?re.setMode(B.LINE_LOOP):re.setMode(B.LINE_STRIP)}else Z.isPoints?re.setMode(B.POINTS):Z.isSprite&&re.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ot=Z._multiDrawStarts,ce=Z._multiDrawCounts,Qt=Z._multiDrawCount,He=Rt?N.get(Rt).bytesPerElement:1,Ti=ft.get(et).currentProgram.getUniforms();for(let Ve=0;Ve<Qt;Ve++)Ti.setValue(B,"_gl_DrawID",Ve),re.render(Ot[Ve]/He,ce[Ve])}else if(Z.isInstancedMesh)re.renderInstances(Kt,fe,Z.count);else if(Q.isInstancedBufferGeometry){const Ot=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ce=Math.min(Q.instanceCount,Ot);re.renderInstances(Kt,fe,ce)}else re.render(Kt,fe)};function oe(L,Y,Q){L.transparent===!0&&L.side===Ye&&L.forceSinglePass===!1?(L.side=ze,L.needsUpdate=!0,js(L,Y,Q),L.side=Zn,L.needsUpdate=!0,js(L,Y,Q),L.side=Ye):js(L,Y,Q)}this.compile=function(L,Y,Q=null){Q===null&&(Q=L),f=Ct.get(Q),f.init(Y),S.push(f),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),L!==Q&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights();const et=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const _t=Z.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){const Dt=_t[wt];oe(Dt,Q,Z),et.add(Dt)}else oe(_t,Q,Z),et.add(_t)}),f=S.pop(),et},this.compileAsync=function(L,Y,Q=null){const et=this.compile(L,Y,Q);return new Promise(Z=>{function _t(){if(et.forEach(function(wt){ft.get(wt).currentProgram.isReady()&&et.delete(wt)}),et.size===0){Z(L);return}setTimeout(_t,10)}ot.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ee=null;function Sn(L){ee&&ee(L)}function fn(){Qn.stop()}function _l(){Qn.start()}const Qn=new Nh;Qn.setAnimationLoop(Sn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(L){ee=L,vt.setAnimationLoop(L),L===null?Qn.stop():Qn.start()},vt.addEventListener("sessionstart",fn),vt.addEventListener("sessionend",_l),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Y),Y=vt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,Y,b),f=Ct.get(L,S.length),f.init(Y),S.push(f),K.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(K,_n,Y.reversedDepth),k=this.localClippingEnabled,W=yt.init(this.clippingPlanes,k),g=it.get(L,E.length),g.init(),E.push(g),vt.enabled===!0&&vt.isPresenting===!0){const _t=x.xr.getDepthSensingMesh();_t!==null&&jr(_t,Y,-1/0,x.sortObjects)}jr(L,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort($,U),At=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,At&&Pt.addToRenderList(g,L),this.info.render.frame++,W===!0&&yt.beginShadows();const Q=f.state.shadowsArray;Lt.render(Q,L,Y),W===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,Z=g.transmissive;if(f.setupLights(),Y.isArrayCamera){const _t=Y.cameras;if(Z.length>0)for(let wt=0,Dt=_t.length;wt<Dt;wt++){const Rt=_t[wt];xl(et,Z,L,Rt)}At&&Pt.render(L);for(let wt=0,Dt=_t.length;wt<Dt;wt++){const Rt=_t[wt];vl(g,L,Rt,Rt.viewport)}}else Z.length>0&&xl(et,Z,L,Y),At&&Pt.render(L),vl(g,L,Y);b!==null&&M===0&&(Mt.updateMultisampleRenderTarget(b),Mt.updateRenderTargetMipmap(b)),L.isScene===!0&&L.onAfterRender(x,L,Y),Tt.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(f=S[S.length-1],W===!0&&yt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function jr(L,Y,Q,et){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||G.intersectsSprite(L)){et&&rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(K);const wt=J.update(L),Dt=L.material;Dt.visible&&g.push(L,wt,Dt,Q,rt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||G.intersectsObject(L))){const wt=J.update(L),Dt=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),rt.copy(L.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),rt.copy(wt.boundingSphere.center)),rt.applyMatrix4(L.matrixWorld).applyMatrix4(K)),Array.isArray(Dt)){const Rt=wt.groups;for(let zt=0,Vt=Rt.length;zt<Vt;zt++){const Ft=Rt[zt],Kt=Dt[Ft.materialIndex];Kt&&Kt.visible&&g.push(L,wt,Kt,Q,rt.z,Ft)}}else Dt.visible&&g.push(L,wt,Dt,Q,rt.z,null)}}const _t=L.children;for(let wt=0,Dt=_t.length;wt<Dt;wt++)jr(_t[wt],Y,Q,et)}function vl(L,Y,Q,et){const Z=L.opaque,_t=L.transmissive,wt=L.transparent;f.setupLightsView(Q),W===!0&&yt.setGlobalState(x.clippingPlanes,Q),et&&tt.viewport(A.copy(et)),Z.length>0&&Ys(Z,Y,Q),_t.length>0&&Ys(_t,Y,Q),wt.length>0&&Ys(wt,Y,Q),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function xl(L,Y,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[et.id]===void 0&&(f.state.transmissionRenderTarget[et.id]=new Jn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Gs:xn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const _t=f.state.transmissionRenderTarget[et.id],wt=et.viewport||A;_t.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);const Dt=x.getRenderTarget(),Rt=x.getActiveCubeFace(),zt=x.getActiveMipmapLevel();x.setRenderTarget(_t),x.getClearColor(O),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),At&&Pt.render(Q);const Vt=x.toneMapping;x.toneMapping=jn;const Ft=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),f.setupLightsView(et),W===!0&&yt.setGlobalState(x.clippingPlanes,et),Ys(L,Q,et),Mt.updateMultisampleRenderTarget(_t),Mt.updateRenderTargetMipmap(_t),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ie=0,fe=Y.length;ie<fe;ie++){const ae=Y[ie],re=ae.object,Ot=ae.geometry,ce=ae.material,Qt=ae.group;if(ce.side===Ye&&re.layers.test(et.layers)){const He=ce.side;ce.side=ze,ce.needsUpdate=!0,yl(re,Q,et,Ot,ce,Qt),ce.side=He,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(Mt.updateMultisampleRenderTarget(_t),Mt.updateRenderTargetMipmap(_t))}x.setRenderTarget(Dt,Rt,zt),x.setClearColor(O,V),Ft!==void 0&&(et.viewport=Ft),x.toneMapping=Vt}function Ys(L,Y,Q){const et=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,_t=L.length;Z<_t;Z++){const wt=L[Z],Dt=wt.object,Rt=wt.geometry,zt=wt.group;let Vt=wt.material;Vt.allowOverride===!0&&et!==null&&(Vt=et),Dt.layers.test(Q.layers)&&yl(Dt,Y,Q,Rt,Vt,zt)}}function yl(L,Y,Q,et,Z,_t){L.onBeforeRender(x,Y,Q,et,Z,_t),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(x,Y,Q,et,L,_t),Z.transparent===!0&&Z.side===Ye&&Z.forceSinglePass===!1?(Z.side=ze,Z.needsUpdate=!0,x.renderBufferDirect(Q,Y,et,Z,L,_t),Z.side=Zn,Z.needsUpdate=!0,x.renderBufferDirect(Q,Y,et,Z,L,_t),Z.side=Ye):x.renderBufferDirect(Q,Y,et,Z,L,_t),L.onAfterRender(x,Y,Q,et,Z,_t)}function js(L,Y,Q){Y.isScene!==!0&&(Y=lt);const et=ft.get(L),Z=f.state.lights,_t=f.state.shadowsArray,wt=Z.state.version,Dt=nt.getParameters(L,Z.state,_t,Y,Q),Rt=nt.getProgramCacheKey(Dt);let zt=et.programs;et.environment=L.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(L.isMeshStandardMaterial?Bt:kt).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,zt===void 0&&(L.addEventListener("dispose",ct),zt=new Map,et.programs=zt);let Vt=zt.get(Rt);if(Vt!==void 0){if(et.currentProgram===Vt&&et.lightsStateVersion===wt)return Sl(L,Dt),Vt}else Dt.uniforms=nt.getUniforms(L),L.onBeforeCompile(Dt,x),Vt=nt.acquireProgram(Dt,Rt),zt.set(Rt,Vt),et.uniforms=Dt.uniforms;const Ft=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ft.clippingPlanes=yt.uniform),Sl(L,Dt),et.needsLights=nu(L),et.lightsStateVersion=wt,et.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.directionalShadowMap.value=Z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotShadowMap.value=Z.state.spotShadowMap,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMap.value=Z.state.pointShadowMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=Vt,et.uniformsList=null,Vt}function Ml(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Pr.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Sl(L,Y){const Q=ft.get(L);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function tu(L,Y,Q,et,Z){Y.isScene!==!0&&(Y=lt),Mt.resetTextureUnits();const _t=Y.fog,wt=et.isMeshStandardMaterial?Y.environment:null,Dt=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:es,Rt=(et.isMeshStandardMaterial?Bt:kt).get(et.envMap||wt),zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Vt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ft=!!Q.morphAttributes.position,Kt=!!Q.morphAttributes.normal,ie=!!Q.morphAttributes.color;let fe=jn;et.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(fe=x.toneMapping);const ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,re=ae!==void 0?ae.length:0,Ot=ft.get(et),ce=f.state.lights;if(W===!0&&(k===!0||L!==v)){const Ce=L===v&&et.id===y;yt.setState(et,L,Ce)}let Qt=!1;et.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ce.state.version||Ot.outputColorSpace!==Dt||Z.isBatchedMesh&&Ot.batching===!1||!Z.isBatchedMesh&&Ot.batching===!0||Z.isBatchedMesh&&Ot.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ot.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ot.instancing===!1||!Z.isInstancedMesh&&Ot.instancing===!0||Z.isSkinnedMesh&&Ot.skinning===!1||!Z.isSkinnedMesh&&Ot.skinning===!0||Z.isInstancedMesh&&Ot.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ot.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ot.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ot.instancingMorph===!1&&Z.morphTexture!==null||Ot.envMap!==Rt||et.fog===!0&&Ot.fog!==_t||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==yt.numPlanes||Ot.numIntersection!==yt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Ft||Ot.morphNormals!==Kt||Ot.morphColors!==ie||Ot.toneMapping!==fe||Ot.morphTargetsCount!==re)&&(Qt=!0):(Qt=!0,Ot.__version=et.version);let He=Ot.currentProgram;Qt===!0&&(He=js(et,Y,Z));let Ti=!1,Ve=!1,as=!1;const he=He.getUniforms(),Ze=Ot.uniforms;if(tt.useProgram(He.program)&&(Ti=!0,Ve=!0,as=!0),et.id!==y&&(y=et.id,Ve=!0),Ti||v!==L){tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),he.setValue(B,"projectionMatrix",L.projectionMatrix),he.setValue(B,"viewMatrix",L.matrixWorldInverse);const Ne=he.map.cameraPosition;Ne!==void 0&&Ne.setValue(B,st.setFromMatrixPosition(L.matrixWorld)),at.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&he.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,Ve=!0,as=!0)}if(Z.isSkinnedMesh){he.setOptional(B,Z,"bindMatrix"),he.setOptional(B,Z,"bindMatrixInverse");const Ce=Z.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(B,"boneTexture",Ce.boneTexture,Mt))}Z.isBatchedMesh&&(he.setOptional(B,Z,"batchingTexture"),he.setValue(B,"batchingTexture",Z._matricesTexture,Mt),he.setOptional(B,Z,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",Z._indirectTexture,Mt),he.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",Z._colorsTexture,Mt));const Je=Q.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&dt.update(Z,Q,He),(Ve||Ot.receiveShadow!==Z.receiveShadow)&&(Ot.receiveShadow=Z.receiveShadow,he.setValue(B,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ze.envMap.value=Rt,Ze.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(Ze.envMapIntensity.value=Y.environmentIntensity),Ve&&(he.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&eu(Ze,as),_t&&et.fog===!0&&ut.refreshFogUniforms(Ze,_t),ut.refreshMaterialUniforms(Ze,et,z,X,f.state.transmissionRenderTarget[L.id]),Pr.upload(B,Ml(Ot),Ze,Mt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Pr.upload(B,Ml(Ot),Ze,Mt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&he.setValue(B,"center",Z.center),he.setValue(B,"modelViewMatrix",Z.modelViewMatrix),he.setValue(B,"normalMatrix",Z.normalMatrix),he.setValue(B,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Ce=et.uniformsGroups;for(let Ne=0,Zr=Ce.length;Ne<Zr;Ne++){const ti=Ce[Ne];qt.update(ti,He),qt.bind(ti,He)}}return He}function eu(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function nu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(L,Y,Q){const et=ft.get(L);et.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ft.get(L.texture).__webglTexture=Y,ft.get(L.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){const Q=ft.get(L);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};const iu=B.createFramebuffer();this.setRenderTarget=function(L,Y=0,Q=0){b=L,C=Y,M=Q;let et=!0,Z=null,_t=!1,wt=!1;if(L){const Rt=ft.get(L);if(Rt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Rt.__webglFramebuffer===void 0)Mt.setupRenderTarget(L);else if(Rt.__hasExternalTextures)Mt.rebindTextures(L,ft.get(L.texture).__webglTexture,ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ft=L.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&ft.has(Ft)&&(L.width!==Ft.image.width||L.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(L)}}const zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);const Vt=ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Vt[Y])?Z=Vt[Y][Q]:Z=Vt[Y],_t=!0):L.samples>0&&Mt.useMultisampledRTT(L)===!1?Z=ft.get(L).__webglMultisampledFramebuffer:Array.isArray(Vt)?Z=Vt[Q]:Z=Vt,A.copy(L.viewport),D.copy(L.scissor),R=L.scissorTest}else A.copy(T).multiplyScalar(z).floor(),D.copy(F).multiplyScalar(z).floor(),R=j;if(Q!==0&&(Z=iu),tt.bindFramebuffer(B.FRAMEBUFFER,Z)&&et&&tt.drawBuffers(L,Z),tt.viewport(A),tt.scissor(D),tt.setScissorTest(R),_t){const Rt=ft.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Rt.__webglTexture,Q)}else if(wt){const Rt=Y;for(let zt=0;zt<L.textures.length;zt++){const Vt=ft.get(L.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,Q,Rt)}}else if(L!==null&&Q!==0){const Rt=ft.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(L,Y,Q,et,Z,_t,wt,Dt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){tt.bindFramebuffer(B.FRAMEBUFFER,Rt);try{const zt=L.textures[Dt],Vt=zt.format,Ft=zt.type;if(!at.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-et&&Q>=0&&Q<=L.height-Z&&(L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt),B.readPixels(Y,Q,et,Z,Nt.convert(Vt),Nt.convert(Ft),_t))}finally{const zt=b!==null?ft.get(b).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,Q,et,Z,_t,wt,Dt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(Y>=0&&Y<=L.width-et&&Q>=0&&Q<=L.height-Z){tt.bindFramebuffer(B.FRAMEBUFFER,Rt);const zt=L.textures[Dt],Vt=zt.format,Ft=zt.type;if(!at.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt),B.readPixels(Y,Q,et,Z,Nt.convert(Vt),Nt.convert(Ft),0);const ie=b!==null?ft.get(b).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,ie);const fe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ff(B,fe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.deleteBuffer(Kt),B.deleteSync(fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,Q=0){const et=Math.pow(2,-Q),Z=Math.floor(L.image.width*et),_t=Math.floor(L.image.height*et),wt=Y!==null?Y.x:0,Dt=Y!==null?Y.y:0;Mt.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,wt,Dt,Z,_t),tt.unbindTexture()};const su=B.createFramebuffer(),ru=B.createFramebuffer();this.copyTextureToTexture=function(L,Y,Q=null,et=null,Z=0,_t=null){_t===null&&(Z!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Z,Z=0):_t=0);let wt,Dt,Rt,zt,Vt,Ft,Kt,ie,fe;const ae=L.isCompressedTexture?L.mipmaps[_t]:L.image;if(Q!==null)wt=Q.max.x-Q.min.x,Dt=Q.max.y-Q.min.y,Rt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,Vt=Q.min.y,Ft=Q.isBox3?Q.min.z:0;else{const Je=Math.pow(2,-Z);wt=Math.floor(ae.width*Je),Dt=Math.floor(ae.height*Je),L.isDataArrayTexture?Rt=ae.depth:L.isData3DTexture?Rt=Math.floor(ae.depth*Je):Rt=1,zt=0,Vt=0,Ft=0}et!==null?(Kt=et.x,ie=et.y,fe=et.z):(Kt=0,ie=0,fe=0);const re=Nt.convert(Y.format),Ot=Nt.convert(Y.type);let ce;Y.isData3DTexture?(Mt.setTexture3D(Y,0),ce=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Mt.setTexture2DArray(Y,0),ce=B.TEXTURE_2D_ARRAY):(Mt.setTexture2D(Y,0),ce=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const Qt=B.getParameter(B.UNPACK_ROW_LENGTH),He=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ti=B.getParameter(B.UNPACK_SKIP_PIXELS),Ve=B.getParameter(B.UNPACK_SKIP_ROWS),as=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ae.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ft);const he=L.isDataArrayTexture||L.isData3DTexture,Ze=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const Je=ft.get(L),Ce=ft.get(Y),Ne=ft.get(Je.__renderTarget),Zr=ft.get(Ce.__renderTarget);tt.bindFramebuffer(B.READ_FRAMEBUFFER,Ne.__webglFramebuffer),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let ti=0;ti<Rt;ti++)he&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.get(L).__webglTexture,Z,Ft+ti),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.get(Y).__webglTexture,_t,fe+ti)),B.blitFramebuffer(zt,Vt,wt,Dt,Kt,ie,wt,Dt,B.DEPTH_BUFFER_BIT,B.NEAREST);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||ft.has(L)){const Je=ft.get(L),Ce=ft.get(Y);tt.bindFramebuffer(B.READ_FRAMEBUFFER,su),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ru);for(let Ne=0;Ne<Rt;Ne++)he?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,Z,Ft+Ne):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,Z),Ze?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,_t,fe+Ne):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,_t),Z!==0?B.blitFramebuffer(zt,Vt,wt,Dt,Kt,ie,wt,Dt,B.COLOR_BUFFER_BIT,B.NEAREST):Ze?B.copyTexSubImage3D(ce,_t,Kt,ie,fe+Ne,zt,Vt,wt,Dt):B.copyTexSubImage2D(ce,_t,Kt,ie,zt,Vt,wt,Dt);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ze?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(ce,_t,Kt,ie,fe,wt,Dt,Rt,re,Ot,ae.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(ce,_t,Kt,ie,fe,wt,Dt,Rt,re,ae.data):B.texSubImage3D(ce,_t,Kt,ie,fe,wt,Dt,Rt,re,Ot,ae):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,Kt,ie,wt,Dt,re,Ot,ae.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,Kt,ie,ae.width,ae.height,re,ae.data):B.texSubImage2D(B.TEXTURE_2D,_t,Kt,ie,wt,Dt,re,Ot,ae);B.pixelStorei(B.UNPACK_ROW_LENGTH,Qt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,He),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ti),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),B.pixelStorei(B.UNPACK_SKIP_IMAGES,as),_t===0&&Y.generateMipmaps&&B.generateMipmap(ce),tt.unbindTexture()},this.initRenderTarget=function(L){ft.get(L).__webglFramebuffer===void 0&&Mt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Mt.setTextureCube(L,0):L.isData3DTexture?Mt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Mt.setTexture2DArray(L,0):Mt.setTexture2D(L,0),tt.unbindTexture()},this.resetState=function(){C=0,M=0,b=null,tt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}function Xe(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Xi(i){const t=new Xs(i.canvas);return t.colorSpace=Ee,t.wrapS=t.wrapT=Nn,t.anisotropy=4,t}function p1(i,t){const{width:e,height:n}=i.canvas,s=i.getImageData(0,0,e,n).data,r=new Uint8Array(s.length),o=t/76;for(let l=0;l<n;l++){const c=(l-1&n-1)*e*4,h=l*e*4,u=(l+1&n-1)*e*4;for(let d=0;d<e;d++){const p=d*4,m=(d-1&e-1)*4,_=(d+1&e-1)*4,g=s[c+m],f=s[c+_],E=s[u+m],S=s[u+_],x=(g+E+2*s[h+m]-f-S-2*s[h+_])*o,I=(E+S+2*s[u+p]-g-f-2*s[c+p])*o,C=127/Math.sqrt(1+x*x+I*I);r[h+p]=128+x*C,r[h+p+1]=128+I*C,r[h+p+2]=128+C,r[h+p+3]=255}}const a=new Ws(r,e,n);return a.wrapS=a.wrapT=Nn,a.flipY=!0,a.magFilter=Be,a.minFilter=Dn,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}function m1(){let i=484;const t=()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296,e=Xe(1024);for(let M=4;M<=1024;M*=2){const b=Xe(M+2),y=b.createImageData(M+2,M+2),v=Array.from({length:M*M},()=>t()*255);for(let A=0;A<M+2;A++)for(let D=0;D<M+2;D++){const R=(A*(M+2)+D)*4,O=v[A%M*M+D%M];y.data[R]=y.data[R+1]=y.data[R+2]=O,y.data[R+3]=255}b.putImageData(y,0,0),e.globalAlpha=M===4?1:M>=512?.25:.2,e.drawImage(b.canvas,1,1,M,M,0,0,1024,1024)}function n(M,b=1){const y=M.canvas.width,v=M.canvas.height;M.save(),M.globalCompositeOperation="overlay",M.globalAlpha=b,M.drawImage(e.canvas,0,0,y,v),M.globalCompositeOperation="source-over";for(let A=0;A<y*v/128;A++)M.fillStyle=A%3?"#2d2117":"#fff6d1",M.globalAlpha=t()*.26*b,M.fillRect(t()*y,t()*v,1+t()**5*10,1+t()**8*4);M.restore()}function s(M,b,y,v,A,D){for(let R=0;R<D;R++){const O=b+t()*v,V=1+t()**3*12,P=A*t()**2,X=M.createLinearGradient(O,y,O,y+P);X.addColorStop(0,"rgba(42,29,17,"+(.02+t()*.34)+")"),X.addColorStop(1,"rgba(40,29,22,0)"),M.fillStyle=X,M.fillRect(O,y,V,P)}}function r(M,b,y,v,A,D){M.fillStyle=b,M.fillRect(y,v,A,D)}function o(M,b,y,v,A,D){const R=M.createLinearGradient(b,y,b+v,y);D.forEach((O,V)=>R.addColorStop(V/(D.length-1),O)),M.fillStyle=R,M.fillRect(b,y,v+.25,A)}function a(M,b,y,v,A,D){M.font="900 "+A+'px Impact, "Arial Black", sans-serif',M.fillStyle=D,M.fillText(b,y,v)}function l(M,b=0,y=0){const v=Xi(M),A=new mi({map:v,roughness:.83-y*.4,metalness:y,vertexColors:!0});return b&&M.canvas.width>=1024?A.normalMap=p1(M,b):b&&(A.bumpMap=v,A.bumpScale=b),A}function c(M){const b=Xe(1024);if(r(b,M?"#c1bcb1":"#97958e",0,0,1024,1024),M){r(b,"#33545b",0,600,1024,424),r(b,"#d2a357",0,560,1024,22),r(b,"#525150",0,966,1024,58);for(let A=0;A<1024;A+=512)for(let D=0;D<1024;D+=256){r(b,"#524b433e",A,D,512,3),r(b,"#f5f6e973",A,D+3,512,2),r(b,"#524b433e",A,D,3,256),r(b,"#f5f6e95c",A+3,D,2,256),s(b,A,D,512,180,39);for(const R of[A+40,A+472])for(const O of[D+42,D+214])b.beginPath(),b.arc(R,O,6,0,Math.PI*2),b.fillStyle="#20212566",b.fill()}const v=b.createLinearGradient(0,0,0,1024);v.addColorStop(0,"#1f1c176e"),v.addColorStop(.27,"#1f1c1700"),v.addColorStop(.8,"#1f1c1700"),v.addColorStop(1,"#100e0ac4"),b.fillStyle=v,b.fillRect(0,0,1024,1024)}else{for(let v=0;v<2;v++){b.save(),v&&(b.translate(1024,0),b.rotate(Math.PI/2)),r(b,"#29272238",0,0,1024,9),r(b,"#292722c0",0,0,1024,3),r(b,"#f4edd993",0,4,1024,2);for(let A=0;A<150;A++){const D=t()*1024;r(b,"#29272255",D,0,t()*9,t()*11)}for(let A=0;A<3;A++){let D=t()*1024,R=0;b.strokeStyle="#19171480";for(let O=0;O<20;O++)b.lineWidth=(1-O/20)*2.7,b.beginPath(),b.moveTo(D,R),D+=t()*32-16,R+=t()*20-3,b.lineTo(D,R),b.stroke()}b.restore()}for(let v=0;v<680;v++){const A=t()*1024,D=t()*1024;b.strokeStyle=v%2?"#1010141a":"#ffffff30",b.lineWidth=.5+t()*1.8,b.beginPath(),b.moveTo(A,D),b.lineTo(A+t()*85-42,D+t()*160-80),b.stroke()}for(let v=0;v<42;v++){const A=t()*1024,D=t()*1024,R=b.createRadialGradient(A,D,1,A,D,t()*86+4);R.addColorStop(0,"#352c1f35"),R.addColorStop(1,"#25211f00"),b.fillStyle=R,b.fillRect(A-95,D-95,190,190)}}n(b,.87);const y=l(b,M?.13:.086);return M||(y.roughness=.69),y}function h(){const M=Xe(512);for(let b=0;b<512;b+=32){o(M,b,0,32,512,["#5c5b56","#91918b","#b9b9b4","#b9b9b4","#b9b9b4","#82827b","#646361"]);for(const y of[14,491])r(M,"#31261d94",b+13,y,4,4)}return s(M,0,0,512,462,210),n(M),l(M,.17,.19)}function u(){const M=Xe(512);return r(M,"#d6d3d0",0,0,512,512),s(M,0,0,512,160,115),n(M),l(M,.07,.32)}function d(M){const b=Xe(1024,512);r(b,M?"#405c67":"#984c36",0,0,1024,512);for(let v=0;v<25;v++){const A=12+40*v;o(b,A,10,40,492,["#00000009","#00000077","#0000004a","#0000004a","#0000004e","#ffffff48","#00000005","#00000000","#00000000"]),r(b,"#30231569",A+4,10,20,6),r(b,"#ffe0a44d",A+4,496,20,4)}const y="#fffbe8ce";b.save(),b.translate(82,170),b.transform(.94,0,-.18,1,0,0);for(let v=0;v<3;v++)r(b,y,v*31,-81,22,80);a(b,M?"BALTIC":"KOVAN",112,0,103,y),b.restore(),a(b,M?"NORTH  MARITIME  GROUP":"FREIGHT  SERVICES",182,210,22,y),a(b,M?"BTNU  520916  8":"KVNU  740611  3",721,60,27,y),a(b,"22G1",721,92,26,y),r(b,"#ffbe27",857,144,64,59),a(b,"2.6",866,185,29,"#1d1a19");for(let v=0;v<2;v++)s(b,0,0,1024,450,360),b.translate(1024,512),b.rotate(Math.PI);return n(b),l(b,.2,.15)}function p(){const M=Xe(512);for(let b=0;b<512;b+=64){r(M,["#ae8355","#af906a","#b89264","#bf976e"][t()*4|0],0,b,512,64);for(let y=0;y<130;y++)r(M,y%3?"#2512091c":"#fff6d121",t()*512-55,b+t()*64,t()*190,1+t()**5*3);r(M,"#412b1c",0,b,512,3),r(M,"#e7c893",0,b+4,512,2)}return n(M),l(M,.2)}const m=Xe(1024);function _(M,b,y,v){r(m,b,0,M,1024,256),a(m,y,38,M+128+v*.35,v,"#f7efd9")}_(0,"#21383d","08",260),a(m,"TERMINAL",411,110,88,"#ffbf5f"),a(m,"INTERMODAL",412,202,75,"#e8e0ce"),_(256,"#ab441b","OVERHEAD   /   08",99),_(512,"#1d393e","TRANSFER    ››",115),r(m,"#e4a52f",0,768,1024,256),m.fillStyle="#262722";for(let M=-240;M<1024;M+=240)m.beginPath(),m.moveTo(M,1024),m.lineTo(M+120,1024),m.lineTo(M+310,768),m.lineTo(M+190,768),m.fill();n(m,.92);const g=Xe(512);r(g,"#efb946",0,0,512,512),g.globalCompositeOperation="destination-out";for(let M=0;M<11e3;M++){const b=t()**2*258;r(g,"#000000ee",t()*512,t()<.5?b:512-b,1+t()**6*10,1+t()**6*33)}const f=Xe(128);for(let M=0;M<64;M++)f.fillStyle="rgba(13,10,6,"+(.033+M*M*22e-6)+")",f.beginPath(),f.roundRect(M,M,128-2*M,128-2*M,Math.max(1,24-M)),f.fill();const E=Xe(128),S=E.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"#fffce99f"),S.addColorStop(.24,"#fffce934"),S.addColorStop(1,"#fffce900"),E.fillStyle=S,E.fillRect(0,0,128,128);const x=Xe(1024);for(const M of[49,166])for(let b=0;b<104;b++){const y=b*9.8;x.save(),x.translate(y,M+24*Math.sin(3.6*y/1024)),x.globalAlpha=Math.sin(Math.PI*b/104)*(.17+t()*.21);for(let v=0;v<3;v++)r(x,"#201c16",0,v*9,11,8),r(x,"#16120c",1,v*9,6,8);x.restore()}function I(M,b,y,v,A){for(let D=0;D<v;D++){const R=y+t()*1.53-.765,O=M+Math.cos(R)*9,V=b+Math.sin(R)*9;if(O<2||O>1020||V<264||V>505)return;for(let P=1;P>=0;P--)x.strokeStyle=P?"#e1d8cb78":"#2e2b24ca",x.lineWidth=Math.max(.4,A*(1-D/v)),x.beginPath(),x.moveTo(M,b+P*2),x.lineTo(O,V+P*2),x.stroke();t()<.074&&A>1.3&&I(M,b,y+(t()<.5?-1:1)*.85,16,A*.5),M=O,b=V}}I(473,374,0,68,3.42),I(473,374,Math.PI,68,3.42);for(let M=0;M<375;M++){const b=512+(t()+t()-1)*396,y=640+(t()+t()-1)*89;x.fillStyle=M<300?"#1b171011":"#261e128c",x.beginPath(),x.ellipse(b,y,M<300?12+t()*64:t()*5,1+t()*(M<300?21:2),t()*.28,0,Math.PI*2),x.fill()}a(x,"08  /  TRANSFER",36,936,112,"#fbf5dad6"),x.globalCompositeOperation="destination-out";for(let M=0;M<15e3;M++)r(x,"#000000b2",t()*1024,t()*1024,t()*8+1,t()*2+1);const C=Xe(512);r(C,"#c4cdc6",0,0,512,512),n(C,.87);for(let M=0;M<4;M++)s(C,0,M*128,512,80,99),r(C,"#746f6561",0,M*128,512,5),r(C,"#574d3e23",0,M*128+122,512,6);return{wall:c(!0),ground:c(!1),sheet:h(),steel:u(),cargo:[d(!1),d(!0)],wood:p(),sign:l(m),lightMap:Xi(E),line:new fi({map:Xi(g),alphaTest:.45,vertexColors:!0}),ao:new vn({map:Xi(f),depthWrite:!1,transparent:!0,opacity:.8}),wear:new fi({map:Xi(x),depthWrite:!1,transparent:!0}),bright:new vn({vertexColors:!0}),glass:new vn({map:Xi(C),vertexColors:!0,side:Ye})}}function kh(i){const t=new Map,e=new Ei,n=new $n,s=new Map,r=new Gt,o=new Ue,a=new sn,l=new H,c=new H,h=new H(0,1,0);function u(E,S,x,I,C,M,b,y,v,A,D,R=0){t.has(S)||t.set(S,{pos:[],norm:[],uv:[],color:[],idx:[]});const{pos:O,norm:V,uv:P,color:X,idx:z}=t.get(S),$=O.length/3,U=E.attributes;r.set(x);const T=U.position.count;for(let F=0;F<T;F++){l.set(U.position.getX(F)*b,U.position.getY(F)*y,U.position.getZ(F)*v).applyQuaternion(o),c.set(U.normal.getX(F),U.normal.getY(F),U.normal.getZ(F)).applyQuaternion(o),O.push(l.x+I,l.y+C,l.z+M),V.push(c.x,c.y,c.z),P.push(U.uv.getX(F)*A,U.uv.getY(F)*D+R);const j=S.type==="MeshStandardMaterial"?(.66+.34*Math.min(1,Math.max(0,(l.y+C)/1.1)))*(.9+c.y*.1):1;X.push(r.r*j,r.g*j,r.b*j)}for(let F=0;F<E.index.count;F++)z.push($+E.index.getX(F))}function d(E,S,x,I,C,M,b,y,v=0,A=1,D=1,R=0,O=0){o.setFromEuler(a.set(O,v,R,"YXZ")),u(e,E,S,x,I,C,M,b,y,A,D)}function p(E,S,x,I,C,M,b,y=0,v=1,A=1,D=0,R=0,O=0){o.setFromEuler(a.set(R,y,O,"YXZ")),u(n,E,S,x,I,C,M,b,1,v,A,D)}function m(E,S,x,I,C,M,b){l.set(C[0]-I[0],C[1]-I[1],C[2]-I[2]);const y=l.length();o.setFromUnitVectors(h,l.normalize()),u(E,S,x,(I[0]+C[0])/2,(I[1]+C[1])/2,(I[2]+C[2])/2,M,y,b,1,Math.max(1,y/4))}function _(E,S,x,I,C,M=C){m(e,E,S,x,I,C,M)}function g(E,S,x,I,C,M=10){s.has(M)||s.set(M,new is(1,1,1,M)),m(s.get(M),E,S,x,I,C,C)}function f(){for(const[E,S]of t){const x=new de;x.setAttribute("position",new Zt(S.pos,3)),x.setAttribute("normal",new Zt(S.norm,3)),x.setAttribute("uv",new Zt(S.uv,2)),x.setAttribute("color",new Zt(S.color,3)),x.setIndex(S.idx);const I=new xe(x,E);I.castShadow=E.type==="MeshStandardMaterial",I.receiveShadow=E.type!=="MeshBasicMaterial",I.matrixAutoUpdate=!1,I.name="Terminal 08 / static",i.add(I)}t.clear()}return{box:d,face:p,tube:g,bar:_,flush:f}}const g1=""+new URL("concrete_floor_worn_001_diff-BBLiOlyM.jpg",import.meta.url).href,_1=""+new URL("concrete_floor_worn_001_nor_gl-CXvJtMJ2.jpg",import.meta.url).href,v1=""+new URL("concrete_floor_worn_001_rough-BYlVzqU9.jpg",import.meta.url).href,x1=""+new URL("concrete_wall_007_diff-ByYU_6U_.jpg",import.meta.url).href,y1=""+new URL("concrete_wall_007_nor_gl-Bb6OZbpF.jpg",import.meta.url).href,M1=""+new URL("concrete_wall_007_rough-B843EbYt.jpg",import.meta.url).href,S1=""+new URL("rusty_metal_04_diff-O7NrTTU6.jpg",import.meta.url).href,b1=""+new URL("rusty_metal_04_nor_gl-BGwlv__r.jpg",import.meta.url).href,E1=""+new URL("rusty_metal_04_rough-DulCR1Fu.jpg",import.meta.url).href,T1=""+new URL("weathered_brown_planks_diff-Ct6MKE1C.jpg",import.meta.url).href,w1=""+new URL("weathered_brown_planks_nor_gl-Clg1GjXj.jpg",import.meta.url).href,A1=""+new URL("weathered_brown_planks_rough-C9edf-i7.jpg",import.meta.url).href,R1=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function C1(i,t){const e=Object.assign({"../generated/scans/concrete_floor_worn_001_diff.jpg":g1,"../generated/scans/concrete_floor_worn_001_nor_gl.jpg":_1,"../generated/scans/concrete_floor_worn_001_rough.jpg":v1,"../generated/scans/concrete_wall_007_diff.jpg":x1,"../generated/scans/concrete_wall_007_nor_gl.jpg":y1,"../generated/scans/concrete_wall_007_rough.jpg":M1,"../generated/scans/rusty_metal_04_diff.jpg":S1,"../generated/scans/rusty_metal_04_nor_gl.jpg":b1,"../generated/scans/rusty_metal_04_rough.jpg":E1,"../generated/scans/weathered_brown_planks_diff.jpg":T1,"../generated/scans/weathered_brown_planks_nor_gl.jpg":w1,"../generated/scans/weathered_brown_planks_rough.jpg":A1}),n=new Ad,s=[[i.ground,"concrete_floor_worn_001",.75,.57,.65],[i.wood,"weathered_brown_planks",.81,.69,.83],[i.wall,"concrete_wall_007",.46,.67,.85],[i.steel,"rusty_metal_04",.24,.32,.85]];for(const[r,o,a,l,c]of s){try{const[h,u,d]=await Promise.all(["diff","nor_gl","rough"].map(f=>n.loadAsync(e["../generated/scans/"+o+"_"+f+".jpg"]))),p=r.map,m=document.createElement("canvas");m.width=m.height=h.image.width;const _=m.getContext("2d");_.drawImage(p.image,0,0,m.width,m.height),_.globalAlpha=a,_.drawImage(h.image,0,0);const g=new Xs(m);g.colorSpace=Ee;for(const f of[g,u,d])f.wrapS=f.wrapT=Nn,f.anisotropy=f===g?4:2,f.needsUpdate=!0;p.dispose(),r.normalMap?.dispose(),h.dispose(),r.map=g,r.normalMap=u,r.normalScale.setScalar(l),r.roughnessMap=d,r.roughness=c,r.bumpMap=null,r.needsUpdate=!0,t()}catch{console.warn("Using the base surface for "+o)}await R1()}}function P1(i){const{box:t,face:e,tube:n,bar:s,flush:r}=kh(i);let o=73121;const a=()=>((o=Math.imul(o,1664525)+1013904223|0)>>>0)/4294967296,l=Math.PI/2,c=16777215;function h(R,O){const V=document.createElement("canvas");return V.width=R,V.height=O,V.getContext("2d")}function u(R,O=!1){const V=new Xs(R.canvas);return V.colorSpace=Ee,V.anisotropy=4,O&&(V.wrapS=V.wrapT=Nn),V}const d=h(512,1536);for(let R=0;R<6;R++){let O=function(U,T,F,j,G){d.fillStyle=U,d.fillRect(T,F,j,G)},V=function(U,T,F,j,G,W){d.font="900 "+G+"px Arial, sans-serif",d.textAlign="center",d.fillStyle=U,d.fillText(T,F,j,W)};d.save(),d.translate(0,R*256);const P="#1e2826",X="#f8f3db",z="#eeb33c",$="#a4331d";if(R<4){const U=R===0||R===3,T=U?z:X,F=U?P:R===2?"#1a504d":$;O(T,0,0,512,256),d.strokeStyle=P,d.lineWidth=6,d.strokeRect(9,9,494,238),O(F,17,17,478,89),V(T,["CAUTION","DANGER","NOTICE","WARNING"][R],256,89,84,432),V(P,["FORKLIFT TRAFFIC","HIGH VOLTAGE","DISPATCH OFFICE","MOVING CRANE"][R],256,171,61,448),V(P,["KEEP TO MARKED WALKWAYS","AUTHORISED ACCESS ONLY","SIGN IN BEFORE ENTRY","KEEP LOADING BAY CLEAR"][R],256,217,35,445);for(const j of[23,489])for(const G of[25,231])O("#503725",j-3,G-4,8,10),O("#939487",j-2,G-3,6,5)}else if(R===4){O("#e7dfc2",0,0,512,256),V(P,"WAYBILL    /    08   24B",256,41,28,417);for(let U=0;U<13;U++){O("#878478",29,52+U*14,450,2);for(let T=0;T<4;T++)a()<.68&&O("#625e58",34+T*109,56+U*14,22+a()*62,6)}d.translate(381,144),d.rotate(-.16),d.strokeStyle=$,d.lineWidth=4,d.strokeRect(-85,-26,170,52),V($,"RECEIVED",0,14,34,153)}else{O("#977551",0,0,512,256);for(let U=0;U<256;U+=4)O("#7d5f42",0,U,512,1);O("#b89b75",141,0,58,256),O("#e1d6ba",274,42,149,112);for(let U=0;U<38;U++)O(P,287+U*3,62,a()*2+.7,54);V(P,"703-885-08",349,138,20,123)}d.restore()}for(let R=0;R<27e3;R++){const O=a()*512,V=a()*1536,P=Math.min(O,512-O,V%256,256-V%256);d.fillStyle=a()<.64?"#3f382f4c":"#fcf4d936";const X=(P<12?13:3)*a();d.fillRect(O,V,X,a()*X)}const p=new fi({map:u(d),vertexColors:!0}),m=new fi({vertexColors:!0}),_=h(256,128);_.fillStyle="#cab797",_.fillRect(0,0,256,128);for(let R=0;R<1500;R++)_.fillStyle=a()<.4?"#fff1c831":"#36291a32",_.fillRect(a()*300-50,a()*128,a()*53,.3+a()*1.8);const g=new fi({map:u(_),vertexColors:!0});function f(R,O,V,P,X,z){e(p,c,O,V,P,z,z*.5,X,1,.165,(5-R)/6+8e-4)}const E=h(256,256);for(const R of[-1,1])for(let O=-256;O<=512;O+=64)E.beginPath(),E.moveTo(O,0),E.lineTo(O+R*256,256),E.strokeStyle="#212621",E.lineWidth=3.2,E.stroke(),E.strokeStyle="#777e76",E.lineWidth=1,E.stroke();const S=new vn({map:u(E,!0),vertexColors:!0,transparent:!0,depthWrite:!1}),x=h(512,256);for(let R=0;R<290;R++){const O=59+a()*394,V=(O-256)*.18+(a()-.5)*43,P=(.45+.52*a())*(209-95*Math.abs(O-256)/205),X=["#443e27","#616033","#8b8144","#b3a864","#7c8042","#65693c"][a()*6|0];x.strokeStyle=X,x.lineWidth=a()*2+1,x.beginPath(),x.moveTo(O,256),x.quadraticCurveTo(O,256-P*.62,O+V,256-P),x.stroke(),x.fillStyle=X;for(let z=0;z<7;z++){const $=.24+z*.112,U=O+V*$*$,T=256-P*$,F=z%2?1:-1;x.beginPath(),x.moveTo(U,T),x.lineTo(U+7*F,T-4),x.lineTo(U+(11+a()*12)*F,T-19),x.lineTo(U+3*F,T-9),x.fill()}}const I=new fi({map:u(x),vertexColors:!0,alphaTest:.46,side:Ye}),C=h(64,64),M=C.createRadialGradient(32,32,2,32,32,32);M.addColorStop(0,"#241f15bb"),M.addColorStop(.6,"#241f1566"),M.addColorStop(1,"#241f1500"),C.fillStyle=M,C.fillRect(0,0,64,64);const b=new vn({map:u(C),transparent:!0,depthWrite:!1,vertexColors:!0}),y=h(512,512);y.fillStyle="#ab9575",y.fillRect(0,0,512,512);for(let R=0;R<18e3;R++){const O=R<600?8+a()*25:a()*3;y.fillStyle=a()<.5?"#6c654540":"#eeddb144",y.beginPath(),y.ellipse(512*a(),512*a(),O,O*.56,a()*6,0,Math.PI*2),y.fill()}const v=new fi({map:u(y,!0),vertexColors:!0}),A=6052690,D=2368543;for(const R of[-1,1]){const O=-R*l,V=R<0?0:Math.PI;for(const z of[-1,1]){f(z===1?2:1,R*18.276,1.67,8.12*z,O,.79),f(z===1?3:0,R*18.275,1.82,z*21.24,O,1.27),f(0,z*6.93,1.59,R*26.39,V,1.01),f(z>0?3:1,z*15.68,2.48,R*26.39,V,1.34),t(m,4738633,z*15.68,1.25,R*26.29,1.04,1.23,.22),t(m,7830121,z*15.68,1.25,R*26.159,.99,1.16,.05);for(let U=0;U<6;U++)t(m,D,z*15.68,.75+U*.041,R*26.127,.71,.015,.016);for(const U of[15.39,15.5])n(m,A,[U*z,1.86,R*26.26],[U*z,4.97,R*26.26],.038,6);f(1,z*15.68,1.43,R*26.122,V,.48);const $=22.93*z;for(const U of[-1,1])t(g,9864824,R*17.67,.047,$+U*.41,.83,.086,.077,l);for(let U=-2;U<=2;U++){const T=U===z*R;t(g,T?13742220:12957612,R*(17.68+U*.16),.103,$+(T?.28:0),T?.51:1.13,.046,.136,l+(T?.13:.012))}t(g,11905692,R*17.32,.147,$+.32,.87,.037,.107,l+z*.38)}for(const[z,$]of[[-10,-14],[2,12.5],[-4,2.45],[9.1,14.7],[-16.6,1.2],[16,6.4],[2,24.8],[-13.1,19.8],[11.8,-5.4]])for(let U=0;U<4;U++){const T=U===0&&a()<.78,F=T?.33+a()*.29:.127+a()*.19,j=z*R+a()*1.39-.7,G=$*R+a()*1.39-.7,W=a()*6.28;e(m,5327933,j+.008,.017+U*.002,G+.007,F*1.03,F*.711,W,1,1,0,-l),e(p,T?11840927:13947339,j,.018+U*.002,G,F,F*.697,W,1,.163,(T?0:1)/6+.001,-l)}e(v,14013129,R*38.4,-.035,0,33,58,0,8,14,0,-l);const P=R*24.3;e(S,c,P,1.11,0,36,2.21,O,58,3.56);for(let z=-6;z<=6;z++)n(m,A,[P,-.05,3*z],[P,2.26,3*z],.046,7),s(m,A,[P,2.19,3*z],[P+R*.25,2.53,3*z],.045),z%3===0&&s(m,A,[P,.1,3*z],[P,2.2,3*z+2.91],.056);for(const z of[.11,2.18,2.36,2.51]){const $=P+Math.max(0,z-2.19)*.71*R;s(m,A,[$,z,-18],[$,z,18],z>2.2?.011:.039)}for(const z of[-7.51,4.48])f(1,P-R*.074,1.56,z,O,.82);for(let z=0;z<58;z++){const $=a()*32-16,U=R*(z<30?23.5+a()*1.6:31.1+a()*4),T=(z<30?.32:1)+a()*(z<30?1.04:2.88),F=T*(.53+a()*.54),j=T*(1.32+.6*a());for(const G of[-1,1])e(I,a()<.4?14407867:10005636,U,F*.48-.05,$,j,F,O+G*a()*.9);e(b,c,U,-.029,$,j*1.1,j*1.3,O,1,1,0,-l)}const X=R*30.95;for(const z of[-17,-2,13]){n(m,6378824,[X,-.05,z],[X,6.86,z],.128,9);for(const $ of[5.2,6.47]){t(m,A,X,$,z,2.18,.11,.13);for(const U of[-1,1]){s(m,D,[X,$-.64,z],[X+U*.74,$,z],.055);for(const F of[.115,.204])t(m,9277304,X+U*.91,$+F,z,.15,.071,.15);if(z===13)continue;const T=F=>[X+U*.91,$+.21-4*F*(1-F)*(.76+.14*U),z+15*F];for(let F=0;F<11;F++)s(m,D,T(F/11),T((F+1)/11),.026)}}}}r()}const pl=[{x:0,z:0,w:6.08,d:2.44,h:2.58,kind:"freight",style:0}];for(const i of[-1,1]){const t=(e,n,s,r,o,a,l=0)=>pl.push({kind:e,x:n*i,z:s*i,w:r,d:o,h:a,style:l});t("freight",-6,-16.45,6.08,2.44,2.58,i===1?0:1),t("crates",-10.04,-16.22,2,1.92,1.14),t("barrier",4.9,-16.5,4.5,1.08,1.08),t("crates",12.62,-17.55,3.55,1.74,2.36),t("drums",14.91,-17.34,1.1,1.1,.98,i===1?0:1),t("freight",-13.65,-9.55,2.44,6.08,5.16,i===1?1:0),t("drums",-11.75,-8.2,1.25,2.4,.98),t("crates",-.62,-10.25,3.64,1.84,2.38),t("crates",1.99,-10.13,1.57,1.56,1.16),t("freight",10,-9.16,2.44,6.08,2.58,1),t("crates",4.85,-5.45,3.45,1.77,1.17),t("crates",-6.42,-5.05,3.48,1.75,2.35),t("drums",-4.18,-5.06,.94,.94,.98,1),t("barrier",13.65,0,4.5,1.08,1.08),t("crates",-.65,-2.04,1.44,1.53,1.16)}const Hh=pl.map(({x:i,z:t,w:e,d:n,h:s})=>({x:i,z:t,w:e,d:n,h:s}));function L1(i,t=()=>{}){const{box:e,face:n,bar:s,tube:r,flush:o}=kh(i),a=m1(),l=Math.PI,c=l/2,h=6976371,u=3554105,d=16381415,p=9453097,m=16757816,_=3039340,g=16777215,f=a.steel,E=new H(-.69,1,-.46);i.background=new Gt(15328980),i.fog=new Qa(12959917,.0195),i.add(new Uh(13952767,11901045,2.05));const S=new zs(16769186,5.55);S.name="Afternoon / terminal",S.position.copy(E).multiplyScalar(42),S.castShadow=!0,Object.assign(S.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:114}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(2048,2048),S.shadow.normalBias=.032,S.shadow.bias=-16e-5,S.shadow.radius=1.6,i.add(S);const x=new zs(14084351,.45);x.position.set(0,1,1),i.add(x);function I(T,F,j,G,W=.015){n(a.ao,g,T,W,F,j+.82,G+.82,0,1,1,0,-c)}function C(T,F,j,G,W=.45){const k=new Fr(new Ns({map:a.lightMap,blending:xi,transparent:!0,depthWrite:!1,opacity:W}));k.position.set(T,F,j),k.scale.set(G,G*.52,1),i.add(k)}n(a.ground,g,0,0,0,40,56,0,10,14,0,-c);function M(T,F,j,G,W,k){n(a.wear,g,F,.012,j,W,k,G,1,.246,.752-T*.25,-c)}for(const T of[-1,1]){M(0,T*1.22,T*16.35,-c+T*.19,15.6,3.7),M(0,T*11.2,T*2.62,T*.27,13.1,3.8),M(0,T*13.45,-T*10.58,c+T*.18,10.4,3.31),M(0,-T*4.78,T*21.44,.06,11.5,3.39),M(3,T*5.74,T*19.1,T>0?0:l,4.38,1.1);for(let F=0;F<10;F++)M(1,T*(F*7.324%15),-22+F*14.2%44,F*.79+T,3.7+F%3,1.33);for(const[F,j,G]of[[8,17.9,.15],[4.4,8.21,.92],[-3.48,2.15,-.84],[13.59,2.47,.23],[-1.5,19.55,.35],[-14.39,15.74,-.39],[-16.4,6.5,.47]])M(2,T*F,T*j,G,4.38,1.56);for(const F of[3.12,8.04,15.86])n(a.line,d,T*F,.007,0,.105,52,0,1,12,0,-c);for(let F=-23;F<=23;F+=2.5)n(a.line,14077875,T*11.42,.005,F,.11,1.33,0,1,1,0,-c);for(const F of[20,23.6])n(a.line,d,0,.008,T*F,31.8,.14,0,8,1,0,-c);for(let F=-5;F<=5;F++)n(a.line,15261635,F*.59,.009,T*21.8,.27,2.78,0,1,1,0,-c);for(let F=-2;F<=2;F++)I(T*18,F*10.4,1.8,11.6),I(F*7.2,T*26,9,1.5);for(const F of[-19,-3,5.6,19]){e(a.steel,4473917,T*16.35,.01,F,.35,.02,1.6);for(let j=0;j<24;j++)e(a.steel,1448215,T*16.35,.025,F-.74+.065*j,.27,.01,.032)}}function b(T,F,j,G,W){const k=G?3498872:13325358,K=W?c:0;function st(rt,lt,At,Xt,B,ht,ot=k){e(f,ot,T+(W?At:rt),j+lt,F+(W?-rt:At),Xt,B,ht,K)}st(0,1.29,0,6,2.52,2.32);for(const rt of[-1,1]){n(a.cargo[G],g,T+(W?1.176*rt:0),j+1.29,F+(W?0:1.176*rt),5.88,2.4,K+(rt<0?l:0));for(const lt of[.105,2.49])st(0,lt,1.167*rt,6.04,.15,.108);for(const lt of[-1,1]){st(2.966*rt,1.29,1.14*lt,.135,2.55,.135);for(const At of[.085,2.5])st(2.96*rt,At,1.14*lt,.16,.16,.16,u),st(2.959*rt,At,1.224*lt,.087,.055,.006,1185557);st(3.011*rt,1.29,.53*lt,.05,2.34,1.03,u),st(3.04*rt,1.29,.53*lt,.045,2.27,.97);for(const At of[.41,.94,1.49,2.07])st(3.061*rt,At,.55*lt,.038,.108,.89,G?2641504:11223846),st(3.07*rt,At,1.028*lt,.067,.063,.28,h);for(const At of[.27,.81]){st(3.09*rt,1.29,At*lt,.045,2.47,.04,11581103);for(const Xt of[.16,.77,1.88,2.41])st(3.112*rt,Xt,At*lt,.034,.093,.102,h);st(3.127*rt,1.06,At*lt,.035,.055,.23,12566967)}}st(3.069*rt,1.74,-.53,.015,.21,.27,d),st(3.069*rt,.65,.54,.014,.25,.23,m)}for(let rt=-2.88;rt<=2.88;rt+=.23)st(rt,2.55,0,.09,.05,2.23)}function y(T,F,j,G,W,k){for(const rt of[-1,0,1])e(a.wood,11772301,T+rt*G*.419,j+.07,F,.13,.14,k);e(a.wood,16248025,T,j+.15,F,G,.065,k);const st=j+W*.5+.085;e(a.wood,16248025,T,st,F,G-.105,W-.18,k-.105);for(const rt of[-1,1]){for(const lt of[j+.215,j+W-.049])e(a.wood,16248025,T,lt,F+rt*(k/2-.025),G,.099,.05),e(a.wood,16248025,T+rt*(G/2-.025),lt,F,.051,.1,k);for(const lt of[-1,1])e(a.wood,16248025,T+lt*(G/2-.066),st,F+rt*(k/2-.034),.135,W-.36,.074),e(a.wood,16248025,T+rt*(G/2-.035),st,F+lt*(k/2-.065),.07,W-.36,.12);s(a.wood,16248025,[T-G*.425,j+.26,F+rt*(k/2-.03)],[T+G*.425,j+W-.09,F+rt*(k/2-.03)],.103,.045),s(a.wood,16248025,[T+rt*(G/2-.03),j+.26,F-k*.425],[T+rt*(G/2-.03),j+W-.09,F+k*.425],.046,.105),e(f,u,T+rt*G*.286,st,F,.043,W-.145,k+.008),e(a.wood,15128256,T+rt*G*.37,j+W-.032,F,.11,.063,k),e(f,d,T-.19*rt,j+W-.238,F+rt*(k/2-.04),.24,.153,.03);for(let lt=0;lt<9;lt++)e(f,u,T-.19*rt+lt*.018-.076,j+W-.219,F+rt*(k/2-.021),lt%3===0?.014:.005,.06,.01)}}function v(T,F,j,G){r(f,G,[T,.025,F],[T,.96,F],j,20);for(const W of[.025,.32,.66,.94])r(f,u,[T,W-.018,F],[T,W+.018,F],j+.013,20);r(f,d,[T,.398,F],[T,.582,F],j+.004,20),r(f,h,[T+j*.57,.956,F],[T+j*.57,.983,F],.041)}for(const T of pl){const{x:F,z:j,w:G,h:W,d:k,style:K}=T;if(I(F,j,G,k),T.kind==="freight")b(F,j,0,K,G<k),W>4&&b(F,j,2.58,1-K,G<k);else if(T.kind==="crates"){const st=G>3?2:1,rt=W>2?2:1;for(let lt=0;lt<st;lt++)for(let At=0;At<rt;At++)y(F-G/2+(lt+.5)*G/st,j,At*W/rt,G/st-.02,W/rt,k)}else if(T.kind==="drums"){const st=G>1.15?2:1,rt=k>2?3:1;for(let lt=0;lt<rt;lt++)for(let At=0;At<st;At++)v(F+(At-(st-1)/2)*.64,j+(lt-(rt-1)/2)*.79,st===2?.294:.378,(K+At)%2?p:_)}else{e(a.ground,g,F,.55,j,G,1.06,.42,0,1,.3),e(a.ground,g,F,.165,j,G,.33,1.02,0,1,.1);for(const st of[-1,1]){e(a.ground,g,F,.37,j+st*.29,G,.515,.201,0,1,.18,0,-st*.68),n(a.sign,g,F,.831,j+st*.214,G-.055,.248,st<0?l:0,3,.244,0);for(const rt of[-1,1])e(f,u,F+rt*1.35,.065,j+st*.51,.31,.128,.012)}}}o();const A=new Gt(1.4,1.32,1.1),D=new Gt(1.05,1.21,1.34),R=new Gt(1.97,1.92,1.65);for(const T of[-1,1]){const F=-T*c;for(let G=0;G<8;G++){const W=-22.75+G*6.5;if(G!==3&&G!==4){if(n(a.wall,g,T*18.32,2.5,W,6.5,5,F,1,1),e(f,u,T*18.48,2.48,W,.18,5,6.5),G===1||G===6){n(a.sign,g,T*18.27,3.42,W,4,.99,F,1,.241,.251);for(const k of[-1,1]){r(f,7235161,[T*18.11,.06,W+k*2.4],[T*18.11,5,W+k*2.4],.11);for(let K=.5;K<5;K+=1.8)r(f,h,[T*18.11,K,W+k*2.4],[T*18.11,K+.1,W+k*2.4],.13)}}(G===2||G===5)&&(e(f,u,T*18.23,1.32,W,.18,2.65,1.49),e(f,_,T*18.11,1.245,W,.09,2.49,1.3),e(a.glass,D,T*18.057,1.81,W,.023,.52,.52),e(f,10987938,T*18.01,1.09,W+.32,.09,.08,.38),e(f,u,T*18.1,2.95,W,.4,.17,1.83),e(a.bright,R,T*18.03,2.87,W,.28,.051,1.48),C(T*17.9,2.81,W,2))}else{e(f,h,T*18.37,4.83,W,.52,.32,6.5),e(a.sheet,d,T*18.26,4.3,W,.1,1.12,6.38,0,2,.35),e(f,u,T*18.21,3.74,W,.13,.13,6.42);for(const k of[.54,1.01])r(f,m,[T*18.14,k,W-3.24],[T*18.14,k,W+3.24],.04);for(let k=-2;k<=2;k++)r(f,m,[T*18.14,0,W+k*1.27],[T*18.14,1.06,W+k*1.27],.062),r(f,u,[T*18.14,0,W+k*1.27],[T*18.14,.23,W+k*1.27],.088);e(f,_,T*18.19,.12,W,.19,.24,6.5)}n(a.glass,T<0?R:D,T*18.36,6.9,W,6.5,3.8,F);for(let k=-3;k<=3;k++)e(f,h,T*18.265,6.85,W+k*.92,.097,3.96,.066);for(const k of[5.09,5.97,6.85,7.73,8.61])e(f,h,T*18.28,k,W,.12,.063,6.52);for(let k=-2;k<3;k++)(G+k*2+3*T)%3===0&&n(a.glass,T>0?new Gt(.66,.71,.76):A,T*18.31,5.53+G%4*.88,W+k*.92+.46,.921,.89,F);G%2===0&&(s(f,u,[T*18.1,5.08,W-3.16],[T*18.1,8.62,W+3.16],.083),s(f,u,[T*18.09,5.08,W+3.16],[T*18.09,8.62,W-3.16],.083))}for(let G=0;G<=8;G++){const W=-26+G*6.5;e(f,h,T*18.12,4.57,W,.48,9.14,.144);for(const k of[17.9,18.35])e(f,h,T*k,4.57,W,.065,9.14,.44);e(a.ground,d,T*18.13,.86,W,.63,1.72,.69,0,.23,.48),e(f,u,T*18.13,1.75,W,.58,.1,.57),e(f,m,T*18.13,.96,W,.654,.45,.702),n(a.sign,g,T*17.794,.96,W,.704,.44,F,1,.247,.001),s(f,u,[T*17.92,6.79,W],[T*14.48,9,W],.19,.18),e(f,u,T*17.42,6.88,W,1.1,.26,.32),s(f,u,[T*17.95,5.75,W],[T*16.91,6.93,W],.17)}for(const G of[5,8.91])e(f,u,T*18.2,G,0,.54,.243,52.5),e(f,h,T*18.2,G-.14,0,.59,.063,52.5);for(const G of[4.26,4.56]){r(f,G>4.5?p:h,[T*17.74,G,-26],[T*17.74,G,26],.086);for(let W=0;W<8;W++)r(f,u,[T*17.74,G,W*6.5-23.7],[T*17.74,G,W*6.5-23.5],.109)}e(f,h,T*17.1,7.38,0,.115,.72,52);for(const G of[7.02,7.74])e(f,u,T*17.1,G,0,.546,.096,52);const j=T<0?0:l;e(f,u,0,4.48,T*26.58,36.74,9,.2),n(a.wall,g,0,2.53,T*26.44,36.6,5.06,j,6),n(a.sheet,14212053,0,7.28,T*26.37,36.6,4.5,j,9,1);for(let G=-8;G<=8;G++){const W=3.96-.23*Math.abs(G*2.08);e(a.sheet,12960958,G*2.08,9+W/2,T*26.4,2.1,W+.38,.21,0,.61,W/3)}for(const G of[5.08,8.94])e(f,h,0,G,T*26.18,36,.23,.34);for(let G=-3;G<=3;G++)e(f,h,G*5.85,4.53,T*26.2,.26,9.06,.44),e(f,u,G*5.85,4.53,T*25.98,.39,9.06,.059);for(const G of[-1,1]){const W=G*11.23;e(f,u,W,2.25,T*26.13,6.23,4.51,.18),e(f,T<0?_:p,W,2.19,T*25.98,5.88,4.38,.13);for(let k=.22;k<4.3;k+=.23)e(f,u,W,k,T*25.9,5.9,.031,.049);for(const k of[-1,1])e(f,m,W+k*3.02,1.18,T*25.86,.19,2.34,.28),n(a.sign,g,W+k*3.02,1.18,T*25.703,2.21,.18,j,3,.249,0,0,c);e(f,h,W,4.72,T*25.98,6.63,.51,.59),e(a.bright,R,W,4.66,T*25.667,3.5,.109,.073),C(W,4.61,T*25.52,4.7),e(f,u,W,6.57,T*25.94,8.54,2.7,.62),e(a.glass,G===T?D:A,W,6.61,T*25.61,8.26,2.11,.081),e(f,u,W,6.94,T*25.55,8.37,.067,.118);for(let k=-4;k<=4;k++)e(f,u,W+k*.917,6.58,T*25.55,.075,2.39,.113);e(f,h,W,5.19,T*25.07,9.2,.24,1.69);for(let k=-4;k<=4;k+=2)s(f,u,[W+k,4.59,T*25.92],[W+k,5.15,T*24.36],.116),r(f,m,[W+k,5.3,T*24.28],[W+k,6.3,T*24.28],.041);for(const k of[5.78,6.3])r(f,m,[W-4.55,k,T*24.28],[W+4.55,k,T*24.28],.034)}e(f,u,0,5.96,T*25.85,10.23,2.85,.19),n(a.sign,g,0,5.96,T*25.739,10,2.53,j,1,.247,.751);for(const G of[-3,0,3])s(f,h,[G,7.56,T*26.12],[G,7.56,T*25.12],.079),e(f,h,G,7.55,T*25.1,1.23,.17,.35),e(a.bright,A,G,7.45,T*25.1,1.16,.062,.32);n(a.ground,g,T*38,-.046,0,40,83,0,9,18,0,-c);for(let G=-3;G<=3;G++){const W=9+G*G%4*2;e(a.sheet,12566978,T*(51+Math.abs(G*1.91)),W/2,G*8,11,W,8,0,2,2),r(f,12171181,[T*39,0,G*8],[T*39,W+4,G*8],2.45,16);for(const k of[W,W+2])r(f,p,[T*39,k,G*8],[T*39,k+.76,G*8],2.48,16)}for(const G of[-1,1]){b(28*T,8.16*G,0,T*G>0?1:0,!0),G===1&&b(28*T,8.16*G,2.58,1,!0),r(f,u,[T*32,0,G*4.58],[T*32,9,G*4.58],.15);for(const W of[7.66,7.95,8.24])r(f,u,[T*32,W,G*4.58],[T*32,W-.44,0],.025)}}o();const O=T=>13.16-.229*Math.abs(T);for(const T of[-1,1])for(const[F,j]of[[0,1.34],[1.34,4.58],[4.58,9.41],[9.41,13.29],[13.29,18.84]]){const G=T*(F+j)/2,W=O(G),k=(j-F)*1.026,K=F===1.34||F===9.41;if(e(K?a.glass:a.sheet,K?R:12239811,G,W,0,k,.085,53.22,0,k/3.2,14,-T*.225),K){for(let st=-32;st<=32;st++)e(f,h,G,W-.11,st*.8125,k,.071,.051,0,1,1,-T*.225);e(f,h,G,W-.12,0,.081,.12,52.6)}e(f,u,T*F,O(F)-.16,0,.09,.29,52.7),e(f,h,T*F,O(F)-.31,0,.224,.049,52.7)}for(let T=0;T<=8;T++){const F=-26+T*6.5;e(f,h,0,8.95,F,36.7,.22,.24,0,7,1),e(f,u,0,8.78,F,36.85,.08,.315,0,7,1);for(const j of[-1,1]){s(f,u,[0,12.78,F],[18.35*j,8.64,F],.26,.31);for(let G=0;G<5;G++){const W=j*G*3.38;(G||j===1)&&e(f,h,W,(O(W)+8.5)*.5,F,.117,O(W)-9.29,.153),s(f,h,[W,8.98,F],[W+j*3.38,O(W+3.38*j)-.32,F],.141,.165),e(f,h,W,9.01,F,.49,.41,.204)}}}for(const T of[-12.3,-5.6,5.6,12.3])for(const F of[-19.5,-6.5,6.5,19.5]){for(const j of[-1,1])s(f,u,[T+j*.88,8.86,F],[T+j*.88,8.12,F],.025);e(f,u,T,8.16,F,2.41,.18,.39),e(a.bright,R,T,8.047,F,2.32,.081,.35),C(T,7.97,F,3.2,.4)}const V=-2.65;for(const T of[-1,1]){const F=V+T*1.52;e(f,14973224,0,7.18,F,33.21,.93,.38,0,7);for(const G of[6.67,7.69])e(f,16752435,0,G,F,33.29,.12,.61,0,7);for(let G=-10;G<=10;G++)e(f,12212254,G*1.57,7.18,F,.071,.94,.55);const j=T<0?l:0;n(a.sign,g,0,7.18,F+T*.3,4.1,.916,j,1,.246,.502);for(const G of[-1,1])n(a.sign,g,14.4*G,7.18,F+T*.299,3.9,.92,j,1,.247,0);e(f,13987872,16.51*T,7.87,V,1.15,.46,4.09);for(const G of[-1,1])r(f,u,[16.26*T,7.97,V+G*1.39],[17.34*T,7.97,V+G*1.39],.24);for(let G=-8;G<=8;G++)r(f,15115342,[G*1.91,7.7,F+T*.3],[G*1.91,8.48,F+T*.3],.024);for(const G of[8.08,8.48])r(f,16233276,[-16.5,G,F+T*.3],[16.5,G,F+T*.3],.027)}e(f,u,1.85,6.51,V,2.39,.33,3.56);for(const T of[-1,1]){r(f,h,[1.85+T*.53,6.22,V-.64],[1.85+T*.53,6.22,V+.64],.32,16);for(const F of[-1,1])r(f,u,[1.85+T*.69,6.27,V+F*.19],[1.85+T*.19,4.36,V+F*.13],.019);r(f,m,[1.85,4.45,V+.23*T],[1.85,4.45,V+.28*T],.31,12),n(a.sign,g,1.85,4.42,V+.293*T,.55,.24,T<0?l:0,.46,.247,0)}e(f,u,1.85,4.46,V,.53,.49,.45),r(f,u,[1.85,4.29,V],[1.85,4.04,V],.092);for(let T=0;T<12;T++){const F=l*.5+T*.416,j=F+.416;r(f,u,[1.85+.187*Math.cos(F),3.89+.187*Math.sin(F),V],[1.85+.187*Math.cos(j),3.89+.187*Math.sin(j),V],.063-T*.0028)}o();const P=[],X=[];function z(T,F,j,G,W,k){const K=[T-W*G,F,j-k*G],st=[T+W*G,F,j+k*G],rt=lt=>[lt[0]-E.x*F,.08,lt[2]-E.z*F];P.push(...K,...rt(K),...rt(st),...K,...rt(st),...st),X.push(0,1,0,0,1,0,0,1,1,0,1,1)}for(let T=0;T<8;T++){const F=-22.75+T*6.5;for(const j of[-11.37,-2.86,2.88])z(j,O(j)-.32,F,1.88,1,0),z(j,O(j)-.32,F+.3,3.32,0,1);z(-18,8.6,F,3.24,0,1)}const $=new de;$.setAttribute("position",new Zt(P,3)),$.setAttribute("uv",new Zt(X,2));const U=new yn({transparent:!0,blending:xi,side:Ye,depthWrite:!1,vertexShader:`varying vec2 p; varying float dist;
    void main(){p=uv;vec4 v=modelViewMatrix*vec4(position,1.0);
      dist=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 p; varying float dist;
    void main(){
      float f=smoothstep(0.,.36,min(p.x,1.-p.x))*smoothstep(.0,.85,p.y);
      f*=smoothstep(.2,3.,dist)*(1.-smoothstep(15.,34.,dist));
      gl_FragColor=vec4(1.,.926,.781,.092*f);
    }`});return U.forceSinglePass=!0,i.add(new xe($,U)),P1(i),C1(a,t)}const pt=(i=0,t=0,e=0)=>new H(i,t,e),Lr=2*Math.PI,Fc=pt(0,-1,0),I1=pt(0,1,0),cn=Is.clamp;let Fo;function Oc(){if(Fo)return Fo;let i=1709;const t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,e=512,n=1024,s=new Uint8Array(e*n*4),r=new Uint8Array(s.length),o=Float32Array.from({length:65536},t),a=(h,u)=>o[(h&255)+256*(u&255)],l=(h,u)=>{const d=Math.floor(h),p=Math.floor(u),m=h-d,_=u-p;return(a(d,p)*(1-m)+a(d+1,p)*m)*(1-_)+(a(d,p+1)*(1-m)+a(d+1,p+1)*m)*_};for(let h=0;h<n;h++)for(let u=0;u<e;u++){const d=4*(u+e*h),p=h<512,m=h&255,_=t()-.5,g=h>=768?0:l(u/37,h/23)*.52+l(u/16,h/9)*.33+l(u/6,h/5)*.15,f=h<256?g<.395?.38:g<.518?.83:g<.6?.55:1:.57+g*.42,E=((u+h)%3===1?.11:0)+(u%13===0||h%12===0?.11:0),S=.108*Math.sin(u*.075+6*l(u/140,h/58)+h*.053)+.095*Math.cos(u*.13-h*.11),x=t()>.995?.42:0,I=m/256,C=h>=768?.03+I*.16+.18*Math.exp(-Math.pow((I-.68)*10,2))+.33*Math.pow(Math.abs(Math.sin(u*.037)),16)*I+(I>.6?.18:0):p?f+_*.39-E+x+S:.76+g*.28+_*.14-x,M=Math.round(255*cn(C,0,1));s[d]=s[d+1]=s[d+2]=M,s[d+3]=255;const b=h>=768?43:p?220:143+_*49;r[d]=r[d+2]=r[d+3]=255,r[d+1]=b}function c(h){const u=new Ws(h,e,n);return u.minFilter=Ou,u.magFilter=Be,u.generateMipmaps=!0,u.needsUpdate=!0,u}return Fo=new mi({map:c(s),roughnessMap:c(r),vertexColors:!0,roughness:1,metalness:.06})}const Vh=.941,D1=.514,Gh=.447,Wh=.438,Xh=.316,U1=.284;function N1(){const i=[];function t(a,l,c=0,h=0,u=0){const d=new vh;return d.name=a,d.position.set(c,h,u),l&&l.add(d),i.push(d),d}const e=t("Pelvis",void 0,0,Vh,0),n=t("Spine",e,0,.04,0),s=t("Head",n,0,.518,-.017),r=t("Tag unit",n,.093,.431,-.14),o=[-1,1].map(a=>{const l=a>0?".R":".L",c=t("Thigh"+l,e,.098*a,0,0),h=t("Shin"+l,c,0,-Gh,0),u=t("Boot"+l,h,0,-Wh,0),d=t("Sleeve"+l,n,.206*a,D1,0),p=t("Forearm"+l,d,0,-Xh,0),m=t("Glove"+l,r,a>0?.006:-.019,a>0?-.084:-.053,a>0?-.154:-.333);return{s:a,leg:c,knee:h,foot:u,arm:d,elbow:p,hand:m}});return e.updateMatrixWorld(!0),{hips:e,spine:n,head:s,reader:r,sides:o,bones:i}}const Bc=new Map;function zc(i,t,e=!1){const n=i+(e?2:0),s=Bc.get(n);if(s)return s;const{hips:r,spine:o,head:a,reader:l,sides:c,bones:h}=t,u=i?11181182:7700866,d=i?10060641:6713457,p=i?7760202:4739924,m=i?5720367:2831415,_=i?12801057:2653075,g=i?9463608:4350064,f=2237734,E=1185047,S=5527634,x=8816514,I=[],C=[],M=[],b=[],y=[],v=[];let A=r;function D(U,T,F,j=12,G=1,W=1,k,K){e&&(j=Math.min(j,8),F.length>6&&(F=F.filter((tt,mt)=>mt%2===0||mt===F.length-1)));const st=I.length/3,rt=h.indexOf(A),lt=new Gt(U),At=F[0][0],Xt=F[F.length-1][0]-At,B=st*17%71/140,ht=tt=>Math.abs(tt)<1e-6?0:Math.sign(tt)*Math.pow(Math.abs(tt),G),ot=pt();for(let tt=0;tt<F.length;tt++){const[mt,ft,Mt,kt=0,Bt=0,N=1,w=0]=F[tt],J=(mt-At)/Xt,nt=K?cn((mt-K[1])*K[2],0,.5):0,ut=K?h.indexOf(K[0]):0;for(let it=0;it<=j;it++){const Ct=it*Lr/j,yt=Math.sin(Ct),Lt=Math.cos(Ct),Pt=w*(.76*Math.sin(Ct*3+tt*.8)+.36*Math.cos(Ct*5+tt));ot.set(kt+ht(yt)*(ft+Pt),mt+w*(yt*1.68+Lt*.86)*Math.cos(tt*.94),Bt+ht(Lt)*(Mt+Pt)),k&&ot.applyQuaternion(k),ot.add(T).applyMatrix4(A.matrixWorld),I.push(ot.x,ot.y,ot.z),M.push(rt,ut,0,0),b.push(1-nt,nt,0,0);const dt=N*(1+Pt*22);if(C.push(lt.r*dt,lt.g*dt,lt.b*dt),y.push(.004+.992*it/j,(W+.025+.95*(W===3?J:B+J*.48))/4),tt>0&&it>0){const bt=st+tt*(j+1)+it;v.push(bt-j-2,bt-j-1,bt-1,bt-1,bt-j-1,bt)}}}const at=st+(F.length-1)*(j+1);for(let tt=1;tt<j-1;tt++)v.push(st,st+tt+1,st+tt,at,at+tt,at+tt+1)}function R(U,T,F,j,G,W,k,K=1,st){const rt=Math.min(G,W,k)*.21,lt=G/2,At=W/2,Xt=k/2;if(e){if(U!==_&&G*W+G*k+W*k<.006)return;D(U,pt(T,F,j),[[-At,lt,Xt,0,0,.72],[At,lt,Xt]],8,.15,K,st);return}D(U,pt(T,F,j),[[-At,lt-rt,Xt-rt,0,0,.61],[-At+rt,lt,Xt,0,0,.82],[At-rt,lt,Xt],[At,lt-rt,Xt-rt,0,0,1.17]],8,.14,K,st)}function O(U,T,F,j,G,W=1){const k=T.clone().lerp(F,.5),K=new Ue().setFromUnitVectors(I1,F.clone().sub(T).normalize());R(U,k.x,k.y,k.z,j,T.distanceTo(F),G,W,K)}const V=U=>new Ue().setFromAxisAngle(pt(1,0,0),U),P=U=>new Ue().setFromAxisAngle(pt(0,0,1),U);function X(U,T,F,j,G,W,k=1){D(p,pt(U,T,F),[[-G*.51,j*.42,W*.43,0,0,.48],[-G*.43,j*.49,W*.49,0,0,.81,.003],[-G*.15,j*.495,W*.54,0,0,.9,.004],[G*.04,j*.49,W*.51,0,0,.57,.003],[G*.34,j*.47,W*.48,0,0,.86],[G*.47,j*.42,W*.39]],10,.35),R(d,U,T+G*.24,F+k*W*.39,j*.99,G*.44,W*.38),e||R(p,U,T+G*.07,F+k*W*.574,j*.95,.004,.004),R(m,U,T+.004,F+k*W*.575,j*.26,G*.62,.013),R(S,U,T-G*.034,F+k*W*.66,j*.39,G*.12,.008,2)}D(u,pt(),[[-.098,.077,.059,0,0,.5],[-.05,.164,.115],[.028,.172,.128],[.116,.148,.108]],16,.85,0),D(m,pt(),[[.002,.17,.126],[.014,.187,.139],[.066,.183,.133],[.071,.17,.121]],16,.73),R(f,0,.037,-.14,.085,.06,.023,2),R(S,0,.038,-.155,.059,.034,.009,2),R(m,0,.038,-.162,.037,.016,.009,2);for(const U of[-1,1])R(p,.096*U,.04,-.128,.036,.067,.023),X(.178*U,.006,.013,.082,.137,.116),X(.097*U,.008,.127,.103,.106,.063),X(.128*U,.032,-.121,.075,.094,.071,-1);A=o,D(u,pt(),[[.014,.162,.122,0,0,.42],[.035,.172,.131,0,0,1,.008],[.047,.163,.124,0,0,.54,.007],[.057,.175,.135,.003,0,.98,.01],[.074,.165,.122,0,0,.48,.009],[.086,.177,.126,.008,0,1,.009],[.101,.16,.116,-.003,0,.52,.006],[.115,.173,.125,0,0,.79,.009],[.21,.167,.119],[.35,.189,.136],[.458,.207,.123],[.492,.212,.104],[.535,.149,.089],[.552,.107,.078]],16,.87,0),D(p,pt(),[[.104,.155,.12,0,0,.43],[.117,.176,.143],[.127,.178,.146,0,0,.84,.003],[.247,.185,.149,0,0,.86,.004],[.323,.19,.151],[.416,.17,.155],[.485,.14,.122],[.531,.117,.109]],16,.72);for(const U of[-1,1])for(let T=0;T<4;T++)R(d,0,.175+T*.05,.148*U,.263-T*.009,.026,.013);for(const U of[-1,1]){O(d,pt(.087*U,.355,-.151),pt(.138*U,.526,-.093),.067,.036),O(p,pt(.138*U,.522,-.094),pt(.134*U,.532,.063),.072,.043),O(d,pt(.134*U,.533,.062),pt(.093*U,.404,.14),.073,.03),R(f,U*.113,.432,-.142,.069,.046,.02,2,P(-U*.27)),R(S,U*.113,.431,-.155,.051,.019,.011,2,P(-U*.27));for(let T=0;T<4;T++)if(R(d,.181*U,.151+T*.046,.008,.021,.024,.171),!e)for(const F of[-1,0,1])R(m,.192*U,.151+T*.046,F*.057,.003,.024,.006);X(U*.135,.206,-.142,.075,.139,.074,-1),X(U*.045,.21,-.159,.088,.146,.081,-1)}R(m,0,.397,-.159,.157,.08,.019),R(_,0,.401,-.171,.126,.037,.009);for(let U=0;U<3;U++)R(E,.022*(U-1),.4,-.18,.011,.041,.005,2,P(-.32));X(-.103,.341,-.17,.078,.108,.04,-1),O(f,pt(-.138,.316,-.18),pt(-.144,.55,-.126),.009,.009,2),D(m,pt(0,0,.171),[[.119,.112,.043],[.134,.144,.061],[.245,.156,.067],[.388,.15,.065],[.467,.14,.057],[.491,.101,.041]],16,.39),R(p,0,.326,.234,.26,.308,.081,0);for(let U=0;U<3;U++)R(d,0,.274+.028*U,.272,.226,.017,.022);R(d,0,.399,.271,.225,.107,.033),R(m,0,.401,.289,.189,.056,.012),R(_,0,.401,.296,.153,.035,.008);for(let U=0;U<3;U++)R(E,.022*(U-1),.402,.301,.012,.036,.005,2,P(.32));for(const U of[-1,1])O(m,pt(.086*U,.133,.249),pt(.086*U,.453,.282),.026,.026),R(f,.086*U,.28,.271,.039,.046,.027,2),X(U*.062,.202,.279,.106,.11,.028);D(p,pt(),[[.46,.079,.082],[.487,.124,.123,0,-.027,.9,.009],[.501,.111,.128,0,-.024,.51,.009],[.516,.138,.131,0,-.02,1.11,.008],[.536,.119,.115,0,-.016,.63,.01],[.559,.121,.107,0,-.012,1.11,.007],[.579,.107,.094,0,-.01,.71,.008],[.591,.099,.094,0,-.011,1.1,.006],[.605,.089,.086],[.644,.066,.07]],20,.89,0),A=a,D(f,pt(),[[.023,.069,.072],[.061,.074,.098,0,-.018,.63],[.102,.086,.112,0,-.011],[.149,.093,.109,0,-.003],[.232,.09,.09],[.259,.05,.053]],16,.86,1),D(d,pt(),[[.037,.057,.065,0,-.047,.41],[.058,.074,.088,0,-.041,.68,.005],[.065,.074,.086,0,-.041,.44,.004],[.073,.079,.089,0,-.043,.8,.004],[.088,.082,.09,0,-.038,.46,.004],[.097,.082,.099,0,-.036,.74,.003],[.108,.083,.101,0,-.032,.58,.004],[.116,.088,.109,0,-.031,.88,.003],[.136,.091,.114,0,-.028,.53],[.163,.085,.106,0,-.02,.26]],20,.87,1),O(p,pt(0,.052,-.127),pt(0,.135,-.143),.004,.005);for(const U of[-1,1])O(f,pt(U*.096,.157,0),pt(U*.045,.045,-.091),.017,.015),O(m,pt(U*.075,.061,-.073),pt(U*.069,.139,-.111),.011,.012),O(p,pt(U*.093,.118,-.043),pt(U*.072,.096,-.096),.021,.022);D(d,pt(0,0,-.126),[[.094,.022,.014,0,0,.43],[.113,.034,.028,0,0,.84,.002],[.125,.029,.035],[.144,.016,.029],[.156,.011,.013]],12,.83);for(const U of[-1,1]){const T=new Ue().setFromAxisAngle(pt(0,1,0),-.39*U);O(f,pt(U*.089,.156,-.112),pt(U*.113,.158,.008),.014,.041),R(E,U*.106,.161,-.075,.019,.044,.036,2),R(S,U*.114,.16,-.073,.008,.025,.023,2),D(E,pt(U*.053,0,-.12),[[.122,.028,.019],[.128,.04,.022],[.149,.053,.027],[.176,.055,.027],[.187,.049,.024],[.19,.041,.022]],16,.65,2,T),D(g,pt(U*.06,0,-.135),[[.132,.023,.011],[.138,.032,.014],[.153,.041,.017],[.172,.045,.015],[.18,.039,.011],[.182,.035,.008]],16,.74,3,T),O(p,pt(U*.01,.13,-.156),pt(U*.057,.105,-.12),.006,.004)}D(f,pt(0,0,-.148),[[.136,.012,.009],[.154,.013,.015],[.173,.022,.013],[.182,.021,.01]],8,.7,2),D(u,pt(),[[.169,.11,.115,0,.018,.5],[.197,.125,.149,0,.001],[.211,.128,.148],[.249,.122,.142,0,0,1,.002],[.277,.105,.124,0,0,.96,.002],[.294,.077,.093],[.306,.045,.058],[.311,.015,.02]],24,.96,0),D(m,pt(),[[.185,.122,.142],[.193,.13,.153],[.204,.129,.151],[.207,.126,.148]],24,.97),D(p,pt(),[[.215,.128,.151],[.22,.128,.151],[.24,.125,.146],[.245,.126,.145]],24,.97),D(m,pt(),[[.239,.127,.148],[.244,.126,.147]],24,.97),R(f,0,.248,-.139,.063,.068,.023,2,V(-.22)),R(S,0,.248,-.154,.045,.039,.016,2,V(-.22)),R(E,0,.249,-.165,.029,.023,.009,2);for(const U of[-1,1]){R(m,.112*U,.228,-.015,.025,.043,.154,2);for(let T=0;T<4;T++)R(d,.127*U,.226,-.065+.025*T,.009,.026,.013,2);if(R(d,.112*U,.24,.062,.012,.023,.047),!e){O(d,pt(.048*U,.248,-.129),pt(.038*U,.297,-.068),.017,.012),O(d,pt(.038*U,.297,-.068),pt(.031*U,.309,-.004),.016,.011),O(d,pt(.031*U,.309,-.004),pt(.051*U,.293,.077),.018,.012),O(d,pt(.051*U,.293,.077),pt(.061*U,.235,.129),.017,.012);for(let T=0;T<2;T++)R(x,U*.124,.211,-.036+T*.055,.009,.009,.008,2)}R(E,.102*U,.135,.008,.047,.114,.093,2),R(p,.126*U,.135,.01,.029,.091,.079,2,V(-.12)),R(S,.142*U,.144,.01,.008,.04,.055,2);for(let T=0;T<3;T++)R(f,.147*U,.144,.01+(T-1)*.013,.003,.027,.006,2,V(-.22));O(f,pt(.13*U,.16,.018),pt(.121*U,.212,.039),.014,.018)}O(E,pt(-.129,.124,.003),pt(-.112,.081,-.103),.009,.009,2),O(E,pt(-.112,.081,-.103),pt(-.058,.083,-.14),.009,.009,2),R(f,-.049,.084,-.142,.04,.023,.024,2);for(const{s:U,leg:T,knee:F,foot:j,arm:G,elbow:W,hand:k}of c){A=T,D(u,pt(),[[-.492,.068,.067,0,.006,.61],[-.462,.079,.086],[-.426,.088,.093,0,-.004,.89,.004],[-.39,.073,.083,0,.008,.65,.007],[-.365,.085,.093,.003,0,.99,.008],[-.347,.081,.086,.002,0,.72,.006],[-.313,.089,.094,0,0,.84,.007],[-.244,.093,.103,0,-.005,.92,.006],[-.15,.097,.119,0,-.004,.91,.005],[-.085,.099,.126,0,0,.83,.007],[-.053,.093,.119,0,.006,.68,.006],[.015,.087,.105,0,0,.54]],16,.92,0,void 0,[F,-.377,-5.25]),R(d,U*.088,-.214,.015,.058,.159,.151,0,V(.08)),R(p,U*.114,-.17,.013,.024,.073,.156,1,V(.08));for(const K of[-1,1])R(m,U*.128,-.186,.013+.04*K,.009,.041,.019);D(m,pt(),[[-.36,.089,.094],[-.324,.091,.099]],12),A=F,D(u,pt(),[[-.319,.063,.064],[-.304,.086,.081,0,0,.88,.006],[-.288,.083,.078,0,0,.64,.005],[-.258,.089,.083,0,0,.94,.008],[-.232,.074,.078,0,0,.65,.006],[-.213,.078,.088,0,.009,1,.01],[-.159,.082,.089,0,.01,1,.005],[-.111,.074,.079,0,.011,.78,.004],[-.067,.078,.08,0,.009,.88,.005],[-.044,.07,.073,0,.004,.72,.004],[.003,.079,.079],[.047,.06,.075]],14,.95,0,void 0,[T,-.071,5]),D(m,pt(),[[-.126,.081,.088,0,.01],[-.089,.081,.086,0,.01]],12),D(p,pt(0,0,-.062),[[-.132,.039,.026],[-.086,.063,.048],[.001,.073,.055],[.05,.054,.043]],12,.65),D(f,pt(0,0,-.087),[[-.098,.04,.018],[-.061,.054,.033],[.003,.059,.035],[.032,.043,.024]],12,.66,2);for(let K=0;K<3;K++)R(S,0,-.023*K,-.121,.077-K*.006,.006,.008,2);D(m,pt(),[[-.474,.061,.066],[-.421,.072,.086],[-.384,.066,.08],[-.344,.066,.073],[-.308,.074,.08],[-.288,.068,.066]],12,.85,1),R(f,0,-.371,-.076,.074,.119,.022,1,V(-.12));for(let K=0;K<5;K++)R(p,0,-.323-.022*K,-.085-.002*K,.075,.009,.012,1,P(K%2?.22:-.22));A=j,D(f,pt(),[[-.097,.067,.145,0,-.055],[-.093,.075,.151,0,-.055],[-.061,.074,.151,0,-.055],[-.048,.071,.147,0,-.055]],16,.6,2),D(m,pt(),[[-.055,.071,.145,0,-.055],[-.023,.073,.144,0,-.055],[.009,.07,.121,0,-.039],[.045,.067,.09,0,-.003],[.075,.06,.071]],16,.72,1),D(f,pt(0,0,-.138),[[-.053,.073,.067],[-.026,.073,.064],[.007,.064,.047,0,.008]],12,.78,2);for(let K=0;K<5;K++)R(E,0,-.083,-.143+K*.045,.152,.019,.021,2);A=G,D(u,pt(),[[-.352,.057,.056],[-.31,.069,.076,0,0,.81,.004],[-.285,.07,.073,0,0,1,.005],[-.268,.065,.071,0,0,.77,.009],[-.252,.075,.077,0,0,.91,.007],[-.232,.079,.081,0,0,.96,.009],[-.225,.072,.073,0,0,.56,.006],[-.195,.077,.079],[-.175,.081,.083],[-.163,.079,.08,0,0,.59,.008],[-.147,.084,.086,0,0,1,.009],[-.135,.081,.081,0,0,.67,.01],[-.119,.084,.085,0,0,.97,.011],[-.084,.08,.086,0,0,.8,.009],[-.064,.088,.095,0,0,1,.009],[-.046,.082,.091,0,0,.63,.01],[-.026,.088,.097,0,0,1,.009],[.005,.082,.087,0,0,.93,.008],[.042,.062,.077,-.013*U,0,.98,.003],[.069,.035,.045,-.023*U]],16,.93,0,void 0,[W,-.254,-5]),D(p,pt(),[[-.223,.081,.084],[-.176,.085,.086]],12),D(_,pt(),[[-.217,.083,.086],[-.185,.086,.088]],12),R(d,.077*U,-.104,.004,.036,.127,.123),R(m,.096*U,-.104,.004,.014,.093,.101),R(d,.104*U,-.104,.004,.008,.06,.08);for(const K of[-1,1])R(m,.109*U,-.099,.004+.013*K,.005,.013,.039,1,V(.65*K));A=W,D(u,pt(),[[-.26,.047,.051],[-.222,.061,.066,0,0,.81,.005],[-.198,.054,.055,0,0,.62,.006],[-.177,.062,.066,0,0,1,.007],[-.153,.062,.063,0,0,.8,.007],[-.129,.069,.074,0,0,1,.006],[-.091,.073,.079,0,0,1,.004],[-.043,.067,.072,0,0,.75,.008],[-.029,.074,.076,0,0,1,.006],[.018,.069,.07],[.044,.046,.057]],14,.93,0,void 0,[G,-.066,5]),D(f,pt(),[[-.293,.041,.044],[-.264,.052,.056],[-.232,.055,.059]],12),D(p,pt(),[[-.261,.057,.063],[-.218,.057,.062]],12),R(m,.061*U,-.082,.012,.04,.128,.088),R(p,.085*U,-.08,.014,.013,.088,.058),A=k,D(m,pt(.021*U,0,.003),[[-.056,.019,.033],[-.047,.03,.045],[-.021,.04,.05,0,0,.88,.004],[.029,.038,.049,0,0,1,.003],[.046,.03,.047],[.054,.022,.036]],12,.72),R(p,.053*U,.007,.006,.02,.071,.073);for(let K=0;K<4;K++){const st=.033-.022*K;D(p,pt(.002*U,st,-.043),[[-.012,.029,.009],[-.009,.041,.014],[0,.045,.018],[.009,.041,.014],[.012,.029,.009]],8,.65,1,P(.075*U)),R(f,.05*U,st,-.033,.02,.017,.027,1)}R(p,-U*.036,.041,-.011,.042,.048,.088,1,V(-.3))}A=l,R(f,0,-.006,-.225,.082,.096,.336,2),R(p,0,-.015,-.071,.092,.121,.123,2),R(m,0,.018,-.176,.114,.116,.137,2),R(E,0,.06,-.171,.076,.043,.111,2),R(_,0,.06,-.112,.049,.024,.008,2),R(S,0,.022,-.286,.098,.087,.129,2);for(const U of[-1,1]){R(_,.055*U,-.011,-.192,.009,.016,.072,2);for(let T=0;T<5;T++)R(E,.049*U,.029,-.243-T*.019,.009,.041,.009,2,V(-.18));O(S,pt(.055*U,.066,-.092),pt(.047*U,.041,-.048),.01,.009,2)}const z=V(-Math.PI/2);D(f,pt(0,.009,0),[[.316,.042,.042],[.351,.053,.053],[.411,.053,.053],[.424,.05,.05],[.431,.052,.052],[.452,.052,.052],[.46,.048,.048]],20,1,2,z),D(_,pt(0,.009,0),[[.391,.054,.054],[.402,.054,.054]],20,1,2,z),D(S,pt(0,.009,0),[[.46,.045,.045],[.466,.043,.043]],20,1,2,z),D(E,pt(0,.009,0),[[.466,.038,.038],[.472,.035,.035]],20,1,2,z),D(_,pt(0,.009,0),[[.472,.026,.026],[.476,.023,.023],[.48,.015,.015,0,0,2]],20,1,3,z);const $=new de;return $.setIndex(v),$.setAttribute("position",new Zt(I,3)),$.setAttribute("skinIndex",new $a(M,4)),$.setAttribute("skinWeight",new Zt(b,4)),$.setAttribute("color",new Zt(C,3)),$.setAttribute("uv",new Zt(y,2)),$.computeVertexNormals(),$.computeBoundingSphere(),Bc.set(n,$),$}const ai=pt(),kc=pt(),Oo=pt(),Hc=pt(),qi=pt(),gs=pt(),F1=new Ue;function Vc(i,t,e,n,s,r){ai.copy(e).sub(i.position);const o=s+r-.039,a=Math.max(ai.length(),Math.abs(s-r)+.001),l=a<o?a:o+.038*(1-Math.exp(-(a-o)/.038));ai.normalize();const c=(s*s+l*l-r*r)/(2*l);kc.copy(n).addScaledVector(ai,-n.dot(ai)).normalize(),Oo.copy(ai).multiplyScalar(c).addScaledVector(kc,Math.sqrt(Math.max(0,s*s-c*c))),Hc.copy(ai).multiplyScalar(l).sub(Oo).normalize(),i.quaternion.setFromUnitVectors(Fc,Oo.normalize()),t.quaternion.copy(i.quaternion).invert().multiply(F1.setFromUnitVectors(Fc,Hc))}let Bo;function O1(){if(!Bo){const t=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=((s-31.5)**2+(n-31.5)**2)/1024;t[(64*n+s)*4+3]=Math.round(121*Math.max(0,1-r)**3)}const e=new Ws(t,64,64);e.magFilter=Be,e.needsUpdate=!0,Bo=new vn({map:e,depthWrite:!1,transparent:!0})}const i=new xe(new $n(1.44,1.01),Bo);return i.rotation.x=-Math.PI/2,i.position.y=.009,i.name="Contact",i}function Gc(i,t){const e=new qn,n=N1(),{hips:s,spine:r,head:o,reader:a,sides:l,bones:c}=n,h=new La(zc(i,n),Oc()),u=new La(zc(i,n,!0),Oc());h.name="Runner",h.add(s),h.bind(new tl(c)),h.boundingSphere=new bi(pt(0,.92,0),1.24),h.castShadow=!0,h.receiveShadow=!0,u.name="Runner distant",u.bind(h.skeleton,h.bindMatrix),u.boundingSphere=h.boundingSphere,u.castShadow=u.receiveShadow=!0;const d=new Bf;d.addLevel(h,0),d.addLevel(u,10,.13);const p=O1();e.add(d,p);let m=t*1.408,_=t*2.6,g=0,f=0,E=0,S=0,x=0,I=0,C=0,M=!0,b=0;const y=new Ue,v=new Ue,A=Math.sin(t*5.71);function D(R,O,V,P,X,z){R=cn(R,0,.1),m+=R;const $=M?1:1-Math.exp(-R*15);g+=(cn(O,0,7)-g)*$,f+=(V-f)*$,E+=((P?1:0)-E)*$,x+=(cn(X,-1.25,1.25)-x)*$,S=Math.max(cn(z,0,1),S*Math.exp(-R*14)),b+=(Math.min(1,S*4)-b)*(1-Math.exp(-R*(S>.1?18:6)));const U=e.rotation.y,T=M?0:U-I;C=cn(C*Math.exp(-R*10)-Math.atan2(Math.sin(T),Math.cos(T))*.72,-.57,.57),I=U,M=!1;const F=cn(g/.98,0,1)*(1-E),j=cn((g-2.2)/3.3,0,1),G=(.12+.047*g)*(1-.34*f)*F;_=(_+R*Lr*(.55+.31*g)*cn(g*1.55,0,1))%Lr;const W=Math.sin(_)*F,k=Math.cos(_*2)*F,K=Math.sin(m*2.37)*.004*(1-F),st=.056+.184*j+.26*f+.089*E,rt=K-(.014+.023*j)*k-.043*F;s.position.set(.022*W,Vh+rt-.306*f+.03*E,.034+.123*f),s.rotation.set(0,C+.115*W,0),r.rotation.set(-st+x*.28,-.7*C-.213*W+.012*Math.sin(m*1.42),-.04*W+.03*C,"YXZ"),o.rotation.set(st*.73+x*.53+.012*Math.sin(m*3.1),-.3*C+.09*W+.04*(1-F)+.032*Math.sin(m*.91),.025*W+.01*A+.035,"YXZ"),a.rotation.set(x*.72+st-.26+.19*b-.24*j*(1-b)+.046*S+.014*k,.044*W+.059*j+.15*(1-b),-.113*j-.04*W+.05),a.position.set(.084+.012*W,.415+K+.013*k-.034*j+.054*b,-.17+.026*S+.042*j),p.visible=!P,y.copy(s.quaternion).invert();for(const{s:lt,leg:At,knee:Xt,foot:B,arm:ht,elbow:ot,hand:at}of l){const tt=(_/Lr+(lt<0?.5:0))%1,mt=.595-.19*j,ft=cn((tt-mt)/(1-mt),0,1),Mt=tt<mt?2*tt/mt-1:Math.cos(Math.PI*ft),kt=(.099+.137*j)*Math.sin(Math.PI*ft)*F,Bt=G*Mt+lt*(.126-.082*F+.104*E);qi.set(lt*(.164+.052*f+.015*A),.097+kt+E*(lt===1?.149:.046),Bt),qi.sub(s.position).applyQuaternion(y),gs.set(lt*(.213+.312*f),0,-1),Vc(At,Xt,qi,gs,Gh,Wh),v.multiplyQuaternions(At.quaternion,Xt.quaternion).invert().multiply(y),B.rotation.set(kt*1.74+.249*E,-lt*.164,0),B.quaternion.premultiply(v),qi.copy(at.position).add(gs.set(.033*lt,-.007,.051)),qi.applyQuaternion(a.quaternion).add(a.position),gs.set(lt*(.61+.25*j),-1,.31),Vc(ht,ot,qi,gs,Xh,U1)}}return D(0,0,0,!1,0,0),{root:e,update:D}}const _s=new H;function $e(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_s.copy(t),_s[n]=0,_s.normalize();const c=.5*o/(o+a),h=1-_s.angleTo(i)/l;return Math.sign(_s[e])===1?h*c:a/(o+a)+c+c*(1-h)}class ks extends Ei{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new H,c=new H,h=new H(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,_=new H,g=.5/o;for(let f=0,E=0;f<u.length;f+=3,E+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/m)){case 0:_.set(1,0,0),p[E+0]=$e(_,c,"z","y",r,n),p[E+1]=1-$e(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[E+0]=1-$e(_,c,"z","y",r,n),p[E+1]=1-$e(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[E+0]=1-$e(_,c,"x","z",r,t),p[E+1]=$e(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[E+0]=1-$e(_,c,"x","z",r,t),p[E+1]=1-$e(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[E+0]=1-$e(_,c,"x","y",r,t),p[E+1]=1-$e(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[E+0]=$e(_,c,"x","y",r,t),p[E+1]=1-$e(_,c,"y","x",r,e);break}}static fromJSON(t){return new ks(t.width,t.height,t.depth,t.segments,t.radius)}}function B1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Wc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);const m=Wc(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Wc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ke(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const z1=["Assault","Compact","Sidearm","Close range","Heavy","Precision","Standard rifle","Special"],k1=[["Relay 08",1,26,8.5,30,1.65,.01,25,"#ffae51"],["Halcyon",3,22,10.2,32,1.5,.008,21,"#7edbce"],["Signal 17",8,35,5.8,24,1.9,.013,27,"#ff745a"],["Picket",1,19,13.2,36,1.4,.021,15,"#ffe36d"],["Orbit 6",5,23,11.1,32,1.3,.018,17,"#62dbff"],["Slipstream",9,16,15.6,48,1.7,.024,14,"#f89860"],["Quill 12",1,27,7.5,16,.88,.013,19,"#86e1db"],["Pocket Sun",2,37,5.2,12,1.05,.009,22,"#fac157"],["Relay Mini",7,21,10.5,18,1.1,.018,16,"#ff845a"],["Foghorn",1,62,3.6,8,1.8,.025,9,"#fda64e"],["Kickoff",4,43,6.1,12,1.7,.029,11,"#ff7c62"],["Jetty 2",10,85,2.4,6,1.35,.019,8,"#8fdff5"],["Turntable",1,24,9.5,64,2.65,.018,21,"#aedc85"],["Freight 33",6,30,7.5,54,2.9,.014,23,"#ffac49"],["Breakwater",11,18,12.3,80,3.1,.02,20,"#6ee3db"],["Solstice",1,72,2.2,9,1.95,.001,48,"#90e5ff"],["Pinpoint",5,52,3.1,14,2.1,.003,40,"#ffdb76"],["Vantage 91",12,94,1.6,6,2.15,6e-4,56,"#ff967c"],["Traverse",1,36,5.6,22,1.8,.007,30,"#ffdc8a"],["Boundary",4,44,4.6,18,1.6,.006,34,"#7fdccd"],["Summit 24",8,29,7.3,26,1.65,.009,29,"#ff9666"],["Prism Loop",1,50,3.9,12,1.75,.014,17,"#89eece"],["Arc Light",7,15,16.7,45,2.25,.015,18,"#c9abff"],["Aurora 3",12,68,2.8,10,2.05,.01,25,"#ff8d6a"]],Re=k1.map(([i,t,e,n,s,r,o,a,l],c)=>({name:i,category:z1[Math.floor(c/3)],level:t,power:e,rate:n,capacity:s,recovery:r,spread:o,reach:a,color:l})),Hs=Math.PI/2,kr=2*Math.PI,ve=[0,0,0],Gn=[Hs,0,0],li=[0,0,Hs];function Na(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function Fa(i){const t=new Xs(i.canvas);return t.colorSpace=Ee,t.anisotropy=4,t}let Hr,qh,Yh,Oa,jh;function Xc(i,t){const e=i.getImageData(0,0,512,512).data,n=(o,a)=>e[4*((a&511)*512+(o&511))+1],s=new Uint8Array(512*512*4);for(let o=0,a=0;o<512;o++)for(let l=0;l<512;l++,a+=4){const c=(n(l-1,o)-n(l+1,o))*t,h=(n(l,o-1)-n(l,o+1))*t,u=127/Math.sqrt(1+c*c+h*h);s[a]=128+c*u,s[a+1]=128+h*u,s[a+2]=128+u,s[a+3]=255}const r=new Ws(s,512,512);return r.flipY=!0,r.generateMipmaps=!0,r.minFilter=Dn,r.magFilter=Be,r.wrapS=r.wrapT=Nn,r.anisotropy=4,r.needsUpdate=!0,r}function H1(){if(Hr)return;let i=9271;const t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296;for(const s of[!1,!0]){const r=Na(512,512),o=r.createImageData(512,512);for(let l=0,c=0;l<512;l++)for(let h=0;h<512;h++,c+=4){const u=((h>>2^l>>2)&1?h:l)%4;let p=(s?232+(u===0?-49:u===3?10:1):251)-t()*(s?40:35);t()<.009&&(p*=.34+t()*.54),o.data[c]=o.data[c+1]=o.data[c+2]=p,o.data[c+3]=255}if(r.putImageData(o,0,0),s)for(let l=0;l<242;l++){const c=512*t(),h=512*t(),u=1+t()**2*76;r.fillStyle=["#32322716","#2a332520","#fffde122","#755c381f"][l%4],r.beginPath();for(let d=0;d<26;d++){const p=d*kr/26,m=u*(.51+t()*.53);r.lineTo(c+m*Math.cos(p)*1.3,h+m*Math.sin(p)*.68)}r.fill()}else{for(let l=0;l<1200;l++){const c=512*t(),h=512*t();r.strokeStyle=t()>.42?"#00000066":"#ffffffca",r.lineWidth=.28+t()*.88,r.beginPath(),r.moveTo(c,h),r.lineTo(c+(t()-.25)*t()*52,h+(t()-.49)*t()*20),r.stroke()}for(let l=0;l<182;l++){const c=512*t(),h=512*t(),u=.5+t()**2*65,d=r.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,"#25170538"),d.addColorStop(1,"#25170500"),r.fillStyle=d,r.fillRect(c-u,h-u,u*2,u*2);for(let p=0;p<14;p++){const m=c+(t()-.5)*u,_=h+(t()-.5)*u;r.fillStyle="#322d28a0",r.fillRect(m,_,.25+2.4*t(),.55+1.5*t()),r.fillStyle="#f8f8f591",r.fillRect(m+.35,_+1.15,1.3,1)}}}const a=Fa(r);a.wrapS=a.wrapT=Nn,s?(qh=a,jh=Xc(r,.005)):(Hr=a,Oa=Xc(r,.0052))}const e=Na(128,128),n=e.createRadialGradient(64,64,0,64,64,64);for(const[s,r]of[[0,1],[.08,.93],[.2,.45],[.4,.16],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+r+")");e.fillStyle=n,e.fillRect(0,0,128,128),Yh=Fa(e)}function V1(i){const t=Re[i],e=Na(512,224);e.fillStyle="#292d2c",e.fillRect(0,0,512,224),e.globalAlpha=.65,e.fillStyle=t.color,e.fillRect(12,13,488,43),e.fillStyle="#111618",e.font="900 32px Arial, sans-serif",e.fillText("SL  /  OPTICAL",23,46);for(let n=325;n<480;n+=32)e.beginPath(),e.moveTo(n,13),e.lineTo(n+16,13),e.lineTo(n-6,56),e.lineTo(n-22,56),e.fill();e.globalAlpha=.82,e.fillStyle="#d1cdbd",e.font="700 65px Arial, sans-serif",e.fillText(t.name.toUpperCase(),16,133,472),e.font="bold 33px monospace",e.fillText("UNIT    "+(1008+i*3)+"-B",13,199);for(let n=322;n<499;n+=5+n*23%5)e.fillRect(n,164,1+n*7%5,38);e.strokeStyle="#b8b49a",e.lineWidth=2,e.strokeRect(4,4,504,216);for(let n=0;n<3100;n++){const s=n*213.7%512,r=(n*n*214.39+17)%224;e.fillStyle=n%3?"#2a241c8c":"#c4c0ae42",e.fillRect(s,r,1+n%4,.7+n%3)}return Fa(e)}class G1{parts={shell:[],steel:[],cloth:[],light:[]};add(t,e,n,s,r,o=!1){const a=t.index?t.toNonIndexed():t;a!==t&&t.dispose(),a.rotateX(s[0]),a.rotateY(s[1]),a.rotateZ(s[2]),a.translate(...e);const{position:l,normal:c,uv:h}=a.attributes,u=new Gt(n),d=new Float32Array(l.count*3),p=r==="cloth"?4.3:3.8;for(let m=0;m<l.count;m++){const _=Math.abs(c.getX(m)),g=Math.abs(c.getY(m)),f=Math.abs(c.getZ(m)),E=l.getX(m),S=l.getY(m),x=l.getZ(m);if(!o){const b=m-m%3,y=Math.abs(c.getX(b)+c.getX(b+1)+c.getX(b+2)),v=Math.abs(c.getY(b)+c.getY(b+1)+c.getY(b+2)),A=Math.abs(c.getZ(b)+c.getZ(b+1)+c.getZ(b+2));h.setXY(m,(y>v&&y>A?x:E)*p,(v>y&&v>A?x:S)*p)}const I=r==="light"?1:Is.clamp(.95+S*1.25+.2*c.getY(m),.44,1.17),C=.4+.6*Math.abs(Math.sin((E+2*x)*115+S*80)),M=r==="shell"?.14*(1-Math.max(_,g,f))*C:0;d[m*3]=u.r*I+M,d[m*3+1]=u.g*I+M,d[m*3+2]=u.b*I+M}a.setAttribute("color",new ke(d,3)),this.parts[r].push(a)}plate(t,e,n,s=.002,r=ve,o="shell"){this.add(new ks(...t,1,s),e,n,r,o)}profile(t,e,n,s,r=.003,o="shell"){const a=new Rh(t.map(c=>new xt(-c[0],c[1]))),l=new rl(a,{depth:e-2*r,bevelEnabled:!0,bevelSegments:2,bevelSize:r,bevelThickness:r});this.add(l,[n-e/2+r,0,0],s,[0,Hs,0],o)}disc(t,e,n,s,r=Gn,o="steel",a=20,l=e){this.add(new is(e,l,n,a),t,s,r,o)}band(t,e,n,s,r=ve,o="shell"){this.add(new cl(e,n,7,26),t,s,r,o)}path(t,e,n,s="shell"){const r=new Sh(t.map(o=>new H(...o)));this.add(new hl(r,Math.max(t.length*3,10),e,8,!1),ve,n,ve,s)}bead(t,e,n,s=ve,r="cloth"){const o=new ll(1,12,8);this.add(o.scale(...e),t,n,s,r)}finish(t,e){for(const n of Object.keys(this.parts)){const s=this.parts[n];if(!s.length)continue;const r=B1(s);t.add(new xe(r,e[n]));for(const o of s)o.dispose();s.length=0}}}const pe=2370865,Le=1053977,_e=4937562,vs=10265248,In=2631978,W1=[8551267,4478555,7698797,6450005,7832454,9068613,6649468,9143665,8080957,6773581,8935749,6319480,7829593,10056778,5664105,7635590,8944999,8739657,7695708,5464673,6908766,4352357,6708848,7624262];function X1(i,t,e){const n=Math.floor(i/3),s=i%3,r=Re[i],o=new G1,a=n===2,l=n===4,c=n===5,h=[.32,.224,.142,.28,.34,.436,.375,.286][n]+[0,.018,-.016][s],u=[.252,.192,.143,.235,.266,.26,.245,.23][n]-[0,.014,.008][s],d=l?.063:a?.043:n===3?.058:.052,p=W1[i],m=r.color,_=l?.062:a?.043:.053,g=-h*(n===7?.52:c?.49:.79),f=u-.062,E=a?.054:.094,S=new mi({map:e,roughness:.74,metalness:.15}),x=(P,X,z,$,U=.005)=>{o.disc([P,X,z],U,.003,vs,li,"steel",12),o.disc([P+$*.0018,X,z],U*.57,.001,Le,li,"shell",6)};o.profile([[g+.02,_-.004],[g-.006,.01],[g+.018,-_],[f,-_],[u,-.003],[u-.01,_-.014],[f,_]],d*2,0,pe,.006),o.profile([[f-.01,_-.004],[u-.006,_-.018],[u+.005,-.003],[f,-_],[f-.028,-_]],d*2+.013,0,In,.004);const I=u+.007;o.plate([d*2+.003,.052,.014],[0,.007,I],_e,.004,[-.13,0,0]),o.plate([d*1.52,.044,.012],[0,.007,I+.005],Le,.003,[-.13,0,0]);for(let P=0;P<4;P++)o.plate([d*1.38,.004,.006],[0,.021-P*.009,I+.011+P*.0012],P===0?p:pe,.001,[-.4,0,0]);for(const P of[-1,1])o.disc([P*d*.88,.009,I+.008],.004,.003,vs,Gn,"steel",12),o.disc([P*d*.88,.009,I+.01],.0025,.002,Le,Gn,"shell",6),o.plate([.01,.068,.018],[P*(d+.004),.011,u-.01],pe,.004,[-.22,0,0]);for(let P=0;P<5;P++)o.plate([d*1.79,.005,.005],[0,_+.001-P*.0026,f+P*.012],P===2?p:_e,.001);const C=a?-.166:-.18;o.profile([[E-.033,-.035],[E+.034,-.035],[E+.067,C+.017],[E+.051,C],[E-.012,C],[E-.018,-.096]],.058,0,In,.006),o.plate([.077,.019,.079],[0,C,E+.025],pe,.004,[-.08,0,0]);for(const P of[-1,1]){o.profile([[E-.024,-.058],[E+.022,-.053],[E+.049,C+.016],[E+.001,C+.012]],.006,.031*P,_e,.002);for(let F=0;F<6;F++)o.plate([.004,.005,.042],[.036*P,-.079-F*.013,E+.004+F*.0028],In,.001,[.15,0,0]);const X=f+.013,z=Math.max(g+.01,a?-.095:-.125);o.profile([[z+.012,_-.005],[X-.014,_-.005],[X,.009],[X-.027,-_+.006],[z+.026,-_+.006],[z-.004,-.02]],.009,P*(d+.003),p,.003),o.profile([[X-.058,_-.004],[X-.037,_-.004],[X-.063,-_+.008],[X-.084,-_+.008]],.003,P*(d+.01),Le,6e-4),o.profile([[X-.051,_-.004],[X-.039,_-.004],[X-.065,-_+.008],[X-.077,-_+.008]],.003,P*(d+.012),m,4e-4);const $=(X-.081+z+.026)/2,U=Math.min(.096,X-.106-z);o.plate([.006,U*.47,U+.006],[(d+.009)*P,.003,$],Le,.002);const T=new xe(new $n(U,U*.4375),S);if(T.position.set((d+.0124)*P,.003,$),T.rotation.y=P*Hs,t.add(T),x(P*(d+.009),.007,X-.02,P),x(P*(d+.009),.012,z+.017,P),!a){for(const F of[-1,1]){const j=$+F*(U*.5+.015);x(P*(d+.009),.021,j,P,.004),x(P*(d+.009),-.016,j,P,.004)}o.plate([.003,.004,.114],[(d+.009)*P,.036,$],pe,.001),o.plate([.004,.002,.112],[(d+.01)*P,.034,$],vs,4e-4),o.plate([.007,.006,.09],[(d+.011)*P,-.035,$],_e);for(let F=0;F<6;F++)o.plate([.004,.006,.009],[P*(d+.015),-.035,$-.039+.015*F],F<4?m:Le,8e-4,ve,F<4?"light":"shell")}}const b=(n===3?.061:a?.032:c?.021:n===7?.035:.039)*[1,1.12,.93][s],y=-h;o.disc([0,.002,(g+y)/2],b*.76,g-y+.05,_e);const v=[4,2,6][s];for(let P=0;P<v;P++){const X=P/(v-1),z=Is.lerp(g+.008,y+.011,X);o.disc([0,.002,z],b*(P%2?.86:.96),(g-y)/(v*1.45),P===0?p:pe,Gn,"shell",12),P===v-2&&o.band([0,.002,z],b*.96,.003,m,ve,"light")}const A=s===1?.035:.022;if(o.disc([0,.002,y],b,A,Le,Gn,"steel",s===0?12:s===1?24:8,b*1.1),o.disc([0,.002,y-A/2],b*.84,.004,vs),o.disc([0,.002,y-A/2-.001],b*.74,.005,1588550),o.band([0,.002,y-A/2-.004],b*.55,.003,m,ve,"light"),o.disc([0,.002,y-A/2-.005],b*.21,.003,15269375,Gn,"light"),s===2)for(const P of[-1,1])o.profile([[y-.028,-b*.63],[y+.025,-b],[y+.047,b*.78],[y-.019,b*.73]],.01,P*(b+.006),p,.003),o.plate([.004,b*.42,.043],[P*(b+.012),b*.1,y+.007],Le,.001),o.plate([.003,b*.15,.037],[P*(b+.015),b*.1,y+.007],m,.001,ve,"light"),o.path([[P*.031,-.028,f-.02],[P*.049,-.013,u],[P*.043,.044,u-.015],[P*.045,_+.02,f-.011]],.007,pe);else if(s===1)for(const P of[-1,1]){const X=l?-.093:-.061;o.path([[P*.024,X,g+.043],[P*.038,X-.04,g+.048],[P*.038,X-.066,.023],[P*.025,-.088,E]],.009,pe),o.disc([P*.037,X-.045,g+.056],.011,.026,p,[-.64,0,0])}else if(!a){o.plate([.083,.034,.053],[0,_*.73,g+.036],p,.006);for(let P=0;P<3;P++)o.plate([.062,.004,.007],[0,_*.73+.017,g+.018+P*.017],Le,.001)}if(n===0||n===6||n===1){const P=g-.018,X=n===1?-.058:-.083;o.profile([[P+.02,.06],[X,.06],[X+.018,.001],[X-.01,-.062],[P+.017,-.061],[P,-.02]],2*d+.014,0,n===6?p:_e,.005);const z=n===1?5:n===6?11:8;for(const $ of[-1,1]){for(let U=0;U<z;U++){const T=P+.022+(X-P-.04)*U/(z-1);o.plate([.006,.034,.009],[(d+.009)*$,.023,T],Le,.002,[n===1?.25:-.28,0,0]),o.plate([.007,.007,.009],[(d+.009)*$,.03,T-.001],s===1?m:pe,.002,ve,s===1?"light":"shell")}o.plate([.012,.028,X-P-.022],[(d+.012)*$,-.022,(P+X)/2],In,.004);for(let U=0;U<5;U++)o.plate([.01,.026,.007],[(d+.019)*$,-.022,P+.022+U*(X-P-.044)/4],_e,.003)}n===0&&o.plate([.073,.092,.11],[0,-.077,-.026],p,.011,[.06,0,0]),n===1&&o.path([[-.016,-.062,-.094],[-.012,-.131,-.067],[0,-.143,.018],[.018,-.101,.09]],.011,pe),n===6&&o.disc([0,-.072,-.035],.056,.087,pe,li)}if(n===2){o.plate([.099,.038,.112],[0,-.031,-.071],p,.008);for(let P=0;P<4;P++)o.plate([.103,.021,.006],[0,-.033,-.109+P*.019],Le,.002)}if(n===3){o.disc([0,.002,-.197],.071,.127,p,Gn,"shell",16);for(let P=0;P<8;P++){const X=kr*P/8;o.disc([.066*Math.sin(X),.066*Math.cos(X)+.002,-.197],.012,.098,pe)}for(let P=0;P<2;P++)o.band([0,.002,-.249+P*.104],.072,.007,_e);o.plate([.095,.048,.138],[0,-.076,-.068],pe,.008)}if(n===4){for(const P of[-1,1])o.disc([.052*P,-.089,-.022],.086,.066,p,li,"shell",16),o.band([.086*P,-.089,-.022],.065,.007,pe,[0,Hs,0]),o.disc([.088*P,-.089,-.022],.048,.013,Le,li),o.disc([.095*P,-.089,-.022],.04,.007,_e,li,"steel",10),x(.099*P,-.089,-.022,P,.012),o.path([[.064*P,-.089,-.079],[.091*P,-.056,-.149],[.086*P,.014,-.19],[.024*P,.049,-.248]],.008,pe);for(let P=0;P<7;P++)o.plate([.151,.113,.012],[0,.004,-.282+P*.021],P%2?_e:pe,.005)}if(n===5){for(const P of[-1,1])o.profile([[g+.018,-.04],[-.12,-.073],[-.08,-.039],[-.12,.03],[g,.025]],.011,.058*P,p,.003),o.path([[.042*P,-.026,-.137],[.05*P,-.02,-.229],[.035*P,-.017,-.33],[.019*P,-.012,y]],.006,pe);o.disc([0,.049,-.208],.016,.26,_e),o.disc([0,.049,-.311],.026,.074,p,Gn,"shell")}if(n===7){const P=3+s;for(let X=0;X<P;X++){const z=Is.lerp(y+.024,g+.012,X/(P-1));o.band([0,.002,z],.065-X*.005,.012,_e),o.band([0,.002,z-.006],.056-X*.005,.004,m,ve,"light")}for(const X of[-1,1])o.path([[.024*X,.03,y],[.065*X,.045,-.21],[.068*X,-.02,-.12],[.04*X,-.067,-.064],[.024*X,-.027,.057]],.008,p)}const D=a?.055:l?.076:.069;o.plate([d*1.47,.018,f-g-.02],[0,_+.002,(f+g)*.5],In,.005);for(let P=0;P<10;P++){const X=g+.022+(f-g-.05)*P/9;o.plate([d*1.52,.009,.009],[0,_+.013,X],P===0?p:_e,.002)}const R=a?.001:n===3?-.02:c?-.049:.019,O=D+.052;if(o.plate([.094,.025,a?.067:.094],[0,D+.009,R],pe,.004),c||n===7||s===1){const P=c?.139:n===7?.046:.032;for(const X of[-1,1])o.band([0,O,R+X*P/2],.037,.008,Le),o.band([0,O,R+X*P/2+.005],.037,.003,_e),o.band([0,O,R+X*P/2+.006],.033,.0012,m,ve,"light");for(let X=0;X<10;X++){const z=kr*X/10;o.disc([Math.sin(z)*.036,O+Math.cos(z)*.036,R],.007,P,_e)}}else{const P=a?.032:.04;o.profile([[R-.021,O-.027],[R+.02,O-.044],[R+.008,O+.021],[R-.013,O+.028]],.009,P,pe,.002),o.profile([[R-.021,O-.027],[R+.02,O-.044],[R+.008,O+.021],[R-.013,O+.028]],.009,-P,pe,.002),o.plate([2*P+.007,.009,.032],[0,O+.027,R],_e,.004);for(const X of[-1,1])o.plate([.005,.013,.002],[X*P,O,R+.016],m,5e-4,ve,"light"),x(X*(P+.005),O-.016,R,X)}const V=a?.058:f-.043;o.plate([.071,.025,.05],[0,D-.005,V+.001],In,.003),o.plate([.083,.048,.036],[0,D+.011,V],p,.006,[-.61,0,0]),o.plate([.072,.031,.006],[0,D+.022,V+.016],Le,.003,[-.61,0,0]);for(let P=0;P<8;P++)o.plate([.005,.015,.002],[(P-3.5)*.008,D+.025,V+.019],P===7?vs:m,8e-4,[-.61,0,0],P===7?"steel":"light");for(const P of[-1,1])o.disc([P*.045,D+.008,V],.014,.012,_e,li),x(P*.051,D+.008,V,P,.008);return{b:o,f:h,eye:O,w:d,mount:E}}function qc(i,t,e,n){const s=new H(...t),r=new H(...e),o=r.clone().sub(s).normalize(),a=o.clone().cross(new H(0,1,0)).normalize(),l=o.clone().cross(a),c=6777438,h=[[0,.082],[.12,.088],[.23,.074],[.27,.073],[.32,.084],[.37,.071],[.413,.075],[.44,.072],[.467,.062],[.512,.073],[.56,.065],[.59,.066],[.62,.071],[.68,.064],[.689,.06],[.72,.068],[.738,.064],[.77,.058],[.8,.065],[.83,.058],[.85,.056],[.89,.046],[1,.042]],u=[],d=[],p=[],m=32;function _(I,C,M){const b=I<.85?.009*Math.sin(2*M+7*I)+.006*Math.cos(M*4+14*I):0,y=C*(1+.065*Math.sin(3*M+I*8)+.04*Math.sin(M*7+I*14)+.028*Math.sin(4*M-I*37));return s.clone().lerp(r,I).addScaledVector(a,Math.sin(M)*y).addScaledVector(l,Math.cos(M)*y).addScaledVector(o,b)}for(let I=0;I<h.length;I++){const[C,M]=h[I];for(let b=0;b<=m;b++){const y=kr*b/m,v=_(C,M,y);if(u.push(v.x,v.y,v.z),p.push(C*1.55,b/m*2),I!==0&&b<m){const A=(I-1)*(m+1)+b,D=A+1;d.push(A,A+m+1,D,D,A+m+1,D+m+1)}}}const g=new de;g.setAttribute("position",new Zt(u,3)),g.setAttribute("uv",new Zt(p,2)),g.setIndex(d),g.computeVertexNormals(),i.add(g,ve,c,ve,"cloth",!0);for(const I of[2.72,2.84]){const C=[];for(let M=2;M<h.length-2;M++){const[b,y]=h[M],v=_(b,y+5e-4,I);C.push(v.toArray())}i.path(C,.00135,3553583,"cloth");for(let M=0;M<C.length-1;M++){const b=new H(...C[M]),y=new H(...C[M+1]),v=b.clone().lerp(y,.34);v.addScaledVector(l,-.0013),i.disc(v.toArray(),7e-4,.0036,10064765,[1.4,-.82,0],"cloth",5)}}const f=s.clone().lerp(r,.938),E=new Ue().setFromUnitVectors(new H(0,1,0),o);i.add(new is(.047,.053,.058,18).applyQuaternion(E),f.toArray(),Le,ve,"cloth");for(const I of[-.02,.012,.017])i.add(new is(.053,.052,.003,18).applyQuaternion(E),f.clone().addScaledVector(o,I).toArray(),_e,ve,"cloth");const S=f.clone().addScaledVector(l,-.045).addScaledVector(a,.013*n),x=new Ue().setFromRotationMatrix(new $t().makeBasis(a,o,l.clone().negate()));i.add(new ks(.045,.036,.013,1,.002).applyQuaternion(x),S.toArray(),pe,ve,"shell");for(let I=0;I<4;I++){const C=S.clone().addScaledVector(l,-.007).addScaledVector(a,.009*(I-1.5));i.add(new ks(.004,.022,.003,1,7e-4).applyQuaternion(x),C.toArray(),I===1?8159602:_e,ve,"cloth")}}function q1(i,t,e,n,s){const c=Math.floor(s/3)===2?-.045:-Math.min(.184,e*.53),h=Math.floor(s/3)===4?.022:0,u=[-t-.073-h,-.124,c+.048];qc(i,[-.445,-.218,c+.266],u,-1),i.bead([-t-.034-h,-.099,c+.015],[.064,.046,.067],4078645,[.16,.13,.75]),i.bead([-t-.026-h,-.064,c+.008],[.042,.053,.062],5262918,[.12,.17,.34]);for(let m=0;m<4;m++){const _=c-.043+m*.027,g=.0148-m*5e-4;i.path([[-t-.033-h,-.067,_],[-t-.014,-.093-h,_],[.014,-.084-h,_],[t-.002,-.069-h,_],[t+.014,-.043-h,_]],g,4078645,"cloth"),i.bead([t+.014,-.043-h,_],[g,g,g],5262918),i.bead([-t-.047-h,-.072,_],[.019,.021,.013],In)}const d=-t-.038-h;i.path([[d,-.075,c+.041],[d-.012,-.036,c+.018],[d-.003,-.012,c-.019],[d+.012,-.006,c-.056]],.019,5262918,"cloth"),i.bead([d+.012,-.006,c-.055],[.019,.02,.023],4078645),i.bead([d-.003,.004,c-.022],[.015,.007,.023],In,[.19,-.28,.2],"shell"),i.path([[d-.029,-.036,c+.031],[d-.021,-.005,c-.011],[d-.008,.006,c-.05]],.00115,10194806,"cloth"),i.path([[d-.028,-.096,c+.049],[d-.035,-.064,c+.041],[d-.032,-.026,c+.012]],.00135,10194806,"cloth"),i.bead([d-.014,-.068,c+.041],[.022,.036,.021],4078645,[.19,.17,.45]);for(let m=0;m<4;m++){i.bead([d-.03+m*.003,-.044+.01*m,c+.023-.008*m],[.009,.004,.017],In,[.39,-.25,.3],"shell");const _=-.081+m*.008,g=c+.054-m*.001;i.path([[d-.034,_,g-.004],[d-.027,_+.002,g+.005],[d-.016,_+.003,g+.009]],.0018,2434857,"cloth")}const p=[.086,-.121,n+.103];qc(i,[.275,-.247,.46],p,1),i.bead([.048,-.11,n+.043],[.049,.075,.051],4078645,[-.35,.3,-.2]),i.path([[.028,-.087,n+.066],[-.02,-.069,n+.059],[-.042,-.066,n+.022],[-.045,-.06,n-.013]],.019,5262918,"cloth"),i.bead([-.045,-.06,n-.013],[.019,.019,.02],5262918);for(let m=0;m<4;m++){const _=-.077-.024*m,g=n+.005*m;i.path([[.064,_,g+.031],[.053,_,g-.022],[.019,_,g-.042],[-.024,_,g-.036]],.0135,5262918,"cloth"),i.bead([-.024,_,g-.036],[.014,.014,.014],4078645)}}function Yc(i,t){H1();const e=Re[i],n=Math.floor(i/3),s=i%3,r=new qn,o=new qn;r.name=e.name,r.add(o);const a=V1(i),{b:l,f:c,eye:h,w:u,mount:d}=X1(i,o,a),p=new vn({vertexColors:!0,toneMapped:!1}),m={shell:new mi({vertexColors:!0,map:Hr,normalMap:Oa,roughness:.7,metalness:.27}),steel:new mi({vertexColors:!0,map:Hr,normalMap:Oa,roughness:.48,metalness:.46}),cloth:new mi({vertexColors:!0,map:qh,normalMap:jh,roughness:.96,metalness:0}),light:p};t&&q1(l,u,c,d,i),l.finish(o,m);const _=new Fr(new Ns({map:Yh,color:e.color,depthWrite:!1,blending:xi,toneMapped:!1}));if(_.position.set(0,.018,-c-.039),_.visible=!1,t)o.add(_);else{const M=new Si().setFromObject(o);o.position.copy(M.getCenter(new H)).negate();const b=Math.min(.86/(M.max.z-M.min.z),.64/(M.max.y-M.min.y));o.position.multiplyScalar(b),o.scale.setScalar(b)}let g=0,f=0,E=0;const S=n===2?.86:n===4?1.06:1,x=[-.072,-.035,-.098][s];function I(M,b,y,v,A,D,R){g+=M;const O=Math.sin(Math.PI*D);if(p.color.setScalar((.67-O*.46)*(1+A*2)+.04*Math.sin(g*(3+s))),!t)return;const V=A*A;_.visible=V>.014,_.material.opacity=Math.min(1,V*1.5),_.scale.setScalar((.16+.21*V)*S);const P=1-v;E=Is.damp(E,Math.min(1,b/4),13,M),f+=M*(b*1.7+4.5);const X=Math.sin(f)*E,z=Math.cos(f*2)*E,$=Math.sin(g*1.92),U=O*O,T=V*(.007+e.power*11e-5);r.position.set(P*(.178*S+X*(.009+.011*y)+.002*Math.cos(g*1.35))-.052*y-.025*U+.095*R,-h+P*(h-.187*S+.0026*$+z*(.006+.004*y))-y*.087+T-.074*U-.32*R,-.47+.055*(n===2?1:0)-.036*v+.021*y+.014*X*P+.018*V+.059*U+.1*R),r.rotation.set(P*(.102+.007*z+.005*$)+T*1.9-.036*y+.16*U-.49*R,P*(.228+.018*X)+y*.49+U*(.22+s*.054)-R*.32,P*(x+.015*X)-.43*y-(.73+s*.09)*U-.18*R+T*.4,"YXZ")}function C(){r.removeFromParent();const M=new Set(Object.values(m));r.traverse(b=>{b instanceof xe&&(b.geometry.dispose(),M.add(b.material))});for(const b of M)b.dispose();_.material.dispose(),a.dispose()}return I(0,0,0,0,0,0,0),{root:r,update:I,dispose:C}}const Vr={Forward:"KeyW",Back:"KeyS",Left:"KeyA",Right:"KeyD",Sprint:"ShiftLeft",Jump:"Space",Crouch:"KeyC",Pulse:"Mouse0",Focus:"Mouse2",Recharge:"KeyR",Utility:"KeyQ",Swap:"KeyF",Scoreboard:"Tab"},Ts=i=>Math.min(12,1+Math.floor(i/650)),Ba=["Recruit","Scout","Runner","Pathfinder","Corporal","Tracker","Sergeant","Warden","Lieutenant","Captain","Commander","Marshal"],gi=i=>String(i).padStart(2,"0"),Ir=i=>Math.floor(Math.ceil(i)/60)+":"+gi(Math.ceil(i)%60),ws=i=>i.replace("Key","").replace("Digit","").replace("Mouse0","LMB").replace("Mouse1","MMB").replace("Mouse2","RMB").replace(/(Shift|Control|Alt)(Left|Right)/,"$1 $2"),Vs=[{name:"Echo",help:"Reveal rivals on your map for 7 seconds.",color:12320611},{name:"Mist",help:"Break sight lines in a cloud for 8 seconds.",color:15201791},{name:"Mend",help:"Restore nearby teammates’ shields for 9 seconds.",color:4848604}],Zh=()=>({xp:0,tags:0,outs:0,wins:0,matches:0,streak:0,hits:0,shots:0,seconds:0,rewards:[],slot:0,kits:[{primary:0,backup:6,util:0},{primary:3,backup:9,util:1},{primary:15,backup:18,util:2}],settings:{difficulty:1,quality:1,adapt:!0,fov:71,sensitivity:50,volume:60,showFPS:!1,team:0,duration:180,keys:{...Vr}}}),Jh=[["On the clock","Complete a match",1,i=>i.matches],["Clean run","Tag three in one life",3,i=>i.streak],["Signal lock","Land 50 pulses",50,i=>i.hits],["Shift lead","Win five matches",5,i=>i.wins],["Regular","Tag 100 opponents",100,i=>i.tags]],Kh="shiftline-profile-v1";let Gr=!0;function Y1(){const i=Zh();try{const t=JSON.parse(localStorage.getItem(Kh)??"null");if(t&&t.kits?.length===3&&t.kits.every(e=>Re[e.primary]&&Re[e.backup]&&Vs[e.util]))return{...i,...t,settings:{...i.settings,...t.settings,keys:{...Vr,...t.settings.keys}}}}catch{Gr=!1}return i}function Wn(i){try{localStorage.setItem(Kh,JSON.stringify(i)),Gr=!0}catch{Gr=!1}}function jc(i,t,e){const n=Ts(i.xp);i.xp+=t,Jh.forEach(([s,,r,o],a)=>{!i.rewards.includes(a)&&o(i)>=r&&(i.rewards.push(a),i.xp+=200,e(s+"  /  +200 XP"))}),Ts(i.xp)>n&&e("Rank up  /  "+Ba[Ts(i.xp)-1]),Wn(i)}const Oe=(i,t,e)=>Math.max(t,Math.min(e,i)),Ln=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),ml=Hh.map(i=>({l:i.x-i.w*.5,r:i.x+i.w*.5,n:i.z-i.d*.5,s:i.z+i.d*.5,h:i.h}));function Zc(i,t=.36){for(let e=0;e<2;e++){for(const n of ml){if(i.x<=n.l-t||i.x>=n.r+t||i.z<=n.n-t||i.z>=n.s+t)continue;const s=i.x-Oe(i.x,n.l,n.r),r=i.z-Oe(i.z,n.n,n.s),o=s*s+r*r;if(o>0&&o<t*t){const a=t/Math.sqrt(o)-1;i.x+=s*a,i.z+=r*a}else if(!o){const a=Math.min(i.x-n.l,n.r-i.x,i.z-n.n,n.s-i.z);a===i.x-n.l?i.x=n.l-t:a===n.r-i.x?i.x=n.r+t:a===i.z-n.n?i.z=n.n-t:i.z=n.s+t}}i.x=Oe(i.x,-18+t,18-t),i.z=Oe(i.z,-26+t,26-t)}}function _i(i,t,e,n,s,r,o,a=0){const l=1/(n||1e-10),c=1/(r||1e-10),h=1/(s||1e-10);let u=Math.min(o,((n>=0?18:-18)-i)*l,((r>=0?26:-26)-e)*c,((s>=0?12:0)-t)*h);for(const d of ml){const p=(d.l-a-i)*l,m=(d.r+a-i)*l,_=(d.n-a-e)*c,g=(d.s+a-e)*c,f=Math.max(0,Math.min(p,m),Math.min(_,g),s<0?(d.h-t)*h:0);if(f>=u)continue;const E=Math.min(Math.max(p,m),Math.max(_,g),s>=0?(d.h-t)*h:u);f<=E&&(u=f)}return Math.max(0,u)}const qe=72,$h=104,qs=qe*$h,Ki=new Uint8Array(qs),zo=new Int32Array(qs),Vn=new Int32Array(qs);function Wr(i){return i%qe*.5-17.75}function Xr(i){return(i/qe|0)*.5-25.75}for(let i=0;i<qs;i++){const t=Wr(i),e=Xr(i);Math.abs(t)>17.56||Math.abs(e)>25.56||(Ki[i]=+!ml.some(n=>t>n.l-.43&&t<n.r+.43&&e>n.n-.43&&e<n.s+.43))}function Jc(i,t){const e=Oe(Math.floor((i+18)*2),1,qe-2)+qe*Oe(Math.floor((t+26)*2),1,$h-2);if(Ki[e])return e;let n=e,s=1/0;for(let r=0;r<qs;r++)if(Ki[r]){const o=(Wr(r)-i)**2+(Xr(r)-t)**2;o<s&&(s=o,n=r)}return n}const j1=[1,-1,qe,-qe,qe+1,qe-1,-qe+1,-qe-1];function Z1(i,t,e,n){const s=Jc(i,t),r=Jc(e,n);Vn.fill(-1),Vn[s]=s,zo[0]=s;let o=0,a=1;for(;o<a&&Vn[r]===-1;){const c=zo[o++];for(const h of j1){const u=c+h;if(!(!Ki[u]||Vn[u]!==-1)){if(Math.abs(h)>1&&Math.abs(h)!==qe){const d=Math.sign(h)*qe;if(!Ki[c+d]||!Ki[u-d])continue}Vn[u]=c,zo[a++]=u}}}let l=Vn[r]===-1?s:r;for(;l!==s;){const c=Wr(l)-i,h=Xr(l)-t,u=Math.hypot(c,h);if(Vn[l]===s||_i(i,.3,t,c/u,0,h/u,u,.355)>=u-.001)break;l=Vn[l]}return{x:Wr(l),z:Xr(l)}}function Kc(){const i=new Pa,t=new zs(16771263,3.4),e=new zs(14940927,4.7);return t.position.set(-3,4,2),e.position.set(2,2,-2),i.add(new Uh(15069439,10983820,1.65),t,e),i}const J1=()=>{const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);for(const[n,s]of[[0,1],[.08,1],[.23,.46],[.55,.12],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,64,64),new Xs(i)},K1=[.66,.85,1,1.18],$1=[1024,2048,2048,4096];class Q1{constructor(t){this.p=t;const e=this.renderer;e.autoClear=!1,e.info.autoReset=!1,e.shadowMap.enabled=!0,e.shadowMap.type=ka,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.toneMapping=$c,e.toneMappingExposure=1,L1(this.world,()=>{this.cacheDirty=!0}).then(()=>{this.materialsReady=!0}),this.sun=this.world.children.find(s=>s instanceof zs&&s.castShadow),this.ring.rotation.x=-Math.PI/2,this.utility.add(this.puck,this.ring,...this.mist),this.utility.visible=!1,this.world.add(this.utility);const n=new yn({uniforms:{frame:{value:this.layer.texture},px:{value:new xt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D frame;uniform vec2 px;
      void main(){
        vec3 col=texture2D(frame,v).rgb*.17;
        for(int i=0;i<12;i++){
          float a=float(i)*2.4;
          col+=texture2D(frame,v+vec2(cos(a),sin(a))*sqrt(float(i)+1.)*px).rgb*.06916666;
        }
        col=mix(col,vec3(dot(col,vec3(.25,.65,.10))),.28);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});this.quad.add(new xe(new $n(2,2),n)),this.quality(),addEventListener("resize",()=>this.resize())}p;canvas=document.querySelector("#world");renderer=new d1({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1});world=new Pa;camera=new Fe(60,1,.052,135);itemCamera=new Fe(65,1,.009,8);actorCamera=new Fe(36,1,.04,9);actor=Kc();display=Kc();hero=[];rigs=[];hand;handId=-1;item;itemId=-1;rot=0;preview=-1;menuTime=0;sun;layer=new Jn(1,1,{colorSpace:Ee});quad=new Pa;orth=new fl(-1,1,1,-1,0,1);cacheDirty=!0;materialsReady=!1;scale=1;fps=0;count=0;sample=0;running=!1;adapt=1;slow=0;fast=0;width=1;height=1;glow=J1();trails=Array.from({length:16},()=>{const t=new xh({transparent:!0,depthWrite:!1,blending:xi}),e=new de;e.setAttribute("position",new ke(new Float32Array(6),3));const n=new Wf(e,t);n.frustumCulled=!1;const s=new Fr(new Ns({map:this.glow,transparent:!0,blending:xi,depthWrite:!1}));return this.world.add(n,s),n.visible=s.visible=!1,{line:n,point:s}});utility=new qn;puck=new xe(new ol(.112,1),new mi({metalness:.52,roughness:.38}));ring=new xe(new al(.976,1,80),new vn({side:Ye,transparent:!0,opacity:.68,depthWrite:!1}));mist=Array.from({length:32},()=>new Fr(new Ns({map:this.glow,transparent:!0,depthWrite:!1,color:12240073})));pos=new H;lastYaw=0;lastPitch=0;turnLag=0;pitchLag=0;daylight=0;quality(){this.adapt=1;const t=this.p.settings.quality,e=this.sun.shadow,n=$1[t];e.mapSize.x!==n&&(e.map?.dispose(),e.map=null,e.mapSize.set(n,n)),this.renderer.shadowMap.needsUpdate=!0,this.resize()}resize(){this.width=window.innerWidth,this.height=window.innerHeight;const t=this.renderer,e=this.width/this.height,n=this.p.settings.quality;this.scale=Math.min(Math.min(devicePixelRatio,1.4)*K1[n]*this.adapt,Math.sqrt([98e4,164e4,265e4,415e4][n]/(this.width*this.height))),t.setSize(Math.round(this.width*this.scale),Math.round(this.height*this.scale),!1);for(const a of[this.camera,this.itemCamera,this.actorCamera])a.aspect=e,a.updateProjectionMatrix();const s=Math.min(1350,this.width),r=Math.round(s/e);this.layer.setSize(s,r),this.quad.children[0].material.uniforms.px.value.set(.95/s,.95/r),this.cacheDirty=!0}sampleFrame(t){if(this.count++,this.sample+=t,!(this.sample<1.25)){if(this.fps=this.count/this.sample,this.running&&this.p.settings.adapt){this.slow=this.fps<43?this.slow+1:0,this.fast=this.fps>57?this.fast+1:0;const e=Oe(this.adapt+(this.slow>=2?-.095:this.fast>=5?.04:0),.63,1);e!==this.adapt&&(this.adapt=e,this.slow=this.fast=0,this.resize())}this.count=this.sample=0}}prepare(){for(let t=0;t<2;t++){const e=Gc(t,t);this.hero.push(e),this.actor.add(e.root)}}menu(t,e=-1){this.running=!1,this.menuTime+=t;const n=this.renderer,s=this.actorCamera;if(n.info.reset(),this.cacheDirty){for(const r of this.rigs)r.root.visible=!1;for(const r of this.trails)r.line.visible=r.point.visible=!1;this.utility.visible=!1,this.camera.position.set(10,3.9,20),this.camera.fov=54,this.camera.updateProjectionMatrix(),this.camera.lookAt(-3,3.55,-2),n.setRenderTarget(this.layer),n.clear(),n.render(this.world,this.camera),n.setRenderTarget(null),this.cacheDirty=!1}if(n.clear(),n.render(this.quad,this.orth),n.clearDepth(),e>=0){const[r,o,a]=this.display.children;r.intensity=1.65,o.intensity=3.4,a.intensity=4.7,o.position.set(-3,4,2),this.itemId!==e&&(this.item?.dispose(),this.item=Yc(e,!1),this.itemId=e,this.rot=0,this.display.add(this.item.root));const l=this.item;l.update(t,0,0,0,0,0,0),l.root.rotation.set(.11,1.29+this.rot+Math.sin(this.menuTime*.5)*.09,-.045,"YXZ"),s.position.set(0,.19,Math.max(1.75,3.65/s.aspect)),s.lookAt(0,0,0),s.setViewOffset(this.width,this.height,-this.width*.185,this.height*.035,this.width,this.height),n.render(this.display,s)}else{const r=this.p.settings.team;for(let a=0;a<2;a++)this.hero[a].root.visible=a===r;const o=this.hero[r];o.root.rotation.y=2.59+Math.sin(this.menuTime*.28)*.035,o.update(t,0,0,!1,-.15,0),s.position.set(0,1.38,Math.max(2.08,2.38/s.aspect)),s.lookAt(0,1.325,0),s.setViewOffset(this.width,this.height,-this.width*.197,0,this.width,this.height),n.render(this.actor,s)}}newGame(t){this.cacheDirty=!0;for(const e of t.players.slice(1)){const n=this.rigs[e.id-1];if(n&&n.root.userData.team===e.team)continue;n&&(n.root.removeFromParent(),n.root.traverse(r=>{r instanceof La&&(r.geometry.dispose(),r.skeleton.dispose())}));const s=Gc(e.team,e.id);s.root.userData.team=e.team,this.rigs[e.id-1]=s,this.world.add(s.root)}this.hand?.dispose(),this.hand=void 0,this.handId=-1,this.sample=this.count=this.slow=this.fast=0,this.camera.fov=this.p.settings.fov,this.lastPitch=t.me.pitch,this.lastYaw=t.me.yaw,this.turnLag=this.pitchLag=0}play(t,e){this.running=!0;const n=t.me,s=this.renderer,r=this.camera;s.info.reset();const o=Math.min(1,n.speed/4)*(1-n.focus*.8)*(n.y?.18:1);r.rotation.set(n.pitch-(n.out?.13:0)+n.fire*.003,n.yaw,.004*o*Math.cos(n.phase/2)-n.vx*7e-4,"YXZ");const a=n.eye+o*.023*Math.sin(n.phase)-.055*Math.sin(n.land*Math.PI);r.position.set(n.x,n.out?1.04:a,n.z),r.fov=Ln(r.fov,this.p.settings.fov+5*n.run-(t.spec.category==="Precision"?34:17)*n.focus,18,e),r.updateProjectionMatrix(),r.updateMatrixWorld();for(const g of t.players.slice(1)){const f=this.rigs[g.id-1],E=Math.hypot(g.x-n.x,g.z-n.z),S=E>5&&_i(n.x,a,n.z,(g.x-n.x)/E,0,(g.z-n.z)/E,E)<E-.5;f.root.visible=!g.out&&!(S&&_i(n.x,Math.max(a,g.eye+.2),n.z,(g.x-n.x)/E,0,(g.z-n.z)/E,E)<E-.5),f.root.visible&&(f.root.position.set(g.x,g.y,g.z),f.root.rotation.y=g.yaw,f.update(e,g.speed,g.crouch,g.y>0,g.pitch,g.fire))}for(let g=0;g<this.trails.length;g++){const f=t.flashes[g],{line:E,point:S}=this.trails[g];if(S.visible=!!f,E.visible=!!f&&f.age<.065,!f)continue;const x=E.geometry.attributes.position;f.local?(this.pos.set(.17*(1-n.focus),-.13+.085*n.focus,-.72).applyMatrix4(r.matrixWorld),x.setXYZ(0,this.pos.x,this.pos.y,this.pos.z)):x.setXYZ(0,f.x,f.y,f.z),x.setXYZ(1,f.tx,f.ty,f.tz),x.needsUpdate=!0,E.material.color.setHex(f.color),E.material.opacity=.59*(1-f.age/.065),S.position.set(f.tx,f.ty,f.tz),S.material.color.setHex(f.color),S.scale.setScalar((f.hit?.67:.38)+f.age*2),S.material.opacity=1-f.age*8}const l=t.orb;if(this.utility.visible=!!l,l){const g=Vs[l.type].color;this.puck.position.set(l.x,l.y,l.z),this.puck.material.emissive.setHex(g),this.ring.visible=l.live,this.ring.material.color.setHex(g),this.ring.position.set(l.x,.04,l.z),this.ring.scale.setScalar(l.type===0?l.age%1*7:l.type===2?4.5:3.2),this.mist.forEach((f,E)=>{if(f.visible=l.live&&l.type===1,!f.visible)return;const S=E*2.4+l.age*.27,x=Math.sqrt(E)*.38;f.position.set(l.x+Math.cos(S)*x,.45+E%8*.33,l.z+Math.sin(S)*x),f.scale.setScalar(4.7),f.material.opacity=Math.min(.82,l.age*2,8-l.age)})}if(s.clear(),s.render(this.world,r),n.out)return;t.device!==this.handId&&(this.hand?.dispose(),this.hand=Yc(t.device,!0),this.handId=t.device,this.display.add(this.hand.root)),this.item&&(this.item.root.visible=!1),this.hand.root.visible=!0,this.hand.update(e,n.speed,n.run,n.focus,n.fire,t.charge?1-t.charge/t.spec.recovery:0,t.swap);const c=1-n.focus*.94;this.turnLag=Oe(this.turnLag*Math.exp(-e*14)+n.yaw-this.lastYaw,-.15,.15),this.pitchLag=Oe(this.pitchLag*Math.exp(-e*14)+n.pitch-this.lastPitch,-.12,.12),this.lastYaw=n.yaw,this.lastPitch=n.pitch;const h=this.hand.root;h.position.x+=c*(this.turnLag*.095+.017-.035*n.run),h.position.y-=c*(this.pitchLag*.135+.006*n.vy+.029*Math.sin(Math.PI*n.land)),h.rotation.z-=this.turnLag*.32*c,h.rotation.y-=this.turnLag*.31*c;const u=Math.abs(n.x-.69*(13.16-a-.229*Math.abs(n.x-7))),d=u>1.34&&u<4.58||u>9.41&&u<13.29||n.x<-13&&Math.abs(n.z)<6.5;this.daylight=Ln(this.daylight,+d,11,e);const[p,m,_]=this.display.children;p.intensity=.92+this.daylight*.5,m.position.set(-.69,1,-.46).transformDirection(r.matrixWorldInverse),m.intensity=1.05+this.daylight*3.85,_.intensity=1.1+this.daylight*.83,s.clearDepth(),s.render(this.display,this.itemCamera),this.hand.root.visible=!1,this.item&&(this.item.root.visible=!0)}}const gl=["Harbor","Forge"],t_=["You","Kestrel","Patch","Flint","Cinder","Locke","Rook","Atlas"];class e_{constructor(t,e){this.id=t,this.team=e,this.name=t_[t]}id;team;x=0;z=0;y=0;vx=0;vy=0;vz=0;yaw=0;pitch=0;speed=0;crouch=0;run=0;focus=0;phase=0;step=0;land=0;hp=100;out=0;safe=0;hit=0;fire=0;cool=0;seen=0;tags=0;outs=0;streak=0;best=0;target=-1;think=0;wait=0;pathTime=0;dest={x:0,z:0};strafe=1;change=0;name;get eye(){return this.y+1.59-this.crouch*.49}}class n_{constructor(t,e,n){this.p=t,this.audio=e,this.notify=n,this.time=t.settings.duration,this.limit=this.time===60?12:this.time===180?30:50,this.initXP=t.xp,this.kit={...t.kits[t.slot]};for(let s=0;s<8;s++){const r=new e_(s,s<4?t.settings.team:1-t.settings.team);this.players.push(r),this.spawn(r,!0)}}p;audio;notify;players=[];scores=[0,0];time;limit;elapsed=0;done=!1;shots=0;hits=0;initXP;kit;selected=0;ammo=[0,0];charge=0;swap=0;utilWait=0;orb=null;flashes=[];feed=[];keys=new Set;taps=new Set;marker=0;tagMessage="";messageTime=0;ouch=0;incoming=0;lastTagger="";get me(){return this.players[0]}get device(){return this.selected===0?this.kit.primary:this.kit.backup}get spec(){return Re[this.device]}get echo(){return this.orb?.live&&this.orb.type===0}spawn(t,e){const n=t.team===0?1:-1;if(t.x=[-1.96,-5,5,10][t.id%4]*n,t.z=22*n,!e){let s=-1;for(const r of[-14,-9,-5,0,5,9,14]){let o=Math.random()*5,a=40;for(const l of this.players)if(l!==t&&!l.out){const c=Math.hypot(l.x-r,l.z-t.z);c<1.4&&(o-=30),t.team!==l.team&&(a=Math.min(a,c))}o+a>s&&(t.x=r,s=o+a)}}Zc(t),t.yaw=t.team===0?0:Math.PI,t.vx=t.vy=t.vz=t.y=t.pitch=t.hit=t.cool=t.crouch=t.run=t.focus=t.fire=t.phase=t.land=t.seen=0,t.think=.08*t.id,t.target=-1,t.pathTime=0,t.change=0,t.safe=1.9,t.hp=100,t.id||(this.selected=0,this.charge=this.utilWait=0,this.swap=.36,this.ammo=[Re[this.kit.primary].capacity,Re[this.kit.backup].capacity])}look(t,e){const n=this.me;if(n.out||this.done)return;const s=45e-6*this.p.settings.sensitivity*(1-.42*n.focus);n.yaw-=t*s,n.pitch=Oe(n.pitch-e*s,-1.36,1.36)}press(t){this.keys.has(t)||this.taps.add(t),this.keys.add(t)}clear(){this.keys.clear(),this.taps.clear()}canSee(t,e){const n=e.x-t.x,s=e.z-t.z,r=e.eye-.18-t.eye,o=Math.hypot(n,r,s);if(!o||_i(t.x,t.eye,t.z,n/o,r/o,s/o,o)<o-.03)return!1;const a=this.orb;if(a?.live&&a.type===1){const l=Oe(((a.x-t.x)*n+(a.z-t.z)*s)/(n*n+s*s),0,1);if((t.x+l*n-a.x)**2+(t.z+l*s-a.z)**2<10)return!1}return!0}move(t,e,n,s){const r=t.y>0?3:e||n?17:22;t.vx=Ln(t.vx,e,r,s),t.vz=Ln(t.vz,n,r,s);const o=t.x,a=t.z;t.x+=t.vx*s,t.z+=t.vz*s;for(const l of this.players)if(l!==t&&!l.out){const c=t.x-l.x,h=t.z-l.z,u=Math.hypot(c,h);if(u>0&&u<.76){const d=(.76-u)/u*(t.id?.65:.38);t.x+=c*d,t.z+=h*d}}Zc(t),t.speed=Math.min(7,Math.hypot(t.x-o,t.z-a)/s),t.y>0||t.vy>0?(t.vy-=17*s,t.y+=t.vy*s,t.y<=0&&(t.y=t.vy=0,t.land=1,t.id||this.audio.play("land"))):(t.phase+=t.speed*s*2.22,t.step-=t.speed*s,t.step<=0&&t.speed>.5&&(t.step=t.run>.5?1.65:1.36,t.id?Math.hypot(t.x-this.me.x,t.z-this.me.z)<13&&this.audio.play("step",t.x,t.z):this.audio.play("step")))}input(t,e){const n=u=>this.keys.has(u)||this.taps.has(u),s=+n("Right")-+n("Left"),r=+n("Forward")-+n("Back");this.taps.has("Swap")&&!this.swap&&(this.selected=1-this.selected,this.swap=1,this.charge=0,this.audio.play("click")),this.swap=Math.max(0,this.swap-3.65*e);const o=this.spec;this.charge>0&&(this.charge=Math.max(0,this.charge-e),this.charge||(this.ammo[this.selected]=o.capacity)),!this.charge&&!this.swap&&(this.taps.has("Recharge")||!this.ammo[this.selected])&&this.ammo[this.selected]<o.capacity&&(this.charge=o.recovery,this.audio.play("charge"));const a=r>0&&n("Sprint")&&!n("Crouch")&&!n("Focus")&&!n("Pulse")&&!this.charge;t.run=Ln(t.run,+a,11,e),t.focus=Ln(t.focus,+(n("Focus")&&!this.charge&&!this.swap),16,e),t.crouch=Ln(t.crouch,+n("Crouch"),15,e);const l=(4+2.35*t.run-1.95*t.crouch)*(1-.36*t.focus)/Math.max(1,Math.hypot(s,r));this.taps.has("Jump")&&!t.y&&!n("Crouch")&&(t.vy=4.5,this.audio.play("jump"));const c=Math.sin(t.yaw),h=Math.cos(t.yaw);if(this.move(t,(h*s-c*r)*l,(-c*s-h*r)*l,e),this.audio.listener(t.x,t.z,t.yaw),n("Pulse")&&t.cool<=0&&!this.charge&&!this.swap&&this.ammo[this.selected]){this.ammo[this.selected]--,this.shots++,this.p.shots++,t.cool=1/o.rate+Math.max(-e,t.cool);const u=o.spread*(1.05+t.speed*.08-.76*t.focus-.17*t.crouch);this.pulse(t,t.yaw+u*(2*Math.random()-1),t.pitch+u*(2*Math.random()-1),o.power,o.reach)}this.taps.has("Utility")&&!this.utilWait&&!this.orb&&(this.orb={x:t.x,y:t.eye-.1,z:t.z,vx:-c*12,vy:3+Math.sin(t.pitch)*9,vz:-h*12,age:0,type:this.kit.util,live:!1},this.audio.play("utility"),this.utilWait=23)}utility(t){this.utilWait=Math.max(0,this.utilWait-t);const e=this.orb;if(e)if(e.age+=t,e.live){if(e.type===2)for(const n of this.players)n.team===this.me.team&&!n.out&&Math.hypot(e.x-n.x,e.z-n.z)<4.5&&(n.hp=Math.min(100,n.hp+32*t));e.age>=7+e.type&&(this.orb=null)}else{e.vy-=15*t;const n=Math.hypot(e.vx,e.vy,e.vz),s=_i(e.x,e.y,e.z,e.vx/n,e.vy/n,e.vz/n,n*t,.08);e.x+=e.vx*s/n,e.y+=e.vy*s/n,e.z+=e.vz*s/n,(s<n*t||e.age>1.5)&&(e.live=!0,e.age=0,e.y=Math.max(.12,e.y),this.audio.play("utility",e.x,e.z))}}bot(t,e){const n=t.team===this.me.team?1:this.p.settings.difficulty;t.think-=e,t.pathTime-=e,t.wait-=e,t.change-=e;let s=this.players[t.target];if(t.think<=0||s?.out){t.think=.13+Math.random()*.09;let p=1/0,m=-1;for(const _ of this.players){if(_.out||_.team===t.team)continue;const f=Math.hypot(t.x-_.x,t.z-_.z)+(this.canSee(t,_)?0:38)+(_.safe?20:0)-(_.id===t.target?2:0);f<p&&(p=f,m=_.id)}m!==t.target&&(t.wait=.47-.105*n+Math.random()*.26,t.pathTime=0),t.target=m,s=this.players[m]}if(!s){this.move(t,0,0,e);return}const r=s.x-t.x,o=s.z-t.z,a=Math.max(.01,Math.hypot(r,o)),l=a<31&&this.canSee(t,s);t.change<=0&&(t.change=.85+Math.random()*1.7,t.strafe=Math.random()<.5?-1:1,!l&&Math.random()<.085&&!t.y&&(t.vy=4.2)),t.crouch=Ln(t.crouch,+(l&&t.change>1.65&&a>9),10,e);let c=r,h=o;l||((t.pathTime<=0||Math.hypot(t.dest.x-t.x,t.dest.z-t.z)<.27)&&(t.pathTime=.42+Math.random()*.18,t.dest=Z1(t.x,t.z,s.x,s.z)),c=t.dest.x-t.x,h=t.dest.z-t.z);const u=Math.atan2(-c,-h),d=Math.atan2(Math.sin(u-t.yaw),Math.cos(u-t.yaw));if(t.yaw+=Oe(d,-e*5,e*5),t.pitch=Ln(t.pitch,l?Math.atan2(s.eye-.32-t.eye,a):0,9,e),l){if(t.wait<=0&&t.cool<=0&&Math.abs(d)<.11){const _=[.122,.071,.039][n]*(.54+Math.min(1,a/9));this.pulse(t,t.yaw+(Math.random()-.5)*_*2,t.pitch+(Math.random()-.5)*_*1.65,[14,18,21][n],21),t.cool=.19+Math.random()*.135-.034*n}const p=Oe((a-8)*.42,-1.6,2.6),m=t.strafe*(t.crouch>.4?.35:1.42);c=(r*p-o*m)/a,h=(o*p+r*m)/a}else{const p=(3.6+t.id%3*.35)/Math.max(.12,Math.hypot(c,h));c*=p,h*=p;for(const m of this.players)if(m!==t&&!m.out){const _=t.x-m.x,g=t.z-m.z,f=_*_+g*g;f<2.5&&(c+=_/(f+.02)*1.4-g*.65,h+=g/(f+.02)*1.4+_*.65)}}this.move(t,c,h,e)}pulse(t,e,n,s,r){const o=-Math.sin(e)*Math.cos(n),a=Math.sin(n),l=-Math.cos(e)*Math.cos(n),c=t.eye;let h=_i(t.x,c,t.z,o,a,l,68),u;for(const m of this.players){if(m.out||m.team===t.team)continue;const _=m.x-t.x,g=m.z-t.z,f=(_*o+g*l)/(o*o+l*l);if(f<=0||f>h+.12)continue;const E=c+f*a-m.y,S=E>m.eye-m.y-.13?.245:.369;E<0||E>m.eye-m.y+.23||(_-o*f)**2+(g-l*f)**2>S*S||(h=f,u=m)}t.safe=0,t.fire=1,t.seen=1.25,t.id?this.audio.play("pulse",t.x,t.z,t.id):this.audio.play("pulse",void 0,void 0,this.device);const d=t.team===0?8182015:16748622;if(this.flashes.push({x:t.x+o*.62,y:c-.25,z:t.z+l*.62,tx:t.x+o*h,ty:c+a*h,tz:t.z+l*h,color:t.id?d:parseInt(this.spec.color.slice(1),16),age:0,local:!t.id,hit:!!u}),!u||u.safe)return;const p=u;p.hp=Math.max(0,p.hp-s*Oe(r/h,.4,1)),p.hit=3.3,t.id||(this.marker=.16,this.hits++,this.p.hits++,this.audio.play("hit")),p.id||(this.incoming=Math.atan2(t.x-p.x,p.z-t.z)+p.yaw,this.ouch=.64,this.audio.play("ouch")),p.hp||(p.out=2.7,p.outs++,p.streak=0,t.tags++,t.streak++,t.best=Math.max(t.streak,t.best),this.scores[t.team]++,this.feed.unshift({by:t.id,to:p.id,until:this.elapsed+4}),this.feed.length=Math.min(this.feed.length,4),t.id||(this.p.tags++,this.p.streak=Math.max(this.p.streak,t.streak),this.tagMessage=p.name,this.messageTime=1.6,this.audio.play("tag"),jc(this.p,100,this.notify)),p.id||(this.p.outs++,this.lastTagger=t.name,Wn(this.p)))}tick(t){if(!this.done){this.elapsed+=t,this.time=Math.max(0,this.time-t),this.p.seconds+=t,this.marker=Math.max(0,this.marker-t),this.messageTime=Math.max(0,this.messageTime-t),this.ouch=Math.max(0,this.ouch-t),this.utility(t);for(let e=this.flashes.length-1;e>=0;e--)(this.flashes[e].age+=t)>.125&&this.flashes.splice(e,1);for(const e of this.players){if(e.out){e.out=Math.max(0,e.out-t),e.out||this.spawn(e,!1);continue}if(e.land=Math.max(0,e.land-t*5),e.safe=Math.max(0,e.safe-t),e.fire=Math.max(0,e.fire-t*8),e.cool-=t,e.seen=Math.max(0,e.seen-t),e.hit=Math.max(0,e.hit-t),e.hit||(e.hp=Math.min(100,e.hp+24*t)),e.id?this.bot(e,t):this.input(e,t),this.scores.includes(this.limit))break}if(this.taps.clear(),!this.time||this.scores.includes(this.limit)){this.done=!0,this.p.matches++;const e=this.scores[this.me.team]>this.scores[1-this.me.team];e&&this.p.wins++,jc(this.p,e?400:250,this.notify),this.audio.play("end")}}}}const i_=""+new URL("hall-DrM6I9Lx.wav",import.meta.url).href;function s_(i,t,e){const s=new Float32Array(24e3);let r=0,o=28383+e;const a=()=>((o=Math.imul(1664525,o)+1013904223|0)>>>0)/2147483648-1;function l(h,u,d,p,m,_,g){const f=Math.round(h*24e3),E=Math.round(24e3*u);let S=0,x=0,I=0;for(let C=0;C<E;C++){const M=C/E,b=_+(m-_)*(1-M)**3,y=Math.min(.94,b*5/24e3),v=C/24e3;S+=Math.PI*2*b/24e3,x+=(a()-x)*y,I+=(x-I)*y*.19;const A=Math.sin(S)*(1-g)+(x-I)*g*2.1/Math.sqrt(y),D=Math.min(1,v/d)*(1-M)**2;s[f+C]+=p*D*A}r=Math.max(f+E,r)}switch(t){case"hover":l(0,.042,.002,.08,1900,550,.88);break;case"click":l(0,.064,.001,.22,1200,500,.54),l(.021,.074,.001,.14,2650,194,.91);break;case"pulse":{const h=Math.floor(e/3),u=[740,1340,1560,480,510,1970,807,2470][h]*[1,1.19,.76][e%3],d=[.21,.137,.17,.26,.225,.34,.25,.28][h];l(0,.078,.001,.31,4700,640,.85),l(.002,d,.002,.33,u,130,.41),l(0,d*.93,.004,.33,187,64,.16),l(.035,d,.016,.112,2e3,477,.93);break}case"hit":l(0,.091,.001,.38,3470,1400,.44),l(.02,.065,.002,.25,5900,1400,.97);break;case"tag":l(0,.125,.001,.39,2030,236,.38),l(.045,.28,.002,.28,6100,380,.92),l(.049,.21,.004,.29,155,69,.18);break;case"ouch":l(0,.4,.002,.54,169,47,.39),l(0,.235,.002,.24,640,118,1);break;case"step":l(0,.135,.002,.2,192,85,.63),l(.014,.17,.01,.078,2110,820,1),l(.065,.107,.01,.067,575,160,.98);break;case"jump":l(0,.29,.068,.12,470,1540,1),l(.014,.16,.01,.094,180,78,.78);break;case"land":l(0,.32,.006,.34,163,71,.56),l(.021,.23,.019,.157,2540,462,1);break;case"charge":l(0,.133,.002,.19,2063,413,.8),l(.068,.646,.2,.174,345,1794,.65),l(.39,.21,.002,.15,3420,513,.88);break;case"utility":l(0,.39,.021,.31,560,88,.87),l(.066,.56,.009,.24,2640,238,.79);break;case"end":l(0,.96,.04,.49,111,33,.49),l(0,.71,.003,.24,4200,296,.97);break;case"rank":l(0,.42,.051,.27,418,3430,.98),l(.16,.43,.003,.26,2167,813,.59),l(.16,.33,.008,.25,117,59,.28);break}const c=i.createBuffer(1,r,24e3);return c.copyToChannel(s.subarray(0,r),0),c}class r_{ctx;master;room;wash;clips=new Map;active=!1;level=.75;voices=0;lastHover=-1;start(){if(!(typeof AudioContext>"u")){if(!this.ctx){let t;try{t=new AudioContext({latencyHint:"interactive"})}catch{return}this.ctx=t;const e=this.master=t.createGain(),n=this.room=t.createGain(),s=this.wash=t.createGain();e.gain.value=this.level;const r=t.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=7,r.attack.value=.002,r.release.value=.14,e.connect(r).connect(t.destination),s.gain.value=this.active?.32:.19,s.connect(e),n.connect(e);for(const o of[-1,1]){const a=t.createDelay(.18),l=t.createBiquadFilter(),c=t.createGain(),h=t.createStereoPanner();a.delayTime.value=o<0?.049:.097,l.frequency.value=2639,c.gain.value=o<0?.22:.145,h.pan.value=.66*o,n.connect(a).connect(l).connect(c).connect(h).connect(e)}fetch(i_).then(o=>o.arrayBuffer()).then(o=>t.decodeAudioData(o)).then(o=>{const a=t.createBufferSource();a.buffer=o,a.loop=!0,a.connect(s),a.start()}).catch(()=>{})}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}volume(t){this.level=Math.min(1,Math.max(0,t)),this.ctx&&this.master.gain.setTargetAtTime(this.level,this.ctx.currentTime,.02)}match(t){this.active=t,this.ctx&&this.wash.gain.setTargetAtTime(t?.32:.19,this.ctx.currentTime,.36)}listener(t,e,n){if(!this.ctx)return;const s=this.ctx.listener;s.positionX?(s.positionX.value=t,s.positionZ.value=e,s.forwardX.value=-Math.sin(n),s.forwardZ.value=-Math.cos(n)):(s.setPosition(t,0,e),s.setOrientation(-Math.sin(n),0,-Math.cos(n),0,1,0))}play(t,e,n,s=0){const r=this.ctx;if(!r||this.level<=0||this.voices>=32)return;const o=e!==void 0&&n!==void 0;if(o&&this.voices>=24)return;if(t==="hover"){if(r.currentTime-this.lastHover<.046)return;this.lastHover=r.currentTime}const a=t==="pulse"?Math.min(23,Math.max(0,s|0)):0,l=t+a;let c=this.clips.get(l);c||(c=s_(r,t,a),this.clips.set(l,c));const h=r.createBufferSource();h.buffer=c;const u=t==="step"?165:t==="pulse"?54:12;h.detune.value=(Math.random()-.5)*u;let d;o?(d=r.createPanner(),d.panningModel="equalpower",d.distanceModel="inverse",d.refDistance=2.5,d.rolloffFactor=.88,d.setPosition(e,0,n),h.connect(d).connect(this.room)):h.connect(t==="pulse"||t==="utility"||t==="land"?this.room:this.master),this.voices++,h.onended=()=>{this.voices--,h.disconnect(),d?.disconnect()},h.start()}}const o_={play:"M6 3L20 12L6 21Z",kit:"M3 8H21V20H3ZM8 8V4H16V8M3 13H21M8 11V15M16 11V15",rank:"M2 6L12 11L22 6M2 11L12 16L22 11M2 16L12 21L22 16M12 2L14 5L12 7L10 5Z",stats:"M3 20V13H7V20ZM10 20V4H14V20ZM17 20V9H21V20Z",settings:"M2 6H6M10 6H22M6 4H10V8H6ZM2 12H14M18 12H22M14 10H18V14H14ZM2 18H8M12 18H22M8 16H12V20H8Z",arrow:"M3 12H20M14 5L21 12L14 19",back:"M21 12H4M10 5L3 12L10 19",full:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",sound:"M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",mute:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9",map:"M12 22Q4 14 4 9A8 8 0 0 1 20 9Q20 14 12 22ZM9 9A3 3 0 1 0 15 9A3 3 0 1 0 9 9",lock:"M5 11H19V21H5ZM8 11V8A4 4 0 0 1 16 8V11M12 14V18",shield:"M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 11L11 14L17 8",close:"M4 4L20 20M20 4L4 20",mark:"M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22",refresh:"M20 9A8.5 8.5 0 1 0 20 16M20 3V9H14",check:"M3 12L9 18L21 5",turn:"M3 12C3 5 21 5 21 12S3 19 3 12M3 7V12H8",pause:"M6 3H9V21H6ZM15 3H18V21H15Z"},vi=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" stroke-width="1.8" stroke-linejoin="round"><path d="'+o_[i]+'"/></svg>',a_='<svg class="logo" viewBox="0 0 42 31" fill="currentColor" aria-hidden="true"><path d="M14 0H42L38 8H10ZM9 11H35L31 19H5ZM4 22H26L22 30H0Z"/></svg>',l_=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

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
https://polyhaven.com/a/rusty_metal_04`,c_={home:"Main menu",play:"Play",kits:"Loadouts",progress:"Progression",stats:"Statistics",options:"Settings",pause:"Paused",result:"Match summary",game:"",licenses:"Licenses"},be=(i,t,e="",n="")=>'<button class="'+n+'" data-action="'+i+'">'+(e?vi(e):"")+"<span>"+t+"</span></button>",dn=(i,t,e,n=!1)=>be(i,t+vi("arrow"),e,"menurow "+(n?"primary":"")),ln=(i,t,e)=>'<div class="segments">'+i.map((n,s)=>be(e+"-"+s,n,"",t===s?"active":"")).join("")+"</div>",ko=i=>'<div class="bar"><i style="width:'+Math.min(100,100*i)+'%"></i></div>',tn=i=>'<div class="small">'+i+"</div>",Qe=(i,t)=>'<div class="stat">'+tn(i)+"<strong>"+t+"</strong></div>",Rn=i=>"<h2>"+i+"</h2>",Cn=(i,t)=>'<div class="group">'+tn(i)+t+"</div>",Ho=i=>'<div class="actions">'+i.join("")+"</div>",Vo=(i,t)=>(t?Math.round(100*i/t):0)+"%",h_=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Qh(i){return'<div class="tables">'+[i.me.team,1-i.me.team].map(t=>{const e=i.players.filter(n=>n.team===t).sort((n,s)=>s.tags-n.tags||n.outs-s.outs);return'<div class="team t'+t+'"><h3>'+gl[t]+" <b>"+i.scores[t]+'</b></h3><div class="tr"><span>Player</span><span>Tags</span><span>Outs</span><span>Best</span></div>'+e.map(n=>'<div class="tr '+(n.id?"":"you")+'"><span>'+n.name+"</span><b>"+n.tags+"</b><b>"+n.outs+"</b><b>"+n.best+"</b></div>").join("")+"</div>"}).join("")+"</div>"}class u_{constructor(t){this.p=t}p;page="home";bind=null;tab=0;focusSlot=0;inspect=0;target=document.querySelector("#ui");match=null;show(t=this.page){this.page=t;const e=this.p,n=e.settings,s=Ts(e.xp),r=e.kits[e.slot],o=this.match;if(document.body.dataset.page=t,t==="game"){this.target.innerHTML="";return}const a="<header><div>"+a_+"<em></em>"+c_[t]+'</div><div class="profile">'+vi("rank")+"<div>"+Ba[s-1]+" &nbsp; <b>LV "+gi(s)+"</b>"+ko(s===12?1:e.xp%650/650)+"</div></div></header>",l="<footer><div>"+(t==="home"?be("full","Fullscreen","full")+be("sound",n.volume?"Sound on":"Sound off",n.volume?"sound":"mute"):be("back","Back","back")+"<kbd>Esc</kbd>")+'</div><div class="status"><i></i>'+(Gr?"Local profile":"Progress won’t save")+"</div></footer>";let c="";if(t==="home")c='<main class="home"><h1>SHIFT<span>LINE</span></h1><div class="subtitle"><i></i>TEAM TAG &nbsp; / &nbsp; 4 V 4</div><nav>'+dn("play","Play","play",!0)+dn("kits","Loadouts","kit")+dn("progress","Progression","rank")+dn("stats","Statistics","stats")+dn("options","Settings","settings")+'</nav></main><aside class="location">'+vi("map")+"<div>"+tn("Map  /  01")+"Transfer Hall 08</div></aside>";else if(t==="play")c='<main class="side">'+tn("Transfer Hall 08 &nbsp; / &nbsp; 4 v 4")+Rn("Team tag")+"<p>Tag rivals to score for your team. First to "+(n.duration===60?12:n.duration===180?30:50)+" wins, or lead when time runs out.</p>"+Cn("Your team",ln(gl,n.team,"team"))+Cn("Bot difficulty",ln(["Rookie","Regular","Veteran"],n.difficulty,"difficulty"))+Cn("Time limit",ln(["1 min","3 min","5 min"],[60,180,300].indexOf(n.duration),"duration"))+Cn("Loadout",ln(e.kits.map(h=>Re[h.primary].name),e.slot,"slot"))+dn("start","Start match","play",!0)+'</main><aside class="tip">'+tn("Controls")+["Forward","Sprint","Jump","Crouch","Pulse","Focus","Swap","Utility","Recharge","Scoreboard"].map(h=>"<div><kbd>"+(h==="Forward"?[n.keys.Forward,n.keys.Left,n.keys.Back,n.keys.Right].map(ws).join(" "):ws(n.keys[h]))+"</kbd>"+(h==="Forward"?"Move":h)+"</div>").join("")+"</aside>";else if(t==="kits"){const h=Re[this.inspect],u=[r.primary,r.backup][this.focusSlot],d=Re.map((p,m)=>({g:p,i:m})).filter(p=>p.g.category===h.category);c='<main class="side kits">'+Rn("Loadouts")+Cn("Active kit",ln(["Kit 01","Kit 02","Kit 03"],e.slot,"slot"))+Cn("Device slot",ln([Re[r.primary].name,Re[r.backup].name],this.focusSlot,"focus"))+'<div class="categories">'+Re.filter((p,m)=>m%3===0).map((p,m)=>be("category-"+m,p.category,"",h.category===p.category?"active":"")).join("")+'</div><div class="devices">'+d.map(({i:p,g:m})=>be("inspect-"+p,m.name+"<small>"+(m.level>s?vi("lock")+" LV "+m.level:p===u?"Equipped":"")+"</small>","",p===this.inspect?"current":"")).join("")+"</div>"+Cn("Throwable utility",ln(Vs.map(p=>p.name),r.util,"util"))+"<p>"+Vs[r.util].help+'</p></main><aside class="itemname">'+tn(h.category+" &nbsp; / &nbsp; "+gi(this.inspect+1))+Rn(h.name)+'</aside><div class="turn">'+be("rotate","Rotate","turn")+'</div><aside class="info"><div class="metrics">'+[["Power",h.power/100],["Rate",h.rate/17],["Reach",h.reach/56],["Charge",h.capacity/80]].map(([p,m])=>"<div>"+tn(String(p))+ko(+m)+"</div>").join("")+"</div>"+(h.level>s?be("locked","Unlocks at level "+h.level,"lock","locked"):u===this.inspect?be("locked","Equipped","check","equipped"):be("equip","Equip device","check","primary"))+"</aside>"}else if(t==="options"){const h=(u,d,p,m)=>"<label>"+d+'<input type="range" min="'+p+'" max="'+m+'" value="'+n[u]+'" data-setting="'+u+'"><output>'+n[u]+"</output></label>";c='<main class="panel options">'+Rn("Settings")+ln(["General","Controls"],this.tab,"tab")+(this.tab===0?Cn("Graphics quality",ln(["Low","Medium","High","Ultra"],n.quality,"quality"))+h("fov","Field of view",65,105)+h("sensitivity","Mouse sensitivity",5,100)+h("volume","Volume",0,100)+'<div class="toggle">Adaptive resolution'+ln(["Off","On"],+n.adapt,"adapt")+'</div><div class="toggle">Frame counter'+ln(["Off","On"],+n.showFPS,"fps")+"</div>"+Ho([be("licenses","Licenses"),be("reset","Reset settings","refresh")]):"<p>"+(this.bind?"Press a key or mouse button for "+this.bind+". Esc cancels.":"Select an action to rebind its key or mouse button.")+'</p><div class="keygrid">'+Object.keys(n.keys).map(u=>be("bind-"+u,u+"<kbd>"+(this.bind===u?"…":ws(n.keys[u]))+"</kbd>","",this.bind===u?"active":"")).join("")+"</div>"+Ho([be("resetkeys","Reset controls","refresh")]))+"</main>"}else if(t==="progress"){const h=Re.filter(u=>u.level===s+1).map(u=>u.name);c='<main class="panel">'+tn("Level "+gi(s)+" / 12")+Rn(Ba[s-1])+'<div class="spread"><b>'+e.xp.toLocaleString()+" XP</b>"+tn(s===12?"Maximum rank":650-e.xp%650+" XP to next rank")+"</div>"+ko(s===12?1:e.xp%650/650)+"<p>"+(h.length?"Next unlocks &nbsp; "+h.join(" · "):"All devices unlocked")+"</p>"+Cn("Challenges &nbsp; / &nbsp; 200 XP each",Jh.map(([u,d,p,m],_)=>'<div class="challenge '+(e.rewards.includes(_)?"completed":"")+'"><b>'+u+"</b><span>"+d+"</span><strong>"+Math.min(p,m(e))+" / "+p+"</strong></div>").join(""))+"</main>"}else if(t==="stats")c='<main class="panel">'+tn("Local profile")+Rn("Career record")+'<div class="grid">'+Qe("Matches",e.matches)+Qe("Wins",e.wins)+Qe("Win rate",Vo(e.wins,e.matches))+Qe("Tags",e.tags)+Qe("Outs",e.outs)+Qe("Best streak",e.streak)+Qe("Accuracy",Vo(e.hits,e.shots))+Qe("Time played",Ir(e.seconds))+Qe("Total XP",e.xp)+"</div></main>";else if(t==="pause")c='<main class="side">'+tn("Team tag &nbsp; / &nbsp; "+Ir(o.time))+Rn("Paused")+dn("resume","Resume","play",!0)+dn("options","Settings","settings")+dn("start","Restart match","refresh")+dn("leave","Leave match","back")+"</main>";else if(t==="result"&&o){const h=o.scores[o.me.team]-o.scores[1-o.me.team];c='<main class="panel result">'+tn("Transfer Hall 08 &nbsp; / &nbsp; "+Ir(o.elapsed))+Rn(h===0?"Draw":h>0?"Victory":"Defeat")+Qh(o)+'<div class="grid">'+Qe("Accuracy",Vo(o.hits,o.shots))+Qe("Best streak",o.me.best)+Qe("XP earned","+"+(e.xp-o.initXP))+"</div>"+Ho([be("leave","Main menu","back"),be("start","Play again","refresh","primary")])+"</main>"}else t==="licenses"&&(c='<main class="panel">'+Rn("Licenses")+"<pre>"+h_(l_)+"</pre></main>");this.target.innerHTML='<div class="shade"></div>'+a+c+l}}const Ie=i=>document.getElementById(i);function pn(i,t){const e=Ie(i);e.textContent!==t&&(e.textContent=t)}class f_{root=Ie("hud");map;next=0;log="";lastId=-1;constructor(){this.root.innerHTML=`<div id="shadow"></div><div id="impact"><div></div></div>
      <div class="matchtime"><div class="seal">${vi("rank")}</div><div class="time"><strong id="timer"></strong><small id="goal"></small></div><div id="blue"></div><div id="red"></div></div>
      <div class="radar"><canvas id="radar" width="260" height="260"></canvas><div>Transfer Hall 08</div></div>
      <div id="feed"></div><div id="labels">${Array.from({length:7},(t,e)=>'<div id="player'+(e+1)+'"></div>').join("")}</div>
      <div id="cross"><i></i><i></i><i></i><i></i><b></b></div>
      <div id="mark">×</div><div id="tag"></div>
      <div id="hint"></div>
      <div class="vitals">${vi("shield")}<div><div id="vitalText"></div><div class="bar"><i></i></div></div></div>
      <div class="device"><div id="util"></div><div><div id="device"></div><div id="ammo"></div></div></div>
      <div id="out"></div><div id="board" hidden></div><div id="perf"></div>`,this.map=Ie("radar").getContext("2d")}radar(t){const e=t.me,n=this.map;n.clearRect(0,0,260,260),n.save(),n.translate(130,130),n.rotate(e.yaw),n.scale(7.25,7.25),n.translate(-e.x,-e.z),n.fillStyle="#81998782",n.fillRect(-18,-26,36,52),n.strokeStyle="#b0c7b939",n.lineWidth=.083;for(let r=-18;r<18;r+=4)for(let o=-26;o<26;o+=4)n.strokeRect(r,o,4,4);n.strokeStyle="#deeed8b8",n.lineWidth=.26,n.strokeRect(-18,-26,36,52),n.fillStyle="#1b2528d4";for(const r of Hh)n.fillRect(r.x-r.w/2,r.z-r.d/2,r.w,r.d),n.strokeRect(r.x-r.w/2,r.z-r.d/2,r.w,r.d);for(const r of t.players)!r.id||r.out||r.team!==e.team&&!t.echo&&!r.seen||(r.team===e.team?(n.save(),n.translate(r.x,r.z),n.rotate(-r.yaw),n.fillStyle="#a4f89c",n.strokeStyle="#243828",n.beginPath(),n.moveTo(0,-1.1),n.lineTo(.73,.7),n.lineTo(0,.43),n.lineTo(-.73,.7),n.closePath(),n.fill(),n.stroke(),n.restore()):(n.fillStyle="#ff8136",n.beginPath(),n.arc(r.x,r.z,.75,0,Math.PI*2),n.fill()));n.restore(),n.fillStyle="#fff9d9",n.beginPath(),n.moveTo(130,116),n.lineTo(140,139),n.lineTo(130,135),n.lineTo(120,139),n.fill();const s=n.createLinearGradient(0,130,0,15);s.addColorStop(0,"#ffffdf65"),s.addColorStop(1,"#ffffdf00"),n.fillStyle=s,n.beginPath(),n.moveTo(130,120),n.lineTo(21,10),n.lineTo(239,10),n.fill()}update(t,e,n){const s=t.me,r=t.p.settings,o=t.keys.has("Scoreboard");if(this.root.hidden=!1,Ie("board").hidden=!o,this.next<=t.elapsed||this.next>t.elapsed+.2){this.next=t.elapsed+.075,this.radar(t),pn("timer",Ir(t.time)),pn("goal","First to "+t.limit);for(const h of[0,1]){const u=Ie(h?"red":"blue"),d="<span>"+gl[h]+"</span><b>"+gi(t.scores[h])+'</b><i style="width:'+Math.max(.26,t.scores[h]/t.limit*6.5)+'rem"></i>';u.innerHTML!==d&&(u.innerHTML=d)}o&&(Ie("board").innerHTML=Qh(t));const c=t.feed.filter(h=>h.until>t.elapsed).map(h=>'<div><span class="t'+t.players[h.by].team+'">'+t.players[h.by].name+'</span> › <span class="t'+t.players[h.to].team+'">'+t.players[h.to].name+"</span></div>").join("");this.log!==c&&(this.log=c,Ie("feed").innerHTML=c),pn("util",ws(r.keys.Utility)+"  /  "+Vs[t.kit.util].name+"   "+(t.utilWait?Math.ceil(t.utilWait)+"s":"READY")),pn("perf",r.showFPS?Math.round(e.fps)+" FPS  ·  "+Math.round(e.scale*100)+"%":"")}for(let c=1;c<t.players.length;c++){const h=t.players[c],u=Ie("player"+c),d=e.pos.set(h.x,h.eye+.43,h.z).project(e.camera),p=Math.hypot(h.x-s.x,h.z-s.z),m=h.team===s.team,_=!h.out&&d.z<1&&d.z>0&&Math.abs(d.x)<1&&Math.abs(d.y)<1&&(m||p<23||t.echo)&&_i(s.x,s.eye,s.z,(h.x-s.x)/p,(h.eye-s.eye)/p,(h.z-s.z)/p,p)>=p-.15;u.hidden=!_,_&&(u.style.left=50+d.x*50+"%",u.style.top=50-d.y*50+"%",u.className=m?"ally":"rival",pn(u.id,m?h.name:"◆"))}Ie("impact").style.opacity=String(t.ouch),Ie("impact").firstElementChild.style.transform="rotate("+t.incoming+"rad)",Ie("cross").hidden=!!s.out||!!t.charge,Ie("cross").style.setProperty("--gap",4+(1-s.focus)*(4+s.speed*1.1+s.fire*4)+"px"),Ie("mark").style.opacity=String(t.marker*9),pn("tag",t.messageTime?"+100 XP   /   "+t.tagMessage.toUpperCase()+" TAGGED":""),pn("hint",s.out?"":t.charge?"RECHARGING  "+Math.ceil(t.charge*10)/10+"s":n?t.ammo[t.selected]<t.spec.capacity*.2?ws(r.keys.Recharge)+"   RECHARGE":s.safe?"SPAWN SHIELD":"":"Click to capture mouse  /  Arrow keys to look"),pn("out",s.out?"Tagged by "+t.lastTagger+"   /   Returning in "+Math.ceil(s.out):""),pn("vitalText","SHIELD   "+Math.ceil(s.hp));const a=this.root.querySelector(".bar i");a.style.width=s.hp+"%",a.style.background=s.hp<35?"#ff975b":"var(--acid)",pn("device",t.spec.name);const l=gi(t.ammo[t.selected])+"<small> / "+gi(t.spec.capacity)+"</small>";Ie("ammo").innerHTML!==l&&(Ie("ammo").innerHTML=l)}}async function p_(){const i=Y1(),t=i.settings,e=new u_(i),n=new r_,s=new f_;n.volume(t.volume*.01),await Jr("BUILDING THE WAREHOUSE",41);const r=new Q1(i);await Jr("PREPARING TEAMS",64),r.prepare(),await Jr("COMPILING MATERIALS",84),r.menu(.016),await document.fonts.ready;let o=performance.now(),a=0,l=0,c=!1;const h=new Set;let u=0;const d=[];function p(v){const A=document.getElementById("notice");if(A.textContent){d.push(v);return}v&&(A.textContent=v,n.play("rank"),clearTimeout(u),u=window.setTimeout(()=>{A.textContent="",p(d.shift()||"")},2450))}const m=()=>document.pointerLockElement===r.canvas;function _(){if(!m())try{r.canvas.requestPointerLock?.()?.catch(()=>{})}catch{}}function g(v){e.bind=null,e.match?.clear(),h.clear(),v!=="game"&&(m()&&document.exitPointerLock(),c=!1,s.root.hidden=!0),v==="home"&&(e.match=null,r.quality()),v==="kits"&&(e.focusSlot=0,e.inspect=i.kits[i.slot].primary),v==="options"&&(e.tab=0),e.show(v),l=0,n.match(v==="game"),Wn(i)}function f(v=!1){v&&(e.match=new n_(i,n,p)),g("game"),_(),v&&r.newGame(e.match),a=0,o=performance.now()}function E(){if(e.bind){e.bind=null,e.show();return}e.page==="game"?g("pause"):e.page==="pause"?f():e.page==="licenses"?g("options"):e.page==="options"&&e.match?g("pause"):e.page!=="home"&&g("home")}const S=Object.keys(Vr),x=v=>S.find(A=>t.keys[A]===v);function I(v){if(!e.bind)return;if(["KeyP","Escape","MetaLeft","MetaRight","F5","F11","F12"].includes(v)){p("Reserved control");return}const A=x(v);A&&(t.keys[A]=t.keys[e.bind]),t.keys[e.bind]=v,e.bind=null,e.show(),Wn(i)}function C(v){const[A,D]=v.split("-"),R=Number(D),O=i.kits[i.slot];switch(n.start(),n.play("click"),A){case"back":return E();case"leave":return g("home");case"resume":return f();case"start":return f(!0);case"play":case"kits":case"progress":case"options":case"stats":case"licenses":return g(A);case"team":t.team=R;break;case"duration":t.duration=[60,180,300][R];break;case"difficulty":t.difficulty=R;break;case"quality":t.quality=R,r.quality();break;case"adapt":t.adapt=!!R,r.quality();break;case"fps":t.showFPS=!!R;break;case"tab":e.tab=R;break;case"reset":{const V=Zh().settings;t.fov=V.fov,t.sensitivity=V.sensitivity,t.volume=V.volume,t.quality=V.quality,t.showFPS=!1,t.adapt=!0,n.volume(.01*t.volume),r.quality();break}case"resetkeys":t.keys={...Vr};break;case"bind":e.bind=D;break;case"slot":i.slot=R,e.focusSlot=0,e.inspect=i.kits[R].primary;break;case"focus":e.focusSlot=R,e.inspect=R===0?O.primary:O.backup;break;case"category":e.inspect=R*3;break;case"inspect":e.inspect=R;break;case"rotate":r.rot+=Math.PI;return;case"util":O.util=R;break;case"equip":if(Re[e.inspect].level<=Ts(i.xp)){const V=e.focusSlot?"backup":"primary",P=e.focusSlot?"primary":"backup";O[P]===e.inspect&&(O[P]=O[V]),O[V]=e.inspect}break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>p("Fullscreen unavailable")):p("Fullscreen unavailable");return;case"sound":t.volume=t.volume?0:60,n.volume(t.volume*.01);break;default:return}e.show(),Wn(i),l=0}e.target.addEventListener("click",v=>{const A=v.target.closest("button");A?.dataset.action&&!e.bind&&C(A.dataset.action)}),e.target.addEventListener("mouseover",v=>{const A=v.target.closest("button");A&&!A.contains(v.relatedTarget)&&n.play("hover")}),e.target.addEventListener("input",v=>{const A=v.target,D=A.dataset.setting;D&&(t[D]=Number(A.value),A.nextElementSibling.textContent=A.value,n.start(),n.volume(t.volume*.01),Wn(i))}),document.addEventListener("pointerlockchange",()=>{m()?c=!0:c&&e.page==="game"&&g("pause")}),addEventListener("contextmenu",v=>v.preventDefault()),addEventListener("mousedown",v=>{if(e.bind){v.preventDefault(),I("Mouse"+v.button);return}if(e.page!=="game")return;v.preventDefault(),!m()&&v.button===0&&_();const A=x("Mouse"+v.button);A&&e.match.press(A)}),addEventListener("mouseup",v=>{const A=x("Mouse"+v.button);A&&e.match?.keys.delete(A)}),addEventListener("mousemove",v=>{e.page==="game"&&(m()||v.buttons)&&e.match.look(v.movementX,v.movementY)}),addEventListener("keydown",v=>{if(v.code==="Escape"){v.preventDefault(),v.repeat||E();return}if(e.bind){v.preventDefault(),v.repeat||I(v.code);return}if(e.page!=="game")return;if(v.code==="KeyP"){v.repeat||g("pause");return}const A=x(v.code);A?(v.preventDefault(),e.match.press(A)):v.code.startsWith("Arrow")&&(v.preventDefault(),h.add(v.code))}),addEventListener("keyup",v=>{const A=x(v.code);A&&e.match?.keys.delete(A),h.delete(v.code)}),addEventListener("blur",()=>{e.page==="game"&&g("pause")}),addEventListener("pagehide",()=>Wn(i)),r.canvas.addEventListener("webglcontextlost",v=>{v.preventDefault(),Wn(i),p("Graphics interrupted. Refresh to restart.")}),Object.defineProperty(window,"shiftline",{value:()=>{const v=e.match;if(!v)return null;const A=v.me;return{x:A.x,y:A.y,z:A.z,yaw:A.yaw,pitch:A.pitch,crouch:A.crouch,focus:A.focus,device:v.device,ammo:v.ammo[v.selected],hp:A.hp,score:[...v.scores],elapsed:v.elapsed,time:v.time,fps:r.fps,draws:r.renderer.info.render.calls,triangles:r.renderer.info.render.triangles,scale:r.scale,locked:m(),utility:!!v.orb,charge:v.charge,paused:e.page!=="game",materialsReady:r.materialsReady,bots:v.players.slice(1).map(D=>({x:D.x,z:D.z,tags:D.tags}))}}});const b=1/90;function y(v){const A=Math.max(0,(v-o)*.001);o=v;const D=e.match;if(e.page==="game"&&D){for(r.sampleFrame(A),a+=Math.min(A,.25);a>=b&&!D.done;){const R=+h.has("ArrowRight")-+h.has("ArrowLeft"),O=+h.has("ArrowDown")-+h.has("ArrowUp");(R||O)&&D.look(R*850*b,O*690*b),D.tick(b),a-=b}D.done?g("result"):(r.play(D,Math.min(.1,A)),s.update(D,r,m()))}else e.page!=="home"&&(v-l>1e3/30||!l)&&(r.menu(Math.min(.066,(v-l)*.001),e.page==="kits"?e.inspect:-1),l=v);requestAnimationFrame(y)}g("home"),requestAnimationFrame(y)}export{p_ as boot};
