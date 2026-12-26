var wm=0,gd=1,Em=2;var Nl=1,Am=2,ir=3,Ss=0,li=1,Lt=2,Ts=0,Ul=1,rr=2,xd=3,vd=4,Rm=5,fo=100,Cm=101,Im=102,Lm=103,Pm=104,Dm=200,Nm=201,Um=202,Om=203,Fm=204,Bm=205,zm=206,km=207,Gm=208,Vm=209,Hm=210,Wm=211,jm=212,Xm=213,qm=214,Sh=0,Th=1,wh=2,Ol=3,Eh=4,Ah=5,Rh=6,Ch=7,Ym=0,Zm=1,Km=2,Gr=0,Jm=1,$m=2,Qm=3,eg=4,tg=5,ng=6,ig=7,nd="attached",rg="detached",_d=300,mo=301,ta=302,Ih=303,Lh=304,Fl=306,Yi=1e3,fs=1001,Zi=1002,si=1003,Ph=1004;var na=1005;var Xn=1006,go=1007;var sr=1008;var _i=1009,yd=1010,Md=1011,xo=1012,Dh=1013,ia=1014,yi=1015,vo=1016,Nh=1017,Uh=1018,_o=1020,bd=35902,Sd=35899,sg=1021,ag=1022,Mi=1023,Bl=1026,zl=1027,Oh=1028,Fh=1029,og=1030,Td=1031;var wd=1033,Bh=33776,zh=33777,kh=33778,Gh=33779,Ed=35840,Ad=35841,Rd=35842,Cd=35843,Id=36196,Ld=37492,Pd=37496,Dd=37808,Nd=37809,Ud=37810,Od=37811,Fd=37812,Bd=37813,zd=37814,kd=37815,Gd=37816,Vd=37817,Hd=37818,Wd=37819,jd=37820,Xd=37821,qd=36492,Yd=36494,Zd=36495,Kd=36283,Jd=36284,$d=36285,Qd=36286;var Vs=2300,Hs=2301,Xc=2302,id=2400,rd=2401,sd=2402;var ep=0,kl=1,yo=2;var lg=3201;var cg=0,hg=1,ra="",Wt="srgb",yn="srgb-linear",nl="linear",Ct="srgb";var Gs=7680;var ug=512,dg=513,pg=514,tp=515,fg=516,mg=517,gg=518,xg=519,qc=35044,np=35048;var ip="300 es",Dr=2e3,il=2001;var Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,Ya=Math.PI/180,Ws=180/Math.PI;function gi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Cn[255&r]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[255&e]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[63&t|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[255&n]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function ad(r,e){return(r%e+e)%e}function Qo(r,e,t){return(1-t)*r+t*e}function Ui(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rp={DEG2RAD:Ya,RAD2DEG:Ws,generateUUID:gi,clamp:ft,euclideanModulo:ad,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Qo,damp:function(r,e,t,n){return Qo(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(ad(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Uf=r);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Ya},radToDeg:function(r){return r*Ws},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Rt,denormalize:Ui},Me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==g){let m=1-o,v=l*d+c*p+h*g+u*_,b=v>=0?1:-1,M=1-v*v;if(M>Number.EPSILON){let C=Math.sqrt(M),P=Math.atan2(C,v*b);m=Math.sin(m*P)/C,o=Math.sin(o*P)/C}let E=o*b;if(l=l*m+d*E,c=c*m+p*E,h=h*m+g*E,u=u*m+_*E,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Su=new N,Of=new Ln,lt=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],v=i[6],b=i[1],M=i[4],E=i[7],C=i[2],P=i[5],z=i[8];return s[0]=a*_+o*b+l*C,s[3]=a*m+o*M+l*P,s[6]=a*v+o*E+l*z,s[1]=c*_+h*b+u*C,s[4]=c*m+h*M+u*P,s[7]=c*v+h*E+u*z,s[2]=d*_+p*b+g*C,s[5]=d*m+p*M+g*P,s[8]=d*v+p*E+g*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Tu.makeScale(e,t)),this}rotate(e){return this.premultiply(Tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tu=new lt;function sp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ka(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vg(){let r=Ka("canvas");return r.style.display="block",r}var Ff={};function Ja(r){r in Ff||(Ff[r]=!0,console.warn(r))}function _g(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var Bf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ct&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(i.r=Za(i.r),i.g=Za(i.g),i.b=Za(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?nl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ja("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ja("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:e,whitePoint:n,transfer:nl,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),r}var Mt=q0();function Pr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Za(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var La,Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{La===void 0&&(La=Ka("canvas")),La.width=e.width,La.height=e.height;let i=La.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=La}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Pr(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Pr(t[n]/255)):t[n]=Pr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y0=0,$a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(wu(i[a].image)):s.push(wu(i[a]))}else s=wu(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function wu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z0=0,Eu=new N,an=class r extends Nr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=gi(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eu).x}get height(){return this.source.getSize(Eu).y}get depth(){return this.source.getSize(Eu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Zi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Zi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null,an.DEFAULT_MAPPING=_d,an.DEFAULT_ANISOTROPY=1;var wt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(p+1)/2,C=(v+1)/2,P=(h+d)/4,z=(u+_)/4,V=(g+m)/4;return M>E&&M>C?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=P/n,s=z/n):E>C?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=P/i,s=V/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=z/s,i=V/s),this.set(n,i,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new an(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rl=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(s,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),fc.subVectors(this.max,Go),Pa.subVectors(e.a,Go),Da.subVectors(e.b,Go),Na.subVectors(e.c,Go),ls.subVectors(Da,Pa),cs.subVectors(Na,Da),Fs.subVectors(Pa,Na);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Fs.z,Fs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Fs.z,0,-Fs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Fs.y,Fs.x,0];return!!Au(t,Pa,Da,Na,fc)&&(t=[1,0,0,0,1,0,0,0,1],!!Au(t,Pa,Da,Na,fc)&&(mc.crossVectors(ls,cs),t=[mc.x,mc.y,mc.z],Au(t,Pa,Da,Na,fc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Pi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tr=[new N,new N,new N,new N,new N,new N,new N,new N],Pi=new N,pc=new Fn,Pa=new N,Da=new N,Na=new N,ls=new N,cs=new N,Fs=new N,Go=new N,fc=new N,mc=new N,Bs=new N;function Au(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Bs.fromArray(r,s);let o=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var K0=new Fn,Vo=new N,Ru=new N,Bn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Vo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Ru)),this.expandByPoint(Vo.copy(e.center).sub(Ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=new N,Cu=new N,gc=new N,hs=new N,Iu=new N,xc=new N,Lu=new N,js=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cu.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(Cu);let s=.5*e.distanceTo(t),a=-this.direction.dot(gc),o=hs.dot(this.direction),l=-hs.dot(gc),c=hs.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cu).addScaledVector(gc,d),p}intersectSphere(e,t){wr.subVectors(e.center,this.origin);let n=wr.dot(this.direction),i=wr.dot(wr)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,n,i,s){Iu.subVectors(t,e),xc.subVectors(n,e),Lu.crossVectors(Iu,xc);let a,o=this.direction.dot(Lu);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}hs.subVectors(this.origin,e);let l=a*this.direction.dot(xc.crossVectors(hs,xc));if(l<0)return null;let c=a*this.direction.dot(Iu.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(Lu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,g,_,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=g,v[11]=_,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ua.setFromMatrixColumn(e,0).length(),s=1/Ua.setFromMatrixColumn(e,1).length(),a=1/Ua.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J0,e,$0)}lookAt(e,t,n){let i=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),us.crossVectors(n,ti),us.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),us.crossVectors(n,ti)),us.normalize(),vc.crossVectors(ti,us),i[0]=us.x,i[4]=vc.x,i[8]=ti.x,i[1]=us.y,i[5]=vc.y,i[9]=ti.y,i[2]=us.z,i[6]=vc.z,i[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],v=n[14],b=n[3],M=n[7],E=n[11],C=n[15],P=i[0],z=i[4],V=i[8],H=i[12],Q=i[1],G=i[5],U=i[9],ie=i[13],q=i[2],ne=i[6],ee=i[10],me=i[14],le=i[3],Oe=i[7],ce=i[11],O=i[15];return s[0]=a*P+o*Q+l*q+c*le,s[4]=a*z+o*G+l*ne+c*Oe,s[8]=a*V+o*U+l*ee+c*ce,s[12]=a*H+o*ie+l*me+c*O,s[1]=h*P+u*Q+d*q+p*le,s[5]=h*z+u*G+d*ne+p*Oe,s[9]=h*V+u*U+d*ee+p*ce,s[13]=h*H+u*ie+d*me+p*O,s[2]=g*P+_*Q+m*q+v*le,s[6]=g*z+_*G+m*ne+v*Oe,s[10]=g*V+_*U+m*ee+v*ce,s[14]=g*H+_*ie+m*me+v*O,s[3]=b*P+M*Q+E*q+C*le,s[7]=b*z+M*G+E*ne+C*Oe,s[11]=b*V+M*U+E*ee+C*ce,s[15]=b*H+M*ie+E*me+C*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],v=e[15],b=u*m*c-_*d*c+_*l*p-o*m*p-u*l*v+o*d*v,M=g*d*c-h*m*c-g*l*p+a*m*p+h*l*v-a*d*v,E=h*_*c-g*u*c+g*o*p-a*_*p-h*o*v+a*u*v,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,P=t*b+n*M+i*E+s*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return e[0]=b*z,e[1]=(_*d*s-u*m*s-_*i*p+n*m*p+u*i*v-n*d*v)*z,e[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*v+n*l*v)*z,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*z,e[4]=M*z,e[5]=(h*m*s-g*d*s+g*i*p-t*m*p-h*i*v+t*d*v)*z,e[6]=(g*l*s-a*m*s-g*i*c+t*m*c+a*i*v-t*l*v)*z,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*z,e[8]=E*z,e[9]=(g*u*s-h*_*s-g*n*p+t*_*p+h*n*v-t*u*v)*z,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*v+t*o*v)*z,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*z,e[12]=C*z,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*z,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*z,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,g=s*u,_=a*h,m=a*u,v=o*u,b=l*c,M=l*h,E=l*u,C=n.x,P=n.y,z=n.z;return i[0]=(1-(_+v))*C,i[1]=(p+E)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(p-E)*P,i[5]=(1-(d+v))*P,i[6]=(m+b)*P,i[7]=0,i[8]=(g+M)*z,i[9]=(m-b)*z,i[10]=(1-(d+_))*z,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ua.set(i[0],i[1],i[2]).length(),a=Ua.set(i[4],i[5],i[6]).length(),o=Ua.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Di.copy(this);let l=1/s,c=1/a,h=1/o;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,t.setFromRotationMatrix(Di),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Dr)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==il)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),_=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Dr)g=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==il)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),_=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ua=new N,Di=new $e,J0=new N(0,0,0),$0=new N(1,1,1),us=new N,vc=new N,ti=new N,kf=new $e,Gf=new Ln,zn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Q0=0,Vf=new N,Oa=new Ln,Er=new $e,_c=new N,Ho=new N,e1=new N,t1=new Ln,Hf=new N(1,0,0),Wf=new N(0,1,0),jf=new N(0,0,1),Xf={type:"added"},n1={type:"removed"},Fa={type:"childadded",child:null},Pu={type:"childremoved",child:null},zt=class r extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new zn,n=new Ln,i=new N(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new lt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.premultiply(Oa),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Wf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Wf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(Ho,_c,this.up):Er.lookAt(_c,Ho,this.up),this.quaternion.setFromRotationMatrix(Er),i&&(Er.extractRotation(i.matrixWorld),Oa.setFromRotationMatrix(Er),this.quaternion.premultiply(Oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n1),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,e1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};zt.DEFAULT_UP=new N(0,1,0),zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new N,Ar=new N,Du=new N,Rr=new N,Ba=new N,za=new N,qf=new N,Nu=new N,Uu=new N,Ou=new N,Fu=new wt,Bu=new wt,zu=new wt,ji=class r{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ni.subVectors(e,t),i.cross(Ni);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ni.subVectors(i,t),Ar.subVectors(n,t),Du.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(Ar),l=Ni.dot(Du),c=Ar.dot(Ar),h=Ar.dot(Du),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rr)!==null&&Rr.x>=0&&Rr.y>=0&&Rr.x+Rr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rr.x),l.addScaledVector(a,Rr.y),l.addScaledVector(o,Rr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Fu.setScalar(0),Bu.setScalar(0),zu.setScalar(0),Fu.fromBufferAttribute(e,t),Bu.fromBufferAttribute(e,n),zu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fu,s.x),a.addScaledVector(Bu,s.y),a.addScaledVector(zu,s.z),a}static isFrontFacing(e,t,n,i){return Ni.subVectors(n,t),Ar.subVectors(e,t),Ni.cross(Ar).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),.5*Ni.cross(Ar).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ba.subVectors(i,n),za.subVectors(s,n),Nu.subVectors(e,n);let l=Ba.dot(Nu),c=za.dot(Nu);if(l<=0&&c<=0)return t.copy(n);Uu.subVectors(e,i);let h=Ba.dot(Uu),u=za.dot(Uu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ba,a);Ou.subVectors(e,s);let p=Ba.dot(Ou),g=za.dot(Ou);if(g>=0&&p<=g)return t.copy(s);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(za,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return qf.subVectors(s,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(qf,o);let v=1/(m+_+d);return a=_*v,o=d*v,t.copy(n).addScaledVector(Ba,a).addScaledVector(za,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},yc={h:0,s:0,l:0};function ku(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=ad(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ku(a,s,e+1/3),this.g=ku(a,s,e),this.b=ku(a,s,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=yg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Mt.workingToColorSpace(In.copy(this),e),65536*Math.round(ft(255*In.r,0,255))+256*Math.round(ft(255*In.g,0,255))+Math.round(ft(255*In.b,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Wt){Mt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(yc);let n=Qo(ds.h,yc.h,t),i=Qo(ds.s,yc.s,t),s=Qo(ds.l,yc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Xe;Xe.NAMES=yg;var i1=0,Mn=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pv=r1();function r1(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var nn=new N,Mc=new Me,s1=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}};var al=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ol=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},a1=0,mi=new $e,Gu=new zt,ka=new N,ni=new Fn,Wo=new Fn,mn=new N,St=class r extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?ol:al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Gu.lookAt(e),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ka).negate(),this.translate(ka.x,ka.y,ka.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new N,1/0);if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wo.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(ni.min,Wo.min),ni.expandByPoint(mn),mn.addVectors(ni.max,Wo.max),ni.expandByPoint(mn)):(ni.expandByPoint(Wo.min),ni.expandByPoint(Wo.max))}ni.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(ka.fromBufferAttribute(e,c),mn.add(ka)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<n.count;V++)o[V]=new N,l[V]=new N;let c=new N,h=new N,u=new N,d=new Me,p=new Me,g=new Me,_=new N,m=new N;function v(V,H,Q){c.fromBufferAttribute(n,V),h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(s,V),p.fromBufferAttribute(s,H),g.fromBufferAttribute(s,Q),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let G=1/(p.x*g.y-g.x*p.y);isFinite(G)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(G),o[V].add(_),o[H].add(_),o[Q].add(_),l[V].add(m),l[H].add(m),l[Q].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let V=0,H=b.length;V<H;++V){let Q=b[V],G=Q.start;for(let U=G,ie=G+Q.count;U<ie;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new N,E=new N,C=new N,P=new N;function z(V){C.fromBufferAttribute(i,V),P.copy(C);let H=o[V];M.copy(H),M.sub(C.multiplyScalar(C.dot(H))).normalize(),E.crossVectors(P,H);let Q=E.dot(l[V])<0?-1:1;a.setXYZW(V,M.x,M.y,M.z,Q)}for(let V=0,H=b.length;V<H;++V){let Q=b[V],G=Q.start;for(let U=G,ie=G+Q.count;U<ie;U+=3)z(e.getX(U+0)),z(e.getX(U+1)),z(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let v=0;v<h;v++)d[g++]=c[p++]}return new It(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yf=new $e,zs=new js,bc=new Bn,Zf=new N,Sc=new N,Tc=new N,wc=new N,Vu=new N,Ec=new N,Kf=new N,Ac=new N,bt=class extends zt{constructor(e=new St,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ec.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Vu.fromBufferAttribute(u,e),a?Ec.addScaledVector(Vu,h):Ec.addScaledVector(Vu.sub(t),h))}t.add(Ec)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),zs.copy(e.ray).recast(e.near),bc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(bc,Zf)===null||zs.origin.distanceToSquared(Zf)>(e.far-e.near)**2))return;Yf.copy(s).invert(),zs.copy(e.ray).applyMatrix4(Yf),n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,zs)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],v=a[m.materialIndex];for(let b=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));b<M;b+=3)i=Rc(this,v,e,n,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);g<_;g+=3)i=Rc(this,a,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],v=a[m.materialIndex];for(let b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));b<M;b+=3)i=Rc(this,v,e,n,c,h,u,b,b+1,b+2),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);g<_;g+=3)i=Rc(this,a,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}};function Rc(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Sc),r.getVertexPosition(l,Tc),r.getVertexPosition(c,wc);let h=(function(u,d,p,g,_,m,v,b){let M;if(M=d.side===1?g.intersectTriangle(v,m,_,!0,b):g.intersectTriangle(_,m,v,d.side===0,b),M===null)return null;Ac.copy(b),Ac.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(Ac);return E<p.near||E>p.far?null:{distance:E,point:Ac.clone(),object:u}})(r,e,t,n,Sc,Tc,wc,Kf);if(h){let u=new N;ji.getBarycoord(Kf,Sc,Tc,wc,u),i&&(h.uv=ji.getInterpolatedAttribute(i,o,l,c,u,new Me)),s&&(h.uv1=ji.getInterpolatedAttribute(s,o,l,c,u,new Me)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ji.getNormal(Sc,Tc,wc,d.normal),h.face=d,h.barycoord=u}return h}var Oi=class r extends St{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function g(_,m,v,b,M,E,C,P,z,V,H){let Q=E/z,G=C/V,U=E/2,ie=C/2,q=P/2,ne=z+1,ee=V+1,me=0,le=0,Oe=new N;for(let ce=0;ce<ee;ce++){let O=ce*G-ie;for(let Z=0;Z<ne;Z++){let W=Z*Q-U;Oe[_]=W*b,Oe[m]=O*M,Oe[v]=q,c.push(Oe.x,Oe.y,Oe.z),Oe[_]=0,Oe[m]=0,Oe[v]=P>0?1:-1,h.push(Oe.x,Oe.y,Oe.z),u.push(Z/z),u.push(1-ce/V),me+=1}}for(let ce=0;ce<V;ce++)for(let O=0;O<z;O++){let Z=d+O+ne*ce,W=d+O+ne*(ce+1),j=d+(O+1)+ne*(ce+1),I=d+(O+1)+ne*ce;l.push(Z,W,I),l.push(W,j,I),le+=6}o.addGroup(p,le,H),p+=le,d+=me}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sa(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dn(r){let e={};for(let t=0;t<r.length;t++){let n=sa(r[t]);for(let i in n)e[i]=n[i]}return e}function ap(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Mg={clone:sa,merge:Dn},ai=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qa=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new N,Jf=new Me,$f=new Me,Jt=class extends Qa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ws*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ya*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ws*Math.atan(Math.tan(.5*Ya*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,$f),t.subVectors($f,Jf)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ya*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ga=-90,Jc=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Ga,1,e,t);i.layers=this.layers,this.add(i);let s=new Jt(Ga,1,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Ga,1,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ga,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Ga,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Ga,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==il)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ll=class extends an{constructor(e=[],t=301,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$c=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ll(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oi(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new bt(i,s),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Xn),new Jc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ri=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},o1={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),v=this._getHandJoint(c,_);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new N,ms=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Va,jo=new N,Ha=new N,Wa=new N,ja=new Me,Xo=new Me,bg=new $e,Cc=new N,qo=new N,Ic=new N,Qf=new Me,Hu=new Me,em=new Me,gs=class extends zt{constructor(e=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Va===void 0){Va=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);Va.setIndex([0,1,2,0,2,3]),Va.setAttribute("position",new ms(n,3,0,!1)),Va.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=Va,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ha.setFromMatrixScale(this.matrixWorld),bg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ha.multiplyScalar(-Wa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Lc(Cc.set(-.5,-.5,0),Wa,a,Ha,i,s),Lc(qo.set(.5,-.5,0),Wa,a,Ha,i,s),Lc(Ic.set(.5,.5,0),Wa,a,Ha,i,s),Qf.set(0,0),Hu.set(1,0),em.set(1,1);let o=e.ray.intersectTriangle(Cc,qo,Ic,!1,jo);if(o===null&&(Lc(qo.set(-.5,.5,0),Wa,a,Ha,i,s),Hu.set(0,1),o=e.ray.intersectTriangle(Cc,Ic,qo,!1,jo),o===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:ji.getInterpolation(jo,Cc,qo,Ic,Qf,Hu,em,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Lc(r,e,t,n,i,s){ja.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Xo.x=s*ja.x-i*ja.y,Xo.y=i*ja.x+s*ja.y):Xo.copy(ja),r.copy(e),r.x+=Xo.x,r.y+=Xo.y,r.applyMatrix4(bg)}var Dv=new N,Nv=new N;var tm=new N,nm=new wt,im=new wt,l1=new N,rm=new $e,Pc=new N,Wu=new Bn,sm=new $e,ju=new js,hl=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nd,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingBox.expandByPoint(Pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingSphere.expandByPoint(Pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wu.copy(this.boundingSphere),Wu.applyMatrix4(i),e.ray.intersectsSphere(Wu)!==!1&&(sm.copy(i).invert(),ju.copy(e.ray).applyMatrix4(sm),this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;nm.fromBufferAttribute(i.attributes.skinIndex,e),im.fromBufferAttribute(i.attributes.skinWeight,e),tm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=im.getComponent(s);if(a!==0){let o=nm.getComponent(s);rm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(l1.copy(tm).applyMatrix4(rm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},no=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ul=class extends an{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},am=new $e,c1=new $e,dl=class r{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:c1;am.multiplyMatrices(o,t[s]),am.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ul(t,e,e,Mi,yi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new no),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},xs=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xa=new $e,om=new $e,Dc=[],lm=new Fn,h1=new $e,Yo=new bt,Zo=new Bn,pl=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),lm.copy(e.boundingBox).applyMatrix4(Xa),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xa),Zo.copy(e.boundingSphere).applyMatrix4(Xa),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xa),om.multiplyMatrices(n,Xa),Yo.matrixWorld=om,Yo.raycast(e,Dc);for(let a=0,o=Dc.length;a<o;a++){let l=Dc[a];l.instanceId=s,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(i*this.count),i,this.count,Oh,yi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xu=new N,u1=new N,d1=new lt,ii=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xu.subVectors(n,t).cross(u1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d1.getNormalMatrix(e),i=this.coplanarPoint(Xu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Bn,p1=new Me(.5,.5),Nc=new N,vs=class{constructor(e=new ii,t=new ii,n=new ii,i=new ii,s=new ii,a=new ii){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],_=s[9],m=s[10],v=s[11],b=s[12],M=s[13],E=s[14],C=s[15];if(i[0].setComponents(c-a,p-h,v-g,C-b).normalize(),i[1].setComponents(c+a,p+h,v+g,C+b).normalize(),i[2].setComponents(c+o,p+u,v+_,C+M).normalize(),i[3].setComponents(c-o,p-u,v-_,C-M).normalize(),n)i[4].setComponents(l,d,m,E).normalize(),i[5].setComponents(c-l,p-d,v-m,C-E).normalize();else if(i[4].setComponents(c-l,p-d,v-m,C-E).normalize(),t===Dr)i[5].setComponents(c+l,p+d,v+m,C+E).normalize();else{if(t!==il)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,d,m,E).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=p1.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Nc.x=i.normal.x>0?e.max.x:e.min.x,Nc.y=i.normal.y>0?e.max.y:e.min.y,Nc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new $e,Wi=new vs,Qc=class r{constructor(){this.coordinateSystem=Dr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Wi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Wi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth),Wi.containsPoint(e))return!0}return!1}clone(){return new r}};var od=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Uv=new $e,Ov=new Xe(1,1,1),Fv=new vs,Bv=new Qc,zv=new Fn,kv=new Bn,Gv=new N,Vv=new N,Hv=new N,Wv=new od,jv=new bt;var io=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eh=new N,th=new N,cm=new $e,Ko=new js,Uc=new Bn,qu=new N,hm=new N,qs=class extends zt{constructor(e=new St,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)eh.fromBufferAttribute(t,i-1),th.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=eh.distanceTo(th);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(i),Uc.radius+=s,e.ray.intersectsSphere(Uc)===!1)return;cm.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(cm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p-1;g<_;g+=c){let m=h.getX(g),v=h.getX(g+1),b=Oc(this,e,Ko,l,m,v,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(p-1),_=h.getX(d),m=Oc(this,e,Ko,l,g,_,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p-1;g<_;g+=c){let m=Oc(this,e,Ko,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=Oc(this,e,Ko,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Oc(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(eh.fromBufferAttribute(o,i),th.fromBufferAttribute(o,s),t.distanceSqToSegment(eh,th,qu,hm)>n)return;qu.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(qu);return l<e.near||l>e.far?void 0:{distance:l,point:hm.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var um=new N,dm=new N,fl=class extends qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)um.fromBufferAttribute(t,i),dm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+um.distanceTo(dm);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ml=class extends qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_s=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new $e,ld=new js,Fc=new Bn,Bc=new N,Ys=class extends zt{constructor(e=new St,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(i),Fc.radius+=s,e.ray.intersectsSphere(Fc)===!1)return;pm.copy(i).invert(),ld.copy(e.ray).applyMatrix4(pm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Bc.fromBufferAttribute(h,p),fm(Bc,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Bc.fromBufferAttribute(h,u),fm(Bc,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function fm(r,e,t,n,i,s,a){let o=ld.distanceSqToPoint(r);if(o<t){let l=new N;ld.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var gl=class extends an{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends an{constructor(e,t,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Bl&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xl=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nh=class r extends St{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=2*n+s,_=i+1,m=new N,v=new N;for(let b=0;b<=g;b++){let M=0,E=0,C=0,P=0;if(b<=n){let H=b/n,Q=H*Math.PI/2;E=-h-e*Math.cos(Q),C=e*Math.sin(Q),P=-e*Math.cos(Q),M=H*u}else if(b<=n+s){let H=(b-n)/s;E=H*t-h,C=e,P=0,M=u+H*d}else{let H=(b-n-s)/n,Q=H*Math.PI/2;E=h+e*Math.sin(Q),C=e*Math.cos(Q),P=e*Math.sin(Q),M=u+d+H*u}let z=Math.max(0,Math.min(1,M/p)),V=0;b===0?V=.5/i:b===g&&(V=-.5/i);for(let H=0;H<=i;H++){let Q=H/i,G=Q*Math.PI*2,U=Math.sin(G),ie=Math.cos(G);v.x=-C*ie,v.y=E,v.z=C*U,o.push(v.x,v.y,v.z),m.set(-C*ie,P,C*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(Q+V,z)}if(b>0){let H=(b-1)*_;for(let Q=0;Q<i;Q++){let G=H+Q,U=H+Q+1,ie=b*_+Q,q=b*_+Q+1;a.push(G,U,ie),a.push(U,q,ie)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ro=class r extends St{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ks=class r extends St{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,v=0;function b(M){let E=g,C=new Me,P=new N,z=0,V=M===!0?e:t,H=M===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,m*H,0),d.push(0,H,0),p.push(.5,.5),g++;let Q=g;for(let G=0;G<=i;G++){let U=G/i*l+o,ie=Math.cos(U),q=Math.sin(U);P.x=V*q,P.y=m*H,P.z=V*ie,u.push(P.x,P.y,P.z),d.push(0,H,0),C.x=.5*ie+.5,C.y=.5*q*H+.5,p.push(C.x,C.y),g++}for(let G=0;G<i;G++){let U=E+G,ie=Q+G;M===!0?h.push(ie,ie+1,U):h.push(ie+1,ie,U),z+=3}c.addGroup(v,z,M===!0?1:2),v+=z}(function(){let M=new N,E=new N,C=0,P=(t-e)/n;for(let z=0;z<=s;z++){let V=[],H=z/s,Q=H*(t-e)+e;for(let G=0;G<=i;G++){let U=G/i,ie=U*l+o,q=Math.sin(ie),ne=Math.cos(ie);E.x=Q*q,E.y=-H*n+m,E.z=Q*ne,u.push(E.x,E.y,E.z),M.set(q,P,ne).normalize(),d.push(M.x,M.y,M.z),p.push(U,1-H),V.push(g++)}_.push(V)}for(let z=0;z<i;z++)for(let V=0;V<s;V++){let H=_[V][z],Q=_[V+1][z],G=_[V+1][z+1],U=_[V][z+1];(e>0||V!==0)&&(h.push(H,Q,U),C+=3),(t>0||V!==s-1)&&(h.push(Q,G,U),C+=3)}c.addGroup(v,C,0),v+=C})(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class r extends Ks{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class r extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,g,_,m){let v=m+1,b=[];for(let M=0;M<=v;M++){b[M]=[];let E=p.clone().lerp(_,M/v),C=g.clone().lerp(_,M/v),P=v-M;for(let z=0;z<=P;z++)b[M][z]=z===0&&M===v?E:E.clone().lerp(C,z/P)}for(let M=0;M<v;M++)for(let E=0;E<2*(v-M)-1;E++){let C=Math.floor(E/2);E%2==0?(l(b[M][C+1]),l(b[M+1][C]),l(b[M][C])):(l(b[M][C+1]),l(b[M+1][C+1]),l(b[M+1][C]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,g){let _=3*p;g.x=e[_+0],g.y=e[_+1],g.z=e[_+2]}function h(p,g,_,m){m<0&&p.x===1&&(a[g]=p.x-1),_.x===0&&_.z===0&&(a[g]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new N,_=new N,m=new N;for(let v=0;v<t.length;v+=3)c(t[v+0],g),c(t[v+1],_),c(t[v+2],m),o(g,_,m,p)})(i),(function(p){let g=new N;for(let _=0;_<s.length;_+=3)g.x=s[_+0],g.y=s[_+1],g.z=s[_+2],g.normalize().multiplyScalar(p),s[_+0]=g.x,s[_+1]=g.y,s[_+2]=g.z})(n),(function(){let p=new N;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let _=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(_,1-m)}(function(){let g=new N,_=new N,m=new N,v=new N,b=new Me,M=new Me,E=new Me;for(let C=0,P=0;C<s.length;C+=9,P+=6){g.set(s[C+0],s[C+1],s[C+2]),_.set(s[C+3],s[C+4],s[C+5]),m.set(s[C+6],s[C+7],s[C+8]),b.set(a[P+0],a[P+1]),M.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),v.copy(g).add(_).add(m).divideScalar(3);let z=u(v);h(b,P+0,g,z),h(M,P+2,_,z),h(E,P+4,m,z)}})(),(function(){for(let g=0;g<a.length;g+=6){let _=a[g+0],m=a[g+2],v=a[g+4],b=Math.max(_,m,v),M=Math.min(_,m,v);b>.9&&M<.1&&(_<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),v<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},ih=class r extends ys{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},zc=new N,kc=new N,Yu=new N,Gc=new ji,rh=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ya*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:v}=Gc;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Gc.getNormal(Yu),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let M=(b+1)%3,E=u[b],C=u[M],P=Gc[h[b]],z=Gc[h[M]],V=`${E}_${C}`,H=`${C}_${E}`;H in d&&d[H]?(Yu.dot(d[H].normal)<=s&&(p.push(P.x,P.y,P.z),p.push(z.x,z.y,z.z)),d[H]=null):V in d||(d[V]={index0:c[b],index1:c[M],normal:Yu.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];zc.fromBufferAttribute(o,_),kc.fromBufferAttribute(o,m),p.push(zc.x,zc.y,zc.z),p.push(kc.x,kc.y,kc.z)}this.setAttribute("position",new Je(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],a=[],o=new N,l=new $e;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends oi{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sh=class extends ao{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function op(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Vc=new N,Zu=new op,Ku=new op,Ju=new op,oo=class extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Vc.subVectors(i[0],i[1]).add(i[0]),o=Vc);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Vc.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Vc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,_,m),Ku.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,_,m),Ju.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ku.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ju.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Zu.calc(h),Ku.calc(h),Ju.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mm(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function el(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function tl(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var vl=class extends oi{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(tl(e,i.x,s.x,a.x,o.x),tl(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ah=class extends oi{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(tl(e,i.x,s.x,a.x,o.x),tl(e,i.y,s.y,a.y,o.y),tl(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends oi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends oi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends oi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(el(e,i.x,s.x,a.x),el(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends oi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(el(e,i.x,s.x,a.x),el(e,i.y,s.y,a.y),el(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(mm(o,l.x,c.x,h.x,u.x),mm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:sh,CatmullRomCurve3:oo,CubicBezierCurve:vl,CubicBezierCurve3:ah,EllipseCurve:ao,LineCurve:_l,LineCurve3:oh,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Ml,SplineCurve:bl}),ch=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new lh[i.type]().fromJSON(i))}return this}},Sl=class extends ch{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _l(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new yl(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new vl(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new ao(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends Sl{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Sl().fromJSON(i))}return this}};function f1(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=gm(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,p){let g=[];for(let _=0,m=u.length;_<m;_++){let v=gm(h,u[_]*p,_<m-1?u[_+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),g.push(b1(v))}g.sort(_1);for(let _=0;_<g.length;_++)d=y1(g[_],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],g=r[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Tl(s,a,t,o,l,c,0),a}function gm(r,e,t,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=xm(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=xm(a/n|0,r[a],r[a+1],s);return s&&lo(s,s.next)&&(El(s),s=s.next),s}function Js(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!lo(n,n.next)&&jt(n.prev,n,n.next)!==0)n=n.next;else{if(El(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Tl(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=cd(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let g,_=1;do{let m,v=p;p=null;let b=null;for(g=0;v;){g++;let M=v,E=0;for(let P=0;P<_&&(E++,M=M.nextZ,M);P++);let C=_;for(;E>0||C>0&&M;)E!==0&&(C===0||!M||v.z<=M.z)?(m=v,v=v.nextZ,E--):(m=M,M=M.nextZ,C--),b?b.nextZ=m:p=m,m.prevZ=b,b=m;v=M}b.nextZ=null,_*=2}while(g>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?g1(r,n,i,s):m1(r))e.push(l.i,r.i,c.i),El(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?Tl(r=x1(Js(r),e),e,t,n,i,s,2):a===2&&v1(r,e,t,n,i,s):Tl(Js(r),e,t,n,i,s,1);break}}}function m1(r){let e=r.prev,t=r,n=r.next;if(jt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&$o(i,o,s,l,a,c,g.x,g.y)&&jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function g1(r,e,t,n){let i=r.prev,s=r,a=r.next;if(jt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),v=cd(p,g,e,t,n),b=cd(_,m,e,t,n),M=r.prevZ,E=r.nextZ;for(;M&&M.z>=v&&E&&E.z<=b;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&$o(o,h,l,u,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=p&&E.x<=_&&E.y>=g&&E.y<=m&&E!==i&&E!==a&&$o(o,h,l,u,c,d,E.x,E.y)&&jt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=v;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&$o(o,h,l,u,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=b;){if(E.x>=p&&E.x<=_&&E.y>=g&&E.y<=m&&E!==i&&E!==a&&$o(o,h,l,u,c,d,E.x,E.y)&&jt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function x1(r,e){let t=r;do{let n=t.prev,i=t.next.next;!lo(n,i)&&Tg(n,t,t.next,i)&&wl(n,i)&&wl(i,n)&&(e.push(n.i,t.i,i.i),El(t),El(t.next),t=r=i),t=t.next}while(t!==r);return Js(t)}function v1(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S1(a,o)){let l=wg(a,o);return a=Js(a,a.next),l=Js(l,l.next),Tl(a,e,t,n,i,s,0),void Tl(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function _1(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function y1(r,e){let t=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(lo(i,a))return a;do{if(lo(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let _=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,c=a.x<a.next.x?a:a.next,_===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,p=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Sg(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let _=Math.abs(l-a.y)/(o-a.x);wl(a,i)&&(_<g||_===g&&(a.x>c.x||a.x===c.x&&M1(c,a)))&&(c=a,g=_)}a=a.next}while(a!==u);return c})(r,e);if(!t)return e;let n=wg(t,r);return Js(n,n.next),Js(t,t.next)}function M1(r,e){return jt(r.prev,r,e.prev)<0&&jt(e.next,r,r.next)<0}function cd(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function b1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Sg(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function $o(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Sg(r,e,t,n,i,s,a,o)}function S1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Tg(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(wl(r,e)&&wl(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(jt(r.prev,r,e.prev)||jt(r,e.prev,e))||lo(r,e)&&jt(r.prev,r,r.next)>0&&jt(e.prev,e,e.next)>0)}function jt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function lo(r,e){return r.x===e.x&&r.y===e.y}function Tg(r,e,t,n){let i=Wc(jt(r,e,t)),s=Wc(jt(r,e,n)),a=Wc(jt(t,n,r)),o=Wc(jt(t,n,e));return i!==s&&a!==o||!(i!==0||!Hc(r,t,e))||!(s!==0||!Hc(r,n,e))||!(a!==0||!Hc(t,r,n))||!(o!==0||!Hc(t,e,n))}function Hc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Wc(r){return r>0?1:r<0?-1:0}function wl(r,e){return jt(r.prev,r,r.next)<0?jt(r,e,r.next)>=0&&jt(r,r.prev,e)>=0:jt(r,e,r.prev)<0||jt(r,r.next,e)<0}function wg(r,e){let t=hd(r.i,r.x,r.y),n=hd(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function xm(r,e,t,n){let i=hd(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function El(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hd(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ud=class{static triangulate(e,t,n=2){return f1(e,t,n)}},Xi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];vm(e),_m(n,e);let a=e.length;t.forEach(vm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,_m(n,t[l]);let o=ud.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vm(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function _m(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Or=class r extends St{constructor(e=new Ki([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:T1,M,E,C,P,z,V=!1;v&&(M=v.getSpacedPoints(h),V=!0,d=!1,E=v.computeFrenetFrames(h,!1),C=new N,P=new N,z=new N),d||(m=0,p=0,g=0,_=0);let H=o.extractPoints(c),Q=H.shape,G=H.holes;if(!Xi.isClockWise(Q)){Q=Q.reverse();for(let S=0,y=G.length;S<y;S++){let w=G[S];Xi.isClockWise(w)&&(G[S]=w.reverse())}}function U(S){let y=10000000000000001e-36,w=S[0];for(let A=1;A<=S.length;A++){let R=A%S.length,Y=S[R],k=Y.x-w.x,J=Y.y-w.y,fe=k*k+J*J,Le=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(w.x),Math.abs(w.y));fe<=y*Le*Le?(S.splice(R,1),A--):w=Y}}U(Q),G.forEach(U);let ie=G.length,q=Q;for(let S=0;S<ie;S++){let y=G[S];Q=Q.concat(y)}function ne(S,y,w){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),S.clone().addScaledVector(y,w)}let ee=Q.length;function me(S,y,w){let A,R,Y,k=S.x-y.x,J=S.y-y.y,fe=w.x-S.x,Le=w.y-S.y,Se=k*k+J*J,ve=k*Le-J*fe;if(Math.abs(ve)>Number.EPSILON){let Be=Math.sqrt(Se),Ke=Math.sqrt(fe*fe+Le*Le),gt=y.x-J/Be,ut=y.y+k/Be,dt=((w.x-Le/Ke-gt)*Le-(w.y+fe/Ke-ut)*fe)/(k*Le-J*fe);A=gt+k*dt-S.x,R=ut+J*dt-S.y;let ze=A*A+R*R;if(ze<=2)return new Me(A,R);Y=Math.sqrt(ze/2)}else{let Be=!1;k>Number.EPSILON?fe>Number.EPSILON&&(Be=!0):k<-Number.EPSILON?fe<-Number.EPSILON&&(Be=!0):Math.sign(J)===Math.sign(Le)&&(Be=!0),Be?(A=-J,R=k,Y=Math.sqrt(Se)):(A=k,R=J,Y=Math.sqrt(Se/2))}return new Me(A/Y,R/Y)}let le=[];for(let S=0,y=q.length,w=y-1,A=S+1;S<y;S++,w++,A++)w===y&&(w=0),A===y&&(A=0),le[S]=me(q[S],q[w],q[A]);let Oe=[],ce,O,Z=le.concat();for(let S=0,y=ie;S<y;S++){let w=G[S];ce=[];for(let A=0,R=w.length,Y=R-1,k=A+1;A<R;A++,Y++,k++)Y===R&&(Y=0),k===R&&(k=0),ce[A]=me(w[A],w[Y],w[k]);Oe.push(ce),Z=Z.concat(ce)}if(m===0)O=Xi.triangulateShape(q,G);else{let S=[],y=[];for(let w=0;w<m;w++){let A=w/m,R=p*Math.cos(A*Math.PI/2),Y=g*Math.sin(A*Math.PI/2)+_;for(let k=0,J=q.length;k<J;k++){let fe=ne(q[k],le[k],Y);B(fe.x,fe.y,-R),A===0&&S.push(fe)}for(let k=0,J=ie;k<J;k++){let fe=G[k];ce=Oe[k];let Le=[];for(let Se=0,ve=fe.length;Se<ve;Se++){let Be=ne(fe[Se],ce[Se],Y);B(Be.x,Be.y,-R),A===0&&Le.push(Be)}A===0&&y.push(Le)}}O=Xi.triangulateShape(S,y)}let W=O.length,j=g+_;for(let S=0;S<ee;S++){let y=d?ne(Q[S],Z[S],j):Q[S];V?(P.copy(E.normals[0]).multiplyScalar(y.x),C.copy(E.binormals[0]).multiplyScalar(y.y),z.copy(M[0]).add(P).add(C),B(z.x,z.y,z.z)):B(y.x,y.y,0)}for(let S=1;S<=h;S++)for(let y=0;y<ee;y++){let w=d?ne(Q[y],Z[y],j):Q[y];V?(P.copy(E.normals[S]).multiplyScalar(w.x),C.copy(E.binormals[S]).multiplyScalar(w.y),z.copy(M[S]).add(P).add(C),B(z.x,z.y,z.z)):B(w.x,w.y,u/h*S)}for(let S=m-1;S>=0;S--){let y=S/m,w=p*Math.cos(y*Math.PI/2),A=g*Math.sin(y*Math.PI/2)+_;for(let R=0,Y=q.length;R<Y;R++){let k=ne(q[R],le[R],A);B(k.x,k.y,u+w)}for(let R=0,Y=G.length;R<Y;R++){let k=G[R];ce=Oe[R];for(let J=0,fe=k.length;J<fe;J++){let Le=ne(k[J],ce[J],A);V?B(Le.x,Le.y+M[h-1].y,M[h-1].x+w):B(Le.x,Le.y,u+w)}}}function I(S,y){let w=S.length;for(;--w>=0;){let A=w,R=w-1;R<0&&(R=S.length-1);for(let Y=0,k=h+2*m;Y<k;Y++){let J=ee*Y,fe=ee*(Y+1);f(y+A+J,y+R+J,y+R+fe,y+A+fe)}}}function B(S,y,w){l.push(S),l.push(y),l.push(w)}function L(S,y,w){x(S),x(y),x(w);let A=i.length/3,R=b.generateTopUV(n,i,A-3,A-2,A-1);T(R[0]),T(R[1]),T(R[2])}function f(S,y,w,A){x(S),x(y),x(A),x(y),x(w),x(A);let R=i.length/3,Y=b.generateSideWallUV(n,i,R-6,R-3,R-2,R-1);T(Y[0]),T(Y[1]),T(Y[3]),T(Y[1]),T(Y[2]),T(Y[3])}function x(S){i.push(l[3*S+0]),i.push(l[3*S+1]),i.push(l[3*S+2])}function T(S){s.push(S.x),s.push(S.y)}(function(){let S=i.length/3;if(d){let y=0,w=ee*y;for(let A=0;A<W;A++){let R=O[A];L(R[2]+w,R[1]+w,R[0]+w)}y=h+2*m,w=ee*y;for(let A=0;A<W;A++){let R=O[A];L(R[0]+w,R[1]+w,R[2]+w)}}else{for(let y=0;y<W;y++){let w=O[y];L(w[2],w[1],w[0])}for(let y=0;y<W;y++){let w=O[y];L(w[0]+ee*h,w[1]+ee*h,w[2]+ee*h)}}n.addGroup(S,i.length/3-S,0)})(),(function(){let S=i.length/3,y=0;I(q,y),y+=q.length;for(let w=0,A=G.length;w<A;w++){let R=G[w];I(R,y),y+=R.length}n.addGroup(S,i.length/3-S,1)})()}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new lh[i.type]().fromJSON(i)),new r(n,e.options)}},T1={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new Me(s,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],g=e[3*i+2],_=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-u),new Me(d,1-g),new Me(_,1-v)]:[new Me(o,1-l),new Me(h,1-u),new Me(p,1-g),new Me(m,1-v)]}},Ji=class r extends ys{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},co=class r extends St{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new Me,p=new N,g=new N,_=new N,m=0,v=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,v=e[b+1].y-e[b].y,p.x=1*v,p.y=-m,p.z=0*v,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[b+1].x-e[b].x,v=e[b+1].y-e[b].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let b=0;b<=t;b++){let M=n+b*h*i,E=Math.sin(M),C=Math.cos(M);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*E,u.y=e[P].y,u.z=e[P].x*C,a.push(u.x,u.y,u.z),d.x=b/t,d.y=P/(e.length-1),o.push(d.x,d.y);let z=l[3*P+0]*E,V=l[3*P+1],H=l[3*P+0]*C;c.push(z,V,H)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let E=M+b*e.length,C=E,P=E+e.length,z=E+e.length+1,V=E+1;s.push(C,P,V),s.push(z,V,P)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Fr=class r extends ys{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Pn=class r extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let v=0;v<h;v++){let b=v*d-a;for(let M=0;M<c;M++){let E=M*u-s;g.push(E,-b,0),_.push(0,0,1),m.push(M/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<o;b++){let M=b+c*v,E=b+c*(v+1),C=b+1+c*(v+1),P=b+1+c*v;p.push(M,E,P),p.push(E,C,P)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},hh=class r extends St{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new N,g=new Me;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let v=0;v<n;v++){let b=v+m,M=b,E=b+n+1,C=b+n+2,P=b+1;o.push(M,E,P),o.push(E,C,P)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},uh=class r extends St{constructor(e=new Ki([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Xi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=g.length;m<v;m++){let b=g[m];Xi.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=Xi.triangulateShape(p,g);for(let m=0,v=g.length;m<v;m++){let b=g[m];p=p.concat(b)}for(let m=0,v=p.length;m<v;m++){let b=p[m];i.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let m=0,v=_.length;m<v;m++){let b=_[m],M=b[0]+u,E=b[1]+u,C=b[2]+u;n.push(M,E,C),l+=3}}this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Br=class r extends St{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],g=[],_=[],m=[];for(let v=0;v<=n;v++){let b=[],M=v/n,E=0;v===0&&a===0?E=.5/t:v===n&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){let P=C/t;u.x=-e*Math.cos(i+P*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(i+P*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(P+E,1-M),b.push(c++)}h.push(b)}for(let v=0;v<n;v++)for(let b=0;b<t;b++){let M=h[v][b+1],E=h[v][b],C=h[v+1][b],P=h[v+1][b+1];(v!==0||a>0)&&p.push(M,E,P),(v!==n-1||l<Math.PI)&&p.push(E,C,P)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},dh=class r extends ys{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},qn=class r extends St{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let _=g/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,v=(i+1)*(p-1)+g,b=(i+1)*p+g;a.push(_,m,b),a.push(m,v,b)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ph=class r extends St{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new N,d=new N,p=new N,g=new N,_=new N,m=new N,v=new N;for(let M=0;M<=n;++M){let E=M/n*s*Math.PI*2;b(E,s,a,e,p),b(E+.01,s,a,e,g),m.subVectors(g,p),v.addVectors(g,p),_.crossVectors(m,v),v.crossVectors(_,m),_.normalize(),v.normalize();for(let C=0;C<=i;++C){let P=C/i*Math.PI*2,z=-t*Math.cos(P),V=t*Math.sin(P);u.x=p.x+(z*v.x+V*_.x),u.y=p.y+(z*v.y+V*_.y),u.z=p.z+(z*v.z+V*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(M/n),h.push(C/i)}}for(let M=1;M<=n;M++)for(let E=1;E<=i;E++){let C=(i+1)*(M-1)+(E-1),P=(i+1)*M+(E-1),z=(i+1)*M+E,V=(i+1)*(M-1)+E;o.push(C,P,V),o.push(P,z,V)}function b(M,E,C,P,z){let V=Math.cos(M),H=Math.sin(M),Q=C/E*M,G=Math.cos(Q);z.x=P*(2+G)*.5*V,z.y=P*(2+G)*H*.5,z.z=P*Math.sin(Q)*.5}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ho=class r extends St{constructor(e=new Ml(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Me,h=new N,u=[],d=[],p=[],g=[];function _(m){h=e.getPointAt(m/t,h);let v=a.normals[m],b=a.binormals[m];for(let M=0;M<=i;M++){let E=M/i*Math.PI*2,C=Math.sin(E),P=-Math.cos(E);l.x=P*v.x+C*b.x,l.y=P*v.y+C*b.y,l.z=P*v.z+C*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)_(m);_(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=i;v++)c.x=m/t,c.y=v/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=i;v++){let b=(i+1)*(m-1)+(v-1),M=(i+1)*m+(v-1),E=(i+1)*m+v,C=(i+1)*(m-1)+v;g.push(b,M,C),g.push(M,E,C)}})()})(),this.setIndex(g),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fh=class extends St{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,s=new N;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let _=0;_<3;_++){let m=o.getX(p+_),v=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),ym(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),ym(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ym(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Xv=Object.freeze({__proto__:null,BoxGeometry:Oi,CapsuleGeometry:nh,CircleGeometry:ro,ConeGeometry:so,CylinderGeometry:Ks,DodecahedronGeometry:ih,EdgesGeometry:rh,ExtrudeGeometry:Or,IcosahedronGeometry:Ji,LatheGeometry:co,OctahedronGeometry:Fr,PlaneGeometry:Pn,PolyhedronGeometry:ys,RingGeometry:hh,ShapeGeometry:uh,SphereGeometry:Br,TetrahedronGeometry:dh,TorusGeometry:qn,TorusKnotGeometry:ph,TubeGeometry:ho,WireframeGeometry:fh});var vi=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Al=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ms=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mh=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jc(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function w1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function E1(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Mm(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Eg(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var zr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends zr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rd:s=e,o=2*t-n;break;case sd:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rd:a=e,l=2*n-t;break;case sd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,v=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-p)*m+(1.5+p)*_+.5*g,E=p*m-p*_;for(let C=0;C!==o;++C)s[C]=v*a[h+C]+b*a[c+C]+M*a[l+C]+E*a[u+C];return s}},vh=class extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},_h=class extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jc(t,this.TimeBufferType),this.values=jc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jc(e.times,Array),values:jc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&w1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};jn.prototype.ValueTypeName="",jn.prototype.TimeBufferType=Float32Array,jn.prototype.ValueBufferType=Float32Array,jn.prototype.DefaultInterpolation=Hs;var Ir=class extends jn{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="bool",Ir.prototype.ValueBufferType=Array,Ir.prototype.DefaultInterpolation=Vs,Ir.prototype.InterpolantFactoryMethodLinear=void 0,Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};Rl.prototype.ValueTypeName="color";var $i=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};$i.prototype.ValueTypeName="number";var yh=class extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qi=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion",Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends jn{constructor(e,t,n){super(e,t,n)}};Lr.prototype.ValueTypeName="string",Lr.prototype.ValueBufferType=Array,Lr.prototype.DefaultInterpolation=Vs,Lr.prototype.InterpolantFactoryMethodLinear=void 0,Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends jn{constructor(e,t,n,i){super(e,t,n,i)}};er.prototype.ValueTypeName="vector";var Cl=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(A1(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(jn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=E1(l);l=Mm(l,1,h),c=Mm(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new $i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,g){if(d.length!==0){let _=[],m=[];Eg(d,_,m,p),_.length!==0&&g.push(new h(u,_,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let g=0;g<u[p].morphTargets.length;g++)d[u[p].morphTargets[g]]=-1;for(let g in d){let _=[],m=[];for(let v=0;v!==u[p].morphTargets.length;++v){let b=u[p];_.push(b.time),m.push(b.morphTarget===g?1:0)}i.push(new $i(".morphTargetInfluence["+g+"]",_,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(er,d+".position",u,"pos",i),n(Qi,d+".quaternion",u,"rot",i),n(er,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function A1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return Rl;case"quaternion":return Qi;case"bool":case"boolean":return Ir;case"string":return Lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Eg(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var qi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Mh=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ag=new Mh,tr=class{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr={},dd=class extends Error{constructor(e,t){super(e),this.response=t}},uo=class extends tr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Cr[e]!==void 0)return void Cr[e].push({onLoad:t,onProgress:n,onError:i});Cr[e]=[],Cr[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Cr[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,_=0,m=new ReadableStream({start(v){(function b(){u.read().then(({done:M,value:E})=>{if(M)v.close();else{_+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let P=0,z=h.length;P<z;P++){let V=h[P];V.onProgress&&V.onProgress(C)}v.enqueue(E),b()}},M=>{v.error(M)})})()}});return new Response(m)}throw new dd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{qi.add(`file:${e}`,c);let h=Cr[e];delete Cr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Cr[e];if(h===void 0)throw this.manager.itemError(e),c;delete Cr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qa=new WeakMap,po=class extends tr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=qa.get(a);u===void 0&&(u=[],qa.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ka("img");function l(){h(),t&&t(this);let u=qa.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}qa.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),qi.remove(`image:${e}`);let d=qa.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}qa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var $s=class extends tr{constructor(e){super(e)}load(e,t,n,i){let s=new an,a=new po(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Qs=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Il=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$u=new $e,bm=new N,Sm=new N,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),$u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pd=class extends Ll{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ws*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pl=class extends Qs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tm=new $e,Jo=new N,Qu=new N,fd=class extends Ll{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jo),Qu.copy(n.position),Qu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qu),n.updateMatrixWorld(),i.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tm,n.coordinateSystem,n.reversedDepth)}},ea=class extends Qs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fd}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nr=class extends Qa{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},md=class extends Ll{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new md}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ed=new WeakMap,Dl=class extends tr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=qi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(c=>{if(ed.has(a)!==!0)return t&&t(c),s.manager.itemEnd(e),c;i&&i(ed.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ed.set(l,c),qi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qv=new $e,Yv=new $e,Zv=new $e;var bh=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kv=new N,Jv=new Ln,$v=new N,Qv=new N,e_=new N;var t_=new N,n_=new Ln,i_=new N,r_=new N;var lp="\\[\\]\\.:\\/",R1=new RegExp("["+lp+"]","g"),td="[^"+lp+"]",C1="[^"+lp.replace("\\.","")+"]",I1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",td)+/(WCOD+)?/.source.replace("WCOD",C1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td)+"$"),L1=["material","materials","bones","map"],Dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(e){let t=I1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);L1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=class{constructor(r,e,t){let n=t||Dt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray],Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var a_=new $e;var o_=new Me;var l_=new N,c_=new N,h_=new N,u_=new N,d_=new N,p_=new N,f_=new N;var m_=new N;var g_=new N,x_=new $e,v_=new $e;var __=new N,y_=new Xe,M_=new Xe;var b_=new N,S_=new N,T_=new N;var w_=new N,E_=new Qa;var A_=new Fn;var R_=new N;function cp(r,e,t,n){let i=(function(s){switch(s){case _i:case yd:return{byteLength:1,components:1};case xo:case Md:case vo:return{byteLength:2,components:1};case Nh:case Uh:return{byteLength:2,components:4};case ia:case Dh:case yi:return{byteLength:4,components:1};case bd:case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case Oh:case Fh:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case Mi:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jg(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function D1(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var mt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},ke={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ar={basic:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Dn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Dn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Dn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Dn([ke.points,ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Dn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Dn([ke.common,ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Dn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Dn([ke.sprite,ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Dn([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Dn([ke.lights,ke.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ar.physical={uniforms:Dn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Vh={r:0,b:0,g:0},aa=new zn,N1=new $e;function U1(r,e,t,n,i,s,a){let o=new Xe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function g(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function _(m,v){m.getRGB(Vh,ap(r)),n.buffers.color.setClear(Vh.r,Vh.g,Vh.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,_(o,h)},render:function(m){let v=!1,b=g(m);b===null?_(o,h):b&&b.isColor&&(_(b,1),v=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Fl)?(c===void 0&&(c=new bt(new Oi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:sa(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),aa.copy(v.backgroundRotation),aa.x*=-1,aa.y*=-1,aa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(aa.y*=-1,aa.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(aa)),c.material.toneMapped=Mt.getTransfer(b.colorSpace)!==Ct,u===b&&d===b.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new bt(new Pn(2,2),new ai({name:"BackgroundMaterial",uniforms:sa(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(b.colorSpace)!==Ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function O1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let b=[],M=[],E=[];for(let C=0;C<t;C++)b[C]=0,M[C]=0,E[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:M,attributeDivisors:E,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let b=0,M=v.length;b<M;b++)v[b]=0}function u(v){d(v,0)}function d(v,b){let M=s.newAttributes,E=s.enabledAttributes,C=s.attributeDivisors;M[v]=1,E[v]===0&&(r.enableVertexAttribArray(v),E[v]=1),C[v]!==b&&(r.vertexAttribDivisor(v,b),C[v]=b)}function p(){let v=s.newAttributes,b=s.enabledAttributes;for(let M=0,E=b.length;M<E;M++)b[M]!==v[M]&&(r.disableVertexAttribArray(M),b[M]=0)}function g(v,b,M,E,C,P,z){z===!0?r.vertexAttribIPointer(v,b,M,C,P):r.vertexAttribPointer(v,b,M,E,C,P)}function _(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,b,M,E,C){let P=!1,z=(function(V,H,Q){let G=Q.wireframe===!0,U=n[V.id];U===void 0&&(U={},n[V.id]=U);let ie=U[H.id];ie===void 0&&(ie={},U[H.id]=ie);let q=ie[G];return q===void 0&&(q=c(r.createVertexArray()),ie[G]=q),q})(E,M,b);s!==z&&(s=z,o(s.object)),P=(function(V,H,Q,G){let U=s.attributes,ie=H.attributes,q=0,ne=Q.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let me=U[ee],le=ie[ee];if(le===void 0&&(ee==="instanceMatrix"&&V.instanceMatrix&&(le=V.instanceMatrix),ee==="instanceColor"&&V.instanceColor&&(le=V.instanceColor)),me===void 0||me.attribute!==le||le&&me.data!==le.data)return!0;q++}return s.attributesNum!==q||s.index!==G})(v,E,M,C),P&&(function(V,H,Q,G){let U={},ie=H.attributes,q=0,ne=Q.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let me=ie[ee];me===void 0&&(ee==="instanceMatrix"&&V.instanceMatrix&&(me=V.instanceMatrix),ee==="instanceColor"&&V.instanceColor&&(me=V.instanceColor));let le={};le.attribute=me,me&&me.data&&(le.data=me.data),U[ee]=le,q++}s.attributes=U,s.attributesNum=q,s.index=G})(v,E,M,C),C!==null&&e.update(C,r.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,(function(V,H,Q,G){h();let U=G.attributes,ie=Q.getAttributes(),q=H.defaultAttributeValues;for(let ne in ie){let ee=ie[ne];if(ee.location>=0){let me=U[ne];if(me===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(me=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(me=V.instanceColor)),me!==void 0){let le=me.normalized,Oe=me.itemSize,ce=e.get(me);if(ce===void 0)continue;let O=ce.buffer,Z=ce.type,W=ce.bytesPerElement,j=Z===r.INT||Z===r.UNSIGNED_INT||me.gpuType===Dh;if(me.isInterleavedBufferAttribute){let I=me.data,B=I.stride,L=me.offset;if(I.isInstancedInterleavedBuffer){for(let f=0;f<ee.locationSize;f++)d(ee.location+f,I.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let f=0;f<ee.locationSize;f++)u(ee.location+f);r.bindBuffer(r.ARRAY_BUFFER,O);for(let f=0;f<ee.locationSize;f++)g(ee.location+f,Oe/ee.locationSize,Z,le,B*W,(L+Oe/ee.locationSize*f)*W,j)}else{if(me.isInstancedBufferAttribute){for(let I=0;I<ee.locationSize;I++)d(ee.location+I,me.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let I=0;I<ee.locationSize;I++)u(ee.location+I);r.bindBuffer(r.ARRAY_BUFFER,O);for(let I=0;I<ee.locationSize;I++)g(ee.location+I,Oe/ee.locationSize,Z,le,Oe*W,Oe/ee.locationSize*I*W,j)}}else if(q!==void 0){let le=q[ne];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(ee.location,le);break;case 3:r.vertexAttrib3fv(ee.location,le);break;case 4:r.vertexAttrib4fv(ee.location,le);break;default:r.vertexAttrib1fv(ee.location,le)}}}}p()})(v,b,M,E),C!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:_,resetDefaultState:m,dispose:function(){_();for(let v in n){let b=n[v];for(let M in b){let E=b[M];for(let C in E)l(E[C].object),delete E[C];delete b[M]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let M in b){let E=b[M];for(let C in E)l(E[C].object),delete E[C];delete b[M]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let b in n){let M=n[b];if(M[v.id]===void 0)continue;let E=M[v.id];for(let C in E)l(E[C].object),delete E[C];delete M[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function F1(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function B1(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Mi||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==_i&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==yi&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function z1(r){let e=this,t=null,n=0,i=!1,s=!1,a=new ii,o=new lt,l={value:null,needsUpdate:!1};function c(h,u,d,p){let g=h!==null?h.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=d+4*g,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<m)&&(_=new Float32Array(m));for(let b=0,M=d;b!==g;++b,M+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,b=4*v,M=m.clippingState||null;l.value=M,M=c(p,u,b,d);for(let E=0;E!==b;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}}}function k1(r){let e=new WeakMap;function t(i,s){return s===Ih?i.mapping=mo:s===Lh&&(i.mapping=ta),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ih||s===Lh){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new $c(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Rg=[.125,.215,.35,.446,.526,.582],Gl=20,hp=new nr,Cg=new Xe,up=null,dp=0,pp=0,fp=!1,la=(1+Math.sqrt(5))/2,Mo=1/la,Ig=[new N(-la,Mo,0),new N(la,Mo,0),new N(-Mo,0,la),new N(Mo,0,la),new N(0,la,-Mo),new N(0,la,Mo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],G1=new N,jh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=G1}=s;up=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(up,dp,pp),this._renderer.xr.enabled=fp,e.scissorTest=!1,Hh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),up=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:vo,format:Mi,colorSpace:yn,depthBuffer:!1},i=Lg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lg(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Rg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let g=1/p;d>a-4?g=Rg[d-a+4-1]:d===0&&(g=0),c.push(g);let _=1/(p-2),m=-_,v=1+_,b=[m,m,v,m,v,v,m,m,v,v,m,v],M=6,E=6,C=3,P=2,z=1,V=new Float32Array(C*E*M),H=new Float32Array(P*E*M),Q=new Float32Array(z*E*M);for(let U=0;U<M;U++){let ie=U%3*2/3-1,q=U>2?0:-1,ne=[ie,q,0,ie+2/3,q,0,ie+2/3,q+1,0,ie,q,0,ie+2/3,q+1,0,ie,q+1,0];V.set(ne,C*E*U),H.set(b,P*E*U);let ee=[U,U,U,U,U,U];Q.set(ee,z*E*U)}let G=new St;G.setAttribute("position",new It(V,C)),G.setAttribute("uv",new It(H,P)),G.setAttribute("faceIndex",new It(Q,z)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Gl),h=new N(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Gl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Tp(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,hp)}_sceneToCubeUV(e,t,n,i,s){let a=new Jt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Cg),c.toneMapping=Gr,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null));let d=new qt({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),p=new bt(new Oi,d),g=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,g=!0):(d.color.copy(Cg),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));let b=this._cubeSize;Hh(i,v*b,m>2?b:0,b,b),c.setRenderTarget(i),g&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===mo||e.mapping===ta;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pg());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Hh(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,hp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ig[(i-s-1)%Ig.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new bt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,_=isFinite(s)?1+Math.floor(3*g):Gl;_>Gl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let m=[],v=0;for(let E=0;E<Gl;++E){let C=E/g,P=Math.exp(-C*C/2);m.push(P),E===0?v+=P:E<_&&(v+=2*P)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let M=this._sizeLods[i];Hh(t,3*M*(i>b-4?i-b+4:0),4*(this._cubeSize-M),3*M,2*M),l.setRenderTarget(t),l.render(h,hp)}};function Lg(r,e,t){let n=new xi(r,e,t);return n.texture.mapping=Fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Pg(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tp(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Dg(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Tp(){return`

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
	`}function V1(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ih||s===Lh,o=s===mo||s===ta;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new jh(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new jh(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function H1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ja("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function W1(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let m=0,v=_.length;m<v;m+=3){let b=_[m+0],M=_[m+1],E=_[m+2];c.push(b,M,M,E,E,b)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let m=0,v=_.length/3-1;m<v;m+=3){let b=m+0,M=m+1,E=m+2;c.push(b,M,M,E,E,b)}}}let p=new(sp(c)?ol:al)(c,1);p.version=d;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function j1(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function X1(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function q1(r,e,t){let n=new WeakMap,i=new wt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let V=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*E*4*h),P=new rl(C,M,E,h);P.type=yi,P.needsUpdate=!0;let z=4*b;for(let H=0;H<h;H++){let Q=_[H],G=m[H],U=v[H],ie=M*E*4*H;for(let q=0;q<Q.count;q++){let ne=q*z;d===!0&&(i.fromBufferAttribute(Q,q),C[ie+ne+0]=i.x,C[ie+ne+1]=i.y,C[ie+ne+2]=i.z,C[ie+ne+3]=0),p===!0&&(i.fromBufferAttribute(G,q),C[ie+ne+4]=i.x,C[ie+ne+5]=i.y,C[ie+ne+6]=i.z,C[ie+ne+7]=0),g===!0&&(i.fromBufferAttribute(U,q),C[ie+ne+8]=i.x,C[ie+ne+9]=i.y,C[ie+ne+10]=i.z,C[ie+ne+11]=U.itemSize===4?i.w:1)}}u={count:h,texture:P,size:new Me(M,E)},n.set(a,u),a.addEventListener("dispose",V)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Y1(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var $g=new an,Ng=new Zs(1,1),Qg=new rl,e0=new Kc,t0=new ll,Ug=[],Og=[],Fg=new Float32Array(16),Bg=new Float32Array(9),zg=new Float32Array(4);function So(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ug[i];if(s===void 0&&(s=new Float32Array(i),Ug[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function on(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ln(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function qh(r,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Z1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function K1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2fv(this.addr,e),ln(t,e)}}function J1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;r.uniform3fv(this.addr,e),ln(t,e)}}function $1(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4fv(this.addr,e),ln(t,e)}}function Q1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;zg.set(n),r.uniformMatrix2fv(this.addr,!1,zg),ln(t,n)}}function ex(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Bg.set(n),r.uniformMatrix3fv(this.addr,!1,Bg),ln(t,n)}}function tx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Fg.set(n),r.uniformMatrix4fv(this.addr,!1,Fg),ln(t,n)}}function nx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ix(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2iv(this.addr,e),ln(t,e)}}function rx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3iv(this.addr,e),ln(t,e)}}function sx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4iv(this.addr,e),ln(t,e)}}function ax(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ox(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2uiv(this.addr,e),ln(t,e)}}function lx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3uiv(this.addr,e),ln(t,e)}}function cx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4uiv(this.addr,e),ln(t,e)}}function hx(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Ng.compareFunction=tp,s=Ng):s=$g,t.setTexture2D(e||s,i)}function ux(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||e0,i)}function dx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||t0,i)}function px(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qg,i)}function fx(r,e){r.uniform1fv(this.addr,e)}function mx(r,e){let t=So(e,this.size,2);r.uniform2fv(this.addr,t)}function gx(r,e){let t=So(e,this.size,3);r.uniform3fv(this.addr,t)}function xx(r,e){let t=So(e,this.size,4);r.uniform4fv(this.addr,t)}function vx(r,e){let t=So(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _x(r,e){let t=So(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function yx(r,e){let t=So(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Mx(r,e){r.uniform1iv(this.addr,e)}function bx(r,e){r.uniform2iv(this.addr,e)}function Sx(r,e){r.uniform3iv(this.addr,e)}function Tx(r,e){r.uniform4iv(this.addr,e)}function wx(r,e){r.uniform1uiv(this.addr,e)}function Ex(r,e){r.uniform2uiv(this.addr,e)}function Ax(r,e){r.uniform3uiv(this.addr,e)}function Rx(r,e){r.uniform4uiv(this.addr,e)}function Cx(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);on(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||$g,s[a])}function Ix(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);on(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||e0,s[a])}function Lx(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);on(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||t0,s[a])}function Px(r,e,t){let n=this.cache,i=e.length,s=qh(t,i);on(n,s)||(r.uniform1iv(this.addr,s),ln(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Qg,s[a])}var gp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Z1;case 35664:return K1;case 35665:return J1;case 35666:return $1;case 35674:return Q1;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}})(t.type)}},xp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return fx;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Tx;case 5125:return wx;case 36294:return Ex;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Px}})(t.type)}},vp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},mp=/(\w+)(\])?(\[|\.)?/g;function kg(r,e){r.seq.push(e),r.map[e.id]=e}function Dx(r,e,t){let n=r.name,i=n.length;for(mp.lastIndex=0;;){let s=mp.exec(n),a=mp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){kg(t,c===void 0?new gp(o,r,e):new xp(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new vp(o),kg(t,h)),t=h}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Dx(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Gg(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Nx=0,Vg=new lt;function Hg(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Ux(r,e){let t=(function(n){Mt._getMatrix(Vg,Mt.workingColorSpace,n);let i=`mat3( ${Vg.elements.map(s=>s.toFixed(4))} )`;switch(Mt.getTransfer(n)){case nl:return[i,"LinearTransferOETF"];case Ct:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ox(r,e){let t;switch(e){case Jm:t="Linear";break;case $m:t="Reinhard";break;case Qm:t="Cineon";break;case eg:t="ACESFilmic";break;case ng:t="AgX";break;case ig:t="Neutral";break;case tg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new N;function Fx(){return Mt.getLuminanceCoefficients(Wh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Wh.x.toFixed(4)}, ${Wh.y.toFixed(4)}, ${Wh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vl(r){return r!==""}function Wg(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(r){return r.replace(Bx,kx)}var zx=new Map;function kx(r,e){let t=mt[e];if(t===void 0){let n=zx.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return _p(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(r){return r.replace(Gx,Vx)}function Vx(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Hx(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let U="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===Nl?U="SHADOWMAP_TYPE_PCF":G.shadowMapType===Am?U="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===ir&&(U="SHADOWMAP_TYPE_VSM"),U})(t),c=(function(G){let U="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case mo:case ta:U="ENVMAP_TYPE_CUBE";break;case Fl:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(G){let U="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===ta&&(U="ENVMAP_MODE_REFRACTION"),U})(t),u=(function(G){let U="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case Ym:U="ENVMAP_BLENDING_MULTIPLY";break;case Zm:U="ENVMAP_BLENDING_MIX";break;case Km:U="ENVMAP_BLENDING_ADD"}return U})(t),d=(function(G){let U=G.envMapCubeUVHeight;if(U===null)return null;let ie=Math.log2(U)-2,q=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,ie),112)),texelHeight:q,maxMip:ie}})(t),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vl).join(`
`)})(t),g=(function(G){let U=[];for(let ie in G){let q=G[ie];q!==!1&&U.push("#define "+ie+" "+q)}return U.join(`
`)})(s),_=i.createProgram(),m,v,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vl).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vl).join(`
`),v.length>0&&(v+=`
`)):(m=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vl).join(`
`),v=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?mt.tonemapping_pars_fragment:"",t.toneMapping!==Gr?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vl).join(`
`)),a=_p(a),a=Wg(a,t),a=jg(a,t),o=_p(o),o=Wg(o,t),o=jg(o,t),a=Xg(a),o=Xg(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=b+m+a,E=b+v+o,C=Gg(i,i.VERTEX_SHADER,M),P=Gg(i,i.FRAGMENT_SHADER,E);function z(G){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",ie=i.getShaderInfoLog(C)||"",q=i.getShaderInfoLog(P)||"",ne=U.trim(),ee=ie.trim(),me=q.trim(),le=!0,Oe=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,P);else{let ce=Hg(i,C,"vertex"),O=Hg(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ne+`
`+ce+`
`+O)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):ee!==""&&me!==""||(Oe=!1);Oe&&(G.diagnostics={runnable:le,programLog:ne,vertexShader:{log:ee,prefix:m},fragmentShader:{log:me,prefix:v}})}i.deleteShader(C),i.deleteShader(P),V=new bo(i,_),H=(function(U,ie){let q={},ne=U.getProgramParameter(ie,U.ACTIVE_ATTRIBUTES);for(let ee=0;ee<ne;ee++){let me=U.getActiveAttrib(ie,ee),le=me.name,Oe=1;me.type===U.FLOAT_MAT2&&(Oe=2),me.type===U.FLOAT_MAT3&&(Oe=3),me.type===U.FLOAT_MAT4&&(Oe=4),q[le]={type:me.type,location:U.getAttribLocation(ie,le),locationSize:Oe}}return q})(i,_)}let V,H;i.attachShader(_,C),i.attachShader(_,P),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return V===void 0&&z(this),V},this.getAttributes=function(){return H===void 0&&z(this),H};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=i.getProgramParameter(_,37297)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=P,this}var Wx=0,yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mp(e),t.set(e,n)),n}},Mp=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function jx(r,e,t,n,i,s,a){let o=new sl,l=new yp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,b,M,E){let C=M.fog,P=E.geometry,z=m.isMeshStandardMaterial?M.environment:null,V=(m.isMeshStandardMaterial?t:e).get(m.envMap||z),H=V&&V.mapping===Fl?V.image.height:null,Q=g[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,U=G!==void 0?G.length:0,ie,q,ne,ee,me=0;if(P.morphAttributes.position!==void 0&&(me=1),P.morphAttributes.normal!==void 0&&(me=2),P.morphAttributes.color!==void 0&&(me=3),Q){let rn=ar[Q];ie=rn.vertexShader,q=rn.fragmentShader}else ie=m.vertexShader,q=m.fragmentShader,l.update(m),ne=l.getVertexShaderID(m),ee=l.getFragmentShaderID(m);let le=r.getRenderTarget(),Oe=r.state.buffers.depth.getReversed(),ce=E.isInstancedMesh===!0,O=E.isBatchedMesh===!0,Z=!!m.map,W=!!m.matcap,j=!!V,I=!!m.aoMap,B=!!m.lightMap,L=!!m.bumpMap,f=!!m.normalMap,x=!!m.displacementMap,T=!!m.emissiveMap,S=!!m.metalnessMap,y=!!m.roughnessMap,w=m.anisotropy>0,A=m.clearcoat>0,R=m.dispersion>0,Y=m.iridescence>0,k=m.sheen>0,J=m.transmission>0,fe=w&&!!m.anisotropyMap,Le=A&&!!m.clearcoatMap,Se=A&&!!m.clearcoatNormalMap,ve=A&&!!m.clearcoatRoughnessMap,Be=Y&&!!m.iridescenceMap,Ke=Y&&!!m.iridescenceThicknessMap,gt=k&&!!m.sheenColorMap,ut=k&&!!m.sheenRoughnessMap,dt=!!m.specularMap,ze=!!m.specularColorMap,Qe=!!m.specularIntensityMap,xt=J&&!!m.transmissionMap,tn=J&&!!m.thicknessMap,qe=!!m.gradientMap,_t=!!m.alphaMap,pt=m.alphaTest>0,Un=!!m.alphaHash,Ri=!!m.extensions,X=Gr;m.toneMapped&&(le!==null&&le.isXRRenderTarget!==!0||(X=r.toneMapping));let Bt={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:ie,fragmentShader:q,defines:m.defines,customVertexShaderID:ne,customFragmentShaderID:ee,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:O,batchingColor:O&&E._colorsTexture!==null,instancing:ce,instancingColor:ce&&E.instanceColor!==null,instancingMorph:ce&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?r.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yn,alphaToCoverage:!!m.alphaToCoverage,map:Z,matcap:W,envMap:j,envMapMode:j&&V.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:B,bumpMap:L,normalMap:f,displacementMap:d&&x,emissiveMap:T,normalMapObjectSpace:f&&m.normalMapType===hg,normalMapTangentSpace:f&&m.normalMapType===cg,metalnessMap:S,roughnessMap:y,anisotropy:w,anisotropyMap:fe,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:Se,clearcoatRoughnessMap:ve,dispersion:R,iridescence:Y,iridescenceMap:Be,iridescenceThicknessMap:Ke,sheen:k,sheenColorMap:gt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:ze,specularIntensityMap:Qe,transmission:J,transmissionMap:xt,thicknessMap:tn,gradientMap:qe,opaque:m.transparent===!1&&m.blending===Ul&&m.alphaToCoverage===!1,alphaMap:_t,alphaTest:pt,alphaHash:Un,combine:m.combine,mapUv:Z&&_(m.map.channel),aoMapUv:I&&_(m.aoMap.channel),lightMapUv:B&&_(m.lightMap.channel),bumpMapUv:L&&_(m.bumpMap.channel),normalMapUv:f&&_(m.normalMap.channel),displacementMapUv:x&&_(m.displacementMap.channel),emissiveMapUv:T&&_(m.emissiveMap.channel),metalnessMapUv:S&&_(m.metalnessMap.channel),roughnessMapUv:y&&_(m.roughnessMap.channel),anisotropyMapUv:fe&&_(m.anisotropyMap.channel),clearcoatMapUv:Le&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(m.sheenRoughnessMap.channel),specularMapUv:dt&&_(m.specularMap.channel),specularColorMapUv:ze&&_(m.specularColorMap.channel),specularIntensityMapUv:Qe&&_(m.specularIntensityMap.channel),transmissionMapUv:xt&&_(m.transmissionMap.channel),thicknessMapUv:tn&&_(m.thicknessMap.channel),alphaMapUv:_t&&_(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(f||w),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(Z||_t),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Oe,skinning:E.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&b.length>0,shadowMapType:r.shadowMap.type,toneMapping:X,decodeVideoTexture:Z&&m.map.isVideoTexture===!0&&Mt.getTransfer(m.map.colorSpace)===Ct,decodeVideoTextureEmissive:T&&m.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(m.emissiveMap.colorSpace)===Ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Lt,flipSided:m.side===li,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ri&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ri&&m.extensions.multiDraw===!0||O)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)v.push(b),v.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)})(v,m),(function(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=g[m.type],b;if(v){let M=ar[v];b=Mg.clone(M.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,v){let b;for(let M=0,E=h.length;M<E;M++){let C=h[M];if(C.cacheKey===v){b=C,++b.usedTimes;break}}return b===void 0&&(b=new Hx(r,v,m,s),h.push(b)),b},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Xx(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function qx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Zg(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||qx),n.length>1&&n.sort(o||Yg),i.length>1&&i.sort(o||Yg)}}}function Yx(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Zg,r.set(e,[i])):t>=n.length?(i=new Zg,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Zx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N}}return r[e.id]=t,t}}}var Kx=0;function Jx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $x(r){let e=new Zx,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new N);let i=new N,s=new $e,a=new $e;return{setup:function(o){let l=0,c=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let u=0,d=0,p=0,g=0,_=0,m=0,v=0,b=0,M=0,E=0,C=0;o.sort(Jx);for(let z=0,V=o.length;z<V;z++){let H=o[z],Q=H.color,G=H.intensity,U=H.distance,ie=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)l+=Q.r*G,c+=Q.g*G,h+=Q.b*G;else if(H.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(H.sh.coefficients[q],G);C++}else if(H.isDirectionalLight){let q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ne=H.shadow,ee=t.get(H);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,n.directionalShadow[u]=ee,n.directionalShadowMap[u]=ie,n.directionalShadowMatrix[u]=H.shadow.matrix,m++}n.directional[u]=q,u++}else if(H.isSpotLight){let q=e.get(H);q.position.setFromMatrixPosition(H.matrixWorld),q.color.copy(Q).multiplyScalar(G),q.distance=U,q.coneCos=Math.cos(H.angle),q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),q.decay=H.decay,n.spot[p]=q;let ne=H.shadow;if(H.map&&(n.spotLightMap[M]=H.map,M++,ne.updateMatrices(H),H.castShadow&&E++),n.spotLightMatrix[p]=ne.matrix,H.castShadow){let ee=t.get(H);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,n.spotShadow[p]=ee,n.spotShadowMap[p]=ie,b++}p++}else if(H.isRectAreaLight){let q=e.get(H);q.color.copy(Q).multiplyScalar(G),q.halfWidth.set(.5*H.width,0,0),q.halfHeight.set(0,.5*H.height,0),n.rectArea[g]=q,g++}else if(H.isPointLight){let q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),q.distance=H.distance,q.decay=H.decay,H.castShadow){let ne=H.shadow,ee=t.get(H);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,ee.shadowCameraNear=ne.camera.near,ee.shadowCameraFar=ne.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=ie,n.pointShadowMatrix[d]=H.shadow.matrix,v++}n.point[d]=q,d++}else if(H.isHemisphereLight){let q=e.get(H);q.skyColor.copy(H.color).multiplyScalar(G),q.groundColor.copy(H.groundColor).multiplyScalar(G),n.hemi[_]=q,_++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let P=n.hash;P.directionalLength===u&&P.pointLength===d&&P.spotLength===p&&P.rectAreaLength===g&&P.hemiLength===_&&P.numDirectionalShadows===m&&P.numPointShadows===v&&P.numSpotShadows===b&&P.numSpotMaps===M&&P.numLightProbes===C||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,P.directionalLength=u,P.pointLength=d,P.spotLength=p,P.rectAreaLength=g,P.hemiLength=_,P.numDirectionalShadows=m,P.numPointShadows=v,P.numSpotShadows=b,P.numSpotMaps=M,P.numLightProbes=C,n.version=Kx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,g=l.matrixWorldInverse;for(let _=0,m=o.length;_<m;_++){let v=o[_];if(v.isDirectionalLight){let b=n.directional[c];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),c++}else if(v.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(.5*v.width,0,0),b.halfHeight.set(0,.5*v.height,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}},state:n}}function Kg(r){let e=new $x(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Qx(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Kg(r),e.set(t,[s])):n>=i.length?(s=new Kg(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function ev(r,e,t){let n=new vs,i=new Me,s=new Me,a=new wt,o=new mh({depthPacking:lg}),l=new gh,c={},h=t.maxTextureSize,u={[Ss]:li,[li]:Ss,[Lt]:Lt},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let v=this.type;function b(P,z){let V=e.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new xi(i.x,i.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(z,null,V,d,_,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(z,null,V,p,_,null)}function M(P,z,V,H){let Q=null,G=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)Q=G;else if(Q=V.isPointLight===!0?l:o,r.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let U=Q.uuid,ie=z.uuid,q=c[U];q===void 0&&(q={},c[U]=q);let ne=q[ie];ne===void 0&&(ne=Q.clone(),q[ie]=ne,z.addEventListener("dispose",C)),Q=ne}return Q.visible=z.visible,Q.wireframe=z.wireframe,Q.side=H===ir?z.shadowSide!==null?z.shadowSide:z.side:z.shadowSide!==null?z.shadowSide:u[z.side],Q.alphaMap=z.alphaMap,Q.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,Q.map=z.map,Q.clipShadows=z.clipShadows,Q.clippingPlanes=z.clippingPlanes,Q.clipIntersection=z.clipIntersection,Q.displacementMap=z.displacementMap,Q.displacementScale=z.displacementScale,Q.displacementBias=z.displacementBias,Q.wireframeLinewidth=z.wireframeLinewidth,Q.linewidth=z.linewidth,V.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(r.properties.get(Q).light=V),Q}function E(P,z,V,H,Q){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Q===ir)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let U=e.update(P),ie=P.material;if(Array.isArray(ie)){let q=U.groups;for(let ne=0,ee=q.length;ne<ee;ne++){let me=q[ne],le=ie[me.materialIndex];if(le&&le.visible){let Oe=M(P,le,H,Q);P.onBeforeShadow(r,P,z,V,U,Oe,me),r.renderBufferDirect(V,null,U,Oe,P,me),P.onAfterShadow(r,P,z,V,U,Oe,me)}}}else if(ie.visible){let q=M(P,ie,H,Q);P.onBeforeShadow(r,P,z,V,U,q,null),r.renderBufferDirect(V,null,U,q,P,null),P.onAfterShadow(r,P,z,V,U,q,null)}}let G=P.children;for(let U=0,ie=G.length;U<ie;U++)E(G[U],z,V,H,Q)}function C(P){P.target.removeEventListener("dispose",C);for(let z in c){let V=c[z],H=P.target.uuid;H in V&&(V[H].dispose(),delete V[H])}}this.render=function(P,z,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let H=r.getRenderTarget(),Q=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ts),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let ie=v!==ir&&this.type===ir,q=v===ir&&this.type!==ir;for(let ne=0,ee=P.length;ne<ee;ne++){let me=P[ne],le=me.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;i.copy(le.mapSize);let Oe=le.getFrameExtents();if(i.multiply(Oe),s.copy(le.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Oe.x),i.x=s.x*Oe.x,le.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Oe.y),i.y=s.y*Oe.y,le.mapSize.y=s.y)),le.map===null||ie===!0||q===!0){let O=this.type!==ir?{minFilter:si,magFilter:si}:{};le.map!==null&&le.map.dispose(),le.map=new xi(i.x,i.y,O),le.map.texture.name=me.name+".shadowMap",le.camera.updateProjectionMatrix()}r.setRenderTarget(le.map),r.clear();let ce=le.getViewportCount();for(let O=0;O<ce;O++){let Z=le.getViewport(O);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),U.viewport(a),le.updateMatrices(me,O),n=le.getFrustum(),E(z,V,le.camera,me,this.type)}le.isPointLightShadow!==!0&&this.type===ir&&b(le,V),le.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(H,Q,G)}}var tv={[Sh]:Th,[wh]:Rh,[Eh]:Ch,[Ol]:Ah,[Th]:Sh,[Rh]:wh,[Ch]:Eh,[Ah]:Ol};function nv(r,e){let t=new function(){let y=!1,w=new wt,A=null,R=new wt(0,0,0,0);return{setMask:function(Y){A===Y||y||(r.colorMask(Y,Y,Y,Y),A=Y)},setLocked:function(Y){y=Y},setClear:function(Y,k,J,fe,Le){Le===!0&&(Y*=fe,k*=fe,J*=fe),w.set(Y,k,J,fe),R.equals(w)===!1&&(r.clearColor(Y,k,J,fe),R.copy(w))},reset:function(){y=!1,A=null,R.set(-1,0,0,0)}}},n=new function(){let y=!1,w=!1,A=null,R=null,Y=null;return{setReversed:function(k){if(w!==k){let J=e.get("EXT_clip_control");k?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),w=k;let fe=Y;Y=null,this.setClear(fe)}},getReversed:function(){return w},setTest:function(k){k?j(r.DEPTH_TEST):I(r.DEPTH_TEST)},setMask:function(k){A===k||y||(r.depthMask(k),A=k)},setFunc:function(k){if(w&&(k=tv[k]),R!==k){switch(k){case Sh:r.depthFunc(r.NEVER);break;case Th:r.depthFunc(r.ALWAYS);break;case wh:r.depthFunc(r.LESS);break;case Ol:r.depthFunc(r.LEQUAL);break;case Eh:r.depthFunc(r.EQUAL);break;case Ah:r.depthFunc(r.GEQUAL);break;case Rh:r.depthFunc(r.GREATER);break;case Ch:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}R=k}},setLocked:function(k){y=k},setClear:function(k){Y!==k&&(w&&(k=1-k),r.clearDepth(k),Y=k)},reset:function(){y=!1,A=null,R=null,Y=null,w=!1}}},i=new function(){let y=!1,w=null,A=null,R=null,Y=null,k=null,J=null,fe=null,Le=null;return{setTest:function(Se){y||(Se?j(r.STENCIL_TEST):I(r.STENCIL_TEST))},setMask:function(Se){w===Se||y||(r.stencilMask(Se),w=Se)},setFunc:function(Se,ve,Be){A===Se&&R===ve&&Y===Be||(r.stencilFunc(Se,ve,Be),A=Se,R=ve,Y=Be)},setOp:function(Se,ve,Be){k===Se&&J===ve&&fe===Be||(r.stencilOp(Se,ve,Be),k=Se,J=ve,fe=Be)},setLocked:function(Se){y=Se},setClear:function(Se){Le!==Se&&(r.clearStencil(Se),Le=Se)},reset:function(){y=!1,w=null,A=null,R=null,Y=null,k=null,J=null,fe=null,Le=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,_=null,m=null,v=null,b=null,M=null,E=new Xe(0,0,0),C=0,P=!1,z=null,V=null,H=null,Q=null,G=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,q=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ie=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ie=q>=2);let ee=null,me={},le=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),ce=new wt().fromArray(le),O=new wt().fromArray(Oe);function Z(y,w,A,R){let Y=new Uint8Array(4),k=r.createTexture();r.bindTexture(y,k),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let J=0;J<A;J++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(w,0,r.RGBA,1,1,R,0,r.RGBA,r.UNSIGNED_BYTE,Y):r.texImage2D(w+J,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Y);return k}let W={};function j(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function I(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}W[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),j(r.DEPTH_TEST),n.setFunc(Ol),x(!1),T(gd),j(r.CULL_FACE),f(Ts);let B={[fo]:r.FUNC_ADD,[Cm]:r.FUNC_SUBTRACT,[Im]:r.FUNC_REVERSE_SUBTRACT};B[Lm]=r.MIN,B[Pm]=r.MAX;let L={[Dm]:r.ZERO,[Nm]:r.ONE,[Um]:r.SRC_COLOR,[Fm]:r.SRC_ALPHA,[Hm]:r.SRC_ALPHA_SATURATE,[Gm]:r.DST_COLOR,[zm]:r.DST_ALPHA,[Om]:r.ONE_MINUS_SRC_COLOR,[Bm]:r.ONE_MINUS_SRC_ALPHA,[Vm]:r.ONE_MINUS_DST_COLOR,[km]:r.ONE_MINUS_DST_ALPHA,[Wm]:r.CONSTANT_COLOR,[jm]:r.ONE_MINUS_CONSTANT_COLOR,[Xm]:r.CONSTANT_ALPHA,[qm]:r.ONE_MINUS_CONSTANT_ALPHA};function f(y,w,A,R,Y,k,J,fe,Le,Se){if(y!==Ts){if(d===!1&&(j(r.BLEND),d=!0),y===Rm)Y=Y||w,k=k||A,J=J||R,w===g&&Y===v||(r.blendEquationSeparate(B[w],B[Y]),g=w,v=Y),A===_&&R===m&&k===b&&J===M||(r.blendFuncSeparate(L[A],L[R],L[k],L[J]),_=A,m=R,b=k,M=J),fe.equals(E)!==!1&&Le===C||(r.blendColor(fe.r,fe.g,fe.b,Le),E.copy(fe),C=Le),p=y,P=!1;else if(y!==p||Se!==P){if(g===fo&&v===fo||(r.blendEquation(r.FUNC_ADD),g=fo,v=fo),Se)switch(y){case Ul:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rr:r.blendFunc(r.ONE,r.ONE);break;case xd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case Ul:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}_=null,m=null,b=null,M=null,E.set(0,0,0),C=0,p=y,P=Se}}else d===!0&&(I(r.BLEND),d=!1)}function x(y){z!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),z=y)}function T(y){y!==wm?(j(r.CULL_FACE),y!==V&&(y===gd?r.cullFace(r.BACK):y===Em?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):I(r.CULL_FACE),V=y}function S(y,w,A){y?(j(r.POLYGON_OFFSET_FILL),Q===w&&G===A||(r.polygonOffset(w,A),Q=w,G=A)):I(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:j,disable:I,bindFramebuffer:function(y,w){return l[y]!==w&&(r.bindFramebuffer(y,w),l[y]=w,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=w),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(y,w){let A=h,R=!1;if(y){A=c.get(w),A===void 0&&(A=[],c.set(w,A));let Y=y.textures;if(A.length!==Y.length||A[0]!==r.COLOR_ATTACHMENT0){for(let k=0,J=Y.length;k<J;k++)A[k]=r.COLOR_ATTACHMENT0+k;A.length=Y.length,R=!0}}else A[0]!==r.BACK&&(A[0]=r.BACK,R=!0);R&&r.drawBuffers(A)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:f,setMaterial:function(y,w){y.side===Lt?I(r.CULL_FACE):j(r.CULL_FACE);let A=y.side===li;w&&(A=!A),x(A),y.blending===Ul&&y.transparent===!1?f(Ts):f(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),n.setFunc(y.depthFunc),n.setTest(y.depthTest),n.setMask(y.depthWrite),t.setMask(y.colorWrite);let R=y.stencilWrite;i.setTest(R),R&&(i.setMask(y.stencilWriteMask),i.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),i.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),S(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):I(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:x,setCullFace:T,setLineWidth:function(y){y!==H&&(ie&&r.lineWidth(y),H=y)},setPolygonOffset:S,setScissorTest:function(y){y?j(r.SCISSOR_TEST):I(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+U-1),ee!==y&&(r.activeTexture(y),ee=y)},bindTexture:function(y,w,A){A===void 0&&(A=ee===null?r.TEXTURE0+U-1:ee);let R=me[A];R===void 0&&(R={type:void 0,texture:void 0},me[A]=R),R.type===y&&R.texture===w||(ee!==A&&(r.activeTexture(A),ee=A),r.bindTexture(y,w||W[y]),R.type=y,R.texture=w)},unbindTexture:function(){let y=me[ee];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,w){let A=a.get(w);A===void 0&&(A=new WeakMap,a.set(w,A));let R=A.get(y);R===void 0&&(R=r.getUniformBlockIndex(w,y.name),A.set(y,R))},uniformBlockBinding:function(y,w){let A=a.get(w).get(y);s.get(w)!==A&&(r.uniformBlockBinding(w,A,y.__bindingPointIndex),s.set(w,A))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){ce.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),ce.copy(y))},viewport:function(y){O.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),O.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ee=null,me={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,g=null,_=null,m=null,v=null,b=null,M=null,E=new Xe(0,0,0),C=0,P=!1,z=null,V=null,H=null,Q=null,G=null,ce.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function iv(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(f,x){return p?new OffscreenCanvas(f,x):Ka("canvas")}function _(f,x,T){let S=1,y=L(f);if((y.width>T||y.height>T)&&(S=T/Math.max(y.width,y.height)),S<1){if(typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap||typeof VideoFrame<"u"&&f instanceof VideoFrame){let w=Math.floor(S*y.width),A=Math.floor(S*y.height);u===void 0&&(u=g(w,A));let R=x?g(w,A):u;return R.width=w,R.height=A,R.getContext("2d").drawImage(f,0,0,w,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+w+"x"+A+")."),R}return"data"in f&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),f}return f}function m(f){return f.generateMipmaps}function v(f){r.generateMipmap(f)}function b(f){return f.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:f.isWebGL3DRenderTarget?r.TEXTURE_3D:f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(f,x,T,S,y=!1){if(f!==null){if(r[f]!==void 0)return r[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let w=x;if(x===r.RED&&(T===r.FLOAT&&(w=r.R32F),T===r.HALF_FLOAT&&(w=r.R16F),T===r.UNSIGNED_BYTE&&(w=r.R8)),x===r.RED_INTEGER&&(T===r.UNSIGNED_BYTE&&(w=r.R8UI),T===r.UNSIGNED_SHORT&&(w=r.R16UI),T===r.UNSIGNED_INT&&(w=r.R32UI),T===r.BYTE&&(w=r.R8I),T===r.SHORT&&(w=r.R16I),T===r.INT&&(w=r.R32I)),x===r.RG&&(T===r.FLOAT&&(w=r.RG32F),T===r.HALF_FLOAT&&(w=r.RG16F),T===r.UNSIGNED_BYTE&&(w=r.RG8)),x===r.RG_INTEGER&&(T===r.UNSIGNED_BYTE&&(w=r.RG8UI),T===r.UNSIGNED_SHORT&&(w=r.RG16UI),T===r.UNSIGNED_INT&&(w=r.RG32UI),T===r.BYTE&&(w=r.RG8I),T===r.SHORT&&(w=r.RG16I),T===r.INT&&(w=r.RG32I)),x===r.RGB_INTEGER&&(T===r.UNSIGNED_BYTE&&(w=r.RGB8UI),T===r.UNSIGNED_SHORT&&(w=r.RGB16UI),T===r.UNSIGNED_INT&&(w=r.RGB32UI),T===r.BYTE&&(w=r.RGB8I),T===r.SHORT&&(w=r.RGB16I),T===r.INT&&(w=r.RGB32I)),x===r.RGBA_INTEGER&&(T===r.UNSIGNED_BYTE&&(w=r.RGBA8UI),T===r.UNSIGNED_SHORT&&(w=r.RGBA16UI),T===r.UNSIGNED_INT&&(w=r.RGBA32UI),T===r.BYTE&&(w=r.RGBA8I),T===r.SHORT&&(w=r.RGBA16I),T===r.INT&&(w=r.RGBA32I)),x===r.RGB&&(T===r.UNSIGNED_INT_5_9_9_9_REV&&(w=r.RGB9_E5),T===r.UNSIGNED_INT_10F_11F_11F_REV&&(w=r.R11F_G11F_B10F)),x===r.RGBA){let A=y?nl:Mt.getTransfer(S);T===r.FLOAT&&(w=r.RGBA32F),T===r.HALF_FLOAT&&(w=r.RGBA16F),T===r.UNSIGNED_BYTE&&(w=A===Ct?r.SRGB8_ALPHA8:r.RGBA8),T===r.UNSIGNED_SHORT_4_4_4_4&&(w=r.RGBA4),T===r.UNSIGNED_SHORT_5_5_5_1&&(w=r.RGB5_A1)}return w!==r.R16F&&w!==r.R32F&&w!==r.RG16F&&w!==r.RG32F&&w!==r.RGBA16F&&w!==r.RGBA32F||e.get("EXT_color_buffer_float"),w}function E(f,x){let T;return f?x===null||x===ia||x===_o?T=r.DEPTH24_STENCIL8:x===yi?T=r.DEPTH32F_STENCIL8:x===xo&&(T=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ia||x===_o?T=r.DEPTH_COMPONENT24:x===yi?T=r.DEPTH_COMPONENT32F:x===xo&&(T=r.DEPTH_COMPONENT16),T}function C(f,x){return m(f)===!0||f.isFramebufferTexture&&f.minFilter!==si&&f.minFilter!==Xn?Math.log2(Math.max(x.width,x.height))+1:f.mipmaps!==void 0&&f.mipmaps.length>0?f.mipmaps.length:f.isCompressedTexture&&Array.isArray(f.image)?x.mipmaps.length:1}function P(f){let x=f.target;x.removeEventListener("dispose",P),(function(T){let S=n.get(T);if(S.__webglInit===void 0)return;let y=T.source,w=d.get(y);if(w){let A=w[S.__cacheKey];A.usedTimes--,A.usedTimes===0&&V(T),Object.keys(w).length===0&&d.delete(y)}n.remove(T)})(x),x.isVideoTexture&&h.delete(x)}function z(f){let x=f.target;x.removeEventListener("dispose",z),(function(T){let S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(S.__webglFramebuffer[w]))for(let A=0;A<S.__webglFramebuffer[w].length;A++)r.deleteFramebuffer(S.__webglFramebuffer[w][A]);else r.deleteFramebuffer(S.__webglFramebuffer[w]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[w])}else{if(Array.isArray(S.__webglFramebuffer))for(let w=0;w<S.__webglFramebuffer.length;w++)r.deleteFramebuffer(S.__webglFramebuffer[w]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let w=0;w<S.__webglColorRenderbuffer.length;w++)S.__webglColorRenderbuffer[w]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[w]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let y=T.textures;for(let w=0,A=y.length;w<A;w++){let R=n.get(y[w]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),a.memory.textures--),n.remove(y[w])}n.remove(T)})(x)}function V(f){let x=n.get(f);r.deleteTexture(x.__webglTexture);let T=f.source;delete d.get(T)[x.__cacheKey],a.memory.textures--}let H=0;function Q(f,x){let T=n.get(f);if(f.isVideoTexture&&(function(S){let y=a.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())})(f),f.isRenderTargetTexture===!1&&f.isExternalTexture!==!0&&f.version>0&&T.__version!==f.version){let S=f.image;if(S===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(S.complete!==!1)return void me(T,f,x);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else f.isExternalTexture&&(T.__webglTexture=f.sourceTexture?f.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,T.__webglTexture,r.TEXTURE0+x)}let G={[Yi]:r.REPEAT,[fs]:r.CLAMP_TO_EDGE,[Zi]:r.MIRRORED_REPEAT},U={[si]:r.NEAREST,[Ph]:r.NEAREST_MIPMAP_NEAREST,[na]:r.NEAREST_MIPMAP_LINEAR,[Xn]:r.LINEAR,[go]:r.LINEAR_MIPMAP_NEAREST,[sr]:r.LINEAR_MIPMAP_LINEAR},ie={[ug]:r.NEVER,[xg]:r.ALWAYS,[dg]:r.LESS,[tp]:r.LEQUAL,[pg]:r.EQUAL,[gg]:r.GEQUAL,[fg]:r.GREATER,[mg]:r.NOTEQUAL};function q(f,x){if(x.type!==yi||e.has("OES_texture_float_linear")!==!1||x.magFilter!==Xn&&x.magFilter!==go&&x.magFilter!==na&&x.magFilter!==sr&&x.minFilter!==Xn&&x.minFilter!==go&&x.minFilter!==na&&x.minFilter!==sr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(f,r.TEXTURE_WRAP_S,G[x.wrapS]),r.texParameteri(f,r.TEXTURE_WRAP_T,G[x.wrapT]),f!==r.TEXTURE_3D&&f!==r.TEXTURE_2D_ARRAY||r.texParameteri(f,r.TEXTURE_WRAP_R,G[x.wrapR]),r.texParameteri(f,r.TEXTURE_MAG_FILTER,U[x.magFilter]),r.texParameteri(f,r.TEXTURE_MIN_FILTER,U[x.minFilter]),x.compareFunction&&(r.texParameteri(f,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(f,r.TEXTURE_COMPARE_FUNC,ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===si||x.minFilter!==na&&x.minFilter!==sr||x.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let T=e.get("EXT_texture_filter_anisotropic");r.texParameterf(f,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(f,x){let T=!1;f.__webglInit===void 0&&(f.__webglInit=!0,x.addEventListener("dispose",P));let S=x.source,y=d.get(S);y===void 0&&(y={},d.set(S,y));let w=(function(A){let R=[];return R.push(A.wrapS),R.push(A.wrapT),R.push(A.wrapR||0),R.push(A.magFilter),R.push(A.minFilter),R.push(A.anisotropy),R.push(A.internalFormat),R.push(A.format),R.push(A.type),R.push(A.generateMipmaps),R.push(A.premultiplyAlpha),R.push(A.flipY),R.push(A.unpackAlignment),R.push(A.colorSpace),R.join()})(x);if(w!==f.__cacheKey){y[w]===void 0&&(y[w]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,T=!0),y[w].usedTimes++;let A=y[f.__cacheKey];A!==void 0&&(y[f.__cacheKey].usedTimes--,A.usedTimes===0&&V(x)),f.__cacheKey=w,f.__webglTexture=y[w].texture}return T}function ee(f,x,T){return Math.floor(Math.floor(f/T)/x)}function me(f,x,T){let S=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(S=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(S=r.TEXTURE_3D);let y=ne(f,x),w=x.source;t.bindTexture(S,f.__webglTexture,r.TEXTURE0+T);let A=n.get(w);if(w.version!==A.__version||y===!0){t.activeTexture(r.TEXTURE0+T);let R=Mt.getPrimaries(Mt.workingColorSpace),Y=x.colorSpace===ra?null:Mt.getPrimaries(x.colorSpace),k=x.colorSpace===ra||R===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let J=_(x.image,!1,i.maxTextureSize);J=B(x,J);let fe=s.convert(x.format,x.colorSpace),Le=s.convert(x.type),Se,ve=M(x.internalFormat,fe,Le,x.colorSpace,x.isVideoTexture);q(S,x);let Be=x.mipmaps,Ke=x.isVideoTexture!==!0,gt=A.__version===void 0||y===!0,ut=w.dataReady,dt=C(x,J);if(x.isDepthTexture)ve=E(x.format===zl,x.type),gt&&(Ke?t.texStorage2D(r.TEXTURE_2D,1,ve,J.width,J.height):t.texImage2D(r.TEXTURE_2D,0,ve,J.width,J.height,0,fe,Le,null));else if(x.isDataTexture)if(Be.length>0){Ke&&gt&&t.texStorage2D(r.TEXTURE_2D,dt,ve,Be[0].width,Be[0].height);for(let ze=0,Qe=Be.length;ze<Qe;ze++)Se=Be[ze],Ke?ut&&t.texSubImage2D(r.TEXTURE_2D,ze,0,0,Se.width,Se.height,fe,Le,Se.data):t.texImage2D(r.TEXTURE_2D,ze,ve,Se.width,Se.height,0,fe,Le,Se.data);x.generateMipmaps=!1}else Ke?(gt&&t.texStorage2D(r.TEXTURE_2D,dt,ve,J.width,J.height),ut&&(function(ze,Qe,xt,tn){let qe=ze.updateRanges;if(qe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Qe.width,Qe.height,xt,tn,Qe.data);else{qe.sort((X,Bt)=>X.start-Bt.start);let _t=0;for(let X=1;X<qe.length;X++){let Bt=qe[_t],rn=qe[X],Nt=Bt.start+Bt.count,pi=ee(rn.start,Qe.width,4),ki=ee(Bt.start,Qe.width,4);rn.start<=Nt+1&&pi===ki&&ee(rn.start+rn.count-1,Qe.width,4)===pi?Bt.count=Math.max(Bt.count,rn.start+rn.count-Bt.start):(++_t,qe[_t]=rn)}qe.length=_t+1;let pt=r.getParameter(r.UNPACK_ROW_LENGTH),Un=r.getParameter(r.UNPACK_SKIP_PIXELS),Ri=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Qe.width);for(let X=0,Bt=qe.length;X<Bt;X++){let rn=qe[X],Nt=Math.floor(rn.start/4),pi=Math.ceil(rn.count/4),ki=Nt%Qe.width,_r=Math.floor(Nt/Qe.width),yr=pi;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ki),r.pixelStorei(r.UNPACK_SKIP_ROWS,_r),t.texSubImage2D(r.TEXTURE_2D,0,ki,_r,yr,1,xt,tn,Qe.data)}ze.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,pt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Un),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ri)}})(x,J,fe,Le)):t.texImage2D(r.TEXTURE_2D,0,ve,J.width,J.height,0,fe,Le,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ke&&gt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,dt,ve,Be[0].width,Be[0].height,J.depth);for(let ze=0,Qe=Be.length;ze<Qe;ze++)if(Se=Be[ze],x.format!==Mi)if(fe!==null)if(Ke){if(ut)if(x.layerUpdates.size>0){let xt=cp(Se.width,Se.height,x.format,x.type);for(let tn of x.layerUpdates){let qe=Se.data.subarray(tn*xt/Se.data.BYTES_PER_ELEMENT,(tn+1)*xt/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ze,0,0,tn,Se.width,Se.height,1,fe,qe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ze,0,0,0,Se.width,Se.height,J.depth,fe,Se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ze,ve,Se.width,Se.height,J.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?ut&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ze,0,0,0,Se.width,Se.height,J.depth,fe,Le,Se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ze,ve,Se.width,Se.height,J.depth,0,fe,Le,Se.data)}else{Ke&&gt&&t.texStorage2D(r.TEXTURE_2D,dt,ve,Be[0].width,Be[0].height);for(let ze=0,Qe=Be.length;ze<Qe;ze++)Se=Be[ze],x.format!==Mi?fe!==null?Ke?ut&&t.compressedTexSubImage2D(r.TEXTURE_2D,ze,0,0,Se.width,Se.height,fe,Se.data):t.compressedTexImage2D(r.TEXTURE_2D,ze,ve,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?ut&&t.texSubImage2D(r.TEXTURE_2D,ze,0,0,Se.width,Se.height,fe,Le,Se.data):t.texImage2D(r.TEXTURE_2D,ze,ve,Se.width,Se.height,0,fe,Le,Se.data)}else if(x.isDataArrayTexture)if(Ke){if(gt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,dt,ve,J.width,J.height,J.depth),ut)if(x.layerUpdates.size>0){let ze=cp(J.width,J.height,x.format,x.type);for(let Qe of x.layerUpdates){let xt=J.data.subarray(Qe*ze/J.data.BYTES_PER_ELEMENT,(Qe+1)*ze/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Qe,J.width,J.height,1,fe,Le,xt)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Le,J.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,J.width,J.height,J.depth,0,fe,Le,J.data);else if(x.isData3DTexture)Ke?(gt&&t.texStorage3D(r.TEXTURE_3D,dt,ve,J.width,J.height,J.depth),ut&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Le,J.data)):t.texImage3D(r.TEXTURE_3D,0,ve,J.width,J.height,J.depth,0,fe,Le,J.data);else if(x.isFramebufferTexture){if(gt)if(Ke)t.texStorage2D(r.TEXTURE_2D,dt,ve,J.width,J.height);else{let ze=J.width,Qe=J.height;for(let xt=0;xt<dt;xt++)t.texImage2D(r.TEXTURE_2D,xt,ve,ze,Qe,0,fe,Le,null),ze>>=1,Qe>>=1}}else if(Be.length>0){if(Ke&&gt){let ze=L(Be[0]);t.texStorage2D(r.TEXTURE_2D,dt,ve,ze.width,ze.height)}for(let ze=0,Qe=Be.length;ze<Qe;ze++)Se=Be[ze],Ke?ut&&t.texSubImage2D(r.TEXTURE_2D,ze,0,0,fe,Le,Se):t.texImage2D(r.TEXTURE_2D,ze,ve,fe,Le,Se);x.generateMipmaps=!1}else if(Ke){if(gt){let ze=L(J);t.texStorage2D(r.TEXTURE_2D,dt,ve,ze.width,ze.height)}ut&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,fe,Le,J)}else t.texImage2D(r.TEXTURE_2D,0,ve,fe,Le,J);m(x)&&v(S),A.__version=w.version,x.onUpdate&&x.onUpdate(x)}f.__version=x.version}function le(f,x,T,S,y,w){let A=s.convert(T.format,T.colorSpace),R=s.convert(T.type),Y=M(T.internalFormat,A,R,T.colorSpace),k=n.get(x),J=n.get(T);if(J.__renderTarget=x,!k.__hasExternalTextures){let fe=Math.max(1,x.width>>w),Le=Math.max(1,x.height>>w);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?t.texImage3D(y,w,Y,fe,Le,x.depth,0,A,R,null):t.texImage2D(y,w,Y,fe,Le,0,A,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,f),I(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,S,y,J.__webglTexture,0,j(x)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,S,y,J.__webglTexture,w),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(f,x,T){if(r.bindRenderbuffer(r.RENDERBUFFER,f),x.depthBuffer){let S=x.depthTexture,y=S&&S.isDepthTexture?S.type:null,w=E(x.stencilBuffer,y),A=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=j(x);I(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,w,x.width,x.height):T?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,w,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,w,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,A,r.RENDERBUFFER,f)}else{let S=x.textures;for(let y=0;y<S.length;y++){let w=S[y],A=s.convert(w.format,w.colorSpace),R=s.convert(w.type),Y=M(w.internalFormat,A,R,w.colorSpace),k=j(x);T&&I(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,Y,x.width,x.height):I(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,Y,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,Y,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(f,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,f),!x.depthTexture||!x.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=n.get(x.depthTexture);T.__renderTarget=x,T.__webglTexture&&x.depthTexture.image.width===x.width&&x.depthTexture.image.height===x.height||(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);let S=T.__webglTexture,y=j(x);if(x.depthTexture.format===Bl)I(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0);else{if(x.depthTexture.format!==zl)throw new Error("Unknown depthTexture format");I(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0)}}function O(f){let x=n.get(f),T=f.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==f.depthTexture){let S=f.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),S){let y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,S.removeEventListener("dispose",y)};S.addEventListener("dispose",y),x.__depthDisposeCallback=y}x.__boundDepthTexture=S}if(f.depthTexture&&!x.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");let S=f.texture.mipmaps;S&&S.length>0?ce(x.__webglFramebuffer[0],f):ce(x.__webglFramebuffer,f)}else if(T){x.__webglDepthbuffer=[];for(let S=0;S<6;S++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[S]),x.__webglDepthbuffer[S]===void 0)x.__webglDepthbuffer[S]=r.createRenderbuffer(),Oe(x.__webglDepthbuffer[S],f,!1);else{let y=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=x.__webglDepthbuffer[S];r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}else{let S=f.texture.mipmaps;if(S&&S.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Oe(x.__webglDepthbuffer,f,!1);else{let y=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Z=[],W=[];function j(f){return Math.min(i.maxSamples,f.samples)}function I(f){let x=n.get(f);return f.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function B(f,x){let T=f.colorSpace,S=f.format,y=f.type;return f.isCompressedTexture===!0||f.isVideoTexture===!0||T!==yn&&T!==ra&&(Mt.getTransfer(T)===Ct?S===Mi&&y===_i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),x}function L(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement?(c.width=f.naturalWidth||f.width,c.height=f.naturalHeight||f.height):typeof VideoFrame<"u"&&f instanceof VideoFrame?(c.width=f.displayWidth,c.height=f.displayHeight):(c.width=f.width,c.height=f.height),c}this.allocateTextureUnit=function(){let f=H;return f>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+i.maxTextures),H+=1,f},this.resetTextureUnits=function(){H=0},this.setTexture2D=Q,this.setTexture2DArray=function(f,x){let T=n.get(f);f.isRenderTargetTexture===!1&&f.version>0&&T.__version!==f.version?me(T,f,x):t.bindTexture(r.TEXTURE_2D_ARRAY,T.__webglTexture,r.TEXTURE0+x)},this.setTexture3D=function(f,x){let T=n.get(f);f.isRenderTargetTexture===!1&&f.version>0&&T.__version!==f.version?me(T,f,x):t.bindTexture(r.TEXTURE_3D,T.__webglTexture,r.TEXTURE0+x)},this.setTextureCube=function(f,x){let T=n.get(f);f.version>0&&T.__version!==f.version?(function(S,y,w){if(y.image.length!==6)return;let A=ne(S,y),R=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,S.__webglTexture,r.TEXTURE0+w);let Y=n.get(R);if(R.version!==Y.__version||A===!0){t.activeTexture(r.TEXTURE0+w);let k=Mt.getPrimaries(Mt.workingColorSpace),J=y.colorSpace===ra?null:Mt.getPrimaries(y.colorSpace),fe=y.colorSpace===ra||k===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Le=y.isCompressedTexture||y.image[0].isCompressedTexture,Se=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let qe=0;qe<6;qe++)ve[qe]=Le||Se?Se?y.image[qe].image:y.image[qe]:_(y.image[qe],!0,i.maxCubemapSize),ve[qe]=B(y,ve[qe]);let Be=ve[0],Ke=s.convert(y.format,y.colorSpace),gt=s.convert(y.type),ut=M(y.internalFormat,Ke,gt,y.colorSpace),dt=y.isVideoTexture!==!0,ze=Y.__version===void 0||A===!0,Qe=R.dataReady,xt,tn=C(y,Be);if(q(r.TEXTURE_CUBE_MAP,y),Le){dt&&ze&&t.texStorage2D(r.TEXTURE_CUBE_MAP,tn,ut,Be.width,Be.height);for(let qe=0;qe<6;qe++){xt=ve[qe].mipmaps;for(let _t=0;_t<xt.length;_t++){let pt=xt[_t];y.format!==Mi?Ke!==null?dt?Qe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t,0,0,pt.width,pt.height,Ke,pt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t,ut,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?Qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t,0,0,pt.width,pt.height,Ke,gt,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t,ut,pt.width,pt.height,0,Ke,gt,pt.data)}}}else{if(xt=y.mipmaps,dt&&ze){xt.length>0&&tn++;let qe=L(ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,tn,ut,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(Se){dt?Qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ve[qe].width,ve[qe].height,Ke,gt,ve[qe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ut,ve[qe].width,ve[qe].height,0,Ke,gt,ve[qe].data);for(let _t=0;_t<xt.length;_t++){let pt=xt[_t].image[qe].image;dt?Qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t+1,0,0,pt.width,pt.height,Ke,gt,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t+1,ut,pt.width,pt.height,0,Ke,gt,pt.data)}}else{dt?Qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Ke,gt,ve[qe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ut,Ke,gt,ve[qe]);for(let _t=0;_t<xt.length;_t++){let pt=xt[_t];dt?Qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t+1,0,0,Ke,gt,pt.image[qe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,_t+1,ut,Ke,gt,pt.image[qe])}}}m(y)&&v(r.TEXTURE_CUBE_MAP),Y.__version=R.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version})(T,f,x):t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+x)},this.rebindTextures=function(f,x,T){let S=n.get(f);x!==void 0&&le(S.__webglFramebuffer,f,f.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),T!==void 0&&O(f)},this.setupRenderTarget=function(f){let x=f.texture,T=n.get(f),S=n.get(x);f.addEventListener("dispose",z);let y=f.textures,w=f.isWebGLCubeRenderTarget===!0,A=y.length>1;if(A||(S.__webglTexture===void 0&&(S.__webglTexture=r.createTexture()),S.__version=x.version,a.memory.textures++),w){T.__webglFramebuffer=[];for(let R=0;R<6;R++)if(x.mipmaps&&x.mipmaps.length>0){T.__webglFramebuffer[R]=[];for(let Y=0;Y<x.mipmaps.length;Y++)T.__webglFramebuffer[R][Y]=r.createFramebuffer()}else T.__webglFramebuffer[R]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){T.__webglFramebuffer=[];for(let R=0;R<x.mipmaps.length;R++)T.__webglFramebuffer[R]=r.createFramebuffer()}else T.__webglFramebuffer=r.createFramebuffer();if(A)for(let R=0,Y=y.length;R<Y;R++){let k=n.get(y[R]);k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture(),a.memory.textures++)}if(f.samples>0&&I(f)===!1){T.__webglMultisampledFramebuffer=r.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let R=0;R<y.length;R++){let Y=y[R];T.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,T.__webglColorRenderbuffer[R]);let k=s.convert(Y.format,Y.colorSpace),J=s.convert(Y.type),fe=M(Y.internalFormat,k,J,Y.colorSpace,f.isXRRenderTarget===!0),Le=j(f);r.renderbufferStorageMultisample(r.RENDERBUFFER,Le,fe,f.width,f.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,T.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),f.depthBuffer&&(T.__webglDepthRenderbuffer=r.createRenderbuffer(),Oe(T.__webglDepthRenderbuffer,f,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(w){t.bindTexture(r.TEXTURE_CUBE_MAP,S.__webglTexture),q(r.TEXTURE_CUBE_MAP,x);for(let R=0;R<6;R++)if(x.mipmaps&&x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)le(T.__webglFramebuffer[R][Y],f,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,Y);else le(T.__webglFramebuffer[R],f,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(x)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(A){for(let R=0,Y=y.length;R<Y;R++){let k=y[R],J=n.get(k),fe=r.TEXTURE_2D;(f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(fe=f.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),q(fe,k),le(T.__webglFramebuffer,f,k,r.COLOR_ATTACHMENT0+R,fe,0),m(k)&&v(fe)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(R=f.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,S.__webglTexture),q(R,x),x.mipmaps&&x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)le(T.__webglFramebuffer[Y],f,x,r.COLOR_ATTACHMENT0,R,Y);else le(T.__webglFramebuffer,f,x,r.COLOR_ATTACHMENT0,R,0);m(x)&&v(R),t.unbindTexture()}f.depthBuffer&&O(f)},this.updateRenderTargetMipmap=function(f){let x=f.textures;for(let T=0,S=x.length;T<S;T++){let y=x[T];if(m(y)){let w=b(f),A=n.get(y).__webglTexture;t.bindTexture(w,A),v(w),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(f){if(f.samples>0){if(I(f)===!1){let x=f.textures,T=f.width,S=f.height,y=r.COLOR_BUFFER_BIT,w=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=n.get(f),R=x.length>1;if(R)for(let k=0;k<x.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer);let Y=f.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let k=0;k<x.length;k++){if(f.resolveDepthBuffer&&(f.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),f.stencilBuffer&&f.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,A.__webglColorRenderbuffer[k]);let J=n.get(x[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,T,S,0,0,T,S,y,r.NEAREST),l===!0&&(Z.length=0,W.length=0,Z.push(r.COLOR_ATTACHMENT0+k),f.depthBuffer&&f.resolveDepthBuffer===!1&&(Z.push(w),W.push(w),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let k=0;k<x.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,A.__webglColorRenderbuffer[k]);let J=n.get(x[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,J,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.resolveDepthBuffer===!1&&l){let x=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=le,this.useMultisampledRTT=I}function rv(r,e){return{convert:function(t,n=ra){let i,s=Mt.getTransfer(n);if(t===_i)return r.UNSIGNED_BYTE;if(t===Nh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Uh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===bd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Sd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===yd)return r.BYTE;if(t===Md)return r.SHORT;if(t===xo)return r.UNSIGNED_SHORT;if(t===Dh)return r.INT;if(t===ia)return r.UNSIGNED_INT;if(t===yi)return r.FLOAT;if(t===vo)return r.HALF_FLOAT;if(t===sg)return r.ALPHA;if(t===ag)return r.RGB;if(t===Mi)return r.RGBA;if(t===Bl)return r.DEPTH_COMPONENT;if(t===zl)return r.DEPTH_STENCIL;if(t===Oh)return r.RED;if(t===Fh)return r.RED_INTEGER;if(t===og)return r.RG;if(t===Td)return r.RG_INTEGER;if(t===wd)return r.RGBA_INTEGER;if(t===Bh||t===zh||t===kh||t===Gh)if(s===Ct){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Bh)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===zh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===kh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Gh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Bh)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===zh)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===kh)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Gh)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ed||t===Ad||t===Rd||t===Cd){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Ed)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ad)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Rd)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cd)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Id||t===Ld||t===Pd){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Id||t===Ld)return s===Ct?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Pd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Dd||t===Nd||t===Ud||t===Od||t===Fd||t===Bd||t===zd||t===kd||t===Gd||t===Vd||t===Hd||t===Wd||t===jd||t===Xd){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Dd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Nd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ud)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Od)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Fd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Bd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===zd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Gd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Vd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Hd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Wd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===jd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xd)return s===Ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qd||t===Yd||t===Zd){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===qd)return s===Ct?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Yd)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Zd)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kd||t===Jd||t===$d||t===Qd){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Kd)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Jd)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===$d)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Qd)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===_o?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xl(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sp=class extends Nr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new bp,v={},b=t.getContextAttributes(),M=null,E=null,C=[],P=[],z=new Me,V=null,H=new Jt;H.viewport=new wt;let Q=new Jt;Q.viewport=new wt;let G=[H,Q],U=new bh,ie=null,q=null;function ne(W){let j=P.indexOf(W.inputSource);if(j===-1)return;let I=C[j];I!==void 0&&(I.update(W.inputSource,W.frame,c||a),I.dispatchEvent({type:W.type,data:W.inputSource}))}function ee(){i.removeEventListener("select",ne),i.removeEventListener("selectstart",ne),i.removeEventListener("selectend",ne),i.removeEventListener("squeeze",ne),i.removeEventListener("squeezestart",ne),i.removeEventListener("squeezeend",ne),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",me);for(let W=0;W<C.length;W++){let j=P[W];j!==null&&(P[W]=null,C[W].disconnect(j))}ie=null,q=null,m.reset();for(let W in v)delete v[W];e.setRenderTarget(M),p=null,d=null,u=null,i=null,E=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}function me(W){for(let j=0;j<W.removed.length;j++){let I=W.removed[j],B=P.indexOf(I);B>=0&&(P[B]=null,C[B].disconnect(I))}for(let j=0;j<W.added.length;j++){let I=W.added[j],B=P.indexOf(I);if(B===-1){for(let f=0;f<C.length;f++){if(f>=P.length){P.push(I),B=f;break}if(P[f]===null){P[f]=I,B=f;break}}if(B===-1)break}let L=C[B];L&&L.connect(I)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=C[W];return j===void 0&&(j=new eo,C[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=C[W];return j===void 0&&(j=new eo,C[W]=j),j.getGripSpace()},this.getHand=function(W){let j=C[W];return j===void 0&&(j=new eo,C[W]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",ne),i.addEventListener("selectstart",ne),i.addEventListener("selectend",ne),i.addEventListener("squeeze",ne),i.addEventListener("squeezestart",ne),i.addEventListener("squeezeend",ne),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",me),b.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,I=null,B=null;b.depth&&(B=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=b.stencil?zl:Bl,I=b.stencil?_o:ia);let L={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(L),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new xi(d.textureWidth,d.textureHeight,{format:Mi,type:_i,depthTexture:new Zs(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new xi(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let le=new N,Oe=new N;function ce(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let j=W.near,I=W.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(I=m.depthFar)),U.near=Q.near=H.near=j,U.far=Q.far=H.far=I,ie===U.near&&q===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),ie=U.near,q=U.far),U.layers.mask=6|W.layers.mask,H.layers.mask=3&U.layers.mask,Q.layers.mask=5&U.layers.mask;let B=W.parent,L=U.cameras;ce(U,B);for(let f=0;f<L.length;f++)ce(L[f],B);L.length===2?(function(f,x,T){le.setFromMatrixPosition(x.matrixWorld),Oe.setFromMatrixPosition(T.matrixWorld);let S=le.distanceTo(Oe),y=x.projectionMatrix.elements,w=T.projectionMatrix.elements,A=y[14]/(y[10]-1),R=y[14]/(y[10]+1),Y=(y[9]+1)/y[5],k=(y[9]-1)/y[5],J=(y[8]-1)/y[0],fe=(w[8]+1)/w[0],Le=A*J,Se=A*fe,ve=S/(-J+fe),Be=ve*-J;if(x.matrixWorld.decompose(f.position,f.quaternion,f.scale),f.translateX(Be),f.translateZ(ve),f.matrixWorld.compose(f.position,f.quaternion,f.scale),f.matrixWorldInverse.copy(f.matrixWorld).invert(),y[10]===-1)f.projectionMatrix.copy(x.projectionMatrix),f.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{let Ke=A+ve,gt=R+ve,ut=Le-Be,dt=Se+(S-Be),ze=Y*R/gt*Ke,Qe=k*R/gt*Ke;f.projectionMatrix.makePerspective(ut,dt,ze,Qe,Ke,gt),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}})(U,H,Q):U.projectionMatrix.copy(H.projectionMatrix),(function(f,x,T){T===null?f.matrix.copy(x.matrixWorld):(f.matrix.copy(T.matrixWorld),f.matrix.invert(),f.matrix.multiply(x.matrixWorld)),f.matrix.decompose(f.position,f.quaternion,f.scale),f.updateMatrixWorld(!0),f.projectionMatrix.copy(x.projectionMatrix),f.projectionMatrixInverse.copy(x.projectionMatrixInverse),f.isPerspectiveCamera&&(f.fov=2*Ws*Math.atan(1/f.projectionMatrix.elements[5]),f.zoom=1)})(W,U,B)},this.getCamera=function(){return U},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(W){return v[W]};let O=null,Z=new Jg;Z.setAnimationLoop(function(W,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let I=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let B=!1;I.length!==U.cameras.length&&(U.cameras.length=0,B=!0);for(let f=0;f<I.length;f++){let x=I[f],T=null;if(p!==null)T=p.getViewport(x);else{let y=u.getViewSubImage(d,x);T=y.viewport,f===0&&(e.setRenderTargetTextures(E,y.colorTexture,y.depthStencilTexture),e.setRenderTarget(E))}let S=G[f];S===void 0&&(S=new Jt,S.layers.enable(f),S.viewport=new wt,G[f]=S),S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.projectionMatrix.fromArray(x.projectionMatrix),S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),S.viewport.set(T.x,T.y,T.width,T.height),f===0&&(U.matrix.copy(S.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),B===!0&&U.cameras.push(S)}let L=i.enabledFeatures;if(L&&L.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let f=u.getDepthInformation(I[0]);f&&f.isValid&&f.texture&&m.init(f,i.renderState)}if(L&&L.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let f=0;f<I.length;f++){let x=I[f].camera;if(x){let T=v[x];T||(T=new xl,v[x]=T);let S=u.getCameraImage(x);T.sourceTexture=S}}}}for(let I=0;I<C.length;I++){let B=P[I],L=C[I];B!==null&&L!==void 0&&L.update(B,j,c||a)}O&&O(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}),this.setAnimationLoop=function(W){O=W},this.dispose=function(){}}},oa=new zn,sv=new $e;function av(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===li&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===li&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,oa.copy(l),oa.x*=-1,oa.y*=-1,oa.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),i.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(oa)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,ap(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===li&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ov(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,g){let _=u.value,m=d+"_"+p;if(g[m]===void 0)return g[m]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let v=g[m];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return g[m]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let v=m.uniforms,b=0,M=16;for(let C=0,P=v.length;C<P;C++){let z=Array.isArray(v[C])?v[C]:[v[C]];for(let V=0,H=z.length;V<H;V++){let Q=z[V],G=Array.isArray(Q.value)?Q.value:[Q.value];for(let U=0,ie=G.length;U<ie;U++){let q=c(G[U]),ne=b%M,ee=ne%q.boundary,me=ne+ee;b+=ee,me!==0&&M-me<q.storage&&(b+=M-me),Q.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=q.storage}}}let E=b%M;E>0&&(b+=M-E),m.__size=b,m.__cache={}})(u),p=(function(m){let v=(function(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let b=r.createBuffer(),M=m.__size,E=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,b),b})(u),i[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let _=e.render.frame;s[u.id]!==_&&((function(m){let v=i[m.id],b=m.uniforms,M=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,C=b.length;E<C;E++){let P=Array.isArray(b[E])?b[E]:[b[E]];for(let z=0,V=P.length;z<V;z++){let H=P[z];if(l(H,E,z,M)===!0){let Q=H.__offset,G=Array.isArray(H.value)?H.value:[H.value],U=0;for(let ie=0;ie<G.length;ie++){let q=G[ie],ne=c(q);typeof q=="number"||typeof q=="boolean"?(H.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,Q+U,H.__data)):q.isMatrix3?(H.__data[0]=q.elements[0],H.__data[1]=q.elements[1],H.__data[2]=q.elements[2],H.__data[3]=0,H.__data[4]=q.elements[3],H.__data[5]=q.elements[4],H.__data[6]=q.elements[5],H.__data[7]=0,H.__data[8]=q.elements[6],H.__data[9]=q.elements[7],H.__data[10]=q.elements[8],H.__data[11]=0):(q.toArray(H.__data,U),U+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Q,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Xh=class{constructor(e={}){let{canvas:t=vg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,v=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1;this._outputColorSpace=Wt;let P=0,z=0,V=null,H=-1,Q=null,G=new wt,U=new wt,ie=null,q=new Xe(0),ne=0,ee=t.width,me=t.height,le=1,Oe=null,ce=null,O=new wt(0,0,ee,me),Z=new wt(0,0,ee,me),W=!1,j=new vs,I=!1,B=!1,L=new $e,f=new N,x=new wt,T={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function y(){return V===null?le:1}let w,A,R,Y,k,J,fe,Le,Se,ve,Be,Ke,gt,ut,dt,ze,Qe,xt,tn,qe,_t,pt,Un,Ri,X=n;function Bt(D,se){return t.getContext(D,se)}try{let D={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pi,!1),t.addEventListener("webglcontextrestored",ki,!1),t.addEventListener("webglcontextcreationerror",_r,!1),X===null){let se="webgl2";if(X=Bt(se,D),X===null)throw Bt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}function rn(){w=new H1(X),w.init(),pt=new rv(X,w),A=new B1(X,w,e,pt),R=new nv(X,w),A.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),Y=new X1(X),k=new Xx,J=new iv(X,w,R,k,A,pt,Y),fe=new k1(E),Le=new V1(E),Se=new D1(X),Un=new O1(X,Se),ve=new W1(X,Se,Y,Un),Be=new Y1(X,ve,Se,Y),tn=new q1(X,A,J),ze=new z1(k),Ke=new jx(E,fe,Le,w,A,Un,ze),gt=new av(E,k),ut=new Yx,dt=new Qx(w),xt=new U1(E,fe,Le,R,Be,p,l),Qe=new ev(E,Be,A),Ri=new ov(X,Y,A,R),qe=new F1(X,w,Y),_t=new j1(X,w,Y),Y.programs=Ke.programs,E.capabilities=A,E.extensions=w,E.properties=k,E.renderLists=ut,E.shadowMap=Qe,E.state=R,E.info=Y}rn();let Nt=new Sp(E,X);function pi(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ki(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let D=Y.autoReset,se=Qe.enabled,he=Qe.autoUpdate,ye=Qe.needsUpdate,oe=Qe.type;rn(),Y.autoReset=D,Qe.enabled=se,Qe.autoUpdate=he,Qe.needsUpdate=ye,Qe.type=oe}function _r(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yr(D){let se=D.target;se.removeEventListener("dispose",yr),(function(he){(function(ye){let oe=k.get(ye).programs;oe!==void 0&&(oe.forEach(function(Ee){Ke.releaseProgram(Ee)}),ye.isShaderMaterial&&Ke.releaseShaderCache(ye))})(he),k.remove(he)})(se)}function wa(D,se,he){D.transparent===!0&&D.side===Lt&&D.forceSinglePass===!1?(D.side=li,D.needsUpdate=!0,Ns(D,se,he),D.side=Ss,D.needsUpdate=!0,Ns(D,se,he),D.side=Lt):Ns(D,se,he)}this.xr=Nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=w.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=w.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(D){D!==void 0&&(le=D,this.setSize(ee,me,!1))},this.getSize=function(D){return D.set(ee,me)},this.setSize=function(D,se,he=!0){Nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=D,me=se,t.width=Math.floor(D*le),t.height=Math.floor(se*le),he===!0&&(t.style.width=D+"px",t.style.height=se+"px"),this.setViewport(0,0,D,se))},this.getDrawingBufferSize=function(D){return D.set(ee*le,me*le).floor()},this.setDrawingBufferSize=function(D,se,he){ee=D,me=se,le=he,t.width=Math.floor(D*he),t.height=Math.floor(se*he),this.setViewport(0,0,D,se)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(O)},this.setViewport=function(D,se,he,ye){D.isVector4?O.set(D.x,D.y,D.z,D.w):O.set(D,se,he,ye),R.viewport(G.copy(O).multiplyScalar(le).round())},this.getScissor=function(D){return D.copy(Z)},this.setScissor=function(D,se,he,ye){D.isVector4?Z.set(D.x,D.y,D.z,D.w):Z.set(D,se,he,ye),R.scissor(U.copy(Z).multiplyScalar(le).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(D){R.setScissorTest(W=D)},this.setOpaqueSort=function(D){Oe=D},this.setTransparentSort=function(D){ce=D},this.getClearColor=function(D){return D.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(D=!0,se=!0,he=!0){let ye=0;if(D){let oe=!1;if(V!==null){let Ee=V.texture.format;oe=Ee===wd||Ee===Td||Ee===Fh}if(oe){let Ee=V.texture.type,We=Ee===_i||Ee===ia||Ee===xo||Ee===_o||Ee===Nh||Ee===Uh,F=xt.getClearColor(),ue=xt.getClearAlpha(),pe=F.r,Ue=F.g,Ce=F.b;We?(g[0]=pe,g[1]=Ue,g[2]=Ce,g[3]=ue,X.clearBufferuiv(X.COLOR,0,g)):(_[0]=pe,_[1]=Ue,_[2]=Ce,_[3]=ue,X.clearBufferiv(X.COLOR,0,_))}else ye|=X.COLOR_BUFFER_BIT}se&&(ye|=X.DEPTH_BUFFER_BIT),he&&(ye|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pi,!1),t.removeEventListener("webglcontextrestored",ki,!1),t.removeEventListener("webglcontextcreationerror",_r,!1),xt.dispose(),ut.dispose(),dt.dispose(),k.dispose(),fe.dispose(),Le.dispose(),Be.dispose(),Un.dispose(),Ri.dispose(),Ke.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",rs),Nt.removeEventListener("sessionend",ss),Vn.stop()},this.renderBufferDirect=function(D,se,he,ye,oe,Ee){se===null&&(se=T);let We=oe.isMesh&&oe.matrixWorld.determinant()<0,F=(function(et,Et,At,Ve,Ze){Et.isScene!==!0&&(Et=T),J.resetTextureUnits();let Ut=Et.fog,Vi=Ve.isMeshStandardMaterial?Et.environment:null,Ci=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:yn,Tn=(Ve.isMeshStandardMaterial?Le:fe).get(Ve.envMap||Vi),fn=Ve.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,wn=!!At.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),En=!!At.morphAttributes.position,Ii=!!At.morphAttributes.normal,Li=!!At.morphAttributes.color,ct=Gr;Ve.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(ct=E.toneMapping));let sn=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,_n=sn!==void 0?sn.length:0,it=k.get(Ve),fi=v.state.lights;if(I===!0&&(B===!0||et!==Q)){let Rn=et===Q&&Ve.id===H;ze.setState(Ve,et,Rn)}let An=!1;Ve.version===it.__version?it.needsLights&&it.lightsStateVersion!==fi.state.version||it.outputColorSpace!==Ci||Ze.isBatchedMesh&&it.batching===!1?An=!0:Ze.isBatchedMesh||it.batching!==!0?Ze.isBatchedMesh&&it.batchingColor===!0&&Ze.colorTexture===null||Ze.isBatchedMesh&&it.batchingColor===!1&&Ze.colorTexture!==null||Ze.isInstancedMesh&&it.instancing===!1?An=!0:Ze.isInstancedMesh||it.instancing!==!0?Ze.isSkinnedMesh&&it.skinning===!1?An=!0:Ze.isSkinnedMesh||it.skinning!==!0?Ze.isInstancedMesh&&it.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&it.instancingColor===!1&&Ze.instanceColor!==null||Ze.isInstancedMesh&&it.instancingMorph===!0&&Ze.morphTexture===null||Ze.isInstancedMesh&&it.instancingMorph===!1&&Ze.morphTexture!==null||it.envMap!==Tn||Ve.fog===!0&&it.fog!==Ut?An=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===ze.numPlanes&&it.numIntersection===ze.numIntersection?(it.vertexAlphas!==fn||it.vertexTangents!==wn||it.morphTargets!==En||it.morphNormals!==Ii||it.morphColors!==Li||it.toneMapping!==ct||it.morphTargetsCount!==_n)&&(An=!0):An=!0:An=!0:An=!0:An=!0:(An=!0,it.__version=Ve.version);let Qn=it.currentProgram;An===!0&&(Qn=Ns(Ve,Et,Ze));let oc=!1,Us=!1,Aa=!1,Ht=Qn.getUniforms(),Hn=it.uniforms;if(R.useProgram(Qn.program)&&(oc=!0,Us=!0,Aa=!0),Ve.id!==H&&(H=Ve.id,Us=!0),oc||Q!==et){R.buffers.depth.getReversed()&&et.reversedDepth!==!0&&(et._reversedDepth=!0,et.updateProjectionMatrix()),Ht.setValue(X,"projectionMatrix",et.projectionMatrix),Ht.setValue(X,"viewMatrix",et.matrixWorldInverse);let Rn=Ht.map.cameraPosition;Rn!==void 0&&Rn.setValue(X,f.setFromMatrixPosition(et.matrixWorld)),A.logarithmicDepthBuffer&&Ht.setValue(X,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Ht.setValue(X,"isOrthographic",et.isOrthographicCamera===!0),Q!==et&&(Q=et,Us=!0,Aa=!0)}if(Ze.isSkinnedMesh){Ht.setOptional(X,Ze,"bindMatrix"),Ht.setOptional(X,Ze,"bindMatrixInverse");let Rn=Ze.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ht.setValue(X,"boneTexture",Rn.boneTexture,J))}Ze.isBatchedMesh&&(Ht.setOptional(X,Ze,"batchingTexture"),Ht.setValue(X,"batchingTexture",Ze._matricesTexture,J),Ht.setOptional(X,Ze,"batchingIdTexture"),Ht.setValue(X,"batchingIdTexture",Ze._indirectTexture,J),Ht.setOptional(X,Ze,"batchingColorTexture"),Ze._colorsTexture!==null&&Ht.setValue(X,"batchingColorTexture",Ze._colorsTexture,J));let Ra=At.morphAttributes;Ra.position===void 0&&Ra.normal===void 0&&Ra.color===void 0||tn.update(Ze,At,Qn),(Us||it.receiveShadow!==Ze.receiveShadow)&&(it.receiveShadow=Ze.receiveShadow,Ht.setValue(X,"receiveShadow",Ze.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Hn.envMap.value=Tn,Hn.flipEnvMap.value=Tn.isCubeTexture&&Tn.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Et.environment!==null&&(Hn.envMapIntensity.value=Et.environmentIntensity),Us&&(Ht.setValue(X,"toneMappingExposure",E.toneMappingExposure),it.needsLights&&(Wn=Aa,(ei=Hn).ambientLightColor.needsUpdate=Wn,ei.lightProbe.needsUpdate=Wn,ei.directionalLights.needsUpdate=Wn,ei.directionalLightShadows.needsUpdate=Wn,ei.pointLights.needsUpdate=Wn,ei.pointLightShadows.needsUpdate=Wn,ei.spotLights.needsUpdate=Wn,ei.spotLightShadows.needsUpdate=Wn,ei.rectAreaLights.needsUpdate=Wn,ei.hemisphereLights.needsUpdate=Wn),Ut&&Ve.fog===!0&&gt.refreshFogUniforms(Hn,Ut),gt.refreshMaterialUniforms(Hn,Ve,le,me,v.state.transmissionRenderTarget[et.id]),bo.upload(X,Mr(it),Hn,J));var ei,Wn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(bo.upload(X,Mr(it),Hn,J),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Ht.setValue(X,"center",Ze.center),Ht.setValue(X,"modelViewMatrix",Ze.modelViewMatrix),Ht.setValue(X,"normalMatrix",Ze.normalMatrix),Ht.setValue(X,"modelMatrix",Ze.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Rn=Ve.uniformsGroups;for(let lc=0,Ca=Rn.length;lc<Ca;lc++){let Os=Rn[lc];Ri.update(Os,Qn),Ri.bind(Os,Qn)}}return Qn})(D,se,he,ye,oe);R.setMaterial(ye,We);let ue=he.index,pe=1;if(ye.wireframe===!0){if(ue=ve.getWireframeAttribute(he),ue===void 0)return;pe=2}let Ue=he.drawRange,Ce=he.attributes.position,Pe=Ue.start*pe,Ne=(Ue.start+Ue.count)*pe;Ee!==null&&(Pe=Math.max(Pe,Ee.start*pe),Ne=Math.min(Ne,(Ee.start+Ee.count)*pe)),ue!==null?(Pe=Math.max(Pe,0),Ne=Math.min(Ne,ue.count)):Ce!=null&&(Pe=Math.max(Pe,0),Ne=Math.min(Ne,Ce.count));let je=Ne-Pe;if(je<0||je===1/0)return;let rt;Un.setup(oe,ye,F,he,ue);let st=qe;if(ue!==null&&(rt=Se.get(ue),st=_t,st.setIndex(rt)),oe.isMesh)ye.wireframe===!0?(R.setLineWidth(ye.wireframeLinewidth*y()),st.setMode(X.LINES)):st.setMode(X.TRIANGLES);else if(oe.isLine){let et=ye.linewidth;et===void 0&&(et=1),R.setLineWidth(et*y()),oe.isLineSegments?st.setMode(X.LINES):oe.isLineLoop?st.setMode(X.LINE_LOOP):st.setMode(X.LINE_STRIP)}else oe.isPoints?st.setMode(X.POINTS):oe.isSprite&&st.setMode(X.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ja("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))st.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let et=oe._multiDrawStarts,Et=oe._multiDrawCounts,At=oe._multiDrawCount,Ve=ue?Se.get(ue).bytesPerElement:1,Ze=k.get(ye).currentProgram.getUniforms();for(let Ut=0;Ut<At;Ut++)Ze.setValue(X,"_gl_DrawID",Ut),st.render(et[Ut]/Ve,Et[Ut])}else if(oe.isInstancedMesh)st.renderInstances(Pe,je,oe.count);else if(he.isInstancedBufferGeometry){let et=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Et=Math.min(he.instanceCount,et);st.renderInstances(Pe,je,Et)}else st.render(Pe,je)},this.compile=function(D,se,he=null){he===null&&(he=D),v=dt.get(he),v.init(se),M.push(v),he.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),D!==he&&D.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(v.pushLight(oe),oe.castShadow&&v.pushShadow(oe))}),v.setupLights();let ye=new Set;return D.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ee=oe.material;if(Ee)if(Array.isArray(Ee))for(let We=0;We<Ee.length;We++){let F=Ee[We];wa(F,he,oe),ye.add(F)}else wa(Ee,he,oe),ye.add(Ee)}),v=M.pop(),ye},this.compileAsync=function(D,se,he=null){let ye=this.compile(D,se,he);return new Promise(oe=>{function Ee(){ye.forEach(function(We){k.get(We).currentProgram.isReady()&&ye.delete(We)}),ye.size!==0?setTimeout(Ee,10):oe(D)}w.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let is=null;function rs(){Vn.stop()}function ss(){Vn.start()}let Vn=new Jg;function Ps(D,se,he,ye){if(D.visible===!1)return;if(D.layers.test(se.layers)){if(D.isGroup)he=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(se);else if(D.isLight)v.pushLight(D),D.castShadow&&v.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||j.intersectsSprite(D)){ye&&x.setFromMatrixPosition(D.matrixWorld).applyMatrix4(L);let Ee=Be.update(D),We=D.material;We.visible&&m.push(D,Ee,We,he,x.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||j.intersectsObject(D))){let Ee=Be.update(D),We=D.material;if(ye&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),x.copy(D.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),x.copy(Ee.boundingSphere.center)),x.applyMatrix4(D.matrixWorld).applyMatrix4(L)),Array.isArray(We)){let F=Ee.groups;for(let ue=0,pe=F.length;ue<pe;ue++){let Ue=F[ue],Ce=We[Ue.materialIndex];Ce&&Ce.visible&&m.push(D,Ee,Ce,he,x.z,Ue)}}else We.visible&&m.push(D,Ee,We,he,x.z,null)}}let oe=D.children;for(let Ee=0,We=oe.length;Ee<We;Ee++)Ps(oe[Ee],se,he,ye)}function Ds(D,se,he,ye){let oe=D.opaque,Ee=D.transmissive,We=D.transparent;v.setupLightsView(he),I===!0&&ze.setGlobalState(E.clippingPlanes,he),ye&&R.viewport(G.copy(ye)),oe.length>0&&as(oe,se,he),Ee.length>0&&as(Ee,se,he),We.length>0&&as(We,se,he),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ea(D,se,he,ye){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ye.id]===void 0&&(v.state.transmissionRenderTarget[ye.id]=new xi(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?vo:_i,minFilter:sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let oe=v.state.transmissionRenderTarget[ye.id],Ee=ye.viewport||G;oe.setSize(Ee.z*E.transmissionResolutionScale,Ee.w*E.transmissionResolutionScale);let We=E.getRenderTarget(),F=E.getActiveCubeFace(),ue=E.getActiveMipmapLevel();E.setRenderTarget(oe),E.getClearColor(q),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),S&&xt.render(he);let pe=E.toneMapping;E.toneMapping=Gr;let Ue=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),v.setupLightsView(ye),I===!0&&ze.setGlobalState(E.clippingPlanes,ye),as(D,he,ye),J.updateMultisampleRenderTarget(oe),J.updateRenderTargetMipmap(oe),w.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Pe=0,Ne=se.length;Pe<Ne;Pe++){let je=se[Pe],rt=je.object,st=je.geometry,et=je.material,Et=je.group;if(et.side===Lt&&rt.layers.test(ye.layers)){let At=et.side;et.side=li,et.needsUpdate=!0,gu(rt,he,ye,st,et,Et),et.side=At,et.needsUpdate=!0,Ce=!0}}Ce===!0&&(J.updateMultisampleRenderTarget(oe),J.updateRenderTargetMipmap(oe))}E.setRenderTarget(We,F,ue),E.setClearColor(q,ne),Ue!==void 0&&(ye.viewport=Ue),E.toneMapping=pe}function as(D,se,he){let ye=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Ee=D.length;oe<Ee;oe++){let We=D[oe],F=We.object,ue=We.geometry,pe=We.group,Ue=We.material;Ue.allowOverride===!0&&ye!==null&&(Ue=ye),F.layers.test(he.layers)&&gu(F,se,he,ue,Ue,pe)}}function gu(D,se,he,ye,oe,Ee){D.onBeforeRender(E,se,he,ye,oe,Ee),D.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),oe.onBeforeRender(E,se,he,ye,D,Ee),oe.transparent===!0&&oe.side===Lt&&oe.forceSinglePass===!1?(oe.side=li,oe.needsUpdate=!0,E.renderBufferDirect(he,se,ye,oe,D,Ee),oe.side=Ss,oe.needsUpdate=!0,E.renderBufferDirect(he,se,ye,oe,D,Ee),oe.side=Lt):E.renderBufferDirect(he,se,ye,oe,D,Ee),D.onAfterRender(E,se,he,ye,oe,Ee)}function Ns(D,se,he){se.isScene!==!0&&(se=T);let ye=k.get(D),oe=v.state.lights,Ee=v.state.shadowsArray,We=oe.state.version,F=Ke.getParameters(D,oe.state,Ee,se,he),ue=Ke.getProgramCacheKey(F),pe=ye.programs;ye.environment=D.isMeshStandardMaterial?se.environment:null,ye.fog=se.fog,ye.envMap=(D.isMeshStandardMaterial?Le:fe).get(D.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&D.envMap===null?se.environmentRotation:D.envMapRotation,pe===void 0&&(D.addEventListener("dispose",yr),pe=new Map,ye.programs=pe);let Ue=pe.get(ue);if(Ue!==void 0){if(ye.currentProgram===Ue&&ye.lightsStateVersion===We)return sc(D,F),Ue}else F.uniforms=Ke.getUniforms(D),D.onBeforeCompile(F,E),Ue=Ke.acquireProgram(F,ue),pe.set(ue,Ue),ye.uniforms=F.uniforms;let Ce=ye.uniforms;return(D.isShaderMaterial||D.isRawShaderMaterial)&&D.clipping!==!0||(Ce.clippingPlanes=ze.uniform),sc(D,F),ye.needsLights=(function(Pe){return Pe.isMeshLambertMaterial||Pe.isMeshToonMaterial||Pe.isMeshPhongMaterial||Pe.isMeshStandardMaterial||Pe.isShadowMaterial||Pe.isShaderMaterial&&Pe.lights===!0})(D),ye.lightsStateVersion=We,ye.needsLights&&(Ce.ambientLightColor.value=oe.state.ambient,Ce.lightProbe.value=oe.state.probe,Ce.directionalLights.value=oe.state.directional,Ce.directionalLightShadows.value=oe.state.directionalShadow,Ce.spotLights.value=oe.state.spot,Ce.spotLightShadows.value=oe.state.spotShadow,Ce.rectAreaLights.value=oe.state.rectArea,Ce.ltc_1.value=oe.state.rectAreaLTC1,Ce.ltc_2.value=oe.state.rectAreaLTC2,Ce.pointLights.value=oe.state.point,Ce.pointLightShadows.value=oe.state.pointShadow,Ce.hemisphereLights.value=oe.state.hemi,Ce.directionalShadowMap.value=oe.state.directionalShadowMap,Ce.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ce.spotShadowMap.value=oe.state.spotShadowMap,Ce.spotLightMatrix.value=oe.state.spotLightMatrix,Ce.spotLightMap.value=oe.state.spotLightMap,Ce.pointShadowMap.value=oe.state.pointShadowMap,Ce.pointShadowMatrix.value=oe.state.pointShadowMatrix),ye.currentProgram=Ue,ye.uniformsList=null,Ue}function Mr(D){if(D.uniformsList===null){let se=D.currentProgram.getUniforms();D.uniformsList=bo.seqWithValue(se.seq,D.uniforms)}return D.uniformsList}function sc(D,se){let he=k.get(D);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.batchingColor=se.batchingColor,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.instancingMorph=se.instancingMorph,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}Vn.setAnimationLoop(function(D){is&&is(D)}),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(D){is=D,Nt.setAnimationLoop(D),D===null?Vn.stop():Vn.start()},Nt.addEventListener("sessionstart",rs),Nt.addEventListener("sessionend",ss),this.render=function(D,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(se),se=Nt.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,se,V),v=dt.get(D,M.length),v.init(se),M.push(v),L.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),j.setFromProjectionMatrix(L,Dr,se.reversedDepth),B=this.localClippingEnabled,I=ze.init(this.clippingPlanes,B),m=ut.get(D,b.length),m.init(),b.push(m),Nt.enabled===!0&&Nt.isPresenting===!0){let Ee=E.xr.getDepthSensingMesh();Ee!==null&&Ps(Ee,se,-1/0,E.sortObjects)}Ps(D,se,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(Oe,ce),S=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,S&&xt.addToRenderList(m,D),this.info.render.frame++,I===!0&&ze.beginShadows();let he=v.state.shadowsArray;Qe.render(he,D,se),I===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,oe=m.transmissive;if(v.setupLights(),se.isArrayCamera){let Ee=se.cameras;if(oe.length>0)for(let We=0,F=Ee.length;We<F;We++)Ea(ye,oe,D,Ee[We]);S&&xt.render(D);for(let We=0,F=Ee.length;We<F;We++){let ue=Ee[We];Ds(m,D,ue,ue.viewport)}}else oe.length>0&&Ea(ye,oe,D,se),S&&xt.render(D),Ds(m,D,se);V!==null&&z===0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V)),D.isScene===!0&&D.onAfterRender(E,D,se),Un.resetDefaultState(),H=-1,Q=null,M.pop(),M.length>0?(v=M[M.length-1],I===!0&&ze.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,b.pop(),m=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(D,se,he){let ye=k.get(D);ye.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),k.get(D.texture).__webglTexture=se,k.get(D.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:he,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,se){let he=k.get(D);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0};let Gi=X.createFramebuffer();this.setRenderTarget=function(D,se=0,he=0){V=D,P=se,z=he;let ye=!0,oe=null,Ee=!1,We=!1;if(D){let F=k.get(D);if(F.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(X.FRAMEBUFFER,null),ye=!1;else if(F.__webglFramebuffer===void 0)J.setupRenderTarget(D);else if(F.__hasExternalTextures)J.rebindTextures(D,k.get(D.texture).__webglTexture,k.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ue=D.depthTexture;if(F.__boundDepthTexture!==Ue){if(Ue!==null&&k.has(Ue)&&(D.width!==Ue.image.width||D.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(D)}}let ue=D.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(We=!0);let pe=k.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(oe=Array.isArray(pe[se])?pe[se][he]:pe[se],Ee=!0):oe=D.samples>0&&J.useMultisampledRTT(D)===!1?k.get(D).__webglMultisampledFramebuffer:Array.isArray(pe)?pe[he]:pe,G.copy(D.viewport),U.copy(D.scissor),ie=D.scissorTest}else G.copy(O).multiplyScalar(le).floor(),U.copy(Z).multiplyScalar(le).floor(),ie=W;if(he!==0&&(oe=Gi),R.bindFramebuffer(X.FRAMEBUFFER,oe)&&ye&&R.drawBuffers(D,oe),R.viewport(G),R.scissor(U),R.setScissorTest(ie),Ee){let F=k.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+se,F.__webglTexture,he)}else if(We){let F=se;for(let ue=0;ue<D.textures.length;ue++){let pe=k.get(D.textures[ue]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ue,pe.__webglTexture,he,F)}}else if(D!==null&&he!==0){let F=k.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,F.__webglTexture,he)}H=-1},this.readRenderTargetPixels=function(D,se,he,ye,oe,Ee,We,F=0){if(!D||!D.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=k.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&We!==void 0&&(ue=ue[We]),ue){R.bindFramebuffer(X.FRAMEBUFFER,ue);try{let pe=D.textures[F],Ue=pe.format,Ce=pe.type;if(!A.textureFormatReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=D.width-ye&&he>=0&&he<=D.height-oe&&(D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+F),X.readPixels(se,he,ye,oe,pt.convert(Ue),pt.convert(Ce),Ee))}finally{let pe=V!==null?k.get(V).__webglFramebuffer:null;R.bindFramebuffer(X.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(D,se,he,ye,oe,Ee,We,F=0){if(!D||!D.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=k.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&We!==void 0&&(ue=ue[We]),ue){if(se>=0&&se<=D.width-ye&&he>=0&&he<=D.height-oe){R.bindFramebuffer(X.FRAMEBUFFER,ue);let pe=D.textures[F],Ue=pe.format,Ce=pe.type;if(!A.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Pe),X.bufferData(X.PIXEL_PACK_BUFFER,Ee.byteLength,X.STREAM_READ),D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+F),X.readPixels(se,he,ye,oe,pt.convert(Ue),pt.convert(Ce),0);let Ne=V!==null?k.get(V).__webglFramebuffer:null;R.bindFramebuffer(X.FRAMEBUFFER,Ne);let je=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await _g(X,je,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Pe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ee),X.deleteBuffer(Pe),X.deleteSync(je),Ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,se=null,he=0){let ye=Math.pow(2,-he),oe=Math.floor(D.image.width*ye),Ee=Math.floor(D.image.height*ye),We=se!==null?se.x:0,F=se!==null?se.y:0;J.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,he,0,0,We,F,oe,Ee),R.unbindTexture()};let ac=X.createFramebuffer(),xu=X.createFramebuffer();this.copyTextureToTexture=function(D,se,he=null,ye=null,oe=0,Ee=null){let We,F,ue,pe,Ue,Ce,Pe,Ne,je;Ee===null&&(oe!==0?(Ja("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=oe,oe=0):Ee=0);let rt=D.isCompressedTexture?D.mipmaps[Ee]:D.image;if(he!==null)We=he.max.x-he.min.x,F=he.max.y-he.min.y,ue=he.isBox3?he.max.z-he.min.z:1,pe=he.min.x,Ue=he.min.y,Ce=he.isBox3?he.min.z:0;else{let fn=Math.pow(2,-oe);We=Math.floor(rt.width*fn),F=Math.floor(rt.height*fn),ue=D.isDataArrayTexture?rt.depth:D.isData3DTexture?Math.floor(rt.depth*fn):1,pe=0,Ue=0,Ce=0}ye!==null?(Pe=ye.x,Ne=ye.y,je=ye.z):(Pe=0,Ne=0,je=0);let st=pt.convert(se.format),et=pt.convert(se.type),Et;se.isData3DTexture?(J.setTexture3D(se,0),Et=X.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(J.setTexture2DArray(se,0),Et=X.TEXTURE_2D_ARRAY):(J.setTexture2D(se,0),Et=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,se.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,se.unpackAlignment);let At=X.getParameter(X.UNPACK_ROW_LENGTH),Ve=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Ze=X.getParameter(X.UNPACK_SKIP_PIXELS),Ut=X.getParameter(X.UNPACK_SKIP_ROWS),Vi=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,rt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,rt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,pe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ue),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ce);let Ci=D.isDataArrayTexture||D.isData3DTexture,Tn=se.isDataArrayTexture||se.isData3DTexture;if(D.isDepthTexture){let fn=k.get(D),wn=k.get(se),En=k.get(fn.__renderTarget),Ii=k.get(wn.__renderTarget);R.bindFramebuffer(X.READ_FRAMEBUFFER,En.__webglFramebuffer),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Li=0;Li<ue;Li++)Ci&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,k.get(D).__webglTexture,oe,Ce+Li),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,k.get(se).__webglTexture,Ee,je+Li)),X.blitFramebuffer(pe,Ue,We,F,Pe,Ne,We,F,X.DEPTH_BUFFER_BIT,X.NEAREST);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(oe!==0||D.isRenderTargetTexture||k.has(D)){let fn=k.get(D),wn=k.get(se);R.bindFramebuffer(X.READ_FRAMEBUFFER,ac),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,xu);for(let En=0;En<ue;En++)Ci?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,fn.__webglTexture,oe,Ce+En):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,fn.__webglTexture,oe),Tn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Ee,je+En):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Ee),oe!==0?X.blitFramebuffer(pe,Ue,We,F,Pe,Ne,We,F,X.COLOR_BUFFER_BIT,X.NEAREST):Tn?X.copyTexSubImage3D(Et,Ee,Pe,Ne,je+En,pe,Ue,We,F):X.copyTexSubImage2D(Et,Ee,Pe,Ne,pe,Ue,We,F);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Tn?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Et,Ee,Pe,Ne,je,We,F,ue,st,et,rt.data):se.isCompressedArrayTexture?X.compressedTexSubImage3D(Et,Ee,Pe,Ne,je,We,F,ue,st,rt.data):X.texSubImage3D(Et,Ee,Pe,Ne,je,We,F,ue,st,et,rt):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ee,Pe,Ne,We,F,st,et,rt.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ee,Pe,Ne,rt.width,rt.height,st,rt.data):X.texSubImage2D(X.TEXTURE_2D,Ee,Pe,Ne,We,F,st,et,rt);X.pixelStorei(X.UNPACK_ROW_LENGTH,At),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ve),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ze),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ut),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Vi),Ee===0&&se.generateMipmaps&&X.generateMipmap(Et),R.unbindTexture()},this.initRenderTarget=function(D){k.get(D).__webglFramebuffer===void 0&&J.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?J.setTextureCube(D,0):D.isData3DTexture?J.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?J.setTexture2DArray(D,0):J.setTexture2D(D,0),R.unbindTexture()},this.resetState=function(){P=0,z=0,V=null,R.reset(),Un.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var wp="foldfall.render.v21",ws=[{name:"\u7701\u5185\u5B58",ratio:1.16,pixels:460800,fps:30,shadow:0,lite:!0,post:!1},{name:"\u6D41\u7545",ratio:1.52,pixels:85e4,fps:45,shadow:512,lite:!0,post:!1},{name:"\u9AD8\u6E05",ratio:2.5,pixels:32e5,fps:60,shadow:1280,lite:!1,post:!0},{name:"\u7CBE\u7EC6",ratio:3,pixels:46e5,fps:60,shadow:1536,lite:!1,post:!0}];function n0(r,e,t,n){return t&&t<=2?0:r?e<=390||t&&t<=4||n&&n<=4?0:1:2}function i0(){try{let r=localStorage.getItem(wp);if(["0","1","2","3"].includes(r))return+r}catch{}return-1}function r0(r,e,t,n,i){let s=ws[n],a=!i&&n>=2;return Math.min(Math.max(t,1)*(n===3?1.26:1),a?3:s.ratio,Math.sqrt((a?835e4:s.pixels)/(r*e)))}function s0(r,{timber:e,bright:t,rand:n}){let i=new Map,s=new $e,a=new $e,o=new lt,l=new N,c=new Xe;r.updateWorldMatrix(!0,!0),s.copy(r.matrixWorld).invert(),r.traverse(h=>{if(h.userData.col===void 0)return;let u=i.get(h.material);u||(u={list:[],vertices:0,indices:0,indexed:!1},i.set(h.material,u));let d=h.geometry,p=d.attributes.position.count;u.vertices+=p,u.indices+=d.index?.count??p,u.indexed||=!!d.index,u.list.push({o:h,ox:h.material===e?n(0,2):0,oy:h.material===e?n(0,2):0})}),r.clear();for(let[h,{list:u,vertices:d,indices:p,indexed:g}]of i){let _=new St,m=new Float32Array(d*3),v=h.isMeshBasicMaterial?null:new Int8Array(d*3),b=h.vertexColors?new Uint8Array(d*3):null,M=h.map?new Float32Array(d*2):null,E=g?d<65535?new Uint16Array(p):new Uint32Array(p):null,C=0,P=0;for(let{o:V,ox:H,oy:Q}of u){let G=V.geometry,{position:U,normal:ie,uv:q}=G.attributes,ne=U.count;if(a.multiplyMatrices(s,V.matrixWorld),o.getNormalMatrix(a),c.set(V.userData.col),E)if(G.index)for(let ee=0;ee<G.index.count;ee++)E[C++]=P+G.index.getX(ee);else for(let ee=0;ee<ne;ee++)E[C++]=P+ee;for(let ee=0;ee<ne;ee++){let me=(P+ee)*3;if(l.fromBufferAttribute(U,ee).applyMatrix4(a).toArray(m,me),l.fromBufferAttribute(ie,ee).applyNormalMatrix(o),v&&(v[me]=Math.round(l.x*127),v[me+1]=Math.round(l.y*127),v[me+2]=Math.round(l.z*127)),b){let le=255*(.88+.12*l.y);b[me]=Math.round(c.r*le),b[me+1]=Math.round(c.g*le),b[me+2]=Math.round(c.b*le)}if(M&&q){let le=(P+ee)*2;M[le]=H+q.getX(ee)*(h===e?.78:1),M[le+1]=Q+q.getY(ee)*(h===e?.67:1)}}P+=ne}_.setAttribute("position",new It(m,3)),v&&_.setAttribute("normal",new It(v,3,!0)),b&&_.setAttribute("color",new It(b,3,!0)),M&&_.setAttribute("uv",new It(M,2)),E&&_.setIndex(new It(E,1));let z=new bt(_,h);z.receiveShadow=z.castShadow=h!==t&&!h.isMeshBasicMaterial,r.add(z)}}function Yh(r,e,t=[]){let n=new Set(t);r.removeFromParent(),r.traverse(i=>{if(i.geometry&&!i.isSprite&&n.add(i.geometry),i.material){n.add(i.material);for(let s of Object.values(i.material))s?.isTexture&&n.add(s)}});for(let i of n)i&&!e.has(i)&&i.dispose();r.clear()}var{sin:or,cos:ca,PI:ha,hypot:Es,abs:cn}=Math,vt=(r,e,t)=>Math.min(t,Math.max(e,r)),ua=["\u521D\u9192\u5EAD","\u98CE\u8F66\u539F","\u9E23\u949F\u53F0","\u53CC\u751F\u5C7F","\u5F52\u706F\u5CAC"],hn=ua.map((r,e)=>({name:r,x:e*20,z:e%2?-28:0})),bi=(r,e)=>r===3&&cn(e)<2.46,Kh=[[4,0],[5,0],[2.6,0],[7,0],[5,0]],Si=[0,20,40,55,80].map((r,e)=>({x:r,z:-14,y:[6,6,10,10,5][e],i:e,sign:e%2?-1:1,name:["\u8537\u8587\u5D16","\u98CE\u6816\u5CAD","\u767D\u6866\u5929\u53F0","\u6708\u6842\u53F0","\u6F6E\u6C50\u82B1\u56ED"][e]})),Hl=[[4.55,15.45,-14,6],[44.55,50.45,-14,10],[56.45,63.55,-28,0]],Wl=[[8,32,0,0,0,12],[28,52,-28,0,0,-12],[48,72,0,0,0,14],[59,76,-14,10,5,-5]],wo=[[24,36,-14,6,10],[5,35,0,0,0,18],[25,55,-28,0,0,-18],[45,75,0,0,0,20]];function ci([r,e,t,n,i,s=0],a,o=!1){let l=or(ha*a),c=or(2*ha*a),h=o?a:vt((a-.16)/.68,0,1);return{x:r+(e-r)*a,y:n+(i-n)*h+(o?.12+l*(3.6+1.6*c):-.85*or(ha*h)),z:t+s*l+(o?1.45*c:0)}}var a0=wo.map(r=>Array.from({length:101},(e,t)=>ci(r,t/100))),Jh=hn.map(({x:r,z:e},t)=>[[-6,-1.9],[Si[t].x-r,-14-e,Si[t].y],[7.4,2.3]]),Zh=(r,e,t)=>r===2&&cn(e-2.6)<=1.68&&cn(t)<=2?2.18:0;function Ep(r,e){let t=null,n=(i,s,a)=>{(!t||s>t.h)&&(t={i,h:s,kind:a})};for(let[i,s]of hn.entries()){let a=r-s.x,o=e-s.z,l=Si[i];cn(o)<=5.1&&cn(a)+Math.max(0,cn(o)-1.55)*.76<10.39&&!bi(i,a)&&n(i,Zh(i,a,o),"village"),cn(r-l.x)<=1.56&&(e+14)*l.sign>=4.1&&(e+14)*l.sign<=10&&n(i,0,"jetty"),((r-l.x)/5.62)**2+((e+14)/4.52)**2<=1&&n(i,l.y,"ridge")}for(let i=0;i<a0.length;i++){let[s,a]=wo[i];if(r<s-1.3||r>a+1.3)continue;let o=a0[i],l=vt(Math.round((r-s)/(a-s)*100),0,100),c=1.39,h;for(let u=Math.max(0,l-12);u<=Math.min(100,l+12);u++){let d=o[u],p=Es(d.x-r,d.z-e);p<c&&(c=p,h=d.y)}h!==void 0&&n(i===0?r<30?1:2:i-1+(l>=50?2:0),h,"bridge")}return t}var Ap=r=>r*r*(3-2*r),Rp=(r,e,t)=>{r.yaw+=Math.atan2(or(e-r.yaw),ca(e-r.yaw))*(1-Math.exp(-t*4))},da=class{constructor(e={},t=()=>{}){this.emit=t,this.flags=ua.map((s,a)=>!!e.flags?.[a]),this.collected=new Set(e.collected||[]),this.i=vt(e.i|0,0,4),this.clock=this.env=this.stepTime=0,this.twin=!!e.twin;let n=e.camp,i=n&&Ep(n.x,n.z);this.camp=i&&cn(n.y-i.h)<.12?{...n,i:i.i}:null,this.reset()}save(){return{flags:this.flags,collected:[...this.collected],i:this.i,camp:this.camp,twin:this.twin}}reset(){let e=hn[this.i];this.camp??={x:e.x-6.9,z:e.z,y:0,i:this.i},Object.assign(this,this.camp,{speed:0,vy:0,air:0,dir:[1,0],ground:!0,side:!1,turn:null,fold:0,climbing:null,swing:null,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,drift:0,grace:.09,auto:0})}get u(){return this.x-hn[this.i].x}get v(){return this.z-hn[this.i].z}get terrain(){return Ep(this.x,this.z)}get location(){return this.rail?"\u6D41\u661F\u94DC\u8F68":this.swing?"\u56DE\u58F0\u8C37":this.climbing?"\u85E4\u8513\u5D16\u58C1":this.terrain?.kind==="ridge"?Si[this.i].name:this.terrain?.kind==="bridge"?"\u98CE\u94C3\u6808\u9053":ua[this.i]}near(e,t,n=0,i=1.52){return Es(e-this.x,t-this.z)<i&&cn(n-this.y)<1.25}get canFold(){return this.flags[0]&&this.ground&&cn(this.v)<2.45&&!Zh(this.i,this.u,this.v)&&!bi(this.i,this.u)}get action(){if(!this.ground||this.side||this.turn)return null;for(let n of Si)for(let i of[!1,!0])if(this.near(n.x,-14+n.sign*(i?3.58:5.31),i?n.y:0,1.84))return{kind:"climb",r:n,top:i};if(this.near(55,-28,0,1.12)&&!this.twin)return{kind:"sun"};for(let n of Hl)for(let i of[0,1])if(this.near(n[i],n[2],n[3],1.66))return{kind:"rope",line:n,end:i};for(let n of Wl)for(let i of[0,1])if(this.near(n[i],n[2],n[3+i],1.68))return{kind:"rail",line:n,end:i};let[e,t]=Kh[this.i];if(!this.flags[this.i]&&this.near(e+this.i*20,t+hn[this.i].z,this.i===2?2.18:0))return{kind:"seal"}}get hint(){if(this.turn)return"\u8BA9\u4E24\u5CB8\u7684\u8F6E\u5ED3\u91CD\u53E0";if(this.side)return this.i===3&&this.u<0?"\u5C55\u5F00\u540E\u6293\u7EF3\u524D\u5F80\u4E1C\u5CB8":this.i===2&&this.u<1?"\u5C55\u5F00\u540E\u7ED5\u8FC7\u53E4\u949F":"\u5DE6\u53F3\u79FB\u52A8\u8FC7\u6865\u3000\xB7\u3000\u6298\u53E0\u952E\u5C55\u5F00";if(this.climbing)return"\u63A8\u6447\u6746\u4E0A\u4E0B\u6500\u722C\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B";if(this.rail)return"\u51B2\u523A\u52A0\u901F\u3000\xB7\u3000\u4E92\u52A8\u6389\u5934\u3000\xB7\u3000\u8DF3\u8DC3\u79BB\u8F68";if(this.swing)return"\u5411\u524D\u63A8\u52A0\u5FEB\u6446\u8361\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B\u6216\u968F\u7EF3\u843D\u5730";let e=this.action;return e?.kind==="rail"?"\u6309\u4E92\u52A8\u6ED1\u4E0A\u94DC\u8F68":e?.kind==="rope"?"\u6309\u4E92\u52A8\u6293\u7EF3\u8361\u8FC7\u5CE1\u8C37":e?.kind==="climb"?e.top?"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0B\u6ED1\u56DE\u6751\u5E84":"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0A\u6500\u5230\u5C71\u810A":e?.kind==="sun"?"\u6309\u4E92\u52A8\u6536\u4E0B\u65E5\u5149\uFF0C\u5E26\u5230\u5BF9\u5CB8":e?.kind==="seal"?["\u6309\u4E92\u52A8\u5524\u9192\u62F1\u95E8\uFF0C\u89E3\u9501\u6298\u53E0",this.wind?"\u6309\u4E92\u52A8\u63A5\u901A\u98CE\u8F66":"\u5728\u84DD\u76D8\u7559\u5F71\uFF0C\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600","\u8DF3\u8D77\u4E0B\u7838\uFF0C\u6572\u54CD\u53E4\u949F",this.twin?"\u6309\u4E92\u52A8\u8BA9\u65E5\u6708\u91CD\u9022":"\u5148\u53BB\u5BF9\u5CB8\u5BFB\u627E\u65E5\u5149",this.flags.slice(0,4).every(Boolean)?"\u6309\u4E92\u52A8\u70B9\u4EAE\u706F\u5854":"\u6CBF\u7F57\u76D8\u627E\u56DE\u6C89\u7761\u7684\u5370\u8BB0"][this.i]:this.terrain?.kind==="bridge"?"\u62D6\u52A8\u753B\u9762\u8F6C\u5411\uFF0C\u6CBF\u98CE\u94C3\u6808\u9053\u524D\u884C":this.terrain?.kind==="ridge"?"\u91D1\u73AF\u53EF\u8361\u7EF3\u3000\xB7\u3000\u85E4\u68AF\u901A\u5411\u5C71\u4E0B":this.i===1&&!this.flags[1]?this.wind?"\u5F71\u5B50\u5DF2\u538B\u4F4F\u98CE\u9600\uFF0C\u53BB\u98CE\u8F66\u65C1\u4E92\u52A8":"\u7AD9\u5230\u84DD\u8272\u98CE\u9600\u4E0A\uFF0C\u6309\u7559\u5F71":this.i===2&&!this.flags[2]?"\u501F\u7EA2\u83C7\u5F39\u4E0A\u949F\u53F0\uFF0C\u8DF3\u8D77\u4E0B\u7838":this.i===3&&!this.flags[3]?this.twin?"\u5E26\u7740\u65E5\u5149\u8361\u5230\u6708\u5370\u65C1":"\u5230\u65AD\u5D16\u897F\u5CB8\u62FE\u53D6\u65E5\u5149":!this.flags[0]&&this.i===0&&this.u<1?"\u6CBF\u6728\u8DEF\u8D70\u5411\u62F1\u95E8\u3000\xB7\u3000\u5411\u5DE6\u8F6C\u53EF\u89C1\u85E4\u68AF":this.i===0&&this.flags[0]&&this.u<6?"\u5411\u524D\u6ED1\u8F68\u3000\xB7\u3000\u5411\u5DE6\u722C\u5C71\u3000\xB7\u3000\u6298\u53E0\u53BB\u98CE\u8F66\u539F":this.flags[4]?"\u987A\u7740\u98CE\u58F0\uFF0C\u5BFB\u627E\u85CF\u5728\u5C71\u95F4\u7684\u5149\u7075":"\u770B\u7F57\u76D8\u5BFB\u5370\u3000\xB7\u3000\u9760\u8FD1\u91D1\u73AF\u3001\u85E4\u68AF\u6216\u94DC\u8F68\u4E92\u52A8"}get wind(){return this.echo&&Es(this.echo.x-17,this.echo.z+28)<1.42}get objective(){let e=this.flags.findIndex(n=>!n);if(e<0){let n=Array.from({length:15},(a,o)=>o).find(a=>!this.collected.has(a));if(n===void 0)return null;e=Math.floor(n/3);let[i,s]=Jh[e][n%3];return{x:i+e*20,z:s+hn[e].z,name:"\u5149\u7075"}}let t=e===1&&!this.wind?-3:e===3&&!this.twin?-5:Kh[e][0];return{x:e*20+t,z:hn[e].z,name:ua[e]}}seal(){let e=this.i;return this.flags[e]||e===1&&!this.wind||e===3&&!this.twin||e===4&&!this.flags.slice(0,4).every(Boolean)?!1:(this.flags[e]=!0,this.impact=.4,this.emit(e===4?"final":"seal",e),!0)}press(e){if(this.turn)return!1;if(this.side)return e==="shift"&&cn(this.u)<=9.05&&!bi(this.i,this.u)&&!Zh(this.i,this.u,0)?(this.turn={t:0},this.auto=0,this.emit("shift",!1),!0):!1;if(this.rail||this.swing||this.climbing)return e==="e"&&this.rail?(this.rail.d*=-1,!0):e==="dash"&&this.rail?(this.rail.boost=1.2,this.emit("boost"),!0):e!=="jump"?!1:(this.drift=this.climbing?0:this.rail?.5:.62,this.rail=this.climbing=this.swing=null,this.vy=8.25,this.air=1,this.emit("jump"),!0);if(e==="shift"&&this.canFold)return this.turn={t:0},this.emit("shift",!0),!0;if(e==="jump"&&(this.ground||this.air<2))return this.air=this.ground?1:this.air+1,this.ground=!1,this.slam=!1,this.vy=8.42,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="echo"&&this.ground)return this.echo={x:this.x,y:this.y,z:this.z},this.emit("tone",1),!0;if(e==="freeze"&&!this.freezeCD)return this.freeze=3.8,this.freezeCD=6,this.emit("tone",2),!0;if(e!=="e")return!1;let t=this.action;return t?t.kind==="sun"?(this.twin=!0,this.emit("sun"),!0):t.kind==="seal"?this.i!==2&&this.seal():(this.remember(),this.ground=!1,this.air=0,this.dash=this.vy=this.drift=0,t.kind==="climb"?(this.climbing={...t,t:t.top?1:0},this.dir=[0,-t.r.sign]):t.kind==="rope"?(this.swing={...t,t:0},this.dir=[t.end?-1:1,0]):this.rail={...t,t:t.end,d:t.end?-1:1,boost:0},this.emit(this.rail?"grind":this.swing?"swing":"clasp"),!0):!1}remember(){this.camp={x:this.x,y:this.y,z:this.z,i:this.i},this.emit("camp")}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}step(e,t,n){this.clock+=e;for(let g of["freeze","freezeCD","dash","cool","impact","hit"])this[g]=Math.max(0,this[g]-e);if(this.freeze||(this.env+=e),this.turn){let g=vt(this.turn.t+=e*1.42,0,1);this.fold=this.side?1-Ap(g):Ap(g),g===1&&(this.side=!this.side,this.turn=null,this.yaw=this.pitch=0,this.z=hn[this.i].z,this.emit("settled",this.side));return}if(this.side){let g=cn(t)>.08?t:-n,_=this.u+e*5.5*g;if(this.i===3&&cn(_)<2.54||this.i===2&&Zh(2,_,0))return;if(cn(_)>10){let m=this.i+Math.sign(_);if(m<0||m>4||!this.flags[Math.min(this.i,m)])return;this.i=m,this.z=hn[m].z,this.auto=Math.sign(_),this.emit("arrive",m)}this.x+=e*5.5*g,this.speed=cn(g),this.dir=[Math.sign(g)||1,0],this.auto&&cn(this.u)<=8.97&&(this.remember(),this.press("shift"));return}if(this.climbing){let g=this.climbing,{r:_}=g,m=cn(n)>.1?-n:t;g.t=vt(g.t+m*e*3.9/_.y,0,1),m&&(this.stepTime-=e)<=0&&(this.emit("clasp"),this.stepTime=.32),this.x=_.x,this.y=g.t*_.y,this.z=-14+_.sign*(5.12-1.65*Ap(vt((g.t-.84)/.16,0,1))),Rp(this,-_.sign*ha/2,e),(m>0&&g.t===1||m<0&&g.t===0)&&(this.climbing=null,this.ground=!0,this.remember(),this.emit("land"));return}if(this.rail||this.swing){let g=!1;if(this.rail){let _=this.rail,[m,v]=_.line;(this.stepTime-=e)<=0&&(this.emit("grind"),this.stepTime=_.boost?.18:.31),_.boost=Math.max(0,_.boost-e),_.t=vt(_.t+_.d*e*(_.boost?18:10)/(v-m+cn(_.line[5])*.62),0,1);let b=ci(_.line,_.t,!0),M=ci(_.line,_.t+_.d*.001,!0);Object.assign(this,b);let E=Math.atan2(M.z-b.z,M.x-b.x);this.dir=[ca(E),or(E)],Rp(this,E,e),g=_.d>0?_.t===1:_.t===0}else{let _=this.swing,[m,v,b,M]=_.line;_.t=vt(_.t+e*(.53-.13*n+.07*cn(t)),0,1);let E=.87*ca(ha*_.t)*(_.end?1:-1),C=(v-m)/2/or(.87);this.x=(m+v)/2+or(E)*C,this.y=M+C*(ca(.87)-ca(E))+.79*or(ha*_.t),this.z=b,Rp(this,_.end?ha:0,e),g=_.t===1}g&&(this.rail=this.swing=null,this.ground=!0,this.y=this.terrain.h,this.i=this.terrain.i,this.remember(),this.emit("land"),this.emit("arrive",this.i));return}let i=Math.max(1,Es(t,n)),s=this.yaw,a=(-n*ca(s)-t*or(s))/i,o=(t*ca(s)-n*or(s))/i,l=Es(a,o);l>.025&&!this.dash&&!this.drift&&(this.dir=[a/l,o/l]);let c=5.6;(this.dash||this.drift)&&([a,o]=this.dir,c=this.dash?15:8.6,this.drift=Math.max(0,this.drift-e)),this.speed=l;let h=(g,_)=>{let m=Ep(g,_);if(!(m&&m.h>this.y+.36)){for(let[v,b,M]of lv)if(this.y<3&&Es(g-v,_-b)<M)return;this.x=g,this.z=_}};h(this.x+a*c*e,this.z),h(this.x,this.z+o*c*e);let u=this.terrain,d=this.y,p=this.ground;if(this.vy-=22*e,this.y+=this.vy*e,this.ground=!1,u&&this.vy<=0&&d>=u.h-.38&&(this.y<=u.h||p&&this.y<u.h+.38)&&(this.ground=!0,this.y=u.h,this.vy=0,this.air=0,this.drift=0,this.i!==u.i&&(this.i=u.i,this.emit("arrive",this.i)),p||(this.emit(this.slam?"crash":"land"),this.slam&&this.near(42.6,0,2.18,1.96)&&this.seal(),this.slam=!1),l&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.29),Es(this.x-38.85,this.z)<.72&&(this.vy=13,this.ground=!1,this.air=1,this.emit("boost")),this.ground&&u.kind!=="bridge"&&Es(this.camp.x-this.x,this.camp.z-this.z)>4.2&&this.remember()),this.y<-5||this.y<this.camp.y-6&&!u){this.reset(),this.hit=.42,this.emit("tip","\u98CE\u628A\u4F60\u9001\u56DE\u4E86\u843D\u811A\u5904");return}Jh.forEach((g,_)=>g.forEach(([m,v,b=0],M)=>{let E=_*3+M;!this.collected.has(E)&&this.near(m+_*20,v+hn[_].z,b,1.17)&&(this.collected.add(E),this.emit("light"))}))}},lv=[[1.64,4.29,1.43],[5.2,-4.15,1.32],[22.86,-32.05,1.25],[26,-23.83,1.2],[16.25,-32.36,1.25],[44.35,-4.32,1.33],[65.3,-32.23,1.25],[83,4.25,1.27],[85.8,-4.1,1.29]];var pa=-28,kn={x:-4,y:1,z:-4,name:"\u6C89\u8239\u5B9D\u7BB1"},Vr={x:-8,y:5,z:7,name:"\u85CF\u73CD\u8D1D"},jl=[{x:1,y:2,z:-4,end:7,pole:0,name:"\u6D77\u5E8A\u706F"},{x:7,y:6,z:4,end:-2,pole:1,name:"\u6D6E\u51B0\u706F"}],lr={x:9,y:8,z:0,name:"\u5347\u6D41\u4E95"};function Ao(r){let e=r.base;return{x:r.x-e.x,y:r.y-e.y-pa,z:r.z-e.z}}var Eo=(r,e)=>Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z);function Qh(r){if(!r.found)return kn;let e,t=1/0;for(let[n,i]of jl.entries()){if(r.cells[n]===1)continue;let s={...i,x:i.x+(i.end-i.x)*r.cells[n],j:n},a=Eo(s,Ao(r));a<t&&(t=a,e=s)}return e||lr}function $h(r){let e=Qh(r),t=Ao(r),n=e.y-t.y;if(Eo(t,Vr)<2&&!r.pearl)return"\u9690\u85CF\u7684\u73CD\u73E0\u8D1D \xB7 \u4E92\u52A8\u53D6\u51FA\u591C\u660E\u73E0";if(Eo(t,e)<(e.j==null?2.1:3.85)){if(e===kn)return"\u4E92\u52A8\u6253\u5F00\u6C89\u8239\u5B9D\u7BB1";if(e===lr)return"\u4E24\u76CF\u706F\u5DF2\u4EAE \xB7 \u4E92\u52A8\u4E58\u6C34\u6D41\u56DE\u5230\u4E1C\u5CB8";if(Math.abs(e.y-t.y)>1.6||Math.abs(t.z-e.z)>2)return"\u6E38\u5230\u78C1\u8F68\u65C1\uFF0C\u548C\u78C1\u82AF\u4FDD\u6301\u540C\u4E00\u9AD8\u5EA6";if(Math.abs(t.x-e.x)<.48)return"\u6CBF\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u7684\u4E00\u4FA7";let i=(t.x-e.x)*(e.end-e.x)<0;return(e.pole?"\u7EA2":"\u84DD")+"\u82AF \xB7 "+(i?"\u540E\u65B9\u540C\u8272\u63A8":"\u524D\u65B9\u5F02\u8272\u62C9")+" \xB7 \u5207\u6781\u540E\u4E92\u52A8"}return(n>1.3?"\u4E0A\u6D6E":n<-1.3?"\u4E0B\u6F5C":"\u5E73\u6E38")+" \xB7 "+(e===kn?"\u627E\u6C89\u8239\u7684\u91D1\u5149":e===lr?"\u524D\u5F80\u4E0A\u5347\u6C34\u6D41":"\u9760\u8FD1"+(e.pole?"\u7EA2":"\u84DD")+"\u82AF\uFF0C\u5411\u706F\u5EA7\u63A8\u62C9")+" \xB7 "+Math.round(Eo(t,e))+" \u7C73"}function Cp(r){let e=r.base;Object.assign(r,{x:e.x-9,y:e.y+pa+8,z:e.z,wet:!0,ground:!1,slam:!1,vy:0,dash:0,air:0,yaw:0,pitch:0,standing:null}),r.emit("tip","\u51B0\u4E0B\u85CF\u6E7E \xB7 \u4E0A\u6D6E\u548C\u4E0B\u6F5C\u53EF\u4EE5\u8FDE\u7EED\u70B9\u6309")}function o0(r,e){let t=Qh(r),n=Ao(r);if(e==="jump"||e==="slam")return r.vy=e==="jump"?6:-6,!0;if(e==="shift")return r.pole=1-r.pole,r.emit("tip",r.pole?"\u7EA2\u6781 \xB7 \u7EA2\u63A8\u84DD\u62C9":"\u84DD\u6781 \xB7 \u84DD\u63A8\u7EA2\u62C9"),!0;if(e==="echo")return r.emit("tip","\u6C34\u4E0B\u5BFB\u5B9D \xB7 "+(r.pearl?"\u5DF2\u627E\u5230\u591C\u660E\u73E0":"\u53F3\u4FA7\u73CA\u745A\u7901\u91CC\u8FD8\u6709\u4E00\u9897\u591C\u660E\u73E0")),!0;if(e!=="e")return!1;if(Eo(n,Vr)<2&&!r.pearl)return r.pearl=!0,r.emit("tone",2),r.emit("camp"),r.emit("tip","\u62FF\u5230\u4E86\u591C\u660E\u73E0 \xB7 \u63D0\u706F\u591A\u4E86\u4E00\u5708\u73E0\u5149"),!0;if(Eo(n,t)>(t.j==null?2.1:3.85))return r.fail($h(r));if(t===kn)return r.found=!0,r.emit("camp"),r.emit("tip","\u5F97\u5230\u6781\u6027\u7F57\u76D8 \xB7 \u540C\u8272\u6392\u65A5\uFF0C\u5F02\u8272\u5438\u5F15"),!0;if(t===lr){let s=r.base;return r.wet=!1,r.parts[2]=3,r.flags[2]=!0,Object.assign(r,{x:s.x+5.9,y:s.y,z:s.z,vy:0,ground:!0,yaw:0,pitch:0,dash:0}),r.emit("seal",2),!0}if(Math.abs(n.y-t.y)>1.6||Math.abs(n.z-t.z)>2)return r.fail($h(r));if(Math.abs(n.x-t.x)<.48)return r.fail("\u6CBF\u7740\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u524D\u65B9\u6216\u540E\u65B9");let i=Math.sign((n.x-t.x)*(t.end-t.x))*(t.pole===r.pole?-1:1);return r.cells[t.j]=vt(r.cells[t.j]+i*.5,0,1),r.pulse=.5,r.pull=t.j,r.emit("tone",t.j),r.emit("camp"),r.emit("tip",r.cells[t.j]===1?t.name+"\u5DF2\u901A\u7535":i>0?"\u8DDF\u4E0A\u78C1\u82AF\uFF0C\u518D\u9001\u4E00\u6BB5":"\u78C1\u82AF\u53CD\u5411\u4E86 \xB7 \u5207\u6362\u78C1\u6781\u6216\u6362\u4E00\u8FB9"),!0}function l0(r,e,t,n){let i=Ao(r),s=Math.max(1,Math.hypot(t,n)),a=r.yaw,o=(-n*Math.cos(a)-t*Math.sin(a))/s,l=(t*Math.cos(a)-n*Math.sin(a))/s;r.speed=Math.hypot(o,l),r.speed>.02&&(r.dir=[o/r.speed,l/r.speed]),r.dash&&([o,l]=r.dir);let c=!r.freeze&&Math.abs(i.z)<1.6&&i.y<5?2.6:0,h=r.dash?12:4.8,u=r.base;r.x=u.x+vt(i.x+(h*o+c)*e,-11,11),r.z=u.z+vt(i.z+h*l*e,-9,9),r.y=u.y+pa+vt(i.y+r.vy*e,.6,9.2),r.vy*=Math.exp(-e*2.45)}var ga=["\u98CE\u8C37\u7FA4\u5C9B","\u5723\u8BDE\u96EA\u9547","\u6708\u6D77\u661F\u5BAB"],ql=[null,["\u96EA\u677E\u90AE\u5C40","\u53CC\u94C3\u949F\u697C","\u51B0\u4E0B\u85CF\u6E7E","\u6781\u5149\u60AC\u94FE\u7AD9","\u5E73\u5B89\u591C\u4E4B\u6811"],["\u6708\u76F8\u82B1\u56ED","\u6D41\u661F\u56DE\u5ECA","\u53CC\u751F\u955C\u6E56","\u9006\u8F6C\u661F\u76D8","\u9CB8\u6B4C\u795E\u6BBF"]],{sin:$t,cos:As,PI:fa,hypot:eu,abs:Hr}=Math,xn=(r,e)=>({x:e*34,y:(r===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[e],z:[0,-8,5,-6,0][e]});function bn(r,e,t){let n=xn(r,e),i=xn(r,e+1),s=$t(t*fa);return{x:n.x+6.5+21*t,z:n.z+(i.z-n.z)*t+(e%2?-1:1)*(Ti(r,e)?1:4)*s,y:n.y+(i.y-n.y)*t+s*(r===1?2.3+1.8*$t(2*t*fa):Ti(r,e)?2.5:5)}}var Ti=(r,e)=>r===2&&(e===1||e===3),Ro=r=>[.2,.4,.6,.8].map((e,t)=>({...bn(2,r,e),phase:(r===1?[0,1,0,1]:[1,0,0,1])[t]})),jr=(r,e)=>r===1&&e===3,Ip=(r,e)=>jr(r,e)?[{t:.32,type:"chain",side:1},{t:.68,type:"chain",side:0}]:r===1?[{t:.28,type:"lane",side:e%2?1:-1},{t:.56,type:"jump"},{t:.84,type:"lane",side:e%2?-1:1}]:[{t:.33,type:"phase",side:e?1:0},{t:.76,type:"phase",side:e?0:1}],cv=(r,e,t)=>9.65+1.16*$t(3*t+e*2+r)+.54*$t(7*t+e)+.34*As(11*t+r),Zl=(r,e)=>r===1?e===1?1.35:e===2?4.5:0:e===2?1.75:e===4?3.35:0,Kl=(r,e,t)=>cv(r,e,t)*(r===1&&e===2?1.08:1);function gn(r,e,t,n){let i=eu(t,n);return i>Kl(r,e,Math.atan2(n,t))||Hr(t)<Zl(r,e)?null:.17*$t(t*.68+e)*$t(n*.72)+.47*vt((Hr(n)-4.7)*.62,0,1)+.12*As(t*1.13-n)*vt(i-6,0,1)}var hv=[[[3.4,-3,1.25,"e","\u91D1\u5305\u88F9"],[-3.6,-4.4,.74,"e","\u7EA2\u5305\u88F9"],[.3,4.6,1.68,"e","\u7EFF\u5305\u88F9"]],[[-3.15,-3.85,1.38,"echo","\u897F\u949F"],[3.3,3.75,2.15,"e","\u4E1C\u949F"]],[[-3.15,2,.38,"slam","\u51B0\u95F8"],[-.1,-2.25,.62,"slam","\u51B0\u95F8"],[3.25,1.6,.28,"slam","\u51B0\u95F8"]],[[-3,-3.55,1.18,"e","\u7F06\u8F66\u95F8"],[2.8,1.35,4.25,"freeze","\u6781\u5149\u661F"]],[[-3.2,3.2,1.25,"echo","\u96EA\u4EBA\u57FA\u5EA7"],[2.9,-2.35,3.72,"e","\u6811\u706F"],[-.9,-3.5,6.12,"e","\u6811\u9876\u661F"]]],uv=[[[-3.3,-3.45,1.9,"e","\u65B0\u6708",0],[.4,2.6,3.52,"e","\u6EE1\u6708",1],[4.3,-1.8,5.3,"e","\u6B8B\u6708",0]],[[0,0,1.2,"freeze","\u84DD\u5F57\u661F",0],[0,0,1.2,"freeze","\u91D1\u5F57\u661F",1]],[[-3.85,0,.45,"echo","\u955C\u5FC3"],[-3.52,-4,1.75,"e","\u53CC\u751F\u5317\u955C",1],[-3.52,4,2.96,"e","\u53CC\u751F\u5357\u955C",0]],[[-3.85,-2.45,1.08,"slam","\u897F\u73AF"],[.1,3.55,1.08,"slam","\u5357\u73AF"],[3.85,-2.45,1.08,"slam","\u4E1C\u73AF"]],[[-4.8,-3.1,2,"echo","\u6F6E\u6C50\u4E4B\u773C",1],[.35,2.2,5.5,"e","\u9CB8\u80CC",0],[4.9,-1.5,8.6,"e","\u9CB8\u6B4C\u4E4B\u95E8",1]]],Xl=(r,e)=>eu(r.x-e.x,r.z-e.z);function ma(r,e,t=0){let n=xn(r,e);return(r===1?hv:uv)[e].map(([i,s,a,o,l,c],h)=>{if(r===2&&e===1){let u=t*.82+h*fa;i=4.28*As(u),s=4.28*$t(u)}return r===1&&e===3&&h===1&&(i=2.8+1.96*As(t*1.17),s=1.35+1.96*$t(t*1.17)),r===2&&e===4&&h===1&&(i+=1.15*$t(.7*t)),{x:i+n.x,y:a+n.y,z:s+n.z,act:o,name:l,phase:c,j:h,r:r===1&&e===2?1.75:r===2&&e===4?1.88:1.6}})}function Wr(r,e,t=0){let n=xn(r,e);return(r===1?[[[-1,3,.8,1.1],[3,4,1.2,1.1],[-.4,-5.65,1,1.3]],[[-1.65,-2.12,1.48,1.15],[0,0,1.65,1.55],[1.7,2,1.86,1.36]],[[-5.22,-2,.12,1.15],[5.18,-1,.23,1.26]],[[-.65,-2.6,2.32+1.48*$t(t*1.03),1.52],[2.8,1.35,4.25,2.76]],[[-.75,4.17,2.35,1.33],[2.55,3.4,3.07,1.42],[4.15,.72,3.42,1.37],[1.85,-4.67,4.93,1.38]]]:[[[-.82,-.6,2.69,1.45,1],[3,1.8,4.22,1.22,0]],[[-4.28,0,1.16,1.98],[4.28,0,1.16,1.98]],[[3.52,4,1.75,1.6],[3.52,-4,2.96,1.6],[0,0,.5,2.08]],[[0,-.36,.23,1.62]],[[-2.45,.08,3.56,1.34,0],[2.64,-.36,6.84,1.28,1]]])[e].map(([s,a,o,l,c],h)=>({x:s+n.x,y:o+n.y,z:a+n.z,r:l,j:h,phase:c}))}var Lp=(r,e,t,n)=>n[e]||t[e]>0,Pp=r=>Math.sin(r*2.12);function Co(r,e){let t=xn(r,e);return[[-5.2,4.3],[5.3,-3.85],[-5.1,-4.18]].map(([n,i],s)=>{if(s===2&&e<4){let a=bn(r,e,Ti(r,e)?.6:.55);return Ti(r,e)||(a.z+=jr(r,e)?1.35:r===1?e%2?-1.6:1.6:0),a}return{x:t.x+n,z:t.z+i,y:t.y+(gn(r,e,n,i)||0)}})}var Yl=class{constructor(e,t={},n=()=>{}){this.level=e,this.emit=n,this.flags=ql[e].map((i,s)=>!!t.flags?.[s]),this.collected=new Set(t.collected||[]),this.i=vt(t.i|0,0,4),this.phase=t.phase===1?1:0,this.parts=ql[e].map((i,s)=>this.flags[s]?ma(e,s).length:vt(t.parts?.[s]|0,0,ma(e,s).length-1)),this.found=!!t.found,this.pearl=!!t.pearl,this.pole=0,this.cells=[0,1].map(i=>vt(+t.cells?.[i]||0,0,1)),e===1&&!this.flags[2]&&(this.parts[2]=0),this.dials=t.dials==null?2:t.dials&7,this.clock=this.env=this.stepTime=this.fold=0,this.side=!1,this.reset()}save(){return{cells:this.cells,found:this.found,pearl:this.pearl,flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase,dials:this.dials}}reset(){let e=this.base;Object.assign(this,{...e,x:e.x-6.1,speed:0,vy:0,air:0,dir:[1,0],ground:!0,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,magnet:0,wet:!1,locked:null,pulse:0,grace:.12,standing:null}),this.y=e.y+gn(this.level,this.i,-6.1,0),this.resume()}resume(){this.echo=null,this.parts[this.i]&&!this.flags[this.i]&&this.items[0].act==="echo"&&(this.echo=this.items[0])}get base(){return xn(this.level,this.i)}get items(){return ma(this.level,this.i,this.env)}get hanging(){return this.rail&&jr(this.level,this.rail.i)}get task(){return this.flags[this.i]?null:this.items[this.parts[this.i]]}get location(){return ql[this.level][this.i]}get canFold(){return this.wet||this.hanging||!this.magnet}get lens(){return this.level===2&&this.i===2&&!!this.echo}get reflected(){if(this.locked&&this.freeze)return this.locked;let e=this.base;return{x:2*e.x-this.x,y:this.y,z:2*e.z-this.z}}get puzzle(){return this.level===2&&this.i===3&&!this.flags[3]}get sync(){return Hr(Pp(this.env))<.36}get nearby(){return this.items.find(e=>this.near(e,e.act==="freeze"?1.39:1.66))}get terrain(){if(this.wet)return null;if(this.rail)return{h:this.y};let e=null,t=this.level,n=(i,s,a,o)=>{Xl(this,i)<=s&&this.y>=i.y-.23&&(!e||i.y>e.h)&&(e={h:i.y,i:a,key:o})};for(let i=Math.max(0,this.i-1);i<=Math.min(4,this.i+1);i++){if(i>this.i&&!this.flags[this.i])continue;let s=xn(t,i),a=this.x-s.x,o=this.z-s.z;if(Hr(a)<12){let l=gn(t,i,a,o);if(l!=null&&this.y>=s.y+l-.23&&(!e||s.y+l>e.h)&&(e={h:s.y+l,i}),Lp(t,i,this.parts,this.flags)||!(t===1&&(i===1||i===3||i===4)||t===2&&(i===2||i===4)))for(let h of Wr(t,i,this.env))(h.phase==null||h.phase===this.phase||this.flags[i])&&n(h,h.r,i,"s"+h.j);for(let h of ma(t,i,this.env))h.act==="freeze"||t===1&&i===2&&h.j!==0&&!this.flags[i]||t===2&&(i===0||i===4)&&h.phase!==this.phase&&!this.flags[i]||n(h,h.r,i,"p"+h.j)}if(Ti(t,i)&&this.flags[i])for(let l of Ro(i))this.phase===l.phase&&this.y>=l.y-.23&&n(l,1.94,this.i)}return e}near(e,t=1.61){return!!e&&Xl(this,e)<t&&Hr(this.y-e.y)<.85}get action(){if(!this.ground||this.rail)return null;if(this.task&&(this.near(this.task)||this.nearby))return{kind:"task"};for(let e of[1,-1]){let t=this.i-(e<0?1:0);if(!(t<0||t>3||!this.flags[t]||Ti(this.level,t))&&this.near(bn(this.level,t,e>0?0:1),1.78))return{kind:"ride",d:e,i:t}}return null}get objective(){if(this.wet){let n=Qh(this),i=this.base;return{...n,x:n.x+i.x,y:n.y+i.y+pa,z:n.z+i.z}}if(this.rail)return null;let e=this.i;if(this.puzzle)return{...this.base,name:"\u4E09\u73AF\u540C\u4EAE"};if(this.lens&&this.parts[2]===2&&!(this.locked&&this.freeze))return this.items[1];if(this.task)return!this.i&&this.level===1?{...this.base,name:"\u6295\u9012\u5BC6\u7801"}:this.i===1&&this.level===2?{...Wr(2,1)[this.parts[1]],name:this.task.name}:this.task;if(Ti(this.level,e)){let n=Ro(e).find(i=>i.x>this.x+1.4);return n?{...n,name:n.phase?"\u91D1\u8272\u661F\u9636":"\u84DD\u8272\u661F\u9636"}:{...bn(this.level,e,1),name:"\u5BF9\u5CB8"}}if(e<4)return{...bn(this.level,e,0),name:jr(this.level,e)?"\u60AC\u94FE":this.level===1?"\u96EA\u6A47":"\u661F\u8F68"};let t=Co(this.level,e).find((n,i)=>!this.collected.has(e*3+i));return t?{...t,name:"\u5149\u7075"}:null}get hint(){if(this.wet)return $h(this);let e=this.task,t=this.action,n=this.parts[this.i];if(this.rail){let i=this.rail,s=i.checks[i.next];return this.hanging&&s?"\u6362\u5230"+(s.side?"\u7EA2":"\u84DD")+"\u94FE \xB7 \u5207\u6210\u5F02\u8272\u6781 \xB7 "+(Hr(s.t-i.t)<.135?"\u73B0\u5728\u8DF3\u8DC3\uFF01":"\u63A5\u8FD1\u65F6\u8DF3\u8DC3"):this.hanging?"\u60AC\u94FE\u5DF2\u63A5\u901A \xB7 \u51C6\u5907\u9760\u5CB8":s?s.type==="lane"?"\u524D\u65B9\u6728\u6805 \xB7 \u9760"+(s.side*i.d>0?"\u53F3":"\u5DE6")+"\u8D70":s.type==="jump"?"\u6A2A\u6746 \xB7 \u9760\u8FD1\u65F6\u8DF3\u8DC3":"\u7A7F\u8FC7\u661F\u95E8\u524D\u5207\u6210"+(s.side?"\u91D1\u6708":"\u84DD\u6708"):"\u524D\u65B9\u9760\u5CB8 \xB7 \u51B2\u523A\u52A0\u901F"}return t?.kind==="ride"&&(!e||t.d>0)?"\u6309\u4E92\u52A8"+(jr(this.level,t.i)?"\u6302\u4E0A\u60AC\u94FE":this.level===1?"\u4E58\u96EA\u6A47":"\u4E58\u661F\u8F68")+(t.d>0?"\u51FA\u53D1":"\u8FD4\u56DE"):this.level===1&&this.i===2&&this.flags[2]&&this.near(this.items[0])?"\u4ECE\u8FD9\u91CC\u518D\u6B21\u4E0B\u7838\uFF0C\u53EF\u4EE5\u8FD4\u56DE\u51B0\u4E0B\u5BFB\u5B9D":e?this.level===1?["\u90AE\u6233\u987A\u5E8F\uFF1A\u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488 \xB7 "+n+"/3",n?this.near(e)?this.sync?"\u949F\u9524\u5C45\u4E2D\uFF01\u73B0\u5728\u6309\u4E92\u52A8":"\u7B49\u6446\u9524\u5212\u8FC7\u4E2D\u5FC3 \xB7 \u53EF\u7528\u5B9A\u65F6":"\u8E0F\u4E0A\u4EAE\u8D77\u7684\u6728\u6865\uFF0C\u53BB\u4E1C\u949F\u53F0":"\u8DF3\u4E0A\u897F\u949F\u53F0\uFF0C\u7559\u4E2A\u96EA\u4EBA\u538B\u4F4F\u7EF3\u7D22","\u8DF3\u5230\u84DD\u51B0\u4E0A\u65B9\uFF0C\u7A7A\u4E2D\u4E0B\u7838\u6F5C\u5165\u6C34\u5E95",n?this.freeze?"\u8DF3\u4E0A\u9AD8\u53F0\uFF0C\u9760\u8FD1\u98DE\u661F\u4E92\u52A8":"\u4E58\u5347\u964D\u53F0\u4E0A\u5C71\uFF0C\u5B9A\u4F4F\u98DE\u661F\u518D\u4E92\u52A8":"\u767B\u4E0A\u5DE6\u4FA7\u7EDE\u76D8\uFF0C\u4E92\u52A8\u542F\u52A8\u5347\u964D\u53F0",n?n===1?"\u6CBF\u6811\u65C1\u4EAE\u8D77\u7684\u6728\u53F0\u5411\u4E0A\uFF0C\u70B9\u4EAE\u6811\u706F":"\u4ECE\u6811\u706F\u540E\u65B9\u7ED5\u5230\u9876\u5C42\uFF0C\u6302\u4E0A\u661F\u661F":"\u7559\u5F71\u538B\u4F4F\u6811\u6839\u7684\u96EA\u82B1\u7EB9\u7AE0"][this.i]:["\u540C\u8272\u5E73\u53F0\u624D\u80FD\u843D\u811A \xB7 "+e.name+" \xB7 "+(e.phase?"\u91D1\u6708":"\u84DD\u6708"),(n?"\u91D1\u661F\u5165\u4E1C\u73AF":"\u84DD\u661F\u5165\u897F\u73AF")+"\u65F6\u5B9A\u4F4F\uFF0C\u518D\u540C\u8272\u4E92\u52A8",n?n===1?"\u767B\u5317\u955C\uFF0C\u5207\u91D1\u6708\u4E0E\u5BF9\u5CB8\u955C\u50CF\u5171\u9E23":this.locked&&this.freeze?"\u8D76\u5230\u5357\u955C\uFF0C\u5207\u84DD\u6708\u4E92\u52A8 \xB7 "+this.freeze.toFixed(1)+" \u79D2":this.freezeCD?"\u56DE\u5317\u955C\uFF0C\u7B49\u5B9A\u65F6\u6062\u590D":"\u7AD9\u56DE\u5317\u955C\uFF0C\u6309\u5B9A\u65F6\u9501\u4F4F\u5BF9\u5CB8\u7684\u5F71\u5B50":"\u5728\u897F\u5CB8\u955C\u5FC3\u7559\u5F71\uFF0C\u5524\u9192\u955C\u50CF","\u4E0B\u7838\u4F1A\u7FFB\u8F6C\u76F8\u90BB\u73AF \xB7 "+[1,2,4].map(i=>this.dials&i?"\u25C6":"\u25C7").join("  ")+" \xB7 \u5168\u4EAE\u89E3\u9501",n?n===1?"\u5207\u84DD\u6708\uFF0C\u501F\u4E0A\u5347\u6C14\u6D41\u8DF3\u4E0A\u9CB8\u80CC\u4E92\u52A8":"\u5411\u661F\u95E8\u8DF3\uFF0C\u843D\u5730\u524D\u5207\u91D1\u6708\u5E76\u4E92\u52A8":"\u5207\u91D1\u6708\uFF0C\u8DF3\u4E0A\u6F6E\u6C50\u4E4B\u773C\u7559\u5F71"][this.i]:this.i===4?"\u70B9\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\uFF0C\u6216\u5BFB\u627E\u5149\u7075":Ti(this.level,this.i)?"\u770B\u661F\u9636\u7684\u989C\u8272\uFF0C\u843D\u5730\u524D\u5207\u6362\u6708\u76F8":"\u53BB\u524D\u65B9\u91D1\u73AF\uFF0C\u6309\u4E92\u52A8\u51FA\u53D1"}fail(e){return this.emit("tip",e),!1}solve(e){let t=this.i,n=this.level,i=this.parts[t],s=this.task,a=this.nearby;if(!s&&this.ground&&n===1&&t===2&&e==="slam"&&this.near(this.items[0]))return Cp(this),!0;if(!s||!this.ground)return!1;if(this.puzzle&&a&&e==="slam"){if(this.dials^=[3,7,6][a.j],this.impact=.38,this.emit("tone",a.j),this.dials!==7)return this.emit("camp"),this.emit("tip","\u76F8\u90BB\u7684\u661F\u73AF\u4E5F\u53CD\u8F6C\u4E86"),!0}else{if(!this.near(s))return n===1&&t===0&&a&&e==="e"?this.fail("\u90AE\u6233\u4E0D\u7B26 \xB7 \u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488\u5206\u522B\u5BF9\u5E94\u54EA\u79CD\u989C\u8272\uFF1F"):!1;if(s.phase!==void 0&&this.phase!==s.phase)return this.fail("\u5207\u6362\u5230"+(s.phase?"\u91D1\u6708":"\u84DD\u6708"));if(s.act==="freeze"){if(!this.freeze)return this.fail("\u5148\u6309\u5B9A\u65F6");if(n===2&&Xl(s,Wr(n,t)[i])>1.66)return this.fail("\u5F57\u661F\u6CA1\u6709\u5BF9\u51C6\u661F\u73AF\uFF0C\u518D\u8BD5\u4E00\u6B21")}if(e!==(s.act==="freeze"?"e":s.act))return this.fail(this.hint);if(n===1&&t===1&&i&&!this.sync)return this.fail("\u6CA1\u5BF9\u4E0A\u949F\u6446\uFF0C\u7B49\u5B83\u56DE\u5230\u4E2D\u95F4");if(n===2&&t===2&&i&&(!this.lens||!this.near(s,1.32)||Xl(this.reflected,Wr(n,t)[0])>1.32||i===2&&!(this.locked&&this.freeze)))return this.fail("\u79FB\u52A8\u5230\u955C\u53F0\u4E2D\u592E\uFF0C\u8BA9\u5BF9\u5CB8\u7684\u5F71\u5B50\u4E5F\u7AD9\u7A33");if(n===1&&t===2)return Cp(this),!0;s.act==="echo"&&(this.echo={...s})}return this.parts[t]=this.puzzle?3:i+1,this.impact=.34,this.parts[t]===this.items.length?(this.flags[t]=!0,this.echo=null,this.emit(t===4?"final":"seal",t)):(this.emit("tone",s.j),this.emit("tip",s.act==="echo"?"\u7559\u5F71\u5DF2\u5C31\u4F4D":s.name+"\u5DF2\u542F\u52A8"),this.emit("camp")),!0}press(e){if(this.wet&&e!=="dash"&&e!=="freeze")return o0(this,e);if(this.hanging){let t=this.rail,n=t.checks[t.next];return e==="shift"?(this.pole=1-this.pole,!0):e==="jump"&&n?Hr(n.t-t.t)>.135?this.fail("\u7B49\u4E24\u6761\u94FE\u9760\u8FD1\uFF0C\u518D\u8DF3\u8DC3"):this.pole===n.side?this.fail("\u540C\u8272\u4F1A\u5F39\u5F00\uFF0C\u5148\u5207\u6362\u5230\u5F02\u8272\u78C1\u6781"):(t.jump=1,t.next++,this.emit("jump"),!0):!1}if(this.rail){if(e==="dash")return this.rail.boost=.6,this.emit("boost"),!0;if(e==="jump"&&!this.rail.jump)return this.rail.jump=1,this.emit("jump"),!0;if(e!=="shift"||this.level!==2)return!1}if(e==="shift"){if(this.level===2)this.phase=1-this.phase,this.emit("tip",this.phase?"\u91D1\u6708":"\u84DD\u6708");else if(!this.magnet)this.magnet=3,this.emit("tip","\u94C3\u58F0\u5438\u5F15\u9644\u8FD1\u7684\u5149\u7075");else return!1;return this.emit("shift",!1),!0}if(e==="jump"&&(this.ground||this.grace>0||this.air<2))return this.air=this.ground||this.grace>0?1:this.air+1,this.grace=0,this.ground=!1,this.slam=!1,this.standing=null,this.vy=this.level===2&&this.i===4&&this.echo&&Hr(this.x-this.base.x+2.45)<1.5?11.4:8.4,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="freeze"&&!this.freezeCD){if(this.locked=null,this.lens&&this.parts[2]===2){if(!this.near(this.items[1],1.32))return this.fail("\u5148\u7AD9\u5230\u5317\u955C\u4E2D\u5FC3\uFF0C\u518D\u5B9A\u4F4F\u5F71\u5B50");this.locked=this.reflected}return this.freeze=this.locked?6:4,this.freezeCD=this.freeze+1.5,this.emit("tone",2),!0}if(e==="echo"||e==="e"){let t=this.action;if(e==="e"&&t?.kind==="ride"){let n=Ip(this.level,t.i);return t.d<0&&n.reverse(),this.rail={...t,t:t.d>0?0:1,lane:0,jump:0,boost:0,next:0,checks:n},this.hanging&&(this.pole=1,n[0].side=1,n[1].side=0),this.ground=!1,this.dash=0,this.emit("grind"),!0}return t?.kind==="task"?this.solve(e):this.fail(this.hint)}return!1}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}ride(e,t){let n=this.rail;n.t=vt(n.t+e*n.d*(n.boost?.29:.163),0,1),n.boost=Math.max(0,n.boost-e),this.hanging||(n.lane=vt(n.lane+t*e*n.d*4.6,-2,2)),n.jump=Math.max(0,n.jump-e*1.08);let i=n.checks[n.next];i&&(n.t-i.t)*n.d>=0&&(this.hanging?n.t=i.t-n.d*.015:(i.type==="jump"?$t(fa*n.jump)<.38:i.type==="phase"?i.side!==this.phase:n.lane*i.side<.48)?(n.t=vt(i.t-n.d*.235,.02,.98),n.boost=0,n.jump=0,this.hit=.45,this.emit("tip",i.type==="lane"?"\u79FB\u5230\u706F\u7B3C\u4E00\u4FA7\u518D\u8FC7\u6805\u680F":i.type==="jump"?"\u79BB\u6A2A\u6746\u4E00\u8F86\u96EA\u6A47\u65F6\u8D77\u8DF3":"\u7A7F\u95E8\u524D\u5207\u6362\u6708\u76F8")):(n.next++,this.emit("tone",n.next)));let s=bn(this.level,n.i,n.t),a=bn(this.level,n.i,n.t+.005*n.d);if(this.hanging){let l=n.next===1?1:-1;n.lane+=(l*1.35-n.lane)*(1-Math.exp(-e*7))}Object.assign(this,s),this.z+=n.lane*$t(fa*n.t),this.y+=1.95*$t(fa*n.jump);let o=Math.atan2(a.z-s.z,a.x-s.x);this.dir=[As(o),$t(o)],this.yaw+=Math.atan2($t(o-this.yaw),As(o-this.yaw))*(1-Math.exp(-e*6)),(n.t===0||n.t===1)&&(this.i=n.i+n.t,this.rail=null,this.ground=!0,this.yaw=n.d===1?0:fa,this.vy=0,this.speed=0,this.y=this.base.y+gn(this.level,this.i,this.x-this.base.x,0),this.resume(),this.emit("land"),this.emit("arrive",this.i))}step(e,t,n){this.clock+=e;for(let s of["freeze","freezeCD","dash","cool","impact","pulse","hit","magnet","grace"])this[s]=Math.max(0,this[s]-e);let i=this.env;if(this.freeze||(this.env+=e),this.wet)return l0(this,e,t,n);if(this.rail)this.ride(e,t);else{this.ground&&this.standing==="s0"&&this.level===1&&this.i===3&&(this.y+=1.48*($t(this.env*1.03)-$t(i*1.03))),this.ground&&this.standing==="p1"&&this.level===2&&this.i===4&&(this.x+=1.15*($t(this.env*.7)-$t(i*.7)));let s=Math.max(1,eu(t,n)),a=this.yaw,o=(-n*As(a)-t*$t(a))/s,l=(t*As(a)-n*$t(a))/s;this.speed=eu(o,l),this.speed>.025&&!this.dash&&(this.dir=[o/this.speed,l/this.speed]),this.dash&&([o,l]=this.dir),this.x+=o*e*(this.dash?15:5.6),this.z+=l*e*(this.dash?15:5.6);let c=this.terrain,h=this.ground;if(this.vy-=e*(this.level===2?10:22),this.y+=this.vy*e,this.ground=!1,c&&this.vy<=0&&this.y<=c.h+(h?.14:0)&&this.y>c.h-.48&&(this.ground=!0,this.air=0,this.y=c.h,this.vy=0,this.grace=.11,this.standing=c.key,c.i!==this.i&&(this.i=c.i,this.resume(),this.emit("arrive",c.i)),h||(this.emit(this.slam?"crash":"land"),this.slam&&this.solve("slam"),this.slam=!1),this.speed&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.3)),this.wet)return;if(this.y<this.base.y-5){this.reset(),this.hit=.36,this.emit("tip","\u56DE\u5230\u4E86"+this.location);return}}for(let s of[this.i,this.i-1])s>=0&&Co(this.level,s).forEach((a,o)=>{let l=s*3+o;!this.collected.has(l)&&Xl(this,a)<(this.magnet?4.5:1.25)&&Hr(a.y-this.y)<2.25&&(this.collected.add(l),this.emit("light"))})}};function c0(r,e,t){return r.wet||r.hanging?e==="shift"?r.pole?"\u7EA2\u6781":"\u84DD\u6781":r.hanging?e==="jump"?"\u6362\u94FE":t:{jump:"\u4E0A\u6D6E",slam:"\u4E0B\u6F5C",echo:"\u5BFB\u5B9D",e:r.cells.every(n=>n===1)?"\u4E92\u52A8":r.found?"\u78C1\u529B":"\u5F00\u7BB1"}[e]||t:e==="e"&&r.action?.kind==="ride"&&jr(r.level,r.action.i)?"\u60AC\u94FE":t}function h0(r){let e=r.level,t=r.i,n=r.base,i="#00bdda",s="#ffae38",a="#fff3cc",o="#112c43",l="#20465b",c='<svg style="font-size:1.18px;height:min(37vh,245px)" class="chart" viewBox="-19 -12.5 38 25">';function h(_,m,v,b,M=a){c+='<circle cx="'+_+'" cy="'+m+'" r="'+v+'" fill="'+b+'" stroke="'+M+'" stroke-width=".116"/>'}function u(_,m,v,b=a){c+='<text y="'+m+'" x="'+_+'" fill="'+b+'">'+v+"</text>"}function d(_,m,v,b,M){c+='<path d="M'+_+" "+m+" L"+v+" "+b+'" stroke="'+M+'" fill="none" stroke-width=".3"/>'}let p=r.wet,g=p?Ao(r):{x:r.x-n.x,z:r.z-n.z};if(p){c+='<rect x="-12" y="-10" width="24" height="20" rx="4" fill="'+l+'"/>';for(let[_,m]of jl.entries())d(m.x,m.z,m.end,m.z,a),h(m.end,m.z,.93,r.cells[_]===1?s:o),h(m.x+(m.end-m.x)*r.cells[_],m.z,.54,_?"#ff5265":i),u((m.x+m.end)/2,m.z-1.56,m.name+" \xB7 \u9AD8 "+m.y);for(let _ of[kn,lr])h(_.x,_.z,.63,s),u(_.x,_.z+1.96,_.name);u(-6,8,"\u73CA\u745A\u7901"),u(0,11.6,"\u5F53\u524D\u9AD8\u5EA6 "+g.y.toFixed(1)+"\u3000\xB7\u3000\u540C\u8272\u63A8\uFF0C\u5F02\u8272\u62C9",o)}else if(r.rail||Math.abs(g.x)>10){let _=r.rail?.i??(r.x<n.x?t-1:t);_=Math.max(0,Math.min(3,_));let m=bn(e,_,0),v;for(let M=0;M<=50;M++){let E=bn(e,_,M/50),C=[(E.x-m.x)*1.26-13.2,(E.z-m.z)*.86+(_%2?-4:4)];v&&d(...v,...C,l),v=C}let b=Ti(e,_)?Ro(_):r.rail?.checks?.map(M=>({...bn(e,_,M.t),phase:M.side,name:{lane:M.side*r.rail.d>0?"\u53F3":"\u5DE6",jump:"\u8DF3",phase:M.side?"\u91D1":"\u84DD",chain:M.side?"\u7EA2\u94FE":"\u84DD\u94FE"}[M.type]}))||[];for(let M of b){let E=(M.x-m.x)*1.26-13.2,C=(M.z-m.z)*.86+(_%2?-4:4);h(E,C,1.27,M.phase?s:i),u(E,C+.4,M.name||(M.phase?"\u91D1":"\u84DD"),l)}g.x=(r.x-m.x)*1.26-13.2,g.z=(r.z-m.z)*.86+(_%2?-4:4)}else{let _=Array.from({length:96},(v,b)=>{let M=b*Math.PI/48,E=Kl(e,t,M);return E*Math.cos(M)+","+E*Math.sin(M)});c+='<polygon points="'+_.join(" ")+'" fill="'+l+'"/>';let m=Zl(e,t);m&&(c+='<rect x="'+-m+'" y="-10" width="'+m*2+'" height="20" rx="1" fill="#71b9bc" opacity=".65"/>');for(let v of Wr(e,t,r.env))h(v.x-n.x,v.z-n.z,v.r*.82,o,v.phase==null?a:v.phase?s:i);for(let v of r.items){if(e===1&&t===2&&v.j&&!r.flags[t])continue;let b=v.x-n.x,M=v.z-n.z;h(b,M,1.18,v.phase==null?o:v.phase?s:i),u(b,M+.38,v.name.replace("\u5305\u88F9","").replace("\u53CC\u751F",""),v.phase==null?a:o)}for(let[v,b]of Co(e,t).entries())!r.collected.has(t*3+v)&&Math.abs(b.x-n.x)<11&&h(b.x-n.x,b.z-n.z,.25,s);t<4&&u(13,0,"\u5F80\u4E0B\u4E00\u7AD9 \u2192",o)}return h(g.x,g.z,.52,"#ea483d"),d(g.x,g.z,g.x+1.33*Math.cos(r.yaw),g.z+1.33*Math.sin(r.yaw),"#ea483d"),c+'</svg><div class="legend">\u7EA2\u70B9\u662F\u4F60\uFF0C\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3000\xB7\u3000'+r.hint+"</div>"}function Dp(r,e=.007){return r*e}function u0(r,e,t,n,i){return(-Math.PI/2+t-r-e+n*1.07)*(1-i)}function Np(r){let e=[r.x,r.z],t=!1,n=!1,i=!1;return{turn(s,a){Math.hypot(s,a)>.085&&(n=!0)},jump(){i=!0},prompt(s){let a=(o,l,c)=>({step:o,key:l,text:c});return r.flags[0]?r.i!==0&&!r.side&&!r.turn?null:r.turn?a(6,"","\u7B49\u4E24\u5CB8\u91CD\u5408\uFF0C\u91D1\u6865\u5C31\u4F1A\u51FA\u73B0"):r.side?a(7,"joystick",s?"\u5411\u53F3\u63A8\u6447\u6746\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F":"\u6309\u4F4F D\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F"):r.canFold?a(6,"shift",s?"\u70B9\u300C\u6298\u53E0\u300D\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765":"\u6309 Shift\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765"):a(6,"joystick","\u56DE\u5230\u62F1\u95E8\u65C1\u7684\u6728\u8DEF\u4E0A\uFF0C\u518D\u6298\u53E0\u4E16\u754C"):r.i!==0||r.climbing||r.swing||r.rail||r.terrain?.kind==="ridge"?a(4,"",r.hint):(Math.hypot(r.x-e[0],r.z-e[1])>.85&&(t=!0),t?n?i?r.action?.kind==="seal"?a(5,"e",s?"\u70B9\u300C\u4E92\u52A8\u300D\uFF0C\u5524\u9192\u62F1\u95E8":"\u6309 E\uFF0C\u5524\u9192\u62F1\u95E8"):a(4,"joystick",Math.abs(r.yaw)>.45?"\u53CC\u51FB\u753B\u9762\u56DE\u6B63\uFF0C\u6CBF\u6728\u8DEF\u9760\u8FD1\u62F1\u95E8":"\u6CBF\u6728\u8DEF\u9760\u8FD1\u53D1\u5149\u7684\u62F1\u95E8"):a(3,"jump",s?"\u70B9\u300C\u8DF3\u8DC3\u300D\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21":"\u6309\u7A7A\u683C\u8DF3\u8DC3\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21"):a(2,"look",s?"\u5728\u753B\u9762\u7A7A\u767D\u5904\u6ED1\u52A8\uFF0C\u770B\u770B\u56DB\u5468":"\u5728\u753B\u9762\u7A7A\u767D\u5904\u62D6\u52A8\uFF0C\u770B\u770B\u56DB\u5468"):a(1,"joystick",s?"\u5411\u4E0A\u63A8\u5DE6\u4FA7\u6447\u6746\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65":"\u6309\u4F4F W\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65"))}}}var tu="sc.foldfall.wildwood.2";function d0(r){let e=l=>l?tu+".chapter"+(l+1):tu,t=l=>{try{return JSON.parse(r.getItem(l))||{}}catch{return{}}},n=[0,1,2].map(l=>t(e(l))),i=t(tu+".journey"),s=i.active||0,a=Math.max(i.unlocked||0,n[1].flags?.[4]?2:n[0].flags?.[4]?1:0);s>a&&(s=0);function o(l,c){try{return r.setItem(l,JSON.stringify(c)),!0}catch{return!1}}return{get active(){return s},get unlocked(){return a},get next(){return s<2&&n[s].flags?.[4]?s+1:s},load(l=s){return n[l]},save(l,c){return s=l,n[l]=c,c.flags[4]&&(a=Math.max(a,Math.min(2,l+1))),o(e(l),c)&&o(tu+".journey",{active:s,unlocked:a})}}}function dv(r,e){let t=Math.round(r),n=Math.round(e);return t>0&&n>0?{width:Math.max(t,n),height:Math.min(t,n),turned:n>t}:null}function p0(r,e){let t,n,i=window.visualViewport;function s(){let o=window.innerWidth||document.documentElement.clientWidth,l=window.innerHeight||document.documentElement.clientHeight,c=i&&i.width>0&&i.height>0&&Math.abs(i.width-o)<2&&Math.abs(i.scale-1)<.01,h=dv(o,c?Math.min(l,i.height):l);if(!h||t&&h.width===t.width&&h.height===t.height&&h.turned===t.turned)return;let u=!t||h.width!==t.width||h.height!==t.height;t=h,r.style.setProperty("--stage-width",h.width+"px"),r.style.setProperty("--stage-height",h.height+"px"),r.classList.toggle("turned",h.turned),e(u)}function a(){s(),clearTimeout(n),n=setTimeout(s,350)}for(let o of["resize","orientationchange","pageshow","focus"])window.addEventListener(o,a);return i?.addEventListener("resize",a),document.addEventListener("visibilitychange",()=>{document.hidden||a()}),window.ResizeObserver&&new ResizeObserver(a).observe(document.documentElement),s(),{turned:()=>!!t?.turned,point:o=>t?.turned?[o.clientY,t.height-o.clientX]:[o.clientX,o.clientY]}}var{PI:Yt,cos:un,sin:dn,abs:ab,max:ob}=Math,f0=Yt*2,hi=541755,Jl=1208933,Qt=12654903,hr=7411505,xa=1713208,Fi=16772030,va=16758098,cr=16769697,Zn=13932614,Xr=14939647,Up=5711927,Op=11296312,pv=["Toys","Gingerbread","Tick Tock","North Post","Star Light","Atlas"],fv=[hr,hi,1261671,Jl,9181233,8538414],Fp;function m0(r){let{texture:e}=r,t=(u,d)=>{let p=e(8,8,(_,m,v)=>{_.fillStyle=d,_.fillRect(0,0,m,v)});p.ready=!1;let g=_=>new po().load("./assets/"+_+"/"+u+".webp",m=>{p.dispose(),p.image=m,p.needsUpdate=p.ready=!0},void 0,()=>{_==="lite"&&g("noel")});return g(r.lite?"lite":"noel"),p},n=t("valley","#183365"),i=t("shops","#ab6342");n.wrapS=Zi;let s=r.lite?512:1024,a=e(s,s,()=>{}),o=new Image;!Fp&&window.FontFace&&(Fp=new FontFace("NoelDisplay","url(./assets/noel/mountains-of-christmas-latin-700-normal.woff2)").load().then(u=>document.fonts.add(u)).catch(()=>null));let l=()=>{let u=a.image.getContext("2d");u.setTransform(s/1024,0,0,s/1024,0,0),u.clearRect(0,0,1024,1024),o.naturalWidth&&u.drawImage(o,0,0,1024,768),u.textAlign="center",u.textBaseline="middle";for(let d=0;d<6;d++){let p=512*(d%2),g=768+Math.floor(d/2)*85;u.fillStyle=d%2?"#0c4234":"#641428",u.fillRect(p,g,512,85),u.strokeStyle="#f7c56a",u.lineWidth=3,u.strokeRect(p+5,g+5,502,75),u.fillStyle="#ffedb6",u.font="bold 59px NoelDisplay,serif",u.fillText(pv[d],p+256,g+45,463)}a.needsUpdate=!0};l(),o.onload=l,o.src="./assets/noel/ornaments.webp",Fp?.then(l);let c=new qt({map:a,alphaTest:.42,side:Lt}),h=new qt({map:i,side:Lt});return{sky:n,enamel:c,glass:h}}function g0(r,e,t){let{group:n,batch:i,box:s,cyl:a,rock:o,orb:l,beam:c,glow:h,mesh:u,texture:d,metal:p,timber:g,slate:_,rand:m}=r,{dot:v,circle:b,ring:M,lightString:E}=t,C=d(128,128,O=>{let Z=O.createRadialGradient(64,64,0,64,64,62);for(let[W,j]of[[0,"#fff6b8"],[.21,"#ffba61ac"],[.54,"#ff932e42"],[1,"#e2531200"]])Z.addColorStop(W,j);O.fillStyle=Z,O.fillRect(0,0,128,128)}),P=new qt({map:C,transparent:!0,depthWrite:!1,blending:rr,side:Lt,opacity:.69});r.shared.add(C),r.shared.add(P);function z(O,Z,W,j,I,B){let L=new bt(new Pn(I,B),P);L.position.set(Z,W,j),L.rotation.x=-Yt/2,O.add(L)}function V(O,Z,W,j,I,B,L,f=0,x=0){let T=new Pn,S=T.attributes.uv;for(let y=0;y<4;y++){let w=.006+.988*S.getX(y),A=.006+.988*S.getY(y);f===1?S.setXY(y,(L%3+w)/3,1-(Math.floor(L/3)+1-A)/2):f===2?S.setXY(y,(L%2+w)/2,1-(768+85*(Math.floor(L/2)+1-A))/1024):S.setXY(y,(L%4+w)/4,1-(Math.floor(L/4)+1-A)/4)}u(O,T,16777215,Z,W,j,I,B,1,f===1?e.glass:e.enamel).rotation.y=x}function H(O,Z,W,j,I){let B=n(O,Z,W,j);B.scale.setScalar(I);for(let L of[-1,1])o(B,L*.19,.048,0,.253,.177,.114,Qt).rotation.z=L*.32,s(B,L*.126,-.224,0,.128,.488,.047,Qt).rotation.z=L*.33;v(B,0,0,.116,.099,va)}function Q(O,Z,W,j,I,B,L=22){for(let f=0;f<=L;f++){let x=f/L,T=B*dn(Yt*x),S=Z+I*(x-.5),y=W-T;o(O,S,y,j,I/L*.92,.135,.186,f%2?hi:Jl).rotation.z=-.27*un(x*Yt),v(O,S,y-.034,j+.124,f%4?.05:.088,f%4?cr:Qt,f%4!==0)}H(O,Z,W-B,j+.12,.93)}function G(O,Z,W,j,I,B){let L=n(O,Z,W,j);L.rotation.y=m(-.5,.5),L.scale.setScalar(I),s(L,0,.41,0,1,.82,.87,B),s(L,0,.81,0,1.05,.14,.93,B),s(L,0,.46,0,.14,.93,.953,Fi),s(L,0,.46,0,1.07,.93,.14,Zn,p),H(L,0,.99,.07,.76)}function U(O,Z,W){let j=n(O);j.scale.setScalar(Z/8),a(j,0,1.25,0,.18,.29,2.5,Up,8,g);for(let I=0;I<9;I++){let B=2.32-I*.237,L=1.4+.713*I;a(j,0,L+.46,0,.12,B*.95,1.84,I%2?1397833:801071,11);for(let f=0;f<11;f++){let x=n(j,0,L,0);x.rotation.y=f*f0/11+I*2.4;let T=B*m(.86,1.08);o(x,0,0,T*.64,.34*B,.42,T*.62,f%2?hi:2386005).rotation.x=.44,(f%3||!W)&&(o(x,0,.196,T*.68,.3*B,.29,T*.54,Xr).rotation.x=.42),W&&(v(x,0,-.27,T*1.11,f%3?.087:.153,[Qt,va,Fi,5881043][(I+f)%4],f%3!==0),f%3===0&&v(x,0,-.19,T*1.11+.078,.048,Fi))}}if(W){for(let B=0;B<160;B++){let L=B*.225,f=2.59-B*.0137;v(j,f*un(L),1+B*.039,f*dn(L),B%9?.048:.077,B%5?cr:16737608)}let I=n(j,0,8.18,0);I.rotation.y=-Yt/2;for(let B=0;B<8;B++){let L=B*Yt/4;o(I,.19*un(L),.19*dn(L),0,B%2?.31:.52,.14,.12,cr,!0).rotation.z=L}}}function ie(O,Z,W,j,I,B,L=1){let f=n(O,Z,W,j);f.rotation.y=I,f.scale.setScalar(L);let x=fv[B],T=5383989;s(f,0,.06,0,4.48,.39,3.35,5398906,_),s(f,0,2.35,0,4.18,4.36,2.91,x,g);for(let S of[-1,1]){s(f,2.08*S,2.44,1.48,.23,4.63,.32,T,g);for(let y of[.32,3.24,4.5])s(f,2.08*S,y,1.48,.33,.19,.46,Zn,p);V(f,2.11*S,1.81,0,2.81,3.02,B,1,Yt/2*S),s(f,1.15*S,5.42,0,3.37,.28,3.91,T,g).rotation.z=-S*.767,s(f,1.15*S,5.62,0,3.54,.23,4.12,Xr).rotation.z=-S*.767;for(let y=0;y<11;y++)v(f,S*y*.224,6.48-.213*y,2.01,.069,y%4?cr:Qt),y%2&&a(f,S*y*.224,6.33-.213*y,1.93,.058,.004,m(.17,.48),12577535,5);for(let y of[-1,1])s(f,1.44*S,3.92,1.49,.69,.82,.064,16756044,!0),s(f,1.44*S+y*.21,3.92,1.55,.055,.86,.063,T),s(f,1.44*S,3.92,1.55,.74,.053,.064,T)}for(let S=0;S<11;S++)s(f,0,4.57+S*.178,0,4.18-S*.39,.184,2.91,x,g);V(f,0,1.74,1.51,3.99,3.04,B,1);for(let S of[-1,1])s(f,S*1.97,1.84,1.61,.092,3,.11,Zn,p),s(f,S*1.06,1.84,1.56,.056,2.77,.076,T);V(f,0,3.5,1.71,3.59,.58,B,2);for(let S=-7;S<=7;S++)s(f,S*.296,3.06,1.85,.298,.091,.97,S%2?Fi:x).rotation.x=.31,s(f,S*.296,2.845,2.29,.298,.19,.08,S%2?Fi:x);Q(f,0,4.56,1.8,4.08,.39,19),a(f,0,5.31,1.48,.72,.72,.19,T,20).rotation.x=Yt/2,M(f,0,5.31,1.58,.695,.049,va,!0),V(f,0,5.31,1.61,1.16,1.16,B),s(f,-1.53,5.75,-.46,.48,1.98,.65,T,g),s(f,-1.53,6.77,-.46,.63,.15,.75,Xr),s(f,0,.32,1.68,4.47,.118,.4,Xr);for(let S of[-1,1])G(f,1.64*S,.31,2.13,.55,S<0?hi:Qt)}function q(O,Z,W,j,I,B){let L=n(O,Z,W,j);L.scale.setScalar(I),L.rotation.y=-Yt/2+m(-.55,.55);let f=11955776;l(L,0,.55,0,.42,.49,.42,B),l(L,0,1.12,0,.48,.435,.44,f),l(L,0,1,.37,.235,.148,.148,16762756),v(L,0,1.055,.522,.076,xa,!1);for(let x of[-1,1])l(L,x*.334,1.407,0,.164,.16,.107,f),v(L,x*.176,1.154,.399,.056,xa,!1),o(L,x*.409,.605,.11,.134,.277,.128,f).rotation.z=x*.63,o(L,x*.216,.18,.235,.213,.19,.274,Up);a(L,0,.805,0,.427,.43,.14,Fi,14),a(L,0,1.59,0,.017,.363,.45,B,12).rotation.z=-.37,v(L,.091,1.81,0,.117,Xr,!1)}function ne(O,Z,W){for(let x of[-1,1]){s(Z,14,5.44-.35,x*.82,1.44,.43,37,hi,p),s(Z,14+x*.84,5.44-.04,0,.14,.14,39,Zn,p);for(let T of[-16,-9,9,16])s(Z,14+x*.64,-1,T,.65,14,.85,Up,g),s(Z,14+x*.64,4.87,T,.93,1.56,1.12,Qt)}for(let x=-23;x<=23;x++)s(Z,14,5.44-.11,x*.8,2.37,.13,.3,Op,g);let B=n(Z,14-1.17,5.44-.5,0);B.rotation.y=-Yt/2,s(B,0,-.21,0,38,.66,.24,hr,g);for(let x of[-2,-1,0,1,2])Q(B,x*7,0,.2,6.9,.92,22),V(B,7*x,-1.35,.34,1.07,1.07,x%2?6:7);let L=n(O,14,5.44+.01,-2);for(let x=0;x<4;x++){let T=n(L,0,0,-x*3.27);if(s(T,0,.53,0,1.61,.36,3.17,hr),x){s(T,0,1.42,0,1.48,1.56,2.97,x%2?hi:Qt),s(T,0,2.27,0,1.77,.23,3.18,Xr);for(let S of[-.94,0,.94])s(T,0,1.57,S,1.55,.67,.69,va,!0),s(T,0,1.57,S,1.59,.75,.044,Op),v(T,-.78,2.07,S,.074,Fi)}else{a(T,0,1.19,.24,.63,.63,2.55,608586,16,p).rotation.x=Yt/2;for(let S of[-.37,.5,1.46])a(T,0,1.19,S,.67,.67,.109,Zn,16,p).rotation.x=Yt/2;s(T,0,1.61,-1.04,1.49,2,1.18,Qt),s(T,0,1.92,-1.04,1.55,.76,.83,cr,!0),s(T,0,2.66,-1.04,1.79,.21,1.49,hi),a(T,0,2.11,.97,.32,.194,1.02,xa,10),a(T,0,2.61,.97,.36,.37,.131,Zn,10,p),v(T,0,1.23,1.62,.273,cr)}for(let S of[-1,1])for(let y of[-1,1])a(T,S*.743,.362,y,.376,.376,.193,xa,10).rotation.z=Yt/2,a(T,S*.84,.362,y,.24,.24,.109,Qt,10).rotation.z=Yt/2,v(T,S*.9,.362,y,.122,Zn)}i(L),h(L,0,1.2,1.66,3.8);let f=[];for(let x=0;x<(r.lite?4:7);x++){let T=new gs(new Ur({map:C,color:12316671,transparent:!0,depthWrite:!1,opacity:.55}));L.add(T),f.push(T)}W.push(x=>{L.position.z=(x.env*3.86+16)%51-20,f.forEach((T,S)=>{let y=(S/f.length+x.env*.49)%1;T.position.set(.2*dn(y*8),2.78+y*3.5,.94-y*6),T.scale.setScalar(.81+y*3.3),T.material.opacity=.84*(1-y)})})}function ee(O,Z,W){let j=n(O,12.75,4.08,3.29),I=n(j);j.rotation.y=-1.87;for(let T of[-1,1])c(Z,[12.75,4.08,3.29],[14.1,-6,5.87+T*4.4],.32,hr);for(let T of[1.14,1.49,5.28,5.61])M(I,0,0,0,T,.096,T>5?Zn:Qt,p);V(I,0,0,.18,2.32,2.32,6);for(let T=0;T<12;T++){let S=T*Yt/6;c(I,[0,0,0],[5.4*dn(S),5.4*un(S),0],.064,Fi);for(let y=0;y<8;y++)v(I,5.46*dn(S+y*.06545),5.46*un(S+y*.06545),.094,.09,y%3?cr:Qt)}i(I);let B=n(j);for(let T=0;T<12;T++){let S=T*Yt/6,y=n(B,5.4*dn(S),5.4*un(S),.24);a(y,0,-.48,0,.59,.42,.61,T%2?Qt:Jl,8),a(y,0,0,0,.4,.4,.6,va,8,!0),a(y,0,.35,0,.017,.61,.37,Xr,8)}i(B);let L=B.children.map(T=>{let S=T.geometry.attributes.position,y=S.array.slice(),w=new Uint8Array(S.count);for(let A=0;A<S.count;A++)w[A]=(12+Math.round(Math.atan2(y[A*3],y[A*3+1])*6/Yt))%12;return S.setUsage(np),{v:S,home:y,slot:w}}),f=new Float32Array(12),x=new Float32Array(12);W.push(T=>{let S=.14*T.env;if(I.rotation.z=S,!!j.visible){for(let y=0;y<12;y++){let w=y*Yt/6;f[y]=5.4*(dn(w-S)-dn(w)),x[y]=5.4*(un(w-S)-un(w))}for(let{v:y,home:w,slot:A}of L){for(let R=0;R<y.count;R++)y.setXY(R,w[R*3]+f[A[R]],w[R*3+1]+x[A[R]]);y.needsUpdate=!0}}})}function me(O,Z){U(O,8.98,!0);for(let W=0;W<18;W++){let j=W*f0/18,I=2.67+m(-.22,.32);G(O,I*un(j),.12,I*dn(j),m(.45,.92),[Qt,Jl,Op,hr][W%4])}for(let W=0;W<5;W++){let j=W*2.4,I=2.51-W*.36,B=n(O,I*dn(j),1.46+1.37*W,I*un(j));B.rotation.y=j,V(B,0,0,.22,.72,.72,[8,11,4,6,2][W])}}function le(O,Z,W,j,I,B){let L=n(O,Z,W,j);L.rotation.y=B,L.scale.setScalar(I),o(L,0,-.14,0,.68,.31,.55,10991305),o(L,0,.04,0,.78,.26,.62,Xr);for(let f=0;f<(r.lite?8:13);f++){let x=f*2.39,T=m(.27,.57),S=m(.18,.38),y=o(L,T*dn(x),.25+S*.47,T*un(x),.116,S,.19,f%2?hi:2650964);y.rotation.order="YXZ",y.rotation.y=x,y.rotation.x=.9}for(let f=0;f<5;f++){let x=f*2.39;v(L,.39*dn(x),.5+.14*un(f),.39*un(x),f%2?.086:.116,f%2?cr:13835313,f%2===1)}if(B%3===0){for(let f=0;f<7;f++){let x=f*.897,T=o(L,dn(x)*.22,.595,un(x)*.22,.154,.116,.33,f%2?Qt:15086401);T.rotation.y=x}v(L,0,.688,0,.1,va)}}function Oe(O,Z,W){let j=n(O);for(let I of[-1,1]){for(let f=0;f<6;f++){let x=-7.35-.43*f,T=(2.32+.34*f+(W===1||W===2||W===3?1.24:0))*I,S=gn(1,W,x,T)??-.06;o(j,x,S-.37,T,.83,.68,.88,6316921,_),o(j,x,S+.08,T,.81,.39,.85,Xr),le(j,x,S+.19,T,m(.72,1.18),f+W)}let B=-8.94,L=(W===1?4.39:W===2?5.01:W===3?3.85:2.83)*I;a(j,B,.96,L,.107,.157,2.61,hr,10);for(let f=0;f<8;f++)a(j,B,.24*f,L,.149,.149,.085,Fi,10);a(j,B,2.06,L,.26,.23,.16,Zn,8,p),a(j,B,2.35,L,.204,.22,.48,cr,6,!0),a(j,B,2.71,L,.028,.33,.35,hi,6),v(j,B,2.96,L,.097,Zn),h(O,B,2.33,L,2.43);for(let f=0;f<8;f++){let x=-5.42+.94*f,T=I*(5.98+.24*un(f)),S=gn(1,W,x,T);S!==null&&le(j,x,S,T,m(.54,.9),f+1)}if(W===0||W===4)for(let f=0;f<5;f++){let x=-7.16+f*.95,T=I*(1.84+.2*dn(f)),S=gn(1,W,x,T);S!==null&&le(j,x,S,T,m(.45,.74),3*f)}for(let f=0;f<4;f++){let x=5.63+f*.62,T=I*(4.82-.43*f),S=gn(1,W,x,T);S!==null&&le(j,x,S,T,.66,f)}}i(j)}function ce(O,Z,W,j){Oe(O,Z,W);let I=xn(1,W),B=[[[-1.1,-8.56,.28,3,1.16],[1.8,8.41,-2.86,1,1.14],[7.81,5.9,-2.17,0,.99],[7.91,-5.3,-1.06,4,1]],[[-.33,8.95,-2.8,2,1.14],[-1.64,-8.64,.3,4,1.05],[9,-4.34,-1.28,5,.92]],[[-5.81,-8.97,.18,5,.99],[6.94,6.67,-2.47,1,1.2],[7.12,-6.55,-.97,0,1.15]],[[-2.52,8.44,-3,0,1.12],[1.53,-8.7,-.1,2,1.17],[8.67,6,-2.2,3,.97]],[[.9,8.79,-2.98,4,1.2],[-1.41,-8.72,.33,1,.99],[7.4,6.64,-2.37,5,1.1],[7.39,-6.48,-.9,0,1]]],L=[];for(let[x,T,S,y,w]of B[W]){let A=n(O);ie(A,x,.24,T,S,y,w),i(A),L.push({shops:A,x,z:T,r:w});let R=x+dn(S)*w*2.61,Y=T+un(S)*w*2.61,k=gn(1,W,R,Y);k!==null&&z(O,R,k+.12,Y,5.6,5.6)}j.push(x=>{let T=r.camera.position,S=T.x-x.x,y=T.z-x.z,w=S*S+y*y;for(let{shops:A,x:R,z:Y,r:k}of L){let J=I.x+R-x.x,fe=I.z+Y-x.z,Le=Math.min(1,Math.max(0,(S*J+y*fe)/(w||1)));A.visible=Le===0||Math.hypot(J-Le*S,fe-Le*y)>2.49*k||x.y+Le*(T.y-x.y)>I.y+6.8*k}});let f=n(O);for(let x of[-1,1]){let T=n(f,-5.54,.09,4.32*x);if(T.rotation.y=x>0?-2.51:-.75,W===0||W===4){for(let A=0;A<4;A++)G(T,A*.49-.73,.04,0,.45+A%3*.19,[hr,Jl,Zn,Qt][A]);q(T,0,.34,.51,.66,x===1?Qt:hi)}let S=gn(1,W,-6.24,3.16*x);z(O,-6.24,(S??0)+.103,3.16*x,3.8,3.8);let y=n(f,-6.24,.14,3.16*x);if(y.rotation.y=-1.57,W===2)continue;V(y,0,1.98,.147,.72,.72,[[7,2],[2,7],[6,6],[10,8],[11,4]][W][x===1?0:1]);for(let A=0;A<13;A++)o(y,.086*dn(A),.38+.116*A,.086*un(A),.073,.087,.075,A%2?Qt:Fi);let w=n(f,5.86,.21,x*4.46);w.rotation.y=-Yt/2,W!==1&&q(w,0,0,.15,.89,x===1?hr:hi)}if(i(f),W===0&&ne(O,Z,j),W===2&&ee(O,Z,j),W===1||W===4){let x=n(Z,W===1?7.25:5.97,0,0);x.rotation.y=-Yt/2;for(let T of[-1,1]){a(x,4.58*T,3.17,0,.134,.212,6.32,hr,10);for(let S=0;S<8;S++)a(x,4.58*T,.67+S*.72,0,.204,.219,.23,Fi,10)}Q(x,0,6.41,0,9.21,1.33,48);for(let T=-3;T<=3;T++){let S=5.13+.138*T*T;c(x,[T*1.16,S,0],[T*1.16,S-.53,0],.013,Zn),V(x,T*1.16,S-.64,.12,T?.69:1.12,T?.69:1.12,T%2?6:2)}}if(W===3)for(let x of[-1,1]){let T=n(O);c(Z,[-18,9,12*x],[18,9,12*x],.059,xa),a(T,0,.67,0,1.06,.87,1.49,Qt,8),a(T,0,1.65,0,.8,.97,.86,cr,8,!0),a(T,0,2.28,0,.42,1.1,.52,hi,8),a(T,0,3,0,.069,.069,1.64,xa,8);for(let S=0;S<8;S++)s(T,.94*un(S*Yt/4),1.61,.94*dn(S*Yt/4),.062,1.04,.064,Zn);i(T),j.push(S=>T.position.set(x*((S.env*2+15)%36-18),5.26,x*12))}if(W===4){let x=n(O);for(let T=0;T<3;T++){let S=T*.411,y=n(x,3.38*un(S),.28,3.38*dn(S));y.rotation.y=-S,s(y,0,.18,0,.55,.25,1.23,[Qt,hi,Qt][T]),s(y,0,.5,0,.48,.56,1,va,!0),s(y,0,.83,0,.64,.12,1.16,hr);for(let w of[-1,1])for(let A of[-1,1])v(y,.27*w,.04,.42*A,.138,xa,!1)}i(x);for(let T of[3.14,3.62])b(Z,0,.183,0,T,.039,Zn,p);j.push(T=>x.rotation.y=T.env*.73)}}return{build:ce,decorateTree:me}}var{PI:Kt,sin:Zt,cos:Sn,abs:nu,sqrt:mv,hypot:gv}=Math,qr=2*Kt,Kn=8934730,Yr=5649985,xv=2437962,Bp=11198197,Jn=15333631,Xt=13736018,Gt=16768921;var Io=2118738,x0=12005184,Zr=4538723,iu=7559066,wi=7334143,Lo=16496845;function v0(r,e){let{group:t,batch:n,mesh:i,box:s,cyl:a,rock:o,orb:l,beam:c,glow:h,texture:u,rand:d,timber:p,metal:g,slate:_}=e,m=r===1,v=(ce,O,Z,W,j,I,B,L=!1)=>i(ce,new qn(j,I,e.lite?4:5,e.lite?22:36),B,O,Z,W,1,1,1,L);function b(...ce){let O=v(...ce);return O.rotation.x=Kt/2,O}let M=e.lite?new Fr(1):new Ji(1,0),E=(ce,O,Z,W,j,I,B=!0)=>i(ce,M,I,O,Z,W,j,j,j,B),C=(ce,O,Z,W,j,I,B,L=!1)=>i(ce,new qn(j,I,5,24,Kt),B,O,Z,W,1,1,1,L),P=e.lite?512:1024,z=u(P,P,(ce,O,Z)=>{ce.scale(P/1024,P/1024),O=Z=1024;let W=m?"#d2e0ef":"#514c76";ce.fillStyle=W,ce.fillRect(0,0,O,Z);function j(I,B,L,f){let x=ce.createRadialGradient(I,B,0,I,B,L);x.addColorStop(0,f),x.addColorStop(1,f.slice(0,7)+"00"),ce.fillStyle=x,ce.fillRect(I-L,B-L,L*2,L*2)}for(let I=0;I<1040;I+=24)for(let B=-32;B<1030;B+=46){let L=B+(I%48?23:0);ce.fillStyle=m?"rgba(88,111,151,.24)":"rgba(20,14,62,.64)",ce.fillRect(L,I,45,23),ce.fillStyle="hsla("+(m?219:254)+",25%,"+d(50,90)+"%,.45)",ce.fillRect(L+1,I+1,43,20),ce.fillStyle="#fff3",ce.fillRect(L+2,I+1,41,1)}for(let I=0;I<660;I++){let B=d(0,O),L=d(0,Z);j(B,L,d(22,115),m?I%3?"#f9ffffdc":"#b4d4f9bc":I%2?"#2d255880":"#969ede64")}for(let I=0;I<(e.lite?12e3:46e3);I++)ce.fillStyle=I%2?"#4d567423":"#ffffff45",ce.fillRect(d(0,O),d(0,Z),d(.6,2.1),d(.6,2.1));if(m){for(let I=-17;I<=17;I++){let B=512+I*13.8;for(let L=-4;L<=4;L++){let f=512+L*22+9*Zt(I*.28),x=B+d(-1,1),T=f+d(-1,1);ce.globalAlpha=(1-Math.pow(Math.abs(L)/5,2))*.91,ce.fillStyle="#778096",ce.fillRect(x,T,13.3,21.5),ce.fillStyle=["#93a5b7","#a6b2c5","#b6c0cf"][Math.floor(d(0,3))],ce.fillRect(x+.7,T+.7,11.9,19.6)}}ce.globalAlpha=1}if(!m){ce.translate(O/2,Z/2);for(let I of[95,111,185,190,280,292,330,340])ce.strokeStyle="#ffd89c96",ce.lineWidth=I%2?2:1,ce.beginPath(),ce.arc(0,0,I,0,qr),ce.stroke();for(let I=0;I<48;I++)ce.rotate(qr/48),ce.fillStyle=I%4?"#c8996c":"#fff3c8",ce.fillRect(-1,294,2,I%4?11:31),I%4===0&&(ce.beginPath(),ce.moveTo(0,96),ce.quadraticCurveTo(67,178,0,278),ce.quadraticCurveTo(-67,178,0,96),ce.stroke())}}),V=new vi({map:z,bumpMap:e.lite?null:z,bumpScale:.023,roughness:m?.86:.34,metalness:m?.01:.22,side:Lt});e.shared.add(z),e.shared.add(V);function H(ce,O,Z){let W=new Pn(26,26,e.lite?56:96,e.lite?56:96);W.rotateX(-Kt/2);let j=W.attributes.position,I=[],B=Zl(r,Z);for(let f=0;f<j.count;f++){let x=j.getX(f),T=j.getZ(f);j.setY(f,gn(r,Z,x,T)??-.08)}for(let f=0;f<W.index.count;f+=3){let x=W.index.getX(f),T=W.index.getX(f+1),S=W.index.getX(f+2),y=(j.getX(x)+j.getX(T)+j.getX(S))/3,w=(j.getZ(x)+j.getZ(T)+j.getZ(S))/3;gn(r,Z,y,w)!=null&&I.push(x,T,S)}W.setIndex(I),W.computeVertexNormals();let L=new bt(W,V);L.receiveShadow=!0,ce.add(L);for(let f=0;f<76;f++){let x=qr*f/76,T=Kl(r,Z,x),S=T*Sn(x),y=T*Zt(x);if(nu(S)<B||nu(y)<2.78&&(!m||S>0&&Z<4))continue;let w=gn(r,Z,S*.96,y*.96)??0;o(O,S,w-1.85,y,d(.84,1.55),d(1.65,2.25),1.45,m?5859462:Zr,_),m?(o(O,S,w-.16,y,1.04,d(.29,.53),1.02,Jn),f%2&&a(O,S*1.05,w-1.4,y*1.05,.21,.01,d(1.5,3.25),Bp,6)):(a(O,S,w-1.45,y,.79,.22,2.88,iu,5),f%3===0&&o(O,S,w+.32,y,.23,d(.48,1.56),.28,wi,!0))}if(B)for(let f of[-1,1])for(let x=-8;x<=8;x++){let T=f*(B+.55);gn(r,Z,T,x)!=null&&(s(O,T,-1.87,x,1.1,3.65,1.02,Zr,_),m?o(O,T,-.15,x,.72,.26,.68,Jn):s(O,T,-.11,x,1.14,.14,1.03,Xt,g))}if(m&&(Z===1||Z===3))for(let f=-17;f<=17;f++){let x=f*.4;if(!(B&&nu(x)<B+.1))for(let T of[-1,1]){let S=T*.65+.26*Zt(x*.8),y=gn(r,Z,x,S);y!=null&&(s(O,x,y-.022,S,.399,.16,1.3,f%4===0?13211499:9856850,p).rotation.set(-.118*Zt(.68*x+Z)*Sn(S*.72),0,.11*Sn(.68*x+Z)*Zt(S*.72)),E(O,x,y+.036,S+T*.52,.043,Xt,!1))}}}function Q(ce,O,Z,W,j){let I=B=>O.map((L,f)=>L+(Z[f]-L)*B-(f===1?W*4*B*(1-B):0));for(let B=0;B<j;B++){let L=I(B/j),f=I((B+1)/j);c(ce,L,f,.018,Yr),E(ce,L[0],L[1]-.07,L[2],B%4?.062:.105,B%4?Gt:B%8?16737870:10351838)}}function G(ce,O,Z,W,j=0,I=!1){let B=t(ce,O,j,Z);B.scale.setScalar(W/6),B.rotation.y=d(0,qr),a(B,0,1.46,0,.11,.24,2.93,Kn,7,p);for(let L=0;L<6;L++){let f=1.66-.237*L,x=1.68+L*.76;for(let T=0;T<(e.lite?5:7);T++){let S=t(B,0,x,0);S.rotation.y=T*qr/(e.lite?5:7)+L*2.4;let y=d(.89,1.13);o(S,f*.52,-.26,f*.08,.7*f*y,.46,.34*f,L%2?1593426:867652).rotation.z=-.48,o(S,f*.55,-.06,f*.08,.61*f*y,.34,.3*f,Jn).rotation.z=-.46,(I||T%3===0)&&E(S,f*y,-.56,0,I?.108:.052,[x0,Gt,16755522,Gt][(T+L)%4])}}a(B,0,5.85,0,.01,.53,1.24,Jn,8)}function U(ce,O,Z,W,j=2.52){let I=t(ce,O,Z,W);a(I,0,j*.5,0,.045,.075,j,xv,7),a(I,0,.26,0,.09,.18,.52,Xt,8,g);for(let B of[j-.05,j+.52])a(I,0,B,0,.24,.26,.08,Xt,6,g);a(I,0,j+.22,0,.205,.18,.49,Gt,6,!0),a(I,0,j+.71,0,.025,.36,.4,m?Io:iu,6),E(I,0,j+.94,0,.071,Gt)}function ie(ce,O,Z,W,j,I,B){let L=t(ce,O,Z,W);L.scale.setScalar(j),L.rotation.y=B;let f=[9519671,4354168,11958348,7877961,5533790][I%5];s(L,0,1.82,0,3.44,3.8,2.91,f,p),s(L,0,.14,0,3.65,.39,3.08,Zr,_);let x=new Ki;x.moveTo(-1.74,3.57),x.lineTo(0,5.55),x.lineTo(1.74,3.57),i(L,new Or(x,{depth:2.92,bevelEnabled:!1}),f,0,0,-1.46,1,1,1);for(let T of[-1,1]){for(let S of[-1,1])s(L,1.64*T,1.93,1.47*S,.15,3.9,.16,Yr,p);for(let S of[0,.19])s(L,T*1.08,4.43+S,0,3.23,.23,3.68,S?Jn:Yr,S?!1:p).rotation.z=-T*.835;s(L,T*1.05,4.45,1.8,3.15,.11,.17,Kn,p).rotation.z=-T*.835;for(let S=0;S<11;S++){let y=5.57-S*.21;E(L,T*S*.19,y,1.87,.06,S%4?Gt:16737331),S%2&&a(L,T*S*.19,y-.23,1.79,.06,.004,d(.15,.57),Bp,5)}for(let S of[0,1]){let y=1.15+S*1.67,w=T*1.02;s(L,w,y,1.48,.88,1.21,.09,Yr,p),s(L,w,y,1.54,.69,1.03,.045,S?16758618:16769944,!0),s(L,w,y,1.58,.052,1.04,.05,Kn),s(L,w,y,1.58,.73,.062,.05,Kn),s(L,w,y-.54,1.62,1,.11,.26,Jn),s(L,T*1.735,y,.21,.044,1.04,.72,Gt,!0),s(L,T*1.78,y,.21,.055,.072,.78,Kn)}}for(let T of[1.96,3.64])s(L,0,T,1.51,3.65,.14,.18,Yr,p);s(L,0,.98,1.51,.97,1.9,.19,Io,p),v(L,0,1.38,1.66,.29,.066,2589019),E(L,0,1.09,1.73,.095,x0),a(L,.92,5.12,-.57,.28,.28,1.75,8471365,4,_),s(L,.92,6.01,-.57,.62,.14,.62,Jn),v(L,0,4.24,1.51,.38,.082,Xt,g),a(L,0,4.24,1.5,.32,.32,.07,Gt,16,!0).rotation.x=Kt/2,I%2&&Q(L,[-1.8,2.37,1.78],[1.8,2.37,1.78],.42,15)}function q(ce,O,Z,W,j,I,B){let L=t(ce,O,Z,W);L.rotation.y=I,L.scale.setScalar(j),s(L,0,3,0,2.67,6,2.67,9527632,_);for(let f=0;f<4;f++){let x=t(L);x.rotation.y=f*Kt/2,s(x,-1.31,4.63,1.31,.23,9.26,.23,Yr,p);for(let T of[1.2,3.7,6,8.86])s(x,0,T,1.32,3.26,.24,.47,Kn,p),s(x,0,T+.15,1.32,3.32,.1,.53,Jn);C(x,0,7.33,1.33,1.17,.155,Kn);for(let T of[-1,1])s(x,T*.57,2.59,1.36,.39,1.34,.08,Gt,!0);if(B){a(x,0,4.92,1.37,.91,.91,.11,Gt,32,!0).rotation.x=Kt/2,v(x,0,4.92,1.49,.97,.086,Xt,g);for(let T=0;T<12;T++){let S=T*Kt/6;s(x,.77*Zt(S),4.92+.77*Sn(S),1.475,.065,.19,.052,Yr).rotation.z=-S}for(let T of[-.76,1.2])c(x,[0,4.92,1.52],[.59*Zt(T),4.92+.59*Sn(T),1.52],.05,Yr)}}for(let[f,x,T,S,y]of[[9.68,1.43,2.86,1.48,Io],[10,1.28,2.66,1.32,Jn],[11.7,.12,1.43,3.31,Io],[12.47,.03,.93,2.29,Jn]])a(L,0,f,0,x,T,S,y,4).rotation.y=Kt/4;a(L,0,13.97,0,.03,.067,1.42,Xt,8),E(L,0,14.57,0,.16,Gt),a(L,0,7.37,0,.36,.85,1.42,Xt,18,g),b(L,0,6.7,0,.85,.105,Gt,!0),E(L,0,6.4,0,.19,Xt)}function ne(ce,O,Z,W,j,I){let B=t(ce,O,Z,W);B.scale.setScalar(j);for(let L of[.15,.55,5.65,5.9])a(B,0,L,0,L>5?2.9:3.14,3.02,.32,L===.55||L===5.65?Xt:Zr,16,L===.55?g:_);for(let L=0;L<8;L++){let f=qr*L/8,x=t(B);x.rotation.y=f,a(x,0,3.12,2.49,.148,.25,5,12631511,10,_);for(let S of[1,5.3])a(x,0,S,2.49,.32,.33,.18,Xt,10,g);let T=t(x,0,0,0);T.rotation.y=Kt/8,C(T,0,4.36,2.3,.95,.115,16768162),C(T,0,4.36,2.3,.8,.024,Gt,!0),I||s(T,0,3.1,2.27,1.48,3,.05,L%2?Lo:wi,!0)}i(B,new Br(1,20,9,0,qr,0,Kt/2),4872333,0,6,0,2.97,3.95,2.97);for(let L=0;L<6;L++)C(B,0,6,0,3,.047,Xt,g).scale.set(1,1.33,1),B.children.at(-1).rotation.y=L*Kt/6;a(B,0,10.57,0,.01,.23,2.2,Xt,8,g),v(B,0,11.42,0,.66,.071,Gt,!0).rotation.y=-Kt/2,E(B,0,11.42,0,.27,wi)}function ee(ce,O,Z,W,j){let I=t(ce,O,Z,W);I.scale.setScalar(j);for(let B=0;B<7;B++){let L=t(I);L.rotation.y=B*qr/7,o(L,0,.19,.31,.155,.18,.47,B%2?16553403:13148661).rotation.x=-.55}E(I,0,.25,0,.19,Gt)}function me(ce,O,Z,W){let j=t(ce,O,.21,Z);j.scale.setScalar(W);for(let I=0;I<7;I++){let B=I*2.4,L=[.4*Zt(B),1.45,.4*Sn(B)],f=[1.72*Zt(B),2.65+Zt(I),1.72*Sn(B)];c(j,[0,0,0],L,.14,7357553),c(j,L,f,.074,10048885);for(let x=0;x<5;x++)o(j,f[0]+d(-.62,.62),f[1]+d(-.4,.4),f[2]+d(-.52,.52),.75,.48,.67,[16761277,13143504,15304879,15311831][(x+I)%4]);c(j,f,[f[0],f[1]-1.28,f[2]],.014,Xt),E(j,f[0],f[1]-1.28,f[2],.082,Gt)}}let le=m?g0(e,e.art,{dot:E,circle:b,ring:v,lightString:Q}):null;function Oe(ce,O,Z){let W=xn(r,Z),j=[];H(ce,O,Z),m&&le.build(ce,O,Z,j);for(let I of[-1,1]){let B=I>0?Kt:0;for(let L=0;L<(m?3:9);L++){let f=d(-16,16),x=I*d(17,32),T=d(6,21);m?(a(O,f,T/2-10,x,.08,d(5,10),T,L%2?4674433:6454688,6),a(O,f,T*.87-9.64,x,.01,2.55,T*.29,Jn,6)):(o(O,f,T-12,x,2.1,5,2.1,Zr),b(O,f,T-11,x,2.63,.049,Lo,!0),c(O,[f,T-10,x],[f,T-27,x],.064,wi))}if(m){for(let f=0;f<4;f++){if(e.lite&&(f===0||f===3))continue;let x=f*5-6.5+d(-.42,.42),T=I*(f%2===Z%2?13:16.2),S=f%2===Z%2?1.7:3.4;s(O,x,S-3.1,T,5.2,6.22,4.5,Zr,_),s(O,x,S,T,5.3,.23,4.59,Jn),f===2&&Z===1||f===3&&I<0&&Z===3?q(O,x,S,T,1.11,B,!0):ie(O,x,S,T,d(.78,1.13),f+Z+(I+1),B+d(-.21,.21))}let L=Z===2?9.22:4.54;G(O,-L,I*7.64,d(4.5,6),0,!0),Z!==1&&G(O,L,I*8.47,d(4,6.5)),Z!==2&&Q(O,[-L,4.2,I*6.66],[L,4.21,I*6.66],.94,25);for(let f of[-1,1]){(Z!==2||f>0)&&(U(O,6.24*f,.14,3.16*I),h(ce,6.24*f,2.87,3.16*I,2.85));for(let x=0;x<5;x++){let T=(5.2+.64*x)*f,S=I*(5.7-x*.42);s(O,T,.62,S,.14,1.04,.14,Kn,p),E(O,T,1.18,S,.105,Gt),x&&c(O,[T,.91,S],[T-.64*f,.91,S+.42*I],.062,Kn)}}}else{let L=Z%2?4*I:-4*I;o(O,L,-3,I*10,4,5.1,4,Zr,_),ne(O,L,1.55,I*10,Z===4?1.38:.88+Z*.05,Z!==3),me(O,-L,I*6.98,1.03+Z*.113);for(let f=0;f<14;f++){let x=d(-6,6),T=I*d(5.5,7.16),S=gn(r,Z,x,T);S!=null&&ee(O,x,S,T,d(.42,1))}for(let f=0;f<6;f++){let x=(f-2.5)*2.13,T=I*14;a(O,x,1,T,.2,.4,12,iu,8,_),a(O,x,7,T,.39,.43,.43,Xt,8,g),f<5&&C(O,x+1.065,7,T,1.06,.14,Gt,!0),E(O,x,7.74,T,.2,Lo)}}}if(m){if((!Z||Z===4)&&q(O,10,0,-9.6,1.03,-1.24,!0),Z===1){let I=t(ce,3.3,5.76,3.75);for(let L of[-1,1])s(O,3.3,2.92,3.75+L*1.98,.22,5.92,.25,Yr,p),c(O,[3.3,4.99,3.75+L*1.98],[3.3,5.76,3.75+L*.95],.093,Kn);s(O,3.3,5.88,3.75,.53,.28,4.63,Kn,p),s(O,3.3,6.06,3.75,.57,.14,4.74,Jn),c(I,[0,0,0],[0,-1.86,0],.065,Xt),l(I,0,-1.86,0,.27,.27,.27,Gt,!0),n(I);let B=h(ce,3.3,3.92,3.75,3.1);j.push(L=>{I.rotation.x=.85*Pp(L.env),B.visible=L.sync||L.flags[1]})}if(Z===1){for(let I of[-1,1])q(O,5.88,0,6.38*I,.78,I<0?-.81:-2.4,!0),Q(O,[5.88,6,6.38*I],[3.3,5.88,3.75],.72,16);for(let I=0;I<14;I++)s(O,0,-1.1,I-6.5,2.75,.1,.98,2789804)}if(Z===2){let I=new bt(new Pn(9.06,23),new Al({color:1475749,specular:9960703,shininess:40}));I.rotation.x=-Kt/2,I.position.y=-.84,ce.add(I);for(let B=0;B<75;B++)s(O,d(-4.3,4.3),-.79,d(-11,11),d(.12,.94),.012,.034,B%4?wi:Jn,!0)}if(Z===3){for(let I=0;I<3;I++){let B=t(ce,4+I*1.34,2.6+I*.83,-5.1);B.rotation.y=-.81,v(B,0,0,0,1.22,.17,Xt,g);for(let L=0;L<12;L++){let f=L*Kt/6;s(B,1.27*Zt(f),1.27*Sn(f),0,.22,.5,.3,Kn,p).rotation.z=-f,c(B,[0,0,0],[1.2*Zt(f),1.2*Sn(f),0],.035,Xt)}n(B),j.push(L=>B.rotation.z=L.env*(I%2?-.5:.5))}for(let I of[-1,1])s(O,-.65,3.6,-2.6+I*1.73,.24,7.6,.24,Kn,p),c(O,[-.65,7.31,-2.6+I*1.38],[-.65,.41,-2.6+I*1.38],.046,Xt);s(O,-.65,7.37,-2.6,.34,.48,4.24,Io),v(O,-.65,7.25,-2.6,.74,.13,Xt,g).rotation.y=Kt/2}if(Z===4){let I=t(ce,.32,0,0);le.decorateTree(I,j),n(I);let B=t(ce,.32,0,0);for(let L=0;L<165;L++){let f=L*.21,x=2.8-.0148*L;E(B,x*Zt(f),1+L*.045,x*Sn(f),L%4?.065:.13,L%8?Gt:16729411)}n(B),j.push(L=>{let f=.32-(L.x-W.x),x=W.z-L.z;I.visible=f*Sn(L.yaw)+x*Zt(L.yaw)>0||nu(f*Zt(L.yaw)-x*Sn(L.yaw))>2.36||gv(f,x)>8||L.flags[4],B.visible=I.visible&&L.parts[4]>=2})}}else{if(Z===1){b(O,0,1.06,0,4.28,.039,wi,!0);for(let I=0;I<5;I++){let B=t(O,I*3-6,0,0);B.rotation.y=Kt/2,C(B,0,1,0,7.8,.14,Zr),C(B,0,1,0,7.64,.023,wi,!0);for(let L of[-1,1])E(B,6.5*L,5,0,.15,Gt)}}if(Z===2)for(let I of[-1,1]){let B=t(O,3.52,I>0?3.12:4.33,4*I);B.rotation.y=-Kt/2;for(let L of[1.45,1.65])v(B,0,0,0,L,.052,L>1.5?Xt:Lo,!0);for(let L=0;L<8;L++)E(B,1.55*Zt(L*Kt/4),1.55*Sn(L*Kt/4),0,.1,wi)}if(Z===2){for(let I=0;I<42;I++)s(O,d(-1.56,1.56),-.42,d(-8,8),.032,.03,d(.22,1.08),Lo,!0);s(O,0,-.57,0,3.5,.2,18,3573419,g)}if(Z===3||Z===4||Z===0){let I=t(ce,Z===4?7.7:9.9,Z===4?10:6,0);for(let B=0;B<3;B++){let L=2.62+B*.52;v(I,0,0,0,L,B===1?.118:.032,B===1?Xt:Gt,B===1?g:!0).rotation.y=.38*B;for(let f=0;f<24;f++){let x=f*qr/24;B===0?s(I,L*Zt(x),L*Sn(x),0,.095,f%3?.31:.62,.17,Xt,g).rotation.z=-x:f%6===0&&E(I,L*Zt(x)*Sn(B*.38),L*Sn(x),-L*Zt(x)*Zt(B*.38),.23,B===1?Lo:wi)}}l(I,0,0,0,1.13,1.13,1.13,16435882,!0),n(I),h(I,0,0,0,5.45),j.push(B=>I.rotation.set(.22*Zt(B.env*.5),Kt/2,B.env*.19))}}for(let I of Wr(r,Z)){let B=t(ce,I.x-W.x,I.y-W.y,I.z-W.z),L=t(B),f=t(B),x=I.r,T=I.phase!=null?I.phase?16758586:wi:!m&&Z===1?I.j?16758586:wi:Gt;if(b(f,0,.026,0,x,.042,T,!0),m){for(let S=-4;S<=4;S++){let y=S*x/4.55;s(L,y,-.107,0,.213*x,.216,2*mv(x*x-y*y),Z===2?Bp:S%2?Kn:11171670,Z===2?!1:p)}a(L,0,-.28,0,x*.97,.75*x,.19,Io,12);for(let S of[-1,1])E(L,0,.092,S*x,.081,Gt)}else if(a(L,0,-.17,0,x,.9*x,.34,iu,16,_),a(L,0,-.55,0,x*.9,.4,.47,Zr,8),b(L,0,.036,0,x*.8,.032,T,!0),Z===4&&!I.j)for(let S=0;S<32;S++)E(L,Zt(S*.43),S*.11,Sn(S*.43),.052,wi);n(f),n(L),j.push(S=>{B.visible=!(m&&[1,3,4].includes(Z)||!m&&[2,4].includes(Z))||Lp(r,Z,S.parts,S.flags),L.visible=I.phase==null||S.phase===I.phase||S.flags[Z],m&&Z===3&&!I.j&&(B.position.y=Wr(r,Z,S.env)[0].y-W.y)})}return I=>j.forEach(B=>B(I))}return Oe}var{PI:ru,sin:zp,cos:_0}=Math,$l=13472596,Ql=7357256,_a=16772522,kp=3333119,vv=16730707;function y0(r,e){let{group:t,mesh:n,box:i,cyl:s,beam:a,orb:o,rock:l,glow:c,batch:h,rand:u,timber:d,metal:p,slate:g}=e,_=xn(1,2),m=t(r,_.x,_.y+pa,_.z),v=t(m),b=[],M=(G,U,ie,q,ne,ee,me=.047)=>n(G,new qn(ne,me,5,28),ee,U,ie,q,1,1,1,!0);i(v,0,-.34,0,46,.64,38,5868953,g);for(let G=0;G<56;G++){let U=G*.32,ie=u(13.6,17.7),q=ie*_0(U),ne=.89*ie*zp(U),ee=u(3,11);l(v,q,0,ne,2.96,ee,2.6,G%2?2119286:2507877,g),s(v,q,12.8,ne,1.55,.16,u(1.2,6),10542829,6);let me=t(v,q*.86,0,ne*.86);me.rotation.y=U;for(let le=0;le<6;le++){let Oe=[u(-1,1),u(.7,3.7),u(-1.2,1.2)];a(me,[0,0,0],Oe,.085,G%2?15299713:4631962),l(me,...Oe,.18,.32,.2,G%2?16748668:7860178,!0)}}for(let G=0;G<110;G++){let U=u(-12,12),ie=u(-10,10);l(v,U,-.09,ie,.61,u(.18,.47),.42,4486023),G%2&&(l(v,U,.22,ie,.053,u(.26,.74),.18,3319178).rotation.z=u(-.5,.5))}let E=t(v,-5,0,-6.6);E.rotation.set(.27,-.3,-.12);for(let G=-7;G<=7;G++){let U=1.88-G*G*.023;i(E,G*.47,.6,0,.45,.9,U*2,Ql,d);for(let ie of[-1,1])i(E,G*.47,1.03,ie*U,.44,u(.8,2.51),.12,Ql,d)}s(E,.5,3.7,0,.11,.19,7.6,Ql,9,d).rotation.z=-.21,a(E,[-1,5.7,0],[4.4,5.7,0],.088,Ql);for(let G of[-1,1])a(E,[1.89,7,0],[G*3.3,1.1,0],.035,$l);for(let G=0;G<10;G++)i(E,-.86+G*.5,4.66,0,.49,u(1.4,2.22),.04,4757915);let C=t(v,kn.x,.35,kn.z);i(C,0,.33,0,1.67,.76,1.09,Ql,d);for(let G of[-.69,0,.69])i(C,G,.34,0,.11,.8,1.12,$l,p);let P=t(m,kn.x,1.04,kn.z-.54);i(P,0,.16,.54,1.77,.32,1.14,$l,p),h(P);let z=c(m,kn.x,1.64,kn.z,4.5);for(let G=0;G<10;G++)l(v,kn.x,1.65+G*.55,kn.z,.044,.088,.044,_a,!0);o(v,Vr.x,Vr.y-.27,Vr.z,.86,.33,.64,14851754);let V=t(m,Vr.x,Vr.y+.23,Vr.z);o(V,0,0,0,.32,.32,.32,_a,!0),h(V),c(V,0,0,0,2);for(let[G,U]of jl.entries()){let ie=U.pole?vv:kp;for(let ee of[-1,1])a(v,[U.x,U.y-.35,U.z+ee*.32],[U.end,U.y-.35,U.z+ee*.32],.09,$l);for(let ee of[U.x,U.end])s(v,ee,U.y*.5-.2,U.z,.18,.32,U.y-.34,2581617,8,p);for(let ee=0;ee<=10;ee++)l(v,U.x+(U.end-U.x)*ee/10,U.y-.32,U.z,.078,.065,.074,ie,!0);let q=t(m,U.x,U.y,U.z);o(q,0,0,0,.62,.62,.62,ie,!0);for(let ee of[-.31,.31])M(q,ee,0,0,.54,_a,.065).rotation.y=ru/2;h(q),s(v,U.end,U.y+1.56,U.z,.68,.77,.24,$l,8,p),M(v,U.end,U.y+1,U.z,.57,_a).rotation.y=ru/2;let ne=t(m,U.end,U.y+1,U.z);o(ne,0,0,0,.48,.59,.48,_a,!0);for(let ee=0;ee<18;ee++)l(ne,U.end===7?.11*ee:.61*ee,0,(lr.z-U.z)*ee/18,.082,.09,.085,_a,!0);h(ne),c(ne,0,0,0,5.5),b.push((ee,me)=>{ne.visible=ee.cells[G]===1,q.position.x+=(U.x+(U.end-U.x)*ee.cells[G]-q.position.x)*.16,q.rotation.x=me,q.scale.setScalar(1+(ee.pull===G?ee.pulse:0))})}let H=t(m);for(let G=0;G<112;G++){let U=u(0,11);M(H,u(-10,10),U,u(-9,9),u(.024,.11),9696767,.009).rotation.y=ru/2}h(H);let Q=t(m,lr.x,0,lr.z);for(let G=0;G<8;G++)M(Q,0,6+G*.62,0,1.45,kp).rotation.x=ru/2;h(Q);for(let G=0;G<3;G++){let U=t(m);for(let ie=0;ie<8;ie++){let q=u(-2.7,2.7),ne=u(-.9,.9),ee=u(-.94,.94);o(U,q,ne,ee,.38,.15,.11,G?16749140:kp),l(U,q-.32,ne,ee,.14,.18,.046,_a,!0)}h(U),b.push((ie,q)=>{let ne=q*.42+G*2;U.position.set(8*zp(ne),3.7+2*G+zp(q),7*_0(ne)),U.rotation.y=ne})}return h(v),(G,U)=>{m.visible=!!G.wet,G.wet&&(b.forEach(ie=>ie(G,G.env)),P.rotation.x=G.found?1.75:0,z.visible=!G.found,V.visible=!G.pearl,Q.visible=G.cells.every(ie=>ie===1),Q.position.y=U%1*.62,H.position.y=U%3-1)}}var{sin:en,cos:ya,PI:vn,hypot:Mb}=Math,Gp=vn*2,Kr=12985151,su=1400917,Vp=15136511,Hp=2368076,Jr=13142343,pn=16772524,Po=6745855;var au=[Po,16757053];function M0(r,e){let{scene:t,group:n,batch:i,mesh:s,box:a,rock:o,orb:l,beam:c,cyl:h,glow:u,texture:d,rand:p}=e,g=r===1,_=n(t),m=[],v=[],b=[],M=[],E=[],C=[],P=g?3493762:5324920,z=(f,x,T,S,y,w,A,R=!1)=>s(f,new qn(y,w,e.lite?4:6,e.lite?24:48),A,x,T,S,1,1,1,R);function V(f,x,T,S,y,w,A,R){z(f,x,T,S,y,w,A,R).rotation.x=vn/2}function H(f,x,T,S,y,w){let A=n(f,x,T,S);for(let R=0;R<5;R++){let Y=Gp*R/5;h(A,.45*y*en(Y),.45*y*ya(Y),0,0,y*.34,y*1.04,w,5,!0).rotation.z=-Y}return A.rotation.y=-vn/2,A}function Q(f,x,T,S,y,w){let A=n(f,x,T,S);A.scale.setScalar(y),a(A,0,.39,0,1,.78,1,w),a(A,0,.79,0,1.07,.16,1.07,w),a(A,0,.45,0,1.09,.89,.13,pn,!0),a(A,0,.45,0,.13,.9,1.09,pn,!0);for(let R of[-1,1])z(A,0,1,.16*R,.16,.043,pn,!0).rotation.y=vn/2}if(e.shared=new Set(e.core),g){e.art=m0(e);for(let f of[e.art.enamel,e.art.glass])e.shared.add(f),e.shared.add(f.map)}let G=v0(r,e),U=new Map,ie=null;function q(f){let x=new Set([f.i]);if(f.rail)x.add(f.rail.i+(f.rail.d>0?1:0));else if(!f.wet){let T=f.x-xn(r,f.i).x,S=e.lite?3.4:1;f.i<4&&f.flags[f.i]&&T>S?x.add(f.i+1):f.i&&T<-S&&Math.cos(f.yaw)<-.25&&x.add(f.i-1)}for(let[T,S]of U)!x.has(T)&&(x.size===2||Math.abs(f.x-xn(r,T).x)>33)&&(e.release(S.root,e.shared),U.delete(T));if(ie&&f.i!==2&&(e.release(ie.root,e.shared),ie=null),f.wet&&!ie){let T=n(_);e.reseed(74555),ie={root:T,draw:y0(T,e)}}for(let T of x)if(!U.has(T)){e.reseed(73100+r*100+T);let S=n(m[T]),y=n(S),w=G(S,y,T);i(y),U.set(T,{root:S,update:w})}for(let[T,S]of U)S.root.visible=x.has(T),S.root.visible&&!f.wet&&S.update(f);return x}let ne=g?512:e.lite?1024:2048,ee=d(ne,ne/2,(f,x,T)=>{let S=f.createLinearGradient(0,0,0,T);(g?["#060f35","#143667","#5888af","#967eaa","#2a4269"]:["#110935","#332359","#79459d","#e68daa","#362966"]).forEach((A,R)=>S.addColorStop(R/4,A)),f.fillStyle=S,f.fillRect(0,0,x,T),f.globalCompositeOperation="lighter";for(let A=0;A<2;A++)for(let R=0;R<x;R+=2){let Y=R/x,k=(.26+.09*A+.08*en(Y*12+A)+.029*en(Y*24))*T,J=p(.14,.29)*T,fe=g?"74,254,204":"133,98,251",Le=f.createLinearGradient(0,k-J,0,k+32);Le.addColorStop(0,"rgba("+fe+",0)"),Le.addColorStop(.88,"rgba("+fe+","+(.14+.12*en(Y*28))+")"),Le.addColorStop(1,"rgba("+fe+",0)"),f.fillStyle=Le,f.fillRect(R,k-J,2,J+32)}for(let A=0;A<(e.lite?650:2400);A++){let R=p(0,x),Y=p(0,T*.74),k=p(.4,2.2);f.fillStyle="rgba(255,241,209,"+p(.2,.96)+")",f.fillRect(R,Y,k,k),A%30===0&&(f.fillRect(R-5,Y,12,1),f.fillRect(R,Y-5,1,12))}if(f.globalCompositeOperation="source-over",g)for(let A=0;A<3;A++){f.fillStyle=["#6089a5","#415f8c","#304a74"][A],f.beginPath(),f.moveTo(0,T);for(let R=0;R<=80;R++)f.lineTo(R*x/80,T*(.52+.08*A+.05*en(R*.5+A)+p(-.055,.06)));f.lineTo(x,T),f.fill()}f.translate(x*.736,T*.215),f.rotate(-.33);let y=ne*(g?58:136)/2048;f.shadowColor="#ffedc2",f.shadowBlur=37;let w=f.createLinearGradient(0,-y,0,y);if(w.addColorStop(0,"#fff5ca"),w.addColorStop(1,g?"#ffeacc":"#d87cbb"),f.fillStyle=w,f.beginPath(),f.arc(0,0,y,0,Gp),f.fill(),!g)for(let A=0;A<3;A++)f.beginPath(),f.ellipse(0,0,y*(1.62+.1*A),y*(.32+A*.024),0,-.93,vn+.93),f.strokeStyle="#fff0c9",f.lineWidth=A===1?8:2,f.stroke()});for(let f=0;f<5;f++){let x=xn(r,f),T=n(_,x.x,x.y,x.z);if(m.push(T),ma(r,f).forEach((w,A)=>{let R=n(T,w.x-x.x,w.y-x.y,w.z-x.z),Y=n(R),k=n(R),J=n(R),fe=w.phase===void 0?pn:au[w.phase];if(g&&f===0){for(let ve=-4;ve<=4;ve++){let Be=ve*.339;a(Y,Be,-.128,0,.334,.256,2*Math.sqrt(w.r*w.r-Be*Be),ve%2?9852739:11038802,e.timber)}h(Y,0,-.32,0,w.r,w.r*.91,.18,Kr,12)}else w.act!=="freeze"&&(h(Y,0,-.22,0,w.r,w.r*.94,.44,g?f===2?3182014:su:Hp,24),h(Y,0,-.44,0,w.r*.94,w.r*.8,.09,fe,24,!0),(!g||f!==0)&&h(Y,0,-.82,0,1.22,.2,.7,P,8));if(g&&f===0)for(let ve of[-1,1])for(let Be of[-1,1])a(Y,Be*.74,-w.y/2+x.y/2-.14,ve*.81,.25,w.y-x.y+.11,.25,8144952,e.timber);if(!g&&f===4&&A===1){l(Y,0,-.88,0,2.34,1,1.71,6585019),l(Y,0,-1.37,0,2,.68,1.32,11394047);for(let ve of[-1,1])l(Y,1.57,-.66,1.23*ve,.12,.13,.12,pn,!0),l(Y,-.51,-1,1.74*ve,1.04,.14,.65,8545981).rotation.y=.64*ve,l(Y,-2.6,-.72,ve*.71,.91,.14,.5,8366541).rotation.y=.76*ve}if(!g&&f===3)for(let ve=0;ve<12;ve++){let Be=ve*vn/6;a(Y,1.55*ya(Be),-.16,1.55*en(Be),.53,.23,.24,Jr).rotation.y=-Be}if(g&&f===1)for(let ve=0;ve<8;ve++){let Be=ve*vn/4;h(Y,1.23*ya(Be),-(w.y-x.y)/2-.24,1.23*en(Be),.107,.166,w.y-x.y+.3,6635825,8,e.timber)}if(V(Y,0,.046,0,1.16,g?.023:.038,fe,!0),V(Y,0,.05,0,.94,.02,Jr),g&&f!==2&&w.act!=="freeze"){for(let ve=0;ve<16;ve++){let Be=ve*vn/8;o(Y,w.r*ya(Be),-.214,w.r*en(Be),.057,.1,.057,ve%2?pn:Kr,!0)}V(Y,0,-.045,0,w.r,.045,Jr,e.metal)}if(g&&f===0)Q(k,0,0,0,1.15,[16758819,Kr,su][A]);else if(g&&f===1){h(k,0,.57,0,.31,.52,.79,16435782,18),l(k,0,.91,0,.32,.26,.32,Jr),l(k,0,.12,0,.15,.16,.15,pn,!0),V(k,0,.18,0,.51,.06,pn,!0);for(let ve of[-1,1])l(k,0,1.21,.21*ve,.12,.14,.28,Kr)}else if(g&&f===2)for(let ve=-1;ve<2;ve++)o(k,0,.4,.36*ve,.22,ve?.44:.89,.23,5091306).rotation.x=ve*.34;else g||w.act==="freeze"?H(k,0,.58,0,.6,fe):(z(k,0,.59,0,.53,.043,fe,!0).rotation.y=vn/2,o(k,0,.59,0,.24,.43,.24,fe,!0));V(J,0,.093,0,1.32,.039,fe,!0);for(let ve of[-1,1])h(J,0,1.33,ve*1.18,.014,.014,2.5,fe,6,!0);H(J,0,2.79,0,.25,fe),i(Y),i(k),i(J);let Le=u(J,0,.68,0,2.54,fe),Se=n(R);V(Se,0,.04,0,w.r,.031,fe,!0),i(Se),v.push({q:R,head:k,active:J,i:f,j:A,base:Y,c:x,aura:Le,m:w,outline:Se,dynamic:w.act==="freeze"||!g&&f===4&&A===1})}),Co(r,f).forEach((w,A)=>{let R=n(_,w.x,w.y+.8,w.z);o(R,0,0,0,.135,.26,.135,pn,!0),i(R),u(R,0,0,0,1.42),E.push({g:R,p:w,k:f*3+A})}),f===4)continue;let S=n(_),y=n(S);if(M.push(S),Ti(r,f))for(let w of Ro(f)){let A=n(S,w.x,w.y,w.z),R=n(A),Y=au[w.phase];h(R,0,-.22,0,1.94,1.73,.44,Hp,16),h(R,0,-.88,0,1.67,.23,.89,P,8),V(A,0,.02,0,1.88,.081,Y,!0);for(let k of[.6,1.5])V(R,0,.018,0,k,.032,Y,!0);i(R),me(A,R),b.push({disc:R,phase:w.phase})}else{if(jr(r,f))for(let w of[-1,1])for(let A=0;A<80;A++){let R=A/80;if(w<0&&R>.35&&R<.65||w>0&&(R<.17||R>.83))continue;let Y=bn(r,f,R),k=w>0?16730707:3333119,J=z(y,Y.x,Y.y+3.84,Y.z+w*1.35*en(vn*R),.205,.048,A%4?Jr:k,A%4===0);J.scale.x=1.53,J.rotation.x=A%2?vn/2:0,A%7===0&&l(y,Y.x,Y.y+3.26,Y.z+w*1.35*en(vn*R),.18,.27,.18,k,!0)}else for(let w=0;w<52;w++){let A=bn(r,f,w/52),R=bn(r,f,(w+1)/52);for(let Y of[-1,1])c(y,[A.x,A.y-.04,A.z+2.28*Y],[R.x,R.y-.04,R.z+2.28*Y],.065,g?Jr:7786492),w%3===0&&l(y,A.x,A.y+.07,A.z+2.28*Y,.112,.112,.112,pn,!0);if(g){let Y=new Oi,k=Y.attributes.position;for(let J=0;J<k.count;J++){let fe=.5+k.getX(J)*.983;k.setXYZ(J,A.x+(R.x-A.x)*fe,A.y+(R.y-A.y)*fe-.12+k.getY(J)*.17,A.z+(R.z-A.z)*fe+k.getZ(J)*4.62)}Y.computeVertexNormals(),s(y,Y,w%5===0?10974555:9593162,0,0,0,1,1,1,e.timber)}else w%8===0&&Math.abs(w-16)>2&&Math.abs(w-40)>2&&(z(y,A.x,A.y+1.37,A.z,2.71,.03,Jr,!0).rotation.y=vn/2)}for(let w of Ip(r,f)){let A=bn(r,f,w.t),R=n(S);if(C.push({gate:R,i:f}),w.type==="lane"){a(R,A.x,A.y+.65,A.z-w.side*.99,.19,1.27,2.56,Kr);for(let Y=0;Y<6;Y++)a(R,A.x,A.y+.63,A.z-w.side*(Y*.4),.21,1.02,.17,Vp).rotation.x=-.36;l(R,A.x,A.y+1.04,A.z+w.side*1.69,.2,.35,.2,pn,!0)}else if(w.type==="jump")a(R,A.x,A.y+.45,A.z,.31,.75,4.4,Kr),a(R,A.x,A.y+.85,A.z,.33,.093,4.44,pn,!0);else if(w.type==="phase"){for(let Y of[1.95,2.18])z(R,A.x,A.y+1.45,A.z,Y,.106,au[w.side],!0).rotation.y=vn/2;H(R,A.x,A.y+2.81,A.z,.47,au[w.side])}i(R)}for(let w of[0,1]){let A=bn(r,f,w);V(y,A.x,A.y+.17,A.z,1.16,.052,pn,!0)}i(y)}}function me(f,x){f.remove(x),i(f),f.add(x)}let le=n(_);if(g){a(le,0,-.02,0,1.8,.13,.88,Kr);for(let f of[-1,1])a(le,0,-.12,f*.42,2,.11,.08,Jr),z(le,1,.14,.42*f,.27,.05,pn,!0),a(le,-.12,.12,.42*f,1.56,.19,.06,Kr);Q(le,-.66,0,0,.51,su)}else V(le,0,0,0,.85,.052,Po,!0),V(le,0,0,0,1.11,.027,pn,!0);i(le);let Oe=n(_),ce=n(_);if(g){for(let f of[-1,1])c(Oe,[0,0,f*.55],[0,3.89,0],.042,Jr),a(Oe,0,-.055,f*.28,1.21,.13,.56,su);z(Oe,0,3.62,0,.33,.08,pn,!0),i(Oe),V(ce,0,0,0,.54,.021,Po,!0),i(ce)}let O=n(_);if(V(O,0,.12,0,.72,.036,Po,!0),g){l(O,0,.48,0,.46,.5,.46,Vp),l(O,0,1.1,0,.34,.34,.34,Vp),h(O,0,.85,0,.38,.38,.14,Kr);for(let f of[-1,1])l(O,-.3,1.16,.125*f,.038,.038,.038,Hp);h(O,-.4,1.075,0,.01,.065,.29,16749857).rotation.z=vn/2}else o(O,0,.84,0,.46,.9,.46,Po,!0);i(O);let Z=n(_),W=xn(r,4);Z.position.set(W.x+(g?.32:7.7),W.y+(g?9.69:10),W.z);for(let f=0;f<24;f++){let x=Gp*f/24;H(Z,4*ya(x),4*en(x),0,f%2?.13:.29,f%3?pn:Po)}i(Z),u(Z,0,0,0,12);let j=n(_),I=n(j,-3.3,0,0),B=n(j);if(g)j.visible=!1;else{l(B,.5,0,0,3.05,1.12,1.17,5268402),l(B,.78,-.42,0,2.67,.77,1.09,12184319),h(B,-2.45,0,0,.25,.84,2.63,5268402).rotation.z=vn/2;for(let f of[-1,1]){l(I,-.79,0,.87*f,1.1,.132,.54,9534668).rotation.y=f*.67,l(B,-.1,-.55,1.2*f,1.38,.16,.54,6840505).rotation.y=f*.71,l(B,2.09,.12,.96*f,.12,.12,.064,pn,!0);for(let x=0;x<12;x++)l(B,1.65-x*.21,.3+.12*en(x),1.11*f,.045,.045,.045,pn,!0)}i(B),i(I)}function L(f,x,T){let S=q(f);ie?.draw(f,x),Oe.visible=!!f.hanging,Oe.position.set(f.x,f.y,f.z),ce.visible=g&&!!f.pearl,ce.position.set(f.x,f.y+1.91,f.z),m.forEach((y,w)=>{y.visible=!f.wet&&S.has(w)}),M.forEach((y,w)=>y.visible=!f.wet&&f.flags[w]&&Math.abs(w-f.i)<2&&!(g&&w===3&&f.i===4&&!f.rail&&Math.cos(f.yaw)>.24));for(let{gate:y,i:w}of C)y.visible=f.rail?.i===w||f.i===w;for(let{disc:y,phase:w}of b)y.visible=f.phase===w;for(let{q:y,i:w,j:A,head:R,active:Y,base:k,c:J,aura:fe,dynamic:Le,m:Se,outline:ve}of v){if(!m[w].visible)continue;if(Le){let Ke=ma(r,w,f.env)[A];y.position.set(Ke.x-J.x,Ke.y-J.y,Ke.z-J.z)}let Be=!g&&w===3;y.visible=!(g&&w===2&&A>0&&!f.flags[2]),k.visible=f.flags[w]||g||w!==0&&w!==4||Se.phase===f.phase,ve.visible=!k.visible,R.visible=Be?f.flags[w]||!!(f.dials&1<<A):A>=f.parts[w],Y.visible=!Be&&!(g&&!w)&&w===f.i&&A===f.parts[w],R.position.y=.24+.12*en(x*2+A),R.rotation.y=.45*en(x+A),fe.material.opacity=.66+.27*en(x*3),Y.position.y=.06*en(3*x)}if(le.visible=!!f.rail&&!f.hanging,le.position.set(f.x,f.y,f.z),le.rotation.y=-Math.atan2(f.dir[1],f.dir[0]),O.visible=!!f.echo,f.echo){let y=f.lens?f.reflected:f.echo;O.position.set(y.x,y.y,y.z),O.scale.setScalar(f.lens&&f.locked&&f.freeze?1.55:1)}E.forEach(({g:y,k:w,p:A})=>{y.visible=!f.wet&&!f.collected.has(w)&&Math.abs(A.x-f.x)<32,y.position.y=A.y+.82+.17*en(x*2+w)}),j.position.set(f.x+16+4*en(x*.19),f.y+4.7+1.43*en(x*.67),f.z+10*ya(x*.21)),j.rotation.y=vn/2+.42*en(x*.21),j.rotation.z=.14*ya(x*.67),I.rotation.z=.42*en(x*1.55),Z.visible=T>0,Z.rotation.set(x*.4,vn/2,.4),Z.scale.setScalar(.01+T)}return{root:_,sky:ee,draw:L,panorama:e.art?.sky,extra:[...e.shared].filter(f=>!e.core.has(f))}}function Wp(r,e){if(e===ep)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===yo||e===kl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===yo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ou=class extends tr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new df(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=kr.extractUrlBase(e);a=kr.resolveURL(c,this.path)}else a=kr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new uo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===E0){try{a[yt.KHR_BINARY_GLTF]=new pf(e)}catch(u){i&&i(u);return}s=JSON.parse(a[yt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case yt.KHR_MATERIALS_UNLIT:a[u]=new Zp;break;case yt.KHR_DRACO_MESH_COMPRESSION:a[u]=new ff(s,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:a[u]=new mf;break;case yt.KHR_MESH_QUANTIZATION:a[u]=new gf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function _v(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yp=class{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new bs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ea(h),c.distance=u;break;case"spot":c=new Pl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ur(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Zp=class{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Wt))}return Promise.all(i)}},Kp=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Jp=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(s)}},$p=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Qp=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Wt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(o[0],o[1],o[2],yn),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(o[0],o[1],o[2],yn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Wt)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},cf=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},hf=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},uf=class{constructor(e){this.name=yt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},df=class{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Ei.TRIANGLES&&c.mode!==Ei.TRIANGLE_STRIP&&c.mode!==Ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let _=new $e,m=new N,v=new Ln,b=new N(1,1,1),M=new pl(g.geometry,g.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,E),l.SCALE&&b.fromBufferAttribute(l.SCALE,E),M.setMatrixAt(E,_.compose(m,v,b));for(let E in l)if(E==="_COLOR_0"){let C=l[E];M.instanceColor=new xs(C.array,C.itemSize,C.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&g.geometry.setAttribute(E,l[E]);zt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},E0="glTF",ec=12,b0={JSON:1313821514,BIN:5130562},pf=class{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==E0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ec,s=new DataView(e,ec),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===b0.JSON){let c=new Uint8Array(e,ec+a,o);this.content=n.decode(c)}else if(l===b0.BIN){let c=ec+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ff=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=vf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=vf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Do[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(p)},o,c,yn,d)})})}},mf=class{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},gf=class{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}},lu=class extends zr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,_=g-c,m=-2*p+3*d,v=p-d,b=1-m,M=v-d+u;for(let E=0;E!==o;E++){let C=a[_+E+o],P=a[_+E+l]*h,z=a[g+E+o],V=a[g+E]*h;s[E]=b*C+M*P+m*z+v*V}return s}},yv=new Ln,xf=class extends lu{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return yv.fromArray(s).normalize().toArray(s),s}},Ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},S0={9728:si,9729:Xn,9984:Ph,9985:go,9986:na,9987:sr},T0={33071:fs,33648:Zi,10497:Yi},jp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mv={CUBICSPLINE:void 0,LINEAR:Hs,STEP:Vs},Xp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ss})),r.DefaultMaterial}function Ma(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ur(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sv(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Tv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wv(r){let e,t=r.extensions&&r.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qp(t.attributes):e=r.indices+":"+qp(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+qp(r.targets[n]);return e}function qp(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _f(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ev(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Av=new $e,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _v,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new $s(this.options.manager):this.textureLoader=new Dl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ma(s,o,i),ur(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(kr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=jp[i.type],o=Do[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new It(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=jp[i.type],c=Do[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(p&&p!==u){let v=Math.floor(d/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,M=t.cache.get(b);M||(_=new c(o,v*p,i.count*p/h),M=new Xs(_,p/h),t.cache.add(b,M)),m=new ms(M,l,d%p/h,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),m=new It(_,l,g);if(i.sparse!==void 0){let v=jp.SCALAR,b=Do[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,C=new b(a[1],M,i.sparse.count*v),P=new c(a[2],E,i.sparse.count*l);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let z=0,V=C.length;z<V;z++){let H=C[z];if(m.setX(H,P[z*l]),l>=2&&m.setY(H,P[z*l+1]),l>=3&&m.setZ(H,P[z*l+2]),l>=4&&m.setW(H,P[z*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=S0[d.magFilter]||Xn,h.minFilter=S0[d.minFilter]||sr,h.wrapS=T0[d.wrapS]||Yi,h.wrapT=T0[d.wrapT]||Yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==si&&h.minFilter!==Xn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new an(_);m.needsUpdate=!0,d(m)}),t.load(kr.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ur(u,a),u.userData.mimeType=a.mimeType||Ev(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[yt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _s,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new io,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[yt.KHR_MATERIALS_UNLIT]){let u=i[yt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],yn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Lt);let h=s.alphaMode||Xp.OPAQUE;if(h===Xp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Xp.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==qt){let u=s.emissiveFactor;o.emissive=new Xe().setRGB(u[0],u[1],u[2],yn)}return s.emissiveTexture!==void 0&&a!==qt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Wt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),ur(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ma(i,u,s),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return w0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=wv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=w0(new St,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?bv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],m=a[p],v,b=c[p];if(m.mode===Ei.TRIANGLES||m.mode===Ei.TRIANGLE_STRIP||m.mode===Ei.TRIANGLE_FAN||m.mode===void 0)v=s.isSkinnedMesh===!0?new hl(_,b):new bt(_,b),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),m.mode===Ei.TRIANGLE_STRIP?v.geometry=Wp(v.geometry,kl):m.mode===Ei.TRIANGLE_FAN&&(v.geometry=Wp(v.geometry,yo));else if(m.mode===Ei.LINES)v=new fl(_,b);else if(m.mode===Ei.LINE_STRIP)v=new qs(_,b);else if(m.mode===Ei.LINE_LOOP)v=new ml(_,b);else if(m.mode===Ei.POINTS)v=new Ys(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(v.geometry.morphAttributes).length>0&&Tv(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),ur(v,s),m.extensions&&Ma(i,v,m),t.assignFinalMaterial(v),u.push(v)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Ma(i,u[0],s),u[0];let d=new ri;s.extensions&&Ma(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(rp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new nr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ur(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new $e;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new dl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],_=p.target,m=_.node,v=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],_=u[3],m=u[4],v=[];for(let M=0,E=d.length;M<E;M++){let C=d[M],P=p[M],z=g[M],V=_[M],H=m[M];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let Q=n._createAnimationTracks(C,P,z,V,H);if(Q)for(let G=0;G<Q.length;G++)v.push(Q[G])}let b=new Cl(s,void 0,v);return ur(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Av)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new no:c.length>1?h=new ri:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ur(h,s),s.extensions&&Ma(n,h,s),s.matrix!==void 0){let u=new $e;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ri;n.name&&(s.name=i.createUniqueName(n.name)),ur(s,n),n.extensions&&Ma(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Mn||d instanceof an)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Rs[s.path]===Rs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Rs[s.path]){case Rs.weights:c=$i;break;case Rs.rotation:c=Qi;break;case Rs.translation:case Rs.scale:c=er;break;default:n.itemSize===1?c=$i:c=er;break}let h=i.interpolation!==void 0?Mv[i.interpolation]:Hs,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Rs[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_f(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Qi?xf:lu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Rv(r,e,t){let n=e.attributes,i=new Fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=_f(Do[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new N,l=new N;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let _=_f(Do[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Bn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function w0(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=vf[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Mt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),ur(r,e),Rv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Sv(r,e.targets,t):r})}var ba=Math.abs,{sin:Fe,cos:Tt,PI:ht}=Math,Cs=2*ht,Ai=N,cu=32140;function Ae(r=0,e=1){return r+(e-r)*(cu=Math.imul(cu,1664525)+1013904223>>>0)/4294967296}function Ot(r){return r[Math.floor(Ae()*r.length)]}var Cv=15982510,Pt=8674121,No=11511685,$r=2444352,Mf=2120281,Ft=14853961;function Qr(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new gl(n);return i.colorSpace=Wt,i}async function A0(r,e=()=>{}){let t=new Xh({canvas:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),n=new to,i=new Jt,s=new nr,a=1,o=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,l=n0(o,Math.min(innerWidth,innerHeight),navigator.deviceMemory,navigator.hardwareConcurrency),c=i0(),h=c<0?l:c,u=ws[h],d=u.lite;function p(F,ue){let pe=new $s,Ue="./assets/"+F+".png";return ue?pe.loadAsync("./assets/lite/"+F+".webp").catch(()=>pe.loadAsync(Ue)):pe.loadAsync(Ue)}let[g,_]=await Promise.all([p("surfaces",d),new ou().loadAsync("./assets/lumi.glb")]),m=null;t.shadowMap.enabled=!!u.shadow,t.shadowMap.type=Nl;function v(){m&&m.repeat.set(Math.min(1,a*.425),Math.min(.85,1.98/a))}function b(){let F=r.clientWidth,ue=r.clientHeight;if(!F||!ue)return;a=F/ue;let pe=r0(F,ue,window.devicePixelRatio||1,h,o);(t.getPixelRatio()!==pe||r.width!==Math.floor(F*pe)||r.height!==Math.floor(ue*pe))&&t.setDrawingBufferSize(F,ue,pe),v()}b(),n.fog=new cl(16768692,.032);let M=new bs(16771778,2.6);n.add(M,M.target),M.castShadow=!0,M.shadow.mapSize.setScalar(u.shadow||1),Object.assign(M.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:53}),M.shadow.bias=-28e-5,M.shadow.normalBias=.018,M.shadow.camera.updateProjectionMatrix();let E=new Il(16775935,9937865,1.43);n.add(E);let C=new bs(16767878,1.32);C.position.set(6,3,1),n.add(C);let P=new ea(16749092,1.24,2.26);n.add(P);function z(F,ue=1,pe=ue){let Ue=g.image,Ce=Ue.width*.5,Pe=Ue.height*.5,Ne=Qr(Math.round(Ce)-8,Math.round(Pe)-8,(je,rt,st)=>je.drawImage(Ue,F%2*Ce+4,(F>>1)*Pe+4,rt,st,0,0,rt,st));return Ne.wrapS=Ne.wrapT=Zi,Ne.repeat.set(ue,pe),Ne.anisotropy=Math.min(d?2:8,t.capabilities.getMaxAnisotropy()),Ne}let V=z(2),H=z(1,1,.48),Q=z(3,4,2),G=z(0,.38);g.dispose(),g.image=null;let U=(F,ue,pe=.83)=>new vi({vertexColors:!0,map:F,bumpMap:F,bumpScale:ue,roughness:pe,side:Lt}),ie=new Ms({vertexColors:!0,side:Lt}),q=U(V,.047),ne=U(H,.021),ee=U(G,.032),me=new vi({vertexColors:!0,roughness:.33,metalness:.35}),le=new qt({vertexColors:!0,side:Lt}),Oe=Qr(96,96,(F,ue)=>{let pe=F.createRadialGradient(48,48,1,48,48,47);pe.addColorStop(0,"#fffce8"),pe.addColorStop(.19,"#ffc45296"),pe.addColorStop(.52,"#fbce682e"),pe.addColorStop(1,"#ffb33100"),F.fillStyle=pe,F.fillRect(0,0,ue,ue)}),ce=Qr(64,64,F=>{let ue=F.createRadialGradient(32,32,0,32,32,32);ue.addColorStop(0,"#112d26cf"),ue.addColorStop(1,"#12272200"),F.fillStyle=ue,F.fillRect(0,0,64,64)});function O(F,ue=0,pe=0,Ue=0){let Ce=new ri;return Ce.position.set(ue,pe,Ue),F.add(Ce),Ce}function Z(F,ue,pe,Ue,Ce,Pe=16768900){let Ne=new gs(new Ur({map:Oe,color:Pe,transparent:!0,depthWrite:!1,blending:rr}));return Ne.position.set(ue,pe,Ue),Ne.scale.setScalar(Ce),F.add(Ne),Ne}function W(F,ue,pe,Ue,Ce,Pe){let Ne=new bt(new Pn(Ce,Pe),new qt({map:ce,transparent:!0,depthWrite:!1}));return Ne.rotation.x=-ht/2,Ne.position.set(ue,pe,Ue),F.add(Ne),Ne}let j=new Oi,I=new Ji(1,0),B=new Br(1,12,8),L=new Br(1,7,5),f=new Fr(1),x=new Ji(1,0),T=new Map([[Pt,ne],[No,q],[Ft,me]]);function S(F,ue,pe,Ue,Ce,Pe,Ne,je,rt,st=!1){let et=new bt(ue,st===!0?le:st||T.get(pe)||ie);return et.userData.col=pe,et.position.set(Ue,Ce,Pe),et.scale.set(Ne,je,rt),F.add(et),et}let y=(F,ue,pe,Ue,Ce,Pe,Ne,je,rt)=>S(F,j,je,ue,pe,Ue,Ce,Pe,Ne,rt),w=(F,ue,pe,Ue,Ce,Pe,Ne,je,rt)=>S(F,d&&Math.max(Ce,Pe,Ne)<.78?f:I,je,ue,pe,Ue,Ce,Pe,Ne,rt),A=(F,ue,pe,Ue,Ce,Pe,Ne,je,rt)=>S(F,d?L:B,je,ue,pe,Ue,Ce,Pe,Ne,rt),R=(F,ue,pe,Ue,Ce,Pe,Ne,je,rt=18,st)=>S(F,new Ks(Ce,Pe,1,d&&rt>9?Math.max(9,Math.ceil(rt*.65)):rt),je,ue,pe,Ue,1,Ne,1,st);function Y(F,ue,pe,Ue,Ce){let Pe=new Ai(...ue),Ne=new Ai(...pe),je=R(F,...Pe.clone().lerp(Ne,.5).toArray(),Ue,Ue,Pe.distanceTo(Ne),Ce,6);return je.quaternion.setFromUnitVectors(new Ai(0,1,0),Ne.sub(Pe).normalize()),je}let k=F=>s0(F,{timber:ne,bright:le,rand:Ae}),J=new Set([ne,q,ie,me,le,ee,V,H,Q,G,Oe,ce,j,I,B,x,f,L]);function fe(F){let ue=[],pe=[],Ue=[],Ce=[],Pe=[],Ne=[],je=[],rt=[],st=[],et=[];function Et($,_e,xe,ae,re,K){y($,_e,xe,ae,re+.095,K+.09,.09,Pt),y($,_e,xe,ae+.055,re,K,.04,16767865,!0),y($,_e,xe,ae+.085,.04,K,.04,Pt),y($,_e,xe,ae+.08,re,.04,.04,Pt),y($,_e,xe-K*.55,ae+.1,re*1.34,.08,.18,Pt)}function At($,_e,xe,ae){let re=O($,_e,0,xe);re.scale.setScalar(ae),re.rotation.y=xe>0?-2.1:-1.05,y(re,0,.77,0,2.6,1.6,1.9,16771004,q);for(let K=0;K<10;K++)y(re,0,1.64+K*.093,0,2.56-K*.25,.1,1.86,16771004,q);for(let K of[-1,1]){y(re,.75*K,2.06,0,1.96,.19,2.26,Mf).rotation.z=-K*.674;for(let te=0;te<6;te++)y(re,K*(.17+te*.265),2.63-te*.207,0,.33,.07,2.3,Ot([3707268,4952189,3309694])).rotation.z=-K*.635;y(re,K*1.24,.8,.97,.11,1.65,.11,Pt),Et(re,.81*K,.9,1,.42,.61);for(let te=0;te<5;te++)y(re,.81*K+.104*(te-2),.37,1.073,.092,.25,.14,Pt);for(let te=0;te<13;te++)w(re,.81*K+Ae(-.26,.26),Ae(.45,.59),1.16,.065,.062,.087,te%4?$r:Cv);for(let te=0;te<4;te++)y(re,K*1.25,.18+te*.19,1,.23,.152,.14,No);Y(re,[K*.06,2.51,1.05],[K*.97,1.6,1.05],.046,Pt);for(let te=0;te<22;te++)w(re,K*(1.21+Ae(-.17,.16)),Ae(.12,1.33),1.11,.067,.116,.062,Ot([$r,6520904,7833660]))}y(re,0,.54,1,.6,1.16,.09,Pt),A(re,.18,.55,1.06,.045,.045,.045,Ft),y(re,0,1.6,1,2.6,.12,.1,Pt),Et(re,0,1.98,1,.32,.35),y(re,.8,2.43,-.39,.35,1.08,.35,No),y(re,.8,2.98,-.39,.48,.14,.48,Pt)}function Ve($,_e,xe,ae,re=!1){let K=O($,xe,0,ae),te=re?5.9:4.1;R(K,0,te/2,0,.78,1.12,te,16773077,32,q);for(let we of[.18,te*.77,te])R(K,0,we,0,1.19-.33*we/te,1.19-.33*we/te,.14,$r,18);for(let we=0;we<88;we++){let Re=Ae(0,6.28),ge=Ae(.2,te),de=1.13-ge/te*.34;y(K,Fe(Re)*de,ge,Tt(Re)*de,Ae(.125,.29),.087,.02,Ot([13285004,14799272,13347192])).rotation.y=Re}for(let we=0;we<3;we++)Et(K,0,.73+we*1.19,1.08-we*.094,.3,.52);if(re){R(K,0,te,0,1.18,1.18,.2,Pt,20),R(K,0,te+.61,0,.72,.72,1.19,16768915,16,!0);for(let we=0;we<10;we++)R(K,.76*Fe(Cs*we/10),te+.57,.76*Tt(Cs*we/10),.052,.055,1.22,$r);te+=1.2}else{let we=O(_e,xe,te-.47,ae+1.26);for(let Re=0;Re<4;Re++){let ge=O(we);ge.rotation.z=Re*ht/2,y(ge,0,1.33,0,.084,2.75,.082,Pt),y(ge,-.26,1.73,.004,.48,1.77,.036,16772289),y(ge,-.49,1.73,.017,.032,1.8,.038,Pt);for(let de=0;de<7;de++)y(ge,-.245,.86+de*.29,.046,.53,.026,.03,Pt)}A(we,0,0,.04,.23,.23,.2,Ft),k(we),pe.push(we),R(K,0,te-.47,.97,.1,.1,.74,Pt).rotation.x=ht/2}R(K,0,te+.55,0,.07,1.07,1.19,Mf,36),R(K,0,te+1.12,0,.026,.047,.73,Ft),A(K,0,te+1.48,0,.105,.105,.105,Ft)}function Ze($,_e,xe,ae,re){let K=new oo(_e.map(te=>new Ai(...te)));return S($,new ho(K,d?Math.max(4,_e.length):Math.max(8,_e.length*3),xe,d?4:7,!1),ae,0,0,0,1,1,1,re),K}let Ut=($,_e,xe,ae,re,K,te,we=!1,Re=Cs)=>S($,new qn(re,K,d?5:8,d?26:48,Re),te,_e,xe,ae,1,1,1,we);function Vi($,_e,xe){let ae=O($,_e,0,xe);ae.rotation.y=-ht/2;for(let re of[-1,1]){for(let K=0;K<7;K++)y(ae,re*1.65,.18+K*.346,0,.47,.344,.75,16773070,q);for(let K of[.08,.26,2.32,2.49])y(ae,re*1.65,K,0,.69,.139,.94,K===2.32?Ft:No);for(let K of[.3,.45])R(ae,re*1.65,1.32,K,.087,.101,2.32,Ft);for(let K=0;K<19;K++)A(ae,re*1.63,.35+K*.106,.534,.025,.036,.024,16772529,!0)}for(let re=0;re<19;re++){let K=(re+.5)*ht/19;y(ae,1.65*Tt(K),2.5+1.65*Fe(K),0,re===9?.9:.57,.277,.86,re===9?Ft:16772825,q).rotation.z=K}for(let re of[1.39,1.67,1.9])Ut(ae,0,2.5,.45,re,.043,re===1.39?16770453:Ft,re===1.39,ht);for(let re=0;re<60;re++){let K=(re+.5)*ht/60;y(ae,1.8*Tt(K),2.5+1.8*Fe(K),.46,re%5?.062:.155,.031,.05,16773038,!0).rotation.z=K}for(let re=0;re<37;re++){let K=Ae(.48,ht),te=1.92*Tt(K),we=2.53+1.89*Fe(K);if(w(ae,te,we,Ae(-.3,.35),.215,Ae(.12,.28),.32,Ot([7441456,3560233,12371032])),re%3===0)for(let Re=0;Re<Ae(3,11);Re++)S(ae,x,8498499,te+.11*Fe(Re*2.37),we-Re*.109,.56,.09,.148,.034).rotation.z=.63*Fe(Re*3.42)}}let Ci=Qr(256,256,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#c85f24"),ae.addColorStop(.54,"#ffe7bc"),ae.addColorStop(.93,"#fffbee"),ae.addColorStop(1,"#ffcfa3"),$.fillStyle=ae,$.fillRect(0,0,_e,xe);for(let re=0;re<265;re++){let K=Ae(0,_e);$.strokeStyle=Ot(["#ad331825","#f5712438","#ffffff4e","#ffda6640"]),$.beginPath(),$.moveTo(128+(K-128)*.64,xe),$.quadraticCurveTo(K,165,K+Ae(-8,8),Ae(-12,111)),$.lineWidth=Ae(.35,1.75),$.stroke()}}),Tn=Qr(256,256,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#737352"),ae.addColorStop(.5,"#c9da89"),ae.addColorStop(1,"#fff770"),$.fillStyle=ae,$.fillRect(0,0,_e,xe),$.strokeStyle="#fff6c083",$.lineWidth=5,$.beginPath(),$.moveTo(128,255),$.lineTo(128,0),$.stroke();for(let re=0;re<29;re++)for(let K of[-1,1])$.beginPath(),$.moveTo(128,re*10),$.quadraticCurveTo(128+55*K,re*10-14,128+133*K,re*10-92),$.strokeStyle="#edff9761",$.lineWidth=1,$.stroke()}),fn=new Ms({vertexColors:!0,side:Lt,map:Ci,emissive:4134921}),wn=new Ms({vertexColors:!0,side:Lt,map:Tn}),En={value:0};for(let $ of[fn,wn])$.onBeforeCompile=_e=>{_e.uniforms.breeze=En,_e.vertexShader=`uniform float breeze;
`+_e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float wind=breeze*1.63+position.x*1.7+position.z*1.34;
    transformed.x+=sin(wind)*uv.y*position.y*.013;
    transformed.y+=sin(1.31*wind)*uv.y*.017;
   `)};let Ii=Qr(512,512,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#b16849"),ae.addColorStop(.44,"#ffd59c"),ae.addColorStop(1,"#ffebe2"),$.fillStyle=ae,$.fillRect(0,0,_e,xe);for(let re=0;re<2e4;re++)$.fillStyle=Ot(["#9c170728","#fffce334","#e643161c"]),$.fillRect(Ae(0,_e),Ae(0,xe),Ae(.4,3.1),Ae(.5,4.9))}),Li=U(Ii,.006,.5);function ct($,_e,xe){let ae=[],re=[],K=[],te=d?4:7;for(let Re=0;Re<=te;Re++)for(let ge=-1;ge<=1;ge++){let de=Re/te,Ie=Math.pow(Math.max(.001,Fe(de*ht)),xe?.87:.52)*(.84+de*.36);ae.push($*de,$*(de*de*_e+Fe(de*ht)*.19+.081*Math.abs(ge)*Ie+.04*Fe(de*12)*ge),ge*Ie*$*(xe?.26:.178)),re.push((ge+1)*.5,de);let Ge=Re*3+ge+1;ge<1&&Re<te&&K.push(Ge,Ge+1,Ge+3,Ge+1,Ge+4,Ge+3)}let we=new St;return we.setAttribute("position",new Je(ae,3)),we.setAttribute("uv",new Je(re,2)),we.setIndex(K),we.computeVertexNormals(),we}let sn=[ct(.28,.25),ct(.29,-.07),ct(.26,.38)],_n=ct(.48,.065,!0),it=[[16737593,16759848,16774346,15488922],[16757033,16738826,16142897,16772245],[8741119,5403903,15236607,16763119],[6875610,5215483,13359871,12875238],[16730423,16760408,16745122,16773079]];function fi($,_e,xe,ae,re,K=!0){let te=O($,_e,0,xe);te.scale.setScalar(ae),te.rotation.y=Ae(-.95,.95);let we=Ze(te,[[0,0,0],[.035,.5,0],[-.08,.86,0],[0,1,0]],.019,4550959);for(let ge=0;ge<4;ge++){let de=ge*2.4,Ie=we.getPoint(.2+ge*.146);S(te,_n,ge%2?9026105:5150523,Ie.x,Ie.y,0,1,1,1,wn).rotation.set(0,-de,.44)}if(!K)return;let Re=O(te,0,1,0);Re.rotation.z=Ae(.2,1.19),Re.rotation.x=Ae(-.4,.4);for(let ge=0;ge<(d?9:14);ge++){let de=ge*Cs/(d?9:14),Ie=.041;S(Re,Ot(sn),re,Tt(de)*Ie,Ae(-.01,.022),Fe(de)*Ie,Ae(.77,1.13),1,1.13,fn).rotation.set(Ae(-.12,.12),-de,Ae(-.13,.12))}if(A(Re,15177750,0,.048,0,.086,.065,.086),ae>1)for(let ge=0;ge<(d?10:23);ge++){let de=ge*2.4,Ie=.018*Math.sqrt(ge);S(Re,x,16768859,Tt(de)*Ie,.116-Ie*.34,Fe(de)*Ie,.015,.021,.015)}}let An=new co([[0,-.04],[.31,-.031],[.52,-.016],[.549,.02],[.514,.08],[.43,.216],[.31,.308],[.163,.361],[0,.374]].map($=>new Me(...$)),28);function Qn($,_e,xe,ae,re){let K=O($,_e,0,xe);K.scale.setScalar(ae),R(K,0,.325,0,.099,.173,.691,16769712,14,q),A(K,0,.558,0,.22,.059,.22,16767895);let te=O(K,0,.64,0);te.rotation.z=Ae(-.19,.19),S(te,An,re,0,0,0,1,1,1,Li),A(te,0,0,0,.54,.087,.54,16764299);for(let we=0;we<(d?9:24);we++){let Re=we*2.4,ge=Math.sqrt(we/(d?9:24))*.48,de=.374*Math.sqrt(1-(ge/.531)**2),Ie=Ae(.008,.034);S(te,x,16771511,Tt(Re)*ge,de,Fe(Re)*ge,Ie,.011,Ie).rotation.set(0,-Re,-ge*1.73)}return K}function oc($,_e){let xe=[],ae=[],re=[],K=[],te=(ge,de,Ie,Ge,De,Ye,nt)=>{let He=xe.length/3,at=new Xe(Ye),kt=Ge*Tt(De),os=Ge*Fe(De);for(let br=0;br<=nt;br++){let Sr=br/nt,Df=(1-.996*Sr)*(nt>1?.26+1.58*Math.sin(Sr*2.35):1),Nf=Ie*Sr*Sr*.64;for(let dc of[-1,1]){xe.push(ge+dc*kt*Df+Fe(De)*Nf,Ie*Sr*(1.18-Sr*.26)-.018,de+dc*os*Df-Tt(De)*Nf);let bu=(.24+Sr*.88)*(dc<0?.87:1.1);ae.push(at.r*bu,at.g*bu,at.b*bu),re.push((dc+1)/2,Sr)}let Ia=He+br*2;br<nt&&K.push(Ia,Ia+1,Ia+2,Ia+2,Ia+1,Ia+3)}};for(let ge=0;ge<(d?475:1200);ge++){let de=Ae(-9.95,9.95),Ie=Ae(-5,5);if(bi(_e,de)||Math.abs(de)+.76*Math.max(0,Math.abs(Ie)-1.45)>10.25||Math.abs(Ie)<1.14)continue;let Ge=Ae(.09,.38)*Math.min(1,(Math.abs(Ie)-.88)*.77);for(let De=0;De<6;De++)te(de+Ae(-.14,.14),Ie+Ae(-.14,.14),Ge*Ae(.55,1.56),Ae(.012,.046),Ae(0,Cs),Ot([9879346,9942081,5606171,3838511,11782716]),1)}for(let ge=0;ge<(d?20:49);ge++){let de=Ae(-8.2,8.2),Ie=Ot([-1,1])*Ae(2,4.89);if(!bi(_e,de))for(let Ge=0;Ge<9;Ge++)te(de,Ie,Ae(.25,1.33)*(Math.abs(Ie)-1)*.46,Ae(.055,.225),Ge*2.4,Ot([2126407,3573289,6860343,6589220,10270017]),6)}let we=new St;we.setAttribute("position",new Je(xe,3)),we.setAttribute("color",new Je(ae,3)),we.setAttribute("uv",new Je(re,2)),we.setIndex(K),we.computeVertexNormals();let Re=new bt(we,ie);Re.receiveShadow=!0,$.add(Re)}function Us($,_e){for(let[xe,ae]of _e===3?[[-10.43,-2.54],[2.54,10.43]]:[[-10.43,10.43]]){let re=xe<-9?2.7:0,K=ae>9?2.7:0,te=[[xe,-1.57],[xe+re,-5.14],[ae-K,-5.14],[ae,-1.57],[ae,1.57],[ae-K,5.14],[xe+re,5.14],[xe,1.57]],we=new Ki(te.map(([Re,ge])=>new Me(Re,-ge)));for(let[Re,ge,de,Ie]of[[-.09,.39,11394746,ee],[-.51,1.66,11047809,q]]){let Ge=new Or(we,{depth:ge,bevelEnabled:!0,bevelSize:.09,bevelThickness:.08,bevelSegments:3});S($,Ge,de,0,Re-ge,0,1,1,1,Ie).rotation.x=-ht/2}for(let Re=0;Re<8;Re++){let[ge,de]=te[Re],[Ie,Ge]=te[(Re+1)%8],De=Math.ceil(Math.hypot(Ie-ge,Ge-de)*1.6);for(let Ye=0;Ye<De;Ye++){let nt=ge+(Ie-ge)*Ye/De,He=de+(Ge-de)*Ye/De,at=Ae(.54,1.04);if(w($,nt,-.96,He,.79,at,.76,Ot([9015939,8746600,9471608,7502711]),q).rotation.y=Ae(0,3),w($,nt*.979,-2.01,He*.92,1.05,Ae(.7,2.7),.84,7432033,q),w($,nt,-.32,He,.65,Ae(.19,.44),.55,Ot([8494905,5601321,6850101])),He>2)for(let kt=0;kt<Ae(4,17);kt++)S($,x,6397490,nt+.09*Fe(kt),-.34-kt*.155,He+.74,.115,.212,.08).rotation.z=Fe(kt*3.61)}}}for(let xe=0;xe<46;xe++){let ae=(xe-22.5)*.448;if(bi(_e,ae)||_e===2&&ae>-.22&&ae<4.3)continue;let re=O($,ae,.018,.122*Fe(ae)+Ae(-.08,.08)),K=Ae(2.02,2.66);re.rotation.y=ht/2+Ae(-.028,.028),y(re,0,-.032,0,K,.105,Ae(.391,.431),Ot([15320219,16768953,16700061,14330758]),ne);for(let te of[-1,1])R(re,te*(K*.5-.156),.022,0,.038,.04,.021,5517347,8),R(re,te*(K*.5-.156),.035,0,.023,.026,.017,Ft,8)}for(let xe of[-1,1])for(let ae=0;ae<34;ae++){let re=Ae(-8,8),K=xe*Ae(1.55,4.2),te=Ae(.07,.45);bi(_e,re)||w($,re,te*.35,K,te*1.28,te,te*1.35,11578004,q)}}function Aa($,_e){let xe=O($,_e,-.05,5.2),ae=Qr(128,256,(ge,de,Ie)=>{ge.fillStyle="#80b4ae",ge.fillRect(0,0,de,Ie);for(let Ge=0;Ge<140;Ge++){ge.fillStyle=Ot(["#e4ffe594","#f7fff652","#508d9447"]);let De=Ae(0,Ie),Ye=Ae(0,de),nt=Ae(.3,4),He=Ae(10,110);ge.fillRect(Ye,De,nt,He),ge.fillRect(Ye,De-Ie,nt,He)}});ae.wrapT=Yi,ae.repeat.y=2;let re=new Pn(1.1,8,12,16),K=re.attributes.position;for(let ge=0;ge<K.count;ge++){let de=4-K.getY(ge);K.setZ(ge,.29*(1-Math.exp(-2*de))+.042*Fe(ge*3.866)),K.setX(ge,K.getX(ge)*(1+de*.055))}let te=Qr(2,128,(ge,de,Ie)=>{let Ge=ge.createLinearGradient(0,0,0,Ie);Ge.addColorStop(0,"white"),Ge.addColorStop(.37,"#ddd"),Ge.addColorStop(1,"black"),ge.fillStyle=Ge,ge.fillRect(0,0,de,Ie)}),we=new bt(re,new qt({map:ae,alphaMap:te,transparent:!0,opacity:.84,side:Lt,depthWrite:!1}));we.position.y=-3.96,xe.add(we),Ue.push(ae);let Re=O(xe);y(Re,0,.063,-.59,1.07,.048,1.18,9094840);for(let ge=0;ge<28;ge++)w(Re,Ae(-.61,.61),.016,Ae(-.4,.21),.13,.098,.14,15660251,!0);k(Re)}function Ht($,_e,xe,ae,re){let K=O($,_e,ae,xe),te=O(K);R(te,0,.054,0,.62,.69,.1,No,16),R(te,0,.113,0,.5,.55,.053,$r,16);let we=O(K,0,1.16,0),Re=O(we);if(S(Re,new Fr(.245),16769944,0,0,0,.74,1.6,.74,!0),S(Re,new qn(.455,.02,6,32),16771500,0,0,0,1,1,1,!0),re===2){R(te,0,1.95,0,.25,.42,.48,Ft);for(let ge of[-.64,.64])y(te,ge,1.14,0,.12,2.3,.16,Pt);y(te,0,2.25,0,1.69,.16,.28,Mf)}re!==5&&(K.rotation.y=-ht/2),k(te),k(Re),Z(we,0,0,0,2.25),Pe.push({jewel:we,i:re,glyph:K})}for(let[$,{x:_e,z:xe}]of hn.entries()){let ge=function(De,Ye=1.35){let nt=O(ae);return st.push({g:nt,i:$,pos:De,r:Ye}),nt},ae=O(F,_e,0,xe),re=O(ae),K=O(ae),te=O(ae);je.push(ae);let we=O(ae);Us(we,$),k(we),oc(we,$);let Re=[new ii(new Ai(1,0,0),9.03-_e),new ii(new Ai(-1,0,0),9.03+_e)];if(we.children.forEach(De=>{De.material=De.material.clone(),De.material.clippingPlanes=Re}),ue.push({i:$,g:re}),$===0){let De=ge(4,.69);Vi(De,4,0),k(De),At(te,1.64,4.29,1.37),Ve(K,ae,5.2,-4.15)}if($===1&&(Ve(K,ae,2.86,-4.05),At(te,6,4.17,1.15),At(K,-3.75,-4.36,1.09)),$===2){At(K,4.35,-4.32,1.43);let De=ge(2.6,1.84);for(let He=0;He<5;He++){y(De,2.6,.217+He*.436,0,3.29,.428,3.96,11513507,q);for(let at of[-1,1])y(De,2.6,.213+He*.435,at*1.98,3.34,.089,.1,Ft)}for(let He of[-1,1])y(De,1,1.08,He*1.82,.25,2.17,.276,Pt);y(De,2.6,2.147,0,3.43,.079,4.02,Pt);let Ye=O(De,.948,1.09,0);Ye.rotation.y=-ht/2;for(let He of[.56,.68,.76])Ut(Ye,0,0,0,He,.026,Ft);for(let He=0;He<24;He++){let at=He*ht/12;y(Ye,.618*Tt(at),.618*Fe(at),.033,He%3?.058:.143,.026,.037,16765793,!0).rotation.z=at}for(let He of[-1,1])for(let at=0;at<3;at++)y(Ye,1.22*He,.35*(at-1),.013,.074,.074,.054,16767618,!0).rotation.z=.785;for(let He of[.36,2.36])y(Ye,.216*Tt(He),.216*Fe(He),.054,.52,.047,.056,Ft).rotation.z=He;A(Ye,0,0,.083,.073,.073,.069,16771728,!0),k(De);let nt=O(ae);Qn(nt,-1.15,0,2,14756896),nt.scale.y=.224,ue.push({i:$,g:nt}),k(nt),Ut(re,-1.15,.4,0,.69,.021,16772507,!0).rotation.x=ht/2,ue.push({i:$,g:Z(ae,-1.15,.48,0,1.29)})}$===3&&(Ve(K,ae,5.3,-4.23),Ht(ae,-5,0,0,5)),$===4&&(Ve(K,ae,5.8,-4.1,!0),At(te,3,4.25,1.26));for(let De of[-1,1]){let Ye=De>0?te:K,nt=Ot(it[$]);for(let He=0;He<(d?14:22);He++){let at=Ae(-8.4,8.4),kt=De*Ae(1.32,4.63);bi($,at)||Math.abs(at+hn[$].x-Si[$].x)<1.54||fi(Ye,at,kt,Ae(.2,.78),Ot(it[$]))}for(let He=0;He<6;He++){let at=Ae(-7.24,7.24),kt=De*Ae(3.55,5.07);bi($,at)||Math.abs(at+hn[$].x-Si[$].x)<1.54||fi(Ye,at,kt,Ae(.74,2.14),He%3?nt:Ot(it[$]))}for(let He=0;He<12;He++){let at=Ae(-8.68,8.68),kt=De*Ae(2.03,4.37);bi($,at)||Math.abs(at+hn[$].x-Si[$].x)<1.54||Qn(Ye,at,kt,Ae(.212,.74)*Math.min(2,Math.abs(kt)-1.4),Ot([15746592,15160622,16357160]))}for(let He=0;He<3;He++){let at=-5.8+He*.63;fi(Ye,at,De*(2.04+He*.31),.67+.21*He,it[$][He])}for(let He of[-3.05,3.72]){let at=De*3.88;R(Ye,He,2.65,at,.066,.123,5.45,Pt);for(let kt of[4.73,5.32])R(Ye,He,kt,at,.109,.109,.09,Ft)}}for(let De of[-3.05,3.72]){let Ye=Ze(K,[[De,5.31,-3.88],[De+.21,4.02,0],[De,5.31,3.88]],.018,4663331);for(let nt=0;nt<16;nt++){let He=Ye.getPoint((nt+.5)/16);R(K,He.x,He.y-.064,He.z,.031,.055,.13,Pt,8),A(K,He.x,He.y-.18,He.z,.072,.102,.072,16773037,!0);let at=Z(ae,He.x,He.y-.18,He.z,.83);et.push({g:at,i:$})}}let[de,Ie]=Kh[$];Ht(ae,de,Ie,$===2?2.18:0,$),k(re),k(te),k(K),st.push({i:$,g:te,foreground:!0}),Aa(ae,$%2?-4.83:1.81);for(let De of[-1,1])for(let Ye of[-5,5])W(ae,Ye,.031,De*3.78,7.25,3.18);let Ge=O(ae);for(let De=0;De<18;De++){let Ye=Ae(-8,8),nt=Ot([-1,1])*Ae(1.49,2.8);bi($,Ye)||fi(Ge,Ye,nt,Ae(.33,1.43),16777199)}if(k(Ge),Ne.push(Ge),Jh[$].forEach(([De,Ye,nt=0],He)=>{let at=O(ae,De,.55,Ye),kt=O(at);at.userData.height=nt,A(kt,0,0,0,.107,.176,.105,16774591,!0);for(let os of[-1,1])A(kt,os*.113,.084,0,.084,.117,.026,16764513,!0).rotation.z=-os*.58;k(kt),Z(at,0,0,0,1.52),Ce.push(at)}),$<4){let De=O(F,_e+10,.09,xe),Ye=O(De);for(let nt of[-1,1]){y(Ye,nt*.93,0,.1,2.06,.075,.142,16769688,!0);for(let He=0;He<10;He++)w(Ye,nt*(.14+He*.18),.07,.21,.024,.096,.024,16774844,!0)}for(let nt of[-1,1])y(Ye,nt*1.05,-.15,0,.23,.36,.61,Ft),y(Ye,nt*1.05,-.14,.34,.16,.11,.12,16771227,!0);k(Ye),Z(De,0,.1,.2,3.3),rt.push(De)}}let Hn=O(F),Ra=[],ei=[],Wn=[],Rn=16766595,lc=4425593,Ca=8844543,Os=($,_e,xe,ae,re=.34)=>{Ut($,_e,xe,ae,re,.039,Rn,!0).rotation.x=ht/2,Ut($,_e,xe-.01,ae,re+.072,.028,Ft).rotation.x=ht/2;for(let K=0;K<4;K++)w($,_e+(re+.075)*Tt(K*ht/2),xe,ae+(re+.075)*Fe(K*ht/2),.06,.09,.06,16773051,!0)},cc=($,_e,xe)=>{let ae=O(Hn,$,_e,xe);return Ra.push(ae),ae};function H0($,_e,xe,ae){let re=O($,_e,0,xe),K=[[11354964,16089709,16172177],[10769191,15504180,16237650],[6388854,12572091,16774606],[6705800,11766717,16760739],[2385497,8302173,14276729]][ae];for(let te=0;te<7;te++){let we=te*2.4;Ze(re,[[0,1,0],[.43*Tt(we),.19,.45*Fe(we)],[1.43*Tt(we),-.06,1.33*Fe(we)]],.126,Pt,ne)}for(let te=0;te<8;te++){let we=te*2.4,Re=Ae(1.6,3.23),ge=Ae(3.4,5.38),de=Re*Tt(we),Ie=Re*Fe(we),Ge=[[0,0,0],[.31,1.6,.02],[.27+de*.22,2.47,Ie*.32],[de*.73,ge-.82,Ie*.74],[de,ge,Ie]];Ze(re,Ge,te===0?.275:.134,Pt,ne);for(let De=0;De<3;De++){let Ye=de+Ae(-.81,.81),nt=ge+Ae(-.5,.39),He=Ie+Ae(-.81,.81);Y(re,Ge[3],[Ye,nt,He],.051,Pt);for(let at=0;at<(d?11:23);at++){let kt=at*2.4,os=Ae(.22,1.26),br=Ae(-.31,.46)-os*.32;S(re,_n,K[br>.01?2:br>-.42?1:0],Ye+Tt(kt)*os,nt+br,He+Fe(kt)*os,Ae(1.15,2.1),Ae(.96,1.8),1,wn).rotation.set(Ae(.76,2.3),-kt,Ae(-1,1),"YXZ")}}if(te%2===0){let De=ge-Ae(1.34,2.24);Y(re,[de,ge,Ie],[de,De,Ie],.014,Ft),R(re,de,De,Ie,.109,.11,.26,16768393,8,!0);for(let Ye of[-.14,.14])R(re,de,De+Ye,Ie,.14,.14,.06,Ft,8)}}}for(let{x:$,z:_e,y:xe,sign:ae,i:re}of Si){let K=cc($,xe,_e),te=O(K),we=new Ki;for(let de=0;de<90;de++){let Ie=de*Cs/90,Ge=1.02+.017*Fe(7*Ie)+.012*Tt(11*Ie);we[de?"lineTo":"moveTo"](5.62*Ge*Tt(Ie),4.52*Ge*Fe(Ie))}for(let[de,Ie,Ge,De]of[[.29,-.07,ee,11058563],[xe+1.92,-.43,q,8549991]]){let Ye=new Or(we,{depth:de,bevelEnabled:!0,bevelThickness:.074,bevelSize:.11,bevelSegments:2});S(te,Ye,De,0,Ie-de,0,1,1,1,Ge).rotation.x=-ht/2}for(let de=0;de<(d?52:100);de++){let Ie=de*Cs/100,Ge=Tt(Ie)*5.62,De=Fe(Ie)*4.52;if(ba(Ge)<1.2&&ae*De>0)continue;let Ye=Ae(.9,2.4);S(te,new Ji(1,d?0:1),Ot([9798257,11772812,7893606]),Ge,-Ye-.33,De,.64,Ye,.61,q).rotation.y=Ie,w(te,Ge,-.24,De,.51,.32,.48,Ot([5665072,8690999,5400131]));for(let nt=0;nt<Ae(3,14);nt++)S(te,_n,Ot([5141053,7379259,11843148]),Ge*1.095+.12*Fe(nt*2),-.28-nt*.21,De*1.13,.89,.86,1,wn).rotation.set(ht,Ie,Fe(nt)*.67)}for(let de=0;de<46;de++){let Ie=de*Cs/46,Ge=Ae(.63,.95),De=Tt(Ie)*Ge*5.6,Ye=Fe(Ie)*Ge*4.48;ba(De)<1.46||ba(Ye)<1.22||fi(te,De,Ye,Ae(.23,1.05),Ot(it[re]),de%3!==0)}for(let de=0;de<(d?144:330);de++){let Ie=de*2.4,Ge=Math.sqrt(Ae(.17,.98)),De=5.53*Tt(Ie)*Ge,Ye=4.48*Fe(Ie)*Ge;if(ba(Ye)<.96||ba(De)<1.13)continue;let nt=S(te,_n,Ot([5278024,7507765,9942324,9807178]),De,.016,Ye,.36,Ae(.23,1),.7,wn);nt.rotation.y=de*2.4,nt.rotation.z=.56*Fe(de*1.4),de%6===0&&A(te,De,.16,Ye,.057,.062,.056,Ot([16768426,16767869,16774340]))}H0(te,-2.35,-ae*2.25,re);for(let de of[-1,1]){let Ie=de*.71;Ze(te,Array.from({length:23},(Ge,De)=>[Ie+.043*Fe(De*1.14),-xe+(xe+.76)*De/22,ae*4.93]),.069,$r);for(let Ge=0;Ge<xe*3;Ge++){let De=S(te,_n,9616980,Ie,-Ge/3,ae*5.04,.94,1.1,1,wn);De.rotation.z=de*1.16,De.rotation.y=ae*.36}for(let Ge of[-xe+.27,.44])R(te,Ie,Ge,ae*4.93,.106,.106,.156,Ft)}for(let de=0;de<xe/.34;de++){let Ie=-de*.34;Y(te,[-.84,Ie,ae*4.94],[.84,Ie,ae*4.94],.062,de%4?Pt:Ft)}for(let de=0;de<16;de++)y(te,0,-xe-.087,ae*(4.43+de*.371),3.16,.17,.365,14003591,ne);Os(te,0,.07,ae*3.48,.5),Os(te,0,-xe+.07,ae*5.66,.55),k(te),W(K,-2.35,.042,-ae*2.25,5.9,5),Z(K,0,-xe+.48,ae*5.18,1.66);let Re=O(K,2.34,0,-ae*3.85);Re.rotation.y=ae===1?ht:0,Re.translateZ(-5.2),Aa(Re,0);let ge=new Ur({map:Oe,color:15990777,transparent:!0,depthWrite:!1,opacity:.19});for(let de=0;de<7;de++){let Ie=new gs(ge);K.add(Ie),Ie.position.set(2.34+Ae(-1.5,1.5),-5-Ae(0,3),-ae*4.5),Wn.push(Ie)}}for(let[$,_e]of wo.entries()){let xe=cc((_e[0]+_e[1])/2,0,_e[2]+(_e[5]||0)*.5),ae=O(xe,-xe.position.x,0,-xe.position.z),re=$===0?36:128;for(let K=0;K<re;K++){let te=(K+.5)/re,we=ci(_e,K/re),Re=ci(_e,(K+1)/re),ge=ci(_e,te),de=O(ae,ge.x,ge.y-.079,ge.z);de.rotation.y=-Math.atan2(Re.z-we.z,Re.x-we.x);let Ie=Math.hypot(Re.z-we.z,Re.x-we.x);y(de,0,0,0,Ie+.002,.16,Ae(2.78,2.93),Ot([11831401,13673343,15187856,12881512]),ne).rotation.z=Math.atan2(Re.y-we.y,Ie);for(let Ge of[-1,1])R(de,0,.09,Ge*1.155,.029,.034,.021,Ft,6),K%5===0&&(R(de,0,.39,Ge*1.31,.059,.083,1.16,Pt,8),R(de,0,.91,Ge*1.31,.09,.09,.12,Ft,8),K%15===0&&A(de,0,1.05,Ge*1.31,.085,.117,.085,16768392,!0))}for(let K of[-1,1])for(let te of[.82,-.22]){let we=Array.from({length:61},(Re,ge)=>{let de=ci(_e,ge/60),Ie=ci(_e,ge/60+.001),Ge=Math.atan2(Ie.z-de.z,Ie.x-de.x);return[de.x-K*1.31*Fe(Ge),de.y+te-.077*ba(Fe(ht*ge*re/300)),de.z+K*1.31*Tt(Ge)]});Ze(ae,we,te>0?.028:.105,9398085,ne)}k(xe)}for(let $ of Wl){let _e=cc(($[0]+$[1])/2,0,$[2]),xe=O(_e,-_e.position.x,0,-_e.position.z),ae=Array.from({length:80},(re,K)=>{let{x:te,y:we,z:Re}=ci($,K/79,!0);return[te,we-.09,Re]});Ze(xe,ae,.11,13599563,me),Ze(xe,ae.map(([re,K,te])=>[re,K+.087,te]),.034,16768898,!0),Ze(xe,ae.map(([re,K,te])=>[re,K-.42,te]),.068,$r);for(let re=0;re<80;re+=2){let[K,te,we]=ae[re];R(xe,K,te-.25,we,.046,.046,.37,Ft,8),re%10===6&&(R(xe,K,te-1.04,we,.086,.108,1.16,$r),A(xe,K,te-1.66,we,.11,.16,.11,Rn,!0))}for(let re of[0,79]){let[K,te,we]=ae[re];Os(xe,K,te+.116,we,.76);for(let Re=0;Re<3;Re++){let ge=ae[re?79-Re:Re];w(xe,ge[0],ge[1]+.42,ge[2],.059,.093,.059,16772511,!0)}Z(_e,K-_e.position.x,te+.42,we-_e.position.z,1.94)}k(xe)}for(let $ of Hl){let[_e,xe,ae,re]=$,K=(xe-_e)/2/Fe(.87),te=K*Tt(.87)+1.31,we=cc((_e+xe)/2,re,ae),Re=O(we);for(let Ie of[-1,1]){let Ge=Ie*(xe-_e)*.5;for(let De of[-1,1]){let Ye=[[Ge,0,De*1.52],[Ge*.95,te*.61,De*1.32],[Ge*.66,te,De*.65],[0,te+.22,0]];Ze(Re,Ye,.141,Pt,ne),Ze(Re,Ye.map(([nt,He,at])=>[nt,He+.145,at]),.033,Ft),R(Re,Ge,.21,De*1.52,.21,.32,.42,No)}Os(Re,Ge,.08,0,.57)}Ut(Re,0,te,0,.22,.065,Ft),k(Re);let ge=O(we,0,te,0),de=O(we);R(ge,0,-.5,0,.046,.046,1,Pt,10),k(ge),Ut(de,0,0,0,.22,.047,Rn,!0),k(de),Z(de,0,0,0,1.51),ei.push({line:$,g:we,rope:ge,hook:de,H:te})}let vu=O(Hn,17,.08,-28),_u=O(vu);R(_u,0,0,0,1.24,1.27,.16,$r);for(let $ of[.49,.79,1.16])Ut(_u,0,.093,0,$,.024,Ca,!0).rotation.x=ht/2;k(_u);let W0=Z(vu,0,.34,0,2.8,Ca),hc=O(Hn),Lf=O(hc);for(let $ of[.42,.33,.24])Ut(Lf,0,.05,0,$,.017,Ca,!0).rotation.x=ht/2;k(Lf),Z(hc,0,.73,0,2.25,Ca);let yu=O(vu,0,.14,0);for(let $=0;$<6;$++){let _e=$*ht/3;S(yu,_n,9764852,.7*Tt(_e),.04,.7*Fe(_e),.76,.94,.16,!0).rotation.set(ht/2,0,_e-ht/4)}k(yu);let j0=Array.from({length:19},()=>{let $=new bt(x,new qt({color:16768641}));return Hn.add($),$});function X0($,_e,xe){Hn.visible=xe<.66,Ra.forEach(ae=>ae.visible=Math.hypot(ae.position.x-$.x,ae.position.z-$.z)<(d?24:o?35:54)),Wn.forEach((ae,re)=>{ae.scale.setScalar(4+Fe(_e+re)),ae.position.y=-6.3+1.55*Fe(re*4.1+_e*.75)});for(let{line:ae,g:re,rope:K,hook:te,H:we}of ei){let Re=$.swing?.line===ae,ge=Re?$.x-re.position.x:ae[$.x>re.position.x?1:0]-re.position.x;te.position.set(ge,Re?$.y-re.position.y+1.31:1.31+.05*Fe(_e*2.4),0);let de=te.position.clone().sub(K.position);K.scale.y=de.length(),K.quaternion.setFromUnitVectors(new Ai(0,-1,0),de.normalize())}j0.forEach((ae,re)=>{if(ae.visible=!!$.rail,$.rail){let K=(_e*2.5+re*.05263)%1,te=ci($.rail.line,vt($.rail.t-$.rail.d*.073*K,0,1),!0);ae.position.set(te.x+.21*K*Fe(re*13),te.y+.61*K*(1-K),te.z+.31*K*Tt(re*5)),ae.scale.setScalar(.05*(1-K))}}),yu.rotation.y=$.env*1.68,W0.material.opacity=$.wind?1:.5+.15*Fe(_e*3),hc.visible=!!$.echo,$.echo&&hc.position.set($.echo.x,$.echo.y+.19,$.echo.z)}let Pf=Z(F,85.8,6.58,-4.1,7),ko=O(F,85.8,6.58,-4.1);for(let $=0;$<8;$++){let _e=new bt(new so(.88,23,10,1,!0),new qt({color:16770725,transparent:!0,opacity:.115,depthWrite:!1,blending:rr,side:Lt})),xe=O(ko);xe.rotation.y=$*ht/4,_e.rotation.z=ht/2,_e.position.x=11.5,xe.add(_e)}let uc=O(F,4,1.76,0),Mu=new bt(new ro(1,48),new qt({color:16770967,transparent:!0,opacity:.23,side:Lt,depthWrite:!1,blending:rr}));return uc.rotation.y=-ht/2,Mu.scale.set(1.49,1.85,1),uc.add(Mu),Z(uc,0,0,0,3.8),{root:F,tick($,_e,xe,ae,re){En.value=_e,pe.forEach((K,te)=>K.rotation.z+=($.freeze?0:xe)*(.24+.15*te+($.flags[[0,1,3][te]]?.59:0))),Ue.forEach((K,te)=>K.offset.y=_e*(.64+te*.04)),Ce.forEach((K,te)=>{K.visible=!$.collected.has(te)&&!$.side,K.position.y=K.userData.height+.71+.138*Fe(_e*2.28+te),K.rotation.y=.62*Fe(_e*2.93+te)}),Pe.forEach(({jewel:K,i:te,glyph:we})=>{we.visible=ae<.62,K.position.y=(te===2?1:1.21)+.084*Fe(_e*2.3+te),K.rotation.y=_e*1.23,K.visible=te===5?!$.twin&&!$.flags[3]:!$.flags[te]}),rt.forEach((K,te)=>{K.visible=ae>.76&&$.flags[te]&&Math.abs(K.position.x-$.x)<13,K.scale.setScalar(vt((ae-.76)*5.6,0,1)),K.position.z=5.24,K.children[1].material.opacity=.6+.29*Fe(_e*3)}),uc.visible=$.flags[0]&&$.i===0&&ae<.5,Mu.material.opacity=.19+.09*Fe(_e*3.9),Pf.material.opacity=.16+re*.84,ko.visible=re>0,ko.rotation.y=_e*.58,ko.scale.setScalar(re),Ne.forEach((K,te)=>{K.scale.y=.001+Math.max(re,$.flags[te]?.54:0),K.visible=K.scale.y>.01})},cull($,_e,xe,ae,re,K,te,we){je.forEach((Re,ge)=>{Re.visible=xe>.66?Math.abs(ge-$.i)<2:Math.hypot(Re.position.x-ae,Re.position.z-re)<(d?23:o?33:50)}),ue.forEach(({g:Re,i:ge})=>Re.visible=xe<.66),X0($,_e,xe),Pf.visible=ko.visible=$.i===4&&we>0,st.forEach(({g:Re,i:ge,pos:de,r:Ie,foreground:Ge})=>{Ge?Re.visible=xe<.66&&!($.i===ge&&K.z>2.4&&$.v+K.z>3.15&&$.v<4.5&&K.y<4.75&&!te.final):Re.visible=xe<.61&&!($.i===ge&&ba($.v)<2&&Math.abs(de-$.u)<Ie+Math.abs(K.x)*.92&&(de-$.u)*K.x>0)}),et.forEach(({g:Re,i:ge})=>Re.visible=xe<.62&&ge===$.i)}}}let Le={value:-2},Se={value:100},ve={value:new Ai},Be={value:new Me},Ke=new WeakSet;function gt(F){F.traverse(ue=>{let pe=ue.material;if(!ue.isMesh||!pe||pe.transparent||Ke.has(pe))return;Ke.add(pe);let Ue=pe.onBeforeCompile,Ce=pe.customProgramCacheKey();pe.customProgramCacheKey=()=>Ce+"-windvale",pe.onBeforeCompile=function(Pe,Ne){Ue.call(this,Pe,Ne),Object.assign(Pe.uniforms,{groundCut:Le,eyeDepth:Se,heroUV:ve,windowSize:Be}),Pe.fragmentShader=`uniform float groundCut;uniform float eyeDepth;uniform vec3 heroUV;uniform vec2 windowSize;
`+Pe.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (eyeDepth>0. && 1./gl_FragCoord.w < eyeDepth-.08) {
        vec2 delta=(gl_FragCoord.xy-heroUV.xy)/windowSize.y;
        float keep=smoothstep(.105,.25,length(delta));
        if(delta.y>groundCut&&keep<fract(dot(gl_FragCoord.xy,vec2(.375,.625))))discard;
      }`)}})}for(let F of[ne,me,ie,q,le])gt(new bt(j,F));let ut=[],dt=-1,ze=null;function Qe(){if(!(dt<0)){if(dt===0)Yh(ze.root,J,[m]),ze=null,m=null;else{let F=ut[dt];Yh(F.root,J,[F.sky,F.panorama,...F.extra]),ut[dt]=null}n.background=null,t.renderLists.dispose(),dt=-1}}function xt(F){if(F!==dt){if(Qe(),dt=F,as=0,cu=32140+F*317,F)ut[F]=M0(F,{camera:i,scene:n,group:O,batch:k,mesh:S,box:y,rock:w,orb:A,beam:Y,cyl:R,glow:Z,texture:Qr,rand:Ae,timber:ne,metal:me,slate:q,lite:d,core:J,release:Yh,reseed:ue=>{cu=ue}}),n.background=ut[F].sky;else{ze=fe(O(n)),gt(ze.root);let ue=ze;n.background=new Xe(16768692),p("garden",d).then(pe=>{if(ue!==ze){pe.dispose();return}pe.colorSpace=Wt,m=pe,v(),n.background=pe}).catch(()=>{})}n.fog.color.set(F===1?5532051:F===2?7755928:16768692)}}let tn=_.scene;tn.traverse(F=>{if(!F.isMesh)return;F.castShadow=F.receiveShadow=!0;let ue=F.material;/wool|lining|silk/.test(ue.name)&&(ue.map=ue.bumpMap=Q,ue.bumpScale=.016,ue.roughness=.87,ue.color.multiplyScalar(2.34)),ue.name.includes("leather")&&(ue.bumpMap=H,ue.bumpScale=.014,ue.roughness=.54)});let qe=O(n),_t=O(qe);_t.add(tn);let pt={};tn.traverse(F=>{F.isBone&&(pt[F.name]=F,F.userData.base=F.quaternion.clone())});let Un=W(n,0,.04,0,1.28,1.12),Ri=Z(_t,.42,.26,.14,.94),X=17,Bt=new St,rn=new Float32Array(X*6),Nt=[];for(let F=2;F<X*2;F+=2)Nt.push(F-2,F,F+1,F+1,F-1,F-2);Bt.setIndex(Nt),Bt.setAttribute("position",new It(rn,3));let pi=new bt(Bt,new Ms({color:16723228,side:Lt}));pi.frustumCulled=!1,_t.add(pi);let ki=[];for(let F=0;F<X;F++)ki.push(F/12,0,F/12,.18);Bt.setAttribute("uv",new Je(ki,2)),pi.material.map=Q,pi.castShadow=!0;let _r=540,yr=new Float32Array(_r*3),wa=[];for(let F=0;F<_r;F++)wa.push([Ae(-13,13),Ae(-2,8),Ae(-11,11)]);let is=new St;is.setAttribute("position",new It(yr,3));let rs=new Ys(is,new _s({size:.102,map:Oe,transparent:!0,depthWrite:!1,opacity:.92,color:16771997,blending:rr}));rs.frustumCulled=!1,n.add(rs);let ss=new Ai,Vn=new Ai,Ps=new Ai,Ds=ht/2,Ea=0,as=0,gu=0,Ns=0,Mr=new Jt,sc=new Ln,Gi=new xi(1,1,{depthTexture:new Zs(1,1),type:_i});Gi.texture.colorSpace=Wt;let ac=new to,xu=new nr(-1,1,1,-1,0,2),D={src:{value:Gi.texture},depth:{value:Gi.depthTexture},px:{value:new Me},focus:{value:5},fold:{value:0},tint:{value:new N(1,1,1)},hurt:{value:0},dark:{value:0}},se=new ai({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,fragmentShader:`
 uniform sampler2D src,depth;
 uniform vec2 px;
 uniform float focus,fold,hurt,dark;
 uniform vec3 tint;
 varying vec2 v;
 void main(){
  vec3 center=texture2D(src,v).rgb;
  float d=texture2D(depth,v).r;
  float z=16.2/(180.-d*179.91);
  float coc=clamp(abs(1.-focus/max(.1,z))-.23,0.,1.)*(1.-smoothstep(.0,.43,fold));
  float radius=.49+coc*2.47;
  vec3 col=center*2.,glare=vec3(0.);
  vec2 dir=vec2(1.,0.);
  for(int j=0;j<9;j++){
   dir=mat2(-.737,.675,-.675,-.737)*dir;
   float t=sqrt((float(j)+.5)/9.);
   vec3 c=texture2D(src,v+dir*t*radius*px).rgb;
   col+=c;
   vec3 b=texture2D(src,v+dir*t*11.*px).rgb;
   glare+=max(b-.64,0.);
  }
  col=col/11.+glare*.056;
  vec2 q=(v-.5)*vec2(1.13,1.);
  float edge=dot(q,q);
  float l=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(l),col,1.12);
  col=col*(.83+.37*smoothstep(.015,.62,l))*tint+vec3(.002,.005,.011);
  col+=vec3(1.,.52,.15)*exp(-length((v-vec2(.13,.98))*vec2(5.,4.)))*.21*(1.-dark);
  col*=1.-.73*edge;
  col+=vec3(1.,.13,.05)*hurt*edge;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`});ac.add(new bt(new Pn(2,2),se));let he=[[1.03,1.02,1],[1.16,.99,.94],[1,.98,1.22],[.83,1.08,1.19],[1.14,.91,.96]];function ye(F,ue,pe,Ue,Ce,Pe){let Ne=r.width,je=r.height;if(!u.post){t.setRenderTarget(null),t.render(n,i);return}Gi.setSize(Ne,je),D.focus.value=F,D.fold.value=ue,D.px.value.set(1/Ne,1/je),D.tint.value.lerp(new Ai(...he[pe]).multiplyScalar(1+.14*Pe),.055),D.hurt.value=Ue,D.dark.value=Ce?1:0,t.setRenderTarget(Gi),t.render(n,i),t.setRenderTarget(null),t.render(ac,xu)}function oe(F,ue,pe,Ue){let Ce=F.level||0,Pe=Ce===1;xt(Ce),Ns+=ue;let Ne=Ns,je=F.fold,rt=Ce||pe.night,st=F.flags[4]?vt(Ue/4,0,1):0,et=F.speed>.008&&F.ground;et&&(Ea+=ue*13),Ds+=Math.atan2(Fe(Math.atan2(...F.dir)-Ds),Tt(Math.atan2(...F.dir)-Ds))*(1-Math.exp(-ue*15)),qe.position.set(F.x,F.y+.055,F.z),_t.rotation.y=Ds;let Et=F.terrain?.h??-10;Un.position.set(F.x,Et+.096,F.z),Un.scale.setScalar(vt(1-.14*(F.y-Et),.18,1)),Un.visible=!F.swing&&!F.climbing&&!F.rail&&Et>-9,_t.position.y=et?.056*Math.abs(Tt(Ea)):.017*Fe(Ne*2.6);let At=et?Fe(Ea):0,Ve=(ct,sn,_n=0)=>{let it=pt[ct];it.quaternion.copy(it.userData.base).multiply(sc.setFromEuler(new zn(sn,0,_n)))};if(Ve("Boot_L",F.ground?At*.69:.68),Ve("Boot_R",F.ground?-At*.69:-.32),Ve("Arm_L",F.swing?-2.53:-At*.51),Ve("Arm_R",F.swing?-.65:At*.39),Ve("Lantern",-.58*At),Ve("Head",.052*Fe(Ne*1.9),.045*Fe(Ne*1.8)),Ve("Chest",et?-.095:0),F.climbing){let ct=Fe(9*F.y);Ve("Arm_L",-2.69+.37*ct),Ve("Arm_R",-2.69-.37*ct),Ve("Boot_L",.36+.51*ct),Ve("Boot_R",.36-.51*ct)}F.wet&&(Ve("Chest",-.75),Ve("Arm_L",Fe(Ne*4),.78),Ve("Arm_R",-Fe(Ne*4),-.78),Ve("Boot_L",.5*Fe(Ne*6)),Ve("Boot_R",-.5*Fe(Ne*6))),F.rail&&(Ve("Arm_L",-.15,1.04),Ve("Arm_R",-.19,-1.13),Ve("Boot_L",.47),Ve("Boot_R",-.42),Ve("Chest",-.31,.16*Fe(Ne*5))),F.swing&&(Ve("Arm_R",-2.52),Ve("Boot_R",.32),Ve("Chest",.22*Tt(F.swing.t*ht))),F.dash>0&&Ve("Chest",-.44),F.slam&&Ve("Chest",-.68),Ri.material.opacity=.73+.12*Fe(Ne*11);for(let ct=0;ct<X;ct++){let sn=ct/(X-1),_n=sn*8-Ne*7,it=(F.rail?1.84:et||F.swing?1.28:.84)*sn,fi=-.26-.65*sn+.16*sn*Fe(_n*.67),An=.86+sn*(et||F.rail||F.swing?.045:-.38)+sn*.13*Fe(_n),Qn=-.2-it;rn.set([fi,An+.085,Qn,fi+.06*Fe(_n),An-.11,Qn-.053],ct*6)}Bt.attributes.position.needsUpdate=!0,Bt.computeVertexNormals(),Ce||ze.tick(F,Ne,ue,je,st);let Ze=d?160:_r;is.setDrawRange(0,Ze);for(let ct=0;ct<Ze;ct++){let[sn,_n,it]=wa[ct],fi=F.turn?1-Math.abs(.5-je)*2:0;yr[ct*3]=sn+.44*Fe(Ne+ct)+fi*Fe(ct*4),yr[ct*3+1]=Pe?9-(_n+2+Ne*(1.5+ct%4*.27))%12:(_n+2+Ne*(.114+st*.25))%10-2,yr[ct*3+2]=it+.41*Tt(Ne+ct)}is.attributes.position.needsUpdate=!0,rs.material.color.set(Pe?13301247:Ce?16759551:16771997),rs.material.size=(Pe?.208:.135)+.29*st+Fe(je*ht)*.45;let Ut=pe.final?vt(Ue/5,0,1):0,Vi=F.x,Ci=F.z,Tn=vt((F.wet?.26:F.hanging?.19:F.climbing?.23:F.rail?.43:F.swing?.22:Ce===2?.36:Pe?.26:.404)+F.pitch+(pe.lensPitch??pe.pitch)+.18*Ut,-.13,1.22)*(1-je),fn=u0(F.yaw,pe.yaw,F.swing?1.41*Fe(ht*F.swing.t)**.65:0,Ut,je),wn=((F.wet?6.3:Ce===2?9.4:Pe?8.4:6.58)+(F.rail?.96*Fe(ht*F.rail.t):F.swing?2.4*Fe(ht*F.swing.t):0))*(pe.lensZoom??pe.zoom)+Ut*10,En=(1-je)*wn+je*Math.max(9.7,8.8/a)*(pe.lensZoom??pe.zoom),Ii=(1-je)*wn*(F.rail?.89:1.018)+je*48,Li=pe.on?0:je*1.25+(1-je)*(F.climbing?.08:F.rail?1.7:1.36);ss.set(F.x+(pe.pan||0)*je+Li*Tt(F.yaw),F.y+1.13+2.24*Ut-(F.swing?.31*Fe(F.swing.t*ht):0)+(F.climbing?.68:0),F.z+Li*Fe(F.yaw)*(1-je)),!as||Math.abs(ss.y-Vn.y)>10||Math.abs(ss.x-Vn.x)>5||F.turn||je>0||pe.on||pe.final||ue>.18?(Vn.copy(ss),as=1):Vn.lerp(ss,1-Math.exp(-ue*12)),Ps.set(Fe(fn)*Tt(Tn),Fe(Tn),Tt(fn)*Tt(Tn)).multiplyScalar(Ii),i.position.copy(Vn).add(Ps),i.lookAt(Vn),i.near=.09,i.far=180,i.aspect=a,Mr.aspect=a,Mr.near=i.near,Mr.far=180,Mr.fov=Math.atan(En/(Ii*2))*360/ht,Mr.updateProjectionMatrix(),s.left=-(s.right=En*a/2),s.top=-(s.bottom=-En/2),s.near=.09,s.far=180,s.updateProjectionMatrix();for(let ct=0;ct<16;ct++)i.projectionMatrix.elements[ct]=(1-je)*Mr.projectionMatrix.elements[ct]/Ii+je*s.projectionMatrix.elements[ct];if(i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),Be.value.set(r.width,r.height),ve.value.copy(qe.position),ve.value.y+=.76,Le.value=Pe?-.105:-2,Se.value=pe.on||je>.001?-1:-ve.value.clone().applyMatrix4(i.matrixWorldInverse).z/Ii,ve.value.project(i),ve.value.x=(ve.value.x+1)*r.width/2,ve.value.y=(ve.value.y+1)*r.height/2,m&&(m.offset.x=(1-m.repeat.x)*(.52+.38*Fe(fn+1.65)+.08*Fe(F.x*.21))),m&&(m.offset.y=vt(1-m.repeat.y-.05-(Tn-.2)*.48-.1*je,0,1-m.repeat.y)),n.backgroundIntensity=rt?.21+.41*st:.96+.15*st,n.fog.density=(.035-.031*je)*(pe.final?.55:1),n.fog.color.lerp(new Xe(rt?4486544:[16770235,16762769,14603775,9824239,16764847][F.i]),ue*2),E.intensity=rt?1:1.34,E.color.lerp(new Xe(rt?11649023:[14939647,16773850,13095423,12778236,16767944][F.i]),.055),M.intensity=(rt?1.12:2.91)+st*.65,C.intensity=rt?.54:1.24,M.color.lerp(new Xe(rt?11390975:[16772548,16764554,16768767,14876666,16762004][F.i]),.055),M.position.set(Vi+6,16+F.y,Ci-12),M.target.position.set(Vi,F.y,Ci),P.position.copy(qe.position),P.position.y+=.46,P.position.z-=.49,P.intensity=rt?2:1,rs.position.set(Vi,F.y,Ci),t.localClippingEnabled=je>.76,Ce){n.backgroundIntensity=1,n.fog.density=pe.final?.016:.025,n.fog.color.set(Pe?4155288:7688345),E.color.set(Pe?12377343:14796799),E.intensity=Pe?1.54:1.86,M.color.set(Pe?16768968:16767727),M.intensity=(Pe?1.96:2.05)+st*.66,C.intensity=1.45,n.background=ut[Ce].sky;let ct=ut[Ce].panorama;if(Pe&&ct?.ready&&!F.wet){let sn=vt(a*.39,.4,.98);ct.repeat.set(sn,Math.min(1,sn*2.5/a)),ct.offset.x=.5-.5*sn+.23*Fe(-fn-ht/2)+.12*Fe(F.x*.061),ct.offset.y=vt(.14-Tn*.55,0,1-ct.repeat.y),n.background=ct,E.color.set(11717373),E.intensity=1.57,M.color.set(16763020),M.intensity=2.23,C.color.set(16756566)}F.wet&&(n.fog.density=.057,n.fog.color.set(480884),n.background=n.fog.color,E.color.set(9236462),M.color.set(9760255),M.intensity=2.6,P.intensity=3.6),ut[Ce].draw(F,Ne,st)}else ze.cull(F,Ne,je,Vi,Ci,Ps,pe,st),je>.99&&(qe.position.z=7);pe.wide&&(n.fog.density*=.68),F.freeze>0?(M.color.set(10806527),C.color.set(6677503)):C.color.set(Ce===2?9622783:16767878),ye(Ii,je,F.i,F.hit,rt,st)}function Ee(){M.castShadow=t.shadowMap.enabled=!!u.shadow,M.shadow.mapSize.setScalar(u.shadow||1),M.shadow.map&&(M.shadow.map.dispose(),M.shadow.map=null);for(let F of[q,ne,ee])F.bumpMap=d?null:F.map,F.needsUpdate=!0;!u.post&&Gi.width>1&&(Gi.setSize(1,1),Gi.dispose()),b()}function We(F){if(F!==-1&&!ws[F])return;c=F;try{localStorage.setItem(wp,String(F))}catch{}let ue=c<0?l:c;ue!==h&&(d!==ws[ue].lite&&Qe(),h=ue,u=ws[h],d=u.lite,Ee())}return Ee(),{draw:oe,resize:b,renderer:t,bones:pt,scene:n,camera:i,setQuality:We,unload:Qe,get preset(){return c},get profile(){return u}}}var hu=class{constructor(){this.muted=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.music=e.createGain(),this.filter.connect(this.music).connect(this.master),this.track=new Audio("./assets/skysong.mp3"),this.track.loop=!0,this.source=e.createMediaElementSource(this.track),this.source.connect(this.filter);let t=this.noise=e.createBuffer(1,e.sampleRate*1.1,e.sampleRate),n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;this.master.gain.value=this.muted?0:.72,this.adapt(0,!1)}this.ctx.resume().catch(()=>{}),this.track.play().catch(()=>{})}adapt(e,t,n=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.filter.frequency.setTargetAtTime(t?1270:4400+e*1820,i,.38),this.music.gain.setTargetAtTime(n?.12:t?.39:.52+e*.055,i,.51)}toggle(){this.muted=!this.muted,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.04)}fx(e,t){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,s=(o,l,c,h=0,u=l,d="bandpass")=>{let p=n.createBufferSource(),g=n.createBiquadFilter(),_=n.createGain(),m=i+h;p.buffer=this.noise,g.type=d,g.frequency.setValueAtTime(l,m),g.frequency.exponentialRampToValueAtTime(u,m+o),_.gain.setValueAtTime(1e-4,m),_.gain.linearRampToValueAtTime(c,m+o*.18),_.gain.exponentialRampToValueAtTime(1e-4,m+o),p.connect(g).connect(_).connect(this.master),p.start(m,Math.random()*.05),p.stop(m+o)};if(e==="grind"){s(.43,3400,.066,0,1800),s(.24,730,.08,.02,1230);return}if(e==="swing"){s(1.3,510,.17,0,2600),s(.77,1730,.12,.54,320);return}if(e==="clasp"){s(.125,855,.14,0,293);return}if(e==="step"||e==="land"||e==="jump"){s(.15,420,.19,0,140,"lowpass"),s(.18,2600+Math.random()*2300,e==="land"?.089:.048,.022,850);return}e==="shift"&&(s(1,180,.19,0,4800),s(.62,6700,.065,.42,600));let a=t!=null?[523,659,784][t%3]:e==="light"?1220:e==="shift"?480:e==="final"?320:720;for(let o=0;o<4;o++){let l=n.createOscillator(),c=n.createGain(),h=i+o*.063;l.frequency.value=a*(1+o*.991),e==="shift"&&l.frequency.exponentialRampToValueAtTime(l.frequency.value*1.96,h+.89),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.066/(o+1),h+.034),c.gain.exponentialRampToValueAtTime(1e-4,h+1.7),l.connect(c).connect(this.master),l.start(h),l.stop(h+1.8)}}};var I0=0,xr=null,gr=null,ns=!1,es=!1,dr=!1,L0="sc.foldfall.guide.1";function Iv(){try{return!localStorage.getItem(L0)}catch{return!0}}function P0(){return navigator.maxTouchPoints>0||matchMedia("(any-pointer:coarse)").matches||z0()||innerWidth<=920}var be=r=>document.getElementById(r),Vt=new hu,Sa=new Set,zi=d0({getItem:r=>localStorage.getItem(r),setItem:(r,e)=>localStorage.setItem(r,e)}),ot=zi.active,R0=!1,du=()=>zi.load(ot),uu=()=>{gr||es||ns||!zi.save(ot,Te.save())&&!R0&&(R0=!0,pr("\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8FDB\u5EA6\u4EC5\u5728\u672C\u6B21\u6E38\u620F\u6709\u6548"))},wf=()=>ot?ql[ot]:ua,rc=r=>["\u7B2C\u4E00\u5173","\u7B2C\u4E8C\u5173","\u7B2C\u4E09\u5173"][r]+" \xB7 "+ga[r],D0=()=>zi.next!==ot?"\u524D\u5F80"+ga[zi.next]:du().flags?"\u7EE7\u7EED\u65C5\u9014":"\u5F00\u59CB\u5192\u9669",ui,Te,$n=!1,mr=0,Bo=0,di=!1;var tt={on:!1,night:new URLSearchParams(location.search).get("theme")==="night",yaw:0,pitch:0,zoom:1,final:!1};document.body.classList.toggle("night",tt.night);function pr(r){be("message").textContent=r,Bo=2.4}function bf(r,e){if(r==="jump"&&xr?.jump(),r==="camp"){uu();return}if(r==="boost"||r==="crash"){Vt.fx(r==="boost"?"jump":"land");return}if(r==="tone"){Vt.fx("light",e);return}if(r==="tip")return pr(e);if(["step","jump","land","grind","clasp","swing"].includes(r)){Vt.fx(r);return}r==="light"&&(Vt.fx(r),pr(Te.collected.size===15?"\u5149\u7075\u90FD\u56DE\u5BB6\u4E86":"\u5149\u7075\u56DE\u5230\u4E86\u63D0\u706F\u91CC")),r==="shift"&&(Vt.fx(r),Vt.adapt(Te.i,e)),r==="arrive"&&pr(wf()[e]),r==="sun"&&(Vt.fx(r),pr("\u65E5\u4E4B\u5370\u5DF2\u4EAE\uFF0C\u8361\u5230\u5BF9\u5CB8\u5BFB\u627E\u6708\u5370")),r==="seal"&&(Vt.fx(r),pr(ot?(ot===1?["\u793C\u7269\u88C5\u4E0A\u4E86\u96EA\u6A47","\u53CC\u94C3\u9F50\u9E23","\u85CF\u6E7E\u901A\u7535\uFF0C\u6781\u5149\u7AD9\u4EAE\u4E86","\u98DE\u661F\u843D\u8FDB\u4E86\u63D0\u706F"]:["\u4E09\u8F6E\u6708\u4EAE\u91CD\u5408\u4E86","\u6D41\u661F\u5316\u6210\u4E86\u661F\u9636","\u53CC\u661F\u76F8\u6620","\u661F\u76D8\u5DF2\u5F52\u4F4D"])[e]:["\u62F1\u95E8\u5DF2\u82CF\u9192\u3000\xB7\u3000\u53EF\u4EE5\u6298\u53E0\u4E16\u754C\u4E86","\u98CE\u5E06\u8F6C\u52A8\u4E86","\u949F\u58F0\u4F20\u904D\u5C71\u8C37","\u65E5\u6708\u91CD\u9022\u3000\xB7\u3000\u542C\u89C1\u6D77\u6F6E\u4E86\u5417"][e])),r==="final"&&(Vt.fx(r),tt.final=!0,mr=0,Gn(),be("hud").hidden=!0),r==="settled"&&(Gn(),pr(e?"\u6CBF\u91D1\u6865\u8D70\u5230\u5BF9\u5CB8":"\u5C71\u8C37\u5DF2\u5C55\u5F00")),r!=="shift"&&Vt.adapt(Te.i+Number(Te.flags[4]),Te.side),["arrive","seal","light","sun","final"].includes(r)&&uu()}function Gn(){k0(),ts=fr=null,Sa.clear(),document.querySelectorAll(".pressed").forEach(r=>r.classList.remove("pressed"))}function N0(){let r=xr?.prompt(P0());if(xr&&!r){pu(!0);return}be("coach").hidden=!r,be("hud").classList.toggle("learning",!!r),be("hud").classList.toggle("look",r?.key==="look"),Bi.classList.toggle("teach",r?.key==="joystick");for(let t of document.querySelectorAll("[data-act]"))t.classList.toggle("teach",r?.key===t.dataset.act);if(!r)return;let e="\u5F15\u5BFC "+r.step+" / 7";be("step").textContent!==e&&(be("step").textContent=e),be("cue").textContent!==r.text&&(be("cue").textContent=r.text)}function pu(r){if(gr){let e=gr;gr=null,xr=null,Te=e.s,ot=e.level,mr=e.end,be("game").dataset.realm=ot,Gn(),Vt.adapt(Te.i,Te.side)}else{try{localStorage.setItem(L0,r?"done":"skip")}catch{}xr=null}N0(),pr(r?"\u6559\u5B66\u5B8C\u6210\uFF0C\u7EE7\u7EED\u65C5\u9014":"\u5DF2\u9000\u51FA\u6559\u5B66")}function C0(){gr||(gr={s:Te,level:ot,end:mr}),Gn(),ot=0,mr=0,Te=new da({},bf),xr=Np(Te),be("game").dataset.realm=0,Vt.adapt(0,!1),Ef()}be("skip").onclick=()=>pu(!1);function Uo(r,e){let t=be(r);t.textContent!==e&&(t.textContent=e)}function Ef(){N0();let r=Te.objective,e=r?Math.atan2(r.z-Te.z,r.x-Te.x)-Te.yaw-Math.PI/2:0;be("needle").style.transform="rotate("+e+"rad)",be("needle").hidden=!r||Te.side,Uo("chapter",r?r.name:ga[ot]),Uo("name",(ns?"\u8BD5\u73A9 \xB7 ":"")+Te.location),Uo("count",Te.collected.size+" / 15");let t=Te.hint;P0()&&(t=t.replaceAll("\u6309 Shift ","\u70B9").replaceAll("Shift ","\u70B9").replaceAll("\u6309 E ","\u6309\u4E92\u52A8").replaceAll("\u7A7A\u683C","\u8DF3\u8DC3")),Uo("hint",t),Uo("progress",Te.flags.map(n=>n?"\u25C6":"\u25C7").join(" ")),Uo("view",Te.turn?"\u2727":Te.side?"\u4FA7 \u5F71":rc(ot));for(let n of document.querySelectorAll("[data-act]")){let i=n.dataset.act,s=n.dataset.original||(n.dataset.original=n.getAttribute("aria-label")),a=i==="shift"?ot===1?"\u6447\u94C3":ot===2?Te.phase?"\u91D1\u6708":"\u84DD\u6708":Te.side?"\u5C55\u5F00":"\u6298\u53E0":i==="e"?ot?Te.action?.kind==="ride"?ot===1?"\u96EA\u6A47":"\u661F\u8F68":"\u4E92\u52A8":Te.rail?"\u6389\u5934":Te.climbing?"\u6500\u722C":{rail:"\u6ED1\u8F68",climb:"\u6500\u722C",rope:"\u8361\u7EF3"}[Te.action?.kind]||"\u4E92\u52A8":s,o=ot?c0(Te,i,a):a;i==="shift"&&(n.dataset.pole=Te.wet||Te.hanging?Te.pole?"red":"blue":""),n.dataset.label!==o&&(n.dataset.label=o,n.setAttribute("aria-label",o)),n.classList.toggle("dim",!!(Te.hanging&&i!=="jump"&&i!=="shift"||Te.turn||Te.side&&i!=="shift"&&i!=="e"&&i!=="jump"||i==="freeze"&&Te.freezeCD&&!Te.freeze||i==="dash"&&Te.cool||i==="shift"&&!Te.canFold&&!Te.side)),n.classList.toggle("ready",!!(i==="freeze"&&Te.freeze||i==="e"&&(Te.action||Te.rail)||i==="echo"&&Te.echo||i==="shift"&&(Te.side||Te.magnet||Te.phase)))}be("message").style.opacity=Math.min(1,Bo*2)}function nc(){let r=['<path d="M4 48Q37 11 75 44T152 40V66H0Z" fill="#79a286"/><path d="M65 49L71 22H80L86 49M71 22L76 14L81 22" fill="#fbebbd"/><path d="M58 5L94 41M58 41L94 5" stroke="#ffe6a2" stroke-width="4"/>','<path d="M0 49Q48 31 90 44T152 36V66H0Z" fill="#cee6fa"/><path d="M75 7L57 34H64L51 48H99L86 34H93Z" fill="#185056"/><path d="M75 3L78 9L85 9L79 14L81 20L75 16L69 20L71 14L65 9L72 9Z" fill="#ffdf80"/><path d="M60 30L91 42M90 30L62 43" stroke="#ffbf72" stroke-dasharray="2 4" stroke-width="3"/>','<circle cx="76" cy="31" r="22" fill="#ffcab3"/><ellipse cx="76" cy="31" rx="43" ry="9" fill="none" stroke="#fff3b2" stroke-width="2" transform="rotate(-23 76 31)"/>'];vr("\u9009\u62E9\u5173\u5361",'<div class="chapters">'+ga.map((e,t)=>{let n=zi.load(t),i=t>zi.unlocked;return'<button data-level="'+t+'" '+(i?"disabled":"")+'><svg viewBox="0 0 152 62">'+r[t]+"</svg><strong>"+rc(t)+"</strong><span>"+(i?"\u901A\u5173\u4E0A\u4E00\u5173\u89E3\u9501":(n.flags?.[4]?"\u5DF2\u5524\u9192":n.flags?"\u7EE7\u7EED":"\u51FA\u53D1")+"\u3000\u2727 "+(n.collected?.length||0)+"/15")+"</span></button>"}).join("")+"</div>",[["\u8BD5\u73A9\u5723\u8BDE\u8857",()=>Ls(1,!1,0)],["\u8BD5\u73A9\u51B0\u4E0B\u85CF\u6E7E",()=>Ls(1,!1,2)],["\u8BD5\u73A9\u53CC\u751F\u955C\u6E56",()=>Ls(2,!1,2)]]);for(let e of document.querySelectorAll("[data-level]"))e.onclick=()=>{tc(),Ls(+e.dataset.level)}}function Af(){if(gr)return ic();if(ot)return vr(rc(ot),'<div class="route">'+wf().map((s,a)=>'<span class="'+(Te.i===a?"here":"")+'">'+(Te.flags[a]?"\u2726 ":"\u25C7 ")+s+"</span>").join("")+"</div>"+h0(Te),[["\u64CD\u4F5C",ic],["\u9009\u62E9\u5173\u5361",nc]]);let r=$n?Te:new da(du()),e=(s,a=!1)=>Array.from({length:48},(o,l)=>{let c=ci(s,l/47,a);return c.x+","+c.z}).join(" "),t=(s,a,o,l=!1)=>s.map(c=>'<polyline points="'+e(c,l)+'" fill="none" stroke="'+a+'" stroke-width="'+o+'"/>').join(""),n=hn.map(({x:s,z:a,name:o},l)=>'<g transform="translate('+s+" "+a+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+o+'</text><text fill="#9b6c2b" y="'+(a?-5.4:7)+'">'+(r.flags[l]?"\u2726":"\u25C7")+"</text></g>").join(""),i=Si.map(s=>'<path d="M'+s.x+" -14 V"+hn[s.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+s.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join("");vr("\u98CE\u8C37\u624B\u7ED8\u56FE",'<svg class="chart" viewBox="-11 -48 102 72">'+t(wo,"#967653",.6)+i+t(Wl,"#bc7031",.83,!0)+Hl.map(([s,a,o])=>'<path d="M'+s+" "+o+" Q"+(s+a)/2+" "+(o+3)+" "+a+" "+o+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join("")+n+'<circle cx="'+r.x+'" cy="'+r.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">\u6731\u7EA2\u4E3A\u4F60\u6240\u5728\u7684\u4F4D\u7F6E\u3000\xB7\u3000\u25C7 \u6C89\u7761\u7684\u5370\u8BB0<br>\u94DC\u8272\u6ED1\u8F68\u3000\u68D5\u8272\u6808\u9053\u3000\u9752\u8272\u6446\u7EF3\u3000\u7EFF\u85E4\u901A\u5411\u5C71\u810A</div>',[["\u9009\u62E9\u5173\u5361",nc]])}be("stages").onclick=nc;be("location").onclick=Af;function Ls(r=zi.next,e=!1,t=null){if(r<0||r>2||t===null&&r>zi.unlocked)return;ns=t!==null,I0=t??0,Gn(),xr=null,gr=null,es=dr=!1,ot=r,di=!1,Bo=0,be("panel").hidden=be("finish").hidden=be("photos").hidden=!0,Object.assign(tt,{on:!1,final:!1,yaw:0,pitch:0,zoom:1});let n=ns?{i:t,flags:Array.from({length:5},(i,s)=>s<t)}:e?{}:du();try{screen.orientation?.lock?.("landscape")?.catch(()=>{})}catch{}Te=ot?new Yl(ot,n,bf):new da(n,bf),mr=Te.flags[4]?6:0,tt.final=!1,!ot&&!Te.flags[0]&&!Te.i&&Iv()&&(xr=Np(Te)),$n=!0,be("title").hidden=!0,be("hud").hidden=!1,be("game").dataset.realm=ot,document.querySelector(".keyguide").textContent="WASD \u79FB\u52A8\u3000\u7A7A\u683C \u8FDE\u8DF3\u3000R \u51B2\u523A\u3000C \u4E0B\u7838\u3000Q \u7559\u5F71\u3000F \u5B9A\u65F6\u3000E \u4E92\u52A8\u3000Shift "+["\u6298\u53E0","\u6447\u94C3 / \u5207\u6781","\u5207\u6362\u6708\u76F8"][ot],pr(ns?"\u8BD5\u73A9\u4E2D \xB7 \u4E0D\u4F1A\u8986\u76D6\u5B58\u6863":rc(ot)),uu(),Vt.start(),Vt.adapt(Te.i,Te.side),Ef(),Ta=performance.now()}function Rf(){gr&&pu(!1),ui.unload(),ns=!1,xr=null,$n=!1,tt.final=!1,di=!1,Gn(),be("hud").hidden=be("finish").hidden=be("panel").hidden=!0,be("title").hidden=!1,Vt.track?.pause(),be("start").textContent=D0()}function vr(r,e,t=[]){Gn(),di=!0,Vt.adapt(0,!1,!0),be("heading").textContent=r,be("content").innerHTML=e,be("menu").replaceChildren();for(let[n,i]of[...t,["\u8FD4\u56DE",null]]){let s=document.createElement("button");s.textContent=n,s.onclick=()=>{tc(),i?.()},be("menu").append(s)}be("panel").hidden=!1}function tc(){di=!1,be("panel").hidden=!0,Te&&Vt.adapt(Te.i,Te.side),Ta=performance.now()}function ic(){if($n&&ot)return vr(rc(ot),"\u6447\u6746 / WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u6309\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\u3002<br>\u7A7A\u683C\u8FDE\u8DF3\uFF0CE \u4E92\u52A8\uFF0CR \u51B2\u523A\uFF0CC \u7A7A\u4E2D\u4E0B\u7838\uFF0CQ \u7559\u5F71\uFF0CF \u5B9A\u65F6\u3002<br>"+(ot===1?"\u6447\u94C3\u5438\u5F15\u5149\u7075\u3002\u4E58\u96EA\u6A47\u65F6\u5F80\u706F\u7B3C\u4FA7\u907F\u5F00\u6805\u680F\uFF0C\u8DF3\u8FC7\u6A2A\u6746\u3002<br>\u51B0\u4E0B\u7528\u8DF3\u8DC3\u4E0A\u6D6E\u3001\u4E0B\u7838\u4E0B\u6F5C\uFF0C\u5B9A\u65F6\u53EF\u6682\u65F6\u505C\u4F4F\u6C34\u6D41\u3002\u5F00\u7BB1\u540E\u7528 Shift \u5207\u6362\u78C1\u6781\u3002\u6CBF\u8F68\u9053\u9760\u8FD1\u78C1\u82AF\uFF0C\u4E92\u52A8\u65F6\u540C\u8272\u63A8\u3001\u5F02\u8272\u62C9\u3002<br>\u4E58\u60AC\u94FE\u65F6\u5207\u6210\u4E0E\u4E0B\u4E00\u6761\u94FE\u76F8\u53CD\u7684\u78C1\u6781\uFF0C\u9760\u8FD1\u540E\u6309\u8DF3\u8DC3\u6362\u94FE\u3002":"\u6309\u84DD\u6708\u6216\u91D1\u6708 / Shift \u5207\u6362\u6708\u76F8\u3002\u5149\u5708\u7684\u989C\u8272\u8981\u548C\u4F60\u5F53\u524D\u7684\u6708\u76F8\u4E00\u81F4\u3002\u843D\u5230\u661F\u9636\u524D\u5207\u6362\u989C\u8272\u3002<br>\u955C\u6E56\u5148\u7559\u5F71\uFF0C\u518D\u7AD9\u5728\u91D1\u8272\u5317\u955C\u4E92\u52A8\u3002\u6309\u5B9A\u65F6\u628A\u5F71\u5B50\u7559\u5728\u5BF9\u5CB8\uFF0C\u8D76\u5230\u5357\u955C\u5207\u84DD\u6708\u4E92\u52A8\u3002<br>\u661F\u76D8\u4E0B\u7838\u4F1A\u540C\u65F6\u7FFB\u8F6C\u76F8\u90BB\u73AF\u3002\u9CB8\u6B4C\u795E\u6BBF\u7684\u4E0A\u5347\u6C14\u6D41\u80FD\u628A\u4F60\u9001\u4E0A\u9CB8\u80CC\u3002"));vr("\u64CD\u4F5C\u6307\u5357","<b>\u6447\u6746 / WASD</b>\u81EA\u7531\u79FB\u52A8\u3002\u5411\u53F3\u6ED1\u5411\u53F3\u770B\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u70B9\u89C2\u5BDF\u53EF\u62C9\u8FDC<br><b>\u5730\u540D / M</b>\u67E5\u770B\u5730\u56FE\u3002\u7F57\u76D8\u6307\u5411\u672A\u82CF\u9192\u7684\u5370\u8BB0<br><b>\u4E92\u52A8 / E</b>\u5728\u91D1\u73AF\u6293\u7EF3\u3001\u6ED1\u8F68\u6216\u6293\u85E4\uFF0C\u63A8\u6447\u6746\u4E0A\u4E0B\u722C<br><b>\u8DF3\u8DC3 / \u7A7A\u683C</b>\u7A7A\u4E2D\u53EF\u518D\u8DF3\uFF0C\u4E5F\u80FD\u63D0\u524D\u677E\u624B<br><b>\u51B2\u523A / R</b>\u52A0\u901F\u6ED1\u8F68\uFF0C\u6ED1\u884C\u4E2D\u6309\u4E92\u52A8\u53EF\u6389\u5934<br><b>\u4E0B\u7838 / C</b>\u817E\u7A7A\u540E\u6572\u54CD\u949F\u53F0<br><b>\u7559\u5F71 / Q</b>\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600<br><b>\u5B9A\u65F6 / F</b>\u6682\u505C\u98CE\u8F66\u548C\u98CE\u9600<br><b>\u6298\u53E0 / Shift</b>\u5524\u9192\u62F1\u95E8\u540E\u5728\u6751\u4E2D\u6728\u8DEF\u4E0A\u4F7F\u7528\uFF0C\u6CBF\u91D1\u6865\u6362\u5CB8<br><b>\u6444\u5F71 / P</b>\u65CB\u8F6C\u4E0E\u7F29\u653E\u3002Esc \u6682\u505C\u3002\u65C5\u9014\u81EA\u52A8\u4FDD\u5B58\u3002")}function U0(){vr("\u6682\u6B47\u7247\u523B","\u7EC3\u4E60\u65B0\u624B\u6559\u5B66\u65F6\u4F1A\u4FDD\u7559\u539F\u6765\u7684\u4F4D\u7F6E\u548C\u8FDB\u5EA6\u3002",gr?[["\u91CD\u65B0\u7EC3\u4E60",C0],["\u9000\u51FA\u7EC3\u4E60",()=>pu(!1)],["\u64CD\u4F5C",ic]]:[["\u65B0\u624B\u6559\u5B66",C0],["\u64CD\u4F5C",ic],["\u9009\u62E9\u5173\u5361",nc],["\u672C\u5173\u5730\u56FE",Af],["\u955C\u5934\u56DE\u6B63",()=>{Te.yaw=Te.pitch=0}],["\u753B\u8D28",V0],["\u8FD4\u56DE\u843D\u811A\u5904",()=>{Te.reset(),Vt.adapt(Te.i,!1)}],["\u56DE\u6249\u9875",Rf],ns?["\u91CD\u65B0\u8BD5\u73A9",()=>Ls(ot,!1,I0)]:["\u91CD\u73A9\u672C\u5173",()=>vr("\u91CD\u73A9\u672C\u5173","\u4EC5\u91CD\u7F6E"+ga[ot]+"\u7684\u8FDB\u5EA6\u548C\u5149\u7075\uFF0C\u4FDD\u7559\u5DF2\u89E3\u9501\u7684\u5173\u5361\u3002",[["\u786E\u8BA4\u91CD\u73A9",()=>Ls(ot,!0)]])],...fu?[["\u8FD4\u56DE\u684C\u9762",Cf]]:[]])}var fu=window.parent!==window&&new URLSearchParams(location.search).get("embed")==="phone";function Cf(){Gn(),Te&&$n&&!es&&uu(),$n?Rf():ui?.unload(),Vt.track?.pause();try{screen.orientation?.unlock?.()}catch{}window.parent.postMessage("foldfall:close",location.origin)}fu&&(document.querySelector(".leave").hidden=!1,document.querySelector(".leave").onclick=Cf);be("manual").onclick=ic;be("gallery").onclick=()=>vr("\u7FA4\u5C9B\u753B\u5ECA",'<img src="assets/cover.png">\u98CE\u8F66\u539F \xB7 \u6982\u5FF5\u539F\u753B<br><a href="gallery/index.html" target="_blank" rel="noopener">\u67E5\u770B\u98CE\u666F\u4E0E\u89D2\u8272\u56FE\u518C \u2197</a>');be("lights").onclick=()=>vr("\u63D0\u706F\u91CC\u7684\u5149\u7075",wf().map((r,e)=>"<b>"+r+"</b>"+[0,1,2].map(t=>Te.collected.has(3*e+t)?"\u2726":"\u25C7").join("\u3000")).join("<br>")+(ot?"<br><br>\u7559\u610F\u5C9B\u5C7F\u8FB9\u7F18\u548C\u9014\u4E2D\u6F02\u6D6E\u7684\u5149\u7075\u3002":"<br><br>\u5230\u6751\u53E3\u3001\u5C71\u810A\u548C\u6C34\u5CB8\u542C\u4E00\u542C\u3002"));be("pause").onclick=U0;be("music").onclick=()=>{Vt.toggle(),be("music").textContent=Vt.muted?"\xD7":"\u266B"};be("explore").onclick=()=>{tt.final=!1,be("finish").hidden=!0,be("hud").hidden=!1};be("endhome").onclick=Rf;be("next").onclick=()=>!ns&&ot<2?Ls(ot+1):nc();function Lv(){be("finish").hidden=!1,be("next").textContent=ns||ot===2?"\u9009\u62E9\u5173\u5361":"\u4E0B\u4E00\u5173 \xB7 "+ga[ot+1],be("finishTitle").textContent=["\u7FA4\u5C9B\u590D\u82CF","\u5723\u8BDE\u5FEB\u4E50\uFF0CLumi","\u661F\u6D77\u82CF\u9192"][ot],be("ending").textContent=["Where light returns","A Christmas wish","Beyond the tide"][ot],be("finishMsg").textContent=["\u8D8A\u8FC7\u4E91\u6D77\uFF0C\u96EA\u9547\u7684\u7B2C\u4E00\u58F0\u94C3\u54CD\u4F20\u6765\u4E86\u3002","\u6811\u9876\u7684\u661F\u661F\u843D\u8FDB\u6708\u6D77\uFF0C\u9CB8\u7FA4\u6B63\u7B49\u4F60\u56DE\u5BB6\u3002","\u4E09\u6BB5\u65C5\u7A0B\uFF0C\u4E09\u76CF\u706F\u3002\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u770B\u770B\u3002"][ot]+"\u3000\u2727 "+Te.collected.size+" / 15"}function zo(r,e=!1){if(!(r&&(Te.turn||tt.final))){if(dr=r&&e,be("photoTitle").textContent=dr?Te.side?"\u89C2\u5BDF \xB7 \u5DE6\u53F3\u67E5\u770B\u91D1\u6865\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u89C2\u5BDF \xB7 \u62D6\u52A8\u73AF\u987E\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\u3000\xB7\u3000\u6EDA\u8F6E\u6216 \xB1 \u7F29\u653E",be("centerCam").hidden=!dr,be("shoot").hidden=dr,be("pback").textContent=es?"\u56DE\u5230\u6249\u9875":dr?"\u56DE\u5230\u89D2\u8272":"\u8FD4\u56DE",dr&&O0(),es&&r&&(tt.lensZoom=tt.zoom,tt.lensPitch=tt.pitch),!r&&es){ui.unload(),es=!1,$n=!1,Te=null,ot=zi.active,tt.on=!1,be("photos").hidden=!0,be("title").hidden=!1,Object.assign(tt,{yaw:0,pitch:0,zoom:1,pan:0,wide:!1,lensZoom:1,lensPitch:0}),Gn();return}tt.wide=dr,tt.pan=0,Gn(),tt.on=r,be("hud").hidden=r,be("photos").hidden=!r,r||Object.assign(tt,{yaw:0,pitch:0,zoom:1})}}function O0(){Object.assign(tt,{yaw:0,pitch:vt(.36-Te.pitch,-.35,.9),zoom:1.95,pan:0})}be("centerCam").onclick=O0;be("observe").onclick=()=>zo(!0,!0);be("peek").onclick=()=>{es=!0,$n=!0,di=!1,ot=zi.next,mr=0,Bo=0;let r=du();Te=ot?new Yl(ot,r):new da(r),be("title").hidden=!0,Ta=performance.now(),zo(!0,!0)};be("photo").onclick=()=>zo(!0);be("pback").onclick=()=>zo(!1);var If=r=>tt.zoom=vt(tt.zoom*r,dr?1:.36,dr?3.2:2.6);be("closer").onclick=()=>If(.85);be("farther").onclick=()=>If(1.15);be("shoot").onclick=()=>{let r=document.createElement("a");r.href=be("world").toDataURL("image/png"),r.download="Foldfall-"+(Te.i+1)+"-"+Date.now()+".png",r.click()};be("photos").onwheel=r=>If(r.deltaY<0?.92:1.08);var fr;be("photos").onpointerdown=r=>{r.target.closest("button")||fr||(fr=[...Fo(r),r.pointerId],mu(be("photos"),r.pointerId))};be("photos").onpointermove=r=>{if(!fr||fr[2]!==r.pointerId)return;let e=Fo(r)[0]-fr[0];Te.side?tt.pan=vt((tt.pan||0)+e*.025,-7,7):tt.yaw+=Dp(e,.009),tt.pitch=vt(tt.pitch+(Fo(r)[1]-fr[1])*.005,-.34,.88),fr=[...Fo(r),r.pointerId]};be("photos").onpointerup=be("photos").onpointercancel=be("photos").onlostpointercapture=r=>{fr?.[2]===r.pointerId&&(fr=null)};function F0(r){$n&&!di&&!tt.on&&!tt.final&&Te.press(r)}addEventListener("keydown",r=>{let e=r.key.toLowerCase();if(["w","s","a","d"," ","e","shift","p","escape"].includes(e)&&r.preventDefault(),!r.repeat&&!(r.key==="Enter"&&r.target.closest?.("button"))){if(!$n){e==="escape"&&(di?tc():fu&&Cf());return}if(e==="escape"&&di){tc();return}if(e==="escape"&&!tt.final){di?tc():tt.on?zo(!1):U0();return}if(tt.final&&!di&&e==="enter"&&!be("finish").hidden){r.preventDefault(),be("next").click();return}if(!(di||tt.final)){if(e==="m"&&!tt.on){Af();return}if(e==="p"||e==="v"){zo(!tt.on,e==="v");return}tt.on||(["a","s","d","w"].includes(e)?Sa.add(e):F0({" ":"jump",c:"slam",r:"dash",q:"echo",f:"freeze"}[e]||e))}}});addEventListener("keyup",r=>Sa.delete(r.key.toLowerCase()));addEventListener("blur",Gn);addEventListener("orientationchange",Gn);document.addEventListener("visibilitychange",()=>{Ta=performance.now(),Is=0,Gn(),document.hidden?Vt.track?.pause():$n&&!es&&Vt.start()});var Bi=be("joystick"),B0=be("knob"),Nn={x:0,y:0},Oo=null,ts=null,{turned:z0,point:Fo}=p0(be("game"),()=>{Gn(),ui?.resize()});function mu(r,e){try{r.setPointerCapture?.(e)}catch{}}function k0(){Oo=null,Nn.x=Nn.y=0,B0.style.transform="translate(0,0)"}function G0(r){let e=Bi.getBoundingClientRect(),t=r.clientX-e.left-e.width/2,n=r.clientY-e.top-e.height/2;if(!e.width||!e.height)return;z0()&&([t,n]=[n,-t]);let i=Math.hypot(t,n),s=e.width*.31,a=Math.min(1,i/s);B0.style.transform="translate("+t/Math.max(1,i)*a*s+"px,"+n/Math.max(1,i)*a*s+"px)";let o=vt((a-.14)/.76,0,1)/Math.max(.01,i);Nn.x=t*o,Nn.y=n*o,Math.abs(Nn.x)<.14&&(Nn.x=0),Math.abs(Nn.y)<.14&&(Nn.y=0),Te&&!Te.side&&!Te.turn&&Math.hypot(Nn.x,Nn.y)>.2&&(Te.walkDir=[-Nn.y*Math.cos(Te.yaw)-Nn.x*Math.sin(Te.yaw),Nn.x*Math.cos(Te.yaw)-Nn.y*Math.sin(Te.yaw)])}Bi.onpointerdown=r=>{r.preventDefault(),r.stopPropagation(),Oo===null&&(Oo=r.pointerId,mu(Bi,Oo),G0(r))};Bi.onpointermove=r=>{Oo===r.pointerId&&G0(r)};Bi.onlostpointercapture=Bi.onpointerup=Bi.onpointercancel=r=>{r.pointerId===Oo&&k0()};for(let r of document.querySelectorAll("[data-act]"))r.onpointerdown=e=>{e.stopPropagation(),e.preventDefault(),mu(r,e.pointerId),r.classList.add("pressed"),F0(r.dataset.act)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=()=>r.classList.remove("pressed");for(let r of["contextmenu","selectstart","dragstart"])document.addEventListener(r,e=>e.preventDefault(),{capture:!0});document.addEventListener("selectionchange",()=>{let r=window.getSelection();r&&!r.isCollapsed&&r.removeAllRanges()});for(let r of[Bi,be("skills")])r.addEventListener("touchstart",e=>{e.cancelable&&e.preventDefault()},{passive:!1});addEventListener("pagehide",Gn);be("hud").onpointerdown=r=>{r.target.closest("button,#joystick,#skills,#location,#coach")||Te.side||Te.turn||tt.final||ts||(ts=[r.pointerId,...Fo(r)],mu(be("hud"),r.pointerId))};be("hud").onpointermove=r=>{if(ts?.[0]!==r.pointerId||Te.turn||Te.side)return;let[e,t]=Fo(r);Te.yaw+=Dp(e-ts[1]),Te.pitch=vt(Te.pitch+(t-ts[2])*.004,-.24,.84),xr?.turn(Te.yaw,Te.pitch),ts=[r.pointerId,e,t]};be("hud").onpointerup=be("hud").onpointercancel=be("hud").onlostpointercapture=r=>{r.pointerId===ts?.[0]&&(ts=null)};be("hud").ondblclick=r=>{r.target.closest("button,#joystick")||(Te.yaw=Te.pitch=0)};if(!window.PointerEvent)for(let r of[Bi,...document.querySelectorAll("[data-act]"),be("hud"),be("photos")])for(let[e,t]of[["touchstart","onpointerdown"],["touchmove","onpointermove"],["touchend","onpointerup"],["touchcancel","onpointercancel"]])r.addEventListener(e,n=>{if(!(n.target.closest("button,#joystick,#location,#coach")&&r!==Bi&&!r.dataset.act)){n.stopPropagation(),n.cancelable&&n.preventDefault();for(let i of n.changedTouches)r[t]?.({target:n.target,pointerId:i.identifier,clientX:i.clientX,clientY:i.clientY,preventDefault(){},stopPropagation(){}})}},{passive:!1});var Ta=0;function Sf(r,e=!0){if(!(!$n||di)){if(!tt.on&&!tt.final&&Te.tick(r,Nn.x+Number(Sa.has("d"))-Number(Sa.has("a")),Nn.y+Number(Sa.has("s"))-Number(Sa.has("w"))),tt.final&&(mr+=r,mr>=4.2&&be("finish").hidden&&Lv()),Bo=Math.max(0,Bo-r),be("flash").style.opacity=Math.max(Te.impact*.78,.51*Math.sin(Te.fold*Math.PI),tt.final?.77*Math.max(0,1-Math.abs(mr-.68)/.68):0),e){let t=1-Math.exp(-r*12);tt.lensZoom=(tt.lensZoom||1)+(tt.zoom-(tt.lensZoom||1))*t,tt.lensPitch=(tt.lensPitch||0)+(tt.pitch-(tt.lensPitch||0))*t,ui.draw(Te,tt.on?0:r,tt,mr)}tt.on||Ef()}}var Is=0;function Tf(r){if(requestAnimationFrame(Tf),!$n||di||document.hidden){Ta=r,Is=0;return}let e=1e3/ui.profile.fps;if(r+.7<Is)return;Is=Is&&r-Is<e?Is+e:r+e;let t=Math.min(.096,Math.max((r-Ta)/1e3,0));Ta=r,Sf(t)}try{be("start").textContent="\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u548C\u7EB9\u7406\u2026",ui=await A0(be("world"),r=>be("start").textContent="\u6B63\u5728\u5524\u9192"+ua[r]+"\u2026"),be("quality").disabled=!1,be("quality").onclick=V0,clearTimeout(window.loadDeadline),be("retry").hidden=!0,be("error").textContent="",be("peek").disabled=!1,be("stages").disabled=!1,be("start").disabled=!1,be("start").textContent=D0(),be("start").onclick=()=>Ls(),fu&&window.parent.postMessage("foldfall:ready",location.origin),new URLSearchParams(location.search).has("inspect")?window.inspector={get s(){return Te},step:Sf,advance:r=>Sf(r,!1),stage:ui,photo:tt,sound:Vt,frame:Tf}:requestAnimationFrame(Tf)}catch(r){clearTimeout(window.loadDeadline),window.showLoadError(/webgl/i.test(String(r))?"\u65E0\u6CD5\u542F\u52A8 \u56FE\u5F62\u5F15\u64CE\uFF0C\u8BF7\u7528 Safari \u6253\u5F00\u7F51\u5740\u5E76\u5141\u8BB8\u56FE\u5F62\u52A0\u901F\u3002":"\u6E38\u620F\u8D44\u6E90\u8F7D\u5165\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"),console.error(r)}function V0(){let r=(ui.preset===-1?"\u81EA\u52A8 \xB7 ":"")+ui.profile.name,e=t=>()=>{ui.setQuality(t),Is=0,$n&&pr("\u753B\u8D28 \xB7 "+ui.profile.name),be("quality").textContent="\u753B\u8D28 \xB7 "+ui.profile.name};vr("\u753B\u8D28","\u5F53\u524D\u4E3A"+r+"\u3002\u65E7\u624B\u673A\u5EFA\u8BAE\u9009\u300C\u7701\u5185\u5B58\u300D\uFF0C\u4F7F\u7528\u8F7B\u91CF\u8D34\u56FE\u3001\u5173\u95ED\u5B9E\u65F6\u9634\u5F71\uFF0C\u6700\u9AD8 30 \u5E27\u3002\u9009\u62E9\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002",[["\u81EA\u52A8",e(-1)],...ws.map((t,n)=>[t.name,e(n)])])}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
