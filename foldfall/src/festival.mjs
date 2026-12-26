import {dial,courtBlocks,readStars} from './court.mjs'
export {dial}
import {trees,walkZ} from './skyway.mjs'
// Distances shared between the renderer, skating physics and the atlas.
const {abs,sin,cos,PI,hypot,min,max}=Math
export const visits=[
 ['钟楼长街',-177,222,.055],['鲸歌八音盒',-150,247,PI/2],
 ['霜华空中花园',-268,225,PI],['星环天文台',-492,225,PI],
 ['糖霜面包坊',-211.4,210,-1.55],['冰桥东坡',-250,206,PI],['树冠云桥',-320,walkZ(-320),PI],['冰浪冲浪',338,371,0]]
export const gates=[[-302,225],[-331,225],[-360,225],[-389,225],[-418,225],[-447,225]]
export const carousel=[-150,267]
export const market=[[-169,269],[-131,269],[-150,286]]
export const festivalBlocks=[
 ...market.map(([x,z])=>[x,z,2.45]),[...carousel,7.4],
 ...[-1,1].map(d=>[-118,225+d*8.7,2.2]),
 ...courtBlocks,
 ...trees.map(([x,z,h])=>[x,z,h*.114+1]),
 ...[-267,-283,-297,-455,-471,-483].flatMap(x=>[[x,walkZ(x)-2.1,.72],[x,walkZ(x)+2.1,.72]]),
 ...gates.flatMap(([x,z])=>[[x,z-6.4,1],[x,z+6.4,1]])
]
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
function lake(x,z){return hypot(x+552,z-225)}
export function westBasin(x,z){
 if(x> -182||x< -685||z<101||z>349)return 0
 return max(smooth((119-lake(x,z))/48),smooth((-x-182)/42)*smooth((x+565)/49)*smooth((77-abs(z-225))/48))
}
export function westIce(x,z){
 if(x> -175||x< -623||abs(z-225)>75)return 0
 return max(smooth((57-lake(x,z))/9),smooth((-x-175)/32)*smooth((x+555)/28)*smooth((14-abs(z-225-2.4*sin(x*.07)))/5))
}
export function festivalTick(s){
 if(s.skyway||s.x> -112||s.z<150||s.z>315)return
 const r=hypot(s.x-carousel[0],s.z-carousel[1])
 if(r>8&&r<17&&s.speed>2){
  const note=Math.floor((Math.atan2(s.z-carousel[1],s.x-carousel[0])+PI)*4/PI)%8
  if(s.note!==note){s.note=note;s.emit('tone',[0,1,2,1,0,2,1,2][note]);s.musicUntil=s.env+3}
 }else s.note=-1
 if(s.x< -280&&s.x> -470&&abs(s.z-225)<6.1&&s.speed>1){
  for(let j=0;j<gates.length;j++){
   if(abs(gates[j][0]-s.x)>1.25||s.rings.has(j))continue
   s.rings.add(j);s.emit('tone',j)
   if(s.rings.size===gates.length){s.emit('tip','六盏星灯已亮，向西去看流星雨');s.starsUntil=s.env+35}
  }
 }
 if(s.x< -490)readStars(s)
 if(hypot(s.x+552,s.z-225)<6&&s.env>s.nextLaunch&&s.ground&&!s.park){
  s.vy=17.4;s.ground=false;s.nextLaunch=s.env+3.5;s.starsUntil=max(s.starsUntil,s.env+14)
  s.emit('tone',2);s.emit('tip','星盘弹跳 · 抬头看流星雨')
 }
}
export function festivalHint(s){
 if(hypot(s.x+150,s.z-267)<24)return '绕鲸鱼转一圈，滑过琴键奏乐'
 if(s.skyway)return '沿冰桥滑行　·　刹车驻足，点相机拍全景'
 if(s.x> -255&&s.x< -242&&abs(s.z-206)<6)return '向前上桥，穿越擎天树冠'
 if(abs(s.z-225)<40&&s.x< -265&&s.x> -473)return s.rings.size===6?'穿过花园，滑向星盘':'穿过星门点灯　'+s.rings.size+' / 6'
 if(hypot(s.x+552,s.z-225)<79)return s.signs.size===3?'滑向中央金色星盘，跃起看流星雨':'滑过三枚蓝色星印点亮星座　'+s.signs.size+' / 3'
 return ''
}
