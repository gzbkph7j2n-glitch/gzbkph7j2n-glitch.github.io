/* 水塘（共用）：第三页岛上的小水塘 + 记忆应用首屏的大水塘都用这一套。
   水面用 WebGL 着色（离屏）：
     · 水体：按法线偏移采样塘底（折射）、Beer–Lambert 按深度吸收、焦散（程序化）、海马投在塘底的软影；
     · 水面：菲涅尔反射天色、太阳/月亮高光、岸边弯月面，涟漪是法线扰动（气泡破裂、轻点水面）。
   塘底贴图是程序生成的：淤泥、卵石（带光影与接触阴影）、青苔、按台阶的深浅线（呼应岛的分层）。
   水下的海草（会扭转的带状叶）、海马、气泡在水体与水面之间画，按自身深度被水染色；岸边芦苇与倒影在水面之后画。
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

/* ================= 海马几何（设计坐标，头朝左；记忆应用的解剖图也用它） ================= */
// [x, y, 前侧宽(腹/下巴), 后侧宽(背/头顶)]
const CP=[[11,35.5,2.3,2.3],[21,35.2,1.8,1.8],[32,34.6,2,2.1],[41.5,33.2,3.4,3.9],[50.5,30.6,6.2,8.2],[58.8,33.4,5.6,9.6],[64,44,5.8,6.8],[65,57,10.5,7.2],[62.6,71,15,8.2],[59.6,85,15.6,8.2],[59,98.5,11.6,7.4],[61.8,110.5,7,5.8],[66.6,124,4.6,4.4],[67.4,138,3.6,3.4],[62.4,150.4,2.8,2.7],[52.6,156,2.2,2.1],[44.6,151.2,1.8,1.7],[45.2,143.4,1.4,1.35],[52,141,1.05,1],[55.8,145.6,.72,.72]];
const ST=16;
const G=(function(){
 const P=[],n=CP.length;const at=i=>CP[Math.max(0,Math.min(n-1,i))];
 for(let s=0;s<n-1;s++)for(let q=0;q<ST;q++){const t=q/ST,t2=t*t,t3=t2*t,p0=at(s-1),p1=at(s),p2=at(s+1),p3=at(s+2);
  const cr=k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);
  P.push({x:cr(0),y:cr(1),wf:Math.max(.3,cr(2)),wb:Math.max(.3,cr(3))})}
 P.push({x:at(n-1)[0],y:at(n-1)[1],wf:at(n-1)[2],wb:at(n-1)[3]});
 let a=0;P.forEach((p,i)=>{if(i)a+=Math.hypot(p.x-P[i-1].x,p.y-P[i-1].y);p.s=a});
 P.forEach((p,i)=>{const A=P[Math.max(0,i-1)],B=P[Math.min(P.length-1,i+1)];let tx=B.x-A.x,ty=B.y-A.y,l=Math.hypot(tx,ty)||1;p.tx=tx/l;p.ty=ty/l;p.nx=-p.ty;p.ny=p.tx;
  p.L={x:p.x+p.nx*p.wf,y:p.y+p.ny*p.wf};p.R={x:p.x-p.nx*p.wb,y:p.y-p.ny*p.wb};p.V={x:p.x-p.nx*p.wb*.42,y:p.y-p.ny*p.wb*.42}});
 const I=k=>Math.round(k*ST);
 const tS=I(6.6),tE=I(11),N=P.length-1;
 const trunk=[];{const NT=10,s0=P[tS].s,s1=P[tE].s;let j=tS;for(let r=0;r<=NT;r++){const ss=s0+(s1-s0)*r/NT;while(j<tE&&P[j].s<ss)j++;trunk.push(j)}}
 const tail=[tE];{let j=tE;while(j<N-2){const w=P[j].wf+P[j].wb,target=P[j].s+Math.max(1.35,w*.72);while(j<N&&P[j].s<target)j++;if(N-j<3)j=N;tail.push(j)}}
 let cx=0,cy=0,cn=0;for(let i=I(14.6);i<=N;i++){cx+=P[i].x;cy+=P[i].y;cn++}
 const eyeP=P[I(4.35)],crownB=P[I(4.9)];
 return {P,I,tS,tE,N,trunk,tail,curl:{x:cx/cn,y:cy/cn},len:a,
  eye:{x:eyeP.x-eyeP.nx*eyeP.wb*.12,y:eyeP.y-eyeP.ny*eyeP.wb*.12-.4},
  crown:{x:crownB.R.x,y:crownB.R.y},bbox:[4,3,88,168]}})();
const CROWN=[[-.55,-1,5.2],[-.15,-1,6.6],[.25,-1,5.8],[.62,-.9,4.6],[.9,-.6,3.2]];
const FIN0=G.I(8.25),FIN1=G.I(9.75),FINR=13;
function finRay(k,t,amp){const f=k/(FINR-1),i=Math.round(FIN0+(FIN1-FIN0)*f),p=G.P[i],len=(4.2+7.6*Math.sin(Math.PI*(.12+.82*f)))*(1-.12*f);
 const wv=RM()?0:Math.sin(t*4.4-k*.55)*.13*(amp==null?1:amp),dx=-p.nx*.82+p.tx*.34,dy=-p.ny*.82+p.ty*.34,ca=Math.cos(wv),sa=Math.sin(wv);
 const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;return {b:p.R,tip:{x:p.R.x+rx*len,y:p.R.y+ry*len},mid:{x:p.R.x+rx*len*.5-p.tx*.4,y:p.R.y+ry*len*.5-p.ty*.4},p}}
function bodyPath(g,i0,i1){const P=G.P;g.beginPath();g.moveTo(P[i0].L.x,P[i0].L.y);for(let i=i0+1;i<=i1;i++)g.lineTo(P[i].L.x,P[i].L.y);for(let i=i1;i>=i0;i--)g.lineTo(P[i].R.x,P[i].R.y);g.closePath()}

/* 小海马：水里的那只（写实一些：沙石色、骨环、背棱小结节、半透明背鳍在扇） */
function drawHorse(g,M,t,o){ // M: 设计坐标 -> CSS 像素的仿射 [a,b,c,d,e,f]；o: {dpr,tint(rgb)->rgb,alpha,px(屏幕高度)}
 const P=G.P,d=o.dpr||1;g.save();g.setTransform(M[0]*d,M[1]*d,M[2]*d,M[3]*d,M[4]*d,M[5]*d);g.globalAlpha=o.alpha==null?1:o.alpha;
 const C=(r,gg,b,a)=>{const c=o.tint?o.tint([r,gg,b]):[r,gg,b];return `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a==null?1:a})`};
 const nt=o.nt,u=1/Math.max(.01,Math.hypot(M[0],M[1]));
 const lit=nt?[150,146,128]:[214,198,166],mid=nt?[96,92,80]:[166,146,112],drk=nt?[46,44,40]:[98,84,64];
 // 背鳍（身后，半透明）
 {const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t*1.4,1.3));g.beginPath();g.moveTo(R[0].b.x,R[0].b.y);R.forEach(r=>g.quadraticCurveTo(r.mid.x,r.mid.y,r.tip.x,r.tip.y));for(let k=FINR-1;k>=0;k--)g.lineTo(R[k].b.x,R[k].b.y);g.closePath();
  g.fillStyle=C(lit[0],lit[1],lit[2],.32);g.fill();if(o.px>26){g.lineWidth=.35*u;g.strokeStyle=C(mid[0],mid[1],mid[2],.55);R.forEach(r=>{g.beginPath();g.moveTo(r.b.x,r.b.y);g.quadraticCurveTo(r.mid.x,r.mid.y,r.tip.x,r.tip.y);g.stroke()})}}
 // 身体：分段，横向渐变（背光侧暗、腹侧受光）
 const step=o.px>60?2:o.px>24?4:8;
 for(let i=0;i<G.N;i+=step){const j=Math.min(G.N,i+step+1),m=P[(i+j)>>1],gr=g.createLinearGradient(m.L.x,m.L.y,m.R.x,m.R.y);
  gr.addColorStop(0,C(mid[0],mid[1],mid[2]));gr.addColorStop(.28,C(lit[0],lit[1],lit[2]));gr.addColorStop(.62,C(mid[0],mid[1],mid[2]));gr.addColorStop(1,C(drk[0],drk[1],drk[2]));
  bodyPath(g,i,j);g.fillStyle=gr;g.fill()}
 // 斑驳
 if(o.px>24){g.save();bodyPath(g,0,G.N);g.clip();for(let k=0;k<70;k++){const i=(k*37)%G.N,p=P[i],c=(hs(k,3)-.5)*1.6,w=c>0?p.wb:p.wf,x=p.x-p.nx*c*w,y=p.y-p.ny*c*w;g.fillStyle=hs(k,9)>.6?C(236,226,200,.5):C(drk[0],drk[1],drk[2],.35);g.beginPath();g.arc(x,y,.35+hs(k,5)*.7,0,7);g.fill()}g.restore()}
 // 骨环与背棱结节
 if(o.px>14){const rings=[...G.trunk.slice(0,-1),...G.tail.slice(1,-1)];g.lineCap='round';
  rings.forEach(j=>{const p=P[j],w=p.wf+p.wb;g.lineWidth=Math.max(.35,w*.06)*(o.px>40?1:1.4);g.strokeStyle=C(drk[0],drk[1],drk[2],.55);g.beginPath();g.moveTo(p.L.x,p.L.y);g.quadraticCurveTo(p.x+p.tx*w*.25,p.y+p.ty*w*.25,p.R.x,p.R.y);g.stroke()
   if(o.px>30){g.fillStyle=C(lit[0]+20,lit[1]+20,lit[2]+20,.9);g.beginPath();g.arc(p.R.x,p.R.y,Math.max(.35,w*.05),0,7);g.fill()}})}
 // 头冠小刺
 const c=G.crown;g.lineCap='round';for(const [dx,dy,len] of CROWN){g.lineWidth=.9*u*(o.px>40?1:1.6);g.strokeStyle=C(mid[0],mid[1],mid[2]);g.beginPath();g.moveTo(c.x+dx*.8,c.y+.6);g.quadraticCurveTo(c.x+dx*len*.2,c.y-len*.4,c.x+dx*len*.5,c.y+dy*len*.7);g.stroke()}
 // 鳃盖
 if(o.px>24){const q=P[G.I(5.1)];g.lineWidth=.5;g.strokeStyle=C(drk[0],drk[1],drk[2],.5);g.beginPath();g.arc(q.x+q.nx*1.2,q.y+q.ny*1.2,4.6,-2.1,.8);g.stroke()}
 // 眼
 const e=G.eye;g.fillStyle=C(24,22,20);g.beginPath();g.arc(e.x,e.y,o.px>30?1.7:2.4,0,7);g.fill();if(o.px>18){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(e.x-.5,e.y-.5,.5,0,7);g.fill()}
 // 胸鳍
 if(o.px>30){const p=P[G.I(6.2)];g.lineWidth=.3;g.strokeStyle=C(lit[0],lit[1],lit[2],.6);for(let k=0;k<6;k++){const an=Math.atan2(p.ty,p.tx)-.9+k*.2+(RM()?0:Math.sin(t*7-k*.8)*.15),len=3.4-Math.abs(k-2.5)*.35;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+Math.cos(an)*len,p.y+Math.sin(an)*len);g.stroke()}}
 g.restore();g.globalAlpha=1}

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
float caus(vec2 p,float t){vec2 i=p;float c=1.;float inten=.005;
 for(int n=0;n<4;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}
 c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
void main(){vec2 p=(vUv*2.-1.)*uR;vec4 b0=texture2D(uBed,vUv);
 if(b0.a<.004){gl_FragColor=vec4(0.);return;}
 float e=.1;float hc=wave(p);vec3 N=normalize(vec3(-(wave(p+vec2(e,0.))-hc)/e,-(wave(p+vec2(0.,e))-hc)/e,1.));
 float edge=smoothstep(.004,.05,b0.a);
 if(uMode<.5){float d0=b0.a*uDmax;vec2 off=N.xy*uRefr*(.3+min(d0,8.)*.16)/uR;
  vec4 b=texture2D(uBed,vUv+off);if(b.a<.004)b=b0;float d=b.a*uDmax;
  vec2 cp=(p+N.xy*.8)*.62+40.;float c=caus(cp,uT*.42)*.85+caus(cp*1.63+7.,uT*.35)*.4;c*=exp(-d*.16)*uCaus;
  vec3 col=b.rgb*(1.+c*1.7);
  float sd=length(p-uSh.xy)/max(.01,uSh.z);col*=1.-uSh.w*exp(-sd*sd*1.6);
  vec3 T=exp(-uAbs*(d*1.35+.15));col=col*T+uScat*(1.-T);
  gl_FragColor=vec4(col*edge,edge);}
 else{vec3 V=normalize(uV);float nv=max(dot(N,V),0.);float fr=mix(uF0,1.,pow(1.-nv,4.))*uFk;
  vec3 R=reflect(-V,N);vec3 sky=mix(uSky0,uSky1,clamp(R.z*1.25,0.,1.));
  vec3 H=normalize(normalize(uL)+V);float nh=max(dot(N,H),0.);float sp=pow(nh,420.)*2.4+pow(nh,60.)*.16;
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
    const dn=D(cx,cy),dens=dn<.05?.9:dn<2.5?.75:.38;if(hs(X*7+1,Y*3+seed)>dens)continue;const dd=Math.hypot(u-cx,(v-cy)*1.15)/rr;if(dd<pd){pd=dd;pb=[cx,cy,rr,hs(X+2,Y+5)]}}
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
 const hsz=cfg.horse||0;
 if(hsz){let best=null,bs=-1e9;for(let k=0;k<500;k++){const u=(rnd()*2-1)*R*.7,v=(rnd()*2-1)*R*.7,d=D(u,v);if(d<hsz*1.15+1)continue;const s=-Math.hypot(u-(cfg.hx||0),v-(cfg.hy||0))+d*.3;if(s>bs){bs=s;best=[u,v,d]}}
  if(best)pond.hp={u:best[0],v:best[1],d:best[2],zc:-Math.min(best[2]-.6,hsz*.98+.5),flip:cfg.flip?-1:1}}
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
 if(p.hp){p.nextH-=dt;if(p.nextH<=0){p.nextH=4+Math.random()*6;const s=p.snout;if(s)for(let k=0;k<2+(Math.random()*3|0);k++)p.bub.push({u:s[0]+(Math.random()-.5)*.1,v:s[1],z:s[2]-k*.25,r:(.04+Math.random()*.05)*(p.cfg.bubS||1),vz:(.8+Math.random()*.5)*(p.cfg.bubV||1),ph:Math.random()*6.3})}}
 p.nextA-=dt;if(p.nextA<=0){p.nextA=3+Math.random()*6;const R=p.cfg.R;for(let k=0;k<20;k++){const u=(Math.random()*2-1)*R*.8,v=(Math.random()*2-1)*R*.8;if(p.depthAt(u,v)>.6){p.ripple(u,v,.022);break}}}
 for(let i=p.bub.length-1;i>=0;i--){const b=p.bub[i];b.z+=b.vz*dt;b.ph+=dt*(5+b.vz);b.r*=1+dt*.06;if(b.z>-.04){p.ripple(b.u,b.v,.035+b.r*.25);b.pop=1;p.bub.splice(i,1)}}}

/* 画整个水塘：水体 → 水下（水草、海马、气泡、倒影）→ 水面 → 芦苇 */
const tintW=(c,z,nt,abs,scat)=>{const T=[Math.exp(-abs[0]*z),Math.exp(-abs[1]*z),Math.exp(-abs[2]*z)];return [c[0]*T[0]+scat[0]*255*(1-T[0]),c[1]*T[1]+scat[1]*255*(1-T[1]),c[2]*T[2]+scat[2]*255*(1-T[2])]};
function draw(p,g,V){
 const {P,dpr,nt}=V,a0=V.alpha==null?1:V.alpha,R=p.cfg.R,t=p.t,rm=RM();
 const abs=nt?[.62,.42,.46]:[.34,.2,.24],scat=nt?[.012,.03,.026]:[.36,.45,.42];
 // 每单位的屏幕像素（水平、竖直）
 const c0=P(0,0,0),cu=P(1,0,0),cz=P(0,0,1),Sh=Math.hypot(cu[0]-c0[0],cu[1]-c0[1]),Sv=Math.abs(cz[1]-c0[1]);V.Sh=Sh;
 const yaw=V.yaw||0,pitch=V.pitch||.9,Vv=[Math.sin(yaw)*Math.sin(pitch),Math.cos(yaw)*Math.sin(pitch),Math.cos(pitch)];
 const o=P(-R,-R,0),a=P(R,-R,0),b=P(-R,R,0);
 const plane=img=>{const n=img.width;g.setTransform(dpr*(a[0]-o[0])/n,dpr*(a[1]-o[1])/n,dpr*(b[0]-o[0])/n,dpr*(b[1]-o[1])/n,dpr*o[0],dpr*o[1]);g.globalAlpha=a0;g.drawImage(img,0,0);g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0)};
 // 海马位置（随水草摆）
 const hp=p.hp,hsz=p.cfg.horse;let hM=null,hsx=0,hsy=0;
 const sway=(q,ph)=>rm?0:Math.sin(t*.75+ph-q*2.3)*q*q*.9+Math.sin(t*1.9+ph*2-q*4)*q*.12;
 if(hp){const q=(hp.d+hp.zc)/hp.d,sx=sway(q,1.3)*.9;hsx=hp.u+sx;hsy=hp.v;const A=P(hsx,hsy,hp.zc),k=hsz/150,kx=k*Sh*hp.flip,ky=k*Sv,bob=rm?0:Math.sin(t*.8)*.06*hsz*Sv*.15;
  hM=[kx,0,0,ky,A[0]-kx*G.curl.x,A[1]-ky*G.curl.y+bob];p.hsBox=[A[0]-Math.abs(kx)*60,A[1]-ky*150,Math.abs(kx)*120,ky*170];
  const sn=G.P[0];p.snout=[hsx+(sn.x-G.curl.x)*k*hp.flip,hsy,hp.zc+(G.curl.y-sn.y)*k]}
 // ---- 水体 ----
 const L=gl(),N=p.cfg.N||128;
 const setU=(G2,U,mode)=>{G2.uniform1f(U.uT,t);G2.uniform1f(U.uMode,mode);G2.uniform1f(U.uR,R);G2.uniform1f(U.uDmax,p.cfg.dmax);G2.uniform1f(U.uCaus,nt?.28:1);G2.uniform1f(U.uRefr,p.cfg.refr||.9);
  G2.uniform1f(U.uF0,nt?.08:.1);G2.uniform1f(U.uFk,nt?.9:.85);
  const rp=new Float32Array(32);p.rip.forEach((r,i)=>{rp[i*4]=r.u;rp[i*4+1]=r.v;rp[i*4+2]=r.t;rp[i*4+3]=r.a});G2.uniform4fv(U.uRip,rp);
  G2.uniform3f(U.uV,Vv[0],Vv[1],Vv[2]);G2.uniform3f(U.uL,-Vv[0]-.18,-Vv[1]+.12,Vv[2]);G2.uniform3f(U.uAbs,abs[0],abs[1],abs[2]);G2.uniform3f(U.uScat,scat[0],scat[1],scat[2]);
  if(nt){G2.uniform3f(U.uSky0,.03,.04,.04);G2.uniform3f(U.uSky1,.16,.19,.18);G2.uniform3f(U.uSun,.55,.62,.6)}else{G2.uniform3f(U.uSky0,.86,.86,.82);G2.uniform3f(U.uSky1,.98,.97,.94);G2.uniform3f(U.uSun,1,1,.97)}
  if(hp){const hb=hp.d+hp.zc;G2.uniform4f(U.uSh,hsx+.6*hb,hsy+.75*hb-.2*hsz,hsz*.28,.32)}else G2.uniform4f(U.uSh,0,0,1,0)};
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
 if(hp)items.push({k:'h',y:P(hp.u,hp.v,0)[1]+.01});
 items.sort((A,B)=>A.y-B.y);
 const drawBlade=(pts,bl)=>{for(let s=0;s<pts.length-1;s++){const [x0,y0,z0,q0]=pts[s],[x1,y1,z1,q1]=pts[s+1];const A=P(...wob(x0,y0,z0),z0),B=P(...wob(x1,y1,z1),z1);
   const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,twa=Math.cos(q0*3.2+bl.tw+(rm?0:t*.6)),wd=bl.w*Sh*(1-q0*.7),wa=Math.max(.35,wd*(.25+.75*Math.abs(twa))),wb=Math.max(.3,bl.w*Sh*(1-q1*.7)*(.25+.75*Math.abs(Math.cos(q1*3.2+bl.tw+(rm?0:t*.6)))));
   const c=tw([mix(weedC0[0],weedC1[0],twa>0?.25+.6*twa:.1),mix(weedC0[1],weedC1[1],twa>0?.25+.6*twa:.1),mix(weedC0[2],weedC1[2],twa>0?.25+.6*twa:.1)],(z0+z1)/2);
   g.fillStyle=rgb(c,.92*a0);g.beginPath();g.moveTo(A[0]+nx*wa/2,A[1]+ny*wa/2);g.lineTo(B[0]+nx*wb/2,B[1]+ny*wb/2);g.lineTo(B[0]-nx*wb/2,B[1]-ny*wb/2);g.lineTo(A[0]-nx*wa/2,A[1]-ny*wa/2);g.closePath();g.fill()}};
 for(const it of items){if(it.k==='w')drawBlade(it.pts,it.bl);
  else{// 海马抓着的那根茎（更粗，深一点的绿褐）+ 海马
   const hb=hp.d,pts=[];for(let s=0;s<=14;s++){const q=s/14,z=-hb+q*(hb-.4),sw=sway(q,1.3)*.9;pts.push([hp.u+sw,hp.v,z,q])}
   g.lineCap='round';for(let s=0;s<pts.length-1;s++){const A=P(pts[s][0],pts[s][1],pts[s][2]),B=P(pts[s+1][0],pts[s+1][1],pts[s+1][2]),c=tw(nt?[62,74,56]:[112,120,86],pts[s][2]);g.strokeStyle=rgb(c,a0);g.lineWidth=Math.max(.6,.16*Sh*(1-pts[s][3]*.5));g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}
   const zt=Math.max(0,-hp.zc-hsz*.7);drawHorse(g,hM,t,{dpr,nt,px:hsz*Sv,alpha:a0,tint:c=>tw(c,-zt-.2)});g.setTransform(dpr,0,0,dpr,0,0)}}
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

window.scPond={G,CROWN,FINR,finRay,bodyPath,drawHorse,make,update,draw,fbm,hs,gl};
})();
