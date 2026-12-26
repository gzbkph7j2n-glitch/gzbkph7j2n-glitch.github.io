import * as T from './vendor/three.module.min.js'
// Single surface pass. Wave highlights, frost and the lamp reflections share the same UV field.
export function channel(area,animate){
 const t={value:0},power={value:0}
 const mat=new T.ShaderMaterial({uniforms:{t,power},vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;
 uniform float t,power;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
 vec2 p=v*vec2(9.,23.);
 p.x+=.137*sin(p.y*1.97+sin(p.x*3.+t))+.042*sin(p.y*8.+p.x*3.+t*.65);
 float a=sin(p.x*9.+sin(p.y*3.+t)*1.4+t*1.8);
 float b=sin(p.x*29.+p.y*2.+a-t*.9);
 float n=hash(floor(p*vec2(19.,2.)+a*.42));
 float edge=abs(v.x-.5)*2.;
 float glint=smoothstep(.52,1.,a*.34+b*.27+n*.41);
 float shore=smoothstep(.67,.98,edge+.08*b);
 vec3 col=mix(vec3(.012,.055,.135),vec3(.063,.34,.49),.35+.12*a+.08*b);
 float lamps=sin(p.y*1.63+a*.45+n*1.1);
 col+=vec3(.96,.54,.146)*pow(max(0.,lamps),9.)*(.12+.69*glint)*(.54+power*.56);
 col+=vec3(.28,.54,.66)*glint*.36;
 col=mix(col,vec3(.43,.69,.83),shore*.63);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 const sea=new T.Mesh(new T.PlaneGeometry(9.1,23),mat)
 sea.rotation.x=-Math.PI/2;sea.position.y=-.84;area.add(sea)
 animate.push(s=>{t.value=s.env;power.value=+s.flags[2]})
}
// Transparent shafts are in world space. No extra camera, shadow map or offscreen target.
export function shafts(area,K,moves){
 const g=new T.BufferGeometry(),pos=[],uv=[],ix=[]
 const cones=[[-4,-4,2.4],[3.5,-3.85,1.87],[-7,7,2.58],[7,3.8,3.12],[.2,1.4,.87]]
 for(let [x,z,r] of cones){
  const base=pos.length/3
  for(let i=0;i<=10;i++){
   const a=i*Math.PI*.2
   for(let j=0;j<=1;j++) {
    const R=j?r*.19:r
    pos.push(x+Math.cos(a)*R+3.78*j,-.04+12*j,z+Math.sin(a)*R-.95*j)
    uv.push(i/10,j)
   }
   let v=base+2*i
   if(i)ix.push(v-2,v-1,v,v,v-1,v+1)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
 const time={value:0}
 const mat=new T.ShaderMaterial({uniforms:{time},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 v;varying float z;
 void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 v;varying float z;uniform float time;
 void main(){float ray=sin(44.*v.x+time*.63+sin(v.y*3.+time*.3));float k=smoothstep(.2,4.,z)*(1.-smoothstep(14.,25.,z));
 gl_FragColor=vec4(.28,.84,1.,(.023+.055*v.y+.018*ray)*k);
 }`})
 mat.forceSinglePass=true
 area.add(new T.Mesh(g,mat))
 moves.push((s,t)=>time.value=t)
}
export function sand(area,K,moves){
 const tick={value:0},geo=new T.PlaneGeometry(38,34,64,56),attr=geo.attributes.position
 for(let k=0;k<attr.count;k++){
  let x=attr.getX(k),z=-attr.getY(k)
  attr.setZ(k,.08*Math.sin(x*1.23+z*.42)+.12*Math.sin(z*.93-x*.57))
 }
 const mat=new T.ShaderMaterial({uniforms:{tick},vertexShader:`
 varying vec2 p;varying float z;
 void main(){p=vec2(position.x,-position.y);vec4 pt=modelViewMatrix*vec4(position,1.);z=-pt.z;gl_Position=projectionMatrix*pt;}`,
 fragmentShader:`
 varying vec2 p;varying float z;uniform float tick;
 float pool(vec2 x,float r){return 1./(1.+r*dot(x,x));}
 void main(){
 float t=tick*.64;
 float a=sin(p.x*2.4+sin(p.y*2.6+t)+t)+sin(p.y*2.2+sin(p.x*2.3-t)-t);
 float b=sin(p.y*12.+sin(p.x*2.)*1.6+sin(p.y*3.4));
 float caustic=pow(max(0.,1.-abs(a)*.83),6.);
 float light=pool(p-vec2(3.5,-4.),.34)+pool(p-vec2(7.,4.),.28)+pool(p+vec2(4.),.43);
 vec3 col=vec3(.027,.18,.175)*(.63+.16*b+.21*a+caustic*.94)*(.18+light*2.25);
 col+=vec3(.92,.46,.08)*pool(p+vec2(4.),1.38);
 col+=vec3(.018,.45,.29)*pool(p+vec2(8.,-7.),.63);
 col=mix(col,vec3(.002,.033,.051),smoothstep(7.,23.,z));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 const bed=new T.Mesh(geo,mat);bed.rotation.x=-Math.PI/2;bed.position.y=-.12;area.add(bed)
 moves.push((s,t)=>tick.value=t)
}
