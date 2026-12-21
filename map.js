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
    buildMask();G.ready=true}).catch(e=>{G.loading=null;throw e});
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
const S_U0=1.45,S_U1=2.7,S_MIN=.75,S_MAX=160,S_L0=S_U0;
const R0=()=>Math.min(V.W,V.H)*.4;
const kmPx=()=>(V.K?V.K.kp:EARTH/(R0()*V.s));
const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const unf=s=>sm((s-S_U0)/(S_U1-S_U0));
const tiltOf=s=>{const u=unf(s);return u*30+(s>S_U1?Math.min(24,7*Math.log2(s/S_U1)):0)};
const slabOf=s=>{const u=unf(s);return u*Math.min(44,6+8.5*Math.log2(Math.max(1,s/S_U1)))};
function lift(){const D_=D();V.layersSig=JSON.stringify(D_.layers)}

/* ---------- 渲染：实心陆地 · 球 → 展开 → 抬高的地层 ---------- */
function pal(){const n=isNight();return n?{bg:'#0a0a0b',dot:'236,236,240',ink:'#ececef',mute:'rgba(235,235,245,.42)',hi:'255,255,255',arc:'240,240,244',
    land:'#ededf0',landFar:'#8d8d93',side0:'#18181b',side1:'#77777d',band:'rgba(255,255,255,.55)',sea0:'rgba(255,255,255,.05)',grid:'255,255,255',rim:'rgba(255,255,255,.22)',ghost:'rgba(255,255,255,.06)',line:'rgba(10,10,11,.55)'}
  :{bg:'#eeede8',dot:'24,24,27',ink:'#141416',mute:'rgba(40,40,44,.45)',hi:'0,0,0',arc:'22,22,24',
    land:'#1e1e21',landFar:'#77777b',side0:'#bdbcb6',side1:'#4a4a4e',band:'rgba(255,255,255,.35)',sea0:'rgba(0,0,0,.035)',grid:'20,20,22',rim:'rgba(0,0,0,.16)',ghost:'rgba(0,0,0,.055)',line:'rgba(238,237,232,.5)'}}
function resize(){const r=box.getBoundingClientRect();V.W=r.width;V.H=r.height;V.dpr=Math.min(window.devicePixelRatio||1,2);
  if(V.cvs){V.cvs.width=Math.round(V.W*V.dpr);V.cvs.height=Math.round(V.H*V.dpr);V.cvs.style.width=V.W+'px';V.cvs.style.height=V.H+'px'}V.dirty=true}
function basis(){const la=V.clat*D2R,lo=V.clng*D2R,sl=Math.sin(la),cl=Math.cos(la),so=Math.sin(lo),co=Math.cos(lo);
  return {e:[-so,co,0],n:[-sl*co,-sl*so,cl],v:[cl*co,cl*so,sl]}}
function xyz(lat,lng){const a=lat*D2R,b=lng*D2R;return [Math.cos(a)*Math.cos(b),Math.cos(a)*Math.sin(b),Math.sin(a)]}
function gProj(p,B,R,cx,cy){const x=p[0]*B.e[0]+p[1]*B.e[1]+p[2]*B.e[2],y=p[0]*B.n[0]+p[1]*B.n[1]+p[2]*B.n[2],z=p[0]*B.v[0]+p[1]*B.v[1]+p[2]*B.v[2];return [cx+R*x,cy-R*y,z]}

function frame(now){V.raf=0;if(!alive())return;
  const dt=Math.min(64,now-(V.lastT||now));V.lastT=now;let moving=false;
  if(V.anim){const a=V.anim,t=clamp((now-a.t0)/a.dur,0,1),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    V.clat=a.la0+(a.la1-a.la0)*e;V.clng=a.lo0+a.dlo*e;V.s=Math.exp(a.ls0+(a.ls1-a.ls0)*e-a.bump*Math.sin(Math.PI*e));if(t>=1){V.anim=null;if(a.done)a.done()}moving=true}
  else if(!V.drag&&(Math.abs(V.vlat)>.0005||Math.abs(V.vlng)>.0005)){const k=Math.pow(.9,dt/16);V.clat=clamp(V.clat+V.vlat*dt,-80,80);V.clng+=V.vlng*dt;V.vlat*=k;V.vlng*=k;moving=true}
  V.clng=((V.clng+540)%360)-180;
  const night=isNight();if(night!==V.night){V.night=night;V.dirty=true;paintChrome()}
  const live=V.pins.some(p=>p.live);const arcs=D().layers.arcs&&D().me&&V.pins.some(p=>p.k==='char');
  if(moving||V.dirty||arcs||(live&&now-V.tPins>4000)){if(live&&now-V.tPins>4000){refreshPins();V.tPins=now}draw(now);V.dirty=false}
  if(moving||arcs||live||V.drag)V.raf=requestAnimationFrame(frame)}
function wake(){V.dirty=true;if(!V.raf&&alive())V.raf=requestAnimationFrame(frame)}
const alive=()=>!!(V.cvs&&document.contains(V.cvs)&&appEl.classList.contains('open')&&appEl.classList.contains('mp-on')&&!document.hidden);

/* 相机：u=0 正射球面；u=1 倾斜平面（等距圆柱展开），中间逐点插值 = “展开” */
const SP0=.46,SPK=Math.log(S_MAX/SP0)/Math.log(S_MAX/S_U1);
const spOf=s=>s<=S_U1?SP0:SP0*Math.pow(s/S_U1,SPK);
function cam(){const W=V.W,H=V.H,s=V.s,u=unf(s),R=R0()*s,kp=EARTH/(R0()*spOf(s)),t=tiltOf(s)*D2R,ct=Math.cos(t),st=Math.sin(t),f=H*1.05,Dk=kp*f;
  const cx=W/2,cyG=H*.5,cyP=H*.5+H*.06*u,cosL=Math.max(.35,Math.cos(V.clat*D2R)),kx=111.32*cosL,ky=111.32;
  const C1=-Dk*st,C2=Dk*ct;
  const plane=(X,Y)=>{const vy=Y-C1,vz=-C2;let dep=vy*st-vz*ct;const bad=dep<Dk*.12;if(bad)dep=Dk*.12;return [cx+f*X/dep,cyP-f*(vy*ct+vz*st)/dep,dep,bad]};
  const ground=(sx,sy)=>{const dx=(sx-cx)/f,dy=-(sy-cyP)/f;const d1=ct*dy+st,d2=st*dy-ct;if(d2>=-1e-4)return null;const l=-C2/d2;return [l*dx,C1+l*d1]};
  return {W,H,s,u,R,kp,t,ct,st,f,Dk,cx,cyG,cyP,kx,ky,B:basis(),plane,ground,slab:slabOf(s)}}
/* 一个经纬点在当前相机下的屏幕位置；off=经度偏移（平面上用于跨 180° 复制） */
function P2(K,lat,lng,off){let gx=0,gy=0,gz=1;
  if(K.u<1){const a=lat*D2R,b=lng*D2R,ca=Math.cos(a),p0=ca*Math.cos(b),p1=ca*Math.sin(b),p2=Math.sin(a),B=K.B;
    let x=p0*B.e[0]+p1*B.e[1]+p2*B.e[2],y=p0*B.n[0]+p1*B.n[1]+p2*B.n[2];gz=p0*B.v[0]+p1*B.v[1]+p2*B.v[2];
    gx=K.cx+K.R*x;gy=K.cyG-K.R*y;if(K.u<=0)return [gx,gy,gz]}
  let dl=lng+(off||0)-V.clng;if(off==null)dl=((dl+540)%360)-180;
  const q=K.plane(dl*K.kx,(lat-V.clat)*K.ky);if(K.u>=1)return q;
  const e=K.u;return [gx+(q[0]-gx)*e,gy+(q[1]-gy)*e,gz,q[3]]}

function grainPat(c){if(V.grain)return V.grain;const n=document.createElement('canvas');n.width=n.height=160;const x=n.getContext('2d'),im=x.createImageData(160,160);
  for(let i=0;i<im.data.length;i+=4){const v=h2(i,7,3)*255|0,w=h2(i>>9,(i>>2)%160>>3,5)*60|0;im.data[i]=im.data[i+1]=im.data[i+2]=v>128?255:0;im.data[i+3]=(Math.abs(v-128)/128*38+w*.2)|0}
  x.putImageData(im,0,0);V.grain=c.createPattern(n,'repeat');return V.grain}

/* 球面：在 3D 里按可见半球裁剪每个环，再沿球缘按逆时针接回（避免背面多边形把整个球涂满） */
const RING_CCW=[];
function ringCCW(k){if(RING_CCW[k]!=null)return RING_CCW[k];const a=G.rings[k];let A=0;for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length;A+=a[i]*a[j+1]-a[j]*a[i+1]}return RING_CCW[k]=A>0}
function globePath(K){const p=new Path2D(),B=K.B,R=K.R,cx=K.cx,cy=K.cyG,TAU=Math.PI*2;
  const pr=(x,y)=>[cx+R*x,cy-R*y];
  for(let k=0;k<G.rings.length;k++){const a=G.rings[k],n=a.length/2,ccw=ringCCW(k);const P=new Array(n);let nf=0;
    for(let ii=0;ii<n;ii++){const i=ccw?ii:n-1-ii;const la=a[2*i+1]*D2R,lo=a[2*i]*D2R,ca=Math.cos(la),q0=ca*Math.cos(lo),q1=ca*Math.sin(lo),q2=Math.sin(la);
      const z=q0*B.v[0]+q1*B.v[1]+q2*B.v[2];P[ii]=[q0*B.e[0]+q1*B.e[1]+q2*B.e[2],q0*B.n[0]+q1*B.n[1]+q2*B.n[2],z];if(z>0)nf++}
    if(!nf)continue;
    if(nf===n){let lx=-9,ly=-9,f=true;for(const q of P){const s=pr(q[0],q[1]);if(!f&&Math.abs(s[0]-lx)+Math.abs(s[1]-ly)<.8)continue;f?p.moveTo(s[0],s[1]):p.lineTo(s[0],s[1]);f=false;lx=s[0];ly=s[1]}p.closePath();continue}
    // 从一个背面点开始，切出可见段
    let st=0;while(P[st][2]>0)st++;const segs=[];let cur=null;
    for(let m=1;m<=n;m++){const A_=P[(st+m-1)%n],Q=P[(st+m)%n];
      if((A_[2]>0)!==(Q[2]>0)){const t=A_[2]/(A_[2]-Q[2]);let x=A_[0]+(Q[0]-A_[0])*t,y=A_[1]+(Q[1]-A_[1])*t;const l=Math.hypot(x,y)||1;x/=l;y/=l;
        if(Q[2]>0){cur={pts:[[x,y]],ae:Math.atan2(y,x)};segs.push(cur)}else if(cur){cur.pts.push([x,y]);cur.ax=Math.atan2(y,x);cur=null}}
      if(Q[2]>0&&cur)cur.pts.push([Q[0],Q[1]])}
    const used=new Set();
    for(let s0=0;s0<segs.length;s0++){if(used.has(s0)||segs[s0].ax==null)continue;let si=s0,first=true,guard=0;
      while(!used.has(si)&&guard++<500){used.add(si);const S=segs[si];let lx=-9,ly=-9;
        for(const q of S.pts){const s=pr(q[0],q[1]);if(Math.abs(s[0]-lx)+Math.abs(s[1]-ly)<.8)continue;first?p.moveTo(s[0],s[1]):p.lineTo(s[0],s[1]);first=false;lx=s[0];ly=s[1]}
        let best=-1,bd=1e9;for(let j=0;j<segs.length;j++){if(segs[j].ax==null)continue;let d=segs[j].ae-S.ax;d=((d%TAU)+TAU)%TAU;if(d<1e-9)d=TAU;if(d<bd){bd=d;best=j}}
        if(best<0)break;const steps=Math.max(2,Math.ceil(bd/0.05));for(let i=1;i<=steps;i++){const an=S.ax+bd*i/steps;const s=pr(Math.cos(an),Math.sin(an));p.lineTo(s[0],s[1])}
        si=best}
      p.closePath()}}
  return p}

function landPath(K,clip){const p=new Path2D(),W=K.W,H=K.H;const offs=K.u>=1?[-360,0,360]:[null];
  const half=K.u>=1?(()=>{const a=K.ground(0,0),b=K.ground(W,K.H);let w=180;if(a)w=Math.max(Math.abs(a[0]),Math.abs(b?b[0]:0))/K.kx;return Math.min(200,w*1.4+6)})():999;
  for(let k=0;k<G.rings.length;k++){const a=G.rings[k],bb=G.bbox[k];
    for(const off of offs){let o=off;if(o===null){const mid=(bb[0]+bb[2])/2;o=Math.round((V.clng-mid)/360)*360}
      else if(bb[2]+o<V.clng-half||bb[0]+o>V.clng+half)continue;
      if(K.u>=1&&(bb[3]<V.clat-half*1.2-10||bb[1]>V.clat+90))continue;
      let lx=-1e9,ly=-1e9,n=0,front=K.u>0,minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;const pts=[];
      for(let i=0;i<a.length;i+=2){const q=P2(K,a[i+1],a[i],o);if(q[2]>0)front=true;
        if(Math.abs(q[0]-lx)+Math.abs(q[1]-ly)<.9&&i<a.length-2)continue;lx=q[0];ly=q[1];pts.push(q[0],q[1]);if(q[0]<minx)minx=q[0];if(q[0]>maxx)maxx=q[0];if(q[1]<miny)miny=q[1];if(q[1]>maxy)maxy=q[1]}
      if(!front||pts.length<6||maxx<-60||minx>W+60||maxy<-60||miny>H+80)continue;
      p.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)p.lineTo(pts[i],pts[i+1]);p.closePath()}}
  return p}

function draw(now){const c=V.ctx,Pl=pal(),W=V.W,H=V.H;if(!c||!W)return;c.setTransform(V.dpr,0,0,V.dpr,0,0);c.fillStyle=Pl.bg;c.fillRect(0,0,W,H);if(!G.ready)return;
  const K=cam();V.K=K;V.mode=K.u>=1?'local':K.u>0?'mix':'globe';
  ghost(c,Pl,K);
  if(K.u<1)globeBack(c,Pl,K);
  if(K.u>0)planeGrid(c,Pl,K);
  if(K.u<1){c.save();c.globalAlpha=1-sm(K.u/.65);landGlobe(c,Pl,K,globePath(K));c.restore()}
  if(K.u>0){const lp=landPath(K);if(K.u<1){c.save();c.globalAlpha=sm((K.u-.2)/.6);landPlane(c,Pl,K,lp,K.u<.7);c.restore()}else landPlane(c,Pl,K,lp)}
  if(K.u>0)horizon(c,Pl,K);
  labels(c,Pl,K);arcs(c,Pl,K,now);placePins();hud()}

function ghost(c,Pl,K){const n=nearestCity(V.clat,V.clng);const zoomed=K.s>7;const txt=zoomed&&n&&n.d<900?n.c.en.toUpperCase():'TERRA';const sub=zoomed&&n&&n.d<900?(n.c.a3||'')+' · SECTOR':'CLAUSA';
  c.save();c.fillStyle=Pl.ghost;c.textBaseline='alphabetic';let fs=Math.min(132,W_(K)*1.35/Math.max(3,txt.length)*1.6);c.font=`600 ${fs}px "Cormorant Garamond",Georgia,serif`;
  let tw=c.measureText(txt).width;if(tw>K.W*.9){fs*=K.W*.9/tw;c.font=`600 ${fs}px "Cormorant Garamond",Georgia,serif`;tw=c.measureText(txt).width}
  c.fillText(txt,K.W-tw-14,K.H*.2+fs*.72);c.font=`italic 500 ${fs*.46}px "Cormorant Garamond",Georgia,serif`;c.fillText(sub,K.W-c.measureText(sub).width-18,K.H*.2+fs*1.22);c.restore()}
const W_=K=>K.W;

function globeBack(c,Pl,K){const A=1-sm(K.u/.65),cx=K.cx,cy=K.cyG,R=K.R;c.save();c.globalAlpha=A;
  const g=c.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R*1.02);
  if(V.night){g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(.85,'rgba(255,255,255,.025)');g.addColorStop(1,'rgba(255,255,255,0)')}else{g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(.8,'rgba(0,0,0,.03)');g.addColorStop(1,'rgba(0,0,0,.06)')}
  c.fillStyle=g;c.beginPath();c.arc(cx,cy,R,0,7);c.fill();
  // 经纬线：细线，只画正面
  c.strokeStyle=`rgba(${Pl.grid},${V.night?.1:.12})`;c.lineWidth=.6;c.beginPath();
  const seg=(la,lo)=>{const q=gProj(xyz(la,lo),K.B,R,cx,cy);return q};
  for(let la=-60;la<=60;la+=30){let pen=false;for(let lo=-180;lo<=180;lo+=3){const q=seg(la,lo);if(q[2]<=0){pen=false;continue}pen?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);pen=true}}
  for(let lo=-180;lo<180;lo+=30){let pen=false;for(let la=-84;la<=84;la+=3){const q=seg(la,lo);if(q[2]<=0){pen=false;continue}pen?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);pen=true}}
  c.stroke();
  // 外圈 + 刻度
  c.strokeStyle=Pl.rim;c.lineWidth=.8;c.beginPath();c.arc(cx,cy,R+.5,0,7);c.stroke();
  c.lineWidth=.6;c.beginPath();c.arc(cx,cy,R+14,-.9,.9);c.stroke();
  for(let i=0;i<=36;i++){const a=-.9+1.8*i/36,l=i%6?3:7;c.moveTo(cx+Math.cos(a)*(R+14),cy+Math.sin(a)*(R+14));c.lineTo(cx+Math.cos(a)*(R+14+l),cy+Math.sin(a)*(R+14+l))}c.stroke();
  c.restore()}

function landGlobe(c,Pl,K,lp){const A=c.globalAlpha,cx=K.cx,cy=K.cyG,R=K.R;c.save();
  c.fillStyle=Pl.land;c.fill(lp,'evenodd');
  // 球面明暗：近边缘变暗 / 变淡
  c.save();c.clip(lp,'evenodd');const g=c.createRadialGradient(cx-R*.28,cy-R*.32,R*.05,cx,cy,R);
  if(V.night){g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(10,10,11,.18)');g.addColorStop(1,'rgba(10,10,11,.72)')}else{g.addColorStop(0,'rgba(238,237,232,.1)');g.addColorStop(.7,'rgba(238,237,232,.05)');g.addColorStop(1,'rgba(238,237,232,.55)')}
  c.fillStyle=g;c.fillRect(cx-R,cy-R,R*2,R*2);c.globalAlpha=A*.5;c.fillStyle=grainPat(c);c.fillRect(cx-R,cy-R,R*2,R*2);c.restore();
  c.strokeStyle=Pl.line;c.lineWidth=.5;c.stroke(lp);c.restore()}

function planeGrid(c,Pl,K){const u=K.u;c.save();c.globalAlpha=u;const kp=K.kp;const stepKm=niceStep(kp*70),step=Math.max(.05,stepKm/111.32);
  const st=step>=10?15:step>=4?5:step>=1.6?2:step>=.8?1:step>=.4?.5:step>=.2?.25:.1;
  const far=K.ground(K.W/2,K.H*.08)||[0,K.Dk*3],near=K.ground(K.W/2,K.H)||[0,-K.Dk];
  const la0=Math.max(-85,V.clat+near[1]/K.ky-st),la1=Math.min(85,V.clat+far[1]/K.ky+st);const wx=(K.ground(0,K.H*.08)||[K.Dk*2])[0];const halfL=Math.min(190,Math.abs(wx)/K.kx*1.2+st*2);
  c.lineWidth=.6;c.strokeStyle=`rgba(${Pl.grid},${V.night?.13:.13})`;c.beginPath();
  const L0=Math.floor((V.clng-halfL)/st)*st,L1=V.clng+halfL;
  for(let la=Math.ceil(la0/st)*st;la<=la1;la+=st){let pen=false;for(let lo=L0;lo<=L1;lo+=Math.max(st/2,(L1-L0)/60)){const q=K.plane((lo-V.clng)*K.kx,(la-V.clat)*K.ky);if(q[3]){pen=false;continue}pen?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);pen=true}}
  for(let lo=L0;lo<=L1;lo+=st){let pen=false;for(let la=la0;la<=la1;la+=Math.max(st/2,(la1-la0)/40)){const q=K.plane((lo-V.clng)*K.kx,(la-V.clat)*K.ky);if(q[3]){pen=false;continue}pen?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);pen=true}}
  c.stroke();
  // 交叉点小十字
  c.strokeStyle=`rgba(${Pl.grid},${V.night?.32:.3})`;c.beginPath();const st2=st*(K.s<4?2:1);
  for(let la=Math.ceil(la0/st2)*st2;la<=la1;la+=st2)for(let lo=Math.ceil(L0/st2)*st2;lo<=L1;lo+=st2){const q=K.plane((lo-V.clng)*K.kx,(la-V.clat)*K.ky);if(q[3]||q[0]<0||q[0]>K.W||q[1]<0||q[1]>K.H)continue;const z=2.4*K.Dk/q[2];c.moveTo(q[0]-z,q[1]);c.lineTo(q[0]+z,q[1]);c.moveTo(q[0],q[1]-z);c.lineTo(q[0],q[1]+z)}
  c.stroke();c.restore()}

function landPlane(c,Pl,K,lp,ghostMode){const S=K.slab;const n=S<4?2:Math.max(3,Math.min(16,Math.round(S/2.6)));
  // 侧壁：逐层上移叠印，形成一层一层的地层
  if(!ghostMode){for(let k=0;k<n;k++){const t=k/n,y=-S*t;c.save();c.translate(0,y);
      c.fillStyle=mix(Pl.side0,Pl.side1,Math.pow(t,.8));c.fill(lp,'evenodd');
      if(k%2===1&&S>10){c.strokeStyle=Pl.band;c.globalAlpha=.35+.5*t;c.lineWidth=.7;c.stroke(lp)}c.restore()}}
  // 顶面
  c.save();c.translate(0,-S);const g=c.createLinearGradient(0,K.H*.12,0,K.H*.95);g.addColorStop(0,Pl.landFar);g.addColorStop(.55,Pl.land);g.addColorStop(1,Pl.land);
  c.fillStyle=g;c.fill(lp,'evenodd');c.save();c.clip(lp,'evenodd');c.globalAlpha=.55;c.fillStyle=grainPat(c);c.fillRect(-10,-10,K.W+20,K.H+S+20);c.restore();
  c.strokeStyle=Pl.line;c.lineWidth=.6;c.stroke(lp);c.restore()}
function mix(a,b,t){const p=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)];const A=p(a),B=p(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`}

function horizon(c,Pl,K){const far=K.plane(0,K.Dk*6);const y=far[1];const g=c.createLinearGradient(0,Math.max(0,y-40),0,y+K.H*.22);const bg=V.night?'10,10,11':'238,237,232';
  g.addColorStop(0,`rgba(${bg},${K.u})`);g.addColorStop(1,`rgba(${bg},0)`);c.fillStyle=g;c.fillRect(0,0,K.W,y+K.H*.22)}

function labels(c,Pl,K){if(!D().layers.labels||K.s<1.35)return;const n=K.s<2.2?12:K.s<4?26:K.s<12?50:90;c.save();c.textBaseline='middle';
  const boxes=[];V.pins.forEach(p=>{const s=toScreen(p.lat,p.lng);if(s&&s.vis)boxes.push([s.x-24,s.y-30,s.x+24,s.y+26])});let k=0,shown=0;
  for(const ct of G.cities){if(k>=n*3||shown>=n)break;k++;const q=P2(K,ct.lat,ct.lng);if(K.u<.5&&q[2]<.25)continue;if(q[3])continue;
    const lifted=K.u>0?-K.slab*(K.u):0;const x=q[0],y=q[1]+lifted;if(x<8||y<K.H*.16||x>K.W-30||y>K.H-110)continue;
    const big=K.u>=1&&K.s>8&&shown<4;const zh=ct.zh,en=ct.en.toUpperCase();c.font=`500 ${big?10:9}px ui-monospace,SFMono-Regular,Menlo,monospace`;const tw=Math.max(c.measureText(zh).width*1.1,big?c.measureText(en).width*.8:0);
    const bb=[x-3,y-16,x+tw+12,y+6];if(boxes.some(b=>!(bb[2]<b[0]||bb[0]>b[2]||bb[3]<b[1]||bb[1]>b[3])))continue;boxes.push(bb);shown++;
    const ink=K.u>=.6?(V.night?'10,10,11':'238,237,232'):Pl.dot;const onLand=landG(ct.lat,ct.lng);const col=onLand&&K.u>=.6?ink:Pl.dot;
    c.strokeStyle=`rgba(${col},.7)`;c.lineWidth=.6;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-9);c.lineTo(x+4,y-13);c.stroke();
    c.fillStyle=`rgba(${col},.9)`;c.fillRect(x-1.5,y-1.5,3,3);c.fillText(zh,x+6,y-13);if(big){c.font='500 7px ui-monospace,Menlo,monospace';c.fillStyle=`rgba(${col},.6)`;c.fillText(en,x+6,y-3.5)}}
  c.restore()}

function arcs(c,Pl,K,now){const me=D().me;if(!me||!D().layers.arcs)return;const a0=xyz(me.lat,me.lng);c.save();
  V.pins.filter(p=>p.k==='char').forEach((p,pi)=>{const a1=xyz(p.lat,p.lng);const om=Math.acos(clamp(a0[0]*a1[0]+a0[1]*a1[1]+a0[2]*a1[2],-1,1));if(om<.002)return;const so=Math.sin(om),N=Math.max(24,Math.round(om*60));
    const pts=[];for(let i=0;i<=N;i++){const t=i/N,k1=Math.sin((1-t)*om)/so,k2=Math.sin(t*om)/so;const q=[a0[0]*k1+a1[0]*k2,a0[1]*k1+a1[1]*k2,a0[2]*k1+a1[2]*k2];
      const la=Math.asin(clamp(q[2],-1,1))*R2D,lo=Math.atan2(q[1],q[0])*R2D;const h=Math.sin(Math.PI*t);let s;
      if(K.u<=0){const g=gProj(q.map(v=>v*(1+h*Math.min(.3,om*.15))),K.B,K.R,K.cx,K.cyG);if(g[2]<0&&Math.hypot(g[0]-K.cx,g[1]-K.cyG)<K.R){pts.push(null);continue}s=[g[0],g[1]]}
      else{let lo2=lo;if(pts.length&&pts[pts.length-1]&&pts[pts.length-1].lo!=null){while(lo2-pts[pts.length-1].lo>180)lo2-=360;while(lo2-pts[pts.length-1].lo<-180)lo2+=360}
        const q2=P2(K,la,lo2,K.u>=1?Math.round((V.clng-lo2)/360)*360:null);if(q2[3]){pts.push(null);continue}s=[q2[0],q2[1]-K.slab*K.u-h*Math.min(140,K.H*.16*Math.min(1,om*2))];s.lo=lo2}
      pts.push(s)}
    c.strokeStyle=`rgba(${Pl.arc},.55)`;c.lineWidth=.9;c.setLineDash([3,4]);c.lineDashOffset=-((now||0)/60%7);c.beginPath();let pen=false;
    pts.forEach(s=>{if(!s){pen=false;return}pen?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]);pen=true});c.stroke();c.setLineDash([]);
    const ti=Math.floor((((now||0)/2600+pi*.37)%1)*N),hd=pts[ti];if(hd){c.fillStyle=`rgba(${Pl.arc},.95)`;c.beginPath();c.arc(hd[0],hd[1],2.2,0,7);c.fill()}});
  c.restore()}

/* ---------- 屏幕 ↔ 地理 ---------- */
function toScreen(lat,lng){const K=V.K||cam();const q=P2(K,lat,lng);if(q[3])return null;let y=q[1];
  if(K.u>0)y-=K.slab*K.u*(landG(lat,lng)?1:.15);const vis=K.u>=.5?1:(q[2]>0?1:0);return {x:q[0],y,vis,z:q[2]}}
function fromScreen(sx,sy){const K=V.K||cam();
  if(K.u>=.5){const g=K.ground(sx,sy+K.slab);if(!g)return null;return {lat:clamp(V.clat+g[1]/K.ky,-85,85),lng:V.clng+g[0]/K.kx}}
  const R=K.R,x=(sx-K.cx)/R,y=-(sy-K.cyG)/R,r2=x*x+y*y;if(r2>1)return null;const z=Math.sqrt(1-r2),B=K.B;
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
function hud(){const h=box.querySelector('.mp-hud');if(!h)return;const K=V.K||cam();const kp=K.kp;const d=niceStep(kp*72),w=d/kp;
  const n=G.ready?nearestCity(V.clat,V.clng):null;const st=K.u<=0?'GLOBE':K.u<1?'UNFOLD':'STRATA';
  h.querySelector('[data-st]').textContent=st;h.querySelector('[data-co]').textContent=`${Math.abs(V.clat).toFixed(1)}°${V.clat>=0?'N':'S'} / ${Math.abs(((V.clng+540)%360)-180).toFixed(1)}°${V.clng>=0?'E':'W'}`;
  h.querySelector('[data-lc]').textContent=n&&n.d<(K.s<2?2500:600)?n.c.zh:(K.s<2?'全境':'旷野');
  h.querySelector('[data-zm]').textContent=K.u>=1?`TILT ${Math.round(tiltOf(K.s))}° · ×${K.s.toFixed(K.s<10?1:0)}`:`ORTHO · ×${K.s.toFixed(1)}`;
  const sb=h.querySelector('.sb');sb.style.width=w.toFixed(1)+'px';sb.querySelector('b').textContent=fmtKm(d).replace('.0 ',' ');
  const t=box.querySelector('[data-mode]');if(t)t.textContent=K.u>=.5?'球':'展开'}

/* ---------- 界面 ---------- */
const IC={back:'<path d="M15 5l-7 7 7 7"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',layers:'<path d="M12 4 3 9l9 5 9-5-9-5z"/><path d="m3 14 9 5 9-5"/>',
  loc:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chat:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>',
  card:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9.5" cy="11" r="2"/><path d="M6.8 16c.6-1.5 1.6-2.2 2.7-2.2s2.1.7 2.7 2.2M14.5 10h3M14.5 13h3"/>'};
const ic=k=>`<svg class="mp-i" viewBox="0 0 24 24">${IC[k]}</svg>`;
function shell(){box.innerHTML=`<div class="mp-app">
  <canvas class="mp-cv" aria-label="数码格点地图，拖动旋转，双指缩放，双击聚焦"></canvas><div class="mp-pins"></div>
  <div class="mp-top"><button type="button" class="mp-b glass" data-back aria-label="返回">${ic('back')}</button>
    <div class="mp-ttl"><b>地图</b><small>TERRA · CLAUSA · NE 1:50M</small></div>
    <div class="r"><button type="button" class="mp-b glass" data-search aria-label="搜索地点">${ic('search')}</button><button type="button" class="mp-b glass" data-layers aria-label="图层">${ic('layers')}</button></div></div>
  <div class="mp-side"><button type="button" class="mp-b glass" data-me aria-label="我的位置">${ic('loc')}</button><button type="button" class="mp-b glass txt" data-mode aria-label="切换球面/3D">展开</button></div>
  <div class="mp-hud"><div class="c"><small>STATUS</small><b data-st></b></div><div class="c"><small>COORDINATES</small><b data-co></b></div><div class="c"><small>LOCATION</small><b data-lc></b></div><div class="ft"><i data-zm></i><div class="sb"><b></b></div></div></div>
  <div class="mp-load">载入地理数据…</div>
  <div class="mp-card glass" hidden></div><div class="mp-sheet" hidden></div></div>`;
  V.cvs=box.querySelector('.mp-cv');V.ctx=V.cvs.getContext('2d');resize();bind();paintChrome()}
function paintChrome(){const a=box.querySelector('.mp-app');if(a)a.classList.toggle('night',isNight())}
function render(){appEl.classList.add('mp-on');appEl.dataset.axrv='map';if(!box.querySelector('.mp-app')||!V.cvs||!box.contains(V.cvs))shell();
  load().then(()=>{const l=box.querySelector('.mp-load');l&&l.remove();applyPending();refreshPins();if(!D().me&&!V.asked&&!V.pending){V.asked=true;setTimeout(()=>{if(box.querySelector('.mp-sheet'))sheetLocate(true)},500)}wake()})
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
  root.querySelector('[data-me]').onclick=()=>{const m=D().me;if(!m)return sheetLocate();flyTo(m.lat,m.lng,V.s>2?Math.max(V.s,14):Math.max(1.8,V.s))};
  root.querySelector('[data-mode]').onclick=()=>{if(V.s>2)flyTo(V.clat,V.clng,1.15,1300);else flyTo(V.clat,V.clng,3.4,1500)};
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
function pan(dx,dy){const K=V.K||cam();if(K.u>=.5){const kp=K.kp,t=K.t;const kx=K.kx;V.clng-=dx*kp/kx;V.clat=clamp(V.clat+dy*kp/Math.max(.45,Math.cos(t))/111.32,-80,80)}
  else{const R=K.R;V.clng-=dx/R*R2D/Math.max(.2,Math.cos(V.clat*D2R))*.92;V.clat=clamp(V.clat+dy/R*R2D,-80,80)}}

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
