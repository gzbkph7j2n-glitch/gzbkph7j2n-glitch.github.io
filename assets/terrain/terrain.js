/* 第三页样稿 v2：不规则的眼形地形（参考 mufy 东京分层地形 + Global Telemetry 平面网格）
   高度图 → 每块区域按高度切成多层薄片（离屏画布），逐层仿射投影叠起来，形成不规则台地和条纹断面。
   六块区域从四周飞入拼合；瞳孔是低洼的湖，水在流动；鱼群绕岛；拖动岛可转到侧面；带框标签=应用（占位）。 */
window.mountTerrain=function(pane,vp){
 const APPS=[['07','待定','SLOT-07'],['08','待定','SLOT-08'],['09','待定','SLOT-09'],['10','待定','SLOT-10'],['11','待定','SLOT-11'],['12','待定','SLOT-12']]
 pane.innerHTML=`<section class="at tr">
  <div class="at-tags"><span>STRATUM CLAUSUM</span><span>OCULUS // 03</span></div>
  <div class="at-hd"><b>OCULUS</b><i>Terrain</i></div>
  <canvas class="at-cv"></canvas><div class="at-hit can-tree"></div>
  ${APPS.map(([n,cn,en],k)=>`<button class="at-tag" data-k="${k}"><span>${cn}</span><small>${en}</small></button>`).join('')}
  <div class="at-hud"><div><small>STATUS</small><b class="st">ASSEMBLING</b></div><div><small>ROTATION</small><b class="ro">--</b></div><div><small>LAYERS</small><b>18</b></div></div>
 </section>`
 const $=s=>pane.querySelector(s),cv=$('.at-cv'),ctx=cv.getContext('2d'),tags=[...pane.querySelectorAll('.at-tag')],hit=$('.at-hit')
 const night=()=>vp.classList.contains('night-mode')
 /* ---------- 噪声 ---------- */
 const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
 const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy)
  return (hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v}
 const fbm=(x,y)=>{let a=0,f=1,w=.5;for(let o=0;o<5;o++){a+=vn(x*f,y*f)*w;f*=2.03;w*=.5}return a}
 /* ---------- 高度图 ---------- */
 const GW=360,GH=220,OX=180,OY=110,L=18,MAXH=30
 const Hm=new Float32Array(GW*GH),Dm=new Int8Array(GW*GH).fill(-1),Lk=new Uint8Array(GW*GH),Oc=new Uint8Array(GW*GH)
 const seeds=[[-118,-18],[-52,-58],[38,-56],[112,-8],[44,52],[-58,50]]
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const X=i-OX,Y=j-OY,k=i+j*GW
  const w1=fbm(X*.018+3,Y*.018+7),w2=fbm(X*.05,Y*.05)
  const xs=X/(168+w1*26-13),lid=Math.max(.0001,1-xs*xs),ys=Y/(96*Math.pow(lid,.62)+w2*16-8)
  const e=xs*xs+ys*ys-(fbm(X*.014+21,Y*.014+4)-.5)*.95-(fbm(X*.045,Y*.045+9)-.5)*.42-(fbm(X*.12,Y*.12+2)-.5)*.16 // 粗看像眼睛，海岸参差
  const r=Math.hypot(X*1.0,Y*1.08)+(fbm(X*.06+11,Y*.06)-.5)*14
  if(e>1){Oc[k]=1;continue}
  const rim=Math.exp(-Math.pow((r-60)/15,2)) // 瞳孔外的环形高地（虹膜）
  let h=.5+(1-Math.min(1,e))*.2+rim*0+(fbm(X*.03+5,Y*.03+1)-.45)*.7+(fbm(X*.11,Y*.11)-.5)*.18
  
  if(r<34+(fbm(X*.05+30,Y*.05)-.5)*22){Lk[k]=1;continue} // 中间的湖，边缘不规则
  // 区域：带噪声的最近种子
  let b=1e9,b2=1e9,bi=-1
  seeds.forEach(([sx,sy],s)=>{const d=Math.hypot(X-sx,Y-sy)+(fbm(X*.04+s*9,Y*.04-s*5)-.5)*60;if(d<b){b2=b;b=d;bi=s}else if(d<b2)b2=d})
  if(b2-b<4.2)continue // 拼缝
  
  Hm[k]=Math.min(1,h*(.75+bi%3*.14));Dm[k]=bi
 }
 /* 改成平顶台地：每块一个顶高，边缘按到海岸/裂缝/湖的距离一层层收进（东京那种阶梯断面） */
 {const Dist=new Float32Array(GW*GH).fill(1e9),Q=[]
  for(let k=0;k<GW*GH;k++){if(Dm[k]<0){Dist[k]=0;Q.push(k)}}
  for(let qi=0;qi<Q.length;qi++){const k=Q[qi],d=Dist[k]+1,i=k%GW;for(const n of [i>0?k-1:-1,i<GW-1?k+1:-1,k-GW,k+GW]){if(n<0||n>=GW*GH)continue;if(Dist[n]>d){Dist[n]=d;Q.push(n)}}}
  const TOP=[.62,.86,.74,.95,.68,.8]
  for(let k=0;k<GW*GH;k++){const d=Dm[k];if(d<0)continue;const i=k%GW,jj=k/GW|0
   const cl=fbm(i*.028+40,jj*.028+3),rate=cl>.56?.42:.075 // 一部分海岸是悬崖
   const ragged=Dist[k]*(.55+fbm(i*.09+d*3,jj*.09)*.9)*rate/.075
   Hm[k]=Math.min(TOP[d]+(fbm(i*.04,jj*.04)-.5)*.08,.08+ragged*.075)}}
 /* 零散点阵植被（屏幕空间画小圆点，不随层堆叠） */
 const VEG=[];for(let j=1;j<GH;j+=3)for(let i=(j%2)*1.5|0;i<GW;i+=3){const k=i+j*GW;if(Dm[k]<0)continue;const v=fbm(i*.055+7,j*.055+13);if(v>.6)VEG.push([i-OX,j-OY,Hm[k],Dm[k],v])}
 /* 每块区域的分层画布 */
 const pieces=seeds.map((s,i)=>({i,cx:0,cy:0,n:0,layers:[],dir:Math.atan2(s[1],s[0]),top:0}))
 for(let k=0;k<GW*GH;k++){const d=Dm[k];if(d<0)continue;const q=pieces[d];q.cx+=k%GW-OX;q.cy+=(k/GW|0)-OY;q.n++;q.top=Math.max(q.top,Hm[k])}
 pieces.forEach(q=>{q.cx/=q.n;q.cy/=q.n})
 function buildLayers(nt){
  pieces.forEach(q=>{q.layers=[]
   for(let l=0;l<L;l++){
    const c=document.createElement('canvas');c.width=GW;c.height=GH;const g=c.getContext('2d'),im=g.createImageData(GW,GH),d=im.data
    const th=l/L,lev=l/(L-1)
    let any=false
    for(let k=0;k<GW*GH;k++){if(Dm[k]!==q.i||Hm[k]<th)continue;any=true
     const i=k%GW,j=k/GW|0
     const gx=(Hm[k+1]||0)-(Hm[k-1]||0),gy=(Hm[k+GW]||0)-(Hm[k-GW]||0),shade=Math.max(-.5,Math.min(.5,(-gx-gy)*6))
     const tex=fbm(i*.35,j*.35)-.5,edge=Hm[k]<th+1/L // 本层的边缘=断面
     let v
     if(nt)v=edge?120+lev*110+shade*70+tex*40:40+lev*90
     else v=edge?205+lev*42+shade*50+tex*26:150+lev*60
     const veg=false
     if(veg){if(nt){d[k*4]=96;d[k*4+1]=168;d[k*4+2]=122}else{d[k*4]=92;d[k*4+1]=138;d[k*4+2]=104}}
     else{d[k*4]=v;d[k*4+1]=v+(nt?1:2);d[k*4+2]=v}
     d[k*4+3]=255}
    if(!any)break
    g.putImageData(im,0,0);q.layers.push(c)}})
 }
 let builtFor=null
 /* ---------- 湖：流动水纹 ---------- */
 const lakeC=document.createElement('canvas');lakeC.width=GW;lakeC.height=GH;const lg=lakeC.getContext('2d')
 const mask=document.createElement('canvas');mask.width=GW;mask.height=GH;{const g=mask.getContext('2d'),im=g.createImageData(GW,GH);for(let k=0;k<GW*GH;k++)if(Lk[k])im.data[k*4+3]=255;g.putImageData(im,0,0)}
 const WT=72,wc=document.createElement('canvas');wc.width=wc.height=WT;const wx=wc.getContext('2d'),wimg=wx.createImageData(WT,WT),ripples=[]
 function water(t,nt){const d=wimg.data
  for(let y=0;y<WT;y++)for(let x=0;x<WT;x++){const u=x/WT*2-1,v=y/WT*2-1,rr=Math.hypot(u,v)
   let f=Math.sin(u*8+t*1.1+Math.sin(v*6-t*.7)*1.5)+Math.sin(v*9-t*1.3+Math.sin(u*5+t*.5)*1.3)+Math.sin((u+v)*7+t*.9)
   for(const r of ripples){const dd=Math.hypot(u-r.u,v-r.v),age=t-r.t;f+=Math.sin(dd*24-age*9)*Math.exp(-age*1.1)*Math.exp(-Math.abs(dd-age*.32)*6)*2.6}
   const c=Math.pow(Math.max(0,f/3*.5+.5),3),dp=Math.max(0,1-rr*rr)
   const i=(y*WT+x)*4
   if(nt){const g=18+c*140*dp+rr*20;d[i]=g;d[i+1]=g+12;d[i+2]=g+6}else{const g=140+c*100*dp+rr*30;d[i]=g-10;d[i+1]=g+4;d[i+2]=g-4}
   d[i+3]=255}
  wx.putImageData(wimg,0,0);for(let i=ripples.length-1;i>=0;i--)if(t-ripples[i].t>4)ripples.splice(i,1)
  lg.globalCompositeOperation='source-over';lg.clearRect(0,0,GW,GH);lg.drawImage(mask,0,0);lg.globalCompositeOperation='source-in';lg.imageSmoothingEnabled=true;lg.drawImage(wc,OX-54,OY-54,108,108)}

 /* ---------- 海浪：沿海岸一圈圈往外推再消失 ---------- */
 const OD=new Uint8Array(GW*GH).fill(255)
 {const Q=[];for(let k=0;k<GW*GH;k++)if(Oc[k]){const i=k%GW;if((i>0&&!Oc[k-1])||(i<GW-1&&!Oc[k+1])||(k>=GW&&!Oc[k-GW])||(k<GW*GH-GW&&!Oc[k+GW])){OD[k]=1;Q.push(k)}}
  for(let qi=0;qi<Q.length;qi++){const k=Q[qi],dd=OD[k]+1;if(dd>14)continue;const i=k%GW;for(const n of [i>0?k-1:-1,i<GW-1?k+1:-1,k-GW,k+GW]){if(n<0||n>=GW*GH||!Oc[n])continue;if(OD[n]>dd){OD[n]=dd;Q.push(n)}}}}
 const bands={}
 function band(dd,nt){const key=dd+(nt?'n':'d');if(bands[key])return bands[key]
  const c=document.createElement('canvas');c.width=GW;c.height=GH;const g=c.getContext('2d'),im=g.createImageData(GW,GH),d=im.data
  for(let k=0;k<GW*GH;k++){if(OD[k]!==dd&&OD[k]!==dd+1)continue;const i=k%GW,j=k/GW|0;if(fbm(i*.08+dd,j*.08)<.42)continue
   const p=k*4;if(nt){d[p]=225;d[p+1]=235;d[p+2]=230}else{d[p]=70;d[p+1]=96;d[p+2]=84};d[p+3]=255}
  g.putImageData(im,0,0);return bands[key]=c}
 function waves(t,nt,a){ctx.imageSmoothingEnabled=false
  for(let n=0;n<3;n++){const p=(t*.22+n/3)%1,dd=1+Math.round(p*12);plane(band(dd,nt),0,0,.3,a*Math.sin(Math.PI*Math.min(1,p*1.4+.05))*(nt?.8:.75))}}
 /* ---------- 飞鸟：沿用第二页的真鸟扑翼帧 ---------- */
 const BI=new Image(),BT={};let bReady=false
 BI.onload=()=>{for(const [k,c] of [['d','#1c1d1f'],['n','#d9dbde']]){const o=document.createElement('canvas');o.width=BI.width;o.height=BI.height;const g=o.getContext('2d');g.drawImage(BI,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,o.width,o.height);BT[k]=o}bReady=true}
 BI.src='assets/canopy/birds-sprite.webp?v=birds3'
 const BIRDS=[{x:.15,y:.33,s:34,v:26,ph:0,a:.9},{x:.62,y:.27,s:24,v:19,ph:3,a:.7},{x:.8,y:.36,s:20,v:16,ph:5,a:.55}]
 function drawBirds(dt,nt){if(!bReady)return;const atl=BT[nt?'n':'d'],T2=performance.now()/1000
  for(const b of BIRDS){b.x+=b.v*dt/W;if(b.x>1.12){b.x=-.12;b.y=.24+Math.random()*.14}
   const glide=Math.sin(T2*.35+b.ph)>.55;b.ph+=dt*(glide?0:11)
   const fr=glide?7:Math.floor(b.ph)%7,x=b.x*W,y=b.y*H+Math.sin(T2*.8+b.ph*.1)*6
   ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.translate(x,y);ctx.scale(-1,1);ctx.globalAlpha=b.a
   ctx.drawImage(atl,fr*200,0,200,200,-b.s*.4,-b.s/2,b.s,b.s);ctx.restore()}}
 /* ---------- 投影 ---------- */
 let W=0,H=0,dpr=1,S=1,yaw=-.22,pitch=.9,tyaw=yaw,tpitch=pitch,t0=performance.now(),last=0
 function P(x,y,z){const cx=x*Math.cos(yaw)-y*Math.sin(yaw),cy=x*Math.sin(yaw)+y*Math.cos(yaw)
  const sy=cy*Math.cos(pitch)-z*Math.sin(pitch),d=cy*Math.sin(pitch)+z*Math.cos(pitch),f=800/(800-d)
  return[W/2+cx*S*f,H*.5+sy*S*f,d]}
 function size(){const r=pane.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;S=W/390*1.02
  hit.style.cssText=`left:${W/2-170*S}px;top:${H*.5-110*S}px;width:${340*S}px;height:${220*S}px`}
 function plane(img,dx,dy,z,alpha){const o=P(-OX+dx,-OY+dy,z),a=P(-OX+dx+1,-OY+dy,z),b=P(-OX+dx,-OY+dy+1,z)
  ctx.setTransform(dpr*(a[0]-o[0]),dpr*(a[1]-o[1]),dpr*(b[0]-o[0]),dpr*(b[1]-o[1]),dpr*o[0],dpr*o[1]);ctx.globalAlpha=alpha;ctx.drawImage(img,0,0)}
 /* ---------- 鱼群 ---------- */
 const FM=document.createElement('canvas');FM.width=56;FM.height=28;const fm=FM.getContext('2d')
 ;(function(c){c.translate(30,14);c.fillStyle='#000'
  c.beginPath();c.moveTo(21,0);c.bezierCurveTo(21,-4.5,14,-6,6,-5.6);c.bezierCurveTo(-4,-5,-12,-2.4,-17,-1.1);c.lineTo(-17,1.1);c.bezierCurveTo(-12,2.4,-4,5,6,5.6);c.bezierCurveTo(14,6,21,4.5,21,0);c.fill()
  c.beginPath();c.moveTo(-16,-.8);c.bezierCurveTo(-21,-2,-24,-6,-27,-8);c.quadraticCurveTo(-24,0,-27,8);c.bezierCurveTo(-24,6,-21,2,-16,.8);c.fill()
  ;[[1,-1],[1,1]].forEach(([q,sg])=>{c.beginPath();c.moveTo(8,sg*4.5);c.quadraticCurveTo(4,sg*11,-2,sg*11.5);c.quadraticCurveTo(1,sg*7,1,sg*4.5);c.fill()})})(fm)
 const FD=fm.getImageData(0,0,56,28).data,FPX=[];for(let y=0;y<28;y+=2)for(let x=0;x<56;x+=2){if(FD[(y*56+x)*4+3]>120)FPX.push([(x-30)/2,(y-14)/2])}
 const fish=[];for(let k=0;k<13;k++)fish.push({a:Math.random()*6.28,r:200+Math.random()*60,e:.6+Math.random()*.1,sp:(.09+Math.random()*.05)*(k<8?1:-1),ph:Math.random()*6,s:.6+Math.random()*.5,boost:0})
 const fpos=f=>[Math.cos(f.a)*f.r,Math.sin(f.a)*f.r*f.e]
 function drawFish(dt,nt){ctx.setTransform(dpr,0,0,dpr,0,0)
  for(const f of fish){f.boost=Math.max(0,f.boost-dt*.7);f.a+=f.sp*dt*(1+f.boost*3);f.ph+=dt*(6+f.boost*8)
   const [x,y]=fpos(f),p=P(x,y,-1),[x2,y2]=fpos({...f,a:f.a+f.sp*.2}),q=P(x2,y2,-1)
   const an=Math.atan2(q[1]-p[1],q[0]-p[0]),ca=Math.cos(an),sa=Math.sin(an),cell=1.1*f.s*S
   ctx.fillStyle=nt?'#9fb4a6':'#33443a'
   for(const [lx,ly] of FPX){const t=Math.max(0,Math.min(1,(4-lx)/16)),side=Math.sin(f.ph-lx*.45)*1.4*t*t,X=lx*cell,Y=(ly+side)*cell
    ctx.globalAlpha=.4;ctx.fillRect(p[0]+X*ca-Y*sa,p[1]+X*sa+Y*ca,cell*.8,cell*.8)}}
  ctx.globalAlpha=1}
 /* ---------- 绘制 ---------- */
 const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3)
 const TAG=[[-40,-70],[-10,-92],[24,-100],[40,-34],[20,70],[-40,62]] // 标签相对锚点的偏移（不规则）
 function draw(now){
  const T=now/1000,dt=last?Math.min(.05,(now-last)/1000):.016;last=now,nt=night()
  if(builtFor!==nt){buildLayers(nt);builtFor=nt}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(dpr,0,0,dpr,0,0)
  const ink=nt?'#e9e9e9':'#232524'
  ctx.lineWidth=.6;ctx.strokeStyle=nt?'#ffffff18':'#2325241c';ctx.beginPath()
  for(let x=-280;x<=280;x+=28){const a=P(x,-210,0),b=P(x,210,0);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}
  for(let y=-210;y<=210;y+=28){const a=P(-280,y,0),b=P(280,y,0);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}
  ctx.stroke()
  drawFish(dt,nt)
  const lk=ease((now-t0-900)/900);if(lk>0){water(T,nt);plane(lakeC,0,0,1.5,lk);waves(T,nt,lk)}
  const dz=MAXH/L,order=pieces.map(q=>({q,d:P(q.cx,q.cy,0)[2]})).sort((a,b)=>a.d-b.d)
  let done=true
  for(const {q} of order){const i=q.i,t=ease((now-t0-i*170)/1300);if(t<1)done=false
   const dx=Math.cos(q.dir)*130*(1-t),dy=Math.sin(q.dir)*130*(1-t),lift=80*(1-t)
   q.layers.forEach((c,l)=>{for(let s=0;s<2;s++)plane(c,dx,dy,lift+(l+s*.5)*dz,.2+.8*t)})
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1
   if(t>.6){ctx.fillStyle=nt?'#7f9c88':'#6d8a74';for(const [x,y,h,d,v] of VEG){if(d!==i)continue;const p=P(x+dx,y+dy,lift+(Math.floor(h*L)+1)*dz);ctx.globalAlpha=(t-.6)/.4*(v>.68?.95:.6);ctx.beginPath();ctx.arc(p[0],p[1],v>.68?1.15:.8,0,7);ctx.fill()}ctx.globalAlpha=1}
   // 标签：悬在区域上方，细线垂下
   const a=P(q.cx+dx,q.cy+dy,lift+q.top*MAXH),tg=tags[i],[ox,oy]=TAG[i],lx=Math.max(122,Math.min(W-122,a[0]+ox*S)),ly=a[1]+oy*S
   ctx.strokeStyle=ink;ctx.globalAlpha=.6*t;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[0],ly);ctx.lineTo(lx,ly);ctx.stroke()
   ctx.globalAlpha=t;ctx.fillStyle=ink;ctx.beginPath();ctx.arc(a[0],a[1],1.8,0,7);ctx.fill();ctx.globalAlpha=1
   tg.style.transform=`translate(${Math.round(lx)}px,${Math.round(ly)}px) translate(${ox<0?'-100%':'0'},-50%)`;tg.style.opacity=t}
  drawBirds(dt,nt)
  $('.st').textContent=done?'ONLINE':'ASSEMBLING';$('.ro').textContent=`${(yaw*57.3)|0}° / ${(pitch*57.3)|0}°`}
 function loop(now){if(!W)size();yaw+=(tyaw-yaw)*.12;pitch+=(tpitch-pitch)*.12;draw(now);requestAnimationFrame(loop)}
 requestAnimationFrame(loop)
 /* ---------- 互动 ---------- */
 let drag=null
 const start=(x,y)=>{drag={x,y,yaw:tyaw,p:tpitch,m:0}}
 const move=(x,y)=>{if(!drag)return;drag.m=Math.max(drag.m,Math.hypot(x-drag.x,y-drag.y));tyaw=drag.yaw+(x-drag.x)*.01;tpitch=Math.max(.35,Math.min(1.3,drag.p-(y-drag.y)*.007))}
 const end=(x,y)=>{if(drag&&drag.m<6){const r=pane.getBoundingClientRect(),o=P(0,0,1.5),d=Math.hypot(x-r.left-o[0],y-r.top-o[1])
   if(d<46*S)ripples.push({u:(x-r.left-o[0])/(54*S),v:(y-r.top-o[1])/(54*S*Math.cos(pitch)),t:performance.now()/1000});else fish.forEach(f=>f.boost=1)}drag=null}
 hit.addEventListener('touchstart',e=>{const t=e.touches[0];start(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('touchend',e=>{const t=e.changedTouches[0];end(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('mousedown',e=>start(e.clientX,e.clientY));addEventListener('mousemove',e=>move(e.clientX,e.clientY));addEventListener('mouseup',e=>end(e.clientX,e.clientY))
 addEventListener('resize',size)
 window.__eyeland={restart(){t0=performance.now()},ripple(){ripples.push({u:.2,v:-.1,t:performance.now()/1000})},rot(y,p){tyaw=y;tpitch=p}}
}
