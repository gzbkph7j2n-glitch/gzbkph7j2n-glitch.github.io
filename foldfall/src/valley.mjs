const {sin,cos,PI,hypot,abs}=Math
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
export const names=['初醒庭','风车原','鸣钟台','双生屿','归灯岬']
export const islands=names.map((name,i)=>({name,x:i*20,z:i%2?-28:0}))
export const gap=(i,x)=>i===3&&abs(x)<2.46
export const goals=[[4,0],[5,0],[2.6,0],[7,0],[5,0]]
export const ridges=[0,20,40,55,80].map((x,i)=>({x,z:-14,y:[6,6,10,10,5][i],i,sign:i%2?-1:1,name:['蔷薇崖','风栖岭','白桦天台','月桂台','潮汐花园'][i]}))
export const swings=[[4.55,15.45,-14,6],[44.55,50.45,-14,10],[56.45,63.55,-28,0]]
export const rails=[[8,32,0,0,0,12],[28,52,-28,0,0,-12],[48,72,0,0,0,14],[59,76,-14,10,5,-5]]
export const bridges=[[24,36,-14,6,10],[5,35,0,0,0,18],[25,55,-28,0,0,-18],[45,75,0,0,0,20]]
export function curve([a,b,z,h,k,d=0],t,rail=false){
 const f=sin(PI*t),w=sin(2*PI*t)
 const rise=rail?t:clamp((t-.16)/.68,0,1)
 return {x:a+(b-a)*t,y:h+(k-h)*rise+(rail?.12+f*(3.6+1.6*w):-.85*sin(PI*rise)),z:z+d*f+(rail?1.45*w:0)}
}
export const walks=bridges.map(b=>Array.from({length:101},(_,i)=>curve(b,i/100)))
export const lights=islands.map(({x,z},i)=>[[-6,-1.9],[ridges[i].x-x,-14-z,ridges[i].y],[7.4,2.3]])
export const high=(i,x,z)=>i===2&&abs(x-2.6)<=1.68&&abs(z)<=2?2.18:0
export function floor(x,z){
 let best=null
 const add=(i,h,kind)=>{if(!best||h>best.h)best={i,h,kind}}
 for(const [i,o] of islands.entries()){
  const u=x-o.x,v=z-o.z,r=ridges[i]
  if(abs(v)<=5.1&&abs(u)+Math.max(0,abs(v)-1.55)*.76<10.39&&!gap(i,u))add(i,high(i,u,v),'village')
  if(abs(x-r.x)<=1.56&&(z+14)*r.sign>=4.1&&(z+14)*r.sign<=10)add(i,0,'jetty')
  if(((x-r.x)/5.62)**2+((z+14)/4.52)**2<=1)add(i,r.y,'ridge')
 }
 for(let j=0;j<walks.length;j++){
  const [a,b]=bridges[j];if(x<a-1.3||x>b+1.3)continue
  const row=walks[j],n=clamp(Math.round((x-a)/(b-a)*100),0,100)
  let dist=1.39,h
  for(let k=Math.max(0,n-12);k<=Math.min(100,n+12);k++){
   let p=row[k],d=hypot(p.x-x,p.z-z)
   if(d<dist){dist=d;h=p.y}
  }
  if(h!==undefined)add(j===0?(x<30?1:2):(j-1)+(n>=50?2:0),h,'bridge')
 }
 return best
}
const ease=t=>t*t*(3-2*t)
const facing=(s,angle,dt)=>{s.yaw+=Math.atan2(sin(angle-s.yaw),cos(angle-s.yaw))*(1-Math.exp(-dt*4))}
export class Journey{
 constructor(file={},emit=()=>{}){
  this.emit=emit;this.flags=names.map((_,i)=>!!file.flags?.[i]);this.collected=new Set(file.collected||[])
  this.i=clamp(file.i|0,0,4);this.clock=this.env=this.stepTime=0;this.twin=!!file.twin
  const p=file.camp,q=p&&floor(p.x,p.z)
  this.camp=q&&abs(p.y-q.h)<.12?{...p,i:q.i}:null;this.reset()
 }
 save(){return {flags:this.flags,collected:[...this.collected],i:this.i,camp:this.camp,twin:this.twin}}
 reset(){
  const o=islands[this.i]
  this.camp??={x:o.x-6.9,z:o.z,y:0,i:this.i}
  Object.assign(this,this.camp,{speed:0,vy:0,air:0,dir:[1,0],ground:true,side:false,turn:null,fold:0,climbing:null,swing:null,rail:null,yaw:0,pitch:0,dash:0,cool:0,freeze:0,freezeCD:0,slam:false,impact:0,hit:0,echo:null,drift:0,grace:.09,auto:0})
 }
 get u(){return this.x-islands[this.i].x}
 get v(){return this.z-islands[this.i].z}
 get terrain(){return floor(this.x,this.z)}
 get location(){return this.rail?'流星铜轨':this.swing?'回声谷':this.climbing?'藤蔓崖壁':this.terrain?.kind==='ridge'?ridges[this.i].name:this.terrain?.kind==='bridge'?'风铃栈道':names[this.i]}
 near(x,z,y=0,r=1.52){return hypot(x-this.x,z-this.z)<r&&abs(y-this.y)<1.25}
 get canFold(){return this.flags[0]&&this.ground&&abs(this.v)<2.45&&!high(this.i,this.u,this.v)&&!gap(this.i,this.u)}
 get action(){
  if(!this.ground||this.side||this.turn)return null
  for(const r of ridges){
   for(const top of [false,true])if(this.near(r.x,-14+r.sign*(top?3.58:5.31),top?r.y:0,1.84))return {kind:'climb',r,top}
  }
  if(this.near(55,-28,0,1.12)&&!this.twin)return {kind:'sun'}
  for(const line of swings)for(const end of [0,1])if(this.near(line[end],line[2],line[3],1.66))return {kind:'rope',line,end}
  for(const line of rails)for(const end of [0,1])if(this.near(line[end],line[2],line[3+end],1.68))return {kind:'rail',line,end}

  const [x,z]=goals[this.i]
  if(!this.flags[this.i]&&this.near(x+this.i*20,z+islands[this.i].z,this.i===2?2.18:0))return {kind:'seal'}
 }
 get hint(){
  if(this.turn)return '让两岸的轮廓重叠'
  if(this.side)return this.i===3&&this.u<0?'展开后抓绳前往东岸':this.i===2&&this.u<1?'展开后绕过古钟':'左右移动过桥　·　折叠键展开'
  if(this.climbing)return '推摇杆上下攀爬　·　跳跃松手'
  if(this.rail)return '冲刺加速　·　互动掉头　·　跳跃离轨'
  if(this.swing)return '向前推加快摆荡　·　跳跃松手或随绳落地'
  const a=this.action
  if(a?.kind==='rail')return '按互动滑上铜轨'
  if(a?.kind==='rope')return '按互动抓绳荡过峡谷'
  if(a?.kind==='climb')return a.top?'按互动抓藤，向下滑回村庄':'按互动抓藤，向上攀到山脊'
  if(a?.kind==='sun')return '按互动收下日光，带到对岸'
  if(a?.kind==='seal')return ['按互动唤醒拱门，解锁折叠',this.wind?'按互动接通风车':'在蓝盘留影，用影子压住风阀','跳起下砸，敲响古钟',this.twin?'按互动让日月重逢':'先去对岸寻找日光',this.flags.slice(0,4).every(Boolean)?'按互动点亮灯塔':'沿罗盘找回沉睡的印记'][this.i]
  if(this.terrain?.kind==='bridge')return '拖动画面转向，沿风铃栈道前行'
  if(this.terrain?.kind==='ridge')return '金环可荡绳　·　藤梯通向山下'
  if(this.i===1&&!this.flags[1])return this.wind?'影子已压住风阀，去风车旁互动':'站到蓝色风阀上，按留影'
  if(this.i===2&&!this.flags[2])return '借红菇弹上钟台，跳起下砸'
  if(this.i===3&&!this.flags[3])return this.twin?'带着日光荡到月印旁':'到断崖西岸拾取日光'
  if(!this.flags[0]&&this.i===0&&this.u<1)return '沿木路走向拱门　·　向左转可见藤梯'
  if(this.i===0&&this.flags[0]&&this.u<6)return '向前滑轨　·　向左爬山　·　折叠去风车原'
  return this.flags[4]?'顺着风声，寻找藏在山间的光灵':'看罗盘寻印　·　靠近金环、藤梯或铜轨互动'
 }
 get wind(){return this.echo&&hypot(this.echo.x-17,this.echo.z+28)<1.42}
 get objective(){
  let i=this.flags.findIndex(v=>!v)
  if(i<0){let n=Array.from({length:15},(_,j)=>j).find(k=>!this.collected.has(k));if(n===undefined)return null
   i=Math.floor(n/3);const [x,z]=lights[i][n%3];return {x:x+i*20,z:z+islands[i].z,name:'光灵'}}
  let x=i===1&&!this.wind?-3:i===3&&!this.twin?-5:goals[i][0]
  return {x:i*20+x,z:islands[i].z,name:names[i]}
 }
 seal(){
  const i=this.i
  if(this.flags[i]||i===1&&!this.wind||i===3&&!this.twin||i===4&&!this.flags.slice(0,4).every(Boolean))return false
  this.flags[i]=true;this.impact=.4;this.emit(i===4?'final':'seal',i);return true
 }
 press(k){
  if(this.turn)return false
  if(this.side){
   if(k==='shift'&&abs(this.u)<=9.05&&!gap(this.i,this.u)&&!high(this.i,this.u,0)){this.turn={t:0};this.auto=0;this.emit('shift',false);return true}
   return false
  }
  if(this.rail||this.swing||this.climbing){
   if(k==='e'&&this.rail){this.rail.d*=-1;return true}
   if(k==='dash'&&this.rail){this.rail.boost=1.2;this.emit('boost');return true}
   if(k!=='jump')return false
   this.drift=this.climbing?0:this.rail?.5:.62;this.rail=this.climbing=this.swing=null
   this.vy=8.25;this.air=1;this.emit('jump');return true
  }
  if(k==='shift'&&this.canFold){this.turn={t:0};this.emit('shift',true);return true}
  if(k==='jump'&&(this.ground||this.air<2)){
   this.air=this.ground?1:this.air+1;this.ground=false;this.slam=false;this.vy=8.42;this.emit('jump');return true
  }
  if(k==='dash'&&!this.cool){this.cool=.86;this.dash=.19;this.emit('boost');return true}
  if(k==='slam'&&!this.ground){this.vy=-17;this.slam=true;return true}
  if(k==='echo'&&this.ground){this.echo={x:this.x,y:this.y,z:this.z};this.emit('tone',1);return true}
  if(k==='freeze'&&!this.freezeCD){this.freeze=3.8;this.freezeCD=6;this.emit('tone',2);return true}
  if(k!=='e')return false
  const a=this.action
  if(!a)return false
  if(a.kind==='sun'){this.twin=true;this.emit('sun');return true}
  if(a.kind==='seal')return this.i!==2&&this.seal()
  this.remember();this.ground=false;this.air=0;this.dash=this.vy=this.drift=0
  if(a.kind==='climb'){
   this.climbing={...a,t:a.top?1:0};this.dir=[0,-a.r.sign]
  }else if(a.kind==='rope'){
   this.swing={...a,t:0};this.dir=[a.end?-1:1,0]
  }else this.rail={...a,t:a.end,d:a.end?-1:1,boost:0}
  this.emit(this.rail?'grind':this.swing?'swing':'clasp');return true
 }
 remember(){this.camp={x:this.x,y:this.y,z:this.z,i:this.i};this.emit('camp')}
 tick(dt,u=0,v=0){while(dt>1e-7){const d=Math.min(1/90,dt);this.step(d,u,v);dt-=d}}
 step(dt,u,v){
  this.clock+=dt
  for(const k of ['freeze','freezeCD','dash','cool','impact','hit'])this[k]=Math.max(0,this[k]-dt)
  if(!this.freeze)this.env+=dt
  if(this.turn){
   let t=clamp(this.turn.t+=dt*1.42,0,1)
   this.fold=this.side?1-ease(t):ease(t)
   if(t===1){this.side=!this.side;this.turn=null;this.yaw=this.pitch=0;this.z=islands[this.i].z;this.emit('settled',this.side)}
   return
  }
  if(this.side){
   const dir=abs(u)>.08?u:-v,x=this.u+dt*5.5*dir
   if(this.i===3&&abs(x)<2.54||this.i===2&&high(2,x,0))return
   if(abs(x)>10){
    const next=this.i+Math.sign(x)
    if(next<0||next>4||!this.flags[Math.min(this.i,next)])return
    this.i=next;this.z=islands[next].z;this.auto=Math.sign(x);this.emit('arrive',next)
   }
   this.x+=dt*5.5*dir;this.speed=abs(dir);this.dir=[Math.sign(dir)||1,0]
   if(this.auto&&abs(this.u)<=8.97){this.remember();this.press('shift')}
   return
  }
  if(this.climbing){
   const c=this.climbing,{r}=c,axis=abs(v)>.1?-v:u
   c.t=clamp(c.t+axis*dt*3.9/r.y,0,1)
   if(axis&&(this.stepTime-=dt)<=0){this.emit('clasp');this.stepTime=.32}
   this.x=r.x;this.y=c.t*r.y;this.z=-14+r.sign*(5.12-1.65*ease(clamp((c.t-.84)/.16,0,1)))
   facing(this,-r.sign*PI/2,dt)
   if(axis>0&&c.t===1||axis<0&&c.t===0){this.climbing=null;this.ground=true;this.remember();this.emit('land')}
   return
  }
  if(this.rail||this.swing){
   let done=false
   if(this.rail){
    const a=this.rail,[l,r]=a.line
    if((this.stepTime-=dt)<=0){this.emit('grind');this.stepTime=a.boost?.18:.31}
    a.boost=Math.max(0,a.boost-dt)
    a.t=clamp(a.t+a.d*dt*(a.boost?18:10)/(r-l+abs(a.line[5])*.62),0,1)
    const p=curve(a.line,a.t,true),q=curve(a.line,a.t+a.d*.001,true)
    Object.assign(this,p);const angle=Math.atan2(q.z-p.z,q.x-p.x)
    this.dir=[cos(angle),sin(angle)];facing(this,angle,dt)
    done=a.d>0?a.t===1:a.t===0
   }else{
    const a=this.swing,[l,r,z,h]=a.line
    a.t=clamp(a.t+dt*(.53-.13*v+.07*abs(u)),0,1)
    const angle=.87*cos(PI*a.t)*(a.end?1:-1),length=(r-l)/2/sin(.87)
    this.x=(l+r)/2+sin(angle)*length;this.y=h+length*(cos(.87)-cos(angle))+.79*sin(PI*a.t);this.z=z
    facing(this,a.end?PI:0,dt);done=a.t===1
   }
   if(done){this.rail=this.swing=null;this.ground=true;this.y=this.terrain.h;this.i=this.terrain.i;this.remember();this.emit('land');this.emit('arrive',this.i)}
   return
  }
  const mag=Math.max(1,hypot(u,v)),a=this.yaw
  let dx=(-v*cos(a)-u*sin(a))/mag,dz=(u*cos(a)-v*sin(a))/mag
  const moving=hypot(dx,dz)
  if(moving>.025&&!this.dash&&!this.drift)this.dir=[dx/moving,dz/moving]
  let speed=5.6
  if(this.dash||this.drift){[dx,dz]=this.dir;speed=this.dash?15:8.6;this.drift=Math.max(0,this.drift-dt)}
  this.speed=moving
  const move=(x,z)=>{
   let q=floor(x,z)
   if(q&&q.h>this.y+.36)return
   for(const [cx,cz,r] of buildings)if(this.y<3&&hypot(x-cx,z-cz)<r)return
   this.x=x;this.z=z
  }
  move(this.x+dx*speed*dt,this.z);move(this.x,this.z+dz*speed*dt)
  let q=this.terrain,prev=this.y,was=this.ground
  this.vy-=22*dt;this.y+=this.vy*dt;this.ground=false
  if(q&&this.vy<=0&&prev>=q.h-.38&&(this.y<=q.h||was&&this.y<q.h+.38)){
   this.ground=true;this.y=q.h;this.vy=0;this.air=0;this.drift=0
   if(this.i!==q.i){this.i=q.i;this.emit('arrive',this.i)}
   if(!was){this.emit(this.slam?'crash':'land');if(this.slam&&this.near(42.6,0,2.18,1.96))this.seal();this.slam=false}
   if(moving&&(this.stepTime-=dt)<=0){this.emit('step');this.stepTime=.29}
   if(hypot(this.x-38.85,this.z)<.72){this.vy=13;this.ground=false;this.air=1;this.emit('boost')}
   if(this.ground&&q.kind!=='bridge'&&hypot(this.camp.x-this.x,this.camp.z-this.z)>4.2)this.remember()
  }
  if(this.y<-5||this.y<this.camp.y-6&&!q){this.reset();this.hit=.42;this.emit('tip','风把你送回了落脚处');return}
  lights.forEach((row,i)=>row.forEach(([x,z,y=0],j)=>{
   let k=i*3+j
   if(!this.collected.has(k)&&this.near(x+i*20,z+islands[i].z,y,1.17)){this.collected.add(k);this.emit('light')}
  }))
 }
}
export const buildings=[[1.64,4.29,1.43],[5.2,-4.15,1.32],[22.86,-32.05,1.25],[26,-23.83,1.2],[16.25,-32.36,1.25],[44.35,-4.32,1.33],[65.3,-32.23,1.25],[83,4.25,1.27],[85.8,-4.1,1.29]]

