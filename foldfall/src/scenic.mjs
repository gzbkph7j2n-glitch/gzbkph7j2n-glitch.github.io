import {midway} from './midway.mjs'
import {lanternTown} from './lantern-town.mjs'
import {market} from './festival.mjs'
import {stacks} from './shore.mjs'
import {height,coast,coastLine} from './range.mjs'
import {basaltStacks,icebergs} from './powder.mjs'
const {sin,cos,PI,hypot}=Math
// Original, lightweight Arctic shore and inhabited coastal town. Static
// architecture is batched; mobile-friendly walkers retain their own motion.
export function scenic(K,parent){
 const {group,box,cyl,rock,orb,beam,batch,glow,rand,lite}=K
 const shore=group(parent),town=group(parent),staticShore=group(shore),staticTown=group(town)
 const snow=0xe5f4ff,iron=0x19303f,wood=0x794f3b,amber=0xffd88b
 for(const [x,z,r,h] of stacks){
  for(let j=0;j<10;j++){
   const a=j*2.4,scale=Math.sqrt(j/10),R=r*scale*.87
   const H=h*(1-scale*.66)*(.89+.19*sin(j*1.2)),X=x+R*cos(a),Z=z+R*sin(a)
   const y=height(X,Z)
   const pillar=cyl(staticShore,X,y+H*.45,Z,r*.25,r*.54,H,0x263443,6)
   pillar.rotation.z=.07+.09*cos(j)
   cyl(staticShore,X-H*.5*pillar.rotation.z,y+H*.95,Z,r*.255,r*.26,.24,snow,6)
  }
 }
 for(const [x,z,r,h] of basaltStacks){
  const y=height(x,z)
  cyl(staticShore,x,y+h*.48,z,r*.83,r,h,0x303945,6)
  cyl(staticShore,x,y+h*.99,z,r*.83,r*.85,.23,snow,6)
 }
 for(const [x,z,r,h] of icebergs){
  rock(staticShore,x,height(x,z)+h*.32,z,r,h,r*.8,0x83cfea)
  rock(staticShore,x+.35,height(x,z)+h*.76,z,r*.61,h*.36,r*.48,0xdffbff)
 }
 // Pebbles above the winter tide line.
 for(let i=0;i<(lite?100:230);i++){
  const x=rand(257,474),z=coastLine(x)-rand(5,36)
  if(coast(x,z)<.85||hypot(x-365,z-257)<6)continue
  const r=rand(.12,.52)
  rock(staticShore,x,height(x,z)+r*.13,z,r,r*.33,r*.76,i%3?0x303b46:0x65717b)
 }
 // Small lighthouse on the headland, not in the skating lane.
 const lx=467,lz=253,ly=height(lx,lz)
 cyl(staticShore,lx,ly+4.5,lz,1.48,2.5,9,0xd8d9d0,10)
 for(let i=0;i<3;i++)cyl(staticShore,lx,ly+1.5+i*2.7,lz,2.07-i*.2,2.16-i*.2,.75,0xa63c35,10)
 cyl(staticShore,lx,ly+9.6,lz,1.65,1.65,1.25,amber,10,true)
 cyl(staticShore,lx,ly+10.6,lz,.12,2,1.1,iron,10)
 glow(shore,lx,ly+9.7,lz,11,amber)
 batch(staticShore)
 const updateMidway=midway(K,parent)
 let updateTown
 function lamp(x,z){
  const y=height(x,z)
  cyl(staticTown,x,y+2,z,.085,.15,4,iron,8)
  box(staticTown,x,y+4.15,z,.48,.63,.48,amber,true)
  cyl(staticTown,x,y+4.6,z,.06,.39,.36,iron,8)
  glow(town,x,y+4.12,z,4.4,amber)
 }
 // Street lamps mark the frozen canal; the square is clear for free skating.
 for(let i=0;i<10;i++)for(const d of [-1,1]){
  const x=-220+i*15,z=225+d*15
  lamp(x,z)
  if(i<9){
   const X=x+15
   for(let j=0;j<6;j++){
    const a=j/6,b=(j+1)/6
    const y=height(x,z)+4.35-.65*sin(PI*a),Y=height(X,z)+4.35-.65*sin(PI*b)
    beam(staticTown,[x+15*a,y,z],[x+15*b,Y,z],.025,iron)
    if(j%2===0)orb(staticTown,x+15*a,y-.1,z,.115,.115,.115,i%2?amber:0xffa68e,true)
   }
  }
 }
 // Lantern swags clear the jump arc over the frozen canal.
 for(const x of [-190,-145,-100]){
  const point=t=>[x,58+8.8-2.6*sin(PI*t),210+t*30]
  for(const z of [210,240])cyl(staticTown,x,64.3,z,.065,.08,5,iron,6)
  for(let j=0;j<22;j++){
   const a=point(j/22),b=point((j+1)/22)
   beam(staticTown,a,b,.028,iron)
   if(j===0)continue
   const y=a[1]-.25,large=j%4===3
   cyl(staticTown,x,y,a[2],large?.21:.105,large?.26:.12,large?.54:.23,large?0xff8a4d:amber,8,true)
   if(large){
    cyl(staticTown,x,y+.31,a[2],.075,.28,.12,iron,7)
    cyl(staticTown,x,y-.32,a[2],.17,.08,.12,iron,7)
   }
  }
 }
 // Market stalls face the activity square.
 for(const [x,z] of market){
  const y=height(x,z)
  box(staticTown,x,y+.6,z,4.2,1.2,2.2,wood)
  for(const d of [-1,1])for(const e of [-1,1])box(staticTown,x+d*1.9,y+1.65,z+e*.9,.12,3.3,.12,wood)
  for(let i=0;i<7;i++){
   const X=x-1.8+i*.6,c=i%2?snow:0xc52b36
   for(const d of [-1,1]){
    box(staticTown,X,y+3.41,z+d*.72,.607,.184,1.63,c).rotation.x=d*.43
    orb(staticTown,X,y+3.03,z+d*1.44,.31,.22,.18,c)
   }
   cyl(staticTown,X,y+1.47,z,.16,.22,.56,i%2?amber:0xe45136,8)
   orb(staticTown,X,y+1.8,z,.204,.12,.204,snow)
   orb(staticTown,X,y+2.88,z-1.44,.085,.085,.085,amber,true)
  }
  glow(town,x,y+2.41,z-1.17,4.52,amber)
 }
 batch(staticTown)
 const people=[]
 const coats=[0xb94345,0x387f9b,0xdda747,0x557f64,0x9160a2,0x83a6ab]
 for(let i=0;i<(lite?12:21);i++){
  const p=group(town),body=group(p),c=coats[i%coats.length]
  rock(body,0,1.1,0,.37,.52,.24,c)
  orb(body,0,1.77,0,.23,.23,.23,0xf2c6a5)
  orb(body,0,1.98,0,.26,.2,.26,c)
  box(body,0,1.54,0,.58,.15,.49,0xf5e5bf)
  for(const d of [-1,1]){
   box(body,d*.34,1.07,0,.14,.46,.16,c).rotation.z=d*.15
   orb(body,d*.09,1.79,.22,.027,.038,.027,iron)
  }
  orb(body,0,2.2,0,.085,.085,.085,snow)
  box(body,.16,1.36,.22,.13,.39,.1,0xffbd59)
  batch(body)
  const legs=[-1,1].map(d=>{const leg=group(p,d*.15,.71,0);box(leg,0,-.28,0,.15,.55,.18,iron);box(leg,0,-.6,.06,.19,.22,.43,iron);batch(leg);return leg})
  const cx=i%3===0?-150:-211+(i*11)%116,cz=i%3===0?267:225+((i%2)?18:-18)
  const skate=i%4===1
  people.push({p,body,legs,skate,cx:skate?-150:cx,cz:skate?225:cz,phase:i*1.83,rx:skate?50:i%3===0?12:5,rz:skate?6.5:i%3===0?12:1.15})
 }
 return (s,wide)=>{
  updateMidway(s,wide)
  shore.visible=hypot(s.x-470,s.z-305)<370
  town.visible=hypot(s.x+150,s.z-225)<210
  if(town.visible){updateTown??=lanternTown(K,town);updateTown(s,wide)}
  if(town.visible)for(const {p,body,legs,skate,cx,cz,phase,rx,rz} of people){
   const a=s.env*(skate?.12:.18)+phase,x=cx+rx*sin(a),z=cz+rz*cos(a)
   p.position.set(x,height(x,z),z)
   p.rotation.y=Math.atan2(rx*cos(a),-rz*sin(a))
   body.rotation.z=skate?.12*sin(a*7):0
   body.position.y=.035*sin(s.env*5+phase)
   legs.forEach((l,j)=>l.rotation.x=sin(s.env*4.7+phase+j*PI)*.38)
  }
 }
}
