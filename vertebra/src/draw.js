const field=$('field'),film=$('film'),ctx=film.getContext('2d'),atlas=document.createElement('canvas'),ac=atlas.getContext('2d',{willReadFrequently:true})
const inkLayer=document.createElement('canvas'),ig=inkLayer.getContext('2d')
const {sin,cos,hypot,PI,min,max,abs,exp,floor,round}=Math,bound=(n,l=0,h=1)=>max(l,min(n,h)),mix=(a,b,x)=>a+(b-a)*x,ease=x=>.5-.5*cos(bound(x)*PI)
let W=0,H=0,D=1,queued=false,ready=false,now=0,lastTime=0,fx=null
let zoom=0,targetZoom=0,focal=null,panX=0,panY=0,lensBox=null,drag=null,poses=[],blue,ink,base,shade
function resize(){
 W=field.clientWidth;H=field.clientHeight;D=min(3,devicePixelRatio||1,1600/H,1650/W)
 if(W&&H){film.width=round(W*D);film.height=round(H*D);inkLayer.width=film.width;inkLayer.height=film.height}
 const rr=field.getBoundingClientRect()
 for(const u of view){const rect=u.pin.getBoundingClientRect();u.edge=u.right?rect.left-rr.left:rect.right-rr.left;u.labY=H*u.pct-rect.height*.1}
 refreshFilm()
}
function unpack(){
 let im=new Image()
 im.onload=()=>{
  atlas.width=im.width;atlas.height=im.height;ac.drawImage(im,0,0)
  for(let k=0;k<10;k++){
   const a=ac.getImageData(0,k*272,3840,272),d=a.data
   for(let i=0;i<d.length;i+=4){let v=d[i];d[i+3]=v<4?0:min(255,round((v-3)*1.13));d[i]=d[i+1]=d[i+2]=255}
   ac.putImageData(a,0,k*272)
  }
  ready=true;refreshFilm()
 }
 im.onerror=()=>tip('骨骼图层载入失败，请重新打开文件')
 im.src="data:image/webp;base64,__ATLAS__"
}
function stroke(c,points,col,width=1,op=1){
 c.save();c.globalAlpha*=op;c.strokeStyle=col;c.lineWidth=width;c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore()
}
function circ(c,x,y,r,col,o=1,weight=0){
 c.save();c.globalAlpha*=o;c.beginPath();c.arc(x,y,r,0,PI*2);if(weight){c.lineWidth=weight;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}c.restore()
}
function letters(x,y,value,o=1,align='left',s=9){
 ctx.save();ctx.globalAlpha*=o;ctx.font=s+'px ui-monospace,monospace';ctx.textAlign=align;ctx.fillStyle=ink;ctx.fillText(value,x,y);ctx.restore()
}
function frameBox(x,y,w,col,o){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle=ctx.fillStyle=col;ctx.globalAlpha*=o;ctx.lineWidth=.65;ctx.strokeRect(-w/2,-w/2,w,w)
 for(let i of [-.5,.5])for(let j of [-.5,.5])ctx.fillRect(i*w-1.3,j*w-1.3,2.6,2.6)
 ctx.restore()
}
function grid(){
 ctx.save();ctx.translate(W/2,H*.5)
 const r=H*.37
 for(let f of [.65,.83,1])circ(ctx,0,0,r*f,ink,.15,.5)
 for(let i=0;i<120;i++){
  const a=PI*i/60,x=cos(a),y=sin(a),l=r+(i%5?3:7)
  stroke(ctx,[[x*r,y*r],[x*l,y*l]],ink,i%5?.4:.65,.23)
 }
 for(let i=0;i<9;i++){
  const a=i*2*PI/9,r1=r*.83
  circ(ctx,cos(a)*r1,sin(a)*r1,i%3?1:1.55,ink,.30)
 }
 for(let i=0;i<58;i++){
  const a=i*3.8832,r1=r*(.34+.8*(.5+.5*sin(i*9.16)))
  const px=cos(a)*r1,py=sin(a)*r1
  if(abs(py)<H*.47)circ(ctx,px,py,.42+.25*sin(i)+.15*cos(i),ink,.23+.1*cos(i))
 }
 ctx.restore()
}
function joints(){
 const s=H/642,dx=min(H*.061,W*.084),dy=H*.849/16,scale=min(H/642,W/383)
 function x(i){return W/2+dx*sin(i*.395-.08)+4*s*sin(i*.45)}
 function y(i){return H*.088+i*dy}
 const bones=[]
 for(let i=0;i<17;i++){
  const turn=-Math.atan2(x(i+.5)-x(i-.5),dy)+.026*sin(i*1.9)
  let yaw=.43*sin(.57*i+.5)+.13*sin(.45*i)
  const sx=scale*(.70+.425*sin(i*PI/16)+.055*cos(i*1.79)),sy=hypot(x(i+.5)-x(i-.5),dy)/34.1
  let idx=bound(28+yaw/.047,0,55.999)
  let l=.95+.17*cos(i*1.76),r=.96+.165*sin(i*1.55)
  const point=(a,b,z=0)=>{let u=(a*cos(yaw)+z*sin(yaw))*sx*(a>0?r:l),v=b*sy;return [x(i)+u*cos(turn)-v*sin(turn),y(i)+u*sin(turn)+v*cos(turn)]}
  bones.push({x:x(i),y:y(i),turn,yaw,sx,sy,idx,l,r,point,on:false,i})
 }
 for(const u of view){
  const P=bones[u.bone];P.on=enabled(u.e);const sign=u.right?1:-1
  const [xx,yy]=P.point(sign*22,-11,6)
  u.x=xx;u.y=yy;u.P=P
 }
 return bones
}
function bone(c,P,metal=false){
 let {x,y,turn,sx,sy,idx,l,r,i}=P
 c.save();c.translate(x,y);c.rotate(turn);c.scale(sx,sy)
 let lo=floor(idx),frac=idx-lo
 const sh=metal?1:P.on?1:night?.83:.735
 for(let k=0;k<=1;k++){
  let n=lo+k,alpha=(k?frac:1-frac)*sh
  if(alpha<.004)continue
  c.globalAlpha=alpha
  const xx=(n%6)*640,yy=floor(n/6)*272
  c.drawImage(atlas,xx,yy,320,272,-80*l,-47.5,80*l+.13,68)
  c.drawImage(atlas,xx+320,yy,320,272,0,-47.5,80*r,68)
 }
 c.restore()
}
function connection(c,u,v){
 const h=(u.sy+v.sy)*.5,x=(u.x+v.x)*.5+5*sin(u.yaw)*h,y=(u.y+v.y)*.5
 c.save();c.translate(x,y);c.rotate((u.turn+v.turn)*.5);c.scale(h,h)
 c.beginPath();c.moveTo(-2.9,-4.2);c.arc(0,-4.2,2.9,PI,2*PI);c.lineTo(2.9,4.2);c.arc(0,4.2,2.9,0,PI);c.closePath()
 c.globalAlpha=.68;c.fillStyle=base;c.fill()
 c.lineWidth=.72;c.strokeStyle=blue;c.stroke()
 circ(c,0,-4,.98,blue,.9);circ(c,0,4,.98,blue,.9);c.restore()
}
function cast(){
 ig.setTransform(D,0,0,D,0,0);ig.clearRect(0,0,W,H);ig.save()
 ig.globalCompositeOperation='lighter'
 for(let P of poses)bone(ig,P)
 ig.globalCompositeOperation='source-in'
 let g=ig.createLinearGradient(0,0,0,H)
 const tint=night?'#d4e8fa':'#405d73',gray=night?'#c1cbd4':'#353e46'
 g.addColorStop(0,gray);for(let P of poses){g.addColorStop(bound(P.y/H),P.on?tint:gray)}g.addColorStop(1,gray)
 ig.fillStyle=g;ig.fillRect(0,0,W,H)
 ig.globalCompositeOperation='source-atop'
 if(fx&&fx.on){
 let u=view.find(u=>u.e.i===fx.id),v=(now-fx.start-245)/800
 if(u&&v>0&&v<1){let rad=ig.createRadialGradient(u.P.x,u.P.y,1,u.P.x,u.P.y,45);rad.addColorStop(0,'#fafcff');rad.addColorStop(.7,'#d3ebff99');rad.addColorStop(1,'#ddedff00');ig.fillStyle=rad;ig.globalAlpha=.95*sin(PI*v);ig.fillRect(u.P.x-45,u.P.y-45,90,90)}
 }
 ig.restore()
 for(let i=0;i<16;i++)connection(ig,poses[i],poses[i+1])
 ctx.save();ctx.globalAlpha=(master&&groupsOn(group)?1:.48)*(1-.53*zoom)
 ctx.drawImage(inkLayer,0,0,W,H);ctx.restore()
}
const lensCanvas=document.createElement('canvas'),lg=lensCanvas.getContext('2d')
function lens(u,x,y,size,z){
 const s=size/2,mag=1+1.48*z
 ctx.save();ctx.beginPath();ctx.rect(x-s,y-s,size,size);ctx.clip()
 ctx.fillStyle=base;ctx.globalAlpha=z;ctx.fill();ctx.globalAlpha=1
 const res=min(3,max(2,D)),side=round(size*res)
 if(lensCanvas.width!==side)lensCanvas.width=lensCanvas.height=side
 lg.setTransform(1,0,0,1,0,0);lg.clearRect(0,0,side,side)
 lg.save();lg.translate(side*.5,side*.5);lg.scale(res*mag,res*mag);lg.translate(-x,-y)
 lg.globalCompositeOperation='lighter'
 for(let P of poses)if(abs(P.y-y)<s/mag+100)bone(lg,P,true)
 lg.globalCompositeOperation='source-in'
 let shade=lg.createLinearGradient(x-s/mag,y-s/mag,x+s/mag,y+s/mag)
 shade.addColorStop(0,night?'#91a3b9':'#334455');shade.addColorStop(.42,night?'#edf6ff':u.P.on?'#264967':'#333941');shade.addColorStop(.61,night?'#e1e6ec':'#46505d');shade.addColorStop(1,night?'#a7c1da':'#25374b')
 lg.fillStyle=shade;lg.fillRect(x-size,y-size,size*2,size*2);lg.restore()
 lg.save();lg.translate(side*.5,side*.5);lg.scale(res*mag,res*mag);lg.translate(-x,-y)
 for(let j=0;j<16;j++)connection(lg,poses[j],poses[j+1])
 lg.restore()
 ctx.globalAlpha=1;ctx.drawImage(lensCanvas,x-s,y-s,size,size)
 ctx.globalAlpha=.40*z;ctx.drawImage(lensCanvas,x-s,y-s,size,size);ctx.restore()
 let d=ctx.createLinearGradient(x-s,y+s,x+s,y-s),v=0
 d.addColorStop(0,'#8493a012');d.addColorStop(.47+v,'#ffffff00');d.addColorStop(.55+v,'#ffffff36');d.addColorStop(.63+v,'#ffffff00');d.addColorStop(1,'#8293a50c')
 ctx.fillStyle=d;ctx.fillRect(x-s,y-s,size,size)
 for(let j=1;j<16;j++){
  let px=x-s+j*size/16
  stroke(ctx,[[px,y+s],[px,y+s-(j%4?3:7)]],ink,.55,.7*z)
 }
 if(fx?.id===u.e.i&&fx.on){
  let q=(now-fx.start-260)/730
  if(q>0&&q<1){circ(ctx,x,y,s*.87*q,'#fff',sin(q*PI)*.9,1.1);circ(ctx,x,y,s*.87*q+2,blue,sin(q*PI)*.45,.55)}
 }
 if(z>.55){letters(x-s,y-s-7,pad(u.e.n+1)+'    × '+mag.toFixed(1),z*.84);letters(x+s,y-s-7,u.e.b.enabled?'ON':'OFF',z*.84,'right')}
}
function pin(u){
 const hot=focal===u,z=hot?zoom:0,sgn=u.right?1:-1
 let size=18+z*(min(156,H*.28,W*.32)-18),half=size/2
 let xs=u.x,ys=u.y
 if(hot){
  const lo=u.right?half+8:u.edge+half+8,hi=u.right?u.edge-half-8:W-half-8
  xs=mix(xs,bound(u.P.x+panX,lo,hi),z)
  ys=mix(ys,bound(u.P.y+panY,half+21,H-half-8),z)
  lensBox={x:xs,y:ys,h:half}
 }
 const x0=u.edge,y0=u.labY,x1=x0-sgn*min(13,abs(xs-x0)*.23),x2=xs+half*sgn
 ctx.save()
 if(!hot)ctx.globalAlpha=1-.79*zoom

 const c=u.P.on?blue:ink,op=u.P.on?.72:.5
 stroke(ctx,[[x0,y0],[x1,y0],[x2,ys]],c,.67,op)
 if(fx?.id===u.e.i){
  let q=bound((now-fx.start)/320);if(!fx.on)q=1-q
  if(q>0&&q<1){
   for(let i=0;i<6;i++){let k=bound(q-(fx.on?1:-1)*i*.058)
   let x=mix(x1,x2,k),y=mix(y0,ys,k)
   circ(ctx,x,y,2.45-.28*i,blue,1-i*.14);if(!i)circ(ctx,x,y,1,'#fff')}
  }
 }
 if(z>.01)lens(u,xs,ys,size,z)
 frameBox(xs,ys,size,c,op+.17)
 if(u.P.on&&z<.1){circ(ctx,xs,ys,2.4,base,.95);circ(ctx,xs,ys,3,blue,.58,.6)}
 ctx.restore()
}
function render(ms){
 if(!ready||!W||!H)return
 now=ms
 let dt=lastTime?min(65,now-lastTime):16;lastTime=now
 zoom+=(targetZoom-zoom)*(reduce?1:1-exp(-dt/118))
 if(abs(zoom-targetZoom)<.002){zoom=targetZoom;if(!zoom)focal=null}
 blue=night?'#c1def5':'#344f65';ink=night?'#d5dbe4':'#272f34';base=night?'#101318':'#f5f3ed'
 ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);grid()
 poses=joints()
 cast()
 lensBox=null
 for(const u of view)if(u!==focal)pin(u)
 if(focal)pin(focal)
 if(fx&&now-fx.start>1200)fx=null
 if(fx||zoom!==targetZoom)refreshFilm()
}
function refreshFilm(){
 if(queued||!ready||sheet.open||document.hidden)return
 queued=true
 requestAnimationFrame(ms=>{
  queued=false
  if(!sheet.open&&!document.hidden)render(ms)
 })
}
document.addEventListener('visibilitychange',refreshFilm)
function pos(e){let r=field.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
field.addEventListener('contextmenu',e=>e.preventDefault())
field.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')||drag||!ready||!e.isPrimary)return
 const [x,y]=pos(e),l=lensBox
 const zooming=selected&&l&&abs(x-l.x)<l.h+10&&abs(y-l.y)<l.h+10
 drag={x,y,id:e.pointerId,t:performance.now(),zooming,px:panX,py:panY,dist:0}
 field.setPointerCapture(e.pointerId)

})
field.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const [x,y]=pos(e),dx=x-drag.x,dy=y-drag.y
 drag.dist=max(drag.dist,hypot(dx,dy))
 if(drag.zooming){
  panX=bound(drag.px+dx,-W*.33,W*.33);panY=bound(drag.py+dy,-H,H)
  refreshFilm()
 }
})
function endDrag(e){
 if(!drag||e.pointerId!==drag.id)return
 const v=drag;drag=null
 if(e.type==='pointercancel')return
 const [x,y]=pos(e),dx=x-v.x,dy=y-v.y
 if(max(v.dist,hypot(dx,dy))<8){
  if(performance.now()-v.t>450)return
  if(v.zooming&&selected){detail(selected);return}
  if(selected){clearFocus();return}
  const u=view.find(p=>hypot(x-p.x,y-p.y)<24)
  if(u)focusOn(u.e)
 }else if(!v.zooming&&!selected&&abs(dy)>48&&abs(dy)>abs(dx)*1.4)goPage(page+(dy<0?1:-1))
}
field.onpointerup=endDrag;field.onpointercancel=endDrag
window.addEventListener('keydown',e=>{
 if(sheet.open)return
 if(e.key==='Escape')clearFocus()
 if(e.key==='ArrowRight')mount(group+1)
 if(e.key==='ArrowLeft')mount(group-1)
 if(e.key==='ArrowDown')goPage(page+1)
 if(e.key==='ArrowUp')goPage(page-1)
})
new ResizeObserver(resize).observe(field)
async function start(){
 let id=PRESETS[0].id
 try{const a=await readStore(ACTIVE);if(PRESETS.some(p=>p.id===a))id=a}catch{}
 if(id!==P.id)build(PRESETS.find(p=>p.id===id))
 labelPreset()
 const s=await loadState()
 autoTheme=!s||s.night==null
 theme(autoTheme?document.documentElement.dataset.scTheme==='dark':!!s.night)
 if(inHost&&SC.on)SC.on('theme',v=>{if(autoTheme)theme(v.night)})
 mount(group,page);loaded=true;unpack()
 if(embed)parent.postMessage('vertebra:ready',location.origin)
}
start()
