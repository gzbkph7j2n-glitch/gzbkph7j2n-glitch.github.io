var t1=[null,0,4,2,1];function Gf(){let r=null,e=0,t=0,n=!1,i,s,a,o,l,c;function h(){r=null,i=s=a=o=0,l=null}h();function u(m,_,g){let v=t1[_];if(n||v==null||m<t)return null;if(c!==_||r===null||m-r>1200||m<r)return h(),c=_,r=m,e=m+4e3,null;let M=m-r;if(r=m,m<e||M<=0)return null;if(i+=M,s++,M>40&&a++,i>=2e3){let E=1e3*s/i;o=E<25&&a/s>=.25?o+1:0,l=o>=3?{next:v,fps:Math.round(E)}:null,s=i=a=0}if(!g||!l)return null;let b=l;return d(m),b}function d(m,_=18e4){t=m+_,h()}function p(){n=!0,h()}return{sample:u,reset:h,snooze:d,mute:p,get muted(){return n},enable(){n=!1,d(0,0)}}}var Pm=0,_d=1,Dm=2;var Bl=1,Nm=2,lr=3,As=0,pi=1,Pt=2,Rs=0,zl=1,cr=2,yd=3,Md=4,Um=5,mo=100,Om=101,Fm=102,Bm=103,zm=104,km=200,Gm=201,Vm=202,Hm=203,Wm=204,jm=205,Xm=206,qm=207,Ym=208,Zm=209,Km=210,Jm=211,$m=212,Qm=213,eg=214,Ah=0,Rh=1,Ch=2,kl=3,Ih=4,Lh=5,Ph=6,Dh=7,tg=0,ng=1,ig=2,Xr=0,rg=1,sg=2,ag=3,og=4,lg=5,cg=6,hg=7,sd="attached",ug="detached",bd=300,go=301,na=302,Nh=303,Uh=304,Gl=306,Qi=1e3,vs=1001,er=1002,hi=1003,Oh=1004;var ia=1005;var Kn=1006,xo=1007;var hr=1008;var Ti=1009,Sd=1010,Td=1011,vo=1012,Fh=1013,ra=1014,wi=1015,_o=1016,Bh=1017,zh=1018,yo=1020,wd=35902,Ed=35899,dg=1021,pg=1022,Ei=1023,Vl=1026,Hl=1027,kh=1028,Gh=1029,fg=1030,Ad=1031;var Rd=1033,Vh=33776,Hh=33777,Wh=33778,jh=33779,Cd=35840,Id=35841,Ld=35842,Pd=35843,Dd=36196,Nd=37492,Ud=37496,Od=37808,Fd=37809,Bd=37810,zd=37811,kd=37812,Gd=37813,Vd=37814,Hd=37815,Wd=37816,jd=37817,Xd=37818,qd=37819,Yd=37820,Zd=37821,Kd=36492,Jd=36494,$d=36495,Qd=36283,ep=36284,tp=36285,np=36286;var Hs=2300,Ws=2301,Kc=2302,ad=2400,od=2401,ld=2402;var ip=0,Wl=1,Mo=2;var mg=3201;var gg=0,xg=1,sa="",Yt="srgb",Sn="srgb-linear",al="linear",It="srgb";var Vs=7680;var vg=512,_g=513,yg=514,rp=515,Mg=516,bg=517,Sg=518,Tg=519,Jc=35044,sp=35048;var ap="300 es",Br=2e3,ol=2001;var zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Za=Math.PI/180,js=180/Math.PI;function Mi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(In[255&r]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[255&e]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[63&t|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[255&n]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function vt(r,e,t){return Math.max(e,Math.min(t,r))}function cd(r,e){return(r%e+e)%e}function il(r,e,t){return(1-t)*r+t*e}function Fi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ct(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var op={DEG2RAD:Za,RAD2DEG:js,generateUUID:Mi,clamp:vt,euclideanModulo:cd,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:il,damp:function(r,e,t,n){return il(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(cd(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Vf=r);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Za},radToDeg:function(r){return r*js},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ct,denormalize:Fi},be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==m){let g=1-o,v=l*d+c*p+h*m+u*_,M=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){let R=Math.sqrt(b),D=Math.atan2(R,v*M);g=Math.sin(g*D)/R,o=Math.sin(o*D)/R}let E=o*M;if(l=l*g+d*E,c=c*g+p*E,h=h*g+m*E,u=u*g+_*E,g===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eu.copy(this).projectOnVector(e),this.sub(Eu)}reflect(e){return this.sub(Eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eu=new U,Hf=new Pn,ut=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],g=i[3],v=i[6],M=i[1],b=i[4],E=i[7],R=i[2],D=i[5],B=i[8];return s[0]=a*_+o*M+l*R,s[3]=a*g+o*b+l*D,s[6]=a*v+o*E+l*B,s[1]=c*_+h*M+u*R,s[4]=c*g+h*b+u*D,s[7]=c*v+h*E+u*B,s[2]=d*_+p*M+m*R,s[5]=d*g+p*b+m*D,s[8]=d*v+p*E+m*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Au.makeScale(e,t)),this}rotate(e){return this.premultiply(Au.makeRotation(-e)),this}translate(e,t){return this.premultiply(Au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Au=new ut;function lp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ja(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wg(){let r=Ja("canvas");return r.style.display="block",r}var Wf={};function $a(r){r in Wf||(Wf[r]=!0,console.warn(r))}function Eg(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var jf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let r={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===It&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(i.r=Ka(i.r),i.g=Ka(i.g),i.b=Ka(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?al:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return $a("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return $a("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Sn]:{primaries:e,whitePoint:n,transfer:al,toXYZ:jf,fromXYZ:Xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:jf,fromXYZ:Xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),r}var St=n1();function Fr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Ka(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Pa,$c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pa===void 0&&(Pa=Ja("canvas")),Pa.width=e.width,Pa.height=e.height;let i=Pa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Fr(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Fr(t[n]/255)):t[n]=Fr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i1=0,Qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ru(i[a].image)):s.push(Ru(i[a]))}else s=Ru(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ru(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$c.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r1=0,Cu=new U,cn=class r extends zr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Mi(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null,cn.DEFAULT_MAPPING=bd,cn.DEFAULT_ANISOTROPY=1;var Rt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],g=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(p+1)/2,R=(v+1)/2,D=(h+d)/4,B=(u+_)/4,k=(m+g)/4;return b>E&&b>R?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=D/n,s=B/n):E>R?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=D/i,s=k/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=B/s,i=k/s),this.set(n,i,s,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends zr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new cn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Qc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ll=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hi,this.minFilter=hi,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hi,this.minFilter=hi,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(s,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xc.copy(n.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),vc.subVectors(this.max,jo),Da.subVectors(e.a,jo),Na.subVectors(e.b,jo),Ua.subVectors(e.c,jo),ds.subVectors(Na,Da),ps.subVectors(Ua,Na),Bs.subVectors(Da,Ua);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return!!Iu(t,Da,Na,Ua,vc)&&(t=[1,0,0,0,1,0,0,0,1],!!Iu(t,Da,Na,Ua,vc)&&(_c.crossVectors(ds,ps),t=[_c.x,_c.y,_c.z],Iu(t,Da,Na,Ua,vc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ni).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cr=[new U,new U,new U,new U,new U,new U,new U,new U],Ni=new U,xc=new Bn,Da=new U,Na=new U,Ua=new U,ds=new U,ps=new U,Bs=new U,jo=new U,vc=new U,_c=new U,zs=new U;function Iu(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){zs.fromArray(r,s);let o=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var s1=new Bn,Xo=new U,Lu=new U,zn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Xo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(Lu)),this.expandByPoint(Xo.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ir=new U,Pu=new U,yc=new U,fs=new U,Du=new U,Mc=new U,Nu=new U,Xs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Pu.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Pu);let s=.5*e.distanceTo(t),a=-this.direction.dot(yc),o=fs.dot(this.direction),l=-fs.dot(yc),c=fs.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Pu).addScaledVector(yc,d),p}intersectSphere(e,t){Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),i=Ir.dot(Ir)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,i,s){Du.subVectors(t,e),Mc.subVectors(n,e),Nu.crossVectors(Du,Mc);let a,o=this.direction.dot(Nu);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fs.subVectors(this.origin,e);let l=a*this.direction.dot(Mc.crossVectors(fs,Mc));if(l<0)return null;let c=a*this.direction.dot(Du.cross(fs));if(c<0||l+c>o)return null;let h=-a*fs.dot(Nu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,g)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Oa.setFromMatrixColumn(e,0).length(),s=1/Oa.setFromMatrixColumn(e,1).length(),a=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a1,e,o1)}lookAt(e,t,n){let i=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ms.crossVectors(n,ai),ms.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ms.crossVectors(n,ai)),ms.normalize(),bc.crossVectors(ai,ms),i[0]=ms.x,i[4]=bc.x,i[8]=ai.x,i[1]=ms.y,i[5]=bc.y,i[9]=ai.y,i[2]=ms.z,i[6]=bc.z,i[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],g=n[10],v=n[14],M=n[3],b=n[7],E=n[11],R=n[15],D=i[0],B=i[4],k=i[8],V=i[12],Q=i[1],G=i[5],O=i[9],re=i[13],K=i[2],ne=i[6],ee=i[10],fe=i[14],he=i[3],Ie=i[7],oe=i[11],q=i[15];return s[0]=a*D+o*Q+l*K+c*he,s[4]=a*B+o*G+l*ne+c*Ie,s[8]=a*k+o*O+l*ee+c*oe,s[12]=a*V+o*re+l*fe+c*q,s[1]=h*D+u*Q+d*K+p*he,s[5]=h*B+u*G+d*ne+p*Ie,s[9]=h*k+u*O+d*ee+p*oe,s[13]=h*V+u*re+d*fe+p*q,s[2]=m*D+_*Q+g*K+v*he,s[6]=m*B+_*G+g*ne+v*Ie,s[10]=m*k+_*O+g*ee+v*oe,s[14]=m*V+_*re+g*fe+v*q,s[3]=M*D+b*Q+E*K+R*he,s[7]=M*B+b*G+E*ne+R*Ie,s[11]=M*k+b*O+E*ee+R*oe,s[15]=M*V+b*re+E*fe+R*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],g=e[14],v=e[15],M=u*g*c-_*d*c+_*l*p-o*g*p-u*l*v+o*d*v,b=m*d*c-h*g*c-m*l*p+a*g*p+h*l*v-a*d*v,E=h*_*c-m*u*c+m*o*p-a*_*p-h*o*v+a*u*v,R=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,D=t*M+n*b+i*E+s*R;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=M*B,e[1]=(_*d*s-u*g*s-_*i*p+n*g*p+u*i*v-n*d*v)*B,e[2]=(o*g*s-_*l*s+_*i*c-n*g*c-o*i*v+n*l*v)*B,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*B,e[4]=b*B,e[5]=(h*g*s-m*d*s+m*i*p-t*g*p-h*i*v+t*d*v)*B,e[6]=(m*l*s-a*g*s-m*i*c+t*g*c+a*i*v-t*l*v)*B,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*B,e[8]=E*B,e[9]=(m*u*s-h*_*s-m*n*p+t*_*p+h*n*v-t*u*v)*B,e[10]=(a*_*s-m*o*s+m*n*c-t*_*c-a*n*v+t*o*v)*B,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*B,e[12]=R*B,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*g+t*u*g)*B,e[14]=(m*o*i-a*_*i-m*n*l+t*_*l+a*n*g-t*o*g)*B,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,_=a*h,g=a*u,v=o*u,M=l*c,b=l*h,E=l*u,R=n.x,D=n.y,B=n.z;return i[0]=(1-(_+v))*R,i[1]=(p+E)*R,i[2]=(m-b)*R,i[3]=0,i[4]=(p-E)*D,i[5]=(1-(d+v))*D,i[6]=(g+M)*D,i[7]=0,i[8]=(m+b)*B,i[9]=(g-M)*B,i[10]=(1-(d+_))*B,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Oa.set(i[0],i[1],i[2]).length(),a=Oa.set(i[4],i[5],i[6]).length(),o=Oa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ui.copy(this);let l=1/s,c=1/a,h=1/o;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=c,Ui.elements[5]*=c,Ui.elements[6]*=c,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,t.setFromRotationMatrix(Ui),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===Br)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==ol)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),_=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===Br)m=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==ol)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),_=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oa=new U,Ui=new et,a1=new U(0,0,0),o1=new U(1,1,1),ms=new U,bc=new U,ai=new U,qf=new et,Yf=new Pn,kn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var cl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},l1=0,Zf=new U,Fa=new Pn,Lr=new et,Sc=new U,qo=new U,c1=new U,h1=new Pn,Kf=new U(1,0,0),Jf=new U(0,1,0),$f=new U(0,0,1),Qf={type:"added"},u1={type:"removed"},Ba={type:"childadded",child:null},Uu={type:"childremoved",child:null},Gt=class r extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new kn,n=new Pn,i=new U(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ut}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.multiply(Fa),this}rotateOnWorldAxis(e,t){return Fa.setFromAxisAngle(e,t),this.quaternion.premultiply(Fa),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(Jf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(Jf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sc.copy(e):Sc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(qo,Sc,this.up):Lr.lookAt(Sc,qo,this.up),this.quaternion.setFromRotationMatrix(Lr),i&&(Lr.extractRotation(i.matrixWorld),Fa.setFromRotationMatrix(Lr),this.quaternion.premultiply(Fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Gt.DEFAULT_UP=new U(0,1,0),Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new U,Pr=new U,Ou=new U,Dr=new U,za=new U,ka=new U,em=new U,Fu=new U,Bu=new U,zu=new U,ku=new Rt,Gu=new Rt,Vu=new Rt,Ki=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Oi.subVectors(e,t),i.cross(Oi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Oi.subVectors(i,t),Pr.subVectors(n,t),Ou.subVectors(e,t);let a=Oi.dot(Oi),o=Oi.dot(Pr),l=Oi.dot(Ou),c=Pr.dot(Pr),h=Pr.dot(Ou),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dr)!==null&&Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dr.x),l.addScaledVector(a,Dr.y),l.addScaledVector(o,Dr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ku.setScalar(0),Gu.setScalar(0),Vu.setScalar(0),ku.fromBufferAttribute(e,t),Gu.fromBufferAttribute(e,n),Vu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ku,s.x),a.addScaledVector(Gu,s.y),a.addScaledVector(Vu,s.z),a}static isFrontFacing(e,t,n,i){return Oi.subVectors(n,t),Pr.subVectors(e,t),Oi.cross(Pr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),.5*Oi.cross(Pr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;za.subVectors(i,n),ka.subVectors(s,n),Fu.subVectors(e,n);let l=za.dot(Fu),c=ka.dot(Fu);if(l<=0&&c<=0)return t.copy(n);Bu.subVectors(e,i);let h=za.dot(Bu),u=ka.dot(Bu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(za,a);zu.subVectors(e,s);let p=za.dot(zu),m=ka.dot(zu);if(m>=0&&p<=m)return t.copy(s);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ka,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return em.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(em,o);let v=1/(g+_+d);return a=_*v,o=d*v,t.copy(n).addScaledVector(za,a).addScaledVector(ka,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Hu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=St.workingColorSpace){if(e=cd(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Hu(a,s,e+1/3),this.g=Hu(a,s,e),this.b=Hu(a,s,e-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Ag[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return St.workingToColorSpace(Ln.copy(this),e),65536*Math.round(vt(255*Ln.r,0,255))+256*Math.round(vt(255*Ln.g,0,255))+Math.round(vt(255*Ln.b,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,s=Ln.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Yt){St.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,i=Ln.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Tc);let n=il(gs.h,Tc.h,t),i=il(gs.s,Tc.s,t),s=il(gs.l,Tc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Xe;Xe.NAMES=Ag;var d1=0,Tn=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wv=p1();function p1(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ln=new U,wc=new be,f1=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}};var hl=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ul=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},m1=0,yi=new et,Wu=new Gt,Ga=new U,oi=new Bn,Yo=new Bn,_n=new U,Et=class r extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?ul:hl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(oi.min,Yo.min),oi.expandByPoint(_n),_n.addVectors(oi.max,Yo.max),oi.expandByPoint(_n)):(oi.expandByPoint(Yo.min),oi.expandByPoint(Yo.max))}oi.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)_n.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_n));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Ga.fromBufferAttribute(e,c),_n.add(Ga)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new U,l[k]=new U;let c=new U,h=new U,u=new U,d=new be,p=new be,m=new be,_=new U,g=new U;function v(k,V,Q){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,V),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(s,k),p.fromBufferAttribute(s,V),m.fromBufferAttribute(s,Q),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let G=1/(p.x*m.y-m.x*p.y);isFinite(G)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(G),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(G),o[k].add(_),o[V].add(_),o[Q].add(_),l[k].add(g),l[V].add(g),l[Q].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let k=0,V=M.length;k<V;++k){let Q=M[k],G=Q.start;for(let O=G,re=G+Q.count;O<re;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new U,E=new U,R=new U,D=new U;function B(k){R.fromBufferAttribute(i,k),D.copy(R);let V=o[k];b.copy(V),b.sub(R.multiplyScalar(R.dot(V))).normalize(),E.crossVectors(D,V);let Q=E.dot(l[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,Q)}for(let k=0,V=M.length;k<V;++k){let Q=M[k],G=Q.start;for(let O=G,re=G+Q.count;O<re;O+=3)B(e.getX(O+0)),B(e.getX(O+1)),B(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let v=0;v<h;v++)d[m++]=c[p++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tm=new et,ks=new Xs,Ec=new zn,nm=new U,Ac=new U,Rc=new U,Cc=new U,ju=new U,Ic=new U,im=new U,Lc=new U,Tt=class extends Gt{constructor(e=new Et,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ic.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ju.fromBufferAttribute(u,e),a?Ic.addScaledVector(ju,h):Ic.addScaledVector(ju.sub(t),h))}t.add(Ic)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(s),ks.copy(e.ray).recast(e.near),Ec.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ec,nm)===null||ks.origin.distanceToSquared(nm)>(e.far-e.near)**2))return;tm.copy(s).invert(),ks.copy(e.ray).applyMatrix4(tm),n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ks)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],v=a[g.materialIndex];for(let M=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));M<b;M+=3)i=Pc(this,v,e,n,c,h,u,o.getX(M),o.getX(M+1),o.getX(M+2)),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=Pc(this,a,e,n,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],v=a[g.materialIndex];for(let M=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));M<b;M+=3)i=Pc(this,v,e,n,c,h,u,M,M+1,M+2),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);m<_;m+=3)i=Pc(this,a,e,n,c,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Pc(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ac),r.getVertexPosition(l,Rc),r.getVertexPosition(c,Cc);let h=(function(u,d,p,m,_,g,v,M){let b;if(b=d.side===1?m.intersectTriangle(v,g,_,!0,M):m.intersectTriangle(_,g,v,d.side===0,M),b===null)return null;Lc.copy(M),Lc.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(Lc);return E<p.near||E>p.far?null:{distance:E,point:Lc.clone(),object:u}})(r,e,t,n,Ac,Rc,Cc,im);if(h){let u=new U;Ki.getBarycoord(im,Ac,Rc,Cc,u),i&&(h.uv=Ki.getInterpolatedAttribute(i,o,l,c,u,new be)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,o,l,c,u,new be)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ki.getNormal(Ac,Rc,Cc,d.normal),h.face=d,h.barycoord=u}return h}var Bi=class r extends Et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(_,g,v,M,b,E,R,D,B,k,V){let Q=E/B,G=R/k,O=E/2,re=R/2,K=D/2,ne=B+1,ee=k+1,fe=0,he=0,Ie=new U;for(let oe=0;oe<ee;oe++){let q=oe*G-re;for(let J=0;J<ne;J++){let W=J*Q-O;Ie[_]=W*M,Ie[g]=q*b,Ie[v]=K,c.push(Ie.x,Ie.y,Ie.z),Ie[_]=0,Ie[g]=0,Ie[v]=D>0?1:-1,h.push(Ie.x,Ie.y,Ie.z),u.push(J/B),u.push(1-oe/k),fe+=1}}for(let oe=0;oe<k;oe++)for(let q=0;q<B;q++){let J=d+q+ne*oe,W=d+q+ne*(oe+1),j=d+(q+1)+ne*(oe+1),L=d+(q+1)+ne*oe;l.push(J,W,L),l.push(W,j,L),he+=6}o.addGroup(p,he,V),p+=he,d+=fe}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function aa(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nn(r){let e={};for(let t=0;t<r.length;t++){let n=aa(r[t]);for(let i in n)e[i]=n[i]}return e}function cp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Rg={clone:aa,merge:Nn},ui=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},eo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new U,rm=new be,sm=new be,nn=class extends eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*js*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Za*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*js*Math.atan(Math.tan(.5*Za*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,rm,sm),t.subVectors(sm,rm)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Za*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Va=-90,th=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Va,1,e,t);i.layers=this.layers,this.add(i);let s=new nn(Va,1,e,t);s.layers=this.layers,this.add(s);let a=new nn(Va,1,e,t);a.layers=this.layers,this.add(a);let o=new nn(Va,1,e,t);o.layers=this.layers,this.add(o);let l=new nn(Va,1,e,t);l.layers=this.layers,this.add(l);let c=new nn(Va,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Br)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ol)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends cn{constructor(e=[],t=301,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bi(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Tt(i,s),o=t.minFilter;return t.minFilter===hr&&(t.minFilter=Kn),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ci=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),v=this._getHandJoint(c,_);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var no=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new U,_s=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ha,Zo=new U,Wa=new U,ja=new U,Xa=new be,Ko=new be,Cg=new et,Dc=new U,Jo=new U,Nc=new U,am=new be,Xu=new be,om=new be,ys=class extends Gt{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Ha===void 0){Ha=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qs(t,5);Ha.setIndex([0,1,2,0,2,3]),Ha.setAttribute("position",new _s(n,3,0,!1)),Ha.setAttribute("uv",new _s(n,2,3,!1))}this.geometry=Ha,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wa.setFromMatrixScale(this.matrixWorld),Cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ja.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wa.multiplyScalar(-ja.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Uc(Dc.set(-.5,-.5,0),ja,a,Wa,i,s),Uc(Jo.set(.5,-.5,0),ja,a,Wa,i,s),Uc(Nc.set(.5,.5,0),ja,a,Wa,i,s),am.set(0,0),Xu.set(1,0),om.set(1,1);let o=e.ray.intersectTriangle(Dc,Jo,Nc,!1,Zo);if(o===null&&(Uc(Jo.set(-.5,.5,0),ja,a,Wa,i,s),Xu.set(0,1),o=e.ray.intersectTriangle(Dc,Nc,Jo,!1,Zo),o===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:Ki.getInterpolation(Zo,Dc,Jo,Nc,am,Xu,om,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Uc(r,e,t,n,i,s){Xa.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ko.x=s*Xa.x-i*Xa.y,Ko.y=i*Xa.x+s*Xa.y):Ko.copy(Xa),r.copy(e),r.x+=Ko.x,r.y+=Ko.y,r.applyMatrix4(Cg)}var jv=new U,Xv=new U;var lm=new U,cm=new Rt,hm=new Rt,x1=new U,um=new et,Oc=new U,qu=new zn,dm=new et,Yu=new Xs,fl=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sd,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oc),this.boundingBox.expandByPoint(Oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oc),this.boundingSphere.expandByPoint(Oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(i),e.ray.intersectsSphere(qu)!==!1&&(dm.copy(i).invert(),Yu.copy(e.ray).applyMatrix4(dm),this.boundingBox!==null&&Yu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ug?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cm.fromBufferAttribute(i.attributes.skinIndex,e),hm.fromBufferAttribute(i.attributes.skinWeight,e),lm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=hm.getComponent(s);if(a!==0){let o=cm.getComponent(s);um.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(x1.copy(lm).applyMatrix4(um),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},io=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ml=class extends cn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new et,v1=new et,gl=class r{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:v1;pm.multiplyMatrices(o,t[s]),pm.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ml(t,e,e,Ei,wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new io),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ms=class extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qa=new et,fm=new et,Fc=[],mm=new Bn,_1=new et,$o=new Tt,Qo=new zn,xl=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),mm.copy(e.boundingBox).applyMatrix4(qa),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),Qo.copy(e.boundingSphere).applyMatrix4(qa),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,qa),fm.multiplyMatrices(n,qa),$o.matrixWorld=fm,$o.raycast(e,Fc);for(let a=0,o=Fc.length;a<o;a++){let l=Fc[a];l.instanceId=s,l.object=this,t.push(l)}Fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(i*this.count),i,this.count,kh,wi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zu=new U,y1=new U,M1=new ut,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zu.subVectors(n,t).cross(y1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||M1.getNormalMatrix(e),i=this.coplanarPoint(Zu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new zn,b1=new be(.5,.5),Bc=new U,bs=class{constructor(e=new li,t=new li,n=new li,i=new li,s=new li,a=new li){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],_=s[9],g=s[10],v=s[11],M=s[12],b=s[13],E=s[14],R=s[15];if(i[0].setComponents(c-a,p-h,v-m,R-M).normalize(),i[1].setComponents(c+a,p+h,v+m,R+M).normalize(),i[2].setComponents(c+o,p+u,v+_,R+b).normalize(),i[3].setComponents(c-o,p-u,v-_,R-b).normalize(),n)i[4].setComponents(l,d,g,E).normalize(),i[5].setComponents(c-l,p-d,v-g,R-E).normalize();else if(i[4].setComponents(c-l,p-d,v-g,R-E).normalize(),t===Br)i[5].setComponents(c+l,p+d,v+g,R+E).normalize();else{if(t!==ol)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,d,g,E).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=b1.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bc.x=i.normal.x>0?e.max.x:e.min.x,Bc.y=i.normal.y>0?e.max.y:e.min.y,Bc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yi=new et,Zi=new bs,ih=class r{constructor(){this.coordinateSystem=Br}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Yi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Zi.setFromProjectionMatrix(Yi,i.coordinateSystem,i.reversedDepth),Zi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Yi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Zi.setFromProjectionMatrix(Yi,i.coordinateSystem,i.reversedDepth),Zi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Yi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Zi.setFromProjectionMatrix(Yi,i.coordinateSystem,i.reversedDepth),Zi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Yi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Zi.setFromProjectionMatrix(Yi,i.coordinateSystem,i.reversedDepth),Zi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Yi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Zi.setFromProjectionMatrix(Yi,i.coordinateSystem,i.reversedDepth),Zi.containsPoint(e))return!0}return!1}clone(){return new r}};var hd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},qv=new et,Yv=new Xe(1,1,1),Zv=new bs,Kv=new ih,Jv=new Bn,$v=new zn,Qv=new U,e_=new U,t_=new U,n_=new hd,i_=new Tt;var ro=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rh=new U,sh=new U,gm=new et,el=new Xs,zc=new zn,Ku=new U,xm=new U,Ys=class extends Gt{constructor(e=new Et,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)rh.fromBufferAttribute(t,i-1),sh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rh.distanceTo(sh);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(i),zc.radius+=s,e.ray.intersectsSphere(zc)===!1)return;gm.copy(i).invert(),el.copy(e.ray).applyMatrix4(gm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=c){let g=h.getX(m),v=h.getX(m+1),M=kc(this,e,el,l,g,v,m);M&&t.push(M)}if(this.isLineLoop){let m=h.getX(p-1),_=h.getX(d),g=kc(this,e,el,l,m,_,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=c){let g=kc(this,e,el,l,m,m+1,m);g&&t.push(g)}if(this.isLineLoop){let m=kc(this,e,el,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function kc(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(rh.fromBufferAttribute(o,i),sh.fromBufferAttribute(o,s),t.distanceSqToSegment(rh,sh,Ku,xm)>n)return;Ku.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Ku);return l<e.near||l>e.far?void 0:{distance:l,point:xm.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var vm=new U,_m=new U,vl=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)vm.fromBufferAttribute(t,i),_m.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vm.distanceTo(_m);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_l=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ss=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new et,ud=new Xs,Gc=new zn,Vc=new U,Zs=class extends Gt{constructor(e=new Et,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(i),Gc.radius+=s,e.ray.intersectsSphere(Gc)===!1)return;ym.copy(i).invert(),ud.copy(e.ray).applyMatrix4(ym);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Vc.fromBufferAttribute(h,p),Mm(Vc,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Vc.fromBufferAttribute(h,u),Mm(Vc,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Mm(r,e,t,n,i,s,a){let o=ud.distanceSqToPoint(r);if(o<t){let l=new U;ud.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var yl=class extends cn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ks=class extends cn{constructor(e,t,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==Vl&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ml=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ah=class r extends Et{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+s,_=i+1,g=new U,v=new U;for(let M=0;M<=m;M++){let b=0,E=0,R=0,D=0;if(M<=n){let V=M/n,Q=V*Math.PI/2;E=-h-e*Math.cos(Q),R=e*Math.sin(Q),D=-e*Math.cos(Q),b=V*u}else if(M<=n+s){let V=(M-n)/s;E=V*t-h,R=e,D=0,b=u+V*d}else{let V=(M-n-s)/n,Q=V*Math.PI/2;E=h+e*Math.sin(Q),R=e*Math.cos(Q),D=e*Math.sin(Q),b=u+d+V*u}let B=Math.max(0,Math.min(1,b/p)),k=0;M===0?k=.5/i:M===m&&(k=-.5/i);for(let V=0;V<=i;V++){let Q=V/i,G=Q*Math.PI*2,O=Math.sin(G),re=Math.cos(G);v.x=-R*re,v.y=E,v.z=R*O,o.push(v.x,v.y,v.z),g.set(-R*re,D,R*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(Q+k,B)}if(M>0){let V=(M-1)*_;for(let Q=0;Q<i;Q++){let G=V+Q,O=V+Q+1,re=M*_+Q,K=M*_+Q+1;a.push(G,O,re),a.push(O,K,re)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},so=class r extends Et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Js=class r extends Et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,_=[],g=n/2,v=0;function M(b){let E=m,R=new be,D=new U,B=0,k=b===!0?e:t,V=b===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,g*V,0),d.push(0,V,0),p.push(.5,.5),m++;let Q=m;for(let G=0;G<=i;G++){let O=G/i*l+o,re=Math.cos(O),K=Math.sin(O);D.x=k*K,D.y=g*V,D.z=k*re,u.push(D.x,D.y,D.z),d.push(0,V,0),R.x=.5*re+.5,R.y=.5*K*V+.5,p.push(R.x,R.y),m++}for(let G=0;G<i;G++){let O=E+G,re=Q+G;b===!0?h.push(re,re+1,O):h.push(re+1,re,O),B+=3}c.addGroup(v,B,b===!0?1:2),v+=B}(function(){let b=new U,E=new U,R=0,D=(t-e)/n;for(let B=0;B<=s;B++){let k=[],V=B/s,Q=V*(t-e)+e;for(let G=0;G<=i;G++){let O=G/i,re=O*l+o,K=Math.sin(re),ne=Math.cos(re);E.x=Q*K,E.y=-V*n+g,E.z=Q*ne,u.push(E.x,E.y,E.z),b.set(K,D,ne).normalize(),d.push(b.x,b.y,b.z),p.push(O,1-V),k.push(m++)}_.push(k)}for(let B=0;B<i;B++)for(let k=0;k<s;k++){let V=_[k][B],Q=_[k+1][B],G=_[k+1][B+1],O=_[k][B+1];(e>0||k!==0)&&(h.push(V,Q,O),R+=3),(t>0||k!==s-1)&&(h.push(Q,G,O),R+=3)}c.addGroup(v,R,0),v+=R})(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ao=class r extends Js{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class r extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,_,g){let v=g+1,M=[];for(let b=0;b<=v;b++){M[b]=[];let E=p.clone().lerp(_,b/v),R=m.clone().lerp(_,b/v),D=v-b;for(let B=0;B<=D;B++)M[b][B]=B===0&&b===v?E:E.clone().lerp(R,B/D)}for(let b=0;b<v;b++)for(let E=0;E<2*(v-b)-1;E++){let R=Math.floor(E/2);E%2==0?(l(M[b][R+1]),l(M[b+1][R]),l(M[b][R])):(l(M[b][R+1]),l(M[b+1][R+1]),l(M[b+1][R]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,g){g<0&&p.x===1&&(a[m]=p.x-1),_.x===0&&_.z===0&&(a[m]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new U,_=new U,g=new U;for(let v=0;v<t.length;v+=3)c(t[v+0],m),c(t[v+1],_),c(t[v+2],g),o(m,_,g,p)})(i),(function(p){let m=new U;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(p),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z})(n),(function(){let p=new U;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=u(p)/2/Math.PI+.5,g=d(p)/Math.PI+.5;a.push(_,1-g)}(function(){let m=new U,_=new U,g=new U,v=new U,M=new be,b=new be,E=new be;for(let R=0,D=0;R<s.length;R+=9,D+=6){m.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),g.set(s[R+6],s[R+7],s[R+8]),M.set(a[D+0],a[D+1]),b.set(a[D+2],a[D+3]),E.set(a[D+4],a[D+5]),v.copy(m).add(_).add(g).divideScalar(3);let B=u(v);h(M,D+0,m,B),h(b,D+2,_,B),h(E,D+4,g,B)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],g=a[m+2],v=a[m+4],M=Math.max(_,g,v),b=Math.min(_,g,v);M>.9&&b<.1&&(_<.2&&(a[m+0]+=1),g<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},oh=class r extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Hc=new U,Wc=new U,Ju=new U,jc=new Ki,lh=class extends Et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Za*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:g,c:v}=jc;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),jc.getNormal(Ju),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let M=0;M<3;M++){let b=(M+1)%3,E=u[M],R=u[b],D=jc[h[M]],B=jc[h[b]],k=`${E}_${R}`,V=`${R}_${E}`;V in d&&d[V]?(Ju.dot(d[V].normal)<=s&&(p.push(D.x,D.y,D.z),p.push(B.x,B.y,B.z)),d[V]=null):k in d||(d[k]={index0:c[M],index1:c[b],normal:Ju.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];Hc.fromBufferAttribute(o,_),Wc.fromBufferAttribute(o,g),p.push(Hc.x,Hc.y,Hc.z),p.push(Wc.x,Wc.y,Wc.z)}this.setAttribute("position",new Je(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],a=[],o=new U,l=new et;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(vt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(vt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oo=class extends di{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends oo{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hp(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Xc=new U,$u=new hp,Qu=new hp,ed=new hp,lo=class extends di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Xc.subVectors(i[0],i[1]).add(i[0]),o=Xc);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Xc.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),$u.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,_,g),Qu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,_,g),ed.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,_,g)}else this.curveType==="catmullrom"&&($u.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Qu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),ed.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set($u.calc(h),Qu.calc(h),ed.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function rl(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function sl(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var bl=class extends di{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,i.x,s.x,a.x,o.x),sl(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends di{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,i.x,s.x,a.x,o.x),sl(e,i.y,s.y,a.y,o.y),sl(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends di{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends di{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends di{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(rl(e,i.x,s.x,a.x),rl(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends di{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(rl(e,i.x,s.x,a.x),rl(e,i.y,s.y,a.y),rl(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(bm(o,l.x,c.x,h.x,u.x),bm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:lo,CubicBezierCurve:bl,CubicBezierCurve3:hh,EllipseCurve:oo,LineCurve:Sl,LineCurve3:uh,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:wl,SplineCurve:El}),ph=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new dh[i.type]().fromJSON(i))}return this}},Al=class extends ph{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sl(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Tl(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new bl(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new El(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new oo(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tr=class extends Al{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Al().fromJSON(i))}return this}};function S1(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Sm(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=(function(h,u,d,p){let m=[];for(let _=0,g=u.length;_<g;_++){let v=Sm(h,u[_]*p,_<g-1?u[_+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),m.push(L1(v))}m.sort(R1);for(let _=0;_<m.length;_++)d=C1(m[_],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Rl(s,a,t,o,l,c,0),a}function Sm(r,e,t,n,i){let s;if(i===(function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Tm(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Tm(a/n|0,r[a],r[a+1],s);return s&&co(s,s.next)&&(Il(s),s=s.next),s}function $s(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!co(n,n.next)&&Zt(n.prev,n,n.next)!==0)n=n.next;else{if(Il(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Rl(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=dd(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,_=1;do{let g,v=p;p=null;let M=null;for(m=0;v;){m++;let b=v,E=0;for(let D=0;D<_&&(E++,b=b.nextZ,b);D++);let R=_;for(;E>0||R>0&&b;)E!==0&&(R===0||!b||v.z<=b.z)?(g=v,v=v.nextZ,E--):(g=b,b=b.nextZ,R--),M?M.nextZ=g:p=g,g.prevZ=M,M=g;v=b}M.nextZ=null,_*=2}while(m>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?w1(r,n,i,s):T1(r))e.push(l.i,r.i,c.i),Il(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?Rl(r=E1($s(r),e),e,t,n,i,s,2):a===2&&A1(r,e,t,n,i,s):Rl($s(r),e,t,n,i,s,1);break}}}function T1(r){let e=r.prev,t=r,n=r.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&nl(i,o,s,l,a,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w1(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Zt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),v=dd(p,m,e,t,n),M=dd(_,g,e,t,n),b=r.prevZ,E=r.nextZ;for(;b&&b.z>=v&&E&&E.z<=M;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&nl(o,h,l,u,c,d,b.x,b.y)&&Zt(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=p&&E.x<=_&&E.y>=m&&E.y<=g&&E!==i&&E!==a&&nl(o,h,l,u,c,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=v;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&nl(o,h,l,u,c,d,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=_&&E.y>=m&&E.y<=g&&E!==i&&E!==a&&nl(o,h,l,u,c,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function E1(r,e){let t=r;do{let n=t.prev,i=t.next.next;!co(n,i)&&Lg(n,t,t.next,i)&&Cl(n,i)&&Cl(i,n)&&(e.push(n.i,t.i,i.i),Il(t),Il(t.next),t=r=i),t=t.next}while(t!==r);return $s(t)}function A1(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&P1(a,o)){let l=Pg(a,o);return a=$s(a,a.next),l=$s(l,l.next),Rl(a,e,t,n,i,s,0),void Rl(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function R1(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function C1(r,e){let t=(function(i,s){let a=s,o=i.x,l=i.y,c,h=-1/0;if(co(i,a))return a;do{if(co(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let _=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,c=a.x<a.next.x?a:a.next,_===o))return c}a=a.next}while(a!==s);if(!c)return null;let u=c,d=c.x,p=c.y,m=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Ig(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let _=Math.abs(l-a.y)/(o-a.x);Cl(a,i)&&(_<m||_===m&&(a.x>c.x||a.x===c.x&&I1(c,a)))&&(c=a,m=_)}a=a.next}while(a!==u);return c})(r,e);if(!t)return e;let n=Pg(t,r);return $s(n,n.next),$s(t,t.next)}function I1(r,e){return Zt(r.prev,r,e.prev)<0&&Zt(e.next,r,r.next)<0}function dd(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function L1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ig(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function nl(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Ig(r,e,t,n,i,s,a,o)}function P1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Lg(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Cl(r,e)&&Cl(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Zt(r.prev,r,e.prev)||Zt(r,e.prev,e))||co(r,e)&&Zt(r.prev,r,r.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function co(r,e){return r.x===e.x&&r.y===e.y}function Lg(r,e,t,n){let i=Yc(Zt(r,e,t)),s=Yc(Zt(r,e,n)),a=Yc(Zt(t,n,r)),o=Yc(Zt(t,n,e));return i!==s&&a!==o||!(i!==0||!qc(r,t,e))||!(s!==0||!qc(r,n,e))||!(a!==0||!qc(t,r,n))||!(o!==0||!qc(t,e,n))}function qc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Yc(r){return r>0?1:r<0?-1:0}function Cl(r,e){return Zt(r.prev,r,r.next)<0?Zt(r,e,r.next)>=0&&Zt(r,r.prev,e)>=0:Zt(r,e,r.prev)<0||Zt(r,r.next,e)<0}function Pg(r,e){let t=pd(r.i,r.x,r.y),n=pd(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Tm(r,e,t,n){let i=pd(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Il(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function pd(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var fd=class{static triangulate(e,t,n=2){return S1(e,t,n)}},Ji=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];wm(e),Em(n,e);let a=e.length;t.forEach(wm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Em(n,t[l]);let o=fd.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function wm(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Em(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Gr=class r extends Et{constructor(e=new tr([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:D1,b,E,R,D,B,k=!1;v&&(b=v.getSpacedPoints(h),k=!0,d=!1,E=v.computeFrenetFrames(h,!1),R=new U,D=new U,B=new U),d||(g=0,p=0,m=0,_=0);let V=o.extractPoints(c),Q=V.shape,G=V.holes;if(!Ji.isClockWise(Q)){Q=Q.reverse();for(let T=0,y=G.length;T<y;T++){let w=G[T];Ji.isClockWise(w)&&(G[T]=w.reverse())}}function O(T){let y=10000000000000001e-36,w=T[0];for(let A=1;A<=T.length;A++){let C=A%T.length,H=T[C],F=H.x-w.x,Y=H.y-w.y,ue=F*F+Y*Y,me=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(w.x),Math.abs(w.y));ue<=y*me*me?(T.splice(C,1),A--):w=H}}O(Q),G.forEach(O);let re=G.length,K=Q;for(let T=0;T<re;T++){let y=G[T];Q=Q.concat(y)}function ne(T,y,w){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(y,w)}let ee=Q.length;function fe(T,y,w){let A,C,H,F=T.x-y.x,Y=T.y-y.y,ue=w.x-T.x,me=w.y-T.y,Se=F*F+Y*Y,de=F*me-Y*ue;if(Math.abs(de)>Number.EPSILON){let Ue=Math.sqrt(Se),$e=Math.sqrt(ue*ue+me*me),yt=y.x-Y/Ue,wt=y.y+F/Ue,dt=((w.x-me/$e-yt)*me-(w.y+ue/$e-wt)*ue)/(F*me-Y*ue);A=yt+F*dt-T.x,C=wt+Y*dt-T.y;let Ge=A*A+C*C;if(Ge<=2)return new be(A,C);H=Math.sqrt(Ge/2)}else{let Ue=!1;F>Number.EPSILON?ue>Number.EPSILON&&(Ue=!0):F<-Number.EPSILON?ue<-Number.EPSILON&&(Ue=!0):Math.sign(Y)===Math.sign(me)&&(Ue=!0),Ue?(A=-Y,C=F,H=Math.sqrt(Se)):(A=F,C=Y,H=Math.sqrt(Se/2))}return new be(A/H,C/H)}let he=[];for(let T=0,y=K.length,w=y-1,A=T+1;T<y;T++,w++,A++)w===y&&(w=0),A===y&&(A=0),he[T]=fe(K[T],K[w],K[A]);let Ie=[],oe,q,J=he.concat();for(let T=0,y=re;T<y;T++){let w=G[T];oe=[];for(let A=0,C=w.length,H=C-1,F=A+1;A<C;A++,H++,F++)H===C&&(H=0),F===C&&(F=0),oe[A]=fe(w[A],w[H],w[F]);Ie.push(oe),J=J.concat(oe)}if(g===0)q=Ji.triangulateShape(K,G);else{let T=[],y=[];for(let w=0;w<g;w++){let A=w/g,C=p*Math.cos(A*Math.PI/2),H=m*Math.sin(A*Math.PI/2)+_;for(let F=0,Y=K.length;F<Y;F++){let ue=ne(K[F],he[F],H);P(ue.x,ue.y,-C),A===0&&T.push(ue)}for(let F=0,Y=re;F<Y;F++){let ue=G[F];oe=Ie[F];let me=[];for(let Se=0,de=ue.length;Se<de;Se++){let Ue=ne(ue[Se],oe[Se],H);P(Ue.x,Ue.y,-C),A===0&&me.push(Ue)}A===0&&y.push(me)}}q=Ji.triangulateShape(T,y)}let W=q.length,j=m+_;for(let T=0;T<ee;T++){let y=d?ne(Q[T],J[T],j):Q[T];k?(D.copy(E.normals[0]).multiplyScalar(y.x),R.copy(E.binormals[0]).multiplyScalar(y.y),B.copy(b[0]).add(D).add(R),P(B.x,B.y,B.z)):P(y.x,y.y,0)}for(let T=1;T<=h;T++)for(let y=0;y<ee;y++){let w=d?ne(Q[y],J[y],j):Q[y];k?(D.copy(E.normals[T]).multiplyScalar(w.x),R.copy(E.binormals[T]).multiplyScalar(w.y),B.copy(b[T]).add(D).add(R),P(B.x,B.y,B.z)):P(w.x,w.y,u/h*T)}for(let T=g-1;T>=0;T--){let y=T/g,w=p*Math.cos(y*Math.PI/2),A=m*Math.sin(y*Math.PI/2)+_;for(let C=0,H=K.length;C<H;C++){let F=ne(K[C],he[C],A);P(F.x,F.y,u+w)}for(let C=0,H=G.length;C<H;C++){let F=G[C];oe=Ie[C];for(let Y=0,ue=F.length;Y<ue;Y++){let me=ne(F[Y],oe[Y],A);k?P(me.x,me.y+b[h-1].y,b[h-1].x+w):P(me.x,me.y,u+w)}}}function L(T,y){let w=T.length;for(;--w>=0;){let A=w,C=w-1;C<0&&(C=T.length-1);for(let H=0,F=h+2*g;H<F;H++){let Y=ee*H,ue=ee*(H+1);f(y+A+Y,y+C+Y,y+C+ue,y+A+ue)}}}function P(T,y,w){l.push(T),l.push(y),l.push(w)}function I(T,y,w){x(T),x(y),x(w);let A=i.length/3,C=M.generateTopUV(n,i,A-3,A-2,A-1);S(C[0]),S(C[1]),S(C[2])}function f(T,y,w,A){x(T),x(y),x(A),x(y),x(w),x(A);let C=i.length/3,H=M.generateSideWallUV(n,i,C-6,C-3,C-2,C-1);S(H[0]),S(H[1]),S(H[3]),S(H[1]),S(H[2]),S(H[3])}function x(T){i.push(l[3*T+0]),i.push(l[3*T+1]),i.push(l[3*T+2])}function S(T){s.push(T.x),s.push(T.y)}(function(){let T=i.length/3;if(d){let y=0,w=ee*y;for(let A=0;A<W;A++){let C=q[A];I(C[2]+w,C[1]+w,C[0]+w)}y=h+2*g,w=ee*y;for(let A=0;A<W;A++){let C=q[A];I(C[0]+w,C[1]+w,C[2]+w)}}else{for(let y=0;y<W;y++){let w=q[y];I(w[2],w[1],w[0])}for(let y=0;y<W;y++){let w=q[y];I(w[0]+ee*h,w[1]+ee*h,w[2]+ee*h)}}n.addGroup(T,i.length/3-T,0)})(),(function(){let T=i.length/3,y=0;L(K,y),y+=K.length;for(let w=0,A=G.length;w<A;w++){let C=G[w];L(C,y),y+=C.length}n.addGroup(T,i.length/3-T,1)})()}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new dh[i.type]().fromJSON(i)),new r(n,e.options)}},D1={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new be(s,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],g=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(d,1-m),new be(_,1-v)]:[new be(o,1-l),new be(h,1-u),new be(p,1-m),new be(g,1-v)]}},nr=class r extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ho=class r extends Et{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new be,p=new U,m=new U,_=new U,g=0,v=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,p.x=1*v,p.y=-g,p.z=0*v,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,p.x=1*v,p.y=-g,p.z=0*v,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let M=0;M<=t;M++){let b=n+M*h*i,E=Math.sin(b),R=Math.cos(b);for(let D=0;D<=e.length-1;D++){u.x=e[D].x*E,u.y=e[D].y,u.z=e[D].x*R,a.push(u.x,u.y,u.z),d.x=M/t,d.y=D/(e.length-1),o.push(d.x,d.y);let B=l[3*D+0]*E,k=l[3*D+1],V=l[3*D+0]*R;c.push(B,k,V)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let E=b+M*e.length,R=E,D=E+e.length,B=E+e.length+1,k=E+1;s.push(R,D,k),s.push(B,k,D)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Vr=class r extends Ts{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Dn=class r extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],_=[],g=[];for(let v=0;v<h;v++){let M=v*d-a;for(let b=0;b<c;b++){let E=b*u-s;m.push(E,-M,0),_.push(0,0,1),g.push(b/o),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let M=0;M<o;M++){let b=M+c*v,E=M+c*(v+1),R=M+1+c*(v+1),D=M+1+c*v;p.push(b,E,D),p.push(E,R,D)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},fh=class r extends Et{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new U,m=new be;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let v=s+g/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let g=_*(n+1);for(let v=0;v<n;v++){let M=v+g,b=M,E=M+n+1,R=M+n+2,D=M+1;o.push(b,E,D),o.push(E,R,D)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mh=class r extends Et{constructor(e=new tr([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Ji.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,v=m.length;g<v;g++){let M=m[g];Ji.isClockWise(M)===!0&&(m[g]=M.reverse())}let _=Ji.triangulateShape(p,m);for(let g=0,v=m.length;g<v;g++){let M=m[g];p=p.concat(M)}for(let g=0,v=p.length;g<v;g++){let M=p[g];i.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let g=0,v=_.length;g<v;g++){let M=_[g],b=M[0]+u,E=M[1]+u,R=M[2]+u;n.push(b,E,R),l+=3}}this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Hr=class r extends Et{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],m=[],_=[],g=[];for(let v=0;v<=n;v++){let M=[],b=v/n,E=0;v===0&&a===0?E=.5/t:v===n&&l===Math.PI&&(E=-.5/t);for(let R=0;R<=t;R++){let D=R/t;u.x=-e*Math.cos(i+D*s)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+D*s)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(D+E,1-b),M.push(c++)}h.push(M)}for(let v=0;v<n;v++)for(let M=0;M<t;M++){let b=h[v][M+1],E=h[v][M],R=h[v+1][M],D=h[v+1][M+1];(v!==0||a>0)&&p.push(b,E,D),(v!==n-1||l<Math.PI)&&p.push(E,R,D)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gh=class r extends Ts{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jn=class r extends Et{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,g=p/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,g=(i+1)*(p-1)+m-1,v=(i+1)*(p-1)+m,M=(i+1)*p+m;a.push(_,g,M),a.push(g,v,M)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},xh=class r extends Et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,m=new U,_=new U,g=new U,v=new U;for(let b=0;b<=n;++b){let E=b/n*s*Math.PI*2;M(E,s,a,e,p),M(E+.01,s,a,e,m),g.subVectors(m,p),v.addVectors(m,p),_.crossVectors(g,v),v.crossVectors(_,g),_.normalize(),v.normalize();for(let R=0;R<=i;++R){let D=R/i*Math.PI*2,B=-t*Math.cos(D),k=t*Math.sin(D);u.x=p.x+(B*v.x+k*_.x),u.y=p.y+(B*v.y+k*_.y),u.z=p.z+(B*v.z+k*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(b/n),h.push(R/i)}}for(let b=1;b<=n;b++)for(let E=1;E<=i;E++){let R=(i+1)*(b-1)+(E-1),D=(i+1)*b+(E-1),B=(i+1)*b+E,k=(i+1)*(b-1)+E;o.push(R,D,k),o.push(D,B,k)}function M(b,E,R,D,B){let k=Math.cos(b),V=Math.sin(b),Q=R/E*b,G=Math.cos(Q);B.x=D*(2+G)*.5*k,B.y=D*(2+G)*V*.5,B.z=D*Math.sin(Q)*.5}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},uo=class r extends Et{constructor(e=new wl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new be,h=new U,u=[],d=[],p=[],m=[];function _(g){h=e.getPointAt(g/t,h);let v=a.normals[g],M=a.binormals[g];for(let b=0;b<=i;b++){let E=b/i*Math.PI*2,R=Math.sin(E),D=-Math.cos(E);l.x=D*v.x+R*M.x,l.y=D*v.y+R*M.y,l.z=D*v.z+R*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)_(g);_(s===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let v=0;v<=i;v++)c.x=g/t,c.y=v/i,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let v=1;v<=i;v++){let M=(i+1)*(g-1)+(v-1),b=(i+1)*g+(v-1),E=(i+1)*g+v,R=(i+1)*(g-1)+v;m.push(M,b,R),m.push(b,E,R)}})()})(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vh=class extends Et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let g=o.getX(p+_),v=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,g),s.fromBufferAttribute(a,v),Am(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Am(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Am(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var r_=Object.freeze({__proto__:null,BoxGeometry:Bi,CapsuleGeometry:ah,CircleGeometry:so,ConeGeometry:ao,CylinderGeometry:Js,DodecahedronGeometry:oh,EdgesGeometry:lh,ExtrudeGeometry:Gr,IcosahedronGeometry:nr,LatheGeometry:ho,OctahedronGeometry:Vr,PlaneGeometry:Dn,PolyhedronGeometry:Ts,RingGeometry:fh,ShapeGeometry:mh,SphereGeometry:Hr,TetrahedronGeometry:gh,TorusGeometry:Jn,TorusKnotGeometry:xh,TubeGeometry:uo,WireframeGeometry:vh});var Si=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$n=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ll=class extends Tn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ws=class extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_h=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yh=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zc(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function N1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function U1(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Rm(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Dg(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Wr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends Wr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:s=e,o=2*t-n;break;case ld:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case od:a=e,l=2*n-t;break;case ld:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,v=-d*g+2*d*_-d*m,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-p)*g+(1.5+p)*_+.5*m,E=p*g-p*_;for(let R=0;R!==o;++R)s[R]=v*a[h+R]+M*a[c+R]+b*a[l+R]+E*a[u+R];return s}},bh=class extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Sh=class extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zc(t,this.TimeBufferType),this.values=Zc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zc(e.times,Array),values:Zc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&N1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Zn.prototype.ValueTypeName="",Zn.prototype.TimeBufferType=Float32Array,Zn.prototype.ValueBufferType=Float32Array,Zn.prototype.DefaultInterpolation=Ws;var Ur=class extends Zn{constructor(e,t,n){super(e,t,n)}};Ur.prototype.ValueTypeName="bool",Ur.prototype.ValueBufferType=Array,Ur.prototype.DefaultInterpolation=Hs,Ur.prototype.InterpolantFactoryMethodLinear=void 0,Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};Pl.prototype.ValueTypeName="color";var ir=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="number";var Th=class extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(s,0,a,c-o,a,c,l);return s}},rr=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion",rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Zn{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="string",Or.prototype.ValueBufferType=Array,Or.prototype.DefaultInterpolation=Hs,Or.prototype.InterpolantFactoryMethodLinear=void 0,Or.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};sr.prototype.ValueTypeName="vector";var Dl=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(O1(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=U1(l);l=Rm(l,1,h),c=Rm(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new ir(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,m){if(d.length!==0){let _=[],g=[];Dg(d,_,g,p),_.length!==0&&m.push(new h(u,_,g))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let m=0;m<u[p].morphTargets.length;m++)d[u[p].morphTargets[m]]=-1;for(let m in d){let _=[],g=[];for(let v=0;v!==u[p].morphTargets.length;++v){let M=u[p];_.push(M.time),g.push(M.morphTarget===m?1:0)}i.push(new ir(".morphTargetInfluence["+m+"]",_,g))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(sr,d+".position",u,"pos",i),n(rr,d+".quaternion",u,"rot",i),n(sr,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function O1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return sr;case"color":return Pl;case"quaternion":return rr;case"bool":case"boolean":return Ur;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Dg(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},wh=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ng=new wh,ar=class{constructor(e){this.manager=e!==void 0?e:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr={},md=class extends Error{constructor(e,t){super(e),this.response=t}},po=class extends ar{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$i.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Nr[e]!==void 0)return void Nr[e].push({onLoad:t,onProgress:n,onError:i});Nr[e]=[],Nr[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Nr[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,_=0,g=new ReadableStream({start(v){(function M(){u.read().then(({done:b,value:E})=>{if(b)v.close();else{_+=E.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let D=0,B=h.length;D<B;D++){let k=h[D];k.onProgress&&k.onProgress(R)}v.enqueue(E),M()}},b=>{v.error(b)})})()}});return new Response(g)}throw new md(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{$i.add(`file:${e}`,c);let h=Nr[e];delete Nr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Nr[e];if(h===void 0)throw this.manager.itemError(e),c;delete Nr[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ya=new WeakMap,fo=class extends ar{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Ya.get(a);u===void 0&&(u=[],Ya.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ja("img");function l(){h(),t&&t(this);let u=Ya.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ya.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),$i.remove(`image:${e}`);let d=Ya.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Ya.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Qs=class extends ar{constructor(e){super(e)}load(e,t,n,i){let s=new cn,a=new fo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ea=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Nl=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},td=new et,Cm=new U,Im=new U,Ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cm),Im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Im),t.updateMatrixWorld(),td.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=class extends Ul{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*js*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ol=class extends ea{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new gd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lm=new et,tl=new U,nd=new U,xd=class extends Ul{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),tl.setFromMatrixPosition(e.matrixWorld),n.position.copy(tl),nd.copy(n.position),nd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nd),n.updateMatrixWorld(),i.makeTranslation(-tl.x,-tl.y,-tl.z),Lm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lm,n.coordinateSystem,n.reversedDepth)}},ta=class extends ea{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xd}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},or=class extends eo{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends Ul{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new vd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var id=new WeakMap,Fl=class extends ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(c=>{if(id.has(a)!==!0)return t&&t(c),s.manager.itemEnd(e),c;i&&i(id.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),id.set(l,c),$i.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var s_=new et,a_=new et,o_=new et;var Eh=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var l_=new U,c_=new Pn,h_=new U,u_=new U,d_=new U;var p_=new U,f_=new Pn,m_=new U,g_=new U;var up="\\[\\]\\.:\\/",F1=new RegExp("["+up+"]","g"),rd="[^"+up+"]",B1="[^"+up.replace("\\.","")+"]",z1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",rd)+/(WCOD+)?/.source.replace("WCOD",B1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd)+"$"),k1=["material","materials","bones","map"],Ot=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(e){let t=z1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);k1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=class{constructor(r,e,t){let n=t||Ot.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray],Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var v_=new et;var __=new be;var y_=new U,M_=new U,b_=new U,S_=new U,T_=new U,w_=new U,E_=new U;var A_=new U;var R_=new U,C_=new et,I_=new et;var L_=new U,P_=new Xe,D_=new Xe;var N_=new U,U_=new U,O_=new U;var F_=new U,B_=new eo;var z_=new Bn;var k_=new U;function dp(r,e,t,n){let i=(function(s){switch(s){case Ti:case Sd:return{byteLength:1,components:1};case vo:case Td:case _o:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case ra:case Fh:case wi:return{byteLength:4,components:1};case wd:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case kh:case Gh:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case Ei:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function r0(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function V1(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var _t={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Fe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ur={basic:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Nn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Nn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Nn([Fe.points,Fe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Nn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Nn([Fe.common,Fe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Nn([Fe.sprite,Fe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Nn([Fe.common,Fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Nn([Fe.lights,Fe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ur.physical={uniforms:Nn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Xh={r:0,b:0,g:0},oa=new kn,H1=new et;function W1(r,e,t,n,i,s,a){let o=new Xe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function _(g,v){g.getRGB(Xh,cp(r)),n.buffers.color.setClear(Xh.r,Xh.g,Xh.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(g,v=1){o.set(g),h=v,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,_(o,h)},render:function(g){let v=!1,M=m(g);M===null?_(o,h):M&&M.isColor&&(_(M,1),v=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(g,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===Gl)?(c===void 0&&(c=new Tt(new Bi(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:aa(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),oa.copy(v.backgroundRotation),oa.x*=-1,oa.y*=-1,oa.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(oa)),c.material.toneMapped=St.getTransfer(M.colorSpace)!==It,u===M&&d===M.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=M,d=M.version,p=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Tt(new Dn(2,2),new ui({name:"BackgroundMaterial",uniforms:aa(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=St.getTransfer(M.colorSpace)!==It,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),u===M&&d===M.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=M,d=M.version,p=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function j1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let M=[],b=[],E=[];for(let R=0;R<t;R++)M[R]=0,b[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:b,attributeDivisors:E,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let M=0,b=v.length;M<b;M++)v[M]=0}function u(v){d(v,0)}function d(v,M){let b=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;b[v]=1,E[v]===0&&(r.enableVertexAttribArray(v),E[v]=1),R[v]!==M&&(r.vertexAttribDivisor(v,M),R[v]=M)}function p(){let v=s.newAttributes,M=s.enabledAttributes;for(let b=0,E=M.length;b<E;b++)M[b]!==v[b]&&(r.disableVertexAttribArray(b),M[b]=0)}function m(v,M,b,E,R,D,B){B===!0?r.vertexAttribIPointer(v,M,b,R,D):r.vertexAttribPointer(v,M,b,E,R,D)}function _(){g(),a=!0,s!==i&&(s=i,o(s.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,M,b,E,R){let D=!1,B=(function(k,V,Q){let G=Q.wireframe===!0,O=n[k.id];O===void 0&&(O={},n[k.id]=O);let re=O[V.id];re===void 0&&(re={},O[V.id]=re);let K=re[G];return K===void 0&&(K=c(r.createVertexArray()),re[G]=K),K})(E,b,M);s!==B&&(s=B,o(s.object)),D=(function(k,V,Q,G){let O=s.attributes,re=V.attributes,K=0,ne=Q.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let fe=O[ee],he=re[ee];if(he===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(he=k.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;K++}return s.attributesNum!==K||s.index!==G})(v,E,b,R),D&&(function(k,V,Q,G){let O={},re=V.attributes,K=0,ne=Q.getAttributes();for(let ee in ne)if(ne[ee].location>=0){let fe=re[ee];fe===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor));let he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),O[ee]=he,K++}s.attributes=O,s.attributesNum=K,s.index=G})(v,E,b,R),R!==null&&e.update(R,r.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,(function(k,V,Q,G){h();let O=G.attributes,re=Q.getAttributes(),K=V.defaultAttributeValues;for(let ne in re){let ee=re[ne];if(ee.location>=0){let fe=O[ne];if(fe===void 0&&(ne==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),ne==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor)),fe!==void 0){let he=fe.normalized,Ie=fe.itemSize,oe=e.get(fe);if(oe===void 0)continue;let q=oe.buffer,J=oe.type,W=oe.bytesPerElement,j=J===r.INT||J===r.UNSIGNED_INT||fe.gpuType===Fh;if(fe.isInterleavedBufferAttribute){let L=fe.data,P=L.stride,I=fe.offset;if(L.isInstancedInterleavedBuffer){for(let f=0;f<ee.locationSize;f++)d(ee.location+f,L.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let f=0;f<ee.locationSize;f++)u(ee.location+f);r.bindBuffer(r.ARRAY_BUFFER,q);for(let f=0;f<ee.locationSize;f++)m(ee.location+f,Ie/ee.locationSize,J,he,P*W,(I+Ie/ee.locationSize*f)*W,j)}else{if(fe.isInstancedBufferAttribute){for(let L=0;L<ee.locationSize;L++)d(ee.location+L,fe.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let L=0;L<ee.locationSize;L++)u(ee.location+L);r.bindBuffer(r.ARRAY_BUFFER,q);for(let L=0;L<ee.locationSize;L++)m(ee.location+L,Ie/ee.locationSize,J,he,Ie*W,Ie/ee.locationSize*L*W,j)}}else if(K!==void 0){let he=K[ne];if(he!==void 0)switch(he.length){case 2:r.vertexAttrib2fv(ee.location,he);break;case 3:r.vertexAttrib3fv(ee.location,he);break;case 4:r.vertexAttrib4fv(ee.location,he);break;default:r.vertexAttrib1fv(ee.location,he)}}}}p()})(v,M,b,E),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let v in n){let M=n[v];for(let b in M){let E=M[b];for(let R in E)l(E[R].object),delete E[R];delete M[b]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let M=n[v.id];for(let b in M){let E=M[b];for(let R in E)l(E[R].object),delete E[R];delete M[b]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let M in n){let b=n[M];if(b[v.id]===void 0)continue;let E=b[v.id];for(let R in E)l(E[R].object),delete E[R];delete b[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function X1(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function q1(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Ei||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===_o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ti&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==wi&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Y1(r){let e=this,t=null,n=0,i=!1,s=!1,a=new li,o=new ut,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=l.value,p!==!0||_===null){let g=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<g)&&(_=new Float32Array(g));for(let M=0,b=d;M!==m;++M,b+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(_,b),_[b+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,g=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,M=4*v,b=g.clippingState||null;l.value=b,b=c(p,u,M,d);for(let E=0;E!==M;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function Z1(r){let e=new WeakMap;function t(i,s){return s===Nh?i.mapping=go:s===Uh&&(i.mapping=na),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Nh||s===Uh){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new nh(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ug=[.125,.215,.35,.446,.526,.582],jl=20,pp=new or,Og=new Xe,fp=null,mp=0,gp=0,xp=!1,ca=(1+Math.sqrt(5))/2,bo=1/ca,Fg=[new U(-ca,bo,0),new U(ca,bo,0),new U(-bo,0,ca),new U(bo,0,ca),new U(0,ca,-bo),new U(0,ca,bo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],K1=new U,Zh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=K1}=s;fp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fp,mp,gp),this._renderer.xr.enabled=xp,e.scissorTest=!1,qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===na?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:_o,format:Ei,colorSpace:Sn,depthBuffer:!1},i=Bg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bg(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Ug.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=Ug[d-a+4-1]:d===0&&(m=0),c.push(m);let _=1/(p-2),g=-_,v=1+_,M=[g,g,v,g,v,v,g,g,v,v,g,v],b=6,E=6,R=3,D=2,B=1,k=new Float32Array(R*E*b),V=new Float32Array(D*E*b),Q=new Float32Array(B*E*b);for(let O=0;O<b;O++){let re=O%3*2/3-1,K=O>2?0:-1,ne=[re,K,0,re+2/3,K,0,re+2/3,K+1,0,re,K,0,re+2/3,K+1,0,re,K+1,0];k.set(ne,R*E*O),V.set(M,D*E*O);let ee=[O,O,O,O,O,O];Q.set(ee,B*E*O)}let G=new Et;G.setAttribute("position",new Lt(k,R)),G.setAttribute("uv",new Lt(V,D)),G.setAttribute("faceIndex",new Lt(Q,B)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(jl),h=new U(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:jl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ap(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,pp)}_sceneToCubeUV(e,t,n,i,s){let a=new nn(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Og),c.toneMapping=Xr,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null));let d=new Jt({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),p=new Tt(new Bi,d),m=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,m=!0):(d.color.copy(Og),m=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,o[g],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[g],s.y,s.z)):v===1?(a.up.set(0,0,o[g]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[g],s.z)):(a.up.set(0,o[g],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[g]));let M=this._cubeSize;qh(i,v*M,g>2?M:0,M,M),c.setRenderTarget(i),m&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===go||e.mapping===na;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zg());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;qh(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,pp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fg[(i-s-1)%Fg.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Tt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):jl;_>jl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let g=[],v=0;for(let E=0;E<jl;++E){let R=E/m,D=Math.exp(-R*R/2);g.push(D),E===0?v+=D:E<_&&(v+=2*D)}for(let E=0;E<g.length;E++)g[E]=g[E]/v;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let b=this._sizeLods[i];qh(t,3*b*(i>M-4?i-M+4:0),4*(this._cubeSize-b),3*b,2*b),l.setRenderTarget(t),l.render(h,pp)}};function Bg(r,e,t){let n=new bi(r,e,t);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function zg(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ap(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function kg(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Ap(){return`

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
	`}function J1(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Nh||s===Uh,o=s===go||s===na;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Zh(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Zh(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&$a("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Q1(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let g=0,v=_.length;g<v;g+=3){let M=_[g+0],b=_[g+1],E=_[g+2];c.push(M,b,b,E,E,M)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let g=0,v=_.length/3-1;g<v;g+=3){let M=g+0,b=g+1,E=g+2;c.push(M,b,b,E,E,M)}}}let p=new(lp(c)?ul:hl)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function ex(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function tx(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function nx(r,e,t){let n=new WeakMap,i=new Rt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let k=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),m===!0&&(M=3);let b=a.attributes.position.count*M,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let R=new Float32Array(b*E*4*h),D=new ll(R,b,E,h);D.type=wi,D.needsUpdate=!0;let B=4*M;for(let V=0;V<h;V++){let Q=_[V],G=g[V],O=v[V],re=b*E*4*V;for(let K=0;K<Q.count;K++){let ne=K*B;d===!0&&(i.fromBufferAttribute(Q,K),R[re+ne+0]=i.x,R[re+ne+1]=i.y,R[re+ne+2]=i.z,R[re+ne+3]=0),p===!0&&(i.fromBufferAttribute(G,K),R[re+ne+4]=i.x,R[re+ne+5]=i.y,R[re+ne+6]=i.z,R[re+ne+7]=0),m===!0&&(i.fromBufferAttribute(O,K),R[re+ne+8]=i.x,R[re+ne+9]=i.y,R[re+ne+10]=i.z,R[re+ne+11]=O.itemSize===4?i.w:1)}}u={count:h,texture:D,size:new be(b,E)},n.set(a,u),a.addEventListener("dispose",k)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function ix(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var s0=new cn,Gg=new Ks(1,1),a0=new ll,o0=new eh,l0=new dl,Vg=[],Hg=[],Wg=new Float32Array(16),jg=new Float32Array(9),Xg=new Float32Array(4);function To(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Vg[i];if(s===void 0&&(s=new Float32Array(i),Vg[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function hn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Jh(r,e){let t=Hg[e];t===void 0&&(t=new Int32Array(e),Hg[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function rx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function sx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;r.uniform2fv(this.addr,e),un(t,e)}}function ax(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;r.uniform3fv(this.addr,e),un(t,e)}}function ox(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;r.uniform4fv(this.addr,e),un(t,e)}}function lx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Xg.set(n),r.uniformMatrix2fv(this.addr,!1,Xg),un(t,n)}}function cx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;jg.set(n),r.uniformMatrix3fv(this.addr,!1,jg),un(t,n)}}function hx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Wg.set(n),r.uniformMatrix4fv(this.addr,!1,Wg),un(t,n)}}function ux(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function dx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;r.uniform2iv(this.addr,e),un(t,e)}}function px(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;r.uniform3iv(this.addr,e),un(t,e)}}function fx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;r.uniform4iv(this.addr,e),un(t,e)}}function mx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function gx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;r.uniform2uiv(this.addr,e),un(t,e)}}function xx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;r.uniform3uiv(this.addr,e),un(t,e)}}function vx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;r.uniform4uiv(this.addr,e),un(t,e)}}function _x(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Gg.compareFunction=rp,s=Gg):s=s0,t.setTexture2D(e||s,i)}function yx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||o0,i)}function Mx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||l0,i)}function bx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||a0,i)}function Sx(r,e){r.uniform1fv(this.addr,e)}function Tx(r,e){let t=To(e,this.size,2);r.uniform2fv(this.addr,t)}function wx(r,e){let t=To(e,this.size,3);r.uniform3fv(this.addr,t)}function Ex(r,e){let t=To(e,this.size,4);r.uniform4fv(this.addr,t)}function Ax(r,e){let t=To(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Rx(r,e){let t=To(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Cx(r,e){let t=To(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ix(r,e){r.uniform1iv(this.addr,e)}function Lx(r,e){r.uniform2iv(this.addr,e)}function Px(r,e){r.uniform3iv(this.addr,e)}function Dx(r,e){r.uniform4iv(this.addr,e)}function Nx(r,e){r.uniform1uiv(this.addr,e)}function Ux(r,e){r.uniform2uiv(this.addr,e)}function Ox(r,e){r.uniform3uiv(this.addr,e)}function Fx(r,e){r.uniform4uiv(this.addr,e)}function Bx(r,e,t){let n=this.cache,i=e.length,s=Jh(t,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||s0,s[a])}function zx(r,e,t){let n=this.cache,i=e.length,s=Jh(t,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||o0,s[a])}function kx(r,e,t){let n=this.cache,i=e.length,s=Jh(t,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||l0,s[a])}function Gx(r,e,t){let n=this.cache,i=e.length,s=Jh(t,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||a0,s[a])}var _p=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return rx;case 35664:return sx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return fx;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}})(t.type)}},yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Sx;case 35664:return Tx;case 35665:return wx;case 35666:return Ex;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Px;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Ox;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Gx}})(t.type)}},Mp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},vp=/(\w+)(\])?(\[|\.)?/g;function qg(r,e){r.seq.push(e),r.map[e.id]=e}function Vx(r,e,t){let n=r.name,i=n.length;for(vp.lastIndex=0;;){let s=vp.exec(n),a=vp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){qg(t,c===void 0?new _p(o,r,e):new yp(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Mp(o),qg(t,h)),t=h}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Vx(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Yg(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Hx=0,Zg=new ut;function Kg(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Wx(r,e){let t=(function(n){St._getMatrix(Zg,St.workingColorSpace,n);let i=`mat3( ${Zg.elements.map(s=>s.toFixed(4))} )`;switch(St.getTransfer(n)){case al:return[i,"LinearTransferOETF"];case It:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(r,e){let t;switch(e){case rg:t="Linear";break;case sg:t="Reinhard";break;case ag:t="Cineon";break;case og:t="ACESFilmic";break;case cg:t="AgX";break;case hg:t="Neutral";break;case lg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yh=new U;function Xx(){return St.getLuminanceCoefficients(Yh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Yh.x.toFixed(4)}, ${Yh.y.toFixed(4)}, ${Yh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xl(r){return r!==""}function Jg(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $g(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(r){return r.replace(qx,Zx)}var Yx=new Map;function Zx(r,e){let t=_t[e];if(t===void 0){let n=Yx.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return bp(t)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(r){return r.replace(Kx,Jx)}function Jx(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function e0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function $x(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let O="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===Bl?O="SHADOWMAP_TYPE_PCF":G.shadowMapType===Nm?O="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===lr&&(O="SHADOWMAP_TYPE_VSM"),O})(t),c=(function(G){let O="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case go:case na:O="ENVMAP_TYPE_CUBE";break;case Gl:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(G){let O="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===na&&(O="ENVMAP_MODE_REFRACTION"),O})(t),u=(function(G){let O="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case tg:O="ENVMAP_BLENDING_MULTIPLY";break;case ng:O="ENVMAP_BLENDING_MIX";break;case ig:O="ENVMAP_BLENDING_ADD"}return O})(t),d=(function(G){let O=G.envMapCubeUVHeight;if(O===null)return null;let re=Math.log2(O)-2,K=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:K,maxMip:re}})(t),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xl).join(`
`)})(t),m=(function(G){let O=[];for(let re in G){let K=G[re];K!==!1&&O.push("#define "+re+" "+K)}return O.join(`
`)})(s),_=i.createProgram(),g,v,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xl).join(`
`),g.length>0&&(g+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xl).join(`
`),v.length>0&&(v+=`
`)):(g=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xl).join(`
`),v=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Xr?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Wx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xl).join(`
`)),a=bp(a),a=Jg(a,t),a=$g(a,t),o=bp(o),o=Jg(o,t),o=$g(o,t),a=Qg(a),o=Qg(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["#define varying in",t.glslVersion===ap?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ap?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=M+g+a,E=M+v+o,R=Yg(i,i.VERTEX_SHADER,b),D=Yg(i,i.FRAGMENT_SHADER,E);function B(G){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(_)||"",re=i.getShaderInfoLog(R)||"",K=i.getShaderInfoLog(D)||"",ne=O.trim(),ee=re.trim(),fe=K.trim(),he=!0,Ie=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(he=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,D);else{let oe=Kg(i,R,"vertex"),q=Kg(i,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ne+`
`+oe+`
`+q)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):ee!==""&&fe!==""||(Ie=!1);Ie&&(G.diagnostics={runnable:he,programLog:ne,vertexShader:{log:ee,prefix:g},fragmentShader:{log:fe,prefix:v}})}i.deleteShader(R),i.deleteShader(D),k=new So(i,_),V=(function(O,re){let K={},ne=O.getProgramParameter(re,O.ACTIVE_ATTRIBUTES);for(let ee=0;ee<ne;ee++){let fe=O.getActiveAttrib(re,ee),he=fe.name,Ie=1;fe.type===O.FLOAT_MAT2&&(Ie=2),fe.type===O.FLOAT_MAT3&&(Ie=3),fe.type===O.FLOAT_MAT4&&(Ie=4),K[he]={type:fe.type,location:O.getAttribLocation(re,he),locationSize:Ie}}return K})(i,_)}let k,V;i.attachShader(_,R),i.attachShader(_,D),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return k===void 0&&B(this),k},this.getAttributes=function(){return V===void 0&&B(this),V};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=i.getProgramParameter(_,37297)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=D,this}var Qx=0,Sp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tp(e),t.set(e,n)),n}},Tp=class{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}};function ev(r,e,t,n,i,s,a){let o=new cl,l=new Sp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return c.add(g),g===0?"uv":`uv${g}`}return{getParameters:function(g,v,M,b,E){let R=b.fog,D=E.geometry,B=g.isMeshStandardMaterial?b.environment:null,k=(g.isMeshStandardMaterial?t:e).get(g.envMap||B),V=k&&k.mapping===Gl?k.image.height:null,Q=m[g.type];g.precision!==null&&(p=i.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=G!==void 0?G.length:0,re,K,ne,ee,fe=0;if(D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3),Q){let on=ur[Q];re=on.vertexShader,K=on.fragmentShader}else re=g.vertexShader,K=g.fragmentShader,l.update(g),ne=l.getVertexShaderID(g),ee=l.getFragmentShaderID(g);let he=r.getRenderTarget(),Ie=r.state.buffers.depth.getReversed(),oe=E.isInstancedMesh===!0,q=E.isBatchedMesh===!0,J=!!g.map,W=!!g.matcap,j=!!k,L=!!g.aoMap,P=!!g.lightMap,I=!!g.bumpMap,f=!!g.normalMap,x=!!g.displacementMap,S=!!g.emissiveMap,T=!!g.metalnessMap,y=!!g.roughnessMap,w=g.anisotropy>0,A=g.clearcoat>0,C=g.dispersion>0,H=g.iridescence>0,F=g.sheen>0,Y=g.transmission>0,ue=w&&!!g.anisotropyMap,me=A&&!!g.clearcoatMap,Se=A&&!!g.clearcoatNormalMap,de=A&&!!g.clearcoatRoughnessMap,Ue=H&&!!g.iridescenceMap,$e=H&&!!g.iridescenceThicknessMap,yt=F&&!!g.sheenColorMap,wt=F&&!!g.sheenRoughnessMap,dt=!!g.specularMap,Ge=!!g.specularColorMap,nt=!!g.specularIntensityMap,ft=Y&&!!g.transmissionMap,Vt=Y&&!!g.thicknessMap,We=!!g.gradientMap,mt=!!g.alphaMap,gt=g.alphaTest>0,ii=!!g.alphaHash,ri=!!g.extensions,X=Xr;g.toneMapped&&(he!==null&&he.isXRRenderTarget!==!0||(X=r.toneMapping));let Ht={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:re,fragmentShader:K,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:q,batchingColor:q&&E._colorsTexture!==null,instancing:oe,instancingColor:oe&&E.instanceColor!==null,instancingMorph:oe&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?r.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Sn,alphaToCoverage:!!g.alphaToCoverage,map:J,matcap:W,envMap:j,envMapMode:j&&k.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:P,bumpMap:I,normalMap:f,displacementMap:d&&x,emissiveMap:S,normalMapObjectSpace:f&&g.normalMapType===xg,normalMapTangentSpace:f&&g.normalMapType===gg,metalnessMap:T,roughnessMap:y,anisotropy:w,anisotropyMap:ue,clearcoat:A,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:de,dispersion:C,iridescence:H,iridescenceMap:Ue,iridescenceThicknessMap:$e,sheen:F,sheenColorMap:yt,sheenRoughnessMap:wt,specularMap:dt,specularColorMap:Ge,specularIntensityMap:nt,transmission:Y,transmissionMap:ft,thicknessMap:Vt,gradientMap:We,opaque:g.transparent===!1&&g.blending===zl&&g.alphaToCoverage===!1,alphaMap:mt,alphaTest:gt,alphaHash:ii,combine:g.combine,mapUv:J&&_(g.map.channel),aoMapUv:L&&_(g.aoMap.channel),lightMapUv:P&&_(g.lightMap.channel),bumpMapUv:I&&_(g.bumpMap.channel),normalMapUv:f&&_(g.normalMap.channel),displacementMapUv:x&&_(g.displacementMap.channel),emissiveMapUv:S&&_(g.emissiveMap.channel),metalnessMapUv:T&&_(g.metalnessMap.channel),roughnessMapUv:y&&_(g.roughnessMap.channel),anisotropyMapUv:ue&&_(g.anisotropyMap.channel),clearcoatMapUv:me&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(g.sheenRoughnessMap.channel),specularMapUv:dt&&_(g.specularMap.channel),specularColorMapUv:Ge&&_(g.specularColorMap.channel),specularIntensityMapUv:nt&&_(g.specularIntensityMap.channel),transmissionMapUv:ft&&_(g.transmissionMap.channel),thicknessMapUv:Vt&&_(g.thicknessMap.channel),alphaMapUv:mt&&_(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(f||w),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(J||mt),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:E.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&M.length>0,shadowMapType:r.shadowMap.type,toneMapping:X,decodeVideoTexture:J&&g.map.isVideoTexture===!0&&St.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:S&&g.emissiveMap.isVideoTexture===!0&&St.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pt,flipSided:g.side===pi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ri&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ri&&g.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht},getProgramCacheKey:function(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let M in g.defines)v.push(M),v.push(g.defines[M]);return g.isRawShaderMaterial===!1&&((function(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)})(v,g),(function(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)})(v,g),v.push(r.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()},getUniforms:function(g){let v=m[g.type],M;if(v){let b=ur[v];M=Rg.clone(b.uniforms)}else M=g.uniforms;return M},acquireProgram:function(g,v){let M;for(let b=0,E=h.length;b<E;b++){let R=h[b];if(R.cacheKey===v){M=R,++M.usedTimes;break}}return M===void 0&&(M=new $x(r,v,g,s),h.push(M)),M},releaseProgram:function(g){if(--g.usedTimes===0){let v=h.indexOf(g);h[v]=h[h.length-1],h.pop(),g.destroy()}},releaseShaderCache:function(g){l.remove(g)},programs:h,dispose:function(){l.dispose()}}}function tv(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function nv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function t0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function n0(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||nv),n.length>1&&n.sort(o||t0),i.length>1&&i.sort(o||t0)}}}function iv(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new n0,r.set(e,[i])):t>=n.length?(i=new n0,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function rv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U}}return r[e.id]=t,t}}}var sv=0;function av(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ov(r){let e=new rv,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new U);let i=new U,s=new et,a=new et;return{setup:function(o){let l=0,c=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let u=0,d=0,p=0,m=0,_=0,g=0,v=0,M=0,b=0,E=0,R=0;o.sort(av);for(let B=0,k=o.length;B<k;B++){let V=o[B],Q=V.color,G=V.intensity,O=V.distance,re=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)l+=Q.r*G,c+=Q.g*G,h+=Q.b*G;else if(V.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(V.sh.coefficients[K],G);R++}else if(V.isDirectionalLight){let K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let ne=V.shadow,ee=t.get(V);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,n.directionalShadow[u]=ee,n.directionalShadowMap[u]=re,n.directionalShadowMatrix[u]=V.shadow.matrix,g++}n.directional[u]=K,u++}else if(V.isSpotLight){let K=e.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(Q).multiplyScalar(G),K.distance=O,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,n.spot[p]=K;let ne=V.shadow;if(V.map&&(n.spotLightMap[b]=V.map,b++,ne.updateMatrices(V),V.castShadow&&E++),n.spotLightMatrix[p]=ne.matrix,V.castShadow){let ee=t.get(V);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,n.spotShadow[p]=ee,n.spotShadowMap[p]=re,M++}p++}else if(V.isRectAreaLight){let K=e.get(V);K.color.copy(Q).multiplyScalar(G),K.halfWidth.set(.5*V.width,0,0),K.halfHeight.set(0,.5*V.height,0),n.rectArea[m]=K,m++}else if(V.isPointLight){let K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){let ne=V.shadow,ee=t.get(V);ee.shadowIntensity=ne.intensity,ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,ee.shadowCameraNear=ne.camera.near,ee.shadowCameraFar=ne.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=re,n.pointShadowMatrix[d]=V.shadow.matrix,v++}n.point[d]=K,d++}else if(V.isHemisphereLight){let K=e.get(V);K.skyColor.copy(V.color).multiplyScalar(G),K.groundColor.copy(V.groundColor).multiplyScalar(G),n.hemi[_]=K,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let D=n.hash;D.directionalLength===u&&D.pointLength===d&&D.spotLength===p&&D.rectAreaLength===m&&D.hemiLength===_&&D.numDirectionalShadows===g&&D.numPointShadows===v&&D.numSpotShadows===M&&D.numSpotMaps===b&&D.numLightProbes===R||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.directionalLength=u,D.pointLength=d,D.spotLength=p,D.rectAreaLength=m,D.hemiLength=_,D.numDirectionalShadows=g,D.numPointShadows=v,D.numSpotShadows=M,D.numSpotMaps=b,D.numLightProbes=R,n.version=sv++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let _=0,g=o.length;_<g;_++){let v=o[_];if(v.isDirectionalLight){let M=n.directional[c];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),c++}else if(v.isSpotLight){let M=n.spot[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let M=n.rectArea[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(.5*v.width,0,0),M.halfHeight.set(0,.5*v.height,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),p++}}},state:n}}function i0(r){let e=new ov(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function lv(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new i0(r),e.set(t,[s])):n>=i.length?(s=new i0(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function cv(r,e,t){let n=new bs,i=new be,s=new be,a=new Rt,o=new _h({depthPacking:mg}),l=new yh,c={},h=t.maxTextureSize,u={[As]:pi,[pi]:As,[Pt]:Pt},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Tt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let v=this.type;function M(D,B){let k=e.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new bi(i.x,i.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,r.setRenderTarget(D.mapPass),r.clear(),r.renderBufferDirect(B,null,k,d,_,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,r.setRenderTarget(D.map),r.clear(),r.renderBufferDirect(B,null,k,p,_,null)}function b(D,B,k,V){let Q=null,G=k.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(G!==void 0)Q=G;else if(Q=k.isPointLight===!0?l:o,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let O=Q.uuid,re=B.uuid,K=c[O];K===void 0&&(K={},c[O]=K);let ne=K[re];ne===void 0&&(ne=Q.clone(),K[re]=ne,B.addEventListener("dispose",R)),Q=ne}return Q.visible=B.visible,Q.wireframe=B.wireframe,Q.side=V===lr?B.shadowSide!==null?B.shadowSide:B.side:B.shadowSide!==null?B.shadowSide:u[B.side],Q.alphaMap=B.alphaMap,Q.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,Q.map=B.map,Q.clipShadows=B.clipShadows,Q.clippingPlanes=B.clippingPlanes,Q.clipIntersection=B.clipIntersection,Q.displacementMap=B.displacementMap,Q.displacementScale=B.displacementScale,Q.displacementBias=B.displacementBias,Q.wireframeLinewidth=B.wireframeLinewidth,Q.linewidth=B.linewidth,k.isPointLight===!0&&Q.isMeshDistanceMaterial===!0&&(r.properties.get(Q).light=k),Q}function E(D,B,k,V,Q){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Q===lr)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,D.matrixWorld);let O=e.update(D),re=D.material;if(Array.isArray(re)){let K=O.groups;for(let ne=0,ee=K.length;ne<ee;ne++){let fe=K[ne],he=re[fe.materialIndex];if(he&&he.visible){let Ie=b(D,he,V,Q);D.onBeforeShadow(r,D,B,k,O,Ie,fe),r.renderBufferDirect(k,null,O,Ie,D,fe),D.onAfterShadow(r,D,B,k,O,Ie,fe)}}}else if(re.visible){let K=b(D,re,V,Q);D.onBeforeShadow(r,D,B,k,O,K,null),r.renderBufferDirect(k,null,O,K,D,null),D.onAfterShadow(r,D,B,k,O,K,null)}}let G=D.children;for(let O=0,re=G.length;O<re;O++)E(G[O],B,k,V,Q)}function R(D){D.target.removeEventListener("dispose",R);for(let B in c){let k=c[B],V=D.target.uuid;V in k&&(k[V].dispose(),delete k[V])}}this.render=function(D,B,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let V=r.getRenderTarget(),Q=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Rs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let re=v!==lr&&this.type===lr,K=v===lr&&this.type!==lr;for(let ne=0,ee=D.length;ne<ee;ne++){let fe=D[ne],he=fe.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;i.copy(he.mapSize);let Ie=he.getFrameExtents();if(i.multiply(Ie),s.copy(he.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Ie.x),i.x=s.x*Ie.x,he.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Ie.y),i.y=s.y*Ie.y,he.mapSize.y=s.y)),he.map===null||re===!0||K===!0){let q=this.type!==lr?{minFilter:hi,magFilter:hi}:{};he.map!==null&&he.map.dispose(),he.map=new bi(i.x,i.y,q),he.map.texture.name=fe.name+".shadowMap",he.camera.updateProjectionMatrix()}r.setRenderTarget(he.map),r.clear();let oe=he.getViewportCount();for(let q=0;q<oe;q++){let J=he.getViewport(q);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),O.viewport(a),he.updateMatrices(fe,q),n=he.getFrustum(),E(B,k,he.camera,fe,this.type)}he.isPointLightShadow!==!0&&this.type===lr&&M(he,k),he.needsUpdate=!1}v=this.type,g.needsUpdate=!1,r.setRenderTarget(V,Q,G)}}var hv={[Ah]:Rh,[Ch]:Ph,[Ih]:Dh,[kl]:Lh,[Rh]:Ah,[Ph]:Ch,[Dh]:Ih,[Lh]:kl};function uv(r,e){let t=new function(){let y=!1,w=new Rt,A=null,C=new Rt(0,0,0,0);return{setMask:function(H){A===H||y||(r.colorMask(H,H,H,H),A=H)},setLocked:function(H){y=H},setClear:function(H,F,Y,ue,me){me===!0&&(H*=ue,F*=ue,Y*=ue),w.set(H,F,Y,ue),C.equals(w)===!1&&(r.clearColor(H,F,Y,ue),C.copy(w))},reset:function(){y=!1,A=null,C.set(-1,0,0,0)}}},n=new function(){let y=!1,w=!1,A=null,C=null,H=null;return{setReversed:function(F){if(w!==F){let Y=e.get("EXT_clip_control");F?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),w=F;let ue=H;H=null,this.setClear(ue)}},getReversed:function(){return w},setTest:function(F){F?j(r.DEPTH_TEST):L(r.DEPTH_TEST)},setMask:function(F){A===F||y||(r.depthMask(F),A=F)},setFunc:function(F){if(w&&(F=hv[F]),C!==F){switch(F){case Ah:r.depthFunc(r.NEVER);break;case Rh:r.depthFunc(r.ALWAYS);break;case Ch:r.depthFunc(r.LESS);break;case kl:r.depthFunc(r.LEQUAL);break;case Ih:r.depthFunc(r.EQUAL);break;case Lh:r.depthFunc(r.GEQUAL);break;case Ph:r.depthFunc(r.GREATER);break;case Dh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}C=F}},setLocked:function(F){y=F},setClear:function(F){H!==F&&(w&&(F=1-F),r.clearDepth(F),H=F)},reset:function(){y=!1,A=null,C=null,H=null,w=!1}}},i=new function(){let y=!1,w=null,A=null,C=null,H=null,F=null,Y=null,ue=null,me=null;return{setTest:function(Se){y||(Se?j(r.STENCIL_TEST):L(r.STENCIL_TEST))},setMask:function(Se){w===Se||y||(r.stencilMask(Se),w=Se)},setFunc:function(Se,de,Ue){A===Se&&C===de&&H===Ue||(r.stencilFunc(Se,de,Ue),A=Se,C=de,H=Ue)},setOp:function(Se,de,Ue){F===Se&&Y===de&&ue===Ue||(r.stencilOp(Se,de,Ue),F=Se,Y=de,ue=Ue)},setLocked:function(Se){y=Se},setClear:function(Se){me!==Se&&(r.clearStencil(Se),me=Se)},reset:function(){y=!1,w=null,A=null,C=null,H=null,F=null,Y=null,ue=null,me=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,g=null,v=null,M=null,b=null,E=new Xe(0,0,0),R=0,D=!1,B=null,k=null,V=null,Q=null,G=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,K=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ne)[1]),re=K>=1):ne.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),re=K>=2);let ee=null,fe={},he=r.getParameter(r.SCISSOR_BOX),Ie=r.getParameter(r.VIEWPORT),oe=new Rt().fromArray(he),q=new Rt().fromArray(Ie);function J(y,w,A,C){let H=new Uint8Array(4),F=r.createTexture();r.bindTexture(y,F),r.texParameteri(y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<A;Y++)y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?r.texImage3D(w,0,r.RGBA,1,1,C,0,r.RGBA,r.UNSIGNED_BYTE,H):r.texImage2D(w+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,H);return F}let W={};function j(y){o[y]!==!0&&(r.enable(y),o[y]=!0)}function L(y){o[y]!==!1&&(r.disable(y),o[y]=!1)}W[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),j(r.DEPTH_TEST),n.setFunc(kl),x(!1),S(_d),j(r.CULL_FACE),f(Rs);let P={[mo]:r.FUNC_ADD,[Om]:r.FUNC_SUBTRACT,[Fm]:r.FUNC_REVERSE_SUBTRACT};P[Bm]=r.MIN,P[zm]=r.MAX;let I={[km]:r.ZERO,[Gm]:r.ONE,[Vm]:r.SRC_COLOR,[Wm]:r.SRC_ALPHA,[Km]:r.SRC_ALPHA_SATURATE,[Ym]:r.DST_COLOR,[Xm]:r.DST_ALPHA,[Hm]:r.ONE_MINUS_SRC_COLOR,[jm]:r.ONE_MINUS_SRC_ALPHA,[Zm]:r.ONE_MINUS_DST_COLOR,[qm]:r.ONE_MINUS_DST_ALPHA,[Jm]:r.CONSTANT_COLOR,[$m]:r.ONE_MINUS_CONSTANT_COLOR,[Qm]:r.CONSTANT_ALPHA,[eg]:r.ONE_MINUS_CONSTANT_ALPHA};function f(y,w,A,C,H,F,Y,ue,me,Se){if(y!==Rs){if(d===!1&&(j(r.BLEND),d=!0),y===Um)H=H||w,F=F||A,Y=Y||C,w===m&&H===v||(r.blendEquationSeparate(P[w],P[H]),m=w,v=H),A===_&&C===g&&F===M&&Y===b||(r.blendFuncSeparate(I[A],I[C],I[F],I[Y]),_=A,g=C,M=F,b=Y),ue.equals(E)!==!1&&me===R||(r.blendColor(ue.r,ue.g,ue.b,me),E.copy(ue),R=me),p=y,D=!1;else if(y!==p||Se!==D){if(m===mo&&v===mo||(r.blendEquation(r.FUNC_ADD),m=mo,v=mo),Se)switch(y){case zl:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cr:r.blendFunc(r.ONE,r.ONE);break;case yd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Md:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}else switch(y){case zl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",y)}_=null,g=null,M=null,b=null,E.set(0,0,0),R=0,p=y,D=Se}}else d===!0&&(L(r.BLEND),d=!1)}function x(y){B!==y&&(y?r.frontFace(r.CW):r.frontFace(r.CCW),B=y)}function S(y){y!==Pm?(j(r.CULL_FACE),y!==k&&(y===_d?r.cullFace(r.BACK):y===Dm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):L(r.CULL_FACE),k=y}function T(y,w,A){y?(j(r.POLYGON_OFFSET_FILL),Q===w&&G===A||(r.polygonOffset(w,A),Q=w,G=A)):L(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:j,disable:L,bindFramebuffer:function(y,w){return l[y]!==w&&(r.bindFramebuffer(y,w),l[y]=w,y===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=w),y===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=w),!0)},drawBuffers:function(y,w){let A=h,C=!1;if(y){A=c.get(w),A===void 0&&(A=[],c.set(w,A));let H=y.textures;if(A.length!==H.length||A[0]!==r.COLOR_ATTACHMENT0){for(let F=0,Y=H.length;F<Y;F++)A[F]=r.COLOR_ATTACHMENT0+F;A.length=H.length,C=!0}}else A[0]!==r.BACK&&(A[0]=r.BACK,C=!0);C&&r.drawBuffers(A)},useProgram:function(y){return u!==y&&(r.useProgram(y),u=y,!0)},setBlending:f,setMaterial:function(y,w){y.side===Pt?L(r.CULL_FACE):j(r.CULL_FACE);let A=y.side===pi;w&&(A=!A),x(A),y.blending===zl&&y.transparent===!1?f(Rs):f(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),n.setFunc(y.depthFunc),n.setTest(y.depthTest),n.setMask(y.depthWrite),t.setMask(y.colorWrite);let C=y.stencilWrite;i.setTest(C),C&&(i.setMask(y.stencilWriteMask),i.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),i.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),T(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):L(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:x,setCullFace:S,setLineWidth:function(y){y!==V&&(re&&r.lineWidth(y),V=y)},setPolygonOffset:T,setScissorTest:function(y){y?j(r.SCISSOR_TEST):L(r.SCISSOR_TEST)},activeTexture:function(y){y===void 0&&(y=r.TEXTURE0+O-1),ee!==y&&(r.activeTexture(y),ee=y)},bindTexture:function(y,w,A){A===void 0&&(A=ee===null?r.TEXTURE0+O-1:ee);let C=fe[A];C===void 0&&(C={type:void 0,texture:void 0},fe[A]=C),C.type===y&&C.texture===w||(ee!==A&&(r.activeTexture(A),ee=A),r.bindTexture(y,w||W[y]),C.type=y,C.texture=w)},unbindTexture:function(){let y=fe[ee];y!==void 0&&y.type!==void 0&&(r.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},updateUBOMapping:function(y,w){let A=a.get(w);A===void 0&&(A=new WeakMap,a.set(w,A));let C=A.get(y);C===void 0&&(C=r.getUniformBlockIndex(w,y.name),A.set(y,C))},uniformBlockBinding:function(y,w){let A=a.get(w).get(y);s.get(w)!==A&&(r.uniformBlockBinding(w,A,y.__bindingPointIndex),s.set(w,A))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(y){console.error("THREE.WebGLState:",y)}},scissor:function(y){oe.equals(y)===!1&&(r.scissor(y.x,y.y,y.z,y.w),oe.copy(y))},viewport:function(y){q.equals(y)===!1&&(r.viewport(y.x,y.y,y.z,y.w),q.copy(y))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ee=null,fe={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,g=null,v=null,M=null,b=null,E=new Xe(0,0,0),R=0,D=!1,B=null,k=null,V=null,Q=null,G=null,oe.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function dv(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(f,x){return p?new OffscreenCanvas(f,x):Ja("canvas")}function _(f,x,S){let T=1,y=I(f);if((y.width>S||y.height>S)&&(T=S/Math.max(y.width,y.height)),T<1){if(typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap||typeof VideoFrame<"u"&&f instanceof VideoFrame){let w=Math.floor(T*y.width),A=Math.floor(T*y.height);u===void 0&&(u=m(w,A));let C=x?m(w,A):u;return C.width=w,C.height=A,C.getContext("2d").drawImage(f,0,0,w,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+w+"x"+A+")."),C}return"data"in f&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),f}return f}function g(f){return f.generateMipmaps}function v(f){r.generateMipmap(f)}function M(f){return f.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:f.isWebGL3DRenderTarget?r.TEXTURE_3D:f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(f,x,S,T,y=!1){if(f!==null){if(r[f]!==void 0)return r[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let w=x;if(x===r.RED&&(S===r.FLOAT&&(w=r.R32F),S===r.HALF_FLOAT&&(w=r.R16F),S===r.UNSIGNED_BYTE&&(w=r.R8)),x===r.RED_INTEGER&&(S===r.UNSIGNED_BYTE&&(w=r.R8UI),S===r.UNSIGNED_SHORT&&(w=r.R16UI),S===r.UNSIGNED_INT&&(w=r.R32UI),S===r.BYTE&&(w=r.R8I),S===r.SHORT&&(w=r.R16I),S===r.INT&&(w=r.R32I)),x===r.RG&&(S===r.FLOAT&&(w=r.RG32F),S===r.HALF_FLOAT&&(w=r.RG16F),S===r.UNSIGNED_BYTE&&(w=r.RG8)),x===r.RG_INTEGER&&(S===r.UNSIGNED_BYTE&&(w=r.RG8UI),S===r.UNSIGNED_SHORT&&(w=r.RG16UI),S===r.UNSIGNED_INT&&(w=r.RG32UI),S===r.BYTE&&(w=r.RG8I),S===r.SHORT&&(w=r.RG16I),S===r.INT&&(w=r.RG32I)),x===r.RGB_INTEGER&&(S===r.UNSIGNED_BYTE&&(w=r.RGB8UI),S===r.UNSIGNED_SHORT&&(w=r.RGB16UI),S===r.UNSIGNED_INT&&(w=r.RGB32UI),S===r.BYTE&&(w=r.RGB8I),S===r.SHORT&&(w=r.RGB16I),S===r.INT&&(w=r.RGB32I)),x===r.RGBA_INTEGER&&(S===r.UNSIGNED_BYTE&&(w=r.RGBA8UI),S===r.UNSIGNED_SHORT&&(w=r.RGBA16UI),S===r.UNSIGNED_INT&&(w=r.RGBA32UI),S===r.BYTE&&(w=r.RGBA8I),S===r.SHORT&&(w=r.RGBA16I),S===r.INT&&(w=r.RGBA32I)),x===r.RGB&&(S===r.UNSIGNED_INT_5_9_9_9_REV&&(w=r.RGB9_E5),S===r.UNSIGNED_INT_10F_11F_11F_REV&&(w=r.R11F_G11F_B10F)),x===r.RGBA){let A=y?al:St.getTransfer(T);S===r.FLOAT&&(w=r.RGBA32F),S===r.HALF_FLOAT&&(w=r.RGBA16F),S===r.UNSIGNED_BYTE&&(w=A===It?r.SRGB8_ALPHA8:r.RGBA8),S===r.UNSIGNED_SHORT_4_4_4_4&&(w=r.RGBA4),S===r.UNSIGNED_SHORT_5_5_5_1&&(w=r.RGB5_A1)}return w!==r.R16F&&w!==r.R32F&&w!==r.RG16F&&w!==r.RG32F&&w!==r.RGBA16F&&w!==r.RGBA32F||e.get("EXT_color_buffer_float"),w}function E(f,x){let S;return f?x===null||x===ra||x===yo?S=r.DEPTH24_STENCIL8:x===wi?S=r.DEPTH32F_STENCIL8:x===vo&&(S=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ra||x===yo?S=r.DEPTH_COMPONENT24:x===wi?S=r.DEPTH_COMPONENT32F:x===vo&&(S=r.DEPTH_COMPONENT16),S}function R(f,x){return g(f)===!0||f.isFramebufferTexture&&f.minFilter!==hi&&f.minFilter!==Kn?Math.log2(Math.max(x.width,x.height))+1:f.mipmaps!==void 0&&f.mipmaps.length>0?f.mipmaps.length:f.isCompressedTexture&&Array.isArray(f.image)?x.mipmaps.length:1}function D(f){let x=f.target;x.removeEventListener("dispose",D),(function(S){let T=n.get(S);if(T.__webglInit===void 0)return;let y=S.source,w=d.get(y);if(w){let A=w[T.__cacheKey];A.usedTimes--,A.usedTimes===0&&k(S),Object.keys(w).length===0&&d.delete(y)}n.remove(S)})(x),x.isVideoTexture&&h.delete(x)}function B(f){let x=f.target;x.removeEventListener("dispose",B),(function(S){let T=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(T.__webglFramebuffer[w]))for(let A=0;A<T.__webglFramebuffer[w].length;A++)r.deleteFramebuffer(T.__webglFramebuffer[w][A]);else r.deleteFramebuffer(T.__webglFramebuffer[w]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[w])}else{if(Array.isArray(T.__webglFramebuffer))for(let w=0;w<T.__webglFramebuffer.length;w++)r.deleteFramebuffer(T.__webglFramebuffer[w]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let w=0;w<T.__webglColorRenderbuffer.length;w++)T.__webglColorRenderbuffer[w]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[w]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let y=S.textures;for(let w=0,A=y.length;w<A;w++){let C=n.get(y[w]);C.__webglTexture&&(r.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(y[w])}n.remove(S)})(x)}function k(f){let x=n.get(f);r.deleteTexture(x.__webglTexture);let S=f.source;delete d.get(S)[x.__cacheKey],a.memory.textures--}let V=0;function Q(f,x){let S=n.get(f);if(f.isVideoTexture&&(function(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())})(f),f.isRenderTargetTexture===!1&&f.isExternalTexture!==!0&&f.version>0&&S.__version!==f.version){let T=f.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(T.complete!==!1)return void fe(S,f,x);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else f.isExternalTexture&&(S.__webglTexture=f.sourceTexture?f.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,S.__webglTexture,r.TEXTURE0+x)}let G={[Qi]:r.REPEAT,[vs]:r.CLAMP_TO_EDGE,[er]:r.MIRRORED_REPEAT},O={[hi]:r.NEAREST,[Oh]:r.NEAREST_MIPMAP_NEAREST,[ia]:r.NEAREST_MIPMAP_LINEAR,[Kn]:r.LINEAR,[xo]:r.LINEAR_MIPMAP_NEAREST,[hr]:r.LINEAR_MIPMAP_LINEAR},re={[vg]:r.NEVER,[Tg]:r.ALWAYS,[_g]:r.LESS,[rp]:r.LEQUAL,[yg]:r.EQUAL,[Sg]:r.GEQUAL,[Mg]:r.GREATER,[bg]:r.NOTEQUAL};function K(f,x){if(x.type!==wi||e.has("OES_texture_float_linear")!==!1||x.magFilter!==Kn&&x.magFilter!==xo&&x.magFilter!==ia&&x.magFilter!==hr&&x.minFilter!==Kn&&x.minFilter!==xo&&x.minFilter!==ia&&x.minFilter!==hr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(f,r.TEXTURE_WRAP_S,G[x.wrapS]),r.texParameteri(f,r.TEXTURE_WRAP_T,G[x.wrapT]),f!==r.TEXTURE_3D&&f!==r.TEXTURE_2D_ARRAY||r.texParameteri(f,r.TEXTURE_WRAP_R,G[x.wrapR]),r.texParameteri(f,r.TEXTURE_MAG_FILTER,O[x.magFilter]),r.texParameteri(f,r.TEXTURE_MIN_FILTER,O[x.minFilter]),x.compareFunction&&(r.texParameteri(f,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(f,r.TEXTURE_COMPARE_FUNC,re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===hi||x.minFilter!==ia&&x.minFilter!==hr||x.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let S=e.get("EXT_texture_filter_anisotropic");r.texParameterf(f,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(f,x){let S=!1;f.__webglInit===void 0&&(f.__webglInit=!0,x.addEventListener("dispose",D));let T=x.source,y=d.get(T);y===void 0&&(y={},d.set(T,y));let w=(function(A){let C=[];return C.push(A.wrapS),C.push(A.wrapT),C.push(A.wrapR||0),C.push(A.magFilter),C.push(A.minFilter),C.push(A.anisotropy),C.push(A.internalFormat),C.push(A.format),C.push(A.type),C.push(A.generateMipmaps),C.push(A.premultiplyAlpha),C.push(A.flipY),C.push(A.unpackAlignment),C.push(A.colorSpace),C.join()})(x);if(w!==f.__cacheKey){y[w]===void 0&&(y[w]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,S=!0),y[w].usedTimes++;let A=y[f.__cacheKey];A!==void 0&&(y[f.__cacheKey].usedTimes--,A.usedTimes===0&&k(x)),f.__cacheKey=w,f.__webglTexture=y[w].texture}return S}function ee(f,x,S){return Math.floor(Math.floor(f/S)/x)}function fe(f,x,S){let T=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(T=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(T=r.TEXTURE_3D);let y=ne(f,x),w=x.source;t.bindTexture(T,f.__webglTexture,r.TEXTURE0+S);let A=n.get(w);if(w.version!==A.__version||y===!0){t.activeTexture(r.TEXTURE0+S);let C=St.getPrimaries(St.workingColorSpace),H=x.colorSpace===sa?null:St.getPrimaries(x.colorSpace),F=x.colorSpace===sa||C===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let Y=_(x.image,!1,i.maxTextureSize);Y=P(x,Y);let ue=s.convert(x.format,x.colorSpace),me=s.convert(x.type),Se,de=b(x.internalFormat,ue,me,x.colorSpace,x.isVideoTexture);K(T,x);let Ue=x.mipmaps,$e=x.isVideoTexture!==!0,yt=A.__version===void 0||y===!0,wt=w.dataReady,dt=R(x,Y);if(x.isDepthTexture)de=E(x.format===Hl,x.type),yt&&($e?t.texStorage2D(r.TEXTURE_2D,1,de,Y.width,Y.height):t.texImage2D(r.TEXTURE_2D,0,de,Y.width,Y.height,0,ue,me,null));else if(x.isDataTexture)if(Ue.length>0){$e&&yt&&t.texStorage2D(r.TEXTURE_2D,dt,de,Ue[0].width,Ue[0].height);for(let Ge=0,nt=Ue.length;Ge<nt;Ge++)Se=Ue[Ge],$e?wt&&t.texSubImage2D(r.TEXTURE_2D,Ge,0,0,Se.width,Se.height,ue,me,Se.data):t.texImage2D(r.TEXTURE_2D,Ge,de,Se.width,Se.height,0,ue,me,Se.data);x.generateMipmaps=!1}else $e?(yt&&t.texStorage2D(r.TEXTURE_2D,dt,de,Y.width,Y.height),wt&&(function(Ge,nt,ft,Vt){let We=Ge.updateRanges;if(We.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,ft,Vt,nt.data);else{We.sort((X,Ht)=>X.start-Ht.start);let mt=0;for(let X=1;X<We.length;X++){let Ht=We[mt],on=We[X],Nt=Ht.start+Ht.count,Tr=ee(on.start,nt.width,4),si=ee(Ht.start,nt.width,4);on.start<=Nt+1&&Tr===si&&ee(on.start+on.count-1,nt.width,4)===Tr?Ht.count=Math.max(Ht.count,on.start+on.count-Ht.start):(++mt,We[mt]=on)}We.length=mt+1;let gt=r.getParameter(r.UNPACK_ROW_LENGTH),ii=r.getParameter(r.UNPACK_SKIP_PIXELS),ri=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,nt.width);for(let X=0,Ht=We.length;X<Ht;X++){let on=We[X],Nt=Math.floor(on.start/4),Tr=Math.ceil(on.count/4),si=Nt%nt.width,gi=Math.floor(Nt/nt.width),Us=Tr;r.pixelStorei(r.UNPACK_SKIP_PIXELS,si),r.pixelStorei(r.UNPACK_SKIP_ROWS,gi),t.texSubImage2D(r.TEXTURE_2D,0,si,gi,Us,1,ft,Vt,nt.data)}Ge.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,gt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ii),r.pixelStorei(r.UNPACK_SKIP_ROWS,ri)}})(x,Y,ue,me)):t.texImage2D(r.TEXTURE_2D,0,de,Y.width,Y.height,0,ue,me,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$e&&yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,dt,de,Ue[0].width,Ue[0].height,Y.depth);for(let Ge=0,nt=Ue.length;Ge<nt;Ge++)if(Se=Ue[Ge],x.format!==Ei)if(ue!==null)if($e){if(wt)if(x.layerUpdates.size>0){let ft=dp(Se.width,Se.height,x.format,x.type);for(let Vt of x.layerUpdates){let We=Se.data.subarray(Vt*ft/Se.data.BYTES_PER_ELEMENT,(Vt+1)*ft/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ge,0,0,Vt,Se.width,Se.height,1,ue,We)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ge,0,0,0,Se.width,Se.height,Y.depth,ue,Se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ge,de,Se.width,Se.height,Y.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?wt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ge,0,0,0,Se.width,Se.height,Y.depth,ue,me,Se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ge,de,Se.width,Se.height,Y.depth,0,ue,me,Se.data)}else{$e&&yt&&t.texStorage2D(r.TEXTURE_2D,dt,de,Ue[0].width,Ue[0].height);for(let Ge=0,nt=Ue.length;Ge<nt;Ge++)Se=Ue[Ge],x.format!==Ei?ue!==null?$e?wt&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ge,0,0,Se.width,Se.height,ue,Se.data):t.compressedTexImage2D(r.TEXTURE_2D,Ge,de,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?wt&&t.texSubImage2D(r.TEXTURE_2D,Ge,0,0,Se.width,Se.height,ue,me,Se.data):t.texImage2D(r.TEXTURE_2D,Ge,de,Se.width,Se.height,0,ue,me,Se.data)}else if(x.isDataArrayTexture)if($e){if(yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,dt,de,Y.width,Y.height,Y.depth),wt)if(x.layerUpdates.size>0){let Ge=dp(Y.width,Y.height,x.format,x.type);for(let nt of x.layerUpdates){let ft=Y.data.subarray(nt*Ge/Y.data.BYTES_PER_ELEMENT,(nt+1)*Ge/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,Y.width,Y.height,1,ue,me,ft)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ue,me,Y.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,Y.width,Y.height,Y.depth,0,ue,me,Y.data);else if(x.isData3DTexture)$e?(yt&&t.texStorage3D(r.TEXTURE_3D,dt,de,Y.width,Y.height,Y.depth),wt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ue,me,Y.data)):t.texImage3D(r.TEXTURE_3D,0,de,Y.width,Y.height,Y.depth,0,ue,me,Y.data);else if(x.isFramebufferTexture){if(yt)if($e)t.texStorage2D(r.TEXTURE_2D,dt,de,Y.width,Y.height);else{let Ge=Y.width,nt=Y.height;for(let ft=0;ft<dt;ft++)t.texImage2D(r.TEXTURE_2D,ft,de,Ge,nt,0,ue,me,null),Ge>>=1,nt>>=1}}else if(Ue.length>0){if($e&&yt){let Ge=I(Ue[0]);t.texStorage2D(r.TEXTURE_2D,dt,de,Ge.width,Ge.height)}for(let Ge=0,nt=Ue.length;Ge<nt;Ge++)Se=Ue[Ge],$e?wt&&t.texSubImage2D(r.TEXTURE_2D,Ge,0,0,ue,me,Se):t.texImage2D(r.TEXTURE_2D,Ge,de,ue,me,Se);x.generateMipmaps=!1}else if($e){if(yt){let Ge=I(Y);t.texStorage2D(r.TEXTURE_2D,dt,de,Ge.width,Ge.height)}wt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue,me,Y)}else t.texImage2D(r.TEXTURE_2D,0,de,ue,me,Y);g(x)&&v(T),A.__version=w.version,x.onUpdate&&x.onUpdate(x)}f.__version=x.version}function he(f,x,S,T,y,w){let A=s.convert(S.format,S.colorSpace),C=s.convert(S.type),H=b(S.internalFormat,A,C,S.colorSpace),F=n.get(x),Y=n.get(S);if(Y.__renderTarget=x,!F.__hasExternalTextures){let ue=Math.max(1,x.width>>w),me=Math.max(1,x.height>>w);y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY?t.texImage3D(y,w,H,ue,me,x.depth,0,A,C,null):t.texImage2D(y,w,H,ue,me,0,A,C,null)}t.bindFramebuffer(r.FRAMEBUFFER,f),L(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,T,y,Y.__webglTexture,0,j(x)):(y===r.TEXTURE_2D||y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,T,y,Y.__webglTexture,w),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(f,x,S){if(r.bindRenderbuffer(r.RENDERBUFFER,f),x.depthBuffer){let T=x.depthTexture,y=T&&T.isDepthTexture?T.type:null,w=E(x.stencilBuffer,y),A=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=j(x);L(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,C,w,x.width,x.height):S?r.renderbufferStorageMultisample(r.RENDERBUFFER,C,w,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,w,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,A,r.RENDERBUFFER,f)}else{let T=x.textures;for(let y=0;y<T.length;y++){let w=T[y],A=s.convert(w.format,w.colorSpace),C=s.convert(w.type),H=b(w.internalFormat,A,C,w.colorSpace),F=j(x);S&&L(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,F,H,x.width,x.height):L(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,F,H,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,H,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function oe(f,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,f),!x.depthTexture||!x.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let S=n.get(x.depthTexture);S.__renderTarget=x,S.__webglTexture&&x.depthTexture.image.width===x.width&&x.depthTexture.image.height===x.height||(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);let T=S.__webglTexture,y=j(x);if(x.depthTexture.format===Vl)L(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0);else{if(x.depthTexture.format!==Hl)throw new Error("Unknown depthTexture format");L(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0)}}function q(f){let x=n.get(f),S=f.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==f.depthTexture){let T=f.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),T){let y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,T.removeEventListener("dispose",y)};T.addEventListener("dispose",y),x.__depthDisposeCallback=y}x.__boundDepthTexture=T}if(f.depthTexture&&!x.__autoAllocateDepthBuffer){if(S)throw new Error("target.depthTexture not supported in Cube render targets");let T=f.texture.mipmaps;T&&T.length>0?oe(x.__webglFramebuffer[0],f):oe(x.__webglFramebuffer,f)}else if(S){x.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[T]),x.__webglDepthbuffer[T]===void 0)x.__webglDepthbuffer[T]=r.createRenderbuffer(),Ie(x.__webglDepthbuffer[T],f,!1);else{let y=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=x.__webglDepthbuffer[T];r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}else{let T=f.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Ie(x.__webglDepthbuffer,f,!1);else{let y=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,w),r.framebufferRenderbuffer(r.FRAMEBUFFER,y,r.RENDERBUFFER,w)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let J=[],W=[];function j(f){return Math.min(i.maxSamples,f.samples)}function L(f){let x=n.get(f);return f.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function P(f,x){let S=f.colorSpace,T=f.format,y=f.type;return f.isCompressedTexture===!0||f.isVideoTexture===!0||S!==Sn&&S!==sa&&(St.getTransfer(S)===It?T===Ei&&y===Ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",S)),x}function I(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement?(c.width=f.naturalWidth||f.width,c.height=f.naturalHeight||f.height):typeof VideoFrame<"u"&&f instanceof VideoFrame?(c.width=f.displayWidth,c.height=f.displayHeight):(c.width=f.width,c.height=f.height),c}this.allocateTextureUnit=function(){let f=V;return f>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+i.maxTextures),V+=1,f},this.resetTextureUnits=function(){V=0},this.setTexture2D=Q,this.setTexture2DArray=function(f,x){let S=n.get(f);f.isRenderTargetTexture===!1&&f.version>0&&S.__version!==f.version?fe(S,f,x):t.bindTexture(r.TEXTURE_2D_ARRAY,S.__webglTexture,r.TEXTURE0+x)},this.setTexture3D=function(f,x){let S=n.get(f);f.isRenderTargetTexture===!1&&f.version>0&&S.__version!==f.version?fe(S,f,x):t.bindTexture(r.TEXTURE_3D,S.__webglTexture,r.TEXTURE0+x)},this.setTextureCube=function(f,x){let S=n.get(f);f.version>0&&S.__version!==f.version?(function(T,y,w){if(y.image.length!==6)return;let A=ne(T,y),C=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+w);let H=n.get(C);if(C.version!==H.__version||A===!0){t.activeTexture(r.TEXTURE0+w);let F=St.getPrimaries(St.workingColorSpace),Y=y.colorSpace===sa?null:St.getPrimaries(y.colorSpace),ue=y.colorSpace===sa||F===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let me=y.isCompressedTexture||y.image[0].isCompressedTexture,Se=y.image[0]&&y.image[0].isDataTexture,de=[];for(let We=0;We<6;We++)de[We]=me||Se?Se?y.image[We].image:y.image[We]:_(y.image[We],!0,i.maxCubemapSize),de[We]=P(y,de[We]);let Ue=de[0],$e=s.convert(y.format,y.colorSpace),yt=s.convert(y.type),wt=b(y.internalFormat,$e,yt,y.colorSpace),dt=y.isVideoTexture!==!0,Ge=H.__version===void 0||A===!0,nt=C.dataReady,ft,Vt=R(y,Ue);if(K(r.TEXTURE_CUBE_MAP,y),me){dt&&Ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,wt,Ue.width,Ue.height);for(let We=0;We<6;We++){ft=de[We].mipmaps;for(let mt=0;mt<ft.length;mt++){let gt=ft[mt];y.format!==Ei?$e!==null?dt?nt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt,0,0,gt.width,gt.height,$e,gt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt,wt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt,0,0,gt.width,gt.height,$e,yt,gt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt,wt,gt.width,gt.height,0,$e,yt,gt.data)}}}else{if(ft=y.mipmaps,dt&&Ge){ft.length>0&&Vt++;let We=I(de[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,wt,We.width,We.height)}for(let We=0;We<6;We++)if(Se){dt?nt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,de[We].width,de[We].height,$e,yt,de[We].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,wt,de[We].width,de[We].height,0,$e,yt,de[We].data);for(let mt=0;mt<ft.length;mt++){let gt=ft[mt].image[We].image;dt?nt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt+1,0,0,gt.width,gt.height,$e,yt,gt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt+1,wt,gt.width,gt.height,0,$e,yt,gt.data)}}else{dt?nt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,$e,yt,de[We]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,wt,$e,yt,de[We]);for(let mt=0;mt<ft.length;mt++){let gt=ft[mt];dt?nt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt+1,0,0,$e,yt,gt.image[We]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,mt+1,wt,$e,yt,gt.image[We])}}}g(y)&&v(r.TEXTURE_CUBE_MAP),H.__version=C.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version})(S,f,x):t.bindTexture(r.TEXTURE_CUBE_MAP,S.__webglTexture,r.TEXTURE0+x)},this.rebindTextures=function(f,x,S){let T=n.get(f);x!==void 0&&he(T.__webglFramebuffer,f,f.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),S!==void 0&&q(f)},this.setupRenderTarget=function(f){let x=f.texture,S=n.get(f),T=n.get(x);f.addEventListener("dispose",B);let y=f.textures,w=f.isWebGLCubeRenderTarget===!0,A=y.length>1;if(A||(T.__webglTexture===void 0&&(T.__webglTexture=r.createTexture()),T.__version=x.version,a.memory.textures++),w){S.__webglFramebuffer=[];for(let C=0;C<6;C++)if(x.mipmaps&&x.mipmaps.length>0){S.__webglFramebuffer[C]=[];for(let H=0;H<x.mipmaps.length;H++)S.__webglFramebuffer[C][H]=r.createFramebuffer()}else S.__webglFramebuffer[C]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){S.__webglFramebuffer=[];for(let C=0;C<x.mipmaps.length;C++)S.__webglFramebuffer[C]=r.createFramebuffer()}else S.__webglFramebuffer=r.createFramebuffer();if(A)for(let C=0,H=y.length;C<H;C++){let F=n.get(y[C]);F.__webglTexture===void 0&&(F.__webglTexture=r.createTexture(),a.memory.textures++)}if(f.samples>0&&L(f)===!1){S.__webglMultisampledFramebuffer=r.createFramebuffer(),S.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let C=0;C<y.length;C++){let H=y[C];S.__webglColorRenderbuffer[C]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,S.__webglColorRenderbuffer[C]);let F=s.convert(H.format,H.colorSpace),Y=s.convert(H.type),ue=b(H.internalFormat,F,Y,H.colorSpace,f.isXRRenderTarget===!0),me=j(f);r.renderbufferStorageMultisample(r.RENDERBUFFER,me,ue,f.width,f.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+C,r.RENDERBUFFER,S.__webglColorRenderbuffer[C])}r.bindRenderbuffer(r.RENDERBUFFER,null),f.depthBuffer&&(S.__webglDepthRenderbuffer=r.createRenderbuffer(),Ie(S.__webglDepthRenderbuffer,f,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(w){t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture),K(r.TEXTURE_CUBE_MAP,x);for(let C=0;C<6;C++)if(x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)he(S.__webglFramebuffer[C][H],f,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,H);else he(S.__webglFramebuffer[C],f,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);g(x)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(A){for(let C=0,H=y.length;C<H;C++){let F=y[C],Y=n.get(F),ue=r.TEXTURE_2D;(f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(ue=f.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,Y.__webglTexture),K(ue,F),he(S.__webglFramebuffer,f,F,r.COLOR_ATTACHMENT0+C,ue,0),g(F)&&v(ue)}t.unbindTexture()}else{let C=r.TEXTURE_2D;if((f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(C=f.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(C,T.__webglTexture),K(C,x),x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)he(S.__webglFramebuffer[H],f,x,r.COLOR_ATTACHMENT0,C,H);else he(S.__webglFramebuffer,f,x,r.COLOR_ATTACHMENT0,C,0);g(x)&&v(C),t.unbindTexture()}f.depthBuffer&&q(f)},this.updateRenderTargetMipmap=function(f){let x=f.textures;for(let S=0,T=x.length;S<T;S++){let y=x[S];if(g(y)){let w=M(f),A=n.get(y).__webglTexture;t.bindTexture(w,A),v(w),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(f){if(f.samples>0){if(L(f)===!1){let x=f.textures,S=f.width,T=f.height,y=r.COLOR_BUFFER_BIT,w=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=n.get(f),C=x.length>1;if(C)for(let F=0;F<x.length;F++)t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer);let H=f.texture.mipmaps;H&&H.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let F=0;F<x.length;F++){if(f.resolveDepthBuffer&&(f.depthBuffer&&(y|=r.DEPTH_BUFFER_BIT),f.stencilBuffer&&f.resolveStencilBuffer&&(y|=r.STENCIL_BUFFER_BIT)),C){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,A.__webglColorRenderbuffer[F]);let Y=n.get(x[F]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y,0)}r.blitFramebuffer(0,0,S,T,0,0,S,T,y,r.NEAREST),l===!0&&(J.length=0,W.length=0,J.push(r.COLOR_ATTACHMENT0+F),f.depthBuffer&&f.resolveDepthBuffer===!1&&(J.push(w),W.push(w),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),C)for(let F=0;F<x.length;F++){t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,A.__webglColorRenderbuffer[F]);let Y=n.get(x[F]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,Y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.resolveDepthBuffer===!1&&l){let x=f.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=he,this.useMultisampledRTT=L}function pv(r,e){return{convert:function(t,n=sa){let i,s=St.getTransfer(n);if(t===Ti)return r.UNSIGNED_BYTE;if(t===Bh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===zh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===wd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Ed)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Sd)return r.BYTE;if(t===Td)return r.SHORT;if(t===vo)return r.UNSIGNED_SHORT;if(t===Fh)return r.INT;if(t===ra)return r.UNSIGNED_INT;if(t===wi)return r.FLOAT;if(t===_o)return r.HALF_FLOAT;if(t===dg)return r.ALPHA;if(t===pg)return r.RGB;if(t===Ei)return r.RGBA;if(t===Vl)return r.DEPTH_COMPONENT;if(t===Hl)return r.DEPTH_STENCIL;if(t===kh)return r.RED;if(t===Gh)return r.RED_INTEGER;if(t===fg)return r.RG;if(t===Ad)return r.RG_INTEGER;if(t===Rd)return r.RGBA_INTEGER;if(t===Vh||t===Hh||t===Wh||t===jh)if(s===It){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Vh)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Hh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Wh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===jh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Vh)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Hh)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Wh)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===jh)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Cd||t===Id||t===Ld||t===Pd){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Cd)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Id)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ld)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Pd)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Dd||t===Nd||t===Ud){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Dd||t===Nd)return s===It?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Ud)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Od||t===Fd||t===Bd||t===zd||t===kd||t===Gd||t===Vd||t===Hd||t===Wd||t===jd||t===Xd||t===qd||t===Yd||t===Zd){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Od)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Fd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Bd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===zd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===kd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Gd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Vd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Hd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Wd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===jd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Xd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===qd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Yd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Zd)return s===It?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Kd||t===Jd||t===$d){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Kd)return s===It?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Jd)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===$d)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Qd||t===ep||t===tp||t===np){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Qd)return i.COMPRESSED_RED_RGTC1_EXT;if(t===ep)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===tp)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===np)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===yo?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ml(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends zr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new wp,v={},M=t.getContextAttributes(),b=null,E=null,R=[],D=[],B=new be,k=null,V=new nn;V.viewport=new Rt;let Q=new nn;Q.viewport=new Rt;let G=[V,Q],O=new Eh,re=null,K=null;function ne(W){let j=D.indexOf(W.inputSource);if(j===-1)return;let L=R[j];L!==void 0&&(L.update(W.inputSource,W.frame,c||a),L.dispatchEvent({type:W.type,data:W.inputSource}))}function ee(){i.removeEventListener("select",ne),i.removeEventListener("selectstart",ne),i.removeEventListener("selectend",ne),i.removeEventListener("squeeze",ne),i.removeEventListener("squeezestart",ne),i.removeEventListener("squeezeend",ne),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",fe);for(let W=0;W<R.length;W++){let j=D[W];j!==null&&(D[W]=null,R[W].disconnect(j))}re=null,K=null,g.reset();for(let W in v)delete v[W];e.setRenderTarget(b),p=null,d=null,u=null,i=null,E=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}function fe(W){for(let j=0;j<W.removed.length;j++){let L=W.removed[j],P=D.indexOf(L);P>=0&&(D[P]=null,R[P].disconnect(L))}for(let j=0;j<W.added.length;j++){let L=W.added[j],P=D.indexOf(L);if(P===-1){for(let f=0;f<R.length;f++){if(f>=D.length){D.push(L),P=f;break}if(D[f]===null){D[f]=L,P=f;break}}if(P===-1)break}let I=R[P];I&&I.connect(L)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=R[W];return j===void 0&&(j=new to,R[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=R[W];return j===void 0&&(j=new to,R[W]=j),j.getGripSpace()},this.getHand=function(W){let j=R[W];return j===void 0&&(j=new to,R[W]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",ne),i.addEventListener("selectstart",ne),i.addEventListener("selectend",ne),i.addEventListener("squeeze",ne),i.addEventListener("squeezestart",ne),i.addEventListener("squeezeend",ne),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(B),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,L=null,P=null;M.depth&&(P=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=M.stencil?Hl:Vl,L=M.stencil?yo:ra);let I={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(I),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new bi(d.textureWidth,d.textureHeight,{format:Ei,type:Ti,depthTexture:new Ks(d.textureWidth,d.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new bi(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let he=new U,Ie=new U;function oe(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let j=W.near,L=W.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(L=g.depthFar)),O.near=Q.near=V.near=j,O.far=Q.far=V.far=L,re===O.near&&K===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),re=O.near,K=O.far),O.layers.mask=6|W.layers.mask,V.layers.mask=3&O.layers.mask,Q.layers.mask=5&O.layers.mask;let P=W.parent,I=O.cameras;oe(O,P);for(let f=0;f<I.length;f++)oe(I[f],P);I.length===2?(function(f,x,S){he.setFromMatrixPosition(x.matrixWorld),Ie.setFromMatrixPosition(S.matrixWorld);let T=he.distanceTo(Ie),y=x.projectionMatrix.elements,w=S.projectionMatrix.elements,A=y[14]/(y[10]-1),C=y[14]/(y[10]+1),H=(y[9]+1)/y[5],F=(y[9]-1)/y[5],Y=(y[8]-1)/y[0],ue=(w[8]+1)/w[0],me=A*Y,Se=A*ue,de=T/(-Y+ue),Ue=de*-Y;if(x.matrixWorld.decompose(f.position,f.quaternion,f.scale),f.translateX(Ue),f.translateZ(de),f.matrixWorld.compose(f.position,f.quaternion,f.scale),f.matrixWorldInverse.copy(f.matrixWorld).invert(),y[10]===-1)f.projectionMatrix.copy(x.projectionMatrix),f.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{let $e=A+de,yt=C+de,wt=me-Ue,dt=Se+(T-Ue),Ge=H*C/yt*$e,nt=F*C/yt*$e;f.projectionMatrix.makePerspective(wt,dt,Ge,nt,$e,yt),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}})(O,V,Q):O.projectionMatrix.copy(V.projectionMatrix),(function(f,x,S){S===null?f.matrix.copy(x.matrixWorld):(f.matrix.copy(S.matrixWorld),f.matrix.invert(),f.matrix.multiply(x.matrixWorld)),f.matrix.decompose(f.position,f.quaternion,f.scale),f.updateMatrixWorld(!0),f.projectionMatrix.copy(x.projectionMatrix),f.projectionMatrixInverse.copy(x.projectionMatrixInverse),f.isPerspectiveCamera&&(f.fov=2*js*Math.atan(1/f.projectionMatrix.elements[5]),f.zoom=1)})(W,O,P)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(W){return v[W]};let q=null,J=new r0;J.setAnimationLoop(function(W,j){if(h=j.getViewerPose(c||a),m=j,h!==null){let L=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let P=!1;L.length!==O.cameras.length&&(O.cameras.length=0,P=!0);for(let f=0;f<L.length;f++){let x=L[f],S=null;if(p!==null)S=p.getViewport(x);else{let y=u.getViewSubImage(d,x);S=y.viewport,f===0&&(e.setRenderTargetTextures(E,y.colorTexture,y.depthStencilTexture),e.setRenderTarget(E))}let T=G[f];T===void 0&&(T=new nn,T.layers.enable(f),T.viewport=new Rt,G[f]=T),T.matrix.fromArray(x.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(x.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(S.x,S.y,S.width,S.height),f===0&&(O.matrix.copy(T.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),P===!0&&O.cameras.push(T)}let I=i.enabledFeatures;if(I&&I.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let f=u.getDepthInformation(L[0]);f&&f.isValid&&f.texture&&g.init(f,i.renderState)}if(I&&I.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let f=0;f<L.length;f++){let x=L[f].camera;if(x){let S=v[x];S||(S=new Ml,v[x]=S);let T=u.getCameraImage(x);S.sourceTexture=T}}}}for(let L=0;L<R.length;L++){let P=D[L],I=R[L];P!==null&&I!==void 0&&I.update(P,j,c||a)}q&&q(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},la=new kn,fv=new et;function mv(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===pi&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===pi&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,la.copy(l),la.x*=-1,la.y*=-1,la.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(la.y*=-1,la.z*=-1),i.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(la)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,cp(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pi&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function gv(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let _=u.value,g=d+"_"+p;if(m[g]===void 0)return m[g]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let v=m[g];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return m[g]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(g){let v=g.uniforms,M=0,b=16;for(let R=0,D=v.length;R<D;R++){let B=Array.isArray(v[R])?v[R]:[v[R]];for(let k=0,V=B.length;k<V;k++){let Q=B[k],G=Array.isArray(Q.value)?Q.value:[Q.value];for(let O=0,re=G.length;O<re;O++){let K=c(G[O]),ne=M%b,ee=ne%K.boundary,fe=ne+ee;M+=ee,fe!==0&&b-fe<K.storage&&(M+=b-fe),Q.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=M,M+=K.storage}}}let E=M%b;E>0&&(M+=b-E),g.__size=M,g.__cache={}})(u),p=(function(g){let v=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=v;let M=r.createBuffer(),b=g.__size,E=g.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,b,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,M),M})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;s[u.id]!==_&&((function(g){let v=i[g.id],M=g.uniforms,b=g.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,R=M.length;E<R;E++){let D=Array.isArray(M[E])?M[E]:[M[E]];for(let B=0,k=D.length;B<k;B++){let V=D[B];if(l(V,E,B,b)===!0){let Q=V.__offset,G=Array.isArray(V.value)?V.value:[V.value],O=0;for(let re=0;re<G.length;re++){let K=G[re],ne=c(K);typeof K=="number"||typeof K=="boolean"?(V.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,Q+O,V.__data)):K.isMatrix3?(V.__data[0]=K.elements[0],V.__data[1]=K.elements[1],V.__data[2]=K.elements[2],V.__data[3]=0,V.__data[4]=K.elements[3],V.__data[5]=K.elements[4],V.__data[6]=K.elements[5],V.__data[7]=0,V.__data[8]=K.elements[6],V.__data[9]=K.elements[7],V.__data[10]=K.elements[8],V.__data[11]=0):(K.toArray(V.__data,O),O+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Q,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Kh=class{constructor(e={}){let{canvas:t=wg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,v=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1;this._outputColorSpace=Yt;let D=0,B=0,k=null,V=-1,Q=null,G=new Rt,O=new Rt,re=null,K=new Xe(0),ne=0,ee=t.width,fe=t.height,he=1,Ie=null,oe=null,q=new Rt(0,0,ee,fe),J=new Rt(0,0,ee,fe),W=!1,j=new bs,L=!1,P=!1,I=new et,f=new U,x=new Rt,S={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function y(){return k===null?he:1}let w,A,C,H,F,Y,ue,me,Se,de,Ue,$e,yt,wt,dt,Ge,nt,ft,Vt,We,mt,gt,ii,ri,X=n;function Ht(N,se){return t.getContext(N,se)}try{let N={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Tr,!1),t.addEventListener("webglcontextrestored",si,!1),t.addEventListener("webglcontextcreationerror",gi,!1),X===null){let se="webgl2";if(X=Ht(se,N),X===null)throw Ht(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}function on(){w=new $1(X),w.init(),gt=new pv(X,w),A=new q1(X,w,e,gt),C=new uv(X,w),A.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),H=new tx(X),F=new tv,Y=new dv(X,w,C,F,A,gt,H),ue=new Z1(E),me=new J1(E),Se=new V1(X),ii=new j1(X,Se),de=new Q1(X,Se,H,ii),Ue=new ix(X,de,Se,H),Vt=new nx(X,A,Y),Ge=new Y1(F),$e=new ev(E,ue,me,w,A,ii,Ge),yt=new mv(E,F),wt=new iv,dt=new lv(w),ft=new W1(E,ue,me,C,Ue,p,l),nt=new cv(E,Ue,A),ri=new gv(X,H,A,C),We=new X1(X,w,H),mt=new ex(X,w,H),H.programs=$e.programs,E.capabilities=A,E.extensions=w,E.properties=F,E.renderLists=wt,E.shadowMap=nt,E.state=C,E.info=H}on();let Nt=new Ep(E,X);function Tr(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function si(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let N=H.autoReset,se=nt.enabled,ce=nt.autoUpdate,ve=nt.needsUpdate,le=nt.type;on(),H.autoReset=N,nt.enabled=se,nt.autoUpdate=ce,nt.needsUpdate=ve,nt.type=le}function gi(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Us(N){let se=N.target;se.removeEventListener("dispose",Us),(function(ce){(function(ve){let le=F.get(ve).programs;le!==void 0&&(le.forEach(function(Te){$e.releaseProgram(Te)}),ve.isShaderMaterial&&$e.releaseShaderCache(ve))})(ce),F.remove(ce)})(se)}function Ea(N,se,ce){N.transparent===!0&&N.side===Pt&&N.forceSinglePass===!1?(N.side=pi,N.needsUpdate=!0,cs(N,se,ce),N.side=As,N.needsUpdate=!0,cs(N,se,ce),N.side=Pt):cs(N,se,ce)}this.xr=Nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let N=w.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=w.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(N){N!==void 0&&(he=N,this.setSize(ee,fe,!1))},this.getSize=function(N){return N.set(ee,fe)},this.setSize=function(N,se,ce=!0){Nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=N,fe=se,t.width=Math.floor(N*he),t.height=Math.floor(se*he),ce===!0&&(t.style.width=N+"px",t.style.height=se+"px"),this.setViewport(0,0,N,se))},this.getDrawingBufferSize=function(N){return N.set(ee*he,fe*he).floor()},this.setDrawingBufferSize=function(N,se,ce){ee=N,fe=se,he=ce,t.width=Math.floor(N*ce),t.height=Math.floor(se*ce),this.setViewport(0,0,N,se)},this.getCurrentViewport=function(N){return N.copy(G)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,se,ce,ve){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,se,ce,ve),C.viewport(G.copy(q).multiplyScalar(he).round())},this.getScissor=function(N){return N.copy(J)},this.setScissor=function(N,se,ce,ve){N.isVector4?J.set(N.x,N.y,N.z,N.w):J.set(N,se,ce,ve),C.scissor(O.copy(J).multiplyScalar(he).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(N){C.setScissorTest(W=N)},this.setOpaqueSort=function(N){Ie=N},this.setTransparentSort=function(N){oe=N},this.getClearColor=function(N){return N.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(N=!0,se=!0,ce=!0){let ve=0;if(N){let le=!1;if(k!==null){let Te=k.texture.format;le=Te===Rd||Te===Ad||Te===Gh}if(le){let Te=k.texture.type,Ve=Te===Ti||Te===ra||Te===vo||Te===yo||Te===Bh||Te===zh,qe=ft.getClearColor(),Qe=ft.getClearAlpha(),st=qe.r,at=qe.g,ot=qe.b;Ve?(m[0]=st,m[1]=at,m[2]=ot,m[3]=Qe,X.clearBufferuiv(X.COLOR,0,m)):(_[0]=st,_[1]=at,_[2]=ot,_[3]=Qe,X.clearBufferiv(X.COLOR,0,_))}else ve|=X.COLOR_BUFFER_BIT}se&&(ve|=X.DEPTH_BUFFER_BIT),ce&&(ve|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Tr,!1),t.removeEventListener("webglcontextrestored",si,!1),t.removeEventListener("webglcontextcreationerror",gi,!1),ft.dispose(),wt.dispose(),dt.dispose(),F.dispose(),ue.dispose(),me.dispose(),Ue.dispose(),ii.dispose(),ri.dispose(),$e.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",ko),Nt.removeEventListener("sessionend",Aa),xi.stop()},this.renderBufferDirect=function(N,se,ce,ve,le,Te){se===null&&(se=S);let Ve=le.isMesh&&le.matrixWorld.determinant()<0,qe=(function(Pe,Ne,Ye,He,je){Ne.isScene!==!0&&(Ne=S),Y.resetTextureUnits();let Ut=Ne.fog,Di=He.isMeshStandardMaterial?Ne.environment:null,Rn=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Sn,xt=(He.isMeshStandardMaterial?me:ue).get(He.envMap||Di),zt=He.vertexColors===!0&&!!Ye.attributes.color&&Ye.attributes.color.itemSize===4,tn=!!Ye.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Cn=!!Ye.morphAttributes.position,Xi=!!Ye.morphAttributes.normal,jn=!!Ye.morphAttributes.color,qi=Xr;He.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(qi=E.toneMapping));let vi=Ye.morphAttributes.position||Ye.morphAttributes.normal||Ye.morphAttributes.color,hs=vi!==void 0?vi.length:0,ht=F.get(He),Ia=v.state.lights;if(L===!0&&(P===!0||Pe!==Q)){let On=Pe===Q&&He.id===V;Ge.setState(He,Pe,On)}let it=!1;He.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==Ia.state.version||ht.outputColorSpace!==Rn||je.isBatchedMesh&&ht.batching===!1?it=!0:je.isBatchedMesh||ht.batching!==!0?je.isBatchedMesh&&ht.batchingColor===!0&&je.colorTexture===null||je.isBatchedMesh&&ht.batchingColor===!1&&je.colorTexture!==null||je.isInstancedMesh&&ht.instancing===!1?it=!0:je.isInstancedMesh||ht.instancing!==!0?je.isSkinnedMesh&&ht.skinning===!1?it=!0:je.isSkinnedMesh||ht.skinning!==!0?je.isInstancedMesh&&ht.instancingColor===!0&&je.instanceColor===null||je.isInstancedMesh&&ht.instancingColor===!1&&je.instanceColor!==null||je.isInstancedMesh&&ht.instancingMorph===!0&&je.morphTexture===null||je.isInstancedMesh&&ht.instancingMorph===!1&&je.morphTexture!==null||ht.envMap!==xt||He.fog===!0&&ht.fog!==Ut?it=!0:ht.numClippingPlanes===void 0||ht.numClippingPlanes===Ge.numPlanes&&ht.numIntersection===Ge.numIntersection?(ht.vertexAlphas!==zt||ht.vertexTangents!==tn||ht.morphTargets!==Cn||ht.morphNormals!==Xi||ht.morphColors!==jn||ht.toneMapping!==qi||ht.morphTargetsCount!==hs)&&(it=!0):it=!0:it=!0:it=!0:it=!0:(it=!0,ht.__version=He.version);let Wt=ht.currentProgram;it===!0&&(Wt=cs(He,Ne,je));let xn=!1,vn=!1,Xn=!1,kt=Wt.getUniforms(),qn=ht.uniforms;if(C.useProgram(Wt.program)&&(xn=!0,vn=!0,Xn=!0),He.id!==V&&(V=He.id,vn=!0),xn||Q!==Pe){C.buffers.depth.getReversed()&&Pe.reversedDepth!==!0&&(Pe._reversedDepth=!0,Pe.updateProjectionMatrix()),kt.setValue(X,"projectionMatrix",Pe.projectionMatrix),kt.setValue(X,"viewMatrix",Pe.matrixWorldInverse);let On=kt.map.cameraPosition;On!==void 0&&On.setValue(X,f.setFromMatrixPosition(Pe.matrixWorld)),A.logarithmicDepthBuffer&&kt.setValue(X,"logDepthBufFC",2/(Math.log(Pe.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&kt.setValue(X,"isOrthographic",Pe.isOrthographicCamera===!0),Q!==Pe&&(Q=Pe,vn=!0,Xn=!0)}if(je.isSkinnedMesh){kt.setOptional(X,je,"bindMatrix"),kt.setOptional(X,je,"bindMatrixInverse");let On=je.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),kt.setValue(X,"boneTexture",On.boneTexture,Y))}je.isBatchedMesh&&(kt.setOptional(X,je,"batchingTexture"),kt.setValue(X,"batchingTexture",je._matricesTexture,Y),kt.setOptional(X,je,"batchingIdTexture"),kt.setValue(X,"batchingIdTexture",je._indirectTexture,Y),kt.setOptional(X,je,"batchingColorTexture"),je._colorsTexture!==null&&kt.setValue(X,"batchingColorTexture",je._colorsTexture,Y));let Vo=Ye.morphAttributes;Vo.position===void 0&&Vo.normal===void 0&&Vo.color===void 0||Vt.update(je,Ye,Wt),(vn||ht.receiveShadow!==je.receiveShadow)&&(ht.receiveShadow=je.receiveShadow,kt.setValue(X,"receiveShadow",je.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(qn.envMap.value=xt,qn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&Ne.environment!==null&&(qn.envMapIntensity.value=Ne.environmentIntensity),vn&&(kt.setValue(X,"toneMappingExposure",E.toneMappingExposure),ht.needsLights&&(Yn=Xn,(_i=qn).ambientLightColor.needsUpdate=Yn,_i.lightProbe.needsUpdate=Yn,_i.directionalLights.needsUpdate=Yn,_i.directionalLightShadows.needsUpdate=Yn,_i.pointLights.needsUpdate=Yn,_i.pointLightShadows.needsUpdate=Yn,_i.spotLights.needsUpdate=Yn,_i.spotLightShadows.needsUpdate=Yn,_i.rectAreaLights.needsUpdate=Yn,_i.hemisphereLights.needsUpdate=Yn),Ut&&He.fog===!0&&yt.refreshFogUniforms(qn,Ut),yt.refreshMaterialUniforms(qn,He,he,fe,v.state.transmissionRenderTarget[Pe.id]),So.upload(X,Fs(ht),qn,Y));var _i,Yn;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(So.upload(X,Fs(ht),qn,Y),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&kt.setValue(X,"center",je.center),kt.setValue(X,"modelViewMatrix",je.modelViewMatrix),kt.setValue(X,"normalMatrix",je.normalMatrix),kt.setValue(X,"modelMatrix",je.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let On=He.uniformsGroups;for(let Er=0,hc=On.length;Er<hc;Er++){let Ho=On[Er];ri.update(Ho,Wt),ri.bind(Ho,Wt)}}return Wt})(N,se,ce,ve,le);C.setMaterial(ve,Ve);let Qe=ce.index,st=1;if(ve.wireframe===!0){if(Qe=de.getWireframeAttribute(ce),Qe===void 0)return;st=2}let at=ce.drawRange,ot=ce.attributes.position,z=at.start*st,we=(at.start+at.count)*st;Te!==null&&(z=Math.max(z,Te.start*st),we=Math.min(we,(Te.start+Te.count)*st)),Qe!==null?(z=Math.max(z,0),we=Math.min(we,Qe.count)):ot!=null&&(z=Math.max(z,0),we=Math.min(we,ot.count));let Ee=we-z;if(Ee<0||Ee===1/0)return;let Ke;ii.setup(le,ve,qe,ce,Qe);let ze=We;if(Qe!==null&&(Ke=Se.get(Qe),ze=mt,ze.setIndex(Ke)),le.isMesh)ve.wireframe===!0?(C.setLineWidth(ve.wireframeLinewidth*y()),ze.setMode(X.LINES)):ze.setMode(X.TRIANGLES);else if(le.isLine){let Pe=ve.linewidth;Pe===void 0&&(Pe=1),C.setLineWidth(Pe*y()),le.isLineSegments?ze.setMode(X.LINES):le.isLineLoop?ze.setMode(X.LINE_LOOP):ze.setMode(X.LINE_STRIP)}else le.isPoints?ze.setMode(X.POINTS):le.isSprite&&ze.setMode(X.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)$a("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))ze.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Pe=le._multiDrawStarts,Ne=le._multiDrawCounts,Ye=le._multiDrawCount,He=Qe?Se.get(Qe).bytesPerElement:1,je=F.get(ve).currentProgram.getUniforms();for(let Ut=0;Ut<Ye;Ut++)je.setValue(X,"_gl_DrawID",Ut),ze.render(Pe[Ut]/He,Ne[Ut])}else if(le.isInstancedMesh)ze.renderInstances(z,Ee,le.count);else if(ce.isInstancedBufferGeometry){let Pe=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ne=Math.min(ce.instanceCount,Pe);ze.renderInstances(z,Ee,Ne)}else ze.render(z,Ee)},this.compile=function(N,se,ce=null){ce===null&&(ce=N),v=dt.get(ce),v.init(se),b.push(v),ce.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(v.pushLight(le),le.castShadow&&v.pushShadow(le))}),N!==ce&&N.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(v.pushLight(le),le.castShadow&&v.pushShadow(le))}),v.setupLights();let ve=new Set;return N.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Te=le.material;if(Te)if(Array.isArray(Te))for(let Ve=0;Ve<Te.length;Ve++){let qe=Te[Ve];Ea(qe,ce,le),ve.add(qe)}else Ea(Te,ce,le),ve.add(Te)}),v=b.pop(),ve},this.compileAsync=function(N,se,ce=null){let ve=this.compile(N,se,ce);return new Promise(le=>{function Te(){ve.forEach(function(Ve){F.get(Ve).currentProgram.isReady()&&ve.delete(Ve)}),ve.size!==0?setTimeout(Te,10):le(N)}w.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let os=null;function ko(){xi.stop()}function Aa(){xi.start()}let xi=new r0;function Ra(N,se,ce,ve){if(N.visible===!1)return;if(N.layers.test(se.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(se);else if(N.isLight)v.pushLight(N),N.castShadow&&v.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||j.intersectsSprite(N)){ve&&x.setFromMatrixPosition(N.matrixWorld).applyMatrix4(I);let Te=Ue.update(N),Ve=N.material;Ve.visible&&g.push(N,Te,Ve,ce,x.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||j.intersectsObject(N))){let Te=Ue.update(N),Ve=N.material;if(ve&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),x.copy(N.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),x.copy(Te.boundingSphere.center)),x.applyMatrix4(N.matrixWorld).applyMatrix4(I)),Array.isArray(Ve)){let qe=Te.groups;for(let Qe=0,st=qe.length;Qe<st;Qe++){let at=qe[Qe],ot=Ve[at.materialIndex];ot&&ot.visible&&g.push(N,Te,ot,ce,x.z,at)}}else Ve.visible&&g.push(N,Te,Ve,ce,x.z,null)}}let le=N.children;for(let Te=0,Ve=le.length;Te<Ve;Te++)Ra(le[Te],se,ce,ve)}function Os(N,se,ce,ve){let le=N.opaque,Te=N.transmissive,Ve=N.transparent;v.setupLightsView(ce),L===!0&&Ge.setGlobalState(E.clippingPlanes,ce),ve&&C.viewport(G.copy(ve)),le.length>0&&ji(le,se,ce),Te.length>0&&ji(Te,se,ce),Ve.length>0&&ji(Ve,se,ce),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function ls(N,se,ce,ve){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ve.id]===void 0&&(v.state.transmissionRenderTarget[ve.id]=new bi(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?_o:Ti,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let le=v.state.transmissionRenderTarget[ve.id],Te=ve.viewport||G;le.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let Ve=E.getRenderTarget(),qe=E.getActiveCubeFace(),Qe=E.getActiveMipmapLevel();E.setRenderTarget(le),E.getClearColor(K),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),T&&ft.render(ce);let st=E.toneMapping;E.toneMapping=Xr;let at=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),v.setupLightsView(ve),L===!0&&Ge.setGlobalState(E.clippingPlanes,ve),ji(N,ce,ve),Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le),w.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let z=0,we=se.length;z<we;z++){let Ee=se[z],Ke=Ee.object,ze=Ee.geometry,Pe=Ee.material,Ne=Ee.group;if(Pe.side===Pt&&Ke.layers.test(ve.layers)){let Ye=Pe.side;Pe.side=pi,Pe.needsUpdate=!0,wr(Ke,ce,ve,ze,Pe,Ne),Pe.side=Ye,Pe.needsUpdate=!0,ot=!0}}ot===!0&&(Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le))}E.setRenderTarget(Ve,qe,Qe),E.setClearColor(K,ne),at!==void 0&&(ve.viewport=at),E.toneMapping=st}function ji(N,se,ce){let ve=se.isScene===!0?se.overrideMaterial:null;for(let le=0,Te=N.length;le<Te;le++){let Ve=N[le],qe=Ve.object,Qe=Ve.geometry,st=Ve.group,at=Ve.material;at.allowOverride===!0&&ve!==null&&(at=ve),qe.layers.test(ce.layers)&&wr(qe,se,ce,Qe,at,st)}}function wr(N,se,ce,ve,le,Te){N.onBeforeRender(E,se,ce,ve,le,Te),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),le.onBeforeRender(E,se,ce,ve,N,Te),le.transparent===!0&&le.side===Pt&&le.forceSinglePass===!1?(le.side=pi,le.needsUpdate=!0,E.renderBufferDirect(ce,se,ve,le,N,Te),le.side=As,le.needsUpdate=!0,E.renderBufferDirect(ce,se,ve,le,N,Te),le.side=Pt):E.renderBufferDirect(ce,se,ve,le,N,Te),N.onAfterRender(E,se,ce,ve,le,Te)}function cs(N,se,ce){se.isScene!==!0&&(se=S);let ve=F.get(N),le=v.state.lights,Te=v.state.shadowsArray,Ve=le.state.version,qe=$e.getParameters(N,le.state,Te,se,ce),Qe=$e.getProgramCacheKey(qe),st=ve.programs;ve.environment=N.isMeshStandardMaterial?se.environment:null,ve.fog=se.fog,ve.envMap=(N.isMeshStandardMaterial?me:ue).get(N.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&N.envMap===null?se.environmentRotation:N.envMapRotation,st===void 0&&(N.addEventListener("dispose",Us),st=new Map,ve.programs=st);let at=st.get(Qe);if(at!==void 0){if(ve.currentProgram===at&&ve.lightsStateVersion===Ve)return Ca(N,qe),at}else qe.uniforms=$e.getUniforms(N),N.onBeforeCompile(qe,E),at=$e.acquireProgram(qe,Qe),st.set(Qe,at),ve.uniforms=qe.uniforms;let ot=ve.uniforms;return(N.isShaderMaterial||N.isRawShaderMaterial)&&N.clipping!==!0||(ot.clippingPlanes=Ge.uniform),Ca(N,qe),ve.needsLights=(function(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0})(N),ve.lightsStateVersion=Ve,ve.needsLights&&(ot.ambientLightColor.value=le.state.ambient,ot.lightProbe.value=le.state.probe,ot.directionalLights.value=le.state.directional,ot.directionalLightShadows.value=le.state.directionalShadow,ot.spotLights.value=le.state.spot,ot.spotLightShadows.value=le.state.spotShadow,ot.rectAreaLights.value=le.state.rectArea,ot.ltc_1.value=le.state.rectAreaLTC1,ot.ltc_2.value=le.state.rectAreaLTC2,ot.pointLights.value=le.state.point,ot.pointLightShadows.value=le.state.pointShadow,ot.hemisphereLights.value=le.state.hemi,ot.directionalShadowMap.value=le.state.directionalShadowMap,ot.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ot.spotShadowMap.value=le.state.spotShadowMap,ot.spotLightMatrix.value=le.state.spotLightMatrix,ot.spotLightMap.value=le.state.spotLightMap,ot.pointShadowMap.value=le.state.pointShadowMap,ot.pointShadowMatrix.value=le.state.pointShadowMatrix),ve.currentProgram=at,ve.uniformsList=null,at}function Fs(N){if(N.uniformsList===null){let se=N.currentProgram.getUniforms();N.uniformsList=So.seqWithValue(se.seq,N.uniforms)}return N.uniformsList}function Ca(N,se){let ce=F.get(N);ce.outputColorSpace=se.outputColorSpace,ce.batching=se.batching,ce.batchingColor=se.batchingColor,ce.instancing=se.instancing,ce.instancingColor=se.instancingColor,ce.instancingMorph=se.instancingMorph,ce.skinning=se.skinning,ce.morphTargets=se.morphTargets,ce.morphNormals=se.morphNormals,ce.morphColors=se.morphColors,ce.morphTargetsCount=se.morphTargetsCount,ce.numClippingPlanes=se.numClippingPlanes,ce.numIntersection=se.numClipIntersection,ce.vertexAlphas=se.vertexAlphas,ce.vertexTangents=se.vertexTangents,ce.toneMapping=se.toneMapping}xi.setAnimationLoop(function(N){os&&os(N)}),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(N){os=N,Nt.setAnimationLoop(N),N===null?xi.stop():xi.start()},Nt.addEventListener("sessionstart",ko),Nt.addEventListener("sessionend",Aa),this.render=function(N,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(se),se=Nt.getCamera()),N.isScene===!0&&N.onBeforeRender(E,N,se,k),v=dt.get(N,b.length),v.init(se),b.push(v),I.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),j.setFromProjectionMatrix(I,Br,se.reversedDepth),P=this.localClippingEnabled,L=Ge.init(this.clippingPlanes,P),g=wt.get(N,M.length),g.init(),M.push(g),Nt.enabled===!0&&Nt.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&Ra(Te,se,-1/0,E.sortObjects)}Ra(N,se,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(Ie,oe),T=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,T&&ft.addToRenderList(g,N),this.info.render.frame++,L===!0&&Ge.beginShadows();let ce=v.state.shadowsArray;nt.render(ce,N,se),L===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=g.opaque,le=g.transmissive;if(v.setupLights(),se.isArrayCamera){let Te=se.cameras;if(le.length>0)for(let Ve=0,qe=Te.length;Ve<qe;Ve++)ls(ve,le,N,Te[Ve]);T&&ft.render(N);for(let Ve=0,qe=Te.length;Ve<qe;Ve++){let Qe=Te[Ve];Os(g,N,Qe,Qe.viewport)}}else le.length>0&&ls(ve,le,N,se),T&&ft.render(N),Os(g,N,se);k!==null&&B===0&&(Y.updateMultisampleRenderTarget(k),Y.updateRenderTargetMipmap(k)),N.isScene===!0&&N.onAfterRender(E,N,se),ii.resetDefaultState(),V=-1,Q=null,b.pop(),b.length>0?(v=b[b.length-1],L===!0&&Ge.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,M.pop(),g=M.length>0?M[M.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(N,se,ce){let ve=F.get(N);ve.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),F.get(N.texture).__webglTexture=se,F.get(N.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ce,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,se){let ce=F.get(N);ce.__webglFramebuffer=se,ce.__useDefaultFramebuffer=se===void 0};let Go=X.createFramebuffer();this.setRenderTarget=function(N,se=0,ce=0){k=N,D=se,B=ce;let ve=!0,le=null,Te=!1,Ve=!1;if(N){let qe=F.get(N);if(qe.__useDefaultFramebuffer!==void 0)C.bindFramebuffer(X.FRAMEBUFFER,null),ve=!1;else if(qe.__webglFramebuffer===void 0)Y.setupRenderTarget(N);else if(qe.__hasExternalTextures)Y.rebindTextures(N,F.get(N.texture).__webglTexture,F.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let at=N.depthTexture;if(qe.__boundDepthTexture!==at){if(at!==null&&F.has(at)&&(N.width!==at.image.width||N.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(N)}}let Qe=N.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);let st=F.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(le=Array.isArray(st[se])?st[se][ce]:st[se],Te=!0):le=N.samples>0&&Y.useMultisampledRTT(N)===!1?F.get(N).__webglMultisampledFramebuffer:Array.isArray(st)?st[ce]:st,G.copy(N.viewport),O.copy(N.scissor),re=N.scissorTest}else G.copy(q).multiplyScalar(he).floor(),O.copy(J).multiplyScalar(he).floor(),re=W;if(ce!==0&&(le=Go),C.bindFramebuffer(X.FRAMEBUFFER,le)&&ve&&C.drawBuffers(N,le),C.viewport(G),C.scissor(O),C.setScissorTest(re),Te){let qe=F.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+se,qe.__webglTexture,ce)}else if(Ve){let qe=se;for(let Qe=0;Qe<N.textures.length;Qe++){let st=F.get(N.textures[Qe]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Qe,st.__webglTexture,ce,qe)}}else if(N!==null&&ce!==0){let qe=F.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,qe.__webglTexture,ce)}V=-1},this.readRenderTargetPixels=function(N,se,ce,ve,le,Te,Ve,qe=0){if(!N||!N.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=F.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(Qe=Qe[Ve]),Qe){C.bindFramebuffer(X.FRAMEBUFFER,Qe);try{let st=N.textures[qe],at=st.format,ot=st.type;if(!A.textureFormatReadable(at))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(ot))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=N.width-ve&&ce>=0&&ce<=N.height-le&&(N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+qe),X.readPixels(se,ce,ve,le,gt.convert(at),gt.convert(ot),Te))}finally{let st=k!==null?F.get(k).__webglFramebuffer:null;C.bindFramebuffer(X.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(N,se,ce,ve,le,Te,Ve,qe=0){if(!N||!N.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=F.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(Qe=Qe[Ve]),Qe){if(se>=0&&se<=N.width-ve&&ce>=0&&ce<=N.height-le){C.bindFramebuffer(X.FRAMEBUFFER,Qe);let st=N.textures[qe],at=st.format,ot=st.type;if(!A.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let z=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,z),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+qe),X.readPixels(se,ce,ve,le,gt.convert(at),gt.convert(ot),0);let we=k!==null?F.get(k).__webglFramebuffer:null;C.bindFramebuffer(X.FRAMEBUFFER,we);let Ee=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Eg(X,Ee,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,z),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.deleteBuffer(z),X.deleteSync(Ee),Te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,se=null,ce=0){let ve=Math.pow(2,-ce),le=Math.floor(N.image.width*ve),Te=Math.floor(N.image.height*ve),Ve=se!==null?se.x:0,qe=se!==null?se.y:0;Y.setTexture2D(N,0),X.copyTexSubImage2D(X.TEXTURE_2D,ce,0,0,Ve,qe,le,Te),C.unbindTexture()};let Uf=X.createFramebuffer(),cc=X.createFramebuffer();this.copyTextureToTexture=function(N,se,ce=null,ve=null,le=0,Te=null){let Ve,qe,Qe,st,at,ot,z,we,Ee;Te===null&&(le!==0?($a("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=le,le=0):Te=0);let Ke=N.isCompressedTexture?N.mipmaps[Te]:N.image;if(ce!==null)Ve=ce.max.x-ce.min.x,qe=ce.max.y-ce.min.y,Qe=ce.isBox3?ce.max.z-ce.min.z:1,st=ce.min.x,at=ce.min.y,ot=ce.isBox3?ce.min.z:0;else{let zt=Math.pow(2,-le);Ve=Math.floor(Ke.width*zt),qe=Math.floor(Ke.height*zt),Qe=N.isDataArrayTexture?Ke.depth:N.isData3DTexture?Math.floor(Ke.depth*zt):1,st=0,at=0,ot=0}ve!==null?(z=ve.x,we=ve.y,Ee=ve.z):(z=0,we=0,Ee=0);let ze=gt.convert(se.format),Pe=gt.convert(se.type),Ne;se.isData3DTexture?(Y.setTexture3D(se,0),Ne=X.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Y.setTexture2DArray(se,0),Ne=X.TEXTURE_2D_ARRAY):(Y.setTexture2D(se,0),Ne=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,se.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,se.unpackAlignment);let Ye=X.getParameter(X.UNPACK_ROW_LENGTH),He=X.getParameter(X.UNPACK_IMAGE_HEIGHT),je=X.getParameter(X.UNPACK_SKIP_PIXELS),Ut=X.getParameter(X.UNPACK_SKIP_ROWS),Di=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ke.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,st),X.pixelStorei(X.UNPACK_SKIP_ROWS,at),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);let Rn=N.isDataArrayTexture||N.isData3DTexture,xt=se.isDataArrayTexture||se.isData3DTexture;if(N.isDepthTexture){let zt=F.get(N),tn=F.get(se),Cn=F.get(zt.__renderTarget),Xi=F.get(tn.__renderTarget);C.bindFramebuffer(X.READ_FRAMEBUFFER,Cn.__webglFramebuffer),C.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let jn=0;jn<Qe;jn++)Rn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,F.get(N).__webglTexture,le,ot+jn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,F.get(se).__webglTexture,Te,Ee+jn)),X.blitFramebuffer(st,at,Ve,qe,z,we,Ve,qe,X.DEPTH_BUFFER_BIT,X.NEAREST);C.bindFramebuffer(X.READ_FRAMEBUFFER,null),C.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(le!==0||N.isRenderTargetTexture||F.has(N)){let zt=F.get(N),tn=F.get(se);C.bindFramebuffer(X.READ_FRAMEBUFFER,Uf),C.bindFramebuffer(X.DRAW_FRAMEBUFFER,cc);for(let Cn=0;Cn<Qe;Cn++)Rn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.__webglTexture,le,ot+Cn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zt.__webglTexture,le),xt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tn.__webglTexture,Te,Ee+Cn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,tn.__webglTexture,Te),le!==0?X.blitFramebuffer(st,at,Ve,qe,z,we,Ve,qe,X.COLOR_BUFFER_BIT,X.NEAREST):xt?X.copyTexSubImage3D(Ne,Te,z,we,Ee+Cn,st,at,Ve,qe):X.copyTexSubImage2D(Ne,Te,z,we,st,at,Ve,qe);C.bindFramebuffer(X.READ_FRAMEBUFFER,null),C.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else xt?N.isDataTexture||N.isData3DTexture?X.texSubImage3D(Ne,Te,z,we,Ee,Ve,qe,Qe,ze,Pe,Ke.data):se.isCompressedArrayTexture?X.compressedTexSubImage3D(Ne,Te,z,we,Ee,Ve,qe,Qe,ze,Ke.data):X.texSubImage3D(Ne,Te,z,we,Ee,Ve,qe,Qe,ze,Pe,Ke):N.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,z,we,Ve,qe,ze,Pe,Ke.data):N.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,z,we,Ke.width,Ke.height,ze,Ke.data):X.texSubImage2D(X.TEXTURE_2D,Te,z,we,Ve,qe,ze,Pe,Ke);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ye),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,He),X.pixelStorei(X.UNPACK_SKIP_PIXELS,je),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ut),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Di),Te===0&&se.generateMipmaps&&X.generateMipmap(Ne),C.unbindTexture()},this.initRenderTarget=function(N){F.get(N).__webglFramebuffer===void 0&&Y.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Y.setTextureCube(N,0):N.isData3DTexture?Y.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Y.setTexture2DArray(N,0):Y.setTexture2D(N,0),C.unbindTexture()},this.resetState=function(){D=0,B=0,k=null,C.reset(),ii.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Rp="foldfall.render.v21",dr=[{name:"\u7701\u5185\u5B58",ratio:1.16,pixels:460800,fps:30,shadow:0,lite:!0,post:!1},{name:"\u6D41\u7545",ratio:1.68,pixels:102e4,fps:45,shadow:0,lite:!0,post:!1},{name:"\u9AD8\u6E05",ratio:2.5,pixels:215e4,fps:60,shadow:1280,lite:!1,post:!0},{name:"\u7CBE\u7EC6",ratio:3,pixels:46e5,fps:60,shadow:1536,lite:!1,post:!0},{name:"\u5747\u8861",ratio:2,pixels:14e5,fps:45,shadow:0,lite:!1,post:!1}];function c0(){return 2}function h0(){try{let r=localStorage.getItem(Rp);if(["0","1","2","3","4"].includes(r))return+r}catch{}return-1}function u0(r,e,t,n,i){let s=dr[n],a=!i&&s.post;return Math.min(Math.max(t,1)*(n===3?1.26:1),a?3:s.ratio,Math.sqrt((a?835e4:s.pixels)/(r*e)))}function d0(r,{timber:e,bright:t,rand:n}){let i=new Map,s=new et,a=new et,o=new ut,l=new U,c=new Xe;r.updateWorldMatrix(!0,!0),s.copy(r.matrixWorld).invert(),r.traverse(h=>{if(h.userData.col===void 0)return;let u=i.get(h.material);u||(u={list:[],vertices:0,indices:0,indexed:!1},i.set(h.material,u));let d=h.geometry,p=d.attributes.position.count;u.vertices+=p,u.indices+=d.index?.count??p,u.indexed||=!!d.index,u.list.push({o:h,ox:h.material===e?n(0,2):0,oy:h.material===e?n(0,2):0})}),r.clear();for(let[h,{list:u,vertices:d,indices:p,indexed:m}]of i){let _=new Et,g=new Float32Array(d*3),v=h.isMeshBasicMaterial?null:new Int8Array(d*3),M=h.vertexColors?new Uint8Array(d*3):null,b=h.map?new Float32Array(d*2):null,E=m?d<65535?new Uint16Array(p):new Uint32Array(p):null,R=0,D=0;for(let{o:k,ox:V,oy:Q}of u){let G=k.geometry,{position:O,normal:re,uv:K}=G.attributes,ne=O.count;if(a.multiplyMatrices(s,k.matrixWorld),o.getNormalMatrix(a),c.set(k.userData.col),E)if(G.index)for(let ee=0;ee<G.index.count;ee++)E[R++]=D+G.index.getX(ee);else for(let ee=0;ee<ne;ee++)E[R++]=D+ee;for(let ee=0;ee<ne;ee++){let fe=(D+ee)*3;if(l.fromBufferAttribute(O,ee).applyMatrix4(a).toArray(g,fe),l.fromBufferAttribute(re,ee).applyNormalMatrix(o),v&&(v[fe]=Math.round(l.x*127),v[fe+1]=Math.round(l.y*127),v[fe+2]=Math.round(l.z*127)),M){let he=255*(.88+.12*l.y);M[fe]=Math.round(c.r*he),M[fe+1]=Math.round(c.g*he),M[fe+2]=Math.round(c.b*he)}if(b&&K){let he=(D+ee)*2;b[he]=V+K.getX(ee)*(h===e?.78:1),b[he+1]=Q+K.getY(ee)*(h===e?.67:1)}}D+=ne}_.setAttribute("position",new Lt(g,3)),v&&_.setAttribute("normal",new Lt(v,3,!0)),M&&_.setAttribute("color",new Lt(M,3,!0)),b&&_.setAttribute("uv",new Lt(b,2)),E&&_.setIndex(new Lt(E,1));let B=new Tt(_,h);B.receiveShadow=B.castShadow=h!==t&&!h.isMeshBasicMaterial,r.add(B)}}function $h(r,e,t=[]){let n=new Set(t);r.removeFromParent(),r.traverse(i=>{if(i.geometry&&!i.isSprite&&n.add(i.geometry),i.material){n.add(i.material);for(let s of Object.values(i.material))s?.isTexture&&n.add(s)}});for(let i of n)i&&!e.has(i)&&i.dispose();r.clear()}var{sin:pr,cos:ha,PI:ua,hypot:Cs,abs:dn}=Math,Mt=(r,e,t)=>Math.min(t,Math.max(e,r)),da=["\u521D\u9192\u5EAD","\u98CE\u8F66\u539F","\u9E23\u949F\u53F0","\u53CC\u751F\u5C7F","\u5F52\u706F\u5CAC"],pn=da.map((r,e)=>({name:r,x:e*20,z:e%2?-28:0})),Ai=(r,e)=>r===3&&dn(e)<2.46,eu=[[4,0],[5,0],[2.6,0],[7,0],[5,0]],Ri=[0,20,40,55,80].map((r,e)=>({x:r,z:-14,y:[6,6,10,10,5][e],i:e,sign:e%2?-1:1,name:["\u8537\u8587\u5D16","\u98CE\u6816\u5CAD","\u767D\u6866\u5929\u53F0","\u6708\u6842\u53F0","\u6F6E\u6C50\u82B1\u56ED"][e]})),ql=[[4.55,15.45,-14,6],[44.55,50.45,-14,10],[56.45,63.55,-28,0]],Yl=[[8,32,0,0,0,12],[28,52,-28,0,0,-12],[48,72,0,0,0,14],[59,76,-14,10,5,-5]],Eo=[[24,36,-14,6,10],[5,35,0,0,0,18],[25,55,-28,0,0,-18],[45,75,0,0,0,20]];function fi([r,e,t,n,i,s=0],a,o=!1){let l=pr(ua*a),c=pr(2*ua*a),h=o?a:Mt((a-.16)/.68,0,1);return{x:r+(e-r)*a,y:n+(i-n)*h+(o?.12+l*(3.6+1.6*c):-.85*pr(ua*h)),z:t+s*l+(o?1.45*c:0)}}var p0=Eo.map(r=>Array.from({length:101},(e,t)=>fi(r,t/100))),tu=pn.map(({x:r,z:e},t)=>[[-6,-1.9],[Ri[t].x-r,-14-e,Ri[t].y],[7.4,2.3]]),Qh=(r,e,t)=>r===2&&dn(e-2.6)<=1.68&&dn(t)<=2?2.18:0;function Cp(r,e){let t=null,n=(i,s,a)=>{(!t||s>t.h)&&(t={i,h:s,kind:a})};for(let[i,s]of pn.entries()){let a=r-s.x,o=e-s.z,l=Ri[i];dn(o)<=5.1&&dn(a)+Math.max(0,dn(o)-1.55)*.76<10.39&&!Ai(i,a)&&n(i,Qh(i,a,o),"village"),dn(r-l.x)<=1.56&&(e+14)*l.sign>=4.1&&(e+14)*l.sign<=10&&n(i,0,"jetty"),((r-l.x)/5.62)**2+((e+14)/4.52)**2<=1&&n(i,l.y,"ridge")}for(let i=0;i<p0.length;i++){let[s,a]=Eo[i];if(r<s-1.3||r>a+1.3)continue;let o=p0[i],l=Mt(Math.round((r-s)/(a-s)*100),0,100),c=1.39,h;for(let u=Math.max(0,l-12);u<=Math.min(100,l+12);u++){let d=o[u],p=Cs(d.x-r,d.z-e);p<c&&(c=p,h=d.y)}h!==void 0&&n(i===0?r<30?1:2:i-1+(l>=50?2:0),h,"bridge")}return t}var Ip=r=>r*r*(3-2*r),Lp=(r,e,t)=>{r.yaw+=Math.atan2(pr(e-r.yaw),ha(e-r.yaw))*(1-Math.exp(-t*4))},pa=class{constructor(e={},t=()=>{}){this.emit=t,this.flags=da.map((s,a)=>!!e.flags?.[a]),this.collected=new Set(e.collected||[]),this.i=Mt(e.i|0,0,4),this.clock=this.env=this.stepTime=0,this.twin=!!e.twin;let n=e.camp,i=n&&Cp(n.x,n.z);this.camp=i&&dn(n.y-i.h)<.12?{...n,i:i.i}:null,this.reset()}save(){return{flags:this.flags,collected:[...this.collected],i:this.i,camp:this.camp,twin:this.twin}}reset(){let e=pn[this.i];this.camp??={x:e.x-6.9,z:e.z,y:0,i:this.i},Object.assign(this,this.camp,{speed:0,vy:0,air:0,dir:[1,0],ground:!0,side:!1,turn:null,fold:0,climbing:null,swing:null,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,drift:0,grace:.09,auto:0})}get u(){return this.x-pn[this.i].x}get v(){return this.z-pn[this.i].z}get terrain(){return Cp(this.x,this.z)}get location(){return this.rail?"\u6D41\u661F\u94DC\u8F68":this.swing?"\u56DE\u58F0\u8C37":this.climbing?"\u85E4\u8513\u5D16\u58C1":this.terrain?.kind==="ridge"?Ri[this.i].name:this.terrain?.kind==="bridge"?"\u98CE\u94C3\u6808\u9053":da[this.i]}near(e,t,n=0,i=1.52){return Cs(e-this.x,t-this.z)<i&&dn(n-this.y)<1.25}get canFold(){return this.flags[0]&&this.ground&&dn(this.v)<2.45&&!Qh(this.i,this.u,this.v)&&!Ai(this.i,this.u)}get action(){if(!this.ground||this.side||this.turn)return null;for(let n of Ri)for(let i of[!1,!0])if(this.near(n.x,-14+n.sign*(i?3.58:5.31),i?n.y:0,1.84))return{kind:"climb",r:n,top:i};if(this.near(55,-28,0,1.12)&&!this.twin)return{kind:"sun"};for(let n of ql)for(let i of[0,1])if(this.near(n[i],n[2],n[3],1.66))return{kind:"rope",line:n,end:i};for(let n of Yl)for(let i of[0,1])if(this.near(n[i],n[2],n[3+i],1.68))return{kind:"rail",line:n,end:i};let[e,t]=eu[this.i];if(!this.flags[this.i]&&this.near(e+this.i*20,t+pn[this.i].z,this.i===2?2.18:0))return{kind:"seal"}}get hint(){if(this.turn)return"\u8BA9\u4E24\u5CB8\u7684\u8F6E\u5ED3\u91CD\u53E0";if(this.side)return this.i===3&&this.u<0?"\u5C55\u5F00\u540E\u6293\u7EF3\u524D\u5F80\u4E1C\u5CB8":this.i===2&&this.u<1?"\u5C55\u5F00\u540E\u7ED5\u8FC7\u53E4\u949F":"\u5DE6\u53F3\u79FB\u52A8\u8FC7\u6865\u3000\xB7\u3000\u6298\u53E0\u952E\u5C55\u5F00";if(this.climbing)return"\u63A8\u6447\u6746\u4E0A\u4E0B\u6500\u722C\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B";if(this.rail)return"\u51B2\u523A\u52A0\u901F\u3000\xB7\u3000\u4E92\u52A8\u6389\u5934\u3000\xB7\u3000\u8DF3\u8DC3\u79BB\u8F68";if(this.swing)return"\u5411\u524D\u63A8\u52A0\u5FEB\u6446\u8361\u3000\xB7\u3000\u8DF3\u8DC3\u677E\u624B\u6216\u968F\u7EF3\u843D\u5730";let e=this.action;return e?.kind==="rail"?"\u6309\u4E92\u52A8\u6ED1\u4E0A\u94DC\u8F68":e?.kind==="rope"?"\u6309\u4E92\u52A8\u6293\u7EF3\u8361\u8FC7\u5CE1\u8C37":e?.kind==="climb"?e.top?"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0B\u6ED1\u56DE\u6751\u5E84":"\u6309\u4E92\u52A8\u6293\u85E4\uFF0C\u5411\u4E0A\u6500\u5230\u5C71\u810A":e?.kind==="sun"?"\u6309\u4E92\u52A8\u6536\u4E0B\u65E5\u5149\uFF0C\u5E26\u5230\u5BF9\u5CB8":e?.kind==="seal"?["\u6309\u4E92\u52A8\u5524\u9192\u62F1\u95E8\uFF0C\u89E3\u9501\u6298\u53E0",this.wind?"\u6309\u4E92\u52A8\u63A5\u901A\u98CE\u8F66":"\u5728\u84DD\u76D8\u7559\u5F71\uFF0C\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600","\u8DF3\u8D77\u4E0B\u7838\uFF0C\u6572\u54CD\u53E4\u949F",this.twin?"\u6309\u4E92\u52A8\u8BA9\u65E5\u6708\u91CD\u9022":"\u5148\u53BB\u5BF9\u5CB8\u5BFB\u627E\u65E5\u5149",this.flags.slice(0,4).every(Boolean)?"\u6309\u4E92\u52A8\u70B9\u4EAE\u706F\u5854":"\u6CBF\u7F57\u76D8\u627E\u56DE\u6C89\u7761\u7684\u5370\u8BB0"][this.i]:this.terrain?.kind==="bridge"?"\u62D6\u52A8\u753B\u9762\u8F6C\u5411\uFF0C\u6CBF\u98CE\u94C3\u6808\u9053\u524D\u884C":this.terrain?.kind==="ridge"?"\u91D1\u73AF\u53EF\u8361\u7EF3\u3000\xB7\u3000\u85E4\u68AF\u901A\u5411\u5C71\u4E0B":this.i===1&&!this.flags[1]?this.wind?"\u5F71\u5B50\u5DF2\u538B\u4F4F\u98CE\u9600\uFF0C\u53BB\u98CE\u8F66\u65C1\u4E92\u52A8":"\u7AD9\u5230\u84DD\u8272\u98CE\u9600\u4E0A\uFF0C\u6309\u7559\u5F71":this.i===2&&!this.flags[2]?"\u501F\u7EA2\u83C7\u5F39\u4E0A\u949F\u53F0\uFF0C\u8DF3\u8D77\u4E0B\u7838":this.i===3&&!this.flags[3]?this.twin?"\u5E26\u7740\u65E5\u5149\u8361\u5230\u6708\u5370\u65C1":"\u5230\u65AD\u5D16\u897F\u5CB8\u62FE\u53D6\u65E5\u5149":!this.flags[0]&&this.i===0&&this.u<1?"\u6CBF\u6728\u8DEF\u8D70\u5411\u62F1\u95E8\u3000\xB7\u3000\u5411\u5DE6\u8F6C\u53EF\u89C1\u85E4\u68AF":this.i===0&&this.flags[0]&&this.u<6?"\u5411\u524D\u6ED1\u8F68\u3000\xB7\u3000\u5411\u5DE6\u722C\u5C71\u3000\xB7\u3000\u6298\u53E0\u53BB\u98CE\u8F66\u539F":this.flags[4]?"\u987A\u7740\u98CE\u58F0\uFF0C\u5BFB\u627E\u85CF\u5728\u5C71\u95F4\u7684\u5149\u7075":"\u770B\u7F57\u76D8\u5BFB\u5370\u3000\xB7\u3000\u9760\u8FD1\u91D1\u73AF\u3001\u85E4\u68AF\u6216\u94DC\u8F68\u4E92\u52A8"}get wind(){return this.echo&&Cs(this.echo.x-17,this.echo.z+28)<1.42}get objective(){let e=this.flags.findIndex(n=>!n);if(e<0){let n=Array.from({length:15},(a,o)=>o).find(a=>!this.collected.has(a));if(n===void 0)return null;e=Math.floor(n/3);let[i,s]=tu[e][n%3];return{x:i+e*20,z:s+pn[e].z,name:"\u5149\u7075"}}let t=e===1&&!this.wind?-3:e===3&&!this.twin?-5:eu[e][0];return{x:e*20+t,z:pn[e].z,name:da[e]}}seal(){let e=this.i;return this.flags[e]||e===1&&!this.wind||e===3&&!this.twin||e===4&&!this.flags.slice(0,4).every(Boolean)?!1:(this.flags[e]=!0,this.impact=.4,this.emit(e===4?"final":"seal",e),!0)}press(e){if(this.turn)return!1;if(this.side)return e==="shift"&&dn(this.u)<=9.05&&!Ai(this.i,this.u)&&!Qh(this.i,this.u,0)?(this.turn={t:0},this.auto=0,this.emit("shift",!1),!0):!1;if(this.rail||this.swing||this.climbing)return e==="e"&&this.rail?(this.rail.d*=-1,!0):e==="dash"&&this.rail?(this.rail.boost=1.2,this.emit("boost"),!0):e!=="jump"?!1:(this.drift=this.climbing?0:this.rail?.5:.62,this.rail=this.climbing=this.swing=null,this.vy=8.25,this.air=1,this.emit("jump"),!0);if(e==="shift"&&this.canFold)return this.turn={t:0},this.emit("shift",!0),!0;if(e==="jump"&&(this.ground||this.air<2))return this.air=this.ground?1:this.air+1,this.ground=!1,this.slam=!1,this.vy=8.42,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="echo"&&this.ground)return this.echo={x:this.x,y:this.y,z:this.z},this.emit("tone",1),!0;if(e==="freeze"&&!this.freezeCD)return this.freeze=3.8,this.freezeCD=6,this.emit("tone",2),!0;if(e!=="e")return!1;let t=this.action;return t?t.kind==="sun"?(this.twin=!0,this.emit("sun"),!0):t.kind==="seal"?this.i!==2&&this.seal():(this.remember(),this.ground=!1,this.air=0,this.dash=this.vy=this.drift=0,t.kind==="climb"?(this.climbing={...t,t:t.top?1:0},this.dir=[0,-t.r.sign]):t.kind==="rope"?(this.swing={...t,t:0},this.dir=[t.end?-1:1,0]):this.rail={...t,t:t.end,d:t.end?-1:1,boost:0},this.emit(this.rail?"grind":this.swing?"swing":"clasp"),!0):!1}remember(){this.camp={x:this.x,y:this.y,z:this.z,i:this.i},this.emit("camp")}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}step(e,t,n){this.clock+=e;for(let m of["freeze","freezeCD","dash","cool","impact","hit"])this[m]=Math.max(0,this[m]-e);if(this.freeze||(this.env+=e),this.turn){let m=Mt(this.turn.t+=e*1.42,0,1);this.fold=this.side?1-Ip(m):Ip(m),m===1&&(this.side=!this.side,this.turn=null,this.yaw=this.pitch=0,this.z=pn[this.i].z,this.emit("settled",this.side));return}if(this.side){let m=dn(t)>.08?t:-n,_=this.u+e*5.5*m;if(this.i===3&&dn(_)<2.54||this.i===2&&Qh(2,_,0))return;if(dn(_)>10){let g=this.i+Math.sign(_);if(g<0||g>4||!this.flags[Math.min(this.i,g)])return;this.i=g,this.z=pn[g].z,this.auto=Math.sign(_),this.emit("arrive",g)}this.x+=e*5.5*m,this.speed=dn(m),this.dir=[Math.sign(m)||1,0],this.auto&&dn(this.u)<=8.97&&(this.remember(),this.press("shift"));return}if(this.climbing){let m=this.climbing,{r:_}=m,g=dn(n)>.1?-n:t;m.t=Mt(m.t+g*e*3.9/_.y,0,1),g&&(this.stepTime-=e)<=0&&(this.emit("clasp"),this.stepTime=.32),this.x=_.x,this.y=m.t*_.y,this.z=-14+_.sign*(5.12-1.65*Ip(Mt((m.t-.84)/.16,0,1))),Lp(this,-_.sign*ua/2,e),(g>0&&m.t===1||g<0&&m.t===0)&&(this.climbing=null,this.ground=!0,this.remember(),this.emit("land"));return}if(this.rail||this.swing){let m=!1;if(this.rail){let _=this.rail,[g,v]=_.line;(this.stepTime-=e)<=0&&(this.emit("grind"),this.stepTime=_.boost?.18:.31),_.boost=Math.max(0,_.boost-e),_.t=Mt(_.t+_.d*e*(_.boost?18:10)/(v-g+dn(_.line[5])*.62),0,1);let M=fi(_.line,_.t,!0),b=fi(_.line,_.t+_.d*.001,!0);Object.assign(this,M);let E=Math.atan2(b.z-M.z,b.x-M.x);this.dir=[ha(E),pr(E)],Lp(this,E,e),m=_.d>0?_.t===1:_.t===0}else{let _=this.swing,[g,v,M,b]=_.line;_.t=Mt(_.t+e*(.53-.13*n+.07*dn(t)),0,1);let E=.87*ha(ua*_.t)*(_.end?1:-1),R=(v-g)/2/pr(.87);this.x=(g+v)/2+pr(E)*R,this.y=b+R*(ha(.87)-ha(E))+.79*pr(ua*_.t),this.z=M,Lp(this,_.end?ua:0,e),m=_.t===1}m&&(this.rail=this.swing=null,this.ground=!0,this.y=this.terrain.h,this.i=this.terrain.i,this.remember(),this.emit("land"),this.emit("arrive",this.i));return}let i=Math.max(1,Cs(t,n)),s=this.yaw,a=(-n*ha(s)-t*pr(s))/i,o=(t*ha(s)-n*pr(s))/i,l=Cs(a,o);l>.025&&!this.dash&&!this.drift&&(this.dir=[a/l,o/l]);let c=5.6;(this.dash||this.drift)&&([a,o]=this.dir,c=this.dash?15:8.6,this.drift=Math.max(0,this.drift-e)),this.speed=l;let h=(m,_)=>{let g=Cp(m,_);if(!(g&&g.h>this.y+.36)){for(let[v,M,b]of xv)if(this.y<3&&Cs(m-v,_-M)<b)return;this.x=m,this.z=_}};h(this.x+a*c*e,this.z),h(this.x,this.z+o*c*e);let u=this.terrain,d=this.y,p=this.ground;if(this.vy-=22*e,this.y+=this.vy*e,this.ground=!1,u&&this.vy<=0&&d>=u.h-.38&&(this.y<=u.h||p&&this.y<u.h+.38)&&(this.ground=!0,this.y=u.h,this.vy=0,this.air=0,this.drift=0,this.i!==u.i&&(this.i=u.i,this.emit("arrive",this.i)),p||(this.emit(this.slam?"crash":"land"),this.slam&&this.near(42.6,0,2.18,1.96)&&this.seal(),this.slam=!1),l&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.29),Cs(this.x-38.85,this.z)<.72&&(this.vy=13,this.ground=!1,this.air=1,this.emit("boost")),this.ground&&u.kind!=="bridge"&&Cs(this.camp.x-this.x,this.camp.z-this.z)>4.2&&this.remember()),this.y<-5||this.y<this.camp.y-6&&!u){this.reset(),this.hit=.42,this.emit("tip","\u98CE\u628A\u4F60\u9001\u56DE\u4E86\u843D\u811A\u5904");return}tu.forEach((m,_)=>m.forEach(([g,v,M=0],b)=>{let E=_*3+b;!this.collected.has(E)&&this.near(g+_*20,v+pn[_].z,M,1.17)&&(this.collected.add(E),this.emit("light"))}))}},xv=[[1.64,4.29,1.43],[5.2,-4.15,1.32],[22.86,-32.05,1.25],[26,-23.83,1.2],[16.25,-32.36,1.25],[44.35,-4.32,1.33],[65.3,-32.23,1.25],[83,4.25,1.27],[85.8,-4.1,1.29]];var fa=-28,Gn={x:-4,y:1,z:-4,name:"\u6C89\u8239\u5B9D\u7BB1"},qr={x:-8,y:5,z:7,name:"\u85CF\u73CD\u8D1D"},Zl=[{x:1,y:2,z:-4,end:7,pole:0,name:"\u6D77\u5E8A\u706F"},{x:7,y:6,z:4,end:-2,pole:1,name:"\u6D6E\u51B0\u706F"}],fr={x:9,y:8,z:0,name:"\u5347\u6D41\u4E95"};function Ro(r){let e=r.base;return{x:r.x-e.x,y:r.y-e.y-fa,z:r.z-e.z}}var Ao=(r,e)=>Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z);function iu(r){if(!r.found)return Gn;let e,t=1/0;for(let[n,i]of Zl.entries()){if(r.cells[n]===1)continue;let s={...i,x:i.x+(i.end-i.x)*r.cells[n],j:n},a=Ao(s,Ro(r));a<t&&(t=a,e=s)}return e||fr}function nu(r){let e=iu(r),t=Ro(r),n=e.y-t.y;if(Ao(t,qr)<2&&!r.pearl)return"\u9690\u85CF\u7684\u73CD\u73E0\u8D1D \xB7 \u4E92\u52A8\u53D6\u51FA\u591C\u660E\u73E0";if(Ao(t,e)<(e.j==null?2.1:3.85)){if(e===Gn)return"\u4E92\u52A8\u6253\u5F00\u6C89\u8239\u5B9D\u7BB1";if(e===fr)return"\u4E24\u76CF\u706F\u5DF2\u4EAE \xB7 \u4E92\u52A8\u4E58\u6C34\u6D41\u56DE\u5230\u4E1C\u5CB8";if(Math.abs(e.y-t.y)>1.6||Math.abs(t.z-e.z)>2)return"\u6E38\u5230\u78C1\u8F68\u65C1\uFF0C\u548C\u78C1\u82AF\u4FDD\u6301\u540C\u4E00\u9AD8\u5EA6";if(Math.abs(t.x-e.x)<.48)return"\u6CBF\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u7684\u4E00\u4FA7";let i=(t.x-e.x)*(e.end-e.x)<0;return(e.pole?"\u7EA2":"\u84DD")+"\u82AF \xB7 "+(i?"\u540E\u65B9\u540C\u8272\u63A8":"\u524D\u65B9\u5F02\u8272\u62C9")+" \xB7 \u5207\u6781\u540E\u4E92\u52A8"}return(n>1.3?"\u4E0A\u6D6E":n<-1.3?"\u4E0B\u6F5C":"\u5E73\u6E38")+" \xB7 "+(e===Gn?"\u627E\u6C89\u8239\u7684\u91D1\u5149":e===fr?"\u524D\u5F80\u4E0A\u5347\u6C34\u6D41":"\u9760\u8FD1"+(e.pole?"\u7EA2":"\u84DD")+"\u82AF\uFF0C\u5411\u706F\u5EA7\u63A8\u62C9")+" \xB7 "+Math.round(Ao(t,e))+" \u7C73"}function Pp(r){let e=r.base;Object.assign(r,{x:e.x-9,y:e.y+fa+8,z:e.z,wet:!0,ground:!1,slam:!1,vy:0,dash:0,air:0,yaw:0,pitch:0,standing:null}),r.emit("tip","\u51B0\u4E0B\u85CF\u6E7E \xB7 \u4E0A\u6D6E\u548C\u4E0B\u6F5C\u53EF\u4EE5\u8FDE\u7EED\u70B9\u6309")}function f0(r,e){let t=iu(r),n=Ro(r);if(e==="jump"||e==="slam")return r.vy=e==="jump"?6:-6,!0;if(e==="shift")return r.pole=1-r.pole,r.emit("tip",r.pole?"\u7EA2\u6781 \xB7 \u7EA2\u63A8\u84DD\u62C9":"\u84DD\u6781 \xB7 \u84DD\u63A8\u7EA2\u62C9"),!0;if(e==="echo")return r.emit("tip","\u6C34\u4E0B\u5BFB\u5B9D \xB7 "+(r.pearl?"\u5DF2\u627E\u5230\u591C\u660E\u73E0":"\u53F3\u4FA7\u73CA\u745A\u7901\u91CC\u8FD8\u6709\u4E00\u9897\u591C\u660E\u73E0")),!0;if(e!=="e")return!1;if(Ao(n,qr)<2&&!r.pearl)return r.pearl=!0,r.emit("tone",2),r.emit("camp"),r.emit("tip","\u62FF\u5230\u4E86\u591C\u660E\u73E0 \xB7 \u63D0\u706F\u591A\u4E86\u4E00\u5708\u73E0\u5149"),!0;if(Ao(n,t)>(t.j==null?2.1:3.85))return r.fail(nu(r));if(t===Gn)return r.found=!0,r.emit("camp"),r.emit("tip","\u5F97\u5230\u6781\u6027\u7F57\u76D8 \xB7 \u540C\u8272\u6392\u65A5\uFF0C\u5F02\u8272\u5438\u5F15"),!0;if(t===fr){let s=r.base;return r.wet=!1,r.parts[2]=3,r.flags[2]=!0,Object.assign(r,{x:s.x+5.9,y:s.y,z:s.z,vy:0,ground:!0,yaw:0,pitch:0,dash:0}),r.emit("seal",2),!0}if(Math.abs(n.y-t.y)>1.6||Math.abs(n.z-t.z)>2)return r.fail(nu(r));if(Math.abs(n.x-t.x)<.48)return r.fail("\u6CBF\u7740\u8F68\u9053\u6E38\u5230\u78C1\u82AF\u524D\u65B9\u6216\u540E\u65B9");let i=Math.sign((n.x-t.x)*(t.end-t.x))*(t.pole===r.pole?-1:1);return r.cells[t.j]=Mt(r.cells[t.j]+i*.5,0,1),r.pulse=.5,r.pull=t.j,r.emit("tone",t.j),r.emit("camp"),r.emit("tip",r.cells[t.j]===1?t.name+"\u5DF2\u901A\u7535":i>0?"\u8DDF\u4E0A\u78C1\u82AF\uFF0C\u518D\u9001\u4E00\u6BB5":"\u78C1\u82AF\u53CD\u5411\u4E86 \xB7 \u5207\u6362\u78C1\u6781\u6216\u6362\u4E00\u8FB9"),!0}function m0(r,e,t,n){let i=Ro(r),s=Math.max(1,Math.hypot(t,n)),a=r.yaw,o=(-n*Math.cos(a)-t*Math.sin(a))/s,l=(t*Math.cos(a)-n*Math.sin(a))/s;r.speed=Math.hypot(o,l),r.speed>.02&&(r.dir=[o/r.speed,l/r.speed]),r.dash&&([o,l]=r.dir);let c=!r.freeze&&Math.abs(i.z)<1.6&&i.y<5?2.6:0,h=r.dash?12:4.8,u=r.base;r.x=u.x+Mt(i.x+(h*o+c)*e,-11,11),r.z=u.z+Mt(i.z+h*l*e,-9,9),r.y=u.y+fa+Mt(i.y+r.vy*e,.6,9.2),r.vy*=Math.exp(-e*2.45)}var xa=["\u98CE\u8C37\u7FA4\u5C9B","\u5723\u8BDE\u96EA\u9547","\u6708\u6D77\u661F\u5BAB"],Jl=[null,["\u96EA\u677E\u90AE\u5C40","\u53CC\u94C3\u949F\u697C","\u51B0\u4E0B\u85CF\u6E7E","\u6781\u5149\u60AC\u94FE\u7AD9","\u5E73\u5B89\u591C\u4E4B\u6811"],["\u6708\u76F8\u82B1\u56ED","\u6D41\u661F\u56DE\u5ECA","\u53CC\u751F\u955C\u6E56","\u9006\u8F6C\u661F\u76D8","\u9CB8\u6B4C\u795E\u6BBF"]],{sin:rn,cos:Is,PI:ma,hypot:ru,abs:Yr}=Math,Mn=(r,e)=>({x:e*34,y:(r===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[e],z:[0,-8,5,-6,0][e]});function wn(r,e,t){let n=Mn(r,e),i=Mn(r,e+1),s=rn(t*ma);return{x:n.x+6.5+21*t,z:n.z+(i.z-n.z)*t+(e%2?-1:1)*(Ci(r,e)?1:4)*s,y:n.y+(i.y-n.y)*t+s*(r===1?2.3+1.8*rn(2*t*ma):Ci(r,e)?2.5:5)}}var Ci=(r,e)=>r===2&&(e===1||e===3),Co=r=>[.2,.4,.6,.8].map((e,t)=>({...wn(2,r,e),phase:(r===1?[0,1,0,1]:[1,0,0,1])[t]})),Kr=(r,e)=>r===1&&e===3,Dp=(r,e)=>Kr(r,e)?[{t:.32,type:"chain",side:1},{t:.68,type:"chain",side:0}]:r===1?[{t:.28,type:"lane",side:e%2?1:-1},{t:.56,type:"jump"},{t:.84,type:"lane",side:e%2?-1:1}]:[{t:.33,type:"phase",side:e?1:0},{t:.76,type:"phase",side:e?0:1}],vv=(r,e,t)=>9.65+1.16*rn(3*t+e*2+r)+.54*rn(7*t+e)+.34*Is(11*t+r),Ql=(r,e)=>r===1?e===1?1.35:e===2?4.5:0:e===2?1.75:e===4?3.35:0,ec=(r,e,t)=>vv(r,e,t)*(r===1&&e===2?1.08:1);function yn(r,e,t,n){let i=ru(t,n);return i>ec(r,e,Math.atan2(n,t))||Yr(t)<Ql(r,e)?null:.17*rn(t*.68+e)*rn(n*.72)+.47*Mt((Yr(n)-4.7)*.62,0,1)+.12*Is(t*1.13-n)*Mt(i-6,0,1)}var _v=[[[3.4,-3,1.25,"e","\u91D1\u5305\u88F9"],[-3.6,-4.4,.74,"e","\u7EA2\u5305\u88F9"],[.3,4.6,1.68,"e","\u7EFF\u5305\u88F9"]],[[-3.15,-3.85,1.38,"echo","\u897F\u949F"],[3.3,3.75,2.15,"e","\u4E1C\u949F"]],[[-3.15,2,.38,"slam","\u51B0\u95F8"],[-.1,-2.25,.62,"slam","\u51B0\u95F8"],[3.25,1.6,.28,"slam","\u51B0\u95F8"]],[[-3,-3.55,1.18,"e","\u7F06\u8F66\u95F8"],[2.8,1.35,4.25,"freeze","\u6781\u5149\u661F"]],[[-3.2,3.2,1.25,"echo","\u96EA\u4EBA\u57FA\u5EA7"],[2.9,-2.35,3.72,"e","\u6811\u706F"],[-.9,-3.5,6.12,"e","\u6811\u9876\u661F"]]],yv=[[[-3.3,-3.45,1.9,"e","\u65B0\u6708",0],[.4,2.6,3.52,"e","\u6EE1\u6708",1],[4.3,-1.8,5.3,"e","\u6B8B\u6708",0]],[[0,0,1.2,"freeze","\u84DD\u5F57\u661F",0],[0,0,1.2,"freeze","\u91D1\u5F57\u661F",1]],[[-3.85,0,.45,"echo","\u955C\u5FC3"],[-3.52,-4,1.75,"e","\u53CC\u751F\u5317\u955C",1],[-3.52,4,2.96,"e","\u53CC\u751F\u5357\u955C",0]],[[-3.85,-2.45,1.08,"slam","\u897F\u73AF"],[.1,3.55,1.08,"slam","\u5357\u73AF"],[3.85,-2.45,1.08,"slam","\u4E1C\u73AF"]],[[-4.8,-3.1,2,"echo","\u6F6E\u6C50\u4E4B\u773C",1],[.35,2.2,5.5,"e","\u9CB8\u80CC",0],[4.9,-1.5,8.6,"e","\u9CB8\u6B4C\u4E4B\u95E8",1]]],Kl=(r,e)=>ru(r.x-e.x,r.z-e.z);function ga(r,e,t=0){let n=Mn(r,e);return(r===1?_v:yv)[e].map(([i,s,a,o,l,c],h)=>{if(r===2&&e===1){let u=t*.82+h*ma;i=4.28*Is(u),s=4.28*rn(u)}return r===1&&e===3&&h===1&&(i=2.8+1.96*Is(t*1.17),s=1.35+1.96*rn(t*1.17)),r===2&&e===4&&h===1&&(i+=1.15*rn(.7*t)),{x:i+n.x,y:a+n.y,z:s+n.z,act:o,name:l,phase:c,j:h,r:r===1&&e===2?1.75:r===2&&e===4?1.88:1.6}})}function Zr(r,e,t=0){let n=Mn(r,e);return(r===1?[[[-1,3,.8,1.1],[3,4,1.2,1.1],[-.4,-5.65,1,1.3]],[[-1.65,-2.12,1.48,1.15],[0,0,1.65,1.55],[1.7,2,1.86,1.36]],[[-5.22,-2,.12,1.15],[5.18,-1,.23,1.26]],[[-.65,-2.6,2.32+1.48*rn(t*1.03),1.52],[2.8,1.35,4.25,2.76]],[[-.75,4.17,2.35,1.33],[2.55,3.4,3.07,1.42],[4.15,.72,3.42,1.37],[1.85,-4.67,4.93,1.38]]]:[[[-.82,-.6,2.69,1.45,1],[3,1.8,4.22,1.22,0]],[[-4.28,0,1.16,1.98],[4.28,0,1.16,1.98]],[[3.52,4,1.75,1.6],[3.52,-4,2.96,1.6],[0,0,.5,2.08]],[[0,-.36,.23,1.62]],[[-2.45,.08,3.56,1.34,0],[2.64,-.36,6.84,1.28,1]]])[e].map(([s,a,o,l,c],h)=>({x:s+n.x,y:o+n.y,z:a+n.z,r:l,j:h,phase:c}))}var Np=(r,e,t,n)=>n[e]||t[e]>0,Up=r=>Math.sin(r*2.12);function Io(r,e){let t=Mn(r,e);return[[-5.2,4.3],[5.3,-3.85],[-5.1,-4.18]].map(([n,i],s)=>{if(s===2&&e<4){let a=wn(r,e,Ci(r,e)?.6:.55);return Ci(r,e)||(a.z+=Kr(r,e)?1.35:r===1?e%2?-1.6:1.6:0),a}return{x:t.x+n,z:t.z+i,y:t.y+(yn(r,e,n,i)||0)}})}var $l=class{constructor(e,t={},n=()=>{}){this.level=e,this.emit=n,this.flags=Jl[e].map((i,s)=>!!t.flags?.[s]),this.collected=new Set(t.collected||[]),this.i=Mt(t.i|0,0,4),this.phase=t.phase===1?1:0,this.parts=Jl[e].map((i,s)=>this.flags[s]?ga(e,s).length:Mt(t.parts?.[s]|0,0,ga(e,s).length-1)),this.found=!!t.found,this.pearl=!!t.pearl,this.pole=0,this.cells=[0,1].map(i=>Mt(+t.cells?.[i]||0,0,1)),e===1&&!this.flags[2]&&(this.parts[2]=0),this.dials=t.dials==null?2:t.dials&7,this.clock=this.env=this.stepTime=this.fold=0,this.side=!1,this.reset()}save(){return{cells:this.cells,found:this.found,pearl:this.pearl,flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase,dials:this.dials}}reset(){let e=this.base;Object.assign(this,{...e,x:e.x-6.1,speed:0,vy:0,air:0,dir:[1,0],ground:!0,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:!1,impact:0,hit:0,echo:null,magnet:0,wet:!1,locked:null,pulse:0,grace:.12,standing:null}),this.y=e.y+yn(this.level,this.i,-6.1,0),this.resume()}resume(){this.echo=null,this.parts[this.i]&&!this.flags[this.i]&&this.items[0].act==="echo"&&(this.echo=this.items[0])}get base(){return Mn(this.level,this.i)}get items(){return ga(this.level,this.i,this.env)}get hanging(){return this.rail&&Kr(this.level,this.rail.i)}get task(){return this.flags[this.i]?null:this.items[this.parts[this.i]]}get location(){return Jl[this.level][this.i]}get canFold(){return this.wet||this.hanging||!this.magnet}get lens(){return this.level===2&&this.i===2&&!!this.echo}get reflected(){if(this.locked&&this.freeze)return this.locked;let e=this.base;return{x:2*e.x-this.x,y:this.y,z:2*e.z-this.z}}get puzzle(){return this.level===2&&this.i===3&&!this.flags[3]}get sync(){return Yr(Up(this.env))<.36}get nearby(){return this.items.find(e=>this.near(e,e.act==="freeze"?1.39:1.66))}get terrain(){if(this.wet)return null;if(this.rail)return{h:this.y};let e=null,t=this.level,n=(i,s,a,o)=>{Kl(this,i)<=s&&this.y>=i.y-.23&&(!e||i.y>e.h)&&(e={h:i.y,i:a,key:o})};for(let i=Math.max(0,this.i-1);i<=Math.min(4,this.i+1);i++){if(i>this.i&&!this.flags[this.i])continue;let s=Mn(t,i),a=this.x-s.x,o=this.z-s.z;if(Yr(a)<12){let l=yn(t,i,a,o);if(l!=null&&this.y>=s.y+l-.23&&(!e||s.y+l>e.h)&&(e={h:s.y+l,i}),Np(t,i,this.parts,this.flags)||!(t===1&&(i===1||i===3||i===4)||t===2&&(i===2||i===4)))for(let h of Zr(t,i,this.env))(h.phase==null||h.phase===this.phase||this.flags[i])&&n(h,h.r,i,"s"+h.j);for(let h of ga(t,i,this.env))h.act==="freeze"||t===1&&i===2&&h.j!==0&&!this.flags[i]||t===2&&(i===0||i===4)&&h.phase!==this.phase&&!this.flags[i]||n(h,h.r,i,"p"+h.j)}if(Ci(t,i)&&this.flags[i])for(let l of Co(i))this.phase===l.phase&&this.y>=l.y-.23&&n(l,1.94,this.i)}return e}near(e,t=1.61){return!!e&&Kl(this,e)<t&&Yr(this.y-e.y)<.85}get action(){if(!this.ground||this.rail)return null;if(this.task&&(this.near(this.task)||this.nearby))return{kind:"task"};for(let e of[1,-1]){let t=this.i-(e<0?1:0);if(!(t<0||t>3||!this.flags[t]||Ci(this.level,t))&&this.near(wn(this.level,t,e>0?0:1),1.78))return{kind:"ride",d:e,i:t}}return null}get objective(){if(this.wet){let n=iu(this),i=this.base;return{...n,x:n.x+i.x,y:n.y+i.y+fa,z:n.z+i.z}}if(this.rail)return null;let e=this.i;if(this.puzzle)return{...this.base,name:"\u4E09\u73AF\u540C\u4EAE"};if(this.lens&&this.parts[2]===2&&!(this.locked&&this.freeze))return this.items[1];if(this.task)return!this.i&&this.level===1?{...this.base,name:"\u6295\u9012\u5BC6\u7801"}:this.i===1&&this.level===2?{...Zr(2,1)[this.parts[1]],name:this.task.name}:this.task;if(Ci(this.level,e)){let n=Co(e).find(i=>i.x>this.x+1.4);return n?{...n,name:n.phase?"\u91D1\u8272\u661F\u9636":"\u84DD\u8272\u661F\u9636"}:{...wn(this.level,e,1),name:"\u5BF9\u5CB8"}}if(e<4)return{...wn(this.level,e,0),name:Kr(this.level,e)?"\u60AC\u94FE":this.level===1?"\u96EA\u6A47":"\u661F\u8F68"};let t=Io(this.level,e).find((n,i)=>!this.collected.has(e*3+i));return t?{...t,name:"\u5149\u7075"}:null}get hint(){if(this.wet)return nu(this);let e=this.task,t=this.action,n=this.parts[this.i];if(this.rail){let i=this.rail,s=i.checks[i.next];return this.hanging&&s?"\u6362\u5230"+(s.side?"\u7EA2":"\u84DD")+"\u94FE \xB7 \u5207\u6210\u5F02\u8272\u6781 \xB7 "+(Yr(s.t-i.t)<.135?"\u73B0\u5728\u8DF3\u8DC3\uFF01":"\u63A5\u8FD1\u65F6\u8DF3\u8DC3"):this.hanging?"\u60AC\u94FE\u5DF2\u63A5\u901A \xB7 \u51C6\u5907\u9760\u5CB8":s?s.type==="lane"?"\u524D\u65B9\u6728\u6805 \xB7 \u9760"+(s.side*i.d>0?"\u53F3":"\u5DE6")+"\u8D70":s.type==="jump"?"\u6A2A\u6746 \xB7 \u9760\u8FD1\u65F6\u8DF3\u8DC3":"\u7A7F\u8FC7\u661F\u95E8\u524D\u5207\u6210"+(s.side?"\u91D1\u6708":"\u84DD\u6708"):"\u524D\u65B9\u9760\u5CB8 \xB7 \u51B2\u523A\u52A0\u901F"}return t?.kind==="ride"&&(!e||t.d>0)?"\u6309\u4E92\u52A8"+(Kr(this.level,t.i)?"\u6302\u4E0A\u60AC\u94FE":this.level===1?"\u4E58\u96EA\u6A47":"\u4E58\u661F\u8F68")+(t.d>0?"\u51FA\u53D1":"\u8FD4\u56DE"):this.level===1&&this.i===2&&this.flags[2]&&this.near(this.items[0])?"\u4ECE\u8FD9\u91CC\u518D\u6B21\u4E0B\u7838\uFF0C\u53EF\u4EE5\u8FD4\u56DE\u51B0\u4E0B\u5BFB\u5B9D":e?this.level===1?["\u90AE\u6233\u987A\u5E8F\uFF1A\u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488 \xB7 "+n+"/3",n?this.near(e)?this.sync?"\u949F\u9524\u5C45\u4E2D\uFF01\u73B0\u5728\u6309\u4E92\u52A8":"\u7B49\u6446\u9524\u5212\u8FC7\u4E2D\u5FC3 \xB7 \u53EF\u7528\u5B9A\u65F6":"\u8E0F\u4E0A\u4EAE\u8D77\u7684\u6728\u6865\uFF0C\u53BB\u4E1C\u949F\u53F0":"\u8DF3\u4E0A\u897F\u949F\u53F0\uFF0C\u7559\u4E2A\u96EA\u4EBA\u538B\u4F4F\u7EF3\u7D22","\u8DF3\u5230\u84DD\u51B0\u4E0A\u65B9\uFF0C\u7A7A\u4E2D\u4E0B\u7838\u6F5C\u5165\u6C34\u5E95",n?this.freeze?"\u8DF3\u4E0A\u9AD8\u53F0\uFF0C\u9760\u8FD1\u98DE\u661F\u4E92\u52A8":"\u4E58\u5347\u964D\u53F0\u4E0A\u5C71\uFF0C\u5B9A\u4F4F\u98DE\u661F\u518D\u4E92\u52A8":"\u767B\u4E0A\u5DE6\u4FA7\u7EDE\u76D8\uFF0C\u4E92\u52A8\u542F\u52A8\u5347\u964D\u53F0",n?n===1?"\u6CBF\u6811\u65C1\u4EAE\u8D77\u7684\u6728\u53F0\u5411\u4E0A\uFF0C\u70B9\u4EAE\u6811\u706F":"\u4ECE\u6811\u706F\u540E\u65B9\u7ED5\u5230\u9876\u5C42\uFF0C\u6302\u4E0A\u661F\u661F":"\u7559\u5F71\u538B\u4F4F\u6811\u6839\u7684\u96EA\u82B1\u7EB9\u7AE0"][this.i]:["\u540C\u8272\u5E73\u53F0\u624D\u80FD\u843D\u811A \xB7 "+e.name+" \xB7 "+(e.phase?"\u91D1\u6708":"\u84DD\u6708"),(n?"\u91D1\u661F\u5165\u4E1C\u73AF":"\u84DD\u661F\u5165\u897F\u73AF")+"\u65F6\u5B9A\u4F4F\uFF0C\u518D\u540C\u8272\u4E92\u52A8",n?n===1?"\u767B\u5317\u955C\uFF0C\u5207\u91D1\u6708\u4E0E\u5BF9\u5CB8\u955C\u50CF\u5171\u9E23":this.locked&&this.freeze?"\u8D76\u5230\u5357\u955C\uFF0C\u5207\u84DD\u6708\u4E92\u52A8 \xB7 "+this.freeze.toFixed(1)+" \u79D2":this.freezeCD?"\u56DE\u5317\u955C\uFF0C\u7B49\u5B9A\u65F6\u6062\u590D":"\u7AD9\u56DE\u5317\u955C\uFF0C\u6309\u5B9A\u65F6\u9501\u4F4F\u5BF9\u5CB8\u7684\u5F71\u5B50":"\u5728\u897F\u5CB8\u955C\u5FC3\u7559\u5F71\uFF0C\u5524\u9192\u955C\u50CF","\u4E0B\u7838\u4F1A\u7FFB\u8F6C\u76F8\u90BB\u73AF \xB7 "+[1,2,4].map(i=>this.dials&i?"\u25C6":"\u25C7").join("  ")+" \xB7 \u5168\u4EAE\u89E3\u9501",n?n===1?"\u5207\u84DD\u6708\uFF0C\u501F\u4E0A\u5347\u6C14\u6D41\u8DF3\u4E0A\u9CB8\u80CC\u4E92\u52A8":"\u5411\u661F\u95E8\u8DF3\uFF0C\u843D\u5730\u524D\u5207\u91D1\u6708\u5E76\u4E92\u52A8":"\u5207\u91D1\u6708\uFF0C\u8DF3\u4E0A\u6F6E\u6C50\u4E4B\u773C\u7559\u5F71"][this.i]:this.i===4?"\u70B9\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\uFF0C\u6216\u5BFB\u627E\u5149\u7075":Ci(this.level,this.i)?"\u770B\u661F\u9636\u7684\u989C\u8272\uFF0C\u843D\u5730\u524D\u5207\u6362\u6708\u76F8":"\u53BB\u524D\u65B9\u91D1\u73AF\uFF0C\u6309\u4E92\u52A8\u51FA\u53D1"}fail(e){return this.emit("tip",e),!1}solve(e){let t=this.i,n=this.level,i=this.parts[t],s=this.task,a=this.nearby;if(!s&&this.ground&&n===1&&t===2&&e==="slam"&&this.near(this.items[0]))return Pp(this),!0;if(!s||!this.ground)return!1;if(this.puzzle&&a&&e==="slam"){if(this.dials^=[3,7,6][a.j],this.impact=.38,this.emit("tone",a.j),this.dials!==7)return this.emit("camp"),this.emit("tip","\u76F8\u90BB\u7684\u661F\u73AF\u4E5F\u53CD\u8F6C\u4E86"),!0}else{if(!this.near(s))return n===1&&t===0&&a&&e==="e"?this.fail("\u90AE\u6233\u4E0D\u7B26 \xB7 \u65E5\u5149\u3001\u7089\u706B\u3001\u677E\u9488\u5206\u522B\u5BF9\u5E94\u54EA\u79CD\u989C\u8272\uFF1F"):!1;if(s.phase!==void 0&&this.phase!==s.phase)return this.fail("\u5207\u6362\u5230"+(s.phase?"\u91D1\u6708":"\u84DD\u6708"));if(s.act==="freeze"){if(!this.freeze)return this.fail("\u5148\u6309\u5B9A\u65F6");if(n===2&&Kl(s,Zr(n,t)[i])>1.66)return this.fail("\u5F57\u661F\u6CA1\u6709\u5BF9\u51C6\u661F\u73AF\uFF0C\u518D\u8BD5\u4E00\u6B21")}if(e!==(s.act==="freeze"?"e":s.act))return this.fail(this.hint);if(n===1&&t===1&&i&&!this.sync)return this.fail("\u6CA1\u5BF9\u4E0A\u949F\u6446\uFF0C\u7B49\u5B83\u56DE\u5230\u4E2D\u95F4");if(n===2&&t===2&&i&&(!this.lens||!this.near(s,1.32)||Kl(this.reflected,Zr(n,t)[0])>1.32||i===2&&!(this.locked&&this.freeze)))return this.fail("\u79FB\u52A8\u5230\u955C\u53F0\u4E2D\u592E\uFF0C\u8BA9\u5BF9\u5CB8\u7684\u5F71\u5B50\u4E5F\u7AD9\u7A33");if(n===1&&t===2)return Pp(this),!0;s.act==="echo"&&(this.echo={...s})}return this.parts[t]=this.puzzle?3:i+1,this.impact=.34,this.parts[t]===this.items.length?(this.flags[t]=!0,this.echo=null,this.emit(t===4?"final":"seal",t)):(this.emit("tone",s.j),this.emit("tip",s.act==="echo"?"\u7559\u5F71\u5DF2\u5C31\u4F4D":s.name+"\u5DF2\u542F\u52A8"),this.emit("camp")),!0}press(e){if(this.wet&&e!=="dash"&&e!=="freeze")return f0(this,e);if(this.hanging){let t=this.rail,n=t.checks[t.next];return e==="shift"?(this.pole=1-this.pole,!0):e==="jump"&&n?Yr(n.t-t.t)>.135?this.fail("\u7B49\u4E24\u6761\u94FE\u9760\u8FD1\uFF0C\u518D\u8DF3\u8DC3"):this.pole===n.side?this.fail("\u540C\u8272\u4F1A\u5F39\u5F00\uFF0C\u5148\u5207\u6362\u5230\u5F02\u8272\u78C1\u6781"):(t.jump=1,t.next++,this.emit("jump"),!0):!1}if(this.rail){if(e==="dash")return this.rail.boost=.6,this.emit("boost"),!0;if(e==="jump"&&!this.rail.jump)return this.rail.jump=1,this.emit("jump"),!0;if(e!=="shift"||this.level!==2)return!1}if(e==="shift"){if(this.level===2)this.phase=1-this.phase,this.emit("tip",this.phase?"\u91D1\u6708":"\u84DD\u6708");else if(!this.magnet)this.magnet=3,this.emit("tip","\u94C3\u58F0\u5438\u5F15\u9644\u8FD1\u7684\u5149\u7075");else return!1;return this.emit("shift",!1),!0}if(e==="jump"&&(this.ground||this.grace>0||this.air<2))return this.air=this.ground||this.grace>0?1:this.air+1,this.grace=0,this.ground=!1,this.slam=!1,this.standing=null,this.vy=this.level===2&&this.i===4&&this.echo&&Yr(this.x-this.base.x+2.45)<1.5?11.4:8.4,this.emit("jump"),!0;if(e==="dash"&&!this.cool)return this.cool=.86,this.dash=.19,this.emit("boost"),!0;if(e==="slam"&&!this.ground)return this.vy=-17,this.slam=!0,!0;if(e==="freeze"&&!this.freezeCD){if(this.locked=null,this.lens&&this.parts[2]===2){if(!this.near(this.items[1],1.32))return this.fail("\u5148\u7AD9\u5230\u5317\u955C\u4E2D\u5FC3\uFF0C\u518D\u5B9A\u4F4F\u5F71\u5B50");this.locked=this.reflected}return this.freeze=this.locked?6:4,this.freezeCD=this.freeze+1.5,this.emit("tone",2),!0}if(e==="echo"||e==="e"){let t=this.action;if(e==="e"&&t?.kind==="ride"){let n=Dp(this.level,t.i);return t.d<0&&n.reverse(),this.rail={...t,t:t.d>0?0:1,lane:0,jump:0,boost:0,next:0,checks:n},this.hanging&&(this.pole=1,n[0].side=1,n[1].side=0),this.ground=!1,this.dash=0,this.emit("grind"),!0}return t?.kind==="task"?this.solve(e):this.fail(this.hint)}return!1}tick(e,t=0,n=0){for(;e>1e-7;){let i=Math.min(.011111111111111112,e);this.step(i,t,n),e-=i}}ride(e,t){let n=this.rail;n.t=Mt(n.t+e*n.d*(n.boost?.29:.163),0,1),n.boost=Math.max(0,n.boost-e),this.hanging||(n.lane=Mt(n.lane+t*e*n.d*4.6,-2,2)),n.jump=Math.max(0,n.jump-e*1.08);let i=n.checks[n.next];i&&(n.t-i.t)*n.d>=0&&(this.hanging?n.t=i.t-n.d*.015:(i.type==="jump"?rn(ma*n.jump)<.38:i.type==="phase"?i.side!==this.phase:n.lane*i.side<.48)?(n.t=Mt(i.t-n.d*.235,.02,.98),n.boost=0,n.jump=0,this.hit=.45,this.emit("tip",i.type==="lane"?"\u79FB\u5230\u706F\u7B3C\u4E00\u4FA7\u518D\u8FC7\u6805\u680F":i.type==="jump"?"\u79BB\u6A2A\u6746\u4E00\u8F86\u96EA\u6A47\u65F6\u8D77\u8DF3":"\u7A7F\u95E8\u524D\u5207\u6362\u6708\u76F8")):(n.next++,this.emit("tone",n.next)));let s=wn(this.level,n.i,n.t),a=wn(this.level,n.i,n.t+.005*n.d);if(this.hanging){let l=n.next===1?1:-1;n.lane+=(l*1.35-n.lane)*(1-Math.exp(-e*7))}Object.assign(this,s),this.z+=n.lane*rn(ma*n.t),this.y+=1.95*rn(ma*n.jump);let o=Math.atan2(a.z-s.z,a.x-s.x);this.dir=[Is(o),rn(o)],this.yaw+=Math.atan2(rn(o-this.yaw),Is(o-this.yaw))*(1-Math.exp(-e*6)),(n.t===0||n.t===1)&&(this.i=n.i+n.t,this.rail=null,this.ground=!0,this.yaw=n.d===1?0:ma,this.vy=0,this.speed=0,this.y=this.base.y+yn(this.level,this.i,this.x-this.base.x,0),this.resume(),this.emit("land"),this.emit("arrive",this.i))}step(e,t,n){this.clock+=e;for(let s of["freeze","freezeCD","dash","cool","impact","pulse","hit","magnet","grace"])this[s]=Math.max(0,this[s]-e);let i=this.env;if(this.freeze||(this.env+=e),this.wet)return m0(this,e,t,n);if(this.rail)this.ride(e,t);else{this.ground&&this.standing==="s0"&&this.level===1&&this.i===3&&(this.y+=1.48*(rn(this.env*1.03)-rn(i*1.03))),this.ground&&this.standing==="p1"&&this.level===2&&this.i===4&&(this.x+=1.15*(rn(this.env*.7)-rn(i*.7)));let s=Math.max(1,ru(t,n)),a=this.yaw,o=(-n*Is(a)-t*rn(a))/s,l=(t*Is(a)-n*rn(a))/s;this.speed=ru(o,l),this.speed>.025&&!this.dash&&(this.dir=[o/this.speed,l/this.speed]),this.dash&&([o,l]=this.dir),this.x+=o*e*(this.dash?15:5.6),this.z+=l*e*(this.dash?15:5.6);let c=this.terrain,h=this.ground;if(this.vy-=e*(this.level===2?10:22),this.y+=this.vy*e,this.ground=!1,c&&this.vy<=0&&this.y<=c.h+(h?.14:0)&&this.y>c.h-.48&&(this.ground=!0,this.air=0,this.y=c.h,this.vy=0,this.grace=.11,this.standing=c.key,c.i!==this.i&&(this.i=c.i,this.resume(),this.emit("arrive",c.i)),h||(this.emit(this.slam?"crash":"land"),this.slam&&this.solve("slam"),this.slam=!1),this.speed&&(this.stepTime-=e)<=0&&(this.emit("step"),this.stepTime=.3)),this.wet)return;if(this.y<this.base.y-5){this.reset(),this.hit=.36,this.emit("tip","\u56DE\u5230\u4E86"+this.location);return}}for(let s of[this.i,this.i-1])s>=0&&Io(this.level,s).forEach((a,o)=>{let l=s*3+o;!this.collected.has(l)&&Kl(this,a)<(this.magnet?4.5:1.25)&&Yr(a.y-this.y)<2.25&&(this.collected.add(l),this.emit("light"))})}};function g0(r,e,t){return r.wet||r.hanging?e==="shift"?r.pole?"\u7EA2\u6781":"\u84DD\u6781":r.hanging?e==="jump"?"\u6362\u94FE":t:{jump:"\u4E0A\u6D6E",slam:"\u4E0B\u6F5C",echo:"\u5BFB\u5B9D",e:r.cells.every(n=>n===1)?"\u4E92\u52A8":r.found?"\u78C1\u529B":"\u5F00\u7BB1"}[e]||t:e==="e"&&r.action?.kind==="ride"&&Kr(r.level,r.action.i)?"\u60AC\u94FE":t}function x0(r){let e=r.level,t=r.i,n=r.base,i="#00bdda",s="#ffae38",a="#fff3cc",o="#112c43",l="#20465b",c='<svg style="font-size:1.18px;height:min(37vh,245px)" class="chart" viewBox="-19 -12.5 38 25">';function h(_,g,v,M,b=a){c+='<circle cx="'+_+'" cy="'+g+'" r="'+v+'" fill="'+M+'" stroke="'+b+'" stroke-width=".116"/>'}function u(_,g,v,M=a){c+='<text y="'+g+'" x="'+_+'" fill="'+M+'">'+v+"</text>"}function d(_,g,v,M,b){c+='<path d="M'+_+" "+g+" L"+v+" "+M+'" stroke="'+b+'" fill="none" stroke-width=".3"/>'}let p=r.wet,m=p?Ro(r):{x:r.x-n.x,z:r.z-n.z};if(p){c+='<rect x="-12" y="-10" width="24" height="20" rx="4" fill="'+l+'"/>';for(let[_,g]of Zl.entries())d(g.x,g.z,g.end,g.z,a),h(g.end,g.z,.93,r.cells[_]===1?s:o),h(g.x+(g.end-g.x)*r.cells[_],g.z,.54,_?"#ff5265":i),u((g.x+g.end)/2,g.z-1.56,g.name+" \xB7 \u9AD8 "+g.y);for(let _ of[Gn,fr])h(_.x,_.z,.63,s),u(_.x,_.z+1.96,_.name);u(-6,8,"\u73CA\u745A\u7901"),u(0,11.6,"\u5F53\u524D\u9AD8\u5EA6 "+m.y.toFixed(1)+"\u3000\xB7\u3000\u540C\u8272\u63A8\uFF0C\u5F02\u8272\u62C9",o)}else if(r.rail||Math.abs(m.x)>10){let _=r.rail?.i??(r.x<n.x?t-1:t);_=Math.max(0,Math.min(3,_));let g=wn(e,_,0),v;for(let b=0;b<=50;b++){let E=wn(e,_,b/50),R=[(E.x-g.x)*1.26-13.2,(E.z-g.z)*.86+(_%2?-4:4)];v&&d(...v,...R,l),v=R}let M=Ci(e,_)?Co(_):r.rail?.checks?.map(b=>({...wn(e,_,b.t),phase:b.side,name:{lane:b.side*r.rail.d>0?"\u53F3":"\u5DE6",jump:"\u8DF3",phase:b.side?"\u91D1":"\u84DD",chain:b.side?"\u7EA2\u94FE":"\u84DD\u94FE"}[b.type]}))||[];for(let b of M){let E=(b.x-g.x)*1.26-13.2,R=(b.z-g.z)*.86+(_%2?-4:4);h(E,R,1.27,b.phase?s:i),u(E,R+.4,b.name||(b.phase?"\u91D1":"\u84DD"),l)}m.x=(r.x-g.x)*1.26-13.2,m.z=(r.z-g.z)*.86+(_%2?-4:4)}else{let _=Array.from({length:96},(v,M)=>{let b=M*Math.PI/48,E=ec(e,t,b);return E*Math.cos(b)+","+E*Math.sin(b)});c+='<polygon points="'+_.join(" ")+'" fill="'+l+'"/>';let g=Ql(e,t);g&&(c+='<rect x="'+-g+'" y="-10" width="'+g*2+'" height="20" rx="1" fill="#71b9bc" opacity=".65"/>');for(let v of Zr(e,t,r.env))h(v.x-n.x,v.z-n.z,v.r*.82,o,v.phase==null?a:v.phase?s:i);for(let v of r.items){if(e===1&&t===2&&v.j&&!r.flags[t])continue;let M=v.x-n.x,b=v.z-n.z;h(M,b,1.18,v.phase==null?o:v.phase?s:i),u(M,b+.38,v.name.replace("\u5305\u88F9","").replace("\u53CC\u751F",""),v.phase==null?a:o)}for(let[v,M]of Io(e,t).entries())!r.collected.has(t*3+v)&&Math.abs(M.x-n.x)<11&&h(M.x-n.x,M.z-n.z,.25,s);t<4&&u(13,0,"\u5F80\u4E0B\u4E00\u7AD9 \u2192",o)}return h(m.x,m.z,.52,"#ea483d"),d(m.x,m.z,m.x+1.33*Math.cos(r.yaw),m.z+1.33*Math.sin(r.yaw),"#ea483d"),c+'</svg><div class="legend">\u7EA2\u70B9\u662F\u4F60\uFF0C\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3000\xB7\u3000'+r.hint+"</div>"}function Op(r,e=.007){return r*e}function v0(r,e,t,n,i){return(-Math.PI/2+t-r-e+n*1.07)*(1-i)}function Fp(r){let e=[r.x,r.z],t=!1,n=!1,i=!1;return{turn(s,a){Math.hypot(s,a)>.085&&(n=!0)},jump(){i=!0},prompt(s){let a=(o,l,c)=>({step:o,key:l,text:c});return r.flags[0]?r.i!==0&&!r.side&&!r.turn?null:r.turn?a(6,"","\u7B49\u4E24\u5CB8\u91CD\u5408\uFF0C\u91D1\u6865\u5C31\u4F1A\u51FA\u73B0"):r.side?a(7,"joystick",s?"\u5411\u53F3\u63A8\u6447\u6746\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F":"\u6309\u4F4F D\uFF0C\u8FC7\u91D1\u6865\u5230\u98CE\u8F66\u539F"):r.canFold?a(6,"shift",s?"\u70B9\u300C\u6298\u53E0\u300D\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765":"\u6309 Shift\uFF0C\u8BA9\u4E24\u5CB8\u8FDE\u8D77\u6765"):a(6,"joystick","\u56DE\u5230\u62F1\u95E8\u65C1\u7684\u6728\u8DEF\u4E0A\uFF0C\u518D\u6298\u53E0\u4E16\u754C"):r.i!==0||r.climbing||r.swing||r.rail||r.terrain?.kind==="ridge"?a(4,"",r.hint):(Math.hypot(r.x-e[0],r.z-e[1])>.85&&(t=!0),t?n?i?r.action?.kind==="seal"?a(5,"e",s?"\u70B9\u300C\u4E92\u52A8\u300D\uFF0C\u5524\u9192\u62F1\u95E8":"\u6309 E\uFF0C\u5524\u9192\u62F1\u95E8"):a(4,"joystick",Math.abs(r.yaw)>.45?"\u53CC\u51FB\u753B\u9762\u56DE\u6B63\uFF0C\u6CBF\u6728\u8DEF\u9760\u8FD1\u62F1\u95E8":"\u6CBF\u6728\u8DEF\u9760\u8FD1\u53D1\u5149\u7684\u62F1\u95E8"):a(3,"jump",s?"\u70B9\u300C\u8DF3\u8DC3\u300D\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21":"\u6309\u7A7A\u683C\u8DF3\u8DC3\uFF0C\u5728\u7A7A\u4E2D\u8FD8\u80FD\u518D\u8DF3\u4E00\u6B21"):a(2,"look",s?"\u5728\u753B\u9762\u7A7A\u767D\u5904\u6ED1\u52A8\uFF0C\u770B\u770B\u56DB\u5468":"\u5728\u753B\u9762\u7A7A\u767D\u5904\u62D6\u52A8\uFF0C\u770B\u770B\u56DB\u5468"):a(1,"joystick",s?"\u5411\u4E0A\u63A8\u5DE6\u4FA7\u6447\u6746\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65":"\u6309\u4F4F W\uFF0C\u6CBF\u6728\u8DEF\u8D70\u51E0\u6B65"))}}}var su="sc.foldfall.wildwood.2";function _0(r){let e=l=>l?su+".chapter"+(l+1):su,t=l=>{try{return JSON.parse(r.getItem(l))||{}}catch{return{}}},n=[0,1,2].map(l=>t(e(l))),i=t(su+".journey"),s=i.active||0,a=Math.max(i.unlocked||0,n[1].flags?.[4]?2:n[0].flags?.[4]?1:0);s>a&&(s=0);function o(l,c){try{return r.setItem(l,JSON.stringify(c)),!0}catch{return!1}}return{get active(){return s},get unlocked(){return a},get next(){return s<2&&n[s].flags?.[4]?s+1:s},load(l=s){return n[l]},save(l,c){return s=l,n[l]=c,c.flags[4]&&(a=Math.max(a,Math.min(2,l+1))),o(e(l),c)&&o(su+".journey",{active:s,unlocked:a})}}}function Mv(r,e){let t=Math.round(r),n=Math.round(e);return t>0&&n>0?{width:Math.max(t,n),height:Math.min(t,n),turned:n>t}:null}function y0(r,e){let t,n,i=window.visualViewport;function s(){let o=window.innerWidth||document.documentElement.clientWidth,l=window.innerHeight||document.documentElement.clientHeight,c=i&&i.width>0&&i.height>0&&Math.abs(i.width-o)<2&&Math.abs(i.scale-1)<.01,h=Mv(o,c?Math.min(l,i.height):l);if(!h||t&&h.width===t.width&&h.height===t.height&&h.turned===t.turned)return;let u=!t||h.width!==t.width||h.height!==t.height;t=h,r.style.setProperty("--stage-width",h.width+"px"),r.style.setProperty("--stage-height",h.height+"px"),r.classList.toggle("turned",h.turned),e(u)}function a(){s(),clearTimeout(n),n=setTimeout(s,350)}for(let o of["resize","orientationchange","pageshow","focus"])window.addEventListener(o,a);return i?.addEventListener("resize",a),document.addEventListener("visibilitychange",()=>{document.hidden||a()}),window.ResizeObserver&&new ResizeObserver(a).observe(document.documentElement),s(),{turned:()=>!!t?.turned,point:o=>t?.turned?[o.clientY,t.height-o.clientX]:[o.clientX,o.clientY]}}var{PI:$t,cos:fn,sin:mn,abs:vb,max:_b}=Math,M0=$t*2,mi=541755,tc=1208933,sn=12654903,gr=7411505,va=1713208,zi=16772030,_a=16758098,mr=16769697,Qn=13932614,Jr=14939647,Bp=5711927,zp=11296312,bv=["Toys","Gingerbread","Tick Tock","North Post","Star Light","Atlas"],Sv=[gr,mi,1261671,tc,9181233,8538414],kp;function b0(r){let{texture:e}=r,t=(u,d)=>{let p=e(8,8,(_,g,v)=>{_.fillStyle=d,_.fillRect(0,0,g,v)});p.ready=!1;let m=_=>new fo().load("./assets/"+_+"/"+u+".webp",g=>{p.dispose(),p.image=g,p.needsUpdate=p.ready=!0},void 0,()=>{_==="lite"&&m("noel")});return m(r.lite?"lite":"noel"),p},n=t("valley","#183365"),i=t("shops","#ab6342");n.wrapS=er;let s=r.lite?512:1024,a=e(s,s,()=>{}),o=new Image;!kp&&window.FontFace&&(kp=new FontFace("NoelDisplay","url(./assets/noel/mountains-of-christmas-latin-700-normal.woff2)").load().then(u=>document.fonts.add(u)).catch(()=>null));let l=()=>{let u=a.image.getContext("2d");u.setTransform(s/1024,0,0,s/1024,0,0),u.clearRect(0,0,1024,1024),o.naturalWidth&&u.drawImage(o,0,0,1024,768),u.textAlign="center",u.textBaseline="middle";for(let d=0;d<6;d++){let p=512*(d%2),m=768+Math.floor(d/2)*85;u.fillStyle=d%2?"#0c4234":"#641428",u.fillRect(p,m,512,85),u.strokeStyle="#f7c56a",u.lineWidth=3,u.strokeRect(p+5,m+5,502,75),u.fillStyle="#ffedb6",u.font="bold 59px NoelDisplay,serif",u.fillText(bv[d],p+256,m+45,463)}a.needsUpdate=!0};l(),o.onload=l,o.src="./assets/noel/ornaments.webp",kp?.then(l);let c=new Jt({map:a,alphaTest:.42,side:Pt}),h=new Jt({map:i,side:Pt});return{sky:n,enamel:c,glass:h}}function S0(r,e,t){let{group:n,batch:i,box:s,cyl:a,rock:o,orb:l,beam:c,glow:h,mesh:u,texture:d,metal:p,timber:m,slate:_,rand:g}=r,{dot:v,circle:M,ring:b,lightString:E}=t,R=d(128,128,q=>{let J=q.createRadialGradient(64,64,0,64,64,62);for(let[W,j]of[[0,"#fff6b8"],[.21,"#ffba61ac"],[.54,"#ff932e42"],[1,"#e2531200"]])J.addColorStop(W,j);q.fillStyle=J,q.fillRect(0,0,128,128)}),D=new Jt({map:R,transparent:!0,depthWrite:!1,blending:cr,side:Pt,opacity:.69});r.shared.add(R),r.shared.add(D);function B(q,J,W,j,L,P){let I=new Tt(new Dn(L,P),D);I.position.set(J,W,j),I.rotation.x=-$t/2,q.add(I)}function k(q,J,W,j,L,P,I,f=0,x=0){let S=new Dn,T=S.attributes.uv;for(let y=0;y<4;y++){let w=.006+.988*T.getX(y),A=.006+.988*T.getY(y);f===1?T.setXY(y,(I%3+w)/3,1-(Math.floor(I/3)+1-A)/2):f===2?T.setXY(y,(I%2+w)/2,1-(768+85*(Math.floor(I/2)+1-A))/1024):T.setXY(y,(I%4+w)/4,1-(Math.floor(I/4)+1-A)/4)}u(q,S,16777215,J,W,j,L,P,1,f===1?e.glass:e.enamel).rotation.y=x}function V(q,J,W,j,L){let P=n(q,J,W,j);P.scale.setScalar(L);for(let I of[-1,1])o(P,I*.19,.048,0,.253,.177,.114,sn).rotation.z=I*.32,s(P,I*.126,-.224,0,.128,.488,.047,sn).rotation.z=I*.33;v(P,0,0,.116,.099,_a)}function Q(q,J,W,j,L,P,I=22){for(let f=0;f<=I;f++){let x=f/I,S=P*mn($t*x),T=J+L*(x-.5),y=W-S;o(q,T,y,j,L/I*.92,.135,.186,f%2?mi:tc).rotation.z=-.27*fn(x*$t),v(q,T,y-.034,j+.124,f%4?.05:.088,f%4?mr:sn,f%4!==0)}V(q,J,W-P,j+.12,.93)}function G(q,J,W,j,L,P){let I=n(q,J,W,j);I.rotation.y=g(-.5,.5),I.scale.setScalar(L),s(I,0,.41,0,1,.82,.87,P),s(I,0,.81,0,1.05,.14,.93,P),s(I,0,.46,0,.14,.93,.953,zi),s(I,0,.46,0,1.07,.93,.14,Qn,p),V(I,0,.99,.07,.76)}function O(q,J,W){let j=n(q);j.scale.setScalar(J/8),a(j,0,1.25,0,.18,.29,2.5,Bp,8,m);for(let L=0;L<9;L++){let P=2.32-L*.237,I=1.4+.713*L;a(j,0,I+.46,0,.12,P*.95,1.84,L%2?1397833:801071,11);for(let f=0;f<11;f++){let x=n(j,0,I,0);x.rotation.y=f*M0/11+L*2.4;let S=P*g(.86,1.08);o(x,0,0,S*.64,.34*P,.42,S*.62,f%2?mi:2386005).rotation.x=.44,(f%3||!W)&&(o(x,0,.196,S*.68,.3*P,.29,S*.54,Jr).rotation.x=.42),W&&(v(x,0,-.27,S*1.11,f%3?.087:.153,[sn,_a,zi,5881043][(L+f)%4],f%3!==0),f%3===0&&v(x,0,-.19,S*1.11+.078,.048,zi))}}if(W){for(let P=0;P<160;P++){let I=P*.225,f=2.59-P*.0137;v(j,f*fn(I),1+P*.039,f*mn(I),P%9?.048:.077,P%5?mr:16737608)}let L=n(j,0,8.18,0);L.rotation.y=-$t/2;for(let P=0;P<8;P++){let I=P*$t/4;o(L,.19*fn(I),.19*mn(I),0,P%2?.31:.52,.14,.12,mr,!0).rotation.z=I}}}function re(q,J,W,j,L,P,I=1){let f=n(q,J,W,j);f.rotation.y=L,f.scale.setScalar(I);let x=Sv[P],S=5383989;s(f,0,.06,0,4.48,.39,3.35,5398906,_),s(f,0,2.35,0,4.18,4.36,2.91,x,m);for(let T of[-1,1]){s(f,2.08*T,2.44,1.48,.23,4.63,.32,S,m);for(let y of[.32,3.24,4.5])s(f,2.08*T,y,1.48,.33,.19,.46,Qn,p);k(f,2.11*T,1.81,0,2.81,3.02,P,1,$t/2*T),s(f,1.15*T,5.42,0,3.37,.28,3.91,S,m).rotation.z=-T*.767,s(f,1.15*T,5.62,0,3.54,.23,4.12,Jr).rotation.z=-T*.767;for(let y=0;y<11;y++)v(f,T*y*.224,6.48-.213*y,2.01,.069,y%4?mr:sn),y%2&&a(f,T*y*.224,6.33-.213*y,1.93,.058,.004,g(.17,.48),12577535,5);for(let y of[-1,1])s(f,1.44*T,3.92,1.49,.69,.82,.064,16756044,!0),s(f,1.44*T+y*.21,3.92,1.55,.055,.86,.063,S),s(f,1.44*T,3.92,1.55,.74,.053,.064,S)}for(let T=0;T<11;T++)s(f,0,4.57+T*.178,0,4.18-T*.39,.184,2.91,x,m);k(f,0,1.74,1.51,3.99,3.04,P,1);for(let T of[-1,1])s(f,T*1.97,1.84,1.61,.092,3,.11,Qn,p),s(f,T*1.06,1.84,1.56,.056,2.77,.076,S);k(f,0,3.5,1.71,3.59,.58,P,2);for(let T=-7;T<=7;T++)s(f,T*.296,3.06,1.85,.298,.091,.97,T%2?zi:x).rotation.x=.31,s(f,T*.296,2.845,2.29,.298,.19,.08,T%2?zi:x);Q(f,0,4.56,1.8,4.08,.39,19),a(f,0,5.31,1.48,.72,.72,.19,S,20).rotation.x=$t/2,b(f,0,5.31,1.58,.695,.049,_a,!0),k(f,0,5.31,1.61,1.16,1.16,P),s(f,-1.53,5.75,-.46,.48,1.98,.65,S,m),s(f,-1.53,6.77,-.46,.63,.15,.75,Jr),s(f,0,.32,1.68,4.47,.118,.4,Jr);for(let T of[-1,1])G(f,1.64*T,.31,2.13,.55,T<0?mi:sn)}function K(q,J,W,j,L,P){let I=n(q,J,W,j);I.scale.setScalar(L),I.rotation.y=-$t/2+g(-.55,.55);let f=11955776;l(I,0,.55,0,.42,.49,.42,P),l(I,0,1.12,0,.48,.435,.44,f),l(I,0,1,.37,.235,.148,.148,16762756),v(I,0,1.055,.522,.076,va,!1);for(let x of[-1,1])l(I,x*.334,1.407,0,.164,.16,.107,f),v(I,x*.176,1.154,.399,.056,va,!1),o(I,x*.409,.605,.11,.134,.277,.128,f).rotation.z=x*.63,o(I,x*.216,.18,.235,.213,.19,.274,Bp);a(I,0,.805,0,.427,.43,.14,zi,14),a(I,0,1.59,0,.017,.363,.45,P,12).rotation.z=-.37,v(I,.091,1.81,0,.117,Jr,!1)}function ne(q,J,W){for(let x of[-1,1]){s(J,14,5.44-.35,x*.82,1.44,.43,37,mi,p),s(J,14+x*.84,5.44-.04,0,.14,.14,39,Qn,p);for(let S of[-16,-9,9,16])s(J,14+x*.64,-1,S,.65,14,.85,Bp,m),s(J,14+x*.64,4.87,S,.93,1.56,1.12,sn)}for(let x=-23;x<=23;x++)s(J,14,5.44-.11,x*.8,2.37,.13,.3,zp,m);let P=n(J,14-1.17,5.44-.5,0);P.rotation.y=-$t/2,s(P,0,-.21,0,38,.66,.24,gr,m);for(let x of[-2,-1,0,1,2])Q(P,x*7,0,.2,6.9,.92,22),k(P,7*x,-1.35,.34,1.07,1.07,x%2?6:7);let I=n(q,14,5.44+.01,-2);for(let x=0;x<4;x++){let S=n(I,0,0,-x*3.27);if(s(S,0,.53,0,1.61,.36,3.17,gr),x){s(S,0,1.42,0,1.48,1.56,2.97,x%2?mi:sn),s(S,0,2.27,0,1.77,.23,3.18,Jr);for(let T of[-.94,0,.94])s(S,0,1.57,T,1.55,.67,.69,_a,!0),s(S,0,1.57,T,1.59,.75,.044,zp),v(S,-.78,2.07,T,.074,zi)}else{a(S,0,1.19,.24,.63,.63,2.55,608586,16,p).rotation.x=$t/2;for(let T of[-.37,.5,1.46])a(S,0,1.19,T,.67,.67,.109,Qn,16,p).rotation.x=$t/2;s(S,0,1.61,-1.04,1.49,2,1.18,sn),s(S,0,1.92,-1.04,1.55,.76,.83,mr,!0),s(S,0,2.66,-1.04,1.79,.21,1.49,mi),a(S,0,2.11,.97,.32,.194,1.02,va,10),a(S,0,2.61,.97,.36,.37,.131,Qn,10,p),v(S,0,1.23,1.62,.273,mr)}for(let T of[-1,1])for(let y of[-1,1])a(S,T*.743,.362,y,.376,.376,.193,va,10).rotation.z=$t/2,a(S,T*.84,.362,y,.24,.24,.109,sn,10).rotation.z=$t/2,v(S,T*.9,.362,y,.122,Qn)}i(I),h(I,0,1.2,1.66,3.8);let f=[];for(let x=0;x<(r.lite?4:7);x++){let S=new ys(new kr({map:R,color:12316671,transparent:!0,depthWrite:!1,opacity:.55}));I.add(S),f.push(S)}W.push(x=>{I.position.z=(x.env*3.86+16)%51-20,f.forEach((S,T)=>{let y=(T/f.length+x.env*.49)%1;S.position.set(.2*mn(y*8),2.78+y*3.5,.94-y*6),S.scale.setScalar(.81+y*3.3),S.material.opacity=.84*(1-y)})})}function ee(q,J,W){let j=n(q,12.75,4.08,3.29),L=n(j);j.rotation.y=-1.87;for(let S of[-1,1])c(J,[12.75,4.08,3.29],[14.1,-6,5.87+S*4.4],.32,gr);for(let S of[1.14,1.49,5.28,5.61])b(L,0,0,0,S,.096,S>5?Qn:sn,p);k(L,0,0,.18,2.32,2.32,6);for(let S=0;S<12;S++){let T=S*$t/6;c(L,[0,0,0],[5.4*mn(T),5.4*fn(T),0],.064,zi);for(let y=0;y<8;y++)v(L,5.46*mn(T+y*.06545),5.46*fn(T+y*.06545),.094,.09,y%3?mr:sn)}i(L);let P=n(j);for(let S=0;S<12;S++){let T=S*$t/6,y=n(P,5.4*mn(T),5.4*fn(T),.24);a(y,0,-.48,0,.59,.42,.61,S%2?sn:tc,8),a(y,0,0,0,.4,.4,.6,_a,8,!0),a(y,0,.35,0,.017,.61,.37,Jr,8)}i(P);let I=P.children.map(S=>{let T=S.geometry.attributes.position,y=T.array.slice(),w=new Uint8Array(T.count);for(let A=0;A<T.count;A++)w[A]=(12+Math.round(Math.atan2(y[A*3],y[A*3+1])*6/$t))%12;return T.setUsage(sp),{v:T,home:y,slot:w}}),f=new Float32Array(12),x=new Float32Array(12);W.push(S=>{let T=.14*S.env;if(L.rotation.z=T,!!j.visible){for(let y=0;y<12;y++){let w=y*$t/6;f[y]=5.4*(mn(w-T)-mn(w)),x[y]=5.4*(fn(w-T)-fn(w))}for(let{v:y,home:w,slot:A}of I){for(let C=0;C<y.count;C++)y.setXY(C,w[C*3]+f[A[C]],w[C*3+1]+x[A[C]]);y.needsUpdate=!0}}})}function fe(q,J){O(q,8.98,!0);for(let W=0;W<18;W++){let j=W*M0/18,L=2.67+g(-.22,.32);G(q,L*fn(j),.12,L*mn(j),g(.45,.92),[sn,tc,zp,gr][W%4])}for(let W=0;W<5;W++){let j=W*2.4,L=2.51-W*.36,P=n(q,L*mn(j),1.46+1.37*W,L*fn(j));P.rotation.y=j,k(P,0,0,.22,.72,.72,[8,11,4,6,2][W])}}function he(q,J,W,j,L,P){let I=n(q,J,W,j);I.rotation.y=P,I.scale.setScalar(L),o(I,0,-.14,0,.68,.31,.55,10991305),o(I,0,.04,0,.78,.26,.62,Jr);for(let f=0;f<(r.lite?8:13);f++){let x=f*2.39,S=g(.27,.57),T=g(.18,.38),y=o(I,S*mn(x),.25+T*.47,S*fn(x),.116,T,.19,f%2?mi:2650964);y.rotation.order="YXZ",y.rotation.y=x,y.rotation.x=.9}for(let f=0;f<5;f++){let x=f*2.39;v(I,.39*mn(x),.5+.14*fn(f),.39*fn(x),f%2?.086:.116,f%2?mr:13835313,f%2===1)}if(P%3===0){for(let f=0;f<7;f++){let x=f*.897,S=o(I,mn(x)*.22,.595,fn(x)*.22,.154,.116,.33,f%2?sn:15086401);S.rotation.y=x}v(I,0,.688,0,.1,_a)}}function Ie(q,J,W){let j=n(q);for(let L of[-1,1]){for(let f=0;f<6;f++){let x=-7.35-.43*f,S=(2.32+.34*f+(W===1||W===2||W===3?1.24:0))*L,T=yn(1,W,x,S)??-.06;o(j,x,T-.37,S,.83,.68,.88,6316921,_),o(j,x,T+.08,S,.81,.39,.85,Jr),he(j,x,T+.19,S,g(.72,1.18),f+W)}let P=-8.94,I=(W===1?4.39:W===2?5.01:W===3?3.85:2.83)*L;a(j,P,.96,I,.107,.157,2.61,gr,10);for(let f=0;f<8;f++)a(j,P,.24*f,I,.149,.149,.085,zi,10);a(j,P,2.06,I,.26,.23,.16,Qn,8,p),a(j,P,2.35,I,.204,.22,.48,mr,6,!0),a(j,P,2.71,I,.028,.33,.35,mi,6),v(j,P,2.96,I,.097,Qn),h(q,P,2.33,I,2.43);for(let f=0;f<8;f++){let x=-5.42+.94*f,S=L*(5.98+.24*fn(f)),T=yn(1,W,x,S);T!==null&&he(j,x,T,S,g(.54,.9),f+1)}if(W===0||W===4)for(let f=0;f<5;f++){let x=-7.16+f*.95,S=L*(1.84+.2*mn(f)),T=yn(1,W,x,S);T!==null&&he(j,x,T,S,g(.45,.74),3*f)}for(let f=0;f<4;f++){let x=5.63+f*.62,S=L*(4.82-.43*f),T=yn(1,W,x,S);T!==null&&he(j,x,T,S,.66,f)}}i(j)}function oe(q,J,W,j){Ie(q,J,W);let L=Mn(1,W),P=[[[-1.1,-8.56,.28,3,1.16],[1.8,8.41,-2.86,1,1.14],[7.81,5.9,-2.17,0,.99],[7.91,-5.3,-1.06,4,1]],[[-.33,8.95,-2.8,2,1.14],[-1.64,-8.64,.3,4,1.05],[9,-4.34,-1.28,5,.92]],[[-5.81,-8.97,.18,5,.99],[6.94,6.67,-2.47,1,1.2],[7.12,-6.55,-.97,0,1.15]],[[-2.52,8.44,-3,0,1.12],[1.53,-8.7,-.1,2,1.17],[8.67,6,-2.2,3,.97]],[[.9,8.79,-2.98,4,1.2],[-1.41,-8.72,.33,1,.99],[7.4,6.64,-2.37,5,1.1],[7.39,-6.48,-.9,0,1]]],I=[];for(let[x,S,T,y,w]of P[W]){let A=n(q);re(A,x,.24,S,T,y,w),i(A),I.push({shops:A,x,z:S,r:w});let C=x+mn(T)*w*2.61,H=S+fn(T)*w*2.61,F=yn(1,W,C,H);F!==null&&B(q,C,F+.12,H,5.6,5.6)}j.push(x=>{let S=r.camera.position,T=S.x-x.x,y=S.z-x.z,w=T*T+y*y;for(let{shops:A,x:C,z:H,r:F}of I){let Y=L.x+C-x.x,ue=L.z+H-x.z,me=Math.min(1,Math.max(0,(T*Y+y*ue)/(w||1)));A.visible=me===0||Math.hypot(Y-me*T,ue-me*y)>2.49*F||x.y+me*(S.y-x.y)>L.y+6.8*F}});let f=n(q);for(let x of[-1,1]){let S=n(f,-5.54,.09,4.32*x);if(S.rotation.y=x>0?-2.51:-.75,W===0||W===4){for(let A=0;A<4;A++)G(S,A*.49-.73,.04,0,.45+A%3*.19,[gr,tc,Qn,sn][A]);K(S,0,.34,.51,.66,x===1?sn:mi)}let T=yn(1,W,-6.24,3.16*x);B(q,-6.24,(T??0)+.103,3.16*x,3.8,3.8);let y=n(f,-6.24,.14,3.16*x);if(y.rotation.y=-1.57,W===2)continue;k(y,0,1.98,.147,.72,.72,[[7,2],[2,7],[6,6],[10,8],[11,4]][W][x===1?0:1]);for(let A=0;A<13;A++)o(y,.086*mn(A),.38+.116*A,.086*fn(A),.073,.087,.075,A%2?sn:zi);let w=n(f,5.86,.21,x*4.46);w.rotation.y=-$t/2,W!==1&&K(w,0,0,.15,.89,x===1?gr:mi)}if(i(f),W===0&&ne(q,J,j),W===2&&ee(q,J,j),W===1||W===4){let x=n(J,W===1?7.25:5.97,0,0);x.rotation.y=-$t/2;for(let S of[-1,1]){a(x,4.58*S,3.17,0,.134,.212,6.32,gr,10);for(let T=0;T<8;T++)a(x,4.58*S,.67+T*.72,0,.204,.219,.23,zi,10)}Q(x,0,6.41,0,9.21,1.33,48);for(let S=-3;S<=3;S++){let T=5.13+.138*S*S;c(x,[S*1.16,T,0],[S*1.16,T-.53,0],.013,Qn),k(x,S*1.16,T-.64,.12,S?.69:1.12,S?.69:1.12,S%2?6:2)}}if(W===3)for(let x of[-1,1]){let S=n(q);c(J,[-18,9,12*x],[18,9,12*x],.059,va),a(S,0,.67,0,1.06,.87,1.49,sn,8),a(S,0,1.65,0,.8,.97,.86,mr,8,!0),a(S,0,2.28,0,.42,1.1,.52,mi,8),a(S,0,3,0,.069,.069,1.64,va,8);for(let T=0;T<8;T++)s(S,.94*fn(T*$t/4),1.61,.94*mn(T*$t/4),.062,1.04,.064,Qn);i(S),j.push(T=>S.position.set(x*((T.env*2+15)%36-18),5.26,x*12))}if(W===4){let x=n(q);for(let S=0;S<3;S++){let T=S*.411,y=n(x,3.38*fn(T),.28,3.38*mn(T));y.rotation.y=-T,s(y,0,.18,0,.55,.25,1.23,[sn,mi,sn][S]),s(y,0,.5,0,.48,.56,1,_a,!0),s(y,0,.83,0,.64,.12,1.16,gr);for(let w of[-1,1])for(let A of[-1,1])v(y,.27*w,.04,.42*A,.138,va,!1)}i(x);for(let S of[3.14,3.62])M(J,0,.183,0,S,.039,Qn,p);j.push(S=>x.rotation.y=S.env*.73)}}return{build:oe,decorateTree:fe}}var{PI:en,sin:Qt,cos:En,abs:au,sqrt:Tv,hypot:wv}=Math,$r=2*en,ei=8934730,Qr=5649985,Ev=2437962,Gp=11198197,ti=15333631,Kt=13736018,Xt=16768921;var Lo=2118738,T0=12005184,es=4538723,ou=7559066,Ii=7334143,Po=16496845;function w0(r,e){let{group:t,batch:n,mesh:i,box:s,cyl:a,rock:o,orb:l,beam:c,glow:h,texture:u,rand:d,timber:p,metal:m,slate:_}=e,g=r===1,v=(oe,q,J,W,j,L,P,I=!1)=>i(oe,new Jn(j,L,e.lite?4:5,e.lite?22:36),P,q,J,W,1,1,1,I);function M(...oe){let q=v(...oe);return q.rotation.x=en/2,q}let b=e.lite?new Vr(1):new nr(1,0),E=(oe,q,J,W,j,L,P=!0)=>i(oe,b,L,q,J,W,j,j,j,P),R=(oe,q,J,W,j,L,P,I=!1)=>i(oe,new Jn(j,L,5,24,en),P,q,J,W,1,1,1,I),D=e.lite?512:1024,B=u(D,D,(oe,q,J)=>{oe.scale(D/1024,D/1024),q=J=1024;let W=g?"#d2e0ef":"#514c76";oe.fillStyle=W,oe.fillRect(0,0,q,J);function j(L,P,I,f){let x=oe.createRadialGradient(L,P,0,L,P,I);x.addColorStop(0,f),x.addColorStop(1,f.slice(0,7)+"00"),oe.fillStyle=x,oe.fillRect(L-I,P-I,I*2,I*2)}for(let L=0;L<1040;L+=24)for(let P=-32;P<1030;P+=46){let I=P+(L%48?23:0);oe.fillStyle=g?"rgba(88,111,151,.24)":"rgba(20,14,62,.64)",oe.fillRect(I,L,45,23),oe.fillStyle="hsla("+(g?219:254)+",25%,"+d(50,90)+"%,.45)",oe.fillRect(I+1,L+1,43,20),oe.fillStyle="#fff3",oe.fillRect(I+2,L+1,41,1)}for(let L=0;L<660;L++){let P=d(0,q),I=d(0,J);j(P,I,d(22,115),g?L%3?"#f9ffffdc":"#b4d4f9bc":L%2?"#2d255880":"#969ede64")}for(let L=0;L<(e.lite?12e3:46e3);L++)oe.fillStyle=L%2?"#4d567423":"#ffffff45",oe.fillRect(d(0,q),d(0,J),d(.6,2.1),d(.6,2.1));if(g){for(let L=-17;L<=17;L++){let P=512+L*13.8;for(let I=-4;I<=4;I++){let f=512+I*22+9*Qt(L*.28),x=P+d(-1,1),S=f+d(-1,1);oe.globalAlpha=(1-Math.pow(Math.abs(I)/5,2))*.91,oe.fillStyle="#778096",oe.fillRect(x,S,13.3,21.5),oe.fillStyle=["#93a5b7","#a6b2c5","#b6c0cf"][Math.floor(d(0,3))],oe.fillRect(x+.7,S+.7,11.9,19.6)}}oe.globalAlpha=1}if(!g){oe.translate(q/2,J/2);for(let L of[95,111,185,190,280,292,330,340])oe.strokeStyle="#ffd89c96",oe.lineWidth=L%2?2:1,oe.beginPath(),oe.arc(0,0,L,0,$r),oe.stroke();for(let L=0;L<48;L++)oe.rotate($r/48),oe.fillStyle=L%4?"#c8996c":"#fff3c8",oe.fillRect(-1,294,2,L%4?11:31),L%4===0&&(oe.beginPath(),oe.moveTo(0,96),oe.quadraticCurveTo(67,178,0,278),oe.quadraticCurveTo(-67,178,0,96),oe.stroke())}}),k=new Si({map:B,bumpMap:e.lite?null:B,bumpScale:.023,roughness:g?.86:.34,metalness:g?.01:.22,side:Pt});e.shared.add(B),e.shared.add(k);function V(oe,q,J){let W=new Dn(26,26,e.lite?56:96,e.lite?56:96);W.rotateX(-en/2);let j=W.attributes.position,L=[],P=Ql(r,J);for(let f=0;f<j.count;f++){let x=j.getX(f),S=j.getZ(f);j.setY(f,yn(r,J,x,S)??-.08)}for(let f=0;f<W.index.count;f+=3){let x=W.index.getX(f),S=W.index.getX(f+1),T=W.index.getX(f+2),y=(j.getX(x)+j.getX(S)+j.getX(T))/3,w=(j.getZ(x)+j.getZ(S)+j.getZ(T))/3;yn(r,J,y,w)!=null&&L.push(x,S,T)}W.setIndex(L),W.computeVertexNormals();let I=new Tt(W,k);I.receiveShadow=!0,oe.add(I);for(let f=0;f<76;f++){let x=$r*f/76,S=ec(r,J,x),T=S*En(x),y=S*Qt(x);if(au(T)<P||au(y)<2.78&&(!g||T>0&&J<4))continue;let w=yn(r,J,T*.96,y*.96)??0;o(q,T,w-1.85,y,d(.84,1.55),d(1.65,2.25),1.45,g?5859462:es,_),g?(o(q,T,w-.16,y,1.04,d(.29,.53),1.02,ti),f%2&&a(q,T*1.05,w-1.4,y*1.05,.21,.01,d(1.5,3.25),Gp,6)):(a(q,T,w-1.45,y,.79,.22,2.88,ou,5),f%3===0&&o(q,T,w+.32,y,.23,d(.48,1.56),.28,Ii,!0))}if(P)for(let f of[-1,1])for(let x=-8;x<=8;x++){let S=f*(P+.55);yn(r,J,S,x)!=null&&(s(q,S,-1.87,x,1.1,3.65,1.02,es,_),g?o(q,S,-.15,x,.72,.26,.68,ti):s(q,S,-.11,x,1.14,.14,1.03,Kt,m))}if(g&&(J===1||J===3))for(let f=-17;f<=17;f++){let x=f*.4;if(!(P&&au(x)<P+.1))for(let S of[-1,1]){let T=S*.65+.26*Qt(x*.8),y=yn(r,J,x,T);y!=null&&(s(q,x,y-.022,T,.399,.16,1.3,f%4===0?13211499:9856850,p).rotation.set(-.118*Qt(.68*x+J)*En(T*.72),0,.11*En(.68*x+J)*Qt(T*.72)),E(q,x,y+.036,T+S*.52,.043,Kt,!1))}}}function Q(oe,q,J,W,j){let L=P=>q.map((I,f)=>I+(J[f]-I)*P-(f===1?W*4*P*(1-P):0));for(let P=0;P<j;P++){let I=L(P/j),f=L((P+1)/j);c(oe,I,f,.018,Qr),E(oe,I[0],I[1]-.07,I[2],P%4?.062:.105,P%4?Xt:P%8?16737870:10351838)}}function G(oe,q,J,W,j=0,L=!1){let P=t(oe,q,j,J);P.scale.setScalar(W/6),P.rotation.y=d(0,$r),a(P,0,1.46,0,.11,.24,2.93,ei,7,p);for(let I=0;I<6;I++){let f=1.66-.237*I,x=1.68+I*.76;for(let S=0;S<(e.lite?5:7);S++){let T=t(P,0,x,0);T.rotation.y=S*$r/(e.lite?5:7)+I*2.4;let y=d(.89,1.13);o(T,f*.52,-.26,f*.08,.7*f*y,.46,.34*f,I%2?1593426:867652).rotation.z=-.48,o(T,f*.55,-.06,f*.08,.61*f*y,.34,.3*f,ti).rotation.z=-.46,(L||S%3===0)&&E(T,f*y,-.56,0,L?.108:.052,[T0,Xt,16755522,Xt][(S+I)%4])}}a(P,0,5.85,0,.01,.53,1.24,ti,8)}function O(oe,q,J,W,j=2.52){let L=t(oe,q,J,W);a(L,0,j*.5,0,.045,.075,j,Ev,7),a(L,0,.26,0,.09,.18,.52,Kt,8,m);for(let P of[j-.05,j+.52])a(L,0,P,0,.24,.26,.08,Kt,6,m);a(L,0,j+.22,0,.205,.18,.49,Xt,6,!0),a(L,0,j+.71,0,.025,.36,.4,g?Lo:ou,6),E(L,0,j+.94,0,.071,Xt)}function re(oe,q,J,W,j,L,P){let I=t(oe,q,J,W);I.scale.setScalar(j),I.rotation.y=P;let f=[9519671,4354168,11958348,7877961,5533790][L%5];s(I,0,1.82,0,3.44,3.8,2.91,f,p),s(I,0,.14,0,3.65,.39,3.08,es,_);let x=new tr;x.moveTo(-1.74,3.57),x.lineTo(0,5.55),x.lineTo(1.74,3.57),i(I,new Gr(x,{depth:2.92,bevelEnabled:!1}),f,0,0,-1.46,1,1,1);for(let S of[-1,1]){for(let T of[-1,1])s(I,1.64*S,1.93,1.47*T,.15,3.9,.16,Qr,p);for(let T of[0,.19])s(I,S*1.08,4.43+T,0,3.23,.23,3.68,T?ti:Qr,T?!1:p).rotation.z=-S*.835;s(I,S*1.05,4.45,1.8,3.15,.11,.17,ei,p).rotation.z=-S*.835;for(let T=0;T<11;T++){let y=5.57-T*.21;E(I,S*T*.19,y,1.87,.06,T%4?Xt:16737331),T%2&&a(I,S*T*.19,y-.23,1.79,.06,.004,d(.15,.57),Gp,5)}for(let T of[0,1]){let y=1.15+T*1.67,w=S*1.02;s(I,w,y,1.48,.88,1.21,.09,Qr,p),s(I,w,y,1.54,.69,1.03,.045,T?16758618:16769944,!0),s(I,w,y,1.58,.052,1.04,.05,ei),s(I,w,y,1.58,.73,.062,.05,ei),s(I,w,y-.54,1.62,1,.11,.26,ti),s(I,S*1.735,y,.21,.044,1.04,.72,Xt,!0),s(I,S*1.78,y,.21,.055,.072,.78,ei)}}for(let S of[1.96,3.64])s(I,0,S,1.51,3.65,.14,.18,Qr,p);s(I,0,.98,1.51,.97,1.9,.19,Lo,p),v(I,0,1.38,1.66,.29,.066,2589019),E(I,0,1.09,1.73,.095,T0),a(I,.92,5.12,-.57,.28,.28,1.75,8471365,4,_),s(I,.92,6.01,-.57,.62,.14,.62,ti),v(I,0,4.24,1.51,.38,.082,Kt,m),a(I,0,4.24,1.5,.32,.32,.07,Xt,16,!0).rotation.x=en/2,L%2&&Q(I,[-1.8,2.37,1.78],[1.8,2.37,1.78],.42,15)}function K(oe,q,J,W,j,L,P){let I=t(oe,q,J,W);I.rotation.y=L,I.scale.setScalar(j),s(I,0,3,0,2.67,6,2.67,9527632,_);for(let f=0;f<4;f++){let x=t(I);x.rotation.y=f*en/2,s(x,-1.31,4.63,1.31,.23,9.26,.23,Qr,p);for(let S of[1.2,3.7,6,8.86])s(x,0,S,1.32,3.26,.24,.47,ei,p),s(x,0,S+.15,1.32,3.32,.1,.53,ti);R(x,0,7.33,1.33,1.17,.155,ei);for(let S of[-1,1])s(x,S*.57,2.59,1.36,.39,1.34,.08,Xt,!0);if(P){a(x,0,4.92,1.37,.91,.91,.11,Xt,32,!0).rotation.x=en/2,v(x,0,4.92,1.49,.97,.086,Kt,m);for(let S=0;S<12;S++){let T=S*en/6;s(x,.77*Qt(T),4.92+.77*En(T),1.475,.065,.19,.052,Qr).rotation.z=-T}for(let S of[-.76,1.2])c(x,[0,4.92,1.52],[.59*Qt(S),4.92+.59*En(S),1.52],.05,Qr)}}for(let[f,x,S,T,y]of[[9.68,1.43,2.86,1.48,Lo],[10,1.28,2.66,1.32,ti],[11.7,.12,1.43,3.31,Lo],[12.47,.03,.93,2.29,ti]])a(I,0,f,0,x,S,T,y,4).rotation.y=en/4;a(I,0,13.97,0,.03,.067,1.42,Kt,8),E(I,0,14.57,0,.16,Xt),a(I,0,7.37,0,.36,.85,1.42,Kt,18,m),M(I,0,6.7,0,.85,.105,Xt,!0),E(I,0,6.4,0,.19,Kt)}function ne(oe,q,J,W,j,L){let P=t(oe,q,J,W);P.scale.setScalar(j);for(let I of[.15,.55,5.65,5.9])a(P,0,I,0,I>5?2.9:3.14,3.02,.32,I===.55||I===5.65?Kt:es,16,I===.55?m:_);for(let I=0;I<8;I++){let f=$r*I/8,x=t(P);x.rotation.y=f,a(x,0,3.12,2.49,.148,.25,5,12631511,10,_);for(let T of[1,5.3])a(x,0,T,2.49,.32,.33,.18,Kt,10,m);let S=t(x,0,0,0);S.rotation.y=en/8,R(S,0,4.36,2.3,.95,.115,16768162),R(S,0,4.36,2.3,.8,.024,Xt,!0),L||s(S,0,3.1,2.27,1.48,3,.05,I%2?Po:Ii,!0)}i(P,new Hr(1,20,9,0,$r,0,en/2),4872333,0,6,0,2.97,3.95,2.97);for(let I=0;I<6;I++)R(P,0,6,0,3,.047,Kt,m).scale.set(1,1.33,1),P.children.at(-1).rotation.y=I*en/6;a(P,0,10.57,0,.01,.23,2.2,Kt,8,m),v(P,0,11.42,0,.66,.071,Xt,!0).rotation.y=-en/2,E(P,0,11.42,0,.27,Ii)}function ee(oe,q,J,W,j){let L=t(oe,q,J,W);L.scale.setScalar(j);for(let P=0;P<7;P++){let I=t(L);I.rotation.y=P*$r/7,o(I,0,.19,.31,.155,.18,.47,P%2?16553403:13148661).rotation.x=-.55}E(L,0,.25,0,.19,Xt)}function fe(oe,q,J,W){let j=t(oe,q,.21,J);j.scale.setScalar(W);for(let L=0;L<7;L++){let P=L*2.4,I=[.4*Qt(P),1.45,.4*En(P)],f=[1.72*Qt(P),2.65+Qt(L),1.72*En(P)];c(j,[0,0,0],I,.14,7357553),c(j,I,f,.074,10048885);for(let x=0;x<5;x++)o(j,f[0]+d(-.62,.62),f[1]+d(-.4,.4),f[2]+d(-.52,.52),.75,.48,.67,[16761277,13143504,15304879,15311831][(x+L)%4]);c(j,f,[f[0],f[1]-1.28,f[2]],.014,Kt),E(j,f[0],f[1]-1.28,f[2],.082,Xt)}}let he=g?S0(e,e.art,{dot:E,circle:M,ring:v,lightString:Q}):null;function Ie(oe,q,J){let W=Mn(r,J),j=[];V(oe,q,J),g&&he.build(oe,q,J,j);for(let L of[-1,1]){let P=L>0?en:0;for(let I=0;I<(g?3:9);I++){let f=d(-16,16),x=L*d(17,32),S=d(6,21);g?(a(q,f,S/2-10,x,.08,d(5,10),S,I%2?4674433:6454688,6),a(q,f,S*.87-9.64,x,.01,2.55,S*.29,ti,6)):(o(q,f,S-12,x,2.1,5,2.1,es),M(q,f,S-11,x,2.63,.049,Po,!0),c(q,[f,S-10,x],[f,S-27,x],.064,Ii))}if(g){for(let f=0;f<4;f++){if(e.lite&&(f===0||f===3))continue;let x=f*5-6.5+d(-.42,.42),S=L*(f%2===J%2?13:16.2),T=f%2===J%2?1.7:3.4;s(q,x,T-3.1,S,5.2,6.22,4.5,es,_),s(q,x,T,S,5.3,.23,4.59,ti),f===2&&J===1||f===3&&L<0&&J===3?K(q,x,T,S,1.11,P,!0):re(q,x,T,S,d(.78,1.13),f+J+(L+1),P+d(-.21,.21))}let I=J===2?9.22:4.54;G(q,-I,L*7.64,d(4.5,6),0,!0),J!==1&&G(q,I,L*8.47,d(4,6.5)),J!==2&&Q(q,[-I,4.2,L*6.66],[I,4.21,L*6.66],.94,25);for(let f of[-1,1]){(J!==2||f>0)&&(O(q,6.24*f,.14,3.16*L),h(oe,6.24*f,2.87,3.16*L,2.85));for(let x=0;x<5;x++){let S=(5.2+.64*x)*f,T=L*(5.7-x*.42);s(q,S,.62,T,.14,1.04,.14,ei,p),E(q,S,1.18,T,.105,Xt),x&&c(q,[S,.91,T],[S-.64*f,.91,T+.42*L],.062,ei)}}}else{let I=J%2?4*L:-4*L;o(q,I,-3,L*10,4,5.1,4,es,_),ne(q,I,1.55,L*10,J===4?1.38:.88+J*.05,J!==3),fe(q,-I,L*6.98,1.03+J*.113);for(let f=0;f<14;f++){let x=d(-6,6),S=L*d(5.5,7.16),T=yn(r,J,x,S);T!=null&&ee(q,x,T,S,d(.42,1))}for(let f=0;f<6;f++){let x=(f-2.5)*2.13,S=L*14;a(q,x,1,S,.2,.4,12,ou,8,_),a(q,x,7,S,.39,.43,.43,Kt,8,m),f<5&&R(q,x+1.065,7,S,1.06,.14,Xt,!0),E(q,x,7.74,S,.2,Po)}}}if(g){if((!J||J===4)&&K(q,10,0,-9.6,1.03,-1.24,!0),J===1){let L=t(oe,3.3,5.76,3.75);for(let I of[-1,1])s(q,3.3,2.92,3.75+I*1.98,.22,5.92,.25,Qr,p),c(q,[3.3,4.99,3.75+I*1.98],[3.3,5.76,3.75+I*.95],.093,ei);s(q,3.3,5.88,3.75,.53,.28,4.63,ei,p),s(q,3.3,6.06,3.75,.57,.14,4.74,ti),c(L,[0,0,0],[0,-1.86,0],.065,Kt),l(L,0,-1.86,0,.27,.27,.27,Xt,!0),n(L);let P=h(oe,3.3,3.92,3.75,3.1);j.push(I=>{L.rotation.x=.85*Up(I.env),P.visible=I.sync||I.flags[1]})}if(J===1){for(let L of[-1,1])K(q,5.88,0,6.38*L,.78,L<0?-.81:-2.4,!0),Q(q,[5.88,6,6.38*L],[3.3,5.88,3.75],.72,16);for(let L=0;L<14;L++)s(q,0,-1.1,L-6.5,2.75,.1,.98,2789804)}if(J===2){let L=new Tt(new Dn(9.06,23),new Ll({color:1475749,specular:9960703,shininess:40}));L.rotation.x=-en/2,L.position.y=-.84,oe.add(L);for(let P=0;P<75;P++)s(q,d(-4.3,4.3),-.79,d(-11,11),d(.12,.94),.012,.034,P%4?Ii:ti,!0)}if(J===3){for(let L=0;L<3;L++){let P=t(oe,4+L*1.34,2.6+L*.83,-5.1);P.rotation.y=-.81,v(P,0,0,0,1.22,.17,Kt,m);for(let I=0;I<12;I++){let f=I*en/6;s(P,1.27*Qt(f),1.27*En(f),0,.22,.5,.3,ei,p).rotation.z=-f,c(P,[0,0,0],[1.2*Qt(f),1.2*En(f),0],.035,Kt)}n(P),j.push(I=>P.rotation.z=I.env*(L%2?-.5:.5))}for(let L of[-1,1])s(q,-.65,3.6,-2.6+L*1.73,.24,7.6,.24,ei,p),c(q,[-.65,7.31,-2.6+L*1.38],[-.65,.41,-2.6+L*1.38],.046,Kt);s(q,-.65,7.37,-2.6,.34,.48,4.24,Lo),v(q,-.65,7.25,-2.6,.74,.13,Kt,m).rotation.y=en/2}if(J===4){let L=t(oe,.32,0,0);he.decorateTree(L,j),n(L);let P=t(oe,.32,0,0);for(let I=0;I<165;I++){let f=I*.21,x=2.8-.0148*I;E(P,x*Qt(f),1+I*.045,x*En(f),I%4?.065:.13,I%8?Xt:16729411)}n(P),j.push(I=>{let f=.32-(I.x-W.x),x=W.z-I.z;L.visible=f*En(I.yaw)+x*Qt(I.yaw)>0||au(f*Qt(I.yaw)-x*En(I.yaw))>2.36||wv(f,x)>8||I.flags[4],P.visible=L.visible&&I.parts[4]>=2})}}else{if(J===1){M(q,0,1.06,0,4.28,.039,Ii,!0);for(let L=0;L<5;L++){let P=t(q,L*3-6,0,0);P.rotation.y=en/2,R(P,0,1,0,7.8,.14,es),R(P,0,1,0,7.64,.023,Ii,!0);for(let I of[-1,1])E(P,6.5*I,5,0,.15,Xt)}}if(J===2)for(let L of[-1,1]){let P=t(q,3.52,L>0?3.12:4.33,4*L);P.rotation.y=-en/2;for(let I of[1.45,1.65])v(P,0,0,0,I,.052,I>1.5?Kt:Po,!0);for(let I=0;I<8;I++)E(P,1.55*Qt(I*en/4),1.55*En(I*en/4),0,.1,Ii)}if(J===2){for(let L=0;L<42;L++)s(q,d(-1.56,1.56),-.42,d(-8,8),.032,.03,d(.22,1.08),Po,!0);s(q,0,-.57,0,3.5,.2,18,3573419,m)}if(J===3||J===4||J===0){let L=t(oe,J===4?7.7:9.9,J===4?10:6,0);for(let P=0;P<3;P++){let I=2.62+P*.52;v(L,0,0,0,I,P===1?.118:.032,P===1?Kt:Xt,P===1?m:!0).rotation.y=.38*P;for(let f=0;f<24;f++){let x=f*$r/24;P===0?s(L,I*Qt(x),I*En(x),0,.095,f%3?.31:.62,.17,Kt,m).rotation.z=-x:f%6===0&&E(L,I*Qt(x)*En(P*.38),I*En(x),-I*Qt(x)*Qt(P*.38),.23,P===1?Po:Ii)}}l(L,0,0,0,1.13,1.13,1.13,16435882,!0),n(L),h(L,0,0,0,5.45),j.push(P=>L.rotation.set(.22*Qt(P.env*.5),en/2,P.env*.19))}}for(let L of Zr(r,J)){let P=t(oe,L.x-W.x,L.y-W.y,L.z-W.z),I=t(P),f=t(P),x=L.r,S=L.phase!=null?L.phase?16758586:Ii:!g&&J===1?L.j?16758586:Ii:Xt;if(M(f,0,.026,0,x,.042,S,!0),g){for(let T=-4;T<=4;T++){let y=T*x/4.55;s(I,y,-.107,0,.213*x,.216,2*Tv(x*x-y*y),J===2?Gp:T%2?ei:11171670,J===2?!1:p)}a(I,0,-.28,0,x*.97,.75*x,.19,Lo,12);for(let T of[-1,1])E(I,0,.092,T*x,.081,Xt)}else if(a(I,0,-.17,0,x,.9*x,.34,ou,16,_),a(I,0,-.55,0,x*.9,.4,.47,es,8),M(I,0,.036,0,x*.8,.032,S,!0),J===4&&!L.j)for(let T=0;T<32;T++)E(I,Qt(T*.43),T*.11,En(T*.43),.052,Ii);n(f),n(I),j.push(T=>{P.visible=!(g&&[1,3,4].includes(J)||!g&&[2,4].includes(J))||Np(r,J,T.parts,T.flags),I.visible=L.phase==null||T.phase===L.phase||T.flags[J],g&&J===3&&!L.j&&(P.position.y=Zr(r,J,T.env)[0].y-W.y)})}return L=>j.forEach(P=>P(L))}return Ie}var{PI:lu,sin:Vp,cos:E0}=Math,nc=13472596,ic=7357256,ya=16772522,Hp=3333119,Av=16730707;function A0(r,e){let{group:t,mesh:n,box:i,cyl:s,beam:a,orb:o,rock:l,glow:c,batch:h,rand:u,timber:d,metal:p,slate:m}=e,_=Mn(1,2),g=t(r,_.x,_.y+fa,_.z),v=t(g),M=[],b=(G,O,re,K,ne,ee,fe=.047)=>n(G,new Jn(ne,fe,5,28),ee,O,re,K,1,1,1,!0);i(v,0,-.34,0,46,.64,38,5868953,m);for(let G=0;G<56;G++){let O=G*.32,re=u(13.6,17.7),K=re*E0(O),ne=.89*re*Vp(O),ee=u(3,11);l(v,K,0,ne,2.96,ee,2.6,G%2?2119286:2507877,m),s(v,K,12.8,ne,1.55,.16,u(1.2,6),10542829,6);let fe=t(v,K*.86,0,ne*.86);fe.rotation.y=O;for(let he=0;he<6;he++){let Ie=[u(-1,1),u(.7,3.7),u(-1.2,1.2)];a(fe,[0,0,0],Ie,.085,G%2?15299713:4631962),l(fe,...Ie,.18,.32,.2,G%2?16748668:7860178,!0)}}for(let G=0;G<110;G++){let O=u(-12,12),re=u(-10,10);l(v,O,-.09,re,.61,u(.18,.47),.42,4486023),G%2&&(l(v,O,.22,re,.053,u(.26,.74),.18,3319178).rotation.z=u(-.5,.5))}let E=t(v,-5,0,-6.6);E.rotation.set(.27,-.3,-.12);for(let G=-7;G<=7;G++){let O=1.88-G*G*.023;i(E,G*.47,.6,0,.45,.9,O*2,ic,d);for(let re of[-1,1])i(E,G*.47,1.03,re*O,.44,u(.8,2.51),.12,ic,d)}s(E,.5,3.7,0,.11,.19,7.6,ic,9,d).rotation.z=-.21,a(E,[-1,5.7,0],[4.4,5.7,0],.088,ic);for(let G of[-1,1])a(E,[1.89,7,0],[G*3.3,1.1,0],.035,nc);for(let G=0;G<10;G++)i(E,-.86+G*.5,4.66,0,.49,u(1.4,2.22),.04,4757915);let R=t(v,Gn.x,.35,Gn.z);i(R,0,.33,0,1.67,.76,1.09,ic,d);for(let G of[-.69,0,.69])i(R,G,.34,0,.11,.8,1.12,nc,p);let D=t(g,Gn.x,1.04,Gn.z-.54);i(D,0,.16,.54,1.77,.32,1.14,nc,p),h(D);let B=c(g,Gn.x,1.64,Gn.z,4.5);for(let G=0;G<10;G++)l(v,Gn.x,1.65+G*.55,Gn.z,.044,.088,.044,ya,!0);o(v,qr.x,qr.y-.27,qr.z,.86,.33,.64,14851754);let k=t(g,qr.x,qr.y+.23,qr.z);o(k,0,0,0,.32,.32,.32,ya,!0),h(k),c(k,0,0,0,2);for(let[G,O]of Zl.entries()){let re=O.pole?Av:Hp;for(let ee of[-1,1])a(v,[O.x,O.y-.35,O.z+ee*.32],[O.end,O.y-.35,O.z+ee*.32],.09,nc);for(let ee of[O.x,O.end])s(v,ee,O.y*.5-.2,O.z,.18,.32,O.y-.34,2581617,8,p);for(let ee=0;ee<=10;ee++)l(v,O.x+(O.end-O.x)*ee/10,O.y-.32,O.z,.078,.065,.074,re,!0);let K=t(g,O.x,O.y,O.z);o(K,0,0,0,.62,.62,.62,re,!0);for(let ee of[-.31,.31])b(K,ee,0,0,.54,ya,.065).rotation.y=lu/2;h(K),s(v,O.end,O.y+1.56,O.z,.68,.77,.24,nc,8,p),b(v,O.end,O.y+1,O.z,.57,ya).rotation.y=lu/2;let ne=t(g,O.end,O.y+1,O.z);o(ne,0,0,0,.48,.59,.48,ya,!0);for(let ee=0;ee<18;ee++)l(ne,O.end===7?.11*ee:.61*ee,0,(fr.z-O.z)*ee/18,.082,.09,.085,ya,!0);h(ne),c(ne,0,0,0,5.5),M.push((ee,fe)=>{ne.visible=ee.cells[G]===1,K.position.x+=(O.x+(O.end-O.x)*ee.cells[G]-K.position.x)*.16,K.rotation.x=fe,K.scale.setScalar(1+(ee.pull===G?ee.pulse:0))})}let V=t(g);for(let G=0;G<112;G++){let O=u(0,11);b(V,u(-10,10),O,u(-9,9),u(.024,.11),9696767,.009).rotation.y=lu/2}h(V);let Q=t(g,fr.x,0,fr.z);for(let G=0;G<8;G++)b(Q,0,6+G*.62,0,1.45,Hp).rotation.x=lu/2;h(Q);for(let G=0;G<3;G++){let O=t(g);for(let re=0;re<8;re++){let K=u(-2.7,2.7),ne=u(-.9,.9),ee=u(-.94,.94);o(O,K,ne,ee,.38,.15,.11,G?16749140:Hp),l(O,K-.32,ne,ee,.14,.18,.046,ya,!0)}h(O),M.push((re,K)=>{let ne=K*.42+G*2;O.position.set(8*Vp(ne),3.7+2*G+Vp(K),7*E0(ne)),O.rotation.y=ne})}return h(v),(G,O)=>{g.visible=!!G.wet,G.wet&&(M.forEach(re=>re(G,G.env)),D.rotation.x=G.found?1.75:0,B.visible=!G.found,k.visible=!G.pearl,Q.visible=G.cells.every(re=>re===1),Q.position.y=O%1*.62,V.position.y=O%3-1)}}var{sin:an,cos:Ma,PI:bn,hypot:Db}=Math,Wp=bn*2,ts=12985151,cu=1400917,jp=15136511,Xp=2368076,ns=13142343,gn=16772524,Do=6745855;var hu=[Do,16757053];function R0(r,e){let{scene:t,group:n,batch:i,mesh:s,box:a,rock:o,orb:l,beam:c,cyl:h,glow:u,texture:d,rand:p}=e,m=r===1,_=n(t),g=[],v=[],M=[],b=[],E=[],R=[],D=m?3493762:5324920,B=(f,x,S,T,y,w,A,C=!1)=>s(f,new Jn(y,w,e.lite?4:6,e.lite?24:48),A,x,S,T,1,1,1,C);function k(f,x,S,T,y,w,A,C){B(f,x,S,T,y,w,A,C).rotation.x=bn/2}function V(f,x,S,T,y,w){let A=n(f,x,S,T);for(let C=0;C<5;C++){let H=Wp*C/5;h(A,.45*y*an(H),.45*y*Ma(H),0,0,y*.34,y*1.04,w,5,!0).rotation.z=-H}return A.rotation.y=-bn/2,A}function Q(f,x,S,T,y,w){let A=n(f,x,S,T);A.scale.setScalar(y),a(A,0,.39,0,1,.78,1,w),a(A,0,.79,0,1.07,.16,1.07,w),a(A,0,.45,0,1.09,.89,.13,gn,!0),a(A,0,.45,0,.13,.9,1.09,gn,!0);for(let C of[-1,1])B(A,0,1,.16*C,.16,.043,gn,!0).rotation.y=bn/2}if(e.shared=new Set(e.core),m){e.art=b0(e);for(let f of[e.art.enamel,e.art.glass])e.shared.add(f),e.shared.add(f.map)}let G=w0(r,e),O=new Map,re=null;function K(f){let x=new Set([f.i]);if(f.rail)x.add(f.rail.i+(f.rail.d>0?1:0));else if(!f.wet){let S=f.x-Mn(r,f.i).x,T=e.lite?3.4:1;f.i<4&&f.flags[f.i]&&S>T?x.add(f.i+1):f.i&&S<-T&&Math.cos(f.yaw)<-.25&&x.add(f.i-1)}for(let[S,T]of O)!x.has(S)&&(x.size===2||Math.abs(f.x-Mn(r,S).x)>33)&&(e.release(T.root,e.shared),O.delete(S));if(re&&f.i!==2&&(e.release(re.root,e.shared),re=null),f.wet&&!re){let S=n(_);e.reseed(74555),re={root:S,draw:A0(S,e)}}for(let S of x)if(!O.has(S)){e.reseed(73100+r*100+S);let T=n(g[S]),y=n(T),w=G(T,y,S);i(y),O.set(S,{root:T,update:w})}for(let[S,T]of O)T.root.visible=x.has(S),T.root.visible&&!f.wet&&T.update(f);return x}let ne=m?512:e.lite?1024:2048,ee=d(ne,ne/2,(f,x,S)=>{let T=f.createLinearGradient(0,0,0,S);(m?["#060f35","#143667","#5888af","#967eaa","#2a4269"]:["#110935","#332359","#79459d","#e68daa","#362966"]).forEach((A,C)=>T.addColorStop(C/4,A)),f.fillStyle=T,f.fillRect(0,0,x,S),f.globalCompositeOperation="lighter";for(let A=0;A<2;A++)for(let C=0;C<x;C+=2){let H=C/x,F=(.26+.09*A+.08*an(H*12+A)+.029*an(H*24))*S,Y=p(.14,.29)*S,ue=m?"74,254,204":"133,98,251",me=f.createLinearGradient(0,F-Y,0,F+32);me.addColorStop(0,"rgba("+ue+",0)"),me.addColorStop(.88,"rgba("+ue+","+(.14+.12*an(H*28))+")"),me.addColorStop(1,"rgba("+ue+",0)"),f.fillStyle=me,f.fillRect(C,F-Y,2,Y+32)}for(let A=0;A<(e.lite?650:2400);A++){let C=p(0,x),H=p(0,S*.74),F=p(.4,2.2);f.fillStyle="rgba(255,241,209,"+p(.2,.96)+")",f.fillRect(C,H,F,F),A%30===0&&(f.fillRect(C-5,H,12,1),f.fillRect(C,H-5,1,12))}if(f.globalCompositeOperation="source-over",m)for(let A=0;A<3;A++){f.fillStyle=["#6089a5","#415f8c","#304a74"][A],f.beginPath(),f.moveTo(0,S);for(let C=0;C<=80;C++)f.lineTo(C*x/80,S*(.52+.08*A+.05*an(C*.5+A)+p(-.055,.06)));f.lineTo(x,S),f.fill()}f.translate(x*.736,S*.215),f.rotate(-.33);let y=ne*(m?58:136)/2048;f.shadowColor="#ffedc2",f.shadowBlur=37;let w=f.createLinearGradient(0,-y,0,y);if(w.addColorStop(0,"#fff5ca"),w.addColorStop(1,m?"#ffeacc":"#d87cbb"),f.fillStyle=w,f.beginPath(),f.arc(0,0,y,0,Wp),f.fill(),!m)for(let A=0;A<3;A++)f.beginPath(),f.ellipse(0,0,y*(1.62+.1*A),y*(.32+A*.024),0,-.93,bn+.93),f.strokeStyle="#fff0c9",f.lineWidth=A===1?8:2,f.stroke()});for(let f=0;f<5;f++){let x=Mn(r,f),S=n(_,x.x,x.y,x.z);if(g.push(S),ga(r,f).forEach((w,A)=>{let C=n(S,w.x-x.x,w.y-x.y,w.z-x.z),H=n(C),F=n(C),Y=n(C),ue=w.phase===void 0?gn:hu[w.phase];if(m&&f===0){for(let de=-4;de<=4;de++){let Ue=de*.339;a(H,Ue,-.128,0,.334,.256,2*Math.sqrt(w.r*w.r-Ue*Ue),de%2?9852739:11038802,e.timber)}h(H,0,-.32,0,w.r,w.r*.91,.18,ts,12)}else w.act!=="freeze"&&(h(H,0,-.22,0,w.r,w.r*.94,.44,m?f===2?3182014:cu:Xp,24),h(H,0,-.44,0,w.r*.94,w.r*.8,.09,ue,24,!0),(!m||f!==0)&&h(H,0,-.82,0,1.22,.2,.7,D,8));if(m&&f===0)for(let de of[-1,1])for(let Ue of[-1,1])a(H,Ue*.74,-w.y/2+x.y/2-.14,de*.81,.25,w.y-x.y+.11,.25,8144952,e.timber);if(!m&&f===4&&A===1){l(H,0,-.88,0,2.34,1,1.71,6585019),l(H,0,-1.37,0,2,.68,1.32,11394047);for(let de of[-1,1])l(H,1.57,-.66,1.23*de,.12,.13,.12,gn,!0),l(H,-.51,-1,1.74*de,1.04,.14,.65,8545981).rotation.y=.64*de,l(H,-2.6,-.72,de*.71,.91,.14,.5,8366541).rotation.y=.76*de}if(!m&&f===3)for(let de=0;de<12;de++){let Ue=de*bn/6;a(H,1.55*Ma(Ue),-.16,1.55*an(Ue),.53,.23,.24,ns).rotation.y=-Ue}if(m&&f===1)for(let de=0;de<8;de++){let Ue=de*bn/4;h(H,1.23*Ma(Ue),-(w.y-x.y)/2-.24,1.23*an(Ue),.107,.166,w.y-x.y+.3,6635825,8,e.timber)}if(k(H,0,.046,0,1.16,m?.023:.038,ue,!0),k(H,0,.05,0,.94,.02,ns),m&&f!==2&&w.act!=="freeze"){for(let de=0;de<16;de++){let Ue=de*bn/8;o(H,w.r*Ma(Ue),-.214,w.r*an(Ue),.057,.1,.057,de%2?gn:ts,!0)}k(H,0,-.045,0,w.r,.045,ns,e.metal)}if(m&&f===0)Q(F,0,0,0,1.15,[16758819,ts,cu][A]);else if(m&&f===1){h(F,0,.57,0,.31,.52,.79,16435782,18),l(F,0,.91,0,.32,.26,.32,ns),l(F,0,.12,0,.15,.16,.15,gn,!0),k(F,0,.18,0,.51,.06,gn,!0);for(let de of[-1,1])l(F,0,1.21,.21*de,.12,.14,.28,ts)}else if(m&&f===2)for(let de=-1;de<2;de++)o(F,0,.4,.36*de,.22,de?.44:.89,.23,5091306).rotation.x=de*.34;else m||w.act==="freeze"?V(F,0,.58,0,.6,ue):(B(F,0,.59,0,.53,.043,ue,!0).rotation.y=bn/2,o(F,0,.59,0,.24,.43,.24,ue,!0));k(Y,0,.093,0,1.32,.039,ue,!0);for(let de of[-1,1])h(Y,0,1.33,de*1.18,.014,.014,2.5,ue,6,!0);V(Y,0,2.79,0,.25,ue),i(H),i(F),i(Y);let me=u(Y,0,.68,0,2.54,ue),Se=n(C);k(Se,0,.04,0,w.r,.031,ue,!0),i(Se),v.push({q:C,head:F,active:Y,i:f,j:A,base:H,c:x,aura:me,m:w,outline:Se,dynamic:w.act==="freeze"||!m&&f===4&&A===1})}),Io(r,f).forEach((w,A)=>{let C=n(_,w.x,w.y+.8,w.z);o(C,0,0,0,.135,.26,.135,gn,!0),i(C),u(C,0,0,0,1.42),E.push({g:C,p:w,k:f*3+A})}),f===4)continue;let T=n(_),y=n(T);if(b.push(T),Ci(r,f))for(let w of Co(f)){let A=n(T,w.x,w.y,w.z),C=n(A),H=hu[w.phase];h(C,0,-.22,0,1.94,1.73,.44,Xp,16),h(C,0,-.88,0,1.67,.23,.89,D,8),k(A,0,.02,0,1.88,.081,H,!0);for(let F of[.6,1.5])k(C,0,.018,0,F,.032,H,!0);i(C),fe(A,C),M.push({disc:C,phase:w.phase})}else{if(Kr(r,f))for(let w of[-1,1])for(let A=0;A<80;A++){let C=A/80;if(w<0&&C>.35&&C<.65||w>0&&(C<.17||C>.83))continue;let H=wn(r,f,C),F=w>0?16730707:3333119,Y=B(y,H.x,H.y+3.84,H.z+w*1.35*an(bn*C),.205,.048,A%4?ns:F,A%4===0);Y.scale.x=1.53,Y.rotation.x=A%2?bn/2:0,A%7===0&&l(y,H.x,H.y+3.26,H.z+w*1.35*an(bn*C),.18,.27,.18,F,!0)}else for(let w=0;w<52;w++){let A=wn(r,f,w/52),C=wn(r,f,(w+1)/52);for(let H of[-1,1])c(y,[A.x,A.y-.04,A.z+2.28*H],[C.x,C.y-.04,C.z+2.28*H],.065,m?ns:7786492),w%3===0&&l(y,A.x,A.y+.07,A.z+2.28*H,.112,.112,.112,gn,!0);if(m){let H=new Bi,F=H.attributes.position;for(let Y=0;Y<F.count;Y++){let ue=.5+F.getX(Y)*.983;F.setXYZ(Y,A.x+(C.x-A.x)*ue,A.y+(C.y-A.y)*ue-.12+F.getY(Y)*.17,A.z+(C.z-A.z)*ue+F.getZ(Y)*4.62)}H.computeVertexNormals(),s(y,H,w%5===0?10974555:9593162,0,0,0,1,1,1,e.timber)}else w%8===0&&Math.abs(w-16)>2&&Math.abs(w-40)>2&&(B(y,A.x,A.y+1.37,A.z,2.71,.03,ns,!0).rotation.y=bn/2)}for(let w of Dp(r,f)){let A=wn(r,f,w.t),C=n(T);if(R.push({gate:C,i:f}),w.type==="lane"){a(C,A.x,A.y+.65,A.z-w.side*.99,.19,1.27,2.56,ts);for(let H=0;H<6;H++)a(C,A.x,A.y+.63,A.z-w.side*(H*.4),.21,1.02,.17,jp).rotation.x=-.36;l(C,A.x,A.y+1.04,A.z+w.side*1.69,.2,.35,.2,gn,!0)}else if(w.type==="jump")a(C,A.x,A.y+.45,A.z,.31,.75,4.4,ts),a(C,A.x,A.y+.85,A.z,.33,.093,4.44,gn,!0);else if(w.type==="phase"){for(let H of[1.95,2.18])B(C,A.x,A.y+1.45,A.z,H,.106,hu[w.side],!0).rotation.y=bn/2;V(C,A.x,A.y+2.81,A.z,.47,hu[w.side])}i(C)}for(let w of[0,1]){let A=wn(r,f,w);k(y,A.x,A.y+.17,A.z,1.16,.052,gn,!0)}i(y)}}function fe(f,x){f.remove(x),i(f),f.add(x)}let he=n(_);if(m){a(he,0,-.02,0,1.8,.13,.88,ts);for(let f of[-1,1])a(he,0,-.12,f*.42,2,.11,.08,ns),B(he,1,.14,.42*f,.27,.05,gn,!0),a(he,-.12,.12,.42*f,1.56,.19,.06,ts);Q(he,-.66,0,0,.51,cu)}else k(he,0,0,0,.85,.052,Do,!0),k(he,0,0,0,1.11,.027,gn,!0);i(he);let Ie=n(_),oe=n(_);if(m){for(let f of[-1,1])c(Ie,[0,0,f*.55],[0,3.89,0],.042,ns),a(Ie,0,-.055,f*.28,1.21,.13,.56,cu);B(Ie,0,3.62,0,.33,.08,gn,!0),i(Ie),k(oe,0,0,0,.54,.021,Do,!0),i(oe)}let q=n(_);if(k(q,0,.12,0,.72,.036,Do,!0),m){l(q,0,.48,0,.46,.5,.46,jp),l(q,0,1.1,0,.34,.34,.34,jp),h(q,0,.85,0,.38,.38,.14,ts);for(let f of[-1,1])l(q,-.3,1.16,.125*f,.038,.038,.038,Xp);h(q,-.4,1.075,0,.01,.065,.29,16749857).rotation.z=bn/2}else o(q,0,.84,0,.46,.9,.46,Do,!0);i(q);let J=n(_),W=Mn(r,4);J.position.set(W.x+(m?.32:7.7),W.y+(m?9.69:10),W.z);for(let f=0;f<24;f++){let x=Wp*f/24;V(J,4*Ma(x),4*an(x),0,f%2?.13:.29,f%3?gn:Do)}i(J),u(J,0,0,0,12);let j=n(_),L=n(j,-3.3,0,0),P=n(j);if(m)j.visible=!1;else{l(P,.5,0,0,3.05,1.12,1.17,5268402),l(P,.78,-.42,0,2.67,.77,1.09,12184319),h(P,-2.45,0,0,.25,.84,2.63,5268402).rotation.z=bn/2;for(let f of[-1,1]){l(L,-.79,0,.87*f,1.1,.132,.54,9534668).rotation.y=f*.67,l(P,-.1,-.55,1.2*f,1.38,.16,.54,6840505).rotation.y=f*.71,l(P,2.09,.12,.96*f,.12,.12,.064,gn,!0);for(let x=0;x<12;x++)l(P,1.65-x*.21,.3+.12*an(x),1.11*f,.045,.045,.045,gn,!0)}i(P),i(L)}function I(f,x,S){let T=K(f);re?.draw(f,x),Ie.visible=!!f.hanging,Ie.position.set(f.x,f.y,f.z),oe.visible=m&&!!f.pearl,oe.position.set(f.x,f.y+1.91,f.z),g.forEach((y,w)=>{y.visible=!f.wet&&T.has(w)}),b.forEach((y,w)=>y.visible=!f.wet&&f.flags[w]&&Math.abs(w-f.i)<2&&!(m&&w===3&&f.i===4&&!f.rail&&Math.cos(f.yaw)>.24));for(let{gate:y,i:w}of R)y.visible=f.rail?.i===w||f.i===w;for(let{disc:y,phase:w}of M)y.visible=f.phase===w;for(let{q:y,i:w,j:A,head:C,active:H,base:F,c:Y,aura:ue,dynamic:me,m:Se,outline:de}of v){if(!g[w].visible)continue;if(me){let $e=ga(r,w,f.env)[A];y.position.set($e.x-Y.x,$e.y-Y.y,$e.z-Y.z)}let Ue=!m&&w===3;y.visible=!(m&&w===2&&A>0&&!f.flags[2]),F.visible=f.flags[w]||m||w!==0&&w!==4||Se.phase===f.phase,de.visible=!F.visible,C.visible=Ue?f.flags[w]||!!(f.dials&1<<A):A>=f.parts[w],H.visible=!Ue&&!(m&&!w)&&w===f.i&&A===f.parts[w],C.position.y=.24+.12*an(x*2+A),C.rotation.y=.45*an(x+A),ue.material.opacity=.66+.27*an(x*3),H.position.y=.06*an(3*x)}if(he.visible=!!f.rail&&!f.hanging,he.position.set(f.x,f.y,f.z),he.rotation.y=-Math.atan2(f.dir[1],f.dir[0]),q.visible=!!f.echo,f.echo){let y=f.lens?f.reflected:f.echo;q.position.set(y.x,y.y,y.z),q.scale.setScalar(f.lens&&f.locked&&f.freeze?1.55:1)}E.forEach(({g:y,k:w,p:A})=>{y.visible=!f.wet&&!f.collected.has(w)&&Math.abs(A.x-f.x)<32,y.position.y=A.y+.82+.17*an(x*2+w)}),j.position.set(f.x+16+4*an(x*.19),f.y+4.7+1.43*an(x*.67),f.z+10*Ma(x*.21)),j.rotation.y=bn/2+.42*an(x*.21),j.rotation.z=.14*Ma(x*.67),L.rotation.z=.42*an(x*1.55),J.visible=S>0,J.rotation.set(x*.4,bn/2,.4),J.scale.setScalar(.01+S)}return{root:_,sky:ee,draw:I,panorama:e.art?.sky,extra:[...e.shared].filter(f=>!e.core.has(f))}}function qp(r,e){if(e===ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Mo||e===Wl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Mo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var uu=class extends ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new mf(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=jr.extractUrlBase(e);a=jr.resolveURL(c,this.path)}else a=jr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new po(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===D0){try{a[bt.KHR_BINARY_GLTF]=new gf(e)}catch(u){i&&i(u);return}s=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:a[u]=new $p;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[u]=new xf(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[u]=new vf;break;case bt.KHR_MESH_QUANTIZATION:a[u]=new _f;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Rv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jp=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Es(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ta(h),c.distance=u;break;case"spot":c=new Ol(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},$p=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Sn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Yt))}return Promise.all(i)}},Qp=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},nf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Sn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Yt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(o[0],o[1],o[2],Sn),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(o[0],o[1],o[2],Sn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Yt)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},df=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},pf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ff=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},mf=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Li.TRIANGLES&&c.mode!==Li.TRIANGLE_STRIP&&c.mode!==Li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let m of u){let _=new et,g=new U,v=new Pn,M=new U(1,1,1),b=new xl(m.geometry,m.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,E),l.SCALE&&M.fromBufferAttribute(l.SCALE,E),b.setMatrixAt(E,_.compose(g,v,M));for(let E in l)if(E==="_COLOR_0"){let R=l[E];b.instanceColor=new Ms(R.array,R.itemSize,R.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&m.geometry.setAttribute(E,l[E]);Gt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},D0="glTF",rc=12,C0={JSON:1313821514,BIN:5130562},gf=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,rc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==D0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-rc,s=new DataView(e,rc),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===C0.JSON){let c=new Uint8Array(e,rc+a,o);this.content=n.decode(c)}else if(l===C0.BIN){let c=rc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Mf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Mf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=No[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let m in p.attributes){let _=p.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(p)},o,c,Sn,d)})})}},vf=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_f=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},du=class extends Wr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,m=e*c,_=m-c,g=-2*p+3*d,v=p-d,M=1-g,b=v-d+u;for(let E=0;E!==o;E++){let R=a[_+E+o],D=a[_+E+l]*h,B=a[m+E+o],k=a[m+E]*h;s[E]=M*R+b*D+g*B+v*k}return s}},Cv=new Pn,yf=class extends du{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Cv.fromArray(s).normalize().toArray(s),s}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},I0={9728:hi,9729:Kn,9984:Oh,9985:xo,9986:ia,9987:hr},L0={33071:vs,33648:er,10497:Qi},Yp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Iv={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Hs},Zp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:As})),r.DefaultMaterial}function ba(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pv(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Dv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nv(r){let e,t=r.extensions&&r.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kp(t.attributes):e=r.indices+":"+Kp(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Kp(r.targets[n]);return e}function Kp(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function bf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Uv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ov=new et,Sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Qs(this.options.manager):this.textureLoader=new Fl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new po(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ba(s,o,i),xr(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(jr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Yp[i.type],o=No[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Lt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Yp[i.type],c=No[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,g;if(p&&p!==u){let v=Math.floor(d/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,b=t.cache.get(M);b||(_=new c(o,v*p,i.count*p/h),b=new qs(_,p/h),t.cache.add(M,b)),g=new _s(b,l,d%p/h,m)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),g=new Lt(_,l,m);if(i.sparse!==void 0){let v=Yp.SCALAR,M=No[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,R=new M(a[1],b,i.sparse.count*v),D=new c(a[2],E,i.sparse.count*l);o!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let B=0,k=R.length;B<k;B++){let V=R[B];if(g.setX(V,D[B*l]),l>=2&&g.setY(V,D[B*l+1]),l>=3&&g.setZ(V,D[B*l+2]),l>=4&&g.setW(V,D[B*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=I0[d.magFilter]||Kn,h.minFilter=I0[d.minFilter]||hr,h.wrapS=L0[d.wrapS]||Qi,h.wrapT=L0[d.wrapT]||Qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hi&&h.minFilter!==Kn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new cn(_);g.needsUpdate=!0,d(g)}),t.load(jr.resolveURL(u,s.path),m,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),xr(u,a),u.userData.mimeType=a.mimeType||Uv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ss,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ro,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Si}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let u=i[bt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Sn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Pt);let h=s.alphaMode||Zp.OPAQUE;if(h===Zp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Zp.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Jt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Jt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Jt){let u=s.emissiveFactor;o.emissive=new Xe().setRGB(u[0],u[1],u[2],Sn)}return s.emissiveTexture!==void 0&&a!==Jt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Yt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),xr(u,s),t.associations.set(u,{materials:e}),s.extensions&&ba(i,u,s),u})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return P0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Nv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=P0(new Et,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Lv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,m=h.length;p<m;p++){let _=h[p],g=a[p],v,M=c[p];if(g.mode===Li.TRIANGLES||g.mode===Li.TRIANGLE_STRIP||g.mode===Li.TRIANGLE_FAN||g.mode===void 0)v=s.isSkinnedMesh===!0?new fl(_,M):new Tt(_,M),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),g.mode===Li.TRIANGLE_STRIP?v.geometry=qp(v.geometry,Wl):g.mode===Li.TRIANGLE_FAN&&(v.geometry=qp(v.geometry,Mo));else if(g.mode===Li.LINES)v=new vl(_,M);else if(g.mode===Li.LINE_STRIP)v=new Ys(_,M);else if(g.mode===Li.LINE_LOOP)v=new _l(_,M);else if(g.mode===Li.POINTS)v=new Zs(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&Dv(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),xr(v,s),g.extensions&&ba(i,v,g),t.assignFinalMaterial(v),u.push(v)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&ba(i,u[0],s),u[0];let d=new ci;s.extensions&&ba(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(op.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new or(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new et;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new gl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],m=i.samplers[p.sampler],_=p.target,g=_.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],m=u[2],_=u[3],g=u[4],v=[];for(let b=0,E=d.length;b<E;b++){let R=d[b],D=p[b],B=m[b],k=_[b],V=g[b];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let Q=n._createAnimationTracks(R,D,B,k,V);if(Q)for(let G=0;G<Q.length;G++)v.push(Q[G])}let M=new Dl(s,void 0,v);return xr(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Ov)});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new io:c.length>1?h=new ci:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),xr(h,s),s.extensions&&ba(n,h,s),s.matrix!==void 0){let u=new et;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ci;n.name&&(s.name=i.createUniqueName(n.name)),xr(s,n),n.extensions&&ba(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Tn||d instanceof cn)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Ls[s.path]===Ls.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ls[s.path]){case Ls.weights:c=ir;break;case Ls.rotation:c=rr;break;case Ls.translation:case Ls.scale:c=sr;break;default:n.itemSize===1?c=ir:c=sr;break}let h=i.interpolation!==void 0?Iv[i.interpolation]:Ws,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let m=new c(l[d]+"."+Ls[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bf(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof rr?yf:du;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fv(r,e,t){let n=e.attributes,i=new Bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=bf(No[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new U,l=new U;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let _=bf(No[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function P0(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Mf[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return St.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),xr(r,e),Fv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Pv(r,e.targets,t):r})}var Sa=Math.abs,{sin:Oe,cos:At,PI:pt}=Math,Ps=2*pt,Pi=U,pu=32140;function Re(r=0,e=1){return r+(e-r)*(pu=Math.imul(pu,1664525)+1013904223>>>0)/4294967296}function Ft(r){return r[Math.floor(Re()*r.length)]}var Bv=15982510,Dt=8674121,Uo=11511685,is=2444352,Tf=2120281,Bt=14853961;function rs(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new yl(n);return i.colorSpace=Yt,i}async function N0(r,e=()=>{}){let t=new Kh({canvas:r,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),n=new no,i=new nn,s=new or,a=1,o=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,l=c0(),c=()=>p.post&&(!o||d!==2),h=()=>o&&d===2?768:p.shadow,u=h0(),d=u<0?l:u,p=dr[d],m=p.lite;function _(z,we){let Ee=new Qs,Ke="./assets/"+z+".png";return we?Ee.loadAsync("./assets/lite/"+z+".webp").catch(()=>Ee.loadAsync(Ke)):Ee.loadAsync(Ke)}let[g,v]=await Promise.all([_("surfaces",m),new uu().loadAsync("./assets/lumi.glb")]),M=null;t.shadowMap.enabled=!!p.shadow,t.shadowMap.type=Bl;function b(){M&&M.repeat.set(Math.min(1,a*.425),Math.min(.85,1.98/a))}function E(){let z=r.clientWidth,we=r.clientHeight;if(!z||!we)return;a=z/we;let Ee=u0(z,we,window.devicePixelRatio||1,d,o);(t.getPixelRatio()!==Ee||r.width!==Math.floor(z*Ee)||r.height!==Math.floor(we*Ee))&&t.setDrawingBufferSize(z,we,Ee),b()}E(),n.fog=new pl(16768692,.032);let R=new Es(16771778,2.6);n.add(R,R.target),R.castShadow=!0,R.shadow.mapSize.setScalar(h()||1),Object.assign(R.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:53}),R.shadow.bias=-28e-5,R.shadow.normalBias=.018,R.shadow.camera.updateProjectionMatrix();let D=new Nl(16775935,9937865,1.43);n.add(D);let B=new Es(16767878,1.32);B.position.set(6,3,1),n.add(B);let k=new ta(16749092,1.24,2.26);n.add(k);function V(z,we=1,Ee=we,Ke=g.image){let ze=Ke.width*.5,Pe=Ke.height*.5,Ne=rs(Math.round(ze)-8,Math.round(Pe)-8,(Ye,He,je)=>Ye.drawImage(Ke,z%2*ze+4,(z>>1)*Pe+4,He,je,0,0,He,je));return Ne.wrapS=Ne.wrapT=er,Ne.repeat.set(we,Ee),Ne.anisotropy=Math.min(m?2:8,t.capabilities.getMaxAnisotropy()),Ne}let Q=V(2),G=V(1,1,.48),O=V(3,4,2),re=V(0,.38);g.dispose(),g.image=null;let K=m,ne=0;async function ee(z){let we=++ne;if(z===K)return;let Ee;try{if(Ee=await _("surfaces",z),we!==ne)return;let Ke=[re,G,Q,O];for(let ze=0;ze<Ke.length;ze++){let Pe=Ke[ze],Ne=V(ze,1,1,Ee.image);Pe.dispose(),Pe.image=Ne.image,Pe.anisotropy=Ne.anisotropy,Pe.needsUpdate=!0}K=z}catch{}finally{Ee?.dispose()}}let fe=(z,we,Ee=.83)=>new Si({vertexColors:!0,map:z,bumpMap:z,bumpScale:we,roughness:Ee,side:Pt}),he=new ws({vertexColors:!0,side:Pt}),Ie=fe(Q,.047),oe=fe(G,.021),q=fe(re,.032),J=new Si({vertexColors:!0,roughness:.33,metalness:.35}),W=new Jt({vertexColors:!0,side:Pt}),j=rs(96,96,(z,we)=>{let Ee=z.createRadialGradient(48,48,1,48,48,47);Ee.addColorStop(0,"#fffce8"),Ee.addColorStop(.19,"#ffc45296"),Ee.addColorStop(.52,"#fbce682e"),Ee.addColorStop(1,"#ffb33100"),z.fillStyle=Ee,z.fillRect(0,0,we,we)}),L=rs(64,64,z=>{let we=z.createRadialGradient(32,32,0,32,32,32);we.addColorStop(0,"#112d26cf"),we.addColorStop(1,"#12272200"),z.fillStyle=we,z.fillRect(0,0,64,64)});function P(z,we=0,Ee=0,Ke=0){let ze=new ci;return ze.position.set(we,Ee,Ke),z.add(ze),ze}function I(z,we,Ee,Ke,ze,Pe=16768900){let Ne=new ys(new kr({map:j,color:Pe,transparent:!0,depthWrite:!1,blending:cr}));return Ne.position.set(we,Ee,Ke),Ne.scale.setScalar(ze),z.add(Ne),Ne}function f(z,we,Ee,Ke,ze,Pe){let Ne=new Tt(new Dn(ze,Pe),new Jt({map:L,transparent:!0,depthWrite:!1}));return Ne.rotation.x=-pt/2,Ne.position.set(we,Ee,Ke),z.add(Ne),Ne}let x=new Bi,S=new nr(1,0),T=new Hr(1,12,8),y=new Hr(1,7,5),w=new Vr(1),A=new nr(1,0),C=new Map([[Dt,oe],[Uo,Ie],[Bt,J]]);function H(z,we,Ee,Ke,ze,Pe,Ne,Ye,He,je=!1){let Ut=new Tt(we,je===!0?W:je||C.get(Ee)||he);return Ut.userData.col=Ee,Ut.position.set(Ke,ze,Pe),Ut.scale.set(Ne,Ye,He),z.add(Ut),Ut}let F=(z,we,Ee,Ke,ze,Pe,Ne,Ye,He)=>H(z,x,Ye,we,Ee,Ke,ze,Pe,Ne,He),Y=(z,we,Ee,Ke,ze,Pe,Ne,Ye,He)=>H(z,m&&Math.max(ze,Pe,Ne)<.78?w:S,Ye,we,Ee,Ke,ze,Pe,Ne,He),ue=(z,we,Ee,Ke,ze,Pe,Ne,Ye,He)=>H(z,m?y:T,Ye,we,Ee,Ke,ze,Pe,Ne,He),me=(z,we,Ee,Ke,ze,Pe,Ne,Ye,He=18,je)=>H(z,new Js(ze,Pe,1,m&&He>9?Math.max(9,Math.ceil(He*.65)):He),Ye,we,Ee,Ke,1,Ne,1,je);function Se(z,we,Ee,Ke,ze){let Pe=new Pi(...we),Ne=new Pi(...Ee),Ye=me(z,...Pe.clone().lerp(Ne,.5).toArray(),Ke,Ke,Pe.distanceTo(Ne),ze,6);return Ye.quaternion.setFromUnitVectors(new Pi(0,1,0),Ne.sub(Pe).normalize()),Ye}let de=z=>d0(z,{timber:oe,bright:W,rand:Re}),Ue=new Set([oe,Ie,he,J,W,q,Q,G,O,re,j,L,x,S,T,A,w,y]);function $e(z){let we=[],Ee=[],Ke=[],ze=[],Pe=[],Ne=[],Ye=[],He=[],je=[],Ut=[];function Di($,_e,xe,ae,ie,Z){F($,_e,xe,ae,ie+.095,Z+.09,.09,Dt),F($,_e,xe,ae+.055,ie,Z,.04,16767865,!0),F($,_e,xe,ae+.085,.04,Z,.04,Dt),F($,_e,xe,ae+.08,ie,.04,.04,Dt),F($,_e,xe-Z*.55,ae+.1,ie*1.34,.08,.18,Dt)}function Rn($,_e,xe,ae){let ie=P($,_e,0,xe);ie.scale.setScalar(ae),ie.rotation.y=xe>0?-2.1:-1.05,F(ie,0,.77,0,2.6,1.6,1.9,16771004,Ie);for(let Z=0;Z<10;Z++)F(ie,0,1.64+Z*.093,0,2.56-Z*.25,.1,1.86,16771004,Ie);for(let Z of[-1,1]){F(ie,.75*Z,2.06,0,1.96,.19,2.26,Tf).rotation.z=-Z*.674;for(let te=0;te<6;te++)F(ie,Z*(.17+te*.265),2.63-te*.207,0,.33,.07,2.3,Ft([3707268,4952189,3309694])).rotation.z=-Z*.635;F(ie,Z*1.24,.8,.97,.11,1.65,.11,Dt),Di(ie,.81*Z,.9,1,.42,.61);for(let te=0;te<5;te++)F(ie,.81*Z+.104*(te-2),.37,1.073,.092,.25,.14,Dt);for(let te=0;te<13;te++)Y(ie,.81*Z+Re(-.26,.26),Re(.45,.59),1.16,.065,.062,.087,te%4?is:Bv);for(let te=0;te<4;te++)F(ie,Z*1.25,.18+te*.19,1,.23,.152,.14,Uo);Se(ie,[Z*.06,2.51,1.05],[Z*.97,1.6,1.05],.046,Dt);for(let te=0;te<22;te++)Y(ie,Z*(1.21+Re(-.17,.16)),Re(.12,1.33),1.11,.067,.116,.062,Ft([is,6520904,7833660]))}F(ie,0,.54,1,.6,1.16,.09,Dt),ue(ie,.18,.55,1.06,.045,.045,.045,Bt),F(ie,0,1.6,1,2.6,.12,.1,Dt),Di(ie,0,1.98,1,.32,.35),F(ie,.8,2.43,-.39,.35,1.08,.35,Uo),F(ie,.8,2.98,-.39,.48,.14,.48,Dt)}function xt($,_e,xe,ae,ie=!1){let Z=P($,xe,0,ae),te=ie?5.9:4.1;me(Z,0,te/2,0,.78,1.12,te,16773077,32,Ie);for(let Ae of[.18,te*.77,te])me(Z,0,Ae,0,1.19-.33*Ae/te,1.19-.33*Ae/te,.14,is,18);for(let Ae=0;Ae<88;Ae++){let Ce=Re(0,6.28),ge=Re(.2,te),pe=1.13-ge/te*.34;F(Z,Oe(Ce)*pe,ge,At(Ce)*pe,Re(.125,.29),.087,.02,Ft([13285004,14799272,13347192])).rotation.y=Ce}for(let Ae=0;Ae<3;Ae++)Di(Z,0,.73+Ae*1.19,1.08-Ae*.094,.3,.52);if(ie){me(Z,0,te,0,1.18,1.18,.2,Dt,20),me(Z,0,te+.61,0,.72,.72,1.19,16768915,16,!0);for(let Ae=0;Ae<10;Ae++)me(Z,.76*Oe(Ps*Ae/10),te+.57,.76*At(Ps*Ae/10),.052,.055,1.22,is);te+=1.2}else{let Ae=P(_e,xe,te-.47,ae+1.26);for(let Ce=0;Ce<4;Ce++){let ge=P(Ae);ge.rotation.z=Ce*pt/2,F(ge,0,1.33,0,.084,2.75,.082,Dt),F(ge,-.26,1.73,.004,.48,1.77,.036,16772289),F(ge,-.49,1.73,.017,.032,1.8,.038,Dt);for(let pe=0;pe<7;pe++)F(ge,-.245,.86+pe*.29,.046,.53,.026,.03,Dt)}ue(Ae,0,0,.04,.23,.23,.2,Bt),de(Ae),Ee.push(Ae),me(Z,0,te-.47,.97,.1,.1,.74,Dt).rotation.x=pt/2}me(Z,0,te+.55,0,.07,1.07,1.19,Tf,36),me(Z,0,te+1.12,0,.026,.047,.73,Bt),ue(Z,0,te+1.48,0,.105,.105,.105,Bt)}function zt($,_e,xe,ae,ie){let Z=new lo(_e.map(te=>new Pi(...te)));return H($,new uo(Z,m?Math.max(4,_e.length):Math.max(8,_e.length*3),xe,m?4:7,!1),ae,0,0,0,1,1,1,ie),Z}let tn=($,_e,xe,ae,ie,Z,te,Ae=!1,Ce=Ps)=>H($,new Jn(ie,Z,m?5:8,m?26:48,Ce),te,_e,xe,ae,1,1,1,Ae);function Cn($,_e,xe){let ae=P($,_e,0,xe);ae.rotation.y=-pt/2;for(let ie of[-1,1]){for(let Z=0;Z<7;Z++)F(ae,ie*1.65,.18+Z*.346,0,.47,.344,.75,16773070,Ie);for(let Z of[.08,.26,2.32,2.49])F(ae,ie*1.65,Z,0,.69,.139,.94,Z===2.32?Bt:Uo);for(let Z of[.3,.45])me(ae,ie*1.65,1.32,Z,.087,.101,2.32,Bt);for(let Z=0;Z<19;Z++)ue(ae,ie*1.63,.35+Z*.106,.534,.025,.036,.024,16772529,!0)}for(let ie=0;ie<19;ie++){let Z=(ie+.5)*pt/19;F(ae,1.65*At(Z),2.5+1.65*Oe(Z),0,ie===9?.9:.57,.277,.86,ie===9?Bt:16772825,Ie).rotation.z=Z}for(let ie of[1.39,1.67,1.9])tn(ae,0,2.5,.45,ie,.043,ie===1.39?16770453:Bt,ie===1.39,pt);for(let ie=0;ie<60;ie++){let Z=(ie+.5)*pt/60;F(ae,1.8*At(Z),2.5+1.8*Oe(Z),.46,ie%5?.062:.155,.031,.05,16773038,!0).rotation.z=Z}for(let ie=0;ie<37;ie++){let Z=Re(.48,pt),te=1.92*At(Z),Ae=2.53+1.89*Oe(Z);if(Y(ae,te,Ae,Re(-.3,.35),.215,Re(.12,.28),.32,Ft([7441456,3560233,12371032])),ie%3===0)for(let Ce=0;Ce<Re(3,11);Ce++)H(ae,A,8498499,te+.11*Oe(Ce*2.37),Ae-Ce*.109,.56,.09,.148,.034).rotation.z=.63*Oe(Ce*3.42)}}let Xi=rs(256,256,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#c85f24"),ae.addColorStop(.54,"#ffe7bc"),ae.addColorStop(.93,"#fffbee"),ae.addColorStop(1,"#ffcfa3"),$.fillStyle=ae,$.fillRect(0,0,_e,xe);for(let ie=0;ie<265;ie++){let Z=Re(0,_e);$.strokeStyle=Ft(["#ad331825","#f5712438","#ffffff4e","#ffda6640"]),$.beginPath(),$.moveTo(128+(Z-128)*.64,xe),$.quadraticCurveTo(Z,165,Z+Re(-8,8),Re(-12,111)),$.lineWidth=Re(.35,1.75),$.stroke()}}),jn=rs(256,256,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#737352"),ae.addColorStop(.5,"#c9da89"),ae.addColorStop(1,"#fff770"),$.fillStyle=ae,$.fillRect(0,0,_e,xe),$.strokeStyle="#fff6c083",$.lineWidth=5,$.beginPath(),$.moveTo(128,255),$.lineTo(128,0),$.stroke();for(let ie=0;ie<29;ie++)for(let Z of[-1,1])$.beginPath(),$.moveTo(128,ie*10),$.quadraticCurveTo(128+55*Z,ie*10-14,128+133*Z,ie*10-92),$.strokeStyle="#edff9761",$.lineWidth=1,$.stroke()}),qi=new ws({vertexColors:!0,side:Pt,map:Xi,emissive:4134921}),vi=new ws({vertexColors:!0,side:Pt,map:jn}),hs={value:0};for(let $ of[qi,vi])$.onBeforeCompile=_e=>{_e.uniforms.breeze=hs,_e.vertexShader=`uniform float breeze;
`+_e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float wind=breeze*1.63+position.x*1.7+position.z*1.34;
    transformed.x+=sin(wind)*uv.y*position.y*.013;
    transformed.y+=sin(1.31*wind)*uv.y*.017;
   `)};let ht=rs(512,512,($,_e,xe)=>{let ae=$.createLinearGradient(0,xe,0,0);ae.addColorStop(0,"#b16849"),ae.addColorStop(.44,"#ffd59c"),ae.addColorStop(1,"#ffebe2"),$.fillStyle=ae,$.fillRect(0,0,_e,xe);for(let ie=0;ie<2e4;ie++)$.fillStyle=Ft(["#9c170728","#fffce334","#e643161c"]),$.fillRect(Re(0,_e),Re(0,xe),Re(.4,3.1),Re(.5,4.9))}),Ia=fe(ht,.006,.5);function it($,_e,xe){let ae=[],ie=[],Z=[],te=m?4:7;for(let Ce=0;Ce<=te;Ce++)for(let ge=-1;ge<=1;ge++){let pe=Ce/te,Le=Math.pow(Math.max(.001,Oe(pe*pt)),xe?.87:.52)*(.84+pe*.36);ae.push($*pe,$*(pe*pe*_e+Oe(pe*pt)*.19+.081*Math.abs(ge)*Le+.04*Oe(pe*12)*ge),ge*Le*$*(xe?.26:.178)),ie.push((ge+1)*.5,pe);let Be=Ce*3+ge+1;ge<1&&Ce<te&&Z.push(Be,Be+1,Be+3,Be+1,Be+4,Be+3)}let Ae=new Et;return Ae.setAttribute("position",new Je(ae,3)),Ae.setAttribute("uv",new Je(ie,2)),Ae.setIndex(Z),Ae.computeVertexNormals(),Ae}let Wt=[it(.28,.25),it(.29,-.07),it(.26,.38)],xn=it(.48,.065,!0),vn=[[16737593,16759848,16774346,15488922],[16757033,16738826,16142897,16772245],[8741119,5403903,15236607,16763119],[6875610,5215483,13359871,12875238],[16730423,16760408,16745122,16773079]];function Xn($,_e,xe,ae,ie,Z=!0){let te=P($,_e,0,xe);te.scale.setScalar(ae),te.rotation.y=Re(-.95,.95);let Ae=zt(te,[[0,0,0],[.035,.5,0],[-.08,.86,0],[0,1,0]],.019,4550959);for(let ge=0;ge<4;ge++){let pe=ge*2.4,Le=Ae.getPoint(.2+ge*.146);H(te,xn,ge%2?9026105:5150523,Le.x,Le.y,0,1,1,1,vi).rotation.set(0,-pe,.44)}if(!Z)return;let Ce=P(te,0,1,0);Ce.rotation.z=Re(.2,1.19),Ce.rotation.x=Re(-.4,.4);for(let ge=0;ge<(m?9:14);ge++){let pe=ge*Ps/(m?9:14),Le=.041;H(Ce,Ft(Wt),ie,At(pe)*Le,Re(-.01,.022),Oe(pe)*Le,Re(.77,1.13),1,1.13,qi).rotation.set(Re(-.12,.12),-pe,Re(-.13,.12))}if(ue(Ce,15177750,0,.048,0,.086,.065,.086),ae>1)for(let ge=0;ge<(m?10:23);ge++){let pe=ge*2.4,Le=.018*Math.sqrt(ge);H(Ce,A,16768859,At(pe)*Le,.116-Le*.34,Oe(pe)*Le,.015,.021,.015)}}let kt=new ho([[0,-.04],[.31,-.031],[.52,-.016],[.549,.02],[.514,.08],[.43,.216],[.31,.308],[.163,.361],[0,.374]].map($=>new be(...$)),28);function qn($,_e,xe,ae,ie){let Z=P($,_e,0,xe);Z.scale.setScalar(ae),me(Z,0,.325,0,.099,.173,.691,16769712,14,Ie),ue(Z,0,.558,0,.22,.059,.22,16767895);let te=P(Z,0,.64,0);te.rotation.z=Re(-.19,.19),H(te,kt,ie,0,0,0,1,1,1,Ia),ue(te,0,0,0,.54,.087,.54,16764299);for(let Ae=0;Ae<(m?9:24);Ae++){let Ce=Ae*2.4,ge=Math.sqrt(Ae/(m?9:24))*.48,pe=.374*Math.sqrt(1-(ge/.531)**2),Le=Re(.008,.034);H(te,A,16771511,At(Ce)*ge,pe,Oe(Ce)*ge,Le,.011,Le).rotation.set(0,-Ce,-ge*1.73)}return Z}function Vo($,_e){let xe=[],ae=[],ie=[],Z=[],te=(ge,pe,Le,Be,De,Ze,rt)=>{let ke=xe.length/3,lt=new Xe(Ze),jt=Be*At(De),us=Be*Oe(De);for(let Ar=0;Ar<=rt;Ar++){let Rr=Ar/rt,zf=(1-.996*Rr)*(rt>1?.26+1.58*Math.sin(Rr*2.35):1),kf=Le*Rr*Rr*.64;for(let gc of[-1,1]){xe.push(ge+gc*jt*zf+Oe(De)*kf,Le*Rr*(1.18-Rr*.26)-.018,pe+gc*us*zf-At(De)*kf);let wu=(.24+Rr*.88)*(gc<0?.87:1.1);ae.push(lt.r*wu,lt.g*wu,lt.b*wu),ie.push((gc+1)/2,Rr)}let La=ke+Ar*2;Ar<rt&&Z.push(La,La+1,La+2,La+2,La+1,La+3)}};for(let ge=0;ge<(m?475:1200);ge++){let pe=Re(-9.95,9.95),Le=Re(-5,5);if(Ai(_e,pe)||Math.abs(pe)+.76*Math.max(0,Math.abs(Le)-1.45)>10.25||Math.abs(Le)<1.14)continue;let Be=Re(.09,.38)*Math.min(1,(Math.abs(Le)-.88)*.77);for(let De=0;De<6;De++)te(pe+Re(-.14,.14),Le+Re(-.14,.14),Be*Re(.55,1.56),Re(.012,.046),Re(0,Ps),Ft([9879346,9942081,5606171,3838511,11782716]),1)}for(let ge=0;ge<(m?20:49);ge++){let pe=Re(-8.2,8.2),Le=Ft([-1,1])*Re(2,4.89);if(!Ai(_e,pe))for(let Be=0;Be<9;Be++)te(pe,Le,Re(.25,1.33)*(Math.abs(Le)-1)*.46,Re(.055,.225),Be*2.4,Ft([2126407,3573289,6860343,6589220,10270017]),6)}let Ae=new Et;Ae.setAttribute("position",new Je(xe,3)),Ae.setAttribute("color",new Je(ae,3)),Ae.setAttribute("uv",new Je(ie,2)),Ae.setIndex(Z),Ae.computeVertexNormals();let Ce=new Tt(Ae,he);Ce.receiveShadow=!0,$.add(Ce)}function _i($,_e){for(let[xe,ae]of _e===3?[[-10.43,-2.54],[2.54,10.43]]:[[-10.43,10.43]]){let ie=xe<-9?2.7:0,Z=ae>9?2.7:0,te=[[xe,-1.57],[xe+ie,-5.14],[ae-Z,-5.14],[ae,-1.57],[ae,1.57],[ae-Z,5.14],[xe+ie,5.14],[xe,1.57]],Ae=new tr(te.map(([Ce,ge])=>new be(Ce,-ge)));for(let[Ce,ge,pe,Le]of[[-.09,.39,11394746,q],[-.51,1.66,11047809,Ie]]){let Be=new Gr(Ae,{depth:ge,bevelEnabled:!0,bevelSize:.09,bevelThickness:.08,bevelSegments:3});H($,Be,pe,0,Ce-ge,0,1,1,1,Le).rotation.x=-pt/2}for(let Ce=0;Ce<8;Ce++){let[ge,pe]=te[Ce],[Le,Be]=te[(Ce+1)%8],De=Math.ceil(Math.hypot(Le-ge,Be-pe)*1.6);for(let Ze=0;Ze<De;Ze++){let rt=ge+(Le-ge)*Ze/De,ke=pe+(Be-pe)*Ze/De,lt=Re(.54,1.04);if(Y($,rt,-.96,ke,.79,lt,.76,Ft([9015939,8746600,9471608,7502711]),Ie).rotation.y=Re(0,3),Y($,rt*.979,-2.01,ke*.92,1.05,Re(.7,2.7),.84,7432033,Ie),Y($,rt,-.32,ke,.65,Re(.19,.44),.55,Ft([8494905,5601321,6850101])),ke>2)for(let jt=0;jt<Re(4,17);jt++)H($,A,6397490,rt+.09*Oe(jt),-.34-jt*.155,ke+.74,.115,.212,.08).rotation.z=Oe(jt*3.61)}}}for(let xe=0;xe<46;xe++){let ae=(xe-22.5)*.448;if(Ai(_e,ae)||_e===2&&ae>-.22&&ae<4.3)continue;let ie=P($,ae,.018,.122*Oe(ae)+Re(-.08,.08)),Z=Re(2.02,2.66);ie.rotation.y=pt/2+Re(-.028,.028),F(ie,0,-.032,0,Z,.105,Re(.391,.431),Ft([15320219,16768953,16700061,14330758]),oe);for(let te of[-1,1])me(ie,te*(Z*.5-.156),.022,0,.038,.04,.021,5517347,8),me(ie,te*(Z*.5-.156),.035,0,.023,.026,.017,Bt,8)}for(let xe of[-1,1])for(let ae=0;ae<34;ae++){let ie=Re(-8,8),Z=xe*Re(1.55,4.2),te=Re(.07,.45);Ai(_e,ie)||Y($,ie,te*.35,Z,te*1.28,te,te*1.35,11578004,Ie)}}function Yn($,_e){let xe=P($,_e,-.05,5.2),ae=rs(128,256,(ge,pe,Le)=>{ge.fillStyle="#80b4ae",ge.fillRect(0,0,pe,Le);for(let Be=0;Be<140;Be++){ge.fillStyle=Ft(["#e4ffe594","#f7fff652","#508d9447"]);let De=Re(0,Le),Ze=Re(0,pe),rt=Re(.3,4),ke=Re(10,110);ge.fillRect(Ze,De,rt,ke),ge.fillRect(Ze,De-Le,rt,ke)}});ae.wrapT=Qi,ae.repeat.y=2;let ie=new Dn(1.1,8,12,16),Z=ie.attributes.position;for(let ge=0;ge<Z.count;ge++){let pe=4-Z.getY(ge);Z.setZ(ge,.29*(1-Math.exp(-2*pe))+.042*Oe(ge*3.866)),Z.setX(ge,Z.getX(ge)*(1+pe*.055))}let te=rs(2,128,(ge,pe,Le)=>{let Be=ge.createLinearGradient(0,0,0,Le);Be.addColorStop(0,"white"),Be.addColorStop(.37,"#ddd"),Be.addColorStop(1,"black"),ge.fillStyle=Be,ge.fillRect(0,0,pe,Le)}),Ae=new Tt(ie,new Jt({map:ae,alphaMap:te,transparent:!0,opacity:.84,side:Pt,depthWrite:!1}));Ae.position.y=-3.96,xe.add(Ae),Ke.push(ae);let Ce=P(xe);F(Ce,0,.063,-.59,1.07,.048,1.18,9094840);for(let ge=0;ge<28;ge++)Y(Ce,Re(-.61,.61),.016,Re(-.4,.21),.13,.098,.14,15660251,!0);de(Ce)}function On($,_e,xe,ae,ie){let Z=P($,_e,ae,xe),te=P(Z);me(te,0,.054,0,.62,.69,.1,Uo,16),me(te,0,.113,0,.5,.55,.053,is,16);let Ae=P(Z,0,1.16,0),Ce=P(Ae);if(H(Ce,new Vr(.245),16769944,0,0,0,.74,1.6,.74,!0),H(Ce,new Jn(.455,.02,6,32),16771500,0,0,0,1,1,1,!0),ie===2){me(te,0,1.95,0,.25,.42,.48,Bt);for(let ge of[-.64,.64])F(te,ge,1.14,0,.12,2.3,.16,Dt);F(te,0,2.25,0,1.69,.16,.28,Tf)}ie!==5&&(Z.rotation.y=-pt/2),de(te),de(Ce),I(Ae,0,0,0,2.25),Pe.push({jewel:Ae,i:ie,glyph:Z})}for(let[$,{x:_e,z:xe}]of pn.entries()){let ge=function(De,Ze=1.35){let rt=P(ae);return je.push({g:rt,i:$,pos:De,r:Ze}),rt},ae=P(z,_e,0,xe),ie=P(ae),Z=P(ae),te=P(ae);Ye.push(ae);let Ae=P(ae);_i(Ae,$),de(Ae),Vo(Ae,$);let Ce=[new li(new Pi(1,0,0),9.03-_e),new li(new Pi(-1,0,0),9.03+_e)];if(Ae.children.forEach(De=>{De.material=De.material.clone(),De.material.clippingPlanes=Ce}),we.push({i:$,g:ie}),$===0){let De=ge(4,.69);Cn(De,4,0),de(De),Rn(te,1.64,4.29,1.37),xt(Z,ae,5.2,-4.15)}if($===1&&(xt(Z,ae,2.86,-4.05),Rn(te,6,4.17,1.15),Rn(Z,-3.75,-4.36,1.09)),$===2){Rn(Z,4.35,-4.32,1.43);let De=ge(2.6,1.84);for(let ke=0;ke<5;ke++){F(De,2.6,.217+ke*.436,0,3.29,.428,3.96,11513507,Ie);for(let lt of[-1,1])F(De,2.6,.213+ke*.435,lt*1.98,3.34,.089,.1,Bt)}for(let ke of[-1,1])F(De,1,1.08,ke*1.82,.25,2.17,.276,Dt);F(De,2.6,2.147,0,3.43,.079,4.02,Dt);let Ze=P(De,.948,1.09,0);Ze.rotation.y=-pt/2;for(let ke of[.56,.68,.76])tn(Ze,0,0,0,ke,.026,Bt);for(let ke=0;ke<24;ke++){let lt=ke*pt/12;F(Ze,.618*At(lt),.618*Oe(lt),.033,ke%3?.058:.143,.026,.037,16765793,!0).rotation.z=lt}for(let ke of[-1,1])for(let lt=0;lt<3;lt++)F(Ze,1.22*ke,.35*(lt-1),.013,.074,.074,.054,16767618,!0).rotation.z=.785;for(let ke of[.36,2.36])F(Ze,.216*At(ke),.216*Oe(ke),.054,.52,.047,.056,Bt).rotation.z=ke;ue(Ze,0,0,.083,.073,.073,.069,16771728,!0),de(De);let rt=P(ae);qn(rt,-1.15,0,2,14756896),rt.scale.y=.224,we.push({i:$,g:rt}),de(rt),tn(ie,-1.15,.4,0,.69,.021,16772507,!0).rotation.x=pt/2,we.push({i:$,g:I(ae,-1.15,.48,0,1.29)})}$===3&&(xt(Z,ae,5.3,-4.23),On(ae,-5,0,0,5)),$===4&&(xt(Z,ae,5.8,-4.1,!0),Rn(te,3,4.25,1.26));for(let De of[-1,1]){let Ze=De>0?te:Z,rt=Ft(vn[$]);for(let ke=0;ke<(m?14:22);ke++){let lt=Re(-8.4,8.4),jt=De*Re(1.32,4.63);Ai($,lt)||Math.abs(lt+pn[$].x-Ri[$].x)<1.54||Xn(Ze,lt,jt,Re(.2,.78),Ft(vn[$]))}for(let ke=0;ke<6;ke++){let lt=Re(-7.24,7.24),jt=De*Re(3.55,5.07);Ai($,lt)||Math.abs(lt+pn[$].x-Ri[$].x)<1.54||Xn(Ze,lt,jt,Re(.74,2.14),ke%3?rt:Ft(vn[$]))}for(let ke=0;ke<12;ke++){let lt=Re(-8.68,8.68),jt=De*Re(2.03,4.37);Ai($,lt)||Math.abs(lt+pn[$].x-Ri[$].x)<1.54||qn(Ze,lt,jt,Re(.212,.74)*Math.min(2,Math.abs(jt)-1.4),Ft([15746592,15160622,16357160]))}for(let ke=0;ke<3;ke++){let lt=-5.8+ke*.63;Xn(Ze,lt,De*(2.04+ke*.31),.67+.21*ke,vn[$][ke])}for(let ke of[-3.05,3.72]){let lt=De*3.88;me(Ze,ke,2.65,lt,.066,.123,5.45,Dt);for(let jt of[4.73,5.32])me(Ze,ke,jt,lt,.109,.109,.09,Bt)}}for(let De of[-3.05,3.72]){let Ze=zt(Z,[[De,5.31,-3.88],[De+.21,4.02,0],[De,5.31,3.88]],.018,4663331);for(let rt=0;rt<16;rt++){let ke=Ze.getPoint((rt+.5)/16);me(Z,ke.x,ke.y-.064,ke.z,.031,.055,.13,Dt,8),ue(Z,ke.x,ke.y-.18,ke.z,.072,.102,.072,16773037,!0);let lt=I(ae,ke.x,ke.y-.18,ke.z,.83);Ut.push({g:lt,i:$})}}let[pe,Le]=eu[$];On(ae,pe,Le,$===2?2.18:0,$),de(ie),de(te),de(Z),je.push({i:$,g:te,foreground:!0}),Yn(ae,$%2?-4.83:1.81);for(let De of[-1,1])for(let Ze of[-5,5])f(ae,Ze,.031,De*3.78,7.25,3.18);let Be=P(ae);for(let De=0;De<18;De++){let Ze=Re(-8,8),rt=Ft([-1,1])*Re(1.49,2.8);Ai($,Ze)||Xn(Be,Ze,rt,Re(.33,1.43),16777199)}if(de(Be),Ne.push(Be),tu[$].forEach(([De,Ze,rt=0],ke)=>{let lt=P(ae,De,.55,Ze),jt=P(lt);lt.userData.height=rt,ue(jt,0,0,0,.107,.176,.105,16774591,!0);for(let us of[-1,1])ue(jt,us*.113,.084,0,.084,.117,.026,16764513,!0).rotation.z=-us*.58;de(jt),I(lt,0,0,0,1.52),ze.push(lt)}),$<4){let De=P(z,_e+10,.09,xe),Ze=P(De);for(let rt of[-1,1]){F(Ze,rt*.93,0,.1,2.06,.075,.142,16769688,!0);for(let ke=0;ke<10;ke++)Y(Ze,rt*(.14+ke*.18),.07,.21,.024,.096,.024,16774844,!0)}for(let rt of[-1,1])F(Ze,rt*1.05,-.15,0,.23,.36,.61,Bt),F(Ze,rt*1.05,-.14,.34,.16,.11,.12,16771227,!0);de(Ze),I(De,0,.1,.2,3.3),He.push(De)}}let Er=P(z),hc=[],Ho=[],Of=[],yu=16766595,Vv=4425593,uc=8844543,dc=($,_e,xe,ae,ie=.34)=>{tn($,_e,xe,ae,ie,.039,yu,!0).rotation.x=pt/2,tn($,_e,xe-.01,ae,ie+.072,.028,Bt).rotation.x=pt/2;for(let Z=0;Z<4;Z++)Y($,_e+(ie+.075)*At(Z*pt/2),xe,ae+(ie+.075)*Oe(Z*pt/2),.06,.09,.06,16773051,!0)},pc=($,_e,xe)=>{let ae=P(Er,$,_e,xe);return hc.push(ae),ae};function J0($,_e,xe,ae){let ie=P($,_e,0,xe),Z=[[11354964,16089709,16172177],[10769191,15504180,16237650],[6388854,12572091,16774606],[6705800,11766717,16760739],[2385497,8302173,14276729]][ae];for(let te=0;te<7;te++){let Ae=te*2.4;zt(ie,[[0,1,0],[.43*At(Ae),.19,.45*Oe(Ae)],[1.43*At(Ae),-.06,1.33*Oe(Ae)]],.126,Dt,oe)}for(let te=0;te<8;te++){let Ae=te*2.4,Ce=Re(1.6,3.23),ge=Re(3.4,5.38),pe=Ce*At(Ae),Le=Ce*Oe(Ae),Be=[[0,0,0],[.31,1.6,.02],[.27+pe*.22,2.47,Le*.32],[pe*.73,ge-.82,Le*.74],[pe,ge,Le]];zt(ie,Be,te===0?.275:.134,Dt,oe);for(let De=0;De<3;De++){let Ze=pe+Re(-.81,.81),rt=ge+Re(-.5,.39),ke=Le+Re(-.81,.81);Se(ie,Be[3],[Ze,rt,ke],.051,Dt);for(let lt=0;lt<(m?11:23);lt++){let jt=lt*2.4,us=Re(.22,1.26),Ar=Re(-.31,.46)-us*.32;H(ie,xn,Z[Ar>.01?2:Ar>-.42?1:0],Ze+At(jt)*us,rt+Ar,ke+Oe(jt)*us,Re(1.15,2.1),Re(.96,1.8),1,vi).rotation.set(Re(.76,2.3),-jt,Re(-1,1),"YXZ")}}if(te%2===0){let De=ge-Re(1.34,2.24);Se(ie,[pe,ge,Le],[pe,De,Le],.014,Bt),me(ie,pe,De,Le,.109,.11,.26,16768393,8,!0);for(let Ze of[-.14,.14])me(ie,pe,De+Ze,Le,.14,.14,.06,Bt,8)}}}for(let{x:$,z:_e,y:xe,sign:ae,i:ie}of Ri){let Z=pc($,xe,_e),te=P(Z),Ae=new tr;for(let pe=0;pe<90;pe++){let Le=pe*Ps/90,Be=1.02+.017*Oe(7*Le)+.012*At(11*Le);Ae[pe?"lineTo":"moveTo"](5.62*Be*At(Le),4.52*Be*Oe(Le))}for(let[pe,Le,Be,De]of[[.29,-.07,q,11058563],[xe+1.92,-.43,Ie,8549991]]){let Ze=new Gr(Ae,{depth:pe,bevelEnabled:!0,bevelThickness:.074,bevelSize:.11,bevelSegments:2});H(te,Ze,De,0,Le-pe,0,1,1,1,Be).rotation.x=-pt/2}for(let pe=0;pe<(m?52:100);pe++){let Le=pe*Ps/100,Be=At(Le)*5.62,De=Oe(Le)*4.52;if(Sa(Be)<1.2&&ae*De>0)continue;let Ze=Re(.9,2.4);H(te,new nr(1,m?0:1),Ft([9798257,11772812,7893606]),Be,-Ze-.33,De,.64,Ze,.61,Ie).rotation.y=Le,Y(te,Be,-.24,De,.51,.32,.48,Ft([5665072,8690999,5400131]));for(let rt=0;rt<Re(3,14);rt++)H(te,xn,Ft([5141053,7379259,11843148]),Be*1.095+.12*Oe(rt*2),-.28-rt*.21,De*1.13,.89,.86,1,vi).rotation.set(pt,Le,Oe(rt)*.67)}for(let pe=0;pe<46;pe++){let Le=pe*Ps/46,Be=Re(.63,.95),De=At(Le)*Be*5.6,Ze=Oe(Le)*Be*4.48;Sa(De)<1.46||Sa(Ze)<1.22||Xn(te,De,Ze,Re(.23,1.05),Ft(vn[ie]),pe%3!==0)}for(let pe=0;pe<(m?144:330);pe++){let Le=pe*2.4,Be=Math.sqrt(Re(.17,.98)),De=5.53*At(Le)*Be,Ze=4.48*Oe(Le)*Be;if(Sa(Ze)<.96||Sa(De)<1.13)continue;let rt=H(te,xn,Ft([5278024,7507765,9942324,9807178]),De,.016,Ze,.36,Re(.23,1),.7,vi);rt.rotation.y=pe*2.4,rt.rotation.z=.56*Oe(pe*1.4),pe%6===0&&ue(te,De,.16,Ze,.057,.062,.056,Ft([16768426,16767869,16774340]))}J0(te,-2.35,-ae*2.25,ie);for(let pe of[-1,1]){let Le=pe*.71;zt(te,Array.from({length:23},(Be,De)=>[Le+.043*Oe(De*1.14),-xe+(xe+.76)*De/22,ae*4.93]),.069,is);for(let Be=0;Be<xe*3;Be++){let De=H(te,xn,9616980,Le,-Be/3,ae*5.04,.94,1.1,1,vi);De.rotation.z=pe*1.16,De.rotation.y=ae*.36}for(let Be of[-xe+.27,.44])me(te,Le,Be,ae*4.93,.106,.106,.156,Bt)}for(let pe=0;pe<xe/.34;pe++){let Le=-pe*.34;Se(te,[-.84,Le,ae*4.94],[.84,Le,ae*4.94],.062,pe%4?Dt:Bt)}for(let pe=0;pe<16;pe++)F(te,0,-xe-.087,ae*(4.43+pe*.371),3.16,.17,.365,14003591,oe);dc(te,0,.07,ae*3.48,.5),dc(te,0,-xe+.07,ae*5.66,.55),de(te),f(Z,-2.35,.042,-ae*2.25,5.9,5),I(Z,0,-xe+.48,ae*5.18,1.66);let Ce=P(Z,2.34,0,-ae*3.85);Ce.rotation.y=ae===1?pt:0,Ce.translateZ(-5.2),Yn(Ce,0);let ge=new kr({map:j,color:15990777,transparent:!0,depthWrite:!1,opacity:.19});for(let pe=0;pe<7;pe++){let Le=new ys(ge);Z.add(Le),Le.position.set(2.34+Re(-1.5,1.5),-5-Re(0,3),-ae*4.5),Of.push(Le)}}for(let[$,_e]of Eo.entries()){let xe=pc((_e[0]+_e[1])/2,0,_e[2]+(_e[5]||0)*.5),ae=P(xe,-xe.position.x,0,-xe.position.z),ie=$===0?36:128;for(let Z=0;Z<ie;Z++){let te=(Z+.5)/ie,Ae=fi(_e,Z/ie),Ce=fi(_e,(Z+1)/ie),ge=fi(_e,te),pe=P(ae,ge.x,ge.y-.079,ge.z);pe.rotation.y=-Math.atan2(Ce.z-Ae.z,Ce.x-Ae.x);let Le=Math.hypot(Ce.z-Ae.z,Ce.x-Ae.x);F(pe,0,0,0,Le+.002,.16,Re(2.78,2.93),Ft([11831401,13673343,15187856,12881512]),oe).rotation.z=Math.atan2(Ce.y-Ae.y,Le);for(let Be of[-1,1])me(pe,0,.09,Be*1.155,.029,.034,.021,Bt,6),Z%5===0&&(me(pe,0,.39,Be*1.31,.059,.083,1.16,Dt,8),me(pe,0,.91,Be*1.31,.09,.09,.12,Bt,8),Z%15===0&&ue(pe,0,1.05,Be*1.31,.085,.117,.085,16768392,!0))}for(let Z of[-1,1])for(let te of[.82,-.22]){let Ae=Array.from({length:61},(Ce,ge)=>{let pe=fi(_e,ge/60),Le=fi(_e,ge/60+.001),Be=Math.atan2(Le.z-pe.z,Le.x-pe.x);return[pe.x-Z*1.31*Oe(Be),pe.y+te-.077*Sa(Oe(pt*ge*ie/300)),pe.z+Z*1.31*At(Be)]});zt(ae,Ae,te>0?.028:.105,9398085,oe)}de(xe)}for(let $ of Yl){let _e=pc(($[0]+$[1])/2,0,$[2]),xe=P(_e,-_e.position.x,0,-_e.position.z),ae=Array.from({length:80},(ie,Z)=>{let{x:te,y:Ae,z:Ce}=fi($,Z/79,!0);return[te,Ae-.09,Ce]});zt(xe,ae,.11,13599563,J),zt(xe,ae.map(([ie,Z,te])=>[ie,Z+.087,te]),.034,16768898,!0),zt(xe,ae.map(([ie,Z,te])=>[ie,Z-.42,te]),.068,is);for(let ie=0;ie<80;ie+=2){let[Z,te,Ae]=ae[ie];me(xe,Z,te-.25,Ae,.046,.046,.37,Bt,8),ie%10===6&&(me(xe,Z,te-1.04,Ae,.086,.108,1.16,is),ue(xe,Z,te-1.66,Ae,.11,.16,.11,yu,!0))}for(let ie of[0,79]){let[Z,te,Ae]=ae[ie];dc(xe,Z,te+.116,Ae,.76);for(let Ce=0;Ce<3;Ce++){let ge=ae[ie?79-Ce:Ce];Y(xe,ge[0],ge[1]+.42,ge[2],.059,.093,.059,16772511,!0)}I(_e,Z-_e.position.x,te+.42,Ae-_e.position.z,1.94)}de(xe)}for(let $ of ql){let[_e,xe,ae,ie]=$,Z=(xe-_e)/2/Oe(.87),te=Z*At(.87)+1.31,Ae=pc((_e+xe)/2,ie,ae),Ce=P(Ae);for(let Le of[-1,1]){let Be=Le*(xe-_e)*.5;for(let De of[-1,1]){let Ze=[[Be,0,De*1.52],[Be*.95,te*.61,De*1.32],[Be*.66,te,De*.65],[0,te+.22,0]];zt(Ce,Ze,.141,Dt,oe),zt(Ce,Ze.map(([rt,ke,lt])=>[rt,ke+.145,lt]),.033,Bt),me(Ce,Be,.21,De*1.52,.21,.32,.42,Uo)}dc(Ce,Be,.08,0,.57)}tn(Ce,0,te,0,.22,.065,Bt),de(Ce);let ge=P(Ae,0,te,0),pe=P(Ae);me(ge,0,-.5,0,.046,.046,1,Dt,10),de(ge),tn(pe,0,0,0,.22,.047,yu,!0),de(pe),I(pe,0,0,0,1.51),Ho.push({line:$,g:Ae,rope:ge,hook:pe,H:te})}let Mu=P(Er,17,.08,-28),bu=P(Mu);me(bu,0,0,0,1.24,1.27,.16,is);for(let $ of[.49,.79,1.16])tn(bu,0,.093,0,$,.024,uc,!0).rotation.x=pt/2;de(bu);let $0=I(Mu,0,.34,0,2.8,uc),fc=P(Er),Ff=P(fc);for(let $ of[.42,.33,.24])tn(Ff,0,.05,0,$,.017,uc,!0).rotation.x=pt/2;de(Ff),I(fc,0,.73,0,2.25,uc);let Su=P(Mu,0,.14,0);for(let $=0;$<6;$++){let _e=$*pt/3;H(Su,xn,9764852,.7*At(_e),.04,.7*Oe(_e),.76,.94,.16,!0).rotation.set(pt/2,0,_e-pt/4)}de(Su);let Q0=Array.from({length:19},()=>{let $=new Tt(A,new Jt({color:16768641}));return Er.add($),$});function e1($,_e,xe){Er.visible=xe<.66,hc.forEach(ae=>ae.visible=Math.hypot(ae.position.x-$.x,ae.position.z-$.z)<(m?24:o?35:54)),Of.forEach((ae,ie)=>{ae.scale.setScalar(4+Oe(_e+ie)),ae.position.y=-6.3+1.55*Oe(ie*4.1+_e*.75)});for(let{line:ae,g:ie,rope:Z,hook:te,H:Ae}of Ho){let Ce=$.swing?.line===ae,ge=Ce?$.x-ie.position.x:ae[$.x>ie.position.x?1:0]-ie.position.x;te.position.set(ge,Ce?$.y-ie.position.y+1.31:1.31+.05*Oe(_e*2.4),0);let pe=te.position.clone().sub(Z.position);Z.scale.y=pe.length(),Z.quaternion.setFromUnitVectors(new Pi(0,-1,0),pe.normalize())}Q0.forEach((ae,ie)=>{if(ae.visible=!!$.rail,$.rail){let Z=(_e*2.5+ie*.05263)%1,te=fi($.rail.line,Mt($.rail.t-$.rail.d*.073*Z,0,1),!0);ae.position.set(te.x+.21*Z*Oe(ie*13),te.y+.61*Z*(1-Z),te.z+.31*Z*At(ie*5)),ae.scale.setScalar(.05*(1-Z))}}),Su.rotation.y=$.env*1.68,$0.material.opacity=$.wind?1:.5+.15*Oe(_e*3),fc.visible=!!$.echo,$.echo&&fc.position.set($.echo.x,$.echo.y+.19,$.echo.z)}let Bf=I(z,85.8,6.58,-4.1,7),Wo=P(z,85.8,6.58,-4.1);for(let $=0;$<8;$++){let _e=new Tt(new ao(.88,23,10,1,!0),new Jt({color:16770725,transparent:!0,opacity:.115,depthWrite:!1,blending:cr,side:Pt})),xe=P(Wo);xe.rotation.y=$*pt/4,_e.rotation.z=pt/2,_e.position.x=11.5,xe.add(_e)}let mc=P(z,4,1.76,0),Tu=new Tt(new so(1,48),new Jt({color:16770967,transparent:!0,opacity:.23,side:Pt,depthWrite:!1,blending:cr}));return mc.rotation.y=-pt/2,Tu.scale.set(1.49,1.85,1),mc.add(Tu),I(mc,0,0,0,3.8),{root:z,tick($,_e,xe,ae,ie){hs.value=_e,Ee.forEach((Z,te)=>Z.rotation.z+=($.freeze?0:xe)*(.24+.15*te+($.flags[[0,1,3][te]]?.59:0))),Ke.forEach((Z,te)=>Z.offset.y=_e*(.64+te*.04)),ze.forEach((Z,te)=>{Z.visible=!$.collected.has(te)&&!$.side,Z.position.y=Z.userData.height+.71+.138*Oe(_e*2.28+te),Z.rotation.y=.62*Oe(_e*2.93+te)}),Pe.forEach(({jewel:Z,i:te,glyph:Ae})=>{Ae.visible=ae<.62,Z.position.y=(te===2?1:1.21)+.084*Oe(_e*2.3+te),Z.rotation.y=_e*1.23,Z.visible=te===5?!$.twin&&!$.flags[3]:!$.flags[te]}),He.forEach((Z,te)=>{Z.visible=ae>.76&&$.flags[te]&&Math.abs(Z.position.x-$.x)<13,Z.scale.setScalar(Mt((ae-.76)*5.6,0,1)),Z.position.z=5.24,Z.children[1].material.opacity=.6+.29*Oe(_e*3)}),mc.visible=$.flags[0]&&$.i===0&&ae<.5,Tu.material.opacity=.19+.09*Oe(_e*3.9),Bf.material.opacity=.16+ie*.84,Wo.visible=ie>0,Wo.rotation.y=_e*.58,Wo.scale.setScalar(ie),Ne.forEach((Z,te)=>{Z.scale.y=.001+Math.max(ie,$.flags[te]?.54:0),Z.visible=Z.scale.y>.01})},cull($,_e,xe,ae,ie,Z,te,Ae){Ye.forEach((Ce,ge)=>{Ce.visible=xe>.66?Math.abs(ge-$.i)<2:Math.hypot(Ce.position.x-ae,Ce.position.z-ie)<(m?23:o?33:50)}),we.forEach(({g:Ce,i:ge})=>Ce.visible=xe<.66),e1($,_e,xe),Bf.visible=Wo.visible=$.i===4&&Ae>0,je.forEach(({g:Ce,i:ge,pos:pe,r:Le,foreground:Be})=>{Be?Ce.visible=xe<.66&&!($.i===ge&&Z.z>2.4&&$.v+Z.z>3.15&&$.v<4.5&&Z.y<4.75&&!te.final):Ce.visible=xe<.61&&!($.i===ge&&Sa($.v)<2&&Math.abs(pe-$.u)<Le+Math.abs(Z.x)*.92&&(pe-$.u)*Z.x>0)}),Ut.forEach(({g:Ce,i:ge})=>Ce.visible=xe<.62&&ge===$.i)}}}let yt={value:-2},wt={value:100},dt={value:new Pi},Ge={value:new be},nt=new WeakSet;function ft(z){z.traverse(we=>{let Ee=we.material;if(!we.isMesh||!Ee||Ee.transparent||nt.has(Ee))return;nt.add(Ee);let Ke=Ee.onBeforeCompile,ze=Ee.customProgramCacheKey();Ee.customProgramCacheKey=()=>ze+"-windvale",Ee.onBeforeCompile=function(Pe,Ne){Ke.call(this,Pe,Ne),Object.assign(Pe.uniforms,{groundCut:yt,eyeDepth:wt,heroUV:dt,windowSize:Ge}),Pe.fragmentShader=`uniform float groundCut;uniform float eyeDepth;uniform vec3 heroUV;uniform vec2 windowSize;
`+Pe.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      if (eyeDepth>0. && 1./gl_FragCoord.w < eyeDepth-.08) {
        vec2 delta=(gl_FragCoord.xy-heroUV.xy)/windowSize.y;
        float keep=smoothstep(.105,.25,length(delta));
        if(delta.y>groundCut&&keep<fract(dot(gl_FragCoord.xy,vec2(.375,.625))))discard;
      }`)}})}for(let z of[oe,J,he,Ie,W])ft(new Tt(x,z));let Vt=[],We=-1,mt=null;function gt(){if(!(We<0)){if(We===0)$h(mt.root,Ue,[M]),mt=null,M=null;else{let z=Vt[We];$h(z.root,Ue,[z.sky,z.panorama,...z.extra]),Vt[We]=null}n.background=null,t.renderLists.dispose(),We=-1}}function ii(z){if(z!==We){if(gt(),We=z,Go=0,pu=32140+z*317,z)Vt[z]=R0(z,{camera:i,scene:n,group:P,batch:de,mesh:H,box:F,rock:Y,orb:ue,beam:Se,cyl:me,glow:I,texture:rs,rand:Re,timber:oe,metal:J,slate:Ie,lite:m,core:Ue,release:$h,reseed:we=>{pu=we}}),n.background=Vt[z].sky;else{mt=$e(P(n)),ft(mt.root);let we=mt;n.background=new Xe(16768692),_("garden",m).then(Ee=>{if(we!==mt){Ee.dispose();return}Ee.colorSpace=Yt,M=Ee,b(),n.background=Ee}).catch(()=>{})}n.fog.color.set(z===1?5532051:z===2?7755928:16768692)}}let ri=v.scene;ri.traverse(z=>{if(!z.isMesh)return;z.castShadow=z.receiveShadow=!0;let we=z.material;/wool|lining|silk/.test(we.name)&&(we.map=we.bumpMap=O,we.bumpScale=.016,we.roughness=.87,we.color.multiplyScalar(2.34)),we.name.includes("leather")&&(we.bumpMap=G,we.bumpScale=.014,we.roughness=.54)});let X=P(n),Ht=P(X);Ht.add(ri);let on={};ri.traverse(z=>{z.isBone&&(on[z.name]=z,z.userData.base=z.quaternion.clone())});let Nt=f(n,0,.04,0,1.28,1.12),Tr=I(Ht,.42,.26,.14,.94),si=17,gi=new Et,Us=new Float32Array(si*6),Ea=[];for(let z=2;z<si*2;z+=2)Ea.push(z-2,z,z+1,z+1,z-1,z-2);gi.setIndex(Ea),gi.setAttribute("position",new Lt(Us,3));let os=new Tt(gi,new ws({color:16723228,side:Pt}));os.frustumCulled=!1,Ht.add(os);let ko=[];for(let z=0;z<si;z++)ko.push(z/12,0,z/12,.18);gi.setAttribute("uv",new Je(ko,2)),os.material.map=O,os.castShadow=!0;let Aa=540,xi=new Float32Array(Aa*3),Ra=[];for(let z=0;z<Aa;z++)Ra.push([Re(-13,13),Re(-2,8),Re(-11,11)]);let Os=new Et;Os.setAttribute("position",new Lt(xi,3));let ls=new Zs(Os,new Ss({size:.102,map:j,transparent:!0,depthWrite:!1,opacity:.92,color:16771997,blending:cr}));ls.frustumCulled=!1,n.add(ls);let ji=new Pi,wr=new Pi,cs=new Pi,Fs=pt/2,Ca=0,Go=0,Uf=0,cc=0,N=new nn,se=new Pn,ce=new bi(1,1,{depthTexture:new Ks(1,1),type:Ti});ce.texture.colorSpace=Yt;let ve=new no,le=new or(-1,1,1,-1,0,2),Te={src:{value:ce.texture},depth:{value:ce.depthTexture},px:{value:new be},focus:{value:5},fold:{value:0},tint:{value:new U(1,1,1)},hurt:{value:0},dark:{value:0}},Ve=new ui({uniforms:Te,depthTest:!1,depthWrite:!1,vertexShader:`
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
 }`});ve.add(new Tt(new Dn(2,2),Ve));let qe=[[1.03,1.02,1],[1.16,.99,.94],[1,.98,1.22],[.83,1.08,1.19],[1.14,.91,.96]];function Qe(z,we,Ee,Ke,ze,Pe){let Ne=r.width,Ye=r.height;if(!c()){t.setRenderTarget(null),t.render(n,i);return}ce.setSize(Ne,Ye),Te.focus.value=z,Te.fold.value=we,Te.px.value.set(1/Ne,1/Ye),Te.tint.value.lerp(new Pi(...qe[Ee]).multiplyScalar(1+.14*Pe),.055),Te.hurt.value=Ke,Te.dark.value=ze?1:0,t.setRenderTarget(ce),t.render(n,i),t.setRenderTarget(null),t.render(ve,le)}function st(z,we,Ee,Ke){let ze=z.level||0,Pe=ze===1;ii(ze),cc+=we;let Ne=cc,Ye=z.fold,He=ze||Ee.night,je=z.flags[4]?Mt(Ke/4,0,1):0,Ut=z.speed>.008&&z.ground;Ut&&(Ca+=we*13),Fs+=Math.atan2(Oe(Math.atan2(...z.dir)-Fs),At(Math.atan2(...z.dir)-Fs))*(1-Math.exp(-we*15)),X.position.set(z.x,z.y+.055,z.z),Ht.rotation.y=Fs;let Di=z.terrain?.h??-10;Nt.position.set(z.x,Di+.096,z.z),Nt.scale.setScalar(Mt(1-.14*(z.y-Di),.18,1)),Nt.visible=!z.swing&&!z.climbing&&!z.rail&&Di>-9,Ht.position.y=Ut?.056*Math.abs(At(Ca)):.017*Oe(Ne*2.6);let Rn=Ut?Oe(Ca):0,xt=(it,Wt,xn=0)=>{let vn=on[it];vn.quaternion.copy(vn.userData.base).multiply(se.setFromEuler(new kn(Wt,0,xn)))};if(xt("Boot_L",z.ground?Rn*.69:.68),xt("Boot_R",z.ground?-Rn*.69:-.32),xt("Arm_L",z.swing?-2.53:-Rn*.51),xt("Arm_R",z.swing?-.65:Rn*.39),xt("Lantern",-.58*Rn),xt("Head",.052*Oe(Ne*1.9),.045*Oe(Ne*1.8)),xt("Chest",Ut?-.095:0),z.climbing){let it=Oe(9*z.y);xt("Arm_L",-2.69+.37*it),xt("Arm_R",-2.69-.37*it),xt("Boot_L",.36+.51*it),xt("Boot_R",.36-.51*it)}z.wet&&(xt("Chest",-.75),xt("Arm_L",Oe(Ne*4),.78),xt("Arm_R",-Oe(Ne*4),-.78),xt("Boot_L",.5*Oe(Ne*6)),xt("Boot_R",-.5*Oe(Ne*6))),z.rail&&(xt("Arm_L",-.15,1.04),xt("Arm_R",-.19,-1.13),xt("Boot_L",.47),xt("Boot_R",-.42),xt("Chest",-.31,.16*Oe(Ne*5))),z.swing&&(xt("Arm_R",-2.52),xt("Boot_R",.32),xt("Chest",.22*At(z.swing.t*pt))),z.dash>0&&xt("Chest",-.44),z.slam&&xt("Chest",-.68),Tr.material.opacity=.73+.12*Oe(Ne*11);for(let it=0;it<si;it++){let Wt=it/(si-1),xn=Wt*8-Ne*7,vn=(z.rail?1.84:Ut||z.swing?1.28:.84)*Wt,Xn=-.26-.65*Wt+.16*Wt*Oe(xn*.67),kt=.86+Wt*(Ut||z.rail||z.swing?.045:-.38)+Wt*.13*Oe(xn),qn=-.2-vn;Us.set([Xn,kt+.085,qn,Xn+.06*Oe(xn),kt-.11,qn-.053],it*6)}gi.attributes.position.needsUpdate=!0,gi.computeVertexNormals(),ze||mt.tick(z,Ne,we,Ye,je);let zt=m?160:Aa;Os.setDrawRange(0,zt);for(let it=0;it<zt;it++){let[Wt,xn,vn]=Ra[it],Xn=z.turn?1-Math.abs(.5-Ye)*2:0;xi[it*3]=Wt+.44*Oe(Ne+it)+Xn*Oe(it*4),xi[it*3+1]=Pe?9-(xn+2+Ne*(1.5+it%4*.27))%12:(xn+2+Ne*(.114+je*.25))%10-2,xi[it*3+2]=vn+.41*At(Ne+it)}Os.attributes.position.needsUpdate=!0,ls.material.color.set(Pe?13301247:ze?16759551:16771997),ls.material.size=(Pe?.208:.135)+.29*je+Oe(Ye*pt)*.45;let tn=Ee.final?Mt(Ke/5,0,1):0,Cn=z.x,Xi=z.z,jn=Mt((z.wet?.26:z.hanging?.19:z.climbing?.23:z.rail?.43:z.swing?.22:ze===2?.36:Pe?.26:.404)+z.pitch+(Ee.lensPitch??Ee.pitch)+.18*tn,-.13,1.22)*(1-Ye),qi=v0(z.yaw,Ee.yaw,z.swing?1.41*Oe(pt*z.swing.t)**.65:0,tn,Ye),vi=((z.wet?6.3:ze===2?9.4:Pe?8.4:6.58)+(z.rail?.96*Oe(pt*z.rail.t):z.swing?2.4*Oe(pt*z.swing.t):0))*(Ee.lensZoom??Ee.zoom)+tn*10,hs=(1-Ye)*vi+Ye*Math.max(9.7,8.8/a)*(Ee.lensZoom??Ee.zoom),ht=(1-Ye)*vi*(z.rail?.89:1.018)+Ye*48,Ia=Ee.on?0:Ye*1.25+(1-Ye)*(z.climbing?.08:z.rail?1.7:1.36);ji.set(z.x+(Ee.pan||0)*Ye+Ia*At(z.yaw),z.y+1.13+2.24*tn-(z.swing?.31*Oe(z.swing.t*pt):0)+(z.climbing?.68:0),z.z+Ia*Oe(z.yaw)*(1-Ye)),!Go||Math.abs(ji.y-wr.y)>10||Math.abs(ji.x-wr.x)>5||z.turn||Ye>0||Ee.on||Ee.final||we>.18?(wr.copy(ji),Go=1):wr.lerp(ji,1-Math.exp(-we*12)),cs.set(Oe(qi)*At(jn),Oe(jn),At(qi)*At(jn)).multiplyScalar(ht),i.position.copy(wr).add(cs),i.lookAt(wr),i.near=.09,i.far=180,i.aspect=a,N.aspect=a,N.near=i.near,N.far=180,N.fov=Math.atan(hs/(ht*2))*360/pt,N.updateProjectionMatrix(),s.left=-(s.right=hs*a/2),s.top=-(s.bottom=-hs/2),s.near=.09,s.far=180,s.updateProjectionMatrix();for(let it=0;it<16;it++)i.projectionMatrix.elements[it]=(1-Ye)*N.projectionMatrix.elements[it]/ht+Ye*s.projectionMatrix.elements[it];if(i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),Ge.value.set(r.width,r.height),dt.value.copy(X.position),dt.value.y+=.76,yt.value=Pe?-.105:-2,wt.value=Ee.on||Ye>.001?-1:-dt.value.clone().applyMatrix4(i.matrixWorldInverse).z/ht,dt.value.project(i),dt.value.x=(dt.value.x+1)*r.width/2,dt.value.y=(dt.value.y+1)*r.height/2,M&&(M.offset.x=(1-M.repeat.x)*(.52+.38*Oe(qi+1.65)+.08*Oe(z.x*.21))),M&&(M.offset.y=Mt(1-M.repeat.y-.05-(jn-.2)*.48-.1*Ye,0,1-M.repeat.y)),n.backgroundIntensity=He?.21+.41*je:.96+.15*je,n.fog.density=(.035-.031*Ye)*(Ee.final?.55:1),n.fog.color.lerp(new Xe(He?4486544:[16770235,16762769,14603775,9824239,16764847][z.i]),we*2),D.intensity=He?1:1.34,D.color.lerp(new Xe(He?11649023:[14939647,16773850,13095423,12778236,16767944][z.i]),.055),R.intensity=(He?1.12:2.91)+je*.65,B.intensity=He?.54:1.24,R.color.lerp(new Xe(He?11390975:[16772548,16764554,16768767,14876666,16762004][z.i]),.055),R.position.set(Cn+6,16+z.y,Xi-12),R.target.position.set(Cn,z.y,Xi),k.position.copy(X.position),k.position.y+=.46,k.position.z-=.49,k.intensity=He?2:1,ls.position.set(Cn,z.y,Xi),t.localClippingEnabled=Ye>.76,ze){n.backgroundIntensity=1,n.fog.density=Ee.final?.016:.025,n.fog.color.set(Pe?4155288:7688345),D.color.set(Pe?12377343:14796799),D.intensity=Pe?1.54:1.86,R.color.set(Pe?16768968:16767727),R.intensity=(Pe?1.96:2.05)+je*.66,B.intensity=1.45,n.background=Vt[ze].sky;let it=Vt[ze].panorama;if(Pe&&it?.ready&&!z.wet){let Wt=Mt(a*.39,.4,.98);it.repeat.set(Wt,Math.min(1,Wt*2.5/a)),it.offset.x=.5-.5*Wt+.23*Oe(-qi-pt/2)+.12*Oe(z.x*.061),it.offset.y=Mt(.14-jn*.55,0,1-it.repeat.y),n.background=it,D.color.set(11717373),D.intensity=1.57,R.color.set(16763020),R.intensity=2.23,B.color.set(16756566)}z.wet&&(n.fog.density=.057,n.fog.color.set(480884),n.background=n.fog.color,D.color.set(9236462),R.color.set(9760255),R.intensity=2.6,k.intensity=3.6),Vt[ze].draw(z,Ne,je)}else mt.cull(z,Ne,Ye,Cn,Xi,cs,Ee,je),Ye>.99&&(X.position.z=7);Ee.wide&&(n.fog.density*=.68),z.freeze>0?(R.color.set(10806527),B.color.set(6677503)):B.color.set(ze===2?9622783:16767878),Qe(ht,Ye,z.i,z.hit,He,je)}function at(){R.castShadow=t.shadowMap.enabled=!!p.shadow,R.shadow.mapSize.setScalar(h()||1),R.shadow.map&&(R.shadow.map.dispose(),R.shadow.map=null);for(let z of[Ie,oe,q])z.bumpMap=m?null:z.map,z.needsUpdate=!0;!c()&&ce.width>1&&(ce.setSize(1,1),ce.dispose()),E()}function ot(z){if(z!==-1&&!dr[z])return;u=z;try{localStorage.setItem(Rp,String(z))}catch{}let we=u<0?l:u;we!==d&&(m!==dr[we].lite&&(gt(),ee(dr[we].lite)),d=we,p=dr[d],m=p.lite,at())}return at(),{draw:st,resize:E,renderer:t,bones:on,scene:n,camera:i,setQuality:ot,unload:gt,get index(){return d},get preset(){return u},get profile(){return p}}}var fu=class{constructor(){this.muted=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.music=e.createGain(),this.filter.connect(this.music).connect(this.master),this.track=new Audio("./assets/skysong.mp3"),this.track.loop=!0,this.source=e.createMediaElementSource(this.track),this.source.connect(this.filter);let t=this.noise=e.createBuffer(1,e.sampleRate*1.1,e.sampleRate),n=t.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;this.master.gain.value=this.muted?0:.72,this.adapt(0,!1)}this.ctx.resume().catch(()=>{}),this.track.play().catch(()=>{})}adapt(e,t,n=!1){if(!this.ctx)return;let i=this.ctx.currentTime;this.filter.frequency.setTargetAtTime(t?1270:4400+e*1820,i,.38),this.music.gain.setTargetAtTime(n?.12:t?.39:.52+e*.055,i,.51)}toggle(){this.muted=!this.muted,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.04)}fx(e,t){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,s=(o,l,c,h=0,u=l,d="bandpass")=>{let p=n.createBufferSource(),m=n.createBiquadFilter(),_=n.createGain(),g=i+h;p.buffer=this.noise,m.type=d,m.frequency.setValueAtTime(l,g),m.frequency.exponentialRampToValueAtTime(u,g+o),_.gain.setValueAtTime(1e-4,g),_.gain.linearRampToValueAtTime(c,g+o*.18),_.gain.exponentialRampToValueAtTime(1e-4,g+o),p.connect(m).connect(_).connect(this.master),p.start(g,Math.random()*.05),p.stop(g+o)};if(e==="grind"){s(.43,3400,.066,0,1800),s(.24,730,.08,.02,1230);return}if(e==="swing"){s(1.3,510,.17,0,2600),s(.77,1730,.12,.54,320);return}if(e==="clasp"){s(.125,855,.14,0,293);return}if(e==="step"||e==="land"||e==="jump"){s(.15,420,.19,0,140,"lowpass"),s(.18,2600+Math.random()*2300,e==="land"?.089:.048,.022,850);return}e==="shift"&&(s(1,180,.19,0,4800),s(.62,6700,.065,.42,600));let a=t!=null?[523,659,784][t%3]:e==="light"?1220:e==="shift"?480:e==="final"?320:720;for(let o=0;o<4;o++){let l=n.createOscillator(),c=n.createGain(),h=i+o*.063;l.frequency.value=a*(1+o*.991),e==="shift"&&l.frequency.exponentialRampToValueAtTime(l.frequency.value*1.96,h+.89),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.066/(o+1),h+.034),c.gain.exponentialRampToValueAtTime(1e-4,h+1.7),l.connect(c).connect(this.master),l.start(h),l.stop(h+1.8)}}};var An=Gf(),F0=0,Vi=null,ki=null,as=!1,Mr=!1,vr=!1,B0="sc.foldfall.guide.1";function zv(){try{return!localStorage.getItem(B0)}catch{return!0}}function z0(){return navigator.maxTouchPoints>0||matchMedia("(any-pointer:coarse)").matches||X0()||innerWidth<=920}var Me=r=>document.getElementById(r),qt=new fu,Ds=new Set,Hi=_0({getItem:r=>localStorage.getItem(r),setItem:(r,e)=>localStorage.setItem(r,e)}),ct=Hi.active,U0=!1,gu=()=>Hi.load(ct),mu=()=>{ki||Mr||as||!Hi.save(ct,ye.save())&&!U0&&(U0=!0,_r("\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8FDB\u5EA6\u4EC5\u5728\u672C\u6B21\u6E38\u620F\u6709\u6548"))},Rf=()=>ct?Jl[ct]:da,lc=r=>["\u7B2C\u4E00\u5173","\u7B2C\u4E8C\u5173","\u7B2C\u4E09\u5173"][r]+" \xB7 "+xa[r],k0=()=>Hi.next!==ct?"\u524D\u5F80"+xa[Hi.next]:gu().flags?"\u7EE7\u7EED\u65C5\u9014":"\u5F00\u59CB\u5192\u9669",Vn,ye,Hn=!1,br=0,Bo=0,ni=!1;var tt={on:!1,night:new URLSearchParams(location.search).get("theme")==="night",yaw:0,pitch:0,zoom:1,final:!1};document.body.classList.toggle("night",tt.night);function _r(r){Me("message").textContent=r,Bo=2.4}function wf(r,e){if(r==="jump"&&Vi?.jump(),r==="camp"){mu();return}if(r==="boost"||r==="crash"){qt.fx(r==="boost"?"jump":"land");return}if(r==="tone"){qt.fx("light",e);return}if(r==="tip")return _r(e);if(["step","jump","land","grind","clasp","swing"].includes(r)){qt.fx(r);return}r==="light"&&(qt.fx(r),_r(ye.collected.size===15?"\u5149\u7075\u90FD\u56DE\u5BB6\u4E86":"\u5149\u7075\u56DE\u5230\u4E86\u63D0\u706F\u91CC")),r==="shift"&&(qt.fx(r),qt.adapt(ye.i,e)),r==="arrive"&&_r(Rf()[e]),r==="sun"&&(qt.fx(r),_r("\u65E5\u4E4B\u5370\u5DF2\u4EAE\uFF0C\u8361\u5230\u5BF9\u5CB8\u5BFB\u627E\u6708\u5370")),r==="seal"&&(qt.fx(r),_r(ct?(ct===1?["\u793C\u7269\u88C5\u4E0A\u4E86\u96EA\u6A47","\u53CC\u94C3\u9F50\u9E23","\u85CF\u6E7E\u901A\u7535\uFF0C\u6781\u5149\u7AD9\u4EAE\u4E86","\u98DE\u661F\u843D\u8FDB\u4E86\u63D0\u706F"]:["\u4E09\u8F6E\u6708\u4EAE\u91CD\u5408\u4E86","\u6D41\u661F\u5316\u6210\u4E86\u661F\u9636","\u53CC\u661F\u76F8\u6620","\u661F\u76D8\u5DF2\u5F52\u4F4D"])[e]:["\u62F1\u95E8\u5DF2\u82CF\u9192\u3000\xB7\u3000\u53EF\u4EE5\u6298\u53E0\u4E16\u754C\u4E86","\u98CE\u5E06\u8F6C\u52A8\u4E86","\u949F\u58F0\u4F20\u904D\u5C71\u8C37","\u65E5\u6708\u91CD\u9022\u3000\xB7\u3000\u542C\u89C1\u6D77\u6F6E\u4E86\u5417"][e])),r==="final"&&(qt.fx(r),tt.final=!0,br=0,Wn(),Me("hud").hidden=!0),r==="settled"&&(Wn(),_r(e?"\u6CBF\u91D1\u6865\u8D70\u5230\u5BF9\u5CB8":"\u5C71\u8C37\u5DF2\u5C55\u5F00")),r!=="shift"&&qt.adapt(ye.i+Number(ye.flags[4]),ye.side),["arrive","seal","light","sun","final"].includes(r)&&mu()}function Wn(){q0(),Sr=yr=null,Ds.clear(),document.querySelectorAll(".pressed").forEach(r=>r.classList.remove("pressed"))}function G0(){let r=Vi?.prompt(z0());if(Vi&&!r){xu(!0);return}Me("coach").hidden=!r,Me("hud").classList.toggle("learning",!!r),Me("hud").classList.toggle("look",r?.key==="look"),Gi.classList.toggle("teach",r?.key==="joystick");for(let t of document.querySelectorAll("[data-act]"))t.classList.toggle("teach",r?.key===t.dataset.act);if(!r)return;let e="\u5F15\u5BFC "+r.step+" / 7";Me("step").textContent!==e&&(Me("step").textContent=e),Me("cue").textContent!==r.text&&(Me("cue").textContent=r.text)}function xu(r){if(ki){let e=ki;ki=null,Vi=null,ye=e.s,ct=e.level,br=e.end,Me("game").dataset.realm=ct,Wn(),qt.adapt(ye.i,ye.side)}else{try{localStorage.setItem(B0,r?"done":"skip")}catch{}Vi=null}G0(),_r(r?"\u6559\u5B66\u5B8C\u6210\uFF0C\u7EE7\u7EED\u65C5\u9014":"\u5DF2\u9000\u51FA\u6559\u5B66")}function O0(){ki||(ki={s:ye,level:ct,end:br}),Wn(),ct=0,br=0,ye=new pa({},wf),Vi=Fp(ye),Me("game").dataset.realm=0,qt.adapt(0,!1),Cf()}Me("skip").onclick=()=>xu(!1);function Oo(r,e){let t=Me(r);t.textContent!==e&&(t.textContent=e)}function Cf(){G0();let r=ye.objective,e=r?Math.atan2(r.z-ye.z,r.x-ye.x)-ye.yaw-Math.PI/2:0;Me("needle").style.transform="rotate("+e+"rad)",Me("needle").hidden=!r||ye.side,Oo("chapter",r?r.name:xa[ct]),Oo("name",(as?"\u8BD5\u73A9 \xB7 ":"")+ye.location),Oo("count",ye.collected.size+" / 15");let t=ye.hint;z0()&&(t=t.replaceAll("\u6309 Shift ","\u70B9").replaceAll("Shift ","\u70B9").replaceAll("\u6309 E ","\u6309\u4E92\u52A8").replaceAll("\u7A7A\u683C","\u8DF3\u8DC3")),Oo("hint",t),Oo("progress",ye.flags.map(n=>n?"\u25C6":"\u25C7").join(" ")),Oo("view",ye.turn?"\u2727":ye.side?"\u4FA7 \u5F71":lc(ct));for(let n of document.querySelectorAll("[data-act]")){let i=n.dataset.act,s=n.dataset.original||(n.dataset.original=n.getAttribute("aria-label")),a=i==="shift"?ct===1?"\u6447\u94C3":ct===2?ye.phase?"\u91D1\u6708":"\u84DD\u6708":ye.side?"\u5C55\u5F00":"\u6298\u53E0":i==="e"?ct?ye.action?.kind==="ride"?ct===1?"\u96EA\u6A47":"\u661F\u8F68":"\u4E92\u52A8":ye.rail?"\u6389\u5934":ye.climbing?"\u6500\u722C":{rail:"\u6ED1\u8F68",climb:"\u6500\u722C",rope:"\u8361\u7EF3"}[ye.action?.kind]||"\u4E92\u52A8":s,o=ct?g0(ye,i,a):a;i==="shift"&&(n.dataset.pole=ye.wet||ye.hanging?ye.pole?"red":"blue":""),n.dataset.label!==o&&(n.dataset.label=o,n.setAttribute("aria-label",o)),n.classList.toggle("dim",!!(ye.hanging&&i!=="jump"&&i!=="shift"||ye.turn||ye.side&&i!=="shift"&&i!=="e"&&i!=="jump"||i==="freeze"&&ye.freezeCD&&!ye.freeze||i==="dash"&&ye.cool||i==="shift"&&!ye.canFold&&!ye.side)),n.classList.toggle("ready",!!(i==="freeze"&&ye.freeze||i==="e"&&(ye.action||ye.rail)||i==="echo"&&ye.echo||i==="shift"&&(ye.side||ye.magnet||ye.phase)))}Me("message").style.opacity=Math.min(1,Bo*2)}function ac(){let r=['<path d="M4 48Q37 11 75 44T152 40V66H0Z" fill="#79a286"/><path d="M65 49L71 22H80L86 49M71 22L76 14L81 22" fill="#fbebbd"/><path d="M58 5L94 41M58 41L94 5" stroke="#ffe6a2" stroke-width="4"/>','<path d="M0 49Q48 31 90 44T152 36V66H0Z" fill="#cee6fa"/><path d="M75 7L57 34H64L51 48H99L86 34H93Z" fill="#185056"/><path d="M75 3L78 9L85 9L79 14L81 20L75 16L69 20L71 14L65 9L72 9Z" fill="#ffdf80"/><path d="M60 30L91 42M90 30L62 43" stroke="#ffbf72" stroke-dasharray="2 4" stroke-width="3"/>','<circle cx="76" cy="31" r="22" fill="#ffcab3"/><ellipse cx="76" cy="31" rx="43" ry="9" fill="none" stroke="#fff3b2" stroke-width="2" transform="rotate(-23 76 31)"/>'];Wi("\u9009\u62E9\u5173\u5361",'<div class="chapters">'+xa.map((e,t)=>{let n=Hi.load(t),i=t>Hi.unlocked;return'<button data-level="'+t+'" '+(i?"disabled":"")+'><svg viewBox="0 0 152 62">'+r[t]+"</svg><strong>"+lc(t)+"</strong><span>"+(i?"\u901A\u5173\u4E0A\u4E00\u5173\u89E3\u9501":(n.flags?.[4]?"\u5DF2\u5524\u9192":n.flags?"\u7EE7\u7EED":"\u51FA\u53D1")+"\u3000\u2727 "+(n.collected?.length||0)+"/15")+"</span></button>"}).join("")+"</div>",[["\u8BD5\u73A9\u5723\u8BDE\u8857",()=>Ns(1,!1,0)],["\u8BD5\u73A9\u51B0\u4E0B\u85CF\u6E7E",()=>Ns(1,!1,2)],["\u8BD5\u73A9\u53CC\u751F\u955C\u6E56",()=>Ns(2,!1,2)]]);for(let e of document.querySelectorAll("[data-level]"))e.onclick=()=>{sc(),Ns(+e.dataset.level)}}function If(){if(ki)return oc();if(ct)return Wi(lc(ct),'<div class="route">'+Rf().map((s,a)=>'<span class="'+(ye.i===a?"here":"")+'">'+(ye.flags[a]?"\u2726 ":"\u25C7 ")+s+"</span>").join("")+"</div>"+x0(ye),[["\u64CD\u4F5C",oc],["\u9009\u62E9\u5173\u5361",ac]]);let r=Hn?ye:new pa(gu()),e=(s,a=!1)=>Array.from({length:48},(o,l)=>{let c=fi(s,l/47,a);return c.x+","+c.z}).join(" "),t=(s,a,o,l=!1)=>s.map(c=>'<polyline points="'+e(c,l)+'" fill="none" stroke="'+a+'" stroke-width="'+o+'"/>').join(""),n=pn.map(({x:s,z:a,name:o},l)=>'<g transform="translate('+s+" "+a+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+o+'</text><text fill="#9b6c2b" y="'+(a?-5.4:7)+'">'+(r.flags[l]?"\u2726":"\u25C7")+"</text></g>").join(""),i=Ri.map(s=>'<path d="M'+s.x+" -14 V"+pn[s.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+s.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join("");Wi("\u98CE\u8C37\u624B\u7ED8\u56FE",'<svg class="chart" viewBox="-11 -48 102 72">'+t(Eo,"#967653",.6)+i+t(Yl,"#bc7031",.83,!0)+ql.map(([s,a,o])=>'<path d="M'+s+" "+o+" Q"+(s+a)/2+" "+(o+3)+" "+a+" "+o+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join("")+n+'<circle cx="'+r.x+'" cy="'+r.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">\u6731\u7EA2\u4E3A\u4F60\u6240\u5728\u7684\u4F4D\u7F6E\u3000\xB7\u3000\u25C7 \u6C89\u7761\u7684\u5370\u8BB0<br>\u94DC\u8272\u6ED1\u8F68\u3000\u68D5\u8272\u6808\u9053\u3000\u9752\u8272\u6446\u7EF3\u3000\u7EFF\u85E4\u901A\u5411\u5C71\u810A</div>',[["\u9009\u62E9\u5173\u5361",ac]])}Me("stages").onclick=ac;Me("location").onclick=If;function Ns(r=Hi.next,e=!1,t=null){if(r<0||r>2||t===null&&r>Hi.unlocked)return;An.reset(),as=t!==null,F0=t??0,Wn(),Vi=null,ki=null,Mr=vr=!1,ct=r,ni=!1,Bo=0,Me("panel").hidden=Me("finish").hidden=Me("photos").hidden=!0,Object.assign(tt,{on:!1,final:!1,yaw:0,pitch:0,zoom:1});let n=as?{i:t,flags:Array.from({length:5},(i,s)=>s<t)}:e?{}:gu();try{screen.orientation?.lock?.("landscape")?.catch(()=>{})}catch{}ye=ct?new $l(ct,n,wf):new pa(n,wf),br=ye.flags[4]?6:0,tt.final=!1,!ct&&!ye.flags[0]&&!ye.i&&zv()&&(Vi=Fp(ye)),Hn=!0,Me("title").hidden=!0,Me("hud").hidden=!1,Me("game").dataset.realm=ct,document.querySelector(".keyguide").textContent="WASD \u79FB\u52A8\u3000\u7A7A\u683C \u8FDE\u8DF3\u3000R \u51B2\u523A\u3000C \u4E0B\u7838\u3000Q \u7559\u5F71\u3000F \u5B9A\u65F6\u3000E \u4E92\u52A8\u3000Shift "+["\u6298\u53E0","\u6447\u94C3 / \u5207\u6781","\u5207\u6362\u6708\u76F8"][ct],_r(as?"\u8BD5\u73A9\u4E2D \xB7 \u4E0D\u4F1A\u8986\u76D6\u5B58\u6863":lc(ct)),mu(),qt.start(),qt.adapt(ye.i,ye.side),Cf(),wa=performance.now()}function Lf(){ki&&xu(!1),Vn.unload(),as=!1,Vi=null,Hn=!1,tt.final=!1,ni=!1,Wn(),Me("hud").hidden=Me("finish").hidden=Me("panel").hidden=!0,Me("title").hidden=!1,qt.track?.pause(),Me("start").textContent=k0()}function Wi(r,e,t=[],n=!1){An.reset(),Me("panel").classList.toggle("suggestion",n),Wn(),ni=!0,qt.adapt(0,!1,!0),Me("heading").textContent=r,Me("content").innerHTML=e,Me("menu").replaceChildren();for(let[i,s]of n?t:[...t,["\u8FD4\u56DE",null]]){let a=document.createElement("button");a.textContent=i,a.onclick=()=>{sc(),s?.()},Me("menu").append(a)}Me("panel").hidden=!1}function sc(){An.reset(),ss=0,ni=!1,Me("panel").hidden=!0,ye&&qt.adapt(ye.i,ye.side),wa=performance.now()}function oc(){if(Hn&&ct)return Wi(lc(ct),"\u6447\u6746 / WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u6309\u5730\u540D\u67E5\u770B\u8DEF\u7EBF\u3002<br>\u7A7A\u683C\u8FDE\u8DF3\uFF0CE \u4E92\u52A8\uFF0CR \u51B2\u523A\uFF0CC \u7A7A\u4E2D\u4E0B\u7838\uFF0CQ \u7559\u5F71\uFF0CF \u5B9A\u65F6\u3002<br>"+(ct===1?"\u6447\u94C3\u5438\u5F15\u5149\u7075\u3002\u4E58\u96EA\u6A47\u65F6\u5F80\u706F\u7B3C\u4FA7\u907F\u5F00\u6805\u680F\uFF0C\u8DF3\u8FC7\u6A2A\u6746\u3002<br>\u51B0\u4E0B\u7528\u8DF3\u8DC3\u4E0A\u6D6E\u3001\u4E0B\u7838\u4E0B\u6F5C\uFF0C\u5B9A\u65F6\u53EF\u6682\u65F6\u505C\u4F4F\u6C34\u6D41\u3002\u5F00\u7BB1\u540E\u7528 Shift \u5207\u6362\u78C1\u6781\u3002\u6CBF\u8F68\u9053\u9760\u8FD1\u78C1\u82AF\uFF0C\u4E92\u52A8\u65F6\u540C\u8272\u63A8\u3001\u5F02\u8272\u62C9\u3002<br>\u4E58\u60AC\u94FE\u65F6\u5207\u6210\u4E0E\u4E0B\u4E00\u6761\u94FE\u76F8\u53CD\u7684\u78C1\u6781\uFF0C\u9760\u8FD1\u540E\u6309\u8DF3\u8DC3\u6362\u94FE\u3002":"\u6309\u84DD\u6708\u6216\u91D1\u6708 / Shift \u5207\u6362\u6708\u76F8\u3002\u5149\u5708\u7684\u989C\u8272\u8981\u548C\u4F60\u5F53\u524D\u7684\u6708\u76F8\u4E00\u81F4\u3002\u843D\u5230\u661F\u9636\u524D\u5207\u6362\u989C\u8272\u3002<br>\u955C\u6E56\u5148\u7559\u5F71\uFF0C\u518D\u7AD9\u5728\u91D1\u8272\u5317\u955C\u4E92\u52A8\u3002\u6309\u5B9A\u65F6\u628A\u5F71\u5B50\u7559\u5728\u5BF9\u5CB8\uFF0C\u8D76\u5230\u5357\u955C\u5207\u84DD\u6708\u4E92\u52A8\u3002<br>\u661F\u76D8\u4E0B\u7838\u4F1A\u540C\u65F6\u7FFB\u8F6C\u76F8\u90BB\u73AF\u3002\u9CB8\u6B4C\u795E\u6BBF\u7684\u4E0A\u5347\u6C14\u6D41\u80FD\u628A\u4F60\u9001\u4E0A\u9CB8\u80CC\u3002"));Wi("\u64CD\u4F5C\u6307\u5357","<b>\u6447\u6746 / WASD</b>\u81EA\u7531\u79FB\u52A8\u3002\u5411\u53F3\u6ED1\u5411\u53F3\u770B\uFF0C\u53CC\u51FB\u56DE\u6B63\u3002\u70B9\u89C2\u5BDF\u53EF\u62C9\u8FDC<br><b>\u5730\u540D / M</b>\u67E5\u770B\u5730\u56FE\u3002\u7F57\u76D8\u6307\u5411\u672A\u82CF\u9192\u7684\u5370\u8BB0<br><b>\u4E92\u52A8 / E</b>\u5728\u91D1\u73AF\u6293\u7EF3\u3001\u6ED1\u8F68\u6216\u6293\u85E4\uFF0C\u63A8\u6447\u6746\u4E0A\u4E0B\u722C<br><b>\u8DF3\u8DC3 / \u7A7A\u683C</b>\u7A7A\u4E2D\u53EF\u518D\u8DF3\uFF0C\u4E5F\u80FD\u63D0\u524D\u677E\u624B<br><b>\u51B2\u523A / R</b>\u52A0\u901F\u6ED1\u8F68\uFF0C\u6ED1\u884C\u4E2D\u6309\u4E92\u52A8\u53EF\u6389\u5934<br><b>\u4E0B\u7838 / C</b>\u817E\u7A7A\u540E\u6572\u54CD\u949F\u53F0<br><b>\u7559\u5F71 / Q</b>\u7528\u5F71\u5B50\u538B\u4F4F\u98CE\u9600<br><b>\u5B9A\u65F6 / F</b>\u6682\u505C\u98CE\u8F66\u548C\u98CE\u9600<br><b>\u6298\u53E0 / Shift</b>\u5524\u9192\u62F1\u95E8\u540E\u5728\u6751\u4E2D\u6728\u8DEF\u4E0A\u4F7F\u7528\uFF0C\u6CBF\u91D1\u6865\u6362\u5CB8<br><b>\u6444\u5F71 / P</b>\u65CB\u8F6C\u4E0E\u7F29\u653E\u3002Esc \u6682\u505C\u3002\u65C5\u9014\u81EA\u52A8\u4FDD\u5B58\u3002")}function V0(){Wi("\u6682\u6B47\u7247\u523B","\u7EC3\u4E60\u65B0\u624B\u6559\u5B66\u65F6\u4F1A\u4FDD\u7559\u539F\u6765\u7684\u4F4D\u7F6E\u548C\u8FDB\u5EA6\u3002",ki?[["\u91CD\u65B0\u7EC3\u4E60",O0],["\u9000\u51FA\u7EC3\u4E60",()=>xu(!1)],["\u64CD\u4F5C",oc]]:[["\u65B0\u624B\u6559\u5B66",O0],["\u64CD\u4F5C",oc],["\u9009\u62E9\u5173\u5361",ac],["\u672C\u5173\u5730\u56FE",If],["\u955C\u5934\u56DE\u6B63",()=>{ye.yaw=ye.pitch=0}],["\u753B\u8D28",Nf],["\u8FD4\u56DE\u843D\u811A\u5904",()=>{ye.reset(),qt.adapt(ye.i,!1)}],["\u56DE\u6249\u9875",Lf],as?["\u91CD\u65B0\u8BD5\u73A9",()=>Ns(ct,!1,F0)]:["\u91CD\u73A9\u672C\u5173",()=>Wi("\u91CD\u73A9\u672C\u5173","\u4EC5\u91CD\u7F6E"+xa[ct]+"\u7684\u8FDB\u5EA6\u548C\u5149\u7075\uFF0C\u4FDD\u7559\u5DF2\u89E3\u9501\u7684\u5173\u5361\u3002",[["\u786E\u8BA4\u91CD\u73A9",()=>Ns(ct,!0)]])],...vu?[["\u8FD4\u56DE\u684C\u9762",Pf]]:[]])}var vu=window.parent!==window&&new URLSearchParams(location.search).get("embed")==="phone";function Pf(){Wn(),ye&&Hn&&!Mr&&mu(),Hn?Lf():Vn?.unload(),qt.track?.pause();try{screen.orientation?.unlock?.()}catch{}window.parent.postMessage("foldfall:close",location.origin)}vu&&(document.querySelector(".leave").hidden=!1,document.querySelector(".leave").onclick=Pf);Me("manual").onclick=oc;Me("gallery").onclick=()=>Wi("\u7FA4\u5C9B\u753B\u5ECA",'<img src="assets/cover.png">\u98CE\u8F66\u539F \xB7 \u6982\u5FF5\u539F\u753B<br><a href="gallery/index.html" target="_blank" rel="noopener">\u67E5\u770B\u98CE\u666F\u4E0E\u89D2\u8272\u56FE\u518C \u2197</a>');Me("lights").onclick=()=>Wi("\u63D0\u706F\u91CC\u7684\u5149\u7075",Rf().map((r,e)=>"<b>"+r+"</b>"+[0,1,2].map(t=>ye.collected.has(3*e+t)?"\u2726":"\u25C7").join("\u3000")).join("<br>")+(ct?"<br><br>\u7559\u610F\u5C9B\u5C7F\u8FB9\u7F18\u548C\u9014\u4E2D\u6F02\u6D6E\u7684\u5149\u7075\u3002":"<br><br>\u5230\u6751\u53E3\u3001\u5C71\u810A\u548C\u6C34\u5CB8\u542C\u4E00\u542C\u3002"));Me("pause").onclick=V0;Me("music").onclick=()=>{qt.toggle(),Me("music").textContent=qt.muted?"\xD7":"\u266B"};Me("explore").onclick=()=>{tt.final=!1,Me("finish").hidden=!0,Me("hud").hidden=!1};Me("endhome").onclick=Lf;Me("next").onclick=()=>!as&&ct<2?Ns(ct+1):ac();function kv(){Me("finish").hidden=!1,Me("next").textContent=as||ct===2?"\u9009\u62E9\u5173\u5361":"\u4E0B\u4E00\u5173 \xB7 "+xa[ct+1],Me("finishTitle").textContent=["\u7FA4\u5C9B\u590D\u82CF","\u5723\u8BDE\u5FEB\u4E50\uFF0CLumi","\u661F\u6D77\u82CF\u9192"][ct],Me("ending").textContent=["Where light returns","A Christmas wish","Beyond the tide"][ct],Me("finishMsg").textContent=["\u8D8A\u8FC7\u4E91\u6D77\uFF0C\u96EA\u9547\u7684\u7B2C\u4E00\u58F0\u94C3\u54CD\u4F20\u6765\u4E86\u3002","\u6811\u9876\u7684\u661F\u661F\u843D\u8FDB\u6708\u6D77\uFF0C\u9CB8\u7FA4\u6B63\u7B49\u4F60\u56DE\u5BB6\u3002","\u4E09\u6BB5\u65C5\u7A0B\uFF0C\u4E09\u76CF\u706F\u3002\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u770B\u770B\u3002"][ct]+"\u3000\u2727 "+ye.collected.size+" / 15"}function zo(r,e=!1){if(An.reset(),!(r&&(ye.turn||tt.final))){if(vr=r&&e,Me("photoTitle").textContent=vr?ye.side?"\u89C2\u5BDF \xB7 \u5DE6\u53F3\u67E5\u770B\u91D1\u6865\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u89C2\u5BDF \xB7 \u62D6\u52A8\u73AF\u987E\uFF0C\uFF0B / \u2212 \u7F29\u653E":"\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\u3000\xB7\u3000\u6EDA\u8F6E\u6216 \xB1 \u7F29\u653E",Me("centerCam").hidden=!vr,Me("shoot").hidden=vr,Me("pback").textContent=Mr?"\u56DE\u5230\u6249\u9875":vr?"\u56DE\u5230\u89D2\u8272":"\u8FD4\u56DE",vr&&H0(),Mr&&r&&(tt.lensZoom=tt.zoom,tt.lensPitch=tt.pitch),!r&&Mr){Vn.unload(),Mr=!1,Hn=!1,ye=null,ct=Hi.active,tt.on=!1,Me("photos").hidden=!0,Me("title").hidden=!1,Object.assign(tt,{yaw:0,pitch:0,zoom:1,pan:0,wide:!1,lensZoom:1,lensPitch:0}),Wn();return}tt.wide=vr,tt.pan=0,Wn(),tt.on=r,Me("hud").hidden=r,Me("photos").hidden=!r,r||Object.assign(tt,{yaw:0,pitch:0,zoom:1})}}function H0(){Object.assign(tt,{yaw:0,pitch:Mt(.36-ye.pitch,-.35,.9),zoom:1.95,pan:0})}Me("centerCam").onclick=H0;Me("observe").onclick=()=>zo(!0,!0);Me("peek").onclick=()=>{Mr=!0,Hn=!0,ni=!1,ct=Hi.next,br=0,Bo=0;let r=gu();ye=ct?new $l(ct,r):new pa(r),Me("title").hidden=!0,wa=performance.now(),zo(!0,!0)};Me("photo").onclick=()=>zo(!0);Me("pback").onclick=()=>zo(!1);var Df=r=>tt.zoom=Mt(tt.zoom*r,vr?1:.36,vr?3.2:2.6);Me("closer").onclick=()=>Df(.85);Me("farther").onclick=()=>Df(1.15);Me("shoot").onclick=()=>{let r=document.createElement("a");r.href=Me("world").toDataURL("image/png"),r.download="Foldfall-"+(ye.i+1)+"-"+Date.now()+".png",r.click()};Me("photos").onwheel=r=>Df(r.deltaY<0?.92:1.08);var yr;Me("photos").onpointerdown=r=>{r.target.closest("button")||yr||(yr=[...Fo(r),r.pointerId],_u(Me("photos"),r.pointerId))};Me("photos").onpointermove=r=>{if(!yr||yr[2]!==r.pointerId)return;let e=Fo(r)[0]-yr[0];ye.side?tt.pan=Mt((tt.pan||0)+e*.025,-7,7):tt.yaw+=Op(e,.009),tt.pitch=Mt(tt.pitch+(Fo(r)[1]-yr[1])*.005,-.34,.88),yr=[...Fo(r),r.pointerId]};Me("photos").onpointerup=Me("photos").onpointercancel=Me("photos").onlostpointercapture=r=>{yr?.[2]===r.pointerId&&(yr=null)};function W0(r){Hn&&!ni&&!tt.on&&!tt.final&&ye.press(r)}addEventListener("keydown",r=>{let e=r.key.toLowerCase();if(["w","s","a","d"," ","e","shift","p","escape"].includes(e)&&r.preventDefault(),!r.repeat&&!(r.key==="Enter"&&r.target.closest?.("button"))){if(!Hn){e==="escape"&&(ni?sc():vu&&Pf());return}if(e==="escape"&&ni){sc();return}if(e==="escape"&&!tt.final){ni?sc():tt.on?zo(!1):V0();return}if(tt.final&&!ni&&e==="enter"&&!Me("finish").hidden){r.preventDefault(),Me("next").click();return}if(!(ni||tt.final)){if(e==="m"&&!tt.on){If();return}if(e==="p"||e==="v"){zo(!tt.on,e==="v");return}tt.on||(["a","s","d","w"].includes(e)?Ds.add(e):W0({" ":"jump",c:"slam",r:"dash",q:"echo",f:"freeze"}[e]||e))}}});addEventListener("keyup",r=>Ds.delete(r.key.toLowerCase()));addEventListener("blur",()=>{An.reset(),Wn()});addEventListener("orientationchange",Wn);document.addEventListener("visibilitychange",()=>{An.reset(),wa=performance.now(),ss=0,Wn(),document.hidden?qt.track?.pause():Hn&&!Mr&&qt.start()});var Gi=Me("joystick"),j0=Me("knob"),Un={x:0,y:0},Ta=null,Sr=null,{turned:X0,point:Fo}=y0(Me("game"),()=>{An.reset(),Wn(),Vn?.resize()});function _u(r,e){try{r.setPointerCapture?.(e)}catch{}}function q0(){Ta=null,Un.x=Un.y=0,j0.style.transform="translate(0,0)"}function Y0(r){let e=Gi.getBoundingClientRect(),t=r.clientX-e.left-e.width/2,n=r.clientY-e.top-e.height/2;if(!e.width||!e.height)return;X0()&&([t,n]=[n,-t]);let i=Math.hypot(t,n),s=e.width*.31,a=Math.min(1,i/s);j0.style.transform="translate("+t/Math.max(1,i)*a*s+"px,"+n/Math.max(1,i)*a*s+"px)";let o=Mt((a-.14)/.76,0,1)/Math.max(.01,i);Un.x=t*o,Un.y=n*o,Math.abs(Un.x)<.14&&(Un.x=0),Math.abs(Un.y)<.14&&(Un.y=0),ye&&!ye.side&&!ye.turn&&Math.hypot(Un.x,Un.y)>.2&&(ye.walkDir=[-Un.y*Math.cos(ye.yaw)-Un.x*Math.sin(ye.yaw),Un.x*Math.cos(ye.yaw)-Un.y*Math.sin(ye.yaw)])}Gi.onpointerdown=r=>{r.preventDefault(),r.stopPropagation(),Ta===null&&(Ta=r.pointerId,_u(Gi,Ta),Y0(r))};Gi.onpointermove=r=>{Ta===r.pointerId&&Y0(r)};Gi.onlostpointercapture=Gi.onpointerup=Gi.onpointercancel=r=>{r.pointerId===Ta&&q0()};for(let r of document.querySelectorAll("[data-act]"))r.onpointerdown=e=>{e.stopPropagation(),e.preventDefault(),_u(r,e.pointerId),r.classList.add("pressed"),W0(r.dataset.act)},r.onpointercancel=r.onpointerup=r.onlostpointercapture=()=>r.classList.remove("pressed");for(let r of["contextmenu","selectstart","dragstart"])document.addEventListener(r,e=>e.preventDefault(),{capture:!0});document.addEventListener("selectionchange",()=>{let r=window.getSelection();r&&!r.isCollapsed&&r.removeAllRanges()});for(let r of[Gi,Me("skills")])r.addEventListener("touchstart",e=>{e.cancelable&&e.preventDefault()},{passive:!1});addEventListener("pagehide",Wn);Me("hud").onpointerdown=r=>{r.target.closest("button,#joystick,#skills,#location,#coach")||ye.side||ye.turn||tt.final||Sr||(Sr=[r.pointerId,...Fo(r)],_u(Me("hud"),r.pointerId))};Me("hud").onpointermove=r=>{if(Sr?.[0]!==r.pointerId||ye.turn||ye.side)return;let[e,t]=Fo(r);ye.yaw+=Op(e-Sr[1]),ye.pitch=Mt(ye.pitch+(t-Sr[2])*.004,-.24,.84),Vi?.turn(ye.yaw,ye.pitch),Sr=[r.pointerId,e,t]};Me("hud").onpointerup=Me("hud").onpointercancel=Me("hud").onlostpointercapture=r=>{r.pointerId===Sr?.[0]&&(Sr=null)};Me("hud").ondblclick=r=>{r.target.closest("button,#joystick")||(ye.yaw=ye.pitch=0)};if(!window.PointerEvent)for(let r of[Gi,...document.querySelectorAll("[data-act]"),Me("hud"),Me("photos")])for(let[e,t]of[["touchstart","onpointerdown"],["touchmove","onpointermove"],["touchend","onpointerup"],["touchcancel","onpointercancel"]])r.addEventListener(e,n=>{if(!(n.target.closest("button,#joystick,#location,#coach")&&r!==Gi&&!r.dataset.act)){n.stopPropagation(),n.cancelable&&n.preventDefault();for(let i of n.changedTouches)r[t]?.({target:n.target,pointerId:i.identifier,clientX:i.clientX,clientY:i.clientY,preventDefault(){},stopPropagation(){}})}},{passive:!1});var wa=0;function Ef(r,e=!0){if(!(!Hn||ni)){if(!tt.on&&!tt.final&&ye.tick(r,Un.x+Number(Ds.has("d"))-Number(Ds.has("a")),Un.y+Number(Ds.has("s"))-Number(Ds.has("w"))),tt.final&&(br+=r,br>=4.2&&Me("finish").hidden&&kv()),Bo=Math.max(0,Bo-r),Me("flash").style.opacity=Math.max(ye.impact*.78,.51*Math.sin(ye.fold*Math.PI),tt.final?.77*Math.max(0,1-Math.abs(br-.68)/.68):0),e){let t=1-Math.exp(-r*12);tt.lensZoom=(tt.lensZoom||1)+(tt.zoom-(tt.lensZoom||1))*t,tt.lensPitch=(tt.lensPitch||0)+(tt.pitch-(tt.lensPitch||0))*t,Vn.draw(ye,tt.on?0:r,tt,br)}tt.on||Cf()}}var ss=0;function Af(r){if(requestAnimationFrame(Af),!Hn||ni||document.hidden){wa=r,ss=0;return}let e=1e3/Vn.profile.fps;if(r+.7<ss)return;ss=ss&&r-ss<e?ss+e:r+e;let t=Math.min(.096,Math.max((r-wa)/1e3,0));if(wa=r,Ef(t),!Hn||ni||tt.on||tt.final||Mr||ki||Vi){An.reset();return}let n=ye.ground&&!ye.turn&&!ye.rail&&!ye.swing&&!ye.climbing&&!ye.wet&&!ye.dash&&!ye.hit&&Ta===null&&!Sr&&!Ds.size&&!document.querySelector(".pressed"),i=An.sample(r,Vn.index,n);i&&Gv(i)}try{Me("start").textContent="\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u548C\u7EB9\u7406\u2026",Vn=await N0(Me("world"),r=>Me("start").textContent="\u6B63\u5728\u5524\u9192"+da[r]+"\u2026"),Z0(),Me("quality").disabled=!1,Me("quality").onclick=Nf,clearTimeout(window.loadDeadline),Me("retry").hidden=!0,Me("error").textContent="",Me("peek").disabled=!1,Me("stages").disabled=!1,Me("start").disabled=!1,Me("start").textContent=k0(),Me("start").onclick=()=>Ns(),vu&&window.parent.postMessage("foldfall:ready",location.origin),new URLSearchParams(location.search).has("inspect")?window.inspector={get s(){return ye},step:Ef,advance:r=>Ef(r,!1),stage:Vn,photo:tt,sound:qt,frame:Af}:requestAnimationFrame(Af)}catch(r){clearTimeout(window.loadDeadline),window.showLoadError(/webgl/i.test(String(r))?"\u65E0\u6CD5\u542F\u52A8 \u56FE\u5F62\u5F15\u64CE\uFF0C\u8BF7\u7528 Safari \u6253\u5F00\u7F51\u5740\u5E76\u5141\u8BB8\u56FE\u5F62\u52A0\u901F\u3002":"\u6E38\u620F\u8D44\u6E90\u8F7D\u5165\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"),console.error(r)}function Z0(){Me("quality").textContent="\u753B\u8D28 \xB7 "+Vn.profile.name}function K0(r){Vn.setQuality(r),ss=0,Z0(),An.snooze(performance.now(),6e4),Hn&&_r("\u753B\u8D28 \xB7 "+Vn.profile.name)}function Gv({next:r,fps:e}){let t=dr[r].name,n={2:"\u964D\u4F4E\u6E32\u67D3\u7CBE\u5EA6\uFF0C\u4FDD\u7559\u9AD8\u6E05\u8D34\u56FE\u3002",4:"\u4FDD\u7559\u9AD8\u6E05\u8D34\u56FE\uFF0C\u5173\u95ED\u5B9E\u65F6\u9634\u5F71\uFF0C\u7565\u964D\u5206\u8FA8\u7387\u3002",1:"\u6539\u7528\u8F7B\u91CF\u8D34\u56FE\uFF0C\u964D\u4F4E\u5206\u8FA8\u7387\u3002",0:"\u8FDB\u4E00\u6B65\u964D\u4F4E\u5206\u8FA8\u7387\uFF0C\u6700\u9AD8 30 \u5E27\u3002"}[r];Wi("\u8981\u8BA9\u753B\u9762\u66F4\u6D41\u7545\u5417\uFF1F","\u6700\u8FD1\u51E0\u79D2\u6301\u7EED\u5361\u987F\uFF0C\u7EA6 "+e+" \u5E27/\u79D2\u3002<br>\u5EFA\u8BAE\u4ECE\u300C"+Vn.profile.name+"\u300D\u8C03\u5230\u300C"+t+"\u300D\u3002"+n,[["\u5207\u5230"+t,()=>K0(r)],["\u4FDD\u6301\u5F53\u524D\u753B\u8D28",()=>An.snooze(performance.now())],["\u672C\u6B21\u4E0D\u518D\u63D0\u9192",()=>An.mute()]],!0)}function Nf(){let r=Vn.profile.name,e=[3,2,4,1,0].map(t=>[(Vn.index===t?"\u2713 ":"")+dr[t].name,()=>K0(t)]);e.push([An.muted?"\u5F00\u542F\u5361\u987F\u63D0\u9192":"\u672C\u6B21\u5173\u95ED\u63D0\u9192",()=>{An.muted?An.enable():An.mute(),Nf()}]),Wi("\u753B\u8D28","\u5F53\u524D\u4E3A\u300C"+r+"\u300D\u3002"+(An.muted?"\u672C\u6B21\u5DF2\u5173\u95ED\u5361\u987F\u63D0\u9192\u3002":"\u6301\u7EED\u5361\u987F\u65F6\u4F1A\u5148\u8BE2\u95EE\u4F60\u3002")+"<br>\u9AD8\u6E05\u4FDD\u7559\u5B9E\u65F6\u9634\u5F71\uFF0C\u5747\u8861\u4FDD\u7559\u9AD8\u6E05\u8D34\u56FE\u3002\u9009\u62E9\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002",e)}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
