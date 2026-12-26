import * as T from './vendor/three.module.min.js'
import {swell,elevation,surfStart,surfEnd,phaseOf,lockTime,thawTime} from './swell.mjs'
const {sin,cos,PI,min,max}=Math
// One continuous section: apron -> concave wall -> overhang -> rolled foam
// rim -> convex back. The stable gap underneath the rim opens towards shore.
export function breaker(parent,lite,noise,dusk){
 const n=lite?280:520,A=lite?9:14,B=lite?14:20,C=lite?24:39,D=6,E=lite?10:18
 const m=A+B+C+D+C+E
 const flash={value:0}
 const mat=new T.ShaderMaterial({
  uniforms:{noise:{value:noise},night:dusk,flash},side:T.DoubleSide,
  vertexShader:`attribute vec4 crest;varying vec3 world;varying vec4 phase;
   void main(){
    world=position;phase=crest;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,
  fragmentShader:`uniform sampler2D noise;
   uniform float night,flash;
   varying vec3 world;varying vec4 phase;
   float f(vec2 p){return texture2D(noise,p/256.).r;}
   float cloud(vec2 p){return .45*f(p)+.3*f(p*2.36)+.18*f(p*5.)+.07*f(p*11.2);}
   float fracture(vec2 p){
    vec2 cell=floor(p),v=fract(p);
    float closest=10.,other=10.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 off=vec2(float(i),float(j));
     vec2 R=texture2D(noise,(cell+off+.5)/256.).gb;
     vec2 d=off+R*.88+.06-v;
     float dist=dot(d,d);
     other=min(max(closest,dist),other);closest=min(closest,dist);
    }
    float delta=other-closest;
    float width=max(.012,fwidth(delta));
    return (1.-smoothstep(.0,width*1.32,delta))*min(1.,.03/width);
   }
   void main(){
    vec3 V=normalize(cameraPosition-world);
    vec3 N=normalize(cross(dFdx(world),dFdy(world)));
    float rim=pow(1.-abs(dot(N,V)),2.6);
    float frozen=phase.y;
    vec2 uv=vec2(world.x,phase.x);
    float current=phase.w;
    float drift=cloud(uv*vec2(.26,.16)+vec2(0.,current*.76));
    vec2 st=uv+vec2(.45*drift,drift*.415+sin(world.x*.32+uv.y*.15)*.145);
    float b=cloud(st*vec2(.84,.18)+vec2(0.,current*1.7));
    float w=cloud(st*vec2(2.95,.74)+vec2(0.,current*3.));
    float wind=cloud(st*vec2(.14,1.37));
    float strands=smoothstep(.59,.81,w+.14*(b-.5));
    float vein=frozen*fracture((st+.125*w)*vec2(.21,.31))*(.16+.84*smoothstep(.36,.68,b));
    float foam=smoothstep(.44,.88,phase.z+.84*(w-.45)+.43*(b-.46));
    float h=clamp((world.y-48.)*.08,0.,1.);
    float lit=.27*rim+.24*h+.65*b+.23*w-.17;
    vec3 deep=mix(vec3(.003,.021,.085),vec3(.004,.46,.5),lit);
    vec3 frost=mix(vec3(.007,.041,.161),vec3(.08,.69,.87),lit);
    vec3 color=mix(deep,frost,frozen);
    color+=vec3(.53,.85,1.)*(.56*vein+.24*strands+.23*rim+.29*(wind-.45));
    float glare=pow(max(0.,dot(reflect(-normalize(vec3(.93,.203,.351)),N),V)),42.);
    color+=vec3(1.,.79,.54)*glare*.47;
    color=mix(color,vec3(.81,.96,1.),foam);
    color*=mix(vec3(1.),vec3(.44,.68,.88),night);
    color+=vec3(.35,.86,1.)*(.24*foam+.2*vein+.45*flash*(.6+w));
    float fog=1.-exp(-pow(length(cameraPosition-world)*mix(.0043,.0052,night),2.));
    color=mix(color,mix(vec3(.56,.76,.9),vec3(.056,.083,.195),night),fog);
    gl_FragColor=vec4(max(vec3(0.),color),1.);
    #include <colorspace_fragment>
   }`
 })
 const g=new T.BufferGeometry(),ids=[],size=(n+1)*(m+1)
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
  const a=i*(m+1)+j,b=a-m-1
  ids.push(b-1,b,a,a,a-1,b-1)
 }
 const pos=new T.BufferAttribute(new Float32Array(size*3),3).setUsage(T.DynamicDrawUsage)
 const phaseData=new T.BufferAttribute(new Float32Array(size*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('crest',phaseData);g.setIndex(ids)
 const mesh=new T.Mesh(g,mat)
 mesh.frustumCulled=false;parent.add(mesh)
 const mist=new T.BufferGeometry(),dots=new T.BufferAttribute(new Float32Array((n+1)*36),3)
 mist.setAttribute('position',dots)
 const spray=new T.Points(mist,new T.PointsMaterial({size:.139,transparent:true,opacity:.86,color:0xd8fbff,depthWrite:false}))
 spray.frustumCulled=false;parent.add(spray)
 let prev=-1
 return s=>{
  const t=s.env-s.surfEpoch,phase=phaseOf(t)
  flash.value=max(0,1-Math.abs(phase-lockTime-.096)*5.7)
  if(phase>lockTime+.14&&phase<thawTime&&prev>lockTime+.14&&prev<thawTime)return
  prev=phase
  for(let i=0;i<=n;i++){
   const x=surfStart+(surfEnd-surfStart)*i/n,w=swell(x,t)
   const {rx,ry,z,base,skin,angle,flow,freeze}=w
   let index=i*(m+1)
   const put=(d,y,u,foam)=>{
    pos.setXYZ(index,x,47.981+y,z+d)
    phaseData.setXYZW(index++,u,freeze,foam,flow)
   }
   // Continuous texture coordinates follow the water as it folds over itself.
   for(let j=0;j<A;j++){
    const d=22*(j/A-1)
    put(d,elevation(w,d),d,0)
   }
   for(let j=0;j<B;j++){
    const a=j/B*PI/2
    put(rx*sin(a),base+ry*(1-cos(a)),9*a,.064)
   }
   for(let j=0;j<C;j++){
    const t=j/C,a=angle*t
    put(rx*cos(a),base+ry*(1+sin(a)),9*(PI/2+a),.084+.76*t**8)
   }
   const U=9*(PI/2+angle),S=sin(angle),F=cos(angle)
   const scud=.16*sin(x*1.13+flow)+.091*sin(2.91*x)+.22*sin(x*.54+flow)
   for(let j=0;j<D;j++){
    const a=PI*j/D,k=skin*(1-cos(a))*.5,lip=skin*(.69+scud)*sin(a)
    put((rx+k)*F-S*lip,base+ry+(ry+k)*S+F*lip,U+skin*a*.57,1.08+.24*scud)
   }
   for(let j=0;j<C;j++){
    const t=j/C,a=angle*(1-t)
    put((rx+skin)*cos(a),base+ry+(ry+skin)*sin(a),U+skin*PI*.57+9*angle*t,.08+.86*(1-t)**6)
   }
   for(let j=0;j<=E;j++){
    const a=j/E*PI/2
    put(rx+skin+18*(1-cos(a)),(base+ry)*(1-sin(a)),U+skin*PI*.57+9*angle+18*a,0)
   }
   for(let j=0;j<12;j++){
    const a=(flow*.685+i*.7132+j*.379)%1,k=skin*(.38+1.9*a+.3*sin(j*3.6+i)),v=skin*(.71+1.59*a+scud)
    dots.setXYZ(i*12+j,x+.67*sin(i+j)*a,47.92+base+ry+(ry+k)*S+v*F-1.4*a*a,z+(rx+k)*F-v*S)
   }
  }
  pos.needsUpdate=phaseData.needsUpdate=dots.needsUpdate=true
 }
}
