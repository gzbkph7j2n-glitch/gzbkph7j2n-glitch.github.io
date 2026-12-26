import * as T from './vendor/three.module.min.js'
import {top} from './expedition.mjs'
const {cos,sin,PI}=Math,tau=2*PI
const brass=0xe5a34a,edge=0xffda88,dark=0x142138,sea=0x176573,azure=0x184763,ivory=0xffe5ad,mint=0x68faff,rose=0xe47657
export function tideArt(K){
 function load(name,color){
  const tex=K.texture(8,8,g=>{g.fillStyle=color;g.fillRect(0,0,8,8)})
  new T.ImageLoader().load('./assets/tide/'+name+'.webp',img=>{
   tex.dispose();tex.image=img;tex.needsUpdate=tex.ready=true
  },undefined,()=>{})
  K.shared.add(tex);return tex
 }
 const sky=load(K.lite?'sky1200':'sky2240','#294667')
 sky.wrapS=T.MirroredRepeatWrapping
 const map=load(K.lite?'clock640':'clock1280','#735e43')
 const inlay=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 K.shared.add(inlay)
 function panel(p,k,x,y,z,w,h,angle=0,flat=false){
  const g=k===0?new T.CircleGeometry(.5,K.lite?32:64):new T.PlaneGeometry()
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=uv.getY(i),padding=k===0?.026:.014
   uv.setXY(i,((k%2)+padding+u*(1-padding*2))*.5,((k<2?1:0)+padding+v*(1-padding*2))*.5)
  }
  const m=K.mesh(p,g,0xffffff,x,y,z,w,h,1,inlay)
  m.rotation.y=angle
  if(flat)m.rotation.x=-PI/2
  return m
 }
 return {sky,panel}
}
export function clockCity(K,F){
 const {group,box,cyl,mesh,orb,beam,glow,rock,batch,metal,rand,lite}=K
 const {ring,circle,dot,arch}=F,{panel}=K.art
 function gear(q,x,y,z,r,count,tone=brass){
  const g=group(q,x,y,z)
  ring(g,0,0,0,r*.82,r*.116,tone,metal)
  ring(g,0,0,r*.068,r*.82,r*.021,edge,true)
  ring(g,0,0,0,r*.231,r*.073,brass,metal)
  for(let k=0;k<count;k++){
   const a=tau*k/count
   box(g,r*.96*sin(a),r*.96*cos(a),0,2.95*r/count,r*.21,r*.155,tone,metal).rotation.z=-a
   if(k%(count/6)===0){
    box(g,.5*r*sin(a),.5*r*cos(a),0,r*.108,r*.64,.11*r,tone,metal).rotation.z=-a
    dot(g,.81*r*sin(a),.81*r*cos(a),.12*r,r*.033,ivory)
   }
  }
  return g
 }
 function clock(p,q,x,y,z,r,step,animate,lamp){
  const fixed=group(p,x,y,z)
  cyl(fixed,0,0,-.12,r*1.04,r*1.04,.33,dark,32).rotation.x=PI/2
  panel(fixed,0,0,0,.067,2*r,2*r)
  ring(fixed,0,0,.1,r,r*.063,brass,metal)
  ring(fixed,0,0,.115,r*.96,.025,ivory,true)
  const minute=group(q,x,y,z+.16),hour=group(q,x,y,z+.23)
  for(const h of [minute,hour]){
   const m=h===minute?.82:.53
   box(h,0,m*r*.37,0,.052*r,m*r*1.28,.045,dark)
   box(h,0,m*r*.92,0,.11*r,.11*r,.05,dark).rotation.z=.785
   box(h,0,m*r*.35,.029,.011*r,m*r,.011,brass,true)
   batch(h)
  }
  dot(fixed,0,0,.32,r*.082,edge)
  const rim=group(q,x,y,z+.19)
  ring(rim,0,0,0,r*1.084,.054,mint,true);batch(rim)
  animate.push(s=>{
   const lit=lamp(s)
   const a=s.env*step
   minute.rotation.z=lit?0:-a-.91
   hour.rotation.z=lit?0:1.73-a/12
   rim.visible=lit
  })
 }
 function tower(p,x,z,h,r,angle,flag){
  const g=group(p,x,0,z);g.rotation.y=angle
  box(g,0,h/2-4,0,2*r,h+8,2*r,dark)
  for(let d of [-1,1]){
   box(g,d*r,1,0,.22,h*2+4,r*2.08,azure)
   for(let l of [-1,1])cyl(g,d*r,h/2-3,l*r,.085,.19,h+7,brass,8,metal)
  }
  for(let j=0;j<3;j++){
   const y=h-.85*r-2.42*r*j
   box(g,0,y+.88*r,0,2.38*r,.14,2.38*r,brass,metal)
   box(g,0,y+.71*r,0,2.25*r,.18,2.25*r,sea)
   panel(g,flag&&j===1?3:1,0,y-.3*r,r+.018,r*1.67,r*2)
   if(!lite)for(let d of [-1,1])panel(g,1,d*(r+.02),y-.3*r,0,r*1.57,r*1.85,d*PI/2)
  }
  cyl(g,0,h+.46*r,0,.68*r,1.65*r,r,sea,8)
  cyl(g,0,h+1.69*r,0,.025,.79*r,1.75*r,azure,8)
  for(let j=0;j<3;j++)cyl(g,0,h+(.2+j*.64)*r,0,(1.51-.46*j)*r,(1.51-.46*j)*r,.075,brass,8,metal)
  dot(g,0,h+2.62*r,0,.16,ivory)
  cyl(g,0,h+3*r,0,.01,.094,.97*r,brass,6)
 }
 function build(area,p,i,animate){
  const tv=group(p),mv=group(area);tv.rotation.y=mv.rotation.y=-PI/2
  const depth=[12,11,13,12,14][i]
  // The gateway is beyond the playable shore. Its piers flank the trajectory of the star rail.
  for(const d of [-1,1]){
   const x=d*(i===3?6.1:7.6)
   if(i===4){
    for(let j=0;j<8;j++){
     const h=7.65+3.3*cos(j*.64)+j*.5,w=3.4+j*.76
     cyl(tv,d*w,-1,-10,.31,.33,h*2,brass,12,metal)
     for(let k of [h-1.1,h-1.48,h-3.8])cyl(tv,d*w,k,-10,.36,.36,.12,ivory,10,true)
     box(tv,d*w,h-2.64,-9.68,.21,.64,.025,dark)
     dot(tv,d*w,h-.81,-10,.134,ivory)
    }
   }
   if(i===1){
    for(let j=0;j<7;j++){
     const x=d*(5.7+.63*sin(j*1.1)),y=3.1+2.6*sin(j*.9+i),z=-7+2.16*j
     beam(tv,[x,8.2,z],[x,y,z],.02,brass)
     ring(tv,x,y,z,.36,.028,brass,metal)
     dot(tv,x,y,z,.15,j%2?ivory:mint);glow(mv,x,y,z,1.29,ivory)
    }
   }
   tower(tv,x,-depth,[6.7,8,6.2,6.9,10.3][i]+d*.67,1.63,-d*.14,i%2===0)
   tower(tv,d*12.5,-depth-2,5.7-d*2,1.12,-d*.44,true)
   const face=group(tv,x,3.25,-depth+1.95),pivot=group(mv,x,3.25,-depth+1.95)
   clock(face,pivot,0,0,0,1.65,d*.53,animate,s=>i===3?!!(s.dials&(d<0?1:4)):s.flags[i]||s.parts[i]>(d<0?0:1))
   const wheel=gear(mv,x-d*1.83,.3,-depth+1.6,2.17,24)
   batch(wheel)
   animate.push(s=>wheel.rotation.z=s.env*.29*d)
   if(!lite){
    const pin=gear(mv,x-d*3.88,2.81,-depth+1.6,1.1,12,sea)
    batch(pin);animate.push(s=>pin.rotation.z=.25-s.env*.58*d)
   }
   // A row of brass colonnades, banners and glazed observatories frames each bank.
   for(let j=0;j<4;j++){
    const x=-8.7+j*5.1,z=d*(12.5+(j%2)*1.5)
    if((j===1||j===3)&&i!==2)tower(p,x,z,4+i*.7+sin(i+j)*1.3,1.38,d>0?PI:0,j===3)
    for(let y of [-2.4,2.18,4.46]){
     box(p,x+2.55,y,d*10.9,5.11,.19,.62,azure)
     box(p,x+2.55,y+.15,d*10.9,5.11,.081,.69,brass,metal)
    }
    for(let k=0;k<2;k++){
     const u=x+2.55*k
     cyl(p,u,0,d*10.9,.22,.38,9.1,azure,8)
     arch(p,u+1.275,3.11,d*10.9,1.27,.121,brass,metal)
     dot(p,u,4.91,d*10.9,.17,ivory)
     if(k===0)panel(p,3,u,2.76,d*10.52,1.29,3.06,d<0?0:PI)
    }
   }
   for(let j=0;j<7;j++){
    const x=-7.5+j*2.5,z=d*(6.2+.82*sin(j*.94)),y=top(2,i,x,z)
    if(y==null)continue
    const h=j%2?2.02:1.07
    cyl(p,x,y+.18,z,.18,.4,.42,sea,8)
    cyl(p,x,y+h*.5,z,.061,.1,h,brass,8,metal)
    cyl(p,x,y+h,z,.31,.19,.53,0xffc361,6,true)
    cyl(p,x,y+h+.39,z,.031,.41,.36,dark,6)
    dot(p,x,y+h+.63,z,.078,ivory)
    glow(area,x,y+h,z,1.86,0xff9b3c)
    for(let k=0;k<(lite?3:8);k++){
     const c=rand(-.72,.72),v=rand(-.5,.5)
     rock(p,x+c,y+.19,z+v,.17,.52,.22,k%3?sea:0x348477).rotation.z=-c
     dot(p,x+c,y+.57,z+v,.132,k%2?rose:edge,k%3===0)
    }
   }
  }
  if(i!==2){
   const z=-depth+.18,y=i===4?8.75:i===3?5.6:6.65
   for(const r of [5,5.25,5.65]){
    arch(tv,0,y-1,z,r,r===5.25?.26:.057,r===5.25?sea:edge,r!==5.25)
   }
   for(let j=0;j<=24;j++){
    const a=j*PI/24
    box(tv,5.49*cos(a),y-1+5.49*sin(a),z+.23,j%2?.082:.18,j%2?.46:.89,.17,brass,metal).rotation.z=a-PI/2
   }
   if(i===3){
    clock(tv,mv,0,4.52,z,2.22,.91,animate,s=>!!(s.dials&2))
    for(let j=0;j<3;j++){
     const lit=group(mv,(j-1)*1.14,1.38,z+.38)
     ring(tv,(j-1)*1.14,1.38,z+.38,.43,.087,brass,metal)
     dot(lit,0,0,0,.33,mint);batch(lit);glow(lit,0,0,0,1.7,mint)
     animate.push(s=>lit.visible=!!(s.dials&(1<<j)))
    }
   }
   if(i===1){
    const pend=group(mv,0,9.82,z)
    for(let d of [-1,1])beam(pend,[d*.29,0,0],[d*.13,-6.8,0],.07,brass)
    gear(pend,0,-7,0,1.25,18);dot(pend,0,-7,0,.56,ivory)
    batch(pend);glow(pend,0,-7,.15,2.85,edge)
    animate.push(s=>pend.rotation.z=.55*sin(.82*s.env))
   }
  }else{
   for(let d of [-1,1]){
    const q=group(mv,d*3.9,3,-10)
    for(let j=0;j<3;j++)ring(q,0,0,0,2.06+j*.18,.061,j===0?mint:brass,j===0)
    for(let k=0;k<12;k++)dot(q,2.29*sin(k*PI/6),2.29*cos(k*PI/6),0,.12,edge)
    batch(q)
    const beamLight=glow(q,0,0,0,5,mint)
    animate.push(s=>{q.rotation.z=s.env*d*.21;beamLight.material.opacity=s.locked&&s.freeze?1:s.echo?.56:.12})
   }
  }
  if(i===3){
   for(let d of [-1,1]){
    const w=gear(mv,d*4.2,5.46,-8.9,1.35,24)
    batch(w);animate.push(s=>w.rotation.z=d*s.env*.55)
   }
  }
  if(i===0||i===4){
   const q=group(mv,0,i===4?10.2:6.42,-depth+1)
   gear(q,0,0,0,3.22,36)
   ring(q,0,0,.12,2.18,.046,mint,true)
   for(let j=0;j<6;j++)dot(q,1.65*sin(j*PI/3),1.65*cos(j*PI/3),.15,.21,j%2?ivory:mint)
   batch(q);animate.push(s=>q.rotation.z=s.env*.16)
  }
 }
 return {build}
}
