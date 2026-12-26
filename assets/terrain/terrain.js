/* 第三页样稿 v2：不规则的眼形地形（参考 mufy 东京分层地形 + Global Telemetry 平面网格）
   高度图 → 每块区域按高度切成多层薄片（离屏画布），逐层仿射投影叠起来，形成不规则台地和条纹断面。
   六块区域从四周飞入拼合；瞳孔是低洼的湖，水在流动；鱼群绕岛；拖动岛可转到侧面；带框标签=应用（占位）。 */
window.mountTerrain=function(pane,vp,O){O=O||{}
 const APPS=[['07','记忆','MEMORY'],['08','小屋','COTTAGE'],['09','栖居','DWELL'],['10','线下','OFFLINE'],['11','冒险','FOLDFALL'],['12','预设','VERTEBRA']]
 pane.innerHTML=`<section class="at tr">
  <div class="at-tags"><span>STRATUM CLAUSUM</span><span>OCULUS // 03</span></div>
  <div class="at-hd"><b>OCULUS</b><i>Terrain</i></div>
  <canvas class="at-cv"></canvas><div class="at-hit can-tree"></div>
  ${APPS.map(([n,cn,en],k)=>`<button class="at-tag" data-k="${k}"><span>${cn}</span><small>${en}</small></button>`).join('')}
  <div class="at-hud"><div><small>STATUS</small><b class="st">ASSEMBLING</b></div><div><small>ROTATION</small><b class="ro">--</b></div><div><small>LAYERS</small><b>18</b></div></div>
 </section>`
 const $=s=>pane.querySelector(s),cv=$('.at-cv'),ctx0=cv.getContext('2d'),tags=[...pane.querySelectorAll('.at-tag')],hit=$('.at-hit')
 let ctx=ctx0 /* 绘制目标：平时是屏幕画布；建岛缓存时临时指向离屏画布 */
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
 const Dist=new Float32Array(GW*GH).fill(1e9);{const Q=[]
  for(let k=0;k<GW*GH;k++){if(Dm[k]<0){Dist[k]=0;Q.push(k)}}
  for(let qi=0;qi<Q.length;qi++){const k=Q[qi],d=Dist[k]+1,i=k%GW;for(const n of [i>0?k-1:-1,i<GW-1?k+1:-1,k-GW,k+GW]){if(n<0||n>=GW*GH)continue;if(Dist[n]>d){Dist[n]=d;Q.push(n)}}}
  const TOP=[.62,.86,.74,.95,.68,.8]
  for(let k=0;k<GW*GH;k++){const d=Dm[k];if(d<0)continue;const i=k%GW,jj=k/GW|0
   const cl=fbm(i*.028+40,jj*.028+3),rate=cl>.56?.42:.075 // 一部分海岸是悬崖
   const ragged=Dist[k]*(.55+fbm(i*.09+d*3,jj*.09)*.9)*rate/.075
   Hm[k]=Math.min(TOP[d]+(fbm(i*.04,jj*.04)-.5)*.08,.08+ragged*.075)}}
/* 记忆水塘：第 1 块（左侧）平顶上离边最远的地方，挖一个分层台阶的小塘 */
 const PW=(()=>{let b=-1,bk=0;for(let k=0;k<GW*GH;k++){if(Dm[k]!==0)continue;if(Dist[k]>b){b=Dist[k];bk=k}}
  const R=Math.max(7,Math.min(13,b-7)),ci=bk%GW,cj=bk/GW|0,lw=8,top=TOP0=Hm[bk]
  for(let j=cj-R-9;j<=cj+R+9;j++)for(let i=ci-R-9;i<=ci+R+9;i++){const k=i+j*GW;if(i<0||j<0||i>=GW||j>=GH||Dm[k]!==0)continue
   const ang=Math.atan2(j-cj,i-ci),rr=R*(1+(fbm(Math.cos(ang)*1.3+5,Math.sin(ang)*1.3+2)-.5)*.5),d=Math.hypot(i-ci,(j-cj)*1.1)
   if(d<rr){const q=d/rr;Hm[k]=Math.min(Hm[k],(lw/L)-.004-(1-q*q)*.2-(q<.85?0:0))}
   else if(d<rr+8){const q=(d-rr)/8;Hm[k]=Math.min(Hm[k],lw/L+.002+q*(top-lw/L))}}
  return {ci,cj,x:ci-OX,y:cj-OY,R,lw}})()
 var TOP0
 /* 灯塔：放在第 4 块（右侧）靠海的平顶上 */
 const LH=(()=>{let best=null,bs=-1e9;for(let k=0;k<GW*GH;k++){if(Dm[k]!==3)continue;const i=k%GW,j=k/GW|0;if(Hm[k]<.9)continue;const s=(i-OX)*1+(j-OY)*.35;if(s>bs){bs=s;best=[i-OX-24,j-OY,Hm[k]]}}return best||[120,0,.9]})()
 /* 小屋：第 5 块（右下）平顶上离边最远的地方，一座带阁楼的小木屋（应用 08） */
 const CT=(()=>{let b=-1,bk=-1;for(let k=0;k<GW*GH;k++){if(Dm[k]!==4)continue;const i=k%GW,j=k/GW|0;if(Math.hypot(i-OX-LH[0],j-OY-LH[1])<30)continue;if(Dist[k]>b){b=Dist[k];bk=k}}
  if(bk<0)return null;const i=bk%GW,j=bk/GW|0;let top=0;for(let v=-12;v<=12;v++)for(let u=-12;u<=12;u++){const k=i+u+(j+v)*GW;if(Dm[k]===4&&Math.hypot(u,v)<12.5)top=Math.max(top,Hm[k])}
  for(let v=-12;v<=12;v++)for(let u=-12;u<=12;u++){const k=i+u+(j+v)*GW;if(Dm[k]===4&&Math.hypot(u,v)<12.5)Hm[k]=top} // 屋下整平
  return {x:i-OX,y:j-OY,h:top,a:.5}})()
 /* 冒险 · 地形第 2 块。塔身用多边形投影，叶片围绕独立的轮轴转动。 */
 let FFtop,FFbox
 const FF=(()=>{let max=-1,best=0
  for(let k=0;k<Dm.length;k++)if(Dm[k]===1&&Dist[k]>max){best=k;max=Dist[k]}
  const i=best%GW,j=best/GW|0,top=Hm[best]
  for(let u=-9;u<=9;u++)for(let v=-9;v<=9;v++){
   let k=best+u+v*GW;if(Dm[k]===1&&u*u+v*v<82)Hm[k]=top
  }
  return [i-OX,j-OY,(Math.floor(top*L)+1)*MAXH/L]
 })()
 function mill(dx,dy,lift,t,nt,clock,anchorOnly=false){
  const Q=(x,y,z)=>P(FF[0]+1.18*x+dx,FF[1]+1.18*y+dy,FF[2]+z*1.18+lift)
  const base=Q(0,0,0);FFtop=Q(0,0,32);FFbox=[base[0],base[1],FFtop[1]]
  if(anchorOnly)return
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=t
  const edge=nt?'#b4c2ad':'#344d3e',frame=nt?'#a8a484':'#6b5037'
  const poly=(pts,c,w=.32,ink=edge)=>{ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.lineWidth=w*S;ctx.strokeStyle=ink;if(w)ctx.stroke()}
  const circle=(p,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(p[0],p[1],r*S,0,7);ctx.fill()}
  const wall=(r,R,z,h,palette)=>{
   const pt=(i,r,H)=>Q(Math.cos(i*Math.PI/6)*r,Math.sin(i*Math.PI/6)*r,H)
   let faces=[]
   for(let i=0;i<12;i++){const a=pt(i,r,z),b=pt(i+1,r,z)
    faces.push({p:[a,b,pt(i+1,R,h),pt(i,R,h)],depth:a[2]+b[2],col:palette[Math.floor((1+Math.cos(i*Math.PI/6+yaw))*.499*palette.length)]})}
   faces.sort((a,b)=>a.depth-b.depth).forEach(f=>poly(f.p,f.col,.18))
  }
  const sails=()=>{
   for(let i=0;i<4;i++){
    const a=clock*.71+i*Math.PI/2
    const B=(u,v)=>Q(u*Math.cos(a)-v*Math.sin(a),7.2,19+u*Math.sin(a)+v*Math.cos(a))
    poly([B(0,-.25),B(14,-.25),B(14,.25),B(0,.25)],frame,.27,frame)
    poly([B(4,.1),B(13.9,.1),B(13.6,3),B(4,2.2)],nt?'#cabf94':'#f9efd8',.5,frame)
    for(let j=6;j<=13;j+=2)poly([B(j,.1),B(j,2.48)],frame,.34,frame)
   }
   circle(Q(0,7.3,19),1.5,frame);circle(Q(0,7.4,19),.76,'#ffdb8d')
  }
  ctx.beginPath();ctx.ellipse(base[0],base[1],10*S,6*S,0,0,7);ctx.fillStyle='#122a2444';ctx.fill()
  if(Math.cos(yaw)<0)sails()
  wall(8,5.7,0,21,nt?['#878d79','#606c60','#495448']:['#eee8d1','#ccc6ad','#afa993'])
  wall(7.3,7.3,20,21, [edge])
  wall(7.9,.5,21,30,nt?['#405947','#263f38','#182e29']:['#597661','#3e584e','#263a34'])
  circle(Q(0,0,30),.93,'#d59c50')
  if(Math.cos(yaw)>=0){
   poly([Q(-1.8,7.73,.6),Q(1.8,7.73,.6),Q(1.8,7.26,6),Q(-1.8,7.26,6)],frame)
   poly([Q(-1.3,6.8,10),Q(1.3,6.8,10),Q(1.3,6.48,13.4),Q(-1.3,6.48,13.4)],'#ffdd86')
   sails()
  }
  ctx.restore()
 }

 /* 零散点阵植被（屏幕空间画小圆点，不随层堆叠） */
 const VEG=[];for(let j=1;j<GH;j+=3)for(let i=(j%2)*1.5|0;i<GW;i+=3){const k=i+j*GW;if(Dm[k]<0)continue;const v=fbm(i*.055+7,j*.055+13);if(Math.hypot(i-OX-FF[0],j-OY-FF[1])<10)continue;if(CT&&Math.hypot(i-OX-CT.x,j-OY-CT.y)<15)continue;if(v>.6&&Math.hypot(i-OX-LH[0],j-OY-LH[1])>9&&Math.hypot(i-PW.ci,j-PW.cj)>PW.R+4)VEG.push([i-OX,j-OY,Hm[k],Dm[k],v])}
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

 /* ---------- 背景模式：草和小花随风摇；远处的鱼偶尔跃出水面 ---------- */
 function grass(i,dx,dy,lift,dz,T,nt){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineCap='round'
  const gc=nt?'#7f9c88':'#5f7d67',fc=nt?'#d9dfd6':'#fbf8f0',fe=nt?'#9fb7a5':'#c9b9a0'
  for(const [x,y,h,d,v] of VEG){if(d!==i)continue;const p=P(x+dx,y+dy,lift+(Math.floor(h*L)+1)*dz);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>H+20)continue
   const f=800/(800-p[2]),sc=Math.min(1.6,S/3)*f,sw=Math.sin(T*1.5+x*.21+y*.13)*2.2*sc+Math.sin(T*3.7+x)*.5*sc,hs2=hs(x,y)
   ctx.strokeStyle=gc;ctx.lineWidth=.7*sc;ctx.globalAlpha=v>.68?.95:.7
   for(let b=-1;b<=1;b++){const len=(4+hs2*5+(b?0:2))*sc;ctx.beginPath();ctx.moveTo(p[0]+b*1.1*sc,p[1]);ctx.quadraticCurveTo(p[0]+b*1.6*sc+sw*.4,p[1]-len*.6,p[0]+b*2.2*sc+sw,p[1]-len);ctx.stroke()}
   if(v>.7&&hs2>.45){const len=(9+hs2*4)*sc,tx=p[0]+sw*1.2,ty=p[1]-len;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.quadraticCurveTo(p[0]+sw*.5,p[1]-len*.6,tx,ty);ctx.stroke()
    ctx.globalAlpha=1;ctx.fillStyle=fc;for(let k=0;k<5;k++){const a=k*1.2566+T*.2;ctx.beginPath();ctx.arc(tx+Math.cos(a)*1.5*sc,ty+Math.sin(a)*1.5*sc,1.05*sc,0,7);ctx.fill()}ctx.fillStyle=fe;ctx.beginPath();ctx.arc(tx,ty,.8*sc,0,7);ctx.fill()}}
  ctx.globalAlpha=1}
 const JM=[];let nextJ=1.5
 function jumps(T,dt,nt){ctx.setTransform(dpr,0,0,dpr,0,0);nextJ-=dt
  if(nextJ<=0){nextJ=2.5+Math.random()*4.5
   for(let tries=0;tries<30;tries++){const x=LH[0]+(Math.random()-.5)*260,y=LH[1]-40-Math.random()*150,i=Math.round(x+OX),j=Math.round(y+OY)
    const sea=i<0||j<0||i>=GW||j>=GH||Oc[i+j*GW];const p=P(x,y,0);if(!sea||p[0]<20||p[0]>W-20||p[1]<H*.12||p[1]>(O.anchor?O.anchor[1]-60:H*.6))continue
    const a=Math.random()*6.28;JM.push({x,y,vx:Math.cos(a)*14,vy:Math.sin(a)*14,t:0,d:1.25+Math.random()*.4,s:.8+Math.random()*.5});break}}
  for(let k=JM.length-1;k>=0;k--){const m=JM[k];m.t+=dt;const u=m.t/m.d
   const ring=(cx,cy,age)=>{if(age<0||age>1.4)return;const p=P(cx,cy,0),rr=(3+age*14)*S/3;ctx.strokeStyle=nt?`rgba(210,230,215,${.5*(1-age/1.4)})`:`rgba(60,90,74,${.45*(1-age/1.4)})`;ctx.lineWidth=.8;ctx.setLineDash([1.2,2.4]);ctx.beginPath();ctx.ellipse(p[0],p[1],rr,rr*Math.cos(pitch),0,0,7);ctx.stroke();ctx.setLineDash([])}
   ring(m.x,m.y,m.t);ring(m.x+m.vx,m.y+m.vy,m.t-m.d)
   if(u<1){const z=Math.sin(Math.PI*u)*13,p=P(m.x+m.vx*u,m.y+m.vy*u,z),q=P(m.x+m.vx*(u+.02),m.y+m.vy*(u+.02),Math.sin(Math.PI*(u+.02))*13)
    const an=Math.atan2(q[1]-p[1],q[0]-p[0]),ca=Math.cos(an),sa=Math.sin(an),cell=.55*m.s*Math.min(2.2,S/2.2)
    ctx.fillStyle=nt?'#c9d6cc':'#33443a';ctx.globalAlpha=.85
    for(const [lx,ly] of FPX){const X=lx*cell,Y=ly*cell;ctx.fillRect(p[0]+X*ca-Y*sa,p[1]+X*sa+Y*ca,cell*.85,cell*.85)}
    ctx.globalAlpha=1;if(u<.15||u>.85){ctx.fillStyle=nt?'#dfe9e1':'#ffffff';const b=P(m.x+m.vx*(u<.5?0:1),m.y+m.vy*(u<.5?0:1),0);for(let d=0;d<6;d++){const a=d*1.05+u*9;ctx.fillRect(b[0]+Math.cos(a)*4,b[1]-Math.abs(Math.sin(a))*5*(1-Math.abs(u-.5)*1.6),1.2,1.2)}}}
   if(m.t>m.d+1.5)JM.splice(k,1)}}
 /* ---------- 投影 ---------- */
 let W=0,H=0,dpr=1,S=1,yaw=O.yaw!=null?O.yaw:-.22,pitch=O.pitch||.9,tyaw=yaw,tpitch=pitch,t0=performance.now()-(O.bg?6000:0),last=0
 function P(x,y,z){if(O.focus==='pond'){x-=PW.x;y-=PW.y}else if(O.focus){x-=LH[0];y-=LH[1]}const cx=x*Math.cos(yaw)-y*Math.sin(yaw),cy=x*Math.sin(yaw)+y*Math.cos(yaw)
  const sy=cy*Math.cos(pitch)-z*Math.sin(pitch),d=cy*Math.sin(pitch)+z*Math.cos(pitch),f=O.bg?1:800/(800-d)
  return[W*(O.cx||.5)+cx*S*f,H*(O.cy||.5)+sy*S*f,d]}
 function size(){const r=pane.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;S=W/390*1.02*(O.scale||1)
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
   const an=Math.atan2(q[1]-p[1],q[0]-p[0]),ca=Math.cos(an),sa=Math.sin(an),cell=1.1*f.s*(O.bg?Math.min(S,1.4):S)
   ctx.fillStyle=nt?'#9fb4a6':'#33443a'
   for(const [lx,ly] of FPX){const t=Math.max(0,Math.min(1,(4-lx)/16)),side=Math.sin(f.ph-lx*.45)*1.4*t*t,X=lx*cell,Y=(ly+side)*cell
    ctx.globalAlpha=.4;ctx.fillRect(p[0]+X*ca-Y*sa,p[1]+X*sa+Y*ca,cell*.8,cell*.8)}}
  ctx.globalAlpha=1}
 /* ---------- 灯塔：一层层薄圆片叠起来（和岛的分层一致），外侧一圈螺旋台阶，顶上灯室和扫过的光 ---------- */
 let beam=0
 function drawLighthouse(dx,dy,lift,t,nt,dt){if(t<=0)return
  const [bx,by,bh]=LH,x=bx+dx,y=by+dy,z0=lift+bh*MAXH,HT=40,cp=Math.cos(pitch)
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=t
  const g=n=>nt?`rgb(${n*.55|0},${n*.56|0},${n*.55|0})`:`rgb(${n},${n+2},${n})`
  // 底座
  for(let z=0;z<3;z+=.5){const p=P(x,y,z0+z);ctx.fillStyle=g(z<2.5?170:214);ctx.beginPath();ctx.ellipse(p[0],p[1],8.5*S,8.5*S*cp,0,0,7);ctx.fill()}
  // 塔身：逐层收细，左亮右暗
  for(let z=3;z<HT;z+=.5){const r=(7-(z/HT)*2.6)*S,p=P(x,y,z0+z),band=(Math.floor(z)%7===0)
   const gr=ctx.createLinearGradient(p[0]-r,0,p[0]+r,0);gr.addColorStop(0,g(band?150:236));gr.addColorStop(.55,g(band?130:214));gr.addColorStop(1,g(band?110:168))
   ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(p[0],p[1],r,r*cp,0,0,7);ctx.fill()}
  // 螺旋台阶（细小，示意）
  for(let k=0;k<18;k++){const a=k*.62-yaw,z=4+k*1.9;if(Math.sin(a)<-.1)continue;const r=7-(z/HT)*2.6+1.6,p=P(x+Math.cos(a)*r,y+Math.sin(a)*r,z0+z);ctx.fillStyle=nt?'#9a9c9b':'#55585a';ctx.globalAlpha=t*.75;ctx.fillRect(p[0]-1.1*S,p[1]-.5*S,2.2*S,1*S)}
  ctx.globalAlpha=t
  // 平台
  {const p=P(x,y,z0+HT);ctx.fillStyle=g(120);ctx.beginPath();ctx.ellipse(p[0],p[1],6.4*S,6.4*S*cp,0,0,7);ctx.fill();const q=P(x,y,z0+HT+.6);ctx.fillStyle=g(200);ctx.beginPath();ctx.ellipse(q[0],q[1],6*S,6*S*cp,0,0,7);ctx.fill()}
  // 灯室：细窗框 + 光
  const L0=P(x,y,z0+HT+4);beam+=dt*.9
  const glow=ctx.createRadialGradient(L0[0],L0[1],0,L0[0],L0[1],16*S);glow.addColorStop(0,nt?'#eef5eecc':'#ffffffcc');glow.addColorStop(1,'#ffffff00')
  for(let z=.6;z<7;z+=.5){const p=P(x,y,z0+HT+z);ctx.fillStyle=z<6.4?(nt?'#dfe9e1':'#f4f6f2'):g(90);ctx.beginPath();ctx.ellipse(p[0],p[1],3.6*S,3.6*S*cp,0,0,7);ctx.fill()}
  ctx.strokeStyle=nt?'#cfd3d0':'#3a3d3c';ctx.lineWidth=.5;for(let m=0;m<5;m++){const a=m*1.257+beam*.12,p1=P(x+Math.cos(a)*3.6,y+Math.sin(a)*3.6,z0+HT+.6),p2=P(x+Math.cos(a)*3.6,y+Math.sin(a)*3.6,z0+HT+6.4);if(Math.sin(a-yaw)<0)continue;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke()}
  // 顶盖
  for(let z=0;z<3;z+=.4){const p=P(x,y,z0+HT+7+z);ctx.fillStyle=g(nt?150:70);ctx.beginPath();ctx.ellipse(p[0],p[1],(3.9-z*1.2)*S,(3.9-z*1.2)*S*cp,0,0,7);ctx.fill()}
  // 光束：慢慢转，白天很淡，夜里明显
  const ba=beam,far=P(x+Math.cos(ba)*150,y+Math.sin(ba)*150,z0+HT+4),side=P(x+Math.cos(ba+.13)*150,y+Math.sin(ba+.13)*150,z0+HT+4),side2=P(x+Math.cos(ba-.13)*150,y+Math.sin(ba-.13)*150,z0+HT+4)
  const bg=ctx.createLinearGradient(L0[0],L0[1],far[0],far[1]);bg.addColorStop(0,nt?'rgba(226,240,228,.38)':'rgba(255,255,255,.55)');bg.addColorStop(1,'rgba(255,255,255,0)')
  ctx.globalCompositeOperation=nt?'lighter':'source-over';ctx.fillStyle=bg;ctx.beginPath();ctx.moveTo(L0[0],L0[1]);ctx.lineTo(side[0],side[1]);ctx.lineTo(side2[0],side2[1]);ctx.closePath();ctx.fill()
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(L0[0],L0[1],16*S,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'
  ctx.fillStyle=nt?'#a9c7b0':'#5f7f67';ctx.beginPath();ctx.arc(L0[0],L0[1],1.3*S,0,7);ctx.fill() // 灯芯一点绿
  ctx.globalAlpha=1;LHtop=P(x,y,z0+HT+10);LHbox=[P(x,y,z0)[0],P(x,y,z0)[1],LHtop[1]]}
 let LHtop=null,LHbox=null
 /* ---------- 小屋：灯塔同一套投影画的小木屋（墙、两坡顶、上下两排窗、烟囱、爬藤、门廊、几丛灌木）；夜里窗子亮暖光 ---------- */
 let CTtop=null,CTbox=null
 const CTI=(()=>{const r=(a)=>{let s=a;return()=>(s=(s*16807)%2147483647)/2147483647},R=r(4242),iv=[],bu=[]
  for(let n=0;n<70;n++){const f=R()<.55?0:1;iv.push([f,R(),Math.pow(R(),1.6)*.85,R()])} // 墙面 (0 侧墙 / 1 山墙)，u，v，色
  for(let n=0;n<9;n++){const a=R()*6.28,rr=13+R()*3.5;bu.push([Math.cos(a)*rr*1.05,Math.sin(a)*rr*.85,1.6+R()*1.6,R()])}
  return {iv,bu}})()
 function drawCottage(dx,dy,lift,t,nt){if(!CT||t<=0)return
  const dz=MAXH/L,z0=lift+(Math.floor(CT.h*L)+1)*dz,ca=Math.cos(CT.a),sa=Math.sin(CT.a),HW=9.5,HD=7,WH=12,RZ=19.5,ov=1.5
  const Q=(u,v,z)=>P(CT.x+dx+u*ca-v*sa,CT.y+dy+u*sa+v*ca,z0+z)
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=t
  const L0=[-.55,-.62,.56] // 光从左上来
  const sh=(nx,ny,nz)=>{const wx=nx*ca-ny*sa,wy=nx*sa+ny*ca,l=Math.hypot(wx,wy,nz)||1;return Math.max(0,(wx*L0[0]+wy*L0[1]+nz*L0[2])/l)}
  const col=(base,k)=>{const c=nt?base*.42+k*28:base*.78+k*62;return `rgb(${c|0},${(c+1)|0},${(c-1)|0})`}
  const poly=(pts,fill)=>{ctx.fillStyle=fill;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill()}
  const area=pts=>{let a=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]}return a}
  // 灌木（屋后）
  const bush=(front)=>{for(const [u,v,r,c] of CTI.bu){const p=Q(u,v,0),pc=Q(0,0,0);if((p[2]>pc[2])!==front)continue;const rr=r*S*.9;ctx.fillStyle=nt?(c>.5?'#33473a':'#2a3a30'):(c>.5?'#5f7d67':'#4f6d57');ctx.beginPath();ctx.ellipse(p[0],p[1]-rr*.5,rr,rr*.8,0,0,7);ctx.fill();ctx.fillStyle=nt?'#3d5444':'#7d9a83';ctx.beginPath();ctx.ellipse(p[0]-rr*.25,p[1]-rr*.75,rr*.5,rr*.4,0,0,7);ctx.fill()}}
  bush(false)
  // 地台阴影
  {const p=Q(0,0,0);ctx.fillStyle=nt?'rgba(0,0,0,.35)':'rgba(40,48,42,.16)';ctx.beginPath();ctx.ellipse(p[0]+3*S,p[1]+1*S,(HW+3)*S*1.05,(HD+3)*S*Math.cos(pitch),CT.a-yaw,0,7);ctx.fill()}
  // 墙：四面（两面长墙 v=±HD，两面山墙 u=±HW 带三角）
  const C=[[-HW,-HD],[HW,-HD],[HW,HD],[-HW,HD]]
  const faces=[]
  for(let k=0;k<4;k++){const a=C[k],b=C[(k+1)%4],gable=k%2===1,nx=gable?(a[0]>0?1:-1):0,ny=gable?0:(a[1]>0?1:-1)
   const pts=[Q(a[0],a[1],0),Q(b[0],b[1],0),Q(b[0],b[1],WH)];if(gable)pts.push(Q((a[0]+b[0])/2,0,RZ));pts.push(Q(a[0],a[1],WH))
   faces.push({pts,nx,ny,gable,a,b})}
  for(const f of faces){if(area(f.pts)<=0)continue
   const k=sh(f.nx,f.ny,0);poly(f.pts,col(232,k))
   // 木板竖纹
   ctx.strokeStyle=nt?'rgba(0,0,0,.25)':'rgba(60,64,58,.12)';ctx.lineWidth=.5;ctx.beginPath();const n=f.gable?9:12
   for(let i=1;i<n;i++){const u=i/n,x=f.a[0]+(f.b[0]-f.a[0])*u,y=f.a[1]+(f.b[1]-f.a[1])*u,top=f.gable?WH+(RZ-WH)*(1-Math.abs(u-.5)*2):WH,p1=Q(x,y,0),p2=Q(x,y,top);ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1])}ctx.stroke()
   // 窗：一楼大窗、二楼小窗；山墙上一扇高窗
   const win=(u0,u1,v0,v1)=>{const at=(u,v)=>Q(f.a[0]+(f.b[0]-f.a[0])*u,f.a[1]+(f.b[1]-f.a[1])*u,v)
    const pts=[at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)]
    if(nt){const c=at((u0+u1)/2,(v0+v1)/2),g=ctx.createRadialGradient(c[0],c[1],0,c[0],c[1],7*S);g.addColorStop(0,'rgba(255,196,120,.35)');g.addColorStop(1,'rgba(255,196,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(c[0],c[1],7*S,0,7);ctx.fill()}
    poly(pts,nt?'#f6c27e':`rgb(${58+k*30|0},${70+k*30|0},${64+k*30|0})`)
    ctx.strokeStyle=nt?'#6b4a2b':'#2c302c';ctx.lineWidth=.6;ctx.beginPath();const m1=at((u0+u1)/2,v0),m2=at((u0+u1)/2,v1),h1=at(u0,(v0+v1)/2),h2=at(u1,(v0+v1)/2);ctx.moveTo(m1[0],m1[1]);ctx.lineTo(m2[0],m2[1]);ctx.moveTo(h1[0],h1[1]);ctx.lineTo(h2[0],h2[1]);ctx.stroke()
    ctx.strokeStyle=nt?'#3a2c20':'#f3f1ec';ctx.lineWidth=.8;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke()}
   if(f.gable){win(.32,.68,1.8,9.2);win(.4,.6,13,16.2)}
   else{win(.1,.3,1.8,6.4);if(f.ny<0)win(.4,.6,1.8,6.4);win(.7,.9,1.8,6.4);win(.18,.36,8,10.6);win(.64,.82,8,10.6)
    if(f.ny>0){const at=(u,v)=>Q(f.a[0]+(f.b[0]-f.a[0])*u,f.a[1]+(f.b[1]-f.a[1])*u,v);poly([at(.45,0),at(.55,0),at(.55,5.4),at(.45,5.4)],nt?'#c79a64':'#6d5848')}} // 门
   // 爬藤
   for(const [fw,u,v,c] of CTI.iv){if(fw!==(f.gable?1:0))continue;const p=Q(f.a[0]+(f.b[0]-f.a[0])*u,f.a[1]+(f.b[1]-f.a[1])*u,v*WH);ctx.fillStyle=nt?(c>.5?'#3f5a47':'#2f4637'):(c>.6?'#4d7a45':c>.3?'#3f6a3c':'#6b8f5c');ctx.beginPath();ctx.arc(p[0],p[1],(.7+c*.7)*S*.6,0,7);ctx.fill()}}
  // 屋顶：两坡（出檐），只画朝向镜头的
  const rf=[[[-HW-ov,-HD-ov],[HW+ov,-HD-ov],[HW+ov,0],[-HW-ov,0]],[[-HW-ov,0],[HW+ov,0],[HW+ov,HD+ov],[-HW-ov,HD+ov]]]
  const zr=(v)=>RZ-(RZ-WH)*(Math.abs(v)/HD)
  const roofs=rf.map((r,i)=>({i,pts:r.map(([u,v])=>Q(u,v,zr(v)+.4))}))
  roofs.sort((a,b)=>(a.pts[0][2]+a.pts[2][2])-(b.pts[0][2]+b.pts[2][2]))
  // 烟囱（在后坡），先画在后面的那一面之前
  const chim=()=>{const cu=HW*.45,cv=-HD*.35,zb=zr(cv),w=1.1;const bx=[[cu-w,cv-w],[cu+w,cv-w],[cu+w,cv+w],[cu-w,cv+w]]
   for(let k=0;k<4;k++){const a=bx[k],b=bx[(k+1)%4],pts=[Q(a[0],a[1],zb-1),Q(b[0],b[1],zb-1),Q(b[0],b[1],zb+4.2),Q(a[0],a[1],zb+4.2)];if(area(pts)>0){const nx=b[1]-a[1],ny=-(b[0]-a[0]);poly(pts,col(170,sh(nx,ny,0)))}}
   poly(bx.map(([u,v])=>Q(u,v,zb+4.2)),nt?'#2a2a29':'#5a5c58')}
  roofs.forEach((r,ix)=>{const nz=1,ny=r.i===0?-(RZ-WH)/HD:(RZ-WH)/HD,k=sh(0,ny,nz);if(ix===1)chim();poly(r.pts,nt?`rgb(${34+k*18|0},${35+k*18|0},${34+k*18|0})`:`rgb(${62+k*52|0},${65+k*52|0},${61+k*52|0})`)
   ctx.strokeStyle=nt?'rgba(255,255,255,.05)':'rgba(255,255,255,.12)';ctx.lineWidth=.5;ctx.beginPath();for(let s2=1;s2<6;s2++){const v=r.i===0?-HD-ov+(HD+ov)*s2/6:(HD+ov)*s2/6,p1=Q(-HW-ov,v,zr(v)+.4),p2=Q(HW+ov,v,zr(v)+.4);ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1])}ctx.stroke()
   // 屋顶上一点青苔
   ctx.fillStyle=nt?'rgba(80,110,90,.35)':'rgba(79,109,87,.45)';for(let m=0;m<5;m++){const u=-HW+((m*37)%13)/13*2*HW,v=r.i===0?-HD*.7+(m%2)*1.2:HD*.5-(m%3),p=Q(u,v,zr(v)+.45);ctx.beginPath();ctx.ellipse(p[0],p[1],1.3*S,.6*S,0,0,7);ctx.fill()}})
  {const a=Q(-HW-ov,0,RZ+.5),b=Q(HW+ov,0,RZ+.5);ctx.strokeStyle=nt?'#4a4a48':'#2c2f2c';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
  // 门廊灯（夜里）
  if(nt){const p=Q(1.6,HD+.6,3.8),g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],9*S);g.addColorStop(0,'rgba(255,205,140,.55)');g.addColorStop(1,'rgba(255,205,140,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],9*S,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
  bush(true)
  ctx.globalAlpha=1
  CTtop=Q(0,0,RZ+5);const pts=[Q(-HW,-HD,0),Q(HW,-HD,0),Q(HW,HD,0),Q(-HW,HD,0),Q(-HW,-HD,RZ),Q(HW,HD,RZ)];CTbox=[Math.min(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))]}
 /* ---------- 记忆水塘：WebGL 水 + 水草 + 海螺 + 气泡 + 芦苇（assets/memory/pond.js） ---------- */
 let pond=null,PDtop=null,PDbox=null,pondLast=0
 function pdAnchor(dx,dy,lift){const dz=MAXH/L,zw=PW.lw*dz-.12*dz+lift;PDtop=P(PW.x+dx,PW.y+dy,zw+10);const c=P(PW.x+dx,PW.y+dy,zw);PDbox=[c[0],c[1],PW.R*S,PW.R*S*Math.cos(pitch)];return c}
 function drawPond(dx,dy,lift,t,nt){if(!window.scPond||t<=0)return
  const dz=MAXH/L,zw=PW.lw*dz-.12*dz+lift
  {const c=pdAnchor(dx,dy,lift),m=(PW.R+4)*S*1.3;if(c[0]<-m||c[0]>W+m||c[1]<-m||c[1]>H+m){pondLast=0;return}} // 水塘不在画面里：不画也不推进
  if(!pond){const N=O.pondN||(O.bg?160:96),R=PW.R+3
   pond=scPond.make({R,N,dmax:6*dz,step:dz,seed:7,shell:PW.R*(O.bg?1.05:.9),th:Math.atan2(-Math.cos(yaw),-Math.sin(yaw))+.45,weeds:O.bg?9:6,reeds:O.bg?6:4,reedH:O.bg?6:4.5,hx:-PW.R*.15,hy:0,flip:0,peb:O.bg?.9:1.3,refr:O.bg?1:.7,
    depth:(u,v)=>{const i=Math.round(PW.ci+u),j=Math.round(PW.cj+v),k=i+j*GW;if(i<0||j<0||i>=GW||j>=GH||Dm[k]!==0)return 0;const h=Hm[k];if(h>=PW.lw/L)return 0;return (PW.lw-.12)*dz-(Math.floor(h*L)+.5)*dz}})}
  const now=performance.now();scPond.update(pond,pondLast?Math.min(.05,(now-pondLast)/1000):.016);pondLast=now
  scPond.draw(pond,ctx,{P:(u,v,z)=>P(PW.x+u+dx,PW.y+v+dy,zw+z),dpr,nt,yaw,pitch,alpha:t})
  ctx.setTransform(dpr,0,0,dpr,0,0);const c=pdAnchor(dx,dy,lift)
  if(O.onPond)O.onPond(pond,c)}
 /* ---------- 绘制 ---------- */
 const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3)
 const TAG=[[-40,-70],[-10,-92],[24,-100],[24,-40],[20,70],[-40,62]] // 标签相对锚点的偏移（不规则）
 let cap=null
 const TI=CT?[0,4,2,3,1,5]:[0,1,2,3,4,5] // 区域 → 标签：小屋（08）在第 5 块，第 2 块挂 11 号空位
 /* 一块区域：part 0 = 分层 + 植被（第 4 块再接灯塔）；part 1 = 标签线 */
 function pieceDraw(q,now,T,nt,dt,dz,ink,part,noLH){const i=q.i,t=ease((now-t0-i*170)/1300)
   const dx=Math.cos(q.dir)*130*(1-t),dy=Math.sin(q.dir)*130*(1-t),lift=80*(1-t)
   if(part===0){
   q.layers.forEach((c,l)=>{for(let s=0;s<2;s++)plane(c,dx,dy,lift+(l+s*.5)*dz,.2+.8*t);if(i===0&&l===PW.lw-1){if(capHook)capHook('pond');else drawPond(dx,dy,lift,t,night())}})
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1
   if(O.bg&&t>.6){grass(i,dx,dy,lift,dz,T,nt)}
   else if(t>.6){ctx.fillStyle=nt?'#7f9c88':'#6d8a74';for(const [x,y,h,d,v] of VEG){if(d!==i)continue;const p=P(x+dx,y+dy,lift+(Math.floor(h*L)+1)*dz);ctx.globalAlpha=(t-.6)/.4*(v>.68?.95:.6);ctx.beginPath();ctx.arc(p[0],p[1],v>.68?1.15:.8,0,7);ctx.fill()}ctx.globalAlpha=1}
   if(O.bg)return t
   if(i===3&&!noLH)drawLighthouse(dx,dy,lift,t,nt,dt)
   if(i===1)mill(dx,dy,lift,t,nt,T,noLH)
   if(i===4)drawCottage(dx,dy,lift,t,nt)
   return t}
   if(O.bg)return t
   ctx.setTransform(dpr,0,0,dpr,0,0) // 原流程此时已是这个变换；离屏画布需要显式设置
   // 标签：悬在区域上方，细线垂下
   const a=i===1&&FFtop?FFtop:i===3&&LHtop?LHtop:i===0&&PDtop?PDtop:i===4&&CT&&CTtop?CTtop:P(q.cx+dx,q.cy+dy,lift+q.top*MAXH),tg=tags[TI[i]],[ox,oy]=i===4&&CT?[34,-36]:TAG[i],lx=Math.max(122,Math.min(W-122,a[0]+ox*S)),ly=a[1]+oy*S
   ctx.strokeStyle=ink;ctx.globalAlpha=.6*t;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[0],ly);ctx.lineTo(lx,ly);ctx.stroke()
   ctx.globalAlpha=t;ctx.fillStyle=ink;ctx.beginPath();ctx.arc(a[0],a[1],1.8,0,7);ctx.fill();ctx.globalAlpha=1
   const tf=`translate(${Math.round(lx)}px,${Math.round(ly)}px) translate(${ox<0?'-100%':'0'},-50%)`;if(tg.style.transform!==tf)tg.style.transform=tf;if(+tg.style.opacity!==t)tg.style.opacity=t
   return t}
 let capHook=null
 /* 静止时把岛各层烘进离屏画布：按原顺序切成几段，段与段之间是每帧现画的东西（水塘、灯塔） */
 function buildCap(key,order,now,T,nt,dt,dz,ink){
   const pool=cap?cap.segs.filter(x=>x.c).map(x=>x.c):[]
   const mk=()=>{const c=pool.shift()||document.createElement('canvas');if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=ctx0.imageSmoothingEnabled;g.imageSmoothingQuality=ctx0.imageSmoothingQuality;g.lineCap=ctx0.lineCap;g.lineJoin=ctx0.lineJoin;return c}
   const segs=[];let tgt=mk();const main=ctx
   const cut=kind=>{segs.push({c:tgt},{live:kind});tgt=mk();ctx=tgt.getContext('2d')}
   capHook=k=>{pdAnchor(0,0,0);cut(k)}
   try{ctx=tgt.getContext('2d')
     for(const {q} of order){pieceDraw(q,now,T,nt,dt,dz,ink,0,true)
     if(q.i===1)cut('mill')
     if(q.i===3){lhAnchor();cut('lh')}
     ctx=tgt.getContext('2d');pieceDraw(q,now,T,nt,dt,dz,ink,1)}
     segs.push({c:tgt})}
   finally{ctx=main;capHook=null}
   cap={key,segs}}
 function lhAnchor(){const [bx,by,bh]=LH,z0=bh*MAXH,HT=40,b=P(bx,by,z0);LHtop=P(bx,by,z0+HT+10);LHbox=[b[0],b[1],LHtop[1]]}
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
  /* 可选：岛拼好、没在拖、角度已停稳时，岛的各层（不含灯塔光束）每帧都一样：
     按原来的顺序分两段画进离屏画布（灯塔之前 / 之后），之后每帧只贴这两张，中间照常画会动的灯塔。 */
  // 默认打开（window.scTerrainCache=false 关闭）：与逐层现画相比边缘约 0.02% 像素差 ≤10/255；水塘和灯塔在段之间每帧现画
  const still=window.scTerrainCache!==false&&!O.bg&&!drag&&!window.__terrNoCache&&Math.abs(tyaw-yaw)<1e-6&&Math.abs(tpitch-pitch)<1e-6&&pieces.every(q=>(now-t0-q.i*170)/1300>=1)
  if(still){const key=[nt,cv.width,cv.height,dpr,S,W,H,tyaw,tpitch].join()
   if(!cap||cap.key!==key)buildCap(key,order,now,T,nt,dt,dz,ink)
   for(const sg of cap.segs){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1
    if(sg.c)ctx.drawImage(sg.c,0,0);else if(sg.live==='mill')mill(0,0,0,1,nt,T);else if(sg.live==='pond')drawPond(0,0,0,1,nt);else drawLighthouse(0,0,0,1,nt,dt)}}
  else{if(cap&&!O.bg)cap=null
  for(const {q} of order){if(pieceDraw(q,now,T,nt,dt,dz,ink,0)<1)done=false;pieceDraw(q,now,T,nt,dt,dz,ink,1)}}
  if(O.bg){O.anchor=P(LH[0],LH[1],(Math.floor(LH[2]*L)+1)*dz);jumps(T,dt,nt);return}
  drawBirds(dt,nt)
  const st=done?'ONLINE':'ASSEMBLING',ro=`${(yaw*57.3)|0}° / ${(pitch*57.3)|0}°`
  if(st!==lastSt){lastSt=st;stEl.textContent=st}if(ro!==lastRo){lastRo=ro;roEl.textContent=ro}}
 const stEl=$('.st'),roEl=$('.ro');let lastSt='ASSEMBLING',lastRo='--'
 /* 只在第三页露出且桌面没被应用/开屏盖住时绘制；背景模式（线下应用里的灯塔岛）不受影响 */
 let act=!!O.bg,raf=0
 const runOK=()=>O.bg||act&&(!window.scDeskVisible||window.scDeskVisible())
 function loop(now){raf=0;if(O.dead)return;if(!runOK()){last=0;return}if(!W)size();yaw+=(tyaw-yaw)*.12;pitch+=(tpitch-pitch)*.12;draw(now);raf=requestAnimationFrame(loop)}
 function wake(){if(!raf&&!O.dead&&runOK())raf=requestAnimationFrame(loop)}
 if(O.bg)raf=requestAnimationFrame(loop)
 else{
  // 第一次的分层画布在空闲时预先建好（原来在启动后第一帧建），进入第三页时不卡
  const prebuild=()=>{if(O.dead||raf)return;const nt=night();if(builtFor!==nt){buildLayers(nt);builtFor=nt}if(!W)size()}
  let pending=true
  const tryPre=()=>{if(!pending||window.scDeskVisible&&!window.scDeskVisible())return;pending=false;setTimeout(prebuild,300)}
  setTimeout(tryPre,700);addEventListener('scdeskvis',tryPre)
  new MutationObserver(()=>{if(!act&&builtFor!==null&&builtFor!==night())setTimeout(prebuild,60)}).observe(vp,{attributes:true,attributeFilter:['class']})
  addEventListener('scdeskvis',wake);document.addEventListener('visibilitychange',wake)
 }
 /* ---------- 互动 ---------- */
 const openAdventure=()=>{
   if(O.bg||document.getElementById('scAdventure'))return
   const f=document.createElement('iframe')
   f.id='scAdventure';f.title='冒险 · FOLDFALL'
   f.allow='autoplay; fullscreen'
   f.style.cssText='position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:15000;background:#f1ecd8;border:0;display:block;'
   const theme=night()?'night':'day'
   f.src='foldfall/index.html?embed=phone&build=windvale&t='+Date.now()+'&theme='+theme
   // Keep a way out even if the game document fails to load.
   const exit=document.createElement('button')
   exit.type='button';exit.textContent='返回桌面';exit.id='scAdventureBack'
   exit.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:16px;z-index:15001;border:1px solid #e8ddba;background:#23443b;color:#fff7de;padding:9px 16px;border-radius:24px;'
   exit.hidden=true
   const rescue=setTimeout(()=>exit.hidden=false,9000)
   const close=()=>{
     clearTimeout(rescue)
     window.removeEventListener('message',receive)
     f.remove();exit.remove()
     window.scDeskRecheck?.()
     tags[4].focus({preventScroll:true})
   }
   function receive(e){
     if(e.source!==f.contentWindow||e.origin!==location.origin)return
     if(e.data==='foldfall:close')close()
     else if(e.data==='foldfall:ready'){clearTimeout(rescue);exit.hidden=true}
   }
   exit.onclick=close
   window.addEventListener('message',receive)
   f.onload=()=>f.focus()
   document.body.append(f,exit)
   window.scDeskRecheck?.()
 }
 tags[4].onclick=openAdventure
 // 12 号「预设 · 脊骨显影」：同源全屏 iframe，应用内左上角返回键 postMessage('vertebra:close') 回到岛
 const openVertebra=()=>{
   if(O.bg||document.getElementById('scVertebra'))return
   const nt=night(),f=document.createElement('iframe')
   f.id='scVertebra';f.title='预设 · VERTEBRA'
   f.style.cssText='position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:15000;border:0;display:block;background:'+(nt?'#101318':'#f5f3ed')
   f.src='vertebra/index.html?embed=phone&t='+Date.now()+'&theme='+(nt?'night':'day')
   const exit=document.createElement('button')
   exit.type='button';exit.textContent='返回岛屿';exit.id='scVertebraBack'
   exit.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:16px;z-index:15001;border:0;padding:9px 16px;border-radius:24px;font:400 11px/1 ui-monospace,Menlo,monospace;letter-spacing:1.2px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 6px 18px rgba(0,0,0,.14);'+(nt?'background:rgba(30,30,32,.62);color:#e9e9e6;':'background:rgba(255,255,255,.62);color:#2a2b2a;')
   exit.hidden=true
   const rescue=setTimeout(()=>exit.hidden=false,9000)
   const close=()=>{
     clearTimeout(rescue)
     window.removeEventListener('message',receive)
     f.remove();exit.remove()
     window.scDeskRecheck?.()
     tags[5].focus({preventScroll:true})
   }
   function receive(e){
     if(e.source!==f.contentWindow||e.origin!==location.origin)return
     if(e.data==='vertebra:close')close()
     else if(e.data==='vertebra:ready'){clearTimeout(rescue);exit.hidden=true}
   }
   exit.onclick=close
   window.addEventListener('message',receive)
   f.onload=()=>f.focus()
   document.body.append(f,exit)
   window.scDeskRecheck?.()
 }
 tags[5].onclick=openVertebra
 const openOff=()=>{window.scOpenOffline?window.scOpenOffline():null}
 tags[3].addEventListener('click',openOff)
 tags[0].addEventListener('click',()=>{window.scOpenMemory&&window.scOpenMemory()})
 const openCot=()=>{window.scOpenCottage&&window.scOpenCottage()}
 tags[1].addEventListener('click',openCot)
 tags[2].addEventListener('click',()=>{window.scOpenHouse&&window.scOpenHouse()})
 let drag=null
 const start=(x,y)=>{drag={x,y,yaw:tyaw,p:tpitch,m:0}}
 const move=(x,y)=>{if(!drag)return;drag.m=Math.max(drag.m,Math.hypot(x-drag.x,y-drag.y));tyaw=drag.yaw+(x-drag.x)*.01;tpitch=Math.max(.35,Math.min(1.3,drag.p-(y-drag.y)*.007))}
 const end=(x,y)=>{if(drag&&drag.m<6&&PDbox){const r=pane.getBoundingClientRect(),lx=x-r.left,ly=y-r.top;if(((lx-PDbox[0])/(PDbox[2]+6))**2+((ly-PDbox[1])/(PDbox[3]+6))**2<1){drag=null;window.scOpenMemory&&window.scOpenMemory();return}}
 if(drag&&drag.m<6&&FFbox){const r=pane.getBoundingClientRect(),lx=x-r.left,ly=y-r.top
   if(Math.abs(lx-FFbox[0])<16*S&&ly<FFbox[1]+6&&ly>FFbox[2]-6){drag=null;return openAdventure()}}
 if(drag&&drag.m<6&&CTbox){const r=pane.getBoundingClientRect(),lx=x-r.left,ly=y-r.top;if(lx>CTbox[0]-4&&lx<CTbox[2]+4&&ly>CTbox[1]-4&&ly<CTbox[3]+4){drag=null;return openCot()}}
 if(drag&&drag.m<6&&LHbox){const r=pane.getBoundingClientRect(),lx=x-r.left,ly=y-r.top;if(Math.abs(lx-LHbox[0])<14*S&&ly<LHbox[1]+6&&ly>LHbox[2]-6){drag=null;return openOff()}}
  if(drag&&drag.m<6){const r=pane.getBoundingClientRect(),o=P(0,0,1.5),d=Math.hypot(x-r.left-o[0],y-r.top-o[1])
   if(d<46*S)ripples.push({u:(x-r.left-o[0])/(54*S),v:(y-r.top-o[1])/(54*S*Math.cos(pitch)),t:performance.now()/1000});else fish.forEach(f=>f.boost=1)}drag=null}
 hit.addEventListener('touchstart',e=>{const t=e.touches[0];start(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('touchend',e=>{const t=e.changedTouches[0];end(t.clientX,t.clientY)},{passive:true})
 hit.addEventListener('mousedown',e=>start(e.clientX,e.clientY));addEventListener('mousemove',e=>move(e.clientX,e.clientY));addEventListener('mouseup',e=>end(e.clientX,e.clientY))
 addEventListener('resize',size)
 /* 旧 iPhone：挂载时面板高度还没定，画布按错误高度绘制后被拉伸、点按坐标错位。尺寸变化时重算。 */
 if(window.ResizeObserver){let rw=0,rh=0;new ResizeObserver(()=>{const r=pane.getBoundingClientRect();if(Math.abs(r.width-rw)>.5||Math.abs(r.height-rh)>.5){rw=r.width;rh=r.height;size();if(act){last=0;wake()}}}).observe(pane)}
 const resync=()=>{const r=pane.getBoundingClientRect();if(r.width&&r.height&&(Math.abs(r.width-W)>.5||Math.abs(r.height-H)>.5))size()}
 addEventListener('orientationchange',()=>setTimeout(resync,300));addEventListener('pageshow',resync)
 if(O.bg){pane.classList.add('at-bgmode');return}
 window.__eyeland={restart(){t0=performance.now()},ripple(){ripples.push({u:.2,v:-.1,t:performance.now()/1000})},rot(y,p){tyaw=y;tpitch=p},frame(n){last=n;draw(n)},cv}
 return {active(on){on=!!on;if(on===act)return;act=on;if(on){resync();last=0;wake()}else{cap=null;if(raf){cancelAnimationFrame(raf);raf=0}}}}
}
