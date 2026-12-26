import * as T from './vendor/three.module.min.js'
import {floor,rails,launch,cache,pearl} from './lagoon.mjs'
import {center} from './expedition.mjs'
const {PI,sin,cos}=Math,brass=0xcd9354,oak=0x704348,light=0xffedaa,blue=0x32dbff,red=0xff4a53
export function reef(root,K){
 const {group,mesh,box,cyl,beam,orb,rock,glow,batch,rand,timber,metal,slate}=K
 const c=center(1,2),area=group(root,c.x,c.y+floor,c.z),p=group(area),moves=[]
 const ring=(p,x,y,z,r,col,w=.047)=>mesh(p,new T.TorusGeometry(r,w,5,28),col,x,y,z,1,1,1,true)
 box(p,0,-.34,0,46,.64,38,0x598d99,slate)
 for(let k=0;k<56;k++){
  const a=k*.32,r=rand(13.6,17.7),x=r*cos(a),z=.89*r*sin(a),h=rand(3,11)
  rock(p,x,0,z,2.96,h,2.6,k%2?0x205676:0x264465,slate)
  cyl(p,x,12.8,z,1.55,.16,rand(1.2,6),0xa0deed,6)
  const coral=group(p,x*.86,0,z*.86);coral.rotation.y=a
  for(let j=0;j<6;j++){
   let to=[rand(-1,1),rand(.7,3.7),rand(-1.2,1.2)]
   beam(coral,[0,0,0],to,.085,k%2?0xe97481:0x46ad9a)
   rock(coral,...to,.18,.32,.2,k%2?0xff907c:0x77efd2,true)
  }
 }
 for(let k=0;k<110;k++){
  let x=rand(-12,12),z=rand(-10,10)
  rock(p,x,-.09,z,.61,rand(.18,.47),.42,0x447387)
  if(k%2)rock(p,x,.22,z,.053,rand(.26,.74),.18,0x32a58a).rotation.z=rand(-.5,.5)
 }
 const wreck=group(p,-5,0,-6.6);wreck.rotation.set(.27,-.3,-.12)
 for(let j=-7;j<=7;j++){
  const h=1.88-j*j*.023
  box(wreck,j*.47,.6,0,.45,.9,h*2,oak,timber)
  for(let d of [-1,1])box(wreck,j*.47,1.03,d*h,.44,rand(.8,2.51),.12,oak,timber)
 }
 cyl(wreck,.5,3.7,0,.11,.19,7.6,oak,9,timber).rotation.z=-.21
 beam(wreck,[-1,5.7,0],[4.4,5.7,0],.088,oak)
 for(let d of [-1,1])beam(wreck,[1.89,7,0],[d*3.3,1.1,0],.035,brass)
 for(let k=0;k<10;k++)box(wreck,-.86+k*.5,4.66,0,.49,rand(1.4,2.22),.04,0x48999b)
 const chest=group(p,cache.x,.35,cache.z)
 box(chest,0,.33,0,1.67,.76,1.09,oak,timber)
 for(const x of [-.69,0,.69])box(chest,x,.34,0,.11,.8,1.12,brass,metal)
 const lid=group(area,cache.x,1.04,cache.z-.54)
 box(lid,0,.16,.54,1.77,.32,1.14,brass,metal);batch(lid)
 const treasure=glow(area,cache.x,1.64,cache.z,4.5)
 for(let j=0;j<10;j++)rock(p,cache.x,1.65+j*.55,cache.z,.044,.088,.044,light,true)
 orb(p,pearl.x,pearl.y-.27,pearl.z,.86,.33,.64,0xe29eaa)
 const gem=group(area,pearl.x,pearl.y+.23,pearl.z)
 orb(gem,0,0,0,.32,.32,.32,light,true);batch(gem);glow(gem,0,0,0,2)
 for(const [j,r] of rails.entries()){
  const color=r.pole?red:blue
  for(let d of [-1,1])beam(p,[r.x,r.y-.35,r.z+d*.32],[r.end,r.y-.35,r.z+d*.32],.09,brass)
  for(let x of [r.x,r.end])cyl(p,x,r.y*.5-.2,r.z,.18,.32,r.y-.34,0x276471,8,metal)
  for(let k=0;k<=10;k++)rock(p,r.x+(r.end-r.x)*k/10,r.y-.32,r.z,.078,.065,.074,color,true)
  const ball=group(area,r.x,r.y,r.z)
  orb(ball,0,0,0,.62,.62,.62,color,true)
  for(let x of [-.31,.31])ring(ball,x,0,0,.54,light,.065).rotation.y=PI/2
  batch(ball)
  cyl(p,r.end,r.y+1.56,r.z,.68,.77,.24,brass,8,metal)
  ring(p,r.end,r.y+1,r.z,.57,light).rotation.y=PI/2
  const lit=group(area,r.end,r.y+1,r.z)
  orb(lit,0,0,0,.48,.59,.48,light,true)
  for(let k=0;k<18;k++)rock(lit,r.end===7?.11*k:.61*k,0,(launch.z-r.z)*k/18,.082,.09,.085,light,true)
  batch(lit);glow(lit,0,0,0,5.5)
  moves.push((s,t)=>{lit.visible=s.cells[j]===1;ball.position.x+=((r.x+(r.end-r.x)*s.cells[j])-ball.position.x)*.16;ball.rotation.x=t;ball.scale.setScalar(1+(s.pull===j?s.pulse:0))})
 }
 const bubbles=group(area)
 for(let k=0;k<112;k++){
  const y=rand(0,11)
  ring(bubbles,rand(-10,10),y,rand(-9,9),rand(.024,.11),0x93f5ff,.009).rotation.y=PI/2
 }
 batch(bubbles)
 const spout=group(area,launch.x,0,launch.z)
 for(let k=0;k<8;k++)ring(spout,0,6+k*.62,0,1.45,blue).rotation.x=PI/2
 batch(spout)
 for(let j=0;j<3;j++){
  const fish=group(area)
  for(let k=0;k<8;k++){
   let x=rand(-2.7,2.7),y=rand(-.9,.9),z=rand(-.94,.94)
   orb(fish,x,y,z,.38,.15,.11,j?0xff9254:blue);rock(fish,x-.32,y,z,.14,.18,.046,light,true)
  }
  batch(fish);moves.push((s,t)=>{let a=t*.42+j*2;fish.position.set(8*sin(a),3.7+2*j+sin(t),7*cos(a));fish.rotation.y=a})
 }
 batch(p)
 return (s,t)=>{
  area.visible=!!s.wet
  if(!s.wet)return
  moves.forEach(f=>f(s,s.env));lid.rotation.x=s.found?1.75:0;treasure.visible=!s.found;gem.visible=!s.pearl
  spout.visible=s.cells.every(v=>v===1);spout.position.y=t%1*.62;bubbles.position.y=t%3-1
 }
}

