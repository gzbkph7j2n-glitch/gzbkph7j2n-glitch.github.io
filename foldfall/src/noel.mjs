import {chalet,finishes} from './chalet.mjs'
import * as T from './vendor/three.module.min.js'
import {center,top} from './expedition.mjs'
const {PI,cos,sin,abs,max}=Math,tau=PI*2
const pine=0x08443b,jade=0x127265,red=0xc11937,claret=0x711731,ink=0x1a2438,cream=0xffebbe,
 amber=0xffb552,light=0xffe2a1,gold=0xd49846,snow=0xe3f5ff,walnut=0x572837,copper=0xac5e38
const signText=['Toys','Gingerbread','Tick Tock','North Post','Star Light','Atlas']

// All artwork is local. Unmodified 1.9 assets and map geometry remain usable if downloads fail.
let holidayFont
export function winterArt(K){
 const {texture}=K
 const paint=(url,what)=>{
  const tex=texture(8,8,(g,w,h)=>{g.fillStyle=what;g.fillRect(0,0,w,h)})
  tex.ready=false
  const load=dir=>new T.ImageLoader().load('./assets/'+dir+'/'+url+'.webp',img=>{
   tex.dispose();tex.image=img;tex.needsUpdate=tex.ready=true
  },undefined,()=>{if(dir==='lite')load('noel')})
  load(K.lite?'lite':'noel')
  return tex
 }
 const sky=paint('valley','#183365'),shop=paint('shops','#ab6342')
 sky.wrapS=T.MirroredRepeatWrapping
 const size=K.lite?512:1024,labels=texture(size,size,()=>{})
 const icons=new Image()
 if(!holidayFont&&window.FontFace)holidayFont=new FontFace('NoelDisplay','url(./assets/noel/mountains-of-christmas-latin-700-normal.woff2)').load().then(f=>document.fonts.add(f)).catch(()=>null)
 const draw=()=>{
  const g=labels.image.getContext('2d')
  g.setTransform(size/1024,0,0,size/1024,0,0);g.clearRect(0,0,1024,1024)
  if(icons.naturalWidth)g.drawImage(icons,0,0,1024,768)
  g.textAlign='center';g.textBaseline='middle'
  for(let j=0;j<6;j++){
   const x=512*(j%2),y=768+Math.floor(j/2)*85
   g.fillStyle=j%2?'#0c4234':'#641428';g.fillRect(x,y,512,85)
   g.strokeStyle='#f7c56a';g.lineWidth=3;g.strokeRect(x+5,y+5,502,75)
   g.fillStyle='#ffedb6';g.font='bold 59px NoelDisplay,serif'
   g.fillText(signText[j],x+256,y+45,463)
  }
  labels.needsUpdate=true
 }
 draw();icons.onload=draw;icons.src='./assets/noel/ornaments.webp'
 holidayFont?.then(draw)
 const enamel=new T.MeshBasicMaterial({map:labels,alphaTest:.42,side:T.DoubleSide})
 const glass=new T.MeshBasicMaterial({map:shop,side:T.DoubleSide})
 return {sky,enamel,glass}
}
export function borough(K,art,F){
 const {group,batch,box,cyl,rock,orb,beam,glow,mesh,texture,metal,timber,slate,rand}=K
 const {dot,circle,ring,lightString}=F
 const distGlow=texture(128,128,g=>{
  const a=g.createRadialGradient(64,64,0,64,64,62)
  for(const [t,color] of [[0,'#fff6b8'],[.21,'#ffba61ac'],[.54,'#ff932e42'],[1,'#e2531200']])a.addColorStop(t,color)
  g.fillStyle=a;g.fillRect(0,0,128,128)
 })
 const spill=new T.MeshBasicMaterial({map:distGlow,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,opacity:.69})
 K.shared.add(distGlow);K.shared.add(spill)
 function pool(p,x,y,z,w,h){
  const sheet=new T.Mesh(new T.PlaneGeometry(w,h),spill)
  sheet.position.set(x,y,z);sheet.rotation.x=-PI/2;p.add(sheet)
 }
 function print(p,x,y,z,w,h,j,mode=0,angle=0){
  const geo=new T.PlaneGeometry(),uv=geo.attributes.uv
  for(let k=0;k<4;k++){
   const u=.006+.988*uv.getX(k),v=.006+.988*uv.getY(k)
   if(mode===1)uv.setXY(k,(j%3+u)/3,1-(Math.floor(j/3)+1-v)/2)
   else if(mode===2)uv.setXY(k,(j%2+u)/2,1-(768+85*(Math.floor(j/2)+1-v))/1024)
   else uv.setXY(k,(j%4+u)/4,1-(Math.floor(j/4)+1-v)/4)
  }
  mesh(p,geo,0xffffff,x,y,z,w,h,1,mode===1?art.glass:art.enamel).rotation.y=angle
 }
 function bow(p,x,y,z,r){
  const q=group(p,x,y,z);q.scale.setScalar(r)
  for(let d of [-1,1]){
   rock(q,d*.19,.048,0,.253,.177,.114,red).rotation.z=d*.32
   box(q,d*.126,-.224,0,.128,.488,.047,red).rotation.z=d*.33
  }
  dot(q,0,0,.116,.099,amber)
 }
 function garland(p,x,y,z,len,depth,k=22){
  for(let j=0;j<=k;j++){
   const v=j/k,b=depth*sin(PI*v),X=x+len*(v-.5),Y=y-b
   rock(p,X,Y,z,len/k*.92,.135,.186,j%2?pine:jade).rotation.z=-.27*cos(v*PI)
   dot(p,X,Y-.034,z+.124,j%4?.05:.088,j%4?light:red,j%4!==0)
  }
  bow(p,x,y-depth,z+.12,.93)
 }
 function parcel(p,x,y,z,r,col){
  const q=group(p,x,y,z);q.rotation.y=rand(-.5,.5);q.scale.setScalar(r)
  box(q,0,.41,0,1,.82,.87,col);box(q,0,.81,0,1.05,.14,.93,col)
  box(q,0,.46,0,.14,.93,.953,cream);box(q,0,.46,0,1.07,.93,.14,gold,metal)
  bow(q,0,.99,.07,.76)
 }
 function evergreen(q,h,decor){
  const g=group(q);g.scale.setScalar(h/8)
  cyl(g,0,1.25,0,.18,.29,2.5,walnut,8,timber)
  for(let j=0;j<9;j++){
   const r=2.32-j*.237,y=1.4+.713*j
   cyl(g,0,y+.46,0,.12,r*.95,1.84,j%2?0x155449:0x0c392f,11)
   for(let k=0;k<11;k++){
    const v=group(g,0,y,0);v.rotation.y=k*tau/11+j*2.4
    const l=r*rand(.86,1.08)
    rock(v,0,0,l*.64,.34*r,.42,l*.62,k%2?pine:0x246855).rotation.x=.44
    if(k%3||!decor)rock(v,0,.196,l*.68,.3*r,.29,l*.54,snow).rotation.x=.42
    if(decor){
     dot(v,0,-.27,l*1.11,k%3?.087:.153,[red,amber,cream,0x59bcd3][(j+k)%4],k%3!==0)
     if(k%3===0)dot(v,0,-.19,l*1.11+.078,.048,cream)
    }
   }
  }
  if(decor){
   for(let j=0;j<160;j++){
    const a=j*.225,r=2.59-j*.0137
    dot(g,r*cos(a),1+j*.039,r*sin(a),j%9?.048:.077,j%5?light:0xff6548)
   }
   const star=group(g,0,8.18,0);star.rotation.y=-PI/2
   for(let j=0;j<8;j++){const a=j*PI/4;rock(star,.19*cos(a),.19*sin(a),0,j%2?.31:.52,.14,.12,light,true).rotation.z=a}
  }
 }
 const M=finishes(K)
 function store(p,x,y,z,angle,j,size=1){
  p.position.set(x,y,z);p.rotation.y=angle;p.scale.setScalar(size)
  chalet(K,p,j,{dot,print,parcel,garland,ring,bow},M)
  batch(p)
  for(const d of [-1,1])glow(p,.674*d,2.21,2.48,1.43,0xffb24b).material.opacity=.55
  glow(p,0,5.948,2.111,3.22,0xffb45b).material.opacity=.354
 }
 function bear(p,x,y,z,r,col){
  const g=group(p,x,y,z);g.scale.setScalar(r);g.rotation.y= -PI/2+rand(-.55,.55)
  const fur=0xb66e40
  orb(g,0,.55,0,.42,.49,.42,col)
  orb(g,0,1.12,0,.48,.435,.44,fur);orb(g,0,1,.37,.235,.148,.148,0xffc784)
  dot(g,0,1.055,.522,.076,ink,false)
  for(let d of [-1,1]){
   orb(g,d*.334,1.407,0,.164,.16,.107,fur)
   dot(g,d*.176,1.154,.399,.056,ink,false)
   rock(g,d*.409,.605,.11,.134,.277,.128,fur).rotation.z=d*.63
   rock(g,d*.216,.18,.235,.213,.19,.274,walnut)
  }
  cyl(g,0,.805,0,.427,.43,.14,cream,14)
  cyl(g,0,1.59,0,.017,.363,.45,col,12).rotation.z=-.37
  dot(g,.091,1.81,0,.117,snow,false)
 }
 // A transverse mail viaduct runs over the sled route, with a steam engine and toy carriages.
 function express(area,p,animate){
  const x=14,y=5.44
  for(let j of [-1,1]){
   box(p,x,y-.35,j*.82,1.44,.43,37,pine,metal)
   box(p,x+j*.84,y-.04,0,.14,.14,39,gold,metal)
   for(let z of [-16,-9,9,16]){
    box(p,x+j*.64,-1,z,.65,14,.85,walnut,timber)
    box(p,x+j*.64,4.87,z,.93,1.56,1.12,red)
   }
  }
  for(let j=-23;j<=23;j++)box(p,x,y-.11,j*.8,2.37,.13,.3,copper,timber)
  const front=group(p,x-1.17,y-.5,0);front.rotation.y=-PI/2
  box(front,0,-.21,0,38,.66,.24,claret,timber)
  for(let j of [-2,-1,0,1,2]){
   garland(front,j*7,0,.2,6.9,.92,22)
   print(front,7*j,-1.35,.34,1.07,1.07,j%2?6:7)
  }
  const train=group(area,x,y+.01,-2)
  for(let k=0;k<4;k++){
   const car=group(train,0,0,-k*3.27)
   box(car,0,.53,0,1.61,.36,3.17,claret)
   if(k){
    box(car,0,1.42,0,1.48,1.56,2.97,k%2?pine:red)
    box(car,0,2.27,0,1.77,.23,3.18,snow)
    for(let z of [-.94,0,.94]){
     box(car,0,1.57,z,1.55,.67,.69,amber,true)
     box(car,0,1.57,z,1.59,.75,.044,copper)
     dot(car,-.78,2.07,z,.074,cream)
    }
   }else{
    cyl(car,0,1.19,.24,.63,.63,2.55,0x09494a,16,metal).rotation.x=PI/2
    for(const z of [-.37,.5,1.46])cyl(car,0,1.19,z,.67,.67,.109,gold,16,metal).rotation.x=PI/2
    box(car,0,1.61,-1.04,1.49,2,1.18,red)
    box(car,0,1.92,-1.04,1.55,.76,.83,light,true)
    box(car,0,2.66,-1.04,1.79,.21,1.49,pine)
    cyl(car,0,2.11,.97,.32,.194,1.02,ink,10)
    cyl(car,0,2.61,.97,.36,.37,.131,gold,10,metal)
    dot(car,0,1.23,1.62,.273,light)
   }
   for(let d of [-1,1])for(let z of [-1,1]){
    cyl(car,d*.743,.362,z,.376,.376,.193,ink,10).rotation.z=PI/2
    cyl(car,d*.84,.362,z,.24,.24,.109,red,10).rotation.z=PI/2
    dot(car,d*.9,.362,z,.122,gold)
   }
  }
  batch(train);glow(train,0,1.2,1.66,3.8)
  const plumes=[]
  for(let j=0;j<(K.lite?4:7);j++){
   let puff=new T.Sprite(new T.SpriteMaterial({map:distGlow,color:0xbbefff,transparent:true,depthWrite:false,opacity:.55}))
   train.add(puff);plumes.push(puff)
  }
  animate.push(s=>{
   train.position.z=(s.env*3.86+16)%51-20
   plumes.forEach((p,k)=>{
    const f=(k/plumes.length+s.env*.49)%1
    p.position.set(.2*sin(f*8),2.78+f*3.5,.94-f*6)
    p.scale.setScalar(.81+f*3.3);p.material.opacity=.84*(1-f)
   })
  })
 }
 function wheel(area,p,animate){
  const hub=group(area,9.55,6.45,-4.55),rim=group(hub)
  hub.rotation.y=-PI/2
  for(let d of [-1,1])beam(p,[9.55,6.45,-4.55],[10.32,-2,-4.55+d*4.4],.32,claret)
  for(let r of [1.14,1.49,5.28,5.61])ring(rim,0,0,0,r,.096,r>5?gold:red,metal)
  const cradle=group(hub)
  for(let d of [-1,1]){
   beam(p,[9.55,6.45,-4.55],[9.55,-.5,-4.55+3.6*d],.21,gold)
   for(let k=0;k<12;k++){
    const a=k*PI/6,b=a+PI/6
    beam(rim,[1.32*sin(a),1.32*cos(a),d*.26],[5.37*sin(b),5.37*cos(b),d*.26],.05,copper)
    beam(rim,[5.37*sin(a),5.37*cos(a),d*.26],[5.37*sin(b),5.37*cos(b),d*.26],.09,claret)
    dot(rim,1.32*sin(a),1.32*cos(a),.46,.112,amber)
   }
  }
  cyl(rim,0,0,0,1.1,1.1,.61,pine,24).rotation.x=PI/2
  cyl(rim,0,0,.46,.64,.91,.38,copper,20,metal).rotation.x=PI/2
  for(let j=0;j<8;j++)box(rim,0,0,.686,.082,1.46,.08,light,true).rotation.z=j*PI/8
  for(let k=0;k<13;k++){
   box(p,5.91+.239*k,.056+k*.013,-4.55,.228,.17,2.45,k%2?walnut:0x965437,timber)
   if(k%3===0)for(let d of [-1,1]){
    cyl(p,5.91+.239*k,.13,-4.55+1.15*d,.081,.131,1.46,ink,8)
    dot(p,5.91+.239*k,.87,-4.55+1.15*d,.138,amber)
   }
  }
  cyl(cradle,0,-.84,1.06,1.06,.78,.26,claret,16)
  cyl(cradle,0,-.7,1.06,1.02,.99,.086,gold,16,metal)
  for(let d of [-1,1]){
   beam(cradle,[.91*d,-.69,1.06],[.91*d,1.27,1.06],.046,gold)
   beam(cradle,[.91*d,1.27,1.06],[0,1.939,1.06],.052,copper)
   beam(cradle,[.91*d,.25,1.06],[0,0,0],.052,copper)
   dot(cradle,.91*d,1.25,1.06,.126,light)
  }
  cyl(cradle,0,-.51,1.06,.99,1.04,.39,0x993044,16,metal)
  cyl(cradle,0,-.315,1.06,1.018,1.018,.061,gold,16,metal)
  for(let k=0;k<14;k++){
   const a=k*PI/7
   dot(cradle,1.025*sin(a),-.51,1.06+1.025*cos(a),.047,light)
   if(k>1&&k<13){
    cyl(cradle,.938*sin(a),-.14,1.06+.938*cos(a),.029,.035,.51,gold,6)
    beam(cradle,[.938*sin(a),.12,1.06+.938*cos(a)],[.938*sin(a+PI/7),.12,1.06+.938*cos(a+PI/7)],.044,gold)
   }
  }
  cyl(cradle,0,2.0,1.06,.07,1.24,.64,claret,12)
  cyl(cradle,0,2.163,1.06,.073,.95,.51,snow,12)
  cyl(cradle,0,1.672,1.06,1.232,1.241,.079,gold,12)
  for(let d of [-1,1])beam(cradle,[.91*d,1.19,1.06],[.91*d,1.78,1.06],.052,gold)
  batch(cradle)
  const festival=group(area),lamps=group(hub)
  // Live garlands follow two cables across the market and light when the generator returns.
  for(let lane of [-1,1]){
   const z=lane*6.35
   for(let d of [-1,1]){
    cyl(p,4.9*d,2.53,z,.069,.117,5.27,walnut,8)
    cyl(p,4.9*d,5.26,z,.057,.18,.39,gold,8,metal)
   }
   for(let k=0;k<33;k++){
    const a=k/32,x=9.8*a-4.9,y=5.1-1.52*sin(a*PI)
    const w=group(p,x,y,z);w.rotation.z=-.46*cos(PI*a)
    rock(w,0,0,0,.27,.103,.148,k%2?pine:jade)
    if(k%4===0){
     beam(p,[x,y,z],[x,y-.44,z],.017,copper)
     const bauble=group(p,x,y-.51,z)
     cyl(bauble,0,0,0,.128,.215,.29,k%8?claret:gold,8,metal)
     cyl(bauble,0,-.16,0,.23,.235,.064,gold,8,metal)
     dot(festival,x,y-.7,z,.105,light)
    }
    dot(festival,x,y-.092,z+.15,.076,k%3?light:0xff5e38)
   }
   for(let d of [-1,1]){
    const tree=group(p,d*2.37,-.81,lane*8.3),h=d>0?3.92:2.42
    rock(tree,0,-.14,0,1.7,.65,1.77,0xa8cadd)
    rock(tree,.03,.12,0,1.42,.39,1.47,snow)
    for(let k=0;k<5;k++){
     const r=(.248-.035*k)*h
     cyl(tree,0,h*(.31+.131*k),0,.032,r,h*.37,k%2?pine:jade,10)
     cyl(tree,0,h*(.37+.131*k),0,.034,r*.91,h*.312,snow,10)
    }
    for(let k=0;k<36;k++){
     let v=k/36,r=(.268-.204*v)*h
     dot(festival,2.37*d+r*sin(k*.65),-.74+h*(.173+.704*v),lane*8.3+r*cos(k*.65),.077,k%5?light:red)
    }
    for(let k=0;k<4;k++)box(festival,2.37*d,h-.81,lane*8.3,.058,.606,.055,light,true).rotation.x=k*PI/4
    for(let k=0;k<3;k++)parcel(tree,.47*k-.46,.32,-lane*.91,.45+k*.063,k?claret:jade)
   }
  }
  for(let k=0;k<24;k++){
   const z=-5.75+k*.5
   dot(festival,4.53,.27+.13*sin(k*.8),z,.079,k%2?amber:light)
   box(festival,4.25,-.807,z,.36+.19*sin(k),.027,.062,amber,true)
  }
  batch(festival)
  for(let z of [-6.35,6.35])for(let x of [-2.45,0,2.45])glow(festival,x,2.94+Math.abs(x)*.184,z,2.75).material.opacity=.63
  for(let j=0;j<48;j++)dot(lamps,5.28*sin(j*PI/24),5.28*cos(j*PI/24),.43,.106,light)
  batch(lamps)
  for(let j=0;j<12;j++){
   const a=j*PI/6
   beam(rim,[0,0,0],[5.4*sin(a),5.4*cos(a),0],.064,cream)
   for(let l=0;l<8;l++)dot(rim,5.46*sin(a+l*.06545),5.46*cos(a+l*.06545),.094,.09,l%3?light:red)
  }
  batch(rim)
  const pods=group(hub)
  for(let j=0;j<12;j++){
   const a=j*PI/6
   if(j===6)continue
   const g=group(pods,5.4*sin(a),5.4*cos(a),.24)
   cyl(g,0,-.48,0,.59,.42,.61,j%2?red:jade,8)
   cyl(g,0,0,0,.4,.4,.6,amber,8,true)
   cyl(g,0,.35,0,.017,.61,.37,snow,8)
  }
  batch(pods)
  // Keep the cabins upright while the rim turns.
  const pos=pods.children.map(o=>{
   const v=o.geometry.attributes.position,home=v.array.slice(),slot=new Uint8Array(v.count)
   for(let k=0;k<v.count;k++)slot[k]=(12+Math.round(Math.atan2(home[k*3],home[k*3+1])*6/PI))%12
   v.setUsage(T.DynamicDrawUsage)
   return {v,home,slot}
  })
  const dx=new Float32Array(12),dy=new Float32Array(12)
  animate.push(s=>{
   const a=(s.wheelTime??0)*tau/15;rim.rotation.z=a
   cradle.position.set(5.4*sin(a),-5.4*cos(a),0)
   festival.visible=lamps.visible=s.flags[2];lamps.rotation.z=a
   if(!hub.visible||hub.userData.angle===a)return
   hub.userData.angle=a
   for(let j=0;j<12;j++){
    const t=j*PI/6
    dx[j]=5.4*(sin(t-a)-sin(t));dy[j]=5.4*(cos(t-a)-cos(t))
   }
   for(const {v,home,slot} of pos){
    for(let k=0;k<v.count;k++)v.setXY(k,home[k*3]+dx[slot[k]],home[k*3+1]+dy[slot[k]])
    v.needsUpdate=true
   }
  })
 }
 function decorateTree(tree,animate){
  evergreen(tree,8.98,true)
  for(let j=0;j<18;j++){
   const a=j*tau/18,r=2.67+rand(-.22,.32)
   parcel(tree,r*cos(a),.12,r*sin(a),rand(.45,.92),[red,jade,copper,claret][j%4])
  }
  for(let j=0;j<5;j++){
   const a=j*2.4,r=2.51-j*.36
   const q=group(tree,r*sin(a),1.46+1.37*j,r*cos(a));q.rotation.y=a
   bow(q,0,0,.22,1.19);orb(q,0,-.33,.22,.21,.247,.21,j%2?red:gold,metal)
  }
 }
 function hedge(p,x,y,z,r,seed){
  const g=group(p,x,y,z)
  g.rotation.y=seed
  g.scale.setScalar(r)
  rock(g,0,-.14,0,.68,.31,.55,0xa7b6c9)
  rock(g,0,.04,0,.78,.26,.62,snow)
  for(let j=0;j<(K.lite?8:13);j++){
   const a=j*2.39,r=rand(.27,.57),h=rand(.18,.38)
   const blade=rock(g,r*sin(a),.25+h*.47,r*cos(a),.116,h,.19,j%2?pine:0x287354)
   blade.rotation.order='YXZ';blade.rotation.y=a;blade.rotation.x=.9
  }
  for(let j=0;j<5;j++){
   const a=j*2.39
   dot(g,.39*sin(a),.5+.14*cos(j),.39*cos(a),j%2?.086:.116,j%2?light:0xd31c31,j%2===1)
  }
  if(seed%3===0){
   for(let j=0;j<7;j++){
    let a=j*.897
    const b=rock(g,sin(a)*.22,.595,cos(a)*.22,.154,.116,.33,j%2?red:0xe63341)
    b.rotation.y=a
   }
   dot(g,0,.688,0,.1,amber)
  }
 }
 function borders(area,p,i){
  const trim=group(area)
  for(let d of [-1,1]){
   // The entry gully has a snow lip, clusters of winterberry, lanterns and striped posts.
   for(let k=0;k<6;k++){
    const x=-7.35-.43*k,z=(2.32+.34*k+(i===1||i===2||i===3?1.24:0))*d,y=top(1,i,x,z)??-.06
    rock(trim,x,y-.37,z,.83,.68,.88,0x606379,slate)
    rock(trim,x,y+.08,z,.81,.39,.85,snow)
    hedge(trim,x,y+.19,z,rand(.72,1.18),k+i)
   }
   const x=-8.94,z=(i===1?4.39:i===2?5.01:i===3?3.85:2.83)*d
   cyl(trim,x,.96,z,.107,.157,2.61,claret,10)
   for(let k=0;k<8;k++)cyl(trim,x,.24*k,z,.149,.149,.085,cream,10)
   cyl(trim,x,2.06,z,.26,.23,.16,gold,8,metal)
   cyl(trim,x,2.35,z,.204,.22,.48,light,6,true)
   cyl(trim,x,2.71,z,.028,.33,.35,pine,6)
   dot(trim,x,2.96,z,.097,gold);glow(area,x,2.33,z,2.43)
   for(let k=0;k<8;k++){
    const X=-5.42+.94*k,Z=d*(5.98+.24*cos(k)),Y=top(1,i,X,Z)
    if(Y!==null)hedge(trim,X,Y,Z,rand(.54,.9),k+1)
   }
   if(i===0||i===4){
    for(let k=0;k<5;k++){
     const X=-7.16+k*.95,Z=d*(1.84+.2*sin(k)),Y=top(1,i,X,Z)
     if(Y!==null)hedge(trim,X,Y,Z,rand(.45,.74),3*k)
    }
   }
   for(let k=0;k<4;k++){
    const X=5.63+k*.62,Z=d*(4.82-.43*k),Y=top(1,i,X,Z)
    if(Y!==null&&(i!==2||d>0))hedge(trim,X,Y,Z,.66,k)
   }
  }
  batch(trim)
 }
 function build(area,p,i,animate){
  borders(area,p,i)
  const c=center(1,i)
  // Storefronts rotate toward the playable street and frame a different landmark at each stop.
  const stores=[]
  for(const [x,z,a,j,r] of streets[i]){
   const shops=group(area)
   store(shops,x,.24,z,a,j,r)

   stores.push({shops,x,z,r})
   const X=x+sin(a)*r*2.61,Z=z+cos(a)*r*2.61
   const y=top(1,i,X,Z)
   if(y!==null)pool(area,X,y+.12,Z,5.6,5.6)
  }
  animate.push(s=>{
   // Cut away only the nearest facades when they lie on the sightline.
   const cam=K.camera.position,A=cam.x-s.x,B=cam.z-s.z,L=A*A+B*B
   for(let {shops,x,z,r} of stores){
    const dx=c.x+x-s.x,dz=c.z+z-s.z,u=Math.min(1,Math.max(0,(A*dx+B*dz)/(L||1)))
    shops.visible=u===0||Math.hypot(dx-u*A,dz-u*B)>3.36*r||s.y+u*(cam.y-s.y)>c.y+9*r
   }
  })
  const stall=group(area)
  for(let d of [-1,1]){
   const near=group(stall,-5.54,.09,4.32*d)
   near.rotation.y=d>0?-2.51:-.75
   if(i===0||i===4){
    for(let j=0;j<4;j++)parcel(near,j*.49-.73,.04,0,.45+(j%3)*.19,[claret,jade,gold,red][j])
    bear(near,0,.34,.51,.66,d===1?red:pine)
   }
   const y=top(1,i,-6.24,3.16*d)
   pool(area,-6.24,(y??0)+.103,3.16*d,3.8,3.8)
   const lamp=group(stall,-6.24,.14,3.16*d);lamp.rotation.y=-1.57
   if(i===2)continue
   bow(lamp,0,1.87,.153,.87)
   for(let run of [-1,1]){
    const chime=group(lamp,.13*run,1.63,.18)
    chime.rotation.z=run*.35
    cyl(chime,0,0,0,.091,.152,.214,gold,10,metal)
    dot(chime,0,-.12,0,.048,amber)
   }
   for(let k=0;k<13;k++)rock(lamp,.086*sin(k),.38+.116*k,.086*cos(k),.073,.087,.075,k%2?red:cream)
   const post=group(stall,5.86,.21,d*4.46)
   post.rotation.y=-PI/2
   if(i!==1)bear(post,0,0,.15,.89,d===1?claret:pine)
  }
  batch(stall)
  for(let d of [-1,1]){
   glow(area,-6.29,2.69,d*3.16,3.23).material.opacity=.4
   if(i===1)glow(area,d<0?-3.66:2.79,d<0?3.02:3.3,d<0?-3.85:3.75,2.18).material.opacity=.42
  }
  if(i===0)express(area,p,animate)
  if(i===2){
   wheel(area,p,animate)
   for(let d of [-1,1]){
    const t=group(p,5.69,.05,d>0?3.06:-6.65)
    for(let j=0;j<3;j++){
     cyl(t,0,1.32+j*.85,0,.066,1.21-j*.29,2.32,j%2?pine:jade,10)
     cyl(t,0,1.53+j*.85,0,.063,1.03-j*.24,2.07,snow,10)
    }
    for(let j=0;j<30;j++){
     const a=j*.693,r=1.24-.03*j
     dot(t,r*sin(a),.48+.093*j,r*cos(a),.085,j%3?amber:red)
    }
    for(let k=0;k<4;k++)box(t,0,4.14,0,.065,.79,.054,light,true).rotation.x=k*PI/4
    for(let j=0;j<4;j++)parcel(t,-.93,.18,.49*j-.73,.44+j*.057,j%2?claret:pine)
    glow(area,5.69,4.14,d>0?3.06:-6.65,2.21)
   }
  }
  if(i===1||i===4){
   const arch=group(p,i===1?7.25:5.97,0,0);arch.rotation.y=-PI/2
   for(const d of [-1,1]){
    cyl(arch,4.58*d,3.17,0,.134,.212,6.32,claret,10)
    for(let k=0;k<8;k++)cyl(arch,4.58*d,.67+k*.72,0,.204,.219,.23,cream,10)
   }
   garland(arch,0,6.41,0,9.21,1.33,48)
   for(let j=-3;j<=3;j++){
    let y=5.13+.138*j*j
    beam(arch,[j*1.16,y,0],[j*1.16,y-.53,0],.013,gold)
    const ornament=group(arch,j*1.16,y-.64,.12)
    if(j%2)orb(ornament,0,0,0,.205,.242,.205,red,metal)
    else for(let k=0;k<6;k++)box(ornament,0,0,0,.044,j?.54:.96,.061,amber,true).rotation.z=k*PI/6
    cyl(ornament,0,.19,0,.066,.083,.103,gold,8,metal)
   }
  }
  if(i===3){
   for(let d of [-1,1]){
    const carriage=group(area)
    beam(p,[-18,9,12*d],[18,9,12*d],.059,ink)
    cyl(carriage,0,.67,0,1.06,.87,1.49,red,8)
    cyl(carriage,0,1.65,0,.8,.97,.86,light,8,true)
    cyl(carriage,0,2.28,0,.42,1.1,.52,pine,8)
    cyl(carriage,0,3,0,.069,.069,1.64,ink,8)
    for(let k=0;k<8;k++)box(carriage,.94*cos(k*PI/4),1.61,.94*sin(k*PI/4),.062,1.04,.064,gold)
    batch(carriage);animate.push(s=>carriage.position.set(d*((s.env*2+15)%36-18),5.26,d*12))
   }
  }
  if(i===4){
   const rail=group(area)
   for(let j=0;j<3;j++){
    const a=j*.411,g=group(rail,3.38*cos(a),.28,3.38*sin(a));g.rotation.y=-a
    box(g,0,.18,0,.55,.25,1.23,[red,pine,red][j])
    box(g,0,.5,0,.48,.56,1,amber,true)
    box(g,0,.83,0,.64,.12,1.16,claret)
    for(let d of [-1,1])for(let e of [-1,1])dot(g,.27*d,.04,.42*e,.138,ink,false)
   }
   batch(rail);for(let r of [3.14,3.62])circle(p,0,.183,0,r,.039,gold,metal)
   animate.push(s=>rail.rotation.y=s.env*.73)
  }
 }
 return {build,decorateTree,store,evergreen}
}

export const streets=[
   [[-1.1,-8.56,.28,3,1.16],[1.8,8.41,-2.86,1,1.14],[7.81,5.9,-2.17,0,.99],[7.91,-5.3,-1.06,4,1]],
   [[-.33,8.95,-2.8,2,1.14],[-1.64,-8.64,.3,4,1.05],[9,-4.34,-1.28,5,.92]],
   [[-5.81,-8.97,.18,5,.99],[6.94,6.67,-2.47,1,1.2],[4.24,-8.33,-.31,0,.88]],
   [[-2.52,8.44,-3,0,1.12],[1.53,-8.7,-.1,2,1.17],[8.67,6,-2.2,3,.97]],
   [[.9,8.79,-2.98,4,1.2],[-1.41,-8.72,.33,1,.99],[7.4,6.64,-2.37,5,1.1],[7.39,-6.48,-.9,0,1]]
  ]
