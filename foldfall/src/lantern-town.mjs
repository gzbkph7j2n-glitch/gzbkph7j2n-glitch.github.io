import {lights} from './skate-batch.mjs'
import * as T from './vendor/three.module.min.js'
import {portHouses} from './powder.mjs'
import {height} from './range.mjs'
const {PI,sin,cos,hypot,abs,atan2}=Math
const snow=0xf1f6ff,walnut=0x592738,dark=0x2b2036,cream=0xffdfa8,brass=0xec9c45,flame=0xffbd58,holly=0x0c6552
const palette=[
 [0xda533d,0x255465,0xff5545],[0x328c84,0x99364d,0xef8731],
 [0xf2ae53,0x27536e,0xef393b],[0x6485bc,0x802d58,0x468b9d],
 [0xb8455c,0x295275,0x429682],[0x217080,0xaf3f35,0xce3f48]]
const sides=[-1,1]
export function lanternTown(K,parent){
 const {group,mesh,box,orb,cyl,beam,rock,batch,glow,lite}=K
 const houses=[],rotors=[],smoke=[],sparkles=[]
 const small=new T.SphereGeometry(1,8,5),lozenge=new T.OctahedronGeometry(1)
 const bead=(p,x,y,z,r,c=flame,lit=true)=>mesh(p,lozenge,c,x,y,z,r,r,r,lit)
 const puff=(p,x,y,z,w,h,d,c=snow,lit=false)=>mesh(p,small,c,x,y,z,w,h,d,lit)
 const ring=(p,x,y,z,r,c,w=.07,lit=false)=>mesh(p,new T.TorusGeometry(r,w,5,32),c,x,y,z,1,1,1,lit)
 const disc=(p,x,y,z,r,c,lit=false)=>cyl(p,x,y,z,r,r,.12,c,24,lit).rotation.x=PI/2
 const siding=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x251326})
 // Painted planks, warmer at the lower edge where the shop lights hit the facade.
 siding.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 plank;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplank=position;')
  sh.fragmentShader='varying vec3 plank;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 p=plank;float row=p.y*2.8+.015*sin(4.*p.x+3.*p.z);
   float joint=smoothstep(.055,.12,fract(row));
   float grain=sin(74.*p.y+sin(6.*p.y+p.x*2.)*3.+sin(p.z*2.4));
   outgoingLight+=diffuseColor.rgb*(.23+.09*sin(floor(row)*5.)+.04*grain);
   outgoingLight*=.69+.31*joint;
   #include <opaque_fragment>`)
 }
 function star(p,x,y,z,r,c=cream){
  for(let i=0;i<5;i++){
   const a=i*2*PI/5
   cyl(p,x+sin(a)*r*.59,y+cos(a)*r*.59,z,.012,r*.34,r*.92,c,5,true).rotation.z=-a
  }
  bead(p,x,y,z,r*.48,c)
 }
 function garland(p,x1,x2,y,z,drop,count){
  const point=t=>[x1+(x2-x1)*t,y-drop*sin(t*PI),z]
  for(let j=0;j<count;j++){
   const [x,h]=point(j/count)
   beam(p,point(j/count),point((j+1)/count),.104,holly)
   bead(p,x,h-.10,z+.07,j%4===2?.119:.067,j%4===2?0xff4c34:j%2?0xffcb57:0xfff2b1)
  }
 }
 function roundWindow(g,x,y,z,r){
  disc(g,x,y,z,r,walnut);disc(g,x,y,z+.08,r*.84,flame,true)
  ring(g,x,y,z+.16,.91*r,brass,.072)
  for(const a of [0,PI/2])box(g,x,y,z+.18,.087,r*1.73,.09,walnut).rotation.z=a
  puff(g,x,y+r*.99,z+.05,r*.82,.14,.19)
 }
 function windowBox(p,x,y,w,h,shutters=true){
  box(p,x,y,0,w+.32,h+.28,.19,walnut)
  box(p,x,y,.105,w+.15,h+.11,.05,cream)
  box(p,x,y,.14,w,h,.09,0xff9d32,true)
  box(p,x,y-.12*h,.19,w*.92,h*.71,.03,0xffda7b,true)
  for(const d of sides){
   if(shutters){
    box(p,x+d*(w*.5+.27),y,.12,.29,h+.12,.14,holly)
    for(const a of [-1,1])box(p,x+d*(w*.5+.27),y+a*h*.29,.201,.34,.077,.08,brass)
   }
   box(p,x+d*w*.21,y,.25,.062,h,.08,walnut)
  }
  box(p,x,y+h*.16,.27,w,.064,.093,walnut)
  box(p,x,y-h*.5-.11,.18,w+.52,.17,.46,walnut)
  puff(p,x,y-h*.5+.029,.28,w*.56+.19,.11,.22)
 }
 function turret(p,x,y,z,r,h,wall,roof){
  const g=group(p,x,y,z)
  cyl(g,0,h/2,0,r*.92,r,h,wall,10,siding)
  for(const a of [0,.59,.92,1])cyl(g,0,h*a,0,r*1.06,r*1.06,.17,walnut,10)
  for(let j=0;j<10;j++){
   const pane=group(g);pane.rotation.y=j*PI/5
   box(pane,0,h*.77,r*.896,.38*r,1.24,.09,walnut)
   box(pane,0,h*.77,r*.94,.27*r,1.09,.097,flame,true)
  }
  for(let i=0;i<3;i++){
   const a=1-i*.31
   cyl(g,0,h+r*(.56+i*.78),0,r*(a-.29),r*(a+.37),r*1.29,roof,10)
   cyl(g,0,h+r*(.77+i*.78),0,r*(a-.31),r*(a+.34),r*1.31,snow,10)
  }
  cyl(g,0,h+3.16*r,0,.035,.078,1.6,brass,8)
  star(g,0,h+3.16*r+.64,0,.34)
 }
 // The curving eaves are built as sloped beams with thick, overhanging snow caps.
 function gable(p,w,h,rise,z,depth,roof,wall,detail){
  const count=5
  for(const d of sides){
   const path=t=>[d*(w+.56)*t,h+rise*(1-t)**1.37]
   for(let j=0;j<count;j++){
    const [a,b]=path(j/count),[x,y]=path((j+1)/count),l=hypot(x-a,y-b)+.09
    const mid=(x+a)/2,H=(y+b)/2,angle=atan2(y-b,abs(x-a))*d
    const fill=H-h+.29
    box(p,mid,h+fill/2-.21,z,abs(x-a)+.016,fill,depth-.85,wall,siding)
    for(const [dy,thick,c] of [[-.13,.37,roof],[.18,.37,snow]]){
     box(p,mid,H+dy,z,l,thick,depth+.15,c).rotation.z=angle
    }
    for(const side of sides){
     box(p,mid,H-.214,z+side*(depth*.5+.1),l,.26,.19,walnut).rotation.z=angle
     box(p,mid,H-.11,z+side*(depth*.5+.21),l,.069,.082,cream).rotation.z=angle
    }
    if(detail){
     puff(p,mid,H+.185,z+depth*.5,.57*l,.238,.32).rotation.z=angle
     bead(p,mid,H-.35,z+depth*.5+.23,.095,j%2?0xff6c37:0xffdf88)
     if(j>2)cyl(p,mid,H-.55,z+depth*.5+.11,.099,.005,.33+.13*j,0xb8def5,5)
    }
   }
   const eave=d*(w+.56)
   for(let j=0;j<(detail?10:4);j++){
    const Z=z+depth*(j/(detail?10:4)-.45)
    puff(p,eave,h+.18,Z,.33,.26,.82+.18*sin(j))
    if(detail&&j%2===0)cyl(p,eave,h-.325,Z,.13,.01,.5+.3*cos(j*3),0xbbe6ff,5)
   }
  }
 }
 function sign(g,kind,z,accent){
  const p=group(g,3.26,3.32,z+.94);p.rotation.y=.65
  box(p,0,1,-.38,1.94,.13,.19,walnut)
  for(const d of sides)cyl(p,d*.4,.66,0,.029,.029,.68,brass,5)
  disc(p,0,0,0,.79,dark);ring(p,0,0,.095,.742,brass,.062,true)
  if(kind===0||kind===4){
   // A rising loaf with three scoring marks.
   puff(p,0,-.04,.17,.56,.305,.19,0xff9229,true)
   for(let i=-1;i<=1;i++)box(p,i*.2,.082,.343,.054,.21,.04,cream,true).rotation.z=-.31
  }else if(kind===1||kind===5){
   ring(p,.03,.19,.17,.335,cream,.061,true)
   box(p,.03,-.3,.17,.09,.49,.11,cream,true)
   box(p,.14,-.44,.17,.24,.086,.09,cream,true)
  }else star(p,0,0,.22,.56,0xffd861)
  puff(p,0,.79,0,.77,.16,.27)
 }
 function threshold(front,id,h,accent){
  // A pair of striped sugar crooks frames the bakery. Each hook bends inwards.
  if(id===0||id===4){
   for(const d of sides){
    const x=d*3.61
    for(let j=0;j<10;j++)cyl(front,x,.14+j*.28,.8,.128,.128,.282,j%2?0xff493f:cream,8)
    const hook=t=>[x-d*.35*(1-cos(t)),2.8+.35*sin(t),.8]
    for(let j=0;j<8;j++)beam(front,hook(j*PI/8),hook((j+1)*PI/8),.23,j%2?0xff493f:cream)
    const tray=group(front,d*2.28,.76,.74)
    box(tray,0,-.27,0,1.65,.67,.84,walnut)
    for(let j=0;j<3;j++)box(tray,0,-.18*j,.42,1.68,.13,.08,j===0?brass:accent)
    for(let j=-1;j<=1;j++){
     puff(tray,j*.51,.15,0,.24,.196,.35,0xff972f)
     for(const dz of [-.12,.12])puff(tray,j*.51,.31,dz,.14,.037,.053,cream)
    }
   }
  }else{
   // Evergreen wreath on the door and a pair of ribboned boxes.
   ring(front,0,1.58,.59,.41,holly,.105)
   for(let j=0;j<9;j++)bead(front,.41*sin(j*.698),1.58+.41*cos(j*.698),.68,.073,j%2?0xff3838:cream)
   for(const d of sides){
    const gift=group(front,d*1.76,.385,.89)
    gift.rotation.y=.25*d
    box(gift,0,0,0,.72,.72,.71,d>0?accent:holly)
    box(gift,0,0,0,.129,.758,.75,cream)
    box(gift,0,0,0,.76,.758,.13,cream)
    for(const a of sides)ring(gift,a*.116,.459,0,.119,brass,.043)
   }
  }
  for(const a of sides)puff(front,a*3.18,.025,.54,.97,.31,.72)
  if(id===0){
   // Giant toasted pretzel hanging above the awning.
   for(const a of sides){
    ring(front,.29*a,h-.98,.53,.448,0xffae42,.134,true)
    beam(front,[.69*a,h-1,.55],[-.34*a,h-1.61,.6],.21,brass)
    for(let j=0;j<4;j++)bead(front,a*(.29+.44*sin(j*1.17)),h-.98+.44*cos(j*1.17),.68,.059)
   }
  }
 }
 function cottage(x,z,d,i){
  const id=(i+(d===1?3:0))%6,[wall,roof,accent]=palette[id]
  const building=group(parent,x,height(x,z)-.09,z)
  building.rotation.y=(d<0?0:PI)+.065*sin(i*21+d)
  const g=group(building),h=[6.38,8.1,5.83,7.05,6.23,7.7][id],rise=[3.3,4.8,3.86,5.1,3.56,4.5][id]
  const w=3.78+.25*cos(i*7),z0=3.72
  box(g,0,h/2,0,2*w,h,2*z0,wall,siding)
  box(g,0,.36,0,2*w+.29,.81,2*z0+.24,dark)
  for(const y of [.83,3.7,h-.12]){
   box(g,0,y,0,2*w+.24,.24,z0*2+.25,walnut)
   box(g,0,y+.14,0,2*w+.3,.067,z0*2+.27,brass)
  }
  for(const side of sides){
   for(const edge of sides)box(g,side*w,h/2,edge*z0,.29,h,.3,walnut)
   const flank=group(g,side*w,0,0);flank.rotation.y=side*PI/2
   for(const a of sides){
    windowBox(flank,a*1.84,2.13,1.37,1.86,false)
    windowBox(flank,a*1.84,(h+3.64)/2,1.14,1.38,false)
    beam(flank,[0,3.85,.12],[a*.88,h-.18,.12],.118,walnut)
   }
   garland(flank,-3.65,3.65,3.65,.33,.42,14)
  }
  gable(g,w,h,rise,0,8.74,roof,wall,true)
  const front=group(g,0,0,z0+.066)
  for(const a of sides){
   windowBox(front,a*2.23,2.02,1.89,1.99,false)
   windowBox(front,a*1.68,(h+3.65)/2,1.17,Math.min(1.68,h-4.19))
   beam(front,[a*w,h-.26,.18],[a*2.67,h-1.28,.18],.147,walnut)
   beam(front,[0,h+.04,.31],[a*2.68,h+rise*.31,.31],.14,walnut)
   for(let j=0;j<4;j++){
    const X=a*2.22+(j-1.5)*.4
    puff(front,X,1.286,.41,.189,.181+(j%2)*.121,.171,[0xeb673a,0xcf2e48,0x62b6b8,0x804348][j])
    bead(front,X,1.49+(j%2)*.106,.43,.084)
   }
  }
  roundWindow(front,0,h+rise*.45,.39,.9)
  box(front,0,1.39,.2,1.68,2.83,.29,walnut)
  box(front,0,1.36,.38,1.36,2.56,.14,roof)
  windowBox(front,0,1.97,.84,.85,false)
  bead(front,.46,1.03,.54,.096)
  box(front,0,.16,.65,2.26,.39,1.14,dark)
  box(front,0,.34,.71,2.28,.1,1.18,snow)
  for(let j=0;j<15;j++){
   const X=(j-7)*.481,c=j%2?cream:accent
   box(front,X,3.46,.76,.488,.125,1.48,c).rotation.x=.29
   puff(front,X,3.18,1.446,.268,.23,.14,c)
  }
  garland(front,-3.61,3.61,3.14,1.55,.29,22)
  threshold(front,id,h,accent)
  sign(front,id,0,accent)
  if(id===1||id===3||id===4)turret(g,-3.31,.2,1.41,1.49,h+1.74,wall,roof)
  if(id===2||id===5){
   const wing=group(g,2.91,0,.48)
   wing.rotation.y=PI/2
   gable(wing,1.81,h-.25,rise*.83,0,3.32,roof,wall,true)
   roundWindow(wing,0,h+rise*.29,1.32,.64)
  }
  const chimney=h+rise*.62
  box(g,2,chimney-1.94,-1.86,.91,5.5,.95,0x993e38,siding)
  for(let j=0;j<4;j++)box(g,2,chimney-.37+j*.37,-1.86,1.01,.105,1.07,j===3?snow:cream)
  puff(g,2,chimney+.86,-1.86,.71,.23,.686)
  smoke.push([x-d*2,building.position.y+chimney+.91,z+d*1.86])
  batch(g)
  const light=glow(building,0,h+rise*.45,4.48,4.4,0xff9b4e)
  light.material.opacity=.42
  for(const side of sides)glow(building,2.23*side,2.1,4.55,4.7,0xffae52).material.opacity=.4
  lights(building);houses.push(building)
 }
 for(const data of portHouses)cottage(...data)
 // A clock spans the ice on twin towers. Hands turn independently of the casing.
 const gateway=group(parent,-118,58,225);gateway.rotation.y=-PI/2
 const staticGate=group(gateway)
 for(const d of sides){
  turret(staticGate,d*8.7,-.4,0,2.26,14.5,0xce4637,0x256774)
  for(let j=0;j<13;j++){
   const a=PI*.5*j/12,b=PI*.5*(j+1)/12
   for(const side of sides)beam(staticGate,[d*8.7*sin(a),6.15+5*cos(a),side*1.16],[d*8.7*sin(b),6.15+5*cos(b),side*1.16],.27,brass)
   box(staticGate,d*8.7*sin(a),9.25+2.5*cos(a),0,1.02,6.1-5*cos(a),2.3,0x943c37,siding)
   bead(staticGate,d*8.7*sin(a),5.88+5*cos(a),1.56,.164)
  }
 }
 box(staticGate,0,12.59,0,17.6,.53,3.77,snow)
 box(staticGate,0,15.64,0,6.72,7.7,4.58,0x257277,siding)
 gable(staticGate,3.61,19.3,4.97,0,5.63,0xba4332,0x287578,true)
 star(staticGate,0,24.99,0,1.05,0xffcc61)
 for(const d of sides){
  const face=group(staticGate,0,15.66,d*2.43)
  face.rotation.y=d<0?PI:0
  disc(face,0,0,0,3.3,walnut);disc(face,0,0,.1,2.88,0xffca63,true)
  ring(face,0,0,.17,3.14,brass,.22);ring(face,0,0,.21,2.17,walnut,.05)
  for(let i=0;i<12;i++){
   const a=PI*i/6
   box(face,2.58*sin(a),2.58*cos(a),.25,.17,.46,.13,dark).rotation.z=-a
  }
  for(let i=0;i<2;i++){
   const pointer=group(gateway,0,15.66,d*(2.79+i*.09)),L=i?2.21:1.55
   box(pointer,0,L/2,0,.19,L,.13,dark);bead(pointer,0,L,0,.232,walnut,false);batch(pointer)
   rotors.push([pointer,d*(i?-.17:-.014),i?-.77:1.17])
  }
  glow(gateway,0,15.66,d*3.11,11,flame).material.opacity=.28
 }
 batch(staticGate)
 // Nest the houses in a dense snow-laden tree line behind the walkable street.
 const trees=group(parent)
 for(let i=0;i<94;i++){
  const d=i%2?1:-1,x=-235+(i*53%173),z=225+d*(39+(i*19%28))
  if(hypot(x+150,z-268)<21)continue
  const y=height(x,z),size=6+9*(.5+.5*sin(i*1.7))
  if(y>71||abs(height(x+2,z)-height(x-2,z))>3)continue
  cyl(trees,x,y+1,z,.28,.52,4.8,walnut,6)
  for(let j=0;j<4;j++){
   const R=size*(.263-j*.048),Y=y+size*(.26+j*.188)
   cyl(trees,x,Y,z,.05,R,size*.46,0x14485a,8)
   cyl(trees,x,Y+.83,z,.057,R*.97,size*.435,snow,8)
  }
 }
 batch(trees)
 const mist=new T.BufferGeometry(),pos=new Float32Array(smoke.length*6*3)
 mist.setAttribute('position',new T.BufferAttribute(pos,3))
 const map=K.texture(64,64,g=>{
  const a=g.createRadialGradient(32,32,0,32,32,32)
  a.addColorStop(0,'#fff9f4bb');a.addColorStop(1,'#fff9f400');g.fillStyle=a;g.fillRect(0,0,64,64)
 })
 const steam=new T.Points(mist,new T.PointsMaterial({size:2.93,map,opacity:.37,transparent:true,depthWrite:false}))
 steam.frustumCulled=false;parent.add(steam)
 return (s,wide)=>{
  for(const house of houses){
   const {x,z}=house.position
   house.visible=hypot(s.x-x,s.z-z)<(wide?248:lite?124:167)
  }
  for(const [p,v,a] of rotors)p.rotation.z=a+s.env*v
  for(let j=0;j<smoke.length;j++)for(let i=0;i<6;i++){
   const [x,y,z]=smoke[j],a=(i+j*.8+s.env*.87)%6
   pos.set([x+a*.39+.36*sin(a*1.6+j),y+a,z+.46*sin(a+j)],(j*6+i)*3)
  }
  mist.attributes.position.needsUpdate=true
 }
}
