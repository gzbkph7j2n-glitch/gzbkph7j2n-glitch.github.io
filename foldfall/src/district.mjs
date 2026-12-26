import {channel} from './glacier.mjs'
import {snowShading} from './foundry.mjs'
import {clockCity} from './tide.mjs'
import {borough,streets} from './noel.mjs'
import * as T from './vendor/three.module.min.js'
import {center,width,trench,top,stairs,marks,dist,bridgeOn,bellBeat} from './expedition.mjs'
const {PI,sin,cos,abs,sqrt,hypot}=Math,tau=2*PI
const wood=0x88554a,walnut=0x563641,blue=0x25334a,ice=0xaadef5,frost=0xe9f8ff,gilt=0xd19852,ivory=0xffdf99,pearl=0xfff4da,teal=0x205452,red=0xb72f40,slate=0x454163,amethyst=0x73579a,aqua=0x6fe8ff,rose=0xfbb8cd
export function district(n,K){
 const {group,batch,mesh,box,cyl,rock,orb,beam,glow,texture,rand,timber,metal,slate:stone}=K
 const winter=n===1
 const ring=(p,x,y,z,r,w,c,lit=false)=>mesh(p,new T.TorusGeometry(r,w,K.lite?4:5,K.lite?22:36),c,x,y,z,1,1,1,lit)
 function circle(...a){const obj=ring(...a);obj.rotation.x=PI/2;return obj}
 const detail=K.lite?new T.OctahedronGeometry(1):new T.IcosahedronGeometry(1,0)
 const dot=(p,x,y,z,r,c,light=true)=>mesh(p,detail,c,x,y,z,r,r,r,light)
 const arch=(p,x,y,z,r,w,c,lit=false)=>mesh(p,new T.TorusGeometry(r,w,5,24,PI),c,x,y,z,1,1,1,lit)
 const wh=K.lite?512:1024,ground=texture(wh,wh,(g,w,h)=>{
  g.scale(wh/1024,wh/1024);w=h=1024
  let hue=winter?'#d2e0ef':'#23445a'
  g.fillStyle=hue;g.fillRect(0,0,w,h)
  function spot(x,y,r,color){
   const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,color.slice(0,7)+'00');g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let y=0;y<1040;y+=24)for(let x=-32;x<1030;x+=46){
   const X=x+(y%48?23:0)
   g.fillStyle=winter?'rgba(88,111,151,.24)':'rgba(20,14,62,.64)'
   g.fillRect(X,y,45,23)
   g.fillStyle='hsla('+(winter?219:206)+',25%,'+rand(50,90)+'%,.45)';g.fillRect(X+1,y+1,43,20)
   g.fillStyle='#fff3';g.fillRect(X+2,y+1,41,1)
  }
  for(let i=0;i<660;i++){
   let x=rand(0,w),y=rand(0,h)
   spot(x,y,rand(22,115),winter?(i%3?'#f9ffffdc':'#b4d4f9bc'):(i%2?'#112d4988':'#45899764'))
  }
  for(let i=0;i<(K.lite?12000:46000);i++){
   g.fillStyle=i%2?'#4d567423':'#ffffff45';g.fillRect(rand(0,w),rand(0,h),rand(.6,2.1),rand(.6,2.1))
  }
  if(winter){
   // Cobblestones show through the snow along the walking route.
   for(let j=-17;j<=17;j++){
    let x=512+j*13.8
    for(let k=-4;k<=4;k++){
     const y=512+k*22+9*sin(j*.28)
     const X=x+rand(-1,1),Y=y+rand(-1,1)
     g.globalAlpha=(1-Math.pow(Math.abs(k)/5,2))*.91
     g.fillStyle='#778096';g.fillRect(X,Y,13.3,21.5)
     g.fillStyle=['#93a5b7','#a6b2c5','#b6c0cf'][Math.floor(rand(0,3))];g.fillRect(X+.7,Y+.7,11.9,19.6)
    }
   }
   g.globalAlpha=1
  }
  if(!winter){
   g.fillStyle='#122d44a6';g.fillRect(0,0,w,h)
   g.translate(w/2,h/2)
   for(let k=0;k<96;k++){
    g.rotate(tau/96)
    g.fillStyle=k%4?'#fbc672':'#fff6b9';g.fillRect(-1.4,218,2.8,k%4?9:23)
    g.fillStyle='#c59753';g.fillRect(-.9,110,1.8,75)
    if(k%8===0){
     g.font='25px Georgia,serif';g.textAlign='center';g.fillStyle='#ffe9b8'
     g.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][k/8],0,-250)
     g.beginPath();g.moveTo(0,97);g.lineTo(18,147);g.lineTo(0,205);g.lineTo(-18,147);g.closePath()
     g.fillStyle='#dab570bd';g.fill()
    }
   }
   for(let r of [95,111,185,190,215,219,275,280,292,330,340]){
    g.strokeStyle='#ffd89cde';g.lineWidth=r%2?2:1;g.beginPath();g.arc(0,0,r,0,tau);g.stroke()
   }
   for(let k=0;k<48;k++){
    g.rotate(tau/48);g.fillStyle=k%4?'#c8996c':'#fff3c8';g.fillRect(-1,294,2,k%4?11:31)
    if(k%4===0){
     g.beginPath();g.moveTo(0,96);g.quadraticCurveTo(67,178,0,278);g.quadraticCurveTo(-67,178,0,96);g.stroke()
    }
   }
  }
 })
 const floorMat=new T.MeshStandardMaterial({map:ground,vertexColors:winter,bumpMap:K.lite?null:ground,bumpScale:.023,roughness:winter?.86:.61,metalness:winter?.01:.08,side:T.DoubleSide})
 if(winter)floorMat.onBeforeCompile=sh=>{
  sh.vertexShader='attribute float candles;varying float heat;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheat=candles;')
  sh.fragmentShader='varying float heat;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=1.-min(.36,heat*.26);
   outgoingLight+=heat*vec3(1.06,.459,.106)*(.5+.65*diffuseColor.rgb);
   #include <opaque_fragment>
  `)
 }
 K.shared.add(ground);K.shared.add(floorMat)
 // A fitted brass rim follows the playable shoreline, including both sides of the mirror channel.
 function island(area,i,gap){
  const row=K.lite?22:32,segs=K.lite?84:126
  const pos=[],uv=[],indices=[],lip=[],idx=[]
  for(const d of [-1,1]){
   function shore(a){
    const b=d===1?a:PI-a,r=width(2,i,b)-.002
    return [d*r*cos(a),r*sin(a)]
   }
   function stop(side){
    let a=0,b=PI/2
    for(let j=0;j<20;j++){
     const t=(a+b)/2
     if(abs(shore(t*side)[0])<gap)b=t;else a=t
    }
    return side*a
   }
   const a=stop(-1),b=stop(1),base=pos.length/3
   for(let k=0;k<=segs;k++){
    const [X,Z]=shore(a+(b-a)*k/segs)
    for(let l=0;l<=row;l++){
     const f=l/row,x=gap*d+(X-gap*d)*f,z=Z*f,h=top(2,i,x,z)??0
     pos.push(x,h,z);uv.push(.5+x/26,.5-z/26)
     const v=base+k*(row+1)+l
     if(k&&l){
      const w=v-row-1
      if(d>0)indices.push(w-1,v-1,w,v-1,v,w)
      else indices.push(w-1,w,v-1,v-1,w,v)
     }
    }
    const m=lip.length/3
    lip.push(X,pos[pos.length-2]-.004,Z,X,-.86,Z)
    if(k)idx.push(m-2,m-1,m,m,m-1,m+1)
   }
  }
  function render(data,ids,mat,tex){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(data,3))
   if(tex)geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
   geo.setIndex(ids);geo.computeVertexNormals()
   const deck=new T.Mesh(geo,mat);deck.receiveShadow=true;area.add(deck)
  }
  render(pos,indices,floorMat,uv)
  render(lip,idx,new T.MeshLambertMaterial({color:0x18405c,side:T.DoubleSide}))
 }
 function terrain(area,p,i){
  const gap=trench(n,i)
  if(!winter)island(area,i,gap)
  else{
  const geo=new T.PlaneGeometry(26,26,K.lite?56:96,K.lite?56:96);geo.rotateX(-PI/2)
  const pos=geo.attributes.position,indices=[]
  for(let k=0;k<pos.count;k++){
   const x=pos.getX(k),z=pos.getZ(k);pos.setY(k,top(n,i,x,z)??-.08)
  }
  for(let k=0;k<geo.index.count;k+=3){
   let a=geo.index.getX(k),b=geo.index.getX(k+1),d=geo.index.getX(k+2)
   const x=(pos.getX(a)+pos.getX(b)+pos.getX(d))/3,z=(pos.getZ(a)+pos.getZ(b)+pos.getZ(d))/3
   if(top(n,i,x,z)!=null)indices.push(a,b,d)
  }
  geo.setIndex(indices);geo.computeVertexNormals()
  const origin=center(n,i)
  snowShading(geo,i,marks(n,i).map(m=>({...m,x:m.x-origin.x,z:m.z-origin.z})))
  const candles=new Float32Array(pos.count)
  const spots=streets[i].map(([x,z,a,j,r])=>[x+sin(a)*2.8*r,z+cos(a)*2.8*r,a,2.35,1.26,.91])
  for(const d of [-1,1])for(const e of [-1,1])spots.push([6.24*d,3.16*e,0,1.56,1.57,.85])
  for(let v=0;v<pos.count;v++)for(let [x,z,a,w,h,power] of spots){
   let u=pos.getX(v)-x,t=pos.getZ(v)-z
   candles[v]+=power*Math.exp(-(((u*cos(a)-t*sin(a))/w)**2+((u*sin(a)+t*cos(a))/h)**2))
  }
  geo.setAttribute('candles',new T.BufferAttribute(candles,1))
  const floor=new T.Mesh(geo,floorMat);floor.receiveShadow=true;area.add(floor)
  }
  for(let j=0;j<76;j++){
   const a=tau*j/76,r=width(n,i,a),x=r*cos(a),z=r*sin(a)
   if(!winter&&abs(x)>gap){
    const a2=tau*(j+1)/76,r2=width(n,i,a2)
    const u=r2*cos(a2),v=r2*sin(a2),h=top(n,i,.958*x,.958*z)??0
    if(abs(u)>gap&&u*x>0){
     const b=group(p,(x+u)*.5,h-.63,(z+v)*.5);b.rotation.y=-Math.atan2(v-z,u-x)
     const l=hypot(u-x,v-z)
     box(b,0,-1.23,0,l+.21,3.34,1.21,0x16364c)
     for(const f of [.37,-.08,-.42])box(b,0,f,0,l+.18,.081,1.32,gilt,metal)
     dot(b,0,.49,0,.075,ivory)
    }
   }
   if(abs(x)<gap||abs(z)<2.78&&(!winter||x>0&&i<4))continue
   const y=(top(n,i,x*.96,z*.96)??0)
   rock(p,x,y-1.85,z,rand(.84,1.55),rand(1.65,2.25),1.45,winter?0x596886:slate,stone)
   if(winter){
    rock(p,x,y-.16,z,1.04,rand(.29,.53),1.02,frost)
    if(j%2) cyl(p,x*1.05,y-1.4,z*1.05,.21,.01,rand(1.5,3.25),ice,6)
   }else{
    cyl(p,x,y-2.45,z,.79,.22,3.18,0x145068,5)
    if(j%3===0)dot(p,x,y+.11,z,.11,ivory)
   }
  }
  if(gap)for(let d of [-1,1])for(let j=-8;j<=8;j++){
   const x=d*(gap+.55)
   if(top(n,i,x,j)==null)continue
   box(p,x,-1.87,j,1.1,3.65,1.02,slate,stone)
   if(winter)rock(p,x,-.15,j,.72,.26,.68,frost)
   else box(p,x,-.11,j,1.14,.14,1.03,gilt,metal)
  }
  if(winter&&(i===1||i===3)){
   for(let j=-17;j<=17;j++){
    const x=j*.4
    if(gap&&abs(x)<gap+.1)continue
    for(const d of [-1,1]){
     const z=d*.65+.26*sin(x*.8),y=top(n,i,x,z)
     if(y==null)continue
     box(p,x,y-.022,z,.399,.16,1.3,j%4===0?0xc9976b:0x966752,timber).rotation.set(-.118*sin(.68*x+i)*cos(z*.72),0,.11*cos(.68*x+i)*sin(z*.72))
     dot(p,x,y+.036,z+d*.52,.043,gilt,false)
    }
   }
  }
 }
 function lightString(p,a,b,sag,count){
  const at=t=>a.map((v,k)=>v+(b[k]-v)*t-(k===1?sag*4*t*(1-t):0))
  for(let k=0;k<count;k++){
   const u=at(k/count),v=at((k+1)/count)
   beam(p,u,v,.018,walnut)
   dot(p,u[0],u[1]-.07,u[2],k%4?.062:.105,k%4?ivory:k%8?0xff664e:0x9df4de)
  }
 }
 function fir(p,x,z,h,y=0,decor=false){
  const q=group(p,x,y,z);q.scale.setScalar(h/6);q.rotation.y=rand(0,tau)
  cyl(q,0,1.46,0,.11,.24,2.93,wood,7,timber)
  for(let j=0;j<6;j++){
   let r=1.66-.237*j,Y=1.68+j*.76
   for(let k=0;k<(K.lite?5:7);k++){
    const b=group(q,0,Y,0);b.rotation.y=k*tau/(K.lite?5:7)+j*2.4
    const h=rand(.89,1.13)
    rock(b,r*.52,-.26,r*.08,.7*r*h,.46,.34*r,j%2?0x185052:0x0d3d44).rotation.z=-.48
    rock(b,r*.55,-.06,r*.08,.61*r*h,.34,.3*r,frost).rotation.z=-.46
    if(decor||k%3===0)dot(b,r*h,-.56,0,decor?.108:.052,[red,ivory,0xffab42,ivory][(k+j)%4])
   }
  }
  cyl(q,0,5.85,0,.01,.53,1.24,frost,8)
 }
 function lantern(p,x,y,z,h=2.52){
  const q=group(p,x,y,z)
  cyl(q,0,h*.5,0,.045,.075,h,blue,7)
  cyl(q,0,.26,0,.09,.18,.52,gilt,8,metal)
  for(let v of [h-.05,h+.52])cyl(q,0,v,0,.24,.26,.08,gilt,6,metal)
  cyl(q,0,h+.22,0,.205,.18,.49,ivory,6,true)
  cyl(q,0,h+.71,0,.025,.36,.4,winter?teal:amethyst,6)
  dot(q,0,h+.94,0,.071,ivory)
 }
 function facade(p,x,y,z,s,i,angle){
  const q=group(p,x,y,z);q.scale.setScalar(s);q.rotation.y=angle
  const color=[0x914237,0x427078,0xb6784c,0x783549,0x54705e][i%5]
  box(q,0,1.82,0,3.44,3.8,2.91,color,timber)
  box(q,0,.14,0,3.65,.39,3.08,slate,stone)
  const tri=new T.Shape();tri.moveTo(-1.74,3.57);tri.lineTo(0,5.55);tri.lineTo(1.74,3.57)
  mesh(q,new T.ExtrudeGeometry(tri,{depth:2.92,bevelEnabled:false}),color,0,0,-1.46,1,1,1)
  for(const d of [-1,1]){
   for(let k of [-1,1])box(q,1.64*d,1.93,1.47*k,.15,3.9,.16,walnut,timber)
   for(let a of [0,.19])box(q,d*1.08,4.43+a,0,3.23,.23,3.68,a?frost:walnut,a?false:timber).rotation.z=-d*.835
   box(q,d*1.05,4.45,1.8,3.15,.11,.17,wood,timber).rotation.z=-d*.835
   for(let j=0;j<11;j++){
    const y=5.57-j*.21
    dot(q,d*j*.19,y,1.87,.06,j%4?ivory:0xff6433)
    if(j%2)cyl(q,d*j*.19,y-.23,1.79,.06,.004,rand(.15,.57),ice,5)
   }
   for(let floor of [0,1]){
    const Y=1.15+floor*1.67,X=d*1.02
    box(q,X,Y,1.48,.88,1.21,.09,walnut,timber)
    box(q,X,Y,1.54,.69,1.03,.045,floor?0xffb75a:0xffe398,true)
    box(q,X,Y,1.58,.052,1.04,.05,wood)
    box(q,X,Y,1.58,.73,.062,.05,wood)
    box(q,X,Y-.54,1.62,1,.11,.26,frost)
    box(q,d*1.735,Y,.21,.044,1.04,.72,ivory,true)
    box(q,d*1.78,Y,.21,.055,.072,.78,wood)
   }
  }
  for(let y of [1.96,3.64])box(q,0,y,1.51,3.65,.14,.18,walnut,timber)
  box(q,0,.98,1.51,.97,1.9,.19,teal,timber);ring(q,0,1.38,1.66,.29,.066,0x27815b);dot(q,0,1.09,1.73,.095,red)
  cyl(q,.92,5.12,-.57,.28,.28,1.75,0x814345,4,stone)
  box(q,.92,6.01,-.57,.62,.14,.62,frost)
  ring(q,0,4.24,1.51,.38,.082,gilt,metal)
  cyl(q,0,4.24,1.5,.32,.32,.07,ivory,16,true).rotation.x=PI/2
  if(i%2)lightString(q,[-1.8,2.37,1.78],[1.8,2.37,1.78],.42,15)
 }
 function belfry(p,x,y,z,s,angle,clock){
  const g=group(p,x,y,z);g.rotation.y=angle;g.scale.setScalar(s)
  box(g,0,3,0,2.67,6,2.67,0x916150,stone)
  for(let j=0;j<4;j++){
   const wall=group(g);wall.rotation.y=j*PI/2
   box(wall,-1.31,4.63,1.31,.23,9.26,.23,walnut,timber)
   for(let k of [1.2,3.7,6,8.86]){
    box(wall,0,k,1.32,3.26,.24,.47,wood,timber)
    box(wall,0,k+.15,1.32,3.32,.1,.53,frost)
   }
   arch(wall,0,7.33,1.33,1.17,.155,wood)
   for(const d of [-1,1])box(wall,d*.57,2.59,1.36,.39,1.34,.08,ivory,true)
   if(clock){
    cyl(wall,0,4.92,1.37,.91,.91,.11,ivory,32,true).rotation.x=PI/2
    ring(wall,0,4.92,1.49,.97,.086,gilt,metal)
    for(let k=0;k<12;k++){const a=k*PI/6;box(wall,.77*sin(a),4.92+.77*cos(a),1.475,.065,.19,.052,walnut).rotation.z=-a}
    for(let a of [-.76,1.2])beam(wall,[0,4.92,1.52],[.59*sin(a),4.92+.59*cos(a),1.52],.05,walnut)
   }
  }
  for(const [h,r,R,l,c] of [[9.68,1.43,2.86,1.48,teal],[10,1.28,2.66,1.32,frost],[11.7,.12,1.43,3.31,teal],[12.47,.03,.93,2.29,frost]]){
   cyl(g,0,h,0,r,R,l,c,4).rotation.y=PI/4
  }
  cyl(g,0,13.97,0,.03,.067,1.42,gilt,8);dot(g,0,14.57,0,.16,ivory)
  cyl(g,0,7.37,0,.36,.85,1.42,gilt,18,metal);circle(g,0,6.7,0,.85,.105,ivory,true);dot(g,0,6.4,0,.19,gilt)
 }
 function pavilion(p,x,y,z,s,open){
  const q=group(p,x,y,z);q.scale.setScalar(s)
  for(let h of [.15,.55,5.65,5.9])cyl(q,0,h,0,h>5?2.9:3.14,3.02,.32,h===.55||h===5.65?gilt:slate,16,h===.55?metal:stone)
  for(let j=0;j<8;j++){
   let a=tau*j/8,g=group(q);g.rotation.y=a
   cyl(g,0,3.12,2.49,.148,.25,5,0xc0bdd7,10,stone)
   for(let h of [1,5.3])cyl(g,0,h,2.49,.32,.33,.18,gilt,10,metal)
   const arc=group(g,0,0,0);arc.rotation.y=PI/8
   arch(arc,0,4.36,2.3,.95,.115,0xffdca2)
   arch(arc,0,4.36,2.3,.8,.024,ivory,true)
   if(!open)box(arc,0,3.1,2.27,1.48,3,.05,j%2?rose:aqua,true)
  }
  mesh(q,new T.SphereGeometry(1,20,9,0,tau,0,PI/2),0x4a588d,0,6,0,2.97,3.95,2.97)
  for(let j=0;j<6;j++)arch(q,0,6,0,3,.047,gilt,metal).scale.set(1,1.33,1),q.children.at(-1).rotation.y=j*PI/6
  cyl(q,0,10.57,0,.01,.23,2.2,gilt,8,metal)
  ring(q,0,11.42,0,.66,.071,ivory,true).rotation.y=-PI/2
  dot(q,0,11.42,0,.27,aqua)
 }
 function blossom(p,x,y,z,h){
  const q=group(p,x,y,z);q.scale.setScalar(h)
  for(let j=0;j<7;j++){
   const g=group(q);g.rotation.y=j*tau/7
   rock(g,0,.19,.31,.155,.18,.47,j%2?0xfc95bb:0xc8a1f5).rotation.x=-.55
  }
  dot(q,0,.25,0,.19,ivory)
 }
 function coral(p,x,z,h){
  const q=group(p,x,.21,z);q.scale.setScalar(h)
  for(let k=0;k<7;k++){
   const a=k*2.4,b=[.4*sin(a),1.45,.4*cos(a)],d=[1.72*sin(a),2.65+sin(k),1.72*cos(a)]
   beam(q,[0,0,0],b,.14,0x704471);beam(q,b,d,.074,0x995575)
   for(let j=0;j<5;j++)rock(q,d[0]+rand(-.62,.62),d[1]+rand(-.4,.4),d[2]+rand(-.52,.52),.75,.48,.67,[0xffc1bd,0xc88dd0,0xe988af,0xe9a3d7][(j+k)%4])
   beam(q,d,[d[0],d[1]-1.28,d[2]],.014,gilt);dot(q,d[0],d[1]-1.28,d[2],.082,ivory)
  }
 }
 const market=winter?borough(K,K.art,{dot,circle,ring,lightString}):clockCity(K,{dot,circle,ring,arch})
 function build(area,p,i){
  const c=center(n,i),animate=[]
  terrain(area,p,i)
  market.build(area,p,i,animate)
  // Offset the skyline behind the playable terraces. Keep the east-west sightline open.
  for(let d of [-1,1]){
   const ang=d>0?PI:0
   for(let k=0;k<(3);k++){
    const x=rand(-16,16),z=d*rand(17,32),h=rand(6,21)
    if(winter){
     cyl(p,x,h/2-10,z,.08,rand(5,10),h,k%2?0x475381:0x627da0,6)
     cyl(p,x,h*.87-9.64,z,.01,2.55,h*.29,frost,6)
    }else{
     rock(p,x,h-12,z,2.1,5,2.1,slate);circle(p,x,h-11,z,2.63,.049,rose,true)
     beam(p,[x,h-10,z],[x,h-27,z],.064,aqua)
    }
   }
   if(winter){
    for(let k=0;k<4;k++){
     if(K.lite&&(k===0||k===3))continue
     const x=k*5-6.5+rand(-.42,.42),z=d*(k%2===i%2?13:16.2),y=k%2===i%2?1.7:3.4
     box(p,x,y-3.1,z,5.2,6.22,4.5,slate,stone)
     box(p,x,y,z,5.3,.23,4.59,frost)
     if(k===2&&i===1||k===3&&d<0&&i===3)belfry(p,x,y,z,1.11,ang,true)
     else facade(p,x,y,z,rand(.78,1.13),k+i+(d+1),ang+rand(-.21,.21))
    }
    const x=i===2?9.22:4.54
    for(const sign of (i===1?[-1]:[-1,1])){
     const tree=group(area),tx=sign*x,tz=d*(sign<0?7.64:8.47)
     fir(tree,tx,tz,rand(4.5,6),0,sign<0);batch(tree)
     animate.push(s=>{
      const ax=K.camera.position.x-s.x,az=K.camera.position.z-s.z
      const dx=c.x+tx-s.x,dz=c.z+tz-s.z
      const u=Math.max(0,Math.min(1,(dx*ax+dz*az)/(ax*ax+az*az||1)))
      tree.visible=u===0||Math.hypot(dx-ax*u,dz-az*u)>1.64||s.y+u*(K.camera.position.y-s.y)>c.y+6.3
     })
    }
    if(i!==2)lightString(p,[-x,4.2,d*6.66],[x,4.21,d*6.66],.94,25)
    for(let j of [-1,1]){
     if(i!==2||j>0){lantern(p,6.24*j,.14,3.16*d);glow(area,6.24*j,2.87,3.16*d,2.36).material.opacity=.74}
     for(let k=0;k<5;k++){
      let x=(5.2+.64*k)*j,z=d*(5.7-k*.42)
      box(p,x,.62,z,.14,1.04,.14,wood,timber);dot(p,x,1.18,z,.105,ivory)
      if(k)beam(p,[x,.91,z],[x-.64*j,.91,z+.42*d],.062,wood)
     }
    }
   }else{
    if(i===0)for(let j=0;j<3;j++)coral(p,-5+5*j,d*(j===1?8.7:7.42),j===1?1.64:1.22)
    if(i===2)coral(p,6,d*6.93,1.04)
    if(i===0||i===4)for(let k=0;k<18;k++){
     const x=rand(-6,6),z=d*rand(5.72,7.5),y=top(n,i,x,z)
     if(y!=null)blossom(p,x,y,z,rand(.42,1))
    }
   }
  }
  if(winter){
   if(!i||i===4)belfry(p,10,0,-9.6,1.03,-1.24,true)
   if(i===1){
    const swing=group(area,2.54,5.76,3.75)
    for(const d of [-1,1]){
     box(p,3.3,2.92,3.75+d*1.98,.22,5.92,.25,walnut,timber)
     beam(p,[3.3,4.99,3.75+d*1.98],[3.3,5.76,3.75+d*.95],.093,wood)
    }
    box(p,3.3,5.88,3.75,.53,.28,4.63,wood,timber)
    box(p,3.3,6.06,3.75,.57,.14,4.74,frost)
    beam(swing,[0,0,0],[0,-1.86,0],.065,gilt)
    orb(swing,0,-1.86,0,.27,.27,.27,ivory,true);batch(swing)
    const flash=glow(area,2.54,3.92,3.75,3.1)
    animate.push(s=>{swing.rotation.x=.85*bellBeat(s.env);flash.visible=s.sync||s.flags[1]})
   }
   if(i===1){
    for(let d of [-1,1]){
     belfry(p,5.88,0,6.38*d,.78,d<0?-.81:-2.4,true)
     lightString(p,[5.88,6,6.38*d],[3.3,5.88,3.75],.72,16)
    }
    for(let k=0;k<14;k++)box(p,0,-1.1,k-6.5,2.75,.1,.98,0x2a91ac)
   }
   if(i===2){
    channel(area,animate)
    for(let d of [-1,1])for(let j=-8;j<=8;j++){
     const x=d*(4.6+.12*sin(j*3.32))
     for(let z of [j-.25,j+.25])rock(p,x,-.26,z,.38+.31*cos(z*3),.29,.52,frost)
     if(j%3===1||j%3===-1){
      cyl(p,x,-.46,j,.121,.081,1.27,wood,9,timber)
      cyl(p,x,.27,j,.136,.151,.22,gilt,9,metal)
      dot(p,x,.51,j,.162,ivory)
     }
    }
   }
   if(i===3){
    for(let j=0;j<3;j++){
     const m=group(area,4+j*1.34,2.6+j*.83,-5.1)
     m.rotation.y=-.81
     ring(m,0,0,0,1.22,.17,gilt,metal)
     for(let k=0;k<12;k++){
      let a=k*PI/6
      box(m,1.27*sin(a),1.27*cos(a),0,.22,.5,.3,wood,timber).rotation.z=-a
      beam(m,[0,0,0],[1.2*sin(a),1.2*cos(a),0],.035,gilt)
     }
     batch(m);animate.push(s=>m.rotation.z=s.env*(j%2?-.5:.5))
    }
    for(let d of [-1,1]){
     box(p,-.65,3.6,-2.6+d*1.73,.24,7.6,.24,wood,timber)
     beam(p,[-.65,7.31,-2.6+d*1.38],[-.65,.41,-2.6+d*1.38],.046,gilt)
    }
    box(p,-.65,7.37,-2.6,.34,.48,4.24,teal)
    ring(p,-.65,7.25,-2.6,.74,.13,gilt,metal).rotation.y=PI/2
   }
   if(i===4){
    const tree=group(area,.32,0,0)
    market.decorateTree(tree,animate);batch(tree)
    const bulbs=group(area,.32,0,0)
    for(let k=0;k<165;k++){
     const a=k*.21,r=2.8-.0148*k
     dot(bulbs,r*sin(a),1+k*.045,r*cos(a),k%4?.065:.13,k%8?ivory:0xff4543)
    }
    batch(bulbs)
    animate.push(s=>{
     const dx=.32-(s.x-c.x),dz=c.z-s.z
     tree.visible=dx*cos(s.yaw)+dz*sin(s.yaw)>0||abs(dx*sin(s.yaw)-dz*cos(s.yaw))>2.36||hypot(dx,dz)>8||s.flags[4]
     bulbs.visible=tree.visible&&s.parts[4]>=2})
   }
  }else{
   if(i===1){
    circle(p,0,1.06,0,4.28,.039,aqua,true)
    for(let j=0;j<3;j++){
     const q=group(p,j*5-5,0,0);q.rotation.y=PI/2
     arch(q,0,1,0,7.8,.14,slate)
     arch(q,0,1,0,7.64,.023,aqua,true)
     for(let d of [-1,1])dot(q,6.5*d,5,0,.15,ivory)
    }
   }
   if(i===2){
    for(let d of [-1,1]){
     const q=group(p,3.52,d>0?3.12:4.33,4*d);q.rotation.y=-PI/2
     for(let r of [1.45,1.65])ring(q,0,0,0,r,.052,r>1.5?gilt:rose,true)
     for(let j=0;j<8;j++)dot(q,1.55*sin(j*PI/4),1.55*cos(j*PI/4),0,.1,aqua)
    }
   }
   if(i===2){
    for(let k=0;k<42;k++)box(p,rand(-1.56,1.56),-.42,rand(-8,8),.032,.03,rand(.22,1.08),rose,true)
    box(p,0,-.57,0,3.5,.2,18,0x1f6475,metal)
    for(let d of [-1,1])for(let j=0;j<13;j++){
     const v=(j-6)*1.21
     cyl(p,d*1.98,.1,v,.088,.14,.41,gilt,8,metal)
     dot(p,d*1.98,.37,v,.087,j%3?ivory:aqua)
    }
   }
  }
  for(const b of stairs(n,i)){
   const q=group(area,b.x-c.x,b.y-c.y,b.z-c.z),solid=group(q),rim=group(q),r=b.r
   const col=b.phase!=null?(b.phase?0xffb73a:aqua):!winter&&i===1?(b.j?0xffb73a:aqua):ivory
   circle(rim,0,.026,0,r,.042,col,true)
   if(winter){
    for(let k=-4;k<=4;k++){
     const x=k*r/4.55
     box(solid,x,-.107,0,.213*r,.216,2*sqrt(r*r-x*x),i===2?ice:k%2?wood:0xaa7756,i===2?false:timber)
    }
    cyl(solid,0,-.28,0,r*.97,.75*r,.19,teal,12)
    for(let d of [-1,1])dot(solid,0,.092,d*r,.081,ivory)
   }else{
    cyl(solid,0,-.17,0,r,.9*r,.34,amethyst,16,stone)
    cyl(solid,0,-.55,0,r*.9,.4,.47,slate,8)
    circle(solid,0,.036,0,r*.8,.032,col,true)
    K.art.panel(solid,2,0,.012,0,r*1.29,r*1.29,0,true)
    if(i===4&&!b.j)for(let j=0;j<32;j++)dot(solid,sin(j*.43),j*.11,cos(j*.43),.052,aqua)
   }
   batch(rim);batch(solid)
   animate.push(s=>{
    if(winter&&i===1){
     const rise=bridgeOn(n,i,s.parts,s.flags)
     if(!rise)q.userData.start=s.clock
     q.userData.lift=rise?Math.min(1,(s.clock-(q.userData.start??-1))*2.75):0
     q.position.y=b.y-c.y-1.8*(1-q.userData.lift)
    }
    q.visible=!(winter&&[1,3,4].includes(i)||!winter&&[2,4].includes(i))||bridgeOn(n,i,s.parts,s.flags)
    solid.visible=b.phase==null||s.phase===b.phase||s.flags[i]
    if(winter&&i===3&&!b.j)q.position.y=stairs(n,i,s.env)[0].y-c.y
   })
  }
  return s=>animate.forEach(f=>f(s))
 }
 return build
}
