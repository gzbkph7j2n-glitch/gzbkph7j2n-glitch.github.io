import * as T from './vendor/three.module.min.js'
import {swell,elevation,surfStart,surfEnd,period} from './swell.mjs'
const {sin,cos,PI,min,max}=Math
// The middle strip is sampled in exactly the same coordinates as the skates.
// A separate curled lip and airborne droplets freeze at the front of the strip.
export function breaker(parent,lite,noise,dusk){
 const n=lite?240:440,m=lite?32:54
 const rider={value:new T.Vector2()}
 const mat=new T.ShaderMaterial({
  uniforms:{noise:{value:noise},night:dusk,rider},side:T.DoubleSide,
  vertexShader:`uniform vec2 rider;attribute vec3 crest;varying vec3 world,phase;
   void main(){
    world=position;phase=crest;
    // Feather the overhanging foam next to the rider. The bank stays rigid.
    if(phase.z>1.5){
     phase.z-=2.;
     world.y-=4.3*(1.-smoothstep(3.2,9.4,distance(position.xz,rider)));
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,
  fragmentShader:`uniform sampler2D noise;
   uniform float night;
   varying vec3 world,phase;
   float f(vec2 p){return texture2D(noise,p/256.).r;}
   float cloud(vec2 p){return .45*f(p)+.3*f(p*2.36)+.18*f(p*5.)+.07*f(p*11.2);}
   void main(){
    vec3 V=normalize(cameraPosition-world);
    vec3 N=normalize(cross(dFdx(world),dFdy(world)));
    float rim=pow(1.-abs(dot(N,V)),2.);
    float frozen=phase.y;
    vec2 st=vec2(world.x,phase.x);
    float w=cloud(st*.69);
    float b=cloud(st*.23+vec2(2.*w,.2*w));
    float band=sin(st.y*2.1+st.x*.37+2.8*b+.65*w);
    float vein=1.-smoothstep(.004,.026+fwidth(b),abs(b-.51));
    float foam=smoothstep(.34,.87,phase.z+.57*(w-.44)+.19*band);
    float h=clamp((world.y-48.)*.106,0.,1.);
    vec3 deep=mix(vec3(.003,.055,.121),vec3(.006,.43,.54),h);
    vec3 glacier=mix(vec3(.018,.157,.31),vec3(.155,.788,.86),b*.72+h*.55);
    vec3 color=mix(deep,glacier,frozen);
    color+=vec3(.26,.67,.73)*(.075*band+.37*vein*frozen+.29*w+.17*N.y+.3*rim);
    color=mix(color,vec3(.87,.98,1.),foam);
    color*=mix(vec3(1.),vec3(.38,.63,.86),night);
    float sun=pow(max(0.,dot(reflect(-normalize(vec3(1.,.29,.18)),N),V)),44.);
    color+=vec3(1.,.83,.61)*sun*(.38-.22*night);
    color+=vec3(.51,.77,.95)*frozen*(.36*foam+.14*smoothstep(.59,.79,w));
    float fog=1.-exp(-pow(length(cameraPosition-world)*mix(.0043,.0052,night),2.));
    color=mix(color,mix(vec3(.56,.76,.9),vec3(.056,.083,.195),night),fog);
    gl_FragColor=vec4(max(vec3(0.),color),1.);
    #include <colorspace_fragment>
   }`
 })
 function strip(rows){
  const g=new T.BufferGeometry(),ids=[]
  for(let i=1;i<=n;i++)for(let j=1;j<=rows;j++){
   const a=i*(rows+1)+j,b=a-rows-1
   ids.push(b-1,b,a,a,a-1,b-1)
  }
  for(const k of ['position','crest'])g.setAttribute(k,new T.BufferAttribute(new Float32Array((n+1)*(rows+1)*3),3).setUsage(T.DynamicDrawUsage))
  g.setIndex(ids)
  const mesh=new T.Mesh(g,mat)
  mesh.frustumCulled=false;parent.add(mesh)
  return g.attributes
 }
 const bank=strip(m),lip=strip(10)
 const mist=new T.BufferGeometry(),dots=new T.BufferAttribute(new Float32Array((n+1)*24),3)
 mist.setAttribute('position',dots)
 const spray=new T.Points(mist,new T.PointsMaterial({size:.17,transparent:true,opacity:.85,color:0xd2fcff,depthWrite:false}))
 spray.frustumCulled=false;parent.add(spray)
 let prev=-1
 return s=>{
  rider.value.set(s.x,s.z)
  const t=s.env-s.surfEpoch,phase=t%period
  if(phase>7.6&&phase<15.7&&prev>7.6&&prev<15.7)return
  prev=phase
  for(let i=0;i<=n;i++){
   const x=surfStart+(surfEnd-surfStart)*i/n,w=swell(x,t)
   const flow=min(w.phase,4.92+.006*(x-surfStart))
   for(let j=0;j<=m;j++){
    const d=(2*j/m-1)*(j<m/2?15:26),u=i*(m+1)+j,y=elevation(w,d)
    bank.position.setXYZ(u,x,47.983+y,w.z+d)
    bank.crest.setXYZ(u,d+.42*flow,w.freeze,.78*max(0,1-Math.abs(d+1.7)/5))
   }
   const curl=w.h*(.33+.09*cos(.46*x)+.044*sin(1.37*x))
   for(let j=0;j<=10;j++){
    const u=i*11+j,a=j*.26
    lip.position.setXYZ(u,x,47.94+w.h*.974+curl*.53*sin(a*1.71),w.z-1.5-(1-cos(a))*curl)
    lip.crest.setXYZ(u,-1.5-a*curl,w.freeze,2.18+.82*j/10)
   }
   for(let j=0;j<8;j++){
    const a=(flow*.57+i*3.122+j*.379)%1
    dots.setXYZ(i*8+j,x+.47*sin(i+j),47.93+w.h+curl*(.26+2.4*a*(1-a)+.17*cos(j*5+i)),w.z-2-curl*(a*2.3+.29*sin(i+j)))
   }
  }
  for(const a of [bank,lip])a.crest.needsUpdate=a.position.needsUpdate=true
  dots.needsUpdate=true
 }
}
