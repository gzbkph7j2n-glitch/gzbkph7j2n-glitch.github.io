// All positions measured in the submerged chamber's frame.
import {clamp} from './valley.mjs'
export const floor=-28
export const cache={x:-4,y:1,z:-4,name:'沉船宝箱'},pearl={x:-8,y:5,z:7,name:'藏珍贝'}
export const rails=[
 {x:1,y:2,z:-4,end:7,pole:0,name:'海床灯'},
 {x:7,y:6,z:4,end:-2,pole:1,name:'浮冰灯'}
]
export const launch={x:9,y:8,z:0,name:'升流井'}
export function basin(s){
 const c=s.base
 return {x:s.x-c.x,y:s.y-c.y-floor,z:s.z-c.z}
}
const range=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
export function target(s){
 if(!s.found)return cache
 let best,score=Infinity
 for(const [j,r] of rails.entries()){
  if(s.cells[j]===1)continue
  const v={...r,x:r.x+(r.end-r.x)*s.cells[j],j}
  const d=range(v,basin(s))
  if(d<score){score=d;best=v}
 }
 return best||launch
}
export function depthHint(s){
 const p=target(s),a=basin(s),dy=p.y-a.y
 if(range(a,pearl)<2&&!s.pearl)return '隐藏的珍珠贝 · 互动取出夜明珠'
 if(range(a,p)<(p.j==null?2.1:3.85)){
  if(p===cache)return '互动打开沉船宝箱'
  if(p===launch)return '两盏灯已亮 · 互动乘水流回到东岸'
  if(Math.abs(p.y-a.y)>1.6||Math.abs(a.z-p.z)>2)return '游到磁轨旁，和磁芯保持同一高度'
  if(Math.abs(a.x-p.x)<.48)return '沿轨道游到磁芯的一侧'
  const rear=(a.x-p.x)*(p.end-p.x)<0
  return (p.pole?'红':'蓝')+'芯 · '+(rear?'后方同色推':'前方异色拉')+' · 切极后互动'
 }
 return (dy>1.3?'上浮':dy< -1.3?'下潜':'平游')+' · '+(p===cache?'找沉船的金光':p===launch?'前往上升水流':'靠近'+(p.pole?'红':'蓝')+'芯，向灯座推拉')+' · '+Math.round(range(a,p))+' 米'
}
export function dive(s){
 const c=s.base
 Object.assign(s,{x:c.x-9,y:c.y+floor+8,z:c.z,wet:true,ground:false,slam:false,vy:0,dash:0,air:0,yaw:0,pitch:0,standing:null})
 s.emit('tip','冰下藏湾 · 上浮和下潜可以连续点按')
}
export function command(s,k){
 const p=target(s),a=basin(s)
 if(k==='jump'||k==='slam'){s.vy=k==='jump'?6:-6;return true}
 if(k==='shift'){s.pole=1-s.pole;s.emit('tip',s.pole?'红极 · 红推蓝拉':'蓝极 · 蓝推红拉');return true}
 if(k==='echo'){s.emit('tip','水下寻宝 · '+(s.pearl?'已找到夜明珠':'右侧珊瑚礁里还有一颗夜明珠'));return true}
 if(k!=='e')return false
 if(range(a,pearl)<2&&!s.pearl){s.pearl=true;s.emit('tone',2);s.emit('camp');s.emit('tip','拿到了夜明珠 · 提灯多了一圈珠光');return true}
 if(range(a,p)>(p.j==null?2.1:3.85))return s.fail(depthHint(s))
 if(p===cache){s.found=true;s.emit('camp');s.emit('tip','得到极性罗盘 · 同色排斥，异色吸引');return true}
 if(p===launch){
  const c=s.base;s.wet=false;s.parts[2]=3;s.flags[2]=true
  Object.assign(s,{x:c.x+5.9,y:c.y,z:c.z,vy:0,ground:true,yaw:0,pitch:0,dash:0})
  s.emit('seal',2);s.emit('tip','冰湾恢复供电 · 左侧栈台可乘摩天轮');return true
 }
 if(Math.abs(a.y-p.y)>1.6||Math.abs(a.z-p.z)>2)return s.fail(depthHint(s))
 if(Math.abs(a.x-p.x)<.48)return s.fail('沿着轨道游到磁芯前方或后方')
 const dir=Math.sign((a.x-p.x)*(p.end-p.x))*(p.pole===s.pole?-1:1)
 s.cells[p.j]=clamp(s.cells[p.j]+dir*.5,0,1)
 s.pulse=.5;s.pull=p.j;s.emit('tone',p.j);s.emit('camp')
 s.emit('tip',s.cells[p.j]===1?p.name+'已通电':dir>0?'跟上磁芯，再送一段':'磁芯反向了 · 切换磁极或换一边')
 return true
}
export function swim(s,dt,u,v){
 const a=basin(s),r=Math.max(1,Math.hypot(u,v)),d=s.yaw
 let x=(-v*Math.cos(d)-u*Math.sin(d))/r,z=(u*Math.cos(d)-v*Math.sin(d))/r
 s.speed=Math.hypot(x,z)
 if(s.speed>.02)s.dir=[x/s.speed,z/s.speed]
 if(s.dash)[x,z]=s.dir
 const current=!s.freeze&&Math.abs(a.z)<1.6&&a.y<5?2.6:0
 const speed=s.dash?12:4.8,c=s.base
 s.x=c.x+clamp(a.x+(speed*x+current)*dt,-11,11)
 s.z=c.z+clamp(a.z+speed*z*dt,-9,9)
 s.y=c.y+floor+clamp(a.y+s.vy*dt,.6,9.2)
 s.vy*=Math.exp(-dt*2.45)
}
