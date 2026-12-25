/* 郁闭层 · 第二页：开屏的白树做成立体主体。WebGL 深度视差 + 光泽 + 三维倾斜回弹，花瓣在前后景飘落，少量数码标注。 */
window.mountCanopy=function(pane,vp,actions){
 const items=[
   ['Messages','短信','sms'],['Takeout','外卖','takeout'],
   ['Map','地图','map'],['To-do','待办','todo'],['Bank','银行','bank'],['Fortune','今日签','fortune']
 ]
 const BASE='assets/'
 const PET=[]
 pane.innerHTML=`<section class="can-page" aria-label="郁闭层 · 白树">
 <div class="can-header">
  <div class="can-title">Canopy<small>STRATUM CLAUSUM</small></div>
  <div class="can-actions"><button type="button" class="can-back" aria-label="返回第一页"><svg viewBox="0 0 24 24"><path d="M20 12H3m7-7-7 7 7 7"/></svg></button>
  <button type="button" class="can-theme" aria-label="切换昼夜"><svg class="night" viewBox="0 0 24 24"><path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/><path d="M17 3v6m-3-3h6"/></svg>
  <svg class="day" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/></svg></button></div>
 </div>
 <div class="can-scene">
  <div class="can-stage"><div class="can-rig">
   <div class="can-petals back"></div>
   <canvas class="can-gl"></canvas>
   <div class="can-orbit"><i></i></div>
   <div class="can-fog"></div>
   <div class="can-petals front"></div>
  </div></div>
  <svg class="can-hud" aria-hidden="true"></svg>
  <div class="can-read" aria-hidden="true"><b>[ ARBOR · 3D ]</b><span class="rx">RX +00.0°</span><span class="ry">RY +00.0°</span></div>
  <div class="can-tree" role="img" aria-label="白树。拖动可三维倾斜，松开回弹"></div><div class="can-swipe"></div>
  ${items.map(([n,l,id],k)=>id?`<button type="button" class="can-link" aria-label="${l}"><i></i><em>0${k+1}</em><strong>${n}</strong><small>${l}</small></button>`:`<div class="can-link vacant" aria-hidden="true"><i></i><em>0${k+1}</em><strong>${n}</strong><small>${l} · RESERVED</small></div>`).join('')}
 </div>
 </section>`
 const $=s=>pane.querySelector(s)
 const scene=$('.can-scene'),stage=$('.can-stage'),rig=$('.can-rig'),canvas=$('.can-gl'),hit=$('.can-tree'),hud=$('.can-hud')
 const pBack=$('.can-petals.back'),pFront=$('.can-petals.front'),orbit=$('.can-orbit'),fog=$('.can-fog')
 const rxEl=$('.can-read .rx'),ryEl=$('.can-read .ry')
 const links=[...pane.querySelectorAll('.can-link')]
 const birds=window.CanopyBirds?window.CanopyBirds(scene,hud):null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const night=()=>vp.classList.contains('night-mode')
 let W=0,H=0,dpr=1,active=false,raf=0,last=0,time=0,fade=1,opening=false
 let TR={x:0,y:0,w:0,h:0},targets=[],pulse=[0,0,9]

 /* ---------- WebGL ---------- */
 const gl=canvas.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false})
 let prog,U={},texT,texA,ready=0,TPX=[1/1266,1/1080]
 const VS=`attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`
 const FS=`precision mediump float;varying vec2 v;
 uniform sampler2D T,A;uniform vec4 R;uniform vec2 tilt,px;uniform float time,night,fade;uniform vec3 pulse;uniform vec2 res;
 float hg(vec2 q){vec4 s=texture2D(T,q);return s.a*dot(s.rgb,vec3(.3,.59,.11));}
 void main(){
  vec2 uv=(v-R.xy)/R.zw;
  float d=texture2D(A,clamp(uv,0.,1.)).r;
  vec2 tuv=uv+vec2(-tilt.x,tilt.y)*(d-.45)*.05;
  float inb=step(0.,tuv.x)*step(tuv.x,1.)*step(0.,tuv.y)*step(tuv.y,1.);
  vec4 s=texture2D(T,tuv);float a=s.a*inb;
  float lum=dot(s.rgb,vec3(.3,.59,.11));
  float hx=hg(tuv+vec2(px.x*1.6,0.))-hg(tuv-vec2(px.x*1.6,0.));
  float hy=hg(tuv+vec2(0.,px.y*1.6))-hg(tuv-vec2(0.,px.y*1.6));
  vec3 n=normalize(vec3(-hx*2.4,-hy*2.4,1.));
  vec3 L=normalize(vec3(-.55+.35*sin(time*.23)-tilt.x*.7,-.6+tilt.y*.5,.62));
  float dif=.58+.42*max(dot(n,L),0.);
  float sp=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);
  float band=(uv.x*.75+uv.y*.55)-(fract(time*.055)*2.6-.6)-tilt.x*.25;
  float sheen=exp(-band*band*55.);
  vec2 su=uv-vec2(-tilt.x,tilt.y)*.022+vec2(.016,.026);
  float sh=texture2D(A,clamp(su,0.,1.)).g*step(0.,su.x)*step(su.x,1.)*step(0.,su.y)*step(su.y,1.);
  float glw=texture2D(A,clamp(uv,0.,1.)).b*step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
  float far=1.-d;
  vec3 col;float sa;vec3 sc;
  float pr=length((v-pulse.xy)*vec2(res.x/res.y,1.));float ring=exp(-pow((pr-pulse.z*.9)*9.,2.))*max(0.,1.-pulse.z*.8);
  if(night>.5){
   col=vec3(.79,.80,.82)*(.25+.85*lum)*dif+vec3(sp*.75)+vec3(.9)*sheen*.42*lum;
   col=mix(col,vec3(.045,.045,.05),far*.55);
   col+=vec3(ring*.6);
   sc=vec3(.86,.87,.9);sa=glw*.11*(1.-a)+ring*glw*.25;
  }else{
   col=mix(vec3(.10,.10,.11),vec3(.50,.50,.52),lum)*dif+vec3(sp*.85)+vec3(1.)*sheen*.38*lum;
   col=mix(col,vec3(.925,.933,.914),far*.5);
   col+=vec3(ring*.55);
   sc=vec3(0.);sa=sh*.2*(1.-a)*(.5+.5*d);
  }
  float edge=mix(.32,1.,smoothstep(.88,.5,v.x))*smoothstep(0.,.07,v.y)*smoothstep(1.,.9,v.y);
  float ue=smoothstep(1.,.84,uv.x)*smoothstep(0.,.06,uv.y)*smoothstep(1.,.9,uv.y);edge*=ue;
  a*=edge*fade;sa*=edge*fade;
  gl_FragColor=vec4(col*a+sc*sa*(1.-a),a+sa*(1.-a));
 }`
 function sh(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
 function tex(img,unit){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);return t}
 function load(src){return new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=no;i.src=src})}
 if(gl){try{
   prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog)
   const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
   const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
   ;['T','A','R','tilt','px','time','night','fade','pulse','res'].forEach(k=>U[k]=gl.getUniformLocation(prog,k))
   gl.uniform1i(U.T,0);gl.uniform1i(U.A,1)
   Promise.all([load(BASE+'sc-door/tree-day.webp'),load(BASE+'canopy/tree-aux.webp')]).then(([a,b])=>{
     texT=tex(a,0);texA=tex(b,1);TPX=[1/a.naturalWidth,1/a.naturalHeight];ready=1;wake()
   }).catch(()=>fallback())
 }catch(e){console.warn('canopy gl',e);fallback()}}else fallback()
 function fallback(){if(ready===2)return;ready=2;const i=new Image();i.src=BASE+'sc-door/tree-day.webp';i.className='can-flat';rig.insertBefore(i,canvas);canvas.remove();place()}

 /* ---------- 花瓣（三维纵深） ---------- */
 function petal(burst,x,y){
   const z=burst?40+Math.random()*120:(Math.random()<.5?-1:1)*(40+Math.random()*190)
   const el=document.createElement('div');el.className='can-pt';const im=document.createElement('i');el.appendChild(im)
   const sz=(z>0?16:11)+Math.random()*(z>0?14:8)
   el.style.width=el.style.height=sz+'px'
   const bl=Math.abs(z)>150?(Math.abs(z)-150)/28:0
   im.style.filter=bl>.2?`blur(${bl.toFixed(1)}px)`:''
   el.style.opacity=z<0?(.45+.3*Math.random()).toFixed(2):'.95'
   ;(z<0?pBack:pFront).appendChild(el)
   const p={el,im,z,sz,burst,x:burst?x:Math.random()*W*.75,y:burst?y:-30-Math.random()*H,vy:burst?60+Math.random()*50:16+Math.random()*16,ph:Math.random()*6.28,sp:.6+Math.random()*.8,life:0,rx:Math.random()*360,ry:Math.random()*360}
   PET.push(p);return p
 }
 let focusP=null
 function seed(){PET.splice(0).forEach(p=>p.el.remove());if(!W)return;for(let i=0;i<8;i++){const p=petal(false);p.y=Math.random()*H}
   focusP=PET.find(p=>p.z>0)||PET[0]
   const lk=document.createElement('div');lk.className='can-lock';lk.innerHTML='<b></b><span>PETAL_03<br>Z+000</span>';focusP.el.appendChild(lk);focusP.lock=lk.querySelector('span')}
 function stepPetals(dt){
   for(let i=PET.length-1;i>=0;i--){const p=PET[i];p.life+=dt
     p.y+=p.vy*dt;p.x+=Math.sin(time*p.sp+p.ph)*14*dt+(p.burst?-8*dt:6*dt)
     p.rx+=40*p.sp*dt;p.ry+=55*p.sp*dt
     if(p.y>H+40){if(p.burst){p.el.remove();PET.splice(i,1);continue}p.y=-30;p.x=Math.random()*W*.75}
     p.el.style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(0)}px)`
     p.im.style.transform=`rotateX(${p.rx.toFixed(0)}deg) rotateY(${p.ry.toFixed(0)}deg)`
     if(p.lock&&(frameN%8===0))p.lock.innerHTML=`PETAL_03<br>Z+${String(Math.round(p.z)).padStart(3,'0')} · ${String(Math.round(p.y)).padStart(3,'0')}`
   }
 }

 /* ---------- 布局 ---------- */
 function place(){
   const r=scene.getBoundingClientRect();if(!r.width)return
   W=Math.round(r.width);H=Math.round(r.height)
   const tw=Math.max(W*1.6,H*1.02),th=tw*1080/1266
   const tw2=tw*.72,th2=th*1.12
   TR={x:tw*.12-tw2*.62,y:H*.5-th2*.5-H*.02,w:tw2,h:th2}
   const trunkX=TR.x+tw2*.62,trunkY=TR.y+th2*.9
   rig.style.transformOrigin=`${trunkX}px ${TR.y+th*.55}px`
   orbit.style.cssText=`left:${trunkX-tw*.33}px;top:${TR.y+th*.42-tw*.33}px;width:${tw*.66}px;height:${tw*.66}px`
   fog.style.cssText=`top:${H*.48}px;height:${H*.6}px`
   const fl=rig.querySelector('.can-flat');if(fl)fl.style.cssText=`left:${TR.x}px;top:${TR.y}px;width:${tw}px`
   if(gl&&canvas.isConnected){dpr=Math.min(devicePixelRatio||1,1.6);const cw=Math.round(W*dpr),ch=Math.round(H*dpr)
     // 尺寸没变就不重新分配 GL 画布（原来每次进第二页都重分配；WebKit 同尺寸赋值本来也保留上一帧）
     if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;gl.viewport(0,0,cw,ch)}}
   // 应用沿右侧弧线
   const n=links.length,top=H*.08,bot=H*.9;targets=[]
   links.forEach((el,k)=>{const t=k/(n-1),y=top+(bot-top)*t,x=W*(.47+.12*Math.sin(Math.PI*t))
     el.style.left=x+'px';el.style.top=y+'px';targets.push([x-36,y-4])})
   drawHud()
   if(birds)birds.resize(W,H,Math.min(devicePixelRatio||1,1.6))
   if(!PET.length&&active)seed()
 }
 function drawHud(){
   const sq=(x,y,s,o)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" opacity="${o}"/>`
   let px='';const pat=[[1,0,1],[0,1,1],[1,1,0]]
   pat.forEach((row,j)=>row.forEach((v,i)=>{if(v)px+=sq(W*.83+i*5,H*.035+j*5,3.2,.25+.25*((i+j)%2))}))
   ;[[0,0,.6],[1,1,.35],[2,0,.2],[0,2,.4]].forEach(([i,j,o])=>px+=sq(W*.07+i*4,H*.955+j*4,2.6,o))
   const bx=W*.62,by=H*.958
   hud.setAttribute('viewBox',`0 0 ${W} ${H}`)
   hud.innerHTML=`<g fill="none" stroke="currentColor" stroke-width=".6">
    <path d="M${W*.04} ${H*.5}h10M${W*.04+5} ${H*.5-5}v10" opacity=".55"/>
    <path d="M${W*.93} ${H*.12}V${H*.86}" stroke-dasharray="1 5" opacity=".35"/>
    <path d="M${bx} ${by-6}v-4h4M${bx+64} ${by-6}v-4h-4M${bx} ${by+4}v4h4M${bx+64} ${by+4}v4h-4" opacity=".6"/>
   </g><g fill="currentColor">${px}</g>
   <g font-family="ui-monospace,Menlo,monospace" font-size="6.5" fill="currentColor" letter-spacing=".08em">
    <text x="${W*.04+16}" y="${H*.5+2.5}" opacity=".5">X 0.62 · Y 0.55</text>
    <text x="${bx+7}" y="${by+1.5}" opacity=".6">N°029 / 06</text>
    <text x="${W*.93+4}" y="${H*.12+6}" opacity=".4">Z</text>
    <text x="${W*.93+4}" y="${H*.86}" opacity=".4">0</text></g>`
 }
 new ResizeObserver(place).observe(scene)

 /* ---------- 倾斜：拖动 + 回弹 + 陀螺仪 ---------- */
 let rx=0,ry=0,vx=0,vy=0,drag=null,dx=0,dy=0,gyro=null,frameN=0
 hit.onpointerdown=e=>{if(!e.isPrimary||opening)return;hit.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,performance.now()];dx=dy=0;wake()}
 hit.onpointermove=e=>{if(drag&&e.isPrimary){dx=e.clientX-drag[0];dy=e.clientY-drag[1]}}
 hit.onlostpointercapture=hit.onpointercancel=hit.onpointerup=e=>{
   if(!drag)return
   if(e.type==='pointerup'&&Math.hypot(dx,dy)<8&&performance.now()-drag[2]<400){const r=scene.getBoundingClientRect();burst(e.clientX-r.left,e.clientY-r.top,3)}
   drag=null;wake()}
 addEventListener('deviceorientation',e=>{if(e.gamma==null)return;gyro=[Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-1,Math.min(1,(e.beta-45)/30))]},{passive:true})
 function burst(x,y,n){pulse=[x/W,y/H,0];if(birds)birds.startle(x,y);for(let i=0;i<n;i++)petal(true,x+(Math.random()-.5)*40,y-10-Math.random()*30);wake()}

 let blockUntil=0,start
 pane.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]})
 pane.addEventListener('pointerup',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>11)blockUntil=performance.now()+270;start=null})
 pane.addEventListener('click',e=>{if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopPropagation()}},true)
 links.forEach((b,i)=>b.onclick=()=>{
   if(!active||opening)return
   const [,,id,sub]=items[i]
   if(!id)return
   opening=true;b.classList.add('chosen')
   if(targets[i])burst(Math.max(20,targets[i][0]-W*.12),targets[i][1],5)
   setTimeout(()=>{if(active)actions.launch(id,sub);b.classList.remove('chosen');opening=false},reduced.matches?0:520)
 })
 $('.can-theme').onclick=()=>{actions.theme();wake()}

 function wake(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
 function frame(now){
   raf=0
   if(!active||document.hidden)return
   if(vp.querySelector('#moduleApp.open,.beautify-app.open,.ios-settings-app.open,.app-sheet.open,#ccsShell.on')||!vp.classList.contains('sc-on-desk')||(window.scDeskVisible&&!window.scDeskVisible())){last=0;return}
   const dt=last?Math.min(.05,(now-last)*.001):.016;last=now;frameN++
   const still=reduced.matches
   time+=dt;if(fade<1)fade=Math.min(1,fade+dt/1.1)
   // 目标角度
   let ty,tx
   if(drag){ty=Math.max(-16,Math.min(16,dx*.1));tx=Math.max(-12,Math.min(12,-dy*.08))}
   else if(still){ty=tx=0}
   else{ty=9*Math.sin(time*.38)+(gyro?gyro[0]*8:0);tx=3.5*Math.sin(time*.29+1)-(gyro?gyro[1]*6:0)}
   const k=drag?140:38,c=drag?22:5.2
   vy+=((ty-ry)*k-vy*c)*dt;vx+=((tx-rx)*k-vx*c)*dt;ry+=vy*dt;rx+=vx*dt
   rig.style.transform=`rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`
   if(frameN%5===0){const f=v=>(v<0?'−':'+')+Math.abs(v).toFixed(1).padStart(4,'0')+'°';rxEl.textContent='RX '+f(rx);ryEl.textContent='RY '+f(ry)}
   if(!still)stepPetals(dt)
   if(birds)birds.step(dt,time,night(),still)
   if(pulse[2]<3)pulse[2]+=dt
   if(ready===1){
     gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
     gl.uniform4f(U.R,TR.x/W,TR.y/H,TR.w/W,TR.h/H);gl.uniform2f(U.tilt,ry/12,rx/12);gl.uniform2f(U.px,TPX[0],TPX[1])
     gl.uniform1f(U.time,still?8:time);gl.uniform1f(U.night,night()?1:0);gl.uniform1f(U.fade,fade);gl.uniform3f(U.pulse,pulse[0],pulse[1],pulse[2]);gl.uniform2f(U.res,W,H)
     gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
   }
   if(!still||fade<1||drag||Math.abs(vy)+Math.abs(vx)>.05||pulse[2]<3)wake()
 }
 document.addEventListener('visibilitychange',wake)
 addEventListener('scdeskvis',wake)
 new MutationObserver(wake).observe(vp,{attributes:true,attributeFilter:['class']})
 const observe=new MutationObserver(wake)
 vp.querySelectorAll('#moduleApp,.beautify-app,.ios-settings-app,.app-sheet,#ccsShell').forEach(el=>observe.observe(el,{attributes:true,attributeFilter:['class','hidden']}))
 return {active(on){
   active=on;last=0;drag=null
   if(on){place();if(!PET.length)seed();fade=reduced.matches?1:0;wake()
     if(!reduced.matches)links.forEach((b,i)=>{b.getAnimations().forEach(a=>a.cancel());b.animate([{opacity:0,transform:'translateX(-14px)',filter:'blur(3px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:520,delay:160+i*60,easing:'cubic-bezier(.2,.74,.26,1)',fill:'backwards'})})
   }else{cancelAnimationFrame(raf);raf=0}
 }}
}
