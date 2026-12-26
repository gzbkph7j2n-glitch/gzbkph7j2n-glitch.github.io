import {lights} from './skate-batch.mjs'
import {observatory} from './observatory.mjs'
import * as T from './vendor/three.module.min.js'
import {carousel,gates,dial} from './festival.mjs'
import {winterGarden} from './winter-garden.mjs'
const {PI,sin,cos,abs,hypot}=Math,turn=2*PI
const navy=0x132748,red=0xcb2848,cream=0xffebba,amber=0xffbd49,gold=0xe58d39,aqua=0x65fff8
const pair=[-1,1]

export function midway(K,parent){
 const {lite,mesh,group,box,rock,cyl,orb,batch,beam,glow}=K
 const gem=new T.OctahedronGeometry(1)
 const bead=(p,x,y,z,r,c=cream)=>mesh(p,gem,c,x,y,z,r,r,r,true)
 function ring(p,x,y,z,r,w,c,lit=false,flat=false){
  const o=mesh(p,new T.TorusGeometry(r,w,6,64),c,x,y,z,1,1,1,lit)
  if(flat)o.rotation.x=PI/2
  return o
 }
 function crown(p,x,y,z,r,c){
  for(let i=0;i<8;i++){
   const a=i*PI/4,l=i%2?r*.55:r
   cyl(p,x+.48*l*sin(a),y+.48*l*cos(a),z,.012,l*.24,l,c,5,true).rotation.z=-a
  }
 }
 function whale(p,c){
  // Carved wooden humpbacks with separate flippers and a split tail.
  orb(p,0,0,0,1.43,.82,.76,c)
  orb(p,-.23,-.29,0,1.22,.59,.74,cream)
  orb(p,1.37,.18,0,1.14,.4,.35,c).rotation.z=.37
  for(const d of pair){
   orb(p,2.4,.7,d*.35,.39,.16,.66,c).rotation.x=d*-.41
   orb(p,-1.04,.032,d*.533,.123,.127,.092,navy)
   bead(p,-1.07,.074,d*.609,.04)
   orb(p,.19,-.39,d*.787,.77,.15,.24,c).rotation.z=-.47
   for(let k=0;k<4;k++)bead(p,.37+k*.218,.27+.07*sin(k),d*(.68-.055*k),.052)
  }
  for(let i=0;i<5;i++)bead(p,-.52+.34*sin(i*3),1+i*.165,.18*sin(i),.06,aqua)
 }
 function musicBox(root){
  const [x,z]=carousel
  const base=group(root,x,58,z),deck=group(base),spin=group(base),fixed=group(base)
  for(const [y,r,H,c] of [[.3,7.22,.85,navy],[.77,7.42,.22,gold],[.96,7.25,.2,red],[1.12,7.03,.19,cream],[4.3,1.47,6.4,red],[7.26,7.4,.47,gold],[7.68,7.93,.68,navy]]){
   cyl(deck,0,y,0,r,r,H,c,50)
  }
  for(let j=0;j<24;j++){
   const a=j*turn/24,p=group(deck);p.rotation.y=a
   mesh(deck,new T.CylinderGeometry(.56,8.64,4.6,4,1,true,a,turn/24),j%2?red:cream,0,10.29,0,1,1,1)
   orb(p,0,7.87,8.07,1.16,.61,.52,j%2?red:cream)
   for(let k=0;k<3;k++)bead(p,(k-1)*.68,7.64+.14*abs(k-1),8.58,.124,amber)
   bead(p,0,.58,7.28,.135)
   if(j%3===0){
    cyl(p,0,3.97,1.46,.106,.106,6.6,amber,7,true)
    crown(p,0,4,1.63,.68,cream)
   }
  }
  for(let j=0;j<4;j++)ring(deck,0,8.65+j*.99,0,7.58-1.74*j,.079,gold,true,true)
  cyl(deck,0,13.01,0,.12,.2,2.1,gold,9);crown(deck,0,14.33,0,1.89,amber)
  glow(base,0,14.33,0,5.26,amber)
  for(const y of [1.06,7.16,8.02])ring(deck,0,y,0,y===1.06?7.24:7.91,.08,amber,true,true)
  for(let j=0;j<36;j++){
   const a=j*turn/36
   for(const R of [3.2,6.72])bead(deck,R*cos(a),7.01,R*sin(a),.14)
  }
  for(let j=0;j<7;j++){
   const a=j*turn/7
   glow(base,6.6*cos(a),6.8,6.6*sin(a),3.67,amber).material.opacity=.5
  }
  batch(deck);lights(base)
  const whales=[]
  for(let j=0;j<7;j++){
   const g=group(spin);g.rotation.y=j*turn/7
   const animal=group(g,0,3.69,5.19)
   cyl(fixed,5.19*sin(g.rotation.y),4.08,5.19*cos(g.rotation.y),.072,.096,6.14,amber,9)
   whale(animal,[0x1f90b8,0x9855aa,0x3ebea6][j%3]);batch(animal)
   whales.push(animal)
  }
  batch(fixed)
  const pads=[]
  for(let j=0;j<8;j++){
   const a=j*PI/4-PI
   const key=group(base)
   for(let i=0;i<5;i++){
    const t=a+i*PI/20
    const shape=new T.RingGeometry(8.65,14.75,5,1,t+.006,PI/20-.012)
    const note=mesh(key,shape,i%2?0x24375e:0xf8e6ad,0,.11,0,1,1,1,true)
    note.rotation.x=PI/2
   }
   batch(key)
   const mat=key.children[0].material=key.children[0].material.clone()
   mat.transparent=true;mat.opacity=.43
   pads.push(mat)
  }
  return s=>{
   const lively=s.musicUntil>s.env
   spin.rotation.y=fixed.rotation.y=-s.env*.33
   whales.forEach((o,j)=>{o.position.y=3.89+sin(1.65*s.env+j*2.4)*(lively?1.07:.65);o.rotation.z=.21*cos(1.65*s.env+j*2.4)})
   pads.forEach((m,j)=>{m.opacity=s.note===j?.99:.39;m.color.set(s.note===j?0xffbd64:0xffffff)})
  }
 }
 function grove(root){
  const updateTrees=winterGarden(K,root),lamps=[]
  const colors=[0x9ef7ff,0xffc386,0xff99cc,0xbcadff]
  for(const [j,[x,z]] of gates.entries()){
   const frame=group(root,x,58,z);frame.rotation.y=PI/2
   const p=group(frame)
   for(const d of pair){
    cyl(p,6.4*d,1.17,0,.8,1.28,2.46,navy,8)
    cyl(p,6.4*d,2.39,0,.9,.88,.29,amber,8,true)
    orb(p,6.4*d,3,0,.62,.84,.62,colors[j%4],true)
   }
   ring(p,0,1.07,0,6.53,.35,navy)
   ring(p,0,1.07,0,6.74,.067,amber,true)
   for(let k=0;k<=16;k++){
    const a=k*PI/16
    bead(p,6.53*cos(a),1.07+6.53*sin(a),.369,.126)
   }
   crown(p,0,8.35,0,1.26,colors[j%4]);batch(p)
   const lit=group(frame)
   ring(lit,0,1.07,0,6.18,.112,colors[j%4],true)
   batch(lit)
   const halo=glow(frame,0,8.35,0,5.2,colors[j%4])
   lamps.push({halo,material:lit.children[0].material=lit.children[0].material.clone()})
  }
  return s=>{
   updateTrees(s)
   lamps.forEach(({material,halo},j)=>{
    const active=s.rings.has(j)
    material.color.setScalar(active?3:.51)
    halo.material.opacity=active?.94:.33+.1*sin(s.env*2+j)
   })
  }
 }
 const scenes=[[...carousel,110,musicBox],[-375,225,192,grove],[...dial,185,root=>observatory(K,root)]]
 const entries=scenes.map(([x,z,r,init])=>({x,z,r,init,root:group(parent)}))
 return (s,wide)=>{
  for(const o of entries){
   o.root.visible=hypot(s.x-o.x,s.z-o.z)<o.r+(wide?85:0)
   if(!o.root.visible)continue
   o.update??=o.init(o.root)
   o.update(s)
  }
 }
}
