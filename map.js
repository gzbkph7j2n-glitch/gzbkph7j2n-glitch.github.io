/* ===== 郁闭层 · 地图 v1 =====
   真实地理的数码格点 3D 地图：
   - 地球：Natural Earth 1:50m 陆地（assets/map/land50.json，构建时由 world-atlas@2 转成经纬度环）栅格成陆地掩膜，
     Fibonacci 球面点阵 → 陆地密点 / 海洋稀疏淡点 / 经纬网淡点；拖动旋转带惯性，双指/滚轮缩放，双击聚焦。
   - 放大到城市级别自动切换为倾斜的透视格点平面：附近陆地用 50m 多边形局部高分辨率重栅格，
     起伏为程序生成的地形（非真实高程），城市周边按人口生成挤出的点阵“楼”。
   - 城市坐标：assets/map/cities.json（Natural Earth 1:10m populated places，500 座，含中国 200+）。
   - 内容：我的位置、角色「所在城市」头像针、距离/时差、大圆弧；聊天 [位置] 分享、查手机足迹、外卖骑手为图层。
   数据：appData.partitionsData.mapData = {me:{name,lat,lng,tz,src}, layers:{chars,arcs,loc,foot,rider,labels}}
   入口：openModuleApp('map')；window.scMap.open({lat,lng,q,label,charId,back}) */
(function(){
'use strict';
if(window.scMap&&window.scMap.__v)return;
if(typeof appData==='undefined'||typeof window.renderModuleView!=='function')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),pv=document.getElementById('phoneViewport');
if(!appEl||!box)return;

/* ---------- 小工具 ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){}};
const isNight=()=>!!(pv&&pv.classList.contains('night-mode'));
const pad=n=>String(n).padStart(2,'0');
const D2R=Math.PI/180,R2D=180/Math.PI,EARTH=6371;
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const hsh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const h2=(i,j,k)=>{let h=Math.imul(i|0,374761393)+Math.imul(j|0,668265263)+Math.imul(k|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const chars=()=>(PD().archiveProfiles||[]).filter(Boolean);
const charOf=id=>chars().find(c=>c.id===id);
function nameOf(c){try{const s=window.scConvo;if(s&&s.displayName){const n=s.displayName(c.id);if(n)return n}}catch(e){}return String(c.name||'对方').split('·')[0].trim()}
const avatarOf=c=>c&&c.avatar&&!String(c.avatar).startsWith('idb:')?String(c.avatar):'';
function D(){const pd=PD();let d=pd.mapData;if(!d||typeof d!=='object')d=pd.mapData={v:1};
  d.layers=Object.assign({chars:true,arcs:true,loc:true,foot:true,rider:true,labels:true},d.layers||{});
  if(d.me&&!(isFinite(d.me.lat)&&isFinite(d.me.lng)))d.me=null;return d}
function hav(a,b,c,d){const p1=a*D2R,p2=c*D2R,dp=(c-a)*D2R,dl=(d-b)*D2R;const x=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 2*EARTH*Math.asin(Math.min(1,Math.sqrt(x)))}
const fmtKm=k=>k<1?Math.round(k*1000)+' m':k<10?k.toFixed(1)+' km':Math.round(k).toLocaleString('en-US')+' km';
const myTz=()=>{const m=D().me;if(m&&m.tz)return m.tz;try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Shanghai'}catch(e){return 'Asia/Shanghai'}};
function tzOff(tz){try{const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'});
  const p={};f.formatToParts(new Date()).forEach(x=>p[x.type]=x.value);const u=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute);return Math.round((u-Date.now())/6e4)}catch(e){return null}}
function tzTime(tz){try{return new Intl.DateTimeFormat('zh-CN',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())}catch(e){return ''}}
function diffLbl(tz){const a=tzOff(tz),b=tzOff(myTz());if(a==null||b==null)return '';const d=(a-b)/60;if(Math.abs(d)<.01)return '与你同一时区';
  const h=Math.abs(d)%1?Math.abs(d).toFixed(1):Math.abs(d);return d>0?`比你早 ${h} 小时`:`比你晚 ${h} 小时`}
const fmtLat=v=>(v>=0?'N ':'S ')+Math.abs(v).toFixed(3)+'°',fmtLng=v=>{v=((v+540)%360)-180;return (v>=0?'E ':'W ')+Math.abs(v).toFixed(3)+'°'};

/* ---------- 地理数据：陆地 + 城市（打开时才载入，只载一次） ---------- */
const G={ready:false,loading:null,rings:[],bbox:[],cities:[],mask:null,MW:2048,MH:1024,land:{},ocean:null,grat:null};
function load(){if(G.loading)return G.loading;
  G.loading=Promise.all([fetch('assets/map/land50.json?v=1').then(r=>r.json()),fetch('assets/map/cities.json?v=1').then(r=>r.json())]).then(([L,C])=>{
    const q=L.q||100;
    L.rings.forEach(f=>{const n=f.length/2,a=new Float32Array(f.length);let x=0,y=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      for(let i=0;i<n;i++){x+=f[2*i];y+=f[2*i+1];const X=x/q,Y=y/q;a[2*i]=X;a[2*i+1]=Y;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}
      G.rings.push(a);G.bbox.push([x0,y0,x1,y1])});
    G.cities=C.cities.map(r=>({zh:r[0],en:r[1],lat:r[2],lng:r[3],tz:r[4],pop:r[5],a3:r[6],zht:r[7]||''}));
    G.byLen=G.cities.slice().sort((a,b)=>b.zh.length-a.zh.length);
    buildMask();buildDots();G.ready=true}).catch(e=>{G.loading=null;throw e});
  return G.loading}
function drawRings(ctx,x0,y0,x1,y1,w,h){const sx=w/(x1-x0),sy=h/(y1-y0);ctx.beginPath();
  for(let k=0;k<G.rings.length;k++){const b=G.bbox[k];for(const off of [-360,0,360]){if(b[2]+off<x0||b[0]+off>x1||b[3]<y0||b[1]>y1)continue;
      const a=G.rings[k];ctx.moveTo((a[0]+off-x0)*sx,(y1-a[1])*sy);for(let i=2;i<a.length;i+=2)ctx.lineTo((a[i]+off-x0)*sx,(y1-a[i+1])*sy);ctx.closePath()}}
  ctx.fill('evenodd')}
function buildMask(){const c=document.createElement('canvas');c.width=G.MW;c.height=G.MH;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';
  drawRings(x,-180,-90,180,90,G.MW,G.MH);const d=x.getImageData(0,0,G.MW,G.MH).data;G.mask=new Uint8Array(G.MW*G.MH);for(let i=0;i<G.mask.length;i++)G.mask[i]=d[i*4+3]>110?1:0}
function landG(lat,lng){lng=((lng+540)%360)-180;const x=Math.min(G.MW-1,Math.max(0,((lng+180)/360*G.MW)|0)),y=Math.min(G.MH-1,Math.max(0,((90-lat)/180*G.MH)|0));return G.mask[y*G.MW+x]}
function fib(N,keep){const out=[],ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<N;i++){const z=1-(i+.5)*2/N,r=Math.sqrt(1-z*z),t=ga*i;const x=Math.cos(t)*r,y=Math.sin(t)*r;
    const lat=Math.asin(z)*R2D,lng=Math.atan2(y,x)*R2D;if(keep(lat,lng))out.push(x,y,z)}return new Float32Array(out)}
function buildDots(){G.land.lo=fib(32000,(a,b)=>landG(a,b));G.land.hi=fib(120000,(a,b)=>landG(a,b));G.ocean=fib(5200,(a,b)=>!landG(a,b));
  const g=[];for(let la=-75;la<=75;la+=15)for(let lo=-180;lo<180;lo+=1.5)g.push(la,lo);for(let lo=-180;lo<180;lo+=15)for(let la=-84;la<=84;la+=1.5)g.push(la,lo);
  const v=new Float32Array(g.length/2*3);for(let i=0;i<g.length/2;i++){const la=g[2*i]*D2R,lo=g[2*i+1]*D2R;v[3*i]=Math.cos(la)*Math.cos(lo);v[3*i+1]=Math.cos(la)*Math.sin(lo);v[3*i+2]=Math.sin(la)}G.grat=v}

/* 地名 → 坐标：文本里的“纬度, 经度”优先，其次城市表（中文/繁体/英文） */
function geocode(text){const s=String(text||'');if(!s.trim())return null;
  const m=s.match(/(-?\d{1,2}(?:\.\d+)?)\s*[,，]\s*(-?\d{1,3}(?:\.\d+)?)/);if(m){const a=+m[1],b=+m[2];if(Math.abs(a)<=90&&Math.abs(b)<=180)return {lat:a,lng:b,name:'',exact:true}}
  if(!G.ready)return null;
  for(const c of G.byLen){if(c.zh.length>=2&&s.includes(c.zh))return {lat:c.lat,lng:c.lng,name:c.zh,tz:c.tz,city:c}}
  for(const c of G.cities){if(c.zht&&c.zht.length>=2&&s.includes(c.zht))return {lat:c.lat,lng:c.lng,name:c.zh,tz:c.tz,city:c}}
  const lo=s.toLowerCase();for(const c of G.cities){if(c.en.length>=4&&new RegExp('\\b'+c.en.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(lo))return {lat:c.lat,lng:c.lng,name:c.zh,tz:c.tz,city:c}}
  return null}
function tzCity(tz){if(!tz||!G.ready)return null;const c=G.cities.find(x=>x.tz===tz);return c?{lat:c.lat,lng:c.lng,name:c.zh,tz:c.tz,city:c,approx:true}:null}
function nearestCity(lat,lng){let b=null,bd=1e9;for(const c of G.cities){const d=hav(lat,lng,c.lat,c.lng);if(d<bd){bd=d;b=c}}return b?{c:b,d:bd}:null}
function jitter(base,key,kmMin,kmMax){const a=h2(hsh(key),7,1)*Math.PI*2,r=kmMin+h2(hsh(key),3,9)*(kmMax-kmMin);
  return {lat:base.lat+r*Math.sin(a)/111.32,lng:base.lng+r*Math.cos(a)/(111.32*Math.cos(base.lat*D2R))}}

/* ---------- 图层内容 ---------- */
function charLoc(c){const g=geocode(c.city)||(c.tz?tzCity(c.tz):null);if(!g)return null;return Object.assign({},g,{tz:c.tz||g.tz||'',cityName:c.city||g.name,approx:!geocode(c.city)})}
function collect(){const d=D(),L=d.layers,out=[];const me=d.me;
  if(me)out.push({k:'me',id:'me',lat:me.lat,lng:me.lng,title:'我的位置',sub:me.name||''});
  const cl={};
  chars().forEach(c=>{const g=charLoc(c);if(!g)return;cl[c.id]=g;if(L.chars)out.push({k:'char',id:'c:'+c.id,cid:c.id,lat:g.lat,lng:g.lng,title:nameOf(c),sub:g.cityName,tz:g.tz,approx:g.approx,av:avatarOf(c)})});
  if(L.loc){const H=(PD().chatHistory||[]).filter(m=>m&&m.type==='location'&&m.place).slice(-40);
    H.forEach(m=>{const from=m.role==='user'?(me?{lat:me.lat,lng:me.lng}:null):cl[m.charId];const g=geocode((m.place||'')+' '+(m.addr||''));let p=g;
      if(!p&&from)p=Object.assign(jitter(from,'loc'+m.id,.6,6),{approx:true});if(!p)return;
      const c=charOf(m.charId);out.push({k:'loc',id:'l:'+m.id,cid:m.charId,lat:p.lat,lng:p.lng,title:m.place,sub:(m.role==='user'?'你分享的位置':(c?nameOf(c):'对方')+' 分享的位置')+(p.approx?' · 大致位置':''),t:m.t})})}
  if(L.foot){const P=PD().axsPeek||{};chars().forEach(c=>{const ai=P[c.id]&&P[c.id].ai;const F=ai&&Array.isArray(ai.footprints)?ai.footprints:[];
      F.slice(0,24).forEach((f,i)=>{if(!f||!f.place)return;const g=geocode(f.place+' '+(f.note||''));let p=g;if(!p&&cl[c.id])p=Object.assign(jitter(cl[c.id],c.id+f.place+i,.5,9),{approx:true});if(!p)return;
        out.push({k:'foot',id:'f:'+c.id+':'+i,cid:c.id,lat:p.lat,lng:p.lng,title:f.place,sub:`${nameOf(c)} 的足迹${f.time?' · '+f.time:''}${p.approx?' · 大致位置':''}`,note:f.note||''})})})}
  if(L.rider&&me){const T=PD().takeout;const O=T&&Array.isArray(T.orders)?T.orders:[];const now=Date.now();
    O.filter(o=>o&&o.paid&&o.tAccept&&o.tDone&&now<o.tDone&&now>o.tAccept-6e4).slice(-3).forEach(o=>{
      const store=jitter(me,'store'+(o.storeName||o.id),1.2,3.2);let p,st;
      if(now<o.tPick){const t=clamp((now-o.tAccept)/(o.tPick-o.tAccept),0,1);const rs=jitter(store,'rider'+o.id,.6,1.4);p={lat:rs.lat+(store.lat-rs.lat)*t,lng:rs.lng+(store.lng-rs.lng)*t};st='赶往商家取餐'}
      else{const t=clamp((now-o.tPick)/(o.tDone-o.tPick),0,1);p={lat:store.lat+(me.lat-store.lat)*t,lng:store.lng+(me.lng-store.lng)*t};st='正在送餐 · 约 '+Math.max(1,Math.round((o.tDone-now)/6e4))+' 分钟送达'}
      out.push({k:'rider',id:'r:'+o.id,oid:o.id,lat:p.lat,lng:p.lng,title:'骑手 '+((o.rider&&o.rider.name)||''),sub:`${o.storeName||'外卖'} · ${st}`,live:true});
      out.push({k:'store',id:'s:'+o.id,lat:store.lat,lng:store.lng,title:o.storeName||'商家',sub:'外卖商家（示意位置）'})})}
  if(V.focus)out.push(Object.assign({k:'focus',id:'focus'},V.focus));
  return out}

/* ---------- 视图状态 ---------- */
const V={clat:30,clng:108,s:1,vlat:0,vlng:0,anim:null,focus:null,pins:[],card:null,sheet:null,back:null,cvs:null,ctx:null,W:0,H:0,dpr:1,raf:0,dirty:true,lastT:0,tPins:0,
  ptrs:new Map(),drag:null,tap:null,lastTap:null,mode:'globe',sig:''};
const S_L0=4,S_L1=5.6,S_MIN=.75,S_MAX=1500;
const R0=()=>Math.min(V.W,V.H)*.4;
const kmPx=()=>EARTH/(R0()*V.s);
const tiltOf=s=>s<=S_L0?0:s<12?(s-S_L0)/(12-S_L0)*50:Math.min(60,50+(Math.log(s/12)/Math.log(6))*10);
function lift(){const D_=D();V.layersSig=JSON.stringify(D_.layers)}

/* ---------- 渲染 ---------- */
function pal(){const n=isNight();return n?{bg:'#0b0b0c',dot:'233,233,236',ink:'#ececef',mute:'rgba(235,235,245,.42)',hi:'255,255,255',arc:'235,235,240'}:{bg:'#eeede8',dot:'24,24,27',ink:'#141416',mute:'rgba(40,40,44,.45)',hi:'0,0,0',arc:'28,28,30'}}
function resize(){const r=box.getBoundingClientRect();V.W=r.width;V.H=r.height;V.dpr=Math.min(window.devicePixelRatio||1,1.6);
  if(V.cvs){V.cvs.width=Math.round(V.W*V.dpr);V.cvs.height=Math.round(V.H*V.dpr);V.cvs.style.width=V.W+'px';V.cvs.style.height=V.H+'px'}V.dirty=true}
function basis(){const la=V.clat*D2R,lo=V.clng*D2R,sl=Math.sin(la),cl=Math.cos(la),so=Math.sin(lo),co=Math.cos(lo);
  return {e:[-so,co,0],n:[-sl*co,-sl*so,cl],v:[cl*co,cl*so,sl]}}
function xyz(lat,lng){const a=lat*D2R,b=lng*D2R;return [Math.cos(a)*Math.cos(b),Math.cos(a)*Math.sin(b),Math.sin(a)]}
function gProj(p,B,R,cx,cy){const x=p[0]*B.e[0]+p[1]*B.e[1]+p[2]*B.e[2],y=p[0]*B.n[0]+p[1]*B.n[1]+p[2]*B.n[2],z=p[0]*B.v[0]+p[1]*B.v[1]+p[2]*B.v[2];return [cx+R*x,cy-R*y,z]}

function frame(now){V.raf=0;if(!alive())return;
  const dt=Math.min(64,now-(V.lastT||now));V.lastT=now;let moving=false;
  if(V.anim){const a=V.anim,t=clamp((now-a.t0)/a.dur,0,1),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    V.clat=a.la0+(a.la1-a.la0)*e;V.clng=a.lo0+a.dlo*e;V.s=Math.exp(a.ls0+(a.ls1-a.ls0)*e-a.bump*Math.sin(Math.PI*e));if(t>=1){V.anim=null;if(a.done)a.done()}moving=true}
  else if(!V.drag&&(Math.abs(V.vlat)>.0005||Math.abs(V.vlng)>.0005)){const k=Math.pow(.92,dt/16);V.clat=clamp(V.clat+V.vlat*dt,-85,85);V.clng+=V.vlng*dt;V.vlat*=k;V.vlng*=k;moving=true;if(V.mode==='local')V.loc=null}
  V.clng=((V.clng+540)%360)-180;
  const night=isNight();if(night!==V.night){V.night=night;V.dirty=true;paintChrome()}
  const live=V.pins.some(p=>p.live);const arcs=V.mode!=='local'&&D().layers.arcs&&D().me&&V.pins.some(p=>p.k==='char');
  if(moving||V.dirty||arcs||(live&&now-V.tPins>4000)){if(live&&now-V.tPins>4000){refreshPins();V.tPins=now}draw(now);V.dirty=false}
  if(moving||arcs||live||V.drag)V.raf=requestAnimationFrame(frame)}
function wake(){V.dirty=true;if(!V.raf&&alive())V.raf=requestAnimationFrame(frame)}
const alive=()=>!!(V.cvs&&document.contains(V.cvs)&&appEl.classList.contains('open')&&appEl.classList.contains('mp-on')&&!document.hidden);

function draw(now){const c=V.ctx,P=pal(),W=V.W,H=V.H;if(!c||!W)return;c.setTransform(V.dpr,0,0,V.dpr,0,0);c.fillStyle=P.bg;c.fillRect(0,0,W,H);if(!G.ready)return;
  const s=V.s;const fade=s<=S_L0?0:s>=S_L1?1:(s-S_L0)/(S_L1-S_L0);V.mode=fade>=1?'local':fade>0?'mix':'globe';
  if(fade<1)drawGlobe(c,P,1-fade,now);if(fade>0)drawLocal(c,P,fade);placePins();hud()}

function drawGlobe(c,P,A,now){const W=V.W,H=V.H,cx=W/2,cy=H*.5,R=R0()*V.s,B=basis();
  // 球体底与边缘光
  c.save();c.globalAlpha=A;const gr=c.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.08);
  if(V.night){gr.addColorStop(0,'rgba(255,255,255,.035)');gr.addColorStop(.92,'rgba(255,255,255,.02)');gr.addColorStop(1,'rgba(255,255,255,0)')}else{gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(.9,'rgba(0,0,0,.025)');gr.addColorStop(1,'rgba(0,0,0,0)')}
  c.fillStyle=gr;c.beginPath();c.arc(cx,cy,R*1.08,0,7);c.fill();
  c.strokeStyle=`rgba(${P.dot},.14)`;c.lineWidth=.6;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  const pts=(arr,size,alpha,bins)=>{const n=arr.length/3,ex=B.e,ny=B.n,vz=B.v;const paths=[];for(let b=0;b<bins;b++)paths.push(new Path2D());
    const m=size*2;for(let i=0;i<n;i++){const x=arr[3*i],y=arr[3*i+1],z=arr[3*i+2];const d=x*vz[0]+y*vz[1]+z*vz[2];if(d<=0.02)continue;
      const X=cx+R*(x*ex[0]+y*ex[1]+z*ex[2]),Y=cy-R*(x*ny[0]+y*ny[1]+z*ny[2]);if(X<-m||Y<-m||X>W+m||Y>H+m)continue;
      const b=Math.min(bins-1,(d*bins)|0);const sz=size*(.55+.45*d);paths[b].rect(X-sz/2,Y-sz/2,sz,sz)}
    for(let b=0;b<bins;b++){c.fillStyle=`rgba(${P.dot},${(alpha*(.28+.72*((b+.6)/bins))).toFixed(3)})`;c.fill(paths[b])}};
  pts(G.grat,Math.max(.8,Math.min(1.3,R*.004)),.16,2);
  pts(G.ocean,Math.max(.9,Math.min(1.6,R*.005)),.22,2);
  const hi=V.s>=1.7,arr=hi?G.land.hi:G.land.lo,spacing=R*(hi?.0102:.0198);pts(arr,clamp(spacing*.44,1,2.7),.92,4);
  // 城市标注
  if(D().layers.labels&&V.s>1.4&&A>.5){const n=V.s<2.2?14:V.s<3.2?34:70;c.font=`500 ${8.5}px ui-monospace,SFMono-Regular,Menlo,monospace`;c.textBaseline='middle';let k=0;
    const bx0=[];for(const ct of G.cities){if(k>=n)break;k++;const p=gProj(xyz(ct.lat,ct.lng),B,R,cx,cy);if(p[2]<.25||p[0]<0||p[1]<H*.14||p[0]>W-20||p[1]>H-80)continue;const bb=[p[0]-3,p[1]-6,p[0]+8+ct.zh.length*9,p[1]+6];if(bx0.some(b=>!(bb[2]<b[0]||bb[0]>b[2]||bb[3]<b[1]||bb[1]>b[3])))continue;bx0.push(bb);
      c.fillStyle=`rgba(${P.dot},${(.75*p[2]).toFixed(2)})`;c.fillRect(p[0]-1.5,p[1]-1.5,3,3);c.fillStyle=`rgba(${P.dot},${(.5*p[2]).toFixed(2)})`;c.fillText(ct.zh,p[0]+5,p[1])}}
  // 大圆弧：我 → 角色
  const me=D().me;if(me&&D().layers.arcs){const a0=xyz(me.lat,me.lng);V.pins.filter(p=>p.k==='char').forEach((p,pi)=>{const a1=xyz(p.lat,p.lng);
      const om=Math.acos(clamp(a0[0]*a1[0]+a0[1]*a1[1]+a0[2]*a1[2],-1,1));if(om<.004)return;const so=Math.sin(om),N=Math.max(10,Math.round(om*R/4.2));
      const flow=((now||0)/2400+pi*.37)%1;let lx=-99,ly=-99;for(let i=0;i<=N;i++){const t=i/N,k1=Math.sin((1-t)*om)/so,k2=Math.sin(t*om)/so,h=1+Math.sin(Math.PI*t)*Math.min(.32,om*.16);
        const q=[(a0[0]*k1+a1[0]*k2)*h,(a0[1]*k1+a1[1]*k2)*h,(a0[2]*k1+a1[2]*k2)*h];const pr=gProj(q,B,R,cx,cy);
        if(pr[2]<0&&Math.hypot(pr[0]-cx,pr[1]-cy)<R)continue;const near=Math.abs(t-flow)<.035;if(!near&&Math.abs(pr[0]-lx)+Math.abs(pr[1]-ly)<3.2)continue;lx=pr[0];ly=pr[1];
        c.fillStyle=`rgba(${P.arc},${near?.95:.5})`;const z=near?2.6:1.5;c.fillRect(pr[0]-z/2,pr[1]-z/2,z,z)}})}
  c.restore()}

/* 局部陆地掩膜：在需要的经纬范围内用 50m 多边形重栅格 */
const LM={c:null,x:null,d:null,b:null,res:0};
function localMask(la0,lo0,la1,lo1,res){const b=LM.b;if(b&&la0>=b[0]&&lo0>=b[1]&&la1<=b[2]&&lo1<=b[3]&&res>=LM.res*.45&&res<=LM.res*2.2)return;
  const mla=(la1-la0)*.45,mlo=(lo1-lo0)*.45;const B=[Math.max(-90,la0-mla),lo0-mlo,Math.min(90,la1+mla),lo1+mlo];const N=640;
  if(!LM.c){LM.c=document.createElement('canvas');LM.c.width=LM.c.height=N;LM.x=LM.c.getContext('2d',{willReadFrequently:true})}
  const x=LM.x;x.clearRect(0,0,N,N);x.fillStyle='#000';drawRings(x,B[1],B[0],B[3],B[2],N,N);const d=x.getImageData(0,0,N,N).data;LM.d=new Uint8Array(N*N);for(let i=0;i<N*N;i++)LM.d[i]=d[i*4+3]>110?1:0;LM.b=B;LM.res=res;LM.N=N}
function landL(lat,lng){const b=LM.b;if(!b)return landG(lat,lng);const N=LM.N;const x=((lng-b[1])/(b[3]-b[1])*N)|0,y=((b[2]-lat)/(b[2]-b[0])*N)|0;if(x<0||y<0||x>=N||y>=N)return landG(lat,lng);return LM.d[y*N+x]}
function vnoise(x,y,seed){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=h2(xi,yi,seed),b=h2(xi+1,yi,seed),c=h2(xi,yi+1,seed),d=h2(xi+1,yi+1,seed);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function terrain(lat,lng){let h=0,amp=1,f=.18,tot=0;for(let o=0;o<5;o++){h+=vnoise(lng*f,lat*f,o+11)*amp;tot+=amp;amp*=.5;f*=2.7}h/=tot;return Math.max(0,h-.38)/.62}
function drawLocal(c,P,A){const W=V.W,H=V.H,cx=W/2,cy=H*.56,f=H*1.05,t=tiltOf(V.s)*D2R,kp=kmPx(),Dk=kp*f;
  const ct=Math.cos(t),st=Math.sin(t);const C=[0,-Dk*st,Dk*ct],F=[0,st,-ct],U=[0,ct,st];
  const proj=(X,Y,Z)=>{const vx=X-C[0],vy=Y-C[1],vz=Z-C[2];const dep=vy*F[1]+vz*F[2];if(dep<=Dk*.08)return null;return [cx+f*vx/dep,cy-f*(vy*U[1]+vz*U[2])/dep,dep]};
  const ground=(sx,sy)=>{const dx=(sx-cx)/f,dy=-(sy-cy)/f;const dir=[dx,U[1]*dy+F[1],U[2]*dy+F[2]];if(dir[2]>=-1e-4)return null;const l=-C[2]/dir[2];return [C[0]+l*dir[0],C[1]+l*dir[1]]};
  const farY=Dk*(.9+st*1.9);let nb=ground(0,H)||[-W*kp/2,-H*kp/2],nf=ground(0,0);const yNear=nb[1],xNear=Math.abs(nb[0]);let yFar,xFar;
  if(!nf||nf[1]>farY){const k=(farY-C[1]);yFar=farY;xFar=(W/2)/f*Math.hypot(k,C[2])}else{yFar=nf[1];xFar=Math.abs(nf[0])}
  const cosL=Math.cos(V.clat*D2R),kx=111.32*cosL,ky=111.32;
  const viewW=W*kp,lv=Math.log2(viewW/46),gl=Math.floor(lv),frac=lv-gl,g=Math.pow(2,gl);
  const la0=V.clat+yNear/ky,la1=V.clat+yFar/ky,lo0=V.clng-xFar/kx,lo1=V.clng+xFar/kx;localMask(Math.min(la0,la1),lo0,Math.max(la0,la1),lo1,g);
  const j0=Math.floor((V.clat*ky+yNear)/g)-1,j1=Math.ceil((V.clat*ky+yFar)/g)+1;const city=g<2.5;const exag=Math.max(1,Math.min(60,g*8));
  const near=city?G.cities.filter(q=>Math.abs(q.lat-V.clat)<(yFar/ky+1)&&Math.abs(q.lng-V.clng)<(xFar/kx+1.5)):[];
  const bins=4,paths=[],fpaths=[],bpaths=[],opath=new Path2D();for(let b=0;b<bins;b++){paths.push(new Path2D());fpaths.push(new Path2D());bpaths.push(new Path2D())}const fa=1-frac;
  const maxDep=Math.hypot(yFar-C[1],C[2]);let lastRow=null;
  c.save();c.globalAlpha=A;
  for(let j=j1;j>=j0;j--){const Yabs=j*g,Y=Yabs-V.clat*ky;if(Y<yNear-g||Y>yFar+g)continue;const tt=(Y-yNear)/((yFar-yNear)||1);const half=(xNear+(xFar-xNear)*clamp(tt,0,1))*1.08+g;
    const rp=proj(0,Y,0),rq=proj(0,Y+g,0);if(rp&&rq){const gap=rp[1]-rq[1];const st_=gap>=1.7?1:gap>=.85?2:gap>=.42?4:8;if(j%st_)continue}
    const lat=Yabs/ky;const i0=Math.floor((V.clng*kx-half)/g),i1=Math.ceil((V.clng*kx+half)/g);
    for(let i=i0;i<=i1;i++){const Xabs=i*g,X=Xabs-V.clng*kx,lng=Xabs/kx;const fine=(i&1)||(j&1);if(fine&&fa<.04)continue;
      const L=landL(lat,lng);
      if(!L){if((i%2)||(j%2))continue;const p=proj(X,Y,0);if(!p)continue;const sz=clamp(1.1*Dk/p[2],.5,2.2);opath.rect(p[0]-sz/2,p[1]-sz/2,sz,sz);continue}
      let h=terrain(lat,lng)*.9;const coast=!landL(lat+g/ky,lng)||!landL(lat-g/ky,lng)||!landL(lat,lng+g/kx)||!landL(lat,lng-g/kx);if(coast)h*=.25;
      let Z=h*g*(city?1.6:2.4);let bh=0;
      if(city&&near.length){for(const q of near){const dk=Math.hypot((lng-q.lng)*kx,(lat-q.lat)*ky),rc=2+Math.sqrt(q.pop)*.13;if(dk<rc&&(((i%3)+3)%3)&&(((j%3)+3)%3)){const w=1-dk/rc,bi=Math.floor(i/3),bj=Math.floor(j/3),r=h2(bi,bj,5)*.7+h2(i,j,6)*.3;
            if(r<w*w*.85+.04){bh=Math.max(bh,(.3+h2(bi,bj,9)*h2(bi,bj,4)*1.5+h2(i,j,4)*.25)*(.35+w*1.1)*(q.pop>8000?1.5:q.pop>2000?1.15:.8))}}}}
      const p=proj(X,Y,Z);if(!p)continue;const sc=Dk/p[2];const sz=clamp(1.9*sc,.6,4.2)*(coast?1.15:1);
      const fog=clamp(1-(p[2]-Dk*.6)/(maxDep-Dk*.6+1),0,1);const b=Math.min(bins-1,Math.floor(fog*bins*.999));
      if(p[0]<-8||p[0]>W+8||p[1]<-40||p[1]>H+8)continue;(fine?fpaths:paths)[b].rect(p[0]-sz/2,p[1]-sz/2,sz,sz);
      if(bh>0&&!(fine&&fa<.5)){const top=bh*g*4.2,qt=proj(X,Y,Z+top);if(qt){const s2=clamp(1.8*Dk/qt[2],.7,3.8),hp=p[1]-qt[1],n=hp<s2*1.2?0:Math.min(12,Math.max(1,Math.floor(hp/(s2*1.9))));for(let k=1;k<=n;k++){const yy=p[1]-hp*k/n,xx=p[0]+(qt[0]-p[0])*k/n;bpaths[b].rect(xx-s2/2,yy-s2/2,s2,s2)}if(n>=1)bpaths[b].rect(qt[0]-s2*.7,qt[1]-s2*.7,s2*1.4,s2*1.4)}}}}
  c.fillStyle=`rgba(${P.dot},.2)`;c.fill(opath);
  for(let b=0;b<bins;b++){const a=.16+.8*(b+1)/bins;c.fillStyle=`rgba(${P.dot},${a.toFixed(3)})`;c.fill(paths[b]);c.fillStyle=`rgba(${P.dot},${(a*fa).toFixed(3)})`;c.fill(fpaths[b]);c.fillStyle=`rgba(${P.hi},${(.62+.38*(b+1)/bins).toFixed(3)})`;c.fill(bpaths[b])}
  // 地平线淡出
  const hz=proj(0,yFar,0);if(hz){const gr=c.createLinearGradient(0,Math.max(0,hz[1]-30),0,hz[1]+70);gr.addColorStop(0,P.bg);gr.addColorStop(1,V.night?'rgba(11,11,12,0)':'rgba(238,237,232,0)');c.fillStyle=gr;c.fillRect(0,0,W,hz[1]+70)}
  // 城市标注
  if(D().layers.labels&&A>=.5){c.textBaseline='middle';const boxes=V.pins.map(p=>{const s=toScreenL(p.lat,p.lng,proj,kx,ky);return s?[s[0]-26,s[1]-24,s[0]+26,s[1]+30]:null}).filter(Boolean);let k=0;
    for(const q of G.cities){if(k>=12)break;const X=(q.lng-V.clng)*kx,Y=(q.lat-V.clat)*ky;if(Y<yNear||Y>yFar*.8||Math.abs(X)>xFar*1.1)continue;const p=proj(X,Y,0);if(!p||p[0]<0||p[0]>W-30||p[1]<H*.2||p[1]>H-90)continue;
      const big=p[2]<Dk*1.3,txt=big?q.zh+'  '+q.en.toUpperCase():q.zh;c.font=`500 ${big?9.5:8.5}px ui-monospace,SFMono-Regular,Menlo,monospace`;const tw=c.measureText(txt).width;const bx=[p[0]-3,p[1]-14,p[0]+tw+10,p[1]+4];
      if(boxes.some(b=>!(bx[2]<b[0]||bx[0]>b[2]||bx[3]<b[1]||bx[1]>b[3])))continue;boxes.push(bx);k++;
      c.fillStyle=`rgba(${P.dot},.9)`;c.fillRect(p[0]-2,p[1]-2,4,4);c.fillStyle=`rgba(${P.dot},${big?.8:.55})`;c.fillText(txt,p[0]+6,p[1]-7)}}
  c.restore();V.L={proj,ground,kx,ky,cx,cy,f,yNear,yFar,xFar}}

function toScreenL(lat,lng,proj,kx,ky){const p=proj((lng-V.clng)*kx,(lat-V.clat)*ky,0);return p}
/* ---------- 屏幕 ↔ 地理 ---------- */
function toScreen(lat,lng){const s=V.s,fade=s<=S_L0?0:s>=S_L1?1:(s-S_L0)/(S_L1-S_L0);
  if(fade>=.5&&V.L){const X=(lng-V.clng)*V.L.kx,Y=(lat-V.clat)*V.L.ky;if(Y<V.L.yNear-50||Y>V.L.yFar)return null;const p=V.L.proj(X,Y,0);return p?{x:p[0],y:p[1],vis:1}:null}
  const B=basis(),R=R0()*V.s,p=gProj(xyz(lat,lng),B,R,V.W/2,V.H*.5);return {x:p[0],y:p[1],vis:p[2]>0?1:0,z:p[2]}}
function fromScreen(sx,sy){if(V.mode==='local'&&V.L){const g=V.L.ground(sx,sy);if(!g)return null;return {lat:V.clat+g[1]/V.L.ky,lng:V.clng+g[0]/V.L.kx}}
  const R=R0()*V.s,x=(sx-V.W/2)/R,y=-(sy-V.H*.5)/R,r2=x*x+y*y;if(r2>1)return null;const z=Math.sqrt(1-r2),B=basis();
  const p=[B.e[0]*x+B.n[0]*y+B.v[0]*z,B.e[1]*x+B.n[1]*y+B.v[1]*z,B.e[2]*x+B.n[2]*y+B.v[2]*z];return {lat:Math.asin(clamp(p[2],-1,1))*R2D,lng:Math.atan2(p[1],p[0])*R2D}}
function flyTo(lat,lng,s,dur,done){let dlo=((lng-V.clng+540)%360)-180;const ang=hav(V.clat,V.clng,lat,lng)/EARTH;const ls0=Math.log(V.s),ls1=Math.log(clamp(s,S_MIN,S_MAX));
  const bump=Math.max(0,Math.min(ls0,ls1)-Math.log(1.1))*Math.min(1,ang*3);
  V.vlat=V.vlng=0;V.anim={t0:performance.now(),dur:dur||Math.min(2200,900+ang*700+Math.abs(ls1-ls0)*60),la0:V.clat,la1:clamp(lat,-85,85),lo0:V.clng,dlo,ls0,ls1,bump,done};wake()}

/* ---------- 针（DOM） ---------- */
const PIN_ICON={loc:'<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  rider:'<svg viewBox="0 0 24 24"><circle cx="6" cy="17" r="2.6"/><circle cx="18" cy="17" r="2.6"/><path d="M8.6 17h6.8l2-6h-4M6 14.4 9 9h3"/></svg>'};
function refreshPins(){const L=box.querySelector('.mp-pins');if(!L)return;V.pins=collect();const ids=new Set(V.pins.map(p=>p.id));
  L.querySelectorAll('[data-pid]').forEach(el=>{if(!ids.has(el.dataset.pid))el.remove()});
  V.pins.forEach(p=>{let el=L.querySelector(`[data-pid="${CSS.escape(p.id)}"]`);if(!el){el=document.createElement('button');el.type='button';el.dataset.pid=p.id;L.appendChild(el)}
    el.className='mp-pin k-'+p.k+(p.approx?' approx':'');
    el.innerHTML=p.k==='char'?`<span class="av"${p.av?` style="background-image:url('${E(p.av)}')"`:''}>${p.av?'':E((p.title||'?').trim()[0]||'?')}</span><em>${E(p.title)}</em>`
      :p.k==='me'?`<span class="me"><i></i></span><em>我</em>`:p.k==='rider'?`<span class="ic">${PIN_ICON.rider}</span>`:p.k==='loc'?`<span class="ic">${PIN_ICON.loc}</span>`
      :p.k==='focus'?`<span class="fx"></span><em>${E(p.label||p.title||'')}</em>`:`<span class="dt"></span>`;
    el.setAttribute('aria-label',(p.title||'')+' '+(p.sub||''))});
  V.dirty=true;placePins()}
function placePins(){const L=box.querySelector('.mp-pins');if(!L)return;V.pins.forEach(p=>{const el=L.querySelector(`[data-pid="${CSS.escape(p.id)}"]`);if(!el)return;const s=toScreen(p.lat,p.lng);
  if(!s||s.x<-40||s.y<-40||s.x>V.W+40||s.y>V.H+40){el.style.opacity='0';el.style.pointerEvents='none';return}
  const minor=(p.k==='foot'||p.k==='store'||p.k==='loc')&&V.s<2.2;const op=s.vis?(minor?.55:1):0;el.style.opacity=String(op);el.style.pointerEvents=op>.5?'auto':'none';
  el.style.transform=`translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0)`;el.style.zIndex=String(p.k==='char'?30:p.k==='me'?40:p.k==='focus'?50:10)})}

/* ---------- HUD ---------- */
function niceStep(v){const p=Math.pow(10,Math.floor(Math.log10(v))),n=v/p;return (n>=5?5:n>=2?2:1)*p}
function hud(){const h=box.querySelector('.mp-hud');if(!h)return;const kp=kmPx();const d=niceStep(kp*84),w=d/kp;
  h.querySelector('.ll').textContent=`${fmtLat(V.clat)}  ${fmtLng(V.clng)}`;
  h.querySelector('.zm').textContent=V.mode==='local'?`TILT ${Math.round(tiltOf(V.s))}°  ·  ${V.s.toFixed(V.s<10?1:0)}×`:`ORTHO  ·  ${V.s.toFixed(1)}×`;
  const sb=h.querySelector('.sb');sb.style.width=w.toFixed(1)+'px';sb.querySelector('b').textContent=fmtKm(d).replace('.0 ',' ');
  const t=box.querySelector('[data-mode]');if(t)t.textContent=V.mode==='local'?'球':'3D'}

/* ---------- 界面 ---------- */
const IC={back:'<path d="M15 5l-7 7 7 7"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',layers:'<path d="M12 4 3 9l9 5 9-5-9-5z"/><path d="m3 14 9 5 9-5"/>',
  loc:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chat:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>',
  card:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9.5" cy="11" r="2"/><path d="M6.8 16c.6-1.5 1.6-2.2 2.7-2.2s2.1.7 2.7 2.2M14.5 10h3M14.5 13h3"/>'};
const ic=k=>`<svg class="mp-i" viewBox="0 0 24 24">${IC[k]}</svg>`;
function shell(){box.innerHTML=`<div class="mp-app">
  <canvas class="mp-cv" aria-label="数码格点地图，拖动旋转，双指缩放，双击聚焦"></canvas><div class="mp-pins"></div>
  <div class="mp-top"><button type="button" class="mp-b glass" data-back aria-label="返回">${ic('back')}</button>
    <div class="mp-ttl"><b>地图</b><small>DOT · MATRIX · NE 1:50M</small></div>
    <div class="r"><button type="button" class="mp-b glass" data-search aria-label="搜索地点">${ic('search')}</button><button type="button" class="mp-b glass" data-layers aria-label="图层">${ic('layers')}</button></div></div>
  <div class="mp-side"><button type="button" class="mp-b glass" data-me aria-label="我的位置">${ic('loc')}</button><button type="button" class="mp-b glass txt" data-mode aria-label="切换球面/3D">3D</button></div>
  <div class="mp-hud"><div class="ll"></div><div class="zm"></div><div class="sb"><b></b></div></div>
  <div class="mp-load">载入地理数据…</div>
  <div class="mp-card glass" hidden></div><div class="mp-sheet" hidden></div></div>`;
  V.cvs=box.querySelector('.mp-cv');V.ctx=V.cvs.getContext('2d');resize();bind();paintChrome()}
function paintChrome(){const a=box.querySelector('.mp-app');if(a)a.classList.toggle('night',isNight())}
function render(){appEl.classList.add('mp-on');appEl.dataset.axrv='map';if(!box.querySelector('.mp-app')||!V.cvs||!box.contains(V.cvs))shell();
  load().then(()=>{const l=box.querySelector('.mp-load');l&&l.remove();applyPending();refreshPins();if(!D().me&&!V.asked&&!V.pending){V.asked=true;setTimeout(()=>sheetLocate(true),500)}wake()})
    .catch(e=>{console.error('[map]',e);const l=box.querySelector('.mp-load');if(l)l.textContent='地理数据载入失败，检查网络后重开'});wake()}

/* ---------- 卡片 ---------- */
function showCard(p){const el=box.querySelector('.mp-card');if(!el)return;V.card=p;const me=D().me;let h='';
  const dist=me&&p.k!=='me'?`距你 ${fmtKm(hav(me.lat,me.lng,p.lat,p.lng))}`:'';
  if(p.k==='char'){const c=charOf(p.cid)||{};const tz=p.tz||'';const lt=tz?tzTime(tz):'';const df=tz?diffLbl(tz):'';
    h=`<div class="hd"><span class="av"${p.av?` style="background-image:url('${E(p.av)}')"`:''}>${p.av?'':E((p.title||'?')[0])}</span><div class="tx"><b>${E(p.title)}</b><span>${E(p.sub||'')}${p.approx?' · 按时区推测':''}</span></div><button type="button" class="x" data-x aria-label="关闭">${ic('x')}</button></div>
    <div class="kv">${lt?`<div><small>当地时间</small><b>${lt}</b><i>${E(df)}</i></div>`:''}<div><small>距离</small><b>${me?fmtKm(hav(me.lat,me.lng,p.lat,p.lng)):'—'}</b><i>${me?'大圆距离':'先设置你的位置'}</i></div><div><small>坐标</small><b class="m">${fmtLat(p.lat).replace(/(\.\d)\d+/,'$1')}</b><i class="m">${fmtLng(p.lng).replace(/(\.\d)\d+/,'$1')}</i></div></div>
    <div class="bt"><button type="button" class="pri" data-msg>${ic('chat')}发消息</button><button type="button" data-arc>${ic('card')}档案</button></div>`}
  else if(p.k==='me'){h=`<div class="hd"><span class="av me"><i></i></span><div class="tx"><b>我的位置</b><span>${E(p.sub||'')} · ${E(myTz())} · ${tzTime(myTz())}</span></div><button type="button" class="x" data-x aria-label="关闭">${ic('x')}</button></div>
    <div class="bt"><button type="button" class="pri" data-relocate>更改位置</button></div>`}
  else{const sub=[p.sub,dist].filter(Boolean).join(' · ');h=`<div class="hd"><span class="av sm">${p.k==='rider'?PIN_ICON.rider:PIN_ICON.loc}</span><div class="tx"><b>${E(p.title||p.label||'')}</b><span>${E(sub)}</span></div><button type="button" class="x" data-x aria-label="关闭">${ic('x')}</button></div>
    ${p.note?`<p class="nt">${E(p.note)}</p>`:''}<div class="bt">${p.cid?`<button type="button" class="pri" data-msg>${ic('chat')}发消息</button>`:''}${p.k==='foot'&&p.cid?'<button type="button" data-peek>查手机</button>':''}${p.oid?'<button type="button" class="pri" data-order>查看订单</button>':''}</div>`}
  el.innerHTML=h;el.hidden=false;box.querySelector('.mp-app').classList.add('card-on');requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelector('[data-x]').onclick=hideCard;
  const q=s=>el.querySelector(s);
  q('[data-msg]')&&(q('[data-msg]').onclick=()=>{const id=p.cid;exitTo(()=>{try{window.scConvo&&window.scConvo.open?window.scConvo.open(id):(PD().activeCharId=id,save(),window.openModuleApp('chat'))}catch(e){}})});
  q('[data-arc]')&&(q('[data-arc]').onclick=()=>{const id=p.cid;exitTo(()=>{PD().activeCharId=id;save();window.openModuleApp('archive')})});
  q('[data-peek]')&&(q('[data-peek]').onclick=()=>{const id=p.cid;exitTo(()=>{try{PD().activeCharId=id;const st=window.scPeekPhone&&window.scPeekPhone.state;if(st)st.c=charOf(id);window.scPeekPhone.open('footprints')}catch(e){window.openModuleApp('peek')}})});
  q('[data-order]')&&(q('[data-order]').onclick=()=>{const id=p.oid;exitTo(()=>{try{window.scTakeout.openOrder(id)}catch(e){window.openModuleApp('takeout')}})});
  q('[data-relocate]')&&(q('[data-relocate]').onclick=()=>{hideCard();sheetLocate()})}
function hideCard(){const el=box.querySelector('.mp-card');V.card=null;const ap=box.querySelector('.mp-app');ap&&ap.classList.remove('card-on');if(!el)return;el.classList.remove('on');setTimeout(()=>{if(!V.card)el.hidden=true},220)}
function exitTo(fn){V.back=null;try{appEl.classList.remove('open')}catch(e){}leave();setTimeout(fn,30)}

/* ---------- 底部弹层：定位 / 搜索 / 图层 ---------- */
function sheet(html,cls){const el=box.querySelector('.mp-sheet');el.className='mp-sheet '+(cls||'');el.innerHTML=`<div class="sc" data-close></div><div class="pn glass"><span class="grab"></span>${html}</div>`;el.hidden=false;
  requestAnimationFrame(()=>el.classList.add('on'));el.querySelector('[data-close]').onclick=closeSheet;return el}
function closeSheet(){const el=box.querySelector('.mp-sheet');if(!el)return;el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},240)}
function cityRows(q,lim){q=String(q||'').trim().toLowerCase();let L=G.cities;if(q)L=L.filter(c=>c.zh.includes(q)||(c.zht&&c.zht.includes(q))||c.en.toLowerCase().includes(q));
  return L.slice(0,lim||30).map(c=>`<button type="button" class="row" data-city="${G.cities.indexOf(c)}"><b>${E(c.zh)}</b><span>${E(c.en)} · ${E(c.tz.split('/').pop().replace(/_/g,' '))}</span><i>${c.lat.toFixed(1)}, ${c.lng.toFixed(1)}</i></button>`).join('')||'<div class="emp">没有找到这座城市</div>'}
function setMe(o){const d=D();d.me={name:o.name||'',lat:+o.lat,lng:+o.lng,tz:o.tz||myTz(),src:o.src||'city',at:Date.now()};save();refreshPins();flyTo(d.me.lat,d.me.lng,Math.max(V.s,1.6))}
function sheetLocate(first){const el=sheet(`<h4>${first?'你在哪座城市？':'设置我的位置'}</h4><p class="ds">用于显示与角色的距离和时差。只保存在这台设备。</p>
  <button type="button" class="geo" data-geo>${ic('loc')}使用当前定位</button><div class="sf">${ic('search')}<input type="search" placeholder="搜索城市，例如 南宁 / Tokyo" enterkeyhint="search"></div><div class="list">${cityRows('',24)}</div>`,'tall');
  const inp=el.querySelector('input'),list=el.querySelector('.list');inp.oninput=()=>{list.innerHTML=cityRows(inp.value,40);bindRows()};
  function bindRows(){list.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{const c=G.cities[+b.dataset.city];setMe({name:c.zh,lat:c.lat,lng:c.lng,tz:c.tz,src:'city'});closeSheet();toast('已设为 '+c.zh)})}bindRows();
  el.querySelector('[data-geo]').onclick=()=>{if(!navigator.geolocation)return toast('此设备不支持定位');toast('定位中…');
    navigator.geolocation.getCurrentPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude,n=nearestCity(la,lo);const tz=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return n?n.c.tz:''}})();
      setMe({name:n&&n.d<80?n.c.zh:'当前位置',lat:la,lng:lo,tz,src:'gps'});closeSheet()},()=>toast('定位失败，可以搜索城市'),{timeout:9000,maximumAge:6e5})}}
function sheetSearch(){const el=sheet(`<div class="sf">${ic('search')}<input type="search" placeholder="搜索城市或角色" enterkeyhint="search"></div><div class="list"></div>`,'tall');
  const inp=el.querySelector('input'),list=el.querySelector('.list');
  const fill=()=>{const q=inp.value.trim();const cs=chars().filter(c=>!q||nameOf(c).includes(q)||String(c.city||'').includes(q)).map(c=>({c,g:charLoc(c)})).filter(x=>x.g);
    list.innerHTML=(cs.length?`<div class="gh">角色</div>`+cs.map(x=>`<button type="button" class="row" data-cid="${E(x.c.id)}"><b>${E(nameOf(x.c))}</b><span>${E(x.c.city||x.g.name||'')}</span><i>${x.g.tz?tzTime(x.g.tz):''}</i></button>`).join(''):'')+`<div class="gh">城市</div>`+cityRows(q,q?40:16);
    list.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{const c=G.cities[+b.dataset.city];closeSheet();V.focus={lat:c.lat,lng:c.lng,label:c.zh,title:c.zh,sub:c.en+' · '+tzTime(c.tz)+' 当地'};refreshPins();flyTo(c.lat,c.lng,26)});
    list.querySelectorAll('[data-cid]').forEach(b=>b.onclick=()=>{closeSheet();const p=V.pins.find(x=>x.cid===b.dataset.cid&&x.k==='char');if(p){flyTo(p.lat,p.lng,Math.max(2.4,V.s),0,()=>showCard(p))}})};
  inp.oninput=fill;fill();setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},280)}
function sheetLayers(){const L=D().layers;const row=(k,t,d)=>`<label class="tg"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" data-k="${k}" ${L[k]?'checked':''}><i></i></label>`;
  const el=sheet(`<h4>图层</h4>${row('chars','角色','按资料里的「所在城市」')}${row('arcs','连线','你与角色之间的大圆弧')}${row('loc','聊天位置','聊天里分享过的 [位置]')}${row('foot','查手机足迹','TA 手机地图里的足迹')}${row('rider','外卖骑手','配送中的订单')}${row('labels','城市标注','格点上的地名')}
  <p class="ds">无法识别城市的地点按发送者所在城市附近“大致位置”显示。地形起伏与楼群为程序生成示意，海岸线与城市坐标来自 Natural Earth。</p>`);
  el.querySelectorAll('input[data-k]').forEach(i=>i.onchange=()=>{D().layers[i.dataset.k]=i.checked;save();refreshPins();wake()})}

/* ---------- 交互 ---------- */
function bind(){const cv=V.cvs,root=box.querySelector('.mp-app');
  root.querySelector('[data-back]').onclick=goBack;root.querySelector('[data-search]').onclick=()=>G.ready&&sheetSearch();root.querySelector('[data-layers]').onclick=()=>G.ready&&sheetLayers();
  root.querySelector('[data-me]').onclick=()=>{const m=D().me;if(!m)return sheetLocate();flyTo(m.lat,m.lng,V.mode==='local'?Math.max(V.s,30):Math.max(1.8,V.s))};
  root.querySelector('[data-mode]').onclick=()=>{if(V.mode==='local'||V.s>S_L0)flyTo(V.clat,V.clng,1.25,1100);else flyTo(V.clat,V.clng,34,1400)};
  box.querySelector('.mp-pins').addEventListener('click',e=>{const b=e.target.closest('[data-pid]');if(!b)return;const p=V.pins.find(x=>x.id===b.dataset.pid);if(!p)return;
    if(V.lastPinTap&&V.lastPinTap.id===p.id&&performance.now()-V.lastPinTap.t<320){flyTo(p.lat,p.lng,Math.max(V.s*2.4,p.k==='char'||p.k==='me'?26:30))}V.lastPinTap={id:p.id,t:performance.now()};showCard(p)});
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);V.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});V.anim=null;V.vlat=V.vlng=0;
    if(V.ptrs.size===1){V.drag={x:e.clientX,y:e.clientY,t:performance.now(),moved:0,hist:[]};V.tap={x:e.clientX,y:e.clientY,t:performance.now()}}else{V.tap=null;V.pinch={d:pdist(),s:V.s}}wake()});
  cv.addEventListener('pointermove',e=>{if(!V.ptrs.has(e.pointerId))return;const pp=V.ptrs.get(e.pointerId);const dx=e.clientX-pp.x,dy=e.clientY-pp.y;pp.x=e.clientX;pp.y=e.clientY;
    if(V.ptrs.size>=2&&V.pinch){V.s=clamp(V.pinch.s*pdist()/V.pinch.d,S_MIN,S_MAX);wake();return}
    if(!V.drag)return;V.drag.moved+=Math.abs(dx)+Math.abs(dy);if(V.drag.moved>6)V.tap=null;pan(dx,dy);const now=performance.now();V.drag.hist.push([now,V.clat,V.clng]);while(V.drag.hist.length>6)V.drag.hist.shift();wake()});
  const up=e=>{if(!V.ptrs.has(e.pointerId))return;V.ptrs.delete(e.pointerId);if(V.ptrs.size<2)V.pinch=null;
    if(V.ptrs.size===0&&V.drag){const h=V.drag.hist;if(h.length>=2){const a=h[0],b=h[h.length-1],dt=b[0]-a[0];if(dt>0&&performance.now()-b[0]<90){V.vlat=(b[1]-a[1])/dt;V.vlng=(((b[2]-a[2]+540)%360)-180)/dt}}V.drag=null;
      if(V.tap&&performance.now()-V.tap.t<300){const r=cv.getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;const lt=V.lastTap;
        if(lt&&performance.now()-lt.t<340&&Math.hypot(lt.x-sx,lt.y-sy)<30){V.lastTap=null;const g=fromScreen(sx,sy);if(g)flyTo(g.lat,g.lng,V.s*2.6)}else{V.lastTap={x:sx,y:sy,t:performance.now()};if(V.card)hideCard()}}}
    else if(V.ptrs.size===1){const [id,p]=[...V.ptrs][0];V.drag={x:p.x,y:p.y,t:performance.now(),moved:99,hist:[]}}wake()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();V.anim=null;V.s=clamp(V.s*Math.exp(-e.deltaY*.0018),S_MIN,S_MAX);wake()},{passive:false});
  cv.addEventListener('dblclick',e=>e.preventDefault())}
const pdist=()=>{const a=[...V.ptrs.values()];return Math.max(10,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y))};
function pan(dx,dy){if(V.mode==='local'){const kp=kmPx(),t=tiltOf(V.s)*D2R;const kx=111.32*Math.cos(V.clat*D2R);V.clng-=dx*kp/kx;V.clat=clamp(V.clat+dy*kp/Math.max(.45,Math.cos(t))/111.32,-85,85)}
  else{const R=R0()*V.s;V.clng-=dx/R*R2D/Math.max(.2,Math.cos(V.clat*D2R))*.92;V.clat=clamp(V.clat+dy/R*R2D,-85,85)}}

/* ---------- 打开 / 返回 / 外部入口 ---------- */
function applyPending(){const o=V.pending;if(!o)return;V.pending=null;let g=null;
  if(isFinite(o.lat)&&isFinite(o.lng))g={lat:+o.lat,lng:+o.lng};else if(o.q)g=geocode(o.q);
  if(!g&&o.charId){const c=charOf(o.charId);const cl=c&&charLoc(c);if(cl)g=Object.assign(jitter(cl,'q'+(o.q||''),.6,6),{approx:true})}
  if(!g&&o.charId==null&&o.from==='user'&&D().me)g=Object.assign(jitter(D().me,'q'+(o.q||''),.6,6),{approx:true});
  if(!g){if(o.q)toast('找不到「'+o.q+'」的具体位置');return}
  V.focus={lat:g.lat,lng:g.lng,label:o.label||o.q||'',title:o.label||o.q||'位置',sub:(o.sub||'')+(g.approx?' · 大致位置':''),cid:o.charId||null};
  if(!o.keepView){V.clat=clamp(g.lat-8,-80,80);V.clng=g.lng-18;V.s=1.15}flyTo(g.lat,g.lng,o.s||26)}
function goBack(){const b=V.back;V.back=null;closeSheet();hideCard();try{appEl.classList.remove('open')}catch(e){}leave();if(typeof b==='function')setTimeout(()=>{try{b()}catch(e){}},40)}
function open(o){o=o||{};V.pending=(o.lat!=null||o.q||o.charId)?o:null;V.back=typeof o.back==='function'?o.back:null;V.focus=null;open._k=true;window.openModuleApp('map')}
function leave(){if(appEl.classList.contains('mp-on'))appEl.classList.remove('mp-on');if(appEl.dataset.axrv==='map')delete appEl.dataset.axrv;if(V.raf){cancelAnimationFrame(V.raf);V.raf=0}}
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
window.openModuleApp=function(id){if(id==='map'){if(!open._k){V.pending=null;V.back=null}open._k=false;
    try{document.getElementById('spotlightOverlay').classList.remove('open');document.getElementById('appSheet').classList.remove('open')}catch(e){}
    [...appEl.classList].forEach(c=>{if(/^(scv-on|pp-on|ccx-|axs|sms-on|tko-on)/.test(c))appEl.classList.remove(c)});try{currentModuleId='map'}catch(e){}
    appEl.classList.add('open');render();return}
  leave();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='map'){try{return render()}catch(e){console.error('[map]',e);leave()}return}leave();return prevRender.apply(this,arguments)};
new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('mp-on'))setTimeout(()=>{if(!appEl.classList.contains('open'))leave()},400)}).observe(appEl,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
window.addEventListener('resize',()=>{if(V.cvs&&alive()){resize();wake()}});
if(window.ResizeObserver)new ResizeObserver(()=>{if(V.cvs&&appEl.classList.contains('mp-on')){const r=box.getBoundingClientRect();if(Math.abs(r.width-V.W)>1||Math.abs(r.height-V.H)>1){resize();wake()}}}).observe(box);

/* 聊天位置卡片 → 在地图中打开（不改 chat-convo.js，捕获阶段接管点击） */
document.addEventListener('click',e=>{const card=e.target.closest&&e.target.closest('#moduleApp .scv-card.loc');if(!card)return;e.stopPropagation();e.preventDefault();
  const place=(card.querySelector('.tx b')||{}).textContent||'',addr=(card.querySelector('.tx span')||{}).textContent||'';
  const row=card.closest('[data-role],.scv-row,.row,li');const mine=!!(row&&(/\b(me|user|out|mine|r)\b/.test(row.className)||row.dataset.role==='user'));
  let cid=null;try{cid=window.scConvo&&window.scConvo.charId&&window.scConvo.charId()}catch(x){}
  const q=(place+' '+(addr==='共享的位置'?'':addr)).trim();open({q,label:place,sub:mine?'你分享的位置':'聊天里分享的位置',charId:mine?null:cid,from:mine?'user':'char',back:cid?()=>{try{window.scConvo.open(cid)}catch(x){}}:null})},true);
/* 查手机 · 地图：点地图区域或足迹行 → 真实地图 */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#moduleApp .pp-map,#moduleApp .pp-li');if(!t||!t.closest('.pp-map,.pp-sheet'))return;
  const st=window.scPeekPhone&&window.scPeekPhone.state;const c=st&&st.c;if(!c)return;let q='',label='';
  if(t.classList.contains('pp-li')){label=(t.querySelector('.n')||{}).textContent||'';q=label+' '+((t.querySelector('p')||{}).textContent||'')}
  else{const pin=e.target.closest('.pin');if(pin){label=(pin.querySelector('em')||{}).textContent||'';q=label}}
  e.stopPropagation();const back=()=>{try{window.scPeekPhone.open('footprints')}catch(x){}};
  if(q)open({q,label,sub:nameOf(c)+' 的足迹',charId:c.id,back});else{const g=G.ready?charLoc(c):null;open(g?{lat:g.lat,lng:g.lng,label:nameOf(c),sub:g.cityName,charId:c.id,s:8,back}:{charId:c.id,q:c.city||'',label:nameOf(c),back})}},true);

window.scMap={__v:1,open,geocode:t=>geocode(t),load,data:D,_V:V,_G:G,_wake:wake,_draw:()=>{const t=performance.now();draw(t);return performance.now()-t}};
})();
