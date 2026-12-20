/* 第二页 · 飞鸟：程序生成的低多边形小鸟（身体 + 一片片羽毛），CPU 透视投影，WebGL 颗粒/网点着色。
   近处几只大鸟沿对角线飞，远处几只模糊的“鬼影”鸟（低分辨率画布放大=自然虚化）。由 canopy.js 的帧循环驱动，暂停逻辑共用。 */
window.CanopyBirds=function(scene,before){
 const farCv=document.createElement('canvas');farCv.className='can-birds far'
 const lane=document.createElement('div');lane.className='can-flight';lane.setAttribute('aria-hidden','true')
 const MOTTO='No destination but still no stop'
 lane.innerHTML=`<svg class="can-grid"></svg><div class="can-motto"><span>${MOTTO}</span><span class="mir">${MOTTO}</span></div>`
 const nearCv=document.createElement('canvas');nearCv.className='can-birds near'
 scene.insertBefore(farCv,scene.firstChild)
 scene.insertBefore(lane,before);scene.insertBefore(nearCv,before)
 const gridSvg=lane.querySelector('.can-grid'),motto=lane.querySelector('.can-motto')

 const VS=`attribute vec3 p;attribute vec2 uv;attribute vec2 sk;varying vec2 v;varying vec2 s;
 void main(){v=uv;s=sk;gl_Position=vec4(p,1.);}`
 const FS=`precision mediump float;varying vec2 v;varying vec2 s;
 uniform float night,alpha,soft,seed;
 float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
 void main(){
  float m=1.,tone=s.x;
  if(s.y>.5){
   float w=mix(1.,.3,pow(v.y,2.));
   float ex=abs(v.x)/w;
   float rag=h(floor(gl_FragCoord.xy*.7)+seed)*.16*v.y;
   m=smoothstep(1.,.5-soft*.4,ex+rag)*smoothstep(1.,.82-soft*.3,v.y);
   float barb=fract(v.y*34.+abs(v.x)*5.);
   m*=.8+.2*smoothstep(0.,.45,barb);
   tone+=.38*smoothstep(.35,1.,v.y)*(s.y>1.5?1.:.6)+.1*(1.-smoothstep(0.,.12,abs(v.x)));
  }
  else tone*=.72;
  float n=h(gl_FragCoord.xy+seed);
  float keep=m*(1.-.62*smoothstep(.42,1.05,tone));
  if(keep<mix(n,.5,soft))discard;
  vec3 col=night>.5?mix(vec3(.40,.41,.43),vec3(.95,.95,.97),clamp(tone,0.,1.)):mix(vec3(.055,.055,.06),vec3(.46,.46,.48),clamp(tone,0.,1.));
  col+=(h(gl_FragCoord.xy*1.7+3.1)-.5)*(night>.5?.2:.26);
  gl_FragColor=vec4(col*alpha,alpha);
 }`
 function mk(cv){
   const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:true})
   if(!gl)return null
   const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
   const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr)
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
   const L={p:gl.getAttribLocation(pr,'p'),uv:gl.getAttribLocation(pr,'uv'),sk:gl.getAttribLocation(pr,'sk')}
   gl.enableVertexAttribArray(L.p);gl.enableVertexAttribArray(L.uv);gl.enableVertexAttribArray(L.sk)
   gl.vertexAttribPointer(L.p,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(L.uv,2,gl.FLOAT,false,28,12);gl.vertexAttribPointer(L.sk,2,gl.FLOAT,false,28,20)
   const U={};['night','alpha','soft','seed'].forEach(k=>U[k]=gl.getUniformLocation(pr,k))
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
   return {gl,U,cv}
 }
 let A=null,B=null
 try{A=mk(nearCv);B=mk(farCv)}catch(e){console.warn('birds gl',e)}
 if(!A){nearCv.remove();farCv.remove()}

 /* ---------- 向量 ---------- */
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k]
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]}
 const rot=(v,ax,an)=>{const c=Math.cos(an),s=Math.sin(an);return add(add(mul(v,c),mul(crs(ax,v),s)),mul(ax,dot(ax,v)*(1-c)))}
 const LIGHT=nrm([-.35,.85,.45])

 /* ---------- 相机 ---------- */
 let W=1,H=1,asp=1
 const F=1/Math.tan(19*Math.PI/180)
 const unproj=(sx,sy,D)=>{const nx=sx/W*2-1,ny=1-sy/H*2;return [nx*D*asp/F,ny*D/F,-D]}
 // 飞行路径：屏幕上左下 → 右上
 let PA=[0,0],PB=[0,0]
 const pathPt=(u,off)=>{const dx=PB[0]-PA[0],dy=PB[1]-PA[1],l=Math.hypot(dx,dy);return [PA[0]+dx*u-dy/l*off,PA[1]+dy*u+dx/l*off]}

 /* ---------- 几何缓冲 ---------- */
 let V=new Float32Array(1<<15),vn=0
 function vert(w,u0,u1,tone,kind){
   const D=-w[2];if(vn+7>V.length){const n=new Float32Array(V.length*2);n.set(V);V=n}
   V[vn++]=F*w[0]/(D*asp);V[vn++]=F*w[1]/D;V[vn++]=Math.min(.99,(D-2)/40*2-1)
   V[vn++]=u0;V[vn++]=u1;V[vn++]=tone;V[vn++]=kind
 }
 function shade(a,b,c,base){const n=nrm(crs(sub(b,a),sub(c,a)));return Math.min(1,base+.62*Math.abs(dot(n,LIGHT)))}
 function tri(a,b,c,base,ua,ub,uc,kind){const t=shade(a,b,c,base);vert(a,ua[0],ua[1],t,kind);vert(b,ub[0],ub[1],t,kind);vert(c,uc[0],uc[1],t,kind)}
 const U0=[0,.3]
 function feather(X,r,d,wv,len,wd,base,kind){
   const h=wd*.5,a=X(sub(r,mul(wv,h))),b=X(add(r,mul(wv,h))),tip=add(r,mul(d,len))
   const c=X(add(tip,mul(wv,h*.95))),e=X(sub(tip,mul(wv,h*.95)))
   tri(a,b,c,base,[-1,0],[1,0],[1,1],kind);tri(a,c,e,base,[-1,0],[1,1],[-1,1],kind)
 }
 // 身体轮廓（沿前进方向 x）：[x, 半径]
 const PROF=[[-.25,.018],[-.2,.05],[-.12,.085],[-.03,.104],[.06,.1],[.13,.084],[.18,.072],[.215,.074],[.25,.078],[.28,.074],[.305,.06],[.325,.04],[.338,.018],[.37,.004]]
 const SEG=12

 function bird(b){
   const S=b.size,pos=b.pos,f=b.f,up=b.up,rt=b.rt
   const X=l=>add(pos,add(add(mul(f,l[0]*S),mul(up,l[1]*S)),mul(rt,l[2]*S)))
   // 身体
   const ring=PROF.map(([x,r])=>{const pts=[];for(let k=0;k<SEG;k++){const a=k/SEG*Math.PI*2;pts.push(X([x,Math.sin(a)*r*1.02+(x>.17?.022:0)-(x>.33?.008:0),Math.cos(a)*r*.92]))}return pts})
   for(let i=0;i<ring.length-1;i++)for(let k=0;k<SEG;k++){const k2=(k+1)%SEG,a=ring[i][k],c=ring[i][k2],d=ring[i+1][k],e=ring[i+1][k2]
     tri(a,d,e,.04,U0,U0,U0,0);tri(a,e,c,.04,U0,U0,U0,0)}
   // 翅膀
   const ph=b.ph,sn=Math.sin(ph),cs=Math.cos(ph)
   const gl=b.glide // 0..1 收翅滑翔
   const fold=Math.pow(Math.max(0,cs),1.4)*(1-gl)+gl*.85
   const th1=(.18+.95*sn)*(1-gl)+gl*-.05,th2=(.4*Math.sin(ph-.7))*(1-gl)-.15*gl
   const sw1=.15+.55*fold,sw2=.25+1.15*fold,spread=1-.8*fold
   for(const sd of [1,-1]){
     const Sh=[.06,.07,.07*sd]
     const d1=nrm([-Math.sin(sw1),Math.sin(th1),Math.cos(th1)*Math.cos(sw1)*sd])
     const Wr=add(Sh,mul(d1,.3))
     const d2=nrm([-Math.sin(sw2),Math.sin(th1+th2),Math.cos(th1+th2)*Math.cos(sw2)*sd])
     const Tp=add(Wr,mul(d2,.22))
     const back1=nrm(sub([-1,0,0],mul(d1,dot([-1,0,0],d1))))
     const back2=nrm(sub([-1,0,0],mul(d2,dot([-1,0,0],d2))))
     const n1=nrm(crs(d1,back1)),n2=nrm(crs(d2,back2))
     // 次级飞羽：沿手臂
     for(let i=0;i<8;i++){const t=i/7,r=add(Sh,mul(sub(Wr,Sh),.08+t*.92))
       const d=nrm(add(mul(back1,1),mul(d1,.12+.25*t*spread)))
       feather(X,r,d,nrm(crs(n1,d)),.27+.05*t,.085,.08,1)}
     // 初级飞羽：手部扇形展开
     for(let i=0;i<9;i++){const t=i/8,r=add(Wr,mul(sub(Tp,Wr),t*.85))
       const an=(.25+t*1.25)*(.35+.65*spread)
       const d=nrm(add(mul(back2,Math.cos(an)),mul(d2,Math.sin(an))))
       feather(X,r,d,nrm(crs(n2,d)),.3+.16*Math.sin(t*2.6),.062,.06,2)}
     // 覆羽：前缘一片
     const Sb=add(Sh,mul(back1,.13)),Wb=add(Wr,mul(back1,.12)),Tb=add(Tp,mul(back2,.07))
     tri(X(Sh),X(Wr),X(Wb),.02,U0,U0,U0,0);tri(X(Sh),X(Wb),X(Sb),.02,U0,U0,U0,0)
     tri(X(Wr),X(Tp),X(Tb),.03,U0,U0,U0,0);tri(X(Wr),X(Tb),X(Wb),.03,U0,U0,U0,0)
   }
   // 尾羽扇
   const ts=.12+.22*b.tail
   for(let i=0;i<6;i++){const t=i/5-.5,an=t*ts*2
     const d=nrm([-Math.cos(an),-.08+.05*Math.sin(ph),Math.sin(an)])
     feather(X,[-.2,.012,t*.03],d,[d[2],0,-d[0]],.17+Math.abs(t)*.05,.05,.06,1)}
 }

 /* ---------- 鸟群 ---------- */
 const rnd=(a,b)=>a+Math.random()*(b-a)
 function spawn(far,u){
   return far?{u,off:rnd(-150,-70),D:rnd(15,22),size:rnd(.6,.72),ph:rnd(0,6.3),fq:rnd(1,1.4),yaw:rnd(-.5,.5),roll0:rnd(-.9,.9),glideT:rnd(0,9),tail:Math.random(),bank:rnd(0,6),glide:0,seed:Math.random()*99}
   :{u,off:rnd(-26,26),D:rnd(6.2,10.5),size:rnd(.48,.58),ph:rnd(0,6.3),fq:rnd(1.05,1.5),yaw:rnd(-.55,.55),roll0:rnd(-1.1,1.1),glideT:rnd(0,9),tail:Math.random(),bank:rnd(0,6),glide:0,seed:Math.random()*99}
 }
 const NEAR=[],FAR=[]
 for(let i=0;i<6;i++)NEAR.push(spawn(false,-.12+i*.215))
 for(let i=0;i<4;i++)FAR.push(spawn(true,-.1+i*.3))
 let startle=0,dpr=1

 function pose(b,dt,time,still){
   const sp=still?0:(.032+.07*startle)*(9/b.D)
   b.u+=sp*dt
   if(b.u>1.15){const nb=spawn(b.D>13,-.18);Object.assign(b,nb)}
   const fq=b.fq*(1+1.6*startle)
   b.glideT+=dt
   // 小鸟的“扑几下、收翅滑一下”：每 ~5s 滑翔 0.8s
   const cyc=(b.glideT%5.2),g=cyc>4.3?Math.sin((cyc-4.3)/.9*Math.PI):0
   b.glide=startle>.3?0:g
   if(!still)b.ph+=dt*fq*Math.PI*2*(1-.85*b.glide)
   const p=pathPt(b.u,b.off+Math.sin(time*.4+b.bank)*8)
   b.pos=unproj(p[0],p[1],b.D)
   const q=pathPt(b.u+.02,b.off),pq=unproj(q[0],q[1],b.D)
   let f=nrm(add(nrm(sub(pq,b.pos)),[0,0,b.yaw]))
   let up=nrm(sub([0,1,0],mul(f,f[1])))
   const roll=b.roll0+.35*Math.sin(time*.7+b.bank)
   up=rot(up,f,roll)
   // 机头随扑翼轻轻上扬
   const rt0=nrm(crs(f,up)),pitch=.12*Math.sin(b.ph+1.2)*(1-b.glide)
   f=rot(f,rt0,pitch);up=rot(up,rt0,pitch)
   b.f=f;b.up=up;b.rt=nrm(crs(f,up))
   b.pos=add(b.pos,mul(up,-.05*b.size*Math.sin(b.ph)))
 }
 function draw(R,list,alpha,soft,night){
   const gl=R.gl;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniform1f(R.U.night,night?1:0);gl.uniform1f(R.U.soft,soft)
   for(const b of list){
     vn=0;bird(b)
     // 靠近右侧应用名的鸟淡一些
     const sx=(b.pos[0]*F/(b.D*asp)+1)*.5
     const a=alpha*(sx>.45?.72:1)*Math.min(1,Math.min(b.u+.12,1.12-b.u)*6)
     gl.uniform1f(R.U.alpha,Math.max(0,a));gl.uniform1f(R.U.seed,b.seed)
     gl.bufferData(gl.ARRAY_BUFFER,V.subarray(0,vn),gl.DYNAMIC_DRAW)
     gl.drawArrays(gl.TRIANGLES,0,vn/7)
   }
 }
 function buildGrid(){
   const C=13,dx=PB[0]-PA[0],dy=PB[1]-PA[1],l=Math.hypot(dx,dy)
   let d1='',d2=''
   for(let y=0;y<H;y+=C)for(let x=0;x<W;x+=C){
     const cx=x+C/2,cy=y+C/2,u=((cx-PA[0])*dx+(cy-PA[1])*dy)/(l*l),dist=((cx-PA[0])*dy-(cy-PA[1])*dx)/l
     const band=30+14*Math.sin(u*9)
     if(u<.02||u>.98||Math.abs(dist+6)>band)continue
     const r=`M${x} ${y}h${C}v${C}h${-C}z`
     if(Math.abs(dist+6)<band*.55&&u>.12&&u<.88)d1+=r;else d2+=r
   }
   gridSvg.setAttribute('viewBox',`0 0 ${W} ${H}`)
   gridSvg.innerHTML=`<path d="${d2}" opacity=".45"/><path d="${d1}"/>`
   // 文字沿路径
   const ang=Math.atan2(dy,dx)*180/Math.PI,p=pathPt(.36,34)
   motto.style.cssText=`left:${p[0]}px;top:${p[1]}px;transform:translate(-50%,-50%) rotate(${ang.toFixed(2)}deg)`
 }
 return {
   resize(w,h,d){
     W=w;H=h;asp=W/H;dpr=d
     PA=[-W*.06,H*.97];PB=[W*1.06,H*.1]
     if(A){A.cv.width=Math.round(W*dpr);A.cv.height=Math.round(H*dpr);A.gl.viewport(0,0,A.cv.width,A.cv.height)}
     if(B){B.cv.width=Math.round(W*.42);B.cv.height=Math.round(H*.42);B.gl.viewport(0,0,B.cv.width,B.cv.height)}
     buildGrid()
   },
   step(dt,time,night,still){
     if(!A||!W)return
     const t0=performance.now()
     startle=Math.max(0,startle-dt*.45)
     FAR.forEach(b=>pose(b,dt,time,still));NEAR.forEach(b=>pose(b,dt,time,still))
     NEAR.sort((a,b)=>b.D-a.D)
     draw(A,NEAR,1,0,night)
     if(B)draw(B,FAR,night?.4:.42,.7,night)
     window.__birdMs=performance.now()-t0
   },
   startle(){startle=1},
   get n(){return NEAR.length+FAR.length}
 }
}
