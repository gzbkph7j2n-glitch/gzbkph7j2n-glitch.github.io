import {floor,dive,swim,command,depthHint,target} from './lagoon.mjs'
import {clamp} from './valley.mjs'
export const chapters=['风谷群岛','圣诞雪镇','月海钟城']
export const regions=[null,['雪松邮局','双铃钟楼','冰下藏湾','极光悬链站','平安夜之树'],['月相花园','钟摆回廊','双生镜湖','逆转星盘','鲸歌神殿']]
const {sin,cos,PI,hypot,abs}=Math
export const center=(n,i)=>({x:i*34,y:(n===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[i],z:[0,-8,5,-6,0][i]})
export function route(n,i,t){
 const a=center(n,i),b=center(n,i+1),f=sin(t*PI)
 return {x:a.x+6.5+21*t,z:a.z+(b.z-a.z)*t+(i%2?-1:1)*(stepping(n,i)?1:4)*f,y:a.y+(b.y-a.y)*t+f*(n===1?2.3+1.8*sin(2*t*PI):stepping(n,i)?2.5:5)}
}
export const stepping=(n,i)=>n===2&&(i===1||i===3)
export const rocks=i=>[.2,.4,.6,.8].map((t,k)=>({...route(2,i,t),phase:(i===1?[0,1,0,1]:[1,0,0,1])[k]}))
export const chain=(n,i)=>n===1&&i===3
export const gates=(n,i)=>chain(n,i)?[{t:.32,type:'chain',side:1},{t:.68,type:'chain',side:0}]:n===1?[
 {t:.28,type:'lane',side:i%2?1:-1},{t:.56,type:'jump'},{t:.84,type:'lane',side:i%2?-1:1}
]:[{t:.33,type:'phase',side:i?1:0},{t:.76,type:'phase',side:i?0:1}]
export const radius=(n,i,a)=>9.65+1.16*sin(3*a+i*2+n)+.54*sin(7*a+i)+.34*cos(11*a+n)
export const trench=(n,i)=>n===1?(i===1?1.35:i===2?4.5:0):i===2?1.75:i===4?3.35:0
export const width=(n,i,a)=>radius(n,i,a)*(n===1&&i===2?1.08:1)
export function top(n,i,x,z){
 const r=hypot(x,z)
 if(r>width(n,i,Math.atan2(z,x)))return null
 if(abs(x)<trench(n,i))return null
 return .17*sin(x*.68+i)*sin(z*.72)+.47*clamp((abs(z)-4.7)*.62,0,1)+.12*cos(x*1.13-z)*clamp(r-6,0,1)
}
const snow=[
 [[3.4,-3,1.25,'e','金包裹'],[-3.6,-4.4,.74,'e','红包裹'],[.3,4.6,1.68,'e','绿包裹']],
 [[-3.15,-3.85,1.38,'echo','西钟'],[3.3,3.75,2.15,'e','东钟']],
 [[-3.15,2,.38,'slam','冰闸'],[-.1,-2.25,.62,'slam','冰闸'],[3.25,1.6,.28,'slam','冰闸']],
 [[-3,-3.55,1.18,'e','缆车闸'],[2.8,1.35,4.25,'freeze','极光星']],
 [[-3.2,3.2,1.25,'echo','雪人基座'],[2.9,-2.35,3.72,'e','树灯'],[-.9,-3.5,6.12,'e','树顶星']]
]
const moon=[
 [[-3.3,-3.45,1.9,'e','新月',0],[.4,2.6,3.52,'e','满月',1],[4.3,-1.8,5.3,'e','残月',0]],
 [[0,0,1.2,'freeze','蓝彗星',0],[0,0,1.2,'freeze','金彗星',1]],
 [[-3.85,0,.45,'echo','镜心'],[-3.52,-4,1.75,'e','双生北镜',1],[-3.52,4,2.96,'e','双生南镜',0]],
 [[-3.85,-2.45,1.08,'slam','西环'],[.1,3.55,1.08,'slam','南环'],[3.85,-2.45,1.08,'slam','东环']],
 [[-4.8,-3.1,2,'echo','潮汐之眼',1],[.35,2.2,5.5,'e','鲸背',0],[4.9,-1.5,8.6,'e','鲸歌之门',1]]
]
export const dist=(p,q)=>hypot(p.x-q.x,p.z-q.z)
export function marks(n,i,time=0){
 const c=center(n,i)
 return (n===1?snow:moon)[i].map(([x,z,y,act,name,phase],j)=>{
  if(n===2&&i===1){const a=time*.82+j*PI;x=4.28*cos(a);z=4.28*sin(a)}
  if(n===1&&i===3&&j===1){x=2.8+1.96*cos(time*1.17);z=1.35+1.96*sin(time*1.17)}
  if(n===2&&i===4&&j===1)x+=1.15*sin(.7*time)
  return {x:x+c.x,y:y+c.y,z:z+c.z,act,name,phase,j,r:n===1&&i===2?1.75:n===2&&i===4?1.88:1.6}
 })
}
// Extra landings and moving elevators. Rendering, map and collisions share these coordinates.
export function stairs(n,i,time=0){
 const c=center(n,i)
 const rows=(n===1?[
  [[-1,3,.8,1.1],[3,4,1.2,1.1],[-.4,-5.65,1,1.3]],
  [[-1.65,-2.12,1.48,1.15],[0,0,1.65,1.55],[1.7,2,1.86,1.36]],
  [[-5.22,-2,.12,1.15],[5.18,-1,.23,1.26]],
  [[-.65,-2.6,2.32+1.48*sin(time*1.03),1.52],[2.8,1.35,4.25,2.76]],
  [[-.75,4.17,2.35,1.33],[2.55,3.4,3.07,1.42],[4.15,.72,3.42,1.37],[1.85,-4.67,4.93,1.38]]
 ]:[
  [[-.82,-.6,2.69,1.45,1],[3,1.8,4.22,1.22,0]],
  [[-4.28,0,1.16,1.98],[4.28,0,1.16,1.98]],
  [[3.52,4,1.75,1.6],[3.52,-4,2.96,1.6],[0,0,.5,2.08]],
  [[0,-.36,.23,1.62]],
  [[-2.45,.08,3.56,1.34,0],[2.64,-.36,6.84,1.28,1]]
 ])[i]
 return rows.map(([x,z,y,r,phase],j)=>({x:x+c.x,y:y+c.y,z:z+c.z,r,j,phase}))
}
export const bridgeOn=(n,i,parts,flags)=>flags[i]||parts[i]>0
export const bellBeat=t=>Math.sin(t*2.12)
export function motes(n,i){
 const c=center(n,i)
 return [[-5.2,4.3],[5.3,-3.85],[-5.1,-4.18]].map(([x,z],k)=>{
  if(k===2&&i<4){
   const p=route(n,i,stepping(n,i)?.6:.55)
   if(!stepping(n,i))p.z+=chain(n,i)?1.35:n===1?(i%2?-1.6:1.6):0
   return p
  }
  return {x:c.x+x,z:c.z+z,y:c.y+(top(n,i,x,z)||0)}
 })
}
export class Expedition{
 constructor(n,file={},emit=()=>{}){
  this.level=n;this.emit=emit;this.flags=regions[n].map((_,i)=>!!file.flags?.[i])
  this.collected=new Set(file.collected||[]);this.i=clamp(file.i|0,0,4)
  this.phase=file.phase===1?1:0
  this.parts=regions[n].map((_,i)=>this.flags[i]?marks(n,i).length:clamp(file.parts?.[i]|0,0,marks(n,i).length-1))
  this.found=!!file.found;this.pearl=!!file.pearl;this.pole=0
  this.cells=[0,1].map(j=>clamp(+file.cells?.[j]||0,0,1))
  if(n===1&&!this.flags[2])this.parts[2]=0
  this.dials=file.dials==null?2:file.dials&7
  this.reverse=false;this.clock=this.env=this.stepTime=this.fold=0;this.side=false
  this.reset()
 }
 save(){return {cells:this.cells,found:this.found,pearl:this.pearl,flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase,dials:this.dials}}
 reset(){
  const c=this.base
  Object.assign(this,{...c,x:c.x-6.1,speed:0,vy:0,air:0,dir:[1,0],ground:true,rail:null,glide:null,assisted:false,moonLook:0,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:false,impact:0,hit:0,echo:null,magnet:0,wet:false,locked:null,pulse:0,grace:.12,standing:null})
  this.y=c.y+top(this.level,this.i,-6.1,0)
  this.resume()
 }
 resume(){
  this.wheelTime=null;this.reverse=false;this.echo=null
  if(this.parts[this.i]&&!this.flags[this.i]&&this.items[0].act==='echo')this.echo=this.items[0]

 }
 get base(){return center(this.level,this.i)}
 get items(){return marks(this.level,this.i,this.env)}
 get hanging(){return this.rail&&chain(this.level,this.rail.i)}
 get task(){return this.flags[this.i]?null:this.items[this.parts[this.i]]}
 get location(){return regions[this.level][this.i]}
 get canFold(){return this.wet||this.hanging||!this.magnet}
 get winding(){return this.level===2&&this.i===1&&!this.flags[1]&&!this.rail}
 get lens(){return this.level===2&&this.i===2&&!!this.echo}
 get reflected(){if(this.locked)return this.locked;const c=this.base;return {x:2*c.x-this.x,y:this.y,z:2*c.z-this.z}}
 get puzzle(){return this.level===2&&this.i===3&&!this.flags[3]}
 get sync(){return abs(bellBeat(this.env))<.36}
 get nearby(){return this.items.find(p=>this.near(p,p.act==='freeze'?1.39:1.66))}
 get terrain(){
  if(this.wet)return null
  if(this.rail)return {h:this.y}
  let best=null
  const n=this.level
  const test=(p,r,i,key)=>{if(dist(this,p)<=r&&this.y>=p.y-.23&&(!best||p.y>best.h))best={h:p.y,i,key}}
  for(let i=Math.max(0,this.i-1);i<=Math.min(4,this.i+1);i++){
   if(i>this.i&&!this.flags[this.i])continue
   const c=center(n,i),x=this.x-c.x,z=this.z-c.z
   if(abs(x)<12){
    const y=top(n,i,x,z)
    if(y!=null&&this.y>=c.y+y-.23&&(!best||c.y+y>best.h))best={h:c.y+y,i}
    const active=bridgeOn(n,i,this.parts,this.flags)
    if(active||!(n===1&&(i===1||i===3||i===4)||n===2&&(i===2||i===4))){
     for(const p of stairs(n,i,this.env))if(p.phase==null||p.phase===this.phase||this.flags[i])test(p,p.r,i,'s'+p.j)
    }
    for(const p of marks(n,i,this.env)){
     if(p.act==='freeze'||n===1&&i===2&&p.j!==0&&!this.flags[i])continue
     if(n===2&&(i===0||i===4)&&p.phase!==this.phase&&!this.flags[i]&&!(i===0&&p.j<this.parts[i]))continue
     test(p,p.r,i,'p'+p.j)
    }
   }
   if(stepping(n,i)&&this.flags[i])for(const p of rocks(i))if(this.phase===p.phase&&this.y>=p.y-.23)test(p,1.94,this.i)
  }
  return best
 }
 near(p,r=1.61){return !!p&&dist(this,p)<r&&abs(this.y-p.y)<.85}
 get boarding(){
  return this.level===1&&this.i===2&&this.flags[2]&&!this.wet&&!this.rail&&this.ground&&this.near({...this.base,x:this.base.x+7,z:this.base.z-4.55},1.88)
 }
 get lake(){return this.level===2&&this.i===2&&!this.rail}
 get lakeStep(){
  if(!this.lake||this.glide||!this.ground)return ''
  if(this.flags[2])return 'e'
  const p=this.objective
  if(!this.near(p,1.31))return 'echo'
  if(this.parts[2]===2&&!this.locked)return 'freeze'
  if(p.phase!=null&&this.phase!==p.phase)return 'shift'
  return p.act
 }
 get lakeHint(){
  if(this.glide)return this.glide.board?'前往星轨':'前往'+this.glide.to.name
  if(this.flags[2])return '双镜已亮，点「星轨」出发'
  const p=this.objective,title=p.name.replace('双生','')
  if(!this.ground)return '落在'+title+'中央'
  if(!this.near(p,1.31))return '点「引路」去'+title
  if(this.parts[2]===2&&!this.locked)return '在北镜点「锁影」，影子会留在对岸'
  if(p.phase!=null&&this.phase!==p.phase)return '点「'+(this.phase?'金月':'蓝月')+'」换成'+(p.phase?'金月':'蓝月')
  return !this.parts[2]?'点「留影」唤醒倒影':'点「互动」点亮'+title
 }
 get garden(){return this.level===2&&this.i===0&&!this.rail}
 get gardenStep(){
  if(!this.garden||this.glide||!this.ground)return ''
  if(this.flags[0])return 'e'
  if(this.phase!==this.task.phase)return 'shift'
  return this.near(this.task)?'e':'echo'
 }
 glideTo(to,board=false){
  const {x,y,z}=this
  this.assisted=true;this.glide={x,y,z,to,board,t:0,duration:clamp(.38+dist(this,to)*.057,.6,1.23)}
  this.dir=[(to.x-x)/(dist(this,to)||1),(to.z-z)/(dist(this,to)||1)]
  this.vy=this.speed=this.dash=0;this.slam=this.ground=false;this.standing=null
  this.emit('jump')
  return true
 }
 get action(){
  if(this.wheelTime!=null||this.boarding)return {kind:'wheel'}
  if(!this.ground||this.rail)return null
  if(this.lake&&this.flags[2])return {kind:'ride',d:1,i:2}
  if(this.garden&&this.flags[0])return {kind:'ride',d:1,i:0}
  if(this.task&&(this.near(this.task)||this.nearby))return {kind:'task'}
  for(const d of [1,-1]){
   const i=this.i-(d<0?1:0)
   if(i<0||i>3||!this.flags[i]||stepping(this.level,i))continue
   if(this.near(route(this.level,i,d>0?0:1),1.78))return {kind:'ride',d,i}
  }
  return null
 }
 get objective(){
  if(this.wet){const p=target(this),c=this.base;return {...p,x:p.x+c.x,y:p.y+c.y+floor,z:p.z+c.z}}
  if(this.rail||this.wheelTime!=null)return null
  const i=this.i
  if(this.puzzle)return {...this.base,name:'三环同亮'}
  if(this.lens&&this.parts[2]===2&&!this.locked)return this.items[1]
  if(this.task){
   if(!this.i&&this.level===1)return {...this.base,name:'投递密码'}
   if(this.i===1&&this.level===2)return {...stairs(2,1)[this.parts[1]],name:this.task.name}
   return this.task
  }
  if(stepping(this.level,i)){
   const p=rocks(i).find(q=>q.x>this.x+1.4)
   return p?{...p,name:p.phase?'金色星阶':'蓝色星阶'}:{...route(this.level,i,1),name:'对岸'}
  }
  if(i<4)return {...route(this.level,i,0),name:chain(this.level,i)?'悬链':this.level===1?'雪橇':'星轨'}
  const p=motes(this.level,i).find((p,j)=>!this.collected.has(i*3+j))
  return p?{...p,name:'光灵'}:null
 }
 get hint(){
  if(this.wheelTime!=null)return '乘坐摩天轮 · 拖动环顾，互动可提前下车'
  if(this.boarding)return '摩天轮已通电 · 按互动登上金色吊篮'
  if(this.wet)return depthHint(this)
  const p=this.task,a=this.action,j=this.parts[this.i]
  if(this.lake)return this.lakeHint
  if(this.garden){
   if(this.glide)return this.glide.board?'正在登上星轨':'飞向'+p.name+'台'
   if(!p)return '三月已亮 · 点「星轨」去钟摆回廊'
   const prefix=(j+1)+'/3　'+p.name+'台 · '
   if(this.phase!==p.phase)return prefix+'点「'+(this.phase?'金月':'蓝月')+'」切到'+(p.phase?'金月':'蓝月')
   if(!this.ground)return prefix+'落在光圈中'
   return prefix+(this.near(p)?'点「互动」点亮':'跳上光圈或点「引路」')
  }
  if(this.rail){
   const r=this.rail,g=r.checks[r.next]
   if(this.level===2&&g)return (r.next+1)+'/2　'+(g.side?'金':'蓝')+'门 · '+(this.phase===g.side?'保持当前月相':'点「'+(this.phase?'金月':'蓝月')+'」切换')
   if(this.hanging&&g)return '换到'+(g.side?'红':'蓝')+'链 · 切成异色极 · '+(abs(g.t-r.t)<.135?'现在跳跃！':'接近时跳跃')
   if(this.hanging)return '悬链已接通 · 准备靠岸'
   return !g?'前方靠岸 · 冲刺加速':g.type==='lane'?'前方木栅 · 靠'+(g.side*r.d>0?'右':'左')+'走':g.type==='jump'?'横杆 · 靠近时跳跃':'穿过星门前切成'+(g.side?'金月':'蓝月')
  }
  if(a?.kind==='ride'&&(!p||a.d>0))return '按互动'+(chain(this.level,a.i)?'挂上悬链':this.level===1?'乘雪橇':'乘星轨')+(a.d>0?'出发':'返回')
  if(this.level===1&&this.i===2&&this.flags[2]&&this.near(this.items[0]))return '从这里再次下砸，可以返回冰下寻宝'
  if(!p)return this.i===4?'点地名查看路线，或寻找光灵':stepping(this.level,this.i)?'看星阶的颜色，落地前切换月相':'去前方金环，按互动出发'
  if(this.level===1)return [
   '邮戳顺序：日光、炉火、松针 · '+j+'/3',
   !j?'跳上西钟台，留影拉紧绳索升起木桥':this.near(p)?(this.sync?'钟锤居中！现在按互动':'等摆锤划过中心 · 可用定时'):'踏上亮起的木桥，去东钟台',
   '跳到蓝冰上方，空中下砸潜入水底',
   !j?'登上左侧绞盘，互动启动升降台':this.freeze?'跳上高台，靠近飞星互动':'乘升降台上山，定住飞星再互动',
   !j?'留影压住树根的雪花纹章':j===1?'沿树旁亮起的木台向上，点亮树灯':'从树灯后方绕到顶层，挂上星星'
  ][this.i]
  return [
   '同色平台才能落脚 · '+p.name+' · '+(p.phase?'金月':'蓝月'),
   (j?'金星入东环':'蓝星入西环')+'时定住，同色互动 · '+(this.reverse?'回拨中':'错过可回拨'),
   '',
   '下砸会翻转相邻环 · '+[1,2,4].map(b=>this.dials&b?'◆':'◇').join('  ')+' · 全亮解锁',
   !j?'切金月，跳上潮汐之眼留影':j===1?'切蓝月，借上升气流跳上鲸背互动':'向星门跳，落地前切金月并互动'
  ][this.i]
 }
 fail(msg){this.emit('tip',msg);return false}
 solve(key){
  const i=this.i,n=this.level,k=this.parts[i],p=this.task,b=this.nearby
  if(!p&&this.ground&&n===1&&i===2&&key==='slam'&&this.near(this.items[0])){
   dive(this);return true
  }
  if(!p||!this.ground)return false
  if(this.puzzle&&b&&key==='slam'){
   this.dials^=[3,7,6][b.j];this.impact=.38;this.emit('tone',b.j)
   if(this.dials!==7){this.emit('camp');this.emit('tip','相邻的星环也反转了');return true}
  }else{
   if(!this.near(p)){
    if(n===1&&i===0&&b&&key==='e')return this.fail('邮戳不符 · 日光、炉火、松针分别对应哪种颜色？')
    return false
   }
   if(p.phase!==undefined&&this.phase!==p.phase)return this.fail('切换到'+(p.phase?'金月':'蓝月'))
   if(p.act==='freeze'){
    if(!this.freeze)return this.fail('先按定时')
    if(n===2&&dist(p,stairs(n,i)[k])>1.66)return this.fail('彗星没有对准星环，再试一次')
   }
   if(key!==(p.act==='freeze'?'e':p.act))return this.fail(this.hint)
   if(n===1&&i===1&&k&&!this.sync)return this.fail('没对上钟摆，等它回到中间')
   if(n===2&&i===2&&k&&(!this.lens||!this.near(p,1.32)||dist(this.reflected,stairs(n,i)[0])>1.32||k===2&&!this.locked))return this.fail('移动到镜台中央，让对岸的影子也站稳')
   if(n===1&&i===2){dive(this);return true}
   if(p.act==='echo')this.echo={...p}
  }
  if(this.garden&&this.assisted)this.moonLook=.66
  this.parts[i]=this.puzzle?3:k+1;this.impact=.34
  if(this.parts[i]===this.items.length){
   this.flags[i]=true;this.echo=null
   this.emit(i===4?'final':'seal',i)
  }else{this.emit('tone',p.j);this.emit('tip',this.lake?(k?'北镜已亮':'看对岸，影子会跟着你移动'):p.act==='echo'?'留影已就位':p.name+'已启动');this.emit('camp')}
  return true
 }
 disembark(){
  const c=this.base
  Object.assign(this,{x:c.x+6.42,z:c.z-4.55,y:c.y+top(1,2,6.42,-4.55),wheelTime:null,ground:true,vy:0,speed:0,yaw:1.54,pitch:0})
  this.emit('land')
 }
 press(k){
  if(this.glide)return false
  if(this.lake&&this.ground){
   if(this.flags[2]&&k==='e'&&!this.near(route(2,2,0),1.78))return this.glideTo(route(2,2,0),true)
   if(!this.flags[2]&&k==='echo'&&!this.near(this.objective,1.31))return this.glideTo(this.objective)
   if(k==='freeze'){
    if(this.lakeStep!=='freeze')return this.fail(this.lakeHint)
    this.locked=this.reflected;this.emit('tone',2);this.emit('tip','影子已锁定，可以慢慢走');return true
   }
  }
  if(this.lake&&k==='freeze')return false
  if(this.garden&&this.ground){
   if(!this.flags[0]&&k==='echo'){
    if(this.phase!==this.task.phase||this.near(this.task))return this.fail(this.hint)
    return this.glideTo(this.task)
   }
   if(this.flags[0]&&k==='e'&&!this.near(route(2,0,0),1.78))return this.glideTo(route(2,0,0),true)
  }
  if(this.wheelTime!=null){if(k==='e'){this.disembark();return true}return false}
  if(k==='e'&&this.boarding){
   Object.assign(this,{wheelTime:0,x:this.base.x+8.49,y:this.base.y+.77,z:this.base.z-4.55,ground:false,vy:0,speed:0,dash:0,yaw:0,pitch:0,dir:[-1,0]})
   this.emit('tone',1);return true
  }
  if(this.wet&&k!=='dash'&&k!=='freeze')return command(this,k)
  if(this.hanging){
   const r=this.rail,g=r.checks[r.next]
   if(k==='shift'){this.pole=1-this.pole;return true}
   if(k==='jump'&&g){
    if(abs(g.t-r.t)>.135)return this.fail('等两条链靠近，再跳跃')
    if(this.pole===g.side)return this.fail('同色会弹开，先切换到异色磁极')
    r.jump=1;r.next++;this.emit('jump');return true
   }
   return false
  }
  if(this.rail){
   if(k==='dash'){this.rail.boost=.6;this.emit('boost');return true}
   if(k==='jump'&&!this.rail.jump){this.rail.jump=1;this.emit('jump');return true}
   if(k!=='shift'||this.level!==2)return false
  }
  if(k==='shift'){
   if(this.level===2){this.phase=1-this.phase;this.emit('tip',this.phase?'金月':'蓝月')}
   else if(!this.magnet){this.magnet=3;this.emit('tip','铃声吸引附近的光灵')}else return false
   this.emit('shift',false);return true
  }
  if(k==='jump'&&(this.ground||this.grace>0||this.air<2)){
   this.air=this.ground||this.grace>0?1:this.air+1;this.grace=0;this.ground=false;this.slam=false;this.standing=null
   this.vy=this.level===2&&this.i===4&&this.echo&&abs(this.x-this.base.x+2.45)<1.5?11.4:8.4;this.emit('jump');return true
  }
  if(k==='dash'&&!this.cool){this.cool=.86;this.dash=.19;this.emit('boost');return true}
  if(k==='slam'&&!this.ground){this.vy=-17;this.slam=true;return true}
  if(k==='freeze'&&!this.freezeCD){
   this.freeze=4;this.freezeCD=5.5;this.emit('tone',2);return true}
  if(k==='echo'&&this.winding){
   this.reverse=!this.reverse;this.freeze=0;this.freezeCD=0
   this.emit('tip',this.reverse?'回拨中 · 彗星进入光圈时按定时':'顺行 · 彗星进入光圈时按定时')
   return true
  }
  if(k==='echo'||k==='e'){
   const a=this.action
   if(k==='e'&&a?.kind==='ride'){
    const checks=gates(this.level,a.i);if(a.d<0)checks.reverse()
    this.rail={...a,t:a.d>0?0:1,lane:0,jump:0,boost:0,next:0,checks}
    if(this.hanging){this.pole=1;checks[0].side=1;checks[1].side=0}
    this.ground=false;this.dash=0;this.emit('grind');return true
   }
   if(a?.kind==='task')return this.solve(k)
   return this.fail(this.hint)
  }
  return false
 }
 tick(dt,u=0,v=0){while(dt>1e-7){const d=Math.min(1/90,dt);this.step(d,u,v);dt-=d}}
 ride(dt,u){
  const r=this.rail
  r.t=clamp(r.t+dt*r.d*(r.boost?.29:.163),0,1);r.boost=Math.max(0,r.boost-dt)
  if(!this.hanging)r.lane=clamp(r.lane+u*dt*r.d*4.6,-2,2);r.jump=Math.max(0,r.jump-dt*1.08)
  const g=r.checks[r.next]
  if(g&&(r.t-g.t)*r.d>=0){
   if(this.hanging){
    r.t=g.t-r.d*.015
   }else if(g.type==='jump'?sin(PI*r.jump)<.38:g.type==='phase'?g.side!==this.phase:r.lane*g.side<.48){
    r.t=clamp(g.t-r.d*.235,.02,.98);r.boost=0;r.jump=0;this.hit=.45
    this.emit('tip',g.type==='lane'?'移到灯笼一侧再过栅栏':g.type==='jump'?'离横杆一辆雪橇时起跳':'穿门前切换月相')
   }else{r.next++;this.emit('tone',r.next)}
  }
  const p=route(this.level,r.i,r.t),q=route(this.level,r.i,r.t+.005*r.d)
  if(this.hanging){
   const to=r.next===1?1:-1
   r.lane+=(to*1.35-r.lane)*(1-Math.exp(-dt*7))
  }
  Object.assign(this,p);this.z+=r.lane*sin(PI*r.t);this.y+=1.95*sin(PI*r.jump)
  const a=Math.atan2(q.z-p.z,q.x-p.x)
  this.dir=[cos(a),sin(a)];this.yaw+=Math.atan2(sin(a-this.yaw),cos(a-this.yaw))*(1-Math.exp(-dt*6))
  if(r.t===0||r.t===1){
   this.i=r.i+r.t;this.rail=null;this.ground=true;this.yaw=r.d===1?0:PI;this.vy=0;this.speed=0
   this.y=this.base.y+top(this.level,this.i,this.x-this.base.x,0)
   this.resume();this.emit('land');this.emit('arrive',this.i)
  }
 }
 step(dt,u,v){
  this.clock+=dt
  for(const k of ['freeze','freezeCD','dash','cool','impact','pulse','hit','magnet','grace'])this[k]=Math.max(0,this[k]-dt)
  const old=this.env
  if(!this.freeze)this.env+=this.reverse&&this.winding?-dt:dt
  if(u||v)this.moonLook=0
  if(this.garden&&this.moonLook>0&&!this.glide){
   const target=this.task,angle=target?Math.atan2(target.z-this.z,target.x-this.x):0
   this.yaw+=Math.atan2(sin(angle-this.yaw),cos(angle-this.yaw))*(1-Math.exp(-dt*5.6))
   this.moonLook-=dt
  }
  if(this.glide){
   this.moonLook=0
   const g=this.glide,u=g.t=Math.min(1,g.t+dt/g.duration),a=u*u*(3-2*u)
   this.x=g.x+(g.to.x-g.x)*a;this.z=g.z+(g.to.z-g.z)*a
   this.y=g.y+(g.to.y-g.y)*a+sin(PI*u)*(g.board?1.15:1.9)
   const aim=g.board||this.lake?0:Math.atan2(this.dir[1],this.dir[0])
   this.yaw+=Math.atan2(sin(aim-this.yaw),cos(aim-this.yaw))*(1-Math.exp(-dt*5))
   if(u===1){
    this.glide=null;this.ground=true;this.air=0;this.vy=0;this.emit('land')
    if(g.board)this.press('e')
   }
   return
  }
  if(this.wheelTime!=null){
   this.wheelTime+=dt
   if(this.wheelTime>=15)return this.disembark()
   const a=this.wheelTime*PI*2/15,c=this.base
   this.x=c.x+8.49;this.y=c.y+.77+5.4*(1-cos(a));this.z=c.z-4.55+5.4*sin(a)
   return
  }
  if(this.wet)return swim(this,dt,u,v)
  if(this.rail)this.ride(dt,u)
  else{
   if(this.ground&&this.standing==='s0'&&this.level===1&&this.i===3)this.y+=1.48*(sin(this.env*1.03)-sin(old*1.03))
   if(this.ground&&this.standing==='p1'&&this.level===2&&this.i===4)this.x+=1.15*(sin(this.env*.7)-sin(old*.7))
   const m=Math.max(1,hypot(u,v)),a=this.yaw
   let dx=(-v*cos(a)-u*sin(a))/m,dz=(u*cos(a)-v*sin(a))/m
   this.speed=hypot(dx,dz)
   if(this.speed>.025&&!this.dash)this.dir=[dx/this.speed,dz/this.speed]
   if(this.dash)[dx,dz]=this.dir
   this.x+=dx*dt*(this.dash?15:5.6);this.z+=dz*dt*(this.dash?15:5.6)
   const q=this.terrain,was=this.ground
   this.vy-=dt*(this.level===2?10:22);this.y+=this.vy*dt;this.ground=false
   if(q&&this.vy<=0&&this.y<=q.h+(was?.14:0)&&this.y>q.h-.48){
    this.ground=true;this.air=0;this.y=q.h;this.vy=0;this.grace=.11;this.standing=q.key
    if(q.i!==this.i){this.i=q.i;this.resume();this.emit('arrive',q.i)}
    if(!was){this.emit(this.slam?'crash':'land');if(this.slam)this.solve('slam');this.slam=false}
    if(this.speed&&(this.stepTime-=dt)<=0){this.emit('step');this.stepTime=.3}
   }
   if(this.wet)return
   if(this.y<this.base.y-5){this.reset();this.hit=.36;this.emit('tip','回到了'+this.location);return}
  }
  for(const i of [this.i,this.i-1])if(i>=0)motes(this.level,i).forEach((p,j)=>{
   const id=i*3+j
   if(!this.collected.has(id)&&dist(this,p)<(this.magnet?4.5:1.25)&&abs(p.y-this.y)<2.25){this.collected.add(id);this.emit('light')}
  })
 }
}
