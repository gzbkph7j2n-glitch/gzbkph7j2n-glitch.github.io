import * as T from './vendor/three.module.min.js'
import {height,coastLine} from './range.mjs'
import {stacks} from './shore.mjs'
import {icebergs} from './powder.mjs'
const {sin,cos,PI,abs,sqrt}=Math
const basalt=[0x242438,0x363648,0x313046,0x463f51,0x373947]
const snow=0xeffbff,warm=0xffcb74
export function cliffs(K,parent){
 const {group,cyl,rock,orb,beam,mesh,glow,box,batch,lite}=K
 const bed=group(parent)
 let seed=341
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 // Fluted basalt columns and irregular, snow-capped vaults over the two routes.
 function column(p,x,y,z,r,h){
  const a=(rand()-.5)*.154
  const top=r*(.68+.24*rand())
  const c=basalt[Math.floor(rand()*basalt.length)]
  cyl(p,x,y+h*.46,z,top,r,h*1.1,c,6).rotation.z=a
  cyl(p,x-h*.55*sin(a),y+h*1.005,z,top,top*1.02,.42,snow,6).rotation.z=a
  if(r>1.68){
   for(const d of [.42,.77]){
    const w=r+(top-r)*d
    cyl(p,x-(d-.46)*h*sin(a),y+h*d,z,w*1.02,w*1.038,.18,0x171928,6).rotation.z=a
   }
  }
 }
 function arch(x,z,w,h,depth,yaw){
  const gate=group(bed,x,47,z);gate.rotation.y=yaw
  for(const d of [-1,1]){
   for(let j=0;j<25;j++){
    const a=j*2.4,r=depth*.73*sqrt(j/25)
    column(gate,d*w+r*cos(a),0,r*sin(a),depth*(.29+.17*rand()),h*(.72+.21*rand()-.29*j/25))
   }
  }
  for(let i=-24;i<=24;i++){
   const u=i/24,v=sqrt(1-u*u),H=h*(.39+.52*v)
   const q=rock(gate,w*u,H,0,depth*.75,depth*(.67+.28*rand()),depth*.87,basalt[(i+24)%5])
   q.rotation.z=-u
   const L=depth*(.19+.47*rand())
   for(const d of [-1,1]){
    column(gate,w*u,H-.23*depth,d*depth*(.29+.33*rand()),depth*.26,L+.43*depth)
    cyl(gate,w*u,H-depth*.64-L*.47,d*depth*.45,.55,.008,L,0x9ad7e6,5)
   }
   rock(gate,w*u,H+.66*depth,0,depth*.62,depth*.27,depth*.7,snow)
  }
 }
 arch(512,374,35,43,9,PI/2)
 arch(473,296,20,24,6,0)
 for(const [x,z,r,h] of stacks){
  for(let j=0;j<20;j++){
   const a=j*2.4,R=r*sqrt(j/20)
   column(bed,x+R*cos(a),47,z+R*sin(a),r*(.25+.19*rand()),h*(1-.031*j)*(.94+.17*rand()))
  }
 }
 for(let i=0;i<98;i++){
  const x=309+i*1.25,z=239+4*sin(i*.09)-rand()*8
  column(bed,x,48,z,1.22+rand()*2.4,5+4*rand()+4*sin(.062*i)+11*abs(sin(i*.126)))
 }
 // Glacial ridges beyond the playable ice and smaller transparent blue fragments.
 const crystal=new T.MeshPhongMaterial({vertexColors:true,emissive:0x073850,specular:0x96edff,shininess:29,flatShading:true})
 function floe(x,z,r,h){
  const q=group(bed,x,height(x,z)-.3,z)
  cyl(q,0,.18,0,r*.99,r*1.19,.86,0x9bcfdc,9)
  cyl(q,0,.63,0,r*.96,r,.23,snow,9)
  for(let i=0;i<10;i++){
   const a=i*2.4,R=r*sqrt(i/10)*.89,H=h*(1-.068*i)*(.69+.47*rand()),X=R*cos(a),Z=R*sin(a)
   const tilt=(rand()-.5)*.81
   rock(q,X,.38*H,Z,r*.39,H*.82,r*.41,i%2?0x66dcff:0x269fc0,crystal).rotation.z=tilt
   rock(q,X-.48*H*sin(tilt),H*.954,Z,r*.3,.26*H,r*.32,snow).rotation.z=tilt
  }
 }
 for(const data of icebergs)floe(...data)
 for(let i=0;i<30;i++)floe(275+rand()*531,492+rand()*46,12+rand()*21,9+rand()*39)
 for(let i=0;i<14;i++)floe(790+rand()*39,235+rand()*270,11+rand()*14,9+rand()*31)
 for(let i=0;i<90;i++){
  const x=294+rand()*437,z=i%2?425+rand()*52:292+rand()*36
  const r=.56+2.36*rand()
  cyl(bed,x,48.05,z,r,r*1.12,.42,0x8eddef,7).scale.z=.72
  cyl(bed,x,48.26,z,r*.9,r,.13,snow,7).scale.z=.72
 }
 for(let i=0;i<200;i++){
  const x=314+rand()*287,z=coastLine(x)-.8-rand()*4.2
  const r=.09+rand()**3*.79
  rock(bed,x,height(x,z)+.24*r,z,r,.85*r,.71*r,i%2?0x7edfff:0xc9ffff,crystal).rotation.z=rand()
 }
 // Glass lantern room, gallery rail, warm beacon and keeper's cottage.
 const lx=467,lz=253,ly=height(lx,lz)
 const beacon=group(bed,lx,ly,lz)
 for(let j=0;j<7;j++){
  const r=4-j*.276
  cyl(beacon,0,j*2.85+1.22,0,r-.276,r,2.89,j%2?0xbd3230:0xfff5d9,18)
  box(beacon,-r,1.41+2.85*j,0,.22,1.17,.62,0x19273c)
 }
 for(const y of [19.84,22.96])cyl(beacon,0,y,0,3.56,3.56,.39,0x1a2a37,24)
 cyl(beacon,0,21.37,0,2.34,2.34,2.91,warm,16,true)
 for(let i=0;i<16;i++){
  const a=PI*i/8
  cyl(beacon,2.37*cos(a),21.33,2.37*sin(a),.107,.107,3.1,0x1b2637,6)
  cyl(beacon,3.32*cos(a),20.41,3.32*sin(a),.06,.06,1.25,0x223240,5)
 }
 mesh(beacon,new T.TorusGeometry(3.34,.096,5,24),0x182336,0,21,0,1,1,1).rotation.x=PI/2
 cyl(beacon,0,24.19,0,.18,3.69,2.26,0x872f35,16)
 cyl(beacon,0,25.64,0,.07,.11,2.24,0x3a3635,7)
 box(beacon,-7,1.76,0,7,4,6,0xae3733)
 for(const d of [-1,1])box(beacon,-7,4.48,1.68*d,8,.52,4.14,snow).rotation.x=d*.52
 for(let i=0;i<3;i++)box(beacon,-5-2*i,2,3.04,1.22,1.47,.17,warm,true)
 const flare=glow(parent,lx,ly+21.41,lz,23,warm)
 const rotor=group(parent,lx,ly+21.41,lz)
 const cone=new T.ConeGeometry(7.1,68,28,1,true)
 const light=new T.Mesh(cone,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:'varying float v;void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying float v;void main(){gl_FragColor=vec4(1.,.78,.38,.15*v*v);}' }))
 light.position.z=34;light.rotation.x=-PI/2;rotor.add(light)
 batch(bed)
 const flock=[]
 for(let i=0;i<(lite?7:15);i++){
  const p=group(parent),wings=[]
  orb(p,0,0,0,.18,.16,.65,snow)
  for(const d of [-1,1]){
   const b=group(p)
   rock(b,d*.6,.15,0,.84,.085,.34,snow).rotation.z=d*.21
   rock(b,d*1.57,.14,0,.55,.07,.19,0x19283a).rotation.z=-d*.42
   batch(b);wings.push(b)
  }
  flock.push([p,wings])
 }
 return s=>{
  rotor.rotation.y=s.env*.51;light.visible=s.dusk
  flare.material.opacity=.46+.39*cos(rotor.rotation.y)**8
  flock.forEach(([p,w],j)=>{
   const a=s.env*.19+j*1.86
   p.position.set(446+46*cos(a),64+j*1.33+2*sin(a*3),321+48*sin(a))
   p.rotation.y=-a;w[0].rotation.z=sin(s.env*3+j)*.38;w[1].rotation.z=-w[0].rotation.z
  })
 }
}
