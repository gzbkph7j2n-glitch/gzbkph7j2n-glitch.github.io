const {hypot,sin,cos,exp,max,min,abs}=Math
const clamp=(x,l,h)=>max(l,min(h,x))
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
export const bend=x=>5*sin(.083*x)
export const iceDistance=(x,z)=>min(hypot(x-54,z*.95)-38,max(abs(z-bend(x))-8.5-1.58*sin(x*.21),-x-27,x-52))
export function height(x,z){
 const d=iceDistance(x,z),mount=smooth((-x-17)/98),shelf=smooth(d/7)
 return max(0,mount*34+mount*(1.86*sin(.144*x+.12*z)+2.1*sin(.093*z)+1.47*cos(x*.26))+
  smooth(d/1.93)*.72+shelf*(1.2+.96*sin(.18*x+.11*z)*cos(.2*z)+.53*cos(.33*x-.13*z))+
  smooth((abs(z)-29)/31)*(14+4.5*cos(x*.13)+4*sin(z*.33))+smooth((x-87)/24)*11+smooth((-x-101)/13)*9)
}
export const bridgeX=[-7,15]
export const cabins=[[-76,15,2.89,4],[-24,-17,.19,3],[-1,18,3.1,1],[9,-13,.21,0],[32,46,-2.91,4],[71,-46,.29,2]]
export const spots=[['风铃山巅',-98,0,0],['松林弯道',-55,-7,.12],['双桥冰河',-21,-5,.21],['镜光湖',29,4,-.06],['蓝晶拱廊',44,-22,.61],['暖灯小镇',-15,0,-1.12]]
export const forest=[]
let seed=8723
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
for(let i=0;i<570;i++){
 let x=-113+217*rnd(),z=(rnd()-.5)*132
 if(iceDistance(x,z)<3.5||x< -20&&abs(z-3*sin(x*.09))<9||cabins.some(([a,b])=>hypot(a-x,b-z)<6)||bridgeX.some(a=>abs(x-a)<3)||spots.some(([,a,b])=>hypot(x-a,z-b)<4.4))continue
 forest.push([x,z,3.2+7.6*rnd()])
}
export const arches=[[48,-19,.72],[58,-10,.68],[70,-3,.31]]
const blocks=[...forest.map(([x,z])=>[x,z,.67]),...cabins.map(([x,z])=>[x,z,3.32])]
for(const [x,z,a] of arches)for(let d of [-1,1])blocks.push([x-5.64*d*sin(a),z+5.64*d*cos(a),1.59])
for(let x of bridgeX)for(let d of [-1,1])blocks.push([x,bend(x)+d*10,1.53])
export class Powder{
 constructor(emit=()=>{}){
  Object.assign(this,{level:3,ski:true,i:0,flags:[false,false,false,false,false],collected:new Set(),impact:0,hit:0,fold:0,env:0,clock:0,emit,dusk:false,serial:0,bank:0})
  this.reset()
 }
 reset(k=0){
  const [,x,z,yaw]=spots[k]
  Object.assign(this,{x,z,yaw,y:height(x,z),pitch:0,ground:true,vx:0,vz:0,vy:0,dir:[cos(yaw),sin(yaw)],dash:0,speed:0,park:true,serial:this.serial+1})
 }
 get terrain(){return {h:height(this.x,this.z)}}
 get location(){return this.x< -68?'风铃山巅':this.x< -25?'银松雪坡':this.x<22?'双桥冰河':this.z<0&&this.x<79?'蓝晶拱廊':'镜光湖'}
 get hint(){return this.park?'推摇杆出发　·　拖动看景':this.env<6?'松手惯性滑行　·　点刹车停下':''}
 press(k){
  if(k==='jump'&&this.ground){this.vy=6.7;this.ground=false}
  if(k==='dash'&&!this.dash){this.park=false;this.dash=.82;this.vx+=5*cos(this.yaw);this.vz+=5*sin(this.yaw)}
  if(k==='slam'){this.park=true;this.vx=this.vz=this.speed=this.dash=0}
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
  const onIce=iceDistance(x,z)<0
  const dx=(-v*cos(this.yaw)-u*sin(this.yaw))/max(1,n),dz=(-v*sin(this.yaw)+u*cos(this.yaw))/max(1,n)
  if(!this.park&&this.ground){
   const steer=n>.12?(onIce?2.4:3.58):onIce?.213:.46
   const drive=this.dash?20:onIce?12:10.6
   const slope=(a,b)=>(height(x-a,z-b)-height(x+a,z+b))/.6
   this.vx+=t*(steer*(drive*dx-this.vx)+slope(.3,0)*10)
   this.vz+=t*(steer*(drive*dz-this.vz)+slope(0,.3)*10)
  }
  let X=clamp(x+t*this.vx,-105,98),Z=clamp(z+t*this.vz,-56,56)
  for(const [a,b,r] of blocks){
   if(abs(X-a)>r||abs(Z-b)>r)continue
   const dist=hypot(X-a,Z-b)||.001
   if(dist>=r)continue
   const nx=(X-a)/dist,nz=(Z-b)/dist,proj=min(0,nx*this.vx+nz*this.vz)
   X=a+nx*r;Z=b+nz*r;this.vx-=proj*nx;this.vz-=proj*nz
  }
  this.x=clamp(X,-105,98);this.z=clamp(Z,-56,56)
  if(this.x===-105||this.x===98)this.vx=0
  if(abs(this.z)===56)this.vz=0
  const floor=height(this.x,this.z)
  if(!this.ground){this.vy-=16.9*t;this.y+=this.vy*t;if(this.y<=floor){this.vy=0;this.ground=true}}
  if(this.ground)this.y=floor
  this.speed=hypot(this.vx,this.vz)
  const a=this.vx/(this.speed||1),b=this.vz/(this.speed||1)
  this.bank+=(clamp((dz*a-dx*b)*1.33,-.42,.42)-this.bank)*t*6
  if(this.speed>.16)this.dir=[a,b]
 }
}
