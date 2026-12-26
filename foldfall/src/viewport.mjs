// The game has one landscape coordinate space even when iOS keeps the page upright.
export function measure(width,height){
 const w=Math.round(width), h=Math.round(height)
 if(!(w>0&&h>0))return null
 return {width:Math.max(w,h),height:Math.min(w,h),turned:h>w}
}

export function watchViewport(root,onChange){
 let current,check
 const vv=window.visualViewport
 function sync(){
  const width=window.innerWidth||document.documentElement.clientWidth
  const height=window.innerHeight||document.documentElement.clientHeight
  // During system rotation the visual viewport can briefly report the previous axes.
  const visual=vv&&vv.width>0&&vv.height>0&&Math.abs(vv.width-width)<2&&Math.abs(vv.scale-1)<.01
  const next=measure(width,visual?Math.min(height,vv.height):height)
  if(!next||current&&next.width===current.width&&next.height===current.height&&next.turned===current.turned)return
  const resized=!current||next.width!==current.width||next.height!==current.height
  current=next
  root.style.setProperty('--stage-width',next.width+'px')
  root.style.setProperty('--stage-height',next.height+'px')
  root.classList.toggle('turned',next.turned)
  onChange(resized)
 }
 function schedule(){
  sync()
  clearTimeout(check)
  check=setTimeout(sync,350)
 }
 for(const event of ['resize','orientationchange','pageshow','focus'])window.addEventListener(event,schedule)
 vv?.addEventListener('resize',schedule)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()})
 if(window.ResizeObserver)new ResizeObserver(schedule).observe(document.documentElement)
 sync()
 return {
  turned:()=>!!current?.turned,
  point:e=>current?.turned?[e.clientY,current.height-e.clientX]:[e.clientX,e.clientY]
 }
}

