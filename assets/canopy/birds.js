/* 第二页 · 一只鸟：真鸟照片抠出的扑翼帧（birds-sprite.webp，7 帧扑翼 + 1 帧滑翔），Canvas2D 绘制。
   在整页里自由游荡：三维目标点 + 限速转向 → 曲线航迹；纵深 z 决定大小/浓淡/虚化；转弯时侧倾压扁；偶尔滑翔。
   由 canopy.js 的帧循环驱动（暂停逻辑共用），点一下受惊逃开。 */
window.CanopyBirds=function(scene,before){
 const cv=document.createElement('canvas');cv.className='can-birds near'
 const lane=document.createElement('div');lane.className='can-flight';lane.setAttribute('aria-hidden','true')
 const MOTTO='No destination but still no stop'
 lane.innerHTML=`<div class="can-motto"><span>${MOTTO}</span><span class="mir">${MOTTO}</span></div>`
 scene.insertBefore(lane,before);scene.insertBefore(cv,before)
 const ctx=cv.getContext('2d'),motto=lane.querySelector('.can-motto')

 /* ---------- 精灵图：先按日/夜各染一份色 ---------- */
 const CELL=200,FLAP=7,GLIDE=7,AX=80/CELL // 身体中心在帧内 (80,100)，鸟头朝左
 const img=new Image();let tint={},ready=false
 img.onload=()=>{
   for(const [k,c] of [['day','#1c1d1f'],['night','#d9dbde']]){
     const o=document.createElement('canvas');o.width=img.width;o.height=img.height
     const g=o.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,o.width,o.height)
     tint[k]=o
   }
   ready=true
 }
 img.src='assets/canopy/birds-sprite.webp?v=birds3'

 /* ---------- 状态 ---------- */
 let W=1,H=1,dpr=1
 const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 // 位置：屏幕 x/y（像素）+ 纵深 z（0 = 近，1 = 远）
 const B={x:0,y:0,z:.4,vx:40,vy:-20,vz:0,tx:0,ty:0,tz:.5,tT:0,ph:Math.random()*FLAP,glide:0,glideT:rnd(3,7),bank:0,hd:0,fear:0}
 function retarget(flee,fx,fy){
   const m=30
   if(flee){ // 背离点击处，往远处飞
     let dx=B.x-fx,dy=B.y-fy;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l
     B.tx=clamp(B.x+dx*W*.7,m,W-m);B.ty=clamp(B.y+dy*H*.5-H*.15,m,H-m);B.tz=rnd(.75,1);B.tT=rnd(1.6,2.4)
   }else{
     // 新目标尽量离当前位置远一点，航迹才会横穿整页
     let best=null,bd=-1
     for(let i=0;i<4;i++){const p=[rnd(m,W-m),rnd(H*.06,H*.94)];const d=Math.hypot(p[0]-B.x,p[1]-B.y);if(d>bd){bd=d;best=p}}
     B.tx=best[0];B.ty=best[1];B.tz=Math.random()<.45?rnd(0,.25):rnd(.35,1);B.tT=rnd(4,8)
   }
 }
 let placed=false
 function place(){B.x=W*.18;B.y=H*.78;B.z=.35;B.vx=50;B.vy=-30;retarget(false);placed=true}

 function step(dt,time,still){
   B.fear=Math.max(0,B.fear-dt*.5)
   const sc=persp(B.z)
   if(!still){
     B.tT-=dt
     const ex=B.tx-B.x,ey=B.ty-B.y
     if(B.tT<=0||Math.hypot(ex,ey)<40)retarget(false)
     // 期望速度（近处看起来更快）
     const cruise=(62+90*B.fear)*sc
     const el=Math.hypot(ex,ey)||1
     const wx=ex/el*cruise+Math.sin(time*.9+1.3)*14*sc,wy=ey/el*cruise+Math.cos(time*.7)*10*sc
     // 限速转向 → 自然弧线
     const steer=(1.15+2.2*B.fear)*dt
     B.vx+=(wx-B.vx)*steer;B.vy+=(wy-B.vy)*steer
     // 边界软推回
     const m=18;if(B.x<m)B.vx+=(m-B.x)*3*dt;if(B.x>W-m)B.vx-=(B.x-W+m)*3*dt;if(B.y<m)B.vy+=(m-B.y)*3*dt;if(B.y>H-m)B.vy-=(B.y-H+m)*3*dt
     B.vz+=((B.tz-B.z)*.55-B.vz)*dt*1.2;B.z=clamp(B.z+B.vz*dt,0,1)
     B.x+=B.vx*dt;B.y+=B.vy*dt
     // 航向角变化率 → 侧倾
     const hd=Math.atan2(B.vy,B.vx);let dh=hd-B.hd;dh=Math.atan2(Math.sin(dh),Math.cos(dh));B.hd=hd
     B.bank+=(clamp(dh/dt*.35,-1,1)-B.bank)*Math.min(1,dt*4)
     // 滑翔：不在爬升、不受惊时，偶尔收住翅膀滑一段
     B.glideT-=dt
     if(B.glideT<=0){if(B.glide>0){B.glide=0;B.glideT=rnd(3.5,8)}else if(B.vy>-cruise*.25&&B.fear<.2){B.glide=rnd(.5,1.1);B.glideT=B.glide}else B.glideT=.6}
     if(B.fear>.3)B.glide=0
     if(!B.glide){const climb=clamp(-B.vy/(cruise||1),0,1);B.ph=(B.ph+dt*(10+5*climb+12*B.fear))%FLAP}
   }
 }
 const persp=z=>1-.6*z // 近 1 → 远 0.4

 function draw(night){
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height)
   if(!ready||!placed)return
   const atlas=tint[night?'night':'day']
   const s=persp(B.z),size=44*s // 帧格边长（CSS px），可见翼展约为其 0.55–0.8
   const fr=B.glide?GLIDE:Math.floor(B.ph)
   const right=B.vx>0,pitch=clamp(Math.atan2(B.vy,Math.abs(B.vx)),-.7,.7)
   ctx.setTransform(dpr,0,0,dpr,0,0)
   ctx.translate(B.x,B.y)
   ctx.globalAlpha=(night?.92:.9)*(1-.45*B.z)
   ctx.filter=B.z>.45?`blur(${((B.z-.45)*1.6).toFixed(2)}px)`:'none'
   if(right)ctx.scale(-1,1)
   ctx.rotate(-pitch+(right?-1:1)*B.bank*.18)
   ctx.scale(1,1-.32*Math.abs(B.bank)) // 侧倾时纵向压扁，像翻过身
   ctx.drawImage(atlas,fr*CELL,0,CELL,CELL,-size*AX,-size/2,size,size)
   ctx.filter='none';ctx.globalAlpha=1
 }
 return {
   resize(w,h,d){
     W=w;H=h;dpr=d
     const cw=Math.round(W*dpr),ch=Math.round(H*dpr)
     if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}else{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cw,ch);ctx.restore()} // 尺寸没变不重分配
     if(!placed)place();else{B.x=clamp(B.x,10,W-10);B.y=clamp(B.y,10,H-10)}
     motto.style.cssText=`left:${(W*.06).toFixed(1)}px;top:${(H*.968).toFixed(1)}px`
   },
   step(dt,time,night,still){
     if(!W)return
     const t0=performance.now()
     step(dt,time,still);draw(night)
     window.__birdMs=performance.now()-t0
   },
   startle(x,y){
     B.fear=1;B.glide=0
     retarget(true,x==null?B.x-1:x,y==null?B.y+1:y)
     // 起飞的一下：朝逃离方向猛拍
     const dx=B.tx-B.x,dy=B.ty-B.y,l=Math.hypot(dx,dy)||1;B.vx+=dx/l*120;B.vy+=dy/l*120-40
   },
   get n(){return 1}
 }
}
