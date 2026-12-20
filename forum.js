/* 论坛 v3 · iCity「我的日记」式：白底黑字、文字优先的日记时间线、细分隔线、灰色小字元信息
   数据沿用 partitionsData.forumPosts：{id,author,authorId,time,ts,tag,title,body,images,likes,liked,collected,comments,mine}
   新增（向后兼容，旧代码不读）：privacy('public'|'friends'|'private')、location、mood、device、reposts、quote{id,name,text}
   个人主页资料：partitionsData.forumMe = {sign, cover}
   有聊天 API（appData.chatApi）时：角色会按人设写日记、回复你的日记和评论；可邀请指定角色评论；被拉黑的角色不出现。 */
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
const WK=['星期日','星期一','星期二','星期三','星期四','星期五','星期六'],WS=['周日','周一','周二','周三','周四','周五','周六'];
const CN=['一','二','三','四','五','六','七','八','九','十','十一','十二'];
const hm=ts=>{const d=new Date(ts);return pad(d.getHours())+':'+pad(d.getMinutes())};
const rel=ts=>{const s=(Date.now()-ts)/1000;if(s<60)return '刚刚';if(s<3600)return Math.floor(s/60)+' 分钟前';if(s<86400)return Math.floor(s/3600)+' 小时前';const d=new Date(ts);return `${d.getMonth()+1}月${d.getDate()}日`};

/* ---------- 数据 ---------- */
const posts=()=>Array.isArray(PD().forumPosts)?PD().forumPosts:(PD().forumPosts=[]);
const me=()=>PD().forumMe||(PD().forumMe={sign:'',cover:''});
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const charById=id=>chars().find(c=>c.id===id);
const shellD=()=>{try{return window.scShell&&scShell.data?scShell.data():PD().chatShell}catch(e){return PD().chatShell}};
const blocked=id=>{const d=shellD();return !!(d&&Array.isArray(d.blocked)&&d.blocked.includes(id))};
const cName=id=>{try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return short(n)}}catch(e){}return short((charById(id)||{}).name)||'TA'};
const cHandle=id=>{const c=charById(id)||{};let w=c.wxid||'';try{if(!w&&window.scShell&&scShell.wx)w=scShell.wx(id).wxid}catch(e){}return w};
const myName=()=>{const d=shellD();return (d&&d.profile&&d.profile.name)||(appData.account&&appData.account.name)||'我'};
const myAv=()=>{const d=shellD();return (d&&d.profile&&d.profile.avatar)||(appData.account||{}).avatar||''};
const myHandle=()=>{const d=shellD();const p=d&&d.profile||{};return p.wxid||''};
const isMine=p=>!!p.mine||(!p.authorId&&p.author===((appData.account&&appData.account.name)||'\u0000'));
const isAnon=p=>/^匿名/.test(p.author||'');
const isChar=p=>!!(p.authorId&&charById(p.authorId));
const pName=p=>isChar(p)?cName(p.authorId):(p.author||'匿名');
const priv=p=>p.privacy||'public';
const contacts=()=>{const d=shellD();const ids=d&&Array.isArray(d.contacts)?d.contacts:[];const L=chars().filter(c=>!blocked(c.id));const f=L.filter(c=>ids.includes(c.id));return f.length?f:L};
function normC(p){if(!Array.isArray(p.comments))p.comments=[];let ch=false;
  p.comments=p.comments.map((c,k)=>{if(typeof c==='string'){ch=true;return {cid:'c'+k+'_'+hsh(c),who:'路过的旅人',text:c}}if(c&&!c.cid){ch=true;c.cid=uid('c')}return c}).filter(Boolean);
  if(ch)save();return p.comments}
const visC=p=>normC(p).filter(c=>!(c.whoId&&blocked(c.whoId)));
const cCount=p=>(p.comments||[]).filter(c=>!(c&&c.whoId&&blocked(c.whoId))).length;
const TAGS=['日常','深夜电台','世界动态','树洞','求助','匿名信号'];
const MOODS=['平静','开心','想念','疲惫','难过','期待','烦躁','温柔'];
const PRIV=[['public','公开'],['friends','仅好友'],['private','仅自己可见']];

/* ---------- 图标（细线） ---------- */
const G={
  heart:'<path d="M12 19.6s-7-4.4-7-9.9A3.9 3.9 0 0 1 12 7.4a3.9 3.9 0 0 1 7 2.3c0 5.5-7 9.9-7 9.9z"/>',
  cmt:'<path d="M4.5 6.5h15v10h-8.2L7.5 19.5v-3h-3z"/>',
  rp:'<path d="M7 7.5h10.5l-2.5-2.5M17 16.5H6.5L9 19"/><path d="M17.5 7.5v4M6.5 16.5v-4"/>',
  clock:'<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.3l2.8 1.7"/>',
  mark:'<path d="M7 4.5h10v15.2l-5-3.6-5 3.6z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  pen:'<path d="M4.5 19.5l1.2-4.4L16 4.8a2.1 2.1 0 0 1 3 3L8.7 18.2z"/><path d="M14 6.8l3 3"/>',
  globe:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.4 2.3 3.6 5 3.6 8s-1.2 5.7-3.6 8c-2.4-2.3-3.6-5-3.6-8S9.6 6.3 12 4z"/>',
  users:'<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M15.5 6.2a3 3 0 0 1 0 5.6M17.5 14.4c1.6.6 2.7 2.2 3 4.6"/>',
  book:'<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 8h6"/>',
  x:'<path d="M7 7l10 10M17 7L7 17"/>',xc:'<circle cx="12" cy="12" r="9" class="f"/><path d="M9 9l6 6M15 9l-6 6" class="w"/>',
  trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8.5 8"/>',
  spark:'<path d="M12 3.5l1.6 4.6 4.6 1.6-4.6 1.6L12 16l-1.6-4.7L5.8 9.7l4.6-1.6z"/>',
  send:'<path d="M5 12l14-7-5 15-3-6z"/><path d="M11 14l8-9"/>',more:'<circle cx="6" cy="12" r="1.2" class="f"/><circle cx="12" cy="12" r="1.2" class="f"/><circle cx="18" cy="12" r="1.2" class="f"/>',
  lock:'<rect x="6" y="11" width="12" height="8.5" rx="2"/><path d="M8.8 11V8.4a3.2 3.2 0 0 1 6.4 0V11"/>',
  pin:'<path d="M12 20s-5.5-5.4-5.5-9.6a5.5 5.5 0 0 1 11 0C17.5 14.6 12 20 12 20z"/><circle cx="12" cy="10.3" r="1.9"/>',
  smile:'<circle cx="12" cy="12" r="8"/><path d="M9 14.2c.8.9 1.8 1.3 3 1.3s2.2-.4 3-1.3"/><circle cx="9.3" cy="10" r=".9" class="f"/><circle cx="14.7" cy="10" r=".9" class="f"/>',
  eye:'<path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>',
  mask:'<path d="M4 8.5c2.6-1 5.3-1.5 8-1.5s5.4.5 8 1.5c0 5-2.6 8.5-5.2 8.5-1.3 0-1.8-1.6-2.8-1.6S10.5 17 9.2 17C6.6 17 4 13.5 4 8.5z"/><path d="M8 11h2M14 11h2"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',cal:'<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'};
const ic=(k,c)=>`<svg class="fm-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${G[k]||''}</svg>`;
const num=n=>{n=+n||0;return n>=10000?(n/10000).toFixed(1).replace(/\.0$/,'')+'万':String(n)};

/* ---------- 头像 ---------- */
function av(o,cls){let src='',nm=o.name||'';if(o.mine){src=myAv();nm=nm||myName()}else if(o.id){const c=charById(o.id);if(c){src=c.avatar||'';nm=nm||cName(o.id)}}
  const t=hsh(nm||'·')%5;
  if(src&&!String(src).startsWith('idb:'))return `<span class="fm-av ${cls||''}" style="background-image:url('${E(src)}')"></span>`;
  const g=/^匿名|^路过/.test(nm)?'?':([...String(nm).trim()][0]||'·');
  return `<span class="fm-av t${t} ${cls||''}"><b>${E(g)}</b></span>`}
const pAv=(p,cls)=>av({mine:isMine(p)&&!isAnon(p),id:p.authorId,name:pName(p)},cls);
const cAv=(c,cls)=>av({mine:!!c.mine,id:c.whoId,name:c.whoId?cName(c.whoId):c.who},cls);
const cWho=c=>c.mine?myName():c.whoId&&charById(c.whoId)?cName(c.whoId):(c.who||'路过的旅人');
const pHandle=p=>isChar(p)?cHandle(p.authorId):isMine(p)&&!isAnon(p)?myHandle():'';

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
const RULE=`这是一个虚构世界里的日记社区（像 iCity 我的日记：大家把公开的日记发在「世界」里，彼此点赞评论）。用中文，像真人写日记——私人、具体、口语、克制，有当天的细节和情绪，不要用"作为AI"之类的话，不要 emoji 堆砌，不要 markdown。角色说话必须贴合各自人设。`;
let busy={feed:false,post:{}};
async function genFeed(opt){opt=opt||{};if(busy.feed)return;if(!hasAI())return toast('在设置里填写聊天 API 后，角色会来写日记');
  const one=opt.charId&&charById(opt.charId)&&!blocked(opt.charId)?[charById(opt.charId)]:null;
  const L=one||pick(contacts(),3);busy.feed=true;rr();
  const ctx=posts().slice(0,4).map(p=>`「${p.title||String(p.body||'').slice(0,16)}」`).join('、');
  const ask=one?`请让这个角色写 1-2 篇今天的日记（可以隐晦地写到和${myName()}有关的心事，但不要点名）。`:`请写 ${Math.max(2,L.length)+1} 篇今天的日记：每个角色至少一篇（可以隐晦地写到和${myName()}有关的心事，但不要点名），再加 1 篇陌生网友的日记。每篇可附 0-2 条其他角色或网友的评论。`;
  const r=await callAI([{role:'system',content:RULE},{role:'user',content:`角色：\n${castLine(L)}\n用户的名字是「${myName()}」，是这些角色在意的人。世界里最近的日记：${ctx||'无'}。\n${ask}\n只输出 JSON 数组，每项：{"who":"角色id 或 anon","author":"网友昵称(仅 anon)","tag":"${TAGS.join('/')}之一","title":"可为空，不超过16字","body":"40-160字的日记正文","mood":"两个字的心情，可空","location":"写日记的地点，如 家里/公司楼下/地铁上，可空","comments":[{"who":"角色id 或 anon","author":"网友昵称","text":"不超过40字"}]}`}]);
  busy.feed=false;const arr=jsonArr(r);
  if(!arr||!arr.length){toast('角色暂时没有回应，稍后再试');rr();return}
  const now=Date.now();const ok=x=>x&&charById(x)&&!blocked(x);let n=0;
  arr.slice(0,6).reverse().forEach((x,i)=>{if(!x||!x.title&&!x.body)return;let id=ok(x.who)?x.who:'';if(one)id=one[0].id;
    const cm=(Array.isArray(x.comments)?x.comments:[]).filter(c=>c&&c.text).slice(0,3).map((c,k)=>{const cid=ok(c.who)?c.who:'';return {cid:uid('c'),who:cid?cName(cid):String(c.author||'路过的旅人'),whoId:cid||undefined,text:String(c.text),ts:now-(arr.length-i)*60e3+k*20e3,likes:Math.floor(Math.random()*9)}});
    posts().unshift({id:uid('fp_'),author:id?cName(id):String(x.author||'匿名信号 #'+pad(10+Math.floor(Math.random()*89))),authorId:id||undefined,ts:now-(arr.length-1-i)*90e3,time:'刚刚',tag:TAGS.includes(x.tag)?x.tag:'日常',title:String(x.title||'').slice(0,40),body:String(x.body||''),mood:String(x.mood||'').slice(0,6)||undefined,location:String(x.location||'').slice(0,20)||undefined,privacy:'public',likes:Math.floor(Math.random()*40)+2,liked:false,comments:cm});n++});
  save();toast(n?'有新的日记':'角色暂时没有回应');rr()}
async function genReplies(p,opt){opt=opt||{};if(!hasAI())return false;const key=p.id;if(busy.post[key])return false;
  let L;if(opt.charId)L=[charById(opt.charId)].filter(c=>c&&!blocked(c.id));else L=pick(contacts().filter(c=>c.id!==p.authorId),opt.n||2);
  if(!L.length)return false;busy.post[key]=L.map(c=>cName(c.id));rr();
  const cs=visC(p).slice(-10).map(c=>`${cWho(c)}${c.to?'（回复'+c.to+'）':''}：${c.text}`).join('\n');
  const target=opt.reply?`\n现在 ${cWho(opt.reply)} 刚刚说：「${opt.reply.text}」。${L.map(c=>short(c.name)).join('、')}要直接回复这句话。`:'';
  const r=await callAI([{role:'system',content:RULE},{role:'user',content:`角色：\n${castLine(L)}\n一篇日记（作者：${pName(p)}${isMine(p)?'，就是这些角色在意的人 '+myName():''}${p.mood?'，心情：'+p.mood:''}${p.location?'，地点：'+p.location:''}）\n标题：${p.title||'（无）'}\n正文：${p.body}\n已有评论：\n${cs||'无'}${target}\n请让${L.length>1?'每个角色':'这个角色'}各写 1 条评论。只输出 JSON 数组：[{"who":"角色id","text":"不超过60字"}]`}]);
  delete busy.post[key];const arr=jsonArr(r);
  if(arr&&arr.length){const root=opt.reply?(opt.reply.re||opt.reply.cid):null;arr.slice(0,3).forEach((x,i)=>{const c=charById(x&&x.who)||L[i]||L[0];if(!x||!x.text||!c||blocked(c.id))return;
    const o={cid:uid('c'),who:cName(c.id),whoId:c.id,text:String(x.text).slice(0,200),ts:Date.now()+i,likes:0};if(root){o.re=root;o.to=cWho(opt.reply)}(p.comments=p.comments||[]).push(o)});save()}
  if(posts().includes(p))rr();return !!(arr&&arr.length)}

/* ---------- 状态 / 接管 ---------- */
const ST={tab:'world',v:'home',pid:null,uid:null,stack:[],reply:null,q:'',search:false,meSeg:'diary',book:'全部',draft:null,scroll:{}};
let SHEET=null;
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function clearMine(){if(String(appEl.dataset.axrv||'').startsWith('fm-'))delete appEl.dataset.axrv;appEl.classList.remove('fm-on','fm-scrolled');closeSheet(true)}
window.openModuleApp=function(id){if(id==='forum'){ST.v='home';ST.stack=[];ST.q='';ST.search=false;ST.reply=null}else clearMine();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='forum'){try{return render()}catch(e){console.error('[forum]',e);clearMine()}}else clearMine();return prevRender.apply(this,arguments)};
const rr=()=>{if(cur()==='forum'&&appEl.classList.contains('open')){const b=box.querySelector('.fm-body');const sc=b?b.scrollTop:0;const same=b&&b.dataset.key===vkey();render();const nb2=box.querySelector('.fm-body');if(same&&nb2)nb2.scrollTop=sc}};
const vkey=()=>ST.v+':'+(ST.v==='home'?ST.tab:ST.v==='post'?ST.pid:ST.v==='user'?ST.uid:'');
function go(v,o){const b=box.querySelector('.fm-body');if(b)ST.scroll[vkey()]=b.scrollTop;ST.stack.push({v:ST.v,pid:ST.pid,uid:ST.uid});ST.v=v;Object.assign(ST,o||{});ST.reply=null;render();const nb2=box.querySelector('.fm-body');if(nb2)nb2.scrollTop=0}
function goBack(){const s=ST.stack.pop();if(!s){ST.v='home';render();return}ST.v=s.v;ST.pid=s.pid;ST.uid=s.uid;ST.reply=null;render();const b=box.querySelector('.fm-body');if(b)b.scrollTop=ST.scroll[vkey()]||0}
function render(){appEl.classList.add('fm-on');
  if(ST.v==='post'){const p=posts().find(x=>x.id===ST.pid);if(p&&!(p.authorId&&blocked(p.authorId)))return detail(p)}
  if(ST.v==='user'&&ST.uid&&charById(ST.uid)&&!blocked(ST.uid))return userPage(ST.uid);
  if(ST.v==='write')return write();
  ST.v='home';ST.stack=[];return home()}
back&&back.addEventListener('click',e=>{if(cur()!=='forum')return;
  const v=document.querySelector('.fm-view.on');if(v){e.stopImmediatePropagation();e.preventDefault();v.classList.remove('on');setTimeout(()=>v.remove(),200);return}
  if(SHEET){e.stopImmediatePropagation();e.preventDefault();closeSheet();return}
  if(ST.v==='write'){e.stopImmediatePropagation();e.preventDefault();const d=ST.draft;const dirty=d&&(d.body.trim()||d.title.trim()||d.images.length);if(dirty)confirmDo('放弃这篇日记？','草稿会保留，下次写日记时还在。',()=>goBack());else{ST.draft=null;goBack()}return}
  if(ST.v!=='home'){e.stopImmediatePropagation();e.preventDefault();goBack();return}
  if(ST.search){e.stopImmediatePropagation();e.preventDefault();ST.search=false;ST.q='';render()}},true);
function page(view,html,after){titleEl.textContent='';slot.innerHTML='';appEl.dataset.axrv='fm-'+view;appEl.classList.remove('fm-scrolled');
  box.innerHTML=`<div class="mod-body fm-body" data-view="${view}" data-key="${E(vkey())}">${html}</div>${after||''}`;const b=box.querySelector('.fm-body');
  b.addEventListener('scroll',()=>appEl.classList.toggle('fm-scrolled',b.scrollTop>(view==='home'?30:12)),{passive:true});return b}
function nb(html,cls,label){slot.insertAdjacentHTML('beforeend',`<button type="button" class="fm-nb ${cls||''}" aria-label="${E(label||'')}">${html}</button>`);return slot.lastElementChild}

/* ---------- 日记条目 ---------- */
const dateParts=p=>{if(!p.ts)return null;const d=new Date(p.ts);return {md:`${d.getMonth()+1}月${d.getDate()}日`,wk:WK[d.getDay()],ws:WS[d.getDay()],y:d.getFullYear(),day:d.getDate(),m:d.getMonth()+1,hm:hm(p.ts)}};
const hay=p=>[p.title,p.body,p.tag,p.mood,p.location,pName(p)].join(' ').toLowerCase();
const privIc=p=>priv(p)==='private'?`<span class="ic-pv">${ic('lock')}仅自己</span>`:priv(p)==='friends'?`<span class="ic-pv">${ic('users')}仅好友</span>`:'';
const locLine=p=>p.location||p.mood?`<div class="ic-loc">${p.location?`<span>${ic('pin')}${E(p.location)}</span>`:''}${p.mood?`<span>${ic('smile')}${E(p.mood)}</span>`:''}</div>`:'';
function quoteBox(p){if(!p.quote)return '';const q=posts().find(x=>x.id===p.quote.id);const gone=!q||q.authorId&&blocked(q.authorId)||priv(q)==='private'&&!isMine(q);
  return `<div class="ic-qt" ${gone?'':`data-q="${E(q.id)}"`}>${gone?'<i>原日记已不可见</i>':`<b>${E(pName(q))}</b><span>${E((q.title?q.title+' · ':'')+String(q.body||'').slice(0,80))}</span>`}</div>`}
function acts(p,full){const t=dateParts(p);
  return `<div class="ic-acts${full?' full':''}"><button type="button" class="${p.liked?'on':''}" data-like aria-label="喜欢">${ic('heart')}<span>${p.likes?num(p.likes):full?'喜欢':''}</span></button><button type="button" data-cm aria-label="评论">${ic('cmt')}<span>${cCount(p)?num(cCount(p)):full?'评论':''}</span></button><button type="button" data-rp aria-label="转发">${ic('rp')}<span>${p.reposts?num(p.reposts):full?'转发':''}</span></button>${full?`<button type="button" class="${p.collected?'on':''}" data-col aria-label="收藏">${ic('mark')}<span>${p.collected?'已收藏':'收藏'}</span></button>`:`<span class="ic-tm">${ic('clock')}${E(t?t.hm:(p.time||''))}</span><button type="button" class="ic-mo" data-more aria-label="更多">${ic('more')}</button>`}</div>`}
function entry(p){const t=dateParts(p),h=pHandle(p),im=Array.isArray(p.images)?p.images:[];
  return `<article class="ic-e" data-p="${E(p.id)}" data-s="${E(hay(p))}">
    <div class="ic-eh"><button type="button" class="ic-avb" data-u>${pAv(p,'sm')}</button><div class="ic-who"><b>${E(pName(p))}</b><span>${h?'@'+E(h):isAnon(p)?'匿名':isChar(p)?E((charById(p.authorId)||{}).tag||''):''}</span></div>
      <div class="ic-date">${t?`<span>${t.md} · ${t.wk}</span><em>${t.y}</em>`:`<span>${E(p.time||'')}</span>`}</div></div>
    ${p.title?`<h3>${E(p.title)}</h3>`:''}${p.body?`<p class="ic-tx">${E(p.body)}</p>`:''}${grid(im)}${quoteBox(p)}${locLine(p)}
    <div class="ic-ef">${privIc(p)}${acts(p)}</div></article>`}
/* 我的 / 角色主页：日记本式（左侧日期栏） */
function dEntry(p){const t=dateParts(p),im=Array.isArray(p.images)?p.images:[];
  return `<article class="ic-e ic-d" data-p="${E(p.id)}" data-s="${E(hay(p))}"><div class="ic-dd">${t?`<b>${t.day}</b><span>${t.ws}</span>`:'<b>·</b>'}</div><div class="ic-dc">
    ${p.title?`<h3>${E(p.title)}</h3>`:''}${p.body?`<p class="ic-tx">${E(p.body)}</p>`:''}${grid(im)}${quoteBox(p)}${locLine(p)}
    <div class="ic-ef">${privIc(p)}${isAnon(p)?`<span class="ic-pv">${ic('mask')}匿名</span>`:''}${acts(p)}</div></div></article>`}
function monthGroups(L,fn){let out='',last='';L.forEach(p=>{const t=dateParts(p);const k=t?`${t.y}年${t.m}月`:'更早';if(k!==last){out+=`<div class="ic-mh">${k}</div>`;last=k}out+=fn(p)});return out}
function bindList(root){
  root.querySelectorAll('.ic-e').forEach(a=>{const p=posts().find(x=>x.id===a.dataset.p);if(!p)return;
    a.onclick=e=>{const im=e.target.closest('[data-img]');if(im){e.stopPropagation();return viewer(p.images,+im.dataset.img)}const q=e.target.closest('[data-q]');if(q){const qp=posts().find(x=>x.id===q.dataset.q);if(qp)return go('post',{pid:qp.id})}go('post',{pid:p.id})};
    const u=a.querySelector('[data-u]');if(u)u.onclick=e=>{e.stopPropagation();openAuthor(p)};
    bindActs(a,p)})}
function bindActs(a,p){
  const L=a.querySelector('[data-like]');if(L)L.onclick=e=>{e.stopPropagation();like(p,e.currentTarget)};
  const C=a.querySelector('[data-cm]');if(C)C.onclick=e=>{e.stopPropagation();if(ST.v==='post'){const i=box.querySelector('.fm-bar input');ST.reply=null;if(i){i.placeholder='写评论…';i.focus()}}else go('post',{pid:p.id,focus:true})};
  const R=a.querySelector('[data-rp]');if(R)R.onclick=e=>{e.stopPropagation();repost(p)};
  const S=a.querySelector('[data-col]');if(S)S.onclick=e=>{e.stopPropagation();collect(p,e.currentTarget)};
  const M=a.querySelector('[data-more]');if(M)M.onclick=e=>{e.stopPropagation();postMenu(p)}}
function openAuthor(p){if(isChar(p))go('user',{uid:p.authorId});else if(isMine(p)&&!isAnon(p)){if(ST.v==='home'){ST.tab='me';render();box.querySelector('.fm-body').scrollTop=0}else{ST.stack=[];ST.v='home';ST.tab='me';render()}}}
function like(p,btn){p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));save();btn.classList.toggle('on',p.liked);const s=btn.querySelector('span');if(s)s.textContent=p.likes?num(p.likes):(btn.closest('.full')?'喜欢':'');if(p.liked){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop')}}
function collect(p,btn){p.collected=!p.collected;save();if(btn){btn.classList.toggle('on',!!p.collected);const s=btn.querySelector('span');if(s)s.textContent=p.collected?'已收藏':'收藏'}toast(p.collected?'已收藏':'已取消收藏')}

/* ---------- 首页：世界 / 关注 / 我的 ---------- */
function listFor(tab){const ok=p=>!(p.authorId&&blocked(p.authorId));let L=posts().filter(ok);
  const byT=(a,b)=>(b.ts||0)-(a.ts||0);
  if(tab==='world')L=L.filter(p=>priv(p)==='public');
  else if(tab==='follow'){const ids=contacts().map(c=>c.id);L=L.filter(p=>p.authorId&&ids.includes(p.authorId)&&priv(p)!=='private'||isMine(p)&&!isAnon(p)&&priv(p)!=='private')}
  return L.slice().sort((a,b)=>a.ts&&b.ts?byT(a,b):0)}
function tabbar(){const T=[['world','世界','globe'],['follow','关注','users'],['w','','pen'],['me','我的','book']];
  return `<nav class="ic-tabs">${T.map(t=>t[0]==='w'?`<button type="button" class="ic-wbtn" data-write aria-label="写日记">${ic('pen')}</button>`:`<button type="button" class="${ST.tab===t[0]?'on':''}" data-tab="${t[0]}">${t[0]==='me'?av({mine:true},'tb'):ic(t[2])}<span>${t[1]}</span></button>`).join('')}</nav>`}
function home(){let html='';const tab=ST.tab;
  if(tab==='me')html=myPage();
  else{const L=listFor(tab);const sub=tab==='world'?'所有人公开的日记':'你关注的人';
    const head=`<div class="ic-hd"><div class="ic-mark"><b>${tab==='world'?'世界':'关注'}</b><span>· ${sub}</span></div><div class="ic-hb">${hasAI()?`<button type="button" class="${busy.feed?'busy':''}" data-gen aria-label="请角色写日记">${ic('spark')}</button>`:''}<button type="button" data-sch aria-label="搜索">${ic('search')}</button></div></div>
      ${ST.search?`<label class="fm-sf">${ic('search')}<input type="search" placeholder="搜索日记、心情或人" value="${E(ST.q)}" enterkeyhint="search" aria-label="搜索"><button type="button" class="fm-sfx" ${ST.q?'':'hidden'} aria-label="清除">${ic('xc')}</button></label>`:''}
      <button type="button" class="ic-quick" data-write>${av({mine:true},'xs')}<span>写点什么…</span>${ic('img')}</button>`;
    const busyRow=busy.feed?`<div class="ic-busy"><span class="fm-dots"><i></i><i></i><i></i></span>角色们正在写日记…</div>`:'';
    const empty=`<div class="fm-empty" ${L.length?'hidden':''}>${ic(tab==='world'?'globe':'users','big')}<h4>${tab==='world'?'世界还很安静':'关注的人还没写日记'}</h4><p>${tab==='world'?'写下今天的第一篇，设为公开就会出现在这里':'聊天里的角色写了日记后会出现在这里'}</p>${hasAI()?'<div><button type="button" class="fm-pbtn ghost" data-gen>请角色们写日记</button></div>':''}</div>`;
    html=`${head}${busyRow}<div class="ic-feed">${L.map(entry).join('')}</div>${empty}<div class="fm-pad"></div>`}
  const b=page('home',html,tabbar());
  titleEl.textContent=tab==='world'?'世界':tab==='follow'?'关注':myName();
  bindList(b);
  box.querySelectorAll('[data-tab]').forEach(t=>t.onclick=()=>{if(ST.tab===t.dataset.tab){box.querySelector('.fm-body').scrollTo({top:0,behavior:'smooth'});return}ST.scroll['home:'+ST.tab]=box.querySelector('.fm-body').scrollTop;ST.tab=t.dataset.tab;ST.search=false;ST.q='';render();box.querySelector('.fm-body').scrollTop=ST.scroll['home:'+ST.tab]||0});
  box.querySelectorAll('[data-write]').forEach(x=>x.onclick=()=>go('write'));
  box.querySelectorAll('[data-gen]').forEach(x=>x.onclick=()=>genFeed());
  const sch=b.querySelector('[data-sch]');if(sch)sch.onclick=()=>{ST.search=!ST.search;if(!ST.search)ST.q='';render();const i=box.querySelector('.fm-sf input');if(i)i.focus()};
  const inp=b.querySelector('.fm-sf input'),clr=b.querySelector('.fm-sfx');
  if(inp){const run=()=>{ST.q=inp.value;const k=ST.q.trim().toLowerCase();let n=0;b.querySelectorAll('.ic-feed .ic-e').forEach(a=>{const ok=!k||a.dataset.s.includes(k);a.hidden=!ok;n+=ok});clr.hidden=!ST.q;const em=b.querySelector('.fm-empty');if(em){em.hidden=!!n;if(!n&&k)em.innerHTML=`<h4>没有找到「${E(ST.q.trim())}」</h4><p>换个关键词试试</p>`}};inp.oninput=run;clr.onclick=()=>{inp.value='';run();inp.focus()};if(ST.q)run()}
  if(tab==='me')bindMe(b)}

/* ---------- 个人主页（我的 / 角色） ---------- */
function profileHead(o){/* o:{mine,id,name,handle,sign,cover,stats,btns} */
  return `<div class="ic-ph"><div class="ic-cover" ${o.cover?`style="background-image:url('${E(o.cover)}')"`:''}></div>
    <div class="ic-pav">${av(o.mine?{mine:true}:{id:o.id},'lg')}</div>
    <h2>${E(o.name)}</h2>${o.handle?`<div class="ic-hdl">@${E(o.handle)}</div>`:''}
    <p class="ic-sign ${o.sign?'':'ph'}" ${o.mine?'data-edit':''}>${o.sign?`“${E(o.sign)}”`:o.mine?'写一句签名':''}</p>
    <div class="ic-pbtns">${o.btns}</div>
    <div class="ic-stats">${o.stats.map(s=>`<div><b>${num(s[1])}</b><span>${s[0]}</span></div>`).join('')}</div></div>`}
function myPage(){const mine=posts().filter(p=>isMine(p)).sort((a,b)=>(b.ts||0)-(a.ts||0));const m=me();const d=shellD();
  const likesGot=mine.reduce((s,p)=>s+(+p.likes||0),0),cmGot=mine.reduce((s,p)=>s+cCount(p),0);
  const head=profileHead({mine:true,name:myName(),handle:myHandle(),sign:m.sign,cover:m.cover||(d&&d.profile&&d.profile.banner&&!String(d.profile.banner).startsWith('idb:')?d.profile.banner:''),
    btns:`<button type="button" data-edit>${ic('pen')}修改资料</button>${hasAI()?`<button type="button" data-gen class="${busy.feed?'busy':''}">${ic('spark')}${busy.feed?'正在写…':'请角色写日记'}</button>`:''}`,
    stats:[['朋友',contacts().length],['日记',mine.length],['被喜欢',likesGot],['评论',cmGot]]});
  const S=[['diary','日记'],['col','收藏'],['liked','喜欢']];
  let L=ST.meSeg==='col'?posts().filter(p=>p.collected&&!(p.authorId&&blocked(p.authorId))):ST.meSeg==='liked'?posts().filter(p=>p.liked&&!(p.authorId&&blocked(p.authorId))):mine;
  const books=['全部',...TAGS.filter(t=>mine.some(p=>(p.tag||'日常')===t))];
  if(ST.meSeg==='diary'&&ST.book!=='全部')L=L.filter(p=>(p.tag||'日常')===ST.book);
  const seg=`<div class="ic-seg">${S.map(s=>`<button type="button" class="${ST.meSeg===s[0]?'on':''}" data-seg="${s[0]}">${s[1]}</button>`).join('')}</div>`;
  const bk=ST.meSeg==='diary'&&books.length>2?`<div class="ic-books">${books.map(t=>`<button type="button" class="${ST.book===t?'on':''}" data-bk="${E(t)}">${t==='全部'?'全部日记本':E(t)}</button>`).join('')}</div>`:'';
  const empty=L.length?'':`<div class="fm-empty sm"><h4>${ST.meSeg==='diary'?'还没有日记':ST.meSeg==='col'?'还没有收藏':'还没有喜欢的日记'}</h4><p>${ST.meSeg==='diary'?'从今天开始记一笔吧':'在世界里看到喜欢的，就点一下'}</p>${ST.meSeg==='diary'?'<div><button type="button" class="fm-pbtn" data-write>写日记</button></div>':''}</div>`;
  return `${head}${seg}${bk}<div class="ic-feed">${ST.meSeg==='diary'?monthGroups(L,dEntry):L.map(entry).join('')}</div>${empty}<div class="fm-pad"></div>`}
function bindMe(b){b.querySelectorAll('[data-seg]').forEach(x=>x.onclick=()=>{ST.meSeg=x.dataset.seg;rr()});
  b.querySelectorAll('[data-bk]').forEach(x=>x.onclick=()=>{ST.book=x.dataset.bk;rr()});
  b.querySelectorAll('[data-edit]').forEach(x=>x.onclick=editMe);
  b.querySelectorAll('[data-write]').forEach(x=>x.onclick=()=>go('write'))}
function editMe(){const m=me();const s=sheet('edit',`<div class="ic-ecov" ${m.cover?`style="background-image:url('${E(m.cover)}')"`:''}><button type="button" data-cv>${ic('img')}<span>${m.cover?'更换封面':'添加封面'}</span></button>${m.cover?'<button type="button" data-cvx>移除</button>':''}</div>
  <label class="ic-fl"><span>签名</span><input maxlength="40" value="${E(m.sign)}" placeholder="一句话介绍自己"></label><p class="ic-note">名字和头像与聊天里的个人资料同步。</p><input type="file" accept="image/*" hidden>`,
  {head:`<div class="fm-chd"><button type="button" class="fm-tb" data-x>取消</button><b>修改资料</b><button type="button" class="fm-tb pub" data-ok>完成</button></div>`});
  let cover=m.cover;const fi=s.querySelector('input[type=file]'),cv=s.querySelector('.ic-ecov');
  s.querySelector('[data-cv]').onclick=()=>fi.click();const cx=s.querySelector('[data-cvx]');if(cx)cx.onclick=()=>{cover='';cv.style.backgroundImage='';cx.remove()};
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;try{cover=await shrink(f,1000,.72);cv.style.backgroundImage=`url('${cover}')`}catch(e){toast('图片读取失败')}};
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{m.sign=s.querySelector('.ic-fl input').value.trim();m.cover=cover;save();closeSheet();rr()}}
function userPage(id){const c=charById(id);const L=posts().filter(p=>p.authorId===id&&priv(p)!=='private').sort((a,b)=>(b.ts||0)-(a.ts||0));
  const head=profileHead({id,name:cName(id),handle:cHandle(id),sign:c.tag||'',cover:'',
    btns:hasAI()?`<button type="button" data-gen1 class="${busy.feed?'busy':''}">${ic('spark')}${busy.feed?'正在写…':'请TA写一篇'}</button>`:'',
    stats:[['日记',L.length],['被喜欢',L.reduce((s,p)=>s+(+p.likes||0),0)],['评论',L.reduce((s,p)=>s+cCount(p),0)]]});
  const b=page('user',`${head}<div class="ic-seg one"><button type="button" class="on">日记</button></div><div class="ic-feed">${monthGroups(L,dEntry)}</div>${L.length?'':`<div class="fm-empty sm"><h4>TA 还没有公开的日记</h4><p>${hasAI()?'可以请 TA 写一篇':'在设置里填写聊天 API 后，角色会来写日记'}</p></div>`}<div class="fm-pad s"></div>`);
  titleEl.textContent=cName(id);bindList(b);const g=b.querySelector('[data-gen1]');if(g)g.onclick=()=>genFeed({charId:id})}

/* ---------- 详情 ---------- */
function detail(p){const cs=visC(p),roots=cs.filter(c=>!c.re||!cs.some(r=>r.cid===c.re));
  const kids=r=>cs.filter(c=>c.re===r.cid).sort((a,b)=>(a.ts||0)-(b.ts||0));
  const auth=c=>c.whoId&&p.authorId===c.whoId||c.mine&&isMine(p)&&!isAnon(p);
  const cm=(c,sub)=>`<div class="ic-c ${sub?'sub':''}" data-c="${E(c.cid)}">${cAv(c,sub?'xxs':'xs')}<div class="ic-cb"><div class="ic-cn"><b>${E(cWho(c))}</b>${auth(c)?'<span class="ic-au">作者</span>':''}<em>${c.ts?rel(c.ts):''}</em></div>
      <p>${c.to&&sub?`回复 <i>${E(c.to)}</i>：`:''}${E(c.text)}</p><div class="ic-cm"><button type="button" data-rp>回复</button>${c.mine?'<button type="button" data-dc>删除</button>':''}<button type="button" class="ic-cl ${c.liked?'on':''}" data-cl aria-label="赞">${ic('heart')}<span>${c.likes?num(c.likes):''}</span></button></div></div></div>`;
  const typing=busy.post[p.id]?`<div class="ic-busy">${'<span class="fm-dots"><i></i><i></i><i></i></span>'}${E(busy.post[p.id].join('、'))} 正在回复…</div>`:'';
  const L=contacts().filter(c=>c.id!==p.authorId);const t=dateParts(p),h=pHandle(p);
  const b=page('post',`<article class="ic-de" data-p="${E(p.id)}">
    <div class="ic-eh"><button type="button" class="ic-avb" data-u>${pAv(p,'md')}</button><div class="ic-who"><b>${E(pName(p))}</b><span>${h?'@'+E(h):isAnon(p)?'匿名':''}</span></div>
      <div class="ic-date">${t?`<span>${t.md} · ${t.wk}</span><em>${t.y}</em>`:`<span>${E(p.time||'')}</span>`}</div></div>
    ${p.title?`<h1>${E(p.title)}</h1>`:''}<div class="ic-dx">${E(p.body||'').replace(/\n/g,'<br>')}</div>${grid(p.images,true)}${quoteBox(p)}${locLine(p)}
    <div class="ic-meta">${t?`${t.hm} · `:''}来自 ${E(p.device||'iPhone')} · ${PRIV.find(x=>x[0]===priv(p))[1]}${p.tag&&p.tag!=='日常'?' · '+E(p.tag):''}</div>
    ${acts(p,true)}</article>
    <div class="ic-cs"><div class="ic-csh"><b>评论</b><span>${cs.length||''}</span>${hasAI()&&L.length?`<button type="button" class="ic-inv" data-inv>${ic('spark')}邀请角色</button>`:''}</div>
      ${roots.map(r=>`<div class="ic-th">${cm(r)}${kids(r).length?`<div class="ic-kids">${kids(r).map(k=>cm(k,true)).join('')}</div>`:''}</div>`).join('')}${typing}${cs.length||typing?'':'<div class="fm-empty sm"><h4>还没有评论</h4><p>留下第一句话吧</p></div>'}</div><div class="fm-pad s"></div>`,
    `<div class="fm-bar"><label class="fm-say"><input type="text" maxlength="300" placeholder="${ST.reply?'回复 '+E(cWho(ST.reply)):'写评论…'}" aria-label="写评论"></label><button type="button" class="fm-send" aria-label="发送">${ic('send')}</button></div>`);
  titleEl.textContent='日记';
  nb(ic('more'),'c','更多').onclick=()=>postMenu(p);
  const art=b.querySelector('.ic-de');bindActs(art,p);art.querySelector('[data-u]').onclick=()=>openAuthor(p);
  b.querySelectorAll('[data-img]').forEach(x=>x.onclick=()=>viewer(p.images,+x.dataset.img));
  const q=b.querySelector('[data-q]');if(q)q.onclick=()=>go('post',{pid:q.dataset.q});
  const bar=box.querySelector('.fm-bar'),inp=bar.querySelector('input'),sendB=bar.querySelector('.fm-send');
  const setReply=c=>{ST.reply=c;inp.placeholder=c?'回复 '+cWho(c):'写评论…';inp.focus()};
  inp.oninput=()=>bar.classList.toggle('has',!!inp.value.trim());
  inp.onkeydown=e=>{if(e.key==='Escape'&&ST.reply){setReply(null);inp.blur()}if(e.key==='Enter'&&!e.isComposing)send()};
  sendB.onpointerdown=e=>e.preventDefault();sendB.onclick=()=>send();
  function send(){const tx=inp.value.trim();if(!tx)return;const r=ST.reply,o={cid:uid('c'),who:myName(),text:tx,ts:Date.now(),mine:true,likes:0};
    if(r){o.re=r.re||r.cid;o.to=cWho(r)}(p.comments=p.comments||[]).push(o);save();ST.reply=null;render();const nb2=box.querySelector('.fm-body');const el=nb2.querySelector(`[data-c="${o.cid}"]`);if(el)nb2.scrollTop=Math.max(0,el.offsetTop-nb2.clientHeight/2);
    if(hasAI()){if(r&&r.whoId&&charById(r.whoId)&&!blocked(r.whoId))genReplies(p,{charId:r.whoId,reply:o});else if(isMine(p)&&Math.random()<.7)genReplies(p,{n:1,reply:o});else if(isChar(p)&&!blocked(p.authorId))genReplies(p,{charId:p.authorId,reply:o})}}
  b.querySelectorAll('.ic-c').forEach(el=>{const c=cs.find(x=>x.cid===el.dataset.c);if(!c)return;
    el.querySelector('[data-rp]').onclick=()=>setReply(c);
    el.querySelector('[data-cl]').onclick=e=>{c.liked=!c.liked;c.likes=Math.max(0,(c.likes||0)+(c.liked?1:-1));save();const bt=e.currentTarget;bt.classList.toggle('on',c.liked);bt.querySelector('span').textContent=c.likes?num(c.likes):''};
    const d=el.querySelector('[data-dc]');if(d)d.onclick=()=>confirmDo('删除评论','删除这条评论和它下面的回复？',()=>{p.comments=p.comments.filter(x=>x.cid!==c.cid&&x.re!==c.cid);save();rr()})});
  const inv=b.querySelector('[data-inv]');if(inv)inv.onclick=()=>invite(p);
  if(ST.focus){ST.focus=false;setTimeout(()=>inp.focus(),80)}}
function postMenu(p){const mine=isMine(p);const s=sheet('menu',`<div class="fm-list">
  <button type="button" data-m="col">${ic('mark')}<span>${p.collected?'取消收藏':'收藏'}</span></button>
  <button type="button" data-m="rp">${ic('rp')}<span>转发到我的日记</span></button>
  ${mine?`<button type="button" data-m="pv">${ic('eye')}<span>谁可以看</span><em>${PRIV.find(x=>x[0]===priv(p))[1]}</em></button>`:''}
  ${hasAI()?`<button type="button" data-m="inv">${ic('spark')}<span>邀请角色来评论</span></button>`:''}
  ${mine?`<button type="button" data-m="del" class="red">${ic('trash')}<span>删除日记</span></button>`:''}</div>`,{title:''});
  s.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{const m=x.dataset.m;closeSheet();
    if(m==='col'){collect(p);rr()}
    if(m==='rp')setTimeout(()=>repost(p),260);
    if(m==='pv')setTimeout(()=>privSheet(p),260);
    if(m==='inv')setTimeout(()=>invite(p),260);
    if(m==='del')confirmDo('删除日记','删除后无法恢复，确定吗？',()=>{const i=posts().indexOf(p);if(i>=0)posts().splice(i,1);save();if(ST.v==='post')goBack();else rr();toast('已删除')})})}
function privSheet(p){const s=sheet('pv',`<div class="fm-list">${PRIV.map(x=>`<button type="button" data-v="${x[0]}">${ic(x[0]==='public'?'globe':x[0]==='friends'?'users':'lock')}<span>${x[1]}</span>${priv(p)===x[0]?'<em>✓</em>':''}</button>`).join('')}</div>`,{title:'谁可以看'});
  s.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{p.privacy=x.dataset.v;save();closeSheet();rr();toast('已设为'+PRIV.find(y=>y[0]===p.privacy)[1])})}
function invite(p){const L=contacts().filter(c=>c.id!==p.authorId);if(!L.length)return toast('还没有可以邀请的角色');
  const s=sheet('inv',`<div class="fm-list">${L.map(c=>`<button type="button" data-id="${E(c.id)}">${av({id:c.id},'xs')}<span>${E(cName(c.id))}<small>${E(c.tag||'')}</small></span></button>`).join('')}</div>`,{title:'邀请谁来评论'});
  s.querySelectorAll('[data-id]').forEach(x=>x.onclick=()=>{closeSheet();genReplies(p,{charId:x.dataset.id}).then(ok=>{if(!ok)toast('角色暂时没有回应')})})}
function repost(p){if(priv(p)==='private'&&!isMine(p))return;let pv='public';
  const s=sheet('rp',`<textarea class="ic-rta" maxlength="500" placeholder="说点什么…"></textarea><div class="ic-qt"><b>${E(pName(p))}</b><span>${E((p.title?p.title+' · ':'')+String(p.body||'').slice(0,80))}</span></div>
    <div class="ic-pvseg">${PRIV.map(x=>`<button type="button" class="${x[0]===pv?'on':''}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`,
    {head:`<div class="fm-chd"><button type="button" class="fm-tb" data-x>取消</button><b>转发</b><button type="button" class="fm-tb pub" data-ok>转发</button></div>`});
  s.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{pv=x.dataset.v;s.querySelectorAll('[data-v]').forEach(y=>y.classList.toggle('on',y===x))});
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{const tx=s.querySelector('textarea').value.trim();p.reposts=(p.reposts||0)+1;
    posts().unshift({id:uid('fp_'),author:myName(),time:'刚刚',ts:Date.now(),tag:'日常',title:'',body:tx||'转发',likes:0,liked:false,comments:[],mine:true,privacy:pv,quote:{id:p.id}});save();closeSheet();rr();toast('已转发到我的日记')};
  setTimeout(()=>{const t=s.querySelector('textarea');if(t)t.focus()},320)}

/* ---------- 底部弹层 ---------- */
function sheet(kind,html,o){closeSheet(true);o=o||{};const w=document.createElement('div');w.className='fm-shw '+kind;
  w.innerHTML=`<div class="fm-shb"></div><div class="fm-sh" role="dialog" aria-modal="true"><span class="fm-grab"></span>${o.head||(o.title?`<div class="fm-sht">${E(o.title)}</div>`:'')}<div class="fm-shc">${html}</div></div>`;
  appEl.appendChild(w);SHEET=w;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));w.querySelector('.fm-shb').onclick=()=>closeSheet();return w.querySelector('.fm-sh')}
function closeSheet(now){const w=SHEET;if(!w)return;SHEET=null;if(now){w.remove();return}w.classList.remove('on');setTimeout(()=>w.remove(),280)}

/* ---------- 写日记 ---------- */
function write(){const d=ST.draft||(ST.draft={title:'',body:'',tag:'日常',anon:false,images:[],location:'',mood:'',privacy:'public'});
  const now=new Date();
  const b=page('write',`<div class="ic-wd"><b>${now.getDate()}</b><div><span>${CN[now.getMonth()]}月 · ${WK[now.getDay()]}</span><em>${now.getFullYear()} · ${hm(now)}</em></div></div>
    <input class="ic-wti" placeholder="标题" maxlength="40" value="${E(d.title)}" aria-label="标题">
    <textarea class="ic-wta" placeholder="今天发生了什么…" maxlength="5000" aria-label="正文">${E(d.body)}</textarea>
    <div class="ic-wimgs"></div>
    <div class="ic-wl">
      <label class="ic-wr">${ic('pin')}<input data-k="location" maxlength="20" placeholder="所在位置" value="${E(d.location)}"></label>
      <div class="ic-wr col">${ic('smile')}<div class="ic-chips">${MOODS.map(m=>`<button type="button" class="${d.mood===m?'on':''}" data-mood="${m}">${m}</button>`).join('')}</div></div>
      <div class="ic-wr col">${ic('book')}<div class="ic-chips">${TAGS.map(t=>`<button type="button" class="${d.tag===t?'on':''}" data-tag="${E(t)}">${E(t)}</button>`).join('')}</div></div>
      <div class="ic-wr">${ic('eye')}<div class="ic-pvseg">${PRIV.map(x=>`<button type="button" class="${x[0]===d.privacy?'on':''}" data-pv="${x[0]}">${x[1]}</button>`).join('')}</div></div>
      <div class="ic-wr" data-anonrow ${d.privacy==='public'?'':'hidden'}>${ic('mask')}<span>匿名发布到世界</span><button type="button" class="fm-sw ${d.anon?'on':''}" aria-label="匿名" aria-pressed="${d.anon}"><i></i></button></div>
    </div>
    <p class="ic-whint"></p><input type="file" accept="image/*" multiple hidden><div class="fm-pad s"></div>`);
  titleEl.textContent='写日记';
  const pub=nb('发布','ic-pub','发布');
  const ti=b.querySelector('.ic-wti'),ta=b.querySelector('.ic-wta'),fi=b.querySelector('input[type=file]'),ims=b.querySelector('.ic-wimgs'),hint=b.querySelector('.ic-whint');
  const can=()=>{pub.disabled=!(d.body.trim()||d.title.trim()||d.images.length)};
  const hintT=()=>{hint.textContent=d.privacy==='private'?'只有你自己能看到这篇日记':d.privacy==='friends'?'只出现在「关注」里，世界中不可见'+(hasAI()?' · 角色们可能会来评论':''):`将以「${d.anon?'匿名':myName()}」公开到世界${hasAI()?' · 角色们可能会来评论':''}`};
  const grow=()=>{ta.style.height='auto';ta.style.height=Math.max(200,ta.scrollHeight)+'px'};
  const drawIm=()=>{ims.innerHTML=d.images.map((u,i)=>`<i style="background-image:url('${u}')"><button type="button" data-rm="${i}" aria-label="移除">${ic('x')}</button></i>`).join('')+(d.images.length<9?`<button type="button" class="add" aria-label="添加图片">${ic('img')}<span>${d.images.length?d.images.length+'/9':'照片'}</span></button>`:'');
    ims.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{d.images.splice(+x.dataset.rm,1);drawIm();can()});const a=ims.querySelector('.add');if(a)a.onclick=()=>fi.click()};
  drawIm();can();hintT();requestAnimationFrame(grow);
  ti.oninput=()=>{d.title=ti.value;can()};ta.oninput=()=>{d.body=ta.value;can();grow()};
  b.querySelector('[data-k=location]').oninput=e=>{d.location=e.target.value};
  fi.onchange=async()=>{const fs=[...fi.files].slice(0,9-d.images.length);fi.value='';for(const f of fs){try{d.images.push(await shrink(f))}catch(e){}}drawIm();can()};
  b.querySelectorAll('[data-mood]').forEach(x=>x.onclick=()=>{d.mood=d.mood===x.dataset.mood?'':x.dataset.mood;b.querySelectorAll('[data-mood]').forEach(y=>y.classList.toggle('on',y.dataset.mood===d.mood))});
  b.querySelectorAll('[data-tag]').forEach(x=>x.onclick=()=>{d.tag=x.dataset.tag;b.querySelectorAll('[data-tag]').forEach(y=>y.classList.toggle('on',y===x))});
  b.querySelectorAll('[data-pv]').forEach(x=>x.onclick=()=>{d.privacy=x.dataset.pv;b.querySelectorAll('[data-pv]').forEach(y=>y.classList.toggle('on',y===x));b.querySelector('[data-anonrow]').hidden=d.privacy!=='public';hintT()});
  const sw=b.querySelector('.fm-sw');sw.onclick=()=>{d.anon=!d.anon;sw.classList.toggle('on',d.anon);sw.setAttribute('aria-pressed',d.anon);hintT()};
  pub.onclick=()=>{const t=d.title.trim(),bd=d.body.trim();if(!t&&!bd&&!d.images.length)return;const anon=d.anon&&d.privacy==='public';
    const p={id:uid('fp_'),author:anon?'匿名信号 #'+pad(Math.floor(Math.random()*90)+10):myName(),time:'刚刚',ts:Date.now(),tag:d.tag,title:t,body:bd,likes:0,liked:false,comments:[],mine:true,privacy:d.privacy};
    if(d.location.trim())p.location=d.location.trim();if(d.mood)p.mood=d.mood;if(d.images.length)p.images=d.images.slice();
    posts().unshift(p);save();ST.draft=null;ST.stack=[];ST.v='home';ST.tab=d.privacy==='public'?'world':'me';ST.meSeg='diary';ST.book='全部';render();box.querySelector('.fm-body').scrollTop=0;toast(d.privacy==='private'?'已保存到我的日记':'已发布');
    if(hasAI()&&d.privacy!=='private')setTimeout(()=>genReplies(p,{n:Math.random()<.5?1:2}),1200)};
  setTimeout(()=>(d.title?ta:ta).focus({preventScroll:true}),300)}

new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('fm-on'))clearMine()}).observe(appEl,{attributes:true,attributeFilter:['class']});
window.scForum={state:ST,render:rr,genFeed,genReplies,compose:()=>go('write'),go};
try{if(appEl.classList.contains('open')&&cur()==='forum')render()}catch(e){}
})();
