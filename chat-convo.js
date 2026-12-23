/* ===== 郁闭层 · 对话页 v1 =====
   iMessage 式一对一对话页。接管 renderModuleView('chat')，把整页画进 #modContainer（#moduleApp 加 .scv-on）。
   消息仍存 appData.partitionsData.chatHistory；每个联系人的设置存 appData.partitionsData.chatConvo[charId]。
   备注/拉黑/分组优先写到聊天外壳（scShell）里，没有外壳时存在 chatConvo 里。 */
(function(){
'use strict';
if(window.scConvo&&window.scConvo.__v)return;
if(typeof appData==='undefined'||typeof window.renderModuleView!=='function')return;
const app=document.getElementById('moduleApp'),box=document.getElementById('modContainer');
if(!app||!box)return;

/* ---------- 小工具 ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const fmt=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const uid=()=>Date.now()*1000+Math.floor(Math.random()*1000);
const fire=(n,d)=>{try{window.dispatchEvent(new CustomEvent(n,{detail:d}))}catch(e){}};
const EXT=t=>{const x=window.scConvoExt;return t&&x&&x[t]||null};/* 外部卡片扩展（外卖等）：window.scConvoExt[type]={preview,body,tap,describe,prompt,parse,control,made} */
const P={
 back:'<path d="M11 2L3 10.5 11 19"/>',chev:'<path d="M1 1l6 6-6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',dots:'<circle cx="5" cy="12" r="1.1"/><circle cx="12" cy="12" r="1.1"/><circle cx="19" cy="12" r="1.1"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',kb:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h.01M10 10h.01M13 10h.01M16 10h.01M7 14h10"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 9.5h.01M15 9.5h.01"/>',
 spark:'<path d="M11 3.5l1.6 4.6a3 3 0 0 0 1.8 1.8L19 11.5l-4.6 1.6a3 3 0 0 0-1.8 1.8L11 19.5l-1.6-4.6a3 3 0 0 0-1.8-1.8L3 11.5l4.6-1.6a3 3 0 0 0 1.8-1.8z"/><path d="M18.5 3v3M17 4.5h3"/>',
 stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',reply:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 tr:'<path d="M4 6h9M8.5 4v2M6 6c.5 3 2.5 5.5 5 6.5M11 6c-.6 3-2.6 5.6-5.5 7M12.5 20l3.5-8.5 3.5 8.5M13.7 17.2h4.6"/>',selc:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
 trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5"/>',share:'<path d="M12 15V4M8 8l4-4 4 4M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"/>',
 img:'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 15.5l-4.5-4.5-8.5 8.5"/>',
 xfer:'<path d="M5 9h14l-4-4M19 15H5l4 4"/>',pin:'<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
 gift:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 16.5h4"/>',
 expand:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 9.5h18"/>',
 user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.8 3.6-6 7-6s6.1 2.2 7 6"/>',tag:'<path d="M3 12V4h8l9.5 9.5-8 8z"/><circle cx="7.5" cy="8" r="1.2"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
 mask:'<path d="M4 5c5 2 11 2 16 0v6c0 5-3.6 8.5-8 9-4.4-.5-8-4-8-9z"/><path d="M8 10.5c1 .8 2 .8 3 0M13 10.5c1 .8 2 .8 3 0M9.5 15c1.6 1 3.4 1 5 0"/>',
 book:'<path d="M5 4.5h10a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h10"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.6 5.2 3.6 8.5s-1.1 6.1-3.6 8.5c-2.5-2.4-3.6-5.2-3.6-8.5S9.5 5.9 12 3.5z"/>',
 frame:'<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="8.8" stroke-dasharray="2 2.4"/>',brush:'<path d="M14 4l6 6-8 8H6v-6l8-8zM12 6l6 6"/>',
 hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3 2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>',
 down:'<path d="M12 4v11M8 11l4 4 4-4M5 20h14"/>',upl:'<path d="M12 16V5M8 9l4-4 4 4M5 20h14"/>',block:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
 chat:'<path d="M4 12a8 7 0 1 1 3.6 5.9L4 19l1.2-3.4A6.8 6.8 0 0 1 4 12z"/>',locate:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><circle cx="12" cy="12" r="7"/>'
};
const I=(k,c='i')=>`<svg class="${c}" viewBox="0 0 24 24">${P[k]||''}</svg>`;
const CH='<svg class="ch" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg>';

/* ---------- 媒体库（IndexedDB，图片不塞进 localStorage） ---------- */
const MEDIA={db:null,cache:new Map(),
 open(){if(this.db)return Promise.resolve(this.db);return new Promise((res,rej)=>{try{const r=indexedDB.open('scConvoMedia',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>{this.db=r.result;res(this.db)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
 async put(data){const id='m'+uid().toString(36);try{const db=await this.open();await new Promise((res,rej)=>{const tx=db.transaction('m','readwrite');tx.objectStore('m').put(data,id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});this.cache.set(id,data);return 'idb:'+id}catch(e){return data}},
 async get(id){if(this.cache.has(id))return this.cache.get(id);try{const db=await this.open();const v=await new Promise((res,rej)=>{const r=db.transaction('m').objectStore('m').get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});if(v)this.cache.set(id,v);return v||''}catch(e){return ''}}
};
const descCache=new Map();
function descImg(d){if(descCache.has(d))return descCache.get(d);
  const night=!!document.querySelector('#phoneViewport.night-mode');const bg=night?'#1f1f21':'#ecebe7',fg=night?'#d8d8d4':'#3a3a38';
  const t=String(d).slice(0,60);const lines=[];let cur='';for(const ch of t){cur+=ch;if(cur.length>=11){lines.push(cur);cur=''}}if(cur)lines.push(cur);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="560" viewBox="0 0 480 560"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${night?'#2b2b2e':'#d9d8d2'}"/></linearGradient></defs><rect width="480" height="560" fill="url(#g)"/><g fill="none" stroke="${fg}" stroke-opacity=".35" stroke-width="2"><rect x="40" y="40" width="400" height="480" rx="6"/><path d="M60 400l90-110 70 80 60-50 140 120"/><circle cx="330" cy="170" r="34"/></g><g font-family="Georgia,'Songti SC',serif" font-size="30" fill="${fg}" text-anchor="middle">${lines.slice(0,5).map((l,i)=>`<text x="240" y="${250+i*42-lines.length*14}">${E(l)}</text>`).join('')}</g><text x="240" y="490" font-family="-apple-system,sans-serif" font-size="16" letter-spacing="6" fill="${fg}" fill-opacity=".55" text-anchor="middle">PHOTO</text></svg>`;
  const u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);descCache.set(d,u);return u}
function srcOf(x){if(!x)return '';if(typeof x==='object')return x.d?descImg(x.d):(x.u||'');if(String(x).startsWith('idb:'))return MEDIA.cache.get(String(x).slice(4))||'';return String(x)}
function hydrate(root){root.querySelectorAll('img[data-idb]').forEach(async im=>{const v=await MEDIA.get(im.dataset.idb);if(v)im.src=v;im.removeAttribute('data-idb')});
  root.querySelectorAll('[data-bgidb]').forEach(async el=>{const v=await MEDIA.get(el.dataset.bgidb);if(v)el.style.backgroundImage=`url("${v}")`;el.removeAttribute('data-bgidb')})}
function imgTag(x){if(typeof x==='string'&&x.startsWith('idb:')){const id=x.slice(4),c=MEDIA.cache.get(id);return c?`<img src="${E(c)}" alt="">`:`<img data-idb="${E(id)}" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">`}return `<img src="${E(srcOf(x))}" alt="">`}
function compress(file,max=1280,q=.82){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const url=fr.result;if(/gif|svg/.test(file.type)&&file.size<1.5e6)return res(url);const im=new Image();im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const s=Math.min(1,max/Math.max(w,h));w=Math.round(w*s);h=Math.round(h*s);const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d');cx.drawImage(im,0,0,w,h);try{res(cv.toDataURL(/png/.test(file.type)&&max<=400?'image/png':'image/jpeg',q))}catch(e){res(url)}};im.onerror=()=>res(url);im.src=url};fr.onerror=()=>res('');fr.readAsDataURL(file)})}
function pickFiles(accept,multiple){return new Promise(res=>{const i=document.createElement('input');i.type='file';if(accept)i.accept=accept;i.multiple=!!multiple;i.style.display='none';document.body.appendChild(i);i.onchange=()=>{res([...i.files]);i.remove()};i.click();setTimeout(()=>{if(!i.files||!i.files.length){}},60000)})}

/* ---------- 数据 ---------- */
const DEF=()=>({v:1,proactive:{on:false,min:1,max:2,next:0},inner:false,theater:{on:false,style:'随机',rate:30},wb:{on:true,ids:null},frame:'',myFrame:'',bg:{type:'none',v:'',dim:0},bubble:'ink',
  showRead:true,showTime:false,avatarMode:'none',tz:{on:false,me:'auto',them:'auto'},tr:{on:false,from:'英文',to:'中文',mode:'auto'},mem:{layers:3,auto:false,threshold:60,list:[],upTo:0},remark:'',group:'',blocked:false,unread:0});
function S(id){const pd=PD();if(!pd.chatConvo||typeof pd.chatConvo!=='object')pd.chatConvo={};let s=pd.chatConvo[id];const d=DEF();
  if(!s){s=pd.chatConvo[id]=d}else{for(const k in d){if(s[k]==null)s[k]=d[k];else if(typeof d[k]==='object'&&!Array.isArray(d[k])&&d[k])for(const kk in d[k])if(s[k][kk]===undefined)s[k][kk]=d[k][kk]}}
  return s}
const chars=()=>PD().archiveProfiles||[];
const charOf=id=>chars().find(c=>c.id===id)||(typeof getActiveChar==='function'?getActiveChar():{id,name:'对方'});
const activeId=()=>PD().activeCharId||(chars()[0]||{}).id||'';
const msgsOf=id=>(PD().chatHistory||(PD().chatHistory=[])).filter(m=>m.charId===id||(!m.charId&&id===activeId()));
const shell=()=>window.scShell&&typeof window.scShell.data==='function'?window.scShell:null;
const shellData=()=>{const s=shell();if(!s)return null;try{return s.data()}catch(e){return null}};
function shellSave(key){const s=shell();if(s){try{s.save()}catch(e){save()}}else save();fire('ccs:change',{key})}
const baseName=c=>String(c.name||'对方').trim();
function displayName(id){const s=shell();if(s&&s.name){try{const n=s.name(id);if(n)return n}catch(e){}}const r=getRemark(id);return r||baseName(charOf(id))}
function getRemark(id){const d=shellData();if(d&&d.remarks&&d.remarks[id])return d.remarks[id];return S(id).remark||''}
function setRemark(id,v){const d=shellData();if(d){d.remarks=d.remarks||{};if(v)d.remarks[id]=v;else delete d.remarks[id];}S(id).remark=v;save();shellSave('remarks')}
function isBlocked(id){const d=shellData();if(d&&Array.isArray(d.blocked))return d.blocked.includes(id);return !!S(id).blocked}
function setBlocked(id,on){const d=shellData();if(d){d.blocked=(d.blocked||[]).filter(x=>x!==id);if(on)d.blocked.push(id)}S(id).blocked=!!on;save();shellSave('blocked')}
function groupsAll(){const s=shell();if(s&&s.groups){try{return s.groups()||[]}catch(e){}}const set=new Set(['挚友','同僚','远方']);Object.values(PD().chatConvo||{}).forEach(x=>{if(x&&x.group)set.add(x.group)});return [...set].map(n=>({id:n,name:n,members:Object.keys(PD().chatConvo||{}).filter(k=>(PD().chatConvo[k]||{}).group===n)}))}
function groupNames(id){return groupsAll().filter(g=>(g.members||[]).includes(id)).map(g=>g.name)}
function setGroups(id,ids){const s=shell();if(s&&s.setGroups){try{s.setGroups(id,ids);shellSave('groups');return}catch(e){}}S(id).group=ids[0]||'';save()}
function addGroup(name){const s=shell(),d=shellData();if(s&&d){d.groups=d.groups||[];const g={id:'g'+uid().toString(36),name,members:[]};d.groups.push(g);shellSave('groups');return g.id}return name}
function myAvatar(){const d=shellData();return (d&&d.profile&&d.profile.avatar)||(appData.account||{}).avatar||''}
function myName(){const d=shellData();return (d&&d.profile&&d.profile.name)||(appData.account||{}).name||'我'}
function setUnread(id,n){const d=shellData();if(d){d.unread=d.unread||{};if(n)d.unread[id]=n;else delete d.unread[id];shellSave('unread')}S(id).unread=n;save()}
function addUnread(id){const d=shellData();const cur=d&&d.unread?(d.unread[id]||0):(S(id).unread||0);setUnread(id,cur+1)}

function msgTime(m){if(m.t)return new Date(m.t);const x=String(m.ts||'').match(/(?:(\d{4})-(\d{2})-(\d{2})\s+)?(\d{1,2}):(\d{2})/);if(!x)return null;if(!x[1])return {noDate:true,h:+x[4],mi:+x[5]};return new Date(+x[1],+x[2]-1,+x[3],+x[4],+x[5])}
function hhmm(d){if(!d)return '';if(d.noDate)return `${pad(d.h)}:${pad(d.mi)}`;return `${pad(d.getHours())}:${pad(d.getMinutes())}`}
function dayLabel(d){if(!d||d.noDate)return '今天';const n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate()),diff=Math.round((a-b)/864e5);
  if(diff===0)return '今天';if(diff===1)return '昨天';if(diff<7&&diff>0)return '星期'+'日一二三四五六'[d.getDay()];return d.getFullYear()===n.getFullYear()?`${d.getMonth()+1}月${d.getDate()}日`:`${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`}
function newMsg(id,role,o){const now=new Date();const m=Object.assign({id:uid(),charId:id,role,text:'',ts:fmt(now),t:now.getTime()},o||{});(PD().chatHistory||(PD().chatHistory=[])).push(m);return m}
function preview(m){if(!m)return '';switch(m.type){case 'image':return `[图片${(m.images||[]).length>1?' ×'+m.images.length:''}]`;case 'sticker':return '[表情包]';case 'voice':return `[语音] ${m.voice&&m.voice.sec||1}″`;
  case 'transfer':return `[转账] ¥${Number(m.amount||0).toFixed(2)}`;case 'location':return `[位置] ${m.place||''}`;case 'gift':return `[礼物] ${m.gift||''}`;case 'file':return `[文件] ${(m.file||{}).name||''}`;case 'theater':return `[小剧场] ${m.title||''}`;case 'system':return m.text||'';default:{const x=EXT(m.type);if(x&&x.preview)try{return x.preview(m)}catch(e){}return m.text||''}}}
function stickerList(cat){const st=window.scStickers;if(st&&st.list){try{return st.list(cat)||[]}catch(e){}}const d=shellData();const items=(d&&d.stickers&&d.stickers.items)||PD().stickers||[];return cat?items.filter(x=>(x.cat||'default')===cat):items}
function stickerCats(){const st=window.scStickers;if(st&&st.cats){try{return st.cats()||[]}catch(e){}}const d=shellData();const cats=(d&&d.stickers&&d.stickers.cats)||[{id:'default',name:'默认'}];return cats}

/* ---------- 状态 ---------- */
const V={id:null,el:null,quote:null,panel:null,voice:false,sel:null,gen:null,genId:null,lastCount:0,sheetStack:[],viewer:null};
function isOpen(){let cur=null;try{cur=currentModuleId}catch(e){}return !!(V.el&&V.el.isConnected&&app.classList.contains('open')&&cur==='chat')}

/* ---------- 接管 chat 渲染 ---------- */
const prevRender=window.renderModuleView;
window.renderModuleView=function(id){
  if(id==='chat'){try{return renderConvo()}catch(e){console.error('[scv]',e);app.classList.remove('scv-on');return prevRender.apply(this,arguments)}}
  if(app.classList.contains('scv-on'))leave();
  return prevRender.apply(this,arguments)};
function leave(){app.classList.remove('scv-on');V.el=null;V.sel=null;V.quote=null;V.panel=null}
new MutationObserver(()=>{if(!app.classList.contains('open')&&V.el){V.panel=null;V.sel=null;closeFx();}}).observe(app,{attributes:true,attributeFilter:['class']});

function renderConvo(){
  const id=activeId();const c=charOf(id);const s=S(id);
  if(V.id!==id){V.quote=null;V.panel=null;V.voice=false;V.sel=null}
  V.id=id;V.lastCount=0;
  try{if(c&&c.greeting&&String(c.greeting).trim()&&!msgsOf(id).length){newMsg(id,'peer',{type:'text',text:String(c.greeting).replace(/\{\{user\}\}|<USER>/gi,myName()).trim(),greeting:1});save()}}catch(e){}
  const titleEl=document.getElementById('modTitle');if(titleEl)titleEl.textContent=displayName(id);
  const slot=document.getElementById('modActionSlot');if(slot)slot.innerHTML='';
  app.classList.add('scv-on');app.classList.remove('ccx-chat','ccx-sel');
  box.innerHTML=`<div class="scv" id="scConvo"><div class="scv-wall"></div><div class="scv-list" role="log"></div>
   <header class="scv-nav glass"><button class="scv-back" type="button" aria-label="返回"><svg viewBox="0 0 13 22">${P.back}</svg><b hidden></b></button>
   <button class="scv-who" type="button" aria-label="联系人信息"><span class="scv-av"></span><span class="nm"><span></span><svg viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg></span></button>
   <div class="scv-right"><button class="scv-ib more" type="button" aria-label="设置">${I('dots')}</button></div></header>
   <footer class="scv-bar"></footer></div>`;
  V.el=box.querySelector('.scv');
  const el=V.el;
  [el,box,app].forEach(x=>{if(!x._scvLock){x._scvLock=1;x.addEventListener('scroll',()=>{if(app.classList.contains('scv-on')&&x.scrollTop)x.scrollTop=0},{passive:true})}});
  el.querySelector('.scv-back').onclick=()=>{if(V.sel){V.sel=null;return draw()}const b=document.getElementById('modBackBtn');stopGen();if(b)b.click();fire('sc-convo-close',{charId:id})};
  el.querySelector('.scv-who').onclick=()=>openSettings();
  el.querySelector('.more').onclick=()=>openSettings();
  const list=el.querySelector('.scv-list');
  list.addEventListener('scroll',()=>el.querySelector('.scv-nav').classList.toggle('sh',list.scrollTop>4),{passive:true});
  setUnread(id,0);
  applyLook();drawHead();drawBar();draw(true);
  if(V.gen&&V.genId===id)showTyping(true);
  return true}
function applyLook(){const el=V.el;if(!el)return;const s=S(V.id);
  el.dataset.bub=s.bubble||'ink';el.dataset.av=s.avatarMode||'none';
  const w=el.querySelector('.scv-wall');w.removeAttribute('data-bgidb');w.style.backgroundImage='';w.style.background='';w.style.setProperty('--dim',0);
  const bg=s.bg||{};
  if(bg.type==='image'&&bg.v){if(String(bg.v).startsWith('idb:'))w.dataset.bgidb=bg.v.slice(4);else w.style.backgroundImage=`url("${bg.v}")`;w.style.setProperty('--dim',(bg.dim||0)/100)}
  else if(bg.type==='preset'&&BGS[bg.v])w.style.background=BGS[bg.v].css(isNight());
  hydrate(el)}
const isNight=()=>!!document.querySelector('#phoneViewport.night-mode');
function avHTML(src,name,frame){const f=frame?`<i style="background-image:url('${E(srcOf(frame))}')"></i>`:'';
  if(frame&&String(frame).startsWith('idb:')){const c=MEDIA.cache.get(frame.slice(4));if(c)return `<span class="scv-av" style="background-image:url('${E(src)}')">${src?'':E(name)}<i style="background-image:url('${E(c)}')"></i></span>`;
    return `<span class="scv-av" style="background-image:url('${E(src)}')">${src?'':E(name)}<i data-bgidb="${E(frame.slice(4))}"></i></span>`}
  return `<span class="scv-av" style="${src?`background-image:url('${E(src)}')`:''}">${src?'':E(name)}${f}</span>`}
function drawHead(){const el=V.el;if(!el)return;const id=V.id,c=charOf(id),s=S(id),nm=displayName(id);
  const av=el.querySelector('.scv-who .scv-av');av.outerHTML=avHTML(c.avatar||'',(baseName(c)[0]||'·'),s.frame);
  el.querySelector('.scv-who .nm span').textContent=nm;
  let st=el.querySelector('.scv-who .st');if(st)st.remove();
  if(V.gen&&V.genId===id){el.querySelector('.scv-who').insertAdjacentHTML('beforeend','<span class="st">正在输入…</span>')}
  else if(isBlocked(id))el.querySelector('.scv-who').insertAdjacentHTML('beforeend','<span class="st">已拉黑</span>');
  else if(s.tz.on){const t=tzNow(themTz(s));el.querySelector('.scv-who').insertAdjacentHTML('beforeend',`<span class="st">对方当地 ${t}</span>`)}
  const d=shellData();let n=0;if(d&&d.unread)for(const k in d.unread)if(k!==id)n+=d.unread[k]||0;const b=el.querySelector('.scv-back b');b.hidden=!n;b.textContent=n>99?'99+':n;
  hydrate(el.querySelector('.scv-nav'))}

/* ---------- 消息绘制 ---------- */
function draw(toBottom){const el=V.el;if(!el)return;const list=el.querySelector('.scv-list');const id=V.id,s=S(id),c=charOf(id);
  const M=msgsOf(id);const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<120;const keep=list.scrollTop;
  el.classList.toggle('sel',!!V.sel);
  let h='',last=null,lu=-1;M.forEach((m,i)=>{if(m.role==='user'&&m.type!=='theater'&&m.type!=='system')lu=i});
  const readAt=lu>-1?M.slice(lu+1).find(m=>m.role!=='user'&&m.type!=='theater'&&m.type!=='system'):null;
  const thAv=c.avatar||'',thNm=baseName(c)[0]||'·',meAv=myAvatar(),meNm=(myName()[0]||'我');
  const fresh=M.length>V.lastCount&&V.lastCount>0?M.length-V.lastCount:0;
  M.forEach((m,i)=>{const t=msgTime(m);
    const tm=t&&!t.noDate?t.getTime():null;
    if(i===0||(tm&&last&&last.tm&&tm-last.tm>=15*60e3)||(tm&&last&&!last.tm)){h+=`<div class="scv-ts">${i===0?'<b>iMessage</b>':''}${dayLabel(t)} ${hhmm(t)}</div>`}
    last={tm:tm||(last&&last.tm)};
    if(m.type==='system'){h+=`<div class="scv-sys${m.av?' av':''}">${m.av?`<span class="avt" style="background-image:url('${E(m.av)}')"></span>`:''}${E(m.text)}</div>`;return}
    if(m.type==='theater'){h+=theaterCard(m,i);return}
    const me=m.role==='user';const nx=M[i+1];const pv=M[i-1];
    const tail=!nx||nx.role!==m.role||nx.type==='theater'||nx.type==='system'||(msgTime(nx)&&t&&!t.noDate&&msgTime(nx).getTime&&msgTime(nx).getTime()-t.getTime()>=15*60e3);
    const gap=pv&&(pv.role!==m.role||pv.type==='theater');
    const cls=['scv-row',me?'me':'them',tail?'tail':'',gap?'gap':'',m.react?'hasrx':'',V.sel&&V.sel.has(m.id)?'pk':'',fresh&&i>=M.length-fresh?'new':''].join(' ');
    let body=bodyOf(m,me);
    let extra='';
    if(m.quote&&m.quote.text)extra+=`<div class="scv-q">回复 ${E(m.quote.who||'')}：${E(m.quote.text)}</div>`;
    if(!me&&m.type!=='image'&&m.type!=='sticker'&&(m.type||'text')==='text'){
      if(m.tr)extra+=`<button class="scv-link trl" type="button">${I('tr')}${m.trOpen?'已翻译 · 显示原文':'显示译文'}</button>`;
      else if(s.tr.on&&s.tr.mode==='manual')extra+=`<button class="scv-link trl" type="button">${I('tr')}翻译</button>`}
    if(me&&m.tr)extra+=`<button class="scv-link trl" type="button">${I('tr')}${m.trOpen?'已翻译 · 显示原文':'显示译文'}</button>`;
    if(m.inner&&s.inner)extra+=`<div class="scv-inner">${E(m.inner)}</div>`;
    if(m.type==='voice'&&m.text&&m.vtOpen)extra+=`<div class="scv-vt">${E(m.text)}</div>`;
    if(s.showTime&&tail&&t)extra+=`<div class="scv-meta">${hhmm(t)}</div>`;
    if(i===lu&&s.showRead)extra+=`<div class="scv-read">${readAt?'已读 '+hhmm(msgTime(readAt)):(isBlocked(id)?'未送达':'已送达')}</div>`;
    const rx=m.react?`<span class="scv-rx">${E(m.react)}</span>`:'';
    h+=`<div class="${cls}" data-id="${m.id}"><span class="scv-ck"></span>${me?avHTML(meAv,meNm,s.myFrame):avHTML(thAv,thNm,s.frame)}<div class="scv-col">${body}${rx}${extra}</div></div>`});
  if(isBlocked(id))h+=`<div class="scv-sys">你已将对方拉黑，对方的新消息与回复都不会出现</div>`;
  if(V.gen&&V.genId===id)h+=`<div class="scv-row them tail gap scv-tyrow"><span class="scv-ck"></span>${avHTML(thAv,thNm,s.frame)}<div class="scv-col"><div class="scv-b scv-typing"><i></i><i></i><i></i></div></div></div>`;
  list.innerHTML=h;V.lastCount=M.length;hydrate(list);bindRows(list,M);
  const bar=el.querySelector('.scv-bar');list.style.setProperty('--padb',(bar?bar.offsetHeight:64)+'px');
  if(toBottom||nearBottom||fresh){requestAnimationFrame(()=>{list.scrollTop=list.scrollHeight})}else list.scrollTop=keep;
  if(V.sel)drawSel()}
function bodyOf(m,me){const ty=m.type||'text';{const x=EXT(ty);if(x&&x.body)try{return x.body(m,me)}catch(e){}}
  if(ty==='image'){return picsHTML(m.images||[],me)}
  if(ty==='sticker'){const st=m.sticker||{};return st.src||st.url?`<img class="scv-stk" src="${E(srcOf(st.src||st.url))}" alt="${E(st.name||'表情')}">`:`<div class="scv-b emo">${E(st.name||m.text||'🙂')}</div>`}
  if(ty==='voice'){const sec=clamp(Math.round((m.voice||{}).sec||Math.max(1,(m.text||'').length/4)),1,60);const n=clamp(6+sec,8,22);let bars='';for(let k=0;k<n;k++)bars+=`<i style="height:${4+Math.round(Math.abs(Math.sin(k*1.7+sec))*13)}px"></i>`;
    return `<div class="scv-b scv-voice vtap">${me?`<em>${sec}″</em><span class="wv">${bars}</span>`:`<span class="wv">${bars}</span><em>${sec}″</em>`}</div>`}
  if(ty==='transfer'){const st=m.status||'pending';const lab=st==='received'?(me?'对方已收款':'已收款'):st==='returned'?'已退还':(me?'待对方收款':'轻触收款');
    return `<div class="scv-card xfer ${st!=='pending'?'done':''}"><div class="bd"><span class="ic">${I(st==='received'?'selc':'xfer')}</span><span class="tx"><b>¥${Number(m.amount||0).toFixed(2)}</b><span>${E(m.note||'转账')}</span></span></div><div class="ft">转账 · ${lab}</div></div>`}
  if(ty==='location')return `<div class="scv-card loc"><div class="map">${MINI_MAP}<span class="pin"></span></div><div class="bd" style="padding:10px 14px"><span class="tx"><b style="font-size:15px">${E(m.place||'位置')}</b><span>${E(m.addr||'共享的位置')}</span></span></div></div>`;
  if(ty==='gift')return `<div class="scv-card gift"><div class="bd"><span class="ic">${I('gift')}</span><span class="tx"><b style="font-size:15px">${E(m.gift||'礼物')}</b><span>${E(m.note||(me?'送出的礼物':'送你的礼物'))}</span></span></div><div class="ft">礼物</div></div>`;
  if(ty==='file'){const f=m.file||{};return `<div class="scv-card fil"><div class="bd"><span class="ic">${I('file')}</span><span class="tx"><b style="font-size:14.5px">${E(f.name||'文件')}</b><span>${E(sizeStr(f.size))}${f.text?' · 可预览':''}</span></span></div></div>`}
  let txt=m.tr&&m.trOpen?m.tr:(m.text||'');
  const emo=/^\p{Extended_Pictographic}{1,3}$/u.test(txt.trim());
  return `<div class="scv-b${emo?' emo':''}">${E(txt)}</div>`}
const sizeStr=n=>!n?'':n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
const MINI_MAP=`<svg viewBox="0 0 220 96" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-opacity=".16"><path d="M-10 70C40 60 70 80 120 66S190 40 240 52" stroke-width="10" stroke-opacity=".08"/><path d="M0 30h220M0 62h220M40 0v96M96 0v96M160 0v96M0 90L220 8" stroke-width="1.2"/><path d="M0 46h220M128 0v96" stroke-width="3"/></g><g fill="currentColor" fill-opacity=".06"><rect x="48" y="8" width="40" height="16" rx="2"/><rect x="104" y="36" width="18" height="20" rx="2"/><rect x="168" y="66" width="44" height="18" rx="2"/><rect x="6" y="68" width="28" height="16" rx="2"/></g></svg>`;
function picsHTML(arr,me){const n=arr.length;if(!n)return '';
  if(n===1)return `<div class="scv-pics n1"><div class="p">${imgTag(arr[0])}</div></div>`;
  if(n===2)return `<div class="scv-pics n2"><div class="p">${imgTag(arr[0])}</div><div class="p">${imgTag(arr[1])}</div></div>`;
  if(!me)return `<div class="scv-pics stack"><div class="p">${imgTag(arr[2])}</div><div class="p">${imgTag(arr[1])}</div><div class="p">${imgTag(arr[0])}</div><button class="ex" type="button" aria-label="展开 ${n} 张">${I('expand')}<b>${n}</b></button></div>`;
  return `<div class="scv-pics fan"><div class="p">${imgTag(arr[1])}</div><div class="p">${imgTag(arr[2])}</div><div class="p">${imgTag(arr[0])}</div>${n>3?`<span class="more">+${n-3}</span>`:''}</div>`}
function theaterCard(m){return `<div class="scv-inv" data-id="${m.id}"><div class="in"><svg class="orn" viewBox="0 0 64 16" fill="none" stroke="currentColor" stroke-width=".9"><path d="M2 8h22M40 8h22M32 2c-3 3-3 9 0 12 3-3 3-9 0-12z"/><path d="M24 8c2-3 5-3 6 0-1 3-4 3-6 0zM40 8c-2-3-5-3-6 0 1 3 4 3 6 0z"/></svg><div class="lb">Invitation · 小剧场</div><h4>${E(m.title||'无题')}</h4><p>${E((m.body||'').replace(/\s+/g,' ').slice(0,60))}</p><div class="ft"><span>${E(m.style||'')}</span><span>轻触启封</span></div></div></div>`}
function bindRows(list,M){const byId=new Map(M.map(m=>[String(m.id),m]));
  list.querySelectorAll('.scv-row[data-id]').forEach(row=>{const m=byId.get(row.dataset.id);if(!m)return;row._m=m;
    if(V.sel){row.onclick=()=>{V.sel.has(m.id)?V.sel.delete(m.id):V.sel.add(m.id);row.classList.toggle('pk',V.sel.has(m.id));drawSel()};return}
    const tr=row.querySelector('.trl');if(tr)tr.onclick=e=>{e.stopPropagation();if(m.tr){m.trOpen=!m.trOpen;save();draw()}else translateOne(m)};
    const pics=row.querySelector('.scv-pics');if(pics)pics.onclick=()=>{const imgs=m.images||[];imgs.length===1?viewer(imgs,0):grid(imgs)};
    const x=row.querySelector('.xfer');if(x)x.onclick=()=>transferTap(m);
    const v=row.querySelector('.vtap');if(v)v.onclick=()=>{m.vtOpen=!m.vtOpen;save();draw();speak(m)};
    const f=row.querySelector('.fil');if(f)f.onclick=()=>fileTap(m);
    const l=row.querySelector('.loc');if(l)l.onclick=()=>toast(m.place||'位置');
    {const x=EXT(m.type),xe=row.querySelector('[data-scx]');if(x&&x.tap&&xe)xe.onclick=()=>x.tap(m)}
    const g=row.querySelector('.gift');if(g)g.onclick=()=>toast((m.role==='user'?'你送出了 ':'收到 ')+(m.gift||'礼物'));
    const st=row.querySelector('.scv-stk');if(st)st.onclick=()=>viewer([m.sticker.src||m.sticker.url],0);
    const tgt=row.querySelector('.scv-col>*:first-child');if(tgt)press(tgt,()=>focusMsg(row,m))});
  list.querySelectorAll('.scv-inv').forEach(card=>{const m=byId.get(card.dataset.id);if(!m)return;
    if(V.sel){card.onclick=null;return}
    card.onclick=()=>openTheater(m);press(card,()=>confirmBox('删除这场小剧场？','',()=>{removeMsgs(new Set([m.id]))},'删除'))})}
function press(el,fn){let t=0,x0=0,y0=0;const cancel=()=>{clearTimeout(t);t=0};
  el.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;cancel();t=setTimeout(()=>{t=0;el._lp=Date.now();fn()},430)});
  el.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>8)cancel()});
  ['pointerup','pointerleave','pointercancel'].forEach(k=>el.addEventListener(k,cancel));
  el.addEventListener('click',e=>{if(el._lp&&Date.now()-el._lp<600){e.stopPropagation();e.preventDefault()}},true);
  el.addEventListener('contextmenu',e=>{e.preventDefault();cancel();fn()})}
function removeMsgs(ids){PD().chatHistory=(PD().chatHistory||[]).filter(m=>!ids.has(m.id));save();fire('sc-convo-change',{charId:V.id});draw()}
function showTyping(on){if(!V.el)return;drawHead();draw()}

/* ---------- 长按菜单 ---------- */
function closeFx(){if(V.el)V.el.querySelectorAll('.scv-fx').forEach(e=>e.remove())}
function focusMsg(row,m){if(!V.el)return;closeFx();const el=V.el,ar=el.getBoundingClientRect(),tgt=row.querySelector('.scv-col>*:first-child'),r=tgt.getBoundingClientRect(),me=m.role==='user';
  const fx=document.createElement('div');fx.className='scv-fx';
  const cl=document.createElement('div');cl.className='clone';cl.style.cssText=`left:${r.left-ar.left}px;top:${r.top-ar.top}px;width:${r.width}px`;
  cl.innerHTML=`<div class="${row.className.replace(/\bnew\b/,'')}" style="padding:0;margin:0"><div class="scv-col" style="max-width:none;width:100%">${tgt.outerHTML}</div></div>`;fx.appendChild(cl);
  const R=['❤️','👍','👎','😂','‼️','❓'];const tb=document.createElement('div');tb.className='scv-tbk';tb.innerHTML=R.map(x=>`<button type="button" class="${m.react===x?'on':''}">${x}</button>`).join('');
  const isText=(m.type||'text')==='text'||m.type==='voice';
  const items=[{ic:'reply',t:'回复',fn:()=>{V.quote={who:me?'我':displayName(V.id),text:preview(m).slice(0,80)};drawBar();focusInput()}},
    isText?{ic:'copy',t:'拷贝',fn:()=>copy(m.tr&&m.trOpen?m.tr:m.text)}:null,
    isText?{ic:'tr',t:m.tr?(m.trOpen?'显示原文':'显示译文'):'翻译',fn:()=>{if(m.tr){m.trOpen=!m.trOpen;save();draw()}else translateOne(m)}}:null,
    {ic:'selc',t:'选择',fn:()=>{V.sel=new Set([m.id]);draw()}},
    {ic:'x',t:'删除',red:1,fn:()=>removeMsgs(new Set([m.id]))}].filter(Boolean);
  const fm=document.createElement('div');fm.className='scv-fm';fm.innerHTML=items.map((it,i)=>`<button type="button" data-i="${i}" class="${it.red?'red':''}">${I(it.ic)}${E(it.t)}</button>`).join('');
  const mh=items.length*48+12,H=ar.height;let top=r.bottom-ar.top+10;const tbTop=r.top-ar.top-58;
  if(top+mh>H-20){top=Math.max(80,r.top-ar.top-mh-10)}
  tb.style.top=(tbTop>70?tbTop:(r.bottom-ar.top+10+(top===r.bottom-ar.top+10?mh+8:0)))+'px';
  const side=me?{right:Math.max(10,ar.right-r.right)+'px'}:{left:Math.max(10,r.left-ar.left)+'px'};
  Object.assign(tb.style,side);Object.assign(fm.style,side,{top:top+'px',transformOrigin:me?'top right':'top left'});
  fx.appendChild(tb);fx.appendChild(fm);el.appendChild(fx);
  fx.addEventListener('click',e=>{if(e.target===fx)closeFx()});
  tb.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(m.react===R[i])delete m.react;else m.react=R[i];save();closeFx();draw()});
  fm.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();closeFx();items[+b.dataset.i].fn()});
  if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}}
function copy(t){const ok=()=>toast('已拷贝');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t||'').then(ok,fb);else fb();function fb(){const ta=document.createElement('textarea');ta.value=t||'';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}}
function drawSel(){const el=V.el;if(!el)return;el.classList.toggle('sel',!!V.sel);el.querySelectorAll('.scv-selbar,.scv-selbot').forEach(e=>e.remove());if(!V.sel)return;
  const M=msgsOf(V.id).filter(m=>m.type!=='theater');const n=V.sel.size;
  el.insertAdjacentHTML('beforeend',`<div class="scv-selbar"><button type="button" data-a>${n&&n===M.length?'全不选':'全选'}</button><b>${n?`已选择 ${n} 条`:'选择消息'}</b><button type="button" data-d>完成</button></div>
   <div class="scv-selbot"><button class="scv-gb" type="button" data-s aria-label="导出所选" ${n?'':'disabled'}>${I('share')}</button><button class="scv-gb red" type="button" data-x ${n?'':'disabled'}>${I('trash')}删除${n?` ${n} 条`:''}</button></div>`);
  el.querySelector('[data-a]').onclick=()=>{if(V.sel.size===M.length)V.sel.clear();else M.forEach(m=>V.sel.add(m.id));draw()};
  el.querySelector('[data-d]').onclick=()=>{V.sel=null;draw();drawSel()};
  el.querySelector('[data-x]').onclick=()=>{const k=V.sel.size;removeMsgs(V.sel);V.sel=null;draw();drawSel();toast(`已删除 ${k} 条`)};
  el.querySelector('[data-s]').onclick=()=>{const pick=msgsOf(V.id).filter(m=>V.sel.has(m.id));const txt=pick.map(m=>`${m.role==='user'?myName():displayName(V.id)} ${hhmm(msgTime(m))}\n${preview(m)}`).join('\n\n');copy(txt)}}

/* ---------- 输入栏 ---------- */
function focusInput(){const t=V.el&&V.el.querySelector('.scv-pill textarea');if(t)t.focus()}
function drawBar(){const el=V.el;if(!el)return;const bar=el.querySelector('.scv-bar');const old=bar.querySelector('textarea');const val=old?old.value:(V.draft||'');
  const running=V.gen&&V.genId===V.id;
  bar.innerHTML=`${V.quote?`<div class="scv-quote scv-gb"><span><b>回复 ${E(V.quote.who)}</b><i>${E(V.quote.text)}</i></span><button type="button" aria-label="取消回复">${I('x')}</button></div>`:''}
   <div class="row"><button class="scv-cb scv-gb plus ${V.panel==='more'?'on':''}" type="button" aria-label="更多">${I('plus')}</button>
   <div class="scv-pill scv-gb">${V.voice?`<button class="scv-hold" type="button">按住 说话</button>`:`<textarea rows="1" placeholder="iMessage" aria-label="输入消息">${E(val)}</textarea>`}
     <button class="pb mic ${V.voice?'on':''}" type="button" aria-label="${V.voice?'切换键盘':'语音输入'}">${I(V.voice?'kb':'mic')}</button><button class="pb emo ${V.panel==='stk'?'on':''}" type="button" aria-label="表情包">${I('smile')}</button></div>
   <button class="scv-cb scv-gb gen ${running?'run':''}" type="button" aria-label="${running?'停止生成':'生成对话'}">${I(running?'stop':'spark')}</button>
   <button class="scv-cb scv-gb send" type="button" aria-label="发送">${I('up')}</button></div>
   ${V.panel==='more'?moreHTML():V.panel==='stk'?stkHTML():''}`;
  const ta=bar.querySelector('textarea'),send=bar.querySelector('.send');
  const grow=()=>{if(!ta)return;ta.style.height='22px';ta.style.height=Math.min(112,ta.scrollHeight)+'px';send.classList.toggle('go',!!ta.value.trim());V.draft=ta.value;padList()};
  if(ta){ta.addEventListener('input',grow);ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendText()}});ta.addEventListener('focus',()=>{if(V.panel){V.panel=null;drawBar()}});grow()}
  send.onclick=()=>sendText();
  bar.querySelector('.plus').onclick=()=>{V.panel=V.panel==='more'?null:'more';drawBar()};
  bar.querySelector('.emo').onclick=()=>{V.panel=V.panel==='stk'?null:'stk';drawBar()};
  bar.querySelector('.mic').onclick=()=>{V.voice=!V.voice;V.panel=null;drawBar();if(!V.voice)focusInput()};
  bar.querySelector('.gen').onclick=()=>{if(V.gen&&V.genId===V.id){stopGen();return}const t=ta&&ta.value.trim();if(t)sendText(true);generate(V.id)};
  const q=bar.querySelector('.scv-quote button');if(q)q.onclick=()=>{V.quote=null;drawBar()};
  const hold=bar.querySelector('.scv-hold');if(hold)bindHold(hold);
  bar.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>moreAction(b.dataset.more));
  bindStk(bar);padList()}
function padList(){const el=V.el;if(!el)return;const bar=el.querySelector('.scv-bar'),list=el.querySelector('.scv-list');const atB=list.scrollHeight-list.scrollTop-list.clientHeight<40;list.style.setProperty('--padb',bar.offsetHeight+'px');if(atB)list.scrollTop=list.scrollHeight}
function moreHTML(){const it=[['img','图片','image'],['xfer','转账','transfer'],['pin','定位','location'],['gift','礼物','gift'],['file','文件','file']];
  return `<div class="scv-panel scv-gb scv-more">${it.map(a=>`<button type="button" data-more="${a[2]}"><i>${I(a[0])}</i>${a[1]}</button>`).join('')}</div>`}
let stkCat=null;
function stkHTML(){const cats=stickerCats();if(!stkCat||!cats.some(c=>c.id===stkCat))stkCat=(cats[0]||{}).id||'default';const items=stickerList(stkCat);
  const quick=['😊','🥹','😂','🥺','😭','😤','❤️','🌙','🌿','🕊️','✨','🙏'];
  return `<div class="scv-panel scv-gb scv-stkp"><div class="tabs"><button type="button" data-cat="__emoji" class="${stkCat==='__emoji'?'on':''}">表情</button>${cats.map(c=>`<button type="button" data-cat="${E(c.id)}" class="${c.id===stkCat?'on':''}">${E(c.name)}${c.count!=null?` ${c.count}`:''}</button>`).join('')}</div>
   ${stkCat==='__emoji'?`<div class="grid">${quick.map(q=>`<button type="button" data-emo="${q}"><span class="emj">${q}</span></button>`).join('')}</div>`:
   items.length?`<div class="grid">${items.map(x=>`<button type="button" data-stk="${E(x.id)}"><img src="${E(srcOf(x.src||x.url))}" alt="${E(x.name||'')}" loading="lazy"></button>`).join('')}</div>`:
   `<div class="scv-empty">这一组还没有表情包<br><button type="button" data-mgr>去导入表情包</button></div>`}</div>`}
function bindStk(bar){bar.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{stkCat=b.dataset.cat;drawBar()});
  bar.querySelectorAll('[data-emo]').forEach(b=>b.onclick=()=>{const ta=bar.querySelector('textarea');if(ta){ta.value+=b.dataset.emo;ta.dispatchEvent(new Event('input'))}else{addMine({type:'text',text:b.dataset.emo})}});
  bar.querySelectorAll('[data-stk]').forEach(b=>b.onclick=()=>{const x=stickerList(stkCat).find(s=>String(s.id)===b.dataset.stk);if(x)addMine({type:'sticker',text:'',sticker:{src:x.src||x.url,name:x.name||''}})});
  const mg=bar.querySelector('[data-mgr]');if(mg)mg.onclick=()=>{if(window.scStickers&&window.scStickers.open){window.scStickers.open()}else toast('在聊天「我的 › 表情包」里导入')}}
function addMine(o){if(!V.id)return;const m=newMsg(V.id,'user',o);if(V.quote){m.quote=V.quote;V.quote=null}save();fire('sc-convo-change',{charId:V.id});
  const s=S(V.id);
  drawBar();draw(true);return m}
function sendText(silent){const ta=V.el&&V.el.querySelector('.scv-pill textarea');if(!ta)return;const t=ta.value.trim();if(!t)return;ta.value='';V.draft='';addMine({type:'text',text:t});}

/* 语音：按住说话 */
function bindHold(btn){let rec=null,t0=0,timer=0,ov=null,cancel=false,y0=0,txt='';
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const start=e=>{e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(_){}btn.classList.add('down');btn.textContent='松开 发送';t0=Date.now();y0=e.clientY;cancel=false;txt='';
    ov=document.createElement('div');ov.className='scv-rec glass';ov.innerHTML=`<div class="bars">${'<i></i>'.repeat(9)}</div><b>0:00</b><div class="tip">${SR?'正在听…':'正在录音 · 上滑取消'}</div><div class="tr"></div>`;
    ov.querySelectorAll('.bars i').forEach((i,k)=>i.style.animationDelay=(k*.09)+'s');V.el.appendChild(ov);
    timer=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);ov.querySelector('b').textContent=`0:${pad(s)}`;if(s>=59)end()},250);
    if(SR){try{rec=new SR();rec.lang='zh-CN';rec.interimResults=true;rec.continuous=true;rec.onresult=ev=>{txt=[...ev.results].map(r=>r[0].transcript).join('');ov&&(ov.querySelector('.tr').textContent=txt)};rec.onerror=()=>{};rec.start()}catch(_){rec=null}}};
  const move=e=>{if(!ov)return;cancel=y0-e.clientY>60;ov.classList.toggle('cancel',cancel);ov.querySelector('.tip').textContent=cancel?'松开手指 取消发送':(SR?'正在听… 上滑取消':'正在录音 · 上滑取消');btn.textContent=cancel?'松开 取消':'松开 发送'};
  const end=()=>{if(!ov)return;clearInterval(timer);btn.classList.remove('down');btn.textContent='按住 说话';const sec=Math.max(1,Math.round((Date.now()-t0)/1000));const o=ov;ov=null;
    const fin=()=>{o.remove();if(cancel)return;if(Date.now()-t0<600){toast('说话时间太短');return}addMine({type:'voice',text:txt.trim(),voice:{sec}})};
    if(rec){try{rec.onend=()=>fin();rec.stop();setTimeout(()=>{if(o.isConnected)fin()},900)}catch(_){fin()}}else fin()};
  btn.addEventListener('pointerdown',start);btn.addEventListener('pointermove',move);btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',()=>{cancel=true;end()})}
function speak(m){if(m.role==='user'||!m.text||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(m.text);u.lang='zh-CN';speechSynthesis.speak(u)}catch(e){}}

/* ---------- 更多：图片 / 转账 / 定位 / 礼物 / 文件 ---------- */
async function moreAction(k){V.panel=null;drawBar();
  if(k==='image'){const fs=(await pickFiles('image/*',true)).filter(f=>/^image\//.test(f.type));if(!fs.length)return;toast(fs.length>1?`正在处理 ${fs.length} 张图片…`:'正在处理图片…');
    const arr=[];for(const f of fs.slice(0,30)){const d=await compress(f);if(d)arr.push(await MEDIA.put(d))}if(arr.length)addMine({type:'image',text:'',images:arr});return}
  if(k==='transfer')return sheetTransfer();
  if(k==='location')return sheetLocation();
  if(k==='gift')return sheetGift();
  if(k==='file'){const fs=await pickFiles('',false);const f=fs[0];if(!f)return;let text='';if(f.size<60000&&(/^text\/|json|xml|csv|markdown/.test(f.type)||/\.(txt|md|json|csv|js|html|css|py)$/i.test(f.name))){try{text=(await f.text()).slice(0,8000)}catch(e){}}
    addMine({type:'file',text:'',file:{name:f.name,size:f.size,mime:f.type,text}})}}
function sheet(title,html,ok,okText){const el=V.el;closeSheet();const dim=document.createElement('div');dim.className='scv-dim';const sh=document.createElement('div');sh.className='scv-sheet';
  sh.innerHTML=`<div class="hd"><button type="button" data-c>取消</button><b>${E(title)}</b><button type="button" class="pri" data-o ${ok?'':'hidden'}>${E(okText||'完成')}</button></div><div class="bd">${html}</div>`;
  el.appendChild(dim);el.appendChild(sh);dim.onclick=closeSheet;sh.querySelector('[data-c]').onclick=closeSheet;if(ok)sh.querySelector('[data-o]').onclick=()=>{if(ok(sh)!==false)closeSheet()};return sh}
function closeSheet(){if(!V.el)return;V.el.querySelectorAll(':scope>.scv-sheet,:scope>.scv-dim').forEach(e=>e.remove())}
function walletBal(){const w=window.scWallet;if(w&&w.balance){try{return w.balance()}catch(e){}}return null}
function sheetTransfer(){const bal=walletBal();const sh=sheet('转账给 '+displayName(V.id),`<div class="scv-f"><label>金额</label><input class="amt" type="text" inputmode="decimal" placeholder="¥0.00" autofocus><label>备注</label><input class="note" type="text" maxlength="20" placeholder="添加转账说明"><div class="chips">${['想你了','买花','请你喝咖啡','零花钱','520'].map(x=>`<button type="button">${x}</button>`).join('')}</div>
  <div class="hint">${bal!=null?`当前卡可用余额 ¥${Number(bal).toFixed(2)}`:'未接入钱包，只做聊天记录'}</div><button class="scv-btn" type="button" data-go>转账</button></div>`);
  const a=sh.querySelector('.amt'),n=sh.querySelector('.note');sh.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{if(b.textContent==='520')a.value='520';else n.value=b.textContent});
  setTimeout(()=>a.focus(),300);
  sh.querySelector('[data-go]').onclick=()=>{const v=Math.round(parseFloat(String(a.value).replace(/[^\d.]/g,''))*100)/100;if(!(v>0))return toast('请输入金额');
    const w=window.scWallet;if(w&&w.addTxn){try{const r=w.addTxn({type:'transfer_out',amount:v,peer:displayName(V.id),note:n.value.trim()||'转账'});if(r&&r.ok===false){return toast(r.reason==='insufficient'?'余额不足':'转账失败')}}catch(e){}}
    closeSheet();addMine({type:'transfer',text:'',amount:v,note:n.value.trim()||'转账',status:'pending'})}}
function transferTap(m){if(m.role==='user'){toast(m.status==='received'?'对方已收款':m.status==='returned'?'已退还':'等待对方收款');return}
  if(m.status!=='pending'){toast(m.status==='received'?'已收款':'已退还');return}
  const sh=sheet('收款',`<div class="scv-f" style="text-align:center"><div style="font:300 40px/1.3 var(--sys);margin:14px 0 2px">¥${Number(m.amount||0).toFixed(2)}</div><div class="hint" style="text-align:center">${E(displayName(V.id))} · ${E(m.note||'转账')}</div><button class="scv-btn" type="button" data-r>收款</button><button class="scv-btn sec" type="button" data-b>退还</button></div>`);
  sh.querySelector('[data-r]').onclick=()=>{m.status='received';const w=window.scWallet;if(w&&w.addTxn){try{w.addTxn({type:'transfer_in',amount:Number(m.amount)||0,peer:displayName(V.id),note:m.note||'转账'})}catch(e){}}save();closeSheet();draw();toast('已收款')};
  sh.querySelector('[data-b]').onclick=()=>{m.status='returned';save();closeSheet();draw();toast('已退还')}}
function sheetLocation(){const sh=sheet('发送位置',`<div class="scv-f"><button class="scv-btn sec" type="button" data-here>${I('locate')} 使用当前位置</button><label>地点</label><input class="pl" type="text" placeholder="例如：旧天文台长廊"><label>补充说明</label><input class="ad" type="text" placeholder="选填"><div class="chips">${['家','公司楼下','街角旧书店','海边','图书馆'].map(x=>`<button type="button">${x}</button>`).join('')}</div><button class="scv-btn" type="button" data-go>发送</button></div>`);
  const pl=sh.querySelector('.pl'),ad=sh.querySelector('.ad');sh.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>pl.value=b.textContent);
  sh.querySelector('[data-here]').onclick=()=>{if(!navigator.geolocation)return toast('无法定位');toast('定位中…');navigator.geolocation.getCurrentPosition(p=>{pl.value=pl.value||'我的位置';ad.value=`${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`},()=>toast('定位失败，可以手动填写'),{timeout:8000})};
  sh.querySelector('[data-go]').onclick=()=>{const p=pl.value.trim();if(!p)return toast('填一个地点');closeSheet();addMine({type:'location',text:'',place:p,addr:ad.value.trim()})}}
function sheetGift(){const owned=PD().ownedGifts||[];const preset=['白百合','银杏书签','黄铜怀表','羽毛笔','月桂花环','黑胶唱片','香水','手写信'];const all=[...new Set([...owned,...preset])];
  const sh=sheet('送礼物',`<div class="scv-f"><label>选择礼物</label><div class="chips">${all.map(x=>`<button type="button">${E(x)}${owned.includes(x)?' ·已拥有':''}</button>`).join('')}</div><label>或者自己写</label><input class="g" type="text" placeholder="礼物名称"><label>附言</label><input class="n" type="text" maxlength="24" placeholder="选填"><button class="scv-btn" type="button" data-go>送出</button></div>`);
  const g=sh.querySelector('.g');sh.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{sh.querySelectorAll('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');g.value=b.textContent.replace(' ·已拥有','')});
  sh.querySelector('[data-go]').onclick=()=>{const v=g.value.trim();if(!v)return toast('选一个礼物');const k=owned.indexOf(v);if(k>-1){owned.splice(k,1);save()}closeSheet();addMine({type:'gift',text:'',gift:v,note:sh.querySelector('.n').value.trim()})}}
function fileTap(m){const f=m.file||{};if(f.text){sheet(f.name||'文件',`<pre style="white-space:pre-wrap;font:400 12.5px/1.5 ui-monospace,Menlo,monospace;margin:0;padding:10px;border-radius:12px;background:var(--card)">${E(f.text)}</pre>`)}else toast(`${f.name||'文件'} · ${sizeStr(f.size)}`)}

/* ---------- 图片网格 & 全屏查看 ---------- */
function grid(imgs){const el=V.el;const g=document.createElement('div');g.className='scv-grid';
  g.innerHTML=`<div class="hd"><button type="button" class="scv-gb" aria-label="关闭">${I('x')}</button><b>${imgs.length} 张照片</b><span style="width:36px"></span></div><div class="g">${imgs.map((x,i)=>`<button type="button" data-i="${i}" style="animation-delay:${Math.min(i,12)*25}ms">${imgTag(x)}</button>`).join('')}</div>`;
  el.appendChild(g);hydrate(g);g.querySelector('.hd button').onclick=()=>g.remove();g.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>viewer(imgs,+b.dataset.i))}
function viewer(imgs,idx){const el=V.el;const v=document.createElement('div');v.className='scv-view';
  v.innerHTML=`<div class="trk">${imgs.map(x=>`<div class="sl">${imgTag(x)}</div>`).join('')}</div><div class="top"><button type="button" aria-label="关闭">${I('x')}</button><span class="ct"></span><button type="button" aria-label="保存">${I('down')}</button></div>${imgs.length>1?`<div class="dots">${imgs.map(()=>'<i></i>').join('')}</div>`:''}`;
  el.appendChild(v);hydrate(v);const trk=v.querySelector('.trk');let i=idx;
  const go=(n,anim=true)=>{i=clamp(n,0,imgs.length-1);trk.style.transition=anim?'':'none';trk.style.transform=`translateX(${-i*100}%)`;v.querySelector('.ct').textContent=imgs.length>1?`${i+1} / ${imgs.length}`:'';v.querySelectorAll('.dots i').forEach((d,k)=>d.classList.toggle('on',k===i))};go(i,false);
  let x0=null,dx=0,y0=0;v.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=e.clientX;y0=e.clientY;dx=0;trk.style.transition='none'});
  v.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;trk.style.transform=`translateX(calc(${-i*100}% + ${dx}px))`});
  const up=e=>{if(x0==null)return;const dy=e.clientY-y0;x0=null;if(Math.abs(dx)<6&&Math.abs(dy)<6){v.remove();return}if(dy>120&&Math.abs(dx)<60){v.remove();return}go(dx<-50?i+1:dx>50?i-1:i)};
  v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
  const [cls,dl]=v.querySelectorAll('.top button');cls.onclick=()=>v.remove();dl.onclick=()=>{const im=v.querySelectorAll('.sl img')[i];const a=document.createElement('a');a.href=im.src;a.download='image-'+(i+1)+(im.src.startsWith('data:image/svg')?'.svg':'.jpg');document.body.appendChild(a);a.click();a.remove()};
  document.addEventListener('keydown',function k(e){if(!v.isConnected)return document.removeEventListener('keydown',k);if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1);if(e.key==='Escape')v.remove()})}

/* ---------- 小剧场 ---------- */
const TH_STYLES=['随机','古希腊悲剧','罗马史诗','西欧宫廷','中世纪骑士','现代都市','悬疑推理','童话寓言','书信体','校园青春','末日科幻','民国旧梦'];
function openTheater(m){sheet('小剧场',`<div class="scv-theater"><div class="st">${E(m.style||'Theatre')}</div><h3>${E(m.title||'无题')}</h3>\n${E(m.body||'')}</div><div class="scv-foot" style="text-align:center;margin-bottom:8px">小剧场不计入聊天记忆</div>`)}
async function theater(id,force){const s=S(id);const c=charOf(id);let style=s.theater.style;if(!style||style==='随机')style=TH_STYLES[1+Math.floor(Math.random()*(TH_STYLES.length-1))];
  let title='',body='';const sys=`你是小剧场编剧。以「${style}」风格写一段 ${baseName(c)}（设定：${c.persona||''}）与「你」（用户）的小剧场。300 字以内，可以有场景、动作与台词。第一行只写标题（不超过 10 个字，不要书名号），之后是正文。`;
  const r=await callAI([{role:'system',content:sys},{role:'user',content:'参考最近的聊天氛围：\n'+contextLines(id,12).map(x=>(x.role==='user'?'我：':baseName(c)+'：')+x.content).join('\n')}],{temperature:1});
  if(r){const ls=r.trim().split(/\n+/);title=ls.shift().replace(/^[#《「\s]+|[》」\s]+$/g,'').slice(0,16);body=ls.join('\n').trim()}
  if(!body){const T=THEATER_FALLBACK[Math.floor(Math.random()*THEATER_FALLBACK.length)];title=T[0];body=T[1].replace(/{n}/g,baseName(c))}
  const m=newMsg(id,'peer',{type:'theater',title,body,style,noMem:true,text:''});save();fire('sc-convo-change',{charId:id});if(isOpen()&&V.id===id)draw(true);return m}
const THEATER_FALLBACK=[['雨夜的门廊','【场景】旧城的雨落了一整夜，门廊下只亮着一盏灯。\n\n{n}收起伞，抖落肩上的水珠：「我以为你不会来。」\n你笑着把一束潮湿的百合递过去。\n{n}低头看了很久，才轻声说：「下次，换我等你。」'],['神殿长阶','【场景】黄昏，白色石阶一级一级没入雾里。\n\n{n}走在前面，忽然回头：「你数到第几级了？」\n「一百零七。」\n「那就停在这里吧。」{n}坐下来，拍了拍身边的石头，「剩下的，明天再一起走。」'],['未寄出的信','亲爱的你：\n\n今天的风很轻，窗外的银杏落了一地。我想起你说过喜欢踩落叶的声音，于是绕路走了很远。\n\n这封信大概不会寄出去。可如果你恰好读到了——\n\n我很想你。\n\n{n}']];

/* ---------- AI ---------- */
function apiOK(){const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)}
async function callAI(messages,opt){opt=opt||{};const a=opt.sum&&window.scSumApi?window.scSumApi():(appData.chatApi||{});if(!a.apiKey||!a.baseUrl)return '';
  try{const res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',signal:opt.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},
    body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:opt.temperature??(a.temperature??0.7)})});
    if(!res.ok)return '';const d=await res.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}catch(e){if(e&&e.name==='AbortError')throw e;return ''}}
function describe(m,forAI){const ty=m.type||'text';const q=m.quote&&m.quote.text?`（回复「${m.quote.text.slice(0,30)}」）`:'';
  {const x=EXT(ty);if(x&&x.describe)try{return x.describe(m)}catch(e){}}
  switch(ty){case 'image':{const ds=(m.images||[]).map(x=>x&&x.d).filter(Boolean);return q+`[发送了${(m.images||[]).length}张图片${ds.length?'：'+ds.join('；'):''}]`}
    case 'sticker':return q+`[表情包${m.sticker&&m.sticker.name?'：'+m.sticker.name:''}]`;case 'voice':return q+`[语音 ${(m.voice||{}).sec||1}秒${m.text?'：'+m.text:''}]`;
    case 'transfer':return `[转账 ¥${Number(m.amount||0).toFixed(2)}，备注：${m.note||'无'}，${m.status==='received'?'已收款':m.status==='returned'?'已退还':'待收款'}]`;
    case 'location':return `[分享位置：${m.place}${m.addr?'（'+m.addr+'）':''}]`;case 'gift':return `[送出礼物：${m.gift}${m.note?'，附言：'+m.note:''}]`;
    case 'file':{const f=m.file||{};return `[发送文件：${f.name}${f.text?'\n文件内容：\n'+f.text.slice(0,3000):''}]`}
    default:return q+(m.text||'')}}
function ctxMsgs(id,limit){const s=S(id);let M=msgsOf(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');
  if(s.mem.list.length&&s.mem.upTo){const k=M.findIndex(m=>m.id===s.mem.upTo);if(k>-1&&M.length-k-1>=6)M=M.slice(k+1)}return M.slice(-(limit||30))}
const ctxIds=(id,limit)=>new Set(ctxMsgs(id,limit).map(m=>m.id));
// 往事检索用的查询：最后一条对方消息之后用户说的话（最多 3 条）；没有就取最近 2 条
function recallQuery(id){const M=msgsOf(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');const u=[];
  for(let i=M.length-1;i>=0&&u.length<3;i--){if(M[i].role!=='user')break;u.unshift(M[i])}
  return (u.length?u:M.slice(-2)).map(m=>describe(m)).join(' ').slice(0,300)}
function contextLines(id,limit){const s=S(id);let M=msgsOf(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');
  if(s.mem.list.length&&s.mem.upTo){const k=M.findIndex(m=>m.id===s.mem.upTo);if(k>-1&&M.length-k-1>=6)M=M.slice(k+1)}
  M=M.slice(-(limit||30));const out=[];M.forEach(m=>{const role=m.role==='user'?'user':'assistant';const c=describe(m);const l=out[out.length-1];if(l&&l.role===role)l.content+='\n'+c;else out.push({role,content:c})});return out}
const TZ_CITIES=[
 ['北京','Asia/Shanghai',116.4,39.9],['上海','Asia/Shanghai',121.47,31.23],['香港','Asia/Hong_Kong',114.17,22.32],['台北','Asia/Taipei',121.56,25.04],['东京','Asia/Tokyo',139.69,35.69],['首尔','Asia/Seoul',126.98,37.57],
 ['新加坡','Asia/Singapore',103.82,1.35],['曼谷','Asia/Bangkok',100.5,13.75],['马尼拉','Asia/Manila',120.98,14.6],['雅加达','Asia/Jakarta',106.85,-6.21],['新德里','Asia/Kolkata',77.21,28.61],['加德满都','Asia/Kathmandu',85.32,27.72],
 ['迪拜','Asia/Dubai',55.27,25.2],['德黑兰','Asia/Tehran',51.39,35.69],['莫斯科','Europe/Moscow',37.62,55.76],['伊斯坦布尔','Europe/Istanbul',28.98,41.01],['雅典','Europe/Athens',23.73,37.98],['开罗','Africa/Cairo',31.24,30.04],
 ['罗马','Europe/Rome',12.5,41.9],['柏林','Europe/Berlin',13.4,52.52],['巴黎','Europe/Paris',2.35,48.86],['马德里','Europe/Madrid',-3.7,40.42],['伦敦','Europe/London',-0.13,51.51],['雷克雅未克','Atlantic/Reykjavik',-21.9,64.15],
 ['内罗毕','Africa/Nairobi',36.82,-1.29],['拉各斯','Africa/Lagos',3.38,6.52],['约翰内斯堡','Africa/Johannesburg',28.05,-26.2],['纽约','America/New_York',-74.0,40.71],['多伦多','America/Toronto',-79.38,43.65],
 ['芝加哥','America/Chicago',-87.63,41.88],['丹佛','America/Denver',-104.99,39.74],['洛杉矶','America/Los_Angeles',-118.24,34.05],['温哥华','America/Vancouver',-123.12,49.28],['安克雷奇','America/Anchorage',-149.9,61.22],
 ['檀香山','Pacific/Honolulu',-157.86,21.31],['墨西哥城','America/Mexico_City',-99.13,19.43],['波哥大','America/Bogota',-74.07,4.71],['利马','America/Lima',-77.04,-12.05],['圣保罗','America/Sao_Paulo',-46.63,-23.55],
 ['布宜诺斯艾利斯','America/Argentina/Buenos_Aires',-58.38,-34.6],['圣地亚哥','America/Santiago',-70.67,-33.45],['悉尼','Australia/Sydney',151.21,-33.87],['墨尔本','Australia/Melbourne',144.96,-37.81],['珀斯','Australia/Perth',115.86,-31.95],['奥克兰','Pacific/Auckland',174.76,-36.85]];
const myAutoTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Shanghai'}catch(e){return 'Asia/Shanghai'}};
const meTz=s=>!s.tz.me||s.tz.me==='auto'?myAutoTz():s.tz.me;
const charTzOf=s=>{try{const cc=PD().chatConvo||{};const k=Object.keys(cc).find(x=>cc[x]===s);const c=k&&chars().find(x=>x.id===k);return c&&c.tz||''}catch(e){return ''}};
const themTz=s=>!s.tz.them||s.tz.them==='auto'?(charTzOf(s)||meTz(s)):s.tz.them;
function tzNow(tz,full){try{return new Intl.DateTimeFormat('zh-CN',full?{timeZone:tz,year:'numeric',month:'long',day:'numeric',weekday:'long',hour:'2-digit',minute:'2-digit',hour12:false}:{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}catch(e){return ''}}
function tzOffset(tz){try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');return (p&&p.value||'GMT').replace('GMT','UTC')}catch(e){return ''}}
function tzOffNum(tz){const o=tzOffset(tz).match(/UTC([+-])(\d+)(?::(\d+))?/);if(!o)return 0;return (o[1]==='-'?-1:1)*(+o[2]+(+o[3]||0)/60)}
const cityOf=tz=>TZ_CITIES.find(c=>c[1]===tz);
const tzName=tz=>{const c=cityOf(tz);return c?c[0]:String(tz).split('/').pop().replace(/_/g,' ')};
function wbFor(id,text){const s=S(id);if(!s.wb.on)return '';const all=PD().worldbookEntries||[];let list;
  if(typeof window.wbkAssemble==='function')return window.wbkAssemble(id,text,Array.isArray(s.wb.ids)?{ids:s.wb.ids}:null);
  if(typeof window.wbkActive==='function')list=window.wbkActive(id,text,Array.isArray(s.wb.ids)?{ids:s.wb.ids}:null);
  else if(Array.isArray(s.wb.ids))list=all.filter(w=>s.wb.ids.includes(w.id));
  else list=all.filter(w=>w.enabled!==false&&(w.keywords||'').split(/[,，]/).some(k=>k.trim()&&text.includes(k.trim())));
  return list.map(w=>`[${w.title}] ${w.content}`).join('\n')}
function sysPrompt(id,mode){const c=charOf(id),s=S(id);const recentText=msgsOf(id).slice(-6).map(m=>m.text||'').join(' ');
  const stk=stickerList().slice(0,40).map(x=>x.name).filter(Boolean);
  // 拼装顺序（前面的优先）：系统提示词 → 内置预设 → 人设 → 世界书 → 心声（思维链）→ 记忆、时间、扩展
  const BP=window.scBuiltinPreset;let pre='';try{if(BP)pre=BP.online({id,char:baseName(c),user:myName(),persona:(appData.chatDefaults||{}).persona||'',affinity:c.affinity??60})}catch(e){console.warn('[scv] preset',e)}
  let p=`你将扮演下面「人设」里的角色，正在用手机聊天软件（像 iMessage）和用户（${myName()}）聊天。${pre?'一行一个气泡，每条单独一行；不要旁白、不要动作描写、不要加引号或名字前缀。':'像真人发消息那样回复：拆成 1 到 4 条短消息，每条单独一行；不要旁白、不要动作描写、不要加引号或名字前缀。'}
需要时可以单独一行使用这些格式：
[图片:画面描述]  发一张照片（连续几行就是一次发几张）
[语音:说的话]  发语音
[转账:金额:备注]  给用户转账
[位置:地点]  分享位置
[礼物:礼物名]  送礼物
${stk.length?`[表情包:名称]  发表情包，名称只能从这些里选：${stk.join('、')}\n`:''}[收款]  收下用户发来的待收转账（用户有待收转账时再用）`;
  if(pre)p+=`\n\n【预设】\n${pre}`;
  p+=`\n\n【人设】\n你是${baseName(c)}${c.tag?'（'+c.tag+'）':''}。性格设定：${c.persona||''}。${c.background?`\n背景：${c.background}`:''}${c.style?`\n说话风格（回复时照这个语气和习惯）：${c.style}`:''}${c.background||c.style?'\n':''}当前好感度：${c.affinity??60}。${(c.memories||[]).length?'你们共同的回忆：'+c.memories.join('；')+'。':''}${window.charImport&&charImport.promptLines?charImport.promptLines(c):''}`;
  const wb=wbFor(id,recentText);if(wb)p+=`\n\n世界书（以下规则与设定按顺序生效，必须遵守）：\n${wb}`;
  if(s.inner)p+=`\n最后一行必须写 [心声:此刻你没说出口的真实想法]，20 字以内，它不会被用户直接看到。`;
  const R=window.scMemRecall;try{if(R)p+=R.chaptersBlock(s.mem)}catch(e){}
  const mem=s.mem.list.slice(-Math.max(1,s.mem.layers||3));if(mem.length)p+=`\n\n之前聊天的记忆总结：\n${mem.map((x,i)=>`${i+1}. ${x.text}`).join('\n')}`;
  try{if(window.scMemBridge)p+=window.scMemBridge.forOnline(id)||''}catch(e){}
  try{if(R){p+=R.factsBlock(id,'online');const q=recallQuery(id);if(q){const exL=new Set(mem.map(x=>String(x.id)));try{if(window.scMemBridge)window.scMemBridge.offlineItems(id).forEach(x=>exL.add('off:'+x.id))}catch(e){}
    p+=R.recallBlock(id,q,{mode:'online',exclude:ctxIds(id,30),excludeLayers:exL,userName:myName()})}}}catch(e){console.warn('[scv] recall',e)}
  if(s.tz.on){p+=`\n\n时间感知：你所在地 ${tzName(themTz(s))}（${tzOffset(themTz(s))}）现在是 ${tzNow(themTz(s),true)}；用户所在地 ${tzName(meTz(s))}（${tzOffset(meTz(s))}）现在是 ${tzNow(meTz(s),true)}。请自然地意识到彼此的时间（早晚、${pre?'':'作息、'}时差），但不要每句都提。`;
    const M=msgsOf(id).filter(m=>m.t);if(M.length>1){const gapH=(Date.now()-M[M.length-1].t)/36e5;if(gapH>3)p+=`距离上一条消息已经过去约 ${Math.round(gapH)} 小时。`}}
  if(s.tr.on&&s.tr.from&&s.tr.from!=='自动')p+=`\n\n请全程用${s.tr.from}回复（心声除外）。`;
  if(mode==='proactive')p+=`\n\n现在是你主动给用户发消息（用户没有发新消息）。结合时间和你们的关系，自然地开启一个话题或表达想念，1 到 3 条。`;
  try{p+=avPrompt(id,mode)}catch(e){}
  try{if(window.scSms&&window.scSms.promptAddon)p+=window.scSms.promptAddon(id,mode)||''}catch(e){}
  try{const X=window.scConvoExt||{};Object.keys(X).forEach(k=>{if(X[k]&&X[k].prompt)p+=X[k].prompt(id,mode)||''})}catch(e){}
  return p}
function parseReply(txt){const out=[],sms=[],xc=[],av=[];let inner='',accept=false;const lines=String(txt||'').replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean);
  let imgs=[];const flush=()=>{if(imgs.length){out.push({type:'image',images:imgs.map(d=>({d}))});imgs=[]}};
  for(let l of lines){l=l.replace(/^["“「]|["”」]$/g,'').replace(/^(?:\*\*)?[^\s:：]{1,12}[:：]\s*(?=\S)/,(mm)=>/^\[/.test(l)?mm:mm.length<8&&!/[\[\]]/.test(mm)?'':mm);
    let mt;
    if((mt=l.match(/^[\[【]\s*(图片|照片|photo|image)\s*[:：]\s*(.+?)[\]】]$/i))){imgs.push(mt[2]);continue}
    flush();
    {const AVR=/[\[【]\s*换头像\s*[:：]\s*(用户|自己|你|我)\s*[|｜:：]\s*(.+?)\s*[\]】]/g;const hit=[...l.matchAll(AVR)];if(hit.length){hit.forEach(x=>av.push({who:/用户|你/.test(x[1])?'user':'self',ref:x[2]}));l=l.replace(AVR,'').trim();if(!l)continue}}
    if((mt=l.match(/^[\[【]\s*心声\s*[:：]\s*(.+?)[\]】]$/))){inner=mt[1];continue}
    if((mt=l.match(/^[\[【]\s*短信\s*[:：]\s*([^:：\]】]{1,20}?)\s*[:：]\s*(.+?)[\]】]$/))){sms.push({from:mt[1],text:mt[2]});continue}
    {let hit=null;const X=window.scConvoExt||{};for(const k of Object.keys(X)){if(X[k]&&X[k].parse){try{hit=X[k].parse(l)}catch(e){hit=null}if(hit)break}}if(hit){if(hit.ctl)xc.push(hit.ctl);else out.push(hit);continue}}
    if(/^[\[【]\s*收款\s*[\]】]$/.test(l)){accept=true;continue}
    if((mt=l.match(/^[\[【]\s*语音\s*[:：]\s*(.+?)[\]】]$/))){out.push({type:'voice',text:mt[1],voice:{sec:clamp(Math.round(mt[1].length/3.5),1,60)}});continue}
    if((mt=l.match(/^[\[【]\s*转账\s*[:：]\s*([\d.]+)\s*(?:[:：]\s*(.*?))?[\]】]$/))){out.push({type:'transfer',amount:+mt[1],note:mt[2]||'转账',status:'pending'});continue}
    if((mt=l.match(/^[\[【]\s*位置\s*[:：]\s*(.+?)[\]】]$/))){out.push({type:'location',place:mt[1]});continue}
    if((mt=l.match(/^[\[【]\s*礼物\s*[:：]\s*(.+?)[\]】]$/))){out.push({type:'gift',gift:mt[1]});continue}
    if((mt=l.match(/^[\[【]\s*表情包?\s*[:：]\s*(.+?)[\]】]$/))){const nm=mt[1];const st=stickerList().find(x=>x.name===nm)||stickerList().find(x=>x.name&&(x.name.includes(nm)||nm.includes(x.name)));out.push(st?{type:'sticker',sticker:{src:st.src||st.url,name:st.name}}:{type:'text',text:`[${nm}]`});continue}
    const im=[...l.matchAll(/[\[【]\s*(?:图片|照片)\s*[:：]\s*(.+?)[\]】]/g)];
    if(im.length){const rest=l.replace(/[\[【]\s*(?:图片|照片)\s*[:：]\s*(.+?)[\]】]/g,'').trim();if(rest)out.push({type:'text',text:rest});im.forEach(x=>imgs.push(x[1]));continue}
    const inn=l.match(/[\[【]\s*心声\s*[:：]\s*(.+?)[\]】]/);if(inn){inner=inn[1];l=l.replace(inn[0],'').trim();if(!l)continue}
    out.push({type:'text',text:l})}
  flush();return {items:out.slice(0,8),inner,accept,sms,xc,av}}
const LOCAL_POOL=[t=>`嗯，我在听呢。你说「${t.slice(0,14)}」的时候，窗外刚好起了一点风。`,()=>'放心吧，无论什么时候我都会在这里。',()=>'今天辛苦了，先喝口温水歇一会好不好？',()=>'我刚好也在想你。',()=>'嗯……让我想一想怎么回答你。'];
const PRO_POOL=['在忙吗？','刚刚路过一家花店，想起你了。','今天的风很轻，你那边呢？','睡了吗？','吃饭了没有？别又忘了。'];
async function generate(id,mode){if(V.gen){if(V.genId===id)return;toast('另一段对话正在生成');return}
  if(isBlocked(id)){toast('已拉黑，对方无法回复');return}
  const ctl=new AbortController();V.gen=ctl;V.genId=id;if(isOpen()&&V.id===id){drawBar();drawHead();draw()}
  let ok=false;
  try{let txt='';
    if(apiOK()){try{const VM=window.scVecMem;if(VM&&VM.usable())await VM.prepare(id,recallQuery(id),{mode:'online',signal:ctl.signal})}catch(e){}
      if(ctl.signal.aborted)throw {name:'AbortError'};
      const msgs=[{role:'system',content:sysPrompt(id,mode)},...contextLines(id,30)];if(mode==='proactive'&&(!msgs.length||msgs[msgs.length-1].role!=='user'))msgs.push({role:'user',content:'（用户暂时没有说话，请你主动发消息）'});
      txt=await callAI(msgs,{signal:ctl.signal});if(txt)avCommit(id);if(!txt&&!ctl.signal.aborted)toast('生成失败，检查 API 设置或网络')}
    if(!txt&&!ctl.signal.aborted){await sleep(700);const last=msgsOf(id).filter(m=>m.role==='user').pop();txt=mode==='proactive'?PRO_POOL[Math.floor(Math.random()*PRO_POOL.length)]:LOCAL_POOL[Math.floor(Math.random()*LOCAL_POOL.length)](last?(last.text||preview(last)):'')}
    if(ctl.signal.aborted)throw {name:'AbortError'};
    const r=parseReply(txt);if(!r.items.length&&r.inner)r.items.push({type:'text',text:'……'});
    if(r.sms&&r.sms.length){try{window.scSms&&window.scSms.ingest(id,r.sms)}catch(e){}}
    if(r.xc&&r.xc.length){const X=window.scConvoExt||{};r.xc.forEach(c=>{const x=X[c.ext];if(x&&x.control)try{x.control(id,c)}catch(e){}})}
    if(r.accept){msgsOf(id).filter(m=>m.role==='user'&&m.type==='transfer'&&m.status==='pending').forEach(m=>m.status='received');save()}
    const made=[];
    for(let k=0;k<r.items.length;k++){if(ctl.signal.aborted)break;const it=r.items[k];if(k>0)await sleep(clamp(380+((it.text||'').length*45),500,1600));if(ctl.signal.aborted)break;
      const m=newMsg(id,'peer',Object.assign({text:''},it));if(k===r.items.length-1&&r.inner)m.inner=r.inner;made.push(m);{const x=EXT(m.type);if(x&&x.made)try{x.made(m,id)}catch(e){}}save();fire('sc-convo-change',{charId:id});
      if(isOpen()&&V.id===id)draw(true);else if(k===0)addUnread(id)}
    if(r.inner&&made.length&&!made[made.length-1].inner){made[made.length-1].inner=r.inner;save()}
    if(r.av&&r.av.length&&!ctl.signal.aborted){try{await avApply(id,r.av)}catch(e){console.warn('[scv] avatar',e)}}
    ok=made.length>0;
    const s=S(id);
    if(ok&&s.tr.on&&s.tr.mode==='auto')translateBatch(made.filter(m=>(m.type||'text')==='text'));
    if(ok&&s.theater.on&&(mode!=='proactive')&&Math.random()*100<(s.theater.rate||30)){setTimeout(()=>theater(id),1200)}
    if(ok)maybeSummarize(id)}
  catch(e){if(!(e&&e.name==='AbortError'))console.warn('[scv] gen',e)}
  finally{if(V.gen===ctl){V.gen=null;V.genId=null}if(isOpen()&&V.id===id){drawBar();drawHead();draw()}}
  return ok}
function stopGen(){if(V.gen){try{V.gen.abort()}catch(e){}const id=V.genId;V.gen=null;V.genId=null;if(isOpen()&&V.id===id){drawBar();drawHead();draw();toast('已停止生成')}}}

/* 翻译 */
const LANGS=['自动','中文','英文','日文','韩文','法文','德文','西班牙文','意大利文','俄文','希腊文','拉丁文','葡萄牙文'];
async function translateBatch(list){if(!list.length)return;const s=S(list[0].charId);const to=s.tr.to||'中文';
  if(!apiOK())return;const src=list.map((m,i)=>`<${i+1}>${m.text}`).join('\n');
  const r=await callAI([{role:'system',content:`你是翻译。把每一条翻译成${to}，保持语气。按原编号输出，格式 <编号>译文，每条一行，不要解释。`},{role:'user',content:src}],{temperature:.2});
  if(!r)return;const map={};r.split('\n').forEach(l=>{const m=l.match(/^\s*<(\d+)>\s*(.*)$/);if(m)map[+m[1]]=m[2]});
  list.forEach((m,i)=>{const t=map[i+1]||(list.length===1?r.trim():'');if(t&&t!==m.text){m.tr=t;m.trOpen=true}});save();if(isOpen())draw()}
async function translateOne(m){if(!apiOK())return toast('先在设置里填好聊天 API 才能翻译');const s=S(m.charId||V.id);toast('翻译中…');
  let to=s.tr.on?s.tr.to:(/[\u4e00-\u9fa5]/.test(m.text)?'英文':'中文');if(m.role==='user'&&s.tr.on&&s.tr.from&&s.tr.from!=='自动')to=s.tr.from;
  const r=await callAI([{role:'system',content:`你是翻译。只输出${to}译文，不要解释。`},{role:'user',content:m.text||''}],{temperature:.2});
  if(!r)return toast('翻译失败，稍后再试');m.tr=r;m.trOpen=true;save();draw()}

/* 记忆总结 */
async function maybeSummarize(id,force){const s=S(id);if(!force&&!s.mem.auto)return;if(!apiOK()){if(force)toast('需要先填好聊天 API');return}
  const M=msgsOf(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');let k=s.mem.upTo?M.findIndex(m=>m.id===s.mem.upTo):-1;
  const pending=M.slice(k+1,Math.max(k+1,M.length-6));if(!force&&pending.length<(s.mem.threshold||60))return;if(!pending.length){if(force)toast('没有新的内容可以总结');return}
  if(force)toast('正在总结…');
  const c=charOf(id),R=window.scMemRecall;const L=pending.map(m=>({t:m.t,line:(m.role==='user'?myName():baseName(c))+'：'+describe(m)}));
  let txt=R?R.dayMarked(L):L.map(x=>x.line).join('\n');
  // 放不进提示词的旧记忆层：顺带让这次总结把它们并成章节
  const over=R?R.overflowLayers(s.mem):[];if(over.length)txt+=`\n\n更早的记忆层（只用来写【章节】）：\n${over.map((x,i)=>`${i+1}. ${x.text}`).join('\n')}`;
  const r=await callAI([{role:'system',content:`把下面这段聊天总结成一条记忆：保留关键事实、约定、称呼、情绪变化与重要细节，用第三人称，${baseName(c)} 与 ${myName()}，200 字以内。今天是 ${new Date().toLocaleDateString('zh-CN')}。`+(R?R.sumAddon(over.length>0):'只输出总结。')},{role:'user',content:txt}],{temperature:.3,sum:true});
  if(!r){if(force)toast('总结失败');return}
  const P=R?R.parseSum(r):{summary:r,facts:[],chapter:''};
  s.mem.list.push({id:uid(),t:Date.now(),text:P.summary||r,count:pending.length});s.mem.upTo=pending[pending.length-1].id;
  if(R){R.addFacts(id,P.facts,'on');if(P.chapter&&over.length)R.applyChapter(s.mem,over,P.chapter)}
  // 兜底：层数太多（多次没能并章节）时，把已并入章节的旧层清掉
  const cap=Math.max(1,s.mem.layers||3)*6;if(s.mem.list.length>cap){const fo=s.mem.list.filter(x=>x.folded);fo.slice(0,s.mem.list.length-cap).forEach(x=>{const i=s.mem.list.indexOf(x);if(i>-1)s.mem.list.splice(i,1)})}
  save();try{window.scVecMem&&window.scVecMem.schedule(id,1500)}catch(e){}if(force)toast('已生成一条记忆总结');if(V.page==='mem')renderSetPage()}

/* ---------- 主动发起对话 ---------- */
function scheduleNext(id,from){const s=S(id);const a=Math.max(.1,+s.proactive.min||1),b=Math.max(a,+s.proactive.max||a);s.proactive.next=(from||Date.now())+(a+Math.random()*(b-a))*36e5;save()}
async function proactiveTick(){const pd=PD();if(!pd.chatConvo)return;const now=Date.now();
  for(const id of Object.keys(pd.chatConvo)){const s=pd.chatConvo[id];if(!s||!s.proactive||!s.proactive.on)continue;if(!chars().some(c=>c.id===id))continue;
    if(!s.proactive.next){scheduleNext(id);continue}
    if(now>=s.proactive.next&&!V.gen&&!isBlocked(id)){scheduleNext(id,now);await generate(id,'proactive');}}}
setTimeout(proactiveTick,4000);setInterval(proactiveTick,30000);

/* ---------- 头像：手动更换 / 角色换头像 / 角色察觉变化 ----------
   权限在 appData.rolePerms[charId].avatar（role-perms.js）；没加载该文件时：察觉开、换头像关。
   PD().avatarDesc[sig]=描述：记住每张换上的头像是什么，提示词里用；chatConvo[id].avSeen 记上次交给模型时的头像签名。 */
const AV_DEF={notice:true,changeUser:false,changeSelf:false};
function avPerm(id){const r=window.scRolePerms;if(r&&r.get){try{return r.get(id,'avatar')}catch(e){}}const s=S(id);return Object.assign({},AV_DEF,s.avPerm||{})}
function avPermSet(id,k,v){const r=window.scRolePerms;if(r&&r.set){try{r.set(id,'avatar.'+k,v);return}catch(e){}}const s=S(id);s.avPerm=Object.assign({},s.avPerm||{},{[k]:!!v});save()}
const avSig=u=>u?String(u).length+':'+String(u).slice(-28):'';
function avDescSet(u,desc){if(!u)return;const pd=PD();const m=pd.avatarDesc&&typeof pd.avatarDesc==='object'?pd.avatarDesc:(pd.avatarDesc={});const k=avSig(u);delete m[k];m[k]=String(desc||'').slice(0,40);const ks=Object.keys(m);if(ks.length>24)ks.slice(0,ks.length-24).forEach(x=>delete m[x])}
const avDescOf=u=>u?((PD().avatarDesc||{})[avSig(u)]||'一张新图片'):'默认头像';
function charAv(id){return (chars().find(x=>x.id===id)||{}).avatar||''}
function setMyAv(u,desc){avDescSet(u,desc);const d=shellData();if(d&&d.profile){d.profile.avatar=u;shellSave('profile')}else{(appData.account||(appData.account={})).avatar=u;save()}}
function setCharAv(id,u,desc){const c=chars().find(x=>x.id===id);if(!c)return false;avDescSet(u,desc);c.avatar=u;if(u)c.avatarAuto=false;save();fire('sc-convo-change',{charId:id});fire('ccs:change',{key:'avatar'});return true}
const shortName=id=>String(displayName(id)||'对方').split('·')[0].trim()||'对方';
function whenStr(t){if(!t)return '';const d=t instanceof Date?t:new Date(t);if(d.noDate)return `${pad(d.h)}:${pad(d.mi)}`;if(isNaN(d))return '';return `${d.getMonth()+1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`}
/* 可用图片：聊天照片 P#、相册 A#、表情包 S#。lim=12 时给模型看的精简表 */
function avSources(id,lim){const P=[],A=[],St=[];
  msgsOf(id).slice().reverse().forEach(m=>{if(m.type!=='image')return;(m.images||[]).forEach(x=>{const ds=(x&&typeof x==='object'&&(x.d||x.caption))||m.caption||'';P.push({kind:'chat',label:m.role==='user'?'你发的照片':'对方发的照片',src:x,desc:String(ds||('图片 '+whenStr(msgTime(m)))).slice(0,24)})})});
  const d=shellData();((d&&d.moments)||[]).forEach(p=>(p.imgs||[]).forEach(u=>{if(u)A.push({kind:'album',label:'相册',src:u,desc:String(String(p.text||'').trim()||('图片 '+whenStr(p.ts))).slice(0,20)})}));
  stickerList().slice().reverse().forEach(x=>{const u=x.src||x.url;if(u)St.push({kind:'sticker',label:'表情包',src:u,desc:String(x.name||'表情包').slice(0,20)})});
  let pick;if(lim){const q=[[P,5],[A,3],[St,4]];pick=q.map(([L,n])=>L.slice(0,n));let left=lim-pick.reduce((a,L)=>a+L.length,0);
    q.forEach(([L,n],i)=>{if(left>0){const more=L.slice(n,n+left);pick[i]=pick[i].concat(more);left-=more.length}})}else pick=[P.slice(0,60),A.slice(0,60),St.slice(0,80)];
  const out=[];['P','A','S'].forEach((pre,i)=>pick[i].forEach((x,k)=>out.push(Object.assign(x,{id:pre+(k+1)}))));return out}
async function avRealSrc(x){if(!x)return '';if(typeof x==='object')return x.d?descImg(x.d):(x.u||'');const s=String(x);if(s.startsWith('idb:'))return (await MEDIA.get(s.slice(4)))||'';return s}
function avShrink(u,max){return new Promise(res=>{if(!u)return res('');if(/^data:image\/svg/.test(u)&&u.length<3e5)return res(u);const im=new Image();if(!/^data:/.test(u))im.crossOrigin='anonymous';
  im.onload=()=>{try{const w0=im.naturalWidth||max,h0=im.naturalHeight||max,sz=Math.min(max,Math.min(w0,h0));const cv=document.createElement('canvas');cv.width=cv.height=sz;const sc=sz/Math.min(w0,h0);const cx=cv.getContext('2d');cx.drawImage(im,(sz-w0*sc)/2,(sz-h0*sc)/2,w0*sc,h0*sc);res(cv.toDataURL('image/jpeg',.86))}catch(e){res(u)}};
  im.onerror=()=>res(/^data:/.test(u)?u:'');im.src=u})}
/* 提示词：tags 只在开关打开时出现；察觉 = 自上次交给模型以来头像签名变了 */
function avPrompt(id,mode){if(mode==='sms')return '';const pm=avPerm(id);let p='';
  if(pm.changeUser||pm.changeSelf){const L=avSources(id,12);V.avList=V.avList||{};V.avList[id]=L;
    if(L.length){p+=`\n\n换头像（偶尔、合情合理时才用，单独一行）：`;
      if(pm.changeUser)p+=`\n[换头像：用户|编号]  把用户（${myName()}）的头像换成下面某张图`;
      if(pm.changeSelf)p+=`\n[换头像：自己|编号]  把你自己的头像换成下面某张图`;
      p+=`\n可用的图片（编号：来源 · 描述）：\n${L.map(x=>`${x.id}：${x.label} · ${x.desc}`).join('\n')}`}}
  const s=S(id),me=myAvatar(),th=charAv(id),now={me:avSig(me),them:avSig(th)};V.avPend=V.avPend||{};V.avPend[id]=now;
  if(!s.avSeen){s.avSeen=now;save();return p}
  if(pm.notice){const n=[];if(now.me!==s.avSeen.me)n.push(`[头像变更：用户 把自己的头像换成了 ${avDescOf(me)}]`);if(now.them!==s.avSeen.them)n.push(`[头像变更：用户 把你的头像换成了 ${avDescOf(th)}]`);
    if(n.length)p+=`\n\n刚刚发生的事（只在这次回复里自然地反应一下，也可以不提）：\n${n.join('\n')}`}
  return p}
function avCommit(id){const s=S(id),n=V.avPend&&V.avPend[id];if(n){s.avSeen=n;delete V.avPend[id];save()}}
/* 角色输出的 [换头像：用户|P2] / [换头像：自己|S1] */
async function avApply(id,list){const pm=avPerm(id);const L=(V.avList&&V.avList[id])||avSources(id,12);
  for(const a of list){const toMe=a.who==='user';if(toMe?!pm.changeUser:!pm.changeSelf)continue;
    const ref=String(a.ref||'').trim().replace(/^[「『"“]|[」』"”]$/g,'');const R=ref.toUpperCase();
    const x=L.find(y=>y.id===R)||L.find(y=>y.desc&&(y.desc===ref||(ref.length>1&&(y.desc.includes(ref)||ref.includes(y.desc)))));if(!x)continue;
    const big=await avShrink(await avRealSrc(x.src),360);if(!big)continue;const th=await avShrink(big,72);
    if(toMe)setMyAv(big,x.desc);else setCharAv(id,big,x.desc);
    const s=S(id);s.avSeen=Object.assign({},s.avSeen||{},toMe?{me:avSig(big)}:{them:avSig(big)});
    newMsg(id,'peer',{type:'system',sys:'avatar',text:`${shortName(id)} ${toMe?'把你的头像换成了':'把自己的头像换成了'} ${x.desc}`,av:th,noMem:true});save();fire('sc-convo-change',{charId:id});
    if(isOpen()&&V.id===id){drawHead();draw(true)}}}
/* 手动更换：本机 / 相册 / 聊天照片 / 表情包 */
function avPicker(id,who){const isMe=who==='me';const cur=isMe?myAvatar():charAv(id);const L=avSources(id);
  const sec=(k,t,empty)=>{const xs=L.filter(x=>x.kind===k);return `<div class="scv-gh">${t}</div><div class="scv-grp"><div class="scv-avg">${xs.length?xs.map(x=>`<button type="button" data-k="${x.id}" title="${E(x.desc)}">${imgTag(x.src)}<span>${E(x.desc)}</span></button>`).join(''):`<div class="scv-empty">${empty}</div>`}</div></div>`};
  const sh=sheet(isMe?'我的头像':'对方的头像',`<div class="scv-hero scv-avhero">${avHTML(cur,isMe?(myName()[0]||'我'):(baseName(charOf(id))[0]||'·'),isMe?S(id).myFrame:S(id).frame)}<small>${E(cur?avDescOf(cur):'默认头像')}</small></div>
   <div class="scv-f" style="padding:0 0 4px"><button class="scv-btn" type="button" data-up>${I('upl')} 从本机上传</button>${cur?`<button class="scv-btn sec" type="button" data-clr>恢复默认</button>`:''}</div>
   ${sec('album','相册','相册里还没有照片')}${sec('chat','聊天里的照片','这段聊天里还没有照片')}${sec('sticker','表情包','还没有表情包')}<div style="height:10px"></div>`);
  hydrate(sh);
  const done=(u,desc)=>{if(isMe)setMyAv(u,desc);else setCharAv(id,u,desc);closeSheet();toast(u?'头像已更换':'已恢复默认头像');if(V.el&&V.el.querySelector('.scv-set'))renderSetPage();drawHead();draw()};
  sh.querySelector('[data-up]').onclick=async()=>{const f=(await pickFiles('image/*',false))[0];if(!f)return;const d=await compress(f,360,.88);if(!d)return;done(await avShrink(d,360),String(f.name||'').replace(/\.[a-z0-9]+$/i,'').slice(0,20)||('图片 '+whenStr(Date.now())))};
  const cl=sh.querySelector('[data-clr]');if(cl)cl.onclick=()=>done('','');
  sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{const x=L.find(y=>y.id===b.dataset.k);if(!x)return;const u=await avShrink(await avRealSrc(x.src),360);if(!u)return toast('这张图片读不出来');done(u,x.desc)})}

/* ---------- 设置页 ---------- */
function openSettings(){if(!V.el)return;closeFx();V.pages=['main'];renderSetPage(true)}
function setNav(title,backLabel,right){return `<div class="snav"><button type="button" data-back><svg viewBox="0 0 11 19"><path d="M9.5 1.5L2 9.5l7.5 8"/></svg>${E(backLabel)}</button><b>${E(title)}</b>${right?`<button type="button" class="r" data-right>${E(right)}</button>`:'<span></span>'}</div>`}
function it(o){return `<button type="button" class="scv-it ${o.red?'red':''}" ${o.go?`data-go="${o.go}"`:''} ${o.act?`data-act="${o.act}"`:''}>${o.ic?`<span class="ic">${I(o.ic)}</span>`:''}<span class="lb">${E(o.t)}${o.sub?`<small>${E(o.sub)}</small>`:''}</span>${o.sw!=null?`<span class="scv-sw ${o.sw?'on':''}" data-sw="${o.key}" role="switch" aria-checked="${!!o.sw}"></span>`:''}${o.v!=null?`<span class="v">${E(o.v)}</span>`:''}${o.go||o.chev?CH:''}</button>`}
function grp(h,items,cls){return `${h?`<div class="scv-gh">${h}</div>`:''}<div class="scv-grp ${cls||''}">${items.join('')}</div>`}
const PAGES={};
function renderSetPage(first){const el=V.el;if(!el)return;let set=el.querySelector('.scv-set');const page=V.pages[V.pages.length-1];V.page=page;
  if(!set){set=document.createElement('div');set.className='scv-set';el.appendChild(set)}else if(!first){set.style.animation='none'}
  const id=V.id,s=S(id);const p=PAGES[page](id,s);
  const sb=set.querySelector('.sbody');const keep=sb&&set.dataset.page===page?sb.scrollTop:0;set.dataset.page=page;
  set.innerHTML=setNav(p.title,V.pages.length>1?'返回':'对话',p.right)+`<div class="sbody">${p.html}</div>`;
  set.querySelector('.sbody').scrollTop=keep;hydrate(set);
  set.querySelector('[data-back]').onclick=()=>{if(V.pages.length>1){V.pages.pop();renderSetPage()}else closeSettings()};
  if(p.right)set.querySelector('[data-right]').onclick=()=>p.onRight&&p.onRight();
  set.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{V.pages.push(b.dataset.go);renderSetPage()});
  set.querySelectorAll('[data-sw]').forEach(sw=>{sw.closest('.scv-it').onclick=e=>{e.preventDefault();const k=sw.dataset.sw;const on=!sw.classList.contains('on');sw.classList.toggle('on',on);setKey(id,k,on);if(p.after)p.after(k);}});
  if(p.bind)p.bind(set,id,s)}
function closeSettings(){const set=V.el&&V.el.querySelector('.scv-set');if(!set)return;set.classList.add('out');setTimeout(()=>{set.remove();if(V.el){applyLook();drawHead();drawBar();draw()}},240)}
function setKey(id,k,v){const s=S(id);const path=k.split('.');let o=s;
  if(k.startsWith('rp.')){avPermSet(id,k.slice(3),v);fire('sc-convo-change',{charId:id});return}
  if(k==='blocked'){setBlocked(id,v);if(v)stopGen();toast(v?'已拉黑':'已解除拉黑');return}
  for(let i=0;i<path.length-1;i++)o=o[path[i]];o[path[path.length-1]]=v;
  if(k==='proactive.on'&&v)scheduleNext(id);
  if(k==='avatarOn'){}
  save();fire('sc-convo-change',{charId:id})}
function prompt2(title,val,cb,ph,msg){const el=V.el;const dim=document.createElement('div');dim.className='scv-dim';dim.style.zIndex=32;const a=document.createElement('div');a.className='scv-alert';
  a.innerHTML=`<h5>${E(title)}</h5>${msg?`<p>${E(msg)}</p>`:'<p></p>'}<input type="text" value="${E(val||'')}" placeholder="${E(ph||'')}"><div class="bt"><button type="button">取消</button><button type="button">确定</button></div>`;
  el.appendChild(dim);el.appendChild(a);const inp=a.querySelector('input');setTimeout(()=>{inp.focus();inp.select()},50);const close=()=>{dim.remove();a.remove()};
  const [c,o]=a.querySelectorAll('.bt button');c.onclick=close;dim.onclick=close;o.onclick=()=>{close();cb(inp.value.trim())};inp.onkeydown=e=>{if(e.key==='Enter')o.click()}}
function confirmBox(title,msg,cb,okText,red=true){const el=V.el;const dim=document.createElement('div');dim.className='scv-dim';dim.style.zIndex=32;const a=document.createElement('div');a.className='scv-alert';
  a.innerHTML=`<h5>${E(title)}</h5><p>${E(msg||'')}</p><div class="bt"><button type="button">取消</button><button type="button" class="${red?'red':''}">${E(okText||'确定')}</button></div>`;
  el.appendChild(dim);el.appendChild(a);const close=()=>{dim.remove();a.remove()};const [c,o]=a.querySelectorAll('.bt button');c.onclick=close;dim.onclick=close;o.onclick=()=>{close();cb()}}
function pickSheet(title,opts,cur,cb){const sh=sheet(title,`<div class="scv-grp noic" style="margin:6px 0 10px">${opts.map((o,i)=>`<button type="button" class="scv-it" data-i="${i}"><span class="lb">${E(o.t||o)}</span>${(o.v??o)===cur?'<span class="v" style="color:var(--ink)">✓</span>':''}</button>`).join('')}</div>`);
  sh.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.i];closeSheet();cb(o.v??o)})}
const proLabel=s=>s.proactive.on?`每 ${s.proactive.min}–${s.proactive.max} 小时`:'关闭';

PAGES.main=(id,s)=>{const c=charOf(id);const nm=displayName(id);const cnt=msgsOf(id).length;const gn=groupNames(id);const wx=window.scShell&&scShell.wx?(()=>{try{return scShell.wx(id)}catch(e){return null}})():null;
  const html=`<div class="scv-hero">${avHTML(c.avatar||'',baseName(c)[0]||'·',s.frame)}<h3>${E(nm)}</h3><small>${getRemark(id)?'昵称：'+E(baseName(c))+' · ':''}${E(wx&&wx.wxid?'微信号：'+wx.wxid:(c.tag||''))}</small><span class="orn">~ ${E(tzName(themTz(s)))} · ${E(tzNow(themTz(s)))} ~</span></div>
   <div class="scv-quick"><button type="button" data-act="card">${I('user')}角色卡</button><button type="button" data-act="remark">${I('pen')}备注</button><button type="button" data-act="search">${I('selc')}选择消息</button><button type="button" data-act="theaterNow">${I('mask')}小剧场</button></div>
   ${grp('联系人',[it({ic:'pen',t:'备注',v:getRemark(id)||'未设置',act:'remark',chev:1}),it({ic:'tag',t:'好友分组',v:gn.join('、')||'未分组',act:'group',chev:1}),it({ic:'user',t:'查看角色卡',act:'card',chev:1})])}
   ${grp('对话<em>conversation</em>',[it({ic:'chat',t:'主动发起对话',v:proLabel(s),go:'pro'}),it({ic:'heart',t:'心声',sub:'在对方的回复下显示没说出口的想法',sw:s.inner,key:'inner'}),it({ic:'mask',t:'小剧场',v:s.theater.on?s.theater.style:'关闭',go:'theater'}),
     it({ic:'book',t:'世界书',v:!s.wb.on?'关闭':Array.isArray(s.wb.ids)?`已选 ${s.wb.ids.length} 条`:'按关键词',go:'wb'}),it({ic:'clock',t:'时间感知',v:s.tz.on?tzName(themTz(s)):'关闭',go:'tz'}),it({ic:'tr',t:'翻译',v:s.tr.on?`${s.tr.from} → ${s.tr.to}`:'关闭',go:'tr'})])}
   ${grp('头像<em>portrait</em>',[avRow(id,'them'),avRow(id,'me'),it({ic:'selc',t:'头像权限',v:avPermLabel(id),go:'avperm'})])}
   ${grp('外观<em>ornament</em>',[it({ic:'frame',t:'头像框',v:s.frame||s.myFrame?'已设置':'无',go:'frame'}),it({ic:'brush',t:'美化',sub:'背景 · 气泡 · 已读 · 时间 · 头像',go:'look'})])}
   ${grp('记录<em>archive</em>',[it({ic:'hash',t:'总共消息数',v:String(cnt)}),it({ic:'brain',t:'记忆总结',v:s.mem.auto?`自动 · ${s.mem.list.length} 条`:`${s.mem.list.length} 条`,go:'mem'}),it({ic:'upl',t:'导出聊天记录',act:'export',chev:1}),it({ic:'down',t:'导入聊天记录',act:'import',chev:1})])}
   ${grp('',[it({ic:'block',t:'拉黑',sub:'拉黑后对方不会再回复或主动找你',sw:isBlocked(id),key:'blocked'})])}
   <div style="height:12px"></div>${grp('',[it({t:'删除好友',red:1,act:'delete'})],'noic')}<div class="scv-foot" style="text-align:center;margin-top:14px">Hoc tempus nostrum est.</div>`;
  return {title:'详细信息',html,right:'完成',onRight:closeSettings,
    bind(set){set.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>ACT[b.dataset.act](id,s));const hv=set.querySelector('.scv-hero .scv-av');if(hv){hv.style.cursor='pointer';hv.onclick=()=>avPicker(id,'them')}},after(k){if(k==='blocked'||k==='inner')renderSetPage()}}};
function avRow(id,who){const me=who==='me';const u=me?myAvatar():charAv(id);return `<button type="button" class="scv-it scv-avit" data-act="${me?'avMe':'avThem'}"><span class="ic">${I('user')}</span><span class="lb">${me?'我的头像':'对方的头像'}<small>本机 · 相册 · 聊天照片 · 表情包</small></span>${avHTML(u,me?(myName()[0]||'我'):(baseName(charOf(id))[0]||'·'),'')}${CH}</button>`}
function avPermLabel(id){const p=avPerm(id);const n=[p.notice?'察觉':'',p.changeUser||p.changeSelf?'可换':''].filter(Boolean);return n.join(' · ')||'关闭'}
PAGES.avperm=(id)=>{const p=avPerm(id);const nm=shortName(id);const html=`${grp('',[it({t:'察觉头像变化',sub:`你换了自己或${nm}的头像，${nm}下一次回复时会知道，只提一次`,sw:p.notice,key:'rp.notice'}),it({t:`允许${nm}换你的头像`,sub:'从相册、聊天照片、表情包里挑一张给你换上',sw:p.changeUser,key:'rp.changeUser'}),it({t:`允许${nm}换自己的头像`,sub:'同样从这些图片里挑',sw:p.changeSelf,key:'rp.changeSelf'})],'noic')}
   <div class="scv-foot">换头像时聊天里会出现一行灰色提示。给 AI 看的只是图片的编号和简短描述（相册配文、表情包名、照片描述），不会发送图片本身。</div>`;
  return {title:'头像权限',html,after(){renderSetPage()}}};
const ACT={
  remark:(id)=>prompt2('设置备注',getRemark(id),v=>{setRemark(id,v);toast(v?'备注已保存':'已清除备注');renderSetPage();drawHead()},baseName(charOf(id)),'只有你自己能看到'),
  group:(id)=>{const gs=groupsAll();const cur=new Set(gs.filter(g=>(g.members||[]).includes(id)).map(g=>g.id));
    const sh=sheet('好友分组',`<div class="scv-grp noic" style="margin:6px 0 10px">${gs.map(g=>`<button type="button" class="scv-it" data-g="${E(g.id)}"><span class="lb">${E(g.name)}<small>${(g.members||[]).length} 人</small></span><span class="v gk">${cur.has(g.id)?'✓':''}</span></button>`).join('')}<button type="button" class="scv-it" data-new><span class="lb">＋ 新建分组</span></button></div><div class="scv-foot">${shell()?'可以同时放进多个分组':'选一个分组'}</div>`,()=>{setGroups(id,[...cur]);toast('分组已保存');renderSetPage()},'保存');
    sh.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=b.dataset.g;if(!shell()){cur.clear();sh.querySelectorAll('.gk').forEach(x=>x.textContent='')}cur.has(g)?cur.delete(g):cur.add(g);b.querySelector('.gk').textContent=cur.has(g)?'✓':''});
    sh.querySelector('[data-new]').onclick=()=>prompt2('新建分组','',v=>{if(!v)return;const gid=addGroup(v);closeSheet();cur.add(gid);setGroups(id,[...cur]);toast('已加入「'+v+'」');renderSetPage()},'分组名称')},
  card:(id)=>{V.pages.push('card');renderSetPage()},
  avThem:(id)=>avPicker(id,'them'),avMe:(id)=>avPicker(id,'me'),
  search:()=>{closeSettings();setTimeout(()=>{V.sel=new Set();draw()},260)},
  theaterNow:(id)=>{toast('小剧场写作中…');closeSettings();theater(id,true)},
  export:(id)=>{const pack={app:'郁闭层·聊天',v:1,exportedAt:fmt(new Date()),charId:id,name:baseName(charOf(id)),settings:S(id),messages:msgsOf(id)};
    Promise.all(pack.messages.map(async m=>{if(m.images&&m.images.some(x=>typeof x==='string'&&x.startsWith('idb:'))){const c=Object.assign({},m);c.images=await Promise.all(m.images.map(async x=>typeof x==='string'&&x.startsWith('idb:')?(await MEDIA.get(x.slice(4)))||x:x));return c}return m})).then(ms=>{pack.messages=ms;
      const blob=new Blob([JSON.stringify(pack,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`聊天记录-${pack.name}-${fmt(new Date()).replace(/[: ]/g,'')}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast(`已导出 ${ms.length} 条`)})},
  import:async(id)=>{const f=(await pickFiles('.json,application/json',false))[0];if(!f)return;let data;try{data=JSON.parse(await f.text())}catch(e){return toast('文件不是有效的 JSON')}
    let arr=Array.isArray(data)?data:(data.messages||data.chatHistory||(data.partitions&&data.partitions.chatHistory)||[]);if(!Array.isArray(arr)||!arr.length)return toast('没有找到聊天记录');
    arr=arr.filter(m=>m&&(m.text!=null||m.type));
    const doIt=async replace=>{const pd=PD();if(replace)pd.chatHistory=(pd.chatHistory||[]).filter(m=>!(m.charId===id||(!m.charId&&id===activeId())));
      const have=new Set(msgsOf(id).map(m=>String(m.id)));let n=0;
      for(const m0 of arr){const m=Object.assign({},m0,{charId:id});if(m.role!=='user')m.role='peer';if(!m.id||have.has(String(m.id)))m.id=uid()+n;
        if(Array.isArray(m.images))m.images=await Promise.all(m.images.map(async x=>typeof x==='string'&&x.startsWith('data:')?await MEDIA.put(x):x));pd.chatHistory.push(m);n++}
      if(!replace)pd.chatHistory.sort((a,b)=>(a.t||0)&&(b.t||0)?a.t-b.t:0);
      if(data.settings&&replace){const keep=S(id);Object.assign(keep,data.settings,{unread:0})}
      save();fire('sc-convo-change',{charId:id});toast(`已导入 ${n} 条`);renderSetPage()};
    const sh=sheet('导入聊天记录',`<div class="scv-f"><div class="hint" style="font-size:13px;color:var(--ink2)">文件里有 ${arr.length} 条消息。</div><button class="scv-btn" type="button" data-m>合并到现有记录</button><button class="scv-btn sec" type="button" data-r>覆盖现有记录</button><div class="hint">覆盖会先删除和 ${E(displayName(id))} 的全部聊天记录。</div></div>`);
    sh.querySelector('[data-m]').onclick=()=>{closeSheet();doIt(false)};sh.querySelector('[data-r]').onclick=()=>{closeSheet();confirmBox('覆盖聊天记录？','现有记录会被替换，无法恢复',()=>doIt(true),'覆盖')}},
  delete:(id)=>confirmBox('删除好友',`将删除 ${displayName(id)} 和全部聊天记录，无法恢复。`,()=>{const pd=PD();pd.chatHistory=(pd.chatHistory||[]).filter(m=>m.charId!==id);if(pd.chatConvo)delete pd.chatConvo[id];
    const sh=shell(),d=shellData();if(sh&&typeof sh.removeContact==='function'){try{sh.removeContact(id)}catch(e){}}else if(d){['contacts','pins','hidden','blocked'].forEach(k=>{if(Array.isArray(d[k]))d[k]=d[k].filter(x=>x!==id)});if(d.remarks)delete d.remarks[id];if(d.unread)delete d.unread[id];(d.groups||[]).forEach(g=>g.members=(g.members||[]).filter(x=>x!==id));shellSave('contacts')}
    save();fire('sc-contact-delete',{charId:id});const set=V.el.querySelector('.scv-set');if(set)set.remove();const b=document.getElementById('modBackBtn');if(b)b.click();showT('已删除好友')},'删除')};
function showT(t){try{showToast(t)}catch(e){}}
PAGES.card=(id)=>{const c=charOf(id);const html=`<div class="scv-hero">${avHTML(c.avatar||'',baseName(c)[0]||'·',S(id).frame)}<h3>${E(baseName(c))}</h3><small>${E(c.tag||'')}</small></div>
  <div class="scv-card2"><h6>Persona · 设定</h6>${E(c.persona||'（空）')}</div>
  ${c.style?`<div class="scv-card2"><h6>Voice · 说话风格</h6>${E(c.style)}</div>`:''}${c.background?`<div class="scv-card2"><h6>Scene · 背景</h6>${E(c.background)}</div>`:''}${window.charImport&&charImport.chatCardHTML?charImport.chatCardHTML(c):''}${c.wxid||c.phone?`<div class="scv-card2"><h6>Contact · 联系方式</h6>${E([c.wxid?'微信号 '+c.wxid:'',c.phone?'电话 '+c.phone:''].filter(Boolean).join('\n'))}</div>`:''}
  <div class="scv-card2"><h6>Affinity · 好感</h6>${E(c.affinity??'—')}</div>
  <div class="scv-card2"><h6>Memoria · 回忆</h6>${(c.memories||[]).length?E(c.memories.map(x=>'· '+x).join('\n')):'（暂无）'}</div>
  ${Object.keys(c).filter(k=>!['id','name','tag','persona','affinity','memories','avatar','style','background','wxid','phone','avatarAuto','wxname'].includes(k)&&!(window.charImport&&(charImport.KEYS||[]).includes(k))&&typeof c[k]==='string'&&c[k]&&c[k].length<400&&!/^data:/.test(c[k])).map(k=>`<div class="scv-card2"><h6>${E(k)}</h6>${E(c[k])}</div>`).join('')}
  <div style="height:14px"></div><button class="scv-btn sec" type="button" data-edit>去档案里编辑</button>`;
  return {title:'角色卡',html,bind(set){set.querySelector('[data-edit]').onclick=()=>{try{openModuleApp('archive')}catch(e){}}}}};
PAGES.pro=(id,s)=>{const pr=[[0.5,1],[1,2],[2,4],[6,12]];const cur=pr.findIndex(p=>p[0]==s.proactive.min&&p[1]==s.proactive.max);
  const nx=s.proactive.on&&s.proactive.next?new Date(s.proactive.next):null;
  const html=`${grp('',[it({t:'主动发起对话',sw:s.proactive.on,key:'proactive.on',sub:'对方会按间隔主动给你发消息'})],'noic')}
   <div class="scv-gh">间隔</div><div class="scv-grp"><div class="scv-preset">${pr.map((p,i)=>`<button type="button" data-p="${i}" class="${i===cur?'on':''}">${p[0]===0.5?'30min':p[0]+'h'} – ${p[1]}h</button>`).join('')}</div></div>
   <div class="scv-gh">自定义（小时）</div><div class="scv-grp"><div class="scv-num"><span>每</span><input type="number" inputmode="decimal" min="0.1" step="0.5" value="${s.proactive.min}" data-n="min"><span>到</span><input type="number" inputmode="decimal" min="0.1" step="0.5" value="${s.proactive.max}" data-n="max"><span>小时一次</span></div></div>
   <div class="scv-foot">${s.proactive.on?(nx?`下一次大约在 ${hhmm(nx)}（${dayLabel(nx)}）。`:'')+'网页开着时会准时发；关掉后再打开，会补发一条。':'打开后才会生效。'}${apiOK()?'':' 未填聊天 API 时会用内置短句。'}</div>`;
  return {title:'主动发起对话',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=pr[+b.dataset.p];s.proactive.min=p[0];s.proactive.max=p[1];if(s.proactive.on)scheduleNext(id);save();renderSetPage()});
    set.querySelectorAll('[data-n]').forEach(inp=>inp.onchange=()=>{let a=parseFloat(set.querySelector('[data-n=min]').value),b=parseFloat(set.querySelector('[data-n=max]').value);if(!(a>0))a=1;if(!(b>0))b=a;if(b<a)[a,b]=[b,a];s.proactive.min=Math.round(a*10)/10;s.proactive.max=Math.round(b*10)/10;if(s.proactive.on)scheduleNext(id);save();renderSetPage()})}}};
PAGES.theater=(id,s)=>{const html=`${grp('',[it({t:'小剧场',sw:s.theater.on,key:'theater.on',sub:'AI 会不定时写一段小剧场，以邀请函卡片发进对话'})],'noic')}
   <div class="scv-gh">风格</div><div class="scv-grp"><div class="scv-f" style="padding:12px"><div class="chips">${TH_STYLES.map(x=>`<button type="button" data-st="${E(x)}" class="${s.theater.style===x?'on':''}">${E(x)}</button>`).join('')}</div></div></div>
   <div class="scv-gh">出现频率</div><div class="scv-grp"><div class="scv-preset" style="grid-template-columns:repeat(3,1fr)">${[[15,'偶尔'],[30,'适中'],[60,'经常']].map(r=>`<button type="button" data-r="${r[0]}" class="${s.theater.rate==r[0]?'on':''}">${r[1]}</button>`).join('')}</div></div>
   <div style="height:16px"></div><button class="scv-btn" type="button" data-now>现在来一场</button>
   <div class="scv-foot">小剧场只显示在对话里，不计入记忆，也不会作为上下文发给 AI。</div>`;
  return {title:'小剧场',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{s.theater.style=b.dataset.st;save();renderSetPage()});set.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{s.theater.rate=+b.dataset.r;save();renderSetPage()});
    set.querySelector('[data-now]').onclick=()=>{toast('小剧场写作中…');closeSettings();theater(id,true)}}}};
PAGES.wb=(id,s)=>{const all=PD().worldbookEntries||[];const ids=Array.isArray(s.wb.ids)?s.wb.ids:null;
  const html=`${grp('',[it({t:'世界书',sw:s.wb.on,key:'wb.on',sub:'把设定作为背景告诉对方'})],'noic')}
   <div class="scv-gh">读取方式</div><div class="scv-grp"><div class="scv-preset"><button type="button" data-m="kw" class="${ids?'':'on'}">按关键词自动</button><button type="button" data-m="pick" class="${ids?'on':''}">只用勾选的</button></div></div>
   ${ids?`<div class="scv-gh">选择词条</div><div class="scv-grp noic">${all.length?all.map(w=>`<button type="button" class="scv-it" data-w="${E(w.id)}"><span class="lb">${E(w.title)}<small>${E((w.content||'').slice(0,34))}</small></span><span class="v" style="color:var(--ink)">${ids.includes(w.id)?'✓':''}</span></button>`).join(''):'<div class="scv-empty">还没有世界书词条</div>'}</div>`:
   `<div class="scv-foot">「常驻」词条每次都会交给 AI，「关键词」词条在对话中出现关键词时才交给 AI；只用已启用的词条，仅单角色生效的世界书只对绑定的角色有效。</div>`}
   <div style="height:16px"></div><button class="scv-btn sec" type="button" data-open>打开世界书</button>`;
  return {title:'世界书',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{s.wb.ids=b.dataset.m==='pick'?(ids||all.filter(w=>w.enabled!==false).map(w=>w.id)):null;save();renderSetPage()});
    set.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;const k=s.wb.ids.indexOf(w);k>-1?s.wb.ids.splice(k,1):s.wb.ids.push(w);save();renderSetPage()});
    set.querySelector('[data-open]').onclick=()=>{try{openModuleApp('worldbook')}catch(e){}}}}};
PAGES.frame=(id,s)=>{const c=charOf(id);const slot=(k,label,src,nm)=>`<div class="scv-it" style="cursor:default">${avHTML(src,nm,s[k])}<span class="lb" style="padding-left:6px">${label}<small>${s[k]?'已设置':'未设置'}</small></span><span class="scv-seg"><button type="button" data-imp="${k}">导入</button>${s[k]?`<button type="button" data-clr="${k}">移除</button>`:''}</span></div>`;
  const html=`<div class="scv-hero">${avHTML(c.avatar||'',baseName(c)[0]||'·',s.frame)}<small>预览</small></div>
   ${grp('',[slot('frame','对方的头像框',c.avatar||'',baseName(c)[0]||'·'),slot('myFrame','我的头像框',myAvatar(),myName()[0]||'我')],'noic')}
   <div class="scv-foot">支持 PNG / GIF / WebP。最好是中间透明、四周有花纹的正方形图片，会比头像大一圈套在外面。</div>`;
  return {title:'头像框',html,bind(set){set.querySelectorAll('[data-imp]').forEach(b=>b.onclick=async()=>{const f=(await pickFiles('image/*',false))[0];if(!f)return;const d=await compress(f,360,.9);if(!d)return;s[b.dataset.imp]=await MEDIA.put(d);save();renderSetPage();drawHead()});
    set.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{s[b.dataset.clr]='';save();renderSetPage();drawHead()})}}};
const BGS={plain:{n:'素白',css:n=>n?'#000':'#fff'},paper:{n:'米纸',css:n=>n?'#0d0d0c':'#f6f4ee'},stone:{n:'灰石',css:n=>n?'#151517':'#eceeee'},
  marble:{n:'大理石',css:n=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='390' height='844'><rect width='100%' height='100%' fill='${n?'#0e0e0f':'#f7f7f5'}'/><g fill='none' stroke='${n?'#ffffff':'#000000'}' stroke-opacity='${n?'.07':'.06'}'><path d='M-20 120C80 160 120 90 220 150S330 260 420 230' stroke-width='1.2'/><path d='M-30 420C60 380 140 470 230 430S350 330 420 380' stroke-width='.8'/><path d='M-10 700C100 650 160 760 260 700S360 640 420 690' stroke-width='1.4'/><path d='M60 0C90 120 40 220 120 330' stroke-width='.6'/><path d='M300 500C320 600 280 700 330 844' stroke-width='.7'/></g></svg>`)}") center/cover`},
  column:{n:'柱廊',css:n=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='${n?'#0b0b0b':'#fbfbfa'}'/><g stroke='${n?'#fff':'#000'}' stroke-opacity='${n?'.05':'.045'}' fill='none'><path d='M20 0v120M26 0v120M32 0v120M80 0v120M86 0v120M92 0v120'/></g></svg>`)}")`},
  laurel:{n:'月桂',css:n=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><rect width='140' height='140' fill='${n?'#0c0d0c':'#f8f8f6'}'/><g fill='none' stroke='${n?'#ffffff':'#1c1c1e'}' stroke-opacity='${n?'.06':'.08'}' stroke-width='1'><path d='M30 110C40 80 60 60 90 50'/><path d='M44 88c-8-2-12-8-12-14 7 1 12 6 12 14zM58 72c-8-2-12-8-12-14 7 1 12 6 12 14zM74 60c-7-3-10-9-9-15 6 2 10 8 9 15zM48 84c2-8 8-11 14-11-1 7-7 11-14 11zM63 69c2-8 8-11 14-11-1 7-7 11-14 11z'/></g></svg>`)}")`}};
PAGES.look=(id,s)=>{const bg=s.bg||{};const am=s.avatarMode||'none';
  const BUB=[['ink','墨色','var(--me)','var(--th)'],['moss','深灰','#1c1c1e','var(--th)'],['pale','浅灰','#dcdcd8','#f3f3f1'],['line','线描','transparent','transparent']];
  const html=`<div class="scv-gh">聊天背景</div><div class="scv-grp"><div class="scv-swatch" style="padding-bottom:26px"><button type="button" data-bg="none" class="${!bg.type||bg.type==='none'?'on':''}" style="background:var(--scv-bg)"><span>默认</span></button>${Object.keys(BGS).map(k=>`<button type="button" data-bg="${k}" class="${bg.type==='preset'&&bg.v===k?'on':''}" style="background:${BGS[k].css(isNight())}"><span>${BGS[k].n}</span></button>`).join('')}<button type="button" data-bg="img" class="${bg.type==='image'?'on':''}" ${bg.type==='image'&&String(bg.v).startsWith('idb:')?`data-bgidb="${E(bg.v.slice(4))}"`:''} style="display:grid;place-items:center;color:var(--ink2);background-color:var(--fill)">${bg.type==='image'?'':I('img')}<span>导入图片</span></button></div>
     ${bg.type==='image'?`<div class="scv-it" style="cursor:default"><span class="lb">图片淡化</span><input type="range" min="0" max="80" value="${bg.dim||0}" data-dim style="width:150px;accent-color:var(--ink)"></div>`:''}</div>
   <div class="scv-gh">气泡</div><div class="scv-grp"><div class="scv-bubp">${BUB.map(b=>`<button type="button" data-bub="${b[0]}" class="${(s.bubble||'ink')===b[0]?'on':''}"><i style="background:${b[3]};width:70%;${b[0]==='line'?'box-shadow:inset 0 0 0 1px var(--ink)':''}"></i><i style="background:${b[2]};width:60%;align-self:flex-end;${b[0]==='line'?'box-shadow:inset 0 0 0 1px var(--ink)':''}"></i>${b[1]}</button>`).join('')}</div></div>
   ${grp('显示',[it({t:'已读',sub:'在你最后一条消息下显示 已读 / 已送达',sw:s.showRead,key:'showRead'}),it({t:'发送时间',sub:'每组消息下显示具体时间',sw:s.showTime,key:'showTime'}),it({t:'头像显示',sw:am!=='none',key:'__av'}),
     am!=='none'?`<div class="scv-it" style="cursor:default"><span class="lb">头像</span><span class="scv-seg"><button type="button" data-am="single" class="${am==='single'?'on':''}">单人</button><button type="button" data-am="both" class="${am==='both'?'on':''}">双方</button></span></div>`:''],'noic')}`;
  return {title:'美化',html,after(k){if(k==='__av'){s.avatarMode=s.avatarMode==='none'?'single':'none';delete s.__av;save()}applyLook();renderSetPage()},
    bind(set){set.querySelectorAll('[data-bg]').forEach(b=>b.onclick=async()=>{const k=b.dataset.bg;if(k==='none')s.bg={type:'none',v:'',dim:0};else if(k==='img'){const f=(await pickFiles('image/*',false))[0];if(!f)return;const d=await compress(f,1400,.85);s.bg={type:'image',v:await MEDIA.put(d),dim:bg.dim||0}}else s.bg={type:'preset',v:k,dim:0};save();applyLook();renderSetPage()});
      const dm=set.querySelector('[data-dim]');if(dm)dm.oninput=()=>{s.bg.dim=+dm.value;save();applyLook()};
      set.querySelectorAll('[data-bub]').forEach(b=>b.onclick=()=>{s.bubble=b.dataset.bub;save();applyLook();renderSetPage()});
      set.querySelectorAll('[data-am]').forEach(b=>b.onclick=()=>{s.avatarMode=b.dataset.am;save();applyLook();renderSetPage()})}}};
PAGES.tz=(id,s)=>{const row=(who,label)=>{const tz=who==='me'?meTz(s):themTz(s);const auto=(s.tz[who]||'auto')==='auto';return `<button type="button" class="scv-it" data-map="${who}"><span class="ic">${I(who==='me'?'user':'globe')}</span><span class="lb">${label}<small>${auto?'自动定位 · ':''}${E(tzName(tz))} · ${E(tzOffset(tz))}</small></span><span class="v">${E(tzNow(tz))}</span>${CH}</button>`};
  const diff=tzOffNum(themTz(s))-tzOffNum(meTz(s));
  const html=`${grp('',[it({t:'时间感知',sw:s.tz.on,key:'tz.on',sub:'让对方知道彼此当地时间、时差和隔了多久没聊'})],'noic')}
   ${grp('时区',[row('me','我的时区'),row('them','对方时区')])}
   <div class="scv-foot">${diff===0?'你们在同一个时区。':`对方比你${diff>0?'快':'慢'} ${Math.abs(diff)} 小时。`}</div>`;
  return {title:'时间感知',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>mapPicker(id,b.dataset.map))}}};
PAGES.tr=(id,s)=>{const html=`${grp('',[it({t:'翻译',sw:s.tr.on,key:'tr.on',sub:'对方用一种语言说话，你看到另一种语言'})],'noic')}
   ${grp('语言',[it({t:'对方说',v:s.tr.from,act:'from',chev:1}),it({t:'翻译成',v:s.tr.to,act:'to',chev:1})],'noic')}
   <div class="scv-gh">展开方式</div><div class="scv-grp"><div class="scv-preset"><button type="button" data-md="auto" class="${s.tr.mode==='auto'?'on':''}">自动 · 直接显示译文</button><button type="button" data-md="manual" class="${s.tr.mode==='manual'?'on':''}">手动 · 点「翻译」再显示</button></div></div>
   <div class="scv-foot">「对方说」选了具体语言时，会让对方用这种语言回复。长按任意消息也可以单独翻译。${apiOK()?'':' 需要先在设置里填好聊天 API。'}</div>`;
  return {title:'翻译',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const k=b.dataset.act;pickSheet(k==='from'?'对方说':'翻译成',k==='from'?LANGS:LANGS.slice(1),s.tr[k],v=>{s.tr[k]=v;save();renderSetPage()})});
    set.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{s.tr.mode=b.dataset.md;save();renderSetPage()})}}};
PAGES.mem=(id,s)=>{const M=msgsOf(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');const k=s.mem.upTo?M.findIndex(m=>m.id===s.mem.upTo):-1;const pend=M.length-k-1;
  const html=`${grp('',[it({t:'自动总结',sw:s.mem.auto,key:'mem.auto',sub:'未总结的消息达到阈值时自动生成一条记忆'})],'noic')}
   <div class="scv-gh">参数</div><div class="scv-grp"><div class="scv-num"><span>层数</span><input type="number" min="1" max="10" value="${s.mem.layers}" data-k="layers"><span style="margin-left:10px">阈值</span><input type="number" min="10" max="500" step="10" value="${s.mem.threshold}" data-k="threshold"><span>条</span></div></div>
   <div class="scv-foot">层数 = 每次对话带上最近几条记忆总结；阈值 = 攒够多少条新消息再总结一次。目前有 ${pend} 条消息未总结。</div>
   <div style="height:12px"></div><button class="scv-btn" type="button" data-now>立即总结</button>
   <div class="scv-gh">记忆（${s.mem.list.length}）</div><div class="scv-grp">${s.mem.list.length?s.mem.list.slice().reverse().map(x=>`<div class="scv-mem"><small>${E(fmt(new Date(x.t)))} · ${x.count||0} 条消息${x.folded?' · 已并入章节':''}</small>${E(x.text)}<button type="button" data-del="${x.id}">删除</button></div>`).join(''):'<div class="scv-empty">还没有记忆总结</div>'}</div>`;
  return {title:'记忆总结',html,after(){renderSetPage()},bind(set){set.querySelectorAll('[data-k]').forEach(inp=>inp.onchange=()=>{const k2=inp.dataset.k;let v=parseInt(inp.value,10);if(k2==='layers')v=clamp(v||3,1,10);else v=clamp(v||60,10,500);s.mem[k2]=v;save();renderSetPage()});
    set.querySelector('[data-now]').onclick=()=>maybeSummarize(id,true);
    set.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{s.mem.list=s.mem.list.filter(x=>String(x.id)!==b.dataset.del);if(!s.mem.list.length)s.mem.upTo=0;save();renderSetPage()})}}};

/* 时区地图弹窗（等距圆柱投影：经度 -180..180 → 0..720，纬度 90..-60 → 0..300） */
let WORLD='';
function mapPicker(id,who){const s=S(id);let tz=who==='me'?meTz(s):themTz(s);let auto=(s.tz[who]||'auto')==='auto';
  const X=lon=>(lon+180)*2,Y=lat=>(90-lat)*2;
  const sh=sheet(who==='me'?'我的时区':'对方时区',`<div class="scv-tzh"><b class="tm"></b><span class="nm"></span></div>
   <div class="scv-map"><svg viewBox="0 6 720 294"><rect x="0" y="0" width="720" height="300" fill="transparent"/><g class="bands"></g><path class="land" d="${WORLD}"/><path class="night"/><g class="mers"></g><g class="cities"></g><g class="sel"></g></svg></div>
   <div class="scv-f" style="padding-top:0"><button class="scv-btn sec" type="button" data-auto>${I('locate')} ${who==='me'?'自动定位（使用本机时区）':'自动（与我相同）'}</button><input class="q" type="search" placeholder="搜索城市或时区"></div><div class="scv-tzl"></div>`,()=>{s.tz[who]=auto?'auto':tz;save();renderSetPage();drawHead()},'完成');
  const svg=sh.querySelector('svg');let mers='',bands='';
  for(let o=-12;o<=12;o++){const x=X(o*15);bands+=`<rect class="band" data-o="${o}" x="${x-15}" y="0" width="30" height="300"/>`;if(o>-12&&o<12)mers+=`<line class="mer" x1="${x+15}" y1="0" x2="${x+15}" y2="300"/>`;if(o%3===0)mers+=`<text class="lbl" x="${x}" y="296">${o>0?'+':''}${o}</text>`}
  svg.querySelector('.bands').innerHTML=bands;svg.querySelector('.mers').innerHTML=mers;
  svg.querySelector('.cities').innerHTML=TZ_CITIES.map((c,i)=>`<circle class="city" data-i="${i}" cx="${X(c[2]).toFixed(1)}" cy="${Y(c[3]).toFixed(1)}" r="3.2"/>`).join('');
  /* 昼夜阴影 */
  (function(){const d=new Date();const doy=Math.floor((d-new Date(d.getUTCFullYear(),0,0))/864e5);const dec=-23.44*Math.cos(2*Math.PI*(doy+10)/365)*Math.PI/180;const sub=(12-(d.getUTCHours()+d.getUTCMinutes()/60))*15;let p='';
    for(let lon=-180;lon<=180;lon+=4){const h=(lon-sub)*Math.PI/180;const lat=Math.atan(-Math.cos(h)/Math.tan(dec))*180/Math.PI;p+=(lon===-180?'M':'L')+X(lon).toFixed(1)+','+Y(lat).toFixed(1)}
    p+=dec>0?`L720,300L0,300Z`:`L720,0L0,0Z`;svg.querySelector('.night').setAttribute('d',p)})();
  const upd=()=>{const c=cityOf(tz);sh.querySelector('.tm').textContent=tzNow(tz);sh.querySelector('.nm').innerHTML=`${E(auto?'自动 · ':'')}${E(tzName(tz))}<br>${E(tzOffset(tz))}`;
    const off=Math.round(tzOffNum(tz));svg.querySelectorAll('.band').forEach(b=>b.classList.toggle('hl',+b.dataset.o===off));
    svg.querySelectorAll('.city').forEach(ci=>ci.classList.toggle('on',TZ_CITIES[+ci.dataset.i][1]===tz));
    svg.querySelector('.sel').innerHTML=c?`<circle class="ring" cx="${X(c[2])}" cy="${Y(c[3])}" r="7"/><text class="cl" x="${clamp(X(c[2]),30,690)}" y="${Y(c[3])-11}" text-anchor="middle">${E(c[0])}</text>`:'';
    drawList()};
  const list=sh.querySelector('.scv-tzl'),q=sh.querySelector('.q');
  const drawList=()=>{const k=q.value.trim().toLowerCase();const seen=new Set();list.innerHTML=TZ_CITIES.filter(c=>!k||c[0].includes(k)||c[1].toLowerCase().includes(k)).filter(c=>{const key=c[0];if(seen.has(key))return false;seen.add(key);return true}).map(c=>`<button type="button" data-tz="${E(c[1])}" data-c="${E(c[0])}" class="${c[1]===tz?'on':''}">${E(c[0])}<span>${E(tzOffset(c[1]))} · ${E(tzNow(c[1]))}</span></button>`).join('');
    list.querySelectorAll('[data-tz]').forEach(b=>b.onclick=()=>{tz=b.dataset.tz;auto=false;upd()})};
  q.oninput=drawList;
  svg.querySelectorAll('.city').forEach(ci=>ci.addEventListener('click',e=>{e.stopPropagation();tz=TZ_CITIES[+ci.dataset.i][1];auto=false;upd()}));
  svg.addEventListener('click',e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());let best=null,bd=1e9;TZ_CITIES.forEach(c=>{const d=Math.hypot(X(c[2])-p.x,Y(c[3])-p.y);if(d<bd){bd=d;best=c}});if(best&&bd<60){tz=best[1];auto=false;upd()}});
  sh.querySelector('[data-auto]').onclick=()=>{auto=true;tz=who==='me'?myAutoTz():meTz(s);upd()};
  upd()}

/* ---------- toast ---------- */
function toast(t){const el=V.el;if(!el||!isOpen()){showT(t);return}el.querySelectorAll('.scv-toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='scv-toast';d.textContent=t;el.appendChild(d);setTimeout(()=>d.remove(),1800)}

/* ---------- 外部 API ---------- */
window.scConvo={__v:1,
  open(id){if(id)PD().activeCharId=id;save();window.__ccsDirect=true;try{openModuleApp('chat')}finally{window.__ccsDirect=false}},
  close(){if(isOpen()){const b=document.getElementById('modBackBtn');b&&b.click()}},
  isOpen,charId:()=>V.id,settings:S,remark:{get:getRemark,set:setRemark},messages:msgsOf,displayName,lastPreview:id=>preview(msgsOf(id).filter(m=>m.type!=='system').pop()),
  generate:id=>generate(id||V.id),stop:stopGen,theater:id=>theater(id||V.id,true),_parse:parseReply,_media:MEDIA,
  _redraw:()=>{if(isOpen()){applyLook();drawHead();drawBar();draw()}}};
Object.assign(window.scConvo,{_sys:sysPrompt,_ctx:contextLines,_call:callAI,avatar:{sources:avSources,pick:(id,who)=>{if(isOpen())avPicker(id||V.id,who||'them')},perm:avPerm,setPerm:avPermSet,setMine:setMyAv,setChar:setCharAv}});
Object.assign(window.scConvo,{_add:(id,role,o)=>{const m=newMsg(id,role,o||{});save();fire('sc-convo-change',{charId:id});if(isOpen()&&V.id===id){drawBar();draw(true)}else if(role!=='user')addUnread(id);return m},_draw:()=>{if(isOpen())draw()},busy:id=>!!(V.gen&&(!id||V.genId===id))});
window.addEventListener('ccs:change',()=>{if(isOpen()&&!V.el.querySelector('.scv-set'))drawHead()});
/* 夜间模式切换时重画（图片占位、背景） */
const pv=document.getElementById('phoneViewport');if(pv)new MutationObserver(()=>{descCache.clear();if(isOpen()){applyLook();draw()}}).observe(pv,{attributes:true,attributeFilter:['class']});
/* 世界地图路径（Natural Earth 110m 陆地，等距圆柱） */
WORLD=window.__scvWorld||'';
/* 如果当前就停在聊天页，立即换成新版 */
try{if(app.classList.contains('open')&&currentModuleId==='chat')renderConvo()}catch(e){}
})();
