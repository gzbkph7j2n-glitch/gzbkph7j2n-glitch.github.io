/* 美化 / 设置：放进虹膜抬头，高光跟手指，换预设时落一滴泪 */
(function(){
 const IRIS='<div class="rm-iris"></div><div class="rm-orbit"><i></i></div>'
 function heroSettings(){
  const c=document.getElementById('iosSettingsContent');if(!c)return
  const t=c.querySelector('.ios-large-title');if(!t||c.querySelector('.rm-hero'))return
  const h=document.createElement('div');h.className='rm-hero'
  h.innerHTML=`<div style="position:relative">${IRIS}</div><div><h1>Systema<b>设置</b></h1><small>API · DATA · ACCOUNT<br><em>●</em> 郁闭层小手机</small></div>`
  t.before(h)
 }
 function follow(root,el){
  if(!root||!el)return
  const mv=(x,y)=>{const r=el.getBoundingClientRect();if(!r.width)return
   const gx=Math.max(18,Math.min(70,((x-r.left)/r.width)*100)),gy=Math.max(18,Math.min(70,((y-r.top)/r.height)*100))
   el.style.setProperty('--gx',gx+'%');el.style.setProperty('--gy',gy+'%')}
  root.addEventListener('touchmove',e=>{const t=e.touches[0];mv(t.clientX,t.clientY)},{passive:true})
  root.addEventListener('mousemove',e=>mv(e.clientX,e.clientY))
 }
 function boot(){
  const sc=document.getElementById('iosSettingsContent')
  if(sc){heroSettings();new MutationObserver(heroSettings).observe(sc,{childList:true})
   const app=document.getElementById('iosSettingsApp');app.addEventListener('touchmove',e=>{const i=app.querySelector('.rm-iris');if(i){const t=e.touches[0],r=i.getBoundingClientRect();i.style.setProperty('--gx',Math.max(18,Math.min(70,(t.clientX-r.left)/r.width*100))+'%');i.style.setProperty('--gy',Math.max(18,Math.min(70,(t.clientY-r.top)/r.height*100))+'%')}},{passive:true})}
  const box=document.getElementById('scaleArtBox')
  if(box&&!box.querySelector('.rm-eye')){
   const e=document.createElement('div');e.className='rm-eye';e.innerHTML=IRIS+'<div class="rm-line"></div><div class="rm-tear"></div>';box.appendChild(e)
   const iris=e.querySelector('.rm-iris'),line=e.querySelector('.rm-line'),tear=e.querySelector('.rm-tear')
   follow(document.getElementById('beautifyApp'),iris)
   const look=(side)=>{iris.style.setProperty('--gx',side<0?'24%':'62%');line.style.setProperty('--tilt',(side*7)+'deg')
    tear.classList.remove('go');void tear.offsetWidth;tear.classList.add('go')
    setTimeout(()=>{line.style.setProperty('--tilt','0deg')},1400)}
   document.getElementById('scaleLeftPan')?.addEventListener('click',()=>look(-1))
   document.getElementById('scaleRightPan')?.addEventListener('click',()=>look(1))
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()
})()
