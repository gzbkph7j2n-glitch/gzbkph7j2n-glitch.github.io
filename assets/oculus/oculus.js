/* 郁闭层 · 第三页：眼睛里游出鲸尾，尾巴散成燕子。应用是贴在画面上的玻璃小签。 */
window.mountOculus=function(pane,vp,actions){
 // [中文名, 英文, 应用 id, 画面锚点 x, y（占画面比例）, 小签相对锚点的位置 dx, dy（px）, 绿点, 深色底]
 const APPS=[
  ['美化','Atelier','beautify',.22,.15,40,18,0,0],
  ['设置','System','settings',.42,.53,-150,-58,0,0],
  ['钱包','Wallet','wallet',.135,.76,16,14,1,0],
  ['表情包','Stickers','stickers',.80,.30,-30,-62,0,0],
  ['相册','Album','album',.90,.58,-74,26,0,1],
  ['世界书','Codex','worldbook',.68,.86,-38,10,0,1]
 ]
 const ARW='<svg viewBox="0 0 10 10" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 8L8 2M3.5 2H8V6.5"/></svg>'
 pane.innerHTML=`<section class="oc-page" aria-label="第三页">
  <div class="oc-head"><i>Oculus —</i><small>EYE · TEAR · WHALE · SWALLOW<br><b>●</b> LAYER 03</small></div>
  <div class="oc-scene"><div class="oc-rig">
   <div class="oc-art" role="img" aria-label="眼睛里游出鲸尾，尾巴散成燕子"></div>
   <div class="oc-sheen"></div><div class="oc-glint"></div><div class="oc-tear"></div>
  </div></div>
  <canvas class="oc-birds"></canvas><svg class="oc-wire"></svg>
  ${APPS.map(([n,en,id,x,y,dx,dy,g,dk],k)=>`<i class="oc-pin${g?' g':''}" data-k="${k}"></i><button type="button" class="oc-app${dk?' dark':''}" data-k="${k}" style="animation-delay:${.3+k*.08}s"><em>0${k+1}</em><div><span>${n} ${ARW}</span><small>${en}</small></div></button>`).join('')}
    <div class="oc-toast"></div>
 </section>`
 const $=s=>pane.querySelector(s)
 const page=$('.oc-page'),scene=$('.oc-scene'),rig=$('.oc-rig'),glint=$('.oc-glint'),tear=$('.oc-tear'),cv=$('.oc-birds'),wire=$('.oc-wire'),toast=$('.oc-toast')
 const pins=[...pane.querySelectorAll('.oc-pin')],btns=[...pane.querySelectorAll('.oc-app')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const night=()=>vp.classList.contains('night-mode')
 let W=0,H=0,S={x:0,y:0,s:1},active=false,raf=0,last=0,dpr=1
 const ctx=cv.getContext('2d')

 function layout(){
  const r=page.getBoundingClientRect(),sr=scene.getBoundingClientRect()
  W=r.width;H=r.height;if(!W)return
  S={x:sr.left-r.left,y:sr.top-r.top,s:sr.width}
  dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr
  wire.setAttribute('viewBox',`0 0 ${W} ${H}`)
  let d=''
  APPS.forEach(([, , ,x,y,dx,dy],k)=>{
   const ax=S.x+x*S.s,ay=S.y+y*S.s
   pins[k].style.left=ax+'px';pins[k].style.top=ay+'px'
   const b=btns[k],bw=b.offsetWidth||86,bh=b.offsetHeight||34
   let bx=Math.max(10,Math.min(W-bw-10,ax+dx)),by=Math.max(S.y-30,ay+dy)
   b.style.left=bx+'px';b.style.top=by+'px'
   const cx=Math.max(bx+10,Math.min(bx+bw-10,ax)),cy=ay<by?by:by+bh
   if(Math.hypot(cx-ax,cy-ay)>12)d+=`M${ax} ${ay}Q${ax} ${(ay+cy)/2} ${cx} ${cy}`
  })
  wire.innerHTML=`<path d="${d}"/>`
 }

 /* ---------- 燕子：从鲸尾散出，往右上飞走；手指靠近会散开 ---------- */
 const birds=[];const MAX=26
 function spawn(init){
  const ox=S.x+.9*S.s,oy=S.y+.47*S.s
  const b={x:ox+(Math.random()-.5)*30,y:oy+(Math.random()-.5)*30,vx:.25+Math.random()*.6,vy:-(.25+Math.random()*.55),
   s:2.2+Math.random()*2.4,ph:Math.random()*6.28,f:.16+Math.random()*.08,life:0}
  if(init){const t=Math.random()*260;b.x+=b.vx*t-Math.random()*160;b.y+=b.vy*t;b.life=t}
  birds.push(b)
 }
 let touch=null
 function drawBirds(dt){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
  ctx.strokeStyle=night()?'#d9dbd8':'#2a2c2b';ctx.lineCap='round';ctx.lineJoin='round'
  while(birds.length<MAX&&Math.random()<.06)spawn(false)
  for(let i=birds.length-1;i>=0;i--){const b=birds[i]
   if(touch){const dx=b.x-touch.x,dy=b.y-touch.y,d=Math.hypot(dx,dy);if(d<90&&d>0){const k=(90-d)/90*.35;b.vx+=dx/d*k;b.vy+=dy/d*k}}
   b.vy+=Math.sin(b.life*.03+b.ph)*.004
   const sp=Math.hypot(b.vx,b.vy);if(sp>2.4){b.vx*=.96;b.vy*=.96}
   if(sp<.6){b.vx*=1.02;b.vy*=1.02}
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.life+=dt;b.ph+=b.f*dt
   if(b.x>W+20||b.y<-20||b.x<-20||b.y>H+20){birds.splice(i,1);continue}
   const a=Math.atan2(b.vy,b.vx),w=Math.sin(b.ph)*.55+.35,s=b.s
   const fade=Math.min(1,b.life/40)*Math.max(.25,1-(S.y+S.s*.47-b.y)/(H*.9))
   ctx.globalAlpha=.85*fade;ctx.lineWidth=Math.max(.7,s*.32)
   ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a)
   ctx.beginPath();ctx.moveTo(-s*.9,-s*(1.1*w+.2));ctx.quadraticCurveTo(-s*.2,-s*.25,0,0);ctx.quadraticCurveTo(-s*.2,s*.25,-s*.9,s*(1.1*w+.2))
   ctx.moveTo(0,0);ctx.lineTo(-s*1.4,0);ctx.stroke();ctx.restore()
  }
  ctx.globalAlpha=1
 }

 /* ---------- 倾斜 + 高光 ---------- */
 let tx=0,ty=0,gx=0,gy=0
 function onMove(x,y){
  const r=page.getBoundingClientRect();touch={x:x-r.left,y:y-r.top}
  const sr=scene.getBoundingClientRect()
  const nx=(x-sr.left)/sr.width-.5,ny=(y-sr.top)/sr.height-.5
  tx=Math.max(-1,Math.min(1,nx*2));ty=Math.max(-1,Math.min(1,ny*2))
  rig.style.transform=`rotateY(${tx*5}deg) rotateX(${-ty*5}deg)`
  glint.style.transform=`translate(${tx*40}%,${ty*40}%)`
 }
 function onEnd(){touch=null;rig.style.transform='';glint.style.transform=''}
 page.addEventListener('touchmove',e=>{const t=e.touches[0];onMove(t.clientX,t.clientY)},{passive:true})
 page.addEventListener('touchstart',e=>{const t=e.touches[0];onMove(t.clientX,t.clientY)},{passive:true})
 page.addEventListener('touchend',onEnd,{passive:true})
 page.addEventListener('mousemove',e=>onMove(e.clientX,e.clientY))
 page.addEventListener('mouseleave',onEnd)

 /* ---------- 点瞳孔：落一滴泪，下方荡开涟漪 ---------- */
 let crying=false
 function cry(){
  if(crying)return;crying=true
  tear.classList.remove('go');void tear.offsetWidth;tear.classList.add('go')
  setTimeout(()=>{
   const r=tear.getBoundingClientRect(),pr=page.getBoundingClientRect()
   for(let k=0;k<2;k++){const o=document.createElement('i');o.className='oc-ring';o.style.left=(r.left-pr.left+r.width/2)+'px';o.style.top=(r.top-pr.top+r.height)+'px';o.style.animationDelay=k*.25+'s';page.appendChild(o);setTimeout(()=>o.remove(),2200)}
   btns[2].classList.add('hot');setTimeout(()=>btns[2].classList.remove('hot'),900)
  },1800)
  setTimeout(()=>crying=false,2500)
 }
 scene.addEventListener('click',e=>{
  const sr=scene.getBoundingClientRect(),x=(e.clientX-sr.left)/sr.width,y=(e.clientY-sr.top)/sr.height
  if(Math.hypot(x-.42,y-.53)<.14)cry()
  else{const pr=page.getBoundingClientRect();for(let k=0;k<6;k++)spawn(false);birds.slice(-6).forEach(b=>{b.x=e.clientX-pr.left;b.y=e.clientY-pr.top;b.vx=(Math.random()-.3)*2;b.vy=-(Math.random()*1.6+.4)})}
 })

 /* ---------- 打开应用 ---------- */
 let tt=0
 function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),1600)}
 btns.forEach((b,k)=>b.addEventListener('click',e=>{
  e.stopPropagation();const id=APPS[k][2]
  b.classList.add('hot');setTimeout(()=>b.classList.remove('hot'),400)
  if(['beautify','settings','worldbook'].includes(id))setTimeout(()=>actions.launch(id),260)
  else say(APPS[k][0]+'还在做，下个版本上线')
 }))

 /* ---------- 循环 ---------- */
 function frame(t){
  raf=0;if(!active)return
  if(vp.querySelector('#moduleApp.open,.beautify-app.open,.ios-settings-app.open,.app-sheet.open')){last=0;raf=requestAnimationFrame(frame);return}
  const dt=last?Math.min(3,(t-last)/16.7):1;last=t
  drawBirds(dt)
  raf=requestAnimationFrame(frame)
 }
 let idle=0
 function setActive(on){
  active=on
  if(on){layout();if(!birds.length)for(let i=0;i<14;i++)spawn(true);if(!raf&&!reduced.matches)raf=requestAnimationFrame(frame)
   clearInterval(idle);idle=setInterval(()=>{if(active&&!touch)cry()},14000)}
  else{clearInterval(idle);if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 }
 addEventListener('resize',()=>active&&layout())
 requestAnimationFrame(layout)
 return{active:setActive,layout}
}
