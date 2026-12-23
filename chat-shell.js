/* 郁闭层 · 聊天外壳 v1 —— 列表 / 通讯录 / 朋友圈(X) / 我的(IG) + 钱包(招行式) / 表情包 / 美化 / 收藏 / 设置
   数据：appData.partitionsData.chatShell（见 shell-api）。聊天记录仍在 partitionsData.chatHistory，不搬不删（除非用户主动「清除聊天」）。 */
(function(){
'use strict';
if(typeof appData==='undefined'||!document.getElementById('phoneViewport'))return;
const vp=document.getElementById('phoneViewport');
const PD=()=>appData.partitionsData;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{try{showToast(t)}catch(e){}};
const confirmDo=(t,m,fn)=>{try{openConfirmModal(t,m,fn)}catch(e){if(window.confirm(m))fn()}};
const pad=n=>String(n).padStart(2,'0');
const fmtNum=n=>{n=+n||0;if(n>=1e8)return (n/1e8).toFixed(1).replace(/\.0$/,'')+'亿';if(n>=1e4)return (n/1e4).toFixed(1).replace(/\.0$/,'')+'万';return n.toLocaleString('en-US')};
const money=n=>(+n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- 存储 ---------- */
function save(key){
  try{savePersistent()}catch(e){}
  try{const k=typeof STORAGE_KEY!=='undefined'?STORAGE_KEY:'mini_phone_companion_v2';const raw=localStorage.getItem(k);if(raw&&raw.length+64<JSON.stringify(appData).length)toast('存储空间不足：图片太多，请删掉一些表情包或图片')}catch(e){}
  try{window.dispatchEvent(new CustomEvent('ccs:change',{detail:{key:key||''}}))}catch(e){}
}
function D(){
  const p=PD();let d=p.chatShell;
  if(!d||typeof d!=='object')d=p.chatShell={};
  const def={v:1,contacts:null,pins:[],hidden:[],groups:[{id:'g1',name:'挚友'},{id:'g2',name:'同僚'},{id:'g3',name:'远方'}],wx:{},rowSkin:{},seen:{},
    profile:null,moments:null,wallet:null,stickers:{cats:[],items:[]},skin:{list:{},contacts:{},moments:{},me:{}},favs:[]};
  for(const k in def)if(d[k]===undefined||d[k]===null&&def[k]!==null)d[k]=def[k];
  for(const k of ['list','contacts','moments','me'])if(!d.skin[k])d.skin[k]={};
  if(!Array.isArray(d.contacts)){
    const has=new Set((p.chatHistory||[]).map(m=>m.charId||p.activeCharId));has.add(p.activeCharId);
    d.contacts=chars().filter(c=>has.has(c.id)).map(c=>c.id);
    chars().forEach(c=>{d.seen[c.id]=maxId(c.id)});
  }
  if(!d.profile){const nm=(appData.account&&appData.account.name)||'我';
    d.profile={name:nm,wxid:'clausum_'+(hsh(nm+Date.now())%9000+1000),handle:'stratum_clausum',avatar:'',banner:'',bio:'',location:'',link:'',joined:Date.now(),igBg:'',followers:0,cat:''}}
  if(!d.moments){d.moments=[];seedMoments(d)}
  if(!d.wallet)d.wallet=seedWallet();
  return d;
}
function seedMoments(d){/* 新用户：朋友圈从空开始，不放示例动态 */}
function seedWallet(){
  /* 新用户：余额 0、无账单、无明细；亲属卡不自动绑定角色 */
  const now=Date.now();
  return {active:'debit',hide:false,cards:{
    debit:{no:'6214 8301 '+(1000+hsh('d'+now)%9000)+' 0320',balance:0},
    credit:{no:'5187 2100 '+(1000+hsh('c'+now)%9000)+' 1119',limit:0,used:0,billDay:8,dueDay:26},
    family:{no:'6214 8399 '+(1000+hsh('f'+now)%9000)+' 0614',from:'',limit:0,used:0}},
   txns:[]};
}

/* ---------- 角色 / 联系人 ---------- */
const chars=()=>PD().archiveProfiles||(PD().archiveProfiles=[]);
const charById=id=>chars().find(c=>c.id===id);
const cv=id=>(PD().chatConvo&&PD().chatConvo[id])||{};
function wx(id){const d=D(),c=charById(id)||{};let w=d.wx[id];
  if(!w){const lat=(String(c.name||'').match(/[A-Za-z][A-Za-z ]*/)||[''])[0].trim().toLowerCase().replace(/\s+/g,'_');
    w=d.wx[id]={wxid:c.wxid||((lat||'wxid')+'_'+(1000+hsh(id)%9000)),wxname:c.wxname||short(c.name)};save('wx')}
  return {wxid:c.wxid||w.wxid,wxname:c.wxname||w.wxname};}
let nameIn=0;function name(id){if(!nameIn){nameIn=1;try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return short(n)}}catch(e){}finally{nameIn=0}}const r=cv(id).remark;if(r)return r;return wx(id).wxname||short((charById(id)||{}).name)||'未命名'}
function enName(id){const n=String((charById(id)||{}).name||'');const m=n.match(/[A-Za-z][A-Za-z .'-]*/);return m?m[0].trim():''}
function avHTML(id,cls){const c=id==='me'?{avatar:D().profile.avatar,name:D().profile.name}:(charById(id)||{name:'?'});
  const nm=id==='me'?c.name:name(id);
  return c.avatar?`<span class="ccs-av ${cls||''}" style="background-image:url('${E(c.avatar)}')"></span>`:`<span class="ccs-av ${cls||''}"><b>${E((nm||'?').trim()[0]||'?')}</b></span>`}
const msgsOf=id=>{const a=PD().activeCharId;return (PD().chatHistory||[]).filter(m=>(m.charId||a)===id)};
const maxId=id=>{let x=0;for(const m of msgsOf(id)){const v=+m.id||0;if(v>x)x=v}return x};
const lastMsg=id=>{const L=msgsOf(id);return L[L.length-1]};
function unread(id){const s=D().seen[id]||0;return msgsOf(id).filter(m=>m.role!=='user'&&(+m.id||0)>s).length}
function markSeen(id){D().seen[id]=maxId(id);save('seen')}
function msgText(m){if(!m)return '';const t=m.type||m.kind;
  const map={image:'[图片]',sticker:'[表情]',voice:'[语音]',transfer:'[转账]'+(m.amount?' ¥'+money(m.amount):''),location:'[位置]',gift:'[礼物]',file:'[文件]',theater:'[小剧场]'};
  if(t&&t!=='text'&&map[t])return map[t];return String(m.text||'')}
function preview(id){try{if(window.scConvo&&scConvo.lastPreview){const p=scConvo.lastPreview(id);if(p!=null)return String(p)}}catch(e){}return msgText(lastMsg(id))}
function msgMs(m){if(!m)return 0;if(m.t)return +m.t;const x=String(m.ts||'').match(/(?:(\d{4})-(\d{1,2})-(\d{1,2})\s+)?(\d{1,2}):(\d{2})/);
  if(x){const d=new Date();if(x[1])d.setFullYear(+x[1],+x[2]-1,+x[3]);d.setHours(+x[4],+x[5],0,0);return d.getTime()}const v=+m.id;return v>1e12?v:0}
function listTime(m){const t=msgMs(m);if(!t)return '';const d=new Date(t),n=new Date();
  if(d.toDateString()===n.toDateString())return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const y=new Date();y.setDate(y.getDate()-1);if(d.toDateString()===y.toDateString())return '昨天';
  if(n-d<6*86400e3)return '星期'+'日一二三四五六'[d.getDay()];return `${d.getMonth()+1}/${d.getDate()}`}
function enLine(id,m){if(!m)return 'No letters yet — say hello.';
  if(m.tr&&/[a-z]/i.test(m.tr)&&!/[\u4e00-\u9fff]/.test(m.tr))return m.tr;if(m.en)return m.en;const tx=String(m.text||'');
  if(/^[\x00-\x7F\s]+$/.test(tx)&&/[a-z]/i.test(tx))return tx;
  const c=(D().en||{})[String(m.id)];if(c)return c;
  const t=m.type||'text';const nm=enName(id)||'them';
  const kind={image:'a photograph',sticker:'a sticker',voice:'a voice note',transfer:'a transfer',location:'a place',gift:'a gift',file:'a file',theater:'a little play'}[t];
  if(kind)return m.role==='user'?`You sent ${kind}`:`${nm} sent ${kind}`;
  if(tx)queueTr(m);return m.role==='user'?`Your letter to ${nm}`:`A letter from ${nm}`}
/* 有 API 时把列表最后一条消息翻成英文，缓存在 chatShell.en（只译列表预览那一条） */
const trQ=new Map();let trBusy=false,trFail=0;
function queueTr(m){const api=appData.chatApi||{};if(!api.apiKey||!api.baseUrl||trFail>2)return;const k=String(m.id);if(trQ.has(k))return;trQ.set(k,String(m.text||'').slice(0,300));clearTimeout(queueTr.t);queueTr.t=setTimeout(runTr,400)}
async function runTr(){if(trBusy||!trQ.size)return;trBusy=true;const api=appData.chatApi;const items=[...trQ.entries()].filter(([k])=>!(D().en||{})[k]).slice(0,12);
  try{if(items.length){const r=await fetch(api.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+api.apiKey},
    body:JSON.stringify({model:api.model||'gpt-4o-mini',temperature:0.2,messages:[{role:'system',content:'Translate each Chinese chat message into short, natural, literary English. Reply ONLY with a JSON object mapping each id to its translation.'},{role:'user',content:JSON.stringify(Object.fromEntries(items))}]})});
    if(!r.ok)throw 0;const j=await r.json();let txt=(j.choices?.[0]?.message?.content||'').trim().replace(/^```(?:json)?|```$/g,'');const o=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));
    const d=D();d.en=d.en||{};for(const [k] of items)if(o[k])d.en[k]=String(o[k]).slice(0,200);const ks=Object.keys(d.en);if(ks.length>300)ks.slice(0,ks.length-300).forEach(k=>delete d.en[k]);save('en');if(S.open&&S.tab==='list'&&!S.q)listBody()}}
  catch(e){trFail++}finally{items.forEach(([k])=>trQ.delete(k));trBusy=false}}

/* ---------- 图标 ---------- */
const P={
 back:'<path d="M15 4l-8 8 8 8"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 chat:'<path d="M4.5 12a7.5 7.5 0 1 1 3.4 6.3L4 19.5l1.2-3.6A7.4 7.4 0 0 1 4.5 12z"/>',book:'<path d="M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"/><path d="M5 18a2 2 0 0 1 2-2h11M9 8h5"/>',
 col:'<path d="M5 20h14M6 17h12M7 17V8M12 17V8M17 17V8M5 8h14L12 4z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>',user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
 pin:'<path d="M9 4h6l-1 5 3 3H7l3-3zM12 12v8"/>',eyeoff:'<path d="M4 4l16 16M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 8.5 4.5 9 6-.3.8-1.3 2.4-3 3.8M6.6 7.7C4.6 9 3.3 11 3 12c.5 1.5 4 6 9 6 1.4 0 2.6-.3 3.7-.8M9.9 10a3 3 0 0 0 4.1 4.1"/>',
 eye:'<path d="M3 12c.5-1.5 4-6 9-6s8.5 4.5 9 6c-.5 1.5-4 6-9 6s-8.5-4.5-9-6z"/><circle cx="12" cy="12" r="3"/>',brush:'<path d="M14 4l6 6-8 8H6v-6l8-8zM12 6l6 6"/>',
 trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',reply:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4A8 8 0 1 1 20 12z"/>',
 repost:'<path d="M7 7h10a2 2 0 0 1 2 2v3M17 17H7a2 2 0 0 1-2-2v-3M4 9l3-3 3 3M20 15l-3 3-3-3"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 views:'<path d="M5 20V12M10 20V5M15 20v-9M20 20v-5"/>',bm:'<path d="M7 4h10v16l-5-4-5 4z"/>',share:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>',dots:'<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
 loc:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',
 feather:'<path d="M20 4c-7 0-12 5-12 12v4M8 16c4 0 8-2 10-6M6 20l3-3"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',grid:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
 reel:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M4 9h16M9 4l2 5M14 4l2 5M10.5 12.5v4.5l4-2.2z"/>',tag:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="10" r="2.6"/><path d="M7.5 18c.8-2.2 2.5-3.4 4.5-3.4s3.7 1.2 4.5 3.4"/>',
 down:'<path d="M7 10l5 5 5-5"/>',addp:'<circle cx="10" cy="8" r="3.4"/><path d="M4 20c.7-3.6 3.2-5.6 6-5.6 1.4 0 2.6.4 3.6 1.1M18 13v6M15 16h6"/>',
 wallet:'<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M16 14.5h1.5M6.5 6l9-2.5 1 2.5"/>',smile:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.2c1.8 2 5.2 2 7 0M9 9.8h.01M15 9.8h.01"/>',
 star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.01"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
 send:'<path d="M4 12l16-7-6 16-3-6.5z"/><path d="M11 14.5L20 5"/>',io:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',in:'<path d="M17 7L7 17M7 9v8h8"/>',out:'<path d="M7 17L17 7M9 7h8v8"/>',
 card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h4"/>',bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',fam:'<circle cx="8" cy="9" r="2.8"/><circle cx="16.5" cy="10" r="2.2"/><path d="M3 19c.6-3 2.6-4.8 5-4.8s4.4 1.8 5 4.8M14 15c2.6-.6 5.2.8 6 4"/>',
 chart:'<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',edit:'<path d="M14 5l5 5-9 9H5v-5z"/>',
 check:'<path d="M6 12.5l4 4L18 8"/>',folder:'<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
 sliders:'<path d="M5 6h9M18 6h1M5 12h3M12 12h7M5 18h11M20 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'};
const I=(k,c)=>`<svg class="ccs-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- 外壳 DOM ---------- */
const S={tab:'list',q:'',open:false,xTab:'posts',igTab:'grid',cg:'all',stCat:'all',stSel:null,wFilter:'all',bTab:'list'};
const root=document.createElement('div');root.id='ccsShell';root.className='ccs';root.hidden=true;
root.innerHTML=`<div class="ccs-main" id="ccsMain"></div>
<nav class="ccs-tabbar" id="ccsTabbar">${[['list','列表','chat'],['contacts','通讯录','col'],['moments','朋友圈','leaf'],['me','我的','user']].map(([k,n,ic])=>`<button type="button" data-tab="${k}">${I(ic)}<span>${n}</span><i class="ccs-badge" hidden></i></button>`).join('')}</nav>
<div class="ccs-subs" id="ccsSubs"></div><div class="ccs-sheets" id="ccsSheets"></div>
<input type="file" id="ccsFile" hidden>`;
const modApp=document.getElementById('moduleApp');
vp.insertBefore(root,modApp||null);
const main=root.querySelector('#ccsMain'),subs=root.querySelector('#ccsSubs'),sheets=root.querySelector('#ccsSheets'),fileIn=root.querySelector('#ccsFile');
root.addEventListener('scroll',e=>{const t=e.target;if(!t.classList||!t.classList.contains('ccs-scroll'))return;const host=t.closest('.ccs-sub')||main;host.classList.toggle('scrolled',t.scrollTop>8)},true);
const skinStyle=document.createElement('style');skinStyle.id='ccsSkinCss';document.head.appendChild(skinStyle);

root.querySelector('#ccsTabbar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;if(S.tab===b.dataset.tab){const sc=main.querySelector('.ccs-scroll');if(sc)sc.scrollTo({top:0,behavior:'smooth'});return}S.tab=b.dataset.tab;S.q='';render()});

function openShell(tab){D();if(tab)S.tab=tab;S.open=true;root.hidden=false;requestAnimationFrame(()=>root.classList.add('on'));render()}
function closeShell(){root.classList.remove('on');S.open=false;closeAllSheets();setTimeout(()=>{if(!S.open){root.hidden=true;subs.innerHTML=''}},280)}

function applySkin(){const k=D().skin;let css='';
  const bgRule=(sel,s)=>{let r='';if(s.bgColor)r+=`background-color:${s.bgColor}!important;`;if(s.bg)r+=`background-image:url("${String(s.bg).replace(/"/g,'%22')}")!important;background-size:cover!important;background-position:center!important;`;return r?`${sel}{${r}}`:''};
  css+=bgRule('#ccsShell .ccs-page[data-p="list"]',k.list);css+=bgRule('#ccsShell .ccs-page[data-p="contacts"]',k.contacts);css+=bgRule('#ccsShell .ccs-page[data-p="moments"] .ccs-x-body',k.moments);css+=bgRule('#ccsShell .ccs-page[data-p="me"]',k.me);
  if(k.list.alpha!=null)css+=`#ccsShell .ccs-page[data-p="list"]{--box-a:${k.list.alpha}}`;
  if(k.moments.accent==='#2f6233')k.moments.accent='#48484a';if(k.moments.accent)css+=`#phoneViewport #ccsShell{--xa:${k.moments.accent}}`;
  for(const t of ['list','contacts','moments','me'])if(k[t].css)css+='\n'+String(k[t].css).replace(/<\/?style/gi,'');
  skinStyle.textContent=css;
  root.dataset.avl=k.list.avatar||'circle';root.dataset.en=k.list.en===false?'0':'1';root.dataset.ct=k.contacts.layout||'grid';root.dataset.cs=k.contacts.shape||'arch';root.dataset.cc=k.contacts.cols||3;root.dataset.csub=k.contacts.sub===false?'0':'1';
  root.dataset.xv=k.moments.views===false?'0':'1';root.dataset.xacc=k.moments.accent?'1':'0';root.dataset.ring=k.me.ring||'grey';root.dataset.script=k.list.script===false?'0':'1';
}

function render(){if(!S.open)return;D();applySkin();
  root.querySelectorAll('#ccsTabbar [data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===S.tab));
  const old=main.querySelector('.ccs-scroll');const keep=old&&old.dataset.p===S.tab?old.scrollTop:0;
  ({list:rList,contacts:rContacts,moments:rMoments,me:rMe})[S.tab]();
  const sc=main.querySelector('.ccs-scroll');if(sc&&keep)sc.scrollTop=keep;main.classList.toggle('scrolled',!!(sc&&sc.scrollTop>8));
  updBadge();}
function updBadge(){const n=D().contacts.filter(id=>!D().hidden.includes(id)).reduce((a,id)=>a+unread(id),0);const b=root.querySelector('[data-tab="list"] .ccs-badge');b.hidden=!n;b.textContent=n>99?'99+':n}

/* 页头：古典花体 + 小字 */
function head(latin,cn,plus){return `<header class="ccs-hd"><button type="button" class="ccs-circ" data-act="exit" aria-label="返回桌面">${I('back')}</button>
  <div class="ccs-ttl"><i>${latin} —</i><small>${cn}</small></div>${plus?`<button type="button" class="ccs-circ" data-act="add" aria-label="添加联系人">${I('plus')}</button>`:'<span class="ccs-circ ghost"></span>'}</header>`}
function commonActs(el){el.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;
  if(a.dataset.act==='exit')closeShell();else if(a.dataset.act==='add')openAddSheet()})}

/* ================= 列表 ================= */
function listIds(){const d=D();return d.contacts.filter(id=>charById(id)&&!d.hidden.includes(id))}
function rList(){const d=D();
  main.innerHTML=`<div class="ccs-page ccs-scroll" data-p="list">${head('Epistulae','LETTERS · 列表',true)}
  <label class="ccs-search">${I('search')}<input type="search" id="ccsQ" placeholder="搜索聊天记录 / 联系人" value="${E(S.q)}" autocomplete="off"><em>Quaere</em></label>
  <div id="ccsListBody"></div><p class="ccs-foot"><i>a canopy of small things —</i></p></div>`;
  const pg=main.firstElementChild;commonActs(pg);
  const q=pg.querySelector('#ccsQ');q.addEventListener('input',()=>{S.q=q.value;listBody()});
  listBody();}
function rowHTML(id){const d=D(),m=lastMsg(id),u=unread(id),sk=d.rowSkin[id]||{},bl=cv(id).blocked;
  const st=(sk.bg?`background-image:url('${E(sk.bg)}');background-size:cover;background-position:center;`:'')+(sk.color?`background-color:${E(sk.color)};`:'')+(sk.ink?`color:${E(sk.ink)};`:'');
  const pinned=d.pins.includes(id);
  return `<div class="ccs-sw" data-id="${E(id)}"><div class="ccs-acts">
    <button type="button" data-sw="clear">${I('trash')}<span>清除聊天</span></button><button type="button" data-sw="skin">${I('brush')}<span>美化</span></button>
    <button type="button" data-sw="pin">${I('pin')}<span>${pinned?'取消置顶':'置顶'}</span></button><button type="button" data-sw="hide">${I('eyeoff')}<span>隐藏</span></button></div>
    <div class="ccs-row ${st?'skinned':''}" style="${st}">${avHTML(id)}<div class="ccs-rm"><div class="ccs-r1"><b>${E(name(id))}</b>${bl?'<em class="ccs-blk">已拉黑</em>':''}<time>${E(listTime(m))}</time></div>
    <div class="ccs-r2"><p>${E(preview(id)||'开始聊天吧')}</p>${u?`<i class="ccs-un">${u>99?'99+':u}</i>`:''}</div><div class="ccs-r3">${E(enLine(id,m))}</div></div></div></div>`}
function listBody(){const d=D(),b=main.querySelector('#ccsListBody');if(!b)return;const q=S.q.trim().toLowerCase();
  if(q){const ids=d.contacts.filter(id=>charById(id));
    const cs=ids.filter(id=>{const c=charById(id),w=wx(id);return [name(id),c.name,w.wxid,w.wxname,cv(id).remark].some(x=>String(x||'').toLowerCase().includes(q))});
    const hits=[];(PD().chatHistory||[]).forEach(m=>{const id=m.charId||PD().activeCharId;if(!ids.includes(id))return;const t=String(m.text||'');if(t.toLowerCase().includes(q))hits.push({id,m,t})});
    hits.reverse();
    const hl=t=>{const i=t.toLowerCase().indexOf(q);if(i<0)return E(t.slice(0,40));const s=Math.max(0,i-10);return (s?'…':'')+E(t.slice(s,i))+'<mark>'+E(t.slice(i,i+q.length))+'</mark>'+E(t.slice(i+q.length,i+q.length+28))};
    b.innerHTML=`<div class="ccs-sec"><span>联系人</span><em>Amici</em></div><div class="ccs-box">${cs.length?cs.map(id=>`<button type="button" class="ccs-hit" data-open="${E(id)}">${avHTML(id,'s')}<div><b>${E(name(id))}</b><small>微信号：${E(wx(id).wxid)}${d.hidden.includes(id)?' · 已隐藏':''}</small></div></button>`).join(''):'<p class="ccs-empty">没有匹配的联系人</p>'}</div>
      <div class="ccs-sec"><span>聊天记录</span><em>Litterae · ${hits.length}</em></div><div class="ccs-box">${hits.length?hits.slice(0,60).map(h=>`<button type="button" class="ccs-hit" data-open="${E(h.id)}">${avHTML(h.id,'s')}<div><b>${E(name(h.id))}<time>${E(listTime(h.m))}</time></b><small>${hl(h.t)}</small></div></button>`).join(''):'<p class="ccs-empty">没有找到包含「'+E(S.q.trim())+'」的聊天记录</p>'}</div>`;
    b.querySelectorAll('[data-open]').forEach(x=>x.onclick=()=>openConvo(x.dataset.open));return}
  const ids=listIds().sort((a,b)=>(msgMs(lastMsg(b))||+(lastMsg(b)||{}).id||0)-(msgMs(lastMsg(a))||+(lastMsg(a)||{}).id||0));
  const pins=ids.filter(id=>d.pins.includes(id)),rest=ids.filter(id=>!d.pins.includes(id));
  b.innerHTML=(pins.length?`<div class="ccs-sec"><span>I · 置顶</span><em>Fixa</em></div><div class="ccs-box">${pins.map(rowHTML).join('')}</div>`:'')+
    `<div class="ccs-sec"><span>${pins.length?'II':'I'} · 普通</span><em>Communia</em></div><div class="ccs-box">${rest.length?rest.map(rowHTML).join(''):`<p class="ccs-empty">${ids.length?'都在置顶里了':d.contacts.some(id=>charById(id))?'聊天都隐藏了 · 下面可以找回':'还没有联系人 · 点右上角 ＋ 从档案添加'}</p>`}</div>`+
    (d.hidden.length?`<button type="button" class="ccs-hidlink" id="ccsHidLink">${I('eyeoff')} 已隐藏 ${d.hidden.filter(id=>charById(id)).length} 个聊天</button>`:'');
  const hl=b.querySelector('#ccsHidLink');hl&&(hl.onclick=()=>push(pHidden));
  bindSwipe(b);}
let swOpen=null;
function bindSwipe(b){const W=252;
  b.querySelectorAll('.ccs-sw').forEach(sw=>{const row=sw.querySelector('.ccs-row');let x0=0,y0=0,dx=0,mode=0,base=0,moved=false;
    const set=(v,anim)=>{row.style.transition=anim?'transform .26s cubic-bezier(.2,.9,.3,1)':'none';row.style.transform=v?`translateX(${v}px)`:''};
    row.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;mode=0;moved=false;base=swOpen===sw?-W:0;if(swOpen&&swOpen!==sw){closeSw()}});
    row.addEventListener('pointermove',e=>{if(e.buttons===0&&e.pointerType==='mouse')return;dx=e.clientX-x0;const dy=e.clientY-y0;
      if(!mode){if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.2){mode=1;try{row.setPointerCapture(e.pointerId)}catch(_){}}else if(Math.abs(dy)>10){mode=2}}
      if(mode===1){moved=true;e.preventDefault();set(Math.max(-W-30,Math.min(0,base+dx)))}});
    const end=()=>{if(mode===1){const v=base+dx;if(v<-W/2){set(-W,true);swOpen=sw;sw.classList.add('open')}else{set(0,true);if(swOpen===sw)swOpen=null;sw.classList.remove('open')}}mode=0};
    row.addEventListener('pointerup',end);row.addEventListener('pointercancel',end);
    row.addEventListener('click',()=>{if(moved){moved=false;return}if(swOpen){closeSw();return}openConvo(sw.dataset.id)});
    sw.querySelectorAll('[data-sw]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();swAct(btn.dataset.sw,sw.dataset.id)});
  });}
function closeSw(){if(!swOpen)return;const r=swOpen.querySelector('.ccs-row');r.style.transition='transform .26s cubic-bezier(.2,.9,.3,1)';r.style.transform='';swOpen.classList.remove('open');swOpen=null}
function swAct(a,id){const d=D();closeSw();
  if(a==='pin'){const i=d.pins.indexOf(id);if(i>=0)d.pins.splice(i,1);else d.pins.unshift(id);save('pins');listBody();toast(i>=0?'已取消置顶':'已置顶')}
  else if(a==='hide'){if(!d.hidden.includes(id))d.hidden.push(id);save('hidden');listBody();updBadge();toast('已隐藏 · 在通讯录点开或「已隐藏」里可以找回')}
  else if(a==='clear'){confirmDo('清除聊天',`确定清除与「${name(id)}」的全部聊天记录吗？此操作不可恢复。`,()=>{const act=PD().activeCharId;PD().chatHistory=(PD().chatHistory||[]).filter(m=>(m.charId||act)!==id);d.seen[id]=0;save('clear');
    try{window.dispatchEvent(new CustomEvent('sc-convo-change',{detail:{charId:id}}))}catch(e){}listBody();updBadge();toast('聊天记录已清除')})}
  else if(a==='skin')openRowSkin(id);}
function openRowSkin(id){const d=D(),sk=d.rowSkin[id]||{};const cols=['','#ecebe6','#e3e6e1','#dcdcd8','#efe9df','#2b2b2b','#1c1c1e'];
  sheet(`<div class="ccs-sh-h"><b>美化这一行</b><i>Ornamentum</i></div><p class="ccs-sh-p">给「${E(name(id))}」这一行换底色或底图，只影响列表里的这一行。</p>
   <div class="ccs-swatches">${cols.map(c=>`<button type="button" data-c="${c}" class="${(sk.color||'')===c?'on':''}" style="${c?`background:${c}`:''}">${c?'':'无'}</button>`).join('')}</div>
   <div class="ccs-field"><span>底图链接</span><input id="rsUrl" placeholder="https://… 或点下方上传" value="${E(sk.bg&&!String(sk.bg).startsWith('data:')?sk.bg:'')}"></div>
   <div class="ccs-btns"><button type="button" class="ccs-btn" id="rsUp">上传图片</button><button type="button" class="ccs-btn" id="rsReset">恢复默认</button><button type="button" class="ccs-btn pri" id="rsOk">完成</button></div>`,sh=>{
    let cur={...sk};sh.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cur.color=b.dataset.c;cur.ink=/^#[0-3]/.test(b.dataset.c)?'#f2f2ee':'';sh.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b))});
    sh.querySelector('#rsUp').onclick=()=>pickImage(640,.8).then(u=>{cur.bg=u;toast('已选择图片，点完成保存')}).catch(()=>{});
    sh.querySelector('#rsReset').onclick=()=>{delete d.rowSkin[id];save('rowSkin');closeSheet(sh);listBody()};
    sh.querySelector('#rsOk').onclick=()=>{const u=sh.querySelector('#rsUrl').value.trim();if(u)cur.bg=u;d.rowSkin[id]=cur;save('rowSkin');closeSheet(sh);listBody()}})}

/* ---------- 打开对话 ---------- */
function openConvo(id){const d=D();if(!charById(id))return toast('这个档案已被删除');
  const h=d.hidden.indexOf(id);if(h>=0){d.hidden.splice(h,1)}if(!d.contacts.includes(id))d.contacts.push(id);
  PD().activeCharId=id;markSeen(id);closeSw();
  if(window.scConvo&&typeof scConvo.open==='function'){try{scConvo.open(id);return}catch(e){console.error('[ccs] scConvo.open',e)}}
  window.__ccsDirect=true;try{window.openModuleApp('chat')}finally{window.__ccsDirect=false}}

/* ---------- 添加联系人（底部弹窗） ---------- */
function openAddSheet(){
  sheet(`<div class="ccs-sh-h"><b>添加联系人</b><i>Adde amicum</i></div>
   <label class="ccs-search in-sheet">${I('search')}<input type="search" id="addQ" placeholder="搜索微信号 / 角色名字" autocomplete="off"></label>
   ${window.charImport?`<div class="ccs-box"><button type="button" class="ccs-hit" id="addNewChar"><span class="ccs-av m"><b>＋</b></span><div><b>新建角色</b><small>填写资料，或选择文件 / 酒馆卡导入</small></div></button></div>`:''}
   <div class="ccs-sec small"><span>档案中的角色</span><em>Dossier</em></div><div class="ccs-box" id="addRes"></div>`,sh=>{
    const q=sh.querySelector('#addQ'),res=sh.querySelector('#addRes');
    const nb=sh.querySelector('#addNewChar');if(nb)nb.onclick=()=>{closeSheet(sh);charImport.open(null,{addContact:true,onSave:c=>{render();toast(`已添加「${wx(c.id).wxname}」到通讯录`)}})};
    const draw=()=>{const k=q.value.trim().toLowerCase(),d=D();
      const L=chars().filter(c=>{if(!k)return true;const w=wx(c.id);return [c.name,w.wxid,w.wxname,c.tag].some(x=>String(x||'').toLowerCase().includes(k))});
      res.innerHTML=L.length?L.map(c=>{const w=wx(c.id),has=d.contacts.includes(c.id);return `<div class="ccs-addr">${avHTML(c.id,'m')}<div class="ccs-addm"><b>${E(w.wxname)}</b><small>微信号：${E(w.wxid)}</small>${c.tag?`<small class="t">${E(c.tag)}</small>`:''}</div>
        <button type="button" class="ccs-addb ${has?'done':''}" data-add="${E(c.id)}">${has?'发消息':'添加'}</button></div>`}).join(''):`<p class="ccs-empty">没有找到「${E(q.value.trim())}」<br><small>可以先去「档案」新建这个角色</small></p>`;
      res.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const id=b.dataset.add,d=D();if(d.contacts.includes(id)){closeSheet(sh);openConvo(id);return}
        d.contacts.push(id);d.seen[id]=maxId(id);save('contacts');toast(`已添加「${wx(id).wxname}」到通讯录`);draw();render()})};
    q.addEventListener('input',draw);draw();setTimeout(()=>q.focus(),320)},{tall:true})}

/* ---------- 底部弹窗 / 子页面 基础 ---------- */
function sheet(html,mount,opt){opt=opt||{};const w=document.createElement('div');w.className='ccs-sheetwrap';
  w.innerHTML=`<div class="ccs-mask"></div><div class="ccs-sheet ${opt.tall?'tall':''}"><i class="ccs-grab"></i><div class="ccs-sheet-in">${html}</div></div>`;
  sheets.appendChild(w);const sh=w.querySelector('.ccs-sheet');sh._wrap=w;
  requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));
  w.querySelector('.ccs-mask').onclick=()=>closeSheet(sh);
  let y0=null;const g=w.querySelector('.ccs-grab');
  sh.addEventListener('pointerdown',e=>{if(e.target===g||e.target.closest('.ccs-sh-h')){y0=e.clientY;try{sh.setPointerCapture(e.pointerId)}catch(_){}}});
  sh.addEventListener('pointermove',e=>{if(y0==null)return;const dy=Math.max(0,e.clientY-y0);sh.style.transition='none';sh.style.transform=`translateY(${dy}px)`});
  sh.addEventListener('pointerup',e=>{if(y0==null)return;const dy=e.clientY-y0;y0=null;sh.style.transition='';sh.style.transform='';if(dy>90)closeSheet(sh)});
  if(mount)mount(sh);return sh}
function closeSheet(sh){const w=sh&&sh._wrap;if(!w)return;w.classList.remove('on');setTimeout(()=>w.remove(),300)}
function closeAllSheets(){sheets.querySelectorAll('.ccs-sheetwrap').forEach(w=>{w.classList.remove('on');setTimeout(()=>w.remove(),300)})}
function push(fn,arg){const el=document.createElement('section');el.className='ccs-sub';subs.appendChild(el);el._fn=fn;el._arg=arg;fn(el,arg);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));return el}
function pop(el){el=el||subs.lastElementChild;if(!el)return;el.classList.remove('on');setTimeout(()=>el.remove(),300);if(el._ext){root.classList.remove('over');if(!el._ext.wasOpen){closeShell();return}}const prev=el.previousElementSibling;if(prev&&prev._fn)refreshSub(prev);else render()}
function refreshSub(el){const sc=el.querySelector('.ccs-scroll');const t=sc?sc.scrollTop:0;el._fn(el,el._arg);const n=el.querySelector('.ccs-scroll');if(n)n.scrollTop=t}
function subHead(t,latin,right){return `<header class="ccs-shd"><button type="button" class="ccs-circ" data-pop aria-label="返回">${I('back')}</button><div class="ccs-ttl c"><b>${t}</b>${latin?`<i>${latin}</i>`:''}</div>${right||'<span class="ccs-circ ghost"></span>'}</header>`}
function bindPop(el){el.querySelectorAll('[data-pop]').forEach(b=>b.onclick=()=>pop(el))}

/* ---------- 图片读取（png/jpg/gif/webp/heic 尝试） ---------- */
function pickImage(max,q,multiple,accept){return new Promise((res,rej)=>{fileIn.value='';fileIn.multiple=!!multiple;fileIn.accept=accept||'image/*,.heic,.heif,.avif,.bmp,.svg,.ico,.tif,.tiff';
  fileIn.onchange=async()=>{const fs=[...fileIn.files];if(!fs.length)return rej();if(multiple){res(fs);return}try{res(await readImg(fs[0],max,q))}catch(e){toast(e.message||'这张图片无法读取');rej(e)}};fileIn.click()})}
function fileToURL(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)})}
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
async function readImg(f,max,q,keepGif){max=max||800;q=q||.82;const raw=await fileToURL(f);const isGif=/gif/i.test(f.type)||/\.gif$/i.test(f.name);
  if(keepGif&&isGif&&f.size<600*1024)return raw;
  if(/svg/i.test(f.type)&&f.size<200*1024)return raw;
  let src=null,w,h;
  try{const im=await loadImg(raw);src=im;w=im.naturalWidth;h=im.naturalHeight}catch(e){
    try{const bm=await createImageBitmap(f);src=bm;w=bm.width;h=bm.height}catch(e2){throw new Error(/heic|heif/i.test(f.name+f.type)?'这台设备的浏览器解不开 HEIC，请在相册里「拷贝」后另存为 JPG 再导入':'无法识别这个图片文件')}}
  const s=Math.min(1,max/Math.max(w,h));const cw=Math.max(1,Math.round(w*s)),ch=Math.max(1,Math.round(h*s));
  const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;cv.getContext('2d').drawImage(src,0,0,cw,ch);
  let out=cv.toDataURL('image/webp',q);if(!out.startsWith('data:image/webp'))out=cv.toDataURL('image/png');if(out.length>raw.length&&!/heic|heif/i.test(f.name+f.type)&&raw.length<400*1024)return raw;return out}

/* ================= 通讯录 ================= */
const groups=()=>D().groups;
const groupOf=id=>cv(id).group||'';
function setGroup(id,g){const p=PD();p.chatConvo=p.chatConvo||{};let s=null;try{if(window.scConvo&&scConvo.settings)s=scConvo.settings(id)}catch(e){}if(!s)s=p.chatConvo[id]=p.chatConvo[id]||{};s.group=g||'';save('group');
  try{window.dispatchEvent(new CustomEvent('sc-convo-change',{detail:{charId:id}}))}catch(e){}}
let pyCol=null;try{pyCol=new Intl.Collator('zh-Hans-CN-u-co-pinyin')}catch(e){}
const PYB='阿八嚓哒妸发旮哈讥讥咔垃妈拿噢妑七呥撒它穵穵穵夕丫帀',PYL='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function pyInit(s){const ch=String(s||'').trim()[0]||'';if(!ch)return '#';if(/[a-z]/i.test(ch))return ch.toUpperCase();if(!/[\u3400-\u9fff]/.test(ch)||!pyCol)return '#';
  let r='#';for(let i=0;i<26;i++){if('IUV'.includes(PYL[i]))continue;if(pyCol.compare(ch,PYB[i])>=0)r=PYL[i];else break}return r}
function ctSub(id){const c=charById(id)||{};const t=String(c.tag||'').trim();if(t)return t;const p=String(c.persona||'').replace(/\s+/g,' ').trim();return p?p.slice(0,40):'微信号 '+wx(id).wxid}
function rContacts(){const d=D();const ids=d.contacts.filter(id=>charById(id)).sort((a,b)=>pyCol?pyCol.compare(name(a),name(b)):0);
  if(S.cg!=='all'&&S.cg!=='none'&&!groups().some(g=>g.name===S.cg))S.cg='all';
  const ungr=id=>!groupOf(id)||!groups().some(g=>g.name===groupOf(id));
  const cg=S.cg;const inG=id=>cg==='all'?true:cg==='none'?ungr(id):groupOf(id)===cg;
  const q=String(S.cq||'').trim().toLowerCase();
  const hitQ=id=>{if(!q)return true;const c=charById(id)||{},w=wx(id);return [name(id),c.name,w.wxid,w.wxname,c.tag,cv(id).remark].some(x=>String(x||'').toLowerCase().includes(q))};
  const shown=ids.filter(id=>inG(id)&&hitQ(id));const act=PD().activeCharId;
  const gs=groups().map(g=>({k:g.name,n:g.name,c:ids.filter(id=>groupOf(id)===g.name).length})).filter(g=>g.c>0);
  const nUn=ids.filter(ungr).length;
  const segs=gs.length?[{k:'all',n:'全部',c:ids.length},...gs,...(nUn?[{k:'none',n:'未分组',c:nUn}]:[])]:[];
  const m=me();
  const row=id=>{const tags=[id===act?'<em>当前</em>':'',d.hidden.includes(id)?'<em>已隐藏</em>':'',cv(id).blocked?'<em>已拉黑</em>':''].join('');
    return `<button type="button" class="ccs-ctr" data-c="${E(id)}">${avHTML(id,'ct')}<span class="ccs-ctm"><b>${E(name(id))}${tags}</b><small>${E(ctSub(id))}</small></span></button>`};
  const many=shown.length>=8&&!q;let body='';const letters=[];
  if(!shown.length)body=`<p class="ccs-ct-empty">${!ids.length?'还没有联系人<br>点右上角 ＋ 从档案添加':q?'没有找到「'+E(S.cq.trim())+'」':'这个分组还没有人<br>点开好友可以设置分组'}</p>`;
  else if(many){const by={};shown.forEach(id=>{const L=pyInit(name(id));(by[L]=by[L]||[]).push(id)});
    const keys=Object.keys(by).sort((a,b)=>a==='#'?1:b==='#'?-1:a.localeCompare(b));
    body=keys.map(L=>{letters.push(L);return `<div class="ccs-ctl" id="ccsL-${L==='#'?'_':L}">${L}</div><div class="ccs-ctg">${by[L].map(row).join('')}</div>`}).join('')}
  else body=`<div class="ccs-ctg">${shown.map(row).join('')}</div>`;
  main.innerHTML=`<div class="ccs-page ccs-scroll ccs-ctp" data-p="contacts">
   <div class="ccs-ct-top"><button type="button" class="ccs-ct-ib" data-act="exit" aria-label="返回桌面">${I('back')}</button><span class="ccs-ct-mini">通讯录</span>
    <button type="button" class="ccs-ct-ib" data-gman aria-label="分组">${I('sliders')}</button><button type="button" class="ccs-ct-ib" data-act="add" aria-label="添加联系人">${I('plus')}</button></div>
   <h1 class="ccs-ct-h">通讯录</h1>
   <label class="ccs-ct-q">${I('search')}<input type="search" id="ctQ" placeholder="搜索" value="${E(S.cq||'')}" autocomplete="off"></label>
   <button type="button" class="ccs-ct-me" data-me>${avHTML('me','ctme')}<span class="ccs-ctm"><b>${E(m.name||'我')}</b><small>我的名片</small></span>${I('back','r')}</button>
   ${segs.length?`<div class="ccs-ct-seg">${segs.map(s=>`<button type="button" class="${cg===s.k?'on':''}" data-g="${E(s.k)}">${E(s.n)}<i>${s.c}</i></button>`).join('')}</div>`:''}
   <div class="ccs-ct-list">${body}</div>
   ${shown.length?`<p class="ccs-ct-foot">${shown.length} 位联系人</p>`:''}
   </div>${letters.length>3?`<nav class="ccs-ct-idx">${letters.map(L=>`<button type="button" data-l="${L==='#'?'_':L}">${L}</button>`).join('')}</nav>`:''}`;
  const pg=main.firstElementChild;commonActs(pg);
  const qi=pg.querySelector('#ctQ');qi.addEventListener('input',()=>{S.cq=qi.value;const p=qi.selectionStart;rContacts();const n=main.querySelector('#ctQ');n.focus();try{n.setSelectionRange(p,p)}catch(e){}});
  pg.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{S.cg=b.dataset.g;rContacts()});
  pg.querySelector('[data-gman]').onclick=groupManage;
  pg.querySelector('[data-me]').onclick=()=>{S.tab='me';render()};
  main.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const t=pg.querySelector('#ccsL-'+b.dataset.l);if(t)pg.scrollTo({top:t.offsetTop-8,behavior:'smooth'})});
  pg.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>contactSheet(b.dataset.c));}
function groupEdit(g){sheet(`<div class="ccs-sh-h"><b>${g?'重命名分组':'新建分组'}</b><i>Classis</i></div><div class="ccs-field"><span>分组名称</span><input id="gName" maxlength="10" placeholder="例如：挚友" value="${E(g?g.name:'')}"></div><div class="ccs-btns"><button type="button" class="ccs-btn pri wide" id="gOk">${g?'保存':'创建'}</button></div>`,sh=>{
  const inp=sh.querySelector('#gName');setTimeout(()=>inp.focus(),300);sh.querySelector('#gOk').onclick=()=>{const v=inp.value.trim();if(!v)return toast('请输入分组名');if(groups().some(x=>x.name===v&&x!==g))return toast('已有同名分组');
    if(g){const old=g.name;g.name=v;D().contacts.forEach(id=>{if(groupOf(id)===old)setGroup(id,v)});if(S.cg===old)S.cg=v}else groups().push({id:uid('g'),name:v});save('groups');closeSheet(sh);render()}})}
function groupManage(){sheet(`<div class="ccs-sh-h"><b>管理分组</b><i>Classes</i></div><div class="ccs-box" id="gList"></div><div class="ccs-btns"><button type="button" class="ccs-btn wide" id="gNew">${I('plus')} 新建分组</button></div>`,sh=>{
  const draw=()=>{const L=sh.querySelector('#gList');L.innerHTML=groups().length?groups().map((g,i)=>`<div class="ccs-li"><b>${E(g.name)}</b><small>${D().contacts.filter(id=>groupOf(id)===g.name).length} 人</small><button type="button" class="ccs-mini" data-ren="${i}">重命名</button><button type="button" class="ccs-mini red" data-del="${i}">删除</button></div>`).join(''):'<p class="ccs-empty">还没有分组</p>';
    L.querySelectorAll('[data-ren]').forEach(b=>b.onclick=()=>{closeSheet(sh);groupEdit(groups()[+b.dataset.ren])});
    L.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const g=groups()[+b.dataset.del];confirmDo('删除分组',`删除「${g.name}」？组里的好友会变成未分组，不会被删除。`,()=>{D().contacts.forEach(id=>{if(groupOf(id)===g.name)setGroup(id,'')});groups().splice(groups().indexOf(g),1);if(S.cg===g.name)S.cg='all';save('groups');draw();render()})})};
  draw();sh.querySelector('#gNew').onclick=()=>{closeSheet(sh);groupEdit(null)}})}
function contactSheet(id){const c=charById(id);if(!c)return;const w=wx(id),s=cv(id);
  sheet(`<div class="ccs-cardsheet">${avHTML(id,'cs')}<h3>${E(name(id))}</h3>${enName(id)&&enName(id)!==name(id)?`<p class="ccs-cs-en"><i>${E(enName(id))}</i></p>`:'<p class="ccs-cs-en"></p>'}
   <div class="ccs-kv"><span>微信号</span><b>${E(w.wxid)}</b></div><div class="ccs-kv"><span>微信名</span><b>${E(w.wxname)}</b></div>${c.phone?`<div class="ccs-kv"><span>电话</span><b>${E(c.phone)}</b></div>`:''}${s.remark?`<div class="ccs-kv"><span>备注</span><b>${E(s.remark)}</b></div>`:''}<div class="ccs-kv"><span>身份</span><b>${E(c.tag||'—')}</b></div>${window.charImport&&charImport.kvHTML?charImport.kvHTML(c):''}
   <div class="ccs-sec small"><span>好友分组</span><em>Classis</em></div><div class="ccs-chips wrap">${groups().map(g=>`<button type="button" class="ccs-chip ${groupOf(id)===g.name?'on':''}" data-sg="${E(g.name)}">${E(g.name)}</button>`).join('')}<button type="button" class="ccs-chip ${!groupOf(id)?'on':''}" data-sg="">未分组</button></div>
   <div class="ccs-btns"><button type="button" class="ccs-btn pri" id="csMsg">${I('chat')} 发消息</button><button type="button" class="ccs-btn" id="csArc">${I('book')} 查看档案</button></div>
   ${window.charImport?'<button type="button" class="ccs-link" id="csEdit">编辑资料</button>':''}<button type="button" class="ccs-link red" id="csDel">从通讯录移除</button></div>`,sh=>{
    const ce=sh.querySelector('#csEdit');if(ce)ce.onclick=()=>{closeSheet(sh);charImport.open(id,{onSave:()=>{render();contactSheet(id)}})};
    sh.querySelectorAll('[data-sg]').forEach(b=>b.onclick=()=>{setGroup(id,b.dataset.sg);sh.querySelectorAll('[data-sg]').forEach(x=>x.classList.toggle('on',x===b));render()});
    sh.querySelector('#csMsg').onclick=()=>{closeSheet(sh);openConvo(id)};
    sh.querySelector('#csArc').onclick=()=>{closeSheet(sh);PD().activeCharId=id;save();try{window.openModuleApp('archive')}catch(e){}};
    sh.querySelector('#csDel').onclick=()=>confirmDo('移除联系人',`把「${name(id)}」从通讯录移除？聊天记录和档案都会保留，之后可以再从 ＋ 添加回来。`,()=>{removeContact(id);closeSheet(sh)})},{tall:true})}
function removeContact(id){const d=D();['contacts','pins','hidden'].forEach(k=>{const i=d[k].indexOf(id);if(i>=0)d[k].splice(i,1)});delete d.rowSkin[id];save('contacts');render()}

/* ================= 朋友圈（X 个人主页） ================= */
const me=()=>D().profile;
const xTime=ts=>{const s=Math.max(1,Math.floor((Date.now()-ts)/1000));if(s<60)return s+'s';if(s<3600)return Math.floor(s/60)+'m';if(s<86400)return Math.floor(s/3600)+'h';const d=new Date(ts),n=new Date();return (d.getFullYear()!==n.getFullYear()?d.getFullYear()+'年':'')+(d.getMonth()+1)+'月'+d.getDate()+'日'};
const xFull=ts=>{const d=new Date(ts),h=d.getHours();return `${h<12?'上午':'下午'}${(h%12)||12}:${pad(d.getMinutes())} · ${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`};
const author=a=>a==='me'?{name:me().name,handle:me().handle}:{name:name(a),handle:wx(a).wxid};
function xMedia(imgs){if(!imgs||!imgs.length)return '';const n=Math.min(4,imgs.length);return `<div class="ccs-xm n${n}">${imgs.slice(0,4).map(u=>`<span style="background-image:url('${E(u)}')"></span>`).join('')}</div>`}
function xActs(p,big){const on=(k,c)=>p[k]?c:'';return `<div class="ccs-xa ${big?'big':''}">
  <button type="button" data-x="reply">${I('reply')}<span>${p.replies.length||''}</span></button>
  <button type="button" data-x="repost" class="${on('reposted','rp')}">${I('repost')}<span>${(p.reposts||0)||''}</span></button>
  <button type="button" data-x="like" class="${on('liked','lk')}">${I('heart')}<span>${(p.likes||0)?fmtNum(p.likes):''}</span></button>
  ${big?'':`<button type="button" data-x="views" class="xv">${I('views')}<span>${fmtNum(p.views||0)}</span></button>`}
  <span class="ccs-xa-r"><button type="button" data-x="bm" class="${on('bookmarked','bk')}">${I('bm')}</button><button type="button" data-x="share">${I('share')}</button></span></div>`}
function postHTML(p,opt){const a=author(p.author);opt=opt||{};
  return `<article class="ccs-xp" data-pid="${E(p.id)}">${p.pinned&&!opt.noPin?`<div class="ccs-xpin">${I('pin')}<span>已置顶</span></div>`:''}${opt.rt?`<div class="ccs-xpin">${I('repost')}<span>你已转帖</span></div>`:''}
   <div class="ccs-xrow">${avHTML(p.author,'x')}<div class="ccs-xc"><div class="ccs-xh"><b>${E(a.name)}</b><span>@${E(a.handle)} · ${xTime(p.ts)}</span><button type="button" class="ccs-xmore" data-x="more">${I('dots')}</button></div>
   ${opt.replyTo?`<div class="ccs-xrt">回复 <em>@${E(opt.replyTo)}</em></div>`:''}<div class="ccs-xt">${E(p.text).replace(/\n/g,'<br>').replace(/(#[^\s#<]+)/g,'<em>$1</em>')}</div>${xMedia(p.imgs)}${xActs(p)}</div></div></article>`}
function rMoments(){const d=D(),m=me();const posts=d.moments.slice().sort((a,b)=>(b.pinned-a.pinned)||(b.ts-a.ts));
  const myReplies=[];d.moments.forEach(p=>p.replies.forEach(r=>{if(r.author==='me')myReplies.push({p,r})}));myReplies.sort((a,b)=>b.r.ts-a.r.ts);
  const following=d.contacts.filter(id=>charById(id)).length;
  const tabs=[['posts','帖子'],['replies','回复'],['highlights','亮点'],['articles','文章'],['media','媒体'],['likes','喜欢']];
  let body='';
  if(S.xTab==='posts')body=posts.length?posts.map(p=>postHTML(p)).join(''):xEmpty('还没有发帖','点右下角的按钮发布第一条。');
  else if(S.xTab==='replies')body=myReplies.length?myReplies.map(({p,r})=>`<div class="ccs-xthr">${postHTML(p,{noPin:true})}<article class="ccs-xp sub" data-pid="${E(p.id)}"><div class="ccs-xrow">${avHTML('me','x')}<div class="ccs-xc"><div class="ccs-xh"><b>${E(m.name)}</b><span>@${E(m.handle)} · ${xTime(r.ts)}</span></div><div class="ccs-xrt">回复 <em>@${E(author(p.author).handle)}</em></div><div class="ccs-xt">${E(r.text)}</div></div></div></article></div>`).join(''):xEmpty('还没有回复','你在帖子下的回复会显示在这里。');
  else if(S.xTab==='media'){const im=posts.filter(p=>p.imgs&&p.imgs.length);body=im.length?`<div class="ccs-xgrid">${im.flatMap(p=>p.imgs.map(u=>`<span data-pid="${E(p.id)}" style="background-image:url('${E(u)}')"></span>`)).join('')}</div>`:xEmpty('还没有照片或视频','带图片的帖子会显示在这里。')}
  else if(S.xTab==='likes'){const lk=posts.filter(p=>p.liked);body=lk.length?lk.map(p=>postHTML(p,{noPin:true})).join(''):xEmpty('你还没有喜欢任何帖子','点帖子上的心形，它就会出现在这里。')}
  else if(S.xTab==='highlights')body=xEmpty('在你的个人资料中突出显示帖子','订阅 Premium 后可以突出显示帖子。在这个小手机里，置顶的帖子会出现在「帖子」最上面。');
  else body=xEmpty('撰写文章','文章功能先留空，以后可以接上。');
  main.innerHTML=`<div class="ccs-page ccs-scroll ccs-x" data-p="moments"><div class="ccs-x-body">
   <div class="ccs-xban" style="${m.banner?`background-image:url('${E(m.banner)}')`:''}">${m.banner?'':'<i class="ccs-xban-art"></i>'}<button type="button" class="ccs-xbb l" data-act="exit" aria-label="返回">${I('back')}</button><span class="ccs-xbb-r"><button type="button" class="ccs-xbb" data-xs aria-label="搜索">${I('search')}</button><button type="button" class="ccs-xbb" data-xmenu aria-label="更多">${I('dots')}</button></span></div>
   <div class="ccs-xpro"><div class="ccs-xavw">${avHTML('me','xl')}</div><button type="button" class="ccs-xedit" data-xedit>编辑个人资料</button>
   <h2>${E(m.name)}</h2><p class="ccs-xhandle">@${E(m.handle)}</p>${m.bio?`<p class="ccs-xbio">${E(m.bio).replace(/\n/g,'<br>')}</p>`:''}
   <div class="ccs-xmeta">${m.location?`<span>${I('loc')}${E(m.location)}</span>`:''}${m.link?`<span class="lk">${I('link')}${E(String(m.link).replace(/^https?:\/\//,''))}</span>`:''}<span>${I('cal')}${new Date(m.joined||Date.now()).getFullYear()}年${new Date(m.joined||Date.now()).getMonth()+1}月加入</span></div>
   <div class="ccs-xff"><span><b>${fmtNum(following)}</b> 正在关注</span><span><b>${fmtNum(m.followers||0)}</b> 关注者</span></div></div>
   <nav class="ccs-xtabs">${tabs.map(([k,n])=>`<button type="button" data-xt="${k}" class="${S.xTab===k?'on':''}"><span>${n}</span></button>`).join('')}</nav>
   <div class="ccs-xfeed">${body}</div></div></div><button type="button" class="ccs-fab" data-compose aria-label="发帖">${I('plus')}<em>${I('feather')}</em></button>`;
  const pg=main.firstElementChild;commonActs(pg);
  pg.querySelectorAll('[data-xt]').forEach(b=>b.onclick=()=>{S.xTab=b.dataset.xt;rMoments()});
  pg.querySelector('[data-xedit]').onclick=()=>{toast('个人主页在「我的」里编辑');push(pEditProfile)};
  pg.querySelector('[data-xs]').onclick=()=>{S.tab='list';render();setTimeout(()=>{const q=main.querySelector('#ccsQ');q&&q.focus()},50)};
  pg.querySelector('[data-xmenu]').onclick=()=>sheet(`<div class="ccs-sh-h"><b>主页</b><i>Folium</i></div><div class="ccs-box"><button type="button" class="ccs-li btn" id="xmE">编辑个人资料（在「我的」）</button><button type="button" class="ccs-li btn" id="xmB">朋友圈美化</button></div>`,sh=>{sh.querySelector('#xmE').onclick=()=>{closeSheet(sh);push(pEditProfile)};sh.querySelector('#xmB').onclick=()=>{closeSheet(sh);S.bTab='moments';push(pBeautify)}});
  main.querySelector('[data-compose]').onclick=()=>compose();
  bindPosts(pg,()=>rMoments());}
function xEmpty(t,s){return `<div class="ccs-xempty"><b>${t}</b><p>${s}</p></div>`}
function findPost(id){return D().moments.find(p=>p.id===id)}
function bindPosts(el,redraw){
  el.querySelectorAll('.ccs-xgrid [data-pid]').forEach(x=>x.onclick=()=>push(pPost,x.dataset.pid));
  el.querySelectorAll('.ccs-xp').forEach(art=>art.addEventListener('click',e=>{const p=findPost(art.dataset.pid);if(!p)return;const b=e.target.closest('[data-x]');
    if(!b){if(!art.closest('.ccs-sub.post')||art.classList.contains('sub'))push(pPost,p.id);return}
    e.stopPropagation();const k=b.dataset.x;
    if(k==='like'){p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));save('moments');redraw()}
    else if(k==='repost'){p.reposted=!p.reposted;p.reposts=Math.max(0,(p.reposts||0)+(p.reposted?1:-1));save('moments');redraw();toast(p.reposted?'已转帖':'已撤销转帖')}
    else if(k==='bm'){p.bookmarked=!p.bookmarked;if(p.bookmarked){D().favs.unshift({id:uid('f'),text:p.text,from:'朋友圈',ts:Date.now(),pid:p.id})}else{D().favs=D().favs.filter(f=>f.pid!==p.id)}save('moments');redraw();toast(p.bookmarked?'已添加到书签（收藏）':'已从书签移除')}
    else if(k==='reply')push(pPost,p.id).querySelector('#xrIn')?.focus();
    else if(k==='views')toast(`${(p.views||0).toLocaleString()} 次查看`);
    else if(k==='share'){try{navigator.clipboard.writeText(p.text)}catch(_){}toast('帖子文字已复制')}
    else if(k==='more')postMenu(p,redraw);}));}
function postMenu(p,redraw){if(p.author!=='me')return toast('只能管理自己的帖子');sheet(`<div class="ccs-sh-h"><b>帖子</b><i>Epistula</i></div><div class="ccs-box">
  <button type="button" class="ccs-li btn" id="pmPin">${I('pin')} ${p.pinned?'从个人资料取消置顶':'置顶到你的个人资料'}</button><button type="button" class="ccs-li btn red" id="pmDel">${I('trash')} 删除帖子</button></div>`,sh=>{
  sh.querySelector('#pmPin').onclick=()=>{const v=!p.pinned;D().moments.forEach(x=>x.pinned=false);p.pinned=v;save('moments');closeSheet(sh);redraw()};
  sh.querySelector('#pmDel').onclick=()=>confirmDo('删除帖子？','此操作无法撤销，帖子将从你的个人资料中移除。',()=>{D().moments=D().moments.filter(x=>x!==p);save('moments');closeSheet(sh);const top=subs.lastElementChild;if(top&&top.classList.contains('post'))pop(top);else render()})})}
function pPost(el,pid){const p=findPost(pid);el.classList.add('post');if(!p){el.innerHTML=subHead('帖子');bindPop(el);return}const a=author(p.author),m=me();
  el.innerHTML=`${subHead('帖子','')}<div class="ccs-scroll ccs-x"><article class="ccs-xp big" data-pid="${E(p.id)}"><div class="ccs-xrow">${avHTML(p.author,'x')}<div class="ccs-xc"><div class="ccs-xh col"><b>${E(a.name)}</b><span>@${E(a.handle)}</span><button type="button" class="ccs-xmore" data-x="more">${I('dots')}</button></div></div></div>
   <div class="ccs-xt big">${E(p.text).replace(/\n/g,'<br>').replace(/(#[^\s#<]+)/g,'<em>$1</em>')}</div>${xMedia(p.imgs)}
   <div class="ccs-xtime">${xFull(p.ts)} · <b>${fmtNum(p.views||0)}</b> 查看</div>
   ${(p.reposts||p.likes||p.bookmarked)?`<div class="ccs-xstats">${p.reposts?`<span><b>${fmtNum(p.reposts)}</b> 转帖</span>`:''}${p.quotes?`<span><b>${p.quotes}</b> 引用</span>`:''}${p.likes?`<span><b>${fmtNum(p.likes)}</b> 喜欢</span>`:''}${p.bookmarked?'<span><b>1</b> 书签</span>':''}</div>`:''}
   ${xActs(p,true)}</article>
   <div class="ccs-xreply">${avHTML('me','x')}<input id="xrIn" placeholder="发布你的回复" maxlength="280"><button type="button" id="xrGo" disabled>回复</button></div>
   <div class="ccs-xreplies">${p.replies.slice().sort((x,y)=>x.ts-y.ts).map(r=>{const ra=author(r.author);return `<div class="ccs-xp sub r" data-rid="${E(r.id)}"><div class="ccs-xrow">${avHTML(r.author,'x')}<div class="ccs-xc"><div class="ccs-xh"><b>${E(ra.name)}</b><span>@${E(ra.handle)} · ${xTime(r.ts)}</span></div><div class="ccs-xrt">回复 <em>@${E(a.handle)}</em></div><div class="ccs-xt">${E(r.text)}</div>
     <div class="ccs-xa"><button type="button" data-rr>${I('reply')}<span></span></button><button type="button">${I('repost')}<span></span></button><button type="button" data-rl class="${r.liked?'lk':''}">${I('heart')}<span>${r.likes||''}</span></button><button type="button" class="xv">${I('views')}<span>${fmtNum(Math.max(r.likes*9+4,12))}</span></button><span class="ccs-xa-r"><button type="button">${I('bm')}</button><button type="button">${I('share')}</button></span></div>
     ${r.author==='me'?`<button type="button" class="ccs-link red sm" data-rdel>删除</button>`:''}</div></div></div>`}).join('')}${p.replies.length?'':'<p class="ccs-empty">还没有回复</p>'}</div></div>`;
  bindPop(el);bindPosts(el,()=>refreshSub(el));
  const inp=el.querySelector('#xrIn'),go=el.querySelector('#xrGo');inp.oninput=()=>go.disabled=!inp.value.trim();
  const send=()=>{const v=inp.value.trim();if(!v)return;p.replies.push({id:uid('r'),author:'me',text:v,ts:Date.now(),likes:0});save('moments');refreshSub(el);if(p.author!=='me')return;aiReplies(p,1,v)};
  go.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
  el.querySelectorAll('[data-rid]').forEach(x=>{const r=p.replies.find(y=>y.id===x.dataset.rid);if(!r)return;
    const l=x.querySelector('[data-rl]');l.onclick=e=>{e.stopPropagation();r.liked=!r.liked;r.likes=Math.max(0,(r.likes||0)+(r.liked?1:-1));save('moments');refreshSub(el)};
    x.querySelector('[data-rr]').onclick=()=>{inp.value=`@${author(r.author).handle} `;inp.focus();go.disabled=false};
    const dl=x.querySelector('[data-rdel]');dl&&(dl.onclick=()=>{p.replies=p.replies.filter(y=>y!==r);save('moments');refreshSub(el)})});}
function compose(){let imgs=[];
  const w=push((el)=>{el.classList.add('compose');el.innerHTML=`<header class="ccs-xch"><button type="button" class="ccs-link" data-pop>取消</button><button type="button" class="ccs-xpost" id="cpGo" disabled>发帖</button></header>
   <div class="ccs-scroll"><div class="ccs-xcomp">${avHTML('me','x')}<div class="ccs-xcm"><button type="button" class="ccs-aud">所有人 ${I('down')}</button><textarea id="cpTx" placeholder="有什么新鲜事？" maxlength="560"></textarea><div class="ccs-xm prev" id="cpImgs"></div></div></div></div>
   <div class="ccs-xcbar"><span class="ccs-xcrep">${I('globe')} 所有人可以回复</span><div><button type="button" id="cpImg" aria-label="图片">${I('img')}</button><button type="button" id="cpTag" aria-label="话题">#</button><span id="cpCnt">0/280</span></div></div>`;bindPop(el)});
  const tx=w.querySelector('#cpTx'),go=w.querySelector('#cpGo'),cnt=w.querySelector('#cpCnt'),box=w.querySelector('#cpImgs');setTimeout(()=>tx.focus(),300);
  const upd=()=>{go.disabled=!tx.value.trim()&&!imgs.length;cnt.textContent=tx.value.length+'/280';box.className='ccs-xm prev n'+Math.min(4,imgs.length);box.innerHTML=imgs.map((u,i)=>`<span style="background-image:url('${u}')"><button type="button" data-ri="${i}">${I('x')}</button></span>`).join('');box.querySelectorAll('[data-ri]').forEach(b=>b.onclick=()=>{imgs.splice(+b.dataset.ri,1);upd()})};
  tx.oninput=upd;w.querySelector('#cpTag').onclick=()=>{tx.value+=(tx.value&&!/\s$/.test(tx.value)?' ':'')+'#';tx.focus();upd()};
  w.querySelector('#cpImg').onclick=()=>pickImage(0,0,true).then(async fs=>{for(const f of fs.slice(0,4-imgs.length)){try{imgs.push(await readImg(f,720,.74))}catch(e){toast(e.message)}}upd()}).catch(()=>{});
  go.onclick=()=>{const p={id:uid('p'),author:'me',text:tx.value.trim(),imgs,ts:Date.now(),likes:0,reposts:0,quotes:0,views:1,liked:false,reposted:false,bookmarked:false,pinned:false,replies:[]};D().moments.unshift(p);save('moments');pop(w);S.tab='moments';S.xTab='posts';render();toast('你的帖子已发送');
    let n=0;const tick=setInterval(()=>{p.views+=Math.floor(Math.random()*24)+3;if(Math.random()<.5)p.likes++;if(++n>8)clearInterval(tick);save('moments');if(S.tab==='moments'&&S.open&&!subs.children.length)rMoments()},5000);
    aiReplies(p,Math.min(3,D().contacts.length),p.text)};}
async function aiReplies(p,n,text){const ids=D().contacts.filter(id=>charById(id)&&!cv(id).blocked).sort(()=>Math.random()-.5).slice(0,n);
  const pool=['看到了。','今天的光线很好。','嗯，这样很好。','想和你一起去。','我替你记下了。','下次带上我。','慢一点也没关系。','你说的这句我会记很久。'];
  for(const id of ids){const c=charById(id);let t='';
    try{const api=appData.chatApi||{};if(api.apiKey&&api.baseUrl){const r=await fetch(api.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+api.apiKey},
      body:JSON.stringify({model:api.model||'gpt-4o-mini',temperature:api.temperature??0.8,messages:[{role:'system',content:`你是${c.name}（${c.tag||''}）。人设：${c.persona||''}。你在看${me().name}的社交主页动态，用你的口吻写一句评论，20字以内，不要加引号。`},{role:'user',content:text||'（一张图片）'}]})});
      if(r.ok){const j=await r.json();t=(j.choices?.[0]?.message?.content||'').trim().replace(/^["“]|["”]$/g,'')}}}catch(e){}
    if(!t)t=pool[hsh(id+p.id)%pool.length];
    setTimeout(()=>{p.replies.push({id:uid('r'),author:id,text:t,ts:Date.now(),likes:Math.floor(Math.random()*3),liked:false});p.likes++;save('moments');
      const top=subs.lastElementChild;if(top&&top.classList.contains('post')&&top._arg===p.id)refreshSub(top);else if(S.open&&S.tab==='moments'&&!subs.children.length)rMoments()},2500+Math.random()*5000)}}

/* ================= 我的（Instagram 主页） ================= */
const BOXES=[['wallet','钱包','Aerarium','wallet'],['stickers','表情包','Imagines','smile'],['favs','收藏','Thesaurus','star'],['beautify','美化','Ornamentum','brush'],['album','相册','Pinacotheca','photo'],['hidden','隐藏的聊天','Arcana','eyeoff'],['settings','设置','Ordo','gear'],['about','关于','De nobis','info']];
function boxSub(k){const d=D();if(k==='wallet'){const w=d.wallet;return w.hide?'¥ ****':'¥ '+money(w.cards.debit.balance)}
  if(k==='stickers')return d.stickers.items.length+' 张 · '+(d.stickers.cats.length+1)+' 个分类';if(k==='favs')return d.favs.length+' 条';if(k==='beautify')return '列表 · 朋友圈 · 通讯录 · 我的';
  if(k==='album')return d.moments.reduce((a,p)=>a+(p.imgs||[]).length,0)+' 张照片';if(k==='hidden')return d.hidden.filter(id=>charById(id)).length+' 个';if(k==='settings')return '显示 · 数据';return 'Stratum Clausum'}
function openBox(k){({wallet:()=>push(pWallet),stickers:()=>push(pStickers),favs:()=>push(pFavs),beautify:()=>push(pBeautify),album:()=>push(pAlbum),hidden:()=>push(pHidden),settings:()=>push(pSettings),about:()=>push(pAbout)})[k]()}
function rMe(){const d=D(),m=me();const posts=d.moments.slice().sort((a,b)=>b.ts-a.ts);
  const grid=S.igTab==='grid'?posts:S.igTab==='reels'?posts.filter(p=>p.imgs&&p.imgs.length):posts.filter(p=>p.liked||p.bookmarked);
  main.innerHTML=`<div class="ccs-page ccs-scroll ccs-ig" data-p="me">
   <header class="ccs-igh"><button type="button" class="ccs-ighb" data-act="exit" aria-label="返回桌面">${I('back')}</button><b>${E(m.wxid)}</b>${I('down','sm')}<span class="ccs-igr"><button type="button" class="ccs-ighb" data-new aria-label="发帖">${I('plus')}</button><button type="button" class="ccs-ighb" data-set aria-label="设置">${I('menu')}</button></span></header>
   <div class="ccs-igtop"><div class="ccs-igav">${avHTML('me','ig')}</div><div class="ccs-igst"><div class="ccs-ign">${E(m.name)}</div><div class="ccs-igc"><span><b>${posts.length}</b>帖子</span><span><b>${fmtNum(m.followers||0)}</b>粉丝</span><span><b>${d.contacts.filter(id=>charById(id)).length}</b>关注</span></div></div></div>
   <div class="ccs-igbio">${m.cat?`<p class="cat">${E(m.cat)}</p>`:''}${m.bio?`<p>${E(m.bio).replace(/\n/g,'<br>')}</p>`:''}${m.link?`<p class="lk">${I('link')}${E(String(m.link).replace(/^https?:\/\//,''))}</p>`:''}<p class="wx">微信号：${E(m.wxid)}</p></div>
   <div class="ccs-igbtn"><button type="button" data-edit>编辑主页</button><button type="button" data-share>分享主页</button><button type="button" class="sq" data-addp aria-label="添加联系人">${I('addp')}</button></div>
   <div class="ccs-ighl">${BOXES.slice(0,4).map(([k,n,,ic])=>`<button type="button" data-box="${k}"><span>${I(ic)}</span><em>${n}</em></button>`).join('')}<button type="button" data-new><span class="new">${I('plus')}</span><em>新建</em></button></div>
   <nav class="ccs-igtabs">${[['grid','grid'],['reels','reel'],['tagged','tag']].map(([k,ic])=>`<button type="button" data-igt="${k}" class="${S.igTab===k?'on':''}">${I(ic)}</button>`).join('')}</nav>
   <div class="ccs-iggrid">${grid.length?grid.slice(0,9).map(p=>p.imgs&&p.imgs.length?`<button type="button" data-pid="${E(p.id)}" style="background-image:url('${E(p.imgs[0])}')">${p.imgs.length>1?`<i>${I('grid')}</i>`:''}</button>`:`<button type="button" data-pid="${E(p.id)}" class="tx"><span>${E(p.text.slice(0,40))}</span></button>`).join(''):`<div class="ccs-igempty"><span>${I('photo')}</span><b>${S.igTab==='grid'?'分享照片':'这里还没有内容'}</b><p>${S.igTab==='grid'?'你分享的照片会显示在你的主页上。':'带图的帖子、点过喜欢或书签的帖子会出现在这里。'}</p></div>`}</div>
   ${grid.length>9?`<button type="button" class="ccs-link c" data-allp>在朋友圈查看全部 ${grid.length} 条</button>`:''}
   <div class="ccs-sec me"><span>分类</span><em>Collectanea</em></div>
   <div class="ccs-boxes">${BOXES.map(([k,n,la,ic])=>`<button type="button" class="ccs-catbox" data-box="${k}"><span class="ic">${I(ic)}</span><b>${n}</b><i>${la}</i><small>${E(boxSub(k))}</small></button>`).join('')}</div>
   <p class="ccs-foot"><i>— kept beneath the leaves —</i></p></div>`;
  const pg=main.firstElementChild;commonActs(pg);
  pg.querySelectorAll('[data-box]').forEach(b=>b.onclick=()=>openBox(b.dataset.box));
  pg.querySelectorAll('[data-igt]').forEach(b=>b.onclick=()=>{S.igTab=b.dataset.igt;rMe()});
  pg.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>compose());
  pg.querySelector('[data-set]').onclick=()=>push(pSettings);
  pg.querySelector('[data-edit]').onclick=()=>push(pEditProfile);
  pg.querySelector('[data-addp]').onclick=openAddSheet;
  pg.querySelector('[data-share]').onclick=()=>{const t=`${m.name}（微信号：${m.wxid}）\n${m.bio||''}`;try{navigator.clipboard.writeText(t)}catch(e){}toast('主页名片已复制')};
  pg.querySelectorAll('.ccs-iggrid [data-pid]').forEach(b=>b.onclick=()=>push(pPost,b.dataset.pid));
  const ap=pg.querySelector('[data-allp]');ap&&(ap.onclick=()=>{S.tab='moments';render()});}
function pEditProfile(el){const m=me();const f={...m};
  const draw=()=>{el.innerHTML=`<header class="ccs-shd"><button type="button" class="ccs-link" data-pop>取消</button><div class="ccs-ttl c"><b>编辑主页</b></div><button type="button" class="ccs-link b" id="epOk">完成</button></header>
   <div class="ccs-scroll"><div class="ccs-ep-ban" style="${f.banner?`background-image:url('${E(f.banner)}')`:''}">${f.banner?'':'<i class="ccs-xban-art"></i>'}<button type="button" id="epBan">更换背景</button></div>
   <div class="ccs-ep-av"><span class="ccs-ep-avw">${f.avatar?`<span class="ccs-av xl" style="background-image:url('${E(f.avatar)}')"></span>`:`<span class="ccs-av xl"><b>${E((f.name||'?')[0])}</b></span>`}</span><button type="button" class="ccs-link b" id="epAv">更换头像</button></div>
   <div class="ccs-form">${[['name','微信名','名字'],['wxid','微信号','字母、数字、下划线'],['handle','用户名（@）','用于朋友圈主页'],['cat','类别','例如：守夜人'],['bio','个性签名','写点什么…','ta'],['location','地区',''],['link','链接','https://']].map(([k,l,ph,t])=>`<label class="ccs-frow"><span>${l}</span>${t==='ta'?`<textarea data-f="${k}" rows="3" maxlength="150" placeholder="${ph}">${E(f[k]||'')}</textarea>`:`<input data-f="${k}" placeholder="${ph}" value="${E(f[k]||'')}">`}</label>`).join('')}
   <label class="ccs-frow"><span>我的页背景</span><div class="ccs-frow-r"><button type="button" class="ccs-mini" id="epBg">${f.igBg?'更换':'选择图片'}</button>${f.igBg?'<button type="button" class="ccs-mini red" id="epBgX">移除</button>':''}</div></label>
   <label class="ccs-frow"><span>粉丝数</span><input data-f="followers" inputmode="numeric" value="${E(f.followers||0)}"></label></div>
   <p class="ccs-note">朋友圈（X 主页）显示的名字、@用户名、签名、背景都从这里改。</p></div>`;
   bindPop(el);
   el.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{f[i.dataset.f]=i.value});
   el.querySelector('#epAv').onclick=()=>pickImage(360,.86).then(u=>{f.avatar=u;draw()}).catch(()=>{});
   el.querySelector('#epBan').onclick=()=>pickImage(900,.8).then(u=>{f.banner=u;draw()}).catch(()=>{});
   el.querySelector('#epBg').onclick=()=>pickImage(900,.78).then(u=>{f.igBg=u;draw()}).catch(()=>{});
   const bx=el.querySelector('#epBgX');bx&&(bx.onclick=()=>{f.igBg='';draw()});
   el.querySelector('#epOk').onclick=()=>{f.name=String(f.name||'').trim()||m.name;f.wxid=String(f.wxid||'').trim().replace(/\s+/g,'_')||m.wxid;f.handle=String(f.handle||'').trim().replace(/^@/,'').replace(/\s+/g,'_')||m.handle;f.followers=Math.max(0,parseInt(f.followers)||0);
     Object.assign(D().profile,f);if(f.igBg!==undefined)D().skin.me.bg=f.igBg;save('profile');toast('主页已更新');pop(el)}};
  draw();}

/* ================= 钱包（招商银行式） ================= */
const CARDN={debit:'银行卡',credit:'信用卡',family:'亲属卡'};
const OUTT=['transfer_out','redpacket_out','gift','shop','withdraw','repay'];
function wl(){return D().wallet}
function cardBal(k){const w=wl(),c=w.cards[k];if(k==='debit')return c.balance;return Math.max(0,c.limit-c.used)}
function addTxn(o){o=o||{};const w=wl();const card=o.card&&w.cards[o.card]?o.card:w.active;const amt=Math.abs(+o.amount||0);if(!amt)return {ok:false,reason:'amount'};
  const dir=o.dir?(o.dir<0?-1:1):(OUTT.includes(o.type)||/_out$/.test(o.type||'')?-1:1);const c=w.cards[card];
  if(dir<0&&cardBal(card)<amt)return {ok:false,reason:'insufficient',balance:cardBal(card)};
  if(card==='debit')c.balance=+(c.balance+dir*amt).toFixed(2);else c.used=+Math.max(0,c.used-dir*amt).toFixed(2);
  const t={id:uid('t'),card,type:o.type||'other',dir,amount:amt,peer:o.peer||'',note:o.note||'',ts:o.ts||Date.now(),charId:o.charId||''};w.txns.unshift(t);save('wallet');
  if(S.open){const top=subs.lastElementChild;if(top&&top.classList.contains('wallet'))refreshSub(top)}return {ok:true,txn:t,balance:cardBal(card)}}
const TT={transfer_out:'转账',transfer_in:'转账收入',redpacket_out:'红包',redpacket_in:'红包收入',gift:'礼物',shop:'消费',topup:'存入',refund:'退款',withdraw:'取出',repay:'还款',other:'其他'};
function pWallet(el){const w=wl(),k=w.active,c=w.cards[k];el.classList.add('wallet');
  const famFrom=k==='family'?(c.from&&charById(c.from)?name(c.from):'未绑定'):'';
  const tx=w.txns.filter(t=>t.card===k).filter(t=>S.wFilter==='all'||(S.wFilter==='transfer'?/transfer|redpacket/.test(t.type):S.wFilter==='in'?t.dir>0:t.dir<0));
  const byM={};tx.forEach(t=>{const d=new Date(t.ts),key=d.getFullYear()+'年'+(d.getMonth()+1)+'月';(byM[key]=byM[key]||[]).push(t)});
  const hide=w.hide;const amt=v=>hide?'****':money(v);
  const big=k==='debit'?['活期余额（元）',c.balance]:k==='credit'?['本期账单（元）',c.used]:['本月剩余额度（元）',Math.max(0,c.limit-c.used)];
  const sub=k==='debit'?`<span>今日收入 ${amt(tx.filter(t=>t.dir>0&&new Date(t.ts).toDateString()===new Date().toDateString()).reduce((a,t)=>a+t.amount,0))}</span><span>今日支出 ${amt(tx.filter(t=>t.dir<0&&new Date(t.ts).toDateString()===new Date().toDateString()).reduce((a,t)=>a+t.amount,0))}</span>`
    :k==='credit'?`<span>可用额度 ${amt(c.limit-c.used)}</span><span>总额度 ${amt(c.limit)}</span>`:`<span>每月额度 ${amt(c.limit)}</span><span>已用 ${amt(c.used)}</span>`;
  const quick=k==='debit'?[['transfer','转账','send'],['bills','收支明细','bill'],['topup','存入','in'],['withdraw','取出','out'],['analysis','账单分析','chart'],['cardinfo','卡片详情','card'],['lock','支付密码','lock'],['switch','切换卡片','io']]
    :k==='credit'?[['repay','还款','in'],['bills','账单明细','bill'],['limit','调整额度','sliders'],['analysis','账单分析','chart'],['cardinfo','卡片详情','card'],['switch','切换卡片','io']]
    :[['famset','亲属卡设置','fam'],['bills','消费明细','bill'],['limit','调整额度','sliders'],['cardinfo','卡片详情','card'],['switch','切换卡片','io']];
  el.innerHTML=`${subHead('钱包','Aerarium',`<button type="button" class="ccs-circ" id="wEye" aria-label="显示/隐藏金额">${I(hide?'eyeoff':'eye')}</button>`)}
  <div class="ccs-scroll ccs-cmb"><div class="ccs-cmb-seg">${Object.keys(CARDN).map(x=>`<button type="button" data-card="${x}" class="${x===k?'on':''}">${CARDN[x]}</button>`).join('')}</div>
   <div class="ccs-bank ${k}"><div class="ccs-bank-t"><span class="lg"><i>C</i></span><div><b>郁闭银行</b><small>CLAUSUM BANK</small></div><em>${k==='debit'?'一卡通 · 金葵花':k==='credit'?'信用卡 · Classic':'亲属卡'}</em></div>
    <div class="ccs-bank-chip"></div><div class="ccs-bank-no">${hide?c.no.replace(/\d(?=(?:\s?\d){4}$)/g,'•').replace(/^(\d{4})\s\d{4}\s\d{4}/,'$1 •••• ••••'):c.no.replace(/^(\d{4})\s(\d{4})\s(\d{4})/,'$1 •••• ••••')}</div>
    <div class="ccs-bank-b"><span>${E(me().name)}</span>${k==='family'?`<span>来自 ${E(famFrom)}</span>`:k==='credit'?`<span>账单日 ${c.billDay} 日 · 还款日 ${c.dueDay} 日</span>`:'<span>VALID THRU 12/31</span>'}</div><i class="ccs-bank-laurel"></i></div>
   <div class="ccs-cmb-bal"><small>${big[0]}</small><b>${hide?'****':money(big[1])}</b><div>${sub}</div></div>
   <div class="ccs-cmb-q">${quick.map(([a,n,ic])=>`<button type="button" data-q="${a}"><span>${I(ic)}</span><em>${n}</em></button>`).join('')}</div>
   <div class="ccs-cmb-list"><div class="ccs-cmb-lh"><b>收支明细</b><div class="ccs-cmb-f">${[['all','全部'],['transfer','转账'],['in','收入'],['out','支出']].map(([f,n])=>`<button type="button" data-wf="${f}" class="${S.wFilter===f?'on':''}">${n}</button>`).join('')}</div></div>
   ${Object.keys(byM).length?Object.entries(byM).map(([mo,L])=>`<div class="ccs-cmb-mh"><b>${mo}</b><span>支出 ¥${amt(L.filter(t=>t.dir<0).reduce((a,t)=>a+t.amount,0))} · 收入 ¥${amt(L.filter(t=>t.dir>0).reduce((a,t)=>a+t.amount,0))}</span></div>${L.map(t=>{const d=new Date(t.ts);return `<button type="button" class="ccs-tx" data-t="${E(t.id)}"><span class="ic ${t.dir>0?'in':''}">${I(/transfer/.test(t.type)?'send':/redpacket|gift/.test(t.type)?'star':t.dir>0?'in':'out')}</span><div><b>${E(t.peer||TT[t.type]||t.type)}</b><small>${E(TT[t.type]||t.type)}${t.note?' · '+E(t.note):''}</small></div><div class="r"><b class="${t.dir>0?'in':''}">${t.dir>0?'+':'-'}${hide?'****':money(t.amount)}</b><small>${d.getMonth()+1}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}</small></div></button>`}).join('')}`).join(''):'<p class="ccs-empty">暂无记录</p>'}</div>
   <p class="ccs-note c">聊天里的转账会自动记在当前选中的卡上</p></div>`;
  bindPop(el);
  el.querySelector('#wEye').onclick=()=>{w.hide=!w.hide;save('wallet');refreshSub(el)};
  el.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{w.active=b.dataset.card;save('wallet');refreshSub(el)});
  el.querySelectorAll('[data-wf]').forEach(b=>b.onclick=()=>{S.wFilter=b.dataset.wf;refreshSub(el)});
  el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>txDetail(w.txns.find(t=>t.id===b.dataset.t)));
  el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>walletAct(b.dataset.q,el));}
function txDetail(t){if(!t)return;const d=new Date(t.ts);sheet(`<div class="ccs-txd"><span class="ic ${t.dir>0?'in':''}">${I(t.dir>0?'in':'out')}</span><small>${E(t.peer||TT[t.type])}</small><b class="${t.dir>0?'in':''}">${t.dir>0?'+':'-'}${money(t.amount)}</b>
  <div class="ccs-kv"><span>交易类型</span><b>${E(TT[t.type]||t.type)}</b></div><div class="ccs-kv"><span>交易卡片</span><b>${CARDN[t.card]} ${E(wl().cards[t.card].no.slice(-4))}</b></div><div class="ccs-kv"><span>交易时间</span><b>${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}</b></div>${t.note?`<div class="ccs-kv"><span>备注</span><b>${E(t.note)}</b></div>`:''}<div class="ccs-kv"><span>流水号</span><b>${E(t.id.toUpperCase())}</b></div>
  <button type="button" class="ccs-link red" id="txDel">删除这条记录（不改余额）</button></div>`,sh=>{sh.querySelector('#txDel').onclick=()=>{const w=wl();w.txns=w.txns.filter(x=>x!==t);save('wallet');closeSheet(sh);const top=subs.lastElementChild;top&&refreshSub(top)}})}
function moneySheet(title,latin,opt,done){sheet(`<div class="ccs-sh-h"><b>${title}</b><i>${latin}</i></div>${opt.peer?`<div class="ccs-sec small"><span>收款人</span><em>Accipiens</em></div><div class="ccs-peers">${D().contacts.filter(id=>charById(id)).map((id,i)=>`<button type="button" data-pe="${E(id)}" class="${i===0?'on':''}">${avHTML(id,'s')}<em>${E(name(id))}</em></button>`).join('')||'<p class="ccs-empty">通讯录里还没有人</p>'}</div>`:''}
  <div class="ccs-amt"><span>¥</span><input id="mAmt" inputmode="decimal" placeholder="0.00" value="${opt.val||''}"></div>${opt.hint?`<p class="ccs-sh-p">${opt.hint}</p>`:''}${opt.note!==false?'<div class="ccs-field"><span>备注</span><input id="mNote" maxlength="20" placeholder="选填"></div>':''}
  <div class="ccs-btns"><button type="button" class="ccs-btn pri wide" id="mOk">${opt.btn||'确认'}</button></div>`,sh=>{let peer=null;const pe=sh.querySelectorAll('[data-pe]');if(pe.length){peer=pe[0].dataset.pe;pe.forEach(b=>b.onclick=()=>{peer=b.dataset.pe;pe.forEach(x=>x.classList.toggle('on',x===b))})}
  const a=sh.querySelector('#mAmt');setTimeout(()=>a.focus(),300);sh.querySelector('#mOk').onclick=()=>{const v=Math.round(parseFloat(a.value)*100)/100;if(!(v>0))return toast('请输入金额');if(opt.peer&&!peer)return toast('请选择收款人');const n=sh.querySelector('#mNote');if(done(v,peer,n?n.value.trim():'')!==false)closeSheet(sh)}})}
function walletAct(a,el){const w=wl(),k=w.active,c=w.cards[k];const re=()=>refreshSub(el);
  if(a==='switch'){const ks=Object.keys(CARDN);w.active=ks[(ks.indexOf(k)+1)%3];save('wallet');re()}
  else if(a==='bills'){S.wFilter='all';re();setTimeout(()=>{const l=el.querySelector('.ccs-cmb-list');l&&l.scrollIntoView({behavior:'smooth'})},50)}
  else if(a==='transfer')moneySheet('转账','Translatio',{peer:true,btn:'确认转账',hint:'从银行卡转出，对方会在聊天里收到转账消息'},(v,peer,note)=>{const r=addTxn({type:'transfer_out',amount:v,peer:name(peer),note,card:'debit',charId:peer});if(!r.ok){toast('余额不足');return false}
    const now=new Date();(PD().chatHistory=PD().chatHistory||[]).push({id:Date.now(),t:Date.now(),charId:peer,role:'user',type:'transfer',amount:v,note:note||'转账',text:`[转账] ¥${money(v)}${note?' '+note:''}`,ts:`${pad(now.getHours())}:${pad(now.getMinutes())}`});markSeen(peer);save('chat');
    try{window.dispatchEvent(new CustomEvent('sc-convo-change',{detail:{charId:peer}}))}catch(e){}toast(`已向 ${name(peer)} 转账 ¥${money(v)}`);re()});
  else if(a==='topup')moneySheet('存入','Depositum',{btn:'存入'},v=>{addTxn({type:'topup',amount:v,peer:'存入',card:'debit'});toast('已存入');re()});
  else if(a==='withdraw')moneySheet('取出','Extractio',{btn:'取出'},v=>{const r=addTxn({type:'withdraw',amount:v,peer:'取出',card:'debit'});if(!r.ok){toast('余额不足');return false}re()});
  else if(a==='repay')moneySheet('信用卡还款','Solutio',{btn:'从银行卡还款',val:c.used?c.used.toFixed(2):'',hint:`本期应还 ¥${money(c.used)}，从银行卡扣款`,note:false},v=>{v=Math.min(v,c.used);if(!(v>0)){toast('本期无需还款');return false}const r=addTxn({type:'repay',amount:v,peer:'信用卡还款',card:'debit'});if(!r.ok){toast('银行卡余额不足');return false}c.used=+(c.used-v).toFixed(2);w.txns.unshift({id:uid('t'),card:'credit',type:'refund',dir:1,amount:v,peer:'还款入账',note:'',ts:Date.now()});save('wallet');toast('还款成功');re()});
  else if(a==='limit')moneySheet(k==='credit'?'调整信用额度':'调整每月额度','Modus',{btn:'保存',val:c.limit,note:false},v=>{c.limit=v;save('wallet');re()});
  else if(a==='famset')sheet(`<div class="ccs-sh-h"><b>亲属卡设置</b><i>Familia</i></div><p class="ccs-sh-p">亲属卡由谁赠送给你：</p><div class="ccs-peers">${chars().map(ch=>`<button type="button" data-pe="${E(ch.id)}" class="${c.from===ch.id?'on':''}">${avHTML(ch.id,'s')}<em>${E(short(ch.name))}</em></button>`).join('')}</div><div class="ccs-btns"><button type="button" class="ccs-btn" id="fReset">本月已用清零</button><button type="button" class="ccs-btn pri" id="fOk">完成</button></div>`,sh=>{let pick=c.from;sh.querySelectorAll('[data-pe]').forEach(b=>b.onclick=()=>{pick=b.dataset.pe;sh.querySelectorAll('[data-pe]').forEach(x=>x.classList.toggle('on',x===b))});sh.querySelector('#fReset').onclick=()=>{c.used=0;save('wallet');toast('已清零')};sh.querySelector('#fOk').onclick=()=>{c.from=pick;save('wallet');closeSheet(sh);re()}});
  else if(a==='analysis'){const L=w.txns.filter(t=>t.card===k&&t.dir<0);const by={};L.forEach(t=>{const n=TT[t.type]||t.type;by[n]=(by[n]||0)+t.amount});const tot=L.reduce((s,t)=>s+t.amount,0)||1;
    sheet(`<div class="ccs-sh-h"><b>账单分析</b><i>Ratio</i></div><p class="ccs-sh-p">${CARDN[k]} · 全部支出 ¥${money(L.reduce((s,t)=>s+t.amount,0))}</p><div class="ccs-bars">${Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div><span>${E(n)}</span><i><s style="width:${(v/tot*100).toFixed(1)}%"></s></i><b>¥${money(v)}</b></div>`).join('')||'<p class="ccs-empty">还没有支出</p>'}</div>`)}
  else if(a==='cardinfo')sheet(`<div class="ccs-sh-h"><b>卡片详情</b><i>Charta</i></div><div class="ccs-kv"><span>卡种</span><b>${CARDN[k]}</b></div><div class="ccs-kv"><span>卡号</span><b>${E(c.no)}</b></div><div class="ccs-kv"><span>持卡人</span><b>${E(me().name)}</b></div><div class="ccs-kv"><span>开户行</span><b>郁闭银行 · 静水支行</b></div>${k!=='debit'?`<div class="ccs-kv"><span>额度</span><b>¥${money(c.limit)}</b></div>`:''}<div class="ccs-btns"><button type="button" class="ccs-btn wide" id="ciNo">修改卡号</button></div>`,sh=>{sh.querySelector('#ciNo').onclick=()=>{const v=prompt('输入新的卡号（16-19 位数字）',c.no.replace(/\s/g,''));if(v&&/^\d{12,19}$/.test(v.replace(/\s/g,''))){c.no=v.replace(/\s/g,'').replace(/(\d{4})(?=\d)/g,'$1 ');save('wallet');closeSheet(sh);re()}}});
  else if(a==='lock')toast('支付密码：小手机里转账不需要密码');}

/* ================= 表情包 ================= */
const stk=()=>D().stickers;
const catName=id=>id==='default'?'默认':((stk().cats.find(c=>c.id===id)||{}).name||'默认');
function stCats(){return [{id:'default',name:'默认'}].concat(stk().cats).map(c=>({id:c.id,name:c.name,count:stk().items.filter(i=>(i.cat||'default')===c.id).length}))}
function pStickers(el){const s=stk(),cat=S.stCat;const items=s.items.filter(i=>cat==='all'||(i.cat||'default')===cat);const sel=S.stSel;
  el.innerHTML=`${subHead('表情包','Imagines',`<button type="button" class="ccs-link b" id="stSel">${sel?'完成':'选择'}</button>`)}<div class="ccs-scroll">
   <div class="ccs-chips st">${[{id:'all',name:'全部',count:s.items.length}].concat(stCats()).map(c=>`<button type="button" class="ccs-chip ${cat===c.id?'on':''}" data-sc="${E(c.id)}">${E(c.name)}<sup>${c.count}</sup></button>`).join('')}<button type="button" class="ccs-chip add" id="stNewCat" aria-label="新建分类">${I('plus')}</button>${cat!=='all'&&cat!=='default'?`<button type="button" class="ccs-chip add" id="stCatMan" aria-label="管理分类">${I('edit')}</button>`:''}</div>
   <div class="ccs-stimp"><button type="button" id="stFile">${I('folder')}<b>从文件导入</b><small>png · jpg · gif · webp · heic…</small></button><button type="button" id="stUrl">${I('link')}<b>粘贴链接</b><small>一次粘贴多条 URL</small></button></div>
   <div class="ccs-stgrid ${sel?'sel':''}">${items.length?items.map(i=>`<button type="button" data-st="${E(i.id)}" class="${sel&&sel.has(i.id)?'on':''}"><img src="${E(i.src)}" alt="${E(i.name||'')}" loading="lazy" onerror="this.parentNode.classList.add('bad')"><i></i></button>`).join(''):`<p class="ccs-empty wide">${cat==='all'?'还没有表情包 · 从上面导入':'这个分类还是空的'}</p>`}</div>
   <p class="ccs-note c">${s.items.length} 张 · 文件会压缩后保存在本机；链接表情需要联网才能显示</p></div>
   ${sel?`<div class="ccs-stbar"><span>已选 ${sel.size} 张</span><button type="button" id="stMove" ${sel.size?'':'disabled'}>移动到…</button><button type="button" class="red" id="stDel" ${sel.size?'':'disabled'}>删除</button></div>`:''}`;
  bindPop(el);
  el.querySelector('#stSel').onclick=()=>{S.stSel=S.stSel?null:new Set();refreshSub(el)};
  el.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{S.stCat=b.dataset.sc;refreshSub(el)});
  el.querySelector('#stNewCat').onclick=()=>catSheet(null,()=>refreshSub(el));
  const cm=el.querySelector('#stCatMan');cm&&(cm.onclick=()=>catSheet(s.cats.find(c=>c.id===cat),()=>refreshSub(el)));
  el.querySelector('#stFile').onclick=()=>importSheet('file',()=>refreshSub(el));
  el.querySelector('#stUrl').onclick=()=>importSheet('url',()=>refreshSub(el));
  el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const id=b.dataset.st;if(S.stSel){S.stSel.has(id)?S.stSel.delete(id):S.stSel.add(id);refreshSub(el);return}
    const it=s.items.find(i=>i.id===id);sheet(`<div class="ccs-stview"><img src="${E(it.src)}" alt=""><p>${E(it.name||'表情')} · ${E(catName(it.cat||'default'))}</p></div><div class="ccs-btns"><button type="button" class="ccs-btn" id="svMv">移动分类</button><button type="button" class="ccs-btn red" id="svDel">删除</button></div>`,sh=>{
      sh.querySelector('#svDel').onclick=()=>{s.items=s.items.filter(i=>i!==it);save('stickers');closeSheet(sh);refreshSub(el)};
      sh.querySelector('#svMv').onclick=()=>{closeSheet(sh);moveSheet([it.id],()=>refreshSub(el))}})});
  const mv=el.querySelector('#stMove');mv&&(mv.onclick=()=>moveSheet([...S.stSel],()=>{S.stSel=new Set();refreshSub(el)}));
  const dl=el.querySelector('#stDel');dl&&(dl.onclick=()=>confirmDo('删除表情',`删除选中的 ${S.stSel.size} 张表情？`,()=>{s.items=s.items.filter(i=>!S.stSel.has(i.id));S.stSel=new Set();save('stickers');refreshSub(el)}));}
function catSheet(c,cb){sheet(`<div class="ccs-sh-h"><b>${c?'编辑分类':'新建分类'}</b><i>Genus</i></div><div class="ccs-field"><span>分类名称</span><input id="cName" maxlength="8" value="${E(c?c.name:'')}" placeholder="例如：猫猫"></div><div class="ccs-btns">${c?'<button type="button" class="ccs-btn red" id="cDel">删除分类</button>':''}<button type="button" class="ccs-btn pri ${c?'':'wide'}" id="cOk">${c?'保存':'创建'}</button></div>`,sh=>{
  const i=sh.querySelector('#cName');setTimeout(()=>i.focus(),300);
  sh.querySelector('#cOk').onclick=()=>{const v=i.value.trim();if(!v)return toast('请输入名称');if(c)c.name=v;else{const n={id:uid('c'),name:v};stk().cats.push(n);S.stCat=n.id}save('stickers');closeSheet(sh);cb&&cb(c||stk().cats[stk().cats.length-1])};
  const d=sh.querySelector('#cDel');d&&(d.onclick=()=>confirmDo('删除分类',`删除「${c.name}」？里面的表情会移到「默认」。`,()=>{stk().items.forEach(x=>{if(x.cat===c.id)x.cat='default'});stk().cats=stk().cats.filter(x=>x!==c);S.stCat='all';save('stickers');closeSheet(sh);cb&&cb()}))})}
function catPicker(cur){return `<div class="ccs-sec small"><span>导入到分类</span><em>不选就放「默认」</em></div><div class="ccs-chips wrap" id="ipCats">${stCats().map(c=>`<button type="button" class="ccs-chip ${cur===c.id?'on':''}" data-pc="${E(c.id)}">${E(c.name)}</button>`).join('')}<button type="button" class="ccs-chip add" data-pcnew>${I('plus')} 新分类</button></div>`}
function bindCatPicker(sh,get,set){const draw=()=>{sh.querySelector('#ipCats').outerHTML=catPicker(get());bind()};const bind=()=>{sh.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{set(b.dataset.pc);draw()});sh.querySelector('[data-pcnew]').onclick=()=>{const v=prompt('新分类名称');if(v&&v.trim()){const n={id:uid('c'),name:v.trim().slice(0,8)};stk().cats.push(n);save('stickers');set(n.id);draw()}}};bind()}
function importSheet(mode,cb){let cat=S.stCat!=='all'?S.stCat:'default';
  sheet(`<div class="ccs-sh-h"><b>${mode==='file'?'从文件导入':'粘贴链接'}</b><i>Importare</i></div>${catPicker(cat)}
   ${mode==='file'?`<p class="ccs-sh-p">可一次选多张。支持 png、jpg、gif（小于 600KB 保留动图）、webp、svg、bmp、avif；heic 会尝试解码，解不开会提示。</p><div class="ccs-btns"><button type="button" class="ccs-btn pri wide" id="ipGo">${I('folder')} 选择文件</button></div>`
   :`<p class="ccs-sh-p">每行一条，或用空格、逗号隔开。链接以 http(s) 开头即可，每条自动变成一个表情。</p><textarea class="ccs-ta" id="ipUrls" rows="6" placeholder="https://…/a.gif&#10;https://…/b.png"></textarea><div class="ccs-btns"><button type="button" class="ccs-btn pri wide" id="ipGo">生成表情包</button></div>`}
   <p class="ccs-sh-p" id="ipMsg"></p>`,sh=>{bindCatPicker(sh,()=>cat,v=>cat=v);const msg=sh.querySelector('#ipMsg');
    sh.querySelector('#ipGo').onclick=async()=>{
      if(mode==='url'){const raw=sh.querySelector('#ipUrls').value;const L=[...new Set((raw.match(/(?:https?:\/\/|data:image\/)[^\s,，;；"'<>]+/g)||[]))];if(!L.length)return toast('没有识别到链接');
        L.forEach((u,i)=>stk().items.push({id:uid('s')+i,cat,src:u,name:decodeURIComponent((u.split('?')[0].split('/').pop()||'').slice(0,30))||'表情',ts:Date.now()}));save('stickers');toast(`已生成 ${L.length} 个表情`);closeSheet(sh);cb&&cb();return}
      pickImage(0,0,true,'image/*,.heic,.heif,.gif,.webp,.avif,.bmp,.svg,.png,.jpg,.jpeg').then(async fs=>{let ok=0,bad=0;msg.textContent='正在导入…';
        for(const f of fs){try{const u=await readImg(f,320,.86,true);stk().items.push({id:uid('s')+ok,cat,src:u,name:f.name.replace(/\.[^.]+$/,'').slice(0,30),ts:Date.now()});ok++}catch(e){bad++}}
        save('stickers');toast(`导入 ${ok} 张${bad?`，${bad} 张无法识别`:''}`);closeSheet(sh);cb&&cb()}).catch(()=>{})}},{tall:mode==='url'})}
function moveSheet(ids,cb){let cat='default';sheet(`<div class="ccs-sh-h"><b>移动到分类</b><i>Movere</i></div>${catPicker(cat)}<div class="ccs-btns"><button type="button" class="ccs-btn pri wide" id="mvOk">移动 ${ids.length} 张</button></div>`,sh=>{bindCatPicker(sh,()=>cat,v=>cat=v);
  sh.querySelector('#mvOk').onclick=()=>{stk().items.forEach(i=>{if(ids.includes(i.id))i.cat=cat});save('stickers');closeSheet(sh);cb&&cb()}})}

/* ================= 美化（列表/朋友圈/通讯录/我的 · 每个都有教程） ================= */
const BT={list:'列表',moments:'朋友圈',contacts:'通讯录',me:'我的'};
const TUT={
 list:['点下面「背景图片」上传或粘贴图片链接，整个列表页会铺上这张图。','「框的透明度」调置顶框和普通框的不透明程度：背景图越花，框调得越不透明越好读。','头像形状、英文副行、花体标题可以分别开关；单独一行想换底色，在列表里把那一行向左滑，点「美化」。','会写 CSS 的话，在最下面「自定义 CSS」里写，选择器从 #ccsShell .ccs-page[data-p="list"] 开始。'],
 moments:['「主页背景」就是朋友圈顶部的横幅，在「我的 → 编辑主页 → 更换背景」也能改。','「强调色」改变点赞、转帖、链接的颜色，默认是黑白灰。','「查看数」开关控制帖子下面要不要显示浏览量。','自定义 CSS 的选择器从 #ccsShell .ccs-page[data-p="moments"] 开始，帖子是 .ccs-xp。'],
 contacts:['通讯录是简洁列表，好友多于 8 位时按拼音首字母分节，右侧可以点字母跳转。','「头像形状」可以选圆形或圆角方形；「显示副行」控制名字下面那一行身份/简介。','分组在右上角的分组按钮里新建、重命名、删除；空分组不会出现在顶部的分段里。','背景图片会铺在整个通讯录页；自定义 CSS 选择器从 #ccsShell .ccs-page[data-p="contacts"] 开始。'],
 me:['「我的页背景」会铺在整个「我的」页面，和编辑主页里的是同一张。','「头像描边」选灰、绿或不描边。','分类框、精选圆圈的样式可以用自定义 CSS 改：.ccs-catbox、.ccs-ighl。','改坏了点最下面「恢复默认」，只会恢复这一页的美化，不会动数据。']};
function pBeautify(el){const t=S.bTab,k=D().skin[t];
  const sw=(key,on,label)=>`<div class="ccs-brow"><span>${label}</span><button type="button" class="ccs-sw2 ${on?'on':''}" data-tg="${key}"></button></div>`;
  const ch=(key,cur,opts,label)=>`<div class="ccs-brow"><span>${label}</span><div class="ccs-seg">${opts.map(([v,n])=>`<button type="button" data-ch="${key}" data-v="${v}" class="${String(cur)===String(v)?'on':''}">${n}</button>`).join('')}</div></div>`;
  let opts='';
  const bgRow=`<div class="ccs-brow"><span>${t==='moments'?'帖子区背景':'背景图片'}</span><div class="ccs-frow-r"><button type="button" class="ccs-mini" data-bg>${k.bg?'更换':'选择'}</button><button type="button" class="ccs-mini" data-bgu>链接</button>${k.bg?'<button type="button" class="ccs-mini red" data-bgx>移除</button>':''}</div></div>
    <div class="ccs-brow"><span>背景颜色</span><div class="ccs-swatches sm">${['','#f3f3f0','#ebe8e1','#e4e7e2','#dedede','#121212','#1c1c1c'].map(c=>`<button type="button" data-col="${c}" class="${(k.bgColor||'')===c?'on':''}" style="${c?`background:${c}`:''}">${c?'':'无'}</button>`).join('')}</div></div>`;
  if(t==='list')opts=bgRow+`<div class="ccs-brow"><span>框的透明度</span><input type="range" min="0.2" max="1" step="0.05" value="${k.alpha??0.86}" data-rg="alpha"></div>`+ch('avatar',k.avatar||'circle',[['circle','圆形'],['arch','拱门'],['square','方形']],'头像形状')+sw('en',k.en!==false,'显示英文副行')+sw('script',k.script!==false,'花体英文标题');
  if(t==='moments')opts=`<div class="ccs-brow"><span>主页横幅</span><div class="ccs-frow-r"><button type="button" class="ccs-mini" data-ban>${me().banner?'更换':'选择'}</button>${me().banner?'<button type="button" class="ccs-mini red" data-banx>移除</button>':''}</div></div>`+ch('accent',k.accent||'',[['','黑白'],['#48484a','深灰'],['#8a2b2b','赭红'],['#1d9bf0','X 蓝']],'强调色')+sw('views',k.views!==false,'显示查看数')+bgRow;
  if(t==='contacts')opts=ch('shape',k.shape==='square'?'square':'circle',[['circle','圆形'],['square','方形']],'头像形状')+sw('sub',k.sub!==false,'显示副行')+bgRow;
  if(t==='me')opts=ch('ring',k.ring||'grey',[['grey','灰'],['green','绿'],['none','无']],'头像描边')+bgRow;
  el.innerHTML=`${subHead('美化','Ornamentum')}<div class="ccs-scroll ccs-bea"><div class="ccs-btabs">${Object.entries(BT).map(([x,n])=>`<button type="button" data-bt="${x}" class="${x===t?'on':''}">${n}</button>`).join('')}</div>
   ${window.CCS_TUT?'':`<div class="ccs-gt">教程 · ${BT[t]}美化怎么用</div><div class="ccs-group tut">${TUT[t].map((s,i)=>`<div class="ccs-step"><i>${['I','II','III','IV'][i]}</i><p>${s}</p></div>`).join('')}</div>`}
   <div class="ccs-gt">${BT[t]}外观</div><div class="ccs-group">${opts}</div>
   ${tutHTML(t)}
   <div class="ccs-gt">自定义 CSS（高级）</div><div class="ccs-group"><textarea class="ccs-ta mono" id="bCss" rows="5" placeholder="#ccsShell .ccs-page[data-p=&quot;${t}&quot;] .ccs-box{ border-radius:30px }">${E(S.cssDraft&&S.cssDraft[t]!=null?S.cssDraft[t]:(k.css||''))}</textarea><div class="ccs-btns in"><button type="button" class="ccs-btn" id="bCssOk">应用 CSS</button></div></div>
   <div class="ccs-btns"><button type="button" class="ccs-btn wide" id="bPrev">${I('eye')} 去看看效果</button></div>
   <button type="button" class="ccs-link red c" id="bReset">恢复「${BT[t]}」默认美化</button></div>`;
  bindPop(el);const re=()=>{save('skin');applySkin();render();refreshSub(el)};
  el.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{S.bTab=b.dataset.bt;refreshSub(el)});
  el.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const key=b.dataset.tg;k[key]=k[key]===false?true:false;re()});
  el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{k[b.dataset.ch]=b.dataset.v;re()});
  el.querySelectorAll('[data-rg]').forEach(r=>{r.oninput=()=>{k[r.dataset.rg]=+r.value;applySkin()};r.onchange=()=>{save('skin');render()}});
  el.querySelectorAll('[data-col]').forEach(b=>b.onclick=()=>{k.bgColor=b.dataset.col;re()});
  const bg=el.querySelector('[data-bg]');bg&&(bg.onclick=()=>pickImage(1000,.78).then(u=>{k.bg=u;if(t==='me')me().igBg=u;re()}).catch(()=>{}));
  const bgu=el.querySelector('[data-bgu]');bgu&&(bgu.onclick=()=>{const u=prompt('图片链接（https://…）',k.bg&&!String(k.bg).startsWith('data:')?k.bg:'');if(u!=null){k.bg=u.trim();if(t==='me')me().igBg=k.bg;re()}});
  const bgx=el.querySelector('[data-bgx]');bgx&&(bgx.onclick=()=>{k.bg='';if(t==='me')me().igBg='';re()});
  const ban=el.querySelector('[data-ban]');ban&&(ban.onclick=()=>pickImage(900,.8).then(u=>{me().banner=u;re()}).catch(()=>{}));
  const banx=el.querySelector('[data-banx]');banx&&(banx.onclick=()=>{me().banner='';re()});
  const ta=el.querySelector('#bCss');S.cssDraft=S.cssDraft||{};ta.addEventListener('input',()=>{S.cssDraft[t]=ta.value});
  el.querySelector('#bCssOk').onclick=()=>{k.css=ta.value;delete S.cssDraft[t];re();toast('CSS 已应用')};
  bindTut(el,t,ta);
  el.querySelector('#bPrev').onclick=()=>{S.tab=t;while(subs.firstChild)subs.firstChild.remove();render()};
  el.querySelector('#bReset').onclick=()=>confirmDo('恢复默认',`恢复「${BT[t]}」的默认美化？不会删除任何聊天或资料。`,()=>{D().skin[t]={};if(S.cssDraft)delete S.cssDraft[t];if(t==='me')me().igBg='';re()});}
/* 代码解读教程（数据在 chat-shell-tut.js → window.CCS_TUT）：结构 / 变量 / 示例 / 常见坑，可折叠；示例可复制、可填入自定义 CSS */
function tutHTML(t){const T=window.CCS_TUT;if(!T||!T[t])return '';const P=T[t];S.tutOpen=S.tutOpen||{};
  const sec=(id,name,tag,sub,body)=>`<details class="ccs-td" data-ts="${id}"${S.tutOpen[t+':'+id]?' open':''}><summary><span>${name}</span><em class="ccs-tag">${tag}</em><small>${sub}</small></summary><div class="ccs-tdb">${body}</div></details>`;
  const tree=P.tree.map(([d,sel,txt])=>`<div class="ccs-tr" style="--d:${d}"><code>${d?'└ ':''}${E(sel)}</code><small>${E(txt)}</small></div>`).join('');
  const vr=([v,def,txt])=>`<div class="ccs-vr"><code>${E(v)}</code><span>${E(def)}</span><small>${E(txt)}</small></div>`;
  const vars=(P.vars.length?`<p class="ccs-tdn">这一页专用</p>${P.vars.map(vr).join('')}<p class="ccs-tdn">四页通用（写在 #ccsShell 上；在某一页的 .ccs-page 上重写就只改那一页，记得同时写 color:var(--ink)）</p>`:`<p class="ccs-tdn">这一页没有专用变量，用下面四页通用的。写在 #ccsShell 上会改全部四页；写在 #ccsShell .ccs-page[data-p="${t}"] 上只改这一页（改字色变量时同一条里再写 color:var(--ink)）。</p>`)+T.vars.map(vr).join('');
  const ex=P.ex.map((x,i)=>`<div class="ccs-ex"><h4><em class="ccs-tag">例 ${pad(i+1)}</em>${E(x.t)}</h4><pre class="ccs-code">${E(x.css)}</pre>
    <div class="ccs-exb"><button type="button" data-excp="${i}">复制</button><button type="button" data-exfill="${i}">填入自定义 CSS</button></div>
    <ol class="ccs-exn">${x.n.map(([a,b])=>`<li><code>${E(a)}</code>${E(b)}</li>`).join('')}</ol></div>`).join('');
  const pits=T.pits.map(([a,b],i)=>`<div class="ccs-pit"><b><em class="ccs-tag">${pad(i+1)}</em>${a}</b><p>${b}</p></div>`).join('');
  return `<div class="ccs-gt">代码解读教程 · ${BT[t]}</div><div class="ccs-tut"><p class="ccs-tut-in">${E(P.intro)}</p>
   ${sec('tree','结构','DOM','这一页由哪些块组成',`<p class="ccs-tdn">缩进表示「在谁里面」。写选择器时从上往下挑：外层在前、内层在后，中间用空格隔开。</p>${tree}`)}
   ${sec('vars','变量','VAR','改一个值，整页跟着变',vars)}
   ${sec('ex','示例',`${P.ex.length} 段`,'复制或填入后点「应用 CSS」',ex)}
   ${sec('pits','常见坑','FAQ','没生效、改坏了看这里',pits)}</div>`}
function bindTut(el,t,ta){const T=window.CCS_TUT;if(!T||!T[t])return;const P=T[t];
  el.querySelectorAll('.ccs-td').forEach(d=>d.addEventListener('toggle',()=>{S.tutOpen[t+':'+d.dataset.ts]=d.open}));
  const copy=txt=>{const done=()=>toast('已复制');try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(done,fb);return}}catch(e){}fb();
    function fb(){const a=document.createElement('textarea');a.value=txt;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){toast('复制失败，请长按代码手动复制')}a.remove()}};
  el.querySelectorAll('[data-excp]').forEach(b=>b.onclick=()=>copy(P.ex[+b.dataset.excp].css));
  el.querySelectorAll('[data-exfill]').forEach(b=>b.onclick=()=>{const css=P.ex[+b.dataset.exfill].css;const cur=ta.value.replace(/\s+$/,'');
    if(cur.includes(css))return toast('这段已经在自定义 CSS 里了');ta.value=(cur?cur+'\n\n':'')+css;S.cssDraft[t]=ta.value;
    ta.scrollIntoView({block:'center',behavior:'smooth'});toast('已填入，点「应用 CSS」生效')});}
/* 我的 页背景：编辑主页里的 igBg 与 skin.me.bg 同步 */

/* ================= 收藏 / 相册 / 隐藏 / 设置 / 关于 ================= */
function pFavs(el){const L=D().favs;el.innerHTML=`${subHead('收藏','Thesaurus')}<div class="ccs-scroll"><div class="ccs-fadd"><textarea id="fvIn" rows="2" placeholder="记一条想收藏的话…"></textarea><button type="button" class="ccs-btn pri" id="fvOk">收藏</button></div>
  ${L.length?`<div class="ccs-box pad">${L.map((f,i)=>`<div class="ccs-fav"><p>${E(f.text).replace(/\n/g,'<br>')}</p><small>${E(f.from||'笔记')} · ${new Date(f.ts).getMonth()+1}月${new Date(f.ts).getDate()}日</small><button type="button" class="ccs-mini red" data-fd="${i}">删除</button></div>`).join('')}</div>`:'<p class="ccs-empty">还没有收藏 · 朋友圈帖子点书签也会收进来</p>'}</div>`;
  bindPop(el);el.querySelector('#fvOk').onclick=()=>{const v=el.querySelector('#fvIn').value.trim();if(!v)return;L.unshift({id:uid('f'),text:v,from:'笔记',ts:Date.now()});save('favs');refreshSub(el)};
  el.querySelectorAll('[data-fd]').forEach(b=>b.onclick=()=>{const f=L[+b.dataset.fd];if(f.pid){const p=findPost(f.pid);if(p)p.bookmarked=false}L.splice(+b.dataset.fd,1);save('favs');refreshSub(el)});}
function pAlbum(el){const ims=D().moments.flatMap(p=>(p.imgs||[]).map(u=>({u,p})));el.innerHTML=`${subHead('相册','Pinacotheca')}<div class="ccs-scroll">${ims.length?`<div class="ccs-xgrid">${ims.map(x=>`<span data-pid="${E(x.p.id)}" style="background-image:url('${E(x.u)}')"></span>`).join('')}</div>`:'<p class="ccs-empty">朋友圈里发过的图片会收在这里</p>'}</div>`;bindPop(el);el.querySelectorAll('[data-pid]').forEach(x=>x.onclick=()=>push(pPost,x.dataset.pid))}
function pHidden(el){const d=D(),L=d.hidden.filter(id=>charById(id));el.innerHTML=`${subHead('隐藏的聊天','Arcana')}<div class="ccs-scroll"><p class="ccs-note">隐藏后不在列表里出现，聊天记录不受影响。点「发消息」或「取消隐藏」都会放回列表。</p>
  ${L.length?`<div class="ccs-box">${L.map(id=>`<div class="ccs-li">${avHTML(id,'s')}<b>${E(name(id))}</b><small>${E(listTime(lastMsg(id)))}</small><button type="button" class="ccs-mini" data-un="${E(id)}">取消隐藏</button><button type="button" class="ccs-mini" data-go="${E(id)}">发消息</button></div>`).join('')}</div>`:'<p class="ccs-empty">没有隐藏的聊天</p>'}</div>`;
  bindPop(el);el.querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>{d.hidden=d.hidden.filter(x=>x!==b.dataset.un);save('hidden');refreshSub(el);toast('已放回列表')});el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>openConvo(b.dataset.go))}
function pSettings(el){const k=D().skin.list;el.innerHTML=`${subHead('设置','Ordo')}<div class="ccs-scroll ccs-bea">
  <div class="ccs-gt">显示</div><div class="ccs-group"><div class="ccs-brow"><span>列表显示英文副行</span><button type="button" class="ccs-sw2 ${k.en!==false?'on':''}" data-k="en"></button></div><div class="ccs-brow"><span>花体英文标题</span><button type="button" class="ccs-sw2 ${k.script!==false?'on':''}" data-k="script"></button></div>
  <div class="ccs-brow btn" data-go="beautify"><span>美化</span><i>${I('back','r')}</i></div><div class="ccs-brow btn" data-go="hidden"><span>隐藏的聊天</span><i>${I('back','r')}</i></div></div>
  <div class="ccs-gt">资料</div><div class="ccs-group"><div class="ccs-brow btn" data-go="edit"><span>编辑主页（微信名 · 头像 · 签名 · 背景）</span><i>${I('back','r')}</i></div><div class="ccs-brow btn" data-go="wallet"><span>钱包</span><i>${I('back','r')}</i></div><div class="ccs-brow btn" data-go="stickers"><span>表情包</span><i>${I('back','r')}</i></div></div>
  <div class="ccs-gt">数据</div><div class="ccs-group"><div class="ccs-brow btn" data-go="export"><span>导出外壳数据（JSON）</span><i>${I('share')}</i></div><div class="ccs-brow btn" data-go="import"><span>导入外壳数据</span><i>${I('folder')}</i></div></div>
  <p class="ccs-note">外壳数据 = 置顶、隐藏、分组、朋友圈、主页、钱包、表情包、美化。聊天记录在对话页里单独导入导出。</p></div>`;
  bindPop(el);el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k[b.dataset.k]=k[b.dataset.k]===false;save('skin');applySkin();render();refreshSub(el)});
  el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g==='edit')push(pEditProfile);else if(g==='export'){const blob=new Blob([JSON.stringify(D(),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='chat-shell-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
    else if(g==='import'){fileIn.value='';fileIn.multiple=false;fileIn.accept='.json,application/json';fileIn.onchange=async()=>{const f=fileIn.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(typeof j!=='object'||!j)throw 0;confirmDo('导入外壳数据','会覆盖当前的置顶、分组、朋友圈、钱包、表情包和美化设置（聊天记录不受影响）。',()=>{PD().chatShell=j;D();save('import');applySkin();render();toast('已导入')})}catch(e){toast('文件格式不对')}};fileIn.click()}
    else openBox(g)});}
function pAbout(el){el.innerHTML=`${subHead('关于','De nobis')}<div class="ccs-scroll"><div class="ccs-about"><i>Stratum Clausum —</i><small>WHERE LEAVES CLOSE OVER THE LIGHT</small><p>聊天外壳 v1<br>列表 · 通讯录 · 朋友圈 · 我的</p><p class="sm">a canopy of small things, kept beneath the leaves.</p></div></div>`;bindPop(el)}

/* ================= 接入：openModuleApp('chat') ================= */
const prevOpen=window.openModuleApp;
if(typeof prevOpen==='function'){
  window.openModuleApp=function(id){
    if(id==='chat'&&!window.__ccsDirect){
      const modOpen=modApp&&modApp.classList.contains('open');
      if(modOpen){/* 从档案等页面点「信息」：直接进这个人的对话 */const a=PD().activeCharId;const d=D();if(!d.contacts.includes(a)){d.contacts.push(a);save('contacts')}
        if(window.scConvo&&scConvo.open){try{scConvo.open(a);return}catch(e){}}window.__ccsDirect=true;try{return prevOpen.apply(this,arguments)}finally{window.__ccsDirect=false}}
      try{document.getElementById('spotlightOverlay').classList.remove('open');document.getElementById('appSheet').classList.remove('open')}catch(e){}
      openShell();return}
    return prevOpen.apply(this,arguments)};
}
/* 对话页关闭 / 变化 → 刷新列表 */
function refreshSoon(){if(!S.open)return;clearTimeout(refreshSoon.t);refreshSoon.t=setTimeout(()=>{const a=PD().activeCharId;if(!(window.scConvo&&scConvo.isOpen&&scConvo.isOpen()))markSeenIfOpenEnded(a);render();const top=subs.lastElementChild;if(top&&top._fn)refreshSub(top)},60)}
function markSeenIfOpenEnded(a){if(a&&D().contacts.includes(a)&&lastConvo===a){markSeen(a);lastConvo=null}}
let lastConvo=null;const _oc=openConvo;
window.addEventListener('sc-convo-close',e=>{const id=e.detail&&e.detail.charId;if(id&&D().contacts.includes(id))markSeen(id);refreshSoon()});
window.addEventListener('sc-convo-change',e=>{const id=e.detail&&e.detail.charId;if(id&&window.scConvo&&scConvo.isOpen&&scConvo.isOpen()&&scConvo.charId&&scConvo.charId()===id)D().seen[id]=maxId(id);refreshSoon()});
window.addEventListener('sc-contact-delete',e=>{const id=e.detail&&e.detail.charId;if(id)removeContact(id)});
window.addEventListener('ccs:change',e=>{if(e.detail&&e.detail.key==='')return;});
if(modApp)new MutationObserver(()=>{if(!modApp.classList.contains('open')&&S.open){const a=PD().activeCharId;if(a&&D().contacts.includes(a))markSeen(a);refreshSoon()}}).observe(modApp,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{}).observe(vp,{attributes:true,attributeFilter:['class']});

/* ================= 对外 API ================= */
const api={open:t=>openShell(t),close:closeShell,isOpen:()=>S.open,data:D,save:()=>save('api'),refresh:()=>render(),name,wx,groups:()=>groups(),setGroup,removeContact,
  openConvo,addContact:id=>{const d=D();if(charById(id)&&!d.contacts.includes(id)){d.contacts.push(id);save('contacts');render()}},
  addFav:(text,from)=>{D().favs.unshift({id:uid('f'),text:String(text||''),from:from||'聊天',ts:Date.now()});save('favs')}};
window.scShell=api;window.scChatShell=api;
/* 从对话页等外部打开钱包/表情包：外壳临时浮到 #moduleApp 之上，返回后回到原处 */
function openExternal(fn){const wasOpen=S.open;const over=modApp&&modApp.classList.contains('open');if(over)root.classList.add('over');if(!wasOpen)openShell('me');const el=push(fn);if(over||!wasOpen)el._ext={wasOpen};return el}
window.scWallet={balance:card=>{const w=wl();return cardBal(card&&w.cards[card]?card:w.active)},addTxn,list:card=>wl().txns.filter(t=>!card||t.card===card),active:()=>wl().active,open:()=>{openExternal(pWallet)}};
window.scStickers={cats:()=>stCats(),list:cat=>stk().items.filter(i=>!cat||cat==='all'||(i.cat||'default')===cat).map(i=>({id:i.id,cat:i.cat||'default',src:i.src,name:i.name||''})),open:()=>{openExternal(pStickers)},
  add:(src,cat,nm)=>{if(!src)return null;const it={id:uid('s'),cat:cat||'default',src,name:nm||'表情',ts:Date.now()};stk().items.push(it);save('stickers');return it}};
try{D();save('init')}catch(e){console.error('[ccs] init',e)}
})();
