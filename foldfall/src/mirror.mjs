import * as T from './vendor/three.module.min.js'
const {PI,sin,cos}=Math
// Pale limestone, a narrow moss seam and one small inlaid moon per stepping stone.
export function stonePad(K,q,r,sign=0){
 const {cyl,mesh}=K
 if(!K.sandstone){
  const grain=K.texture(384,384,g=>{
   g.fillStyle='#a1b6b8';g.fillRect(0,0,384,384)
   for(let j=0;j<410;j++){
    const x=K.rand(0,384),y=K.rand(0,384),r=K.rand(5,81),grad=g.createRadialGradient(x,y,0,x,y,r)
    grad.addColorStop(0,j%2?'#ffefd955':'#0b405044');grad.addColorStop(1,'#52687200')
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
   }
   for(let j=0;j<16800;j++){
    g.fillStyle=j%2?'#14223442':'#f4e6d44a'
    g.fillRect(K.rand(0,384),K.rand(0,384),K.rand(.2,2.6),K.rand(.45,1.8))
   }
  })
  K.sandstone=new T.MeshStandardMaterial({map:grain,roughness:.87,bumpMap:grain,bumpScale:.036,vertexColors:true})
  K.shared.add(grain);K.shared.add(K.sandstone)
 }
 // Beveled steps are rooted in the lake bed. An uneven profile breaks up the silhouette.
 const h=q.position.y,mat=K.sandstone
 const cap=cyl(q,0,-.071,0,r*.958,r,.142,0xbed1d3,48,mat)
 cyl(q,0,-.23,0,r,r*.947,.19,0x6f8b96,48,mat)
 cyl(q,0,-.41,0,r*.955,r*.825,.18,0x466470,24,mat)
 for(let i=0;i<7;i++){
  const a=2*PI*i/7,t=h*.81+.63+sin(i*5)*.21
  const m=cyl(q,r*.415*cos(a),-.44-t/2,r*.415*sin(a),r*.382,r*.44,t,i%2?0x314b5b:0x244453,6,mat)
  m.rotation.z=.044*cos(a);m.rotation.x=-.058*sin(a)
 }
 cyl(q,0,-h*.51-.52,0,r*.47,r*.56,h+.44,0x324950,9,mat)
 for(let j=0;j<21;j++){
  const a=sin(j*514)*1.4+1.23,l=.13+.27*(1+sin(542*j))
  K.rock(q,r*.88*cos(a),-.26-l*.58,r*.88*sin(a),.061,l,.041,j%2?0x3f694b:0x81924d).rotation.y=a
 }
 if(!sign)return
 const curve=new T.Shape()
 curve.moveTo(.21,.37);curve.bezierCurveTo(-.59,.66,-.62,-.61,.21,-.37)
 curve.bezierCurveTo(-.21,-.32,-.21,.32,.21,.37)
 const m=mesh(q,new T.ShapeGeometry(curve),0x566c78,0,.006,0,sign,1,1)
 m.rotation.x=-PI/2
}
export function mirrorLake(K,area,p,animate){
 const {mesh,rock,cyl,beam,box,group,orb,glow,rand,lite}=K
 const uni={time:{value:0},sky:{value:K.art.sky}}
 const mat=new T.ShaderMaterial({uniforms:uni,vertexShader:`
 varying vec3 P;
 void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 uniform sampler2D sky;
 uniform float time;
 varying vec3 P;
 float hash(vec2 p){return fract(sin(dot(p,vec2(91.33,17.72)))*4235.1);}
 float fade(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
  vec3 view=normalize(P-cameraPosition);
  vec2 q=P.xz-vec2(68.,5.);
  float w=fade(q*vec2(3.6,.45)+vec2(.25,-.31)*time);
  float rip=fade(q*vec2(9.,1.4)-vec2(time*.38,0.));
  float wav=(w-.5)*.075+(rip-.5)*.037;
  float tilt=atan(view.z,view.x);
  float bank=abs(q.x)-1.75;
  float tide=sin(22.*bank+4.*w-time*1.22)*.5+.5;

  float low=clamp(-view.y+wav,0.,1.);
  vec3 refl=texture2D(sky,vec2(.62+tilt*.27+wav,.385+low*.65+wav)).rgb;
  float dusk=smoothstep(.0,1.,1.-low);
  vec3 body=mix(vec3(.012,.055,.084),vec3(.17,.245,.384),dusk);
  vec3 color=mix(body,refl,.14+.35*dusk*dusk);
  color+=vec3(1.,.53,.22)*pow(max(0.,view.x),62.)*(.13+.35*smoothstep(.59,.79,w+.22*rip))*(.88-.78*low);
  color+=vec3(.48,.63,.85)*pow(max(0.,w*.66+rip*.34),13.)*.94;
  color+=vec3(.16,.21,.22)*smoothstep(.89,1.,tide)*(1.-smoothstep(.04,.85,abs(bank)))*(1.-smoothstep(6.,10.,abs(q.y)));
  color=mix(color,vec3(.70,.48,.49),smoothstep(42.,93.,length(q)));
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const water=new T.Mesh(new T.PlaneGeometry(205,205),mat)
 water.rotation.x=-PI/2;water.position.y=-.36;area.add(water)
 const white=0xffebbb,green=0x375954
 // Sedges and small banks of loose slate follow the outside of the two shores.
 for(let d of [-1,1]){
  for(let i=0;i<53;i++){
   const a=(i/52-.5)*PI,r=rand(7.74,9.16),x=d*(1.78+(r-1.78)*cos(a)),z=r*sin(a)
   if(Math.abs(z)<2.66)continue
   const h=rand(.41,.93)
   rock(p,x,-.33,z,.94,h,.91,0x304356)
   rock(p,x,h*.75-.28,z,.84,.23,.78,0x345b59)
   if(i%2===0)for(let k=0;k<7;k++){
    const b=rand(-.39,.39),t=rand(.4,.96)
    const m=rock(p,x+b,h*.85-.18,z+rand(-.44,.44),.04,t,.066,k%2?0x527963:green)
    m.rotation.z=-b*1.6
    if(k%4===0)orb(p,x+b*2,h*.85+t-.18,z,.037,.134,.042,0xd3c499)
   }
  }
  // A low treeline on either side leaves a clear sightline to the rising moon.
  for(let j=0;j<30;j++){
   const x=rand(12,51),z=d*(rand(14,31)+x*.18),h=rand(2,6)
   rock(p,x,-.66,z,rand(2,6),h*.44,rand(3,7),0x263b4b)
   for(let k=0;k<4;k++){
    let u=x+rand(-2,2),v=z+rand(-1.6,1.6),l=rand(.36,1.27)*h
    for(let n=0;n<4;n++){
     const tip=l*(1-n*.145),w=l*(.067+n*.032)
     cyl(p,u,tip-l*.163,v,.005,w,.38*l,0x172f3b,7)
    }
   }
  }
  for(let j=0;j<18;j++){
   const x=rand(-8,12),z=d*rand(9.4,12)
   rock(p,x,-.68,z,.86,rand(.32,1.4),1.1,0x344559)
  }
  for(const j of [-1,1]){
   const x=d*6.27,z=j*5.45
   cyl(p,x,.59,z,.12,.19,1.34,0x253449,7)
   box(p,x,1.43,z,.29,.41,.29,white,true)
   cyl(p,x,1.72,z,.032,.369,.22,0x1a3745,4)
   glow(area,x,1.42,z,2.35,0xffac55).material.opacity=.72
  }
 }
 // A low footbridge off to one side, behind the mirror stones.
 for(let j=0;j<=36;j++){
  const a=j/36,x=19+2*sin(PI*a),y=.08+1.74*sin(PI*a),z=5+13*a
  box(p,x,y,z,1.76,.19,.382,0x554039)
  if(j%4===0)for(let d of [-1,1]){
   cyl(p,x+d*.75,y-.99,z,.065,.099,3.93,0x392935,7)
   const u=(j+4)/36
   if(j<36)beam(p,[x+d*.75,y+.74,z],[19+2*sin(PI*u)+d*.75,.82+1.74*sin(PI*u),5+13*u],.054,0x843e27)
   if(j%12===0)orb(p,x+d*.75,y+1,z,.075,.165,.075,white,true)
  }
 }
 const n=lite?54:112,pos=new Float32Array(3*n)
 for(let i=0;i<n;i++)pos.set([rand(-9,11),rand(.32,2.72),rand(-10,10)],i*3)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 const flies=new T.Points(geo,new T.PointsMaterial({color:0xffebb8,size:.041,transparent:true,depthWrite:false}))
 area.add(flies)
 animate.push(s=>{uni.time.value=s.clock;flies.position.y=.12*sin(s.clock);flies.position.z=.35*cos(s.clock*.62);flies.material.opacity=.54+.21*sin(s.clock*.85)})
}
