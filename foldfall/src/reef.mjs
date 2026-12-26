import {sand,shafts} from './glacier.mjs'
import * as T from './vendor/three.module.min.js'
import {floor,rails,launch,cache,pearl} from './lagoon.mjs'
import {center} from './expedition.mjs'
const {PI,sin,cos}=Math,brass=0xcd9354,oak=0x704348,light=0xffedaa,blue=0x32dbff,red=0xff4a53
export function reef(root,K){
 const {group,mesh,box,cyl,beam,orb,rock,glow,batch,rand,timber,metal,slate}=K
 const c=center(1,2),area=group(root,c.x,c.y+floor,c.z),p=group(area),moves=[]
 const ring=(p,x,y,z,r,col,w=.047)=>mesh(p,new T.TorusGeometry(r,w,5,28),col,x,y,z,1,1,1,true)
 sand(area,K,moves);shafts(area,K,moves)
 const dark=0x102e42,bronze=0x986133
 // Swept copper mains with collars and alternating signal lamps
 const line=(nodes,r,col)=>{
  const path=new T.CatmullRomCurve3(nodes.map(v=>new T.Vector3(...v)))
  mesh(p,new T.TubeGeometry(path,28,r,8,false),col,0,0,0,1,1,1,metal)
  for(let i=0;i<=10;i++){
   const a=i/10,u=path.getPoint(a),v=path.getTangent(a)
   const joint=cyl(p,u.x,u.y,u.z,r*1.28,r*1.28,.15,bronze,10,metal)
   joint.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v)
   rock(p,u.x,u.y+r*1.3,u.z,.052,.064,.056,0x95ffea,true)
  }
 }
 line([[-10,0,-2.1],[-4,.26,-1.8],[.98,.3,-4],[4.4,.39,-4.2],[7,.42,-4],[8.88,.56,-1.6],[9,1.49,0]],.205,dark)
 line([[-2,.26,4],[1.8,.46,3.26],[7,.51,4],[9,1,2],[9,1.49,0],[9,7.88,0]],.21,0x22635f)
 for(let i=0;i<22;i++){
  let a=i*2.4,r=9.4+1.83*sin(i*7),q=group(p,r*cos(a),0,r*sin(a))
  rock(q,0,.06,0,1.84,.68,1.21,dark,slate)
  for(let k=0;k<(K.lite?5:8);k++){
   let u=k*.82,h=.7+.42*sin(i*6.12+k*3)
   const v=group(q,cos(u),.32,sin(u))
   v.rotation.z=.44*cos(u)
   for(let l=0;l<4;l++){
    const t=group(v,0,l*h*.56,0)
    t.rotation.y=l*1.4
    rock(t,0,0,0,.47-l*.061,.097,.376,l%2?0x26736a:0x137571)
    rock(t,-.18,.063,.018,.26,.039,.23,i%3?0x53e5bb:0xff967f,true)
   }
  }
 }
 for(let k=0;k<16;k++){
  const sprig=group(p,rand(-10,11),0,k%2?rand(5,9):rand(-9,-5))
  for(let j=0;j<5;j++){
   const g=group(sprig,.53*sin(j*9),0,.44*cos(j*9))
   g.rotation.z=.52*sin(j+1)
   for(let r=0;r<6;r++)rock(g,.14*sin(r),.4*r+.24,0,.139,.38,.044,r===5?0x6be2a8:0x238268,r===5).rotation.z=-.31*cos(r)
  }
 }
 for(let k=0;k<36;k++){
  const a=k*.32,r=rand(13.6,17.7),x=r*cos(a),z=.89*r*sin(a),h=rand(3,11)
  rock(p,x,0,z,2.96,h,2.6,k%2?0x205676:0x264465,slate)
  cyl(p,x,12.8,z,1.55,.16,rand(1.2,6),0xa0deed,6)
  const coral=group(p,x*.86,0,z*.86);coral.rotation.y=a
  for(let j=0;j<3;j++){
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
 for(let j=-6;j<=6;j++){
  const h=1.88-j*j*.023
  box(wreck,j*.47,1.18,h+.061,.469,.092,.086,brass,metal)
  if(j%3===0){
   ring(wreck,j*.47,.9,h+.122,.149,brass,.042)
   cyl(wreck,j*.47,.9,h+.12,.125,.125,.028,light,10,true).rotation.x=PI/2
  }
 }
 const chest=group(p,cache.x,.35,cache.z)
 box(chest,0,.33,0,1.67,.76,1.09,oak,timber)
 for(const x of [-.69,0,.69])box(chest,x,.34,0,.11,.8,1.12,brass,metal)
 const lid=group(area,cache.x,1.04,cache.z-.54)
 box(lid,0,.16,.54,1.77,.32,1.14,brass,metal);batch(lid);lid.rotation.x=0
 for(let k=0;k<16;k++)orb(chest,.52*sin(k*77),.78+.11*sin(k),.33*cos(k*31),.14,.076,.144,k%3?0xffbe48:light,true)
 box(chest,0,.52,.592,.34,.32,.12,brass,metal)
 cyl(chest,0,.53,.66,.071,.071,.032,0x3b1a2e,8).rotation.x=PI/2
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
  for(let k=0;k<=12;k++){
   const x=r.x+(r.end-r.x)*k/12
   box(p,x,r.y-.56,r.z,.14,.12,1.12,bronze,metal)
   for(let d of [-1,1])rock(p,x,r.y-.452,r.z+d*.463,.062,.074,.063,light,true)
  }
  for(let x of [r.x,r.end]){
   cyl(p,x,.48,r.z,.72,.94,.72,bronze,10,metal)
   for(let k=0;k<5;k++)cyl(p,x,.88+k*(r.y-1.3)/5,r.z,.34,.38,.111,k%2?bronze:dark,10)
  }
  for(let l=0;l<8;l++){
   const a=l*PI/4
   box(p,r.end,r.y+1+.83*sin(a),r.z+.83*cos(a),.36,.27,.3,bronze,metal).rotation.x=-a
  }
  mesh(p,new T.TorusGeometry(.75,.134,6,24),brass,r.end,r.y+1,r.z,1,1,1,metal).rotation.y=PI/2
  const ball=group(area,r.x,r.y,r.z)
  orb(ball,0,0,0,.574,.574,.574,color,true)
  for(let k=0;k<8;k++){
   const a=k*PI/4
   box(ball,0,.56*sin(a),.56*cos(a),.54,.137,.119,dark,metal).rotation.x=-a
   rock(ball,0,.625*sin(a),.625*cos(a),.08,.076,.08,brass,metal)
  }
  for(let x of [-.31,.31])ring(ball,x,0,0,.54,light,.065).rotation.y=PI/2
  batch(ball)
  cyl(p,r.end,r.y+1.56,r.z,.68,.77,.24,brass,8,metal)
  ring(p,r.end,r.y+1,r.z,.57,light).rotation.y=PI/2
  const lit=group(area,r.end,r.y+1,r.z)
  orb(lit,0,0,0,.48,.59,.48,light,true)
  for(let k=0;k<=24;k++){
   let f=k/24
   rock(lit,(launch.x-r.end)*f,(launch.y-r.y-1)*f,(launch.z-r.z)*f,.089,.111,.086,light,true)
  }
  batch(lit);glow(lit,0,0,0,5.5)
  moves.push((s,t)=>{lit.visible=s.cells[j]===1;ball.position.x+=((r.x+(r.end-r.x)*s.cells[j])-ball.position.x)*.16;ball.rotation.x=t;ball.scale.setScalar(1+(s.pull===j?s.pulse:0))})
 }
 const bubbles=group(area)
 for(let k=0;k<55;k++){
  const y=rand(0,11)
  rock(bubbles,rand(-10,10),y,rand(-9,9),.022,.033,.022,0x93f5ff,true)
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
  moves.forEach(f=>f(s,s.env));lid.rotation.x+=((s.found?-1.75:0)-lid.rotation.x)*.14;treasure.visible=!s.found;gem.visible=!s.pearl
  spout.visible=s.cells.every(v=>v===1);spout.position.y=t%1*.62;bubbles.position.y=t%3-1
 }
}
