/* 海马（记忆应用共用）：几何 + 写实皮肤贴图 + 法线贴图 + 钢笔线稿。原创绘制。
   设计坐标：头朝左，y 向下，大约 x 0..100、y 0..175。
   · 身体 = 一条脊线（吻端 → 尾尖）+ 两侧宽度（前侧=腹/下巴，后侧=背/头顶），再加头冠、背棱结节等小件；
   · bake(k)：每设计单位 k 像素，在 CPU 上算出
       mask（覆盖度）、到轮廓的距离、最近脊线点（弧长 s、横向 q）→ 高度场（圆鼓 + 骨环沟 + 纵棱 + 结节 + 皮肤细纹）→ 法线；
       albedo（琥珀/赭色、背侧鞍斑、白色细点、眼纹、骨环沟）× 光照 → 写实彩色；
     结果：colour（画布，带透明）、normal（Uint8 RGBA：nx,ny,nz,覆盖度）、ring（Uint8：骨环/高度，给金属着色用）；
   · ink(k)：钢笔线稿笔画（变宽多边形 + 墨点 + 细刺），按从上到下排序，可逐笔画出。 */
(function(){
'use strict';
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 return (hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v};
const fbm=(x,y,o)=>{let a=0,f=1,w=.5;for(let k=0;k<(o||4);k++){a+=vn(x*f,y*f)*w;f*=2.03;w*=.5}return a};
const clamp=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};

/* ---------------- 几何 ---------------- */
// [x, y, 前侧宽, 后侧宽]
const CP=[
 [19,47.2,2.7,2.7],[23.5,46.6,2.25,2.3],[28.5,45.7,2.3,2.45],[33,44.5,2.6,2.85],[37.6,42.9,3.2,3.6],
 [42,40.6,4.6,5.6],[47.5,37.6,7.2,8.4],[53.5,36.4,8.4,9.8],[59,38.3,8.3,9.4],[63,43.6,7.4,8],
 [65.4,50.8,6.3,6.6],[66.4,58,7.2,6.4],
 [65.6,66,10.4,7.2],[63.4,76,14.4,7.9],[60.8,87,16.2,8.2],[59.6,98,15.2,8.1],[60.4,108,11.6,7.5],[62.8,117,7.8,6.4],
 [66,127,5.5,5.2],[67.6,138,4.3,4.1],[66.4,148.4,3.5,3.3],[61.6,157,2.85,2.7],[53.6,161.6,2.35,2.25],[45.6,159,1.95,1.85],
 [41.6,151.4,1.6,1.55],[44,144,1.3,1.25],[50.2,141.8,1.05,1],[54.2,145.6,.8,.78],[53,150.4,.6,.6],[49.6,151,.45,.45]];
const ST=14;
const G=(function(){
 const P=[],n=CP.length,at=i=>CP[Math.max(0,Math.min(n-1,i))];
 for(let s=0;s<n-1;s++)for(let q=0;q<ST;q++){const t=q/ST,t2=t*t,t3=t2*t,p0=at(s-1),p1=at(s),p2=at(s+1),p3=at(s+2);
  const cr=k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);
  P.push({x:cr(0),y:cr(1),wf:Math.max(.25,cr(2)),wb:Math.max(.25,cr(3))})}
 P.push({x:at(n-1)[0],y:at(n-1)[1],wf:at(n-1)[2],wb:at(n-1)[3]});
 let a=0;P.forEach((p,i)=>{if(i)a+=Math.hypot(p.x-P[i-1].x,p.y-P[i-1].y);p.s=a});
 P.forEach((p,i)=>{const A=P[Math.max(0,i-2)],B=P[Math.min(P.length-1,i+2)];let tx=B.x-A.x,ty=B.y-A.y,l=Math.hypot(tx,ty)||1;p.tx=tx/l;p.ty=ty/l;p.nx=-p.ty;p.ny=p.tx;
  p.L={x:p.x+p.nx*p.wf,y:p.y+p.ny*p.wf};p.R={x:p.x-p.nx*p.wb,y:p.y-p.ny*p.wb};p.V={x:p.x-p.nx*p.wb*.45,y:p.y-p.ny*p.wb*.45}});
 const I=k=>Math.round(k*ST),N=P.length-1;
 const nS=I(11.4),tS=I(12),tE=I(17.4);
 // 躯干 10 节（= 最多 10 层线上记忆）；尾部按粗细递减
 const trunk=[];{const NT=10,s0=P[tS].s,s1=P[tE].s;let j=tS;for(let r=0;r<=NT;r++){const ss=s0+(s1-s0)*r/NT;while(j<tE&&P[j].s<ss)j++;trunk.push(j)}}
 const tail=[tE];{let j=tE;while(j<N-4){const w=P[j].wf+P[j].wb,target=P[j].s+Math.max(1.7,w*.62);while(j<N&&P[j].s<target)j++;if(N-j<5)j=N;tail.push(j)}}
 const neck=[];for(let k=I(9.3);k<tS-3;k+=Math.round(ST*.55))neck.push(k);
 let cx=0,cy=0,cn=0;for(let i=I(23.6);i<=N;i++){cx+=P[i].x;cy+=P[i].y;cn++}
 return {P,I,N,tS,tE,nS,trunk,tail,neck,len:a,curl:{x:cx/cn,y:cy/cn},
  eye:{x:47.6,y:36.4,r:2.55},crown:{x:56.8,y:27},snout:{x:P[0].x,y:P[0].y},bbox:[2,6,100,170]}})();
const P=G.P;
// 背鳍：躯干后段到尾根的背侧
const FIN0=G.I(14.7),FIN1=G.I(17.1),FINR=17;
function finRay(k,t,amp){const f=k/(FINR-1),i=Math.round(FIN0+(FIN1-FIN0)*f),p=P[i],len=(3.6+8.4*Math.pow(Math.sin(Math.PI*(.1+.8*f)),.8))*(1-.18*f);
 const wv=(amp||0)*Math.sin(t*4.6-k*.62),dx=-p.nx*.86+p.tx*.36,dy=-p.ny*.86+p.ty*.36,ca=Math.cos(wv),sa=Math.sin(wv);
 const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca,b={x:p.x-p.nx*p.wb*.9,y:p.y-p.ny*p.wb*.9};
 return {b,tip:{x:b.x+rx*len,y:b.y+ry*len},mid:{x:b.x+rx*len*.5-p.tx*.35,y:b.y+ry*len*.5-p.ty*.35},p,len}}
// 胸鳍：鳃盖后方
function pectRays(t,amp){const p=P[G.I(9.6)],b={x:p.x-p.nx*p.wb*.05+.6,y:p.y-p.ny*p.wb*.05},R=[];
 for(let k=0;k<9;k++){const an=-.2+k*.16+(amp||0)*Math.sin(t*7-k*.7),len=4.6-Math.abs(k-4)*.38;R.push({b,tip:{x:b.x+Math.cos(an)*len,y:b.y+Math.sin(an)*len}})}return R}
// 头冠：几支短刺（相对 crown）
const CROWN=[[-4.2,1.7,-.95,2.6],[-2.1,.3,-.5,3.6],[.1,-.3,-.05,4.1],[2.3,.4,.4,3.3],[4.1,1.8,.85,2.5]];
const crownTips=()=>CROWN.map(([ox,oy,dx,l])=>{const b={x:G.crown.x+ox,y:G.crown.y+oy},a=Math.atan2(-1,dx);return {b,tip:{x:b.x+Math.cos(a)*l*Math.hypot(dx,1)/Math.hypot(dx,1),y:b.y+Math.sin(a)*l}}});
const ringPts=arr=>arr.map(j=>P[j]);
// 腹袋（雄性育儿袋）
const pouch={i0:G.I(15.7),i1:G.I(17.6)};
const anchors={
 crown:()=>({x:G.crown.x,y:G.crown.y-2.5}),eye:()=>({x:G.eye.x,y:G.eye.y}),
 trunk:()=>{const p=P[G.I(13.6)];return {x:p.x+p.nx*p.wf*.25,y:p.y+p.ny*p.wf*.25}},
 tail:()=>({x:G.curl.x,y:G.curl.y}),
 fin:()=>{const r=finRay(FINR>>1,0,0);return {x:(r.b.x+r.tip.x*1.4)/2.4,y:(r.b.y+r.tip.y*1.4)/2.4}},
 pouch:()=>{const p=P[G.I(16.4)];return {x:p.x+p.nx*p.wf*.55,y:p.y+p.ny*p.wf*.55}}};

function bodyPath(g,i0,i1){g.beginPath();g.moveTo(P[i0].L.x,P[i0].L.y);for(let i=i0+1;i<=i1;i++)g.lineTo(P[i].L.x,P[i].L.y);for(let i=i1;i>=i0;i--)g.lineTo(P[i].R.x,P[i].R.y);g.closePath()}
/* 剪影：身体 + 头冠 + 背棱结节 + 吻端小唇 */
function silhouette(g){g.fillStyle='#fff';
 for(let i=0;i<G.N;i+=2){bodyPath(g,i,Math.min(G.N,i+3));g.fill()}
 // 头顶后脑的圆鼓 + 头冠底座
 g.beginPath();g.ellipse(55.4,33.2,7.4,6.2,-.25,0,7);g.fill();
 g.beginPath();g.moveTo(51.2,31);g.quadraticCurveTo(53,25.2,56.8,24.6);g.quadraticCurveTo(60.6,25,62.2,30.4);g.closePath();g.fill();
 crownTips().forEach(c=>{const dx=c.tip.x-c.b.x,dy=c.tip.y-c.b.y,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w=1.25;g.beginPath();g.moveTo(c.b.x+nx*w,c.b.y+ny*w);g.quadraticCurveTo(c.b.x+dx*.6+nx*.25,c.b.y+dy*.6+ny*.25,c.tip.x,c.tip.y);g.quadraticCurveTo(c.b.x+dx*.6-nx*.25,c.b.y+dy*.6-ny*.25,c.b.x-nx*w,c.b.y-ny*w);g.fill()});
 // 背棱/腹棱结节：每节环一个小突起
 const knob=(p,side,h,w)=>{const sg=side==='R'?-1:1,e=p[side],ox=p.nx*sg,oy=p.ny*sg;g.beginPath();g.moveTo(e.x-p.tx*w-ox*.3,e.y-p.ty*w-oy*.3);g.quadraticCurveTo(e.x+ox*h*.7-p.tx*w*.2,e.y+oy*h*.7-p.ty*w*.2,e.x+ox*h+p.tx*w*.25,e.y+oy*h+p.ty*w*.25);g.lineTo(e.x+p.tx*w-ox*.3,e.y+p.ty*w-oy*.3);g.closePath();g.fill()};
 [...G.neck,...G.trunk,...G.tail.slice(0,-2)].forEach(j=>{const p=P[j],w=p.wf+p.wb;knob(p,'R',.5+w*.075,.45+w*.05)});
 G.trunk.forEach(j=>{const p=P[j];knob(p,'L',.45+p.wf*.05,.5)});
 // 眼上小刺、颊刺
 g.beginPath();g.moveTo(46,33.4);g.lineTo(48.6,29.6);g.lineTo(50,33.2);g.fill();
 }
function finPath(g,t,amp){const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t,amp));g.beginPath();g.moveTo(R[0].b.x,R[0].b.y);
 for(let k=0;k<FINR;k++){const r=R[k];if(!k)g.lineTo(r.tip.x,r.tip.y);else{const q=R[k-1];g.quadraticCurveTo((q.tip.x+r.tip.x)/2+(-r.p.nx)*.5,(q.tip.y+r.tip.y)/2+(-r.p.ny)*.5,r.tip.x,r.tip.y)}}
 for(let k=FINR-1;k>=0;k--)g.lineTo(R[k].b.x,R[k].b.y);g.closePath();return R}

/* 鳍的写实画法（设计坐标）：半透明琥珀膜 + 深色鳍条 + 亮缘 */
function paintFin(g,t,amp,tint){const T=tint||(c=>c),C=(c,a)=>{c=T(c);return `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`};
 const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t,amp));
 const b0=R[0].b,b1=R[FINR-1].b,m=R[FINR>>1],gr=g.createLinearGradient(m.b.x,m.b.y,m.tip.x,m.tip.y);
 gr.addColorStop(0,C([196,120,52],.82));gr.addColorStop(.55,C([226,170,98],.5));gr.addColorStop(1,C([246,214,160],.28));
 finPath(g,t,amp);g.fillStyle=gr;g.fill();void b0;void b1;
 g.lineCap='round';R.forEach((r,k)=>{g.strokeStyle=C([132,72,30],.62);g.lineWidth=.32;g.beginPath();g.moveTo(r.b.x,r.b.y);g.quadraticCurveTo(r.mid.x,r.mid.y,r.tip.x,r.tip.y);g.stroke();
  g.strokeStyle=C([255,236,200],.35);g.lineWidth=.12;g.beginPath();g.moveTo(r.b.x+.2,r.b.y);g.quadraticCurveTo(r.mid.x+.2,r.mid.y,r.tip.x,r.tip.y);g.stroke()});
 g.strokeStyle=C([250,226,186],.55);g.lineWidth=.18;g.beginPath();R.forEach((r,k)=>k?g.lineTo(r.tip.x,r.tip.y):g.moveTo(r.tip.x,r.tip.y));g.stroke();
 // 胸鳍
 const Q=pectRays(t,amp);g.beginPath();g.moveTo(Q[0].b.x,Q[0].b.y);Q.forEach(r=>g.lineTo(r.tip.x,r.tip.y));g.closePath();g.fillStyle=C([236,190,120],.42);g.fill();
 Q.forEach(r=>{g.strokeStyle=C([150,88,40],.5);g.lineWidth=.14;g.beginPath();g.moveTo(r.b.x,r.b.y);g.lineTo(r.tip.x,r.tip.y);g.stroke()})}

/* ---------------- 烘焙：写实彩色 + 法线 ---------------- */
const RINGS=()=>{const r=[];G.neck.forEach(j=>r.push(P[j].s));G.trunk.forEach(j=>r.push(P[j].s));G.tail.forEach(j=>r.push(P[j].s));return r.sort((a,b)=>a-b)};
function bake(k,opt){opt=opt||{};
 const [bx0,by0,bx1,by1]=G.bbox,W=Math.ceil((bx1-bx0)*k),H=Math.ceil((by1-by0)*k);
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 // 1) 覆盖度
 const mc=mk(),mg=mc.getContext('2d');mg.setTransform(k,0,0,k,-bx0*k,-by0*k);silhouette(mg);
 const md=mg.getImageData(0,0,W,H).data,M=new Float32Array(W*H);for(let i=0;i<W*H;i++)M[i]=md[i*4+3]/255;
 // 鳍（半透明，单独）
 const fc=mk(),fg=fc.getContext('2d');fg.setTransform(k,0,0,k,-bx0*k,-by0*k);fg.fillStyle='#fff';finPath(fg,0,0);fg.fill();
 {const R=pectRays(0,0);fg.beginPath();fg.moveTo(R[0].b.x,R[0].b.y);R.forEach(r=>fg.lineTo(r.tip.x,r.tip.y));fg.closePath();fg.fill()}
 const fd=fg.getImageData(0,0,W,H).data;
 // 2) 到轮廓的距离（像素）—— Felzenszwalb 平方距离变换
 const INF=1e12,D=new Float32Array(W*H);for(let i=0;i<W*H;i++)D[i]=M[i]>.5?INF:0;
 const n=Math.max(W,H),f=new Float64Array(n),d=new Float64Array(n),v=new Int32Array(n),z=new Float64Array(n+1);
 const dt1=(len)=>{let kk=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<len;q++){let s;do{const r=v[kk];s=((f[q]+q*q)-(f[r]+r*r))/(2*q-2*r);if(s<=z[kk])kk--;else break}while(kk>=0);kk++;v[kk]=q;z[kk]=s;z[kk+1]=INF}
  kk=0;for(let q=0;q<len;q++){while(z[kk+1]<q)kk++;const r=v[kk];d[q]=(q-r)*(q-r)+f[r]}};
 for(let x=0;x<W;x++){for(let y=0;y<H;y++)f[y]=D[x+y*W];dt1(H);for(let y=0;y<H;y++)D[x+y*W]=d[y]}
 for(let y=0;y<H;y++){for(let x=0;x<W;x++)f[x]=D[x+y*W];dt1(W);for(let x=0;x<W;x++)D[x+y*W]=Math.sqrt(d[x])}
 // 3) 最近脊线点（分桶）
 const BK=6,bw=Math.ceil((bx1-bx0)/BK)+1,bh=Math.ceil((by1-by0)/BK)+1,buckets=Array.from({length:bw*bh},()=>[]);
 P.forEach((p,i)=>{const bi=Math.floor((p.x-bx0)/BK),bj=Math.floor((p.y-by0)/BK);buckets[bi+bj*bw].push(i)});
 const NI=new Int16Array(W*H).fill(-1),QQ=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=x+y*W;if(M[o]<=0&&fd[o*4+3]===0)continue;const X=x/k+bx0,Y=y/k+by0,bi=Math.floor((X-bx0)/BK),bj=Math.floor((Y-by0)/BK);let best=-1,bd=1e9;
  for(let rr=1;rr<=3&&best<0;rr++){for(let jj=bj-rr;jj<=bj+rr;jj++)for(let ii=bi-rr;ii<=bi+rr;ii++){if(ii<0||jj<0||ii>=bw||jj>=bh)continue;for(const i of buckets[ii+jj*bw]){const p=P[i],dd=(X-p.x)**2+(Y-p.y)**2;if(dd<bd){bd=dd;best=i}}}}
  if(best<0)continue;
  // 用切线把点细化到两点之间
  const p=P[best],dx=X-p.x,dy=Y-p.y,lat=dx*p.nx+dy*p.ny;NI[o]=best;QQ[o]=lat>0?lat/p.wf:lat/p.wb}
 const rings=RINGS(),ringNear=s=>{let b=1e9,bi=0;for(let i=0;i<rings.length;i++){const d0=s-rings[i];if(Math.abs(d0)<Math.abs(b)){b=d0;bi=i}}return [b,bi]};
 // 4) 高度场
 const Hh=new Float32Array(W*H),RG=new Float32Array(W*H);
 for(let o=0;o<W*H;o++){if(M[o]<=0)continue;const i=NI[o];if(i<0)continue;const p=P[i],x=o%W,y=(o/W)|0,X=x/k+bx0,Y=y/k+by0;
  const r=Math.max(1.2,(p.wf+p.wb)*.5)*k,dd=Math.min(D[o],r),u=dd/r,dome=Math.sqrt(Math.max(0,1-(1-u)*(1-u)))*r*.62;
  const s=p.s+((X-p.x)*p.tx+(Y-p.y)*p.ty),[rd,ri]=ringNear(s),wsc=Math.max(.9,(p.wf+p.wb)*.09);
  const body=i>=G.nS-6;
  let h=dome;
  if(body){// 骨环：沟 + 环后侧一道略高的板缘
   const g=Math.exp(-((rd/(wsc*.3))**2)),pl=Math.exp(-(((rd-wsc*.5)/(wsc*.45))**2));h+=(-g*.5+pl*.1)*k*Math.min(1.4,wsc);RG[o]=g;
   // 纵棱（背棱、侧棱、腹棱）与结节
   const q=QQ[o];for(const [ql,amp] of [[-.62,.34],[.08,.22],[.66,.26]]){const rid=Math.exp(-(((q-ql)/.13)**2));h+=rid*amp*k*Math.min(1.5,wsc)*(.65+.35*Math.cos(rd/wsc*2.6));
    const tb=Math.exp(-(((q-ql)/.15)**2)-((rd-wsc*.55)/(wsc*.36))**2);h+=tb*.62*k*Math.min(1.5,wsc)}}
  else{// 吻管细环 + 头骨鳞纹
   if(i<G.I(4.4)){const rr=Math.sin(s*2.2);h+=rr*.06*k}
   const ex=X-G.eye.x,ey=Y-G.eye.y,er=Math.hypot(ex,ey);if(er<G.eye.r*1.6){h+=Math.max(0,1-er/(G.eye.r*1.6))*k*1.2*Math.sqrt(Math.max(0,1-er/(G.eye.r*1.6)))}
   // 鳃盖
   const ox=X-57.6,oy=Y-40.4,orr=Math.hypot(ox,oy*1.1);h+=Math.exp(-(((orr-6.2)/.55)**2))*.5*k*(ox<1.5?1:0)}
  h+=(fbm(X*1.6,Y*1.6,3)-.5)*.1*k+(vn(X*5.3,Y*5.3)-.5)*.035*k;
  Hh[o]=h*M[o]}
 // 高度场略作平滑（消掉最近点跳变的接缝）
 {const T=new Float32Array(W*H);for(let pass=0;pass<2;pass++){for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const o=x+y*W;if(M[o]<=0){T[o]=0;continue}T[o]=(Hh[o]*4+Hh[o-1]+Hh[o+1]+Hh[o-W]+Hh[o+W])/8}Hh.set(T)}}
 // 5) 法线
 const NR=new Uint8ClampedArray(W*H*4),ndz=2.2;
 const hAt=(x,y)=>{x=clamp(x,0,W-1);y=clamp(y,0,H-1);return Hh[x+y*W]};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=x+y*W;if(M[o]<=0)continue;let gx=(hAt(x+1,y)-hAt(x-1,y))/2,gy=(hAt(x,y+1)-hAt(x,y-1))/2;
  const l=Math.hypot(gx,gy,ndz);NR[o*4]=(-gx/l*.5+.5)*255;NR[o*4+1]=(-gy/l*.5+.5)*255;NR[o*4+2]=(ndz/l*.5+.5)*255;NR[o*4+3]=M[o]*255}
 // 6) 写实彩色
 const pal=opt.pal||{back:[122,66,30],flank:[198,122,48],belly:[232,184,104],sad:[74,40,20],dot:[250,238,212]};
 const C=new Uint8ClampedArray(W*H*4),L=[-.42,-.62,.66],Ll=Math.hypot(...L);L[0]/=Ll;L[1]/=Ll;L[2]/=Ll;const Hv=[L[0],L[1],L[2]+1],Hl=Math.hypot(...Hv);Hv[0]/=Hl;Hv[1]/=Hl;Hv[2]/=Hl;
 const sadd=[G.P[G.I(12.4)].s,G.P[G.I(14.2)].s,G.P[G.I(16.3)].s,G.P[G.I(18.6)].s,G.P[G.I(20.6)].s,G.P[G.I(22.4)].s];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=x+y*W;if(M[o]<=0)continue;const X=x/k+bx0,Y=y/k+by0,i=NI[o];
  let r,g,b,al;
  if(M[o]>0&&i>=0){const p=P[i],q=QQ[o],s=p.s+((X-p.x)*p.tx+(Y-p.y)*p.ty);
   // 底色：背深、侧橙、腹浅
   const t1=sst(-.75,.1,q),t2=sst(.2,.95,q);r=mix(mix(pal.back[0],pal.flank[0],t1),pal.belly[0],t2);g=mix(mix(pal.back[1],pal.flank[1],t1),pal.belly[1],t2);b=mix(mix(pal.back[2],pal.flank[2],t1),pal.belly[2],t2);
   // 大块斑驳
   const mo=fbm(X*.22+3,Y*.22+7,4),mo2=fbm(X*.7+11,Y*.7,3);const mv=.78+.42*mo+.12*(mo2-.5);r*=mv;g*=mv*.98+.02;b*=mv*.95+.05;
   // 背侧鞍斑
   let sd=0;for(const ss of sadd){sd=Math.max(sd,Math.exp(-(((s-ss)/2.6)**2)))}sd*=sst(.35,-.55,q)*(.6+.6*fbm(X*.5,Y*.5));
   r=mix(r,pal.sad[0],clamp(sd,0,.8));g=mix(g,pal.sad[1],clamp(sd,0,.8));b=mix(b,pal.sad[2],clamp(sd,0,.8));
   // 骨环沟：暗
   const rg=RG[o];r*=1-.32*rg;g*=1-.36*rg;b*=1-.4*rg;
   // 头部：吻上深色纵纹、眼周放射纹
   if(i<G.nS){const ex=X-G.eye.x,ey=Y-G.eye.y,er=Math.hypot(ex,ey),an=Math.atan2(ey,ex);
    if(er>G.eye.r*1.05&&er<G.eye.r*4.2){const st=Math.pow(Math.abs(Math.sin(an*5+1.2+er*.12)),18)*sst(G.eye.r*4.2,G.eye.r*1.2,er);r=mix(r,62,st*.7);g=mix(g,34,st*.7);b=mix(b,18,st*.7)}
    if(i<G.I(4.6)){const ln=Math.pow(Math.abs(Math.sin(q*4.2+.4)),26)*.55;r=mix(r,70,ln);g=mix(g,40,ln);b=mix(b,22,ln)}}
   // 白色细点（成簇，侧面多）
   {const cs=1.15,gx=Math.floor(X/cs),gy=Math.floor(Y/cs);let dm=1e9,dr=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const h1=hs(gx+a,gy+c),h2=hs(gy+c+3.1,gx+a+7.7);if(h1>.42)continue;const cx=(gx+a+h2)*cs,cy=(gy+c+hs(gx+a+1.7,gy+c))*cs,rr=.16+.26*hs(gx+a+9,gy+c+5),dd=Math.hypot(X-cx,Y-cy)/rr;if(dd<dm){dm=dd;dr=rr}}
    const dw=(1-sst(.55,1,dm))*sst(-.9,-.2,q)*(.55+.45*fbm(X*.3+40,Y*.3));r=mix(r,pal.dot[0],dw*.85);g=mix(g,pal.dot[1],dw*.85);b=mix(b,pal.dot[2],dw*.85)}
   // 深色雀斑
   {const cs=1.9,gx=Math.floor(X/cs),gy=Math.floor(Y/cs),h1=hs(gx+31,gy+17);if(h1<.3){const cx=(gx+hs(gx+3,gy))*cs,cy=(gy+hs(gx,gy+5))*cs,dd=Math.hypot(X-cx,Y-cy)/(.22+.2*h1);if(dd<1){const a=(1-dd)*.55;r=mix(r,60,a);g=mix(g,34,a);b=mix(b,18,a)}}}
   // 光照
   const nx=NR[o*4]/255*2-1,ny=NR[o*4+1]/255*2-1,nz=NR[o*4+2]/255*2-1,dif=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),nh=Math.max(0,nx*Hv[0]+ny*Hv[1]+nz*Hv[2]);
   const ao=.55+.45*sst(0,k*1.6,D[o]),sh=(.3+.95*dif)*ao,sp=Math.pow(nh,42)*.26+Math.pow(nh,8)*.04,rim=Math.pow(1-nz,3)*.25;
   r=r*sh+255*sp+r*rim*.6;g=g*sh+246*sp+g*rim*.5;b=b*sh+228*sp+b*rim*.4;
   // 眼
   const ex=X-G.eye.x,ey=Y-G.eye.y,er=Math.hypot(ex,ey)/G.eye.r;
   if(er<1){const ir=er<.42?[12,10,8]:[mix(146,70,sst(.42,1,er)),mix(102,44,sst(.42,1,er)),mix(42,20,sst(.42,1,er))];const iv=.7+.6*vn(Math.atan2(ey,ex)*6,er*4);r=ir[0]*(er<.42?1:iv);g=ir[1]*(er<.42?1:iv);b=ir[2]*(er<.42?1:iv);
    const hx=(ex/G.eye.r+.32),hy=(ey/G.eye.r+.36),hd=Math.hypot(hx,hy);if(hd<.2){const a=1-hd/.2;r=mix(r,255,a);g=mix(g,252,a);b=mix(b,240,a)}
    if(er>.88){const a=sst(.88,1,er)*.7;r*=1-a;g*=1-a;b*=1-a}}
   al=M[o]}
  else{r=0;g=0;b=0;al=0}
  C[o*4]=clamp(r,0,255);C[o*4+1]=clamp(g,0,255);C[o*4+2]=clamp(b,0,255);C[o*4+3]=al*255}
 const cb=mk();cb.getContext('2d').putImageData(new ImageData(C,W,H),0,0);
 const cc=mk(),cg=cc.getContext('2d');cg.setTransform(k,0,0,k,-bx0*k,-by0*k);paintFin(cg,0,0);cg.setTransform(1,0,0,1,0,0);cg.drawImage(cb,0,0);
 // 鳍的法线（平面略斜），并入法线图的覆盖度通道（以 0.55 透明）
 for(let o=0;o<W*H;o++){const fa=fd[o*4+3]/255;if(fa>0&&M[o]<.99){const a=fa*.6*(1-M[o]);const X=(o%W)/k+bx0,Y=((o/W)|0)/k+by0,ray=Math.sin((X*1.4-Y*.55)*1.3);NR[o*4]=mix(NR[o*4],(.5+.18*ray)*255,a/(a+NR[o*4+3]/255+1e-3));NR[o*4+1]=mix(NR[o*4+1],.42*255,a/(a+NR[o*4+3]/255+1e-3));NR[o*4+2]=mix(NR[o*4+2],.9*255,a/(a+NR[o*4+3]/255+1e-3));NR[o*4+3]=Math.min(255,NR[o*4+3]+a*255)}}
 return {k,W,H,ox:bx0,oy:by0,colour:cc,normal:NR,ring:RG,M}}

/* ---------------- 钢笔线稿 ---------------- */
// 笔画：{pts:[[x,y,w],...], y:排序键, kind}  w = 该点线宽（设计单位）
function inkStrokes(){
 const S=[],add=(pts,kind,extra)=>{if(pts.length<2)return;let y=1e9;pts.forEach(p=>y=Math.min(y,p[1]));S.push(Object.assign({pts,kind,y},extra||{}))};
 const taper=(pts,w0,w1,w2,jit,seed)=>pts.map((p,i)=>{const t=i/(pts.length-1),w=t<.5?mix(w0,w1,t*2):mix(w1,w2,(t-.5)*2);const j=jit?(vn(i*.7+(seed||0),3.3)-.5)*jit:0;return [p[0],p[1],Math.max(.05,w*(1+j))]});
 // 轮廓：沿 L / R 边分段，带压力起伏
 const side=(sd,i0,i1,wbase,seed)=>{const seg=[];for(let i=i0;i<=i1;i+=2){const p=P[i][sd];seg.push([p.x,p.y])}
  // 分成若干段，段间留一点空（手绘断笔）
  let st=0;while(st<seg.length-2){const len=8+Math.floor(hs(st,seed)*10),en=Math.min(seg.length-1,st+len);const part=seg.slice(st,en+1);
   const pw=wbase*(.75+.5*hs(st+1,seed));add(taper(part,pw*.25,pw,pw*.35,.6,st+seed),'line');st=en-(hs(st,seed+3)<.7?0:1)}};
 side('R',G.I(6.2),G.N-2,.78,1);side('L',G.I(.1),G.N-2,.6,2);side('R',0,G.I(5.2),.55,3);
 // 背侧第二道细线（手绘的复线）
 {const pts=[];for(let i=G.I(10);i<=G.N-30;i+=2){const p=P[i],d=p.wb*.82;pts.push([p.x-p.nx*d,p.y-p.ny*d])}for(let a=0;a<pts.length-4;a+=14)add(taper(pts.slice(a,a+9),.03,.13,.03,.8,a),'fine')}
 {const pts=[];for(let i=G.tS;i<=G.tE+10;i+=2){const p=P[i],d=p.wf*.86;pts.push([p.x+p.nx*d,p.y+p.ny*d])}for(let a=0;a<pts.length-4;a+=12)add(taper(pts.slice(a,a+8),.03,.11,.03,.8,a+5),'fine')}
 // 吻端开口
 add(taper([[P[0].L.x,P[0].L.y],[P[0].x-1.1,P[0].y+.2],[P[0].R.x,P[0].R.y]],.2,.45,.2),'line');
 // 吻管上的细环
 for(let i=G.I(.6);i<G.I(4);i+=7){const p=P[i];add(taper([[p.L.x,p.L.y],[p.x+p.tx*.25,p.y+p.ty*.25],[p.R.x,p.R.y]],.06,.14,.06),'fine')}
 // 后脑与头冠
 const hp=[];for(let a=-2.9;a<=.35;a+=.18)hp.push([55.4+Math.cos(a)*7.4*Math.cos(-.25)-Math.sin(a)*6.2*Math.sin(-.25),33.2+Math.cos(a)*7.4*Math.sin(-.25)+Math.sin(a)*6.2*Math.cos(-.25)]);
 {const sk=[[40.5,38.6],[44,35.2],[47.6,32.4],[51,29.6],[53.6,26.4],[56.8,25.2],[60,26.2],[62.2,29.2],[63.4,33],[63.8,37.2],[64.6,41.6]];add(taper(sk,.25,.72,.45,.5,9),'line')}
 crownTips().forEach((c,i)=>{const dx=c.tip.x-c.b.x,dy=c.tip.y-c.b.y;add(taper([[c.b.x,c.b.y],[c.b.x+dx*.5+.15,c.b.y+dy*.5],[c.tip.x,c.tip.y]],.7,.32,.05),'spike');S.push({kind:'blob',x:c.b.x+dx*.15,y:c.b.y+dy*.15,r:.55,yk:c.tip.y,a:Math.atan2(dy,dx)});S.push({kind:'blob',x:c.tip.x,y:c.tip.y,r:.26,yk:c.tip.y});
  // 刺尖再伸出极细的毛刺
  const a=Math.atan2(dy,dx)+(i-2)*.12;add(taper([[c.tip.x,c.tip.y],[c.tip.x+Math.cos(a)*3.2,c.tip.y+Math.sin(a)*3.2]],.12,.06,.02),'hair')});
 // 眼
 {const e=G.eye,ring=[];for(let a=0;a<=6.4;a+=.25)ring.push([e.x+Math.cos(a)*e.r,e.y+Math.sin(a)*e.r]);add(taper(ring,.18,.42,.18),'line');
  const r2=[];for(let a=0;a<=6.4;a+=.3)r2.push([e.x+Math.cos(a)*e.r*.45,e.y+Math.sin(a)*e.r*.45]);add(taper(r2,.1,.2,.1),'fine');S.push({kind:'blob',x:e.x+.15,y:e.y+.1,r:e.r*.32,yk:e.y});
  for(let k=0;k<7;k++){const a=-2.6+k*.55,r0=e.r*1.25,r1=e.r*(1.9+hs(k,4)*.9);add(taper([[e.x+Math.cos(a)*r0,e.y+Math.sin(a)*r0],[e.x+Math.cos(a)*r1,e.y+Math.sin(a)*r1]],.05,.1,.03),'fine')}
  add(taper([[46,33.4],[48.6,29.6],[50,33.2]],.08,.3,.08),'spike');S.push({kind:'blob',x:48.6,y:29.6,r:.36,yk:29.6})}
 // 鳃盖弧
 {const pts=[];for(let a=-2.3;a<=.9;a+=.16)pts.push([57.6+Math.cos(a)*6.2,40.4+Math.sin(a)*6.2/1.1]);add(taper(pts,.08,.4,.1,.5,5),'line');
  const p2=[];for(let a=-1.9;a<=.6;a+=.2)p2.push([57.6+Math.cos(a)*4.4,40.4+Math.sin(a)*4.4/1.1]);add(taper(p2,.05,.16,.05),'fine')}
 // 骨环（颈 + 躯干 + 尾）：横向肋弧，背侧墨点 + 外伸细刺
 const ringStroke=(j,part,r)=>{const p=P[j],w=p.wf+p.wb,bul=w*.2,pts=[];for(let t=0;t<=1.0001;t+=.1){const q=mix(p.wf,-p.wb,t),bb=Math.sin(Math.PI*t)*bul;pts.push([p.x+p.nx*q+p.tx*bb,p.y+p.ny*q+p.ty*bb])}
  const wl=Math.min(.62,.2+w*.024);add(taper(pts,wl*.12,wl*.62,wl*1.15,.7,j),'ring',{part,r,j});
  // 背侧结节：墨点 + 刺
  const e=p.R,len=(1.3+w*.28)*(part==='tail'?.7:1)*(.75+.5*hs(j,2)),a=Math.atan2(-p.ny*.82+p.ty*.45,-p.nx*.82+p.tx*.45);
  S.push({kind:'blob',x:e.x,y:e.y,r:Math.max(.3,w*.06),yk:e.y,part,r2:r,a,el:1.7});
  add(taper([[e.x,e.y],[e.x+Math.cos(a)*len*.55,e.y+Math.sin(a)*len*.55],[e.x+Math.cos(a+.08)*len,e.y+Math.sin(a+.08)*len]],Math.max(.2,w*.04),.14,.02),'spike',{part,r});
  if(part!=='tail'||r<9){for(const da of [.38+hs(j,7)*.3,-.42-hs(j,8)*.25]){const a2=a+da,l2=len*(1.2+hs(j,da*9)*.9);add(taper([[e.x,e.y],[e.x+Math.cos(a2)*l2*.5,e.y+Math.sin(a2)*l2*.5+.1],[e.x+Math.cos(a2)*l2,e.y+Math.sin(a2)*l2]],.07,.045,.012),'hair',{part,r})}}
  // 腹侧小结节
  if(part==='trunk'){const l=p.L,aL=Math.atan2(p.ny*.85+p.ty*.4,p.nx*.85+p.tx*.4),ll=.7+p.wf*.06;S.push({kind:'blob',x:l.x,y:l.y,r:.26,yk:l.y,part,r2:r});add(taper([[l.x,l.y],[l.x+Math.cos(aL)*ll,l.y+Math.sin(aL)*ll]],.16,.1,.02),'spike',{part,r})}
  // 侧棱上的结节
  if(part!=='tail'||r<10){const lp={x:p.x+p.nx*(-.08*p.wb),y:p.y+p.ny*(-.08*p.wb)};S.push({kind:'blob',x:lp.x+p.tx*w*.12,y:lp.y+p.ty*w*.12,r:Math.max(.16,w*.022),yk:lp.y,part,r2:r,soft:1})}};
 G.neck.forEach((j,r)=>ringStroke(j,'neck',r));
 G.trunk.forEach((j,r)=>{if(r<G.trunk.length-1)ringStroke(j,'trunk',r)});
 G.tail.forEach((j,r)=>{if(r>0&&r<G.tail.length-1)ringStroke(j,'tail',r-1)});
 // 纵棱：细线贯穿躯干和尾
 for(const [qf,wd] of [[-.62,.12],[.08,.09],[.66,.1]]){const pts=[];for(let i=G.tS-6;i<=G.N-12;i+=3){const p=P[i],q=qf<0?qf*p.wb:qf*p.wf;pts.push([p.x+p.nx*q,p.y+p.ny*q])}
  for(let a=0;a<pts.length-3;a+=10)add(taper(pts.slice(a,a+12),.03,wd,.03,.8,a+qf*10),'fine')}
 // 脊椎（虚、细）
 {const pts=[];for(let i=G.nS;i<=G.N-6;i+=3)pts.push([P[i].V.x,P[i].V.y]);for(let a=0;a<pts.length-2;a+=6)add(taper(pts.slice(a,a+4),.04,.09,.04),'fine')}
 // 腹袋（虚线弧）
 {const pts=[];for(let i=pouch.i0;i<=pouch.i1;i+=2){const p=P[i],f=Math.sin((i-pouch.i0)/(pouch.i1-pouch.i0)*Math.PI),d=p.wf*(.92-.32*f);pts.push([p.x+p.nx*d,p.y+p.ny*d])}
  for(let a=0;a<pts.length-1;a+=3)add(taper(pts.slice(a,a+3),.05,.12,.05),'fine')}
 S.sort((a,b)=>(a.y!=null?a.y:a.yk)-(b.y!=null?b.y:b.yk));S.forEach(s=>{if(s.y==null)s.y=s.yk});
 return S}
/* 画一笔（变宽多边形），progress 0..1 画到哪 */
function drawStroke(g,s,prog){if(s.kind==='blob'){if(prog<=0)return;const r=s.r*Math.min(1,prog*1.6),el=s.el||1.25;g.beginPath();g.ellipse(s.x,s.y,r*el,r*.82,s.a!=null?s.a:.6,0,7);g.fill();return}
 const pts=s.pts,n=pts.length,m=Math.max(2,Math.min(n,Math.ceil(n*prog+.001)));if(prog<=0)return;
 const sub=pts.slice(0,m);if(prog<1&&m<n){const f=n*prog-(m-1);const a=pts[m-2],b=pts[m-1];if(f>0&&f<1)sub[m-1]=[mix(a[0],b[0],f),mix(a[1],b[1],f),b[2]]}
 const Lft=[],Rgt=[];for(let i=0;i<sub.length;i++){const A=sub[Math.max(0,i-1)],B=sub[Math.min(sub.length-1,i+1)];let tx=B[0]-A[0],ty=B[1]-A[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const w=sub[i][2]/2;Lft.push([sub[i][0]-ty*w,sub[i][1]+tx*w]);Rgt.push([sub[i][0]+ty*w,sub[i][1]-tx*w])}
 g.beginPath();g.moveTo(Lft[0][0],Lft[0][1]);for(let i=1;i<Lft.length;i++)g.lineTo(Lft[i][0],Lft[i][1]);for(let i=Rgt.length-1;i>=0;i--)g.lineTo(Rgt[i][0],Rgt[i][1]);g.closePath();g.fill();
 // 圆头
 const e=sub[sub.length-1];if(e[2]>.12){g.beginPath();g.arc(e[0],e[1],e[2]/2,0,7);g.fill()}}
/* 鳍条（实时，会扇动）：背鳍 + 胸鳍，细刺状 */
function drawFinInk(g,t,amp,col,al,fill){const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t,amp));
 if(fill){g.save();g.globalAlpha=al*.1;g.fillStyle=col;finPath(g,t,amp);g.fill();g.restore()}
 g.fillStyle=col;g.globalAlpha=al;
 R.forEach((r,k)=>{const pts=[[r.b.x,r.b.y],[r.mid.x,r.mid.y],[r.tip.x,r.tip.y]];drawStroke(g,{pts:[[pts[0][0],pts[0][1],.26],[pts[1][0],pts[1][1],.12],[pts[2][0],pts[2][1],.03]]},1);
  // 鳍条上的节点和刺尖外伸
  const ex=r.tip.x+(r.tip.x-r.mid.x)*.55,ey=r.tip.y+(r.tip.y-r.mid.y)*.55;drawStroke(g,{pts:[[r.tip.x,r.tip.y,.06],[ex,ey,.015]]},1);
  if(k%3===1){g.beginPath();g.arc(r.mid.x,r.mid.y,.16,0,7);g.fill()}});
 // 鳍缘细线
 const edge=[];R.forEach(r=>edge.push([r.tip.x,r.tip.y,.07]));drawStroke(g,{pts:edge},1);
 // 胸鳍
 pectRays(t,amp?amp*.8:0).forEach(r=>drawStroke(g,{pts:[[r.b.x,r.b.y,.14],[r.tip.x,r.tip.y,.02]]},1));
 g.globalAlpha=1}

window.scSea={paintFin,G,P,FINR,finRay,pectRays,finPath,bodyPath,silhouette,bake,inkStrokes,drawStroke,drawFinInk,anchors,crownTips,pouch,hs,vn,fbm};
})();
