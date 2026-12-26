import {stonePad} from './mirror.mjs'
import {bell} from './foundry.mjs'
import {tideArt} from './tide.mjs'
import {winterArt} from './noel.mjs'
import {district} from './district.mjs'
import {reef} from './reef.mjs'
import * as T from './vendor/three.module.min.js'
import {center,marks,motes,route,rocks,stepping,gates,chain} from './expedition.mjs'
const {sin,cos,PI,hypot}=Math,TAU=PI*2
const red=0xc6233f,ever=0x156055,snow=0xe6f6ff,night=0x24224c,brass=0xc88947,white=0xffedac,cyan=0x66eeff,pink=0xf990da
const phaseColor=[cyan,0xffb13d]
export function realm(n,kit){
 const {scene,group,batch,mesh,box,rock,orb,beam,cyl,glow,texture,rand}=kit
 const winter=n===1,root=group(scene),areas=[],jobs=[],objects=[],links=[],lights=[],barriers=[]
 const shade=winter?0x354f82:0x514078
 const ring=(p,x,y,z,r,w,c,lit=false)=>mesh(p,new T.TorusGeometry(r,w,kit.lite?4:6,kit.lite?24:48),c,x,y,z,1,1,1,lit)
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
 kit.shared=new Set(kit.core)
 if(winter){
  kit.art=winterArt(kit)
  for(const m of [kit.art.enamel,kit.art.glass]){kit.shared.add(m);kit.shared.add(m.map)}
 }else kit.art=tideArt(kit)
 const build=district(n,kit),chunks=new Map()
 let abyss=null
 // Keep decoration and terrain only at the current stop and the approach to the next stop.
 function stream(s){
  const wanted=new Set(s.wet&&kit.lite?[]:[s.i])
  if(s.rail)wanted.add(s.rail.i+(s.rail.d>0?1:0))
  else if(!s.lake&&!s.wet&&s.wheelTime==null){
   const dx=s.x-center(n,s.i).x
   const margin=kit.lite?3.4:1
   if(s.i<4&&s.flags[s.i]&&dx>margin)wanted.add(s.i+1)
   else if(s.i&&dx< -margin&&Math.cos(s.yaw)<-.25)wanted.add(s.i-1)
  }
  for(const [i,tile] of chunks)if(!wanted.has(i)&&(s.wet&&kit.lite||wanted.size===2||Math.abs(s.x-center(n,i).x)>33)){
   kit.release(tile.root,kit.shared);chunks.delete(i)
  }
  if(abyss&&(s.i!==2||kit.lite&&!s.wet)){kit.release(abyss.root,kit.shared);abyss=null}
  if(s.wet&&!abyss){
   const dive=group(root);kit.reseed(74555)
   abyss={root:dive,draw:reef(dive,kit)}
  }
  for(const i of wanted)if(!chunks.has(i)){
   kit.reseed(73100+n*100+i)
   const tile=group(areas[i]),p=group(tile)
   const update=build(tile,p,i)
   batch(p);chunks.set(i,{root:tile,update})
  }
  for(const [i,tile] of chunks){
   tile.root.visible=wanted.has(i)
   if(tile.root.visible&&!s.wet)tile.update(s)
  }
  return wanted
 }
 const W=512
 const sky=texture(W,W/2,(g,w,h)=>{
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
  for(let j=0;j<(kit.lite?650:2400);j++){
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
  let r=W*(winter?58:136)/2048
  g.shadowColor='#ffedc2';g.shadowBlur=37
  const disc=g.createLinearGradient(0,-r,0,r);disc.addColorStop(0,'#fff5ca');disc.addColorStop(1,winter?'#ffeacc':'#d87cbb')
  g.fillStyle=disc;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()
  if(!winter)for(let j=0;j<3;j++){
   g.beginPath();g.ellipse(0,0,r*(1.62+.1*j),r*(.32+j*.024),0,-.93,PI+.93)
   g.strokeStyle='#fff0c9';g.lineWidth=j===1?8:2;g.stroke()
  }
 })
 for(let i=0;i<5;i++){
  const c=center(n,i),area=group(root,c.x,c.y,c.z)
  areas.push(area)
  marks(n,i).forEach((m,j)=>{
   let q=group(area,m.x-c.x,m.y-c.y,m.z-c.z),base=group(q),head=group(q),active=group(q)
   const color=m.phase===undefined?white:phaseColor[m.phase]
   if(!winter&&i===2){
    stonePad(kit,base,m.r,j===1?1:-1)
    const color=j===1?0xffce85:0x9fd9e5
    circle(active,0,.045,0,m.r*.91,.026,color,true)
    for(let d of [-1,1])cyl(active,0,.58+.17*d,0,d>0?.005:.095,d>0?.095:.005,.34,color,6,true)
    batch(base);batch(active)
    const aura=glow(active,0,.53,0,1.5,color)
    jobs.push({q,head,active,i,j,base,c,aura,m,outline:group(q),dynamic:false})
    return
   }
   if(winter&&i===0){
    // Snow-capped parcels rest on timber platforms with red and brass trim.
    for(let k=-4;k<=4;k++){
     const x=k*.339
     box(base,x,-.128,0,.334,.256,2*Math.sqrt(m.r*m.r-x*x),k%2?0x965743:0xa87052,kit.timber)
    }
    cyl(base,0,-.32,0,m.r,m.r*.91,.18,red,12)
   }else if(m.act!=='freeze'){
    cyl(base,0,-.22,0,m.r,m.r*.94,.44,winter?i===2?0x308dbe:ever:night,24)
    cyl(base,0,-.44,0,m.r*.94,m.r*.8,.09,color,24,true)
    if(!winter||i!==0)cyl(base,0,-.82,0,1.22,.2,.7,shade,8)
   }
   if(winter&&i===0){
    for(let d of [-1,1])for(let e of [-1,1])box(base,e*.74,-m.y/2+c.y/2-.14,d*.81,.25,m.y-c.y+.11,.25,0x7c4838,kit.timber)

   }
   if(!winter&&i===4&&j===1){
    orb(base,0,-.88,0,2.34,1,1.71,0x647abb);orb(base,0,-1.37,0,2,.68,1.32,0xaddbff)
    for(let d of [-1,1]){
     orb(base,1.57,-.66,1.23*d,.12,.13,.12,white,true)
     orb(base,-.51,-1,1.74*d,1.04,.14,.65,0x8266bd).rotation.y=.64*d
     orb(base,-2.6,-.72,d*.71,.91,.14,.5,0x7fa9cd).rotation.y=.76*d
    }
   }
   if(!winter&&m.act!=='freeze'){
    if(i===3)kit.art.panel(base,2,0,.018,0,m.r*1.29,m.r*1.29,0,true)
    for(let b=0;b<12;b++){
     const a=TAU*b/12
     box(base,m.r*.92*cos(a),.012,m.r*.92*sin(a),.15,.05,.05,brass,kit.metal).rotation.y=-a
    }
   }
   if(!winter&&i===3)for(let a=0;a<12;a++){
    const h=a*PI/6;box(base,1.55*cos(h),-.16,1.55*sin(h),.53,.23,.24,brass).rotation.y=-h
   }
   if(winter&&i===1){
    for(let k=0;k<8;k++){
     const a=k*PI/4
     cyl(base,1.23*cos(a),-(m.y-c.y)/2-.24,1.23*sin(a),.107,.166,m.y-c.y+.3,0x654131,8,kit.timber)
    }
   }
   if(!winter&&i===0){
    circle(base,0,-.06,0,1.6,.035,0xffdb81,kit.metal)
    circle(base,0,-.52,0,1.27,.052,0xe4a358,kit.metal)
   }
   circle(base,0,.046,0,1.16,winter?.023:.038,color,true)
   circle(base,0,.05,0,.94,.02,brass)
   if(winter&&i!==2&&m.act!=='freeze'){
    for(let d=0;d<16;d++){
     const a=d*PI/8
     rock(base,m.r*cos(a),-.214,m.r*sin(a),.057,.1,.057,d%2?white:red,true)
    }
    circle(base,0,-.045,0,m.r,.045,brass,kit.metal)
   }
   if(winter&&i===0)gift(head,0,0,0,1.15,[0xffb823,red,ever][j])
   else if(winter&&i===1){
    bell(kit,base,head,j)
   }else if(winter&&i===2){
    cyl(base,0,-.071,0,1.74,1.79,.206,0x113959,28)
    cyl(base,0,.012,0,1.44,1.45,.052,0x347d9e,24)
    circle(base,0,.06,0,1.48,.085,brass,kit.metal)
    for(let k=0;k<12;k++){
     const arm=group(base);arm.rotation.y=k*PI/6
     box(arm,0,-.084,1.666,.242,.29,.28,brass,kit.metal)
     cyl(arm,0,.099,1.652,.066,.074,.11,white,6,true)
     if(k%2)continue
     box(arm,0,.061,.64,.063,.042,1.28,cyan,true)
     for(let d of [-1,1])box(arm,d*.122,.066,.868,.048,.04,.349,cyan,true).rotation.y=d*.781
    }
    for(let k=-1;k<=1;k++){
     const sprig=group(head,0,.22,.34*k);sprig.rotation.x=k*.52
     cyl(sprig,0,.28,0,.009,.226,k?.76:1.12,0x9af2ff,5,true)
     cyl(sprig,0,-.24,0,.23,.02,.39,0x3786af,5)
    }
   }else if(winter||m.act==='freeze')star(head,0,.58,0,.6,color)
   else{
    ring(head,0,.59,0,.53,.043,color,true).rotation.y=PI/2
    rock(head,0,.59,0,.24,.43,.24,color,true)
   }
   circle(active,0,.093,0,1.32,.039,color,true)
   if(winter)for(let k of [-1,1])cyl(active,0,1.33,k*1.18,.014,.014,2.5,color,6,true)
   if(winter)star(active,0,2.79,0,.25,color)
   batch(base);batch(head);batch(active)
   const aura=glow(active,0,.68,0,2.54,color)
   const outline=group(q)
   circle(outline,0,.04,0,m.r,.031,color,true);batch(outline)
   jobs.push({q,head,active,i,j,base,c,aura,m,outline,dynamic:m.act==='freeze'||(!winter&&i===4&&j===1)})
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
   if(chain(n,i)){
    for(let d of [-1,1])for(let k=0;k<80;k++){
     const t=k/80
     if(d<0&&t>.35&&t<.65||d>0&&(t<.17||t>.83))continue
     const a=route(n,i,t),col=d>0?0xff4a53:0x32dbff
     const q=ring(path,a.x,a.y+3.84,a.z+d*1.35*sin(PI*t),.205,.048,k%4?brass:col,k%4===0)
     q.scale.x=1.53;q.rotation.x=k%2?PI/2:0
     if(k%7===0)orb(path,a.x,a.y+3.26,a.z+d*1.35*sin(PI*t),.18,.27,.18,col,true)
    }
   }else for(let k=0;k<52;k++){
    const a=route(n,i,k/52),b=route(n,i,(k+1)/52)
    for(const d of [-1,1]){
     beam(path,[a.x,a.y-.04,a.z+2.28*d],[b.x,b.y-.04,b.z+2.28*d],.065,winter?brass:0x76cffc)
     if(k%3===0)orb(path,a.x,a.y+.07,a.z+2.28*d,.112,.112,.112,white,true)
    }
    if(winter){
     const plank=new T.BoxGeometry(),v=plank.attributes.position
     for(let j=0;j<v.count;j++){
      const t=.5+v.getX(j)*.983
      v.setXYZ(j,a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t-.12+v.getY(j)*.17,a.z+(b.z-a.z)*t+v.getZ(j)*4.62)
     }
     plank.computeVertexNormals()
     mesh(path,plank,k%5===0?0xa7755b:0x92614a,0,0,0,1,1,1,kit.timber)
    }else if(i===0||i===2){
     beam(path,[a.x,a.y-.03,a.z],[b.x,b.y-.03,b.z],.073,0xffd196)
     if(k%3===0)orb(path,a.x,a.y+.035,a.z,.064,.065,.064,0xffdf96,true)
    }else if(k%8===0&&Math.abs(k-16)>2&&Math.abs(k-40)>2)ring(path,a.x,a.y+1.37,a.z,2.71,.03,brass,true).rotation.y=PI/2
   }
   for(let g of gates(n,i)){
    const a=route(n,i,g.t),gate=group(link);barriers.push({gate,i})
    if(g.type==='lane'){
     box(gate,a.x,a.y+.65,a.z-g.side*.99,.19,1.27,2.56,red)
     for(let k=0;k<6;k++)box(gate,a.x,a.y+.63,a.z-g.side*(k*.4),.21,1.02,.17,snow).rotation.x=-.36
     orb(gate,a.x,a.y+1.04,a.z+g.side*1.69,.2,.35,.2,white,true)
    }else if(g.type==='jump'){
     box(gate,a.x,a.y+.45,a.z,.31,.75,4.4,red)
     box(gate,a.x,a.y+.85,a.z,.33,.093,4.44,white,true)
    }else if(g.type==='phase'){
     for(let k of [1.95,2.18])ring(gate,a.x,a.y+1.45,a.z,k,.106,phaseColor[g.side],true).rotation.y=PI/2
     star(gate,a.x,a.y+2.81,a.z,.47,phaseColor[g.side])
    }
    batch(gate)
   }
   for(let t of [0,1]){
    const a=route(n,i,t);circle(path,a.x,a.y+.17,a.z,1.16,.052,white,true)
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
 const grip=group(root),crown=group(root)
 if(winter){
  for(let d of [-1,1]){
   beam(grip,[0,0,d*.55],[0,3.89,0],.042,brass)
   box(grip,0,-.055,d*.28,1.21,.13,.56,ever)
  }
  ring(grip,0,3.62,0,.33,.08,white,true);batch(grip)
  circle(crown,0,0,0,.54,.021,cyan,true);batch(crown)
 }
 const echo=group(root);if(winter)circle(echo,0,.12,0,.72,.036,cyan,true)
 if(winter){
  orb(echo,0,.48,0,.46,.5,.46,snow);orb(echo,0,1.1,0,.34,.34,.34,snow)
  cyl(echo,0,.85,0,.38,.38,.14,red)
  for(let d of [-1,1])orb(echo,-.3,1.16,.125*d,.038,.038,.038,night)
  cyl(echo,-.4,1.075,0,.01,.065,.29,0xff9521).rotation.z=PI/2
 }else{
  const spirit=new T.MeshBasicMaterial({color:0x83e7ff,transparent:true,opacity:.7,depthWrite:false})
  orb(echo,0,1.2,0,.46,.42,.46,0xffffff,spirit)
  cyl(echo,0,.58,0,.23,.44,.71,0xffffff,22,spirit)
  for(let d of [-1,1])orb(echo,.05,.58,d*.35,.12,.25,.119,0xffffff,spirit)
 }
 batch(echo)
 const finale=group(root),last=center(n,4)
 finale.position.set(last.x+(winter?.32:7.7),last.y+(winter?9.69:10),last.z)
 for(let j=0;j<24;j++){
  const a=TAU*j/24
  star(finale,4*cos(a),4*sin(a),0,j%2?.13:.29,j%3?white:cyan)
 }
 batch(finale);glow(finale,0,0,0,12)
 const whale=group(root),tail=group(whale,-3.3,0,0),body=group(whale)
 if(!winter){
  for(let k=0;k<10;k++){
   const u=k/10
   const g=group(body,-.6-2.1*u,.4-.28*u,0)
   ring(g,0,0,0,1.06-.59*u,.018,brass,kit.metal).rotation.y=PI/2
  }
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
 const trail=[]
 if(!winter){
  for(let i=0;i<14;i++){
   const e=group(root)
   rock(e,0,0,0,.048,.085,.048,0xfff0b1,true)
   batch(e)
   if(i%3===0)glow(e,0,0,0,.67,0xffbc66)
   trail.push(e)
  }
 }
 function draw(s,t,f){
  if(!winter){
   const target=s.garden&&s.ground&&!s.glide&&s.objective
   const far=target&&hypot(target.x-s.x,target.z-s.z)>1.63
   for(let j=0;j<trail.length;j++){
    const e=trail[j];e.visible=!!far
    if(!far)continue
    const a=(j+(s.clock*5)%1)/trail.length
    e.position.set(s.x+(target.x-s.x)*a,s.y+.26+(target.y-s.y)*a+1.56*sin(PI*a),s.z+(target.z-s.z)*a)
    e.scale.setScalar(.33+sin(PI*a)*(.84+.55*sin(11*a-t*3)))
   }
  }
  const wanted=stream(s)
  abyss?.draw(s,t)
  grip.visible=!!s.hanging;grip.position.set(s.x,s.y,s.z)
  crown.visible=winter&&!!s.pearl;crown.position.set(s.x,s.y+1.91,s.z)
  areas.forEach((g,i)=>{
   g.visible=!s.wet&&wanted.has(i)
  })
  links.forEach((g,i)=>g.visible=(winter||s.rail||i===s.i||Math.cos(s.yaw)<.4||s.x-center(n,s.i).x< -7.1)&&!s.wet&&s.wheelTime==null&&s.flags[i]&&Math.abs(i-s.i)<2&&!(winter&&i===3&&s.i===4&&!s.rail&&Math.cos(s.yaw)>.24))
  if(s.lake&&!s.glide)for(let i=0;i<links.length;i++)links[i].visible=i===1&&s.flags[1]&&Math.cos(s.yaw)<-.45
  for(const {gate,i} of barriers)gate.visible=s.rail?.i===i||s.i===i
  for(const {disc,phase} of objects)disc.visible=s.phase===phase
  for(let {q,i,j,head,active,base,c,aura,dynamic,m,outline} of jobs){
   if(!areas[i].visible)continue
   if(dynamic){let p=marks(n,i,s.env)[j];q.position.set(p.x-c.x,p.y-c.y,p.z-c.z)}
   if(!winter&&i===2){
    const cam=kit.camera.position,ax=cam.x-s.x,az=cam.z-s.z,t0=Math.max(0,Math.min(1,((m.x-s.x)*ax+(m.z-s.z)*az)/(ax*ax+az*az||1)))
    q.visible=!(t0>.17&&hypot(m.x-s.x-t0*ax,m.z-s.z-t0*az)<1.54&&s.y+1+t0*(cam.y-s.y-1)<m.y+.22)
    const target=s.lake&&!s.flags[2]&&s.objective
    active.visible=!!target&&target.j===j
    active.position.y=.025+.022*sin(s.clock*2)
    aura.material.opacity=.48+.21*sin(s.clock*2)
    continue
   }
   const dial=!winter&&i===3
   q.visible=!(winter&&i===2&&j>0&&!s.flags[2])
   if(winter&&i===0){
    const cam=kit.camera.position,A=cam.x-s.x,B=cam.z-s.z,u=Math.max(0,Math.min(1,((m.x-s.x)*A+(m.z-s.z)*B)/(A*A+B*B||1)))
    if(u>.25&&Math.hypot(m.x-s.x-u*A,m.z-s.z-u*B)<m.r+.22&&s.y+1.1+u*(cam.y-s.y-1.1)<m.y+1.62)q.visible=false
   }
   base.visible=s.flags[i]||(!i&&j<s.parts[i])||winter||i!==0&&i!==4||m.phase===s.phase
   outline.visible=!base.visible
   if(!winter&&i===0){
    const cam=kit.camera.position,A=cam.x-s.x,B=cam.z-s.z,u=Math.max(0,Math.min(1,((m.x-s.x)*A+(m.z-s.z)*B)/(A*A+B*B||1)))
    if((s.rail||s.glide||j!==s.parts[0])&&u>.13&&hypot(m.x-s.x-u*A,m.z-s.z-u*B)<m.r+.45&&s.y+1.1+u*(cam.y-s.y-1.1)<m.y+1.25)q.visible=false
   }
   head.visible=dial?s.flags[i]||!!(s.dials&(1<<j)):j>=s.parts[i]
   active.visible=!dial&&!(winter&&(!i||i===2))&&i===s.i&&j===s.parts[i]
   if(!winter&&!i&&j!==s.parts[0])head.visible=false
   head.position.y=.24+.12*sin(t*2+j)
   head.rotation.y=.45*sin(t+j)
   if(winter&&i===1){
    head.visible=true;head.position.y=j?3.49:3.92
    head.rotation.y=0
    const struck=s.parts[i]>j
    head.rotation.x=struck?.38*sin(s.env*4.1+j):.04*sin(s.env*2)
    active.visible=false
   }
   aura.material.opacity=.66+.27*sin(t*3)
   active.position.y=.06*sin(3*t)
  }
  sled.visible=!!s.rail&&!s.hanging;sled.position.set(s.x,s.y,s.z);sled.rotation.y=-Math.atan2(s.dir[1],s.dir[0])
  echo.visible=!!s.echo;if(s.echo){const e=s.lens?s.reflected:s.echo;echo.position.set(e.x,e.y,e.z);echo.scale.setScalar(s.lens?.93:1)}
  lights.forEach(({g,k,p})=>{
   g.visible=!s.wet&&!s.collected.has(k)&&Math.abs(p.x-s.x)<32
   g.position.y=p.y+.82+.17*sin(t*2+k)
  })
  whale.visible=!winter&&!s.lake
  whale.position.set(s.x+23+4*sin(t*.19),s.y+5.22+2.43*sin(t*.47),s.z+13*cos(t*.19))
  whale.scale.setScalar(s.i===4?1.48:1)
  whale.rotation.y=PI/2+.42*sin(t*.21);whale.rotation.z=.14*cos(t*.67);tail.rotation.z=.42*sin(t*1.55)
  finale.visible=f>0;finale.rotation.set(t*.4,PI/2,.4);finale.scale.setScalar(.01+f)
 }
 return {root,sky,draw,panorama:kit.art?.sky,extra:[...kit.shared].filter(v=>!kit.core.has(v))}
}
