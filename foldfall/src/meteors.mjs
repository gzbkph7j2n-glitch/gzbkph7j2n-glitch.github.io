import * as T from './vendor/three.module.min.js'

// Plane tangent to the western sky. Endpoints are directions, so the streaks
// keep their bearing when the viewer moves, including in panorama segments.
export const cycle=31
const {sin,cos,min,max,hypot}=Math
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
export function meteorTracks(){
 let seed=83129
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 // A pair of bright grazers at the start, then irregular groups and pauses.
 const tracks=[
  [0,-.29,1.48,-1.11,.49,1.02,.41,1.04,.07],
  [.29,.99,1.34,.20,.42,1.19,.51,1.32,.82],
  [.74,-.03,1.36,-.61,.64,.91,.31,.64,.1],
  [1.36,1.56,1.17,.93,.48,.82,.29,.78,.94]
 ]
 for(let t=1.96;t<cycle-1.4;t+=.19+.63*rnd()**2){
  const x=(rnd()-.53)*2.68,y=.39+rnd()*.94
  const size=.44+.88*rnd()**2,span=.39+.92*rnd()
  const a=.9-.16*x+.32*(rnd()-.5)
  tracks.push([t,x+span*.52*cos(a),y+span*.52*sin(a),x-span*.48*cos(a),y-span*.48*sin(a),
   .43+.49*span+.23*rnd(),.18+.32*size*rnd(),size,rnd()**2])
 }
 return tracks
}
export function flight(q,elapsed,remaining,out){
 const [start,x0,y0,x1,y1,duration,persistence,energy,warm]=q
 const age=((elapsed-start)%cycle+cycle)%cycle
 if(age<=0||age>=duration+persistence||remaining<=0)return false
 const u=min(1,age/duration),v=max(0,(age-persistence)/duration)
 // The head decelerates slightly. After burnout the tail shrinks independently.
 const f=u*(1.09-.09*u),tail=v*(1.09-.09*v)
 const dx=x1-x0,dy=y1-y0,len=hypot(dx,dy)
 out.x=x0+f*dx;out.y=y0+f*dy
 out.ax=dx/len;out.ay=dy/len
 out.length=len*(f-tail)
 out.intensity=energy*ease(age/.13)*ease((duration+persistence-age)/persistence)*ease(remaining/.75)
 out.nucleus=ease((duration-age)/.23)*(1+.53*ease(1-Math.abs(u-.69)/.15))
 out.warm=warm
 return out.length>.0001
}
export function meteorShower(origin){
 const tracks=meteorTracks(),q={}
 const geometry=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Float32Array(tracks.length*12),3).setUsage(T.DynamicDrawUsage)
 const local=new T.BufferAttribute(new Float32Array(tracks.length*12),3).setUsage(T.DynamicDrawUsage)
 const light=new T.BufferAttribute(new Float32Array(tracks.length*12),3).setUsage(T.DynamicDrawUsage)
 const ids=[]
 for(let i=0;i<tracks.length*4;i+=4)ids.push(i,i+1,i+2,i,i+2,i+3)
 geometry.setIndex(ids)
 geometry.setAttribute('position',pos);geometry.setAttribute('lane',local);geometry.setAttribute('power',light)
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 lane,power;
   varying vec3 v,p;
   void main(){
    v=lane;p=power;
    vec3 dir=mat3(modelMatrix)*position;
    gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+dir*285.,1.);
   }`,
  fragmentShader:`varying vec3 v,p;
   void main(){
    float x=v.x,y=abs(v.y),s=clamp(x/v.z,0.,1.);
    float px=max(.00035,length(vec2(dFdx(v.y),dFdy(v.y))));
    float rad=.00185*(1.-.81*s)*(.76+.29*p.x);
    float width=max(rad,px*.55);
    float core=exp(-1.25*pow(y/width,2.))*rad/width;
    float fade=(1.-s)*(1.-s)*smoothstep(-width,width,x);
    float aura=.29*exp(-y/.0052)+.066*exp(-y/.015);
    float d=length(vec2(x,y));
    float hot=exp(-d/.0043)*2.48+.19*exp(-d/.014)+.035*exp(-d/.027);
    vec3 hue=mix(vec3(.32,.66,1.),vec3(1.,.59,.28),p.z);
    vec3 ray=mix(hue,vec3(.92,.965,1.),.58*(1.-s));
    vec3 col=fade*(core*ray*1.34+aura*hue)*(.34+.66*p.y);
    col+=p.y*hot*mix(hue,vec3(1.,.967,.88),.77*exp(-d/.008));
    col*=p.x*(1.-smoothstep(.036,.06,y))*(1.-smoothstep(.034,.06,-x));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    // Fade the halo radially in display space as well as linear space.
    gl_FragColor.rgb*=1.-smoothstep(.009,.06,length(vec2(min(x,0.),y)));
    gl_FragColor.rgb*=1.-smoothstep(.015,.06,abs(y));
    gl_FragColor.rgb*=1.-smoothstep(.84,1.,s);
   }`
 })
 const mesh=new T.Mesh(geometry,material)
 mesh.frustumCulled=false;mesh.visible=false;origin.add(mesh)
 return s=>{
  const remaining=s.starsUntil-s.env
  mesh.visible=remaining>0
  if(!mesh.visible)return
  let n=0
  for(const track of tracks){
   if(!flight(track,s.env-s.showerStart,remaining,q))continue
   for(let k=0;k<4;k++){
    const x=k===1||k===2?q.length:-.061,y=k<2?-.061:.061
    pos.setXYZ(n,q.x-q.ax*x-q.ay*y,q.y-q.ay*x+q.ax*y,-1)
    local.setXYZ(n,x,y,q.length)
    light.setXYZ(n++,q.intensity,q.nucleus,q.warm)
   }
  }
  geometry.setDrawRange(0,n/4*6)
  mesh.visible=n>0
  if(n)pos.needsUpdate=local.needsUpdate=light.needsUpdate=true
 }
}
