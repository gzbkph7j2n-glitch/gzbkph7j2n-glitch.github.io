import {inSurf,surfHeight,ride,waveHint,waveWall,waveCeiling,lockTime,phaseOf} from './swell.mjs'
import {crossWalk,insideWalk,walkY} from './skyway.mjs'
import {visits,westBasin,festivalBlocks,festivalTick,festivalHint} from './festival.mjs'
import {getaways,bay,quayBlocks} from './shore.mjs'
const {hypot,sin,cos,exp,max,min,abs}=Math
import {bounds,clamp,height,support,bend,iceDistance,canopy,tunnel,line,width,step,deepIce,zone,coast,harbor} from './range.mjs'
export {bend,height,iceDistance,bounds} from './range.mjs'
import {cameraDefaults} from './ski-camera.mjs'
export const bridgeX=[-7,15]
export const cabins=[[-76,15,2.89,4],[-24,-17,.19,3],[-1,18,3.1,1],[9,-13,.21,0],[32,46,-2.91,4],[71,-46,.29,2]]
export const spots=[['风铃山巅',-98,0,0],['松林弯道',-55,-7,.12],['双桥冰河',-21,-5,.21],['镜光湖',29,4,-.06],['蓝晶拱廊',44,-22,.61],['暖灯小镇',-15,0,-1.12],
 ['云海之巅',694,0,Math.PI],['落星断崖',561,0,Math.PI],['长昼冰川',478,0,Math.PI],
 ['蓝鲸洞口',428,0,Math.PI],['冰洞深处',361,0,Math.PI],['暮蓝冰原',-638,-158,0],
 ['星河冰窟',-527,-158,0],['回声崖',-309,126,0],['北风群峰',143,-331,2.22],['双峰峡谷',-37,380,-.92],...getaways,...visits]
export const forest=[]
let seed=8723
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
for(let i=0;i<570;i++){
 let x=-113+217*rnd(),z=(rnd()-.5)*132
 if(iceDistance(x,z)<3.5||x< -20&&abs(z-3*sin(x*.09))<9||cabins.some(([a,b])=>hypot(a-x,b-z)<6)||bridgeX.some(a=>abs(x-a)<3)||spots.some(([,a,b])=>hypot(x-a,z-b)<4.4))continue
 forest.push([x,z,3.2+7.6*rnd()])
}
export const arches=[[48,-19,.72],[58,-10,.68],[70,-3,.31]]
for(let j=0;j<3900;j++){
 const x=rnd()*1550-775,z=rnd()*976-488
 if(westBasin(x,z)>.1||bay(x,z)>.15||harbor(x,z)>.1||abs(x)<114&&abs(z)<67||height(x,z)>115||deepIce(x,z)>.04||tunnel(x,z,20)||x>95&&abs(z)<33||spots.some(([,a,b])=>hypot(a-x,b-z)<6))continue
 if(abs(height(x+2,z)-height(x-2,z))+abs(height(x,z-2)-height(x,z+2))>3.8)continue
 forest.push([x,z,4+rnd()*10])
}
export const portHouses=[]
for(let i=0;i<8;i++)for(const d of [-1,1]){
 const x=-211+i*17,z=225+d*(28+(i%2)*3)
 if(d===1&&(i===3||i===4))continue // town square
 portHouses.push([x,z,d,i])
}
export const basaltStacks=[]
for(let row=0;row<5;row++)for(let i=0;i<52;i++){
 const x=299+3.22*i+1.61*(row%2)
 const lip=245+6.1*sin(x*.069)+3.5*cos(x*.153)
 const z=lip-row*2.84
 const h=(1.6+2.82*row+1.31*sin(i*1.49+row)+1.7*cos(i*.39))*(1.07+.38*sin(x*.14))+.71
 basaltStacks.push([x,z,1.91+.12*sin(i*2.2),max(1.3,h)])
}
export const icebergs=[[412,336,3.8,5],[443,309,2.2,3.4],[337,342,3.1,4.5],[389,351,4,7]]
const scenicBlocks=[[467,253,2.6],...festivalBlocks,...portHouses.map(([x,z])=>[x,z,5.6]),...basaltStacks.map(([x,z,r])=>[x,z,r]),...icebergs.map(([x,z,r])=>[x,z,r])]
for(let i=0;i<10;i++)for(const d of [-1,1])scenicBlocks.push([-220+i*15,225+d*15,.48])
const blocks=[...scenicBlocks,...quayBlocks,...forest.map(([x,z])=>[x,z,.67]),...cabins.map(([x,z])=>[x,z,3.32])]
for(const [x,z,a] of arches)for(let d of [-1,1])blocks.push([x-5.64*d*sin(a),z+5.64*d*cos(a),1.59])
for(let x of bridgeX)for(let d of [-1,1])blocks.push([x,bend(x)+d*10,1.53])
const cells=new Map()
for(const [x,z,r] of blocks)for(let a=Math.floor((x-r)/20);a<=Math.floor((x+r)/20);a++)for(let b=Math.floor((z-r)/20);b<=Math.floor((z+r)/20);b++){
 const id=a*128+b
 if(!cells.has(id))cells.set(id,[])
 cells.get(id).push([x,z,r])
}
export class Powder{
 constructor(emit=()=>{}){
  Object.assign(this,{level:3,ski:true,i:0,flags:[false,false,false,false,false],collected:new Set(),impact:0,hit:0,fold:0,env:0,clock:0,emit,dusk:false,serial:0,bank:0,camera:{...cameraDefaults}})
  this.surfEpoch=0;this.signs=new Set();this.flashAt=-20;this.rings=new Set();this.showerStart=0;this.starsUntil=0;this.musicUntil=0;this.note=-1;this.nextLaunch=0
  this.reset()
 }
 reset(k=6){
  const [,x,z,yaw]=spots[k]
  if(k===29)this.surfEpoch=this.env-1.03
  if(k>=16&&k<=18)this.surfEpoch=this.env-7
  if(k===24)this.rings.clear()
  if(k===25||k===24){this.signs.clear();this.flashAt=-20;this.starsUntil=0}
  this.note=-1;this.nextLaunch=0;this.skyway=insideWalk(x,z)
  Object.assign(this,{objective:null,x,z,yaw,bank:0,upper:false,lip:false,launch:0,y:this.floorAt(x,z),pitch:k===16&&this.camera.tilt===0?-.184:k>=19&&this.camera.tilt===0?([-.205,-.22,-.17,-.205,-.285,-.328,-.308,-.34,-.33,-.295,-.212][k-19]??0):0,ground:true,vx:0,vz:0,vy:0,dir:[cos(yaw),sin(yaw)],dash:0,speed:0,park:true,serial:this.serial+1})
 }
 shower(seconds){
  if(this.starsUntil<=this.env)this.showerStart=this.env
  this.starsUntil=max(this.starsUntil,this.env+seconds)
 }
 watchStars(){
  this.reset(25);this.dusk=true
  this.pitch=-.755-this.camera.tilt*Math.PI/180
  this.shower(40)
 }
 floorAt(x,z){return this.skyway?walkY(x):support(x,z,this.upper)+surfHeight(x,z,this.env-this.surfEpoch)}
 waveRoof(x,z){return waveCeiling(x,z,this.env-this.surfEpoch)}
 get canSurf(){return this.x>285&&this.z>255}
 get terrain(){return {h:this.floorAt(this.x,this.z)}}
 get location(){return inSurf(this.x,this.z)?'黑沙湾 · 冰浪冲浪':this.skyway?'树冠云桥':this.x<=-242&&this.x>=-255&&abs(this.z-206)<6?'冰桥东坡':zone(this.x,this.z,this.upper)}
 get inCave(){return !this.upper&&tunnel(this.x,this.z)}
 get hint(){
  if(this.x>724&&this.z>342&&this.z<424)return '本次冲浪到达海湾尽头 · 追浪可再来一次'
  const local=waveHint(this)||festivalHint(this)
  if(local)return local
  if(this.park)return '推摇杆出发　·　点地名看地图'
  if(abs(this.x)>760||abs(this.z)>472)return '雪场边缘　·　转向返回山谷'
  if(this.inCave)return '沿蓝光穿过冰洞'
  if(this.x>547&&this.x<578&&abs(this.z)<60)return '前方断崖　·　两侧可绕行'
  return this.env<5?'松手惯性滑行　·　点刹车停下':''
 }
 press(k){
  if(k==='echo'&&this.canSurf){this.reset(29);this.emit('tip','追浪 · 向前滑进卷浪');return}
  if(k==='jump'&&this.ground){this.vy=surfHeight(this.x,this.z,this.env-this.surfEpoch)>4?12.8:6.7;this.ground=false}
  if(k==='dash'&&!this.dash&&this.ground){this.park=false;this.dash=.82;this.vx+=5*cos(this.yaw);this.vz+=5*sin(this.yaw)}
  if(k==='slam'){if(this.ground){this.park=true;this.vx=this.vz=this.speed=this.dash=0}else this.vy=min(this.vy,-8)}
  if(k==='shift')this.dusk=!this.dusk
  if(k==='e')this.reset()
  if(k==='echo'||k==='freeze')this.emit(k)
 }
 tick(dt,u=0,v=0){
  while(dt>1e-7){const step=min(dt,.016);this.integrate(step,u,v);dt-=step}
 }
 integrate(t,u,v){
  this.env+=t;this.clock+=t;this.dash=max(0,this.dash-t)
  const n=hypot(u,v),x=this.x,z=this.z
  if(n>.12)this.park=false
  const outer=abs(x)>110||abs(z)>63
  const onIce=this.skyway||iceDistance(x,z)<0||deepIce(x,z)>.45
  const dx=(-v*cos(this.yaw)-u*sin(this.yaw))/max(1,n),dz=(-v*sin(this.yaw)+u*cos(this.yaw))/max(1,n)
  if(!this.park&&this.ground){
   const steer=n>.12?(onIce?2.4:3.58):onIce?.213:.46
   const drive=outer?(this.dash?37:onIce?22:18):this.dash?20:onIce?12:10.6
   const slope=(a,b)=>this.skyway?0:clamp((support(x-a,z-b,this.upper)-support(x+a,z+b,this.upper))/.6,-1,1)
   this.vx+=t*(steer*(drive*dx-this.vx)+slope(.3,0)*10)
   this.vz+=t*(steer*(drive*dz-this.vz)+slope(0,.3)*10)
   if(inSurf(x,z))ride(this,x,z,t,dx,dz)
  }else if(!this.ground){
   this.vx+=t*dx*3;this.vz+=t*dz*3
  }
  const [bx,bz]=bounds
  let X=clamp(x+t*this.vx,-bx,bx),Z=clamp(z+t*this.vz,-bz,bz)
  Z=waveWall(this,X,crossWalk(this,X,Z))
  if(inSurf(x,z)&&phaseOf(this.env-this.surfEpoch-t)<lockTime&&phaseOf(this.env-this.surfEpoch)>=lockTime){
   this.emit('tone',5);this.emit('tip','卷浪冻结 · 顺着冰洞向前滑')
  }
  if(!this.skyway)for(const [a,b,r] of cells.get(Math.floor(X/20)*128+Math.floor(Z/20))||[]){
   if(abs(X-a)>r||abs(Z-b)>r)continue
   const dist=hypot(X-a,Z-b)||.001
   if(dist>=r)continue
   const nx=(X-a)/dist,nz=(Z-b)/dist,proj=min(0,nx*this.vx+nz*this.vz)
   X=a+nx*r;Z=b+nz*r;this.vx-=proj*nx;this.vz-=proj*nz
  }
  const prev=tunnel(x,z),next=tunnel(X,Z)
  if(next&&!prev){
   const side=x>next.a&&x<next.b
   this.upper=side||this.y>canopy(next,X,Z)-1.8
  }
  if(next&&!this.upper){
   const middle=line(next,X),r=width(next,X)-1.45
   if(abs(Z-middle)>r){Z=middle+Math.sign(Z-middle)*r;this.vz=0}
   const roof=canopy(next,X,Z)-2.1
   if(this.y>roof){this.y=roof;this.vy=min(0,this.vy)}
  }
  if(!next)this.upper=false
  let floor=this.floorAt(X,Z),delta=hypot(X-x,Z-z)
  if(this.ground&&outer&&!inSurf(x,z)&&floor-this.y>max(.09,2.96*delta)&&!(next&&!prev)){
   // Deflect at a sheer face. A gentler approach around its flank stays open.
   if(abs(height(X,z)-this.y)>abs(height(x,Z)-this.y)){X=x;this.vx=0}
   else {Z=z;this.vz=0}
   floor=this.floorAt(X,Z)
   if(floor-this.y>max(.09,2.96*delta)){X=x;Z=z;this.vx=this.vz=0;floor=this.y}
  }
  this.x=clamp(X,-bx,bx);this.z=clamp(Z,-bz,bz)
  if(abs(this.x)===bx)this.vx=0
  if(abs(this.z)===bz)this.vz=0
  if(this.ground&&outer&&!inSurf(x,z)&&!this.park&&this.y-floor>max(.035,delta*1.22)){
   this.ground=false;this.vy=min(4,this.speed*.14)
  }
  if(!this.ground){
   this.vy=max(-45,this.vy-18*t);this.y+=this.vy*t
   if(inSurf(X,Z)){
    const ceiling=this.waveRoof(X,Z)-2.12
    if(this.y>ceiling){this.y=max(floor,ceiling);this.vy=min(0,this.vy)}
   }
   if(this.y<=floor){this.vy=0;this.ground=true}
  }
  if(this.ground)this.y=floor
  if(this.objective&&hypot(this.x-this.objective.x,this.z-this.objective.z)<14)this.objective=null
  this.speed=hypot(this.vx,this.vz)
  const a=this.vx/(this.speed||1),b=this.vz/(this.speed||1)
  this.bank+=(clamp((dz*a-dx*b)*1.33,-.42,.42)-this.bank)*t*6
  if(this.speed>.16)this.dir=[a,b]
  festivalTick(this)
 }
}

