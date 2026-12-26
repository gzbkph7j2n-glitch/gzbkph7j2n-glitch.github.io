import * as T from './vendor/three.module.min.js'
import {height,iceDistance,tunnel,line,width,canopy,caves,deepIce,step,oldTown} from './range.mjs'
const {hypot,abs,max,min,sin,cos,PI}=Math
// Only the local tiles use a fine grid. Boundary skirts seal changes in sample rate.
function tiles(root,K,mat){
 const cache=new Map(),lite=K.lite
 function make(x,z,n){
  const count=n+1,total=count*count+4*count,pt=new Float32Array(total*3),col=new Float32Array(total*3),tri=[]
  let v=0
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const X=x+i*48/n,Z=z+j*48/n,d=iceDistance(X,Z)
   const Y=d<0?max(-1,d*.33):height(X,Z)
   pt.set([X,Y,Z],v*3)
   const c=tunnel(X,Z)
   const shade=c?step(0,8,min(X-c.a,c.b-X)):0
   col.set([deepIce(X,Z),shade,oldTown(X,Z)],v*3)
   if(j&&i)tri.push(v-count-1,v-1,v,v-count-1,v,v-count)
   v++
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pt,3));geo.setAttribute('climate',new T.BufferAttribute(col,3))
  geo.setIndex(tri);geo.computeVertexNormals()
  const normal=geo.attributes.normal.array
  for(let d=0;d<4;d++)for(let i=0;i<=n;i++){
   const w=[i,n+i*count,n*count+n-i,(n-i)*count][d]
   for(let j=0;j<3;j++){
    pt[3*v+j]=pt[3*w+j];col[3*v+j]=col[3*w+j];normal[3*v+j]=normal[3*w+j]
   }
   pt[3*v+1]-=n<16?34:14
   if(i){
    const a=w-[1,count,-1,-count][d]
    tri.push(w,a,v,v,a,v-1)
   }
   v++
  }
  geo.setIndex(tri);geo.computeBoundingSphere()
  const part=new T.Mesh(geo,mat);part.receiveShadow=n>16;root.add(part)
  return {part,n}
 }
 let prev=''
 function update(s){
  const X=Math.floor(s.x/24),Z=Math.floor(s.z/24),key=X+','+Z
  if(key===prev)return
  prev=key
  const active=new Set(),r=lite?5:7
  for(let a=Math.floor(X/2)-r;a<=Math.floor(X/2)+r;a++)for(let b=Math.floor(Z/2)-r;b<=Math.floor(Z/2)+r;b++){
   const d=hypot(48*a+24-(24*X+12),48*b+24-(24*Z+12))
   if(d>(lite?231:328))continue
   const n=d<52?(lite?32:48):d<93?(lite?16:24):d<158?12:6
   const id=a*256+b
   let tile=cache.get(id)
   if(tile&&tile.n!==n){tile.part.removeFromParent();tile.part.geometry.dispose();tile=null}
   if(!tile)cache.set(id,make(48*a,48*b,n))
   active.add(id)
  }
  for(const [id,{part}] of cache)if(!active.has(id)){part.removeFromParent();part.geometry.dispose();cache.delete(id)}
 }
 return update
}
const vein=`
uniform sampler2D iceNoise;
uniform float skyNight;
float wave(vec2 p){return texture2D(iceNoise,p*.00390625).g;}
float curl(vec2 p){return .53*wave(p)+.29*wave(p*2.3)+.18*wave(p*5.4);}
float bands(vec2 uv){
 float y=uv.y+2.1*curl(uv*.8)+.31*sin(uv.x*2.);
 return .5+.5*cos(y*7.+cos(y*2.6)+.4*wave(uv*8.));
}`
function landMaterial(noise,dusk){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.iceNoise={value:noise};sh.uniforms.skyNight=dusk
  sh.vertexShader='attribute vec3 climate;varying vec3 vGround,vZone,vSlope;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vGround=position;vZone=climate;vSlope=normal;')
  sh.fragmentShader=vein+'varying vec3 vGround,vZone,vSlope;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 P=vGround;
   vec2 uv=P.xz;
   float grit=texture2D(iceNoise,uv*.22).r;
   vec3 N=normalize(vSlope);
   float elevation=clamp(N.y,0.,1.);
   float bank=curl(uv*.21);
   float slope=1.-smoothstep(.52,.82,elevation+.29*(bank-.5)+.1*(grit-.5));
   float g=vZone.x;
   float cave=vZone.y;
   vec3 daylight=outgoingLight;
   vec2 cliffUV=vec2(abs(N.x)>abs(N.z)?P.z:P.x,P.y);
   float ledges=bands(cliffUV*vec2(.26,.45));
   vec3 shale=mix(vec3(.048,.067,.107),vec3(.31,.36,.43),.6*curl(cliffUV*.69)+.4*ledges);
   float glacier=clamp(g+.57*cave,0.,1.);
   vec3 snow=vec3(.8,.914,1.)*(.88+.14*bank+.076*grit);
   float veins=bands(vec2(uv.y,uv.x)*vec2(.37,.18));
   float cracks=smoothstep(.865,.998,veins)*(.24+.76*bank);
   vec3 ice=mix(vec3(.034,.276,.428),vec3(.436,.893,.985),bank+.21*cracks);
   ice*=.85+.15*veins;
   ice+=vec3(.14,.27,.32)*pow(cracks,3.);
   vec3 pigment=mix(snow,shale,slope*(1.-vZone.z*.85));
   pigment=mix(pigment,ice,glacier*(.77+.23*cave));
   outgoingLight=daylight*pigment;
   float rim=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
   outgoingLight+=vec3(.16,.35,.43)*glacier*(.065+.68*rim*rim);
   outgoingLight+=smoothstep(.915,.996,grit)*.47*elevation*(1.-.8*skyNight);
   float pool=.44+.44*cos(P.x*.34+sin(P.z*.68)+bank);
   vec3 cavern=(ice*vec3(.056,.39,.62))*(.25+pool*.81)+vec3(.027,.25,.42)*pow(rim,2.);
   cavern+=vec3(.46,.74,1.)*pow(cracks,5.)*.56;
   outgoingLight=mix(outgoingLight,cavern+outgoingLight*.075,cave);
   #include <opaque_fragment>
  `)
 }
 return mat
}
function chamber(c,scene,K,noise,dusk){
 const {group,mesh,cyl,rock,batch,glow,rand}=K,root=group(scene)
 const decor=group(root),purple=c.z<0,lite=K.lite
 const geo=new T.BufferGeometry(),v=[],tri=[],uv=[]
 const cols=lite?26:46,rows=lite?Math.ceil((c.b-c.a)/2):c.b-c.a
 // A continuous vaulted shell, its exposed upper ice cap and both cut faces.
 function point(x,u,top){
  const Z=line(c,x)+u*width(c,x),g=height(x,Z)
  const y=canopy(c,x,Z,top)
  return [x,y,Z]
 }
 for(let i=0;i<=rows;i++){
  let x=c.a+i*(c.b-c.a)/rows
  const contour=[]
  for(let j=0;j<=cols;j++){
   let u=-cos(PI*j/cols),p=point(x,u,false)
   let detail=.56*sin(x*.51+u*4)+.23*sin(x*1.67-u*3)+.21*cos(u*27+x*.18)
   p[1]+=detail;contour.push([...p,j/cols,0])
  }
  for(let j=cols;j>=0;j--){
   const u=-cos(PI*j/cols)
   contour.push([...point(x,u,true),j/cols,1])
  }
  const n=contour.length
  for(let j=0;j<n;j++){
   const [X,Y,Z,t,cap]=contour[j],k=v.length/3
   v.push(X,Y,Z);uv.push(t,cap)
   if(i){
    const a=k,b=i*n+(j+1)%n
    tri.push(a,b,b-n,b-n,a-n,a)
   }
   if((i===0||i===rows)&&j<cols){
    let a=k,b=i*n+n-j-1
    tri.push(a,a+1,b,b,a+1,b-1)
   }
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri);geo.computeVertexNormals()
 const glacier=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{iceNoise:{value:noise},skyNight:dusk,amethyst:{value:purple?1:0},...T.UniformsUtils.clone(T.UniformsLib.fog)},fog:true,
  vertexShader:`varying vec3 P,N;varying vec2 shell;
  #include <fog_pars_vertex>
  void main(){P=position;N=normal;shell=uv;
   vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
  }`,
  fragmentShader:vein+`
  varying vec3 P,N;varying vec2 shell;
  uniform float amethyst;
  #include <fog_pars_fragment>
  void main(){
   vec2 Q=vec2(P.x*.32,shell.x*13.+P.y*.1);
   float f=curl(Q*.81);
   float layer=bands(Q);
   float facets=wave(Q*4.1);
   float ribs=.5+.5*sin(3.6*Q.x+4.9*f+1.8*cos(Q.y*.7));
   float glitter=pow(layer,6.)*pow(facets,1.9);
   float edge=1.-abs(dot(normalize(cameraPosition-P),normalize(N)));
   vec3 A=mix(vec3(.005,.043,.157),vec3(.045,.011,.145),amethyst);
   vec3 B=mix(vec3(.047,.739,1.),vec3(.24,.41,1.),amethyst);
   float glow=smoothstep(.25,1.,.52*f+.245*ribs+.116*layer+.38*sin(3.14159*shell.x));
   vec3 light=mix(A,B,glow*glow);
   light+=vec3(.14,.48,.62)*(.43*edge*edge+.36*glitter+.17*pow(ribs,6.));
   light+=vec3(.65,.998,1.)*pow(layer,36.)*.32*pow(f,2.);
   vec3 cap=mix(B*.63,vec3(.87,.96,1.),smoothstep(.15,.95,.48*f+.82*abs(N.y)));
   light=mix(light,cap*(1.-skyNight*.67),shell.y);
   gl_FragColor=vec4(light,1.);
   #include <colorspace_fragment>
   #include <fog_fragment>
  }`
 })
 const ceiling=new T.Mesh(geo,glacier);root.add(ceiling)
 const glowColor=purple?0xb5acff:0x92fff6
 const ice=[0x71bedc,0x2367a4,0x94ebfc,0x499ed2,0x354599]
 const prism=new T.MeshPhongMaterial({vertexColors:true,shininess:56,specular:0xadefff,emissive:purple?0x210f5c:0x063665,flatShading:true})
 for(let i=0;i<=(c.b-c.a);i++){
  const x=c.a+i,r=width(c,x),mid=line(c,x)
  for(const d of [-1,1]){
   const z=mid+d*r,H=height(x,z)
   // Broken blue strata join the rock shoulders to the ceiling.
   rock(decor,x,H+2.45,z+d*.62,1.87,rand(4.9,6.8),rand(1.45,2.76),ice[i%4],prism)
   if(i%3===0){
    for(let j=0;j<(lite?2:5);j++){
     const l=rand(1.15,5.64),p=cyl(decor,x+rand(-1.1,1.1),H+l*.29,z-d*rand(.6,2.18),.055,rand(.32,.95),l,ice[(i+j)%ice.length],5,prism)
     p.rotation.x=-d*rand(.16,.77);p.rotation.z=rand(-.39,.39)
    }
   }
   if(!lite||i%2===0){
    const u=rand(.24,.89),Z=mid+d*r*u,h=canopy(c,x,Z),L=rand(.86,4.65)
    cyl(decor,x,h-L*.37,Z,rand(.23,.72),.018,L,ice[i%3],6,prism)
    if(i%4===0)cyl(decor,x,h-L*.7,Z,.147,.012,L*.39,glowColor,5,true)
   }
   if(i%6===0){
    const t=H+1.7+sin(i*2)
    rock(decor,x,t,z-d*1.65,.21,.42,.24,glowColor,true)
    if(i%12===0)glow(root,x,t,z-d*2.34,5.32,glowColor).material.opacity=.82
   }
  }
 }
 for(let x of [c.a,c.b])for(let d of [-1,1]){
  for(let j=0;j<12;j++){
   const z=line(c,x)+d*(width(c,x)+j*1.4),h=height(x,z),l=rand(6.2,16.8)
   rock(decor,x,h+2.1,z,rand(3.1,5.1),l,2.7,ice[j%4],prism)
   rock(decor,x,h+l*.86,z,4.22,2.021,2.89,0xe4faff)
  }
 }
 batch(decor)
 // The glints are suspended in the hollow, so they have parallax from either end.
 const p=[],m=lite?140:420
 for(let k=0;k<m;k++){
  let x=rand(c.a,c.b),z=line(c,x)+rand(-.89,.89)*width(c,x)
  p.push(x,rand(height(x,z)+.4,canopy(c,x,z)-.3),z)
 }
 const motes=new T.BufferGeometry()
 motes.setAttribute('position',new T.Float32BufferAttribute(p,3))
 const stars=new T.Points(motes,new T.PointsMaterial({color:glowColor,size:.091,transparent:true,opacity:.82,depthWrite:false,blending:T.AdditiveBlending}))
 root.add(stars)
 return s=>{root.visible=abs(s.x-(c.a+c.b)/2)<360&&abs(s.z-c.z)<286;stars.position.y=sin(s.env*.59)*.23}
}
export function highlands(parent,K,noise,dusk){
 const {group,batch,rock,cyl,glow,box,rand}=K
 const land=group(parent),update=tiles(land,K,landMaterial(noise,dusk))
 const tunnels=caves.map(c=>chamber(c,parent,K,noise,dusk))
 const pillars=group(parent),glass=new T.MeshPhongMaterial({vertexColors:true,specular:0xbaecff,emissive:0x062846,shininess:68,flatShading:true})
 const blockColors=[0x327bb9,0x87d0e7,0x54abc9,0x2b719c,0xabe1f7]
 for(const d of [-1,1]){
  for(let j=0;j<(K.lite?94:160);j++){
   let x=rand(149,604),z=d*rand(17,50)+5*sin(x*.057)
   if(x>235&&x<425&&abs(z)<22)continue
   z=d*max(17,abs(z))
   const g=height(x,z),h=rand(2.8,15.3),w=rand(1.1,4.6)
   const a=rock(pillars,x,g+1,z,w,h,w*1.31,blockColors[j%5],glass)
   a.rotation.z=sin(j)*.25
   rock(pillars,x+h*.2*-sin(j),g+h*.86,z,w*.84,1.33,w*.99,snowTint)
  }
  // Wind pennants mark the lip. The open middle can be jumped.
  for(const x of [669,601,554,438,410,246,198,-583,-442,-302]){
   const z=(x< -400?-158:x<0?126:0)+d*(x===554?7.3:10),g=height(x,z)
   cyl(pillars,x,g+2,z,.058,.114,4.64,0x512c28,7)
   cyl(pillars,x,g+4.34,z,.113,.164,.264,0xffdc7a,7,true)
   for(let l=0;l<9;l++){
    box(pillars,x+l*.272,g+3.77-.047*l,z+sin(l*.52)*.16,.294,.961-l*.079,.063,l===2?0xffdf8b:0xc93625).rotation.z=-.134
   }
  }
 }
 batch(pillars)
 return {land,update(s){update(s);for(const f of tunnels)f(s)}}
}
const snowTint=0xe7f6ff
