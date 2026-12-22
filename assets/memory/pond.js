/* 水塘（共用）：第三页岛上的小水塘 + 记忆应用首屏的大水塘都用这一套。
   水面用 WebGL 着色（离屏）：
     · 水体：按法线偏移采样塘底（折射）、Beer–Lambert 按深度吸收、焦散（程序化）、海螺投在塘底的软影；
     · 水面：菲涅尔反射天色、太阳/月亮高光、岸边弯月面，涟漪是法线扰动（气泡破裂、轻点水面）。
   塘底贴图是程序生成的：淤泥、卵石（带光影与接触阴影）、青苔、按台阶的深浅线（呼应岛的分层）。
   水下的海草（会扭转的带状叶）、海螺、气泡在水体与水面之间画，按自身深度被水染色；岸边芦苇与倒影在水面之后画。
   坐标：u,v 为水平（世界单位，以塘心为原点），z 向上，水面 z=0。调用方给投影 P(u,v,z)->[x,y]（CSS 像素）。 */
(function(){
'use strict';
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 return (hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v};
const fbm=(x,y,o)=>{let a=0,f=1,w=.5;for(let k=0;k<(o||4);k++){a+=vn(x*f,y*f)*w;f*=2.03;w*=.5}return a};
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=(x,a,b)=>x<a?a:x>b?b:x;

/* ================= 海螺（X 光半透明，用户照片做的素材 assets/memory/shell_*.webp） ================= */
// 素材里的位置（0..1）：螺口（冒小气泡的地方）
const SHELL={w:572,h:760,mouth:[.6,.63],v:'s1'};
const SIMG={};
function shellImg(nt){const k=nt?'night':'day';let im=SIMG[k];
 if(!im){im=SIMG[k]=new Image();im.decoding='async';im.src=`assets/memory/shell_${k}.webp?v=${SHELL.v}`}
 return im.complete&&im.naturalWidth?im:null}
/* 把海螺平放在塘底：u,v 为中心，len 为长度（世界单位），th 为螺尖朝向（水平面内的角度） */
function shellQuad(P,u,v,z,len,th){const ih=len,iw=len*SHELL.w/SHELL.h,ax=Math.cos(th),ay=Math.sin(th),bx=-ay,by=ax; // a=螺尖方向（素材的 -y），b=素材 +x
 const W0=(x,y)=>[u+bx*(x-.5)*iw-ax*(y-.5)*ih,v+by*(x-.5)*iw-ay*(y-.5)*ih];
 const o=W0(0,0),r=W0(1,0),d=W0(0,1),q=W0(1,1);return {o:P(o[0],o[1],z),r:P(r[0],r[1],z),d:P(d[0],d[1],z),q:P(q[0],q[1],z),at:(x,y)=>W0(x,y)}}

/* 沉在塘底的海螺：先在离屏里画（微糊 → 焦散扫过 → 按深度吸收/散射染色 → 底部淤泥），
   再按横条做一点水的折射抖动贴回去；底下先垫一层软接触影和一圈淤泥。 */
const CF=(()=>{try{const x=document.createElement('canvas').getContext('2d');x.filter='blur(1px)';return x.filter==='blur(1px)'}catch(e){return false}})();
const cv2=()=>{const c=document.createElement('canvas');return {c,x:c.getContext('2d')}};
function web(x,y,t){const a=Math.sin(x+Math.sin(y*1.3+t)*1.6+t*.4),b=Math.sin(y*1.1+Math.sin(x*1.2-t*.8)*1.7-t*.3);return Math.pow(Math.max(0,1-Math.abs(a+b)*.5),10)}
function sunkShell(p,g,V,SQ,t,nt,abs,scat,a0,rm,tw){const im=shellImg(true);if(!im||!p.hsBox)return;const dpr=V.dpr,bx=p.hsBox,M=18,Sh=V.Sh||1;
 const X0=Math.floor(bx[0]-M),Y0=Math.floor(bx[1]-M),W=Math.ceil(bx[2]+2*M),H=Math.ceil(bx[3]+2*M),cw=Math.max(2,Math.round(W*dpr)),ch=Math.max(2,Math.round(H*dpr));
 const o=p.sk||(p.sk={a:cv2(),m:cv2(),k:cv2()});for(const q of [o.a,o.m])if(q.c.width!==cw||q.c.height!==ch){q.c.width=cw;q.c.height=ch}
 const n=im.width,m=im.height,setQ=(x,dx,dy)=>x.setTransform(dpr*(SQ.r[0]-SQ.o[0])/n,dpr*(SQ.r[1]-SQ.o[1])/n,dpr*(SQ.d[0]-SQ.o[0])/m,dpr*(SQ.d[1]-SQ.o[1])/m,dpr*(SQ.o[0]-X0+(dx||0)),dpr*(SQ.o[1]-Y0+(dy||0)));
 const z=Math.max(.5,-SQ.z),kz=nt?.3:.42,Tr=[Math.exp(-abs[0]*z*kz),Math.exp(-abs[1]*z*kz),Math.exp(-abs[2]*z*kz)],Ta=(Tr[0]+Tr[1]+Tr[2])/3;
 const silt=tw(nt?[78,84,76]:[176,170,152],SQ.z),dark=tw(nt?[0,0,0]:[20,30,28],SQ.z);
 // ---- 剪影（接触影、淤泥圈都用它） ----
 const Mk=o.m.x;Mk.setTransform(1,0,0,1,0,0);Mk.globalCompositeOperation='source-over';Mk.clearRect(0,0,cw,ch);setQ(Mk);Mk.drawImage(im,0,0);Mk.setTransform(1,0,0,1,0,0);
 Mk.globalCompositeOperation='source-in';Mk.fillStyle='#000';Mk.fillRect(0,0,cw,ch);Mk.globalCompositeOperation='source-over';
 // ---- 塘底：软接触影（偏向背光一侧）+ 一圈淤泥 ----
 const shadowOf=(col,al,blur,dx,dy)=>{g.save();g.setTransform(1,0,0,1,0,0);g.shadowColor=col;g.shadowBlur=blur*dpr;g.shadowOffsetX=(dx-W*4)*dpr;g.shadowOffsetY=dy*dpr;g.globalAlpha=al;g.drawImage(o.m.c,X0*dpr+W*4*dpr,Y0*dpr);g.restore()};
 shadowOf(`rgb(${dark[0]|0},${dark[1]|0},${dark[2]|0})`,(nt?.75:.55)*a0,7,2.5,4.5);
 shadowOf(`rgb(${dark[0]|0},${dark[1]|0},${dark[2]|0})`,(nt?.7:.5)*a0,1.6,.6,1.2);
 shadowOf(`rgb(${silt[0]|0},${silt[1]|0},${silt[2]|0})`,(nt?.35:.55)*a0,3.5,0,1.5);
 // ---- 海螺本体 ----
 const A=o.a.x;A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='source-over';A.globalAlpha=1;A.clearRect(0,0,cw,ch);
 if(CF)A.filter=`blur(${(.35+z*.06)*dpr}px)`;setQ(A);A.drawImage(im,0,0);if(!nt){A.globalAlpha=.45;A.drawImage(im,0,0);A.globalAlpha=1}if(CF)A.filter='none';A.setTransform(1,0,0,1,0,0);
 // 按深度吸收（逐通道相乘），再散射染成水色
 A.globalCompositeOperation='multiply';A.fillStyle=`rgb(${Tr[0]*255|0},${Tr[1]*255|0},${Tr[2]*255|0})`;A.fillRect(0,0,cw,ch);
 A.globalCompositeOperation='destination-in';setQ(A);A.drawImage(im,0,0);if(!nt)A.drawImage(im,0,0);A.setTransform(1,0,0,1,0,0);
 A.globalCompositeOperation='source-atop';A.fillStyle=`rgba(${scat[0]*255|0},${scat[1]*255|0},${scat[2]*255|0},${(1-Ta)*(nt?.4:.45)})`;A.fillRect(0,0,cw,ch);
 // 焦散：细网从壳上扫过（世界坐标里算，和水体里的同一种）
 const kw=48,kh=Math.max(8,Math.round(kw*H/W)),K=o.k;if(K.c.width!==kw||K.c.height!==kh){K.c.width=kw;K.c.height=kh;K.img=K.x.createImageData(kw,kh)}
 const d8=K.img.data,ca=Math.exp(-z*.1)*(nt?.5:.9),tt=t*.5,cp=Math.cos(V.pitch||.9);
 for(let j=0;j<kh;j++)for(let i=0;i<kw;i++){const wx=(X0+(i+.5)/kw*W)/Sh,wy=(Y0+(j+.5)/kh*H)/(Sh*cp);let c=web(wx*1.25,wy*1.25,tt)*.8+web(wx*2.1+7,wy*2.1+7,t*.37)*.35;c=Math.min(1,c*1.4)*ca;
  const q=(i+j*kw)*4;d8[q]=nt?190:255;d8[q+1]=nt?235:255;d8[q+2]=nt?225:240;d8[q+3]=c*255}
 K.x.putImageData(K.img,0,0);A.globalCompositeOperation='source-atop';A.imageSmoothingEnabled=true;A.globalAlpha=1;A.drawImage(K.c,0,0,cw,ch);
 // 底部淤泥：沿壳的外缘一圈雾（剪影往里收一点的反相），再加近岸一侧的一层薄沙
 A.globalAlpha=nt?.5:.6;A.shadowColor=`rgb(${silt[0]|0},${silt[1]|0},${silt[2]|0})`;A.shadowBlur=5*dpr;A.globalCompositeOperation='source-atop';
 // 用剪影的“外部”投影到壳内：画一个挖掉剪影的大框，它的影子落在壳的边缘
 const ring=o.r||(o.r=cv2());if(ring.c.width!==cw||ring.c.height!==ch){ring.c.width=cw;ring.c.height=ch}
 ring.x.setTransform(1,0,0,1,0,0);ring.x.globalCompositeOperation='source-over';ring.x.fillStyle='#000';ring.x.fillRect(0,0,cw,ch);ring.x.globalCompositeOperation='destination-out';ring.x.drawImage(o.m.c,0,0);
 A.shadowOffsetX=cw*3;A.drawImage(ring.c,-cw*3,0);A.shadowColor='transparent';A.shadowBlur=0;A.shadowOffsetX=0;
 const gy=A.createLinearGradient(0,ch*.55,0,ch);gy.addColorStop(0,`rgba(${silt[0]|0},${silt[1]|0},${silt[2]|0},0)`);gy.addColorStop(1,`rgba(${silt[0]|0},${silt[1]|0},${silt[2]|0},${nt?.35:.45})`);A.globalAlpha=1;A.fillStyle=gy;A.fillRect(0,0,cw,ch);
 A.globalCompositeOperation='source-over';
 // ---- 贴回去：横条折射抖动 ----
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a0*(nt?.92:.95);g.imageSmoothingEnabled=true;const st=Math.max(2,Math.round(2*dpr)),amp=(rm?0:1)*(.6+z*.06)*dpr;
 for(let y=0;y<ch;y+=st){const yy=y/dpr+Y0,dx=Math.sin(yy*.11+t*2.1)*amp+Math.sin(yy*.047-t*1.3+X0*.02)*amp*.7,hh=Math.min(st,ch-y);
  g.drawImage(o.a.c,0,y,cw,hh,X0*dpr+dx,Y0*dpr+y,cw,hh)}
 g.restore();
 // 淤泥里漂起的几粒细沙
 if(!p.grit){p.grit=[];for(let k=0;k<14;k++)p.grit.push({a:Math.random(),b:Math.random(),ph:Math.random()*6.3,s:.5+Math.random()*.7})}
 g.setTransform(dpr,0,0,dpr,0,0);for(const q of p.grit){const w=SQ.at(.15+q.a*.7,.55+q.b*.5),A2=V.P(w[0],w[1],SQ.z+.25+(rm?0:(Math.sin(t*.6+q.ph)*.5+.5)*.6)),c=tw(nt?[150,160,150]:[220,212,190],SQ.z+.5);
  g.fillStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${(nt?.35:.5)*a0*(rm?.6:.4+.4*Math.sin(t*.9+q.ph*2))})`;g.fillRect(A2[0],A2[1],q.s,q.s)}}
/* ================= WebGL 水 ================= */
const VS='attribute vec2 a;varying vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 vUv;
uniform sampler2D uBed;uniform float uT,uMode,uR,uDmax,uCaus,uRefr,uF0,uFk;uniform vec4 uRip[8];
uniform vec3 uV,uL,uAbs,uScat,uSky0,uSky1,uSun;uniform vec4 uSh;
float wave(vec2 p){float h=0.;
 h+=sin(dot(p,vec2(.83,.55))*1.25+uT*1.15)*.045;h+=sin(dot(p,vec2(-.38,.92))*1.9-uT*1.4)*.03;
 h+=sin(dot(p,vec2(.6,-.8))*3.1+uT*2.3)*.014;h+=sin(dot(p,vec2(-.95,-.3))*4.7-uT*2.9)*.008;h+=sin(dot(p,vec2(.2,.98))*7.3+uT*3.7)*.004;
 for(int i=0;i<8;i++){vec4 r=uRip[i];if(r.w>0.){float d=length(p-r.xy);float a=r.z;h+=r.w*sin(d*5.5-a*9.)*exp(-a*1.3)*exp(-abs(d-a*1.7)*1.6)/(1.+d*.5);}}
 return h;}
// 焦散：两组弯曲正弦的零线交成细网（不成点、不成团）
float web(vec2 q,float t){float a=sin(q.x+sin(q.y*1.3+t)*1.6+t*.4);float b=sin(q.y*1.1+sin(q.x*1.2-t*.8)*1.7-t*.3);return pow(max(0.,1.-abs(a+b)*.5),10.);}
void main(){vec2 p=(vUv*2.-1.)*uR;vec4 b0=texture2D(uBed,vUv);
 if(b0.a<.004){gl_FragColor=vec4(0.);return;}
 float e=.1;float hc=wave(p);vec3 N=normalize(vec3(-(wave(p+vec2(e,0.))-hc)/e,-(wave(p+vec2(0.,e))-hc)/e,1.));
 float edge=smoothstep(.004,.05,b0.a);
 if(uMode<.5){float d0=b0.a*uDmax;vec2 off=N.xy*uRefr*(.3+min(d0,8.)*.16)/uR;
  vec4 b=texture2D(uBed,vUv+off);if(b.a<.004)b=b0;float d=b.a*uDmax;
  vec2 cp=p+N.xy*.9;float c=web(cp*1.25,uT*.5)*.8+web(cp*2.1+7.,uT*.37)*.35;c*=exp(-d*.16)*uCaus;
  vec3 col=b.rgb*(1.+min(c,1.)*.75);
  float sd=length(p-uSh.xy)/max(.01,uSh.z);col*=1.-uSh.w*exp(-sd*sd*1.6);
  vec3 T=exp(-uAbs*(d*1.35+.15));col=col*T+uScat*(1.-T);
  gl_FragColor=vec4(col*edge,edge);}
 else{vec3 V=normalize(uV);float nv=max(dot(N,V),0.);float fr=mix(uF0,1.,pow(1.-nv,4.))*uFk;
  vec3 R=reflect(-V,N);vec3 sky=mix(uSky0,uSky1,clamp(R.z*1.25,0.,1.));
  vec3 H=normalize(normalize(uL)+V);float nh=max(dot(N,H),0.);float sp=pow(nh,48.)*.035; // 只留一层很宽的柔光，不要点状高光（一片白点很扎眼）
  float men=(1.-smoothstep(.004,.06,b0.a))*.38;
  float a=clamp(fr+sp+men,0.,1.)*edge;gl_FragColor=vec4((sky*(fr+men)+uSun*sp)*edge,a);}}`;
let GL=null;
function gl(){if(GL!==null)return GL;try{const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});if(!g)return GL=false;
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o};
  const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw new Error('link');
  g.useProgram(pr);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
  const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
  const U={};['uBed','uT','uMode','uR','uDmax','uCaus','uRefr','uF0','uFk','uRip','uV','uL','uAbs','uScat','uSky0','uSky1','uSun','uSh'].forEach(k=>U[k]=g.getUniformLocation(pr,k));
  g.uniform1i(U.uBed,0);g.disable(g.BLEND);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();GL=null});
  GL={c,g,U};}catch(e){console.warn('pond gl',e);GL=false}return GL}

/* ================= 一个水塘 ================= */
function make(cfg){
 const R=cfg.R,N=cfg.N||128,dmax=cfg.dmax,depth=cfg.depth,seed=cfg.seed||1;
 const pond={cfg,t:0,rip:[],bub:[],tex:{},img:{},nextB:.5,nextA:3,nextH:4,hp:null,hsBox:null};
 const dep=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5)/N*2*R-R,v=(j+.5)/N*2*R-R;dep[i+j*N]=Math.max(0,depth(u,v))}
 const D=(u,v)=>{const i=Math.round((u+R)/(2*R)*N-.5),j=Math.round((v+R)/(2*R)*N-.5);if(i<0||j<0||i>=N||j>=N)return 0;return dep[i+j*N]};
 pond.depthAt=D;
 const rnd=(()=>{let s=seed*9301+49297;return()=>(s=(s*16807)%2147483647)/2147483647})();
 // ---- 塘底贴图 ----
 function bed(nt){const out=new Uint8Array(N*N*4),step=cfg.step||0;
  const base=nt?[44,50,46]:[152,148,134],peb=nt?[70,74,68]:[188,184,170],moss=nt?[44,64,50]:[98,124,98],dark=nt?.55:.62;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=i+j*N,u=(i+.5)/N*2*R-R,v=(j+.5)/N*2*R-R,d=dep[k],o=k*4;
   const n=fbm(u*.32+seed,v*.32),n2=fbm(u*1.6,v*1.6+seed,3),sr=Math.sin((u*.8+v*.35)*2.4+n*5)*.5+.5;
   let r=base[0]*(.78+.34*n+.06*sr+.08*(n2-.5)),g=base[1]*(.78+.34*n+.06*sr+.08*(n2-.5)),b=base[2]*(.78+.34*n+.06*sr+.08*(n2-.5));
   // 卵石：抖动网格
   const cs=cfg.peb||1.15,gi=Math.floor(u/cs),gj=Math.floor(v/cs);let pb=null,pd=1e9;
   for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const X=gi+a,Y=gj+c,h1=hs(X+seed,Y),h2=hs(Y,X+seed*3),cx=(X+.2+h1*.6)*cs,cy=(Y+.2+h2*.6)*cs,rr=cs*(.18+.34*hs(X*3,Y*7+seed));
    const dn=D(cx,cy),dens=(dn<.05?.9:dn<2.5?.75:.38)*(cfg.pebD==null?1:cfg.pebD);if(hs(X*7+1,Y*3+seed)>dens)continue;const an=Math.atan2(v-cy,u-cx),dd=Math.hypot(u-cx,(v-cy)*1.15)/rr*(1+(hs(X*5+Math.round(an*2),Y*3)-.5)*.22); /* 卵石不正圆 */if(dd<pd){pd=dd;pb=[cx,cy,rr,hs(X+2,Y+5)]}}
   if(pb&&pd<1){const h=Math.sqrt(1-pd*pd),lx=(u-pb[0])/pb[2],ly=(v-pb[1])/pb[2],sh=clamp(-(lx*.62+ly*.62)*.9+h*.6,0,1.4),tn=.72+pb[3]*.45;
    r=peb[0]*tn*(.55+.55*sh);g=peb[1]*tn*(.55+.55*sh);b=peb[2]*tn*(.55+.55*sh);if(pb[3]>.7){r*=.82;g*=.86;b*=.84}}
   else if(pb&&pd<1.35){const s=.62+.38*(pd-1)/.35;r*=s;g*=s;b*=s} // 接触阴影
   // 青苔/藻
   const mm=fbm(u*.42+9,v*.42+seed*2);if(mm>.54&&d<dmax*.75){const a=clamp((mm-.54)*6,0,1)*(.55+.45*fbm(u*2.2,v*2.2));r=mix(r,moss[0]*(.8+.4*n2),a);g=mix(g,moss[1]*(.8+.4*n2),a);b=mix(b,moss[2]*(.8+.4*n2),a)}
   // 台阶线（向光的一侧暗）
   if(step>0&&d>0){const l0=Math.floor(d/step),l1=Math.floor(D(u-.45,v-.45)/step);if(l1<l0){r*=dark;g*=dark;b*=dark}else if(Math.floor(D(u+.45,v+.45)/step)<l0){r*=1.12;g*=1.12;b*=1.1}}
   const dk=1-.22*clamp(d/dmax,0,1);out[o]=clamp(r*dk,0,255);out[o+1]=clamp(g*dk,0,255);out[o+2]=clamp(b*dk,0,255);out[o+3]=d>0?Math.max(2,Math.round(clamp(d/dmax,0,1)*255)):0}
  return out}
 pond.bedData=nt=>pond.img[nt?1:0]||(pond.img[nt?1:0]=bed(nt));
 // ---- 水草 / 芦苇 / 海马的位置 ----
 const pick=(test,tries)=>{for(let k=0;k<(tries||400);k++){const u=(rnd()*2-1)*R,v=(rnd()*2-1)*R,d=D(u,v);if(test(d,u,v))return [u,v,d]}return null};
 pond.weeds=[];const nw=cfg.weeds==null?7:cfg.weeds;
 for(let k=0;k<nw;k++){const p=pick(d=>d>Math.min(dmax*.45,2.2));if(!p)break;const bl=[];const nb=3+(rnd()*4|0);
  for(let b=0;b<nb;b++)bl.push({ox:(rnd()-.5)*.8,oy:(rnd()-.5)*.8,len:p[2]*(.55+rnd()*.42),w:(.16+rnd()*.14)*(cfg.weedW||1),ph:rnd()*6.28,lean:(rnd()-.5)*.5,tw:rnd()*6.28,hue:rnd()});
  pond.weeds.push({u:p[0],v:p[1],d:p[2],bl})}
 const ssz=cfg.shell||0;
 if(ssz){let best=null,bs=-1e9;for(let k=0;k<600;k++){const u=(rnd()*2-1)*R*.6,v=(rnd()*2-1)*R*.6,d=D(u,v);if(d<dmax*.35)continue;
   // 整只海螺都要落在水里（四角都要有水），离指定点近、深度适中（看得清）
   let ok=true;for(const [a,b] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,0]])if(D(u+a*ssz*.8,v+b*ssz*.8)<.2)ok=false;if(!ok)continue;
   const sc=-Math.hypot(u-(cfg.hx||0),v-(cfg.hy||0))*.6-Math.abs(d-dmax*.55)*1.2;if(sc>bs){bs=sc;best=[u,v,d]}}
  if(!best)best=[cfg.hx||0,cfg.hy||0,D(cfg.hx||0,cfg.hy||0)];
  pond.hp={u:best[0],v:best[1],d:best[2],th:cfg.th==null?-2.1:cfg.th}}
 pond.reeds=[];const nr=cfg.reeds==null?5:cfg.reeds;
 for(let k=0;k<nr;k++){const p=pick((d,u,v)=>d>.05&&d<Math.max(.5,dmax*.14)&&!pond.reeds.some(r=>Math.hypot(r.u-u,r.v-v)<R*.35),900);if(!p)break;const bl=[],nb=5+(rnd()*6|0);
  for(let b=0;b<nb;b++)bl.push({ox:(rnd()-.5)*1.1,oy:(rnd()-.5)*1.1,h:(cfg.reedH||5)*(.45+rnd()*.7),w:(.07+rnd()*.07)*(cfg.reedW||1),lx:(rnd()-.5)*.9,ly:(rnd()-.5)*.9,ph:rnd()*6.28,cat:rnd()<.22,dry:rnd()});
  pond.reeds.push({u:p[0],v:p[1],bl})}
 pond.vents=[];for(let k=0;k<2;k++){const p=pick(d=>d>dmax*.5);if(p)pond.vents.push({u:p[0],v:p[1],d:p[2],next:rnd()*2})}
 pond.ripple=(u,v,amp)=>{pond.rip.push({u,v,t:0,a:amp==null?.06:amp});if(pond.rip.length>8)pond.rip.shift()};
 return pond}

/* 每帧：推进时间、生成/上升气泡、涟漪老化 */
function update(p,dt){if(RM())dt=0;p.t+=dt;const t=p.t;
 for(let i=p.rip.length-1;i>=0;i--){p.rip[i].t+=dt;if(p.rip[i].t>4)p.rip.splice(i,1)}
 for(const v of p.vents){v.next-=dt;if(v.next<=0){v.next=v.burst>0?.12+Math.random()*.25:1.4+Math.random()*3;v.burst=v.burst>0?v.burst-1:(Math.random()*4|0);
  if(p.bub.length<26)p.bub.push({u:v.u+(Math.random()-.5)*.3,v:v.v+(Math.random()-.5)*.3,z:-v.d+.1,r:(.05+Math.random()*.09)*(p.cfg.bubS||1),vz:(1.1+Math.random()*.9)*(p.cfg.bubV||1),ph:Math.random()*6.3})}}
 if(p.hp){p.nextH-=dt;if(p.nextH<=0){p.nextH=5+Math.random()*7;const s=p.snout;if(s)for(let k=0;k<2+(Math.random()*3|0);k++)p.bub.push({u:s[0]+(Math.random()-.5)*.1,v:s[1],z:s[2]-k*.25,r:(.04+Math.random()*.05)*(p.cfg.bubS||1),vz:(.8+Math.random()*.5)*(p.cfg.bubV||1),ph:Math.random()*6.3})}}
 p.nextA-=dt;if(p.nextA<=0){p.nextA=3+Math.random()*6;const R=p.cfg.R;for(let k=0;k<20;k++){const u=(Math.random()*2-1)*R*.8,v=(Math.random()*2-1)*R*.8;if(p.depthAt(u,v)>.6){p.ripple(u,v,.022);break}}}
 for(let i=p.bub.length-1;i>=0;i--){const b=p.bub[i];b.z+=b.vz*dt;b.ph+=dt*(5+b.vz);b.r*=1+dt*.06;if(b.z>-.04){p.ripple(b.u,b.v,.035+b.r*.25);b.pop=1;p.bub.splice(i,1)}}}

/* 画整个水塘：水体 → 水下（水草、海马、气泡、倒影）→ 水面 → 芦苇 */
const tintW=(c,z,nt,abs,scat)=>{const T=[Math.exp(-abs[0]*z),Math.exp(-abs[1]*z),Math.exp(-abs[2]*z)];return [c[0]*T[0]+scat[0]*255*(1-T[0]),c[1]*T[1]+scat[1]*255*(1-T[1]),c[2]*T[2]+scat[2]*255*(1-T[2])]};
function draw(p,g,V){
 const {P,dpr,nt}=V,a0=V.alpha==null?1:V.alpha,R=p.cfg.R,t=p.t,rm=RM();
 const abs=nt?[.62,.42,.46]:[.26,.12,.14],scat=nt?[.012,.03,.026]:[.24,.36,.35]; // 白天：更清、偏青，不再发白
 // 每单位的屏幕像素（水平、竖直）
 const c0=P(0,0,0),cu=P(1,0,0),cz=P(0,0,1),Sh=Math.hypot(cu[0]-c0[0],cu[1]-c0[1]),Sv=Math.abs(cz[1]-c0[1]);V.Sh=Sh;
 const yaw=V.yaw||0,pitch=V.pitch||.9,Vv=[Math.sin(yaw)*Math.sin(pitch),Math.cos(yaw)*Math.sin(pitch),Math.cos(pitch)];
 const o=P(-R,-R,0),a=P(R,-R,0),b=P(-R,R,0);
 const plane=img=>{const n=img.width;g.setTransform(dpr*(a[0]-o[0])/n,dpr*(a[1]-o[1])/n,dpr*(b[0]-o[0])/n,dpr*(b[1]-o[1])/n,dpr*o[0],dpr*o[1]);g.globalAlpha=a0;g.drawImage(img,0,0);g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0)};
 // 海螺：平放在塘底，水流让它极轻地晃
 const hp=p.hp,ssz=p.cfg.shell;let SQ=null;
 const sway=(q,ph)=>rm?0:Math.sin(t*.75+ph-q*2.3)*q*q*.9+Math.sin(t*1.9+ph*2-q*4)*q*.12;
 if(hp){const zc=-hp.d*.9,th=hp.th+(rm?0:Math.sin(t*.5)*.015);SQ=shellQuad(P,hp.u,hp.v,zc,ssz,th);SQ.z=zc;
  const xs=[SQ.o[0],SQ.r[0],SQ.d[0],SQ.q[0]],ys=[SQ.o[1],SQ.r[1],SQ.d[1],SQ.q[1]],x0=Math.min(...xs),y0=Math.min(...ys);p.hsBox=[x0,y0,Math.max(...xs)-x0,Math.max(...ys)-y0];
  const m=SQ.at(SHELL.mouth[0],SHELL.mouth[1]);p.snout=[m[0],m[1],zc+.15]}
 // ---- 水体 ----
 const L=gl(),N=p.cfg.N||128;
 const setU=(G2,U,mode)=>{G2.uniform1f(U.uT,t);G2.uniform1f(U.uMode,mode);G2.uniform1f(U.uR,R);G2.uniform1f(U.uDmax,p.cfg.dmax);G2.uniform1f(U.uCaus,nt?.22:.55);G2.uniform1f(U.uRefr,p.cfg.refr||.9);
  G2.uniform1f(U.uF0,nt?.08:.1);G2.uniform1f(U.uFk,nt?.9:.85);
  const rp=new Float32Array(32);p.rip.forEach((r,i)=>{rp[i*4]=r.u;rp[i*4+1]=r.v;rp[i*4+2]=r.t;rp[i*4+3]=r.a});G2.uniform4fv(U.uRip,rp);
  G2.uniform3f(U.uV,Vv[0],Vv[1],Vv[2]);G2.uniform3f(U.uL,-Vv[0]-.18,-Vv[1]+.12,Vv[2]);G2.uniform3f(U.uAbs,abs[0],abs[1],abs[2]);G2.uniform3f(U.uScat,scat[0],scat[1],scat[2]);
  if(nt){G2.uniform3f(U.uSky0,.03,.04,.04);G2.uniform3f(U.uSky1,.16,.19,.18);G2.uniform3f(U.uSun,.55,.62,.6)}else{G2.uniform3f(U.uSky0,.86,.86,.82);G2.uniform3f(U.uSky1,.98,.97,.94);G2.uniform3f(U.uSun,1,1,.97)}
  if(hp)G2.uniform4f(U.uSh,hp.u+.25,hp.v+.35,ssz*.34,nt?.4:.3);else G2.uniform4f(U.uSh,0,0,1,0)};
 if(L){const G2=L.g,U=L.U;if(L.c.width!==N){L.c.width=L.c.height=N}G2.viewport(0,0,N,N);
  const key=nt?1:0;let tx=p.tex[key];if(!tx||tx.gl!==G2){tx={gl:G2,t:G2.createTexture()};p.tex[key]=tx;G2.bindTexture(G2.TEXTURE_2D,tx.t);
   G2.pixelStorei(G2.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);G2.texImage2D(G2.TEXTURE_2D,0,G2.RGBA,N,N,0,G2.RGBA,G2.UNSIGNED_BYTE,p.bedData(nt));
   G2.texParameteri(G2.TEXTURE_2D,G2.TEXTURE_MIN_FILTER,G2.LINEAR);G2.texParameteri(G2.TEXTURE_2D,G2.TEXTURE_MAG_FILTER,G2.LINEAR);G2.texParameteri(G2.TEXTURE_2D,G2.TEXTURE_WRAP_S,G2.CLAMP_TO_EDGE);G2.texParameteri(G2.TEXTURE_2D,G2.TEXTURE_WRAP_T,G2.CLAMP_TO_EDGE)}
  G2.activeTexture(G2.TEXTURE0);G2.bindTexture(G2.TEXTURE_2D,tx.t);setU(G2,U,0);G2.clearColor(0,0,0,0);G2.clear(G2.COLOR_BUFFER_BIT);G2.drawArrays(G2.TRIANGLE_STRIP,0,4);g.imageSmoothingEnabled=true;plane(L.c)}
 else{if(!p.fb){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N),d=p.bedData(nt);
   for(let k=0;k<N*N;k++){const dd=d[k*4+3]/255*p.cfg.dmax*1.35+.15,c3=tintW([d[k*4],d[k*4+1],d[k*4+2]],dd,nt,abs,scat);im.data[k*4]=c3[0];im.data[k*4+1]=c3[1];im.data[k*4+2]=c3[2];im.data[k*4+3]=d[k*4+3]?255:0}x.putImageData(im,0,0);p.fb=c}plane(p.fb)}
 g.setTransform(dpr,0,0,dpr,0,0);
 // ---- 水下 ----
 const tw=(c,z)=>tintW(c,Math.max(0,-z)*1.3+.1,nt,abs,scat),rgb=(c,al)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${al})`;
 const wob=(x,y,z)=>{const w=rm?0:Math.sin(t*2.1+x*1.7+y)*.05*Math.min(1,-z);return [x+w,y]};
 const weedC0=nt?[46,70,54]:[78,110,82],weedC1=nt?[90,122,98]:[146,172,128];
 const items=[];
 for(const w of p.weeds)for(const bl of w.bl){const bu=w.u+bl.ox,bv=w.v+bl.oy,pts=[];for(let s=0;s<=12;s++){const q=s/12,z=-w.d+q*bl.len,sw=sway(q,bl.ph);const x=bu+bl.lean*q*bl.len*.3+sw,y=bv+sw*.4;pts.push([x,y,z,q])}items.push({k:'w',pts,bl,y:P(bu,bv,0)[1]})}
 if(hp)items.push({k:'h',y:-1e9}); // 平放在塘底：先画，水草长在它上面
 items.sort((A,B)=>A.y-B.y);
 const drawBlade=(pts,bl)=>{for(let s=0;s<pts.length-1;s++){const [x0,y0,z0,q0]=pts[s],[x1,y1,z1,q1]=pts[s+1];const A=P(...wob(x0,y0,z0),z0),B=P(...wob(x1,y1,z1),z1);
   const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,twa=Math.cos(q0*3.2+bl.tw+(rm?0:t*.6)),wd=bl.w*Sh*(1-q0*.7),wa=Math.max(.35,wd*(.25+.75*Math.abs(twa))),wb=Math.max(.3,bl.w*Sh*(1-q1*.7)*(.25+.75*Math.abs(Math.cos(q1*3.2+bl.tw+(rm?0:t*.6)))));
   const c=tw([mix(weedC0[0],weedC1[0],twa>0?.25+.6*twa:.1),mix(weedC0[1],weedC1[1],twa>0?.25+.6*twa:.1),mix(weedC0[2],weedC1[2],twa>0?.25+.6*twa:.1)],(z0+z1)/2);
   g.fillStyle=rgb(c,.92*a0);g.beginPath();g.moveTo(A[0]+nx*wa/2,A[1]+ny*wa/2);g.lineTo(B[0]+nx*wb/2,B[1]+ny*wb/2);g.lineTo(B[0]-nx*wb/2,B[1]-ny*wb/2);g.lineTo(A[0]-nx*wa/2,A[1]-ny*wa/2);g.closePath();g.fill()}};
 for(const it of items){if(it.k==='w')drawBlade(it.pts,it.bl);
  else if(!p.hideShell)sunkShell(p,g,V,SQ,t,nt,abs,scat,a0,rm,tw);}
 // 气泡
 for(const bb of p.bub){const x=bb.u+(rm?0:Math.sin(bb.ph)*.06),A=P(x,bb.v,bb.z),r=Math.max(.6,bb.r*Sh),c=tw(nt?[200,214,206]:[255,255,252],bb.z);
  g.fillStyle=rgb(c,.1*a0);g.strokeStyle=rgb(c,.62*a0);g.lineWidth=Math.max(.4,r*.28);g.beginPath();g.ellipse(A[0],A[1],r,r*(.92+.08*Math.sin(bb.ph*2)),0,0,7);g.fill();g.stroke();
  g.fillStyle=rgb(c,.9*a0);g.beginPath();g.arc(A[0]-r*.35,A[1]-r*.38,Math.max(.3,r*.28),0,7);g.fill()}
 // 芦苇倒影（在水面之前，波动）
 const reedC=nt?[84,104,86]:[104,128,96],reedT=nt?[130,128,108]:[186,178,144],catC=nt?[58,50,42]:[104,86,66];
 const reedPts=(r,bl,mir)=>{const pts=[];const sw=rm?0:Math.sin(t*1.1+bl.ph)*.5+Math.sin(t*2.7+bl.ph*1.7)*.12;for(let s=0;s<=10;s++){const q=s/10,z=q*bl.h,bend=q*q;pts.push([r.u+bl.ox+bl.lx*bend*bl.h*.25+sw*bend*.55,r.v+bl.oy+bl.ly*bend*bl.h*.25,mir?-z:z,q])}return pts};
 const strokeReed=(pts,bl,al,mir)=>{for(let s=0;s<pts.length-1;s++){const A=P(pts[s][0]+(mir&&!rm?Math.sin(t*2.4+s)*.08:0),pts[s][1],pts[s][2]),B=P(pts[s+1][0]+(mir&&!rm?Math.sin(t*2.4+s+1)*.08:0),pts[s+1][1],pts[s+1][2]),q=pts[s][3];
   const c=[mix(reedC[0],reedT[0],clamp((q-.55)*2*bl.dry,0,1)),mix(reedC[1],reedT[1],clamp((q-.55)*2*bl.dry,0,1)),mix(reedC[2],reedT[2],clamp((q-.55)*2*bl.dry,0,1))];
   g.strokeStyle=rgb(c,al);g.lineWidth=Math.max(.45,bl.w*Sh*(1-q*.8));g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}
  if(bl.cat){const A=P(pts[7][0],pts[7][1],pts[7][2]),B=P(pts[9][0],pts[9][1],pts[9][2]);g.strokeStyle=rgb(catC,al);g.lineWidth=Math.max(1,bl.w*Sh*2.6);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}};
 g.lineCap='round';
 for(const r of p.reeds)for(const bl of r.bl)strokeReed(reedPts(r,bl,1),bl,(nt?.16:.2)*a0,1);
 // ---- 水面 ----
 if(L){const G2=L.g,U=L.U;setU(G2,U,1);G2.clear(G2.COLOR_BUFFER_BIT);G2.drawArrays(G2.TRIANGLE_STRIP,0,4);plane(L.c)}
 g.setTransform(dpr,0,0,dpr,0,0);
 // 芦苇：按远近排
 const rs=p.reeds.slice().sort((A,B)=>P(A.u,A.v,0)[1]-P(B.u,B.v,0)[1]);
 for(const r of rs){for(const bl of r.bl)strokeReed(reedPts(r,bl,0),bl,a0,0);
  const A=P(r.u,r.v,0);g.strokeStyle=nt?`rgba(200,214,206,${.18*a0})`:`rgba(255,255,255,${.45*a0})`;g.lineWidth=.6;g.beginPath();g.ellipse(A[0],A[1],Sh*.9,Sh*.9*Math.cos(pitch),0,0,7);g.stroke()}
 p.scr={c:c0,Sh,rx:R*Sh,ry:R*Sh*Math.cos(pitch)}}

window.scPond={SHELL,shellImg,make,update,draw,fbm,hs,gl};
})();
