import * as T from './vendor/three.module.min.js'
import {height,line,width,canopy,caves} from './range.mjs'
const {hypot,abs,max,min,sin,cos,PI}=Math
import {tiles} from './terrain.mjs'
const vein=`
uniform sampler2D iceNoise;
uniform float skyNight;
float wave(vec2 p){return texture2D(iceNoise,p*.00390625).g;}
float curl(vec2 p){return .53*wave(p)+.29*wave(p*2.3)+.18*wave(p*5.4);}
float bands(vec2 uv){
 float y=uv.y+2.1*curl(uv*.8)+.31*sin(uv.x*2.);
 return .5+.5*cos(y*7.+cos(y*2.6)+.4*wave(uv*8.));
}`
function landMaterial(noise,dusk,reach,glassUniforms){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,glassUniforms)
  sh.uniforms.reach=reach;sh.uniforms.iceNoise={value:noise};sh.uniforms.skyNight=dusk
  sh.vertexShader='attribute vec3 climate,detail;varying vec3 vGround,vZone,vSlope,vDetail;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vDetail=detail;vGround=position;vZone=climate;vSlope=normal;')
  sh.fragmentShader=vein+'uniform float tideTime;uniform sampler2D iceView;uniform vec2 iceScreen;uniform float iceWeight,reach;varying vec3 vGround,vZone,vSlope,vDetail;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 P=vGround;
   vec2 uv=P.xz;
   float grit=texture2D(iceNoise,uv*.22).r;
   vec3 N=normalize(vSlope);
   float elevation=clamp(N.y,0.,1.);
   float bank=curl(uv*.21);
   float slope=1.-smoothstep(.52,.82,elevation+.29*(bank-.5)+.1*(grit-.5));
   float g=vZone.x;
   float cave=vZone.y;
   vec3 daylight=outgoingLight*mix(vec3(.87,.9,.95),vec3(.43,.56,.78),vDetail.z);
   float distanceXZ=length(P.xz-cameraPosition.xz);
   float nearDetail=1.-smoothstep(36.,135.,distanceXZ);
   slope*=.55+.45*nearDetail;
   vec2 cliffUV=vec2(abs(N.x)>abs(N.z)?P.z:P.x,P.y);
   float ledges=mix(.5,bands(cliffUV*vec2(.26,.45)),nearDetail);
   vec3 shale=mix(vec3(.048,.067,.107),vec3(.31,.36,.43),.6*curl(cliffUV*.69)+.4*ledges);
   float glacier=clamp(g+.57*cave,0.,1.);
   float drift=curl(uv*.032+vec2(.27,.42)*bank);
   vec3 snow=mix(vec3(.48,.65,.81),vec3(.93,.95,.96),smoothstep(.19,.79,drift+.19*(bank-.5)));
   snow*=.91+.09*bank+.045*grit;
   float veins=bands(vec2(uv.y,uv.x)*vec2(.37,.18));
   float cracks=smoothstep(.865,.998,veins)*(.24+.76*bank);
   vec3 ice=mix(vec3(.034,.276,.428),vec3(.436,.893,.985),bank+.21*cracks);
   ice*=.85+.15*veins;
   ice+=vec3(.14,.27,.32)*pow(cracks,3.);
   vec3 pigment=mix(snow,shale,slope*(1.-vZone.z*.85));
   pigment=mix(pigment,ice,glacier*(.86+.14*cave));
   float coast=vDetail.x*(1.-smoothstep(48.1,58.,P.y)),shore=vDetail.y;
   vec3 sand=mix(vec3(.012,.018,.028),vec3(.081,.088,.11),bank*.66+.34*grit);
   float beach=smoothstep(-32.,-16.,shore+6.*drift)*(1.-smoothstep(-1.,2.,shore));
   pigment=mix(pigment,sand,coast*beach);
   outgoingLight=daylight*pigment;
   float rim=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
   outgoingLight+=vec3(.16,.35,.43)*glacier*(.065+.68*rim*rim);
   vec3 V=normalize(cameraPosition-P);
   vec3 L=normalize(vec3(1.,.49,-.33));
   float spark=pow(max(0.,dot(reflect(-L,N),V)),68.);
   outgoingLight+=vec3(1.,.78,.49)*spark*(.11+.44*glacier)*(1.-vDetail.z)*(1.-.74*skyNight);
   outgoingLight+=smoothstep(.943,.999,grit)*.31*elevation*nearDetail*(1.-.8*skyNight);
   if(coast>0.){
    float frost=smoothstep(.72,.99,veins)*smoothstep(.27,.82,drift)*nearDetail;
    float scar=1.-smoothstep(.0,.032+fwidth(drift),abs(drift-.483));
    vec3 sea=mix(vec3(.012,.079,.111),vec3(.117,.414,.493),drift);
    sea+=vec3(.36,.68,.76)*(.49*frost+.18*scar+.13*bank);
    sea*=mix(vec3(1.),vec3(.22,.36,.55),skyNight);
    sea=mix(sea,vec3(.49,.71,.87)*(1.-.79*skyNight),.62*rim*rim);
    sea+=vec3(1.,.71,.39)*spark*(.31+.7*bank)*(1.-.76*skyNight);
    sea+=vec3(.21,.32,.39)*(1.-smoothstep(0.,3.8,abs(shore-2.+bank*2.+drift*1.3)))*(1.-skyNight*.76);
    vec2 waterUV=gl_FragCoord.xy/iceScreen;
    waterUV.y=1.-waterUV.y;
    float line=shore+1.83*sin(.49*tideTime+.15*uv.x)+.87*sin(.6*uv.x)+3.*(bank-.5);
    float wash=(1.-smoothstep(.0,2.4,abs(line)))*(.38+.7*grit);
    float lace=1.-smoothstep(.0,.38+fwidth(line),abs(line+2.43-.56*bank));
    vec3 reflectedSea=texture2D(iceView,waterUV+vec2(bank-.5,veins-.5)*vec2(.014,.019)).rgb;
    vec2 cell=uv*.12+.19*sin(uv.yx*.113)+.115*(bank-.5);
    vec2 tile=floor(cell),part=fract(cell);
    float near1=8.,near2=8.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 nb=vec2(float(i),float(j));
     vec2 center=nb+.13+.74*texture2D(iceNoise,(tile+nb+.5)/256.).rg-part;
     float d=dot(center,center);
     near2=min(max(d,near1),near2);near1=min(d,near1);
    }
    float vein=1.-smoothstep(.005,.018+fwidth(near2),near2-near1);
    sea*=vec3(.56,.8,.96);
    sea+=vec3(.28,.63,.74)*(vein*(.42+.31*grit)+.28*near1)*(.24+.76*nearDetail);
    sea=mix(sea,reflectedSea,iceWeight*(.12+.48*rim));
    outgoingLight=mix(outgoingLight,sea,coast*smoothstep(-1.8,2.,line));
    outgoingLight+=coast*(wash+lace*.35)*vec3(.63,.87,1.)*(1.-.53*skyNight);
    outgoingLight+=coast*vec3(.11,.14,.16)*pow(grit,4.)*(1.-smoothstep(-9.,0.,shore));

   }
   if(P.x< -60.&&P.z>155.&&P.z<310.){
    float river=glacier*(1.-smoothstep(.018,.36,abs(P.y-58.)));
    vec2 q=gl_FragCoord.xy/iceScreen;
    q.y=1.-q.y;
    vec3 mirrorLight=texture2D(iceView,q+vec2(bank-.5,grit-.5)*vec2(.009,.018)).rgb;
    outgoingLight*=mix(vec3(1.),vec3(.43,.55,.72),river*skyNight);
    outgoingLight=mix(outgoingLight,mirrorLight,river*iceWeight*(.11+.41*rim*rim));
    if(P.x< -265.&&P.x> -475.){
     float lane=abs(mod(P.x+316.5,29.)-14.5);
     vec3 hue=mix(vec3(.064,.59,.73),vec3(.78,.094,.51),.5+.5*cos((P.x+302.)*.108));
     outgoingLight+=hue*exp(-lane*.44)*exp(-abs(P.z-225.)*.09)*.64;
    }
    float R=length(P.xz+vec2(552.,-225.));
    outgoingLight+=vec3(.96,.42,.074)*exp(-R*.21)+vec3(.026,.32,.45)*exp(-abs(R-34.)*.74);
   }
   float pool=.44+.44*cos(P.x*.34+sin(P.z*.68)+bank);
   if(uv.x>-232.&&uv.x< -73.&&abs(uv.y-225.)<35.){
    float home=clamp(round((uv.x+211.)/17.),0.,7.);
    vec2 center=vec2(-211.+17.*home,225.+(uv.y<225.?-1.:1.)*(28.+3.*mod(home,2.)));
    if(uv.y<225.||home<3.||home>4.){
     vec2 D=uv-center;
     outgoingLight*=1.-.58*exp(-.033*dot(D,D));
     D.y+=uv.y<225.?-5.7:5.7;
     outgoingLight+=vec3(.59,.218,.04)*exp(-.078*dot(D,D))*(.17+.83*skyNight);
    }
    vec2 lamp=vec2(clamp(round((uv.x+220.)/15.),0.,9.)*15.-220.,uv.y<225.?210.:240.);
    vec2 gap=uv-lamp;
    outgoingLight+=vec3(.64,.29,.085)*exp(-dot(gap,gap)*.078)*(.24+.76*skyNight);
    float glint=abs(mod(uv.x+212.5,45.)-22.5+bank*.3);
    outgoingLight+=vec3(.34,.135,.061)*skyNight*glacier*exp(-glint*1.56)*(.48+.66*bank);
   }
   float music=length(uv-vec2(-150.,267.));
   outgoingLight+=vec3(.74,.269,.036)*exp(-.48*abs(music-7.62));
   vec3 cavern=(ice*vec3(.056,.39,.62))*(.25+pool*.81)+vec3(.027,.25,.42)*pow(rim,2.);
   cavern+=vec3(.46,.74,1.)*pow(cracks,5.)*.56;
   outgoingLight=mix(outgoingLight,cavern+outgoingLight*.075,cave);
   #include <opaque_fragment>
  `).replace('#include <fog_fragment>',`
   // Radial atmospheric perspective also covers the corners of a wide lens.
   float haze=1.-exp(-pow(fogDensity*length(cameraPosition-vGround),2.));
   float fade=smoothstep(reach*.58,reach-68.,distanceXZ);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mix(haze,1.,fade));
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
export function highlands(parent,K,noise,dusk,glassUniforms){
 const {group,batch,rock,cyl,glow,box,rand}=K
 const reach={value:360},land=group(parent),update=tiles(land,K,landMaterial(noise,dusk,reach,glassUniforms))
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
 return {land,update(s,wide){reach.value=wide?(K.lite?395:568):(K.lite?272:371);update(s,wide);for(const f of tunnels)f(s)}}
}
const snowTint=0xe7f6ff

