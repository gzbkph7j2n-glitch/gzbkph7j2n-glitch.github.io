import {capture180} from './panorama.mjs'
import {atlas} from './atlas.mjs'
import {Powder,spots} from './powder.mjs'
import {cameraDefaults,readCamera,saveCamera,validateCamera,skiDrag} from './ski-camera.mjs'
import {frameAdvisor} from './pacing.mjs'
const advisor=frameAdvisor()
import {profiles} from './budget.mjs'
import {control,diagram} from './charts.mjs'
import {lookRight} from './look.mjs'
import {lesson} from './guide.mjs'
let trialStart=0,guide=null,practice=null,trial=false,preview=false,observing=false
const guideKey='sc.foldfall.guide.1'
function needsGuide(){
 try{return !localStorage.getItem(guideKey)}catch{return true}
}
function touchMode(){return navigator.maxTouchPoints>0||matchMedia('(any-pointer:coarse)').matches||rotated()||innerWidth<=920}
import {Expedition,chapters,regions} from './expedition.mjs'
import {campaign} from './campaign.mjs'
import {watchViewport} from './viewport.mjs'
import {build} from './world.mjs'
import {Journey,names,clamp,curve,islands,ridges,rails,bridges,swings} from './valley.mjs'
import {Soundscape} from './audio.mjs'
const $=id=>document.getElementById(id),sound=new Soundscape(),keys=new Set()
const book=campaign({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)})
let level=book.active,storageError=false
const read=()=>book.load(level)
const save=()=>{if(practice||preview||trial)return;if(!book.save(level,s.save())&&!storageError){storageError=true;tell('当前窗口无法保存，进度仅在本次游戏有效')}}
const places=()=>level?regions[level]:names
const label=i=>['第一关','第二关','第三关'][i]+' · '+chapters[i]
const startText=()=>book.next!==level?'前往'+chapters[book.next]:read().flags?'继续旅途':'开始冒险'
let stage,s,playing=false,end=0,notice=0,paused=false,mode3=false
const photo={on:false,night:new URLSearchParams(location.search).get('theme')==='night',yaw:0,pitch:0,zoom:1,final:false}
document.body.classList.toggle('night',photo.night)
function tell(text){$('message').textContent=text;notice=2.4}
function emit(k,data){
 if(k==='jump')guide?.jump()
 if(k==='camp'){save();return}
 if(k==='boost'||k==='crash'){sound.fx(k==='boost'?'jump':'land');return}
 if(k==='tone'){sound.fx('light',data);return}
 if(k==='tip')return tell(data)
 if(['step','jump','land','grind','clasp','swing'].includes(k)){sound.fx(k);return}
 if(k==='light'){sound.fx(k);tell(s.collected.size===15?'光灵都回家了':'光灵回到了提灯里')}
 if(k==='shift'){sound.fx(k);sound.adapt(s.i,data)}
 if(k==='arrive')tell(level===2&&data===1?'错过彗星时，按回拨让时间倒流。':places()[data])
 if(k==='sun'){sound.fx(k);tell('日之印已亮，荡到对岸寻找月印')}
 if(k==='seal'){sound.fx(k);tell(level?(level===1?['礼物装上了雪橇','双铃齐鸣','藏湾通电，极光站亮了','飞星落进了提灯']:['月门已开，星轨已接通','流星化成了星阶','双星相映','星盘已归位'])[data]:['拱门已苏醒　·　可以折叠世界了','风帆转动了','钟声传遍山谷','日月重逢　·　听见海潮了吗'][data])}
 if(k==='final'){sound.fx(k);photo.final=true;end=0;release();$('hud').hidden=true}
 if(k==='settled'){release();tell(data?'沿金桥走到对岸':'山谷已展开')}
 if(k!=='shift')sound.adapt(s.i+Number(s.flags[4]),s.side)
 if(['arrive','seal','light','sun','final'].includes(k))save()
}
function release(){clearStick();fingers.clear();orbit=null;keys.clear();document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))}
const actionButtons=Array.from(document.querySelectorAll('[data-act]'))
function coach(){
 if(!guide&&$('coach').hidden&&!$('hud').classList.contains('learning'))return
 let step=guide?.prompt(touchMode())
 if(guide&&!step){endGuide(true);return}
 $('coach').hidden=!step
 $('hud').classList.toggle('learning',!!step)
 $('hud').classList.toggle('look',step?.key==='look')
 pad.classList.toggle('teach',step?.key==='joystick')
 for(const b of actionButtons)b.classList.toggle('teach',step?.key===b.dataset.act)
 if(!step)return
 const label='引导 '+step.step+' / 7'
 if($('step').textContent!==label)$('step').textContent=label
 if($('cue').textContent!==step.text)$('cue').textContent=step.text
}
function endGuide(done){
 if(practice){
  const old=practice
  practice=null;guide=null;s=old.s;level=old.level;end=old.end
  $('game').dataset.realm=level;release();sound.adapt(s.i,s.side)
 }else{
  try{localStorage.setItem(guideKey,done?'done':'skip')}catch{}
  guide=null
 }
 coach();tell(done?'教学完成，继续旅途':'已退出教学')
}
function train(){
 if(!practice)practice={s,level,end}
 release();level=0;end=0;s=new Journey({},emit);guide=lesson(s)
 $('game').dataset.realm=0;sound.adapt(0,false);ui()
}
$('skip').onclick=()=>endGuide(false)
function writeLabel(id,value){
 const node=$(id)
 if(node.textContent!==value)node.textContent=value
}
const skiLabels={jump:'跳跃',dash:'加速',slam:'刹车',echo:'看景',freeze:'选景',shift:'极光',e:'山顶'}
let returning=null
function enterSnow(){
 if(playing&&level===1&&!s.ski)returning={s,trial,trialStart,end}
 else returning=null
 begin(1,false,0,true)
}
function skiMap(section='destinations'){
 const routes=[['黑沙湾 · 卷浪穿行',[29,16,17,18]],['星环天文台 · 空中花园',[25,24,27,28]],['星灯港 · 钟楼长街',[22,26,19,21,20,23]],['雪山 · 冰川与峡谷',[6,7,8,9,10,11,12,13,14,15]],['镜光湖 · 松林与谷地',[0,1,2,3,4,5]]]
 if(section==='destinations'){
  modal('自由滑冰 · 地图与选景','<canvas id="atlas" width="800" height="500" aria-label="滑冰世界地图"></canvas>点击地图标记方向，或选择区域直接出发。',[...routes.map(([name,ids])=>[name,()=>skiMap(ids)]),...(s.objective?[['清除标记',()=>s.objective=null]]:[])])
 }else{
  modal('选择出发地点','<canvas id="atlas" width="800" height="500" aria-label="滑冰世界地图"></canvas>每个区域可自由滑行。',[...section.map(i=>[spots[i][0],()=>{s.reset(i);tell(spots[i][0])}]),...(section.includes(25)?[['观赏流星雨',()=>{s.watchStars();tell('星环天文台 · 流星雨　拖动看星空')}]]:[]),['全部景区',skiMap]])
 }
 $('panel').classList.add('atlas','ski-atlas')
 atlas($('atlas'),s,rotated,()=>{close();tell('已标记方向　·　沿左上角箭头探索')})
}
function skiSettings(){
 const config=s.camera
 const ranges=[['distance','镜头距离',.65,2.6,.05,v=>Math.round(v*100)+'%'],['fov','视野范围',45,90,1,v=>Math.round(v)+'°'],['tilt','默认俯仰角',-65,60,1,v=>v<0?'仰视 '+(-v)+'°':v===0?'水平附近':'俯视 '+v+'°'],['sensitivity','镜头灵敏度',.45,1.8,.05,v=>Math.round(v*100)+'%']]
 const settings=ranges.map(([id,name,min,max,step,fmt])=>'<label class="ski-slider" for="ski-'+id+'"><span>'+name+'</span><output id="ski-val-'+id+'">'+fmt(config[id])+'</output><input type="range" id="ski-'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+config[id]+'"></label>').join('')
 modal('设置 · 滑冰视角','<p class="ski-settings-note">拉大镜头距离看得更远，调宽视野能看到更多两侧景物。</p>'+settings+'<p class="ski-settings-note">上下拖动抬头或俯视，双指缩放，双击回正。设置自动保存在本机。</p>',[['恢复默认',()=>{s.camera={...cameraDefaults};s.pitch=0;saveCamera({setItem:(k,v)=>localStorage.setItem(k,v)},s.camera);skiSettings()}],['镜头回正',()=>{s.pitch=0;s.yaw=Math.atan2(s.dir[1],s.dir[0]);tell('镜头已回正')}],['全景拍照',()=>{camera(true);togglePano()}]])
 $('panel').classList.add('ski-settings')
 for(const [id,name,min,max,step,fmt] of ranges){
  const node=$('ski-'+id)
  node.oninput=()=>{s.camera=validateCamera({...s.camera,[id]:Number(node.value)});if(id==='tilt')s.pitch=0;$('ski-val-'+id).textContent=fmt(s.camera[id]);saveCamera({setItem:(k,v)=>localStorage.setItem(k,v)},s.camera)}
 }
}
function leaveSnow(){
 if(!returning)return home()
 const r=returning;returning=null
 s=r.s;trial=r.trial;trialStart=r.trialStart;end=r.end
 $('game').dataset.realm=1;release();notice=0;ui();sound.adapt(s.i,s.side)
 document.querySelector('.keyguide').textContent='WASD 移动　空格 连跳　R 冲刺　C 下砸　Q 留影　F 定时　E 互动　Shift 摇铃 / 切极'
}
function writeKeys(text){
 const k=document.querySelector('.keyguide')
 if(k.textContent!==text)k.textContent=text
}
function ui(){
 coach()
 const obj=s.objective
 const theta=obj?Math.atan2(obj.z-s.z,obj.x-s.x)-s.yaw-Math.PI/2:0
 $('needle').style.transform='rotate('+theta+'rad)'
 const hideNeedle=!!(!obj||s.side)
 if($('needle').hidden!==hideNeedle)$('needle').hidden=hideNeedle
 writeLabel('chapter',s.ski?(obj?'标记 · '+Math.round(Math.hypot(obj.x-s.x,obj.z-s.z)):'自由滑冰'):obj?obj.name:chapters[level])
 writeLabel('name',(trial&&!s.ski?'试玩 · ':'')+s.location)
 writeLabel('count',s.ski?'选景':s.collected.size+' / 15')
 let msg=s.hint
 if(level===2&&!s.ski&&!touchMode()){
  msg=msg.replace('点「锁影」','按 F 锁影').replace('点「留影」','按 Q 留影').replace('点「引路」','按 Q 引路').replace('点「互动」','按 E ').replace('点「星轨」','按 E 乘星轨').replace(/点「[金蓝]月」/,'按 Shift ')
 }
 if(level===2&&!s.ski){
  writeKeys(s.lake?'WASD 移动　Q 引路或留影　F 锁影　E 互动或乘星轨　Shift 切换月相':s.garden?'WASD 移动　Q 引路　E 互动或登上星轨　Shift 切换月相　空格 跳跃':s.rail?'Shift 切换月相　R 加速':'WASD 移动　空格 连跳　R 冲刺　C 下砸　Q 留影或回拨　F 定时　E 互动　Shift 切换月相')
 }
 if(touchMode())msg=msg.replaceAll('按 Shift ','点').replaceAll('Shift ','点').replaceAll('按 E ','按互动').replaceAll('空格','跳跃')
 writeLabel('hint',msg)
 writeLabel('progress',s.ski?'':s.flags.map(a=>a?'◆':'◇').join(' '))
 writeLabel('view',s.ski?(s.dusk?'极光之夜':'冬日晴空'):s.turn?'✧':s.side?'侧 影':label(level))
 for(const button of actionButtons){
  const k=button.dataset.act
  button.classList.toggle('moonCue',s.gardenStep===k||s.lakeStep===k||level===2&&s.rail&&k==='shift'&&s.rail.checks[s.rail.next]!=null&&s.rail.checks[s.rail.next].side!==s.phase)
  const hide=s.lake&&(k==='slam'||k==='freeze'&&s.lakeStep!=='freeze'||k==='e'&&s.lakeStep!=='e'||k==='echo'&&s.lakeStep!=='echo'||k==='shift'&&s.lakeStep!=='shift')||s.garden&&(k==='freeze'||k==='slam'||k==='echo'&&s.flags[0])||level===2&&s.rail&&!['shift','dash'].includes(k)
  button.style.visibility=hide?'hidden':''
  const original=button.dataset.original||(button.dataset.original=button.getAttribute('aria-label'))
  const normal=k==='shift'? (level===1?'摇铃':level===2?(s.phase?'金月':'蓝月'):s.side?'展开':'折叠'):k==='e'?(level?(s.action?.kind==='wheel'?(s.wheelTime!=null?'下车':'乘坐'):s.action?.kind==='ride'?(level===1?'雪橇':'星轨'):'互动'):s.rail?'掉头':s.climbing?'攀爬':({rail:'滑轨',climb:'攀爬',rope:'荡绳'})[s.action?.kind]||'互动'):original
  const label=s.ski?(k==="echo"&&s.canSurf?"追浪":k==="shift"&&s.dusk?"晴天":skiLabels[k]):level?control(s,k,normal):normal
  if(k==='shift'){const pole=s.wet||s.hanging?(s.pole?'red':'blue'):'';if(button.dataset.pole!==pole)button.dataset.pole=pole}
  if(button.dataset.label!==label){button.dataset.label=label;button.setAttribute('aria-label',label)}
  button.classList.toggle('dim',!s.ski&&!!(s.hanging&&k!=='jump'&&k!=='shift'||s.turn||s.side&&k!=='shift'&&k!=='e'&&k!=='jump'||k==='freeze'&&s.freezeCD&&!s.freeze||k==='dash'&&s.cool||k==='shift'&&(!s.canFold&&!s.side)))
  button.classList.toggle('ready',!!(k==='freeze'&&s.freeze||k==='e'&&(s.action||s.rail)||k==='echo'&&s.echo||k==='shift'&&(s.side||s.magnet||s.phase)))
 }
 $('message').style.opacity=Math.min(1,notice*2)
}
function chapterMenu(){
 const icons=[
 '<path d="M4 48Q37 11 75 44T152 40V66H0Z" fill="#79a286"/><path d="M65 49L71 22H80L86 49M71 22L76 14L81 22" fill="#fbebbd"/><path d="M58 5L94 41M58 41L94 5" stroke="#ffe6a2" stroke-width="4"/>',
 '<path d="M0 49Q48 31 90 44T152 36V66H0Z" fill="#cee6fa"/><path d="M75 7L57 34H64L51 48H99L86 34H93Z" fill="#185056"/><path d="M75 3L78 9L85 9L79 14L81 20L75 16L69 20L71 14L65 9L72 9Z" fill="#ffdf80"/><path d="M60 30L91 42M90 30L62 43" stroke="#ffbf72" stroke-dasharray="2 4" stroke-width="3"/>',
 '<path d="M0 55H152V62H0Z M19 55V26L25 10L31 26V55 M121 55V26L127 10L133 26V55" fill="#0c3041"/><path d="M0 50H152M25 26V42M127 26V42" stroke="#f6c577" stroke-width="2"/><g transform="translate(76 31)"><circle r="26" fill="#0b3245" stroke="#dea35e" stroke-width="3"/><circle r="20" fill="#f5db9e" stroke="#ab6626" stroke-width="2"/><path d="M0 -17V-13 M0 13V17 M-17 0H-13 M13 0H17 M-9 -7L0 0L11 -11" fill="none" stroke="#4f2a26" stroke-width="2"/><circle r="2.6" fill="#ce7828"/></g>'
 ]
 modal('选择关卡','<div class="chapters">'+chapters.map((a,i)=>{
  const data=book.load(i),lock=i>book.unlocked
  return '<button data-level="'+i+'" '+(lock?'disabled':'')+'><svg viewBox="0 0 152 62">'+icons[i]+'</svg><strong>'+label(i)+'</strong><span>'+(lock?'通关上一关解锁':(data.flags?.[4]?'已唤醒':data.flags?'继续':'出发')+'　✧ '+(data.collected?.length||0)+'/15')+'</span></button>'
 }).join('')+'</div>',[['试玩圣诞街',()=>begin(1,false,0)],['试玩冰下藏湾',()=>begin(1,false,2)],...regions[2].map((name,i)=>[i===0?'试玩月海钟城':'试玩'+name,()=>begin(2,false,i)]),['自由滑冰 · 探景',enterSnow]])
 for(const b of document.querySelectorAll('[data-level]'))b.onclick=()=>{close();begin(+b.dataset.level)}
}
function map(){
 if(s.ski)return skiMap()
 if(practice)return manual()
 if(level){
  return modal(label(level),'<div class="route">'+places().map((a,i)=>'<span class="'+(s.i===i?'here':'')+'">'+(s.flags[i]?'✦ ':'◇ ')+a+'</span>').join('')+'</div>'+diagram(s),[...(level===1?[['自由滑冰 · 探景',enterSnow]]:[]),['操作',manual],['选择关卡',chapterMenu]])
 }
 const m=playing?s:new Journey(read())
 const route=(line,rail=false)=>Array.from({length:48},(_,j)=>{const p=curve(line,j/47,rail);return p.x+','+p.z}).join(' ')
 const strokes=(lines,color,w,rail=false)=>lines.map(l=>'<polyline points="'+route(l,rail)+'" fill="none" stroke="'+color+'" stroke-width="'+w+'"/>').join('')
 const labels=islands.map(({x,z,name},i)=>'<g transform="translate('+x+' '+z+')"><ellipse rx="9.6" ry="4" fill="#31574d" stroke="#9d8254" stroke-width=".27"/><text fill="#fff1cb" y=".8">'+name+'</text><text fill="#9b6c2b" y="'+(z?-5.4:7)+'">'+(m.flags[i]?'✦':'◇')+'</text></g>').join('')
 const hills=ridges.map(r=>'<path d="M'+r.x+' -14 V'+islands[r.i].z+'" stroke="#658964" stroke-width="1" stroke-dash=".5 .4"/><ellipse cx="'+r.x+'" cy="-14" rx="5" ry="3.6" fill="#75916e"/>').join('')
 modal('风谷手绘图','<svg class="chart" viewBox="-11 -48 102 72">'+strokes(bridges,'#967653',.6)+hills+strokes(rails,'#bc7031',.83,true)+swings.map(([a,b,z])=>'<path d="M'+a+' '+z+' Q'+(a+b)/2+' '+(z+3)+' '+b+' '+z+'" stroke="#276c79" stroke-width=".66" fill="none"/>').join('')+labels+'<circle cx="'+m.x+'" cy="'+m.z+'" r="1.33" fill="#bf3b29" stroke="white" stroke-width=".52"/></svg><div class="legend">朱红为你所在的位置　·　◇ 沉睡的印记<br>铜色滑轨　棕色栈道　青色摆绳　绿藤通向山脊</div>',[['选择关卡',chapterMenu]])
}
$('stages').onclick=chapterMenu
$('location').onclick=map
function begin(index=book.next,restart=false,sample=null,snow=false){
 if(!snow)returning=null
 if(index<0||index>2||sample===null&&index>book.unlocked)return
 advisor.reset();trial=sample!==null;trialStart=sample??0
 release();guide=null;practice=null;preview=observing=false;level=index;paused=false;notice=0
 $('panel').hidden=$('finish').hidden=$('photos').hidden=true
 Object.assign(photo,{on:false,final:false,yaw:0,pitch:0,zoom:1,pano:false,lensZoom:1,lensPitch:0})
 const file=trial?{i:sample,flags:Array.from({length:5},(_,j)=>j<sample)}:restart?{}:read()
 try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
 s=snow?new Powder((k,v)=>k==='echo'?camera(true,true):k==='freeze'?skiMap():emit(k,v)):level?new Expedition(level,file,emit):new Journey(file,emit);end=s.flags[4]?6:0;photo.final=false
 if(!level&&!s.flags[0]&&!s.i&&needsGuide())guide=lesson(s)
 playing=true;$('title').hidden=true;$('hud').hidden=false
 $('game').dataset.realm=level
 document.querySelector('.keyguide').textContent='WASD 移动　空格 连跳　R 冲刺　C 下砸　Q 留影　F 定时　E 互动　Shift '+['折叠','摇铃 / 切极','切换月相'][level]
 if(snow){
  s.camera=readCamera({getItem:k=>localStorage.getItem(k)})
  s.reset(29);s.dusk=true
  $('game').dataset.realm='ski'
  document.querySelector('.keyguide').textContent='WASD 滑行　空格 跳跃　Q 海边追浪　C 刹车　R 加速　F 选景　E 山顶　Shift 晴天 / 极光'
  tell('向前滑 · 穿进冻结的卷浪')
 }else tell(trial?'试玩中 · 不会覆盖存档':level===2&&!s.flags[0]?'让五座时钟重新走动，唤回鲸群。':label(level));save();sound.start();sound.adapt(s.i,s.side);ui();last=performance.now()
}
function home(){
 returning=null;
 if(practice)endGuide(false)
 stage.unload();trial=false;guide=null;playing=false;photo.final=false;paused=false;release();$('hud').hidden=$('finish').hidden=$('panel').hidden=true;$('title').hidden=false
 sound.track?.pause();$('start').textContent=startText()
}
function modal(title,html,buttons=[],suggestion=false){
 advisor.reset()
 $('panel').classList.remove('atlas','ski-atlas','ski-settings')
 $('panel').classList.toggle('suggestion',suggestion)
 release();paused=true;sound.adapt(0,false,true);$('heading').textContent=title;$('content').innerHTML=html
 $('menu').replaceChildren()
 for(const [name,action] of (suggestion?buttons:[...buttons,['返回',null]])){
  let b=document.createElement('button');b.textContent=name
  b.onclick=()=>{close();action?.()};$('menu').append(b)
 }
 $('panel').hidden=false
}
function close(){advisor.reset();deadline=0;paused=false;$('panel').hidden=true;if(s)sound.adapt(s.i,s.side);last=performance.now()}
function manual(){
 if(playing&&level)return modal(label(level),(level===2?'月相花园 · 蓝月新月台、金月满月台、蓝月残月台。按「引路」可飞到当前月台，落地按「互动」。点亮三座后按「星轨」，先过蓝门，再切金月。<br>双生镜湖 · 镜心留影，北镜切金月互动。留在原地按锁影，去南镜切蓝月互动。没有倒计时。<br>钟摆回廊按回拨（Q）让彗星倒转，按定时锁住，再切换同色月相互动。<br>':'')+'摇杆 / WASD 移动，拖动转向，双击回正。按地名查看路线。<br>空格连跳，E 互动，R 冲刺，C 空中下砸，Q 留影，F 定时。<br>'+(level===1?'摇铃吸引光灵。乘雪橇时往灯笼侧避开栅栏，跳过横杆。<br>冰下用跳跃上浮、下砸下潜，定时可暂时停住水流。开箱后用 Shift 切换磁极。沿轨道靠近磁芯，互动时同色推、异色拉。<br>乘悬链时切成与下一条链相反的磁极，靠近后按跳跃换链。':'按蓝月或金月 / Shift 切换月相。光圈的颜色要和你当前的月相一致。落到星阶前切换颜色。<br>镜湖先留影，再站在金色北镜互动。按定时把影子留在对岸，赶到南镜切蓝月互动。<br>星盘下砸会同时翻转相邻环。鲸歌神殿的上升气流能把你送上鲸背。'))
 modal('操作指南','<b>摇杆 / WASD</b>自由移动。向右滑向右看，双击回正。点观察可拉远<br><b>地名 / M</b>查看地图。罗盘指向未苏醒的印记<br><b>互动 / E</b>在金环抓绳、滑轨或抓藤，推摇杆上下爬<br><b>跳跃 / 空格</b>空中可再跳，也能提前松手<br><b>冲刺 / R</b>加速滑轨，滑行中按互动可掉头<br><b>下砸 / C</b>腾空后敲响钟台<br><b>留影 / Q</b>用影子压住风阀<br><b>定时 / F</b>暂停风车和风阀<br><b>折叠 / Shift</b>唤醒拱门后在村中木路上使用，沿金桥换岸<br><b>摄影 / P</b>旋转与缩放。Esc 暂停。旅途自动保存。')}
function pause(){
 if(s.ski)return modal('自由滑冰','选择不同景区漫游，或者调整镜头看一会儿。',[['设置 · 滑冰视角',skiSettings],['选景',skiMap],['画质',qualityMenu],['回山顶',()=>s.reset()],['拍照',()=>camera(true)],[returning?'回到雪镇':'回扉页',leaveSnow],['选择关卡',chapterMenu]])
 modal('暂歇片刻','练习新手教学时会保留原来的位置和进度。',practice?[['重新练习',train],['退出练习',()=>endGuide(false)],['操作',manual]]:[...(level===1?[['自由滑冰 · 探景',enterSnow]]:[]),['新手教学',train],['操作',manual],['选择关卡',chapterMenu],['本关地图',map],['镜头回正',()=>{s.yaw=s.pitch=0}],['画质',qualityMenu],['返回落脚处',()=>{s.reset();sound.adapt(s.i,false)}],['回扉页',home],trial?['重新试玩',()=>begin(level,false,trialStart)]:['重玩本关',()=>modal('重玩本关','仅重置'+chapters[level]+'的进度和光灵，保留已解锁的关卡。',[['确认重玩',()=>begin(level,true)]])],...(embedded?[['返回桌面',leave]]:[])])}
const embedded=window.parent!==window&&new URLSearchParams(location.search).get("embed")==="phone"
function leave(){release();if(s&&playing&&!preview)save();if(playing)home();else stage?.unload();sound.track?.pause();try{screen.orientation?.unlock?.()}catch{}window.parent.postMessage('foldfall:close',location.origin)}
if(embedded){document.querySelector('.leave').hidden=false;document.querySelector('.leave').onclick=leave}
$('manual').onclick=manual;$('gallery').onclick=()=>modal('群岛画廊','<img src="assets/cover.png">风车原 · 概念原画<br><a href="gallery/index.html" target="_blank" rel="noopener">查看风景与角色图册 ↗</a>')
$('lights').onclick=()=>s.ski?skiMap():modal('提灯里的光灵',places().map((a,i)=>'<b>'+a+'</b>'+[0,1,2].map(k=>s.collected.has(3*i+k)?'✦':'◇').join('　')).join('<br>')+(level?'<br><br>留意岛屿边缘和途中漂浮的光灵。':'<br><br>到村口、山脊和水岸听一听。'))
$('pause').onclick=pause;$('skiSettings').onclick=()=>s?.ski&&skiSettings();$('music').onclick=()=>{sound.toggle();$('music').textContent=sound.muted?'×':'♫'}
$('explore').onclick=()=>{photo.final=false;$('finish').hidden=true;$('hud').hidden=false}
$('endhome').onclick=home
$('next').onclick=()=>!trial&&level<2?begin(level+1):chapterMenu()
function finish(){
 $('finish').hidden=false
 $('next').textContent=trial||level===2?'选择关卡':'下一关 · '+chapters[level+1]
 $('finishTitle').textContent=['群岛复苏','圣诞快乐，Lumi','星海苏醒'][level]
 $('ending').textContent=['Where light returns','A Christmas wish','Beyond the tide'][level]
 $('finishMsg').textContent=['越过云海，雪镇的第一声铃响传来了。','树顶的星星落进月海，鲸群正等你回家。','三段旅程，三盏灯。随时可以回来看看。'][level]+'　✧ '+s.collected.size+' / 15'
}
function camera(on,wide=false){
 advisor.reset()
 if(on&&(s.turn||photo.final))return
 observing=on&&wide
 photo.pano=false
 $('pano').hidden=!s.ski||observing
 $('elevate').hidden=true
 $('pano').textContent='全景'
 $('shoot').textContent='保存照片'
 $('photoTitle').textContent=observing?(s.side?'观察 · 左右查看金桥，＋ / − 缩放':'观察 · 拖动环顾，＋ / − 缩放'):'拖动旋转视角　·　滚轮或 ± 缩放'
 $('centerCam').hidden=!observing;$('shoot').hidden=observing
 $('pback').textContent=preview?'回到扉页':observing?'回到角色':'返回'
 if(observing)resetView()
 if(preview&&on){photo.lensZoom=photo.zoom;photo.lensPitch=photo.pitch}
 if(!on&&preview){
  stage.unload();preview=false;playing=false;s=null;level=book.active;photo.on=false
  $('photos').hidden=true;$('title').hidden=false
  Object.assign(photo,{yaw:0,pitch:0,zoom:1,pan:0,wide:false,lensZoom:1,lensPitch:0})
  release();return
 }
 photo.wide=observing;photo.pan=0
 release();photo.on=on;$('hud').hidden=on;$('photos').hidden=!on
 if(!on)Object.assign(photo,{yaw:0,pitch:0,zoom:1,lensPitch:0,lensZoom:1})
}
function resetView(){
 Object.assign(photo,{yaw:0,pitch:clamp(.36-s.pitch,-.35,.9),zoom:1.95,pan:0})
}
$('centerCam').onclick=resetView
$('observe').onclick=()=>camera(true,true)
$('peek').onclick=()=>{
 preview=true;playing=true;paused=false;level=book.next;end=0;notice=0
 const file=read()
 s=level?new Expedition(level,file):new Journey(file)
 $('title').hidden=true;last=performance.now();camera(true,true)
}
$('photo').onclick=()=>camera(true);$('pback').onclick=()=>camera(false)
function togglePano(){
 const wide=photo.pano=!photo.pano
 Object.assign(photo,{zoom:1,lensZoom:1,pitch:wide?.29:0,lensPitch:wide?.29:0,lift:s.inCave?3:18})
 $('pano').textContent=wide?'普通':'全景'
 $('elevate').hidden=!wide||!!s.inCave
 $('elevate').textContent='机位 18 m'
 $('shoot').textContent=wide?'保存 180°':'保存照片'
 $('photoTitle').textContent=wide?'全景 · 拖动取景，保存时向左右各展开 90°':'拖动旋转视角　·　双指或 ± 缩放'
}
$('pano').onclick=togglePano
$('elevate').onclick=()=>{
 photo.lift=photo.lift===18?48:photo.lift===48?2:photo.lift===2?8:18
 $('elevate').textContent='机位 '+photo.lift+' m'
}
function zoom(v){
 if(photo.pano)photo.zoom=clamp(photo.zoom*v,.46,1.3)
 else photo.zoom=clamp(photo.zoom*v,observing?1:.36,observing?3.2:2.6)
}
$('closer').onclick=()=>zoom(.85);$('farther').onclick=()=>zoom(1.15)
$('shoot').onclick=()=>{
 try{
  photo.lensPitch=photo.pitch;photo.lensZoom=photo.zoom
  stage.draw(s,0,photo,end)
  const pic=photo.pano?capture180(stage,photo.zoom):$('world')
  const a=document.createElement('a')
  a.href=pic.toDataURL('image/png')
  a.download='Foldfall-'+(photo.pano?'180':s.i+1)+'-'+Date.now()+'.png'
  a.click()
 }catch(err){console.error(err);$('photoTitle').textContent='保存失败，请调低画质或使用普通拍照'}
}
$('photos').onwheel=e=>zoom(e.deltaY<0?.92:1.08)
const fingers=new Map()
function pinchSpan(){
 const [[x,y],[a,b]]=fingers.values()
 return Math.max(8,Math.hypot(a-x,b-y))
}
function adjustDistance(v){
 s.camera=validateCamera({...s.camera,distance:s.camera.distance*v})
}
function panStart(e){
 if(e.target.closest('button,#joystick,#skills,#location,#coach')||fingers.size>=2||(!s.ski&&fingers.size))return
 if(!photo.on&&(s.side||s.turn||photo.final))return
 fingers.set(e.pointerId,point(e))
 capture(photo.on?$('photos'):$('hud'),e.pointerId)
 if(!photo.on)orbit=true
}
function panMove(e){
 const start=fingers.get(e.pointerId)
 if(!start)return
 const dest=point(e),span=fingers.size===2?pinchSpan():0
 fingers.set(e.pointerId,dest)
 if(span){
  const factor=span/pinchSpan()
  if(photo.on)zoom(factor)
  else adjustDistance(factor)
  return
 }
 const dx=dest[0]-start[0],dy=dest[1]-start[1],gain=s.ski?s.camera.sensitivity:1
 if(photo.on){
  if(s.side)photo.pan=clamp((photo.pan||0)+dx*.025,-7,7)
  else photo.yaw+=lookRight(dx,.009*gain)
  const base=photo.pano||!s.ski?0:s.pitch+s.camera.tilt*Math.PI/180+.176
  photo.pitch=clamp(photo.pitch+dy*.005*gain,s.ski?-1.54-base:-.34,s.ski?1.54-base:.88)
 }else if(!s.turn&&!s.side){
  if(s.garden)s.moonLook=0
  s.yaw+=lookRight(dx,s.ski ? .009*gain : undefined)
  s.pitch=s.ski?skiDrag(s.pitch,dy,gain,s.camera.tilt):clamp(s.pitch+dy*.004,-.24,.84)
  guide?.turn(s.yaw,s.pitch)
 }
}
function panEnd(e){
 if(!fingers.delete(e.pointerId))return
 if(s.ski&&!photo.on&&fingers.size===1)saveCamera({setItem:(k,v)=>localStorage.setItem(k,v)},s.camera)
 if(!fingers.size)orbit=null
}
for(const el of [$('hud'),$('photos')]){
 el.onpointerdown=panStart;el.onpointermove=panMove
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=panEnd
}
$('hud').onwheel=e=>{
 if(!s.ski)return
 adjustDistance(e.deltaY<0?.92:1.08)
 saveCamera({setItem:(k,v)=>localStorage.setItem(k,v)},s.camera)
}
function action(k){
 if(!playing||paused||photo.on||photo.final)return
 if(s.ski&&(k==='slam'||k==='e')){clearStick();keys.clear()}
 s.press(k)
}
addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(['w','s','a','d',' ','e','shift','p','escape'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(e.key==='Enter'&&e.target.closest?.('button'))return
 if(!playing){if(k==="escape"){if(paused)close();else if(embedded)leave()}return}
 if(k==='escape'&&paused){close();return}
 if(k==='escape'&&!photo.final){if(paused)close();else if(photo.on)camera(false);else pause();return}
 if(photo.final&&!paused&&k==='enter'&&!$('finish').hidden){e.preventDefault();$('next').click();return}
 if(paused||photo.final)return
 if(k==='m'&&!photo.on){map();return}
 if(k==='p'||k==='v'){camera(!photo.on,k==='v');return}
 if(photo.on)return
 if(['a','s','d','w'].includes(k))keys.add(k)
 else action(({' ':'jump',c:'slam',r:'dash',q:'echo',f:'freeze'})[k]||k)
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>{advisor.reset();release()})
addEventListener('orientationchange',release)
document.addEventListener('visibilitychange',()=>{advisor.reset();last=performance.now();deadline=0;release();if(document.hidden)sound.track?.pause();else if(playing&&!preview)sound.start()})
const pad=$('joystick'),knob=$('knob'),axis={x:0,y:0}
let stick=null,orbit=null
const {turned:rotated,point}=watchViewport($('game'),()=>{advisor.reset();release();stage?.resize()})
function capture(el,id){try{el.setPointerCapture?.(id)}catch{}}
function clearStick(){
 stick=null;axis.x=axis.y=0;knob.style.transform='translate(0,0)'
}
function steer(e){
 const r=pad.getBoundingClientRect()
 let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
 if(!r.width||!r.height)return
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
 stick=e.pointerId;capture(pad,stick);steer(e)
}
pad.onpointermove=e=>{if(stick===e.pointerId)steer(e)}
pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===stick)clearStick()}
for(const b of actionButtons){
 b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();capture(b,e.pointerId);b.classList.add('pressed');action(b.dataset.act)}
 b.onpointercancel=b.onpointerup=b.onlostpointercapture=()=>b.classList.remove('pressed')
}
for(const name of ['contextmenu','selectstart','dragstart'])document.addEventListener(name,e=>e.preventDefault(),{capture:true})
document.addEventListener('selectionchange',()=>{const sel=window.getSelection();if(sel&&!sel.isCollapsed)sel.removeAllRanges()})
for(const el of [pad,$('skills')])el.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
addEventListener('pagehide',release)
$('hud').ondblclick=e=>{if(!e.target.closest('button,#joystick')){s.yaw=s.ski?Math.atan2(s.dir[1],s.dir[0]):0;s.pitch=0}}
// Old embedded WebKit without Pointer Events needs touch handling as well.
if(!window.PointerEvent){
 for(const el of [pad,...document.querySelectorAll('[data-act]'),$('hud'),$('photos')]){
  for(const [event,method] of [['touchstart','onpointerdown'],['touchmove','onpointermove'],['touchend','onpointerup'],['touchcancel','onpointercancel']]){
   el.addEventListener(event,e=>{
    if(e.target.closest('button,#joystick,#location,#coach')&&el!==pad&&!el.dataset.act)return
    e.stopPropagation();if(e.cancelable)e.preventDefault()
    for(const t of e.changedTouches)el[method]?.({target:e.target,pointerId:t.identifier,clientX:t.clientX,clientY:t.clientY,preventDefault(){},stopPropagation(){}})
   },{passive:false})
  }
 }
}
let last=0
function update(dt,paint=true){
 if(!playing||paused)return
 if(!photo.on&&!photo.final)s.tick(dt,axis.x+Number(keys.has('d'))-Number(keys.has('a')),axis.y+Number(keys.has('s'))-Number(keys.has('w')))
 if(photo.final){
  end+=dt
  if(end>=4.2&&$('finish').hidden)finish()

 }
 notice=Math.max(0,notice-dt)
 $('flash').style.opacity=Math.max(s.impact*.78,.51*Math.sin(s.fold*Math.PI),photo.final?.77*Math.max(0,1-Math.abs(end-.68)/.68):0)
 if(paint){
  const blend=1-Math.exp(-dt*12)
  photo.lensZoom=(photo.lensZoom||1)+(photo.zoom-(photo.lensZoom||1))*blend
  photo.lensPitch=(photo.lensPitch||0)+(photo.pitch-(photo.lensPitch||0))*blend
  stage.draw(s,photo.on?0:dt,photo,end)
 }
 if(!photo.on)ui()
}
let deadline=0
function frame(t){
 requestAnimationFrame(frame)
 if(!playing||paused||document.hidden){last=t;deadline=0;return}
 const interval=1000/stage.profile.fps
 if(t+.7<deadline)return
 deadline=deadline&&t-deadline<interval?deadline+interval:t+interval
 const dt=Math.min(.096,Math.max((t-last)/1000,0))
 last=t;update(dt)
 if(!playing||paused||photo.on||photo.final||preview||practice||guide){advisor.reset();return}
 // Wait until the player has landed and released the controls.
 const safe=s.ground&&!s.turn&&!s.rail&&!s.swing&&!s.climbing&&!s.wet&&!s.dash&&!s.hit&&
  stick===null&&!orbit&&!keys.size&&!document.querySelector('.pressed')
 const offer=advisor.sample(t,stage.index,safe)
 if(offer)qualityOffer(offer)
}
try{
 $('start').textContent='正在载入模型和纹理…'
 stage=await build($('world'),i=>$('start').textContent='正在唤醒'+names[i]+'…')
 showQuality();$('quality').disabled=false;$('quality').onclick=qualityMenu
 clearTimeout(window.loadDeadline);$('retry').hidden=true;$('error').textContent='';$('peek').disabled=false;$('stages').disabled=false;$('skiNow').disabled=false;$('skiNow').onclick=enterSnow;$('start').disabled=false;$('start').textContent=startText();$('start').onclick=()=>begin();if(embedded)window.parent.postMessage('foldfall:ready',location.origin)
 if(new URLSearchParams(location.search).has('inspect')){
   window.inspector={get s(){return s},step:update,advance:d=>update(d,false),stage,photo,sound,frame}
 }else requestAnimationFrame(frame)
}catch(err){clearTimeout(window.loadDeadline);window.showLoadError(/webgl/i.test(String(err))?'无法启动 图形引擎，请用 Safari 打开网址并允许图形加速。':'游戏资源载入失败。请检查网络后重试。');console.error(err)}
function showQuality(){
 $('quality').textContent='画质 · '+stage.profile.name
}
function chooseQuality(i){
 stage.setQuality(i);deadline=0;showQuality()
 advisor.snooze(performance.now(),60000)
 if(playing)tell('画质 · '+stage.profile.name)
}
function qualityOffer({next,fps}){
 const name=profiles[next].name
 const note={
  2:'降低渲染精度，保留高清贴图。',
  4:'保留高清贴图，关闭实时阴影，略降分辨率。',
  1:'改用轻量贴图，降低分辨率。',
  0:'进一步降低分辨率，最高 30 帧。'
 }[next]
 modal('要让画面更流畅吗？',
  '最近几秒持续卡顿，约 '+fps+' 帧/秒。<br>建议从「'+stage.profile.name+'」调到「'+name+'」。'+note,
  [['切到'+name,()=>chooseQuality(next)],['保持当前画质',()=>advisor.snooze(performance.now())],
   ['本次不再提醒',()=>advisor.mute()]],true)
}
function qualityMenu(){
 const status=stage.profile.name
 const buttons=[3,2,4,1,0].map(i=>[(stage.index===i?'✓ ':'')+profiles[i].name,()=>chooseQuality(i)])
 buttons.push([advisor.muted?'开启卡顿提醒':'本次关闭提醒',()=>{
  if(advisor.muted)advisor.enable();else advisor.mute()
  qualityMenu()
 }])
 modal('画质','当前为「'+status+'」。'+(advisor.muted?'本次已关闭卡顿提醒。':'持续卡顿时会先询问你。')+'<br>高清保留实时阴影，均衡保留高清贴图。选择会保存在本机。',buttons)
}

