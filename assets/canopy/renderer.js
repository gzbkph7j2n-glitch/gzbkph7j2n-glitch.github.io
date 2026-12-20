/* Small local WebGL 2 renderer. All tree parts use the same indexed mesh. */
window.canopyRenderer=function(canvas,mesh){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'})
 if(!gl)return null
 const vert=`#version 300 es
 precision highp float;
 in vec3 pos,normal,pivot;
 in vec4 param;
 in vec3 aux;
 uniform vec4 motion,season;
 uniform vec4 action;
 out vec3 n;
 out vec4 props;
 out vec4 weather;
 out vec3 uvk;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void main(){
   float time=motion.x, tilt=motion.y, lean=motion.z, entry=motion.w;
   float mode=season.x, pulse=season.y, dusk=season.z, flurry=season.w;
   float type=param.x,ph=param.w,t=aux.x;
   vec3 q=pos,N=normal;
   float bloom=clamp(.98-mode*.41+.075*sin(time*.7+ph),0.,1.);
   float f=smoothstep(-15.,530.,560.-pivot.y);
   float swell=smoothstep(-.04,.58,entry-.39*f);
   float wave=sin(time*1.26+.012*pivot.x-.009*pivot.y+ph*.14);
   float near=exp(-length((action.xy-pivot.xy)*vec2(.013,.02)));
   float touch=near*action.z;
   float breath=(wave*.04+touch*.34+pulse*.32);
   if(type==1.||type==2.){
     float opening=mix(.16+ .84*bloom,.93,type-1.)*swell;
     vec3 v=q-pivot;
     float angle=breath+sin(ph+time*1.47)*.092+(1.-opening)*.8;
     v.xz=rot(angle)*v.xz;N.xz=rot(angle)*N.xz;
     v.yz=rot(breath+.18*wave)*v.yz;N.yz=rot(breath+.18*wave)*N.yz;
     v.xy*=opening;
     q=pivot+v;
   }
   if(type==3.||type==4.)q=pivot+(q-pivot)*swell*bloom;
   if(type==5.){
     float burst=step(6.,ph);
     float l=mix(fract(.078*time+ph*.173),clamp(flurry-.014*(ph-6.),0.,1.),burst);
     float angle=ph*4.37+l*15.;
     q*=smoothstep(.0,.08,l)*(1.-smoothstep(.64,1.,l));
     q.yz=rot(angle)*q.yz;N.yz=rot(angle)*N.yz;
     q.xy=rot(ph+l*7.)*q.xy;N.xy=rot(ph+l*7.)*N.xy;
     q+=pivot+vec3(sin(angle*.71)*26.+l*(80.+sin(ph)*140.),l*l*315.+l*127.,l*(80.+cos(ph)*75.));
   }
   float yaw=tilt+sin(time*.56)*.052+mode*.15-.41*(1.-swell)+pulse*.19;
   float pitch=lean+cos(time*.48)*.022;
   q.xz=rot(yaw)*(q.xz-vec2(80.,0.))+vec2(80.,0.);
   N.xz=rot(yaw)*N.xz;
   q.yz=rot(pitch)*(q.yz-vec2(292.,0.))+vec2(292.,0.);
   N.yz=rot(pitch)*N.yz;
   float g=clamp((610.-q.y)/560.,0.,1.);
   float flex=g*g*(.014*sin(time*1.06+g*2.)-.19*(1.-swell)+.055*pulse-.058*mode);
   q.xy=rot(flex)*(q.xy-vec2(8.,565.))+vec2(8.,565.);
   q.y+=g*(wave*1.6+mode*3.-pulse*19.)+touch*8.+(1.-swell)*g*60.;
   q.x+=touch*9.-(1.-swell)*g*45.;
   float zoom=1.+action.w*.13;
   q.xy=(q.xy-action.xy)*zoom+action.xy;
   float w=1.-q.z*.00081;
   q.xy=vec2(195.,300.)+(q.xy-vec2(195.,300.))*vec2(.87,.85)+vec2(-39.,39.)*w;
   gl_Position=vec4((q.x-195.)/195.,(300.-q.y)/300.,-q.z/600.,w);
   n=N;
   props=vec4(type,aux.y,aux.z,ph);
   weather=vec4(q.z,dusk,near*action.z,bloom);
   uvk=vec3(param.yz,param.x);
 }`
 const frag=`#version 300 es
 precision highp float;
 in vec3 n;
 in vec4 props,weather;
 in vec3 uvk;
 uniform sampler2D grain;
 out vec4 color;
 float noise(vec2 p){return texture(grain,p/256.).r;}
 void main(){
   float kind=round(props.x),ao=props.y,lit=props.z,phase=props.w;
   float z=weather.x,night=weather.y;
   vec3 N=normalize(n);
   if(N.z<0.)N=-N;
   vec3 L=normalize(vec3(.59,-.71,.38));
   vec2 uv=uvk.xy;
   float u=uv.x,v=uv.y;
   float d=max(0.,dot(L,N)),rim=pow(1.-abs(N.z),3.);
   float sp=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),18.);
   vec3 c;
   float a=clamp(ao,0.,1.);
   if(kind<.5){
     vec2 t=vec2(u*8.,v*3.);
     t.x+=.8*noise(t*vec2(1.,.22))+.19*noise(t*vec2(2.2,6.))+noise(t*.41)*1.23+noise(t*1.3)*.32+noise(t*3.4)*.27;
     float wood=noise(t)*.48+noise(t*2.29)*.26+noise(t*5.5)*.17+noise(t*12.)*.09;
     float fine=noise(t*vec2(12.,27.));
     float ridge=smoothstep(.2,.73,wood+fine*.08);
     float cracks=smoothstep(.29,.43,wood);
     float grainLight=.23+.72*ridge+.43*fine;
     vec3 bark=mix(vec3(.38,.38,.32),vec3(.78,.776,.687),ridge);
     bark=mix(bark,vec3(.925,.953,.903),night*.81);
     float incidence=.19+.27*lit+.71*d*lit+rim*.22;
     c=bark*grainLight*(.41+.59*cracks)*incidence*(.17+.88*a)+sp*.155*lit;
     c+=vec3(.06,.078,.068)*a+night*(.09+.31*rim)*a;
   }else if(kind==2.){
     float rib=1.-smoothstep(.008,.055,abs(u));
     float veins=pow(max(0.,cos(58.*v-12.*abs(u)+2.*sin(7.*v))),10.);
     float fleck=noise(vec2(u*17.,v*49.));
     vec3 sage=mix(vec3(.16,.24,.17),vec3(.54,.62,.43),fract(phase*4.7));
     sage+=night*vec3(.09,.14,.14);
     c=sage*(.43+.62*d+.25*lit+.15*fleck+.26*sp+.13*veins+.32*rib)*(.28+.83*a);
     c+=.07*rim+.04*abs(u);
   }else if(kind==3.||kind==4.){
     c=mix(vec3(.91,.86,.66),vec3(.63,.48,.23),kind-3.)*(.68+.32*d+.3*sp)*(.65+.45*a);
   }else{
     if(kind==5.){a=.88;lit=.85;}
     float vein=pow(max(0.,cos(u*35.+v*3.+sin(u*11.+phase+v*3.))),6.);
     float fiber=noise(vec2(u*75.,v*14.));
     vec3 silk=mix(vec3(.62,.64,.48),vec3(1.,.993,.944),smoothstep(.0,.63,v));
     float light=.44+.25*abs(dot(N,L))+.16*lit+.12*v+.1*rim+.2*sp;
     c=silk*light*(.58+.54*a)+.043*(fiber-vein)+.03*night;
     c+=.055*smoothstep(.85,1.,v);
   }
   vec3 haze=mix(vec3(.87,.9,.855),vec3(.105,.17,.14),night);
   c=mix(c,haze,.37*(1.-smoothstep(-92.,-12.,z)));
   c+=vec3(.17,.19,.16)*weather.z;
   color=vec4(c,1.);
 }`
 const program=gl.createProgram()
 for(let [kind,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
   const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader)
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
   gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const {vertices,indices}=mesh
 const shade=atob(window.canopyShade)
 for(let i=0;i<vertices.length/16;i++){
   vertices[i*16+14]=shade.charCodeAt(i*2)/255
   vertices[i*16+15]=shade.charCodeAt(i*2+1)/255
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW)
 for(let [name,size,off] of [['pos',3,0],['normal',3,3],['param',4,6],['pivot',3,10],['aux',3,13]]){
   let a=gl.getAttribLocation(program,name)
   gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,64,off*4)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
 const noise=new Uint8Array(256*256)
 let seed=339
 for(let i=0;i<noise.length;i++){seed=Math.imul(1664525,seed)+1013904223|0;noise[i]=seed>>>24}
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,noise)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.enable(gl.DEPTH_TEST)
 const uniforms=['motion','season','action'].map(name=>gl.getUniformLocation(program,name))
 return function draw(motion,season,action){
   gl.viewport(0,0,canvas.width,canvas.height)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniform4fv(uniforms[0],motion);gl.uniform4fv(uniforms[1],season);gl.uniform4fv(uniforms[2],action)
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0)
 }
}
