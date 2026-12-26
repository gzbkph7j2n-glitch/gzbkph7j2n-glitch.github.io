import * as T from './vendor/three.module.min.js'
const {PI,cos,sin}=Math
// Moon garden: shared flowering sprigs on a forked tree, hanging votives and petals.
export function orchard(K,area,p,animate){
 const {group,beam,mesh,cyl,orb,batch,glow,texture,lite}=K
 let seed=371
 const u=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sprig=texture(384,384,g=>{
  g.translate(192,192)
  for(let i=0;i<16;i++){
   const a=PI*2*i/16,r=80+u()*84,x=cos(a)*r,y=sin(a)*r*.78
   g.strokeStyle='#754268';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(x*.44+10,y*.42-18,x,y);g.stroke()
   for(let j=0;j<26;j++){
    const f=.29+u()*.76,X=x*f+u()*38-19,Y=y*f+u()*41-21
    g.save();g.translate(X,Y);g.rotate(u()*6.28)
    g.fillStyle=['#753569','#b45081','#e786aa','#ffadb7','#ffdbd3'][Math.min(4,Math.floor(f*2.45+u()*2.6-.5*Y/175))]
    const w=2.2+u()*4.4
    for(let k=0;k<5;k++){
     g.rotate(1.25664);g.beginPath();g.ellipse(0,w,w*.7,w*1.22,0,0,6.3);g.fill()
    }
    g.fillStyle='#ffe7a4';g.fillRect(-1.4,-1.4,2.8,2.8);g.restore()
   }
  }
 })
 const leaf=new T.MeshBasicMaterial({map:sprig,alphaTest:.48,side:T.DoubleSide,vertexColors:true})
 const card=new T.PlaneGeometry()
 for(let d of [-1,1])for(let [x,h] of [[-4.7,1.03],[3.2,1.31]]){
  const z=d*(x<0?8.38:8.09),q=group(area,x,.05,z)
  q.scale.setScalar(h)
  const trunk=[.18,1.68,.12*d]
  beam(q,[0,-.4,0],trunk,.155,0x372043)
  for(let k=0;k<8;k++){
   const a=k*2.4,b=[cos(a)*.66,2.38+.25*sin(k),sin(a)*.55],tip=[cos(a)*(1.23+u()),2.7+u()*1.68,sin(a)*1.59]
   beam(q,trunk,b,.087,0x59304c);beam(q,b,tip,.052,0x754159)
   for(let j=0;j<(lite?3:6);j++){
    const v=1.54+.6*u(),t=mesh(q,card,j%3?0xffe4f2:0xe6b4fc,tip[0]+u()-.5,tip[1]+u()*.92-.41,tip[2]+u()-.5,v,v*.92,1,leaf)
    t.rotation.set(u()*1.9-.64,j*1.15+a,u()-.5)
   }
   if(k%2===0){
    const [x,y,z]=tip,H=y-1.04-u()*.66
    beam(q,tip,[x,H,z],.012,0xedbc85)
    orb(q,x,H,z,.08,.154,.08,0xffdc8c,true)
    cyl(q,x,H+.13,z,.034,.094,.08,0xb77932,7)
   }
  }
  batch(q)
  glow(q,0,2.35,0,3.14,0xffac72).material.opacity=.5
  animate.push(s=>{
   const ax=K.camera.position.x-s.x,az=K.camera.position.z-s.z
   const t=Math.max(0,Math.min(1,((x-s.x)*ax+(z-s.z)*az)/(ax*ax+az*az||1)))
   q.visible=!t||Math.hypot(x-s.x-ax*t,z-s.z-az*t)>2.45*h
  })
 }
 const geo=new T.BufferGeometry(),count=lite?82:225,v=new Float32Array(count*3),basis=[]
 for(let i=0;i<count;i++)basis.push([u()*18-8,u()*11,(i%2?1:-1)*(2+u()*7)])
 geo.setAttribute('position',new T.BufferAttribute(v,3))
 const petals=new T.Points(geo,new T.PointsMaterial({color:0xffc7ce,size:.055,transparent:true,opacity:.91,depthWrite:false}))
 petals.frustumCulled=false;area.add(petals)
 animate.push(s=>{
  for(let j=0;j<count;j++){
   const [x,y,z]=basis[j],t=s.env*.65
   v[3*j]=x+.95*cos(t+y);v[3*j+1]=11-((t+y)%11+11)%11;v[3*j+2]=z+sin(t+x)
  }
  geo.attributes.position.needsUpdate=true
 })
}
export function moongate(K,portal,orbit,F,animate){
 const {group,box,cyl,orb,beam,batch,glow,mesh,metal}=K
 const {ring,dot}=F
 const gold=0xf3b56a,lamp=0xffedaf,Z=-11.56,Y=5.65
 // Fluted moon arch and hanging chains. Keep the sky visible in its center.
 for(const d of [-1,1]){
  for(let i=0;i<3;i++){
   const x=d*(4.89+i*.32)
   cyl(portal,x,1.7,Z,.11,.18,8,i===1?0x246579:gold,10,metal)
   for(let y of [1,4.75,5.22,5.6])cyl(portal,x,y,Z,.21,.21,.13,gold,10,metal)
  }
  for(let j=0;j<4;j++){
   const a=.19+j*.27,x=d*5.07*cos(a),y=Y+5.07*sin(a),l=.58+1.72*(1-j/7)+.55*cos(j*3)
   beam(portal,[x,y,Z],[x,y-l,Z],.012,gold)
   dot(portal,x,y-l,Z,.068,lamp)
   for(const k of [-1,1])cyl(portal,x,y-l+.14*k,Z,k>0?.005:.098,k>0?.098:.005,.29,lamp,5,true)
   if(j%2===0)glow(orbit,x,y-l,Z,1.39,0xffb568).material.opacity=.78
  }
 }
 for(let j=0;j<27;j++){
  const a=PI*j/26
  dot(portal,5.53*cos(a),Y+5.53*sin(a),Z,j%4?.032:.082,lamp)
 }
 // Thin warm crescent with a polished bevel and a star suspended in the hollow.
 const cres=new T.Shape()
 cres.moveTo(.94,1.65);cres.bezierCurveTo(-2.72,2.62,-2.75,-2.53,.77,-1.79)
 cres.bezierCurveTo(-1.71,-1.37,-1.52,1.12,.94,1.65)
 const q=group(orbit,0,8.47,Z+.15)
 mesh(q,new T.ExtrudeGeometry(cres,{depth:.13,bevelThickness:.04,bevelSize:.052,bevelSegments:2,curveSegments:28}),0xffe4a1,0,0,0,.84,.84,.84,true)
 ring(q,0,0,0,1.91,.023,gold,metal)
 for(let k=0;k<8;k++){
  const a=k*PI/4
  box(q,.37+.22*cos(a),.22*sin(a),.19,k%2?.35:.8,.052,.06,lamp,true).rotation.z=a
 }
 batch(q)
 glow(q,.37,0,.23,3.35,0xffcd7b)
 animate.push(s=>{q.visible=!s.flags[0];q.position.y=8.47+.146*sin(s.env*.68);q.rotation.z=-.34+.056*sin(s.env*.49)})
}
