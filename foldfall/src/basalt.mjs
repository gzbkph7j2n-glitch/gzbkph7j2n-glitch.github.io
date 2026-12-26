import {district} from './skate-batch.mjs'
import * as T from './vendor/three.module.min.js'

// Jointed lava. Each prism keeps its own fracture plane and six unequal sides.
// Narrow bevels pick up the sky, recessed rings make real shadows between blocks.
export function basaltField(parent){
 const {cos,sin,min,max,PI}=Math
 const vertices=[],info=[],indices=[]
 let seed=651
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function column(p,x,y,z,r,h,lean=0){
  const yaw=p.rotation.y,cs=cos(yaw),sn=sin(yaw)
  const X=p.position.x+x*cs+z*sn,Z=p.position.z+z*cs-x*sn,Y=p.position.y+y
  const a=.15+.24*rand(),slope=(rand()-.5)*.5,tilt=(rand()-.5)*.4
  const dx=lean+.051*(rand()-.5),dz=.061*(rand()-.5)
  const tone=.6+.74*rand(),snow=rand()>.2
  const side=Array.from({length:6},(_,i)=>{
   const u=a+PI*i/3+.063*rand(),R=r*(.93+.119*rand())
   return [R*cos(u),R*sin(u)]
  })
  const edges=side.flatMap(([u,v],i)=>{
   const [b,c]=side[(i+1)%6]
   const trim=.034+.072*rand()
   return [[u+(b-u)*trim,v+(c-v)*trim],[b+(u-b)*trim,c+(v-c)*trim]]
  })
  let last=-1
  function ring(l,R,value,ice=0,variation=.02){
   const off=vertices.length/3
   for(let i=0;i<12;i++){
    const [u,v]=edges[i],rho=R+variation*rand()
    const xx=u*rho+dx*l,zz=v*rho+dz*l
    vertices.push(X+cs*xx+sn*zz,Y+l+(u*slope+v*tilt)*R+r*variation*rand(),Z+cs*zz-sn*xx)
    info.push(value*tone,ice,i%2)
    const n=(i+1)%12
    if(last>=0)indices.push(last+i,off+i,off+n,last+i,off+n,last+n)
   }
   last=off
  }
  ring(-r*.42,1.03,.4)
  for(let i=1;i<11;i++)indices.push(last,last+i,last+i+1)
  const joints=min(4,Math.floor(h/(r*2.3)))
  for(let i=1;i<=joints;i++){
   const t=(i+rand()*.32-.14)/(joints+1),l=t*h,R=1-.09*t
   ring(l-r*.072,R,.94)
   ring(l,R-.084,.13,0,.009)
   ring(l+r*.05,R-.014,.83)
  }
  ring(h-r*.17,.9,1.05)
  ring(h,.81,1.25,0,.067)
  if(snow){
   ring(h+.025*r,.815,1,.84,.02)
   ring(h+.109*r,.71,1,1,.038)
   ring(h+.154*r,.39,1,1)
  }else ring(h+.013*r,.54,1.2)
  for(let i=1;i<11;i++)indices.push(last,last+i+1,last+i)
 }
 function finish(){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('mineral',new T.Float32BufferAttribute(info,3))
  geo.setIndex(indices)
  vertices.length=info.length=indices.length=0
  const grain=new T.DataTexture(Uint8Array.from({length:256*256},()=>rand()*256),256,256,T.RedFormat)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.generateMipmaps=true;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.needsUpdate=true
  const uniforms={grain:{value:grain},night:{value:0}}
  const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms,
   vertexShader:`attribute vec3 mineral;varying vec3 M,P;
   void main(){M=mineral;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,
   fragmentShader:`varying vec3 M,P;uniform sampler2D grain;uniform float night;
   float noise2(vec2 v){return texture2D(grain,v/256.).r;}
   void main(){
    vec3 N=normalize(cross(dFdx(P),dFdy(P))),V=normalize(cameraPosition-P);
    vec2 a=vec2(P.x+.711*P.z,P.y+.28*P.z);
    float grit=noise2(a*72.),layer=noise2(a*vec2(1.6,10.));
    float flutes=noise2(a*vec2(10.,.74)+.42*layer);
    float veins=noise2(a*vec2(.45,2.9)+vec2(.7,1.)*flutes);
    float wet=1.-smoothstep(48.,53.,P.y+.62*layer);
    float frost=max(M.y,smoothstep(.85,1.,veins)*step(.65,N.y)*grit);
    float light=max(0.,dot(N,normalize(vec3(-.6,.84,.55))));
    float rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
    float g=.32+.46*flutes+.25*layer+.42*grit;
    vec3 stone=mix(vec3(.019,.032,.065),vec3(.086,.073,.096),veins);
    stone*=M.x*g*(.49+1.06*light)*(1.-.39*wet);
    stone+=vec3(.09,.17,.24)*(rim+.33*max(0.,N.y))*(.52+wet);
    stone+=vec3(.048,.065,.088)*pow(abs(2.*M.z-1.),22.)*(.49+layer);
    stone+=vec3(.068,.097,.125)*smoothstep(.88,1.,flutes)*grit;
    vec3 c=mix(stone,vec3(.53,.77,1.)*(.42+.83*light)*(.91+.16*grit),frost);
    c*=mix(vec3(1.),vec3(.51,.61,.85),night);
    vec3 mist=mix(vec3(.52,.68,.84),vec3(.12,.14,.29),night);
    gl_FragColor=vec4(mix(c,mist,smoothstep(58.,460.,distance(cameraPosition,P))*.84),1.);
    #include <colorspace_fragment>
   }`})
  const cliffs=new T.Mesh(geo,mat)
  parent.add(cliffs);district(parent,cliffs,80)
  return s=>{uniforms.night.value=s.dusk?1:0}
 }
 return {column,finish}
}
