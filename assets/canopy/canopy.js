/* 郁闭层 · 第二页。工具和相册直接复用桌面现有路由。 */
window.mountCanopy=function(pane,vp,actions){
 const groups=[
   ['Us',[
     ['Letters','消息','chat'],['Phone','查手机','peek'],['Album','相册','peek','[data-pt="photos"]'],
     ['Diary','日记','archive'],['Forum','论坛','forum']
   ]],
   ['Life',[
     ['Fortune','今日签','apps','[data-tool="fortune"]'],['Tasks','待办','apps','[data-tool="todo"]'],
     ['Focus','专注','apps','[data-tool="focus"]'],['Ledger','记账','apps','[data-tool="ledger"]'],['Curio','商城','shop']
   ]],
   ['More',[
     ['Apps','应用','apps'],['Worlds','世界书','worldbook'],['Profiles','档案','archive'],
     ['Atelier','美化','beautify'],['Settings','设置','settings']
   ]]
 ]
 const anchors=[[259,222,28],[225,301,27],[197,382,27],[162,461,49],[127,537,32]]
 const star='<svg viewBox="0 0 70 12" aria-hidden="true"><path fill="currentColor" d="M35 0Q35 6 40 6Q35 6 35 12Q35 6 30 6Q35 6 35 0"/><path d="M0 6H25M45 6H70" stroke="currentColor" stroke-width=".6"/></svg>'
 pane.innerHTML=`<section class="can-page" aria-label="郁闭层 · 树冠">
 <div class="can-header">
  <div class="can-title">Canopy<small>STRATUM CLAUSUM</small></div>
  <div class="can-actions"><button type="button" class="can-back" aria-label="返回第一页"><svg viewBox="0 0 24 24"><path d="M20 12H3m7-7-7 7 7 7"/></svg></button>
  <button type="button" class="can-theme" aria-label="切换昼夜"><svg class="night" viewBox="0 0 24 24"><path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/><path d="M17 3v6m-3-3h6"/></svg>
  <svg class="day" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/></svg></button></div>
 </div>
 <div class="can-scene">
 <svg class="can-orbit" viewBox="0 0 390 600" preserveAspectRatio="none" aria-hidden="true">
 <g fill="none" stroke="currentColor" stroke-width=".62">
 <path d="M-10 357A295 295 0 0 1 328 94" stroke-dasharray="1 5"/>
 <path d="M111 566Q278 302 275 171" stroke-dasharray="1 5" opacity=".45"/>
 </g></svg>
 <div class="can-tree" role="img" aria-label="白花树。拖动旋转，轻触落花"><div class="can-fallback"></div><canvas></canvas></div>
 ${anchors.map(([x,y,l])=>`<button type="button" class="can-link" style="left:${x/3.9}%;top:${y/6}%;--stem:${l/3.9}cqw"><i></i><strong></strong><small></small></button>`).join('')}
 </div>
 <nav class="can-tabs" aria-label="应用分组">${groups.map(([name])=>`<button type="button">${name}${star}</button>`).join('')}</nav>
 <span class="can-folio">FOLIO &nbsp; II</span><span class="can-status"></span>
 </section>`
 const $=sel=>pane.querySelector(sel)
 const canvas=$('canvas'),tree=$('.can-tree'),fallback=$('.can-fallback')
 const links=[...pane.querySelectorAll('.can-link')],tabs=[...pane.querySelectorAll('.can-tabs button')]
 let group=0,active=false,mesh,draw,raf=0,last=0,angle=0,tilt=0,aim=0,tip=0,time=0,mode=0,enter=0,burst=2,heat=0,zoom=0,opening=false,drag=null,focus=[140,230]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const night=()=>+vp.classList.contains('night-mode')
 let dusk=night(),prevNight=dusk
 const cap=(v,l,h)=>Math.max(l,Math.min(h,v))
 function updateLabels(animate){
   tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
   $('.can-status').textContent='0'+(group+1)+' / 03'
   links.forEach((b,i)=>{
     const [name,label,id]=groups[group][1][i]
     b.dataset.app=id
     b.querySelector('strong').textContent=name
     b.querySelector('small').textContent=label
     b.setAttribute('aria-label',label)
     if(!animate||reduced.matches)return
     b.getAnimations().forEach(a=>a.cancel())
     b.animate([{opacity:0,transform:'translateX(-18px)',filter:'blur(4px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:540,delay:85+i*66,easing:'cubic-bezier(.2,.74,.26,1)',fill:'backwards'})
   })
 }
 function change(i){
   if(opening)return
   group=i;burst=0;aim=0;tip=0;updateLabels(true);wake()
 }
 updateLabels(false)
 tabs.forEach((b,i)=>b.onclick=()=>change(i))
 $('.can-theme').onclick=()=>{actions.theme();burst=0;wake()}
 new MutationObserver(()=>{if(night()!==prevNight){prevNight=night();wake()}}).observe(vp,{attributes:true,attributeFilter:['class']})
 links.forEach((b,i)=>b.onclick=()=>{
   if(!active||opening||performance.now()<blockUntil)return
   const [,,id,sub]=groups[group][1][i]
   focus=[anchors[i][0]-anchors[i][2]-20,anchors[i][1]];heat=1;opening=true
   b.classList.add('chosen');wake()
   setTimeout(()=>{
     if(active)actions.launch(id,sub)
     b.classList.remove('chosen');opening=false;zoom=0
   },reduced.matches?0:355)
 })
 let blockUntil=0,start
 pane.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]})
 pane.addEventListener('pointerup',e=>{
   if(!start)return
   let dx=e.clientX-start[0],dy=e.clientY-start[1]
   if(Math.hypot(dx,dy)>11)blockUntil=performance.now()+270
   if(e.target.closest('.can-tabs')&&Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy))change((group+(dx<0?1:2))%3)
   start=null
 })
 pane.addEventListener('click',e=>{if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopPropagation()}},true)
 function point(e){
   const rect=tree.getBoundingClientRect()
   return [(e.clientX-rect.left)*390/rect.width,(e.clientY-rect.top)*600/rect.height]
 }
 tree.onpointerdown=e=>{
   if(!e.isPrimary||opening)return
   tree.setPointerCapture(e.pointerId);focus=point(e);drag=[...focus,angle,tilt];heat=1;wake()
 }
 tree.onpointermove=e=>{
   if(!drag||!e.isPrimary)return
   focus=point(e)
   aim=cap(drag[2]+(focus[0]-drag[0])*.006,-.75,.75)
   tip=cap(drag[3]+(focus[1]-drag[1])*.0023,-.24,.24)
   heat=.95
 }
 tree.onlostpointercapture=tree.onpointercancel=tree.onpointerup=e=>{
   if(!drag)return
   if(e.type==='pointerup')burst=0
   drag=null;aim=tip=0;wake()
 }
 function size(){
   const r=tree.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2,1330/(r.height||1))
   if(!r.width||!r.height)return
   const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr)
   if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;wake()}
 }
 new ResizeObserver(size).observe(tree)
 function wake(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
 function frame(now){
   raf=0
   if(!active||document.hidden)return
   if(vp.querySelector('#moduleApp.open,.beautify-app.open,.ios-settings-app.open,.app-sheet.open,#ccsShell.on')||!vp.classList.contains('sc-on-desk')){
     last=0;return
   }
   const still=reduced.matches,dt=last?Math.min(.085,(now-last)*.001):.016
   if(!still&&dt<(drag||opening||enter<1||burst<1.5?1/64:1/32)){wake();return}
   last=now
   time+=dt;enter=Math.min(1,enter+dt*.79);burst+=dt*.69
   const ease=k=>1-Math.exp(-dt*k)
   mode+=([0,.88,-.41][group]-mode)*ease(4.1)
   angle+=(aim-angle)*ease(drag?16:4);tilt+=(tip-tilt)*ease(drag?16:4)
   dusk+=(night()-dusk)*ease(6)
   if(!drag)heat*=Math.exp(-dt*3.2)
   if(opening)zoom=Math.min(1,zoom+dt*3.1)
   const pulse=burst>=1?0:Math.sin(burst*6.283)*Math.pow(1-burst,1.38)*1.85
   if(draw)draw(still?[0,0,0,1]:[time,angle,tilt,enter],still?[0,0,night(),2]:[mode,pulse,dusk,burst],still?[0,0,0,0]:[...focus,heat,zoom])
   else if(!still)fallback.style.transform='perspective(700px) rotateY('+angle*29+'deg) rotateZ('+(pulse*2+Math.sin(time)*.5)+'deg)'
   if(!still)wake()
 }
 function startRenderer(m){
   mesh=m
   try{
     draw=canopyRenderer(canvas,m)
     if(draw){size();tree.classList.add('ready');wake()}
   }catch(err){console.warn('Canopy fallback',err)}
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;tree.classList.remove('ready')})
 canvas.addEventListener('webglcontextrestored',()=>startRenderer(mesh))
 function localBuild(){
   if(window.buildCanopy){startRenderer(buildCanopy());return}
   const s=document.createElement('script');s.src='assets/canopy/botany.js';s.onload=()=>startRenderer(buildCanopy());document.head.append(s)
 }
 function prepare(){
   if(location.protocol==='file:'||!window.Worker){localBuild();return}
   try{
     const worker=new Worker('assets/canopy/worker.js')
     worker.onmessage=e=>startRenderer(e.data)
     worker.onerror=()=>{worker.terminate();localBuild()}
   }catch(e){localBuild()}
 }
 if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:1100});else setTimeout(prepare,550)
 document.addEventListener('visibilitychange',wake)
 reduced.addEventListener?.('change',wake)
 new MutationObserver(wake).observe(vp,{attributes:true,attributeFilter:['class']})
 const observe=new MutationObserver(wake)
 document.addEventListener('DOMContentLoaded',()=>{const chat=vp.querySelector('#ccsShell');if(chat)observe.observe(chat,{attributes:true,attributeFilter:['class','hidden']})})
 vp.querySelectorAll('#moduleApp,.beautify-app,.ios-settings-app,.app-sheet').forEach(el=>observe.observe(el,{attributes:true,attributeFilter:['class']}))
 return {active(on){
   active=on;last=0;enter=0;angle=tilt=aim=tip=0;drag=null
   if(on){size();updateLabels(true);wake()}
   else{cancelAnimationFrame(raf);raf=0}
 }}
}
