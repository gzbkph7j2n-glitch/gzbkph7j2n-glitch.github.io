/* 郁闭层 · 第二页：点阵羽翼。单一主体，二维画布绘制，触摸排斥、回弹、轻点涟漪。 */
window.mountCanopy=function(pane,vp,actions){
 const items=[
   ['Letters','消息','chat'],['Phone','查手机','peek'],['Album','相册','peek','[data-pt="photos"]'],
   ['Diary','日记','archive'],['Forum','论坛','forum'],['Curio','商城','shop'],['Apps','应用','apps']
 ]
 pane.innerHTML=`<section class="can-page" aria-label="郁闭层 · 羽翼">
 <div class="can-header">
  <div class="can-title">Canopy<small>STRATUM CLAUSUM</small></div>
  <div class="can-actions"><button type="button" class="can-back" aria-label="返回第一页"><svg viewBox="0 0 24 24"><path d="M20 12H3m7-7-7 7 7 7"/></svg></button>
  <button type="button" class="can-theme" aria-label="切换昼夜"><svg class="night" viewBox="0 0 24 24"><path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/><path d="M17 3v6m-3-3h6"/></svg>
  <svg class="day" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/></svg></button></div>
 </div>
 <div class="can-scene">
 <div class="can-tree" role="img" aria-label="点阵羽翼。触摸拨开光点，松开回弹"><canvas></canvas></div><div class="can-swipe"></div>
 ${items.map(([n,l])=>`<button type="button" class="can-link" aria-label="${l}"><i></i><strong>${n}</strong><small>${l}</small></button>`).join('')}
 </div>
 </section>`
 const $=s=>pane.querySelector(s)
 const canvas=$('canvas'),tree=$('.can-tree'),scene=$('.can-scene'),ctx=canvas.getContext('2d')
 const links=[...pane.querySelectorAll('.can-link')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const night=()=>vp.classList.contains('night-mode')
 let W=0,H=0,dpr=1,N=0,HX,HY,OX,OY,VX,VY,RS,TN,PH,active=false,raf=0,last=0,time=0,enter=1,opening=false
 let s5=1.5,touch=null,ripples=[],targets=[]

 /* ---- 羽翼密度图：在离屏画布上画羽毛，再按方格采样成点 ---- */
 function feather(g,bx,by,ang,len,wid,bend,val,shade){
   const P=[],Q=[],S=24
   for(let k=0;k<=S;k++){
     const t=k/S,a=ang+bend*t*t,px=bx+Math.cos(ang)*len*t*.35+Math.cos(a)*len*t*.65,py=by+Math.sin(ang)*len*t*.35+Math.sin(a)*len*t*.65
     const hw=wid*Math.sin(Math.min(1,t*2.4)*Math.PI/2)*Math.sqrt(Math.max(0,1-Math.pow(t,6)))
     const nx=-Math.sin(a),ny=Math.cos(a)
     P.push([px+nx*hw,py+ny*hw]);Q.push([px-nx*hw*.82,py-ny*hw*.82])
   }
   const path=()=>{g.beginPath();g.moveTo(P[0][0],P[0][1]);P.forEach(p=>g.lineTo(p[0],p[1]));for(let k=Q.length-1;k>=0;k--)g.lineTo(Q[k][0],Q[k][1]);g.closePath()}
   path();g.lineWidth=shade;g.strokeStyle='#000';g.stroke()
   path();const gr=g.createLinearGradient(bx,by,bx+Math.cos(ang)*len,by+Math.sin(ang)*len)
   gr.addColorStop(0,`rgba(255,255,255,${val*.55})`);gr.addColorStop(.55,`rgba(255,255,255,${val})`);gr.addColorStop(1,`rgba(255,255,255,${val*.92})`)
   g.fillStyle=gr;g.fill()
   // 羽轴
   g.beginPath();for(let k=0;k<=S*.9;k++){const t=k/S,a=ang+bend*t*t;g.lineTo(bx+Math.cos(ang)*len*t*.35+Math.cos(a)*len*t*.65,by+Math.sin(ang)*len*t*.35+Math.sin(a)*len*t*.65)}
   g.lineWidth=Math.max(1,wid*.12);g.strokeStyle=`rgba(0,0,0,.32)`;g.stroke()
 }
 function buildWing(){
   const o=document.createElement('canvas');o.width=W;o.height=H
   const g=o.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);g.lineJoin='round'
   const u=Math.min(W*.94,H*.66),R0=[-W*.16,H*.47]
   const rows=[ // [数量, 角度起, 角度止, 长度起, 长度止, 根部外移, 宽, 亮度, 弯]
     [16,-.62,1.30,1.18,.66,.00,.044,1,-.24],
     [14,-.58,1.34,.76,.44,.10,.052,.86,-.18],
     [12,-.54,1.38,.46,.28,.17,.056,.72,-.12],
     [11,-.50,1.42,.26,.16,.22,.05,.58,-.08]
   ]
   rows.forEach(([n,a0,a1,l0,l1,off,w,v,bend],r)=>{
     for(let i=n-1;i>=0;i--){
       const t=i/(n-1),a=a0+(a1-a0)*t,len=u*(l0+(l1-l0)*Math.pow(t,.7))
       const bx=R0[0]+Math.cos(a)*u*off,by=R0[1]+Math.sin(a)*u*off
       feather(g,bx,by,a,len,u*w*(1-.25*t),bend,v*(.9+.1*Math.sin(i*2.3+r)),u*.010)
     }
   })
   const img=g.getImageData(0,0,W,H).data
   let lit=0;for(let i=0;i<img.length;i+=64)lit+=img[i]>26;lit*=16
   let s=Math.max(3.4,Math.sqrt(lit/3800))
   const pts=[]
   for(let y=s/2;y<H;y+=s)for(let x=s/2;x<W;x+=s){
     let sum=0,c=0
     for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=Math.round(x+dx*s*.3),yy=Math.round(y+dy*s*.3);if(xx<0||yy<0||xx>=W||yy>=H)continue;sum+=img[(yy*W+xx)*4];c++}
     const v=c?sum/c/255:0
     if(v>.1)pts.push([x,y,v])
   }
   N=pts.length;HX=new Float32Array(N);HY=new Float32Array(N);OX=new Float32Array(N);OY=new Float32Array(N);VX=new Float32Array(N);VY=new Float32Array(N);RS=new Float32Array(N);TN=new Uint8Array(N);PH=new Float32Array(N)
   pts.forEach(([x,y,v],i)=>{
     HX[i]=x;HY[i]=y;RS[i]=s*.5*(.22+.78*Math.pow(v,1.1));PH[i]=Math.random()*6.283
     const h=Math.sin(x*12.9898+y*78.233)*43758.5453%1
     TN[i]=Math.abs(h)<.07?1:0
   })
   s5=s*.3;layoutLinks(s)
   scatter()
 }
 /* ---- 菜单沿羽翼外缘的弧线排列，引线指向羽翼 ---- */
 function layoutLinks(s){
   const n=links.length,top=H*.04,bot=H*.95
   targets=[]
   links.forEach((el,k)=>{
     const t=k/(n-1),y=top+(bot-top)*t,x=W*(.62-.26*Math.pow(t,1.15))
     el.style.left=x+'px';el.style.top=y+'px'
     const ly=y-22+44*.38,gap=Math.min(W*.025,10)
     let m=-1e9;for(let i=0;i<N;i++)if(Math.abs(HY[i]-ly)<s*1.2&&HX[i]<x-gap-26&&HX[i]>m&&RS[i]>s*.25)m=HX[i]
     const stem=m<0?24:Math.max(18,x-gap-Math.max(10,m-s*1.5))
     el.style.setProperty('--stem',stem+'px')
     targets.push([x-gap-stem,ly])
     // 文字下方的光点让位，保证可读
     const hw=((el.offsetWidth||90)+20)/2,cx=x+hw-8
     for(let i=0;i<N;i++){const dx=(HX[i]-cx)/(hw+18),dy=(HY[i]-y)/40,d=Math.sqrt(dx*dx+dy*dy);if(d<1.15){const q=Math.max(0,Math.min(1,(d-.62)/.53));RS[i]*=q*q*(3-2*q)}}
   })
 }
 function scatter(){
   if(reduced.matches){OX.fill(0);OY.fill(0);VX.fill(0);VY.fill(0);enter=1;return}
   for(let i=0;i<N;i++){const a=Math.random()*6.283,d=40+Math.random()*160;OX[i]=Math.cos(a)*d;OY[i]=Math.sin(a)*d;VX[i]=VY[i]=0}
   enter=0
 }
 function size(){
   const r=tree.getBoundingClientRect();if(!r.width||!r.height)return
   const w=Math.round(r.width),h=Math.round(r.height)
   dpr=Math.min(devicePixelRatio||1,2)
   if(w===W&&h===H&&canvas.width===Math.round(w*dpr))return
   W=w;H=h;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);buildWing();wake()
 }
 new ResizeObserver(size).observe(tree)

 function ripple(x,y,power){ripples.push({x,y,t:0,p:power});wake()}
 function point(e){const r=tree.getBoundingClientRect();return [(e.clientX-r.left),(e.clientY-r.top)]}
 let downAt=null
 tree.onpointerdown=e=>{
   if(!e.isPrimary||opening)return
   tree.setPointerCapture(e.pointerId);touch=point(e);downAt=[...touch,performance.now()];wake()
 }
 tree.onpointermove=e=>{if(touch&&e.isPrimary)touch=point(e)}
 tree.onlostpointercapture=tree.onpointercancel=tree.onpointerup=e=>{
   if(!touch)return
   if(e.type==='pointerup'&&downAt&&Math.hypot(touch[0]-downAt[0],touch[1]-downAt[1])<8&&performance.now()-downAt[2]<400)ripple(touch[0],touch[1],.7)
   touch=null;downAt=null;wake()
 }
 let blockUntil=0,start
 pane.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]})
 pane.addEventListener('pointerup',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>11)blockUntil=performance.now()+270;start=null})
 pane.addEventListener('click',e=>{if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopPropagation()}},true)
 links.forEach((b,i)=>b.onclick=()=>{
   if(!active||opening)return
   const [,,id,sub]=items[i]
   opening=true;b.classList.add('chosen')
   if(targets[i])ripple(targets[i][0],targets[i][1],1)
   setTimeout(()=>{
     if(active)actions.launch(id,sub)
     b.classList.remove('chosen');opening=false
   },reduced.matches?0:420)
 })
 $('.can-theme').onclick=()=>{actions.theme();wake()}

 function wake(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
 function frame(now){
   raf=0
   if(!active||document.hidden||!N)return
   if(vp.querySelector('#moduleApp.open,.beautify-app.open,.ios-settings-app.open,.app-sheet.open,#ccsShell.on')||!vp.classList.contains('sc-on-desk')){last=0;return}
   const dt=last?Math.min(.05,(now-last)*.001):.016;last=now
   const still=reduced.matches
   time+=dt;if(enter<1)enter=Math.min(1,enter+dt/.9)
   const k=enter<1?40+80*enter:120,damp=Math.exp(-dt*(enter<1?7:11))
   const flap=still?0:Math.sin(time*.55)*.012,cf=Math.cos(flap),sf=Math.sin(flap),rx=-W*.16,ry=H*.47
   for(const r of ripples)r.t+=dt
   ripples=ripples.filter(r=>r.t<1.3)
   const R=Math.min(W,H)*.17,R2=R*R,day=!night()
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
   const base=day?'29,43,34':'226,236,226',acc=day?'47,98,51':'169,209,178'
   const paths=[new Path2D(),new Path2D(),new Path2D(),new Path2D()]
   for(let i=0;i<N;i++){
     const hx=rx+(HX[i]-rx)*cf-(HY[i]-ry)*sf,hy=ry+(HX[i]-rx)*sf+(HY[i]-ry)*cf
     let ax=-OX[i]*k,ay=-OY[i]*k,boost=0
     if(touch){
       const dx=hx+OX[i]-touch[0],dy=hy+OY[i]-touch[1],d2=dx*dx+dy*dy
       if(d2<R2&&d2>.01){const d=Math.sqrt(d2),f=(1-d/R);ax+=dx/d*f*f*5200;ay+=dy/d*f*f*5200;boost+=f*.5}
     }
     for(const r of ripples){
       const rad=r.t*Math.max(W,H)*.95,dx=hx-r.x,dy=hy-r.y,d=Math.sqrt(dx*dx+dy*dy)+.01,band=Math.abs(d-rad)
       if(band<26){const f=(1-band/26)*(1-r.t/1.3)*r.p;ax+=dx/d*f*2600;ay+=dy/d*f*2600;boost+=f*.9}
     }
     VX[i]=(VX[i]+ax*dt)*damp;VY[i]=(VY[i]+ay*dt)*damp;OX[i]+=VX[i]*dt;OY[i]+=VY[i]*dt
     const breath=still?1:1+.16*Math.sin(time*1.25-(HX[i]*.011+HY[i]*.007)*3+PH[i]*.15)
     const r=RS[i]*breath*(1+boost*.6)
     const x=hx+OX[i],y=hy+OY[i]
     const sel=(TN[i]||boost>.25?2:0)+(RS[i]>s5?0:1)
     paths[sel].moveTo(x+r,y);paths[sel].arc(x,y,r,0,6.2832)
   }
   const al=enter<1?enter:1
   ctx.fillStyle=`rgba(${base},${.92*al})`;ctx.fill(paths[0])
   ctx.fillStyle=`rgba(${base},${.5*al})`;ctx.fill(paths[1])
   ctx.fillStyle=`rgba(${acc},${.95*al})`;ctx.fill(paths[2])
   ctx.fillStyle=`rgba(${acc},${.6*al})`;ctx.fill(paths[3])
   if(!still||enter<1||ripples.length||touch)wake()
 }
 document.addEventListener('visibilitychange',wake)
 new MutationObserver(wake).observe(vp,{attributes:true,attributeFilter:['class']})
 const observe=new MutationObserver(wake)
 vp.querySelectorAll('#moduleApp,.beautify-app,.ios-settings-app,.app-sheet,#ccsShell').forEach(el=>observe.observe(el,{attributes:true,attributeFilter:['class','hidden']}))
 return {active(on){
   active=on;last=0;touch=null;ripples=[]
   if(on){size();scatter();wake()
     if(!reduced.matches)links.forEach((b,i)=>{b.getAnimations().forEach(a=>a.cancel());b.animate([{opacity:0,transform:'translateX(-14px)',filter:'blur(3px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:520,delay:120+i*55,easing:'cubic-bezier(.2,.74,.26,1)',fill:'backwards'})})
   }else{cancelAnimationFrame(raf);raf=0}
 }}
}
