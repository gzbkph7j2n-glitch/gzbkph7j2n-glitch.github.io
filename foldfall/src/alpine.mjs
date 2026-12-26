import {cluster} from './skate-batch.mjs'
import {inSurf} from './swell.mjs'
import {breaker} from './breaker.mjs'
import {highlands} from './relief.mjs'
import {coast} from './range.mjs'
import {scenic} from './scenic.mjs'
import * as T from './vendor/three.module.min.js'
import {height,iceDistance,bridgeX,bend,cabins,forest,arches} from './powder.mjs'
import {winterArt,borough} from './noel.mjs'
const {min,max,hypot,sin,cos,PI,abs}=Math
const fir=0x173951,snow=0xeff9ff,red=0xcf2942,oak=0x763e2d,brass=0xe29a44,lamp=0xffdb83
export function alpine(K){
 const {scene,camera,renderer,group,box,mesh,cyl,rock,orb,glow,batch,texture,rand,metal,timber,lite,beam}=K
 const root=group(scene),sky=new T.Color(0xbce8ff)
 K.shared=new Set(K.core)
 const art=winterArt(K)
 const detail=new T.OctahedronGeometry(1)
 const dot=(p,x,y,z,r,c,lit=true)=>mesh(p,detail,c,x,y,z,r,r,r,lit)
 const ring=(p,x,y,z,r,w,c,mat)=>mesh(p,new T.TorusGeometry(r,w,5,24),c,x,y,z,1,1,1,mat)
 const {store}=borough(K,art,{dot,ring})
 const dusk={value:0},time={value:0},shoreSky={value:0}
 const noise=texture(256,256,(g,w,h)=>{
  const im=g.createImageData(w,h)
  for(let i=0;i<im.data.length;i+=4)im.data.set([rand(0,255),rand(0,255),rand(0,255),255],i)
  g.putImageData(im,0,0)
 })
 noise.colorSpace=T.NoColorSpace;noise.wrapS=noise.wrapT=T.RepeatWrapping
 const dome=new T.Mesh(new T.SphereGeometry(990,48,24),new T.ShaderMaterial({
  depthWrite:false,side:T.BackSide,uniforms:{dusk,time,shoreSky,noise:{value:noise}},
  vertexShader:`varying vec3 skyDir;
   void main(){skyDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float dusk,time,shoreSky;uniform sampler2D noise;varying vec3 skyDir;
  float field(vec2 p){
    return .56*texture2D(noise,p*.0039).r+.26*texture2D(noise,p*.009).g+.13*texture2D(noise,p*.021).b+.05*texture2D(noise,p*.052).g;}
  void main(){
   vec3 r=normalize(skyDir);
   float a=max(0.,r.y);
   vec2 p=r.xz/(a+.15);
   vec3 day=mix(vec3(.85,.691,.57),vec3(.051,.268,.55),smoothstep(.0,.6,a));
   float clouds=smoothstep(.46,.7,field(p*3.1+time*.014));
   day=mix(day,vec3(1.,.868,.798),clouds*.54);
   float aurora=exp(-abs(a-.37-.109*sin(5.*r.z+time*.22)-.12*cos(9.*r.x)) *11.);
   vec3 night=mix(vec3(.274,.216,.468),vec3(.004,.017,.077),smoothstep(.0,.44,a));
   night+=vec3(.009,.66,.51)*aurora*(.41+.42*field(p*13.)+.09*sin(r.z*370.));
   night+=smoothstep(.985,1.,texture2D(noise,r.xz*.87+r.yy*.79).g)*2.;
   vec3 color=mix(day,night,dusk);
   float dist=distance(r,normalize(vec3(1.,.49,-.33)));
   color+=(1.-shoreSky)*mix(vec3(1.,.62,.237),vec3(.27,.46,.74),dusk)*(exp(-dist*7.)*.54+.69*exp(-dist*24.)+1.-smoothstep(.041,.044,dist));
   // Successive snow ridges with shaded gullies surround the full valley.
   vec2 bearing=normalize(r.xz+vec2(1.e-6));
   for(int i=0;i<3;i++){
    float k=float(i),u=bearing.x*6.+bearing.y*5.+k*53.;
    vec2 arc=bearing*(5.+k*2.)+vec2(31.*k,47.*k);
    float ridge=.032+.066*(2.-k)+.054*sin(.92*u)+.024*cos(u*2.1)+.109*(field(arc)-.49);
    ridge*=mix(1.,.20,shoreSky);
    if(r.y<ridge){
     float face=field(arc*6.+vec2(r.y*25.,r.y*8.));
     float edge=smoothstep(.47,.59,face+.145*cos(u*2.1));
     vec3 peak=mix(vec3(.317,.45,.674),vec3(1.,.91,.87),edge);
     peak=mix(peak,vec3(.13,.26,.45),clamp(.21*k+2.6*(ridge-r.y),0.,.86));
     color=mix(peak,vec3(.028,.08,.177)+peak*.127,dusk);
     color=mix(color,mix(vec3(.78,.804,.91),vec3(.108,.14,.28),dusk),.28+.4*(1.-smoothstep(0.,.2,r.y)));
    }
   }
   vec3 horizon=mix(vec3(.565,.694,.791),vec3(.041,.067,.184),dusk);
   color=mix(horizon,color,smoothstep(-.033,.085,r.y));
   float sunD=distance(r,normalize(vec3(.93,.203,.351)));
   vec3 skyTint=mix(vec3(1.,.42,.18),vec3(.97,.39,.53),dusk);
   color+=shoreSky*(skyTint*(.45*exp(-sunD*4.)+.21*exp(-max(r.y,0.)*8.))+vec3(1.,.91,.67)*(1.-smoothstep(.055,.057,sunD)));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`
 }))
 root.add(dome);dome.renderOrder=100

 const updateScenic=scenic(K,root)
 const mirror=lite?null:new T.WebGLRenderTarget(512,256,{minFilter:T.LinearFilter})
 const water=group(root),updateWave=breaker(water,lite,noise,dusk)
 const glass={tideTime:time,iceView:{value:mirror?.texture||noise},iceScreen:{value:new T.Vector2()},iceWeight:{value:0}}
 const high=highlands(root,K,noise,dusk,glass),hill=high.land
 const reflected=new T.PerspectiveCamera()
 const ice=new T.Mesh(new T.PlaneGeometry(144,94),new T.ShaderMaterial({
  uniforms:{wide:{value:0},dusk,noise:{value:noise},reflection:{value:mirror?.texture||noise},resolution:{value:new T.Vector2()}},
  vertexShader:`varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
  fragmentShader:`uniform sampler2D noise,reflection;uniform float dusk,wide;uniform vec2 resolution;varying vec3 world;
  void main(){
   vec2 xy=world.xz;
   vec3 view=normalize(cameraPosition-world);
   vec3 rough=texture2D(noise,xy*.0039).rgb;
   vec3 micro=texture2D(noise,xy*.14).rgb;
   vec2 q=xy*.595+(rough.xy-.5)*.17;
   vec2 f=fract(q),b=floor(q);
   float nearest=3.,second=3.;
   vec3 seed=vec3(.1);
   for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 cell=vec2(float(i),float(j));
    vec3 rnd=texture2D(noise,(cell+b+.5)/256.).rgb;
    vec2 v=cell+.5+.76*(rnd.xy-.5)-f;
    float d=dot(v,v);
    if(d<nearest){second=nearest;nearest=d;seed=rnd;}
    else second=min(second,d);
   }
   float lines=1.-smoothstep(.002,.018,second-nearest);
   float flakes=(1.-smoothstep(.076,.135,nearest)) *smoothstep(.54,.98,seed.z);
   vec3 glaze=mix(vec3(.021,.157,.244),vec3(.071,.419,.492),rough.r);
   glaze+=vec3(.44,.64,.71)*(.14*lines+.39*flakes+.12*micro.r);
   vec2 uv=gl_FragCoord.xy/resolution;
   uv.y=1.-uv.y;
   vec3 refl=${lite?'vec3(.59,.8,1.)*(1.-dusk*.8)':'texture2D(reflection,uv+(rough.gb-.5)*.011+(micro.rg-.5)*.002).rgb'};
   refl=mix(refl,vec3(.43,.66,.87)*(1.-dusk*.8),wide);
   float rim=pow(1.-clamp(view.y,0.,1.),3.);
   vec3 outC=mix(glaze*(1.-.68*dusk),refl,.17+.63*rim);
   outC+=vec3(1.,.8,.55)*pow(max(0.,dot(view,normalize(vec3(-1.,.23,.31)))),126.)*(1.-dusk*.81)*(.13+rough.r);
   gl_FragColor=vec4(outC,1.);
   #include <colorspace_fragment>
  }`
 }))
 ice.rotation.x=-PI/2;ice.position.set(37,.007,0);root.add(ice)
 // Share two pine meshes over the snowfield. Separate instances keep shadows cheap.
 const pine=group(root)
 for(let row=0;row<5;row++){
  const r=2.02-row*.34,h=1.1+row*1.21
  cyl(pine,0,h+.48,0,.061,r,2.78,fir,9)
  for(let k=0;k<7;k++){
   const a=k*2*PI/7+row*1.9,b=group(pine,0,h,0);b.rotation.y=a
   const len=rand(.84,1.15)*r
   rock(b,0,0,len*.63,r*.45,.42,len*.66,k%2?0x104855:fir).rotation.x=.43
   rock(b,0,.31,len*.66,r*.43,.402,len*.639,snow).rotation.x=.49
  }
 }
 cyl(pine,0,.69,0,.175,.28,1.9,oak,8)
 batch(pine)
 const tr=new T.Object3D(),far=group(root)
 for(let j=0;j<4;j++){
  let u=2.21-.418*j
  cyl(far,0,1.57+j*1.46,0,.05,u,2.8,fir,6)
  cyl(far,0,2+j*1.46,0,.06,u*.94,2.66,snow,6)
  if(!lite)for(let m=0;m<3;m++){
   const a=m*2*PI/3+j*1.03
   const b=group(far,0,2+j*1.46,0);b.rotation.y=a
   mesh(b,detail,snow,0,-.68,1.02*u,.429*u,.417,u*.549).rotation.x=.58
  }
 }
 batch(far)
 // Build each tree transform once. Bins keep the exact radial LOD tests but
 // avoid scanning the entire map or uploading the entire forest every turn.
 const forestBins=new Map(),binWidth=52
 for(const [x,z,h] of forest){
  const a=Math.floor(x/binWidth),b=Math.floor(z/binWidth),key=a*128+b
  if(!forestBins.has(key))forestBins.set(key,{a,b,items:[],lods:null})
  tr.position.set(x,height(x,z)-.19,z);tr.scale.setScalar(h/7.47);tr.rotation.y=x;tr.updateMatrix()
  forestBins.get(key).items.push({x,z,h,matrix:tr.matrix.clone()})
 }
 pine.removeFromParent();far.removeFromParent()
 const sources=[pine,far]
 for(const source of sources)for(const m of source.children)K.shared.add(m.geometry)
 function allocate(bin){
  return sources.map(source=>source.children.map(part=>{
   const inst=new T.InstancedMesh(part.geometry,part.material,bin.items.length)
   inst.castShadow=inst.receiveShadow=source===pine&&!lite
   inst.instanceMatrix.setUsage(T.DynamicDrawUsage)
   inst.matrixAutoUpdate=false;root.add(inst);K.shared.add(inst)
   return inst
  }))
 }
 let prevX=-10000,prevZ=0
 function pines(s,wide){
  if(pines.wide===wide&&hypot(s.x-prevX,s.z-prevZ)<1.3 && Math.abs(s.yaw-(pines.yaw??0))<.13)return
  pines.wide=wide;pines.yaw=s.yaw
  prevX=s.x;prevZ=s.z
  const reach=wide?(lite?150:245):lite?82:135
  const ax=camera.position.x-s.x,az=camera.position.z-s.z,divisor=ax*ax+az*az||1
  for(const bin of forestBins.values()){
   const dx=(bin.a+.5)*binWidth-s.x,dz=(bin.b+.5)*binWidth-s.z
   if(dx*dx+dz*dz>(reach+binWidth*.708)**2){
    if(bin.lods)for(const list of bin.lods)for(const o of list)o.visible=false
    continue
   }
   const lods=bin.lods??=allocate(bin),counts=[0,0]
   for(const {x,z,h,matrix} of bin.items){
    const r2=(x-s.x)**2+(z-s.z)**2
    if(r2>reach*reach)continue
    if(!wide&&r2<256){
     const u=max(0,min(1,((x-s.x)*ax+(z-s.z)*az)/divisor))
     if(u>.02&&hypot(x-s.x-u*ax,z-s.z-u*az)<h*.28)continue
    }
    const lod=r2<(lite?14:23)**2?0:1
    for(const o of lods[lod])o.setMatrixAt(counts[lod],matrix)
    counts[lod]++
   }
   for(let i=0;i<2;i++)for(const o of lods[i]){
    o.count=counts[i];o.visible=o.count>0
    if(!o.visible)continue
    o.instanceMatrix.clearUpdateRanges();o.instanceMatrix.addUpdateRange(0,o.count*16)
    o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere()
   }
  }
 }
 const hamlet=[]
 for(const [x,z,a,j] of cabins){
  const home=group(root)
  store(home,x,height(x,z)-.4,z,a,j,.98)
  hamlet.push({home,x,z})
 }
 const objects=group(root)
 for(const x of bridgeX){
  const bridge=group(objects,x,0,bend(x))
  const rise=z=>3.01+2.395*cos(PI*z/27)
  for(let d of [-1,1]){
   for(let k=-13;k<=13;k++){
    if(d===1)box(bridge,0,rise(k),k,3.46,.232,1.036,oak,timber).rotation.x=.278*sin(k*PI/27)
    if(k!==13){
     const rod=(y,r,c)=>beam(bridge,[1.48*d,rise(k)+y,k],[1.48*d,rise(k+1)+y,k+1],r,c)
     rod(-.2,.242,oak);rod(1.04,.11,oak);rod(1.154,.091,snow);rod(.281,.061,brass)
     if(k%2===0){rod(.64,.041,red);dot(bridge,1.52*d,rise(k)+.59,k,.108,lamp)}
    }
    box(bridge,1.48*d,rise(k)+.528,k,.135,1.22,.14,oak,timber)
    if(k<13){
     let h=rise(k)-.41-.57*abs(sin(PI*(k+1)/6))
     const u=rise(k+1)-.41-.57*abs(sin(PI*(k+2)/6))
     beam(bridge,[1.62*d,h,k],[1.62*d,u,k+1],.087,fir)
     for(let j=0;j<3;j++)dot(bridge,1.67*d,h+(u-h)*j/3,k+j/3,.077,j===1?0xffae31:lamp)
     if((k+1)%6===0){dot(bridge,1.69*d,h-.27,k,.237,red,false);dot(bridge,1.69*d,h-.52,k,.07,lamp)}
    }
    if(k%6===0){
     const y=rise(k)+1.475
     cyl(bridge,1.48*d,y,k,.158,.193,.627,lamp,6,true)
     cyl(bridge,1.48*d,y+.429,k,.036,.345,.292,red,8)
     dot(bridge,1.48*d,y+.617,k,.079,lamp)
    }
   }
   for(let e of [-1,1]){
    box(bridge,d*1.29,1.47,10*e,.6,5.19,.61,oak,timber)
    beam(bridge,[d*1.29,.08,10*e],[d*1.29,4.96,5*e],.235,oak)
    for(let k=0;k<4;k++){rock(bridge,d*1.22,.33+k*.47,e*10,.944,.537,.941,0x59687d);rock(bridge,d*1.22,.69+k*.47,e*10,.897,.29,.944,snow)}
   }
  }
 }
 // Hollow glacial arches cross the lake, with suspended prisms and mineral ribs.
 for(const [x,z,a] of arches){
  const g=group(objects,x,0,z);g.rotation.y=-a
  for(let k=0;k<=22;k++){
   const v=PI*k/22,u=5.64*cos(v),y=7.52*sin(v)
   const q=group(g,0,y,u);q.rotation.x=v
   const tint=[0x3facbe,0x69c7e7,0x95e4ee,0x428bc0][k%4]
   rock(q,0,0,0,rand(1.51,2.43),1.914,rand(.87,1.57),tint)
   rock(q,0,0,.93,1.591,1.62,.91,snow)
   if(k>4&&k<19){
    cyl(g,.795,y-1.07,u,.396,.026,rand(1.1,2.76),0xb9ffff,5)
    dot(g,-.87,y-1.28,u,.115,0x8cffff)
    if(k%3===0)glow(g,-2.43,y-1.396,u,3.2,0x68fcff)
    for(let t=0;t<3;t++){
     const f=(k+t/3)*PI/22
     dot(g,-1.5,7.22*sin(f),5.07*cos(f),.12,0xbfffff)
    }
   }
  }
 }
 for(let k=0;k<175;k++){
  const x=rand(-26,93),z=rand(-44,44),d=iceDistance(x,z)
  if(abs(d)>2.58)continue
  rock(objects,x,height(x,z)-.157,z,1.24,.388,.974,snow)
 }
 // Red and ivory aerostats drifting over the lake.
 const fleet=[]
 for(let k=0;k<5;k++){
  const balloon=group(root),shape=group(balloon)
  for(let j=0;j<12;j++){
   const a=j*PI/6
   const stripe=new T.SphereGeometry(1,4,12,a,PI/6,0,PI*.91)
   mesh(shape,stripe,j%2?0xffecb6:k%2?0xb83344:0x128397,0,0,0,3.249,4.38,3.249)
   if(j%3===0)beam(shape,[1.41*sin(a),-3.42,1.41*cos(a)],[.62*sin(a),-5.42,.62*cos(a)],.043,oak)
  }
  cyl(shape,0,-5.69,0,.89,.696,.899,oak,8,timber)
  dot(shape,0,-4.3,0,.453,lamp)
  batch(shape);glow(balloon,0,-4.4,0,2.97)
  fleet.push(balloon)
 }
 const ribbons=[]
 for(let k=0;k<3;k++){
  const kite=group(root),wings=[]
  for(const d of [-1,1]){
   const wing=group(kite)
   for(let j=0;j<8;j++){
    let frac=j/8
    const blade=rock(wing,d*(.24+j*.342),.06*j,-frac*frac*1.85,.346,.128,1.4-.13*j,0x73ffd8,true)
    blade.rotation.y=d*.43
    dot(wing,d*(.24+j*.342),.09*j,-frac*frac*1.85-1.57+.127*j,.081,lamp)
   }
   batch(wing);wings.push(wing)
  }
  const tail=group(kite)
  for(let j=0;j<36;j++)dot(tail,sin(j*.23)*j*.028,-j*.037,-j*.236,.132-j*.0028,j%4?0x96fff2:lamp)
  batch(tail);glow(kite,0,0,0,6.2,0x60eaff)
  ribbons.push({kite,wings})
 }
 batch(objects);cluster(objects,40)
 const skis=group(root)
 for(let d of [-1,1]){
  const q=group(skis,.227*d,.039,0)
  box(q,0,0,0,.174,.073,2.23,red)
  box(q,0,.041,0,.059,.02,2.211,brass,metal)
  box(q,0,.079,1.239,.17,.073,.339,red).rotation.x=-.514
  box(q,0,.064,0,.206,.132,.446,0x162138)
 }
 batch(skis)
 const board=group(root)
 // A single upturned runner replaces the paired blades on the breakers.
 for(let i=-12;i<=12;i++){
  const k=i/13,w=.59*Math.sqrt(1-k*k)
  box(board,0,.035+.19*k**4,k*1.91,w*2,.13,.167,0x143858).rotation.x=-.42*k**3
  for(const d of [-1,1])box(board,d*w,.041+.19*k**4,k*1.91,.074,.116,.18,0x68ffe7,true)
  box(board,0,.109+.19*k**4,k*1.91,.093,.027,.161,0xffc254,true)
 }
 batch(board)
 // Keep the deck opaque when the chase camera is low behind the rider.
 for(const part of board.children)part.material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:1})

 const wakeGeo=new T.BufferGeometry(),wakePos=new T.BufferAttribute(new Float32Array(270),3)
 wakeGeo.setAttribute('position',wakePos)
 const wake=new T.Points(wakeGeo,new T.PointsMaterial({color:0xe5fcff,size:.107,transparent:true,opacity:.83,depthWrite:false}))
 wake.frustumCulled=false;root.add(wake)
 const tracks=new T.BufferGeometry(),nb=114,pts=new Float32Array(nb*12),idx=[]
 for(let i=1;i<nb;i++)for(let d of [0,2]){
  let k=i*4+d;idx.push(k-4,k-3,k,k,k-3,k+1)
 }
 tracks.setAttribute('position',new T.BufferAttribute(pts,3));tracks.setIndex(idx)
 const grooves=new T.Mesh(tracks,new T.MeshBasicMaterial({color:0x7ab2d0,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}));grooves.frustumCulled=false;root.add(grooves)
 let serial,lastX=0,lastZ=0,filled=0,frame=0,lastDusk,lastSerial
 const view=new T.Vector3()
 function draw(s,t,restore,yaw,wide=false){
  const surfing=inSurf(s.x,s.z)
  skis.visible=grooves.visible=!wide&&!surfing
  board.visible=surfing&&!wide
  wake.visible=board.visible&&s.ground&&s.speed>5
  ice.material.uniforms.wide.value=wide?1:0
  high.update(s,wide);pines(s,wide);updateScenic(s,wide);time.value=s.env;dusk.value=s.dusk?1:0;shoreSky.value=coast(s.x,s.z)
  ribbons.forEach(({kite,wings},i)=>{
   kite.visible=true
   const phi=t*.194+i*.44
   kite.position.set(54+18*sin(phi),10+2*i+2*cos(phi*3),13+15*cos(phi))
   kite.rotation.y=PI/2+phi
   wings[0].rotation.z=sin(t*2+i)*.48;wings[1].rotation.z=-wings[0].rotation.z
  })
  dome.position.copy(camera.position)
  for(let k=0;k<fleet.length;k++)fleet[k].position.set(-23+k*26,20+4*(k%3)+sin(t*.56+k),(-1)**k*(19+sin(t*.073+k)*8))
  skis.position.set(s.x,s.y+.03,s.z)
  const [a,b]=s.dir
  const incline=max(-.73,min(.73,Math.atan2(s.floorAt(s.x+.55*a,s.z+.55*b)-s.floorAt(s.x-.55*a,s.z-.55*b),1.1)))
  skis.rotation.set(s.ground?-incline:-.23,yaw,s.bank*.29,'YXZ')
  if(surfing){
   board.position.copy(skis.position);board.rotation.copy(skis.rotation)
   board.rotation.z+=.54*Math.atan2(s.floorAt(s.x+.46*b,s.z-.46*a)-s.floorAt(s.x-.46*b,s.z+.46*a),.92)
   if(wake.visible){
    for(let j=0;j<90;j++){
     const u=(s.env*2.9+j*.137)%1,d=(j%2?1:-1)*(.54+u*(.92+.47*sin(j)))
     wakePos.setXYZ(j,s.x+d*b-a*4.1*u,s.y+.1+u*(1-u)*(2.7+2*sin(j*3)),s.z-d*a-b*4.1*u)
    }
    wakePos.needsUpdate=true
   }
   filled=0;tracks.setDrawRange(0,0);lastX=s.x;lastZ=s.z
  }
  if(hypot(s.x-lastX,s.z-lastZ)>.13||s.serial!==serial||!s.ground){
   if(serial!==s.serial||!s.ground){filled=0;serial=s.serial}
   else if(hypot(lastX-s.x,lastZ-s.z)>.129){
    pts.copyWithin(12,0,pts.length-12)
    for(let k=0;k<4;k++){
     const d=[-.298,-.184,.184,.298][k],x=s.x+b*d,z=s.z-a*d
     pts.set([x,s.floorAt(x,z)+.094,z],k*3)
    }
    filled=min(nb,filled+1)
    tracks.attributes.position.needsUpdate=true
   }
   tracks.setDrawRange(0,max(0,filled-1)*12)
   lastX=s.x;lastZ=s.z
  }
  for(const {home,x,z} of hamlet){
   const ax=camera.position.x-s.x,az=camera.position.z-s.z
   const u=max(0,min(1,((x-s.x)*ax+(z-s.z)*az)/(ax*ax+az*az||1)))
   home.visible=(wide||u===0||hypot(x-s.x-u*ax,z-s.z-u*az)>3.45)&&hypot(s.x-x,s.z-z)<(wide?238:lite?54:92)
  }
  ice.material.uniforms.resolution.value.set(renderer.domElement.width,renderer.domElement.height)
  ice.visible=hypot(s.x-35,s.z)<(wide?420:212)
  water.visible=s.x>115&&s.z>80
  if(water.visible)updateWave(s)
  const ocean=coast(s.x,s.z)>.6
  const canal=s.z>143&&s.z<309&&s.x< -56&&s.x> -655&&Math.abs(s.y-58)<18
  glass.iceScreen.value.copy(ice.material.uniforms.resolution.value)
  glass.iceWeight.value=(canal||ocean)&&!wide&&mirror?1:0
  if(!wide&&mirror&&(ice.visible||canal||ocean)&&(frame++%2===0||draw.wasWide||draw.canal!==canal||lastDusk!==s.dusk||lastSerial!==serial||Math.abs(s.yaw-(draw.prev??0))>.12)){
   draw.prev=s.yaw
   lastDusk=s.dusk;lastSerial=serial
   draw.canal=canal
   reflected.copy(camera);reflected.position.y=(canal?116:ocean?96:0)-camera.position.y
   camera.getWorldDirection(view);view.y*=-1;reflected.lookAt(view.add(reflected.position))
   dome.position.copy(reflected.position)
   const old=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate
   const lake=ice.visible
   ice.visible=hill.visible=grooves.visible=false;renderer.shadowMap.autoUpdate=false
   renderer.setRenderTarget(mirror);renderer.render(scene,reflected)
   renderer.setRenderTarget(old);renderer.shadowMap.autoUpdate=auto
   ice.visible=lake;hill.visible=true;grooves.visible=skis.visible;dome.position.copy(camera.position)
  }
  draw.wasWide=wide
 }
 return {root,sky,draw,extra:[noise,mirror,art.sky,art.enamel,art.glass,art.glass.map,art.enamel.map,...[...K.shared].filter(a=>!K.core.has(a))]}
}

