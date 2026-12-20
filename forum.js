/* 论坛 v2 · 黑白灰真实 App 风（小红书 × 微博 × Threads）
   数据沿用 partitionsData.forumPosts：{id,author,time,ts,tag,title,body,likes,liked,collected,comments,mine}
   新增（向后兼容）：authorId（角色发帖）、images[]（压缩后的 dataURL）、comments 统一成 {cid,who,whoId,text,ts,mine,likes,liked,re,to}
   旧的字符串评论在打开详情时就地转成对象，其他旧代码只读 comments.length 不受影响。
   有聊天 API（appData.chatApi）时：角色会按人设发帖、回复你的帖子、回你的评论；没有 API 时一切照常，只是没有角色自动内容。 */
(function(){
'use strict';
if(typeof appData==='undefined'||typeof renderModuleView!=='function')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),titleEl=document.getElementById('modTitle'),slot=document.getElementById('modActionSlot'),back=document.getElementById('modBackBtn');
if(!appEl||!box)return;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){}};
const confirmDo=(t,m,fn)=>{try{openConfirmModal(t,m,fn)}catch(e){if(window.confirm(m))fn()}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const rel=ts=>{const s=(Date.now()-ts)/1000;if(s<60)return '刚刚';if(s<3600)return Math.floor(s/60)+' 分钟前';if(s<86400)return Math.floor(s/3600)+' 小时前';if(s<86400*7)return Math.floor(s/86400)+' 天前';const d=new Date(ts);return `${d.getMonth()+1}月${d.getDate()}日`};

/* ---------- 数据 ---------- */
const posts=()=>Array.isArray(PD().forumPosts)?PD().forumPosts:(PD().forumPosts=[]);
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const charById=id=>chars().find(c=>c.id===id);
const shellD=()=>{try{return window.scShell&&scShell.data?scShell.data():PD().chatShell}catch(e){return PD().chatShell}};
const blocked=id=>{const d=shellD();return !!(d&&Array.isArray(d.blocked)&&d.blocked.includes(id))};
const cName=id=>{try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return short(n)}}catch(e){}return short((charById(id)||{}).name)||'TA'};
const myName=()=>{const d=shellD();return (d&&d.profile&&d.profile.name)||(appData.account&&appData.account.name)||'我'};
const myAv=()=>{const d=shellD();return (d&&d.profile&&d.profile.avatar)||(appData.account||{}).avatar||''};
const isMine=p=>!!p.mine||(!p.authorId&&p.author===((appData.account&&appData.account.name)||'\u0000'));
const pName=p=>p.authorId&&charById(p.authorId)?cName(p.authorId):(p.author||'匿名');
const pTime=p=>p.ts?rel(p.ts):(p.time||'');
const contacts=()=>{const d=shellD();const ids=d&&Array.isArray(d.contacts)?d.contacts:[];const L=chars().filter(c=>!blocked(c.id));const f=L.filter(c=>ids.includes(c.id));return f.length?f:L};
function normC(p){if(!Array.isArray(p.comments))p.comments=[];let ch=false;
  p.comments=p.comments.map((c,k)=>{if(typeof c==='string'){ch=true;return {cid:'c'+k+'_'+hsh(c),who:'路过的旅人',text:c}}if(c&&!c.cid){ch=true;c.cid=uid('c')}return c}).filter(Boolean);
  if(ch)save();return p.comments}
const cCount=p=>(p.comments||[]).length;
const TAGS=['日常','深夜电台','世界动态','树洞','求助','匿名信号'];

/* ---------- 图标（线性） ---------- */
const G={
  heart:'<path d="M12 20s-7.2-4.5-7.2-10.2A4.1 4.1 0 0 1 12 7.3a4.1 4.1 0 0 1 7.2 2.5C19.2 15.5 12 20 12 20z"/>',
  cmt:'<path d="M20 11.6a7.9 7.9 0 0 1-11.5 7L4 19.8l1.2-4.1A7.9 7.9 0 1 1 20 11.6z"/>',
  mark:'<path d="M7 4.5h10v15.2l-5-3.6-5 3.6z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  pen:'<path d="M4.5 19.5l1.2-4.4L16 4.8a2.1 2.1 0 0 1 3 3L8.7 18.2z"/><path d="M14 6.8l3 3"/>',
  user:'<circle cx="12" cy="8.2" r="3.6"/><path d="M5 20c.8-3.9 3.6-6 7-6s6.2 2.1 7 6"/>',
  x:'<path d="M7 7l10 10M17 7L7 17"/>',xc:'<circle cx="12" cy="12" r="9" class="f"/><path d="M9 9l6 6M15 9l-6 6" class="w"/>',
  trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8.5 8"/>',
  spark:'<path d="M12 3.5l1.6 4.6 4.6 1.6-4.6 1.6L12 16l-1.6-4.7L5.8 9.7l4.6-1.6z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  hash:'<path d="M9.5 4L7.5 20M16.5 4l-2 16M4.5 9h15M4 15h15"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  send:'<path d="M5 12l14-7-5 15-3-6z"/><path d="M11 14l8-9"/>',more:'<circle cx="6" cy="12" r="1.3" class="f"/><circle cx="12" cy="12" r="1.3" class="f"/><circle cx="18" cy="12" r="1.3" class="f"/>',
  lock:'<rect x="5.5" y="11" width="13" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',back:'<path d="M15 5l-7 7 7 7"/>'};
const ic=(k,c)=>`<svg class="fm-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${G[k]||''}</svg>`;
const num=n=>{n=+n||0;return n>=10000?(n/10000).toFixed(1).replace(/\.0$/,'')+'万':String(n)};

/* ---------- 头像 ---------- */
function av(o,cls){/* o: {mine, id, name} */
  let src='',nm=o.name||'';if(o.mine){src=myAv();nm=nm||myName()}else if(o.id){const c=charById(o.id);if(c){src=c.avatar||'';nm=nm||cName(o.id)}}
  const t=hsh(nm||'·')%5;
  if(src&&!String(src).startsWith('idb:'))return `<span class="fm-av ${cls||''}" style="background-image:url('${E(src)}')"></span>`;
  const g=/^匿名|^路过/.test(nm)?'?':([...String(nm).trim()][0]||'·');
  return `<span class="fm-av t${t} ${cls||''}"><b>${E(g)}</b></span>`}
const pAv=(p,cls)=>av({mine:isMine(p)&&!/^匿名/.test(p.author||''),id:p.authorId,name:pName(p)},cls);
const cAv=(c,cls)=>av({mine:!!c.mine,id:c.whoId,name:c.whoId?cName(c.whoId):c.who},cls);
const cWho=c=>c.mine?myName():c.whoId&&charById(c.whoId)?cName(c.whoId):(c.who||'路过的旅人');
const badge=p=>p.authorId&&charById(p.authorId)?'<span class="fm-bd">角色</span>':isMine(p)?'<span class="fm-bd me">我</span>':'';

/* ---------- 图片 ---------- */
function grid(imgs,big){imgs=(imgs||[]).filter(Boolean);if(!imgs.length)return '';const n=imgs.length,k=n===1?'one':n===2||n===4?'two':'three';
  return `<div class="fm-grid ${k}${big?' big':''}">${imgs.slice(0,9).map((u,i)=>`<i data-img="${i}" style="background-image:url('${E(u)}')"></i>`).join('')}</div>`}
function shrink(file,max=900,q=.74){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.src=r.result};r.readAsDataURL(file)})}
function viewer(imgs,i){const w=document.createElement('div');w.className='fm-view';w.innerHTML=`<div class="fm-vimg" style="background-image:url('${E(imgs[i])}')"></div>${imgs.length>1?`<p>${i+1} / ${imgs.length}</p>`:''}`;
  appEl.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));let k=i;
  w.onclick=e=>{if(imgs.length>1&&e.clientX>innerWidth*.66&&k<imgs.length-1||imgs.length>1&&e.clientX<innerWidth*.34&&k>0){k+=e.clientX>innerWidth*.5?1:-1;w.querySelector('.fm-vimg').style.backgroundImage=`url('${imgs[k]}')`;w.querySelector('p').textContent=`${k+1} / ${imgs.length}`;return}
    w.classList.remove('on');setTimeout(()=>w.remove(),220)}}

/* ---------- AI ---------- */
const hasAI=()=>{const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)};
async function callAI(messages){const a=appData.chatApi||{};if(!a.apiKey||!a.baseUrl)return '';
  try{const res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:.9})});
    if(!res.ok)return '';const d=await res.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}catch(e){return ''}}
const jsonArr=r=>{const m=String(r||'').match(/\[[\s\S]*\]/);if(!m)return null;try{const a=JSON.parse(m[0]);return Array.isArray(a)?a:null}catch(e){return null}};
const castLine=L=>L.map(c=>`- id=${c.id}｜${short(c.name)}（${c.tag||''}）：${String(c.persona||'').slice(0,160)}${(c.memories||[]).length?'｜记忆：'+c.memories.slice(0,3).join('；'):''}`).join('\n');
const pick=(L,n)=>L.slice().sort(()=>Math.random()-.5).slice(0,n);
const RULE=`这是一个虚构世界里的匿名论坛（像小红书/微博）。用中文，口语、短、真实，像真人发帖和评论，不要用"作为AI"之类的话，不要加 emoji 堆砌，不要 markdown。角色说话必须贴合各自人设。`;
let busy={feed:false,post:{}};
async function genFeed(){if(busy.feed)return;if(!hasAI())return toast('在设置里填写聊天 API 后，角色会来论坛发帖');
  const L=pick(contacts(),3);busy.feed=true;rr();
  const ctx=posts().slice(0,4).map(p=>`「${p.title}」`).join('、');
  const r=await callAI([{role:'system',content:RULE},{role:'user',content:`角色：\n${castLine(L)}\n用户在论坛的名字是「${myName()}」，是这些角色在意的人。最近的帖子：${ctx||'无'}。\n请写 ${Math.max(2,L.length)+1} 篇新帖：每个角色至少一篇（可以隐晦地提到和${myName()}有关的心事，但不要点名），再加 1 篇普通网友的帖。每篇可附 0-2 条其他角色或网友的评论。\n只输出 JSON 数组，每项：{"who":"角色id 或 anon","author":"网友昵称(仅 anon)","tag":"${TAGS.join('/')}之一","title":"不超过20字","body":"30-120字","comments":[{"who":"角色id 或 anon","author":"网友昵称","text":"不超过40字"}]}`}]);
  busy.feed=false;const arr=jsonArr(r);
  if(!arr||!arr.length){toast('角色暂时没有回应，稍后再试');rr();return}
  const now=Date.now();const ok=x=>x&&charById(x)&&!blocked(x);
  arr.slice(0,6).reverse().forEach((x,i)=>{if(!x||!x.title&&!x.body)return;const id=ok(x.who)?x.who:'';
    const cm=(Array.isArray(x.comments)?x.comments:[]).filter(c=>c&&c.text).slice(0,3).map((c,k)=>{const cid=ok(c.who)?c.who:'';return {cid:uid('c'),who:cid?cName(cid):String(c.author||'路过的旅人'),whoId:cid||undefined,text:String(c.text),ts:now-(arr.length-i)*60e3+k*20e3,likes:Math.floor(Math.random()*9)}});
    posts().unshift({id:uid('fp_'),author:id?cName(id):String(x.author||'匿名信号 #'+pad(10+Math.floor(Math.random()*89))),authorId:id||undefined,ts:now-(arr.length-1-i)*90e3,time:'刚刚',tag:TAGS.includes(x.tag)?x.tag:'日常',title:String(x.title||'').slice(0,40),body:String(x.body||''),likes:Math.floor(Math.random()*40)+2,liked:false,comments:cm})});
  save();ST.tab='new';toast('有新帖子');rr()}
/* 角色回复：post 的作者是用户 → 挑 1-2 个角色评论；replyTo 是某条角色评论 → 那个角色回复 */
async function genReplies(p,opt){opt=opt||{};if(!hasAI())return false;const key=p.id;if(busy.post[key])return false;
  let L;if(opt.charId)L=[charById(opt.charId)].filter(Boolean);else L=pick(contacts().filter(c=>c.id!==p.authorId),opt.n||2);
  if(!L.length)return false;busy.post[key]=L.map(c=>cName(c.id));rr();
  const cs=normC(p).slice(-10).map(c=>`${cWho(c)}${c.to?'（回复'+c.to+'）':''}：${c.text}`).join('\n');
  const target=opt.reply?`\n现在 ${cWho(opt.reply)} 刚刚说：「${opt.reply.text}」。${L.map(c=>short(c.name)).join('、')}要直接回复这句话。`:'';
  const r=await callAI([{role:'system',content:RULE},{role:'user',content:`角色：\n${castLine(L)}\n帖子（作者：${pName(p)}${isMine(p)?'，就是这些角色在意的人 '+myName():''}）\n标题：${p.title}\n正文：${p.body}\n已有评论：\n${cs||'无'}${target}\n请让${L.length>1?'每个角色':'这个角色'}各写 1 条评论。只输出 JSON 数组：[{"who":"角色id","text":"不超过60字"}]`}]);
  delete busy.post[key];const arr=jsonArr(r);
  if(arr&&arr.length){const root=opt.reply?(opt.reply.re||opt.reply.cid):null;arr.slice(0,3).forEach((x,i)=>{const c=charById(x&&x.who)||L[i]||L[0];if(!x||!x.text||!c)return;
    const o={cid:uid('c'),who:cName(c.id),whoId:c.id,text:String(x.text).slice(0,200),ts:Date.now()+i,likes:0};if(root){o.re=root;o.to=cWho(opt.reply)}(p.comments=p.comments||[]).push(o)});save()}
  if(posts().includes(p))rr();return !!(arr&&arr.length)}

/* ---------- 状态 / 接管 ---------- */
const ST={v:'home',tab:'rec',topic:'全部',q:'',mode:'',pid:null,reply:null,sheet:null,draft:null,scroll:0};
let SHEET=null;
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function clearMine(){if(String(appEl.dataset.axrv||'').startsWith('fm-'))delete appEl.dataset.axrv;appEl.classList.remove('fm-on','fm-scrolled');closeSheet(true)}
window.openModuleApp=function(id){if(id==='forum'){ST.v='home';ST.q='';ST.mode='';ST.pid=null;ST.reply=null}else clearMine();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='forum'){try{return render()}catch(e){console.error('[forum]',e);clearMine()}}else clearMine();return prevRender.apply(this,arguments)};
const rr=()=>{if(cur()==='forum'&&appEl.classList.contains('open'))render()};
function render(){appEl.classList.add('fm-on');const p=ST.v==='post'&&posts().find(x=>x.id===ST.pid);if(p)return detail(p);ST.v='home';return home()}
back&&back.addEventListener('click',e=>{if(cur()!=='forum')return;
  if(document.querySelector('.fm-view.on')){e.stopImmediatePropagation();e.preventDefault();const v=document.querySelector('.fm-view');v.classList.remove('on');setTimeout(()=>v.remove(),200);return}
  if(SHEET){e.stopImmediatePropagation();e.preventDefault();closeSheet();return}
  if(ST.v==='post'){e.stopImmediatePropagation();e.preventDefault();ST.v='home';ST.reply=null;render();const b=box.querySelector('.fm-body');if(b)b.scrollTop=ST.scroll;return}
  if(ST.mode){e.stopImmediatePropagation();e.preventDefault();ST.mode='';render()}},true);
function page(view,html,after){titleEl.textContent='';slot.innerHTML='';appEl.dataset.axrv='fm-'+view;appEl.classList.remove('fm-scrolled');
  box.innerHTML=`<div class="mod-body fm-body" data-view="${view}">${html}</div>${after||''}`;const b=box.querySelector('.fm-body');
  b.addEventListener('scroll',()=>appEl.classList.toggle('fm-scrolled',b.scrollTop>(view==='home'?38:24)),{passive:true});return b}
function nb(html,cls,label){slot.insertAdjacentHTML('beforeend',`<button type="button" class="fm-nb ${cls||''}" aria-label="${E(label||'')}">${html}</button>`);return slot.lastElementChild}

/* ---------- 首页 ---------- */
const score=p=>(p.likes||0)+cCount(p)*3+(p.ts?Math.max(0,48-(Date.now()-p.ts)/36e5)/4:0);
function feedList(){let L=posts().map((p,i)=>({p,i}));
  if(ST.mode==='col')L=L.filter(x=>x.p.collected);else if(ST.mode==='mine')L=L.filter(x=>isMine(x.p));
  else{if(ST.tab==='rec')L.sort((a,b)=>score(b.p)-score(a.p));
    if(ST.tab==='follow')L=L.filter(x=>x.p.authorId&&charById(x.p.authorId)&&!blocked(x.p.authorId));
    if(ST.tab==='new')L.sort((a,b)=>(b.p.ts||0)-(a.p.ts||0)||a.i-b.i)}
  if(ST.topic!=='全部')L=L.filter(x=>(x.p.tag||'日常')===ST.topic);
  return L.filter(x=>!(x.p.authorId&&blocked(x.p.authorId)))}
const hay=p=>[p.title,p.body,p.tag,pName(p)].join(' ').toLowerCase();
function card(p){const im=Array.isArray(p.images)?p.images:[];
  return `<article class="fm-card" data-p="${E(p.id)}" data-s="${E(hay(p))}">
    <div class="fm-ch">${pAv(p)}<div class="fm-who"><b>${E(pName(p))}</b>${badge(p)}<span>${E(pTime(p))}</span></div><span class="fm-tg">${E(p.tag||'日常')}</span></div>
    ${p.title?`<h3>${E(p.title)}</h3>`:''}${p.body?`<p class="fm-tx">${E(p.body)}</p>`:''}${grid(im)}
    <div class="fm-acts"><button type="button" class="fm-act ${p.liked?'on':''}" data-like aria-label="点赞">${ic('heart')}<span>${num(p.likes)}</span></button><button type="button" class="fm-act" data-cm aria-label="评论">${ic('cmt')}<span>${num(cCount(p))}</span></button><button type="button" class="fm-act ${p.collected?'on':''}" data-col aria-label="收藏">${ic('mark')}</button></div></article>`}
function home(){const L=feedList(),all=posts().length;const usedTags=['全部',...TAGS.filter(t=>posts().some(p=>(p.tag||'日常')===t)||TAGS.indexOf(t)<4)];
  const T=[['rec','推荐'],['follow','关注'],['new','最新']];
  const head=!all&&!ST.mode?`<div class="fm-hd"><h1>论坛</h1></div>`:ST.mode?`<div class="fm-hd"><h1>${ST.mode==='col'?'我的收藏':'我的帖子'}</h1><p>${L.length} 篇</p></div>`:
    `<div class="fm-hd"><h1>论坛</h1></div>
    <label class="fm-sf">${ic('search')}<input type="search" placeholder="搜索帖子、话题或人" value="${E(ST.q)}" enterkeyhint="search" aria-label="搜索"><button type="button" class="fm-sfx" ${ST.q?'':'hidden'} aria-label="清除">${ic('xc')}</button></label>`;
  const bar=ST.mode||!all?'':`<div class="fm-sticky"><div class="fm-seg" style="--n:3;--k:${T.findIndex(t=>t[0]===ST.tab)}"><i></i>${T.map(t=>`<button type="button" class="${t[0]===ST.tab?'on':''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
    <div class="fm-chips">${usedTags.map(t=>`<button type="button" class="${t===ST.topic?'on':''}" data-tp="${E(t)}">${t==='全部'?'全部':'# '+E(t)}</button>`).join('')}</div></div>`;
  const aiRow=ST.mode||!hasAI()?'':`<button type="button" class="fm-ai ${busy.feed?'busy':''}" data-gen>${ic('spark')}<span>${busy.feed?'角色们正在写帖子…':'看看角色们在聊什么'}</span></button>`;
  const empty=!all?`<div class="fm-empty">${ic('cmt','big')}<h4>还没有帖子</h4><p>写下第一篇，或者让角色们先来说点什么</p><div><button type="button" class="fm-pbtn" data-new>发第一篇</button>${hasAI()?'<button type="button" class="fm-pbtn ghost" data-gen>让角色发帖</button>':''}</div></div>`:
    `<div class="fm-empty sm" ${L.length?'hidden':''}><h4>${ST.mode==='col'?'还没有收藏':ST.mode==='mine'?'你还没发过帖子':ST.tab==='follow'?'关注的人还没发帖':'这里还很安静'}</h4><p>${ST.tab==='follow'&&!ST.mode?'聊天里的角色发帖后会出现在这里':'换个话题看看'}</p></div>`;
  const b=page('home',`${head}${bar}${all?aiRow:''}<div class="fm-feed">${L.map(x=>card(x.p)).join('')}</div>${empty}<div class="fm-pad"></div>`,
    `<button type="button" class="fm-fab" data-new aria-label="发帖">${ic('pen')}</button>`);
  titleEl.textContent=ST.mode?(ST.mode==='col'?'我的收藏':'我的帖子'):'论坛';
  if(!ST.mode)nb(ic('user'),'c','我的').onclick=meMenu;
  bindFeed(b);
  const inp=b.querySelector('.fm-sf input'),clr=b.querySelector('.fm-sfx');
  if(inp){const run=()=>{ST.q=inp.value;const k=ST.q.trim().toLowerCase();let n=0;b.querySelectorAll('.fm-card').forEach(a=>{const ok=!k||a.dataset.s.includes(k);a.hidden=!ok;n+=ok});clr.hidden=!ST.q;const em=b.querySelector('.fm-empty.sm');if(em){em.hidden=!!n;if(!n&&k)em.innerHTML=`<h4>没有找到「${E(ST.q.trim())}」</h4><p>换个关键词试试</p>`}};
    inp.oninput=run;clr.onclick=()=>{inp.value='';run();inp.focus()};if(ST.q)run()}
  b.querySelectorAll('[data-tab]').forEach(t=>t.onclick=()=>{if(ST.tab===t.dataset.tab)return;ST.tab=t.dataset.tab;const sc=b.scrollTop;render();box.querySelector('.fm-body').scrollTop=Math.min(sc,box.querySelector('.fm-sticky')?box.querySelector('.fm-sticky').offsetTop:0)});
  b.querySelectorAll('[data-tp]').forEach(t=>t.onclick=()=>{ST.topic=t.dataset.tp;const sc=b.scrollTop,cx=b.querySelector('.fm-chips').scrollLeft;render();const nb2=box.querySelector('.fm-body');nb2.scrollTop=sc;nb2.querySelector('.fm-chips').scrollLeft=cx});
  box.querySelectorAll('[data-new]').forEach(x=>x.onclick=()=>compose());
  box.querySelectorAll('[data-gen]').forEach(x=>x.onclick=()=>genFeed());
}
function bindFeed(root){
  root.querySelectorAll('.fm-card').forEach(a=>{const p=posts().find(x=>x.id===a.dataset.p);if(!p)return;
    a.onclick=e=>{const im=e.target.closest('[data-img]');if(im){e.stopPropagation();return viewer(p.images,+im.dataset.img)}open(p)};
    a.querySelector('[data-like]').onclick=e=>{e.stopPropagation();like(p,e.currentTarget)};
    a.querySelector('[data-cm]').onclick=e=>{e.stopPropagation();open(p,true)};
    a.querySelector('[data-col]').onclick=e=>{e.stopPropagation();collect(p,e.currentTarget)}})}
function like(p,btn){p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));save();btn.classList.toggle('on',p.liked);const s=btn.querySelector('span');if(s)s.textContent=num(p.likes);if(p.liked){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop')}}
function collect(p,btn){p.collected=!p.collected;save();btn.classList.toggle('on',!!p.collected);const s=btn.querySelector('span');if(s)s.textContent=p.collected?'已收藏':'收藏';toast(p.collected?'已收藏':'已取消收藏')}
function open(p,focus){const b=box.querySelector('.fm-body');ST.scroll=b?b.scrollTop:0;ST.v='post';ST.pid=p.id;ST.reply=null;ST.focus=!!focus;render();box.querySelector('.fm-body').scrollTop=0}
function meMenu(){const nm=myName();const nMine=posts().filter(isMine).length,nCol=posts().filter(p=>p.collected).length;
  const s=sheet('me',`<div class="fm-me">${av({mine:true,name:nm},'lg')}<b>${E(nm)}</b><span>${nMine} 篇帖子 · ${nCol} 个收藏</span></div>
    <div class="fm-list"><button type="button" data-m="mine">${ic('pen')}<span>我的帖子</span><em>${nMine}</em></button><button type="button" data-m="col">${ic('mark')}<span>我的收藏</span><em>${nCol}</em></button>${hasAI()?`<button type="button" data-m="gen">${ic('spark')}<span>让角色们发帖</span></button>`:''}</div>`,{title:''});
  s.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{closeSheet();if(x.dataset.m==='gen')return genFeed();ST.mode=x.dataset.m;render()})}

/* ---------- 详情 ---------- */
function detail(p){const cs=normC(p),roots=cs.filter(c=>!c.re||!cs.some(r=>r.cid===c.re));
  const kids=r=>cs.filter(c=>c.re===r.cid).sort((a,b)=>(a.ts||0)-(b.ts||0));
  const cm=(c,sub)=>`<div class="fm-cm ${sub?'sub':''}" data-c="${E(c.cid)}">${cAv(c,sub?'xs':'sm')}<div class="fm-cb"><div class="fm-cn"><b>${E(cWho(c))}</b>${c.whoId&&p.authorId===c.whoId||c.mine&&isMine(p)?'<span class="fm-bd">作者</span>':''}</div>
      <p>${c.to&&sub?`回复 <i>${E(c.to)}</i>：`:''}${E(c.text)}</p><div class="fm-cmeta"><span>${c.ts?rel(c.ts):''}</span><button type="button" data-rp>回复</button>${c.mine?'<button type="button" data-dc>删除</button>':''}</div></div>
      <button type="button" class="fm-clk ${c.liked?'on':''}" data-cl aria-label="赞">${ic('heart')}<span>${c.likes?num(c.likes):''}</span></button></div>`;
  const typing=busy.post[p.id]?`<div class="fm-typing"><span class="fm-dots"><i></i><i></i><i></i></span>${E(busy.post[p.id].join('、'))} 正在回复…</div>`:'';
  const L=contacts().filter(c=>c.id!==p.authorId);
  const b=page('post',`<div class="fm-dh">${pAv(p,'md')}<div class="fm-who"><b>${E(pName(p))}</b>${badge(p)}<span>${E(pTime(p))}</span></div></div>
    ${p.title?`<h1 class="fm-dt">${E(p.title)}</h1>`:''}<div class="fm-dx">${E(p.body||'').replace(/\n/g,'<br>')}</div>${grid(p.images,true)}
    <div class="fm-dm"><span class="fm-tg">${E(p.tag||'日常')}</span></div>
    <div class="fm-dacts"><button type="button" class="fm-act ${p.liked?'on':''}" data-like>${ic('heart')}<span>${num(p.likes)}</span></button><button type="button" class="fm-act" data-cm>${ic('cmt')}<span>${num(cs.length)}</span></button><button type="button" class="fm-act ${p.collected?'on':''}" data-col>${ic('mark')}<span>${p.collected?'已收藏':'收藏'}</span></button></div>
    <div class="fm-cs"><div class="fm-csh"><b>评论</b><span>${cs.length}</span>${hasAI()&&L.length?`<button type="button" class="fm-inv" data-inv>${ic('spark')}邀请角色</button>`:''}</div>
      ${roots.map(r=>cm(r)+kids(r).map(k=>cm(k,true)).join('')).join('')}${typing}${cs.length||typing?'':'<div class="fm-empty sm"><h4>还没有评论</h4><p>说点什么，开个头吧</p></div>'}</div><div class="fm-pad s"></div>`,
    `<div class="fm-bar"><label class="fm-say">${ic('pen')}<input type="text" maxlength="300" placeholder="${ST.reply?'回复 '+E(cWho(ST.reply)):'说点什么…'}" aria-label="写评论"></label><button type="button" class="fm-send" aria-label="发送">${ic('send')}</button></div>`);
  titleEl.textContent=pName(p);
  nb(ic('more'),'c','更多').onclick=()=>postMenu(p);
  const pb=b;pb.querySelector('[data-like]').onclick=e=>like(p,e.currentTarget);pb.querySelector('[data-col]').onclick=e=>collect(p,e.currentTarget);
  pb.querySelectorAll('[data-img]').forEach(x=>x.onclick=()=>viewer(p.images,+x.dataset.img));
  const bar=box.querySelector('.fm-bar'),inp=bar.querySelector('input'),sendB=bar.querySelector('.fm-send');
  const setReply=c=>{ST.reply=c;inp.placeholder=c?'回复 '+cWho(c):'说点什么…';inp.focus()};
  pb.querySelector('[data-cm]').onclick=()=>setReply(null);
  inp.oninput=()=>bar.classList.toggle('has',!!inp.value.trim());
  inp.onkeydown=e=>{if(e.key==='Escape'&&ST.reply){setReply(null);inp.blur()}if(e.key==='Enter'&&!e.isComposing)send()};
  sendB.onpointerdown=e=>e.preventDefault();sendB.onclick=()=>send();
  function send(){const t=inp.value.trim();if(!t)return;const r=ST.reply,o={cid:uid('c'),who:myName(),text:t,ts:Date.now(),mine:true,likes:0};
    if(r){o.re=r.re||r.cid;o.to=cWho(r)}(p.comments=p.comments||[]).push(o);save();ST.reply=null;render();const nb2=box.querySelector('.fm-body');const el=nb2.querySelector(`[data-c="${o.cid}"]`);if(el)nb2.scrollTop=Math.max(0,el.offsetTop-nb2.clientHeight/2);
    /* 角色接话：回复了角色 → 那个角色回；在自己的帖子下评论 → 随机一位角色回 */
    if(hasAI()){if(r&&r.whoId&&charById(r.whoId)&&!blocked(r.whoId))genReplies(p,{charId:r.whoId,reply:o});else if(isMine(p)&&Math.random()<.7)genReplies(p,{n:1,reply:o});else if(p.authorId&&charById(p.authorId)&&!blocked(p.authorId))genReplies(p,{charId:p.authorId,reply:o})}}
  pb.querySelectorAll('.fm-cm').forEach(el=>{const c=cs.find(x=>x.cid===el.dataset.c);if(!c)return;
    el.querySelector('[data-rp]').onclick=()=>setReply(c);
    el.querySelector('[data-cl]').onclick=e=>{c.liked=!c.liked;c.likes=Math.max(0,(c.likes||0)+(c.liked?1:-1));save();const bt=e.currentTarget;bt.classList.toggle('on',c.liked);bt.querySelector('span').textContent=c.likes?num(c.likes):''};
    const d=el.querySelector('[data-dc]');if(d)d.onclick=()=>confirmDo('删除评论','删除这条评论和它下面的回复？',()=>{p.comments=p.comments.filter(x=>x.cid!==c.cid&&x.re!==c.cid);save();render()})});
  const inv=pb.querySelector('[data-inv]');if(inv)inv.onclick=()=>invite(p);
  if(ST.focus){ST.focus=false;setTimeout(()=>inp.focus(),80)}
}
function postMenu(p){const mine=isMine(p);const s=sheet('menu',`<div class="fm-list">
  <button type="button" data-m="col">${ic('mark')}<span>${p.collected?'取消收藏':'收藏'}</span></button>
  ${hasAI()?`<button type="button" data-m="inv">${ic('spark')}<span>邀请角色来评论</span></button>`:''}
  ${mine?`<button type="button" data-m="del" class="red">${ic('trash')}<span>删除帖子</span></button>`:''}</div>`,{title:''});
  s.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{const m=x.dataset.m;closeSheet();
    if(m==='col'){p.collected=!p.collected;save();render();toast(p.collected?'已收藏':'已取消收藏')}
    if(m==='inv')setTimeout(()=>invite(p),260);
    if(m==='del')confirmDo('删除帖子','删除后无法恢复，确定吗？',()=>{const i=posts().indexOf(p);if(i>=0)posts().splice(i,1);save();ST.v='home';render();toast('已删除')})})}
function invite(p){const L=contacts().filter(c=>c.id!==p.authorId);if(!L.length)return toast('还没有可以邀请的角色');
  const s=sheet('inv',`<div class="fm-list">${L.map(c=>`<button type="button" data-id="${E(c.id)}">${av({id:c.id},'sm')}<span>${E(cName(c.id))}<small>${E(c.tag||'')}</small></span></button>`).join('')}</div>`,{title:'邀请谁来评论'});
  s.querySelectorAll('[data-id]').forEach(x=>x.onclick=()=>{closeSheet();genReplies(p,{charId:x.dataset.id}).then(ok=>{if(!ok)toast('角色暂时没有回应')})})}

/* ---------- 底部弹层 ---------- */
function sheet(kind,html,o){closeSheet(true);o=o||{};const w=document.createElement('div');w.className='fm-shw '+kind;
  w.innerHTML=`<div class="fm-shb"></div><div class="fm-sh" role="dialog" aria-modal="true"><span class="fm-grab"></span>${o.head||(o.title?`<div class="fm-sht">${E(o.title)}</div>`:'')}<div class="fm-shc">${html}</div></div>`;
  appEl.appendChild(w);SHEET=w;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));w.querySelector('.fm-shb').onclick=()=>closeSheet();return w.querySelector('.fm-sh')}
function closeSheet(now){const w=SHEET;if(!w)return;SHEET=null;if(now){w.remove();return}w.classList.remove('on');setTimeout(()=>w.remove(),280)}

/* ---------- 发帖 ---------- */
function compose(){const d=ST.draft||(ST.draft={title:'',body:'',tag:ST.topic!=='全部'?ST.topic:'日常',anon:false,images:[]});
  const s=sheet('compose',`<input class="fm-cti" placeholder="标题（选填）" maxlength="40" value="${E(d.title)}" aria-label="标题">
    <textarea class="fm-cta" placeholder="分享此刻的想法…" maxlength="2000" aria-label="正文">${E(d.body)}</textarea>
    <div class="fm-cimgs"></div>
    <div class="fm-ctags">${TAGS.map(t=>`<button type="button" class="${d.tag===t?'on':''}" data-t="${E(t)}"># ${E(t)}</button>`).join('')}</div>
    <div class="fm-crow"><span>${ic('lock')}匿名发布</span><button type="button" class="fm-sw ${d.anon?'on':''}" aria-label="匿名发布" aria-pressed="${d.anon}"><i></i></button></div>
    <p class="fm-cid">将以「<b>${d.anon?'匿名信号':E(myName())}</b>」的身份发布${hasAI()?' · 角色们可能会来评论':''}</p><input type="file" accept="image/*" multiple hidden>`,
    {head:`<div class="fm-chd"><button type="button" class="fm-tb" data-x>取消</button><b>发帖</b><button type="button" class="fm-tb pub" data-pub>发布</button></div>`});
  const ti=s.querySelector('.fm-cti'),ta=s.querySelector('.fm-cta'),fi=s.querySelector('input[type=file]'),ims=s.querySelector('.fm-cimgs'),pub=s.querySelector('[data-pub]');
  const can=()=>pub.disabled=!(d.body.trim()||d.title.trim()||d.images.length);
  const drawIm=()=>{ims.innerHTML=d.images.map((u,i)=>`<i style="background-image:url('${u}')"><button type="button" data-rm="${i}" aria-label="移除">${ic('x')}</button></i>`).join('')+(d.images.length<6?`<button type="button" class="add" aria-label="添加图片">${ic('img')}<span>${d.images.length?d.images.length+'/6':'图片'}</span></button>`:'');
    ims.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{d.images.splice(+b.dataset.rm,1);drawIm();can()});const a=ims.querySelector('.add');if(a)a.onclick=()=>fi.click()};
  drawIm();can();
  ti.oninput=()=>{d.title=ti.value;can()};ta.oninput=()=>{d.body=ta.value;can()};
  fi.onchange=async()=>{const fs=[...fi.files].slice(0,6-d.images.length);fi.value='';for(const f of fs){try{d.images.push(await shrink(f))}catch(e){}}drawIm();can()};
  s.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{d.tag=x.dataset.t;s.querySelectorAll('[data-t]').forEach(y=>y.classList.toggle('on',y===x))});
  const sw=s.querySelector('.fm-sw');sw.onclick=()=>{d.anon=!d.anon;sw.classList.toggle('on',d.anon);sw.setAttribute('aria-pressed',d.anon);s.querySelector('.fm-cid b').textContent=d.anon?'匿名信号':myName()};
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  pub.onclick=()=>{const t=d.title.trim(),bd=d.body.trim();if(!t&&!bd&&!d.images.length)return;
    const p={id:uid('fp_'),author:d.anon?'匿名信号 #'+pad(Math.floor(Math.random()*90)+10):myName(),time:'刚刚',ts:Date.now(),tag:d.tag,title:t,body:bd,likes:0,liked:false,comments:[],mine:true};
    if(d.images.length)p.images=d.images.slice();posts().unshift(p);save();ST.draft=null;closeSheet();ST.mode='';ST.tab='new';ST.topic='全部';ST.q='';render();toast('已发布');
    if(hasAI())setTimeout(()=>genReplies(p,{n:Math.random()<.5?1:2}),1200)};
  setTimeout(()=>(d.body?ta:ti).focus(),320)}

new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('fm-on'))clearMine()}).observe(appEl,{attributes:true,attributeFilter:['class']});
window.scForum={state:ST,render:rr,genFeed,genReplies,compose:()=>compose()};
/* 已经停在论坛：立即换新版 */
try{if(appEl.classList.contains('open')&&cur()==='forum')render()}catch(e){}
})();
