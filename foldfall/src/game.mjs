import {build} from './world.mjs'
import {Journey,names,clamp,curve,islands,ridges,rails,bridges,swings} from './valley.mjs'
import {Soundscape} from './audio.mjs'
const $=id=>document.getElementById(id),sound=new Soundscape(),keys=new Set(),slot='sc.foldfall.wildwood.2'
const read=()=>{try{return JSON.parse(localStorage.getItem(slot))||{}}catch{return {}}}
const save=()=>{try{localStorage.setItem(slot,JSON.stringify(s.save()))}catch{}}
let stage,s,playing=false,end=0,notice=0,paused=false,mode3=false
const photo={on:false,night:new URLSearchParams(location.search).get('theme')==='night',yaw:0,pitch:0,zoom:1,final:false}
document.body.classList.toggle('night',photo.night)
function tell(text){$('message').textContent=text;notice=2.4}
function emit(k,data){
 if(k==='camp'){save();return}
 if(k==='boost'||k==='crash'){sound.fx(k==='boost'?'jump':'land');return}
 if(k==='tone'){sound.fx('light',data);return}
 if(k==='tip')return tell(data)
 if(['step','jump','land','grind','clasp','swing'].includes(k)){sound.fx(k);return}
 if(k==='light'){sound.fx(k);tell(s.collected.size===15?'光灵都回家了':'光灵回到了提灯里')}
 if(k==='shift'){sound.fx(k);sound.adapt(s.i,data)}
 if(k==='arrive')tell(names[data])
 if(k==='sun'){sound.fx(k);tell('日之印已亮，荡到对岸寻找月印')}
 if(k==='seal'){sound.fx(k);tell(['拱门已苏醒　·　可以折叠世界了','风帆转动了','钟声传遍山谷','日月重逢　·　听见海潮了吗'][data])}
 if(k==='final'){sound.fx(k);photo.final=true;end=0;keys.clear();$('hud').hidden=true}
 if(k==='settled'){release();tell(data?'沿金桥走到对岸':'山谷已展开')}
 if(k!=='shift')sound.adapt(s.i+Number(s.flags[4]),s.side)
 if(['arrive','seal','light','sun','final'].includes(k))save()
}
function release(){clearStick();orbit=drag=null;keys.clear();document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
function ui(){
 const obj=s.objective
 const theta=obj?Math.atan2(obj.z-s.z,obj.x-s.x)-s.yaw-Math.PI/2:0
 $('needle').style.transform='rotate('+theta+'rad)'
 $('needle').hidden=!obj||s.side
 $('chapter').textContent=obj?obj.name:'风谷'
 $('name').textContent=s.location
 $('count').textContent=s.collected.size===15?'✦':'光灵'
 let msg=s.hint
 if(matchMedia('(any-pointer:coarse)').matches||rotated())msg=msg.replaceAll('按 Shift ','点').replaceAll('Shift ','点').replaceAll('按 E ','按互动').replaceAll('空格','跳跃')
 $('hint').textContent=msg
 $('progress').textContent=s.flags.map(a=>a?'◆':'◇').join(' ')
 $('view').textContent=s.turn?'✧':s.side?'侧 影':'风 谷'
 for(const button of document.querySelectorAll('[data-act]')){
  const k=button.dataset.act
  const label=k==='shift'?(s.side?'展开':'折叠'):k==='e'?(s.rail?'掉头':s.climbing?'攀爬':({rail:'滑轨',climb:'攀爬',rope:'荡绳'})[s.action?.kind]||'互动'):button.getAttribute('aria-label')
  if(button.dataset.label!==label)button.dataset.label=label
  button.classList.toggle('dim',!!(s.turn||s.side&&k!=='shift'&&k!=='e'&&k!=='jump'||k==='freeze'&&s.freezeCD&&!s.freeze||k==='dash'&&s.cool||k==='shift'&&(!s.canFold&&!s.side)))
  button.classList.toggle('ready',!!(k==='freeze'&&s.freeze||k==='e'&&(s.action||s.rail)||k==='echo'&&s.echo||k==='shift'&&s.side))
 }
 $('message').style.opacity=Math.min(1,notice*2)
}
function map(){
 const m=playing?s:new Journey(read())
 const route=(line,rail=false)=>Array.from({length:48},(_,j)=>{const p=curve(line,j/47,rail);return p.x+','+p.z}).join(' ')
 const strokes=(lines,color,w,rail=false)=>lines.map(l=>'<polyline points="'+route(l,rail)+'" fill="none" stroke="'+color+'" stroke-width="'+w+'"/>').join('')
 const labels=islands.map(({x,z,name},i)=>'<g transform="translate('+x+' '+z+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+name+'</text><text fill="#9b6c2b" y="'+(z?-5.4:7)+'">'+(m.flags[i]?'✦':'◇')+'</text></g>').join('')
 const hills=ridges.map(r=>'<path d="M'+r.x+' -14 V'+islands[r.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+r.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join('')
 modal('风谷手绘图','<svg class="chart" viewBox="-11 -48 102 72">'+strokes(bridges,'#967653',.6)+hills+strokes(rails,'#bc7031',.83,true)+swings.map(([a,b,z])=>'<path d="M'+a+' '+z+' Q'+(a+b)/2+' '+(z+3)+' '+b+' '+z+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join('')+labels+'<circle cx="'+m.x+'" cy="'+m.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">朱红为你所在的位置　·　◇ 沉睡的印记<br>铜色滑轨　棕色栈道　青色摆绳　绿藤通向山脊</div>')
}
$('stages').onclick=map
$('location').onclick=map
function begin(){
 const file=read()
 try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
 s=new Journey(file,emit);end=s.flags[4]?6:0;photo.final=false
 playing=true;$('title').hidden=true;$('hud').hidden=false
 sound.start();sound.adapt(s.i,s.side);ui();last=performance.now()
}
function home(){
 playing=false;photo.final=false;paused=false;release();$('hud').hidden=$('finish').hidden=$('panel').hidden=true;$('title').hidden=false
 sound.track?.pause();$('start').textContent=read().flags?'继续旅途':'开始冒险'
}
function modal(title,html,buttons=[]){
 release();paused=true;sound.adapt(0,false,true);$('heading').textContent=title;$('content').innerHTML=html
 $('menu').replaceChildren()
 for(const [name,action] of [...buttons,['返回',null]]){
  let b=document.createElement('button');b.textContent=name
  b.onclick=()=>{close();action?.()};$('menu').append(b)
 }
 $('panel').hidden=false
}
function close(){paused=false;$('panel').hidden=true;if(s)sound.adapt(s.i,s.side);last=performance.now()}
function manual(){modal('操作指南','<b>摇杆 / WASD</b>自由移动。拖动画面转向，双击回正<br><b>地名 / M</b>查看地图。罗盘指向未苏醒的印记<br><b>互动 / E</b>在金环抓绳、滑轨或抓藤，推摇杆上下爬<br><b>跳跃 / 空格</b>空中可再跳，也能提前松手<br><b>冲刺 / R</b>加速滑轨，滑行中按互动可掉头<br><b>下砸 / C</b>腾空后敲响钟台<br><b>留影 / Q</b>用影子压住风阀<br><b>定时 / F</b>暂停风车和风阀<br><b>折叠 / Shift</b>唤醒拱门后在村中木路上使用，沿金桥换岸<br><b>摄影 / P</b>旋转与缩放。Esc 暂停。旅途自动保存。')}
function pause(){modal('暂歇片刻','每个光点，都记得来时的路。',[['操作',manual],['山谷地图',map],['镜头回正',()=>{s.yaw=s.pitch=0}],['画质',qualityMenu],['返回落脚处',()=>{s.reset();sound.adapt(s.i,false)}],['回扉页',home],['重新开始',()=>modal('重走旅途','这会清除本机当前冒险进度。',[['确认重开',()=>{s=new Journey({},emit);save();home();begin()}]])],...(embedded?[['返回桌面',leave]]:[])])}
const embedded=window.parent!==window&&new URLSearchParams(location.search).get('embed')==='phone'
function leave(){
 release()
 if(s)save()
 sound.track?.pause()
 try{screen.orientation?.unlock?.()}catch{}
 window.parent.postMessage('foldfall:close',location.origin)
}
if(embedded){document.querySelector('.leave').hidden=false;document.querySelector('.leave').onclick=leave}
$('manual').onclick=manual;$('gallery').onclick=()=>modal('群岛画廊','<img src="assets/cover.png">风车原 · 概念原画<br><a href="gallery/index.html" target="_blank" rel="noopener">查看风景与角色图册 ↗</a>')
$('lights').onclick=()=>modal('提灯里的光灵',names.map((a,i)=>'<b>'+a+'</b>'+[0,1,2].map(k=>s.collected.has(3*i+k)?'✦':'◇').join('　')).join('<br>')+'<br><br>到村口、山脊和水岸听一听。')
$('pause').onclick=pause;$('music').onclick=()=>{sound.toggle();$('music').textContent=sound.muted?'×':'♫'}
$('explore').onclick=()=>{photo.final=false;$('finish').hidden=true;$('hud').hidden=false}
$('endhome').onclick=home
function camera(on){if(s.turn||photo.final)return
 release();photo.on=on;$('hud').hidden=on;$('photos').hidden=!on
 if(!on)Object.assign(photo,{yaw:0,pitch:0,zoom:1})
}
$('photo').onclick=()=>camera(true);$('pback').onclick=()=>camera(false)
const zoom=v=>photo.zoom=clamp(photo.zoom*v,.36,2.6)
$('closer').onclick=()=>zoom(.85);$('farther').onclick=()=>zoom(1.15)
$('shoot').onclick=()=>{let a=document.createElement('a');a.href=$('world').toDataURL('image/png');a.download='Foldfall-'+(s.i+1)+'-'+Date.now()+'.png';a.click()}
$('photos').onwheel=e=>zoom(e.deltaY<0?.92:1.08)
let drag
$('photos').onpointerdown=e=>{if(e.target.closest('button'))return;drag=point(e);$('photos').setPointerCapture(e.pointerId)}
$('photos').onpointermove=e=>{if(!drag)return;photo.yaw+=(rotated()?-1:1)*(point(e)[0]-drag[0])*.009;photo.pitch=clamp(photo.pitch+(point(e)[1]-drag[1])*.005,-.34,.88);drag=point(e)}
$('photos').onlostpointercapture=()=>drag=null
function action(k){if(playing&&!paused&&!photo.on&&!photo.final)s.press(k)}
addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(['w','s','a','d',' ','e','shift','p','escape'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(!playing){if(k==='escape'){if(paused)close();else if(embedded)leave()}return}
 if(k==='escape'&&!photo.final){if(paused)close();else if(photo.on)camera(false);else pause();return}
 if(paused||photo.final)return
 if(k==='m'&&!photo.on){map();return}
 if(k==='p'){camera(!photo.on);return}
 if(photo.on)return
 if(['a','s','d','w'].includes(k))keys.add(k)
 else action(({' ':'jump',c:'slam',r:'dash',q:'echo',f:'freeze'})[k]||k)
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',release)
document.addEventListener('visibilitychange',()=>{release();if(document.hidden)sound.track?.pause();else if(playing)sound.start()})
const pad=$('joystick'),knob=$('knob'),axis={x:0,y:0}
let stick=null,orbit=null
const rotated=()=>matchMedia('(orientation: portrait)').matches
function point(e){return rotated()?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY]}
function clearStick(){
 stick=null;axis.x=axis.y=0;knob.style.transform='translate(0,0)'
}
function steer(e){
 const r=pad.getBoundingClientRect()
 let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
 if(rotated())[x,y]=[y,-x]
 const d=Math.hypot(x,y),span=r.width*.31,scale=Math.min(1,d/span)
 knob.style.transform='translate('+(x/Math.max(1,d)*scale*span)+'px,'+(y/Math.max(1,d)*scale*span)+'px)'
 const gain=clamp((scale-.14)/.76,0,1)/Math.max(.01,d)
 axis.x=x*gain;axis.y=y*gain
 if(Math.abs(axis.x)<.14)axis.x=0
 if(Math.abs(axis.y)<.14)axis.y=0
 if(s&&!s.side&&!s.turn&&Math.hypot(axis.x,axis.y)>.2)s.walkDir=[-axis.y*Math.cos(s.yaw)-axis.x*Math.sin(s.yaw),axis.x*Math.cos(s.yaw)-axis.y*Math.sin(s.yaw)]
}
pad.onpointerdown=e=>{
 e.preventDefault();e.stopPropagation()
 if(stick!==null)return
 stick=e.pointerId;pad.setPointerCapture(stick);steer(e)
}
pad.onpointermove=e=>{if(stick===e.pointerId)steer(e)}
pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===stick)clearStick()}
for(const b of document.querySelectorAll('[data-act]')){
 b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('pressed');action(b.dataset.act)}
 b.onpointercancel=b.onpointerup=b.onlostpointercapture=()=>b.classList.remove('pressed')
}
for(const name of ['contextmenu','selectstart','dragstart'])document.addEventListener(name,e=>e.preventDefault(),{capture:true})
document.addEventListener('selectionchange',()=>{const sel=window.getSelection();if(sel&&!sel.isCollapsed)sel.removeAllRanges()})
for(const el of [pad,$('skills')])el.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
addEventListener('pagehide',release)
addEventListener('resize',()=>{release();requestAnimationFrame(()=>stage?.resize())})
$('hud').onpointerdown=e=>{
 if(e.target.closest('button,#joystick,#skills,#location')||s.side||s.turn||photo.final||orbit)return
 orbit=[e.pointerId,...point(e)];$('hud').setPointerCapture(e.pointerId)
}
$('hud').onpointermove=e=>{
 if(orbit?.[0]!==e.pointerId||s.turn||s.side)return
 let [x,y]=point(e)
 s.yaw+=(rotated()?-1:1)*(x-orbit[1])*.007
 s.pitch=clamp(s.pitch+(y-orbit[2])*.004,-.24,.84)
 orbit=[e.pointerId,x,y]
}
$('hud').onlostpointercapture=e=>{if(e.pointerId===orbit?.[0])orbit=null}
$('hud').ondblclick=e=>{if(!e.target.closest('button,#joystick'))s.yaw=s.pitch=0}
let last=0
function update(dt,paint=true){
 if(!playing||paused)return
 if(!photo.on&&!photo.final)s.tick(dt,axis.x+Number(keys.has('d'))-Number(keys.has('a')),axis.y+Number(keys.has('s'))-Number(keys.has('w')))
 if(photo.final){
  end+=dt
  if(end>=5.1){$('finish').hidden=false;$('finishMsg').textContent=s.collected.size===15?'光灵重聚，星火照亮整片云海。':'风又吹过了群岛。还有光灵在林间等你。'}
 }
 notice=Math.max(0,notice-dt)
 $('flash').style.opacity=Math.max(s.impact*.78,.51*Math.sin(s.fold*Math.PI),photo.final?.77*Math.max(0,1-Math.abs(end-.68)/.68):0)
 if(paint)stage.draw(s,photo.on?0:dt,photo,end)
 ui()
}
function frame(t){let dt=Math.min(.096,Math.max((t-last)/1000,0));last=t;update(dt);requestAnimationFrame(frame)}
try{
 $('start').textContent='正在载入模型和纹理…'
 stage=await build($('world'),i=>$('start').textContent='正在唤醒'+names[i]+'…')
 clearTimeout(window.loadDeadline);$('retry').hidden=true;$('error').textContent='';$('stages').disabled=false;$('start').disabled=false;$('start').textContent=read().flags?'继续旅途':'开始冒险';$('start').onclick=begin
 if(new URLSearchParams(location.search).has('inspect')){
   window.inspector={get s(){return s},step:update,advance:d=>update(d,false),stage,photo,sound,frame}
 }else requestAnimationFrame(frame)
}catch(err){clearTimeout(window.loadDeadline);window.showLoadError(/webgl/i.test(String(err))?'无法启动 图形引擎，请用 Safari 打开网址并允许图形加速。':'游戏资源载入失败。请检查网络后重试。');console.error(err)}
function qualityMenu(){modal('渲染精度','高清模式按设备像素密度渲染。精细模式提高采样精度，画面卡顿时可以切回流畅。',[['流畅',()=>stage.setQuality(.76)],['高清',()=>stage.setQuality(1)],['精细',()=>stage.setQuality(1.26)]])}
