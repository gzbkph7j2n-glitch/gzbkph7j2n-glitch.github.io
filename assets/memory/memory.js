/* 记忆 · HIPPOCAMPUS（第三页 07）
   第一层：岛上那口分层台阶的小水塘近景，一只 X 光半透明的海螺平躺在塘底；水草摇、芦苇、气泡、焦散。这里切换角色、看线上/线下层数与条数。
   第二层：轻点海螺 → 浮上来放大成 X 光解剖图（素材 assets/memory/shell_*.webp，来自用户照片）。
     螺层 = 一层线上记忆（从螺尖往下）；前水管沟上的刻痕 = 一层线下记忆；被删掉的层是量环外的幽灵虚线环。
     六个注释框：头冠·铭记 / 眼·近期 / 躯干环节·线上 / 卷尾·线下 / 背鳍·关键词 / 腹袋·未总结：
       轻点一次 → 那里显影（镜头，可拖着当放大镜）；再点一次 → 打开列表（可铭记/编辑/删除）。
     长按 → 慢扫描线 + 跳动读数；拖动 → 倾斜视差和一道光泽；轻点某一圈螺层 → 浮出这一层的一行摘要。
     开场扫描逐层显现并计数；层数比上次多 →「巩固」：光沿螺轴爬上去，那一圈亮起来。
   数据只读写已有结构：
     线上消息 appData.partitionsData.chatHistory（charId）；线上记忆层 partitionsData.chatConvo[charId].mem.list（upTo = 已总结到的消息 id）
     线下 appData.offline.sessions（charId / msgs / sum：一次线下的摘要 = 一层）
     铭记 = 角色档案的 memories（记忆碎片）
   localStorage：scMemSeen 上次看到的层数（播放巩固）；memLedger 历史总数（含已删除，只在本应用显示）。 */
(function(){
'use strict';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return window.__memMock||(window.__memMock={partitionsData:{archiveProfiles:[]}})}};
const PD=()=>AD().partitionsData||(AD().partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const pad=n=>String(n).padStart(2,'0');
const fmtD=t=>{if(!t)return '—';const d=new Date(t);return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())}`};
const fmtN=n=>Number(n||0).toLocaleString('en-US');
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const eio=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const chars=()=>PD().archiveProfiles||[];
const activeId=()=>PD().activeCharId||(chars()[0]||{}).id||'';
const userName=()=>{try{return (AD().offline&&AD().offline.set&&AD().offline.set.userName)||'我'}catch(e){return '我'}};

/* ================= 数据 ================= */
const STOP=new Set('我们 你们 他们 她们 它们 自己 一个 一些 一下 一点 没有 什么 这个 那个 这些 那些 因为 所以 但是 然后 已经 还是 就是 可以 一起 时候 知道 觉得 不是 这样 那样 如果 现在 对方 早期 合并 之后 之前 开始 表示 关于 并且 而且 或者 还有 只是 不过 这次 那次 今天 昨天 明天 有些 不会 不要 需要 希望 起来 出来 下来 进行 发现 告诉 决定 两人 二人 彼此 用户 角色 聊天 记忆 总结 提到 说道 问道 回答 觉得 感到 看到 听到 时间 事情 东西 地方 一直 继续 仍然 依然 最后 以及 通过 对于 这里 那里 怎么 为什么 自己的'.split(' '));
function keywords(texts,exclude){
 const cnt=new Map();const ex=new Set(exclude.filter(Boolean));
 const add=w=>{w=w.trim();if(w.length<2||w.length>6||STOP.has(w)||ex.has(w)||/^[\d\s\p{P}a-z]+$/iu.test(w))return;cnt.set(w,(cnt.get(w)||0)+1)};
 let seg=null;try{seg=new Intl.Segmenter('zh',{granularity:'word'})}catch(e){}
 for(const t of texts){const s=String(t||'');
  if(seg){for(const x of seg.segment(s))if(x.isWordLike)add(x.segment)}
  else{const runs=s.match(/[\u4e00-\u9fa5]{2,}/g)||[];runs.forEach(r=>{for(let i=0;i<r.length-1;i++)add(r.slice(i,i+2))})}}
 return [...cnt.entries()].filter(e=>e[1]>1||cnt.size<12).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length).slice(0,10)}
function collect(id){
 const pd=PD(),c=chars().find(x=>x.id===id)||null;
 if(!c)return {c:null,id:'',name:'',on:[],onMsgs:0,off:[],offAll:[],offMsgs:0,pins:[],pendOn:[],pendOff:0,latest:null,kw:[]};
 const msgs=(pd.chatHistory||[]).filter(m=>m&&(m.charId===id||(!m.charId&&id===activeId())));
 const cv=(pd.chatConvo||{})[id],mem=cv&&cv.mem&&Array.isArray(cv.mem.list)?cv.mem.list:[];
 const M=msgs.filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');
 const k=cv&&cv.mem&&cv.mem.upTo?M.findIndex(m=>m.id===cv.mem.upTo):-1;
 const ss=((AD().offline||{}).sessions||[]).filter(s=>s&&s.charId===id);
 const off=ss.filter(s=>s.sum&&String(s.sum).trim());
 const pins=(Array.isArray(c.memories)?c.memories:[]).map((m,i)=>({i,text:typeof m==='string'?m:(m&&(m.text||m.t))||''})).filter(x=>x.text);
 const tOff=s=>{const v=Date.parse(String(s.start||'').replace(' ','T'));return isNaN(v)?(+s.id||0):v};
 let latest=null;mem.forEach((x,i)=>{if(!latest||(x.t||0)>=latest.t)latest={src:'on',t:x.t||0,text:x.text,count:x.count||0,n:i+1,ref:x}});
 off.forEach((s,i)=>{const t=tOff(s);if(!latest||t>latest.t)latest={src:'off',t,text:s.sum,count:(s.msgs||[]).length,n:i+1,ref:s}});
 const kw=keywords([...mem.map(x=>x.text),...off.map(s=>s.sum),...pins.map(p=>p.text)],[c.name,c.nickname,userName(),'对方']);
 return {c,id,name:c.name||'对方',on:mem,onMsgs:msgs.length,onIds:msgs.map(m=>m.id),off,offAll:ss,offMsgs:ss.reduce((n,s)=>n+((s.msgs||[]).length),0),pins,
  pendOn:M.slice(k+1),pendOff:ss.filter(s=>!(s.sum&&String(s.sum).trim())).reduce((n,s)=>n+((s.msgs||[]).length),0),latest,kw,tOff}}
const SEEN='scMemSeen';
const seenGet=id=>{try{return (JSON.parse(localStorage.getItem(SEEN)||'{}')[id])||null}catch(e){return null}};
const seenSet=(id,v)=>{try{const o=JSON.parse(localStorage.getItem(SEEN)||'{}');o[id]=v;localStorage.setItem(SEEN,JSON.stringify(o))}catch(e){}};

/* ================= 账本：历史总数（含已删除），只在记忆应用里显示 =================
   localStorage memLedger = {since, c:{[charId]:{m:[线上消息 id], s:{线下场次 id: 见过的最多条数}, L:[见过的记忆层 key]}}}
   打开应用时把当前看到的并进去；已删除的 = 见过但现在没有了。 */
const LEDGER='memLedger';
function ledgerLoad(){try{const o=JSON.parse(localStorage.getItem(LEDGER)||'null');if(o&&o.c)return o}catch(e){}return {since:Date.now(),c:{}}}
function ledgerSync(D){const led=ledgerLoad(),now={msgs:D.onMsgs+D.offMsgs,layers:D.on.length+D.off.length};
 if(!D.c)return {...now,msgsHist:now.msgs,layersHist:now.layers,since:led.since};
 const r=led.c[D.id]||(led.c[D.id]={m:[],s:{},L:[]});
 const m=new Set(r.m);(D.onIds||[]).forEach(id=>{if(id!=null)m.add(String(id))});r.m=[...m];
 D.offAll.forEach(s=>{const k=String(s.id),n=(s.msgs||[]).length;if(!(r.s[k]>=n))r.s[k]=n});
 const L=new Set(r.L);D.on.forEach(x=>L.add('on:'+x.id));D.off.forEach(s=>L.add('off:'+s.id));r.L=[...L];
 try{localStorage.setItem(LEDGER,JSON.stringify(led))}catch(e){}
 const msgsHist=Math.max(now.msgs,m.size+Object.values(r.s).reduce((a,b)=>a+b,0));
 return {...now,msgsHist,layersHist:Math.max(now.layers,L.size),since:led.since}}

/* ================= 海螺（素材 assets/memory/shell_*.webp，572×760，坐标 0..1） ================= */
const SA=572/760;
// 螺层：从螺尖（最早）到体螺层；[u,v,半宽,半高]
const WH=[[.475,.10,.026,.018],[.49,.135,.032,.022],[.465,.172,.038,.027],[.445,.226,.05,.035],[.552,.286,.062,.043],[.405,.336,.076,.052],[.566,.42,.086,.062],[.376,.506,.104,.078]];
// 前水管沟（线下）：一节一道横刻
const CANAL=[[.505,.735],[.503,.762],[.5,.789],[.497,.816],[.494,.843],[.491,.87],[.489,.897],[.487,.924]];
// 巩固的光沿螺轴（内唇）爬上去
const AXIS=[[.49,.95],[.49,.8],[.48,.66],[.47,.55],[.455,.44],[.47,.33],[.475,.22],[.477,.1]];
const RC=[.484,.455]; // 量环中心
// 六个注释：锚点（素材坐标）、标签放哪一侧、标签在海螺高度的哪里
const CO=[
 {k:'pin',o:'object (01)',t:'头冠 · 铭记',a:[.476,.06],side:'l',fy:.0},
 {k:'kw',o:'object (03)',t:'背鳍 · 关键词',a:[.79,.40],side:'r',fy:.04},
 {k:'eye',o:'object (02)',t:'眼 · 近期',a:[.63,.62],side:'r',fy:.22},
 {k:'on',o:'object (04)',t:'躯干环节 · 线上',a:[.37,.47],side:'l',fy:.2},
 {k:'pouch',o:'object (05)',t:'腹袋 · 未总结',a:[.505,.66],side:'l',fy:.79},
 {k:'off',o:'object (06)',t:'卷尾 · 线下',a:[.495,.86],side:'r',fy:.83}];
const shellIm=nt=>window.scPond?scPond.shellImg(nt):null;
const night=()=>{const v=VP();return !!(v&&v.classList.contains('night-mode'))};
const PAL=nt=>nt?{bg:'#0b0b0c',lc:[110,160,158],ink:[185,232,226],ink2:[110,180,176],glow:[60,130,130],cs:.16,fish:[159,184,176],fa:.42}
 :{bg:'#eceee9',lc:[90,130,128],ink:[70,128,130],ink2:[120,170,166],glow:[150,195,190],cs:.22,fish:[52,72,70],fa:.34};
const rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${Math.max(0,Math.min(1,a)).toFixed(3)})`;
const rngF=seed=>{let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647};

/* ================= 主体 ================= */
let root=null,S=null;
window.scOpenMemory=function(){
 const vp=VP();if(!vp)return;if(root)root.remove();
 root=document.createElement('div');root.className='xmem';vp.appendChild(root);
 const ids=chars().map(c=>c.id);let idx=Math.max(0,ids.indexOf(activeId()));
 S={ids,idx,mode:'pond',tr:null,data:null,led:null,cos:null,dev:null,hold:null,intro:null,grow:null,floats:[],sheet:null,raf:0,t0:performance.now(),
  tilt:{x:0,y:0,tx:0,ty:0,ox:0,oy:0},pond:null,terr:null,stat:null,caus:null,fish:[],specks:[],der:{},frame:0};
 root.innerHTML=`<canvas class="xmem-cv"></canvas><svg class="xmem-ov"><path class="ln"/><path class="sq"/><path class="bx"/></svg>
  <div class="xmem-top"><button class="rb bk" aria-label="返回"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="xmem-tags"><span class="tg1">STRATUM CLAUSUM</span><span class="tg2">HIPPOCAMPUS // 07</span></div></div>
  <div class="xmem-hd"><b>记忆</b><i>Hippocampus</i></div>
  <div class="xmem-pond"></div>
  <div class="xmem-cos"></div>
  <div class="xmem-floats"></div>
  <div class="xmem-empty"><b></b><small class="mn"></small></div>
  <div class="xmem-ft"></div>
  <div class="xmem-scrim"></div><div class="xmem-sh"></div>`;
 const $=s=>root.querySelector(s);
 S.cv=$('.xmem-cv');S.g=S.cv.getContext('2d');
 $('.bk').onclick=()=>{if(S.sheet)closeSheet();else if(S.mode==='xray')toPond();else close()};
 $('.xmem-scrim').onclick=()=>closeSheet();
 bindGestures();size();load(true);
 requestAnimationFrame(()=>root&&root.classList.add('on','ready'));
 S.raf=requestAnimationFrame(loop);
 addEventListener('resize',size);addEventListener('deviceorientation',onTiltDev);
};
function close(){if(!root)return;const r=root;root=null;cancelAnimationFrame(S.raf);removeEventListener('resize',size);removeEventListener('deviceorientation',onTiltDev);r.classList.remove('on');setTimeout(()=>{r.remove();window.scDeskRecheck&&window.scDeskRecheck()},380)}
function toast(t){if(!root)return;const e=document.createElement('div');e.className='xmem-toast';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1700)}

/* ---------- 尺寸 ---------- */
function size(){if(!root)return;S.W=root.offsetWidth||390;S.H=root.offsetHeight||844; // 不用 getBoundingClientRect：进场时有 scale(1.03)
 S.dpr=Math.min(devicePixelRatio||1,2);
 S.cv.width=Math.round(S.W*S.dpr);S.cv.height=Math.round(S.H*S.dpr);
 const cs=getComputedStyle(root);S.top=parseFloat(cs.getPropertyValue('--sc-top'))||47;S.bot=parseFloat(cs.getPropertyValue('--sc-bot'))||20;
 // 第二层：海螺居中，两侧留给注释
 const y0=S.top+122,y1=S.H-S.bot-74,av=y1-y0,sh=Math.min(av*.92,S.W*.84/SA),sw=sh*SA;
 S.hero={x:(S.W-sw)/2,y:y0+(av-sh)*.38,w:sw,h:sh};
 // 第一层：水塘近景
 S.pv={cx:S.W/2,cy:S.top+Math.max(250,S.H*.37),S:Math.min(S.W/31,(S.H*.5)/22),yaw:-.35,pitch:.8};
 S.terr=null;S.stat=null;S.caus=null;S.fish=[];S.specks=[];
 if(S.cos&&S.mode==='xray')placeCallouts()}

/* ---------- 载入当前角色 ---------- */
function curId(){return S.ids[S.idx]||''}
function load(first){S.ids=chars().map(c=>c.id);if(S.idx>=S.ids.length)S.idx=Math.max(0,S.ids.length-1);
 S.data=collect(curId());const D=S.data;S.led=ledgerSync(D);const sn=D.c?seenGet(D.id):null;
 S.prev=sn?{on:sn.on,off:sn.off}:{on:D.on.length,off:D.off.length};S.stat=null;
 renderPondUI();if(S.mode==='xray'){renderCallouts();renderFoot()}}
function switchChar(d){const n=S.ids.length;if(n<2)return;S.idx=(S.idx+d+n)%n;const nm=root.querySelector('.xmem-pond');nm.style.opacity=0;
 if(S.pond&&S.pond.p){const p=S.pond.p;for(let k=0;k<3;k++)p.ripple((Math.random()-.5)*8,(Math.random()-.5)*8,.05)}
 setTimeout(()=>{if(!root)return;load();nm.style.opacity=1},200)}

/* ---------- 第一层：水塘 UI ---------- */
function ledLine(){const L=S.led;if(!L||!S.data.c)return '';const del=L.msgsHist>L.msgs;
 return `<small class="mn pn-led">${fmtN(L.msgs)} 条 · 历史 ${fmtN(L.msgsHist)}<em>自 ${fmtD(L.since)} 起计入已删除</em></small>`}
// 线上线下记忆互通（开关存在角色档案 memBridge 上，默认开）
const brOn=D=>!!(D&&D.c&&window.scMemBridge&&window.scMemBridge.isOn(D.id));
function brLine(){const D=S.data;if(!D.c||!window.scMemBridge)return '';const on=brOn(D);
 return `<button class="pn-br${on?' on':''}" type="button" role="switch" aria-checked="${on}" aria-label="线上线下记忆互通"><span class="mn">ONLINE</span><i class="sw"><s></s></i><span class="mn">OFFLINE</span><em>线上线下记忆互通${on?'':' · 已关'}</em></button>`}
function renderPondUI(){const el=root.querySelector('.xmem-pond'),D=S.data;
 const v=(a,b)=>D.c?`<b>${a}</b><u>层</u><span>·</span><b>${fmtN(b)}</b><u>条</u>`:'<b>—</b>';
 const n=S.ids.length;el.innerHTML=`<div class="pn-sel"><button class="pv"${n<2?' disabled':''} aria-label="上一个"><svg viewBox="0 0 12 12"><path d="M8 2L4 6l4 4"/></svg></button><div class="pn-nm">${D.c?E(D.name):'还没有角色'}</div><button class="nx"${n<2?' disabled':''} aria-label="下一个"><svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg></button></div>${n>1?`<div class="pn-dots">${S.ids.slice(0,12).map((_,i)=>`<i class="${i===S.idx?'on':''}"></i>`).join('')}</div>`:''}
  <div class="pn-row"><div><small class="mn">ONLINE · 线上</small><p>${v(D.on.length,D.onMsgs)}</p></div><div><small class="mn">OFFLINE · 线下</small><p>${v(D.off.length,D.offMsgs)}</p></div></div>
  ${brLine()}${ledLine()}<small class="mn pn-hint">${D.c?'轻点海螺 · TAP THE SHELL':'先去档案里创建一个角色'}</small>`;
 const br=el.querySelector('.pn-br');if(br)br.onclick=e=>{e.stopPropagation();const B=window.scMemBridge;if(!B||!D.c)return;B.setOn(D.id,!B.isOn(D.id));renderPondUI();toast(B.isOn(D.id)?'线上线下记忆已互通':'已关闭记忆互通')};
 el.querySelector('.pv').onclick=()=>switchChar(-1);el.querySelector('.nx').onclick=()=>switchChar(1)}

/* ---------- 第二层：注释 ---------- */
function coVals(){const D=S.data,kw=D.kw;return {
 pin:{val:D.pins.length,unit:'条',sub:'PINNED'},
 eye:{d:1,txt:D.latest?fmtD(D.latest.t):'—',sub:D.latest?`${D.latest.src==='on'?'ONLINE':'OFFLINE'} · L.${pad(D.latest.n)}`:'NO LAYER'},
 kw:{txt:kw.length?kw.slice(0,2).map(x=>x[0]).join(' / '):'—',w:1,sub:`KEYWORDS × ${kw.length}`},
 on:{val:D.on.length,unit:'层',sub:`${fmtN(D.onMsgs)} MSG`},
 pouch:{val:D.pendOn.length+D.pendOff,unit:'条',sub:`ON ${fmtN(D.pendOn.length)} · OFF ${fmtN(D.pendOff)}`},
 off:{val:D.off.length,unit:'层',sub:`${fmtN(D.offMsgs)} MSG`}}}
function renderCallouts(){const box=root.querySelector('.xmem-cos'),V=coVals();S.cos=CO.map(c=>({...c,...V[c.k]}));
 box.innerHTML=S.cos.map((c,i)=>`<button class="xmem-co ${c.side}${S.dev&&S.dev.i===i?' dev':''}" data-i="${i}" data-k="${c.k}"><i class="o">${c.o}</i><b>${c.t}</b>${c.txt!=null?`<em class="${c.w?'w':c.d?'d':''}">${E(c.txt)}</em>`:`<em><span class="n">0</span><u>${c.unit}</u></em>`}<small>${E(c.sub)}</small><s class="c1"></s><s class="c2"></s><s class="c3"></s><s class="c4"></s></button>`).join('');
 box.querySelectorAll('.xmem-co').forEach(b=>b.onclick=e=>{e.stopPropagation();coTap(+b.dataset.i)});
 S.cos.forEach((c,i)=>c.el=box.children[i]);placeCallouts();
 const D=S.data,emp=root.querySelector('.xmem-empty');const none=!D.c||(!D.on.length&&!D.off.length&&!D.pins.length);
 emp.classList.toggle('on',none);emp.style.top=(S.hero.y+S.hero.h*.42)+'px';
 emp.querySelector('b').innerHTML=!D.c?'还没有角色':'还没有记忆层';emp.querySelector('small').textContent=!D.c?'NO SUBJECT · 先去档案里创建':'聊得久一点，海螺会长出第一层';
 setCounts(S.intro?0:1)}
function placeCallouts(){const h=S.hero;S.cos.forEach(c=>{const el=c.el;if(!el)return;let y=h.y+h.h*c.fy;y=Math.max(S.top+118,Math.min(S.H-S.bot-128,y));c.ly=y;el.style.top=y+'px';
 if(c.side==='l'){el.style.left='14px';el.style.right='auto'}else{el.style.right='14px';el.style.left='auto'}})}
function setCounts(p){if(!S.cos)return;S.cos.forEach(c=>{if(c.val==null||!c.el)return;const n=c.el.querySelector('.n');if(n)n.textContent=fmtN(Math.round(c.val*ease(p)))})}
function renderFoot(){const D=S.data,f=root.querySelector('.xmem-ft'),L=S.led;
 f.innerHTML=D.c?`<div class="mn">SUBJECT · <b>${E(D.name)}</b><br>LAYERS <b>${L.layers}</b> · 历史 ${L.layersHist}<br>${fmtN(L.msgs)} 条 · 历史 ${fmtN(L.msgsHist)}</div><div class="mn" style="text-align:right">X-RAY / 01<br>${fmtD(Date.now())}<br><span class="dim">自 ${fmtD(L.since)} 起计入已删除</span></div>`:`<div class="mn">SUBJECT · —</div><div class="mn">X-RAY / 01</div>`}

/* ---------- 进入 / 返回 ---------- */
function toXray(){if(S.tr||!S.data)return;S.mode='xray';S.tr={dir:1,t0:performance.now(),dur:RM()?1:950,from:S.pond&&S.pond.p&&S.pond.p.hsBox};root.classList.add('lv2');
 root.querySelector('.xmem-pond').style.opacity=0;root.querySelector('.tg2').textContent='X-RAY // 07';S.dev=null;
 renderCallouts();renderFoot();root.classList.remove('ready');setCounts(0);
 setTimeout(()=>{if(root&&S.tr&&S.tr.dir===1){S.tr=null;if(S.pond)S.pond.p.hideShell=false;startIntro()}},RM()?0:950)}
function toPond(){if(S.tr)return;closeSheet(true);S.dev=null;S.hold=null;S.intro=null;S.grow=null;root.classList.remove('ready','scan');clearFloats();
 S.tr={dir:-1,t0:performance.now(),dur:RM()?1:700,from:S.pond&&S.pond.p&&S.pond.p.hsBox};root.querySelector('.tg2').textContent='HIPPOCAMPUS // 07';
 setTimeout(()=>{if(!root)return;S.tr=null;S.mode='pond';root.classList.remove('lv2');root.querySelector('.xmem-cos').innerHTML='';S.cos=null;root.querySelector('.xmem-ft').innerHTML='';
  root.querySelector('.xmem-empty').classList.remove('on');renderPondUI();root.querySelector('.xmem-pond').style.opacity=1;root.classList.add('ready')},RM()?0:700)}
function startIntro(){const D=S.data;S.grow=null;
 // 巩固：层数比上次多 → 扫完后一道光沿螺轴爬到新的那一层，那一圈亮起来
 const q=[];if(D.c){if(D.on.length>S.prev.on)q.push({part:'on',w:Math.min(D.on.length,WH.length)-1});if(D.off.length>S.prev.off)q.push({part:'off',w:Math.min(D.off.length,CANAL.length)-1})}
 S.pendGrow=q;
 if(RM()){S.intro=null;root.classList.add('ready');setCounts(1);finishGrow(true);return}
 S.intro={t0:performance.now(),dur:2000};root.classList.add('scan');setTimeout(()=>root&&root.classList.add('ready'),650)}
function finishGrow(all){if(all){S.pendGrow=[];S.grow=null}const D=S.data;if(D.c)seenSet(D.id,{on:D.on.length,off:D.off.length});S.prev={on:D.on.length,off:D.off.length}}
function nextGrow(){const q=S.pendGrow||[];if(!q.length){finishGrow();return}S.grow={...q.shift(),t0:performance.now()}}

/* ================= 第一层：水塘近景（自己画，不再挂整座岛） ================= */
function rimR(a,k){const f=window.scPond?scPond.fbm:(()=>.5);return 13*(1+(f(Math.cos(a)*1.3+5,Math.sin(a)*1.3+2,4)-.5)*.42)*(1+k*.07)+k*1.0+(k?(f(Math.cos(a)*2+k*3.1,Math.sin(a)*2+k,3)-.5)*1.6:0)}
const NLV=6,DZ=1.15;
function pondSetup(){if(S.pond||!window.scPond)return S.pond;
 const depth=(u,v)=>{const a=Math.atan2(v,u),r=Math.hypot(u,v)/rimR(a,0);if(r>=1)return 0;return (Math.floor((1-Math.pow(r,1.7))*5.2)+.45)*DZ};
 const yaw=S.pv.yaw,th=Math.atan2(-Math.cos(yaw),-Math.sin(yaw))+.42;
 const p=scPond.make({R:20,N:256,dmax:6.4*DZ,step:DZ,seed:7,shell:15,th,hx:0,hy:0,weeds:6,reeds:5,reedH:6.5,peb:2.6,pebD:.3,refr:1,depth});
 // 海螺放在水塘正中：取水面轮廓在屏幕上的中心，反推到塘底那一层的世界坐标（与缩放、平移无关，只算一次）
 if(p.hp){const q=S.pv;let sx=0,sy=0,sn=0;for(let a=-20;a<=20;a+=.4)for(let b=-20;b<=20;b+=.4)if(p.depthAt(a,b)>0){const s=PV(a,b,0);sx+=s[0];sy+=s[1];sn++}sx/=sn||1;sy/=sn||1; // 水面在屏幕上的形心
  let u=0,v=0,d=p.depthAt(0,0);for(let k=0;k<3;k++){const zc=-d*.9,w=PVinv(sx,sy+zc*Math.sin(q.pitch)*q.S);u=w[0];v=w[1];d=p.depthAt(u,v)||d}
  p.hp.u=u;p.hp.v=v;p.hp.d=d}
 S.pond={p,last:0};return S.pond}
function PV(u,v,z){const q=S.pv,c=Math.cos(q.yaw),s=Math.sin(q.yaw),cx=u*c-v*s,cy=u*s+v*c;return [q.cx+cx*q.S,q.cy+(cy*Math.cos(q.pitch)-z*Math.sin(q.pitch))*q.S]}
function PVinv(x,y){const q=S.pv,cx=(x-q.cx)/q.S,cy=(y-q.cy)/q.S/Math.cos(q.pitch),c=Math.cos(q.yaw),s=Math.sin(q.yaw);return [cx*c+cy*s,-cx*s+cy*c]}
function terraces(nt){const key=nt+'|'+S.W+'|'+S.H;if(S.terr&&S.terr.key===key)return S.terr.c;
 const c=S.terr&&S.terr.c||document.createElement('canvas');c.width=S.cv.width;c.height=S.cv.height;const g=c.getContext('2d');g.setTransform(S.dpr,0,0,S.dpr,0,0);g.clearRect(0,0,S.W,S.H);
 const NA=180,poly=(k,z)=>{g.beginPath();for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,r=rimR(a,k),p=PV(Math.cos(a)*r,Math.sin(a)*r,z);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.closePath()};
 const top=k=>nt?`rgb(${30+k*3},${32+k*3},${31+k*3})`:`rgb(${232+k},${233+k},${228+k})`;
 const q=S.pv,wallG=(y0,y1)=>{const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,nt?'#151616':'#d6d8d3');gr.addColorStop(1,nt?'#1d1f1e':'#e4e5e0');return gr};
 // 外圈：很淡的投影网格（和岛的海面一致）
 g.lineWidth=.5;g.strokeStyle=nt?'#ffffff12':'#23252414';g.beginPath();for(let x=-60;x<=60;x+=6){const a=PV(x,-60,NLV*DZ),b=PV(x,60,NLV*DZ);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}for(let y=-60;y<=60;y+=6){const a=PV(-60,y,NLV*DZ),b=PV(60,y,NLV*DZ);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.stroke();
 g.save();
 poly(NLV,NLV*DZ);g.fillStyle=top(NLV);g.fill();
 for(let k=NLV;k>=1;k--){const z=k*DZ;poly(k-1,z);g.clip();
  const ya=PV(0,-30,z)[1],yb=PV(0,30,z-DZ)[1];g.fillStyle=wallG(ya,yb);g.fillRect(0,0,S.W,S.H);
  // 断面上一道细纹（岛的条纹断面）
  poly(k-1,z-DZ*.5);g.lineWidth=.5;g.strokeStyle=nt?'#ffffff10':'#00000010';g.stroke();
  if(k>1){poly(k-1,z-DZ);g.fillStyle=top(k-1);g.fill()}
  poly(k-1,z);g.lineWidth=.7;g.strokeStyle=nt?'rgba(255,255,255,.16)':'rgba(255,255,255,.9)';g.stroke()}
 g.restore();
 // 台面上零散的点阵青苔（稀，不成团）
 const rnd=rngF(23);g.fillStyle=nt?'#7f9c88':'#6d8a74';for(let i=0;i<70;i++){const k=1+(rnd()*(NLV-1)|0),a=rnd()*Math.PI*2,r=rimR(a,k-1)+(rimR(a,k)-rimR(a,k-1))*(.25+rnd()*.5),p=PV(Math.cos(a)*r,Math.sin(a)*r,k*DZ);if(rnd()<.55)continue;g.globalAlpha=.35+rnd()*.4;g.beginPath();g.arc(p[0],p[1],.7+rnd()*.5,0,7);g.fill()}
 g.globalAlpha=1;
 // 四周淡出到纸色 / 黑
 g.globalCompositeOperation='destination-in';const rg=g.createRadialGradient(q.cx,q.cy,q.S*17,q.cx,q.cy,q.S*25);rg.addColorStop(0,'#000');rg.addColorStop(1,'#0000');g.fillStyle=rg;g.fillRect(0,0,S.W,S.H);g.globalCompositeOperation='source-over';
 S.terr={key,c};return c}
function drawPondScene(g,nt,alpha,zoom,hideShell){const P=pondSetup();if(!P)return;const p=P.p;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=alpha;
 const z=zoom||1,ax=S.pv.cx,ay=S.pv.cy;
 if(z!==1){g.translate(ax*S.dpr,ay*S.dpr);g.scale(z,z);g.translate(-ax*S.dpr,-ay*S.dpr)}
 g.drawImage(terraces(nt),0,0);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 const now=performance.now();scPond.update(p,P.last?Math.min(.05,(now-P.last)/1000):.016);P.last=now;p.hideShell=!!hideShell;
 const Pz=z===1?PV:(u,v,zz)=>{const q=PV(u,v,zz);return [ax+(q[0]-ax)*z,ay+(q[1]-ay)*z]};
 scPond.draw(p,g,{P:Pz,dpr:S.dpr,nt,yaw:S.pv.yaw,pitch:S.pv.pitch,alpha});
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}

/* ================= 第二层：X 光解剖图 ================= */
function heroT(t){const h=S.hero,bob=RM()?0:Math.sin(t*.8)*3,T=S.tilt;return {x:h.x+T.x*9,y:h.y+bob+T.y*7,w:h.w,h:h.h}}
const SP=(T,u,v)=>[T.x+u*T.w,T.y+v*T.h];
/* 静态底：网格 + 十字刻度 + 三道量环和刻度 + 已删除的幽灵环；比屏幕大一圈，倾斜时整张平移 */
function staticBg(nt,ghosts){const key=nt+'|'+ghosts+'|'+S.W+'|'+S.H;if(S.stat&&S.stat.key===key)return S.stat;
 const M=24,W=S.W+M*2,H=S.H+M*2,c=(S.stat&&S.stat.c)||document.createElement('canvas');c.width=Math.round(W*S.dpr);c.height=Math.round(H*S.dpr);const g=c.getContext('2d');
 g.setTransform(S.dpr,0,0,S.dpr,0,0);g.clearRect(0,0,W,H);const Pl=PAL(nt),h=S.hero,k=h.h/1187,cx=M+h.x+RC[0]*h.w,cy=M+h.y+RC[1]*h.h;
 const vg=(x,y)=>Math.max(0,1-Math.hypot(x-cx,y-cy)/(.95*Math.max(S.W,S.H)*1.05));
 const gs=64*k;g.lineWidth=.45;
 for(let x=cx%gs;x<W;x+=gs){const a=vg(x,cy)*.32*70/255;g.strokeStyle=rgba(Pl.lc,a);g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
 for(let y=cy%gs;y<H;y+=gs){const a=vg(cx,y)*.32*70/255;g.strokeStyle=rgba(Pl.lc,a);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.lineWidth=.8;for(let x=cx%gs;x<W;x+=gs)for(let y=cy%gs;y<H;y+=gs){const a=vg(x,y)*.45*170/255;g.strokeStyle=rgba(Pl.lc,a);g.beginPath();g.moveTo(x-5*k*1.6,y);g.lineTo(x+5*k*1.6,y);g.moveTo(x,y-5*k*1.6);g.lineTo(x,y+5*k*1.6);g.stroke()}
 for(const R of [400,500,600]){g.lineWidth=.8;g.strokeStyle=rgba(Pl.lc,.45*120/255*.9);g.beginPath();g.arc(cx,cy,R*k,0,7);g.stroke()}
 for(let ang=0;ang<360;ang+=5){const t=ang*Math.PI/180,R1=600*k,R2=(ang%30?614:640)*k;g.lineWidth=ang%30?.7:.9;g.strokeStyle=rgba(Pl.lc,.45*180/255*.85);g.beginPath();g.moveTo(cx+Math.cos(t)*R1,cy+Math.sin(t)*R1);g.lineTo(cx+Math.cos(t)*R2,cy+Math.sin(t)*R2);g.stroke()}
 // 幽灵环：被删掉的记忆层，量环外一圈一圈很淡的虚线
 const n=Math.min(ghosts,14);g.setLineDash([2,5]);for(let i=0;i<n;i++){g.lineWidth=.6;g.strokeStyle=rgba(Pl.ink2,(nt?.2:.26)*(1-i/18));g.beginPath();g.arc(cx,cy,(660+i*22)*k,0,7);g.stroke()}g.setLineDash([]);
 if(n){g.font='7px ui-monospace,Menlo,monospace';g.fillStyle=rgba(Pl.ink2,nt?.45:.55);g.fillText(`GHOST × ${ghosts}`,cx+Math.cos(-.9)*(660*k)+6,cy+Math.sin(-.9)*(660*k))}
 S.stat={key,c,M};return S.stat}
/* 水光（焦散）：低分辨率实时算，放大时自然变柔；慢慢漂 */
function caustics(g,nt,t,alpha,T){const Pl=PAL(nt),cell=7,cw=Math.ceil(S.W/cell)+6,ch=Math.ceil(S.H/cell)+6;
 if(!S.caus||S.caus.cw!==cw){const c=document.createElement('canvas');c.width=cw;c.height=ch;const r=rngF(11),P=[];for(let k=0;k<5;k++)P.push([.01+r()*.02,.01+r()*.02,r()*6]);S.caus={c,x:c.getContext('2d'),img:null,cw,ch,P,last:-1}}
 const C=S.caus,fr=RM()?0:Math.floor(t*12);
 if(C.last!==fr&&(C.last<0||!RM())){C.last=fr;const im=C.img||(C.img=C.x.createImageData(cw,ch)),d=im.data,kk=1187/S.hero.h*cell,tt=RM()?0:t*.12,cx=(S.hero.x+RC[0]*S.hero.w)/cell+3,cy=(S.hero.y+RC[1]*S.hero.h)/cell+3,mr=.95*Math.max(S.W,S.H)/cell;
  for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const xx=i*kk,yy=j*kk;let s=0;for(const [fx,fy,ph] of C.P){const p=ph+tt;s+=Math.sin(xx*fx+Math.sin(yy*fy*.7+p)*2.2+p)*Math.sin(yy*fy+Math.cos(xx*fx*.6+tt*.7)*2+p*1.3)}
   let v=Math.min(1,Math.pow(Math.abs(s)/5,3)*4);const vg=Math.max(0,1-Math.hypot(i-cx,j-cy)/mr);const o=(i+j*cw)*4;d[o]=Pl.glow[0];d[o+1]=Pl.glow[1];d[o+2]=Pl.glow[2];d[o+3]=v*vg*Pl.cs*255*1.15}
  C.x.putImageData(im,0,0)}
 g.setTransform(S.dpr,0,0,S.dpr,0,0);g.globalAlpha=alpha;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';g.drawImage(C.c,-3*cell-S.tilt.x*4,-3*cell-S.tilt.y*3,cw*cell,ch*cell);g.globalAlpha=1}
/* 漂浮的小颗粒（稀） */
function specks(g,nt,t,dt,alpha){const Pl=PAL(nt);if(!S.specks.length){const r=rngF(5);for(let i=0;i<40;i++)S.specks.push({x:r()*S.W,y:r()*S.H,s:r()<.25?1.6:1.1,a:.25+r()*.5,v:2+r()*5,ph:r()*6,dx:(r()-.5)*2})}
 g.setTransform(S.dpr,0,0,S.dpr,0,0);for(const p of S.specks){if(!RM()){p.y-=p.v*dt;p.x+=Math.sin(t*.3+p.ph)*p.dx*dt;if(p.y<-4){p.y=S.H+4;p.x=Math.random()*S.W}}
  const tw=RM()?.7:.55+.45*Math.sin(t*1.1+p.ph);g.fillStyle=rgba(Pl.ink2,p.a*tw*alpha);g.fillRect(p.x-S.tilt.x*3,p.y-S.tilt.y*2,p.s,p.s)}}
/* 点阵小鱼（俯视），两三条，慢、淡、稀 */
let FPX=null;function fishDots(){if(FPX)return FPX;const c=document.createElement('canvas');c.width=56;c.height=28;const x=c.getContext('2d');x.translate(30,14);x.fillStyle='#000';
 x.beginPath();x.moveTo(21,0);x.bezierCurveTo(21,-4.5,14,-6,6,-5.6);x.bezierCurveTo(-4,-5,-12,-2.4,-17,-1.1);x.lineTo(-17,1.1);x.bezierCurveTo(-12,2.4,-4,5,6,5.6);x.bezierCurveTo(14,6,21,4.5,21,0);x.fill();
 x.beginPath();x.moveTo(-16,-.8);x.bezierCurveTo(-21,-2,-24,-6,-27,-8);x.quadraticCurveTo(-24,0,-27,8);x.bezierCurveTo(-24,6,-21,2,-16,.8);x.fill();
 [[1,-1],[1,1]].forEach(([q,sg])=>{x.beginPath();x.moveTo(8,sg*4.5);x.quadraticCurveTo(4,sg*11,-2,sg*11.5);x.quadraticCurveTo(1,sg*7,1,sg*4.5);x.fill()});
 const d=x.getImageData(0,0,56,28).data;FPX=[];for(let y=2;y<28;y+=4)for(let X=((y/4|0)%2)*2;X<56;X+=4){if(d[(y*56+X)*4+3]>120)FPX.push([(X-30)/2,(y-14)/2])}return FPX}
function fishes(g,nt,t,dt,alpha){const Pl=PAL(nt),F=fishDots();if(!S.fish.length){const r=rngF(9);for(let i=0;i<3;i++)S.fish.push({x:S.W*(.15+.7*r()),y:S.H*(.28+.5*r()),a:r()*6.28,v:7+r()*6,s:1.6+r()*.4,ph:r()*6,turn:0,tn:2+r()*4})}
 g.setTransform(S.dpr,0,0,S.dpr,0,0);
 for(const f of S.fish){if(!RM()){f.tn-=dt;if(f.tn<=0){f.tn=3+Math.random()*5;f.turn=(Math.random()-.5)*.5}
   // 远离屏幕边缘、慢慢转向
   const cx=S.W/2-f.x,cy=S.H*.5-f.y;if(Math.hypot(cx,cy)>Math.min(S.W,S.H)*.55){const da=Math.atan2(cy,cx)-f.a;f.a+=Math.atan2(Math.sin(da),Math.cos(da))*dt*.35}
   f.a+=f.turn*dt;f.x+=Math.cos(f.a)*f.v*dt;f.y+=Math.sin(f.a)*f.v*dt;f.ph+=dt*(3.2+f.v*.12)}
  const ca=Math.cos(f.a),sa=Math.sin(f.a),cell=1.0*f.s,ox=f.x-S.tilt.x*5,oy=f.y-S.tilt.y*4;g.fillStyle=rgba(Pl.fish,Pl.fa*alpha);
  for(const [lx,ly] of F){const q=Math.max(0,Math.min(1,(4-lx)/16)),side=Math.sin(f.ph-lx*.45)*1.3*q*q,X=lx*cell,Y=(ly+side)*cell;g.fillRect(ox+X*ca-Y*sa,oy+X*sa+Y*ca,1.3,1.3)}}}
/* 由海螺素材派生：灰阶版（显影前）、显影版（更浓更青） */
function derived(nt,kind){const key=(nt?'n':'d')+kind;if(S.der[key])return S.der[key];const im=shellIm(nt);if(!im)return null;
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
 if(kind==='grey'){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,c.width,c.height)} // 显影前：只去掉颜色，明暗不动
 else{g.globalCompositeOperation=nt?'lighter':'multiply';g.globalAlpha=nt?.55:.8;g.drawImage(im,0,0);g.globalAlpha=1;g.globalCompositeOperation='color';g.fillStyle=nt?'#62e6d2':'#167c7c';g.fillRect(0,0,c.width,c.height)} // 显影：更浓、更青
 g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);
 return S.der[key]=c}
/* 取景框里的金属：把海螺的明暗压成枪灰/银灰，带拉丝纹和一点浮雕（由透明度的梯度算出受光面） */
function metal(nt){const key=(nt?'n':'d')+'metal';if(S.der[key])return S.der[key];const im=shellIm(nt);if(!im)return null;
 const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);
 let id;try{id=g.getImageData(0,0,w,h)}catch(e){return null}const d=id.data,A=new Float32Array(w*h);for(let i=0;i<w*h;i++)A[i]=d[i*4+3]/255;
 const B=new Float32Array(w*h),B2=new Float32Array(w*h),r=1;for(let y=0;y<h;y++){let a=0;for(let x=-r;x<w;x++){if(x+r<w)a+=A[x+r+y*w];if(x-r-1>=0)a-=A[x-r-1+y*w];if(x>=0)B2[x+y*w]=a/(2*r+1)}}
 for(let x=0;x<w;x++){let a=0;for(let y=-r;y<h;y++){if(y+r<h)a+=B2[x+(y+r)*w];if(y-r-1>=0)a-=B2[x+(y-r-1)*w];if(y>=0)B[x+y*w]=a/(2*r+1)}} // 先糊一下再求梯度，浮雕才顺、不起砂
 const lo=nt?[58,63,69]:[38,43,49],hi=nt?[230,233,237]:[222,226,230],rows=new Float32Array(h);for(let y=0;y<h;y++){const q=Math.sin(y*12.9898)*43758.5453;rows[y]=q-Math.floor(q)}
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=x+y*w,a=A[i];if(a<.01){d[i*4+3]=0;continue}
  const gx=B[i+2]-B[i-2],gy=B[i+2*w]-B[i-2*w],bev=(-gx*.7-gy*.7)*1.6; // 左上受光
  const br=((rows[y]-.5)*.7+(rows[(y*7+((x/48)|0)*13)%h]-.5)*.3)*.07; // 拉丝：很细的横向纹
  const m=B[i]*.35+a*.65;let v=(Math.pow(Math.min(1,m*1.2),nt?.75:.85)*.84+.08)*(.88+.24*(1-(x/w+y/h)*.5))+bev+br;v=v<0?0:v>1?1:v;
  for(let k=0;k<3;k++)d[i*4+k]=lo[k]+(hi[k]-lo[k])*v;d[i*4+3]=Math.min(255,(.35+a*1.3)*255)}
 g.putImageData(id,0,0);return S.der[key]=c}
/* 金属上缓慢移动的一道镜面高光（只在海螺形状里），每帧更新一次，所有取景框共用 */
function metalSheen(nt,t){const mt=metal(nt);if(!mt)return null;const W=mt.width>>1,H=mt.height>>1;let sc=S.msheen;
 if(!sc||sc.c.width!==W){const c=document.createElement('canvas');c.width=W;c.height=H;sc=S.msheen={c,g:c.getContext('2d'),f:-1}}
 if(sc.f===S.frame)return sc.c;sc.f=S.frame;const x=sc.g,ph=RM()?.35:((t*.11)%1.6)-.3+S.tilt.x*.2;
 x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(mt,0,0,W,H);x.globalCompositeOperation='source-in';
 const gr=x.createLinearGradient(W*(ph-.35),H*(ph-.35)*.6,W*(ph+.15),H*(ph+.15)*.6+H*.25);
 gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.38,'rgba(255,255,255,.05)');gr.addColorStop(.5,'rgba(255,255,255,.9)');gr.addColorStop(.62,'rgba(255,255,255,.05)');gr.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=gr;x.fillRect(0,0,W,H);return sc.c}
/* 一个取景框：框内的海螺换成金属（mag 为放大倍数），带软投影和一圈内侧高光线 */
function metalWin(g,nt,T,t,x,y,sz,mag,alpha,reveal){const mt=metal(nt);if(!mt)return;const Pl=PAL(nt),h=sz/2,u=(x-T.x)/T.w,v=(y-T.y)/T.h,W=T.w*mag,H=T.h*mag,ox=x-u*W,oy=y-v*H;
 g.save();g.setTransform(S.dpr,0,0,S.dpr,0,0);g.globalAlpha=alpha;
 g.shadowColor=nt?'rgba(0,0,0,.7)':'rgba(30,36,42,.22)';g.shadowBlur=mag>1?20:9;g.shadowOffsetY=mag>1?6:2.5;g.fillStyle=nt?'#17191b':'#dcdfe1';g.fillRect(x-h,y-h,sz,sz);g.shadowColor='transparent';
 g.beginPath();g.rect(x-h,y-h,sz,sz);g.clip();
 // 框内底色：冷灰，带一层很淡的竖向渐变（像金属托盘）
 const bg=g.createLinearGradient(0,y-h,0,y+h);bg.addColorStop(0,nt?'#1f2225':'#e6e8ea');bg.addColorStop(1,nt?'#121415':'#d2d6d9');g.fillStyle=bg;g.fillRect(x-h,y-h,sz,sz);
 if(mag>1){g.lineWidth=.5;g.strokeStyle=nt?'rgba(255,255,255,.06)':'rgba(40,46,52,.08)';g.beginPath();for(let k=-3;k<=3;k++){g.moveTo(x+k*sz/6,y-h);g.lineTo(x+k*sz/6,y+h);g.moveTo(x-h,y+k*sz/6);g.lineTo(x+h,y+k*sz/6)}g.stroke()}
 if(reveal!=null&&reveal<1){const grey=derived(nt,'grey');if(grey){g.globalAlpha=alpha*.6;g.drawImage(grey,ox,oy,W,H);g.globalAlpha=alpha}g.save();g.beginPath();g.arc(x,y,Math.max(.01,reveal*sz*.85),0,7);g.clip()}
 g.drawImage(mt,ox,oy,W,H);const sh=metalSheen(nt,t);if(sh){g.globalCompositeOperation=nt?'lighter':'screen';g.globalAlpha=alpha*(nt?.55:.75);g.drawImage(sh,ox,oy,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=alpha}
 if(reveal!=null&&reveal<1){g.restore();g.lineWidth=.8;g.strokeStyle=nt?'rgba(220,226,232,.6)':'rgba(70,76,82,.5)';g.beginPath();g.arc(x,y,reveal*sz*.85,0,7);g.stroke()}
 // 内侧一圈细高光（浮起的金属边）
 g.lineWidth=1;g.strokeStyle=nt?'rgba(255,255,255,.14)':'rgba(255,255,255,.75)';g.strokeRect(x-h+1,y-h+1,sz-2,sz-2);
 g.restore()}
/* 海螺 + 倾斜时扫过的一道光泽 */
function drawShell(g,nt,T,t,alpha,clipY){const im=shellIm(nt);if(!im)return;const d=S.dpr;
 g.save();g.setTransform(d,0,0,d,0,0);if(clipY!=null){g.beginPath();g.rect(0,clipY[0],S.W,clipY[1]-clipY[0]);g.clip()}
 g.globalAlpha=alpha;g.drawImage(im,T.x,T.y,T.w,T.h);g.restore();
 // 光泽：海螺形状里一道斜光带，位置跟着倾斜走
 if(clipY==null&&alpha>.5){let sc=S.sheen;const W=Math.round(T.w*d*.5),H=Math.round(T.h*d*.5);if(!sc||sc.c.width!==W){const c=document.createElement('canvas');c.width=W;c.height=H;sc=S.sheen={c,g:c.getContext('2d')}}
  if(S.frame%2===0||RM()){const x=sc.g,ph=(RM()?0:Math.sin(t*.23)*.25)+S.tilt.x*.45-S.tilt.y*.2;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(im,0,0,W,H);x.globalCompositeOperation='source-in';
   const gr=x.createLinearGradient(W*(.1+ph),0,W*(.9+ph),H);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.42,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.95)');gr.addColorStop(.58,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,W,H)}
  g.save();g.setTransform(d,0,0,d,0,0);g.globalCompositeOperation=nt?'lighter':'screen';g.globalAlpha=(nt?.16:.38)*alpha;g.drawImage(sc.c,T.x,T.y,T.w,T.h);g.restore()}}
/* 螺层 = 记忆层：亮着的画一圈细线，没长到的不画；线下是前水管沟上的一道道刻痕 */
function litN(part){const D=S.data,n=part==='on'?D.on.length:D.off.length,max=part==='on'?WH.length:CANAL.length;let k=Math.min(n,max);
 (S.pendGrow||[]).forEach(q=>{if(q.part===part)k=Math.min(k,q.w)});if(S.grow&&S.grow.part===part)k=Math.min(k,S.grow.w);return k}
function bucket(i){const N=S.data.on.length,n=WH.length;if(N<=n)return i<N?[i,i+1]:null;return [Math.floor(i*N/n),Math.floor((i+1)*N/n)]}
function drawWhorls(g,nt,T,t,alpha,scanY){const Pl=PAL(nt),on=litN('on'),off=litN('off');g.setTransform(S.dpr,0,0,S.dpr,0,0);g.font='6.5px ui-monospace,Menlo,monospace';
 WH.forEach((w,i)=>{const [x,y]=SP(T,w[0],w[1]),rx=w[2]*T.w,ry=w[3]*T.h;if(scanY!=null&&y>scanY)return;
  const lit=i<on,fl=S.hold&&Math.abs(S.hold.y-y)<14?1-Math.abs(S.hold.y-y)/14:0;
  if(!lit&&!fl){g.setLineDash([1.5,3]);g.lineWidth=.5;g.strokeStyle=rgba(Pl.ink,.14*alpha);g.beginPath();g.ellipse(x,y,rx*1.12,ry*1.12,-.15,0,7);g.stroke();g.setLineDash([]);return}
  g.lineWidth=.7+fl;g.strokeStyle=rgba(Pl.ink,(.34+fl*.5)*alpha);g.beginPath();g.ellipse(x,y,rx*1.12,ry*1.12,-.15,0,7);g.stroke();
  const lx=x-rx*1.12-3;g.strokeStyle=rgba(Pl.ink,.4*alpha);g.lineWidth=.5;g.beginPath();g.moveTo(lx,y);g.lineTo(lx-6,y);g.stroke();
  g.fillStyle=rgba(Pl.ink,.62*alpha);g.textAlign='right';g.textBaseline='middle';g.fillText(pad(i+1),lx-8,y)});
 CANAL.forEach((c,i)=>{const [x,y]=SP(T,c[0],c[1]);if(scanY!=null&&y>scanY)return;const lit=i<off,hw=.036*T.w;g.lineWidth=lit?.8:.5;g.strokeStyle=rgba(Pl.ink,(lit?.5:.12)*alpha);if(!lit)g.setLineDash([1.5,2.5]);g.beginPath();g.moveTo(x-hw,y);g.lineTo(x+hw,y);g.stroke();g.setLineDash([])});
 g.textAlign='left';
 // 巩固：光点沿螺轴爬上去，到了那一层，那一圈亮起来
 if(S.grow){const gr=S.grow,p=(performance.now()-gr.t0)/1000;
  const tgt=gr.part==='on'?WH[gr.w]:CANAL[gr.w];
  if(p<1.5){const pts=AXIS.map(a=>SP(T,a[0],a[1])),[tx,ty]=SP(T,tgt[0],tgt[1]);let path=[];for(const q of pts){path.push(q);if(q[1]<=ty)break}path.push([tx,ty]);
   const L=[];let tot=0;for(let i=1;i<path.length;i++){const l=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);L.push(l);tot+=l}let s=eio(p/1.5)*tot,px=path[0][0],py=path[0][1];
   g.lineWidth=.8;g.strokeStyle=rgba(Pl.ink,.35*alpha);g.beginPath();g.moveTo(px,py);for(let i=1;i<path.length;i++){if(s<=L[i-1]){const f=s/L[i-1];px=path[i-1][0]+(path[i][0]-path[i-1][0])*f;py=path[i-1][1]+(path[i][1]-path[i-1][1])*f;g.lineTo(px,py);break}s-=L[i-1];px=path[i][0];py=path[i][1];g.lineTo(px,py)}g.stroke();
   const rg=g.createRadialGradient(px,py,0,px,py,9);rg.addColorStop(0,nt?'rgba(220,255,248,.95)':'rgba(255,255,255,.95)');rg.addColorStop(.35,rgba(Pl.ink2,.5));rg.addColorStop(1,rgba(Pl.ink2,0));g.fillStyle=rg;g.beginPath();g.arc(px,py,9,0,7);g.fill()}
  else if(p<2.9){const f=(p-1.5)/1.4,[x,y]=SP(T,tgt[0],tgt[1]),rx=(gr.part==='on'?tgt[2]*T.w*1.12:.05*T.w),ry=(gr.part==='on'?tgt[3]*T.h*1.12:.012*T.h);
   for(const [lw,al] of [[6,.08],[2.4,.22],[1,.9]]){g.lineWidth=lw;g.strokeStyle=rgba(nt?[220,255,248]:Pl.ink,al*(1-f*.6)*alpha);g.beginPath();g.ellipse(x,y,rx*(1+f*.25),ry*(1+f*.25),-.15,0,7);g.stroke()}}
  else{S.grow=null;nextGrow()}}}
/* 镜头：注释框第一次轻点时，那里显影成更浓的青色；可以拖着当放大镜 */
function drawLens(g,nt,T,t){const dv=S.dev;if(!dv)return;const now=performance.now(),p=Math.min(1,(now-dv.t0)/(RM()?1:900)),sz=dv.sz*(.6+.4*ease(Math.min(1,p*1.6)));
 const x=dv.x,y=dv.y,h=sz/2,mag=1.75,u=(x-T.x)/T.w,v=(y-T.y)/T.h;
 metalWin(g,nt,T,t,x,y,sz,mag,1,ease(p));
 g.setTransform(S.dpr,0,0,S.dpr,0,0);g.font='6.5px ui-monospace,Menlo,monospace';g.fillStyle=nt?'rgba(205,210,214,.85)':'rgba(64,70,76,.85)';g.textBaseline='top';g.fillText(`×${mag.toFixed(2)}  ${u.toFixed(3)} / ${v.toFixed(3)}`,x-h,y+h+5)}
/* 小取景框：每个注释框指着的那一处，框内是 1:1 的金属海螺 */
const BOX=22;
function drawFrames(g,nt,T,t){if(!S.cos||!root.classList.contains('ready'))return;S.cos.forEach((c,i)=>{if(S.dev&&S.dev.i===i)return;const [x,y]=SP(T,c.a[0],c.a[1]);metalWin(g,nt,T,t,x,y,BOX,1,1)})}
/* 长按：一条很慢的扫描线，读数一直跳 */
function drawHold(g,nt,T,t){const hd=S.hold;if(!hd)return;const Pl=PAL(nt),e=(performance.now()-hd.t0)/1000,top=T.y-6,bot=T.y+T.h+6;hd.y=top+((e*42)%(bot-top));
 const y=hd.y,v=(y-T.y)/T.h;g.setTransform(S.dpr,0,0,S.dpr,0,0);
 const lg=g.createLinearGradient(0,y-30,0,y);lg.addColorStop(0,rgba(Pl.ink2,0));lg.addColorStop(1,rgba(Pl.ink2,nt?.12:.1));g.fillStyle=lg;g.fillRect(0,y-30,S.W,30);
 g.fillStyle=rgba(Pl.ink,.75);g.fillRect(0,y,S.W,.6);
 let wi=-1;WH.forEach((w,i)=>{if(Math.abs(SP(T,w[0],w[1])[1]-y)<w[3]*T.h)wi=i});
 const D=S.data,b=wi>=0?bucket(wi):null,tick=Math.floor(e*24);
 const txt=`SCAN ${v<0?'0.000':v.toFixed(3)} · ${wi>=0?`WHORL ${pad(wi+1)}${b?` · L.${pad(b[0]+1)}`:' · —'}`:'—'} · ${String((tick*37)%10000).padStart(4,'0')}`;
 g.font='7px ui-monospace,Menlo,monospace';g.textBaseline='bottom';g.textAlign='right';g.fillStyle=rgba(Pl.ink,.85);g.fillText(txt,S.W-14,y-4);g.textAlign='left';
 for(let x=8;x<S.W;x+=7)if(Math.sin(x*12.9+tick)>.6)g.fillRect(x,y-2,1,1)}

/* ---------- SVG：引线 + 角上的小方块 ---------- */
function updateOverlay(T){const svg=root.querySelector('.xmem-ov');if(S.mode!=='xray'||!S.cos||S.tr){svg.style.opacity=0;return}svg.style.opacity=1;
 let ln='',sq='',bx='';const ready=root.classList.contains('ready');
 const box=(x,y,s,full)=>{const h=s/2;bx+=`M${x-h} ${y-h}h${s}v${s}h${-s}Z`;const q=full?4:3;for(const [cx,cy] of [[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]])sq+=`M${cx-q/2} ${cy-q/2}h${q}v${q}h${-q}Z`};
 const rr=root.getBoundingClientRect();
 S.cos.forEach((c,i)=>{let [ax,ay]=SP(T,c.a[0],c.a[1]);const dev=S.dev&&S.dev.i===i;if(dev){ax=S.dev.x;ay=S.dev.y}c.sx=ax;c.sy=ay;
  if(!ready&&!dev)return;const s=dev?S.dev.sz*(.6+.4*ease(Math.min(1,(performance.now()-S.dev.t0)/900*1.6))):BOX;box(ax,ay,s,dev);
  const el=c.el;if(!el)return;const r=el.getBoundingClientRect(),L=r.left-rr.left,R=r.right-rr.left,ly=r.top-rr.top+10;
  const lx=c.side==='l'?R+4:L-4,ex=c.side==='l'?lx+12:lx-12,h=s/2;
  const cx=ax+(c.side==='l'?-h:h)*(Math.abs(ay-ly)<h?1:.0),cy=ay+(Math.abs(ay-ly)<h?0:(ly<ay?-h:h));
  ln+=`M${cx} ${cy}L${ex} ${ly}L${lx} ${ly}`});
 svg.querySelector('.ln').setAttribute('d',ln);svg.querySelector('.sq').setAttribute('d',sq);svg.querySelector('.bx').setAttribute('d',bx)}

/* ---------- 主循环 ---------- */
let last=0;
function loop(now){if(!root)return;S.raf=requestAnimationFrame(loop);if(document.hidden)return;
 const t=(now-S.t0)/1000,dt=last?Math.min(.05,(now-last)/1000):.016;last=now;S.frame++;const g=S.g,nt=night(),Pl=PAL(nt);
 // 倾斜：缓动到目标
 const T0=S.tilt;T0.x+=(T0.tx+T0.ox-T0.x)*Math.min(1,dt*5);T0.y+=(T0.ty+T0.oy-T0.y)*Math.min(1,dt*5);
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S.cv.width,S.cv.height);
 let tp=S.tr?Math.min(1,(now-S.tr.t0)/S.tr.dur):(S.mode==='xray'?1:0);if(S.tr&&S.tr.dir<0)tp=1-tp;const e=eio(tp);
 if(e<1)drawPondScene(g,nt,1-e,1+e*.35,e>0);
 if(e>0){g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;g.fillStyle=Pl.bg;g.fillRect(0,0,S.cv.width,S.cv.height);g.globalAlpha=1;
  const T=heroT(t);caustics(g,nt,t,e,T);
  const D=S.data,gh=S.led?Math.max(0,S.led.layersHist-S.led.layers):0,st=staticBg(nt,gh);g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;g.drawImage(st.c,(-st.M-S.tilt.x*6)*S.dpr,(-st.M-S.tilt.y*5)*S.dpr);g.globalAlpha=1;
  specks(g,nt,t,dt,e);fishes(g,nt,t,dt,e);
  if(S.tr){// 过渡：海螺从水里的位置浮上来、放大、立正
   const f=S.tr.from,ee=eio(Math.min(1,tp*1.15));let R=T;if(f){const fh=Math.max(f[2],f[3])*1.05,fw=fh*SA,fx=f[0]+f[2]/2-fw/2,fy=f[1]+f[3]/2-fh/2;R={x:fx+(T.x-fx)*ee,y:fy+(T.y-fy)*ee,w:fw+(T.w-fw)*ee,h:fh+(T.h-fh)*ee}}
   drawShell(g,nt,R,t,Math.min(1,.4+tp))}
  else if(S.intro){const it=S.intro,p=Math.min(1,(now-it.t0)/it.dur),y=T.y-8+(T.h+16)*ease(p);
   drawShell(g,nt,T,t,.16);drawShell(g,nt,T,t,1,[-100,y]);drawWhorls(g,nt,T,t,1,y);
   g.setTransform(S.dpr,0,0,S.dpr,0,0);const lg=g.createLinearGradient(0,y-34,0,y+2);lg.addColorStop(0,rgba(Pl.ink2,0));lg.addColorStop(1,rgba(Pl.ink2,nt?.14:.12));g.fillStyle=lg;g.fillRect(0,y-34,S.W,36);
   g.fillStyle=rgba(Pl.ink,.7);g.fillRect(0,y,S.W,.6);g.font='7px ui-monospace,Menlo,monospace';g.textBaseline='bottom';g.fillText(`SCAN ${String(Math.round(p*100)).padStart(3,'0')}%`,S.W-60,y-5);
   setCounts(p);if(p>=1){S.intro=null;root.classList.remove('scan');setCounts(1);nextGrow()}}
  else{drawShell(g,nt,T,t,1);drawWhorls(g,nt,T,t,1);drawFrames(g,nt,T,t);drawLens(g,nt,T,t);drawHold(g,nt,T,t)}
  updateOverlay(T);moveFloats(T)}
 else updateOverlay(null)}

/* ---------- 浮出的一行摘要（轻点某一圈螺层） ---------- */
function clearFloats(){S.floats=[];const f=root&&root.querySelector('.xmem-floats');if(f)f.innerHTML=''}
function floatWhorl(i){const D=S.data,b=bucket(i);const box=root.querySelector('.xmem-floats');
 let html;if(!b){html=`<i class="mn">WHORL ${pad(i+1)} · 还没长到</i>`}
 else{const L=D.on.slice(b[0],b[1]),x=L[L.length-1];html=`<i class="mn">WHORL ${pad(i+1)} · L.${pad(b[0]+1)}${b[1]-b[0]>1?'–'+pad(b[1]):''} · ${fmtD(x.t)}</i><span>${E(String(x.text||'').replace(/\s+/g,' ').slice(0,17))}${String(x.text||'').length>17?'…':''}</span>`}
 box.querySelectorAll('.fl').forEach(e=>{if(+e.dataset.w===i)e.remove()});
 const el=document.createElement('div');el.className='fl';el.dataset.w=i;el.innerHTML=html;box.appendChild(el);const f={i,el,t0:performance.now()};S.floats.push(f);
 setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();S.floats=S.floats.filter(x=>x!==f)},600)},3200)}
function moveFloats(T){for(const f of S.floats){const w=WH[f.i],[x,y]=SP(T,w[0],w[1]),up=Math.min(1,(performance.now()-f.t0)/900)*10;const fw=f.el.offsetWidth||180,left=Math.max(12,Math.min(S.W-fw-12,x-fw/2));f.el.style.transform=`translate(${left}px,${y-w[3]*T.h-50-up}px)`}}

/* ---------- 注释框：第一次轻点显影，第二次打开列表 ---------- */
function coTap(i){if(S.intro||S.tr)return;if(S.dev&&S.dev.i===i){openSheet(S.cos[i].k);return}develop(i)}
function develop(i){const c=S.cos[i],T=heroT((performance.now()-S.t0)/1000),[x,y]=SP(T,c.a[0],c.a[1]);
 S.dev={i,x,y,t0:performance.now(),sz:Math.min(96,S.W*.24)};S.cos.forEach((o,j)=>o.el&&o.el.classList.toggle('dev',j===i))}
function undevelop(){S.dev=null;if(S.cos)S.cos.forEach(o=>o.el&&o.el.classList.remove('dev'))}

/* ---------- 手势 ---------- */
function onTiltDev(e){if(!S||S.mode!=='xray'||e.gamma==null)return;S.tilt.ox=Math.max(-1,Math.min(1,e.gamma/30))*.6;S.tilt.oy=Math.max(-1,Math.min(1,((e.beta||45)-45)/30))*.5}
function bindGestures(){const cv=S.cv;let st=null;
 const P=e=>{const r=root.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{if(!root)return;const [x,y]=P(e);st={x,y,t:performance.now(),m:0,lens:false,drag:false,id:e.pointerId};
  if(S.mode==='xray'&&!S.tr&&!S.intro){const dv=S.dev;if(dv&&Math.abs(x-dv.x)<dv.sz/2+6&&Math.abs(y-dv.y)<dv.sz/2+6){st.lens=true;st.lx=dv.x-x;st.ly=dv.y-y}
   else st.timer=setTimeout(()=>{if(st&&st.m<9){S.hold={t0:performance.now(),y:0};root.classList.add('holding')}},450)}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!st)return;const [x,y]=P(e);st.m=Math.max(st.m,Math.hypot(x-st.x,y-st.y));
  if(S.mode!=='xray')return;
  if(st.lens){if(st.m>4){st.drag=true;const T=heroT((performance.now()-S.t0)/1000);S.dev.x=Math.max(T.x,Math.min(T.x+T.w,x+st.lx));S.dev.y=Math.max(T.y,Math.min(T.y+T.h,y+st.ly))}return}
  if(st.m>9&&!S.hold){clearTimeout(st.timer);S.tilt.tx=Math.max(-1,Math.min(1,(x-st.x)/140));S.tilt.ty=Math.max(-1,Math.min(1,(y-st.y)/140))}});
 const up=e=>{if(!st||!root)return;const s=st;st=null;clearTimeout(s.timer);const [x,y]=P(e);const dx=x-s.x,dy=y-s.y;S.tilt.tx=0;S.tilt.ty=0;
  if(S.hold){S.hold=null;root.classList.remove('holding');return}
  if(S.mode==='pond'){if(Math.abs(dx)>46&&Math.abs(dy)<70){switchChar(dx<0?1:-1);return}if(s.m>10||S.tr)return;
   const hb=S.pond&&S.pond.p.hsBox;if(hb&&x>hb[0]-18&&x<hb[0]+hb[2]+18&&y>hb[1]-18&&y<hb[1]+hb[3]+18){if(!S.data.c){toast('还没有角色，先去档案里创建一个');return}toXray();return}
   if(S.pond){const [u,v]=PVinv(x,y);if(S.pond.p.depthAt(u,v)>0)S.pond.p.ripple(u,v,.07)}return}
  if(S.tr||S.intro||S.sheet)return;
  if(s.lens){if(!s.drag)openSheet(S.cos[S.dev.i].k);return}
  if(s.m>9)return;
  // 轻点：螺层 → 浮出摘要；靠近某个锚点 → 显影；别处 → 收起镜头
  const T=heroT((performance.now()-S.t0)/1000);let wi=-1,bd=1e9;WH.forEach((w,i)=>{const [cx,cy]=SP(T,w[0],w[1]),q=Math.hypot((x-cx)/(w[2]*T.w*1.25+6),(y-cy)/(w[3]*T.h*1.25+6));if(q<1&&q<bd){bd=q;wi=i}});
  let ci=-1,cd=34;S.cos.forEach((c,i)=>{const [ax,ay]=SP(T,c.a[0],c.a[1]),d=Math.hypot(x-ax,y-ay);if(d<cd){cd=d;ci=i}});
  if(ci>=0&&cd<22){coTap(ci);return}if(wi>=0){floatWhorl(wi);return}if(ci>=0){coTap(ci);return}undevelop()};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{if(st){clearTimeout(st.timer);st=null}S.hold=null;S.tilt.tx=S.tilt.ty=0;root&&root.classList.remove('holding')});
 // 水塘信息区也能左右滑
 const pn=root.querySelector('.xmem-pond');let ps=null;pn.addEventListener('pointerdown',e=>{ps={x:e.clientX,y:e.clientY}});pn.addEventListener('pointerup',e=>{if(!ps)return;const dx=e.clientX-ps.x,dy=e.clientY-ps.y;ps=null;if(Math.abs(dx)>46&&Math.abs(dy)<60)switchChar(dx<0?1:-1)})}

/* ---------- 注释 → 列表 ---------- */
function openSheet(k){S.sheet={k,edit:null,del:null,kw:null};renderSheet();root.classList.add('shon');requestAnimationFrame(()=>root.querySelector('.xmem-sh').classList.add('on'))}
function closeSheet(inst){const sh=root&&root.querySelector('.xmem-sh');if(!sh||!S.sheet)return;S.sheet=null;sh.classList.remove('on');root.classList.remove('shon')}
const X='<svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
// 事实卡片（scMemRecall，存 partitionsData.memFacts[charId]）
function factsHtml(item,st,none){const R=window.scMemRecall,D=S.data;if(!R||!D.c)return '';const F=R.facts(D.id).slice().sort((a,b)=>(!!b.pin-!!a.pin)||(b.t-a.t)),now=Date.now();
 const head=`<div class="sec fx">事实 · FACTS · ${F.length}<small>总结时自动记下，每次聊天都会带上</small></div>`;
 if(!F.length)return head+none('还没有事实<br>下一次记忆总结时会自动记下生日、约定、喜好等');
 return head+F.map(f=>{const nr=R.near(f,now),id='f:'+f.id;
  return item(id,`${E(f.kind||'事实')}${f.date?' · '+E(f.date.replace(/-/g,'.')):''}`,`${nr?`<i class="br nr">● ${E(nr.lab)}</i>`:''}${f.src==='off'?'OFF':'ON'}`,f.text,
   [['fpin',f.pin?'已置顶':'置顶',f.pin?'on':''],['edit','编辑'],['del',st.del===id?'再点一次删除':'删除',st.del===id?'warn':'']])}).join('')}
function renderSheet(){const sh=root.querySelector('.xmem-sh'),st=S.sheet;if(!st)return;const D=S.data,c=D.c;
 const pinned=t=>c&&Array.isArray(c.memories)&&c.memories.some(m=>(typeof m==='string'?m:m&&m.text)===t);
 const item=(id,meta,meta2,text,acts,muted)=>{const ed=st.edit===id;return `<div class="it" data-id="${E(id)}"><div class="m"><span class="mn">${meta}</span><span class="mn">${meta2||''}</span></div>${ed?`<textarea>${E(text)}</textarea>`:`<p class="${muted?'u':''}">${E(text)}</p>`}
  ${acts.length?`<div class="ac">${ed?'<button data-a="save" class="on">保存 SAVE</button><button data-a="cancel">取消</button>':acts.map(a=>`<button data-a="${a[0]}" class="${a[2]||''}">${a[1]}</button>`).join('')}</div>`:''}</div>`};
 const onActs=x=>[['pin',pinned(x.text)?'已铭记':'铭记 PIN',pinned(x.text)?'on':''],['edit','编辑'],['del',st.del==='on:'+x.id?'再点一次删除':'删除',st.del==='on:'+x.id?'warn':'']];
 const offActs=s=>[['pin',pinned(s.sum)?'已铭记':'铭记 PIN',pinned(s.sum)?'on':''],['edit','编辑'],['del',st.del==='off:'+s.id?'再点一次删除':'删除摘要',st.del==='off:'+s.id?'warn':'']];
 const P=window.scMemBridge&&c?window.scMemBridge.picks(c.id):{on:new Set(),off:new Set()},BR='<i class="br" title="线下也会带上这一条">⇄ 互通</i>',BR2='<i class="br" title="线上聊天也会带上这一条">⇄ 互通</i>';
 const onItem=(x,i)=>item('on:'+x.id,`L.${pad(i+1)} · ${fmtD(x.t)}`,`${x.folded?'<i class="br fd">↳ 章节</i>':''}${P.on.has(String(x.id))?BR:''}${x.count||0} MSG`,x.text,onActs(x));
 const offItem=(s,i)=>item('off:'+s.id,`L.${pad(i+1)} · ${E(String(s.start||'').slice(0,10).replace(/-/g,'.'))}`,`${P.off.has(String(s.id))?BR2:''}${(s.msgs||[]).length} MSG`,s.sum,offActs(s));
 let hd='',body='';const none=t=>`<div class="none">${t}</div>`;
 if(st.k==='pin'){hd=['object (01) · APEX','头冠 · 铭记',`${D.pins.length} PINNED · 与档案「记忆碎片」同步`];
  body=D.pins.length?D.pins.map(p=>item('pin:'+p.i,`N° ${pad(p.i+1)}`,'',p.text,[['edit','编辑'],['del',st.del==='pin:'+p.i?'再点一次移出':'移出铭记',st.del==='pin:'+p.i?'warn':'']])).join(''):none('还没有铭记的记忆<br>在其他记忆上点「铭记」就会放到这里');
  body+=factsHtml(item,st,none)}
 else if(st.k==='eye'){const L=D.latest;hd=['object (02) · APERTURA','眼 · 近期','LATEST LAYER'];
  body=L?(L.src==='on'?onItem(L.ref,L.n-1):offItem(L.ref,L.n-1))+`<div class="sec">${L.src==='on'?'ONLINE · 线上记忆层':'OFFLINE · 线下摘要'}</div>`:none('还没有记忆层')}
 else if(st.k==='on'){hd=['object (04) · ANFRACTUS','躯干环节 · 线上',`${D.on.length} LAYERS · ${fmtN(D.onMsgs)} MSG${P.on.size?` · ⇄ ${P.on.size} 互通线下`:''}`];
  body=D.on.length?D.on.map((x,i)=>[x,i]).reverse().map(([x,i])=>onItem(x,i)).join(''):none('还没有线上记忆层<br>在聊天设置里打开「记忆总结」');
  const CH=((((PD().chatConvo||{})[D.id]||{}).mem||{}).chapters)||[];
  if(CH.length)body+=`<div class="sec">章节摘要 · CHAPTERS · ${CH.length}</div>`+CH.slice().reverse().map(x=>item('ch:'+x.id,`CH · ${fmtD(x.from)}–${fmtD(x.t)}`,`${x.n||0} LAYERS`,x.text,[['edit','编辑'],['del',st.del==='ch:'+x.id?'再点一次删除':'删除',st.del==='ch:'+x.id?'warn':'']])).join('')}
 else if(st.k==='off'){hd=['object (06) · CANALIS','卷尾 · 线下',`${D.off.length} LAYERS · ${D.offAll.length} SESSIONS · ${fmtN(D.offMsgs)} MSG${P.off.size?` · ⇄ ${P.off.size} 互通线上`:''}`];
  body=D.offAll.length?D.offAll.slice().reverse().map(s=>s.sum&&String(s.sum).trim()?offItem(s,D.off.indexOf(s)):item('off:'+s.id,`${E(String(s.start||'').slice(0,10).replace(/-/g,'.'))}`,`${(s.msgs||[]).length} MSG`,'这一次线下还没有摘要',[],true)).join(''):none('还没有线下记录')}
 else if(st.k==='kw'){hd=['object (03) · SPINAE','背鳍 · 关键词',`${D.kw.length} KEYWORDS`];
  const all=[...D.on.map((x,i)=>({x,i,t:'on'})),...D.off.map((s,i)=>({x:s,i,t:'off'}))];const hit=st.kw?all.filter(o=>(o.t==='on'?o.x.text:o.x.sum).includes(st.kw)):[];
  body=D.kw.length?`<div class="chips">${D.kw.map(([w,n])=>`<button data-kw="${E(w)}" class="${st.kw===w?'on':''}">${E(w)}<i>${n}</i></button>`).join('')}</div>`+(st.kw?`<div class="sec">含「${E(st.kw)}」的记忆 · ${hit.length}</div>`+hit.map(o=>o.t==='on'?onItem(o.x,o.i):offItem(o.x,o.i)).join(''):'<div class="sec">轻点关键词，看它出现在哪些记忆里</div>'):none('记忆还太少，提不出关键词')}
 else if(st.k==='pouch'){hd=['object (05) · LABIUM','腹袋 · 未总结',`ON ${fmtN(D.pendOn.length)} · OFF ${fmtN(D.pendOff)} · 等待下一次总结`];
  const recent=D.pendOn.slice(-40).reverse();
  body=(recent.length?`<div class="sec">线上 · 最近 ${recent.length} 条</div>`+recent.map(m=>item('m:'+m.id,m.role==='user'?'ME':E(D.name).toUpperCase(),m.time?E(String(m.time).slice(0,16)):'',String(m.text||m.content||(m.type?'['+m.type+']':'')).slice(0,220),[],m.role==='user')).join(''):'')
   +(D.pendOff?`<div class="sec">线下 · 未摘要 ${fmtN(D.pendOff)} 条</div>`:'')+(!recent.length&&!D.pendOff?none('没有待总结的内容'):'')}
 sh.innerHTML=`<div class="hd"><div><span class="mn">${hd[0]}</span><b>${hd[1]}</b><small class="mn">${hd[2]}</small></div><button class="x" aria-label="关闭">${X}</button></div><div class="ls">${body}</div>`;
 sh.querySelector('.x').onclick=()=>closeSheet();
 sh.querySelectorAll('[data-kw]').forEach(b=>b.onclick=()=>{st.kw=st.kw===b.dataset.kw?null:b.dataset.kw;renderSheet()});
 sh.querySelectorAll('.it [data-a]').forEach(b=>b.onclick=()=>act(b.closest('.it').dataset.id,b.dataset.a,b.closest('.it')))}
function findRef(id){const D=S.data,[t,k]=[id.slice(0,id.indexOf(':')),id.slice(id.indexOf(':')+1)];
 if(t==='on')return {t,x:D.on.find(x=>String(x.id)===k)};if(t==='off')return {t,x:D.offAll.find(s=>String(s.id)===k)};if(t==='pin')return {t,i:+k};if(t==='f')return {t,x:(window.scMemRecall?scMemRecall.facts(D.id):[]).find(f=>f.id===k)};
 if(t==='ch'){const m=(((PD().chatConvo||{})[D.id]||{}).mem)||{};return {t,m,x:(m.chapters||[]).find(x=>String(x.id)===k)}}return {t}}
function act(id,a,el){const st=S.sheet,D=S.data,c=D.c,r=findRef(id);if(!c)return;
 const text=(r.t==='on'||r.t==='f'||r.t==='ch')?r.x&&r.x.text:r.t==='off'?r.x&&r.x.sum:r.t==='pin'?(D.pins.find(p=>p.i===r.i)||{}).text:'';
 if(a==='fpin'){if(r.x){r.x.pin=!r.x.pin;commit(r.x.pin?'已置顶':'已取消置顶')}return}
 if(a==='edit'){st.edit=id;st.del=null;renderSheet();const ta=root.querySelector('.xmem-sh textarea');ta&&ta.focus();return}
 if(a==='cancel'){st.edit=null;renderSheet();return}
 if(a==='save'){const v=(el.querySelector('textarea').value||'').trim();if(!v){toast('内容不能为空');return}
  if((r.t==='on'||r.t==='ch')&&r.x)r.x.text=v;else if(r.t==='f'&&r.x){r.x.text=v;const dm=v.match(/(\d{4})[-.\/年](\d{1,2})[-.\/月](\d{1,2})/);if(dm)r.x.date=`${dm[1]}-${pad(+dm[2])}-${pad(+dm[3])}`}else if(r.t==='off'&&r.x)r.x.sum=v;else if(r.t==='pin'){const m=c.memories[r.i];if(typeof m==='string')c.memories[r.i]=v;else if(m)m.text=v}
  st.edit=null;commit('已保存');return}
 if(a==='pin'){if(!text)return;c.memories=Array.isArray(c.memories)?c.memories:[];const i=c.memories.findIndex(m=>(typeof m==='string'?m:m&&m.text)===text);
  if(i>-1){c.memories.splice(i,1);commit('已移出铭记')}else{c.memories.unshift(text);(c.memAt=c.memAt||{})[text]=Date.now();commit('已铭记')}return}
 if(a==='del'){if(st.del!==id){st.del=id;renderSheet();return}st.del=null;
  if(r.t==='on'){const cv=PD().chatConvo[c.id];cv.mem.list=cv.mem.list.filter(x=>x!==r.x);if(!cv.mem.list.length)cv.mem.upTo=0}
  else if(r.t==='off'&&r.x)r.x.sum='';
  else if(r.t==='f'&&r.x&&window.scMemRecall)scMemRecall.delFact(c.id,r.x.id);
  else if(r.t==='ch'&&r.x){const ids=new Set(r.x.ids||[]);r.m.chapters=r.m.chapters.filter(x=>x!==r.x);(r.m.list||[]).forEach(x=>{if(ids.has(String(x.id)))delete x.folded})}
  else if(r.t==='pin'){const m=c.memories[r.i];c.memories.splice(r.i,1);if(c.memAt&&typeof m==='string'&&!c.memories.includes(m))delete c.memAt[m]}
  commit('已删除');return}}
function commit(msg){save();const k=S.sheet&&S.sheet.k,kw=S.sheet&&S.sheet.kw;S.data=collect(curId());S.led=ledgerSync(S.data);
 // 编辑/删除后不重放巩固动画
 S.prev={on:S.data.on.length,off:S.data.off.length};if(S.data.c)seenSet(S.data.id,S.prev);
 if(S.mode==='xray'){renderCallouts();renderFoot();root.classList.add('ready')}else renderPondUI();if(S.sheet){S.sheet.k=k;S.sheet.kw=kw;renderSheet()}toast(msg)}
window.__xmem={get S(){return S},test(){S.tilt.tx=.7;S.tilt.ty=.25;floatWhorl(5);S.hold={t0:performance.now()-5200,y:0};root.classList.add('holding')},toXray(){toXray()},toPond(){toPond()},develop(i){develop(i)},whorl(i){floatWhorl(i)},
 hold(on){if(on){S.hold={t0:performance.now()-4000,y:0}}else S.hold=null},tilt(x,y){S.tilt.tx=x;S.tilt.ty=y},
 freeze(on){if(on){cancelAnimationFrame(S.raf);S.frozen=1}else{S.frozen=0;S.raf=requestAnimationFrame(loop)}}};
})();
