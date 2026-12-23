/* 线下应用：第三页岛上的灯塔。
   首页 = 灯塔（螺旋楼梯一阶 = 一次线下，显示累计回复条数）；
   对话页 = 简洁的叙事排版；设置页 = 角色/文风/字数/记忆/世界书/开场/美化/数据。
   数据存在 appData.offline（随主存档一起保存）。 */
(function(){
 const VP=()=>document.getElementById('phoneViewport')
 const AD=()=>{try{return appData}catch(e){return window.__offMock||(window.__offMock={partitionsData:{archiveProfiles:[],worldbookEntries:[]},chatApi:{}})}}
 const save=()=>{try{savePersistent()}catch(e){}}
 const STYLES={'白描':'用白描手法，句子短，少形容词，靠动作和对白推进。','细腻':'细腻描写神态、动作和环境，节奏舒缓，心理活动点到为止。','口语':'口语化、生活化，对白自然，像日常相处。','古风':'古风文笔，用词典雅，对白带古韵，但不要堆砌辞藻。','电影感':'像电影镜头一样写：画面、声音、动作，切换清楚，少直接写心理。','自定义':''}
 const DEF={charId:'',userName:'我',userPersona:'',style:'细腻',styleCustom:'',person:'第三人称',quote:'「」',minLen:300,maxLen:600,noSpeak:true,temp:.85,model:'',
  ctxN:20,readChat:true,readChatN:10,autoSum:true,sumEvery:30,longMem:'',wbFollow:true,wbOn:[],scene:'',opening:'',
  fs:16,lh:1.9,font:'宋体',bgDesk:false,hl:true,showTs:false}
 function D(){const a=AD();const o=a.offline||(a.offline={sessions:[],set:{}});o.set={...DEF,...o.set};if(!o.sessions)o.sessions=[];return o}
 const chars=()=>(AD().partitionsData.archiveProfiles||[])
 const charOf=id=>chars().find(c=>c.id===id)||chars()[0]||{id:'',name:'对方'}
 const S=()=>D().set
 const curChar=()=>charOf(S().charId||(AD().partitionsData.activeCharId))
 const fmt=d=>{const z=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`}
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
 const replies=s=>s.msgs.filter(m=>m.r==='a').length
 const totalReplies=()=>D().sessions.reduce((n,s)=>n+replies(s),0)
 const ic={back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',re:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>',
  more:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',ed:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'}

 let root=null
 window.scOpenOffline=function(view){
  const vp=VP();if(!vp)return
  if(root)root.remove()
  root=document.createElement('div');root.className='xoff';vp.appendChild(root)
  root.innerHTML=`<div class="vw xoff-tw"></div><div class="vw xoff-ch out"></div><div class="vw xoff-st out"></div>`
  tower();requestAnimationFrame(()=>root.classList.add('on'))
  if(view==='chat')openChat(D().sessions[D().sessions.length-1])
  if(view==='set'){const ls=D().sessions[D().sessions.length-1];if(ls||chars().length){openChat(ls);openSet()}else toast('还没有角色，先去档案里创建一个')}
 }
 function close(){if(!root)return;root.classList.remove('on');const r=root;root=null;stopTower&&stopTower();setTimeout(()=>r.remove(),380)}
 function toast(t){const e=document.createElement('div');e.className='toast glass';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1800)}
 function show(name){const v={tw:root.querySelector('.xoff-tw'),ch:root.querySelector('.xoff-ch'),st:root.querySelector('.xoff-st')}
  const order=['tw','ch','st'],k=order.indexOf(name);order.forEach((n,i)=>{v[n].classList.toggle('out',i>k);v[n].classList.toggle('back',i<k)})}

 /* ================= 灯塔首页 ================= */
 let stopTower=null
 function tower(){
  const el=root.querySelector('.xoff-tw'),d=D(),ss=d.sessions,last=ss[ss.length-1],ch=curChar()
  el.innerHTML=`<div class="isle"></div><canvas></canvas>
   <div class="top"><button class="rb glass bk">${ic.back}</button><button class="rb glass gs">${ic.gear}</button></div>
   <div class="hd"><b>线下</b><span class="mono">LIGHTHOUSE · N° ${String(ss.length).padStart(2,'0')}</span></div>
   <div class="stat"><div><small>累计回复</small><em>${totalReplies()}<i>条</i></em></div><div><small>线下次数</small><em>${ss.length}<i>次 · ${ss.length} 阶</i></em></div>${last?`<div class="sm"><small>最近一次</small><em>${last.start.slice(0,10)}</em></div>`:''}</div>
   <div class="lbl"><span>${last?`第 ${ss.length} 次`:'第一阶'}</span><small>${last?replies(last)+' 条':'待开始'}</small></div>
   <div class="card glass"></div>
   <div class="bar glass"><button class="pill ghost who"><span class="dot"></span>${chars().length?'和 '+esc(ch.name):'还没有角色'}</button>${last?'<button class="pill ghost cont">继续</button>':''}<button class="pill main nw">新的一次</button></div>`
  el.querySelector('.bk').onclick=close
  el.querySelector('.gs').onclick=()=>{if(!last&&!chars().length){toast('还没有角色，先去档案里创建一个');return}if(!last)newSession(false);else openChat(last,true);openSet()}
  el.querySelector('.nw').onclick=()=>{if(!chars().length){toast('还没有角色，先去档案里创建一个');return}newSession(true)}
  const ct=el.querySelector('.cont');if(ct)ct.onclick=()=>openChat(last)
  el.querySelector('.who').onclick=e=>pickChar(e.currentTarget)
  const isO={bg:1,focus:1,scale:1.9,cx:.6,cy:.84,pitch:1.15,yaw:1.35};if(window.mountTerrain)window.mountTerrain(el.querySelector('.isle'),VP(),isO)
  const cv=el.querySelector(':scope>canvas'),g=cv.getContext('2d'),lbl=el.querySelector('.lbl'),card=el.querySelector('.card')
  const tc=document.createElement('canvas'),tg=tc.getContext('2d');let timg=null,tkey='';let W=0,H=0,dpr=1,rot=.6,trot=.6,beam=0,lastT=0,run=true,hits=[],sel=-1
  const BI=new Image();let bird=null;BI.onload=()=>{bird=BI};BI.src='assets/canopy/birds-sprite.webp?v=birds3'
  const birds=[{x:.2,y:.16,s:26,v:14,ph:0},{x:.72,y:.22,s:18,v:10,ph:4}]
  const hs=(x)=>{const s=Math.sin(x*127.1)*43758.5453;return s-Math.floor(s)}
  const nz=(a,k)=>{let v=0;for(let o=1;o<5;o++)v+=Math.sin(a*o*1.7+k*3.1+o*o)*.5/o;return v}
  function size(){const r=el.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr}
  function frame(now){if(!run)return;if(!W)size();const dt=lastT?Math.min(.05,(now-lastT)/1000):.016;lastT=now;rot+=(trot-rot)*.1;trot+=dt*.05;beam+=dt*.7
   const nt=VP().classList.contains('night-mode');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H)
   const n=ss.length,N=Math.max(n+7,18),cx=isO.anchor?isO.anchor[0]:W*.6,base=isO.anchor?isO.anchor[1]+4:H*.74,TH=H*.46,R0=34*W/390,R1=22*W/390,K=.3
   const rad=h=>R0-(R0-R1)*h/TH
   const pt=(a,r,h)=>[cx+r*Math.cos(a+rot),base-h+r*Math.sin(a+rot)*K,Math.sin(a+rot)]
   const sh=v=>nt?`rgb(${v*.42|0},${v*.43|0},${v*.42|0})`:`rgb(${v},${v+2},${v-1})`
   // 海面：点阵网格 + 一圈圈浪
   // 礁石底座：几层不规则台阶
   for(let tier=0;tier<2;tier++){const top=-tier*5+6,Rb=R0*(1.5-tier*.2)
    for(let h=top-6;h<top;h+=1){const sideLight=h>top-1.5,band=((h+tier*3)%4===0)
     g.beginPath();for(let s=0;s<=72;s++){const a=s/72*6.283,r=Rb*(1+nz(a,tier)*.17+nz(a*3,tier+5)*.04),p=pt(a,r,-h);s?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}
     if(sideLight)g.fillStyle=sh(232-tier*4);else{const p0=pt(Math.PI,Rb,-h),p1=pt(0,Rb,-h),gr=g.createLinearGradient(p0[0],0,p1[0],0);gr.addColorStop(0,sh(band?150:186));gr.addColorStop(.55,sh(band?132:164));gr.addColorStop(1,sh(band?96:118));g.fillStyle=gr}
     g.fill()}}
   // 楼梯参数
   const step=i=>({a:i*.58-1.2,h:16+i*(TH-40)/N})
   hits=[]
   const drawStep=(i,front)=>{const {a,h}=step(i),ri=rad(h)+.5,ro=ri+15*W/390,w=.2,th=4.5
    const c=pt(a,(ri+ro)/2,h);if((c[2]>=-.05)!==front)return
    const P1=pt(a-w,ri,h),P2=pt(a+w,ri,h),P3=pt(a+w,ro,h),P4=pt(a-w,ro,h)
    const done=i<n,cur=i===n-1
    if(done){g.fillStyle=cur?(nt?'#7f9c88':'#6d8a74'):sh(front?246:200);g.globalAlpha=front?1:.7
     g.beginPath();g.moveTo(P1[0],P1[1]);g.lineTo(P2[0],P2[1]);g.lineTo(P3[0],P3[1]);g.lineTo(P4[0],P4[1]);g.closePath();g.fill()
     g.fillStyle=cur?(nt?'#5d7765':'#4f6a57'):sh(front?168:150);g.beginPath();g.moveTo(P4[0],P4[1]);g.lineTo(P3[0],P3[1]);g.lineTo(P3[0],P3[1]+th);g.lineTo(P4[0],P4[1]+th);g.closePath();g.fill();g.globalAlpha=1
     if(front)hits.push([c[0],c[1],i])}
    else{g.strokeStyle=nt?'#ffffff40':'#1f212040';g.lineWidth=.7;g.setLineDash([1.2,2.4]);g.globalAlpha=front?1:.5;g.beginPath();g.moveTo(P1[0],P1[1]);g.lineTo(P2[0],P2[1]);g.lineTo(P3[0],P3[1]);g.lineTo(P4[0],P4[1]);g.closePath();g.stroke();g.setLineDash([]);g.globalAlpha=1}}
   const rail=front=>{g.strokeStyle=nt?'#d8dad9':'#2a2c2b';g.lineWidth=.6;g.globalAlpha=front?.7:.25;g.beginPath();let on=false
    for(let i=0;i<Math.min(n,N)*10;i++){const k=i/10,{a,h}=step(k),p=pt(a+.2,rad(h)+15*W/390,h+10);if((p[2]>=0)!==front){on=false;continue}on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=true}g.stroke();g.globalAlpha=1}
   for(let i=N-1;i>=0;i--)drawStep(i,false);rail(false)
   // 塔身：逐像素石砌，砖缝错位、每块石头深浅不一、底部潮痕青苔，点阵抖动和岛的质感一致
   {const x0=Math.floor(cx-R0-2),y0=Math.floor(base-TH-R1*K-2),tw=Math.ceil(R0*2+4),thh=Math.ceil(TH+R0*K*2+4),key=[W,H,nt,Math.round(rot*600)].join()
    if(tkey!==key){tkey=key;const pw=Math.ceil(tw*dpr),ph=Math.ceil(thh*dpr);if(tc.width!==pw||tc.height!==ph){tc.width=pw;tc.height=ph;timg=tg.createImageData(pw,ph)}
     const d8=timg.data;d8.fill(0);const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Rm=(R0+R1)/2
     for(let py=0;py<ph;py++){const sy=y0+py/dpr;for(let px=0;px<pw;px++){const sx=x0+px/dpr
       let r=rad(base-sy),X=(sx-cx)/r;if(X<=-1||X>=1)continue;let sv=Math.sqrt(1-X*X),h=base-sy+r*K*sv;r=rad(h);X=(sx-cx)/r;if(X<=-1||X>=1)continue;sv=Math.sqrt(1-X*X);h=base-sy+r*K*sv;if(h<0||h>TH)continue
       const ph2=Math.atan2(sv,X),a=((ph2-rot)%6.2832+6.2832)%6.2832
       const crs=Math.floor(h/5.2),fh=h/5.2-crs,u=a*Rm/8.5+(crs%2)*.5,bu=Math.floor(u),fu=u-bu
       let v=150+95*Math.max(0,.15-X*.55+sv*.55)
       v-=sv<.25?(.25-sv)*90:0
       v+=(hs(crs*31.7+bu*7.3)-.5)*22
       if(fh<.16||fu<.05)v-=34
       v+=(hs(px*1.31+py*7.77)-.5)*16
       const wet=Math.max(0,1-h/26);v-=wet*30
       if(h>TH-10&&h<TH-6)v-=26
       let win=false;for(let k=0;k<4;k++){const aw=.9+k*1.6,hw=TH*(.2+k*.19);let da=Math.abs(a-aw);da=Math.min(da,6.2832-da);if(da*r<2.4&&Math.abs(h-hw)<5.5)win=true}
       {let da=Math.abs(a-.2);da=Math.min(da,6.2832-da);if(da*r<4.2&&h<15)win=true}
       if(win)v=nt?26:70+sv*20
       const q=Math.floor(v/11)*11,th2=BY[(py&3)*4+(px&3)]/16*11;v=q+(v-q>th2?11:0)
       const moss=!win&&h<22&&hs(px*.37+py*1.9)>.86+h/90
       const o=(py*pw+px)*4
       if(moss){d8[o]=nt?96:96;d8[o+1]=nt?124:128;d8[o+2]=nt?106:104}
       else if(nt){const n2=v*.45;d8[o]=n2;d8[o+1]=n2*1.02;d8[o+2]=n2}
       else{d8[o]=v;d8[o+1]=v+2;d8[o+2]=v-2}
       d8[o+3]=255}}
     tg.putImageData(timg,0,0)}
    g.drawImage(tc,x0,y0,tw,thh)}
   for(let i=0;i<N;i++)drawStep(i,true);rail(true)
   // 平台 + 栏杆 + 灯室 + 顶
   const T0=TH;for(let h=T0;h<T0+5;h+=1){const c=pt(0,0,h);g.fillStyle=sh(h<T0+4?120:214);g.beginPath();g.ellipse(c[0],c[1],R1+9,(R1+9)*K,0,0,7);g.fill()}
   g.strokeStyle=nt?'#d0d2d1':'#2a2c2b';g.lineWidth=.6;for(let m=0;m<24;m++){const a=m/24*6.283,p=pt(a,R1+8,T0+5),q=pt(a,R1+8,T0+13);if(p[2]<0)continue;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
   {const c=pt(0,0,T0+13);g.beginPath();g.ellipse(c[0],c[1],R1+8,(R1+8)*K,0,0,7);g.stroke()}
   for(let h=T0+5;h<T0+30;h+=1){const c=pt(0,0,h),gr=g.createLinearGradient(c[0]-R1+6,0,c[0]+R1-6,0);gr.addColorStop(0,nt?'#e6efe7':'#fbfcf8');gr.addColorStop(.6,nt?'#c9d6cc':'#e9ece6');gr.addColorStop(1,nt?'#9fb1a4':'#c4c9c3');g.fillStyle=gr;g.globalAlpha=.94;g.beginPath();g.ellipse(c[0],c[1],R1-6,(R1-6)*K,0,0,7);g.fill()}g.globalAlpha=1
   for(let m=0;m<8;m++){const a=m/8*6.283,p=pt(a,R1-6,T0+5),q=pt(a,R1-6,T0+30);if(p[2]<0)continue;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
   for(let h=0;h<16;h+=.7){const c=pt(0,0,T0+30+h),r=(R1-2)*Math.sqrt(Math.max(0,1-(h/16)**1.6))+1.2,gr=g.createLinearGradient(c[0]-r,0,c[0]+r,0),k=h<1.5?-30:0;gr.addColorStop(0,sh(150+k+h*3|0));gr.addColorStop(.45,sh(118+k+h*3|0));gr.addColorStop(1,sh(70+k+h*2|0));g.fillStyle=gr;g.beginPath();g.ellipse(c[0],c[1],r,r*K,0,0,7);g.fill()}
   {const c=pt(0,0,T0+48);g.fillStyle=sh(90);g.fillRect(c[0]-.5,c[1],1,4);g.beginPath();g.arc(c[0],c[1],1.8,0,7);g.fill()}
   const L=pt(0,0,T0+17)
   // 光：一束慢慢转的光，夜里更亮；灯芯一点绿
   g.globalCompositeOperation=nt?'lighter':'source-over'
   const bx=Math.cos(beam),by=Math.sin(beam)*K*1.4,len=W*1.2,sp=.11,end=[L[0]+bx*len,L[1]+by*len]
   const pp=[[L[0]+(bx*Math.cos(sp)-by*Math.sin(sp))*len,L[1]+(bx*Math.sin(sp)+by*Math.cos(sp))*len],[L[0]+(bx*Math.cos(-sp)-by*Math.sin(-sp))*len,L[1]+(bx*Math.sin(-sp)+by*Math.cos(-sp))*len]]
   const bg=g.createLinearGradient(L[0],L[1],end[0],end[1]);bg.addColorStop(0,nt?'rgba(226,240,228,.42)':'rgba(255,255,255,.75)');bg.addColorStop(1,'rgba(255,255,255,0)')
   g.fillStyle=bg;g.beginPath();g.moveTo(L[0],L[1]);g.lineTo(pp[0][0],pp[0][1]);g.lineTo(pp[1][0],pp[1][1]);g.closePath();g.fill()
   const gl=g.createRadialGradient(L[0],L[1],0,L[0],L[1],46);gl.addColorStop(0,nt?'rgba(235,245,236,.7)':'rgba(255,255,255,.8)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.beginPath();g.arc(L[0],L[1],46,0,7);g.fill()
   g.globalCompositeOperation='source-over';g.fillStyle=nt?'#a9c7b0':'#5f7f67';g.beginPath();g.arc(L[0],L[1],2.6,0,7);g.fill()
   // 鸟
   if(bird)for(const b of birds){b.x+=b.v*dt/W;if(b.x>1.15){b.x=-.15-Math.random()*1.4;b.y=.08+Math.random()*.3;b.v=10+Math.random()*10}b.ph+=dt*9;g.save();g.translate(b.x*W,b.y*H+Math.sin(now/1300+b.ph*.05)*5);g.scale(-1,1);g.globalAlpha=nt?.0:.75;g.drawImage(bird,(Math.floor(b.ph)%7)*200,0,200,200,-b.s*.4,-b.s/2,b.s,b.s);g.restore()
    if(nt){g.save();g.translate(b.x*W,b.y*H);g.scale(-1,1);g.globalAlpha=.8;g.filter='invert(1)';g.drawImage(bird,(Math.floor(b.ph)%7)*200,0,200,200,-b.s*.4,-b.s/2,b.s,b.s);g.restore()}}
   // 最新一阶的标签
   if(n){const {a,h}=step(n-1),p=pt(a,rad(h)+16*W/390,h),ly=p[1]-34,lx=Math.max(14,p[0]-130)
    g.strokeStyle=nt?'#e9e9e9':'#232524';g.globalAlpha=.6;g.lineWidth=.6;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],ly);g.lineTo(lx+90,ly);g.stroke();g.globalAlpha=1;g.fillStyle=g.strokeStyle;g.beginPath();g.arc(p[0],p[1],1.8,0,7);g.fill()
    lbl.style.transform=`translate(${lx}px,${ly}px) translate(0,-50%)`}
   else{const p=pt(step(0).a,rad(16)+16,16);lbl.style.transform=`translate(${Math.max(14,p[0]-130)}px,${p[1]-30}px) translate(0,-50%)`}
   requestAnimationFrame(frame)}
  requestAnimationFrame(frame);addEventListener('resize',size)
  stopTower=()=>{run=false;isO.dead=1}
  // 拖动旋转；点台阶看那一次
  let dr=null
  cv.addEventListener('pointerdown',e=>{dr={x:e.clientX,r:trot,m:0}})
  cv.addEventListener('pointermove',e=>{if(!dr)return;dr.m=Math.max(dr.m,Math.abs(e.clientX-dr.x));trot=dr.r+(e.clientX-dr.x)*.012})
  cv.addEventListener('pointerup',e=>{if(dr&&dr.m<6){const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=22;for(const [hx,hy,i] of hits){const dd=Math.hypot(x-hx,y-hy);if(dd<bd){bd=dd;best=i}}
    if(best!==null)showCard(best);else card.classList.remove('on')}dr=null})
  function showCard(i){const s=ss[i];if(!s)return;const c=charOf(s.charId),lastA=[...s.msgs].reverse().find(m=>m.r==='a')
   card.innerHTML=`<div class="r1"><b>第 ${i+1} 次 · ${esc(c.name)}</b><span class="mono">${s.start.slice(0,10)} · ${replies(s)} 条</span></div><p>${esc(s.scene||'')}${s.scene?' — ':''}${esc(lastA?lastA.t.slice(0,60):'还没有内容')}</p><div class="act"><button class="pill sm main go">${i===ss.length-1?'继续':'翻看'}</button><button class="pill sm ghost x">收起</button></div>`
   card.classList.add('on');card.querySelector('.go').onclick=()=>openChat(s);card.querySelector('.x').onclick=()=>card.classList.remove('on')}
  window.__offTower={card:i=>showCard(i),rot:v=>{trot=v;rot=v}}
 }
 function pickChar(btn){const m=document.createElement('div');m.className='menu glass';const r=btn.getBoundingClientRect(),R=root.getBoundingClientRect()
  m.style.left=(r.left-R.left)+'px';m.style.bottom=(R.bottom-r.top+8)+'px'
  m.innerHTML=chars().map(c=>`<button data-i="${c.id}">${esc(c.name)}</button>`).join('')||'<button>还没有角色</button>'
  root.appendChild(m);m.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.i){S().charId=b.dataset.i;save();tower()}m.remove()})
  setTimeout(()=>root.addEventListener('pointerdown',function f(e){if(!m.contains(e.target)){m.remove();root.removeEventListener('pointerdown',f)}}),0)}
 function newSession(go){const s={id:Date.now(),charId:curChar().id,start:fmt(new Date()),scene:S().scene||'',msgs:[],sum:''}
  if(S().opening)s.msgs.push({r:'a',t:S().opening,ts:s.start.slice(11)})
  D().sessions.push(s);save();if(go)openChat(s);return s}

 /* ================= 对话 ================= */
 let cur=null,busy=false
 function openChat(s,silent){if(!s&&!chars().length){toast('还没有角色，先去档案里创建一个');return}if(!s)s=newSession(false);cur=s;renderChat();if(!silent)show('ch');else show('ch')}
 function renderChat(){const el=root.querySelector('.xoff-ch'),s=cur,st=S(),c=charOf(s.charId),idx=D().sessions.indexOf(s)+1
  el.className=`vw xoff-ch${st.hl?' hl':''}${st.showTs?' st':''}${el.classList.contains('out')?' out':''}${el.classList.contains('back')?' back':''}`
  el.style.setProperty('--off-fs',st.fs+'px');el.style.setProperty('--off-lh',st.lh);el.style.setProperty('--off-font',st.font==='宋体'?'"Songti SC","Noto Serif SC",serif':'-apple-system,"PingFang SC",sans-serif')
  const q=st.quote==='「」'?/(「[^」]*」)/g:/(“[^”]*”)/g
  const body=s.msgs.map((m,i)=>m.r==='a'?`<div class="ai" data-i="${i}">${esc(m.t).replace(q,'<q>$1</q>')}</div><div class="ts">${m.ts||''}</div>`:`<div class="me" data-i="${i}" data-n="${esc(st.userName||'我')}">${esc(m.t)}</div>`).join('')
  const lastA=s.msgs.length&&s.msgs[s.msgs.length-1].r==='a'
  el.innerHTML=`<div class="hdr glass"><button class="rb bk">${ic.back}</button><div class="ttl"><b>${esc(c.name)}</b><small>第 ${idx} 次线下 · ${replies(s)} 条</small></div><button class="rb gs">${ic.gear}</button></div>
   <div class="body"><div class="scene"><span class="mono">${s.start.slice(0,10)} · N° ${String(idx).padStart(2,'0')}</span>${esc(s.scene||'')}</div>${body}
   ${busy?'<div class="wait"><i></i><i></i><i></i></div>':''}
   ${lastA&&!busy?`<div class="ops"><button class="rr">${ic.re}重写</button><button class="cc">${ic.more}续写</button><button class="ee">${ic.ed}改写</button></div>`:''}</div>
   <div class="inp glass"><textarea rows="1" placeholder="写你的动作或说的话"></textarea><button class="go">${ic.up}</button></div>`
  el.querySelector('.bk').onclick=()=>{tower();show('tw')}
  el.querySelector('.gs').onclick=openSet
  const ta=el.querySelector('textarea'),go=el.querySelector('.go')
  ta.oninput=()=>{ta.style.height='36px';ta.style.height=Math.min(120,ta.scrollHeight)+'px'}
  go.onclick=()=>{const t=ta.value.trim();if(busy)return;if(!t)return reply('continue');s.msgs.push({r:'u',t,ts:fmt(new Date()).slice(11)});save();ta.value='';reply()}
  const rr=el.querySelector('.rr');if(rr){rr.onclick=()=>{s.msgs.pop();reply()};el.querySelector('.cc').onclick=()=>reply('continue');el.querySelector('.ee').onclick=()=>editMsg(s.msgs.length-1)}
  el.querySelectorAll('.ai,.me').forEach(n=>{let tm;n.addEventListener('touchstart',()=>{tm=setTimeout(()=>msgMenu(n),480)},{passive:true});n.addEventListener('touchend',()=>clearTimeout(tm));n.addEventListener('touchmove',()=>clearTimeout(tm),{passive:true});n.addEventListener('contextmenu',e=>{e.preventDefault();msgMenu(n)})})
  const b=el.querySelector('.body');b.scrollTop=b.scrollHeight}
 function msgMenu(n){const i=+n.dataset.i,s=cur,m=document.createElement('div');m.className='menu glass';const r=n.getBoundingClientRect(),R=root.getBoundingClientRect()
  m.style.left='24px';m.style.top=Math.min(R.height-220,Math.max(90,r.top-R.top))+'px'
  const it=[['复制',()=>{navigator.clipboard&&navigator.clipboard.writeText(s.msgs[i].t);toast('已复制')}],['改写',()=>editMsg(i)],['从这里重来',()=>{s.msgs.splice(i+(s.msgs[i].r==='u'?1:0));save();s.msgs[s.msgs.length-1]&&s.msgs[s.msgs.length-1].r==='u'?reply():renderChat()}],['删除',()=>{s.msgs.splice(i,1);save();renderChat()}]]
  m.innerHTML=it.map((x,k)=>`<button data-k="${k}"${x[0]==='删除'?' style="color:#b0524a"':''}>${x[0]}</button>`).join('');root.appendChild(m)
  m.querySelectorAll('button').forEach(b=>b.onclick=()=>{m.remove();it[+b.dataset.k][1]()})
  setTimeout(()=>root.addEventListener('pointerdown',function f(e){if(!m.contains(e.target)){m.remove();root.removeEventListener('pointerdown',f)}}),0)}
 function editMsg(i){const el=root.querySelector(`.xoff-ch [data-i="${i}"]`);if(!el)return;const ta=document.createElement('textarea');ta.value=cur.msgs[i].t
  ta.style.cssText='width:100%;min-height:160px;border:0;outline:0;border-radius:12px;padding:10px;font:inherit;background:var(--blk);color:var(--ink);box-sizing:border-box'
  el.replaceWith(ta);ta.focus();ta.onblur=()=>{cur.msgs[i].t=ta.value;save();renderChat()}}

 /* ---- 组装提示词并请求 ---- */
 function buildPrompt(s,mode){const st=S(),a=AD(),c=charOf(s.charId),pd=a.partitionsData||{}
  const lastU=[...s.msgs].reverse().find(m=>m.r==='u'),key=(lastU?lastU.t:'')+' '+(s.scene||'')
  let wb=[];try{const all=(pd.worldbookEntries||[]).filter(w=>w.enabled!==false)
   wb=st.wbFollow?(typeof window.wbkActive==='function'?window.wbkActive(c.id,key):all.filter(w=>(w.keywords||'').split(/[,，]/).some(k=>k.trim()&&key.includes(k.trim())))):all.filter(w=>st.wbOn.includes(w.id))}catch(e){}
  const style=st.style==='自定义'?st.styleCustom:STYLES[st.style]
  // 拼装顺序（前面的优先）：系统提示词（场景说明与文风/人称/字数设置）→ 内置预设 → 人设 → 世界书 → 场景与记忆
  let pre='';try{const BP=window.scBuiltinPreset;if(BP)pre=BP.offline({id:c.id,char:c.name,user:st.userName||'我',persona:st.userPersona,affinity:c.affinity})}catch(e){console.warn('[off] preset',e)}
  const sys=[`现在是线下见面的场景，用小说叙事的方式写。你扮演${c.name}${c.tag?`（${c.tag}）`:''}。`,
   `文风：${style}`,`人称：用${st.person}叙述。对白用${st.quote==='「」'?'「」':'“”'}。`,
   `每条回复 ${st.minLen}–${st.maxLen} 字。`,st.noSpeak?`不要替「${st.userName||'我'}」说话、做决定或写心理，只写${c.name}和环境。`:'',
   pre?`【预设】\n${pre}`:'',
   '【人设】',
   c.persona?`角色设定：${c.persona}`:'',(c.memories&&c.memories.length)?`角色记得的事：${c.memories.join('；')}`:'',
   `对方是「${st.userName||'我'}」。${st.userPersona?'对方设定：'+st.userPersona:''}`,
   wb.length?`世界书：\n${wb.map(w=>`[${w.title}] ${w.content}`).join('\n')}`:'',
   s.scene?`场景：${s.scene}`:'',st.longMem?`长期记忆：\n${st.longMem}`:'',s.sum?`前情摘要：\n${s.sum}`:'',
   (()=>{try{return window.scMemBridge?window.scMemBridge.forOffline(c.id):''}catch(e){return ''}})(),
   (()=>{try{const R=window.scMemRecall;if(!R)return '';let q=[...s.msgs].reverse().filter(m=>m.r==='u').slice(0,2).reverse().map(m=>m.t).join(' ');if(!q)q=s.scene||'';
    const ex=new Set(st.readChat?(pd.chatHistory||[]).filter(m=>!m.charId||m.charId===c.id).slice(-st.readChatN).map(m=>m.id):[]),exL=new Set();
    try{if(window.scMemBridge)window.scMemBridge.onlineItems(c.id).forEach(x=>exL.add(String(x.id)))}catch(e){}
    return (R.factsBlock(c.id,'offline')+(q?R.recallBlock(c.id,q,{mode:'offline',exclude:ex,excludeLayers:exL,offSess:s.id,offCtx:st.ctxN,userName:st.userName}):'')).trim()}catch(e){console.warn('[off] recall',e);return ''}})()].filter(Boolean).join('\n')
  const msgs=[{role:'system',content:sys}]
  if(st.readChat){const h=(pd.chatHistory||[]).filter(m=>!m.charId||m.charId===c.id).slice(-st.readChatN);if(h.length)msgs.push({role:'system',content:'线上聊天最近的记录（供参考）：\n'+h.map(m=>(m.role==='user'?st.userName:c.name)+'：'+m.text).join('\n')})}
  s.msgs.slice(-st.ctxN).forEach(m=>msgs.push({role:m.r==='u'?'user':'assistant',content:m.t}))
  if(mode==='continue')msgs.push({role:'user',content:'（接着上一段继续往下写，不要重复。）'})
  return msgs}
 async function call(msgs,maxT,sum){const a=sum&&window.scSumApi?window.scSumApi():(AD().chatApi||{}),st=S()
  if(!a.apiKey||!a.baseUrl)throw new Error('先在设置里填好聊天 API')
  const r=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:(sum&&a.own?a.model:'')||st.model||a.model||'gpt-4o-mini',temperature:+st.temp,max_tokens:maxT,messages:msgs})})
  if(!r.ok)throw new Error('请求失败 HTTP '+r.status);const d=await r.json();return String(d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}
 async function reply(mode){const s=cur;busy=true;renderChat()
  try{try{const VM=window.scVecMem;if(VM&&VM.usable()){let q=[...s.msgs].reverse().filter(m=>m.r==='u').slice(0,2).reverse().map(m=>m.t).join(' ');if(!q)q=s.scene||'';if(q)await VM.prepare(s.charId,q,{mode:'offline'})}}catch(e){}
   const t=await call(buildPrompt(s,mode),Math.round(S().maxLen*2.2))
   if(mode==='continue'&&s.msgs.length&&s.msgs[s.msgs.length-1].r==='a')s.msgs[s.msgs.length-1].t+='\n\n'+t;else s.msgs.push({r:'a',t,ts:fmt(new Date()).slice(11)})
   save();busy=false;if(cur===s)renderChat();summarize(s);try{window.scVecMem&&window.scVecMem.schedule(s.charId)}catch(e){}}
  catch(e){busy=false;renderChat();toast(e.message)}}
 async function summarize(s){const st=S();if(!st.autoSum)return;const n=s.msgs.length;if(n<st.sumEvery||n%st.sumEvery>1)return
  const R=window.scMemRecall
  try{const r=await call([{role:'system',content:'把下面的线下剧情压缩成 200 字以内的摘要，保留人物关系变化、关键事件和约定。'+(s.start?`这次见面开始于 ${s.start}，今天是 ${fmt(new Date()).slice(0,10)}。`:'')+(R?R.sumAddon(false):'')},{role:'user',content:(s.sum?'之前的摘要：'+s.sum+'\n':'')+s.msgs.slice(-st.sumEvery).map(m=>(m.r==='u'?st.userName:'对方')+'：'+m.t).join('\n')}],800,true)
   if(R){const P=R.parseSum(r);s.sum=P.summary||r;R.addFacts(s.charId,P.facts,'off')}else s.sum=r;save();try{window.scVecMem&&window.scVecMem.schedule(s.charId,1500)}catch(e){}}catch(e){}}

 /* ================= 设置 ================= */
 function openSet(){renderSet();show('st')}
 function renderSet(sub){const el=root.querySelector('.xoff-st'),st=S(),pd=AD().partitionsData||{},wbs=(pd.worldbookEntries||[])
  const seg=(k,opts)=>`<div class="seg" data-k="${k}">${opts.map(o=>`<button class="${st[k]===o?'on':''}" data-v="${o}">${o}</button>`).join('')}</div>`
  const bc=cur?charOf(cur.charId):curChar(),bOn=!!(window.scMemBridge&&bc.id&&window.scMemBridge.isOn(bc.id))
  const tg=k=>`<button class="tg${st[k]?' on':''}" data-t="${k}"></button>`
  const stp=(k,a,b,d)=>`<div class="step" data-s="${k}" data-a="${a}" data-b="${b}" data-d="${d}"><button>−</button><span>${st[k]}</span><button>+</button></div>`
  if(sub==='data'){const s=cur
   el.innerHTML=`<div class="hdr glass"><button class="rb bk">${ic.back}</button><b>数据</b><span style="width:36px"></span></div>
   <div class="gh"><span>这一次</span></div><div class="grp"><button class="go2 ex">导出为文本</button><button class="go2 dup">复制成新的一次</button></div>
   <div class="gh"><span>危险操作</span></div><div class="grp"><button class="go2 warn clr">清空这一次的内容</button><button class="go2 warn del">删除这一次（灯塔少一阶）</button></div>
   <p class="note">删除后无法恢复。累计回复会一起减少。</p>`
   el.querySelector('.bk').onclick=()=>renderSet()
   el.querySelector('.ex').onclick=()=>{const c=charOf(s.charId),txt=`${c.name} · ${s.start}\n${s.scene||''}\n\n`+s.msgs.map(m=>(m.r==='u'?`【${st.userName}】`:'')+m.t).join('\n\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=`线下-${c.name}-${s.start.slice(0,10)}.txt`;a.click()}
   el.querySelector('.dup').onclick=()=>{const n={...JSON.parse(JSON.stringify(s)),id:Date.now(),start:fmt(new Date())};D().sessions.push(n);save();cur=n;toast('已复制');renderChat()}
   el.querySelector('.clr').onclick=()=>{if(confirm('清空这一次的内容？')){s.msgs=[];s.sum='';save();renderChat();toast('已清空')}}
   el.querySelector('.del').onclick=()=>{if(confirm('删除这一次？')){const ss=D().sessions;ss.splice(ss.indexOf(s),1);save();tower();show('tw')}}
   return}
  el.innerHTML=`<div class="hdr glass"><span style="width:36px"></span><b>线下设置</b><button class="done">完成</button></div>
  <div class="gh"><span>对象</span><span class="mono">WHO</span></div><div class="grp">
   <div class="row"><span>角色</span><select data-i="charId">${chars().map(c=>`<option value="${c.id}"${c.id===curChar().id?' selected':''}>${esc(c.name)}</option>`).join('')}</select></div>
   <div class="row"><span>我的称呼</span><input type="text" data-i="userName" value="${esc(st.userName)}"></div>
   <div class="row col"><span>我的设定</span><textarea data-i="userPersona" placeholder="外貌、身份、和对方的关系…">${esc(st.userPersona)}</textarea></div></div>
  <div class="gh"><span>文风</span><span class="mono">STYLE</span></div><div class="grp">
   <div class="row col"><div class="chips" data-c="style">${Object.keys(STYLES).map(k=>`<button class="${st.style===k?'on':''}" data-v="${k}">${k}</button>`).join('')}</div>
   ${st.style==='自定义'?`<textarea data-i="styleCustom" placeholder="写下你想要的文风，可以贴一段范文">${esc(st.styleCustom)}</textarea>`:`<small>${STYLES[st.style]}</small>`}</div>
   <div class="row col"><span>人称</span>${seg('person',['第一人称','第二人称','第三人称'])}</div>
   <div class="row col"><span>对白符号</span>${seg('quote',['「」','“”'])}</div></div>
  <div class="gh"><span>回复</span><span class="mono">REPLY</span></div><div class="grp">
   <div class="row"><span>每条字数</span><div class="rng"><input type="number" data-i="minLen" value="${st.minLen}">–<input type="number" data-i="maxLen" value="${st.maxLen}"></div></div>
   <div class="row"><span>不替我说话<small>不写我的台词、动作和想法</small></span>${tg('noSpeak')}</div>
   <div class="row col"><span>发散程度 <small style="display:inline">${st.temp}</small></span><input type="range" min="0" max="1.5" step=".05" data-i="temp" value="${st.temp}"></div>
   <div class="row"><span>模型<small>留空跟随设置里的 API</small></span><input type="text" data-i="model" value="${esc(st.model)}" placeholder="跟随设置"></div></div>
  <div class="gh"><span>记忆</span><span class="mono">MEMORY</span></div><div class="grp">
   <div class="row"><span>带上最近几条</span>${stp('ctxN',4,80,2)}</div>
   <div class="row"><span>线上线下记忆互通<small>${esc(bc.name||'对方')} · 线上记忆总结与线下摘要互相带上</small></span><button class="tg${bOn?' on':''}" data-br="1"${bc.id?'':' disabled'}></button></div>
   <div class="row"><span>参考线上聊天<small>读取消息里最近的记录</small></span>${tg('readChat')}</div>
   ${st.readChat?`<div class="row"><span>读取条数</span>${stp('readChatN',2,50,2)}</div>`:''}
   <div class="row"><span>自动总结<small>每隔一段写一份前情摘要</small></span>${tg('autoSum')}</div>
   ${st.autoSum?`<div class="row"><span>每隔几条</span>${stp('sumEvery',10,100,10)}</div>`:''}
   <div class="row col"><span>本次摘要</span><textarea data-x="sum" placeholder="自动生成，也可以自己写">${esc(cur?cur.sum:'')}</textarea></div>
   <div class="row col"><span>长期记忆<small>每次线下都会带上，一行一条</small></span><textarea data-i="longMem" placeholder="比如：两人约好每周六去旧书店">${esc(st.longMem)}</textarea></div></div>
  <div class="gh"><span>世界书</span><span class="mono">CODEX</span></div><div class="grp">
   <div class="row"><span>跟随全局<small>按关键词自动触发</small></span>${tg('wbFollow')}</div>
   ${st.wbFollow?'':(wbs.length?wbs.map(w=>`<div class="wb"><span>${esc(w.title||'未命名')}<br><small>${esc(w.keywords||'无关键词')}</small></span><button class="tg${st.wbOn.includes(w.id)?' on':''}" data-w="${w.id}"></button></div>`).join(''):'<div class="row"><span class="v">世界书里还没有条目</span></div>')}</div>
  <div class="gh"><span>开场</span><span class="mono">SCENE</span></div><div class="grp">
   <div class="row col"><span>场景<small>时间、地点、天气</small></span><input type="text" data-i="scene" value="${esc(st.scene)}" placeholder="比如：雨后的旧书店，傍晚"></div>
   <div class="row col"><span>开场白<small>新的一次会先放这段</small></span><textarea data-i="opening">${esc(st.opening)}</textarea></div></div>
  <div class="gh"><span>美化</span><span class="mono">TYPE</span></div><div class="grp">
   <div class="row col"><span>字号 <small style="display:inline">${st.fs}px</small></span><input type="range" min="13" max="21" step="1" data-i="fs" value="${st.fs}"></div>
   <div class="row col"><span>行距 <small style="display:inline">${st.lh}</small></span><input type="range" min="1.4" max="2.4" step=".1" data-i="lh" value="${st.lh}"></div>
   <div class="row col"><span>正文字体</span>${seg('font',['宋体','黑体'])}</div>
   <div class="row"><span>对白加深</span>${tg('hl')}</div>
   <div class="row"><span>显示时间</span>${tg('showTs')}</div></div>
  <div class="gh"><span>数据</span><span class="mono">DATA</span></div><div class="grp"><button class="go2 dt">导出、复制、删除</button></div>`
  const upd=()=>{save();renderChat()}
  el.querySelector('.done').onclick=()=>{show('ch')}
  el.querySelector('.dt').onclick=()=>renderSet('data')
  el.querySelectorAll('[data-i]').forEach(n=>{n.onchange=n.oninput=e=>{const k=n.dataset.i,num=n.type==='number'||n.type==='range';st[k]=num?+n.value:n.value;if(k==='charId'&&cur&&!cur.msgs.length)cur.charId=n.value;upd();if(n.type==='range'&&e.type==='change')renderSet()}})
  el.querySelectorAll('[data-x=sum]').forEach(n=>n.oninput=()=>{cur.sum=n.value;save()})
  el.querySelectorAll('.seg').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.onclick=()=>{st[sg.dataset.k]=b.dataset.v;upd();renderSet()}))
  el.querySelectorAll('.chips').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.onclick=()=>{st[sg.dataset.c]=b.dataset.v;upd();renderSet()}))
  el.querySelectorAll('[data-br]').forEach(b=>b.onclick=()=>{if(!bc.id||!window.scMemBridge)return;window.scMemBridge.setOn(bc.id,!window.scMemBridge.isOn(bc.id));renderSet();toast(window.scMemBridge.isOn(bc.id)?'线上线下记忆已互通':'已关闭记忆互通')})
  el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{st[b.dataset.t]=!st[b.dataset.t];upd();renderSet()})
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const id=isNaN(+b.dataset.w)?b.dataset.w:+b.dataset.w,i=st.wbOn.indexOf(id);i<0?st.wbOn.push(id):st.wbOn.splice(i,1);upd();renderSet()})
  el.querySelectorAll('.step').forEach(x=>{const k=x.dataset.s,a=+x.dataset.a,b=+x.dataset.b,d=+x.dataset.d,[m,p]=x.querySelectorAll('button');m.onclick=()=>{st[k]=Math.max(a,st[k]-d);upd();renderSet()};p.onclick=()=>{st[k]=Math.min(b,st[k]+d);upd();renderSet()}})
 }
})();
