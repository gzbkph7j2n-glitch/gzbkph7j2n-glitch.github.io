import * as T from './vendor/three.module.min.js'
import {center,marks,motes,route,rocks,stepping} from './expedition.mjs'
const {sin,cos,PI,hypot}=Math,TAU=PI*2
const red=0xc6233f,ever=0x156055,snow=0xe6f6ff,night=0x24224c,brass=0xc88947,white=0xffedac,cyan=0x66eeff,pink=0xf990da
const phaseColor=[cyan,0xffb13d]
export function realm(n,kit){
 const {scene,group,batch,mesh,box,rock,orb,beam,cyl,glow,texture,rand}=kit
 const winter=n===1,root=group(scene),areas=[],jobs=[],objects=[],links=[],lights=[]
 const shade=winter?0x354f82:0x514078
 const ring=(p,x,y,z,r,w,c,lit=false)=>mesh(p,new T.TorusGeometry(r,w,6,48),c,x,y,z,1,1,1,lit)
 function circle(p,x,y,z,r,w,c,lit){ring(p,x,y,z,r,w,c,lit).rotation.x=PI/2}
 function star(p,x,y,z,r,c){
  const g=group(p,x,y,z)
  for(let k=0;k<5;k++){
   const a=TAU*k/5
   cyl(g,.45*r*sin(a),.45*r*cos(a),0,0,r*.34,r*1.04,c,5,true).rotation.z=-a
  }
  g.rotation.y=-PI/2
  return g
 }
 function gift(p,x,y,z,r,c){
  const g=group(p,x,y,z);g.scale.setScalar(r)
  box(g,0,.39,0,1,.78,1,c);box(g,0,.79,0,1.07,.16,1.07,c)
  box(g,0,.45,0,1.09,.89,.13,white,true);box(g,0,.45,0,.13,.9,1.09,white,true)
  for(let d of [-1,1])ring(g,0,1,.16*d,.16,.043,white,true).rotation.y=PI/2
 }
 function pine(p,x,z,h,festive=false){
  const q=group(p,x,0,z);q.scale.setScalar(h/5)
  cyl(q,0,.63,0,.18,.26,1.4,0x663448,9)
  for(let j=0;j<4;j++){
   let w=1.58-.29*j,y=1.68+.84*j
   cyl(q,0,y,0,.08,w,1.96,festive?ever:0x124351,11)
   cyl(q,0,y+.23,0,.04,w*.91,1.77,snow,11)
   if(festive)for(let k=0;k<20;k++){
    const a=k*TAU/20+j
    let r=w*(.94+.07*sin(4*a))
    orb(q,r*sin(a),y-.78-.13*sin(4*a),r*cos(a),.071,.071,.071,[red,white,0xffb728,white][k%4],true)
   }
  }
  if(festive)star(q,0,5.34,0,.46,white)
 }
 function lodge(p,x,z,scale){
  const g=group(p,x,0,z);g.scale.setScalar(scale);g.rotation.y=z>0?-2.54:-.46
  box(g,0,1,0,3.6,2,2.6,red)
  for(let j=0;j<9;j++)box(g,0,2+j*.166,0,3.6-.4*j,.18,2.6,red)
  box(g,1,3,-.6,.5,1.7,.5,0x70424a);box(g,1,3.82,-.6,.68,.16,.68,snow)
  for(let d of [-1,1]){
   box(g,d,2.78,0,2.84,.32,3.2,snow).rotation.z=-d*.71
   box(g,d,1,1.32,.68,.91,.08,white,true)
   box(g,d,1,1.38,.062,.95,.07,brass);box(g,d,1,1.38,.74,.07,.07,brass)
   for(let j=0;j<10;j++)orb(g,d*j*.21,3.38-j*.18,1.55,.062,.062,.062,j%3?white:0xff4824,true)
  }
  box(g,0,.84,1.34,.83,1.68,.1,ever);ring(g,0,1.26,1.44,.23,.05,white,true)
  ring(g,0,2.4,1.32,.29,.07,white,true)
 }
 function arch(p,x,z,scale){
  const g=group(p,x,0,z);g.scale.setScalar(scale);g.rotation.y=-PI/2
  for(const d of [-1,1]){
   cyl(g,d*2,1.95,0,.18,.34,4,brass,9)
   cyl(g,d*2,2,0,.13,.13,4,white,8,true)
   rock(g,d*2,4.9,0,.42,1,.42,cyan,true)
  }
  for(const r of [1.74,2,2.24])ring(g,0,3.5,0,r,r===2?.12:.025,r===2?brass:white,r!==2)
  star(g,0,5.75,0,.53,white).rotation.y=0
 }
 const sky=texture(2048,1024,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  ;(winter?['#060f35','#143667','#5888af','#967eaa','#2a4269']:['#110935','#332359','#79459d','#e68daa','#362966']).forEach((c,i)=>grad.addColorStop(i/4,c))
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  g.globalCompositeOperation='lighter'
  for(let j=0;j<2;j++)for(let i=0;i<w;i+=2){
   let t=i/w,y=(.26+.09*j+.08*sin(t*12+j)+.029*sin(t*24))*h,l=rand(.14,.29)*h
   let col=winter?'74,254,204':'133,98,251',f=g.createLinearGradient(0,y-l,0,y+32)
   f.addColorStop(0,'rgba('+col+',0)');f.addColorStop(.88,'rgba('+col+','+(.14+.12*sin(t*28))+')');f.addColorStop(1,'rgba('+col+',0)')
   g.fillStyle=f;g.fillRect(i,y-l,2,l+32)
  }
  for(let j=0;j<2400;j++){
   let x=rand(0,w),y=rand(0,h*.74),r=rand(.4,2.2)
   g.fillStyle='rgba(255,241,209,'+rand(.2,.96)+')';g.fillRect(x,y,r,r)
   if(j%30===0){g.fillRect(x-5,y,12,1);g.fillRect(x,y-5,1,12)}
  }
  g.globalCompositeOperation='source-over'
  if(winter)for(let j=0;j<3;j++){
   g.fillStyle=['#6089a5','#415f8c','#304a74'][j]
   g.beginPath();g.moveTo(0,h)
   for(let k=0;k<=80;k++)g.lineTo(k*w/80,h*(.52+.08*j+.05*sin(k*.5+j)+rand(-.055,.06)))
   g.lineTo(w,h);g.fill()
  }
  g.translate(w*.736,h*.215);g.rotate(-.33)
  let r=winter?58:136
  g.shadowColor='#ffedc2';g.shadowBlur=37
  const disc=g.createLinearGradient(0,-r,0,r);disc.addColorStop(0,'#fff5ca');disc.addColorStop(1,winter?'#ffeacc':'#d87cbb')
  g.fillStyle=disc;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()
  if(!winter)for(let j=0;j<3;j++){
   g.beginPath();g.ellipse(0,0,r*(1.62+.1*j),r*(.32+j*.024),0,-.93,PI+.93)
   g.strokeStyle='#fff0c9';g.lineWidth=j===1?8:2;g.stroke()
  }
 })
 for(let i=0;i<5;i++){
  const c=center(n,i),area=group(root,c.x,c.y,c.z),p=group(area)
  areas.push(area)
  cyl(p,0,-.34,0,8.13,7.92,.68,winter?(i===2?0x8dd8ff:snow):0x655389,64)
  cyl(p,0,-2.31,0,7.92,4.65,3.32,shade,18)
  for(let j=0;j<30;j++){
   const a=TAU*j/30,r=rand(6.38,7.18)
   rock(p,r*cos(a),-1.95,r*sin(a),1.12,rand(1.5,3.15),1.21,winter?0x759aca:night)
   if(j%3===0)rock(p,7.78*cos(a),-1.3,7.78*sin(a),.27,rand(.8,2.4),.27,winter?0xb5e6ff:0xc09afb)
  }
  circle(p,0,.015,0,7.74,.038,white,true)
  if(winter){
   for(let j=0;j<10;j++){
    let a=.59+(j%5)*.47+(j>=5?PI:0),r=7.53
    if(j%5===2&&i!==2)lodge(p,r*cos(a),r*sin(a),1.04+i*.079)
    else pine(p,r*cos(a),r*sin(a),rand(2.4,5.4),j%3===1)
   }
   for(let j=0;j<35;j++){
    let a=rand(0,TAU),r=rand(9,17)
    if(Math.abs(sin(a))>.66){rock(p,r*cos(a),-2,r*sin(a),3,2.2,3,shade);pine(p,r*cos(a),r*sin(a),rand(3,10))}
   }
   for(let x of [-3.9,4.5]){
    for(let d of [-1,1]){
     cyl(p,x,2.6,5*d,.08,.1,5.2,red,10)
     for(let k=0;k<10;k++)cyl(p,x,.27+k*.52,5*d,.11,.11,.18,snow,8)
    }
    const point=k=>[x,4.22+.99*(k/15-1)**2,k/3-5]
    for(let k=0;k<30;k++){let a=point(k);beam(p,a,point(k+1),.019,ever);orb(p,a[0],a[1]-.08,a[2],.072,.115,.072,k%3?white:0xff5145,true)}
   }
   for(let d of [-1,1])for(let j=0;j<27;j++){
    let x=j*.42-5.7;box(p,x,.012,d*(.77+.15*sin(x)),.23,.025,.074,0x86a4ce)
   }
   if(i===4){
    pine(p,4.38,0,8.55,true)
    for(let k=0;k<12;k++)gift(p,4.38+2.12*cos(k*.524),0,2.12*sin(k*.524),rand(.42,.92),[red,ever,brass][k%3])
   }
   if(i===3)circle(p,0,.028,0,3.5,.043,0x6897b5)
  }else{
   for(let j=0;j<24;j++){
    let a=j*PI/12
    const g=group(p,0,0,0);g.rotation.y=a
    box(g,0,.014,6.7,j%3?.044:.12,.03,j%3?.42:1.22,j%3?brass:white,true)
    if(j%3===0&&j%6!==0){
     let h=3.5+(j%5)
     cyl(g,0,h/2,7.35,.2,.42,h,night,8)
     cyl(g,0,h,7.35,.5,.35,.3,brass,8)
     rock(g,0,h+.91,7.35,.35,.83,.35,j%2?cyan:pink,true)
    }
   }
   for(let r of [2.35,3.5,5.93,7.3])circle(p,0,.026,0,r,.027,brass,true)
   arch(p,6.86,0,i===4?1.6:.92)
   for(let j=0;j<23;j++){
    let a=rand(0,TAU),r=rand(12,28),h=rand(-10,8)
    if(Math.abs(sin(a))>.48)rock(p,r*cos(a),h,r*sin(a),1,rand(1,4),1,j%2?0x65498b:0x9c789e)
   }
  }
  batch(p)
  marks(n,i).forEach((m,j)=>{
   let q=group(area,m.x-c.x,m.y-c.y,m.z-c.z),base=group(q),head=group(q),active=group(q)
   const color=m.phase===undefined?white:phaseColor[m.phase]
   if(m.y>c.y){
    cyl(base,0,-.22,0,1.54,1.43,.44,night,24)
    cyl(base,0,-.44,0,1.44,1.26,.09,color,24,true)
    cyl(base,0,-.82,0,1.22,.2,.7,shade,8)
   }
   circle(base,0,.046,0,1.16,.067,color,true)
   circle(base,0,.05,0,.94,.02,brass)
   if(winter&&i===0)gift(head,0,0,0,.96,[red,ever,0xdf8123][j])
   else if(winter&&i===1){
    cyl(head,0,.57,0,.31,.52,.79,0xfaca46,18)
    orb(head,0,.91,0,.32,.26,.32,brass);orb(head,0,.12,0,.15,.16,.15,white,true)
    circle(head,0,.18,0,.51,.06,white,true)
    for(let d of [-1,1])orb(head,0,1.21,.21*d,.12,.14,.28,red)
   }else if(winter&&i===2){
    for(let k=-1;k<2;k++)rock(head,0,.4,.36*k,.22,k?.44:.89,.23,0x4dafea).rotation.x=k*.34
   }else if(winter||m.act==='freeze')star(head,0,.58,0,.6,color)
   else{
    ring(head,0,.59,0,.53,.043,color,true).rotation.y=PI/2
    rock(head,0,.59,0,.24,.43,.24,color,true)
   }
   circle(active,0,.093,0,1.32,.039,color,true)
   for(let k of [-1,1])cyl(active,0,1.33,k*1.18,.014,.014,2.5,color,6,true)
   star(active,0,2.79,0,.25,color)
   batch(base);batch(head);batch(active)
   const aura=glow(active,0,.68,0,2.54,color)
   jobs.push({q,head,active,i,j,base,c,aura,dynamic:m.act==='freeze'})
  })
  motes(n,i).forEach((p,j)=>{
   const g=group(root,p.x,p.y+.8,p.z)
   rock(g,0,0,0,.135,.26,.135,white,true);batch(g);glow(g,0,0,0,1.42)
   lights.push({g,p,k:i*3+j})
  })
  if(i===4)continue
  const link=group(root),path=group(link);links.push(link)
  if(stepping(n,i)){
   for(const p of rocks(i)){
    let q=group(link,p.x,p.y,p.z),disc=group(q),col=phaseColor[p.phase]
    cyl(disc,0,-.22,0,1.94,1.73,.44,night,16)
    cyl(disc,0,-.88,0,1.67,.23,.89,shade,8)
    circle(q,0,.02,0,1.88,.081,col,true)
    for(let r of [.6,1.5])circle(disc,0,.018,0,r,.032,col,true)
    batch(disc);batchOuter(q,disc)
    objects.push({disc,phase:p.phase})
   }
  }else{
   for(let k=0;k<52;k++){
    const a=route(n,i,k/52),b=route(n,i,(k+1)/52)
    for(const d of [-1,1]){
     beam(path,[a.x,a.y-.04,a.z+2.28*d],[b.x,b.y-.04,b.z+2.28*d],.065,winter?brass:0x76cffc)
     if(k%3===0)orb(path,a.x,a.y+.07,a.z+2.28*d,.112,.112,.112,white,true)
    }
    if(winter){
     const board=box(path,(a.x+b.x)/2,(a.y+b.y)/2-.12,(a.z+b.z)/2,.58,.15,4.66,k%5===0?0x975052:0x915036)
     board.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)
    }else if(k%4===0)ring(path,a.x,a.y+1.37,a.z,2.71,.03,k%8?pink:cyan,true).rotation.y=PI/2
   }
   for(let t of [0,1]){
    const a=route(n,i,t);ring(path,a.x,a.y+1.34,a.z,1.37,.081,white,true).rotation.y=PI/2
   }
   batch(path)
  }
 }
 function batchOuter(q,disc){q.remove(disc);batch(q);q.add(disc)}
 const sled=group(root)
 if(winter){
  box(sled,0,-.02,0,1.8,.13,.88,red)
  for(let d of [-1,1]){
   box(sled,0,-.12,d*.42,2,.11,.08,brass)
   ring(sled,1,.14,.42*d,.27,.05,white,true)
   box(sled,-.12,.12,.42*d,1.56,.19,.06,red)
  }
  gift(sled,-.66,0,0,.51,ever)
 }else{circle(sled,0,0,0,.85,.052,cyan,true);circle(sled,0,0,0,1.11,.027,white,true)}
 batch(sled)
 const echo=group(root);circle(echo,0,.12,0,.72,.036,cyan,true)
 if(winter){
  orb(echo,0,.48,0,.46,.5,.46,snow);orb(echo,0,1.1,0,.34,.34,.34,snow)
  cyl(echo,0,.85,0,.38,.38,.14,red)
  for(let d of [-1,1])orb(echo,-.3,1.16,.125*d,.038,.038,.038,night)
  cyl(echo,-.4,1.075,0,.01,.065,.29,0xff9521).rotation.z=PI/2
 }else rock(echo,0,.84,0,.46,.9,.46,cyan,true)
 batch(echo)
 const finale=group(root),last=center(n,4)
 finale.position.set(last.x+(winter?4.38:6.86),last.y+(winter?9.12:5.6),last.z)
 for(let j=0;j<24;j++){
  const a=TAU*j/24
  star(finale,4*cos(a),4*sin(a),0,j%2?.13:.29,j%3?white:cyan)
 }
 batch(finale);glow(finale,0,0,0,12)
 const whale=group(root),tail=group(whale,-3.3,0,0),body=group(whale)
 if(!winter){
  orb(body,.5,0,0,3.05,1.12,1.17,0x5063b2);orb(body,.78,-.42,0,2.67,.77,1.09,0xb9eaff)
  cyl(body,-2.45,0,0,.25,.84,2.63,0x5063b2).rotation.z=PI/2
  for(let d of [-1,1]){
   orb(tail,-.79,0,.87*d,1.1,.132,.54,0x917ccc).rotation.y=d*.67
   orb(body,-.1,-.55,1.2*d,1.38,.16,.54,0x6860b9).rotation.y=d*.71
   orb(body,2.09,.12,.96*d,.12,.12,.064,white,true)
   for(let k=0;k<12;k++)orb(body,1.65-k*.21,.3+.12*sin(k),1.11*d,.045,.045,.045,white,true)
  }
  batch(body);batch(tail)
 }else whale.visible=false
 function draw(s,t,f){
  areas.forEach((g,i)=>g.visible=Math.abs(i-s.i)<2)
  links.forEach((g,i)=>g.visible=s.flags[i]&&Math.abs(i-s.i)<2)
  for(const {disc,phase} of objects)disc.visible=s.phase===phase
  for(let {q,i,j,head,active,base,c,aura,dynamic} of jobs){
   if(dynamic){let p=marks(n,i,s.env)[j];q.position.set(p.x-c.x,0,p.z-c.z)}
   head.visible=j>=s.parts[i];active.visible=i===s.i&&j===s.parts[i]
   head.position.y=.24+.12*sin(t*2+j)
   head.rotation.y=.45*sin(t+j)
   aura.material.opacity=.66+.27*sin(t*3)
   active.position.y=.06*sin(3*t)
  }
  sled.visible=!!s.rail;sled.position.set(s.x,s.y,s.z);sled.rotation.y=-Math.atan2(s.dir[1],s.dir[0])
  echo.visible=!!s.echo;if(s.echo)echo.position.set(s.echo.x,s.echo.y,s.echo.z)
  lights.forEach(({g,k,p})=>{
   g.visible=!s.collected.has(k)&&Math.abs(p.x-s.x)<32
   g.position.y=p.y+.82+.17*sin(t*2+k)
  })
  whale.position.set(s.x+16+4*sin(t*.19),s.y+4.7+1.43*sin(t*.67),s.z+10*cos(t*.21))
  whale.rotation.y=PI/2+.42*sin(t*.21);whale.rotation.z=.14*cos(t*.67);tail.rotation.z=.42*sin(t*1.55)
  finale.visible=f>0;finale.rotation.set(t*.4,PI/2,.4);finale.scale.setScalar(.01+f)
 }
 return {root,sky,draw}
}

