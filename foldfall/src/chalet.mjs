import * as T from './vendor/three.module.min.js'
const PI=Math.PI,{cos,sin}=Math
const trim=0x522a2c,gold=0xe4a44d,ice=0xe0eeff,lit=0xffdf8c,red=0xad1531
// Local coordinates survive batching. Lighting follows the recesses of each shop.
export function finishes(K){
 const {texture,shared}=K
 const tex=texture(256,256,(g,w,h)=>{
  let a=47
  const im=g.createImageData(w,h)
  for(let i=0;i<w*h*4;i+=4){
   a=(Math.imul(16807,a)>>>0)%2147483647
   im.data.set([a%256,(a>>8)%256,(a>>16)%256,255],i)
  }
  g.putImageData(im,0,0)
 })
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.NoColorSpace
 const paint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 paint.userData.finishes=true
 paint.onBeforeCompile=sh=>{
  sh.uniforms.grain={value:tex}
  sh.vertexShader='attribute float finish;varying vec4 wall;varying vec3 axis;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wall=vec4(position,finish);axis=normal;')
  sh.fragmentShader='uniform sampler2D grain;varying vec4 wall;varying vec3 axis;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=wall.xyz;
    vec2 co=abs(axis.y)>.72?p.xz:vec2(abs(axis.z)>.62?p.x:p.z,p.y);
    vec3 noisev=texture2D(grain,co*.21).rgb;
    float kind=wall.w;
    float grainy=.87+.22*noisev.r;
    if(kind<.5){
      float phase=co.y+.023*sin(5.*co.x)+.08*texture2D(grain,co*.018).r;
      grainy*=.75+.41*texture2D(grain,vec2(co.x*.009,phase*.21)).g+.10*sin(phase*94.);
    }else if(kind<1.5){
      vec2 uv=co*vec2(2.18,5.1);
      uv.x+=.5*mod(floor(uv.y),2.);
      float cell=texture2D(grain,(floor(uv)+.5)/256.).r;
      vec2 cr=abs(fract(uv)-.5);
      float joint=smoothstep(.427,.493,max(cr.x,cr.y*.99)+noisev.b*.03);
      grainy*=mix(.62+.79*cell,1.66,joint*.72);
    }
    float front=smoothstep(1.18,1.7,p.z);
    float row=abs(abs(p.x)-1.3);
    float sunroom=exp(-.95*row*row-1.31*pow(abs(p.y-1.56),2.))*front;
    float lamps=exp(-4.1*pow(abs(abs(p.x)-.682),2.)-3.7*pow(abs(p.y-2.14),2.))*front;
    float loft=exp(-1.56*pow(abs(p.y-4.27),2.))*front;
    float occl=1.-.52*exp(-abs(p.y-3.16)*5.)-.39*exp(-abs(p.y-5.15)*4.);
    vec3 warmth=vec3(1.,.41,.094)*(sunroom*1.64+lamps*2.36+loft*.76+.065);
    outgoingLight=(outgoingLight+diffuseColor.rgb*warmth)*grainy*occl;
    if(kind>2.5 && kind<3.5){
      vec3 R=reflect(-normalize(vViewPosition),normal);
      outgoingLight+=vec3(1.,.64,.26)*(.128+.82*pow(1.-abs(R.y-.06)*.8,9.));
    }
    if(kind>3.5)outgoingLight+=vec3(.12,.23,.42)*(.43+.58*axis.y);
    #include <opaque_fragment>
  `)
 }
 const pane=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 pane.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 loc;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloc=position;')
  sh.fragmentShader='varying vec3 loc;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   float v=sin(6.8*loc.y+1.4*loc.x)+.3*sin(35.*loc.x);
   outgoingLight*=vec3(1.4,.86+.32*v,.64+.45*v);
   #include <opaque_fragment>
  `)
 }
 for(const mat of [paint,pane,tex])shared.add(mat)
 return {paint,pane}
}
export function chalet(K,g,j,F,M){
 const {group,mesh,box,cyl,rock,lite}=K,{dot,print,parcel,garland,ring,bow}=F
 const coat=[0xa42b3f,0x136866,0x215582,0x146155,0x94253c,0x765339][j]
 const plaster=[0xf4c385,0xffda9c,0xafd4d3,0xecd5aa,0xffc66a,0xb1c6cf][j],brick=j%2?0xb34a35:0x815043
 const B=(q,x,y,z,w,h,d,c=trim,k=0)=>{
  let m=box(q,x,y,z,w,h,d,c,M.paint);m.userData.finish=k;return m
 }
 const C=(q,x,y,z,t,b,h,c,k=0,n=12)=>{
  let m=cyl(q,x,y,z,t,b,h,c,n,M.paint);m.userData.finish=k;return m
 }
 const join=(q,a,b,y,v,z,w,d,c,k=0)=>{B(q,(a+b)/2,(y+v)/2,z,Math.hypot(b-a,v-y),w,d,c,k).rotation.z=Math.atan2(v-y,b-a)}
 const lamp=(q,x,y,z,w,h)=>box(q,x,y,z,w,h,.065,lit,M.pane)
 const cap=(q,x,y,z,w,d)=>B(q,x,y,z,w,.104,d,ice,4)
 function arch(q,x,y,z,r,w,color,mode=0){
  let m=mesh(q,new T.TorusGeometry(r,w,6,lite?10:18,PI),color,x,y,z,1,1,1,M.paint);m.userData.finish=mode
 }
 function lightwell(q,x,y,z,w,h){
  const r=w*.5
  B(q,x,y+h*.5,z,w+.16,h+.1,.12)
  lamp(q,x,y+h*.5,z+.079,w,h)
  C(q,x,y+h,z+.09,r,r,.098,lit,0,18).material=M.pane
  q.children.at(-1).rotation.x=PI/2
  arch(q,x,y+h,z+.145,r+.04,.084,trim)
  arch(q,x,y+h,z+.19,r,.027,gold,3)
  for(let d of [-1,1])B(q,x+d*(r+.024),y+h/2,z+.14,.074,h+.06,.122)
  for(let k=1;k<4;k++){
   const a=k*PI/4;join(q,x,x+r*cos(a),y+h,y+h+r*sin(a),z+.17,.029,.06,trim)
  }
  B(q,x,y+h/2,z+.16,.037,h,.056)
  for(let t of [.52,1])B(q,x,y+h*t,z+.16,w,.04,.079)
  B(q,x,y-.06,z+.12,w+.27,.14,.33,coat);cap(q,x,y+.017,z+.23,w+.32,.24)
 }
 // A stone footing, brickwork and projecting stucco upper storey.
 B(g,0,.02,0,4.74,.89,3.57,0x51465a,1)
 B(g,0,1.67,0,4.48,2.76,3.25,brick,1)
 B(g,0,4.12,0,4.72,2.13,3.57,plaster,2)
 const high=j===3||j===4?8.29:j===2?8.06:7.47
 const peak=new T.Shape()
 peak.moveTo(-2.38,5.13);peak.lineTo(0,high);peak.lineTo(2.38,5.13)
 mesh(g,new T.ExtrudeGeometry(peak,{depth:3.55,bevelEnabled:false}),plaster,0,0,-1.78,1,1,1,M.paint).userData.finish=2
 for(let d of [-1,1]){
  const side=group(g,d*2.26,0,0);side.rotation.y=d*PI/2
  for(let u of [-.874,.874]){
   lightwell(side,u,.89,0,.86,1.15)
   lightwell(side,u,3.68,.16,.61,.77)
  }
  for(let t of [-1,0,1]){
   B(side,t*1.6,1.72,.02,.19,2.78,.23,coat)
   B(side,t*1.61,4.24,.14,.16,1.93,.2)
  }
  for(let y of [.5,2.75,3.19,5.11]){
   B(side,0,y,.092,3.88,.19,.33,coat);B(side,0,y+.092,.14,3.91,.04,.369,gold,3)
  }
  for(let u of [-1.95,-1.58,-1.21,-.84,-.47,0,.47,.84,1.21,1.58,1.95]){
   if(lite&&u!==0)continue
   B(side,u,4.99,.31,.112,.18,.66,trim).rotation.x=-.67
  }
  // Splayed eaves, layered cornices and an uneven drift along the verge.
  const t=high-5.08
  const run=2.49,ang=Math.atan2(t,run),length=Math.hypot(t,run),z=2.24
  const roof=group(g,d*run/2,high-t/2,0);roof.rotation.z=-d*ang
  B(roof,0,0,0,length+.33,.29,4.48,coat)
  B(roof,0,.173,0,length+.38,.16,4.55,0x365774)
  B(roof,0,.352,0,length+.42,.28,4.6,ice,4)
  B(roof,0,-.144,z,length+.32,.13,.21,trim)
  B(roof,0,.039,z+.066,length+.4,.072,.1,gold,3)
  for(let k=0;k<13;k++){
   let u=k/12-.5,X=d*u*length
   dot(roof,X,-.131,z+.126,.046,k%3?lit:0xff8746)
   if(!lite){
    rock(roof,X,.41,2.24,.31,.13+.046*sin(k*3),.166,ice)
    if(k%2===0)C(g,d*(k*.207+.12),high-.45-t*k/12,2.25,.055,.004,.24+.22*cos(k*2),0xbfe6fc,4,6)
   }
  }
  join(g,0,d*2.36,high-.23,5,1.826,.17,.182,trim)
  for(let off of [.68,1.46,2.234]){
   B(g,d*off,4.24,1.82,.123,1.96,.17)
   if(off<2){
    let h=(high-5.17)*(1-off/2.38);B(g,d*off,5.16+h*.5,1.84,.125,h,.16)
   }
  }
  join(g,d*1.52,d*2.19,3.42,4.83,1.81,.12,.122,trim)
  join(g,d*.74,d*1.39,5.78,5.23,1.86,.094,.17,trim)
 }
 for(let y of [.54,2.98,3.28,5.16]){
  B(g,0,y,1.846,4.97,.179,.46,coat)
  B(g,0,y+.08,2.084,4.98,.047,.078,gold,3)
  if(y===5.16||y===.54)cap(g,0,y+.165,2.015,5.06,.28)
 }
 for(let u of [-1,0,1])lightwell(g,u*1.075,3.68,1.87,.66,.877)
 // Half-octagonal shop windows, deep brass trim and actual objects between glass and wall.
 for(let d of [-1,1]){
  const bay=group(g,1.389*d,0,1.642)
  B(bay,0,.555,.25,1.53,.48,.65,coat)
  print(bay,0,1.631,.04,1.462,1.86,j,1)
  for(let k of [-1,0,1]){
   const panel=group(bay,k*.618,0,k?.332:.567);panel.rotation.y=k*.987
   const w=k?.55:.944
   if(k)lamp(panel,0,1.746,-.068,w,1.74)
   for(let side of [-1,1])B(panel,w*.5*side,1.63,0,.068,1.935,.082,coat)
   for(let y of [.752,2.17,2.53]){
    B(panel,0,y,0,w+.04,.081,.101,trim)
    B(panel,0,y+.034,.046,w+.04,.023,.052,gold,3)
   }
   if(!k){
    B(panel,0,1.66,0,.042,1.762,.072)
    for(let a of [-.34,-.115,.115,.34])B(panel,a,2.355,0,.033,.274,.036,gold,3).rotation.z=.56
    for(let a of [-1,1])parcel(panel,a*.25,.776,-.231,.289,a<0?red:coat)
   }
  }
  B(bay,0,2.68,.33,1.701,.23,.993,coat).rotation.x=.27
  cap(bay,0,2.791,.358,1.74,1.04).rotation.x=.27
  cap(bay,0,.72,.521,1.55,.27)
  for(let u of [.566,2.209]){
   B(g,d*u,1.659,1.81,.155,2.41,.376,coat)
   for(let y of [.693,2.477])B(g,d*u,y,1.82,.241,.122,.427,gold,3)
  }
  const lantern=group(g,.674*d,2.21,2.32)
  B(lantern,0,.36,-.19,.045,.05,.5,trim)
  C(lantern,0,0,0,.125,.09,.356,lit,0,6).material=M.pane
  for(let k of [-1,1]){
   C(lantern,0,k*.227,0,k===1?.023:.122,k===1?.157:.038,.131,gold,3,6)
   B(lantern,.089*k,0,.048,.019,.351,.026)
  }
 }
 B(g,0,1.374,1.7,.976,2.07,.173,coat)
 for(let d of [-1,1])B(g,.203*d,.855,1.81,.318,.648,.069,trim)
 lightwell(g,0,1.368,1.804,.615,.612)
 dot(g,.328,1.16,1.853,.079,gold)
 for(let n=0;n<3;n++){B(g,0,.133*n+.088,2.31-.232*n,1.32,.188,.498,0x64526a,1);cap(g,0,.133*n+.157,2.31-.232*n,1.36,.5)}
 // Carved projecting sign and balcony over the entrance.
 B(g,0,3.039,2.2,3.38,.657,.243,trim)
 print(g,0,3.038,2.337,3.23,.546,j,2)
 cap(g,0,3.413,2.213,3.5,.361)
 B(g,0,3.492,2.073,3.63,.13,.92,coat)
 for(let k=-8;k<=8;k++)B(g,k*.207,3.811,2.476,.05,.584,.051,gold,3)
 B(g,0,4.103,2.471,3.52,.101,.114,trim);cap(g,0,4.184,2.471,3.63,.17)
 garland(g,0,4.166,2.555,3.44,.294,20)
 for(let d of [-1,1])bow(g,1.635*d,4.059,2.7,.79)
 // Round attic light and gilded spokes.
 const y=5.967
 C(g,0,y,1.885,.521,.521,.15,lit,0,24).rotation.x=PI/2
 g.children.at(-1).material=M.pane
 for(let r of [.5,.61])ring(g,0,y,1.96,r,.058,r>.55?gold:trim,r>.55?K.metal:false)
 for(let k=0;k<4;k++)B(g,0,y,1.989,.052,1,.056,trim).rotation.z=k*PI/4
 dot(g,0,y,2.04,.117,lit)
 C(g,0,high+.69,0,.019,.069,1.33,gold,3,8);dot(g,0,high+1.33,0,.12,lit)
 const side=j%2?-1:1
 B(g,-1.41*side,high-.83,-.9,.589,2.72,.654,brick,1)
 for(let a of [.12,.42])B(g,-1.41*side,high+a,-.9,.746,.137,.79,trim)
 cap(g,-1.41*side,high+.562,-.9,.832,.86)
 if(j===3||j===2||j===1||j===5){
  const tower=group(g,side*2.447,0,.618),h=j===3?6.76:j===2?7.19:5.35
  const band=(y,r,w,c,k=0)=>C(tower,0,y,0,r,r,w,c,k,8).rotation.y=PI/8
  band(h*.5-.286,1.024,h+.57,brick,1)
  for(let y of [.532,2.869,h-1.754,h-.02]){
   band(y,1.11,.247,coat);band(y+.123,1.141,.076,gold,3);band(y+.219,1.141,.118,ice,4)
  }
  for(let k=0;k<8;k++){
   const q=group(tower);q.rotation.y=k*PI/4
   B(q,.395,h/2,.96,.097,h,.14,trim)
   for(let base of [1.036,h-1.388]){
    lamp(q,0,base+.47,.958,.466,1.01)
    B(q,0,base+.47,1,.051,1.08,.061)
    B(q,0,base+.686,1,.49,.046,.05)
    cap(q,0,base-.073,1.017,.59,.22)
   }
  }
  const profile=[[0,1.424],[.35,1.226],[.72,.894],[1.19,.619],[1.93,.362],[2.84,.107],[3.26,.027]]
  for(let k=1;k<profile.length;k++){
   let [a,r]=profile[k-1],[b,t]=profile[k]
   C(tower,0,h+(a+b)*.5,0,t,r,b-a,k===2||k===5?ice:0x18606b,k===2||k===5?4:2,8).rotation.y=PI/8
   band(h+a,r+.032,.064,gold,3)
  }
  C(tower,0,h+3.34,0,.021,.061,1,gold,3,8)
  dot(tower,0,h+3.754,0,.169,lit)
  for(let d of [-1,1])B(tower,0,h+3.735,0,.061,.738,.067,lit,3).rotation.z=d*.785
 }
}
