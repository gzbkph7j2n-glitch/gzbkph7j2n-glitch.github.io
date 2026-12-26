import * as T from './vendor/three.module.min.js'
const {PI,sin,cos}=Math,iron=0x263244,bronze=0xb96b30,gold=0xf6bc65,coal=0x432336,oak=0x884535,frost=0xe3edff,light=0xffd38b
// Cast bell around the pivot. The inner and outer walls share the flared lip.
export function bell(K,base,head,j){
 const {mesh,cyl,box,orb,beam,rock,group,metal,timber}=K
 const H=j?3.49:3.92
 const sections=[[.04,-1.37],[.32,-1.44],[.41,-1.68],[.53,-2.21],[.66,-2.47],[.86,-2.59],[.9,-2.56],[.9,-2.46],[.81,-2.42],[.66,-2.19],[.57,-1.84],[.52,-1.54],[.46,-1.42],[.27,-1.32],[.23,-1.25],[.04,-1.25]]
 mesh(head,new T.LatheGeometry(sections.map(v=>new T.Vector2(...v)),K.lite?18:32),bronze,0,.26,0,1,1,1,metal)
 for(const [r,y,col] of [[.87,-2.21,gold],[.726,-2.06,coal],[.596,-1.72,gold],[.55,-1.39,gold],[.5,-1.24,coal]]){
  cyl(head,0,y,0,r,r+.023,.057,col,24,metal)
 }
 for(let k=0;k<16;k++){
  let a=k*PI/8
  rock(head,.666*sin(a),-1.89,.666*cos(a),.05,k%2?.064:.124,.05,k%2?gold:light,k%2?metal:true)
 }
 cyl(head,0,-.58,0,.078,.126,1.21,iron,10)
 cyl(head,0,-.92,0,.19,.18,.18,gold,12,metal)
 cyl(head,0,-1.97,0,.048,.06,.97,coal,8)
 orb(head,0,-2.43,0,.205,.232,.205,gold,metal)
 box(head,0,-.38,0,.32,.24,1.09,oak,timber)
 for(let d of [-1,1]){
  beam(head,[0,-.37,.47*d],[0,-1.07,.21*d],.045,gold)
  const z=d*1.92
  if(!j){
   box(base,0,H/2-.56,z,.36,H+1.26,.36,oak,timber)
   box(base,0,H+.12,0,.52,.35,4.53,coal,timber)
   box(base,0,H+.32,0,.59,.16,4.73,frost)
   beam(base,[0,H-1.1,z],[0,H,.98*d],.124,oak)
  }
  for(let y of [.15,H-1,H-.26]){
   box(base,0,y,z,.424,.26,.424,iron)
   box(base,0,y+.12,z,.45,.05,.45,bronze,metal)
   cyl(base,-.22,y,z,.063,.063,.075,gold,8,metal).rotation.z=PI/2
  }
  for(let y of [-.4,-.13])cyl(base,0,y,0,1.62,1.64,.08,bronze,24,metal)
  beam(base,[-.03,H-.1,z*.87],[-.08,.13,z*.72],.031,gold)
  cyl(base,-.08,.17,z*.72,.16,.23,.29,iron,10)
  for(let k=0;k<10;k++){
   const a=k*PI/5
   rock(base,1.46*sin(a),.065,1.46*cos(a),.06,.041,.06,gold,metal)
  }
  const pulley=group(base,-.26,H-.47,z*.89)
  for(let x of [0,-.11])mesh(pulley,new T.TorusGeometry(.37,.052,5,20),gold,x,0,0,1,1,1,metal).rotation.y=PI/2
  for(let k=0;k<4;k++)box(pulley,-.05,0,0,.08,.76,.067,bronze,metal).rotation.x=k*PI/4
  cyl(pulley,-.11,0,0,.128,.128,.26,iron,12).rotation.z=PI/2
  beam(base,[-.3,H-.47,z*1.09],[-.3,.9,z*1.09],.037,bronze)
  cyl(base,-.3,.87,z*1.09,.122,.169,.56,iron,10)
  cyl(base,-.3,1.08,z*1.09,.155,.16,.1,light,10,true)
 }
}
// Tint the existing grid once so even a phone without a shadow map has contact patches.
export function snowShading(g,i,marks){
 const a=g.attributes.position,colors=new Uint8Array(a.count*3)
 const patches=marks.map(m=>[m.x,m.z,m.r*1.3,.61])
 for(let d of [-1,1])patches.push([-6.24,d*3.16,1.07,.55],[.4,7*d,3.3,.45],[6,5.7*d,2.8,.56])
 for(let k=0;k<a.count;k++){
  const x=a.getX(k),z=a.getZ(k)
  let shade=1
  for(const [u,v,r,w] of patches)shade*=1-w*Math.exp(-((x-u)**2+(z-v)**2)/(r*r))
  colors.set([Math.floor(221*shade),Math.floor(228*shade),Math.floor(255*(.32+.68*shade))],k*3)
 }
 g.setAttribute('color',new T.BufferAttribute(colors,3,true))
}
