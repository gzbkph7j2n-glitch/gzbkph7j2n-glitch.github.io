import * as T from './vendor/three.module.min.js'
import {trees,east,west,walkY,walkZ,rail} from './skyway.mjs'
import {height} from './range.mjs'

const {PI,sin,cos,abs,hypot}=Math,tau=2*PI
const snow=0xe6f8ff,ice=0x82cdff,gilt=0xffbd65,ivory=0xfff3ba,iron=0x34375d
const lights=[0x56f2ff,0xff75ba,0xba94ff],ribs=[0x267ba4,0x98307b,0x5a3ea7]
const mix=(A,B,t)=>A.map((v,i)=>v*(1-t)+B[i]*t)
const up=([x,y,z],h)=>[x,y+h,z]
const polar=(r,y,a)=>[r*cos(a),y,r*sin(a)]

// Emit the tapers directly into indexed vertex buffers. A tree has just two
// draw calls, one for painted metal & snow, one for programmable lights.
function framework(parent,solid,light){
 const parts=[0,1].map(()=>({p:[],c:[],i:[]})),color=new T.Color()
 function bar(A,B,r,c,R=r,lit=false,n=4){
  const {p,i,c:colors}=parts[+lit],base=p.length/3
  const dir=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize()
  const u=abs(dir.y)>.91?new T.Vector3(1,0,0):new T.Vector3(0,1,0)
  const v=new T.Vector3().crossVectors(dir,u).normalize()
  u.crossVectors(v,dir)
  color.set(c)
  for(let k=0;k<n;k++){
   const a=k*tau/n,ca=cos(a),sa=sin(a)
   const x=u.x*ca+v.x*sa,y=u.y*ca+v.y*sa,z=u.z*ca+v.z*sa
   p.push(A[0]+r*x,A[1]+r*y,A[2]+r*z,B[0]+R*x,B[1]+R*y,B[2]+R*z)
   for(let j=0;j<2;j++)colors.push(color.r,color.g,color.b)
   const a0=base+2*k,b0=base+2*((k+1)%n)
   i.push(a0,b0,b0+1,a0,b0+1,a0+1)
  }
 }
 function gem(P,r,h,c,lit=true){
  bar(up(P,-h),P,.003,c,r,lit,5);bar(P,up(P,h),r,c,.003,lit,5)
 }
 function finish(){
  parts.forEach(({p,c,i},j)=>{
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(i)
   if(!j)g.computeVertexNormals()
   const mesh=new T.Mesh(g,j?light:solid);parent.add(mesh)
  })
 }
 return {bar,gem,finish}
}

export function winterGarden(K,root){
 const {group,lite,texture}=K
 const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x10132d})
 const pulse={value:0},count={value:0}
 const light=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 light.onBeforeCompile=sh=>{
  sh.uniforms.beat=pulse;sh.uniforms.lamps=count
  sh.vertexShader='uniform float beat, lamps;\n'+sh.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   vec3 at=(modelMatrix*vec4(position,1.)).xyz;
   float wave=.5+.5*sin(.114*at.x+.17*at.y-.055*at.z+beat*1.75);
   float live=1.-smoothstep(0.,13.,abs(at.x+302.+29.*(lamps-1.)));
   vColor.rgb*=.83+.37*wave;
   if(lamps>.5)vColor.rgb+=vec3(1.,.54,.18)*pow(wave,3.)*(.63*live+step(5.9,lamps)*.84);
  `)
 }
 const starMap=texture(64,64,g=>{
  const grad=g.createRadialGradient(32,32,0,32,32,32)
  for(const [r,c] of [[0,'#ffffffff'],[.095,'#ffffffce'],[.27,'#ffffff59'],[.58,'#ffffff1c'],[1,'#ffffff00']])grad.addColorStop(r,c)
  g.fillStyle=grad;g.fillRect(0,0,64,64)
 })
 const points=[],colors=[],haze=[],hues=[],tmp=new T.Color()
 function spark(x,y,z,c,fog=false){
  const p=fog?haze:points,col=fog?hues:colors
  p.push(x,y,z);tmp.set(c);col.push(tmp.r,tmp.g,tmp.b)
 }
 function tree([x,z,h,R,id],j){
  const Y=height(x,z)-.29
  const rootTree=group(root,x,Y,z)
  const {bar,gem,finish}=framework(rootTree,solid,light)
  const N=lite?10:14,c=lights[id],paint=ribs[id],phase=j*1.64,base=.22*R
  const point=(t,a)=>polar(R*(.19+.81*t**1.88),h*(.56+.43*t)+(.29+.65*t)*sin(a*5+phase)*t,a)
  function band(r,y,w,col,lit=false){
   for(let i=0;i<2*N;i++)bar(polar(r,y,i*PI/N),polar(r,y,(i+1)*PI/N),w,col,w,lit)
  }
  // Ground-level planting terraces, mossy core and waist of the steel basket.
  bar([0,-3.4,0],[0,1,0],base*1.42,iron,base*1.38,false,2*N)
  bar([0,1,0],[0,h*.68,0],base*.96,0x194758,base*.65,false,N)
  band(base*1.41,.86,.15,gilt,true);band(base*1.38,1,.23,snow)
  band(.202*R,.59*h,.22,paint);band(.21*R,.62*h,.107,c,true)
  band(.32*R,.72*h,.15,ivory,true)
  // Snow catches inside each crown like a six-petalled winter bloom.
  bar([0,h*.66,0],[0,h*.73,0],R*.17,0x47788a,R*.335,false,2*N)
  bar([0,h*.73,0],[0,h*.75,0],R*.345,snow,.001,false,2*N)
  gem([0,h*.79,0],R*.076,h*.13,c)
  for(let n=0;n<12;n++){
   const a=n*tau/12+phase
   const P=polar(R*.06,h*.75,a),Q=polar(R*.28,h*(n%2?.79:.825),a)
   bar(P,mix(P,Q,.65),.28,n%2?snow:c,.74,n%2===0,6)
   bar(mix(P,Q,.65),Q,.74,n%2?snow:c,.01,n%2===0,6)
   gem(Q,.16,.44,ivory)
  }
  // Helical ribs enclose the living wall. Tufts of leaves catch snow between ribs.
  for(let k=0;k<N;k++){
   const a=k*tau/N+phase,step=tau/N
   const vine=t=>polar(base*(.863+.48*(1-t)**4+.06*sin(t*6)),.96+(h*.573-.96)*t,a-.66*(1-t))
   for(let l=0;l<7;l++){
    const A=vine(l/7),B=vine((l+1)/7)
    bar(A,B,.19,paint,.18)
    if(k%2===0)bar(A.map((v,i)=>i===1?v:v*1.06),B.map((v,i)=>i===1?v:v*1.06),.062,c,.062,true)
    for(let n=0;n<(lite?1:3);n++){
     const t=(l+(n+.7)/3.8)/7,ang=a-.66*(1-t)+.16
     const P=polar(base*(.89+.04*cos(l*5)+.16*(1-t)**3),h*.56*t+.96,ang)
     const Q=polar(base*(1.05+.13*cos(k*5+n)+.22*(1-t)**3),P[1]+1.06,ang+.19*sin(k+n*4))
     bar(P,Q,.55,[0x1e766e,0x4bb0ab,0x235476,0x548b97][(k+l+n)%4],.042)
     if((l+n+k)%2===0)bar(up(mix(P,Q,.39),.19),up(Q,.09),.375,snow,.072)
     if(n===0&&l%2===0)gem(Q,.137,.32,k%3?ivory:c)
    }
   }
   // An open, bell-shaped crown made of interlocking forks with rime on top.
   const A=vine(1),B=point(.29,a),C=point(.58,a+.115*step),D=point(.82,a),E=point(1,a)
   bar(A,B,.29,paint,.242);bar(B,C,.242,paint,.206)
   bar(C,D,.206,paint,.16);bar(D,E,.16,paint,.092)
   for(const d of [-1,1]){
    const F=point(.56,a+d*.5*step),G=point(.78,a+d*.5*step)
    const H=point(.951,a+d*.32*step),I=point(1.035,a+d*.5*step)
    bar(B,F,.145,paint,.1);bar(F,G,.15,c,.124,true)
    bar(C,G,.146,paint,.097);bar(G,H,.112,paint,.089)
    bar(D,H,.105,paint,.075);bar(H,I,.093,paint,.076)
    bar(up(D,.15),up(H,.13),.24,snow,.191)
    bar(up(G,.12),up(H,.11),.158,snow,.151)
    bar(up(C,.12),up(G,.13),.134,ice,.136)
    const V=point(.888,a+d*.163*step)
    bar(G,V,.069,c,.062,true);bar(V,E,.085,c,.069,true)
    bar(H,up(H,-.68-.89*abs(sin(j+k*6.7))),.154,ice,.005)
    gem(H,.17,.23,ivory)
    bar(up(H,.152),up(I,.105),.183,snow,.116)
    bar(H,E,.075,c,.052,true)
    if(d===1){
     bar(C,F,.096,paint);bar(F,point(.58,a+1.115*step),.096,paint)
     gem(I,.148,.42,ivory);spark(x+I[0],Y+I[1],z+I[2],c)
     const L=1.5+3.5*(.5+.5*sin(k*23+j)),tip=up(G,-L)
     bar(G,tip,.032,snow,.021,true)
     gem(tip,.19,.57,k%3?c:ivory)
     spark(x+tip[0],Y+tip[1],z+tip[2],c)
     bar(E,up(E,-.55-.81*abs(sin(k))),.166,ice,.008)
    }
   }
   bar(up(B,-.186),up(C,-.167),.128,c,.114,true)
   for(let l=0;l<5;l++){
    const a0=a+l*step/5
    const J=polar(R*.34,h*.72-.94*sin(l*PI/5),a0)
    gem(J,.156,.31,ivory)
    if(l===2)bar(J,up(J,-1.42),.147,ice,.001,true)
   }
   bar(up(C,-.167),up(D,-.145),.073,c,.045,true)
   // Inner cup, scalloped edge and a necklace of snow-covered floating planters.
   const P=polar(.338*R,h*.725,a),Q=polar(.338*R,h*.725,a+step)
   bar(B,P,.175,iron);bar(P,Q,.33,0x246375);bar(up(P,.26),up(Q,.26),.176,snow)
   bar(up(P,-.31),up(Q,-.31),.095,gilt,.095,true)
   gem(P,.39,.85,c)
   for(let n=0;n<4;n++){
    const S=polar(R*(.25+.05*n),1.13+.44*sin(k+n),a+n*.11)
    const T=up(S,1.5+1.2*cos(n+k*2))
    bar(S,[T[0]*1.22,T[1],T[2]*1.22],.44,n%2?0x43969c:0x337488,.032)
    if(n===2)gem(T,.236,.439,c)
   }
  }
  spark(x,Y+h*.71,z,c,true)
  spark(x,Y+1.8,z,c,true)
  finish()
 }

 function skywalk(){
  const {bar,gem,finish}=framework(root,solid,light)
  const deck=[],index=[],C=[],edge=(x,offset,y=0)=>[x,walkY(x)+y,walkZ(x)+offset]
  const strips=[-rail,-3.33,-3.06,-.035,.035,3.06,3.33,rail]
  for(const x of [east,west])for(const d of [-rail,rail]){
   const A=edge(x,d)
   bar(up(A,-.27),up(A,1.67),.19,iron,.14)
   gem(up(A,1.85),.27,.52,ivory)
  }
  for(let x=east;x>=west;x--){
   const i=east-x
   for(const [k,d] of strips.entries()){
    deck.push(...edge(x,d))
    const tone=.5+.5*sin(x*.24+1.34*d)
    C.push(.044+.026*tone,.26+.15*tone,.41+.24*tone)
    if(i&&k){
     const j=i*strips.length+k,m=j-strips.length
     index.push(m-1,m,j,j,j-1,m-1)
    }
   }
   if(i===0)continue
   for(const d of [-rail,rail]){
    const P=edge(x,d),Q=edge(x+1,d)
    bar(up(P,-.34),up(Q,-.34),.43,iron)
    bar(up(P,-.265),up(Q,-.265),.443,gilt,.443,true)
    bar(up(P,.04),up(Q,.04),.271,snow,.271)
    bar(up(P,1.09),up(Q,1.09),.104,gilt,.104,true)
    bar(up(P,1.2),up(Q,1.2),.116,snow)
    bar(up(P,.47),up(Q,.47),.041,ice,.041,true)
    if(i%3===0){
     bar(P,up(P,1.26),.091,iron)
     if(i%12===0){
      bar(P,up(P,1.54),.149,iron)
      gem(up(P,1.66),.196,.344,ivory);spark(P[0],P[1]+1.68,P[2],gilt)
     }
    }
    if(i%6===0){
     const A=edge(x+6,d,-.57),B=edge(x+3,d,-1.42)
     bar(A,B,.109,iron);bar(B,up(P,-.57),.109,iron)
     bar(B,edge(x+3,-d,-1.42),.096,iron)
     bar(B,up(B,-.73),.13,ice,.006)
    }
    const small=d*.83
    bar(edge(x,small,.03),edge(x+1,small,.03),.042,ice,.042,true)
   }
   if(i%12===0&&i<237){
    const y=walkY(x),z=walkZ(x)
    for(const d of [-1,1])bar([x+1.09,y+.046,z+d*.67],[x-.34,y+.046,z],.079,ivory,.079,true)
   }
  }
  // Pair the suspension stays to the nearest tree on alternating sides.
  for(const [x,z,h,R] of trees.slice(0,6)){
   const anchor=[x,height(x,z)+h*.72,z],side=z>walkZ(x)?rail:-rail
   for(const dx of [-16,-8,0,8,16]){
    const q=edge(x+dx,side,-.48)
    bar(anchor,q,.075,iron);bar(up(anchor,.064),up(q,.064),.035,ivory,.035,true)
   }
  }
  for(const x of [-267,-283,-297,-455,-471,-483]){
   const y=walkY(x),z=walkZ(x)
   for(const d of [-1,1]){
    bar([x,57,z+d*2.1],[x,y-.66,z+d*3.4],.56,iron,.315)
    bar([x,57,z+d*2.1],[x,y-.66,z+d*3.4],.24,ice,.12,true)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(deck,3))
  g.setAttribute('color',new T.Float32BufferAttribute(C,3))
  g.setIndex(index);g.computeVertexNormals()
  const mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:79,specular:0x9aeaff,emissive:0x0b3555})
  mat.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 deck;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndeck=position;')
   sh.fragmentShader='varying vec3 deck;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    float d=deck.z-225.+19.*cos((deck.x+255.)*.02617994);
    float frost=smoothstep(2.0,3.7,abs(d)+.24*sin(deck.x*2.+d*2.));
    float lines=sin(d*43.+.44*sin(deck.x*1.65))*.025+sin(d*28.+sin(deck.x*.6))*.029;
    outgoingLight+=vec3(.4,.78,1.)*(.18+lines+.46*frost)+.115*pow(.5+.5*cos(deck.x*1.062),16.);
    #include <opaque_fragment>`)
  }
  root.add(new T.Mesh(g,mat));finish()
 }
 skywalk()
 trees.forEach(tree)
 // Planted snow banks separate the fast lane from the roots. Keep the
 // lateral paths clear near both bridge entrances.
 function beds(){
  const bed=group(root),{bar,gem,finish}=framework(bed,solid,light)
  const rocks=group(root)
  for(let j=0;j<74;j++){
   const side=j%2?1:-1,x=-275-j*2.63,z=225+side*(14+3*sin(x*.064)+2.38*sin(9*j))
   if(abs(z-walkZ(x))<6&&walkY(x)<66)continue
   const Y=height(x,z),q=.79+.37*sin(1.65*j)
   K.rock(rocks,x,Y-.19,z,3.59*q,1.31*q,2.22*q,0x45597e)
   K.rock(rocks,x,Y+.26*q,z,3.67*q,1.01*q,2.26*q,snow)
   for(let k=0;k<3;k++){
    const X=x+sin(k*7+j)*1.51,Z=z-side*(1.42+.54*cos(j+k)),y=height(X,Z)
    const H=1.15+q*(.85+sin(k+j*7)),c=lights[(k+j)%3]
    const P=[X,y-.08,Z],Q=[X+sin(j+k)*.26,y+H,Z+.12]
    bar(P,Q,.061,0x389da7,.03)
    for(let l=0;l<6;l++){
     const a=tau*l/6+3*k
     const B=[Q[0]+.43*q*cos(a),Q[1]+.31*q,Q[2]+.43*q*sin(a)]
     bar(Q,B,.132,l%2?c:snow,.015,true)
     bar(P,[X+.68*q*cos(a),y+H*.6,Z+.68*q*sin(a)],.21,l%2?0x3d9198:0x487396,.013)
    }
    gem(up(Q,.24),.13,.24,ivory);spark(Q[0],Q[1],Q[2],c)
   }
  }
  for(let j=0;j<67;j++){
   const x=-270-j*3.19,z=225+(j%2?1:-1)*(44+11*sin(j*3.3)+6*sin(j))
   if(trees.some(([a,b])=>hypot(x-a,z-b)<7))continue
   const y=height(x,z),h=4+4*(1+sin(j*2.1))
   if(y>75||abs(height(x,z+2)-height(x,z-2))>3)continue
   for(let k=0;k<5;k++){
    const r=h*(.238-k*.036),base=[x,y+h*(.068+.167*k),z]
    bar(base,up(base,.38*h),r,0x164259,.05,false,9)
    bar(up(base,.47),up(base,.38*h+.31),r*.92,snow,.025,false,9)
   }
  }
  K.batch(rocks);finish()
 }
 beds()

 function fireflies(p,c,size,opacity){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  const mat=new T.PointsMaterial({vertexColors:true,transparent:true,opacity,map:starMap,depthWrite:false,size,blending:T.AdditiveBlending})
  root.add(new T.Points(g,mat))
  return mat
 }
 fireflies(points,colors,3.75,.96)
 const halo=fireflies(haze,hues,32,.67)
 // A light flurry across the full height of the tree line, also visible in photos.
 const flakes=new T.BufferGeometry(),pos=[]
 for(let j=0;j<(lite?800:2100);j++){
  pos.push(-375+126*sin(j*72.33),56+(j*1.753)%60,225+49*sin(8.157*j))
 }
 flakes.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const drift=new T.PointsMaterial({size:.144,transparent:true,opacity:.82,color:0xf0fbff,depthWrite:false})
 drift.onBeforeCompile=sh=>{
  sh.uniforms.beat=pulse
  sh.vertexShader='uniform float beat;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.y=56.+mod(position.y-56.-beat*(1.6+.57*sin(position.x)),60.);
   transformed.x+=1.2*sin(beat*.81+position.z);
   transformed.z+=1.35*cos(beat*.48+position.y);`)
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a*=1.-smoothstep(.19,.51,length(gl_PointCoord-vec2(.5)));
   #include <opaque_fragment>`)
 }
 root.add(new T.Points(flakes,drift))
 return s=>{
  pulse.value=s.env;count.value=s.rings.size
  halo.opacity=(s.dusk?.58:.29)+.16*sin(s.env*1.7)
 }
}
