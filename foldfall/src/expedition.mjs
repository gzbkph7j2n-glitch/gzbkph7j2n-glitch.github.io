import {clamp} from './valley.mjs'
export const chapters=['风谷群岛','圣诞雪镇','月海星宫']
export const regions=[null,['雪松邮局','双铃广场','冰封湖','极光山巅','平安夜之树'],['月相庭','流星湾','双星镜','星盘塔','鲸歌神殿']]
const {sin,cos,PI,hypot,abs}=Math
export const center=(n,i)=>({x:i*34,y:(n===1?[0,-4,-7,-5,-9]:[0,4,7,11,16])[i],z:[0,-8,5,-6,0][i]})
export const route=(n,i,t)=>{
 const a=center(n,i),b=center(n,i+1),f=sin(t*PI)
 return {x:a.x+6.5+21*t,z:a.z+(b.z-a.z)*t+(i%2?-1:1)*(stepping(n,i)?1:4)*f,y:a.y+(b.y-a.y)*t+f*(n===1?2.3+1.8*sin(2*t*PI):stepping(n,i)?2.5:5)}
}
export const stepping=(n,i)=>n===2&&(i===1||i===3)
export const rocks=i=>[.2,.4,.6,.8].map((t,k)=>({...route(2,i,t),phase:k%2}))
// offsets, elevation, action, name
const snow=[
 [[-2,-3,0,'e','红礼盒'],[0,3,0,'e','绿礼盒'],[3,-1,0,'e','金礼盒']],
 [[-2,-2,0,'echo','银铃'],[2,2,0,'e','金铃']],
 [[-2,2,0,'slam','冰晶'],[0,-3,0,'slam','冰晶'],[3,1,0,'slam','冰晶']],
 [[0,0,0,'freeze','飞星']],
 [[-2,3,0,'e','彩灯'],[-1,-3,0,'e','花环'],[1,0,0,'e','树顶星']]
]
const moon=[
 [[-2,-2,1.05,'e','新月',0],[1,2,1.75,'e','满月',1],[4,-1,2.45,'e','残月',0]],
 [[0,0,0,'freeze','流星']],
 [[-2,3,0,'echo','蓝星',0],[2,-3,0,'e','金星',1]],
 [[-2,-2,1.2,'slam','内环',1],[0,2,2.1,'slam','中环',0],[3,-1,2.9,'slam','外环',1]],
 [[-2,2,1.7,'e','鲸歌',1],[1,-2,3,'e','潮声',0],[4,0,4.2,'e','星门',1]]
]
export function marks(n,i,env=0){
 const c=center(n,i)
 return (n===1?snow:moon)[i].map(([x,z,y,act,name,phase],j)=>{
  if(act==='freeze'){x=3.5*cos(env*1.17);z=3.5*sin(env*1.17)}
  return {x:x+c.x,y:y+c.y,z:z+c.z,act,name,phase,j}
 })
}
export function motes(n,i){
 const c=center(n,i)
 return [[-4,3.8],[3,-4.6],[-3,-4]].map(([x,z],k)=>{
  if(k===2&&i<4){
   const p=route(n,i,stepping(n,i)?.6:.55)
   if(!stepping(n,i))p.z+=i%2?-1.6:1.6
   return p
  }
  return {x:c.x+x,z:c.z+z,y:c.y}
 })
}
const prompts={e:'互动',echo:'留影',slam:'跳起下砸',freeze:'定时后互动'}
const distance=(p,q)=>hypot(p.x-q.x,p.z-q.z)
export class Expedition{
 constructor(n,file={},emit=()=>{}){
  this.level=n;this.emit=emit;this.flags=regions[n].map((_,i)=>!!file.flags?.[i])
  this.collected=new Set(file.collected||[])
  this.i=clamp(file.i|0,0,4)
  this.phase=file.phase===1?1:0
  this.parts=regions[n].map((_,i)=>this.flags[i]?marks(n,i).length:clamp(file.parts?.[i]|0,0,marks(n,i).length-1))
  this.clock=this.env=this.stepTime=this.fold=0;this.side=false
  this.reset()
 }
 save(){return {flags:this.flags,parts:this.parts,collected:[...this.collected],i:this.i,phase:this.phase}}
 reset(){
  const c=this.base
  Object.assign(this,{...c,x:c.x-5.25,speed:0,vy:0,air:0,dir:[1,0],ground:true,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:false,impact:0,hit:0,echo:null,magnet:0})
  if(this.parts[this.i]===1&&this.items[0].act==='echo')this.echo=this.items[0]
 }
 get base(){return center(this.level,this.i)}
 get items(){return marks(this.level,this.i,this.env)}
 get task(){return this.items[this.parts[this.i]]}
 get location(){return regions[this.level][this.i]}
 get canFold(){return !this.magnet}
 get terrain(){
  if(this.rail)return {h:this.y}
  let best=null
  const test=(p,r,i)=>{if(distance(this,p)<=r&&(!best||p.y>best.h))best={h:p.y,i}}
  for(let i=Math.max(0,this.i-1);i<=Math.min(4,this.i+1);i++){
   const c=center(this.level,i)
   test(c,8.1,i)
   if(this.level===2){
    for(let p of marks(2,i,this.env))if(p.y>c.y&&this.y>=p.y-.23)test(p,1.54,i)
    if(stepping(2,i)&&this.flags[i])for(const p of rocks(i))if(this.phase===p.phase&&this.y>=p.y-.23)test(p,1.94,this.i)
   }
  }
  return best
 }
 near(p,r=1.58){return !!p&&distance(this,p)<r&&abs(this.y-p.y)<1}
 get action(){
  if(!this.ground||this.rail)return null
  if(this.near(this.task))return {kind:'task'}
  for(const d of [1,-1]){
   const i=this.i-(d<0?1:0)
   if(i<0||i>3||!this.flags[i]||stepping(this.level,i))continue
   if(this.near(route(this.level,i,d>0?0:1),1.82))return {kind:'ride',d,i}
  }
  return null
 }
 get objective(){
  if(this.rail)return null
  if(this.task)return this.task
  const i=this.i
  if(stepping(this.level,i)){
   const p=rocks(i).find(q=>q.x>this.x+1.4)
   return p?{...p,name:p.phase?'金色星阶':'蓝色星阶'}:{...route(2,i,1),name:'对岸'}
  }
  if(i<4)return {...route(this.level,i,0),name:this.level===1?'雪橇':'星轨'}
  const p=motes(this.level,i).find((p,j)=>!this.collected.has(i*3+j))
  return p?{...p,name:'光灵'}:null
 }
 get hint(){
  const p=this.task,a=this.action
  if(this.rail)return '左右移动收集光灵　·　冲刺加速'
  if(a?.kind==='ride'&&(!p||a.d>0))return '按互动'+(this.level===1?'乘雪橇':'乘星轨')+(a.d>0?'出发':'返回')
  if(this.level===2){
   for(let k of [1,3])if(k===this.i&&this.flags[k]&&this.x>34*k+5&&this.x<34*(k+1)-5)
    return this.objective.name==='对岸'?'跳向对岸的星门':('跳向'+this.objective.name+'，落地前切成同色')
  }
  if(!p)return this.i===4?'点地名切换关卡，或继续找光灵':stepping(this.level,this.i)?'去前方蓝色星阶，跳跃切换月相':'走到前方金环，按互动出发'
  if(p.act==='freeze')return this.freeze?'靠近'+p.name+'，按互动捕获':'靠近旋转的'+p.name+'，按定时让它停住'
  let phase=p.phase===undefined?'':p.phase===this.phase?'':('切换到'+(p.phase?'金月':'蓝月')+' · ')
  const count=this.items.length>1?' '+(this.parts[this.i]+1)+'/'+this.items.length:''
  return phase+p.name+count+' · '+(p.act==='echo'?'站在光圈里留影':p.act==='slam'?'在光圈上方跳起下砸':p.y>this.y+.45?'跳上石台互动':'靠近光柱按互动')
 }
 solve(k){
  let p=this.task
  if(!this.near(p)||!this.ground)return false
  if(p.phase!==undefined&&this.phase!==p.phase){this.emit('tip','切换到'+(p.phase?'金月':'蓝月'));return false}
  if(p.act==='freeze'&&!this.freeze){this.emit('tip','先按定时');return false}
  if(k!==(p.act==='freeze'?'e':p.act)){this.emit('tip',prompts[p.act]);return false}
  if(p.act==='echo')this.echo={...p}
  this.parts[this.i]++
  this.impact=.34
  if(!this.task){
   this.flags[this.i]=true;this.echo=null
   this.emit(this.i===4?'final':'seal',this.i)
  }else{this.emit('tone',p.j);this.emit('tip',p.act==='echo'?'影子留下了，去另一边互动':p.name+'已点亮');this.emit('camp')}
  return true
 }
 press(k){
  if(this.rail){if(k==='dash'){this.rail.boost=1;this.emit('boost');return true}return false}
  if(k==='shift'){
   if(this.level===2){this.phase=1-this.phase;this.emit('tip',this.phase?'金月':'蓝月')}
   else if(!this.magnet){this.magnet=3;this.emit('tip','铃声吸引附近的光灵')}else return false
   this.emit('shift',false);return true
  }
  if(k==='jump'&&(this.ground||this.air<2)){this.air=this.ground?1:this.air+1;this.ground=false;this.vy=8.4;this.slam=false;this.emit('jump');return true}
  if(k==='dash'&&!this.cool){this.cool=.86;this.dash=.19;this.emit('boost');return true}
  if(k==='slam'&&!this.ground){this.vy=-17;this.slam=true;return true}
  if(k==='freeze'&&!this.freezeCD){this.freeze=4;this.freezeCD=5.5;this.emit('tone',2);return true}
  if(k==='echo'||k==='e'){
   const a=this.action
   if(k==='e'&&a?.kind==='ride'){
    this.rail={...a,t:a.d>0?0:1,lane:0,boost:0};this.ground=false;this.dash=0;this.emit('grind');return true
   }
   if(a?.kind==='task')return this.solve(k)
   this.emit('tip',this.hint)
  }
  return false
 }
 tick(dt,u=0,v=0){while(dt>1e-7){const d=Math.min(1/90,dt);this.step(d,u,v);dt-=d}}
 step(dt,u,v){
  this.clock+=dt
  for(const k of ['freeze','freezeCD','dash','cool','impact','hit','magnet'])this[k]=Math.max(0,this[k]-dt)
  if(!this.freeze)this.env+=dt
  if(this.rail){
   const r=this.rail
   r.t=clamp(r.t+dt*r.d*(r.boost?.49:.255),0,1);r.boost=Math.max(0,r.boost-dt)
   r.lane=clamp(r.lane+u*dt*r.d*3.8,-2,2)
   const p=route(this.level,r.i,r.t),q=route(this.level,r.i,r.t+.005*r.d)
   Object.assign(this,p);this.z+=r.lane*sin(PI*r.t)
   const a=Math.atan2(q.z-p.z,q.x-p.x)
   this.dir=[cos(a),sin(a)];this.yaw+=Math.atan2(sin(a-this.yaw),cos(a-this.yaw))*(1-Math.exp(-dt*6))
   if(r.t===0||r.t===1){
    this.i=r.i+r.t;this.rail=null;this.ground=true;this.yaw=r.d===1?0:PI;this.vy=0;this.speed=0
    this.emit('land');this.emit('arrive',this.i)
   }
  }else{
   const m=Math.max(1,hypot(u,v)),a=this.yaw
   let dx=(-v*cos(a)-u*sin(a))/m,dz=(u*cos(a)-v*sin(a))/m
   this.speed=hypot(dx,dz)
   if(this.speed>.025&&!this.dash)this.dir=[dx/this.speed,dz/this.speed]
   if(this.dash)[dx,dz]=this.dir
   this.x+=dx*dt*(this.dash?15:5.6);this.z+=dz*dt*(this.dash?15:5.6)
   const q=this.terrain,was=this.ground
   this.vy-=dt*(this.level===2?10:22);this.y+=this.vy*dt;this.ground=false
   if(q&&this.vy<=0&&this.y<=q.h&&this.y>q.h-.48){
    this.ground=true;this.air=0;this.y=q.h;this.vy=0
    if(q.i!==this.i){this.i=q.i;this.emit('arrive',q.i)}
    if(!was){this.emit(this.slam?'crash':'land');if(this.slam)this.solve('slam');this.slam=false}
    if(this.speed&&(this.stepTime-=dt)<=0){this.emit('step');this.stepTime=.3}
   }
   if(this.y<this.base.y-5){this.reset();this.hit=.36;this.emit('tip','回到了'+this.location);return}
  }
  for(const i of new Set([this.i,this.i-1]))if(i>=0)motes(this.level,i).forEach((p,j)=>{
   const id=i*3+j
   if(!this.collected.has(id)&&distance(this,p)<(this.magnet?4.5:1.25)&&abs(p.y-this.y)<2){this.collected.add(id);this.emit('light')}
  })
 }
}

