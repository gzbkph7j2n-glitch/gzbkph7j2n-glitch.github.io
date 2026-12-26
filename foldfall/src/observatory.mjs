import * as T from './vendor/three.module.min.js'
import {dial,towers,posts,lamps,signs} from './court.mjs'
const {sin,cos,PI,abs,min,max}=Math,tau=PI*2
const ink=0x132041,teal=0x166079,pearl=0xb5cde0,brass=0xb67330,amber=0xffbb58,gold=0xffdf99,snow=0xe7f8ff,blue=0x68f9ff
const pair=[-1,1]
export function observatory(K,root){
 const {group,box,mesh,orb,cyl,glow,beam,batch,texture,lite}=K
 const origin=group(root,dial[0],58,dial[1]);origin.rotation.y=PI/2
 const town=group(origin),jewel=new T.OctahedronGeometry(1),spins=[],shutters=[]
 const bead=(p,x,y,z,r,c=gold)=>mesh(p,jewel,c,x,y,z,r,r*1.34,r,true)
 const band=(p,y,r,h,c,lit=false,n=40)=>cyl(p,0,y,0,r,r,h,c,n,lit)
 function hoop(p,x,y,z,r,w,c,lit=false,flat=false,n=48){
  const q=mesh(p,new T.TorusGeometry(r,w,5,n),c,x,y,z,1,1,1,lit)
  if(flat)q.rotation.x=PI/2
  return q
 }
 function arc(p,x,y,z,r,w,c,lit=false){
  return mesh(p,new T.TorusGeometry(r,w,5,24,PI),c,x,y,z,1,1,1,lit)
 }
 const halo=(p,x,y,z,r,c,o)=>{glow(p,x,y,z,r,c).material.opacity=o}
 // The pavilion's enamel changes from ink blue to turquoise along its curved ribs.
 const roof=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:32,specular:0xffd494})
 roof.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
   outgoingLight+=diffuseColor.rgb*(.42+.75*f)+vec3(.055,.14,.24)*f;
   #include <opaque_fragment>`)
 }
 function cupola(p,r,h,main=false){
  const N=main?24:12
  const cap=group(p,0,h,0)
  for(let i=0;i<N;i++){
   if(main&&(i===0||i===N-1))continue
   const a=i*tau/N
   mesh(cap,new T.SphereGeometry(r,4,12,a-PI/2,tau/N+.003,0,PI/2),i%2?0x206d8c:0x1f5074,0,0,0,1,1,1,roof)
  }
  for(let i=0;i<N;i++){
   if(!i&&main)continue
   const g=group(cap);g.rotation.y=i*tau/N
   const rib=mesh(g,new T.TorusGeometry(r,r*.0104,5,14,PI/2),brass,0,0,0,1,1,1)
   rib.rotation.y=-PI/2
   bead(g,0,.19*r,.993*r,r*.023)
   if(i%2===0)bead(g,0,.62*r,.794*r,r*.023,blue)
  }
  for(const t of [.06,.42,.93])hoop(cap,0,r*t,0,r*Math.sqrt(1-t*t),r*.012,t===.42?brass:gold,t!==.42,true)
  if(!main){
   band(cap,.989*r,r*.27,.18*r,brass)
   band(cap,1.14*r,.146*r,.33*r,amber,true)
   cyl(cap,0,r*1.69,0,.02,r*.27,.95*r,teal,10)
   bead(cap,0,r*2.21,0,.104*r)
  }else{
   for(const d of pair){
    const door=group(cap)
    mesh(door,new T.SphereGeometry(r+.22,6,18,-PI/2+(d<0?-PI/12:0),PI/12,0,PI/2),0x2d8496,0,0,0,1,1,1,roof)
    mesh(door,new T.TorusGeometry(r+.31,.21,5,24,PI/2),amber,0,0,0,1,1,1,true).rotation.y=-PI/2
    batch(door);shutters.push([door,d])
   }
  }
 }
 function windows(p,r,y,h,n){
  for(let j=0;j<n;j++){
   const pane=group(p,0,y,0);pane.rotation.y=j*tau/n
   const w=r*PI/n*.63,c=j%5===3?0x83dbe6:0xffb54f
   box(pane,0,0,r,w*2.46,h+.27,.28,ink)
   box(pane,0,0,r+.17,w*2,h,.13,c,true)
   box(pane,0,-.17*h,r+.255,w*1.8,h*.54,.025,j%5===3?0xd3fdff:0xffdf94,true)
   cyl(pane,0,h/2,r+.22,w,w,.15,c,14,true).rotation.x=PI/2
   arc(pane,0,h/2,r+.34,w,.118,brass)
   for(const d of pair)box(pane,d*w,0,r+.33,.195,h,.19,brass)
   box(pane,0,.13*w,r+.36,.109,h+w*1.46,.15,ink)
   for(const q of [-.24,.29,.5])box(pane,0,q*h,r+.37,2*w,.106,.156,ink)
   bead(pane,0,h*.5+w+.39,r+.17,.17)
  }
 }
 function cornice(p,y,r){
  for(const [dy,dr,h,col] of [[-.81,.22,.45,brass],[-.45,.41,.24,gold],[-.06,.63,.48,ink],[.25,.78,.28,brass],[.57,.85,.47,snow]])band(p,y+dy,r+dr,h,col,col===gold)
 }
 for(const [x,z,r,h] of towers){
  const p=group(town,x,0,z)
  band(p,h/2-1,r,h+2,teal)
  cornice(p,1,r);cornice(p,h*.455,r);cornice(p,h,r)
  const n=lite?10:14
  windows(p,r,h*.245,h*.215,n);windows(p,r,h*.681,h*.23,n)
  if(h<30)cupola(p,r,h+.69)
  else{
   band(p,h+2,r*.77,4.4,ink)
   windows(p,r*.77,h+2,2.28,9)
   cyl(p,0,h+11,0,.02,r*1.06,14.3,teal,12,roof)
   band(p,h+4.26,r*1.16,.48,snow)
   bead(p,0,h+18.7,0,.9,amber)
  }
  halo(origin,x,h*.68,z+r+.9,r*2,amber,.46)
 }
 for(const [x,z,r] of posts){
  const p=group(town,x,0,z)
  const h=abs(x)===8?14:10
  cyl(p,0,h/2-.48,0,.59*r,.876*r,h+1,pearl,10)
  for(const [y,w,u,c] of [[.57,1.08,1.44,ink],[1.48,.97,.23,amber],[1.77,.89,.31,brass],[h-2,.74,.26,brass],[h-1.61,.87,.33,amber],[h-.83,1.03,1.29,ink],[h,1.16,.44,brass]])band(p,y,r*w,u,c,c===amber,12)
  for(const d of pair)box(p,0,h/2,d*.72*r,.3,h-4,.17,teal)
 }
 function arcade(x,z,w,h,yaw=0){
  const p=group(town,x,h,z);p.rotation.y=yaw
  box(p,0,.49,0,w+.16,1.66,3.2,teal)
  box(p,0,1.39,0,w+.16,.33,3.45,brass)
  box(p,0,1.77,0,w+.18,.48,3.62,snow)
  for(const d of pair){
   const q=group(p,0,0,d*1.13)
   for(const [r,thick,c] of [[.5,.696,ink],[.467,.155,amber],[.553,.132,brass]]){
    const a=arc(q,0,-.46*h,d*(c===ink?0:.634),r*w,thick,c,c===amber)
    a.scale.y=.9*h/w
   }
   for(let i=0;i<9;i++)bead(q,(i-4)*w/9,.54,d*.54,.109)
  }
  box(p,0,-.1,1.64,.88,1.87,.71,brass)
  bead(p,0,-.35,2.13,.413,blue)
 }
 for(const d of pair){
  for(let j=0;j<5;j++)arcade(d*36,-18.5+j*9,9,10,PI/2)
  for(let j=0;j<3;j++)arcade(d*(12.5+j*9),-28,9,10)
  for(let j=0;j<3;j++)arcade(d*8,-34-j*12,12,14,PI/2)
 }
 for(const z of [-28,-40,-52,-64])arcade(0,z,16,14)
 for(const d of pair){
  box(town,d*15,6.42,-46,10.8,15.8,31,teal)
  for(let j=0;j<6;j++){
   const pane=group(town,d*9.5,6.5,-33.5-j*5);pane.rotation.y=-d*PI/2
   box(pane,0,0,0,2.8,6,.18,amber,true)
   arc(pane,0,3,0,1.4,.24,brass)
   box(pane,0,0,.14,.15,6.24,.24,ink)
   for(const y of [-1.4,1.9])box(pane,0,y,.17,3,.11,.2,ink)
  }
 }
 // Central drum, split dome, movable telescope and astronomical clock.
 const hall=group(town,0,0,-46)
 band(hall,23,20,17,ink, false,64)
 cornice(hall,15.6,20);cornice(hall,30.3,20)
 windows(hall,20,21.91,8.1,22)
 for(let j=0;j<22;j++){
  const q=group(hall);q.rotation.y=(j+.5)*tau/22
  cyl(q,0,22.7,20,.47,.69,13,pearl,9)
  for(const y of [17.03,28.7])cyl(q,0,y,20,.88,.88,.59,brass,9)
  for(let k=0;k<5;k++)bead(q,(k-2)*1.09,29.09,20.23,.146)
 }
 const mount=group(origin,0,31,-46)
 const dome=group(mount)
 cupola(dome,20,0,true)
 // Keep the shutters movable while packing the stationary shell.
 for(const [door] of shutters)mount.add(door)
 batch(dome)
 const axis=group(mount),scope=group(axis)
 scope.rotation.x=PI/2
 for(const [y,l,r,c] of [[8,25,3.1,ink],[22,12,2.65,teal],[30,7,3,ink],[34,3,3.65,brass],[35.56,.26,3.41,blue],[35.76,.18,2.93,0x34a2ce]]){
  band(scope,y,r,l,c,y>35)
 }
 for(const y of [15,17,19,21,26,27,29,32,34,35.55])band(scope,y,y>31?3.77:3.22,.47,y===29||y===35.55?gold:brass,y===29||y===35.55)
 for(let j=0;j<10;j++){
  const q=group(scope);q.rotation.y=j*tau/10
  cyl(q,0,24.6,3.04,.118,.118,16,amber,6,true)
 }
 batch(scope);halo(scope,0,36.6,0,14,blue,.74)
 const face=group(origin,0,22.79,-24.55),clock=group(face)
 cyl(clock,0,0,0,7.38,7.38,1.12,ink,56).rotation.x=PI/2
 for(const r of [7.3,6.75,5.18,4.73,3.13])hoop(clock,0,0,.63,r,r===7.3?.27:.11,r===7.3?brass:amber,true)
 for(let j=0;j<60;j++){
  const q=group(clock);q.rotation.z=j*tau/60
  box(q,0,6.01,.71,j%5?.094:.32,j%5?.59:1.25,.148,gold,true)
  if(j%5===0)mesh(q,jewel,blue,0,3.94,.69,.41,.64,.23,true)
 }
 orb(clock,0,0,.77,1.73,1.73,.65,amber,true)
 batch(clock)
 for(const d of pair){
  const hand=group(face)
  mesh(hand,jewel,gold,0,2,1.43,.324,d===1?3.31:2.08,.27,true)
  batch(hand);spins.push([hand,d===1?-.107:-.009,d*1.1])
 }
 halo(face,0,0,2,13,amber,.47)
 // Pendant planetarium inside the vault and moving planets over the two wings.
 for(const [x,h,z,r] of [[0,10,-46,3.21],[-27,13,-6,6.3],[27,13,-6,5.45]]){
  const orbit=group(origin,x,h,z)
  orb(orbit,0,0,0,r*.38,r*.38,r*.38,x>0?blue:amber,true)
  for(let j=0;j<3;j++){
   const p=group(orbit);p.rotation.set(j*.84,.68+j*.89,.34*j)
   hoop(p,0,0,0,r*(1-j*.16),.122,gold,true)
   orb(p,0,r*(1-j*.16),0,.83,.83,.83,[blue,0xff8da2,gold][j],true)
  }
  batch(orbit);spins.push([orbit,.137,x]);halo(origin,x,h,z,r*3,x>0?blue:amber,.64)
 }
 for(const [x,z] of lamps){
  const l=group(town,x,0,z)
  for(const [y,r,h,c] of [[.48,1.02,1.2,ink],[1.2,.88,.24,brass],[2.41,.48,2.28,teal],[3.5,.86,.34,gold],[4.42,.59,1.62,amber],[5.24,.94,.22,ink]])band(l,y,r,h,c,c===amber||c===gold,8)
  for(const d of pair)for(const t of pair)box(l,d*.45,4.49,t*.45,.1,1.68,.1,brass)
  cyl(l,0,5.79,0,.07,1.04,1.1,snow,8)
  bead(l,0,6.43,0,.19)
  halo(origin,x,4.58,z,8,amber,.78)
 }
 batch(town)
 // Transparent dial engraving preserves the actual ice and reflections below.
 const size=lite?1024:2048
 const engraving=texture(size,size,g=>{
  g.translate(size/2,size/2);g.scale(size/70,size/70)
  const ring=(r,w,c)=>{g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
  for(const r of [4.9,5.5,6.45,10.8,11,21.92,23,26,26.51,30.85,31.2]){
   ring(r,r===23?.23:.091,r<22?'#ffdf91':'#fff2c8ba')
  }
  g.fillStyle='#0a1c48a8';ring(24.5,2.85,'#091b42bd')
  for(let i=0;i<180;i++){
   g.fillStyle=i%5?'#ffd690':'#fff8d9'
   g.fillRect(-.049,30.8,.098,i%5?-1.18:-2.43)
   if(i%15===0){
    g.save();g.rotate(PI);g.textAlign='center';g.font='bold 1.95px serif'
    g.fillText(['XII','XI','X','IX','VIII','VII','VI','V','IV','III','II','I'][i/15],0,-23.81)
    g.restore()
   }
   g.rotate(tau/180)
  }
  for(let j=0;j<16;j++){
   g.fillStyle=j%2?'#fafffcaa':'#ffcc63'
   g.beginPath();g.moveTo(-.83,1.45);g.lineTo(0,j%2?4.63:9.7);g.lineTo(.83,1.45);g.fill()
   g.rotate(PI/8)
  }
 })
 const disc=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshBasicMaterial({map:engraving,transparent:true,depthWrite:false}))
 disc.rotation.x=-PI/2;disc.position.y=.089;origin.add(disc)
 const stars=signs.map(([x,z,name,path],j)=>{
  const seal=group(origin,x,0,z),sky=group(origin,j===0?0:j===1?-53:53,j===0?68:44,-48)
  for(const r of [2.96,3.42])hoop(seal,0,.145,0,r,.077,blue,true,true)
  for(let k=0;k<8;k++){
   const arm=group(seal);arm.rotation.y=k*PI/4
   mesh(arm,jewel,blue,0,.179,1,.35,.094,k%2?.6:1.62,true)
  }
  bead(seal,0,1.02,0,.62,blue)
  const connect=(p,a,b)=>{
   const A=new T.Vector3(...a),B=new T.Vector3(...b)
   const edge=cyl(p,...A.clone().lerp(B,.5).toArray(),.103,.103,A.distanceTo(B),gold,5,true)
   edge.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize())
  }
  for(let i=0;i<path.length;i++){
   const [u,v]=path[i];bead(sky,u,v,0,.44)
   if(i)connect(sky,[...path[i-1],0],[u,v,0])
  }
  batch(seal);batch(sky)
  seal.children[0].material=seal.children[0].material.clone()
  sky.scale.setScalar(2.34)
  return {seal,sky}
 })
 const rain=[]
 for(let j=0;j<22;j++){
  const q=group(origin)
  for(let i=0;i<16;i++)bead(q,i*.58,i*.54,0,.305-i*.018,j%2?gold:blue)
  batch(q);rain.push(q)
 }
 return s=>{
  const t=s.env,lit=s.signs.size
  mount.rotation.y=.94+.22*sin(.16*t)
  axis.rotation.x=-.42-.19*sin(.28*t)-.18*lit/3
  for(const [door,d] of shutters)door.position.x=d*(2.41+lit*.71+.29*sin(t*.32))
  for(const [q,v,a] of spins)q.rotation.z=a+t*v
  stars.forEach(({seal,sky},j)=>{
   sky.visible=s.signs.has(j)
   sky.position.y=(j===0?68:44)+1.22*sin(t*.7+j)
   seal.rotation.y=.29*t
   seal.children[0].material.color.set(sky.visible?0xffb236:0xffffff)
   seal.scale.y=1+.26*sin(t*2)+.62*Math.exp(-3*(s.env-s.flashAt))
  })
  rain.forEach((p,j)=>{
   p.visible=s.starsUntil>t
   const a=(t*.37+j*.137)%1
   p.position.set(83*sin(j*21)-43*a,97-65*a,-34+39*cos(j*7))
  })
 }
}
