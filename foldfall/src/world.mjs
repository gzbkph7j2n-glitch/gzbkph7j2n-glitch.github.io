import {tunnel,canopy,step as alpineEase} from './range.mjs'
import {alpine} from './alpine.mjs'
import {height as snowHeight,bend,bridgeX} from './powder.mjs'
import {azimuth} from './look.mjs'
import {inSurf} from './swell.mjs'
import {skiView} from './ski-camera.mjs'
import {realm} from './realms.mjs'
import * as T from './vendor/three.module.min.js'
import {automatic,profiles,key,readProfile,ratioFor,pack,release} from './budget.mjs'
import {GLTFLoader} from './vendor/GLTFLoader.js'
import {islands,goals,lights,clamp,gap,high,ridges,swings,rails,bridges,curve} from './valley.mjs'
const abs=Math.abs
const {sin,cos,PI}=Math,tau=2*PI,V=T.Vector3
let seed=32140
function rand(a=0,b=1){return a+(b-a)*(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
function pick(a){return a[Math.floor(rand()*a.length)]}
const ivory=0xf3dfae,bark=0x845b49,stone=0xafa785,green=0x254c40,roof=0x205a59,gold=0xe2a749
function texture(w,h,paint){
 let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}
export async function build(canvas,progress=()=>{}){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(),ortho=new T.OrthographicCamera()
 let aspect=1

 const phone=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
 const fallback=automatic()
 // Keep mobile HD sharp. Reserve depth blur and the full glow pass for Fine on phones.
 const postEnabled=()=>q.post&&(!phone||idx!==2)
 const shadowSize=()=>phone&&idx===2?768:q.shadow
 let pref=readProfile(),idx=pref<0?fallback:pref,q=profiles[idx],lite=q.lite
 function art(name,small){
  const loader=new T.TextureLoader(),full='./assets/'+name+'.png'
  return small?loader.loadAsync('./assets/lite/'+name+'.webp').catch(()=>loader.loadAsync(full)):loader.loadAsync(full)
 }
 const [atlas,glb]=await Promise.all([art('surfaces',lite),new GLTFLoader().loadAsync('./assets/lumi.glb')])
 let bg=null
 renderer.shadowMap.enabled=!!q.shadow;renderer.shadowMap.type=T.PCFShadowMap
 function fitSky(){
  if(!bg)return
  bg.repeat.set(Math.min(1,aspect*.425),Math.min(.85,1.98/aspect))
 }
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  aspect=w/h
  const ratio=ratioFor(w,h,window.devicePixelRatio||1,idx,phone)
  if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setDrawingBufferSize(w,h,ratio)
  fitSky()
 }
 resize()
 scene.fog=new T.FogExp2(0xffdeb4,.032)
 const sun=new T.DirectionalLight(0xffeac2,2.6);scene.add(sun,sun.target)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(shadowSize()||1)
 Object.assign(sun.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:53})
 sun.shadow.bias=-.00028;sun.shadow.normalBias=.018;sun.shadow.camera.updateProjectionMatrix()
 const hemi=new T.HemisphereLight(0xfffaff,0x97a3c9,1.43);scene.add(hemi)
 const rim=new T.DirectionalLight(0xffdb86,1.32);rim.position.set(6,3,1);scene.add(rim)
 const lantern=new T.PointLight(0xff9224,1.24,2.26);scene.add(lantern)
 function tile(i,r=1,v=r,im=atlas.image){
  const w=im.width*.5,h=im.height*.5
  let tex=texture(Math.round(w)-8,Math.round(h)-8,(g,W,H)=>g.drawImage(im,(i%2)*w+4,(i>>1)*h+4,W,H,0,0,W,H))
  tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.repeat.set(r,v);tex.anisotropy=Math.min(lite?2:8,renderer.capabilities.getMaxAnisotropy());return tex
 }
 const rockTex=tile(2),woodTex=tile(1,1,.48),wool=tile(3,4,2),grassTex=tile(0,.38)
 atlas.dispose();atlas.image=null
 let tilesLite=lite,requestId=0
 // Swap shared surface images in place so existing materials and the avatar see the change.
 async function refreshTiles(small){
  const ticket=++requestId
  if(small===tilesLite)return
  let next
  try{
   next=await art('surfaces',small)
   if(ticket!==requestId)return
   const shared=[grassTex,woodTex,rockTex,wool]
   for(let i=0;i<shared.length;i++){
    const current=shared[i],replacement=tile(i,1,1,next.image)
    current.dispose()
    current.image=replacement.image;current.anisotropy=replacement.anisotropy
    current.needsUpdate=true
   }
   tilesLite=small
  }catch{/* Keep the working atlas on a failed fetch. */}
  finally{next?.dispose()}
 }
 const relief=(map,bumpScale,roughness=.83)=>new T.MeshStandardMaterial({vertexColors:true,map,bumpMap:map,bumpScale,roughness,side:T.DoubleSide})
 const surface=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const slate=relief(rockTex,.047),timber=relief(woodTex,.021),moss=relief(grassTex,.032),metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.33,metalness:.35})
 // Analytic warm window and blue sky reflections for brass, without a cube map.
 const frostMetal={value:0}
 metal.onBeforeCompile=shader=>{
  shader.uniforms.frostMetal=frostMetal
  shader.fragmentShader='uniform float frostMetal;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=reflect(-normalize(vViewPosition),normalize(normal));
    float strip=pow(max(0.,1.-abs(ray.y-.28)),9.);
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=frostMetal*(diffuseColor.rgb*(.12+.76*strip)+edge*vec3(.24,.28,.37));
    #include <opaque_fragment>
  `)
 }
 const bright=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const halo=texture(96,96,(g,w)=>{let s=g.createRadialGradient(48,48,1,48,48,47);s.addColorStop(0,'#fffce8');s.addColorStop(.19,'#ffc45296');s.addColorStop(.52,'#fbce682e');s.addColorStop(1,'#ffb33100');g.fillStyle=s;g.fillRect(0,0,w,w)})
 const shadowMap=texture(64,64,g=>{let a=g.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#112d26cf');a.addColorStop(1,'#12272200');g.fillStyle=a;g.fillRect(0,0,64,64)})
 function group(parent,x=0,y=0,z=0){let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
 function glow(parent,x,y,z,r,col=0xffdf84){
  let s=new T.Sprite(new T.SpriteMaterial({map:halo,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));s.position.set(x,y,z);s.scale.setScalar(r);parent.add(s);return s
 }
 function shadow(p,x,y,z,sx,sz){
  let m=new T.Mesh(new T.PlaneGeometry(sx,sz),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,y,z);p.add(m);return m
 }

 const boxG=new T.BoxGeometry(),rockG=new T.IcosahedronGeometry(1,0),orbG=new T.SphereGeometry(1,12,8),tinyOrb=new T.SphereGeometry(1,7,5),tinyRock=new T.OctahedronGeometry(1),budG=new T.IcosahedronGeometry(1,0)
 const materials=new Map([[bark,timber],[stone,slate],[gold,metal]])
 function mesh(p,geo,c,x,y,z,w,h,d,lit=false){
  let m=new T.Mesh(geo,lit===true?bright:lit||materials.get(c)||surface);m.userData.col=c;m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m
 }
 const box=(p,x,y,z,w,h,d,c,lit)=>mesh(p,boxG,c,x,y,z,w,h,d,lit)
 const rock=(p,x,y,z,w,h,d,c,lit)=>mesh(p,lite&&Math.max(w,h,d)<.78?tinyRock:rockG,c,x,y,z,w,h,d,lit)
 const orb=(p,x,y,z,w,h,d,c,lit)=>mesh(p,lite?tinyOrb:orbG,c,x,y,z,w,h,d,lit)
 const cyl=(p,x,y,z,a,b,h,c,n=18,lit)=>mesh(p,new T.CylinderGeometry(a,b,1,lite&&n>9?Math.max(9,Math.ceil(n*.65)):n),c,x,y,z,1,h,1,lit)
 function beam(p,a,b,r,c){const A=new V(...a),B=new V(...b),m=cyl(p,...A.clone().lerp(B,.5).toArray(),r,r,A.distanceTo(B),c,6);m.quaternion.setFromUnitVectors(new V(0,1,0),B.sub(A).normalize());return m}

 const batch=root=>pack(root,{timber,bright,rand})
 const core=new Set([timber,slate,surface,metal,bright,moss,rockTex,woodTex,wool,grassTex,halo,shadowMap,boxG,rockG,orbG,budG,tinyRock,tinyOrb])
 function makeForest(scene){
 const mainOnly=[],mills=[],falls=[],tokens=[],sigils=[],blossoms=[],tiles=[],guides=[],hiders=[],lanterns=[]
 function windows(p,x,y,z,w,h){
  box(p,x,y,z,w+.095,h+.09,.09,bark)
  box(p,x,y,z+.055,w,h,.04,0xffdb79,true)
  box(p,x,y,z+.085,.04,h,.04,bark);box(p,x,y,z+.08,w,.04,.04,bark)
  box(p,x,y-h*.55,z+.1,w*1.34,.08,.18,bark)
 }
 function house(p,x,z,s){
  let q=group(p,x,0,z);q.scale.setScalar(s);q.rotation.y=z>0?-2.1:-1.05
  box(q,0,.77,0,2.6,1.6,1.9,0xffe7bc,slate)
  for(let i=0;i<10;i++)box(q,0,1.64+i*.093,0,2.56-i*.25,.1,1.86,0xffe7bc,slate)
  for(let a of [-1,1]){
    box(q,.75*a,2.06,0,1.96,.19,2.26,roof).rotation.z=-a*.674
    for(let k=0;k<6;k++)box(q,a*(.17+k*.265),2.63-k*.207,0,.33,.07,2.3,pick([0x389184,0x4b907d,0x32807e])).rotation.z=-a*.635
    box(q,a*1.24,.8,.97,.11,1.65,.11,bark)
    windows(q,.81*a,.9,1,.42,.61)
    for(let i=0;i<5;i++)box(q,.81*a+.104*(i-2),.37,1.073,.092,.25,.14,bark)
    for(let j=0;j<13;j++)rock(q,.81*a+rand(-.26,.26),rand(.45,.59),1.16,.065,.062,.087,j%4?green:ivory)
    for(let k=0;k<4;k++)box(q,a*1.25,.18+k*.19,1,.23,.152,.14,stone)
    beam(q,[a*.06,2.51,1.05],[a*.97,1.6,1.05],.046,bark)
    for(let j=0;j<22;j++)rock(q,a*(1.21+rand(-.17,.16)),rand(.12,1.33),1.11,.067,.116,.062,pick([green,0x638048,0x77883c]))
  }
  box(q,0,.54,1,.6,1.16,.09,bark);orb(q,.18,.55,1.06,.045,.045,.045,gold)
  box(q,0,1.6,1,2.6,.12,.1,bark);windows(q,0,1.98,1,.32,.35)
  box(q,.8,2.43,-.39,.35,1.08,.35,stone);box(q,.8,2.98,-.39,.48,.14,.48,bark)
 }
 function tower(p,dyn,x,z,lighthouse=false){
  let t=group(p,x,0,z),h=lighthouse?5.9:4.1
  cyl(t,0,h/2,0,.78,1.12,h,0xffefd5,32,slate)
  for(let y of [.18,h*.77,h])cyl(t,0,y,0,1.19-.33*y/h,1.19-.33*y/h,.14,green,18)
  for(let j=0;j<88;j++){
   let a=rand(0,6.28),y=rand(.2,h),r=1.13-y/h*.34
   box(t,sin(a)*r,y,cos(a)*r,rand(.125,.29),.087,.02,pick([0xcab68c,0xe1d1a8,0xcba978])).rotation.y=a
  }
  for(let k=0;k<3;k++)windows(t,0,.73+k*1.19,1.08-k*.094,.3,.52)
  if(lighthouse){
   cyl(t,0,h,0,1.18,1.18,.2,bark,20);cyl(t,0,h+.61,0,.72,.72,1.19,0xffdf93,16,true)
   for(let j=0;j<10;j++)cyl(t,.76*sin(tau*j/10),h+.57,.76*cos(tau*j/10),.052,.055,1.22,green)
   h+=1.2
  }else{
   const rotor=group(dyn,x,h-.47,z+1.26)
   for(let j=0;j<4;j++){
    let arm=group(rotor);arm.rotation.z=j*PI/2
    box(arm,0,1.33,0,.084,2.75,.082,bark)
    box(arm,-.26,1.73,.004,.48,1.77,.036,0xffecc1)
    box(arm,-.49,1.73,.017,.032,1.8,.038,bark)
    for(let k=0;k<7;k++)box(arm,-.245,.86+k*.29,.046,.53,.026,.03,bark)
   }
   orb(rotor,0,0,.04,.23,.23,.2,gold);batch(rotor);mills.push(rotor)
   cyl(t,0,h-.47,.97,.1,.1,.74,bark).rotation.x=PI/2
  }
  cyl(t,0,h+.55,0,.07,1.07,1.19,roof,36);cyl(t,0,h+1.12,0,.026,.047,.73,gold)
  orb(t,0,h+1.48,0,.105,.105,.105,gold)
 }
 function vine(p,points,r,col,mat){
  const curve=new T.CatmullRomCurve3(points.map(pt=>new V(...pt)))
  mesh(p,new T.TubeGeometry(curve,lite?Math.max(4,points.length):Math.max(8,points.length*3),r,lite?4:7,false),col,0,0,0,1,1,1,mat);return curve
 }
 const ring=(p,x,y,z,r,w,col,lit=false,arc=tau)=>mesh(p,new T.TorusGeometry(r,w,lite?5:8,lite?26:48,arc),col,x,y,z,1,1,1,lit)
 function arch(p,x,z){
  const q=group(p,x,0,z);q.rotation.y=-PI/2
  for(let d of [-1,1]){
   for(let j=0;j<7;j++)box(q,d*1.65,.18+j*.346,0,.47,.344,.75,0xffefce,slate)
   for(let y of [.08,.26,2.32,2.49])box(q,d*1.65,y,0,.69,.139,.94,y===2.32?gold:stone)
   for(let v of [.3,.45])cyl(q,d*1.65,1.32,v,.087,.101,2.32,gold)
   for(let j=0;j<19;j++)orb(q,d*1.63,.35+j*.106,.534,.025,.036,.024,0xffedb1,true)
  }
  for(let j=0;j<19;j++){
    let a=(j+.5)*PI/19
    box(q,1.65*cos(a),2.5+1.65*sin(a),0,j===9?.9:.57,.277,.86,j===9?gold:0xffeed9,slate).rotation.z=a
  }
  for(let r of [1.39,1.67,1.9])ring(q,0,2.5,.45,r,.043,r===1.39?0xffe595:gold,r===1.39,PI)
  for(let j=0;j<60;j++){
    let a=(j+.5)*PI/60
    box(q,1.8*cos(a),2.5+1.8*sin(a),.46,j%5?.062:.155,.031,.05,0xffefae,true).rotation.z=a
  }
  for(let j=0;j<37;j++){
    let a=rand(.48,PI),u=1.92*cos(a),v=2.53+1.89*sin(a)
    rock(q,u,v,rand(-.3,.35),.215,rand(.12,.28),.32,pick([0x718c30,0x365329,0xbcc458]))
    if(j%3===0)for(let k=0;k<rand(3,11);k++)mesh(q,budG,0x81ad43,u+.11*sin(k*2.37),v-k*.109,.56,.09,.148,.034).rotation.z=.63*sin(k*3.42)
  }
 }
  const petalMap=texture(256,256,(g,w,h)=>{
  const base=g.createLinearGradient(0,h,0,0)
  base.addColorStop(0,'#c85f24');base.addColorStop(.54,'#ffe7bc');base.addColorStop(.93,'#fffbee');base.addColorStop(1,'#ffcfa3');g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let j=0;j<265;j++){
   let x=rand(0,w);g.strokeStyle=pick(['#ad331825','#f5712438','#ffffff4e','#ffda6640'])
   g.beginPath();g.moveTo(128+(x-128)*.64,h);g.quadraticCurveTo(x,165,x+rand(-8,8),rand(-12,111));g.lineWidth=rand(.35,1.75);g.stroke()
  }
 })
 const foliageMap=texture(256,256,(g,w,h)=>{
  const base=g.createLinearGradient(0,h,0,0)
  base.addColorStop(0,'#737352');base.addColorStop(.5,'#c9da89');base.addColorStop(1,'#fff770');g.fillStyle=base;g.fillRect(0,0,w,h)
  g.strokeStyle='#fff6c083';g.lineWidth=5;g.beginPath();g.moveTo(128,255);g.lineTo(128,0);g.stroke()
  for(let j=0;j<29;j++)for(let d of [-1,1]){
   g.beginPath();g.moveTo(128,j*10);g.quadraticCurveTo(128+55*d,j*10-14,128+133*d,j*10-92)
   g.strokeStyle='#edff9761';g.lineWidth=1;g.stroke()
  }
 })
 const petal=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:petalMap,emissive:0x3f1809}),leaf=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:foliageMap})
 const breeze={value:0}
 // Displace the outer edge of each leaf, keeping the stem attachment still.
 for(const m of [petal,leaf]){
  m.onBeforeCompile=shader=>{
   shader.uniforms.breeze=breeze
   shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float wind=breeze*1.63+position.x*1.7+position.z*1.34;
    transformed.x+=sin(wind)*uv.y*position.y*.013;
    transformed.y+=sin(1.31*wind)*uv.y*.017;
   `)
  }
 }
 const stipple=texture(512,512,(g,w,h)=>{
  let m=g.createLinearGradient(0,h,0,0)
  m.addColorStop(0,'#b16849');m.addColorStop(.44,'#ffd59c');m.addColorStop(1,'#ffebe2');g.fillStyle=m;g.fillRect(0,0,w,h)
  for(let k=0;k<20000;k++){
   g.fillStyle=pick(['#9c170728','#fffce334','#e643161c'])
   g.fillRect(rand(0,w),rand(0,h),rand(.4,3.1),rand(.5,4.9))
  }
 })
 const skin=relief(stipple,.006,.5)
 function lamina(len,bend,leafy){
  const pos=[],uv=[],idx=[]
  const seg=lite?4:7
  for(let j=0;j<=seg;j++)for(let k=-1;k<=1;k++){
    let u=j/seg,r=Math.pow(Math.max(.001,sin(u*PI)),leafy?.87:.52)*(.84+u*.36)
    pos.push(len*u,len*(u*u*bend+sin(u*PI)*.19+.081*Math.abs(k)*r+.04*sin(u*12)*k),k*r*len*(leafy?.26:.178))
    uv.push((k+1)*.5,u)
    let a=j*3+k+1;if(k<1&&j<seg)idx.push(a,a+1,a+3,a+1,a+4,a+3)
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();return geo
 }
 const petals=[lamina(.28,.25),lamina(.29,-.07),lamina(.26,.38)],leaves=lamina(.48,.065,true)
 const pinks=[[0xff6539,0xffbc28,0xfff4ca,0xec579a],[0xffb129,0xff6a0a,0xf65231,0xffec95],[0x8560ff,0x5274ff,0xe87dff,0xffc8ef],[0x68e9da,0x4f94fb,0xcbdaff,0xc475e6],[0xff4937,0xffbe58,0xff82a2,0xffefd7]]
 function plant(p,x,z,h,c,flower=true){
  let q=group(p,x,0,z);q.scale.setScalar(h);q.rotation.y=rand(-.95,.95)
  let stem=vine(q,[[0,0,0],[.035,.5,0],[-.08,.86,0],[0,1,0]],.019,0x45712f)
  for(let j=0;j<4;j++){
   const a=j*2.4,b=stem.getPoint(.2+j*.146)
   mesh(q,leaves,j%2?0x89ba39:0x4e973b,b.x,b.y,0,1,1,1,leaf).rotation.set(0,-a,.44)
  }
  if(!flower)return
  const head=group(q,0,1,0);head.rotation.z=rand(.2,1.19);head.rotation.x=rand(-.4,.4)
  for(let j=0;j<(lite?9:14);j++){
   const a=j*tau/(lite?9:14),r=.041
   mesh(head,pick(petals),c,cos(a)*r,rand(-.01,.022),sin(a)*r,rand(.77,1.13),1,1.13,petal).rotation.set(rand(-.12,.12),-a,rand(-.13,.12))
  }
  orb(head,0xe79816,0,.048,0,.086,.065,.086)
  if(h>1)for(let j=0;j<(lite?10:23);j++){
   const a=j*2.4,r=.018*Math.sqrt(j)
   mesh(head,budG,0xffdf5b,cos(a)*r,.116-r*.34,sin(a)*r,.015,.021,.015)
  }
 }
 const capGeo=new T.LatheGeometry([[0,-.04],[.31,-.031],[.52,-.016],[.549,.02],[.514,.08],[.43,.216],[.31,.308],[.163,.361],[0,.374]].map(v=>new T.Vector2(...v)),28)
 function mushroom(p,x,z,s,col){
  let q=group(p,x,0,z);q.scale.setScalar(s)
  cyl(q,0,.325,0,.099,.173,.691,0xffe2b0,14,slate)
  orb(q,0,.558,0,.22,.059,.22,0xffdb97)
  let top=group(q,0,.64,0);top.rotation.z=rand(-.19,.19)
  mesh(top,capGeo,col,0,0,0,1,1,1,skin)
  orb(top,0,0,0,.54,.087,.54,0xffcd8b)
  for(let j=0;j<(lite?9:24);j++){
    let a=j*2.4,r=Math.sqrt(j/(lite?9:24))*.48,y=.374*Math.sqrt(1-(r/.531)**2),b=rand(.008,.034)
    mesh(top,budG,0xffe9b7,cos(a)*r,y,sin(a)*r,b,.011,b).rotation.set(0,-a,-r*1.73)
  }
  return q
 }
 function meadow(p,idx){
  const positions=[],colors=[],uv=[],indices=[]
  const blades=(x,z,h,w,a,col,l)=>{
    const n=positions.length/3,c=new T.Color(col),dx=w*cos(a),dz=w*sin(a)
    for(let j=0;j<=l;j++){
     const k=j/l,r=(1-.996*k)*(l>1?.26+1.58*Math.sin(k*2.35):1),bend=h*k*k*.64
     for(let side of [-1,1]){
      positions.push(x+side*dx*r+sin(a)*bend,h*k*(1.18-k*.26)-.018,z+side*dz*r-cos(a)*bend)
      const f=(.24+k*.88)*(side<0?.87:1.1)
      colors.push(c.r*f,c.g*f,c.b*f);uv.push((side+1)/2,k)
     }
     let b=n+j*2
     if(j<l)indices.push(b,b+1,b+2,b+2,b+1,b+3)
    }
  }
  for(let j=0;j<(lite?475:1200);j++){
   let x=rand(-9.95,9.95),z=rand(-5,5)
   if(gap(idx,x)||Math.abs(x)+.76*Math.max(0,Math.abs(z)-1.45)>10.25||Math.abs(z)<1.14)continue
   let size=rand(.09,.38)*Math.min(1,(Math.abs(z)-.88)*.77)
   for(let k=0;k<6;k++)blades(x+rand(-.14,.14),z+rand(-.14,.14),size*rand(.55,1.56),rand(.012,.046),rand(0,tau),pick([0x96bf32,0x97b441,0x558b1b,0x3a922f,0xb3ca3c]),1)
  }
  for(let j=0;j<(lite?20:49);j++){
   let x=rand(-8.2,8.2),z=pick([-1,1])*rand(2,4.89)
   if(gap(idx,x))continue
   for(let k=0;k<9;k++)blades(x,z,rand(.25,1.33)*(Math.abs(z)-1)*.46,rand(.055,.225),k*2.4,pick([0x207247,0x368629,0x68ae37,0x648b24,0x9cb541]),6)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
  let field=new T.Mesh(g,surface);field.receiveShadow=true;p.add(field)
 }
 function land(p,idx){
  for(const [l,r] of idx===3?[[-10.43,-2.54],[2.54,10.43]]:[[-10.43,10.43]]){
   const a=l<-9?2.7:0,b=r>9?2.7:0
   const pts=[[l,-1.57],[l+a,-5.14],[r-b,-5.14],[r,-1.57],[r,1.57],[r-b,5.14],[l+a,5.14],[l,1.57]]
   let shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)))
   for(let [y,d,c,m] of [[-.09,.39,0xaddeba,moss],[-.51,1.66,0xa89381,slate]]){
    let geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSize:.09,bevelThickness:.08,bevelSegments:3})
    mesh(p,geo,c,0,y-d,0,1,1,1,m).rotation.x=-PI/2
   }
   for(let k=0;k<8;k++){
    let [x,z]=pts[k],[u,v]=pts[(k+1)%8],n=Math.ceil(Math.hypot(u-x,v-z)*1.6)
    for(let j=0;j<n;j++){
     let xx=x+(u-x)*j/n,zz=z+(v-z)*j/n,h=rand(.54,1.04)
     rock(p,xx,-.96,zz,.79,h,.76,pick([0x899283,0x857668,0x908678,0x727b77]),slate).rotation.y=rand(0,3)
     rock(p,xx*.979,-2.01,zz*.92,1.05,rand(.7,2.7),.84,0x716761,slate)
     rock(p,xx,-.32,zz,.65,rand(.19,.44),.55,pick([0x819f39,0x557829,0x688635]))
     if(zz>2)for(let d=0;d<rand(4,17);d++)mesh(p,budG,0x619e32,xx+.09*sin(d),-.34-d*.155,zz+.74,.115,.212,.08).rotation.z=sin(d*3.61)
    }
   }
  }
  for(let j=0;j<46;j++){
   let x=(j-22.5)*.448
   if(gap(idx,x)||idx===2&&x>-.22&&x<4.3)continue
   let q=group(p,x,.018,.122*sin(x)+rand(-.08,.08)),width=rand(2.02,2.66)
   q.rotation.y=PI/2+rand(-.028,.028)
   box(q,0,-.032,0,width,.105,rand(.391,.431),pick([0xe9c49b,0xffdfb9,0xfed29d,0xdaab86]),timber)
   for(let sign of [-1,1]){
    cyl(q,sign*(width*.5-.156),.022,0,.038,.04,.021,0x543023,8)
    cyl(q,sign*(width*.5-.156),.035,0,.023,.026,.017,gold,8)
   }
  }
  for(let d of [-1,1]){
   for(let j=0;j<34;j++){
    let x=rand(-8,8),z=d*rand(1.55,4.2),h=rand(.07,.45)
    if(gap(idx,x))continue
    rock(p,x,h*.35,z,h*1.28,h,h*1.35,0xb0aa94,slate)
   }
  }
 }
 function waterfall(parent,x){
  const f=group(parent,x,-.05,5.2)
  const tex=texture(128,256,(g,w,h)=>{
    g.fillStyle='#80b4ae';g.fillRect(0,0,w,h)
    for(let i=0;i<140;i++){
     g.fillStyle=pick(['#e4ffe594','#f7fff652','#508d9447']);let y=rand(0,h),u=rand(0,w),s=rand(.3,4),l=rand(10,110)
     g.fillRect(u,y,s,l);g.fillRect(u,y-h,s,l)
    }
  })
  tex.wrapT=T.RepeatWrapping;tex.repeat.y=2
  const geo=new T.PlaneGeometry(1.1,8,12,16),pos=geo.attributes.position
  for(let k=0;k<pos.count;k++){
    const v=4-pos.getY(k);pos.setZ(k,.29*(1-Math.exp(-2*v))+.042*sin(k*3.866))
    pos.setX(k,pos.getX(k)*(1+v*.055))
  }
  const fade=texture(2,128,(g,w,h)=>{
    let a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'white');a.addColorStop(.37,'#ddd');a.addColorStop(1,'black');g.fillStyle=a;g.fillRect(0,0,w,h)
  })
  let river=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,alphaMap:fade,transparent:true,opacity:.84,side:T.DoubleSide,depthWrite:false}));river.position.y=-3.96;f.add(river)
  falls.push(tex)
  let foam=group(f)
  box(foam,0,.063,-.59,1.07,.048,1.18,0x8ac6b8)
  for(let j=0;j<28;j++)rock(foam,rand(-.61,.61),.016,rand(-.4,.21),.13,.098,.14,0xeef4db,true)
  batch(foam)
 }
 function sigil(parent,x,z,y,i){
  const glyph=group(parent,x,y,z),plinth=group(glyph)
  cyl(plinth,0,.054,0,.62,.69,.1,stone,16)
  cyl(plinth,0,.113,0,.5,.55,.053,green,16)
  const jewel=group(glyph,0,1.16,0),s=group(jewel)
  mesh(s,new T.OctahedronGeometry(.245),0xffe398,0,0,0,.74,1.6,.74,true)
  mesh(s,new T.TorusGeometry(.455,.02,6,32),0xffe9ac,0,0,0,1,1,1,true)
  if(i===2){
    cyl(plinth,0,1.95,0,.25,.42,.48,gold)
    for(let x of [-.64,.64])box(plinth,x,1.14,0,.12,2.3,.16,bark)
    box(plinth,0,2.25,0,1.69,.16,.28,roof)
  }
  if(i!==5)glyph.rotation.y=-PI/2;batch(plinth);batch(s)
  glow(jewel,0,0,0,2.25)
  sigils.push({jewel,i,glyph})
 }
 for(const [i,{x,z}] of islands.entries()){

  let island=group(scene,x,0,z),p=group(island),back=group(island),front=group(island);tiles.push(island)
  const bank=group(island)
  land(bank,i);batch(bank);meadow(bank,i)
  const cuts=[new T.Plane(new V(1,0,0),9.03-x),new T.Plane(new V(-1,0,0),9.03+x)]
  bank.children.forEach(m=>{m.material=m.material.clone();m.material.clippingPlanes=cuts})

  mainOnly.push({i,g:p})
  function hideable(pos,r=1.35){
   let g=group(island);hiders.push({g,i,pos,r});return g
  }
  if(i===0){
   let gate=hideable(4,.69);arch(gate,4,0);batch(gate)
   house(front,1.64,4.29,1.37);tower(back,island,5.2,-4.15)
  }
  if(i===1){tower(back,island,2.86,-4.05);house(front,6,4.17,1.15);house(back,-3.75,-4.36,1.09)}
  if(i===2){
   house(back,4.35,-4.32,1.43)
   let q=hideable(2.6,1.84)
   for(let j=0;j<5;j++){
    box(q,2.6,.217+j*.436,0,3.29,.428,3.96,0xafaea3,slate)
    for(let d of [-1,1])box(q,2.6,.213+j*.435,d*1.98,3.34,.089,.1,gold)
   }
   for(let d of [-1,1])box(q,1,1.08,d*1.82,.25,2.17,.276,bark)
   box(q,2.6,2.147,0,3.43,.079,4.02,bark)
   const clock=group(q,.948,1.09,0);clock.rotation.y=-PI/2
   for(let r of [.56,.68,.76])ring(clock,0,0,0,r,.026,gold)
   for(let j=0;j<24;j++){
    const a=j*PI/12
    box(clock,.618*cos(a),.618*sin(a),.033,j%3?.058:.143,.026,.037,0xffd361,true).rotation.z=a
   }
   for(let d of [-1,1])for(let j=0;j<3;j++)
    box(clock,1.22*d,.35*(j-1),.013,.074,.074,.054,0xffda82,true).rotation.z=.785
   for(let a of [.36,2.36])box(clock,.216*cos(a),.216*sin(a),.054,.52,.047,.056,gold).rotation.z=a
   orb(clock,0,0,.083,.073,.073,.069,0xffea90,true)
   batch(q)
   let shroom=group(island);mushroom(shroom,-1.15,0,2,0xe12c20);shroom.scale.y=.224;mainOnly.push({i,g:shroom});batch(shroom)
   ring(p,-1.15,.4,0,.69,.021,0xffed9b,true).rotation.x=PI/2
   mainOnly.push({i,g:glow(island,-1.15,.48,0,1.29)})
  }
  if(i===3){
   tower(back,island,5.3,-4.23);sigil(island,-5,0,0,5)
  }
  if(i===4){tower(back,island,5.8,-4.1,true);house(front,3,4.25,1.26)}
  for(let d of [-1,1]){
   let garden=d>0?front:back,c=pick(pinks[i])
   for(let j=0;j<(lite?14:22);j++){
    let x=rand(-8.4,8.4),z=d*rand(1.32,4.63)
    if(gap(i,x)||Math.abs(x+islands[i].x-ridges[i].x)<1.54)continue
    plant(garden,x,z,rand(.2,.78),pick(pinks[i]))
   }
   for(let j=0;j<6;j++){
    let x=rand(-7.24,7.24),z=d*rand(3.55,5.07)
    if(gap(i,x)||Math.abs(x+islands[i].x-ridges[i].x)<1.54)continue
    plant(garden,x,z,rand(.74,2.14),j%3?c:pick(pinks[i]))
   }
   for(let j=0;j<12;j++){
    let x=rand(-8.68,8.68),z=d*rand(2.03,4.37)
    if(gap(i,x)||Math.abs(x+islands[i].x-ridges[i].x)<1.54)continue
    mushroom(garden,x,z,rand(.212,.74)*Math.min(2,Math.abs(z)-1.4),pick([0xf04620,0xe7552e,0xf99728]))
   }
   for(let j=0;j<3;j++){
    let x=-5.8+j*.63
    plant(garden,x,d*(2.04+j*.31),.67+.21*j,pinks[i][j])
   }
   for(let x of [-3.05,3.72]){
    let k=d*3.88
    cyl(garden,x,2.65,k,.066,.123,5.45,bark)
    for(let y of [4.73,5.32])cyl(garden,x,y,k,.109,.109,.09,gold)
   }
  }
  for(let x of [-3.05,3.72]){
   let curve=vine(back,[[x,5.31,-3.88],[x+.21,4.02,0],[x,5.31,3.88]],.018,0x472823)
   for(let j=0;j<16;j++){
    let v=curve.getPoint((j+.5)/16)
    cyl(back,v.x,v.y-.064,v.z,.031,.055,.13,bark,8)
    orb(back,v.x,v.y-.18,v.z,.072,.102,.072,0xffefad,true)
    let g=glow(island,v.x,v.y-.18,v.z,.83)
    lanterns.push({g,i})
   }
  }
  const [gx,gz]=goals[i];sigil(island,gx,gz,i===2?2.18:0,i)
  batch(p);batch(front);batch(back);hiders.push({i,g:front,foreground:true})
  waterfall(island,i%2?-4.83:1.81)
  for(let j of [-1,1])for(let k of [-5,5])shadow(island,k,.031,j*3.78,7.25,3.18)
  const garden=group(island)
  for(let k=0;k<18;k++){
   let x=rand(-8,8),z=pick([-1,1])*rand(1.49,2.8)
   if(!gap(i,x))plant(garden,x,z,rand(.33,1.43),0xffffef)
  }
  batch(garden);blossoms.push(garden)
  lights[i].forEach(([xx,zz,yy=0],j)=>{
   let f=group(island,xx,.55,zz),core=group(f);f.userData.height=yy
   orb(core,0,0,0,.107,.176,.105,0xfff5bf,true)
   for(let d of [-1,1])orb(core,d*.113,.084,0,.084,.117,.026,0xffce61,true).rotation.z=-d*.58
   batch(core);glow(f,0,0,0,1.52);tokens.push(f)
  })
  if(i<4){
    let q=group(scene,x+10,.09,z),beamG=group(q)
    for(let s of [-1,1]){
     box(beamG,s*.93,0,.1,2.06,.075,.142,0xffe298,true)
     for(let k=0;k<10;k++)rock(beamG,s*(.14+k*.18),.07,.21,.024,.096,.024,0xfff6bc,true)
    }
    for(let j of [-1,1]){
     box(beamG,j*1.05,-.15,0,.23,.36,.61,gold)
     box(beamG,j*1.05,-.14,.34,.16,.11,.12,0xffe89b,true)
    }
    batch(beamG);glow(q,0,.1,.2,3.3);guides.push(q)
  }
 }
 const valley=group(scene),nodes=[],cords=[],mist=[]
 const amber=0xffd683,teal=0x438779,ice=0x86f4ff
 const crest=(p,x,y,z,r=.34)=>{
   ring(p,x,y,z,r,.039,amber,true).rotation.x=PI/2
   ring(p,x,y-.01,z,r+.072,.028,gold).rotation.x=PI/2
   for(let j=0;j<4;j++)rock(p,x+(r+.075)*cos(j*PI/2),y,z+(r+.075)*sin(j*PI/2),.06,.09,.06,0xffefbb,true)
 }
 const section=(x,y,z)=>{const g=group(valley,x,y,z);nodes.push(g);return g}
 function crown(p,x,z,i){
   let base=group(p,x,0,z),palette=[[0xad4354,0xf5826d,0xf6c491],[0xa45327,0xec9334,0xf7c452],[0x617c76,0xbfd5bb,0xfff5ce],[0x665288,0xb38bbd,0xffbfa3],[0x246659,0x7eae5d,0xd9d879]][i]
   for(let j=0;j<7;j++){
    let a=j*2.4
    vine(base,[[0,1,0],[.43*cos(a),.19,.45*sin(a)],[1.43*cos(a),-.06,1.33*sin(a)]],.126,bark,timber)
   }
   for(let j=0;j<8;j++){
    let a=j*2.4,r=rand(1.6,3.23),h=rand(3.4,5.38),u=r*cos(a),v=r*sin(a)
    let pts=[[0,0,0],[.31,1.6,.02],[.27+u*.22,2.47,v*.32],[u*.73,h-.82,v*.74],[u,h,v]]
    vine(base,pts,j===0?.275:.134,bark,timber)
    for(let n=0;n<3;n++){
     let X=u+rand(-.81,.81),Y=h+rand(-.5,.39),Z=v+rand(-.81,.81)
     beam(base,pts[3],[X,Y,Z],.051,bark)
     for(let k=0;k<(lite?11:23);k++){
      let a=k*2.4,b=rand(.22,1.26),dy=rand(-.31,.46)-b*.32
      let leaflet=mesh(base,leaves,palette[dy>.01?2:dy>-.42?1:0],X+cos(a)*b,Y+dy,Z+sin(a)*b,rand(1.15,2.1),rand(.96,1.8),1,leaf)
      leaflet.rotation.set(rand(.76,2.3),-a,rand(-1,1),'YXZ')
     }
    }
    if(j%2===0){
     let q=h-rand(1.34,2.24)
     beam(base,[u,h,v],[u,q,v],.014,gold)
     cyl(base,u,q,v,.109,.11,.26,0xffdd89,8,true)
     for(let dy of [-.14,.14])cyl(base,u,q+dy,v,.14,.14,.06,gold,8)
    }
   }
 }
 for(const {x,z,y,sign,i} of ridges){
  const g=section(x,y,z),p=group(g)
  let shape=new T.Shape()
  for(let k=0;k<90;k++){
   let a=k*tau/90,r=1.02+.017*sin(7*a)+.012*cos(11*a)
   shape[k?'lineTo':'moveTo'](5.62*r*cos(a),4.52*r*sin(a))
  }
  for(const [d,h,m,c] of [[.29,-.07,moss,0xa8bd83],[y+1.92,-.43,slate,0x827667]]){
   let geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:.074,bevelSize:.11,bevelSegments:2})
   mesh(p,geo,c,0,h-d,0,1,1,1,m).rotation.x=-PI/2
  }
  for(let k=0;k<(lite?52:100);k++){
   const a=k*tau/100,u=cos(a)*5.62,v=sin(a)*4.52
   if(abs(u)<1.2&&sign*v>0)continue
   let h=rand(.9,2.4)
   mesh(p,new T.IcosahedronGeometry(1,lite?0:1),pick([0x958271,0xb3a38c,0x787266]),u,-h-.33,v,.64,h,.61,slate).rotation.y=a
   rock(p,u,-.24,v,.51,.32,.48,pick([0x567130,0x849d37,0x526643]))
   for(let j=0;j<rand(3,14);j++){
    const b=mesh(p,leaves,pick([0x4e723d,0x70993b,0xb4b64c]),u*1.095+.12*sin(j*2),-.28-j*.21,v*1.13,.89,.86,1,leaf)
    b.rotation.set(PI,a,sin(j)*.67)
   }
  }
  for(let k=0;k<46;k++){
   const a=k*tau/46,r=rand(.63,.95),u=cos(a)*r*5.6,v=sin(a)*r*4.48
   if(abs(u)<1.46||abs(v)<1.22)continue
   plant(p,u,v,rand(.23,1.05),pick(pinks[i]),k%3!==0)
  }
  // Scatter low, curved grass along the rim but leave the routes open.
  for(let k=0;k<(lite?144:330);k++){
   const a=k*2.4,r=Math.sqrt(rand(.17,.98)),x=5.53*cos(a)*r,z=4.48*sin(a)*r
   if(abs(z)<.96||abs(x)<1.13)continue
   let tuft=mesh(p,leaves,pick([0x508948,0x728f35,0x97b534,0x95a54a]),x,.016,z,.36,rand(.23,1),.7,leaf)
   tuft.rotation.y=k*2.4;tuft.rotation.z=.56*sin(k*1.4)
   if(k%6===0)orb(p,x,.16,z,.057,.062,.056,pick([0xffddaa,0xffdb7d,0xfff4c4]))
  }
  crown(p,-2.35,-sign*2.25,i)
  for(let side of [-1,1]){
   const w=side*.71
   vine(p,Array.from({length:23},(_,k)=>[w+.043*sin(k*1.14),-y+(y+.76)*k/22,sign*4.93]),.069,green)
   for(let k=0;k<y*3;k++){
    let b=mesh(p,leaves,0x92be54,w,-k/3,sign*5.04,.94,1.1,1,leaf)
    b.rotation.z=side*1.16;b.rotation.y=sign*.36
   }
   for(let h of [-y+.27,.44])cyl(p,w,h,sign*4.93,.106,.106,.156,gold)
  }
  for(let j=0;j<y/.34;j++){
   let h=-j*.34
   beam(p,[-.84,h,sign*4.94],[.84,h,sign*4.94],.062,j%4?bark:gold)
  }
  for(let k=0;k<16;k++)box(p,0,-y-.087,sign*(4.43+k*.371),3.16,.17,.365,0xd5ad87,timber)
  crest(p,0,.07,sign*3.48,.5);crest(p,0,-y+.07,sign*5.66,.55)
  batch(p)
  shadow(g,-2.35,.042,-sign*2.25,5.9,5)
  glow(g,0,-y+.48,sign*5.18,1.66)
  const waterfallHub=group(g,2.34,0,-sign*3.85);waterfallHub.rotation.y=sign===1?PI:0
  waterfallHub.translateZ(-5.2);waterfall(waterfallHub,0)
  let mat=new T.SpriteMaterial({map:halo,color:0xf3fff9,transparent:true,depthWrite:false,opacity:.19})
  for(let k=0;k<7;k++){let q=new T.Sprite(mat);g.add(q);q.position.set(2.34+rand(-1.5,1.5),-5-rand(0,3),-sign*4.5);mist.push(q)}
 }
 for(const [j,line] of bridges.entries()){
  const g=section((line[0]+line[1])/2,0,line[2]+(line[5]||0)*.5),p=group(g,-g.position.x,0,-g.position.z)
  const n=j===0?36:128
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,a=curve(line,k/n),b=curve(line,(k+1)/n),q=curve(line,t)
   let board=group(p,q.x,q.y-.079,q.z)
   board.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x)
   const w=Math.hypot(b.z-a.z,b.x-a.x)
   box(board,0,0,0,w+.002,.16,rand(2.78,2.93),pick([0xb48869,0xd0a37f,0xe7bf90,0xc48e68]),timber).rotation.z=Math.atan2(b.y-a.y,w)
   for(let side of [-1,1]){
    cyl(board,0,.09,side*1.155,.029,.034,.021,gold,6)
    if(k%5===0){
     cyl(board,0,.39,side*1.31,.059,.083,1.16,bark,8)
     cyl(board,0,.91,side*1.31,.09,.09,.12,gold,8)
     if(k%15===0)orb(board,0,1.05,side*1.31,.085,.117,.085,0xffdd88,true)
    }
   }
  }
  for(let side of [-1,1])for(let h of [.82,-.22]){
   const points=Array.from({length:61},(_,k)=>{
    let a=curve(line,k/60),b=curve(line,k/60+.001),angle=Math.atan2(b.z-a.z,b.x-a.x)
    return [a.x-side*1.31*sin(angle),a.y+h-.077*abs(sin(PI*k*n/300)),a.z+side*1.31*cos(angle)]
   })
   vine(p,points,h>0?.028:.105,0x8f6745,timber)
  }
  batch(g)
 }
 for(const line of rails){
  const g=section((line[0]+line[1])/2,0,line[2]),p=group(g,-g.position.x,0,-g.position.z)
  const pts=Array.from({length:80},(_,k)=>{let {x,y,z}=curve(line,k/79,true);return [x,y-.09,z]})
  vine(p,pts,.11,0xcf834b,metal)
  vine(p,pts.map(([x,y,z])=>[x,y+.087,z]),.034,0xffdf82,true)
  vine(p,pts.map(([x,y,z])=>[x,y-.42,z]),.068,green)
  for(let k=0;k<80;k+=2){
   let [x,y,z]=pts[k]
   cyl(p,x,y-.25,z,.046,.046,.37,gold,8)
   if(k%10===6){cyl(p,x,y-1.04,z,.086,.108,1.16,green);orb(p,x,y-1.66,z,.11,.16,.11,amber,true)}
  }
  for(let k of [0,79]){
   let [x,y,z]=pts[k];crest(p,x,y+.116,z,.76)
   for(let j=0;j<3;j++){
    let v=pts[k?79-j:j]
    rock(p,v[0],v[1]+.42,v[2],.059,.093,.059,0xffed9f,true)
   }
   glow(g,x-g.position.x,y+.42,z-g.position.z,1.94)
  }
  batch(p)
 }
 for(const line of swings){
  const [a,b,z,h]=line,L=(b-a)/2/sin(.87),H=L*cos(.87)+1.31
  const g=section((a+b)/2,h,z),p=group(g)
  for(let side of [-1,1]){
   const x=side*(b-a)*.5
   for(let sign of [-1,1]){
    const pts=[[x,0,sign*1.52],[x*.95,H*.61,sign*1.32],[x*.66,H,sign*.65],[0,H+.22,0]]
    vine(p,pts,.141,bark,timber)
    vine(p,pts.map(([x,y,z])=>[x,y+.145,z]),.033,gold)
    cyl(p,x,.21,sign*1.52,.21,.32,.42,stone)
   }
   crest(p,x,.08,0,.57)
  }
  ring(p,0,H,0,.22,.065,gold)
  batch(p)
  const rope=group(g,0,H,0),hook=group(g)
  cyl(rope,0,-.5,0,.046,.046,1,bark,10);batch(rope)
  ring(hook,0,0,0,.22,.047,amber,true);batch(hook);glow(hook,0,0,0,1.51)
  cords.push({line,g,rope,hook,H})
 }
 const windpad=group(valley,17,.08,-28),piston=group(windpad)
 cyl(piston,0,0,0,1.24,1.27,.16,green)
 for(let r of [.49,.79,1.16])ring(piston,0,.093,0,r,.024,ice,true).rotation.x=PI/2
 batch(piston)
 const haloPad=glow(windpad,0,.34,0,2.8,ice),echo=group(valley),outline=group(echo)
 for(let r of [.42,.33,.24])ring(outline,0,.05,0,r,.017,ice,true).rotation.x=PI/2
 batch(outline);glow(echo,0,.73,0,2.25,ice)
 const rotor=group(windpad,0,.14,0)
 for(let j=0;j<6;j++){
   const a=j*PI/3
   mesh(rotor,leaves,0x94fff4,.7*cos(a),.04,.7*sin(a),.76,.94,.16,true).rotation.set(PI/2,0,a-PI/4)
 }
 batch(rotor)
 const sparks=Array.from({length:19},()=>{let m=new T.Mesh(budG,new T.MeshBasicMaterial({color:0xffde81}));valley.add(m);return m})
 function scenery(s,t,f){
  valley.visible=f<.66
  nodes.forEach(g=>g.visible=Math.hypot(g.position.x-s.x,g.position.z-s.z)<(lite?24:phone?35:54))
  mist.forEach((q,i)=>{q.scale.setScalar(4+sin(t+i));q.position.y=-6.3+1.55*sin(i*4.1+t*.75)})
  for(const {line,g,rope,hook,H} of cords){
    const active=s.swing?.line===line
    let x=active?s.x-g.position.x:(line[s.x>g.position.x?1:0]-g.position.x)
    hook.position.set(x,active?s.y-g.position.y+1.31:1.31+.05*sin(t*2.4),0)
    let d=hook.position.clone().sub(rope.position);rope.scale.y=d.length();rope.quaternion.setFromUnitVectors(new V(0,-1,0),d.normalize())
  }
  sparks.forEach((m,i)=>{
   m.visible=!!s.rail
   if(s.rail){let a=(t*2.5+i*.05263)%1,q=curve(s.rail.line,clamp(s.rail.t-s.rail.d*.073*a,0,1),true)
    m.position.set(q.x+.21*a*sin(i*13),q.y+.61*a*(1-a),q.z+.31*a*cos(i*5));m.scale.setScalar(.05*(1-a))}
  })
  rotor.rotation.y=s.env*1.68
  haloPad.material.opacity=s.wind?1:.5+.15*sin(t*3)
  echo.visible=!!s.echo;if(s.echo)echo.position.set(s.echo.x,s.echo.y+.19,s.echo.z)
 }
 const lamp=glow(scene,85.8,6.58,-4.1,7)
 const aurora=group(scene,85.8,6.58,-4.1)
 for(let i=0;i<8;i++){
  let ray=new T.Mesh(new T.ConeGeometry(.88,23,10,1,true),new T.MeshBasicMaterial({color:0xffe6a5,transparent:true,opacity:.115,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}))
  let hub=group(aurora);hub.rotation.y=i*PI/4;ray.rotation.z=PI/2;ray.position.x=11.5;hub.add(ray)
 }
 const portal=group(scene,4,1.76,0)
 let portalSkin=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0xffe797,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}))
 portal.rotation.y=-PI/2;portalSkin.scale.set(1.49,1.85,1);portal.add(portalSkin)
 glow(portal,0,0,0,3.8)
 return {root:scene,tick(s,t,dt,f,restore){
  breeze.value=t
  mills.forEach((o,j)=>o.rotation.z+=(s.freeze?0:dt)*(.24+.15*j+(s.flags[[0,1,3][j]]?.59:0)))
  falls.forEach((tex,j)=>tex.offset.y=t*(.64+j*.04))
  tokens.forEach((o,k)=>{o.visible=!s.collected.has(k)&&!s.side;o.position.y=o.userData.height+.71+.138*sin(t*2.28+k);o.rotation.y=.62*sin(t*2.93+k)})
  sigils.forEach(({jewel,i,glyph})=>{
    glyph.visible=f<.62
    jewel.position.y=(i===2?1:1.21)+.084*sin(t*2.3+i);jewel.rotation.y=t*1.23
    jewel.visible=i===5?!s.twin&&!s.flags[3]:!s.flags[i]
  })
  guides.forEach((q,i)=>{q.visible=f>.76&&s.flags[i]&&Math.abs(q.position.x-s.x)<13;q.scale.setScalar(clamp((f-.76)*5.6,0,1));q.position.z=5.24; q.children[1].material.opacity=.6+.29*sin(t*3)})
  portal.visible=s.flags[0]&&s.i===0&&f<.5;portalSkin.material.opacity=.19+.09*sin(t*3.9)
  lamp.material.opacity=.16+restore*.84;aurora.visible=restore>0;aurora.rotation.y=t*.58;aurora.scale.setScalar(restore)
  blossoms.forEach((b,i)=>{b.scale.y=.001+Math.max(restore,s.flags[i]?.54:0);b.visible=b.scale.y>.01})
 },cull(s,t,f,cx,cz,offset,photo,restore){
  tiles.forEach((o,i)=>{
   o.visible=f>.66?Math.abs(i-s.i)<2:Math.hypot(o.position.x-cx,o.position.z-cz)<(lite?23:phone?33:50)
  })
  mainOnly.forEach(({g,i})=>g.visible=f<.66)
  scenery(s,t,f)
  lamp.visible=aurora.visible=s.i===4&&restore>0
  hiders.forEach(({g,i,pos,r,foreground})=>{
   if(foreground)g.visible=f<.66&&!(s.i===i&&offset.z>2.4&&s.v+offset.z>3.15&&s.v<4.5&&offset.y<4.75&&!photo.final)
   else g.visible=f<.61&&!(s.i===i&&abs(s.v)<2&&Math.abs(pos-s.u)<r+Math.abs(offset.x)*.92&&(pos-s.u)*offset.x>0)
  })
  lanterns.forEach(({g,i})=>g.visible=f<.62&&i===s.i)
 }}
 }
 // Fade a peephole in scenery between Lumi and the lens, keeping distant canopies intact.
 const groundCut={value:-2},eyeDepth={value:100},heroUV={value:new V()},windowSize={value:new T.Vector2()}
 const prepared=new WeakSet()
 function cutaway(root){root.traverse(o=>{
   const mat=o.material
   if(!o.isMesh||!mat||mat.transparent||prepared.has(mat))return
   prepared.add(mat)
   const base=mat.onBeforeCompile,kind=mat.customProgramCacheKey()
   mat.customProgramCacheKey=()=>kind+'-windvale'
   mat.onBeforeCompile=function(shader,r){
    base.call(this,shader,r)
    Object.assign(shader.uniforms,{groundCut,eyeDepth,heroUV,windowSize})
    shader.fragmentShader='uniform float groundCut;uniform float eyeDepth;uniform vec3 heroUV;uniform vec2 windowSize;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      if (eyeDepth>0. && 1./gl_FragCoord.w < eyeDepth-.08) {
        vec2 delta=(gl_FragCoord.xy-heroUV.xy)/windowSize.y;
        float keep=smoothstep(.105,.25,length(delta));
        if(delta.y>groundCut&&keep<fract(dot(gl_FragCoord.xy,vec2(.375,.625))))discard;
      }`)
   }
 })
 }
 for(const m of [timber,metal,surface,slate,bright])cutaway(new T.Mesh(boxG,m))
 const realms=[]
 let current=-1,forest=null
 function unload(){
  if(current<0)return
  if(current===0){
   release(forest.root,core,[bg]);forest=null;bg=null
  }else{
   const old=realms[current]
   release(old.root,core,[old.sky?.isTexture?old.sky:null,old.panorama,...old.extra])
   realms[current]=null
  }
  scene.background=null
  renderer.renderLists.dispose()
  current=-1
 }
 function activate(level){
  if(level===current)return
  unload();current=level;follow=0;seed=32140+level*317
  if(level){
   const kit={renderer,camera,scene,group,batch,mesh,box,rock,orb,beam,cyl,glow,texture,rand,timber,metal,slate,lite,core,release,reseed:v=>{seed=v}}
   realms[level]=level===3?alpine(kit):realm(level,kit)
   scene.background=realms[level].sky
  }else{
   forest=makeForest(group(scene))
   cutaway(forest.root)
   const pending=forest
   scene.background=new T.Color(0xffdeb4)
   art('garden',lite).then(tex=>{
    if(pending!==forest){tex.dispose();return}
    tex.colorSpace=T.SRGBColorSpace;bg=tex;fitSky();scene.background=tex
   }).catch(()=>{})
  }
  scene.fog.color.set(level===1?0x546993:level===2?0x765898:0xffdeb4)
 }
 const model=glb.scene
 model.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=o.receiveShadow=true
  const m=o.material
  if(/wool|lining|silk/.test(m.name)){
   m.map=m.bumpMap=wool;m.bumpScale=.016;m.roughness=.87
   m.color.multiplyScalar(2.34)
  }
  if(m.name.includes('leather')){m.bumpMap=woodTex;m.bumpScale=.014;m.roughness=.54}
 })
 const lumi=group(scene),pivot=group(lumi);pivot.add(model)
 const bones={};model.traverse(o=>{if(o.isBone){bones[o.name]=o;o.userData.base=o.quaternion.clone()}})
 const shade=shadow(scene,0,.04,0,1.28,1.12)
 const fire=glow(pivot,.42,.26,.14,.94)
 const n=17,ribbon=new T.BufferGeometry(),pts=new Float32Array(n*6),ix=[]
 for(let i=2;i<n*2;i+=2)ix.push(i-2,i,i+1,i+1,i-1,i-2)
 ribbon.setIndex(ix);ribbon.setAttribute('position',new T.BufferAttribute(pts,3))
 let scarf=new T.Mesh(ribbon,new T.MeshLambertMaterial({color:0xff2d1c,side:T.DoubleSide}));scarf.frustumCulled=false;pivot.add(scarf)
 const scarfUV=[]
 for(let k=0;k<n;k++)scarfUV.push(k/12,0,k/12,.18)
 ribbon.setAttribute('uv',new T.Float32BufferAttribute(scarfUV,2));scarf.material.map=wool;scarf.castShadow=true
 const dustCount=540,dustPos=new Float32Array(dustCount*3),dustBase=[]
 for(let i=0;i<dustCount;i++)dustBase.push([rand(-13,13),rand(-2,8),rand(-11,11)])
 const dustGeo=new T.BufferGeometry();dustGeo.setAttribute('position',new T.BufferAttribute(dustPos,3))
 const dust=new T.Points(dustGeo,new T.PointsMaterial({size:.102,map:halo,transparent:true,depthWrite:false,opacity:.92,color:0xffeb9d,blending:T.AdditiveBlending}));dust.frustumCulled=false;scene.add(dust)
 const target=new V(),look=new V(),offset=new V()
 let yaw=PI/2,stride=0,follow=0,lastI=0,time=0
 const baseCamera=new T.PerspectiveCamera(),qtemp=new T.Quaternion()
  // Linear-light lens pass. Use the actual per-pixel depth to separate near leaves and distant scenery.
 const screen=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),type:T.UnsignedByteType})
 screen.texture.colorSpace=T.SRGBColorSpace
 const lens=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniform={alpine:{value:0},src:{value:screen.texture},depth:{value:screen.depthTexture},px:{value:new T.Vector2()},focus:{value:5},fold:{value:0},tint:{value:new T.Vector3(1,1,1)},hurt:{value:0},dark:{value:0}}
 const glass=new T.ShaderMaterial({uniforms:uniform,depthTest:false,depthWrite:false,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,fragmentShader:`
 uniform sampler2D src,depth;
 uniform vec2 px;
 uniform float focus,fold,hurt,dark,alpine;
 uniform vec3 tint;
 varying vec2 v;
 void main(){
  vec3 center=texture2D(src,v).rgb;
  float d=texture2D(depth,v).r;
  float farClip=mix(180.,1120.,alpine);
  float z=.09*farClip/(farClip-d*(farClip-.09));
  float coc=clamp(abs(1.-focus/max(.1,z))-.23,0.,1.)*(1.-smoothstep(.0,.43,fold));
  float radius=.49+coc*mix(2.47,.28,alpine);
  vec3 col=center*2.,glare=vec3(0.);
  vec2 dir=vec2(1.,0.);
  for(int j=0;j<9;j++){
   dir=mat2(-.737,.675,-.675,-.737)*dir;
   float t=sqrt((float(j)+.5)/9.);
   vec3 c=texture2D(src,v+dir*t*radius*px).rgb;
   col+=c;
   vec3 b=texture2D(src,v+dir*t*11.*px).rgb;
   glare+=max(b-.64,0.);
  }
  col=col/11.+glare*mix(.056,.019,alpine);
  vec2 q=(v-.5)*vec2(1.13,1.);
  float edge=dot(q,q);
  float l=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(l),col,1.12);
  col=col*mix(.83+.37*smoothstep(.015,.62,l),.99,alpine)*tint+vec3(.002,.005,.011);
  col+=vec3(1.,.52,.15)*exp(-length((v-vec2(.13,.98))*vec2(5.,4.)))*.21*(1.-dark);
  col*=1.-mix(.73,.36,alpine)*edge;
  col+=vec3(1.,.13,.05)*hurt*edge;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 lens.add(new T.Mesh(new T.PlaneGeometry(2,2),glass))
 const grade=[[1.03,1.02,1],[1.16,.99,.94],[1,.98,1.22],[.83,1.08,1.19],[1.14,.91,.96]]
 function finishFrame(dist,f,isle,hurt,night,restore){
  const w=canvas.width,h=canvas.height
  if(!postEnabled()){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
  screen.setSize(w,h);uniform.focus.value=dist;uniform.fold.value=f;uniform.px.value.set(1/w,1/h)
  uniform.tint.value.lerp(new V(...grade[isle]).multiplyScalar(1+.14*restore),.055)
  uniform.hurt.value=hurt;uniform.dark.value=night?1:0
  renderer.setRenderTarget(screen);renderer.render(scene,camera)
  renderer.setRenderTarget(null);renderer.render(lens,flat)
 }

 function draw(s,dt,photo,end){
  const level=s.level||0,winter=level===1,panoramic=!!(s.ski&&photo.on&&photo.pano)
  activate(level)
  uniform.alpine.value=s.ski?1:0
  frostMetal.value=winter?(s.wet?.44:1.):0
  time+=dt;const t=time,f=s.fold,night=level||photo.night,restore=s.flags[4]?clamp(end/4,0,1):0
  let walking=!s.ski&&s.speed>.008&&s.ground
  if(walking)stride+=dt*13
  yaw+=Math.atan2(sin(Math.atan2(...s.dir)-yaw),cos(Math.atan2(...s.dir)-yaw))*(1-Math.exp(-dt*15))
  lumi.position.set(s.x,s.y+.055,s.z);pivot.rotation.y=yaw
  const under=s.terrain?.h??-10
  shade.position.set(s.x,under+.096,s.z)
  shade.scale.setScalar(clamp(1-.14*(s.y-under),.18,1))
  lumi.visible=dust.visible=!panoramic
  shade.visible=!panoramic&&!s.swing&&!s.climbing&&!s.rail&&(under>-9||s.ski)
  pivot.position.y=(walking?.056*Math.abs(cos(stride)):.017*sin(t*2.6))
  let gait=walking?sin(stride):0
  const flex=(bone,x,z=0)=>{let b=bones[bone];b.quaternion.copy(b.userData.base).multiply(qtemp.setFromEuler(new T.Euler(x,0,z)))}
  flex('Boot_L',s.ground||s.wheelTime!=null?gait*.69:.68);flex('Boot_R',s.ground||s.wheelTime!=null?-gait*.69:-.32)
  flex('Arm_L',s.swing?-2.53:-gait*.51);flex('Arm_R',s.swing?-.65:gait*.39);flex('Lantern',-.58*gait)
  flex('Head',.052*sin(t*1.9),.045*sin(t*1.8));flex('Chest',walking?-.095:0)
  if(s.ski){
   flex('Chest',-.34,s.bank);flex('Arm_L',.53,.64);flex('Arm_R',.56,-.68)
   if(s.canSurf&&s.z>342&&s.z<424){
    flex('Chest',-.46,s.bank+.11*sin(s.env*3.6));flex('Arm_L',.31,1.14);flex('Arm_R',.2,-1.07)
   }
   flex('Boot_L',.085);flex('Boot_R',-.062);flex('Head',.14,-s.bank*.59)
  }
  if(s.climbing){
   let up=sin(9*s.y)
   flex('Arm_L',-2.69+.37*up);flex('Arm_R',-2.69-.37*up)
   flex('Boot_L',.36+.51*up);flex('Boot_R',.36-.51*up)
  }
  if(s.wet){
   flex('Chest',-.75);flex('Arm_L',sin(t*4),.78);flex('Arm_R',-sin(t*4),-.78)
   flex('Boot_L',.5*sin(t*6));flex('Boot_R',-.5*sin(t*6))
  }
  if(s.rail){
   flex('Arm_L',-.15,1.04);flex('Arm_R',-.19,-1.13);flex('Boot_L',.47);flex('Boot_R',-.42);flex('Chest',-.31,.16*sin(t*5))
  }
  if(s.swing){flex('Arm_R',-2.52);flex('Boot_R',.32);flex('Chest',.22*cos(s.swing.t*PI))}
  if(s.dash>0&&!s.ski)flex('Chest',-.44)
  if(s.slam)flex('Chest',-.68)
  fire.material.opacity=.73+.12*sin(t*11)
  const minSpeed=Math.min(1,s.speed*.1)
  for(let k=0;k<n;k++){
    let u=k/(n-1),a=u*8-t*7,l=(s.ski?1.2+minSpeed*.76:s.rail?1.84:walking||s.swing?1.28:.84)*u
    let x=-.26-.65*u+.16*u*sin(a*.67),y=.86+u*(walking||s.rail||s.swing||s.ski?.045:-.38)+u*.13*sin(a),z=-.2-l
    pts.set([x,y+.085,z,x+.06*sin(a),y-.11,z-.053],k*6)
  }
  ribbon.attributes.position.needsUpdate=true;ribbon.computeVertexNormals()
  if(!level){
   forest.tick(s,t,dt,f,restore)
  }
  const count=lite?160:dustCount
  dustGeo.setDrawRange(0,count)
  for(let i=0;i<count;i++){
    const [x,y,z]=dustBase[i]
    let sparkle=s.turn?1-Math.abs(.5-f)*2:0
    dustPos[i*3]=x+.44*sin(t+i)+sparkle*sin(i*4)
    dustPos[i*3+1]=winter?9-((y+2+t*(1.5+i%4*.27))%12):((y+2+t*(.114+restore*.25))%10)-2
    dustPos[i*3+2]=z+.41*cos(t+i)
  }
  dustGeo.attributes.position.needsUpdate=true;dust.material.color.set(winter?0xcaf5ff:level?0xffbaff:0xffeb9d);dust.material.size=(winter?s.wet?.115:.302:.135)+.29*restore+sin(f*PI)*.45

  const endPan=photo.final?clamp(end/5,0,1):0
  const cx=s.x,cz=s.z
  const ski=s.ski?skiView(s.camera,s.pitch,photo.lensPitch??photo.pitch,photo.on):null
  const pitch=ski?ski.boom:clamp((s.wheelTime!=null?.14:s.wet?.26:s.hanging?.19:s.climbing?.23:s.rail?.43:s.swing?.22:level===2?.225:winter?.26:.404)+s.pitch+(photo.lensPitch??photo.pitch)+.18*endPan,-.13,1.22)*(1-f)
  const az=azimuth(s.yaw,photo.yaw,s.swing?1.41*sin(PI*s.swing.t)**.65:0,endPan,f)
  const h0=((s.ski?6.16:s.wet?6.3:level===2?9.4:winter?8.4:6.58)+(s.rail?.96*sin(PI*s.rail.t):s.swing?2.4*sin(PI*s.swing.t):0))*(photo.lensZoom??photo.zoom)*(ski?.distance??1)+endPan*10
  const height=(1-f)*h0+f*Math.max(9.7,8.8/aspect)*(photo.lensZoom??photo.zoom),dist=(1-f)*h0*(s.rail?.89:1.018)+f*48
  const lead=photo.on||s.wheelTime!=null?0:f*1.25+(1-f)*(s.climbing?.08:s.rail?1.7:1.36)
  target.set(s.x+(photo.pan||0)*f+lead*cos(s.yaw),s.y+1.13+2.24*endPan-(s.ski&&!s.ground&&!photo.on?clamp(-s.vy*.04,0,1.1):0)-(s.swing?.31*sin(s.swing.t*PI):0)+(s.climbing?.68:0),s.z+lead*sin(s.yaw)*(1-f))
  if(!follow||Math.abs(target.y-look.y)>10||Math.abs(target.x-look.x)>5||s.turn||f>0||photo.on||photo.final||dt>.18){look.copy(target);follow=1}
  else look.lerp(target,1-Math.exp(-dt*12))
  offset.set(sin(az)*cos(pitch),sin(pitch),cos(az)*cos(pitch)).multiplyScalar(dist)
  camera.position.copy(look).add(offset)
  if(winter&&!s.wet)camera.position.y=Math.max(camera.position.y,s.base.y+(Math.abs(camera.position.z-s.base.z)>5.5?1.76:.97))
  if(s.ski){
   const pos=camera.position,inside=s.inCave
   if(s.serial!==camera.userData.skiSerial){
    camera.userData.skiSerial=s.serial;look.copy(target);pos.copy(look).add(offset)
   }
   // Shorten the camera boom before a rock face or tunnel ceiling crosses it.
   let shrink=1
   for(let k=1;k<=12;k++){
    const u=k/12,x=s.x+u*(pos.x-s.x),z=s.z+u*(pos.z-s.z)
    const c=tunnel(x,z),floor=s.floorAt(x,z)
    let py=s.y+1.13+u*(pos.y-s.y-1.13)
    if(floor>py-.79&&u>.08)pos.y+=(floor+.79-py)/u
    const overhang=s.waveRoof(x,z)
    if(py>overhang-.75){shrink=Math.max(.13,(k-1)/12);break}
    if(!s.upper&&c&&py<canopy(c,x,z)+6&&py>canopy(c,x,z)-1.08||inside&&!c&&x>inside.a&&x<inside.b){
     shrink=Math.max(.14,(k-1)/12);break
    }
   }
   if(shrink<1)pos.lerp(look,1-shrink)
   pos.y=Math.max(pos.y,s.floorAt(pos.x,pos.z)+1.62)
   pos.y=Math.min(pos.y,s.waveRoof(pos.x,pos.z)-.52)
   const shell=tunnel(pos.x,pos.z)
   if(!s.upper&&shell&&(inside||pos.y<canopy(shell,pos.x,pos.z)+3))pos.y=Math.min(pos.y,canopy(shell,pos.x,pos.z)-.94)

   if(!photo.on){
    for(const x of bridgeX){
     if(Math.abs(pos.x-x)<2.35&&Math.abs(pos.z-bend(x))<9.8)pos.y=Math.min(pos.y,3.19)
    }
   }
  }
  if(panoramic){
   const y=s.y+(photo.lift??18)
   const eye=s.inCave?Math.min(y,canopy(s.inCave,s.x,s.z)-1.4):y
   camera.position.set(s.x,eye,s.z)
   const tilt=clamp(photo.lensPitch??photo.pitch,-1.54,1.54)
   camera.lookAt(s.x-sin(az)*cos(tilt),eye-sin(tilt),s.z-cos(az)*cos(tilt))
  }else if(ski&&ski.aim<.14){
   // Keep the boom safely above the terrain, but aim independently into the sky.
   const horizontal=Math.hypot(camera.position.x-look.x,camera.position.z-look.z)
   // On a steep descent the crest behind the rider can raise the camera.
   // Ease the aim down by that extra lift only, fading out for manual sky views.
   let dip=0
   if(!photo.on&&inSurf(s.x,s.z)&&s.ground){
    const lift=camera.position.y-(s.y+1.13+dist*sin(pitch))
    dip=clamp(lift-.12,0,.25*horizontal)*clamp((ski.aim+.47)/.35,0,1)*clamp((.14-ski.aim)/.1,0,1)*.84
   }
   camera.lookAt(look.x,camera.position.y-horizontal*Math.tan(ski.aim)-dip,look.z)
  }else camera.lookAt(look)
  camera.near=.09;camera.far=s.ski?1120:180;camera.aspect=aspect
  baseCamera.aspect=aspect;baseCamera.near=camera.near;baseCamera.far=camera.far
  baseCamera.fov=panoramic?2*Math.atan(.55*photo.zoom)*180/PI:ski?ski.fov:Math.atan(height/(dist*2))*360/PI;baseCamera.updateProjectionMatrix()
  ortho.left=-(ortho.right=height*aspect/2);ortho.top=-(ortho.bottom=-height/2);ortho.near=.09;ortho.far=camera.far;ortho.updateProjectionMatrix()
  for(let j=0;j<16;j++)camera.projectionMatrix.elements[j]=(1-f)*baseCamera.projectionMatrix.elements[j]/dist+f*ortho.projectionMatrix.elements[j]
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.updateMatrixWorld()
  windowSize.value.set(canvas.width,canvas.height)
  heroUV.value.copy(lumi.position);heroUV.value.y+=.76
  groundCut.value=s.ski?-.059:winter?-.105:-2
  eyeDepth.value=photo.on||f>.001?-1:-heroUV.value.clone().applyMatrix4(camera.matrixWorldInverse).z/dist
  heroUV.value.project(camera);heroUV.value.x=(heroUV.value.x+1)*canvas.width/2;heroUV.value.y=(heroUV.value.y+1)*canvas.height/2
  if(bg)bg.offset.x=(1-bg.repeat.x)*(.52+.38*sin(az+1.65)+.08*sin(s.x*.21))
  if(bg)bg.offset.y=clamp(1-bg.repeat.y-.05-(pitch-.2)*.48-.1*f,0,1-bg.repeat.y)
  scene.backgroundIntensity=night?.21+.41*restore:.96+.15*restore
  scene.fog.density=(.035-.031*f)*(photo.final?.55:1)
  scene.fog.color.lerp(new T.Color(night?0x447590:[0xffe4bb,0xffc791,0xded5ff,0x95e7ef,0xffcfaf][s.i]),dt*2)
  hemi.intensity=night?1:1.34;hemi.color.lerp(new T.Color(night?0xb1bfff:[0xe3f5ff,0xfff2da,0xc7d1ff,0xc2fafc,0xffdbc8][s.i]),.055)
  sun.intensity=(night?1.12:2.91)+restore*.65;rim.intensity=night?.54:1.24
  sun.color.lerp(new T.Color(night?0xadcfff:[0xffedc4,0xffce8a,0xffdeff,0xe2fffa,0xffc494][s.i]),.055)
  sun.position.set(cx+6,16+s.y,cz-12);sun.target.position.set(cx,s.y,cz)
  lantern.distance=2.26;lantern.color.set(0xff9224);lantern.position.copy(lumi.position);lantern.position.y+=.46;lantern.position.z-=.49;lantern.intensity=night?2:1
  dust.position.set(cx,s.y,cz)
  renderer.localClippingEnabled=f>.76
  if(s.ski){
   const distant=alpineEase(75,158,Math.hypot(s.x,s.z))
   const cave=s.inCave,depth=cave?alpineEase(0,13,Math.min(s.x-cave.a,cave.b-s.x)):0
   scene.fog.color.set(s.dusk?0x394977:0xc6d9e6)
   scene.fog.density=panoramic?(s.dusk?.0039:.0032):(s.dusk?.012:.01)*(1-.56*distant)
   if(lite)scene.fog.density*=1.26
   if(depth){scene.fog.color.lerp(new T.Color(cave.z<0?0x49348d:0x076690),depth);scene.fog.density+=depth*.013}
   hemi.color.set(s.dusk?0x899de7:0xb2d2f6);hemi.intensity=s.dusk?.98:1.57
   sun.color.set(s.dusk?0x93c8ff:0xffd3a1);sun.intensity=s.dusk?1.18:2.04
   sun.position.set(cx+21,s.y+10.3,cz-7)
   rim.intensity=s.dusk?.43:.48
   sun.intensity*=1-depth*.88;hemi.intensity*=1-depth*.57;rim.intensity*=1-depth*.78
   lantern.intensity=(s.dusk?3:.9)+depth*5;lantern.distance=2.26+depth*2.8;dust.material.size=.089
   if(panoramic)lantern.intensity=0
   realms[level].draw(s,t,restore,yaw,panoramic)
  }else if(level){
   scene.backgroundIntensity=1
   scene.fog.density=photo.final?.016:.025
   scene.fog.color.set(winter?0x3f6798:0x755099)
   hemi.color.set(winter?0xbcdcff:0xe1c7ff)
   hemi.intensity=winter?1.54:1.86
   sun.color.set(winter?0xffdfc8:0xffdaef)
   sun.intensity=(winter?1.96:2.05)+restore*.66
   rim.intensity=1.45
   scene.background=realms[level].sky
   const pano=realms[level].panorama
   if(!winter&&pano?.ready){
    const wide=clamp(aspect*.373,.44,.97),h=Math.min(1,wide*2.50/aspect)
    pano.repeat.set(wide,h)
    pano.offset.set(.5-.5*wide+.19*sin(-az-PI/2)+.048*sin(.1*s.x)+.096,clamp(1-h-.5*pitch,0,1-h))
    scene.background=pano;scene.fog.color.set(0x526e9a);scene.fog.density=s.lake?.035:.022
    hemi.color.set(0xc9e6ff);hemi.intensity=1.63;sun.color.set(0xffd694);sun.intensity=2.46
   }
   if(winter&&pano?.ready&&!s.wet){
    const wide=clamp(aspect*.39,.4,.98)
    pano.repeat.set(wide,Math.min(1,wide*2.5/aspect))
    pano.offset.x=.5-.5*wide+.23*sin(-az-PI/2)+.12*sin(s.x*.061)
    pano.offset.y=clamp(.14-pitch*.55,0,1-pano.repeat.y)
    scene.background=pano
    scene.fog.color.set(0x48628d);scene.fog.density=photo.final?.018:.027
    hemi.color.set(0x94aeee);hemi.intensity=1.07
    sun.color.set(0xb1d5ff);sun.intensity=1.73;rim.intensity=.91;rim.color.set(0xffaf56)
   }
   if(s.wet){
    scene.fog.density=.079;scene.fog.color.set(0x073647);scene.background=scene.fog.color
    hemi.color.set(0x51aaa7);hemi.intensity=.89;sun.color.set(0x77dfea);sun.intensity=1.24;rim.intensity=.4
    lantern.distance=5.8;lantern.intensity=15;lantern.color.set(0xb5ffef)
    lantern.position.x+=1.3*cos(s.yaw);lantern.position.z+=1.3*sin(s.yaw)
   }
   realms[level].draw(s,t,restore)
  }else{
   forest.cull(s,t,f,cx,cz,offset,photo,restore)
  if(f>.99)lumi.position.z=7
  }
  if(photo.wide)scene.fog.density*=.68
  if(s.freeze>0){sun.color.set(0xa4e4ff);rim.color.set(0x65e3ff)}
  else rim.color.set(level===2?0x92d4ff:0xffdb86)
  if(panoramic){
   renderer.setRenderTarget(null);renderer.render(scene,camera)
  }else finishFrame(dist,f,s.i,s.hit,night,restore)
 }
 function budget(){
  sun.castShadow=renderer.shadowMap.enabled=!!q.shadow
  sun.shadow.mapSize.setScalar(shadowSize()||1)
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  for(const m of [slate,timber,moss]){
   m.bumpMap=lite?null:m.map;m.needsUpdate=true
  }
  if(!postEnabled()&&screen.width>1){screen.setSize(1,1);screen.dispose()}
  resize()
 }
 function setQuality(next){
  if(next!==-1&&!profiles[next])return
  pref=next
  try{localStorage.setItem(key,String(next))}catch{}
  const id=pref<0?fallback:pref
  if(id===idx)return
  if(lite!==profiles[id].lite){unload();refreshTiles(profiles[id].lite)}
  idx=id;q=profiles[idx];lite=q.lite
  budget()
 }
 budget()
 return {draw,resize,renderer,bones,scene,camera,setQuality,unload,get index(){return idx},get preset(){return pref},get profile(){return q}}
}

