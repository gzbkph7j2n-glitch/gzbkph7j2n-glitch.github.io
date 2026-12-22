/* 小屋 · COTTAGE（第三页 08）—— 情侣小屋应用外壳。
   每个角色一间复式小木屋（3D，assets/cottage/cottage3d.js，打开应用时才加载）；
   切换角色 = 换一间屋（毯子/抱枕颜色、信箱名牌、昼夜、蛋糕插牌、照片、便签、信各自记住）；拖动转、双指缩放、点物件飞过去；灯绳切换昼夜。
   第二期：7 个站点都能玩（assets/cottage/stations.js + stations.css，第一次打开站点时才加载）：
     01 蛋糕桌（在一起第 N 天、纪念日/生日点蜡烛、麦克风吹灭、许愿）  02 拍立得（相机/相册、出片显影、贴纸、挂到绳上）
     03 小卡（撕卡套、翻面，背面是 TA 写的话，一次生成 5 张）  04 扭蛋机（转旋钮、开扭蛋、刮恋爱券、券包、用券 → 聊天卡片）
     05 回忆胶卷（拉出胶片，记忆层/章节/事实/照片按日期）  06 便签墙（贴便签，TA 的回音搭在下一次聊天请求里）  07 信箱（封蜡、开信、展信）
   数据：appData.partitionsData.cottage[charId] = {night,t,start,dates[],wishes[],photos[],cards{},coupons[],gacha{},notes[],letters[],...}
   聊天联动（本文件开机就注册，不必打开小屋）：window.scConvoExt.cotcoupon（用券卡片）、cotnote（便签回音：[便签:…]）。 */
(function(){
'use strict';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return window.__cotMock||(window.__cotMock={partitionsData:{archiveProfiles:[]}})}};
const PD=()=>AD().partitionsData||(AD().partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const chars=()=>PD().archiveProfiles||[];
const charOf=id=>chars().find(c=>c&&c.id===id)||null;
const activeId=()=>PD().activeCharId||(chars()[0]||{}).id||'';
const hashStr=t=>{let h=2166136261;for(const c of String(t||''))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const store=()=>{const pd=PD();if(!pd.cottage||typeof pd.cottage!=='object')pd.cottage={};return pd.cottage};
const cst=id=>{const st=store();if(!st[id]||typeof st[id]!=='object')st[id]={};return st[id]};
const siteNight=()=>{const v=VP();return !!(v&&v.classList.contains('night-mode'))};
const stateOf=id=>{const s=id&&store()[id];return {night:s&&typeof s.night==='boolean'?s.night:siteNight()}};
const setState=(id,patch)=>{if(!id)return;const st=store();st[id]=Object.assign({},st[id]||{},patch,{t:Date.now()});save()};
const V='c3';
const SVG={bk:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',pv:'<svg viewBox="0 0 12 12"><path d="M8 2L4 6l4 4"/></svg>',nx:'<svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg>'};
const NO=['01','02','03','04','05','06','07'];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};

/* ================= 共享：名字、记忆、日子、AI ================= */
function shellProfile(){try{const d=window.scShell&&scShell.data&&scShell.data();if(d&&d.profile)return d.profile}catch(e){}return null}
function myName(){const p=shellProfile();return (p&&p.name)||(AD().account||{}).name||'我'}
function nameOf(id){const c=charOf(id);if(!c)return '对方';try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return n}}catch(e){}return c.name||'对方'}
async function mediaSrc(x){if(!x)return '';if(typeof x==='object')return x.u||x.src||'';const s=String(x);if(s.startsWith('idb:')){try{const M=window.scConvo&&scConvo._media;if(M)return (await M.get(s.slice(4)))||''}catch(e){}return ''}return s}
async function mediaPut(dataUrl){try{const M=window.scConvo&&scConvo._media;if(M)return await M.put(dataUrl)}catch(e){}return dataUrl}
const msgT=m=>{if(!m)return 0;if(m.t)return +m.t;const v=Date.parse(m.time||String(m.ts||'').replace(' ','T'));return isNaN(v)?0:v};
function msgsOf(id){try{if(window.scConvo&&scConvo.messages)return scConvo.messages(id)||[]}catch(e){}return (PD().chatHistory||[]).filter(m=>m.charId===id)}
function convoOf(id){try{if(window.scConvo&&scConvo.settings)return scConvo.settings(id)}catch(e){}return (PD().chatConvo||{})[id]||{}}
function firstChatT(id){let t=0;for(const m of msgsOf(id)){const v=msgT(m);if(v&&(!t||v<t))t=v}return t}
/* 记忆：记忆层 / 章节 / 事实 / 线下摘要 / 角色卡回忆 / 聊天照片 / 小屋照片，统一成 {t,date,kind,text,img} */
function memOf(id){const out=[];const c=charOf(id)||{};
 const cv=convoOf(id),mem=(cv&&cv.mem)||{};
 (mem.list||[]).forEach(x=>{if(x&&x.text&&!x.merged)out.push({t:x.t||0,kind:'记忆',text:x.text})});
 (mem.chapters||[]).forEach(x=>{if(x&&x.text)out.push({t:x.t||x.to||0,kind:'章节',text:x.text})});
 ((PD().memFacts||{})[id]||[]).forEach(f=>{if(f&&f.text){const d=parseDate(f.date);out.push({t:d||f.t||0,kind:f.kind||'事实',text:f.text,date:f.date||'',fact:f})}});
 try{((AD().offline||{}).sessions||[]).forEach(s=>{if(s&&s.charId===id&&s.sum){const v=Date.parse(String(s.start||'').replace(' ','T'));out.push({t:isNaN(v)?0:v,kind:'见面',text:s.sum})}})}catch(e){}
 (c.memories||[]).forEach(m=>{if(m)out.push({t:0,kind:'回忆',text:String(m)})});
 return out}
function chatPhotos(id){const L=[];msgsOf(id).forEach(m=>{if(m&&m.type==='image'&&Array.isArray(m.images))m.images.forEach(x=>{const src=x&&typeof x==='object'?(x.u||x.src||''):String(x||'');if(src&&!/^data:image\/svg/.test(src))L.push({t:msgT(m),src,desc:x&&x.d||''})})});return L.slice(-12)}
function parseDate(s){if(!s)return 0;s=String(s);let m=s.match(/(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})/);if(m)return new Date(+m[1],+m[2]-1,+m[3]).getTime();return 0}
function parseMD(s){if(!s)return '';s=String(s);let m=s.match(/(?:\d{4}[-/.年])?\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})/);if(!m)return '';const mo=+m[1],d=+m[2];if(mo<1||mo>12||d<1||d>31)return '';return pad(mo)+'-'+pad(d)}
function startOf(id){const s=cst(id);if(s.start){const v=parseDate(s.start);if(v)return v}const t=firstChatT(id);return t?dayStart(t):dayStart(Date.now())}
function daysTogether(id){return Math.max(1,Math.floor((dayStart(Date.now())-dayStart(startOf(id)))/864e5)+1)}
/* 纪念日：自己设的 + 记忆事实里的生日/纪念日 + 在一起那天 + 每满 100 天 */
function specialDays(id){const L=[],s=cst(id),seen=new Set(),push=(name,md,src)=>{if(!md||seen.has(md+name))return;seen.add(md+name);L.push({name,md,src})};
 (s.dates||[]).forEach(d=>push(d.name||'纪念日',parseMD(d.md||d.date),'mine'));
 ((PD().memFacts||{})[id]||[]).forEach(f=>{const txt=(f.kind||'')+' '+(f.text||'');if(!/生日|纪念|在一起|周年/.test(txt))return;const md=parseMD(f.date)||parseMD(f.text);if(!md)return;
  const cn=(charOf(id)||{}).name||'';const nm=/生日/.test(txt)?(/我的?生日/.test(f.text)?'我的生日':cn&&f.text.includes(cn)?cn+'的生日':'生日'):/在一起/.test(txt)?'在一起的纪念日':(f.text.match(/([\u4e00-\u9fa5]{2,6}纪念日)/)||[,'纪念日'])[1];push(nm.slice(0,10),md,'fact')});
 const st=new Date(startOf(id));push('在一起的纪念日',pad(st.getMonth()+1)+'-'+pad(st.getDate()),'start');
 return L}
function todaySpecial(id){const t=new Date(),md=pad(t.getMonth()+1)+'-'+pad(t.getDate()),n=daysTogether(id);
 const st=new Date(startOf(id)),isStartDay=dayStart(Date.now())===dayStart(st.getTime());
 const hit=specialDays(id).filter(d=>d.md===md&&!(d.src==='start'&&isStartDay));
 if(n>1&&n%100===0)hit.push({name:`在一起第 ${n} 天`,md,src:'hundred'});return hit}
function nextSpecial(id){const now=dayStart(Date.now());let best=null;specialDays(id).forEach(d=>{const [mo,dd]=d.md.split('-').map(Number);let y=new Date().getFullYear(),t=new Date(y,mo-1,dd).getTime();if(t<now)t=new Date(y+1,mo-1,dd).getTime();const k=Math.round((t-now)/864e5);if(!best||k<best.k)best={...d,k}});
 const n=daysTogether(id),h=Math.ceil((n+1)/100)*100,kh=h-n;if(!best||kh<best.k)best={name:`第 ${h} 天`,k:kh,src:'hundred'};return best}
/* AI：用聊天设置里的 API（chat-convo 的 callAI），没填就返回空字符串，由各站点走本地兜底 */
function aiOK(){const a=AD().chatApi||{};return !!(a.apiKey&&a.baseUrl)}
function personaSys(id){const c=charOf(id)||{},me=myName(),nm=nameOf(id);const R=window.scMemRecall;
 let p=`你是${c.name||nm}${c.tag?'（'+c.tag+'）':''}。性格设定：${c.persona||''}。${c.background?'\n背景：'+c.background:''}${c.style?'\n说话风格：'+c.style:''}\n你和${me}是恋人。你们在手机里有一间共同的小木屋（情侣小屋），屋里有蛋糕桌、拍立得、小卡、扭蛋机、回忆胶卷、便签墙和信箱。`;
 const M=memOf(id).filter(x=>x.kind!=='回忆').sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,10);
 if((c.memories||[]).length)p+='\n你们共同的回忆：'+c.memories.join('；')+'。';
 if(M.length)p+='\n你们之间发生过的事（只用这里写到的细节，不要编造没发生过的事）：\n'+M.map(x=>`· ${x.t?ymd(new Date(x.t))+' ':''}${x.text}`).join('\n').slice(0,1400);
 try{if(R&&R.factsBlock)p+=R.factsBlock(id,'online')}catch(e){}
 p+=`\n今天是 ${new Date().toLocaleDateString('zh-CN')}，你们在一起第 ${daysTogether(id)} 天。用你自己的语气，简体中文。`;return p}
async function ai(id,task,opt){opt=opt||{};if(!aiOK())return '';const msgs=[{role:'system',content:personaSys(id)},{role:'user',content:task}];
 try{if(window.scConvo&&scConvo._call)return await scConvo._call(msgs,{temperature:opt.temperature??0.9})}catch(e){return ''}
 const a=AD().chatApi||{};try{const r=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages:msgs,temperature:opt.temperature??0.9})});
  if(!r.ok)return '';const d=await r.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}catch(e){return ''}}
function addChat(id,role,o){try{if(window.scConvo&&scConvo._add)return scConvo._add(id,role,o)}catch(e){console.warn('[cottage] chat',e)}
 const now=new Date(),m=Object.assign({id:Date.now()*1000+Math.floor(Math.random()*1000),charId:id,role,text:'',ts:`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`,t:now.getTime()},o||{});
 (PD().chatHistory||(PD().chatHistory=[])).push(m);save();try{window.dispatchEvent(new CustomEvent('sc-convo-change',{detail:{charId:id}}))}catch(e){}return m}
function openChat(id){try{close()}catch(e){}setTimeout(()=>{try{window.scConvo&&scConvo.open(id)}catch(e){}},420)}
const COT=window.__cotCore={addChat,openChat,V,cst,save,charOf,nameOf,myName,msgsOf,memOf,chatPhotos,mediaSrc,mediaPut,parseMD,parseDate,startOf,daysTogether,specialDays,todaySpecial,nextSpecial,aiOK,ai,personaSys,RM,E,ymd,dayStart,pad};

/* ================= 聊天联动（开机注册） ================= */
const X=window.scConvoExt||(window.scConvoExt={});
X.cotcoupon={
 preview:m=>`[恋爱券] ${(m.coupon||{}).name||''}`,
 describe:m=>{const c=m.coupon||{};return m.role==='user'?`[用户递给你一张恋爱券「${c.name}」：${c.desc||''}。这是你们小屋扭蛋机里扭到的券，用了就要兑现——请按券上写的去做，回应要真诚有温度]`:`[你送出恋爱券「${c.name}」]`},
 body:(m,me)=>{const c=m.coupon||{};return `<div class="scv-card cotcp" data-scx><div class="cp-l"><small>LOVE COUPON · No.${E(c.no||'')}</small><b>${E(c.name||'恋爱券')}</b><span>${E(c.desc||'')}</span></div><div class="cp-r"><i></i><em>${me?'已使用':'收到'}</em></div></div>`},
 tap:()=>{}};
const unreplied=id=>(cst(id).notes||[]).filter(n=>n&&!n.reply);
X.cotnote={
 prompt:(id,mode)=>{if(mode==='sms')return '';const L=unreplied(id);if(!L.length)return '';const n=L[0];
  return `\n\n用户在你们小屋的便签墙上贴了一张便签：「${String(n.text||'').slice(0,80)}」。请在这次回复的最后单独一行写 [便签:你回在便签上的话]（30 字以内，手写便签的口吻，可以和聊天内容无关）。`},
 parse:l=>{const mt=l.match(/^[\[【]\s*便签\s*[:：]\s*(.{1,80}?)\s*[\]】]$/);return mt?{ctl:{ext:'cotnote',text:mt[1].trim()}}:null},
 control:(id,c)=>{const L=unreplied(id);if(!L.length||!c.text)return;L[0].reply=c.text.slice(0,60);L[0].replyT=Date.now();cst(id).noteNew=(cst(id).noteNew||0)+1;save();
  try{if(root&&curId()===id)sync3D()}catch(e){}}};

/* ================= 外壳 ================= */
let root=null,S=null;
window.scOpenCottage=function(){
 const vp=VP();if(!vp)return;if(root){try{S.api&&S.api.dispose()}catch(e){}root.remove()}
 root=document.createElement('div');root.className='xcot';vp.appendChild(root);
 const ids=chars().map(c=>c.id);
 S={ids,idx:Math.max(0,ids.indexOf(activeId())),api:null,tags:{},dead:false,panel:null};
 root.innerHTML=`<div class="xcot-stage"></div>
  <div class="xcot-tags"><svg class="ln" aria-hidden="true"></svg></div>
  <div class="xcot-top"><button class="rb bk" aria-label="返回">${SVG.bk}</button><div class="xcot-chips"><span>STRATUM CLAUSUM</span><span class="ch2">COTTAGE // 08</span></div></div>
  <div class="xcot-hd"><b>小屋</b><i>Cottage</i><small class="mn dn"></small></div>
  <div class="xcot-load"><small class="mn">LOADING</small><b class="mn">0%</b><i><s></s></i></div>
  <div class="xcot-card" aria-live="polite"></div>
  <div class="xcot-ft"><div class="sel"><button class="pv" aria-label="上一个">${SVG.pv}</button><div class="nm"></div><button class="nx" aria-label="下一个">${SVG.nx}</button></div><div class="dots"></div><small class="mn hint">拖动转一转 · 轻点物件 · 拉灯绳换昼夜</small></div>`;
 const $=s=>root.querySelector(s);
 $('.bk').onclick=()=>{if(S.panel)closePanel();else if(S.api&&S.api.focused())S.api.overview();else close()};
 $('.pv').onclick=()=>switchChar(-1);$('.nx').onclick=()=>switchChar(1);
 {const sel=$('.xcot-ft');let sx=null;sel.addEventListener('pointerdown',e=>{sx=e.clientX});sel.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40)switchChar(d<0?1:-1)});sel.addEventListener('pointercancel',()=>{sx=null})}
 renderFoot();applyNightClass(stateOf(curId()).night);
 requestAnimationFrame(()=>root&&root.classList.add('on'));
 boot();
};
function curId(){return S?S.ids[S.idx]||'':''}
function curChar(){return charOf(curId())}
function applyNightClass(n){if(root)root.classList.toggle('nt',!!n);const d=root&&root.querySelector('.xcot-hd .dn');if(d)d.textContent=n?'NIGHT · 灯亮着':'DAY · 天光'}
function renderFoot(){const c=curChar(),n=S.ids.length,f=root.querySelector('.xcot-ft');
 f.querySelector('.nm').textContent=c?nameOf(c.id)+' 的小屋':'还没有角色';
 f.querySelector('.pv').disabled=n<2;f.querySelector('.nx').disabled=n<2;
 f.querySelector('.dots').innerHTML=n>1?S.ids.slice(0,12).map((_,i)=>`<i class="${i===S.idx?'on':''}"></i>`).join(''):''}
function switchChar(d){const n=S.ids.length;if(n<2||!S.api)return;if(S.panel)closePanel(true);S.idx=(S.idx+d+n)%n;const st=root.querySelector('.xcot-stage');
 st.classList.add('sw');
 setTimeout(()=>{if(!root)return;const c=curChar(),s=stateOf(curId());renderFoot();closeCard();
  S.api.setChar({seed:hashStr(curId()||'cottage'),name:c?nameOf(c.id):'',night:s.night});applyNightClass(s.night);sync3D();
  setTimeout(()=>root&&st.classList.remove('sw'),60)},RM()?0:220)}
/* 屋里跟着数据变的部分：插牌、蜡烛、便签、信箱小旗、照片 */
let photoKey='';
let fontOK=false;
async function sync3D(fresh){if(!S||!S.api)return;
 if(!fontOK&&document.fonts&&document.fonts.load){fontOK=true;document.fonts.load('20px CotHand').then(()=>{if(S&&S.api)sync3D()}).catch(()=>{})}const id=curId(),s=cst(id),api=S.api;
 api.setTopper(`第${daysTogether(id)}天`);
 const sp=todaySpecial(id),today=ymd(new Date());api.setCandles(!!(s.lit===today||(sp.length&&s.blown!==today)));
 api.setNotes((s.notes||[]).slice(-7).map(n=>({text:n.text,reply:n.reply})));
 const L=s.letters||[];api.setMail(!!(L.length&&!L[L.length-1].read));
 const ph=(s.photos||[]).slice(-7),key=id+':'+ph.map(p=>p.id).join(',');if(key!==photoKey||fresh){photoKey=key;const urls=await Promise.all(ph.map(p=>mediaSrc(p.src)));if(S&&S.api===api&&curId()===id)api.setPhotos(urls,{fresh})}}
async function boot(){
 const host=root.querySelector('.xcot-stage'),ld=root.querySelector('.xcot-load'),my=root;
 let mod;photoKey='';
 try{mod=await import(new URL('assets/cottage/cottage3d.js?v='+V,document.baseURI).href)}catch(e){console.warn('cottage load',e);ld.querySelector('small').textContent='加载失败 · 轻点返回再试';return}
 if(root!==my)return;
 const c=curChar(),s=stateOf(curId());
 try{
  S.api=await mod.mount(host,{base:new URL('assets/cottage/',document.baseURI).href,night:s.night,seed:hashStr(curId()||'cottage'),name:c?nameOf(c.id):'',reduced:RM(),
   onProgress:p=>{if(root!==my)return;ld.querySelector('b').textContent=Math.round(p*100)+'%';ld.querySelector('s').style.transform=`scaleX(${p})`},
   onFocus:(st,again)=>{if(root!==my)return;if(!st){closeCard();return}if(again&&!S.panel){openPanel(st.id==='photos'?'cam':st.id);return}openCard(st)},
   onToggle:n=>{if(root!==my)return;applyNightClass(n);setState(curId(),{night:n});toast(n?'灯亮了':'拉开了窗帘')},
   onFrame:()=>placeTags()});
 }catch(e){console.warn('cottage mount',e);ld.querySelector('small').textContent='这台设备暂时打不开 3D 小屋';return}
 if(root!==my){S&&S.api&&S.api.dispose();return}
 sync3D();buildTags();ld.classList.add('done');root.classList.add('ready');
}
/* ---------- 站点标签：两侧对齐的引线标注（不再挤在房子中间），镜头拉近或飞到站点时收起 ---------- */
function buildTags(){const box=root.querySelector('.xcot-tags');
 const list=S.api.stations.map((s,i)=>({id:s.id,no:NO[i],name:s.name})).concat([{id:'cord',no:'',name:'灯绳'}]);
 box.insertAdjacentHTML('beforeend',list.map(t=>`<button class="tg${t.id==='cord'?' cord':''}" data-id="${t.id}">${t.no?`<em>${t.no}</em>`:''}<span>${E(t.name)}</span></button><i class="an" data-a="${t.id}"></i>`).join(''));
 box.querySelectorAll('.tg').forEach(b=>{const id=b.dataset.id;S.tags[id]={el:b,an:box.querySelector(`.an[data-a="${id}"]`),last:'',w:0};b.onclick=e=>{e.stopPropagation();if(id==='cord')S.api.pull();else S.api.focus(id)}});
 placeTags()}
function placeTags(){if(!root||!S||!S.api)return;const foc=S.api.focused(),W=root.offsetWidth,H=root.offsetHeight,top=150,bot=H-138,M=14,GAP=27;
 const hide=!!foc||S.panel||S.api.zoomK()<0.82;const svg=root.querySelector('.xcot-tags .ln');
 root.classList.toggle('tags-off',hide);if(hide){return}
 const items=Object.keys(S.tags).map(id=>{const p=S.api.project(id),t=S.tags[id];if(!t.w)t.w=t.el.offsetWidth||72;return {id,t,p}}).filter(o=>o.p&&o.p.vis&&o.p.y>top-40&&o.p.y<bot+40);
 const sides=[[],[]];items.forEach(o=>sides[o.p.x<W/2?0:1].push(o));
 let path='';const shown=new Set();
 sides.forEach((L,side)=>{L.sort((a,b)=>a.p.y-b.p.y);let y=top;L.forEach(o=>{o.y=Math.max(y,Math.min(bot,o.p.y));y=o.y+GAP});
  for(let i=L.length-1,lim=bot;i>=0;i--){L[i].y=Math.min(L[i].y,lim);lim=L[i].y-GAP}
  L.forEach(o=>{if(o.y<top-6)return;const x=side?W-M-o.t.w:M,ex=side?x-4:x+o.t.w+4,kx=side?ex-10:ex+10;
   const tf=`translate(${x.toFixed(1)}px,${o.y.toFixed(1)}px)`;if(tf!==o.t.last){o.t.el.style.transform=tf;o.t.last=tf}
   o.t.an.style.transform=`translate(${o.p.x.toFixed(1)}px,${o.p.y.toFixed(1)}px)`;
   path+=`M${o.p.x.toFixed(1)} ${o.p.y.toFixed(1)}L${kx.toFixed(1)} ${o.y.toFixed(1)}L${ex.toFixed(1)} ${o.y.toFixed(1)}`;shown.add(o.id)})});
 svg.innerHTML=`<path d="${path}"/>`;
 for(const id in S.tags){const t=S.tags[id],v=shown.has(id);if(t.vis!==v){t.el.classList.toggle('on',v);t.an.classList.toggle('on',v);t.vis=v}}}
/* ---------- 站点卡片（飞到站点后） ---------- */
function summary(id){const cid=curId(),s=cst(cid),nm=nameOf(cid);
 switch(id){
  case 'cake':{const n=daysTogether(cid),sp=todaySpecial(cid),nx=nextSpecial(cid),bl=s.blown===ymd(new Date());return [`DAY ${n}`,sp.length?`今天是${sp.map(x=>x.name).join('、')}，${bl?'愿望已经许过了。':'蜡烛已经点好了。'}`:`在一起第 ${n} 天。${nx?`离${nx.name}还有 ${nx.k} 天。`:''}`]}
  case 'cam':case 'photos':{const n=(s.photos||[]).length;return [`${n} PHOTOS`,n?`麻绳上挂着 ${n} 张拍立得。再拍一张？`:'还没有照片。拍第一张，挂到阁楼梁下的麻绳上。']}
  case 'card':{const c=s.cards||{},left=(c.batch||[]).length-(c.i||0),got=(c.got||[]).length;return [`${got} CARDS`,`卡册里有 ${got} 张。${left>0?`还有 ${left} 张没拆。`:`拆一包新的，背面是${nm}写给你的话。`}`]}
  case 'gacha':{const g=s.gacha||{},today=ymd(new Date()),left=Math.max(0,3-(g.day===today?g.n||0:0)),w=(s.coupons||[]).filter(c=>!c.used).length;return [`${left}/3 TODAY`,`今天还能扭 ${left} 次。券包里有 ${w} 张没用的恋爱券。`]}
  case 'film':{const n=memOf(cid).length+(s.photos||[]).length;return [`${n} FRAMES`,n?`${n} 格回忆，拉开胶卷从第一天看起。`:'胶卷还是空的，聊得越多，格子越多。']}
  case 'notes':{const L=s.notes||[],r=L.filter(x=>x.reply).length,nw=s.noteNew||0;return [nw?`${nw} NEW`:`${L.length} NOTES`,nw?`${nm}回了你的便签。`:L.length?`墙上 ${L.length} 张便签，${r} 张有回音。`:`贴一张便签，${nm}下次会回你。`]}
  case 'mail':{const L=s.letters||[],u=L.length&&!L[L.length-1].read;return [u?'1 NEW':`${L.length} LETTERS`,u?`信箱里有一封${nm}的新信，小旗竖起来了。`:L.length?`收到过 ${L.length} 封信。想再收一封吗？`:`让${nm}给你写一封信。`]}}
 return ['','']}
function openCard(st){const card=root.querySelector('.xcot-card'),i=S.api.stations.findIndex(s=>s.id===st.id),[tag,line]=summary(st.id);
 card.innerHTML=`<div class="hd"><small class="mn">${i>-1?`STATION ${NO[i]} / 07`:'PHOTO STRING'}</small><small class="mn soon">${E(tag)}</small></div><b>${E(st.name)}</b><small class="mn en">${E(st.en)}</small>
  <p>${E(line)}</p>
  <div class="bt"><button class="ov" aria-label="全景">全景</button><button class="nx" aria-label="下一站">下一站 <span>→</span></button><button class="go">打开</button></div>`;
 card.querySelector('.ov').onclick=()=>S.api.overview();card.querySelector('.nx').onclick=()=>{if(st.id==='photos')S.api.focus('film');else S.api.next(1)};
 card.querySelector('.go').onclick=()=>openPanel(st.id==='photos'?'cam':st.id);
 root.classList.add('focus');card.classList.add('on')}
function closeCard(){if(!root)return;root.classList.remove('focus');root.querySelector('.xcot-card').classList.remove('on')}
/* ---------- 站点面板（stations.js 懒加载） ---------- */
let stLoad=null;
function loadStations(){if(window.__cotST)return Promise.resolve(window.__cotST);if(stLoad)return stLoad;
 stLoad=new Promise((res,rej)=>{const base=new URL('assets/cottage/',document.baseURI).href;
  if(!document.querySelector('link[data-cotst]')){const l=document.createElement('link');l.rel='stylesheet';l.href=base+'stations.css?v='+V;l.dataset.cotst='1';document.head.appendChild(l)}
  const s=document.createElement('script');s.src=base+'stations.js?v='+V;s.onload=()=>window.__cotST?res(window.__cotST):rej(new Error('stations'));s.onerror=()=>{stLoad=null;rej(new Error('stations load'))};document.head.appendChild(s)});return stLoad}
async function openPanel(id){if(!root||S.panel)return;const my=root;S.panel={id,loading:true};root.classList.add('panel');placeTags();try{S.api.pause()}catch(e){}
 let M;try{M=await loadStations()}catch(e){console.warn('cottage stations',e);toast('加载失败');S.panel=null;root.classList.remove('panel');try{S.api.resume()}catch(_){}return}
 if(root!==my||!S.panel)return;
 S.panel=M.open(id,{root,id:curId(),api:S.api,core:COT,toast,sync3D,close:closePanel,night:()=>root.classList.contains('nt')})||{id}}
function closePanel(silent){if(!S||!S.panel)return;const p=S.panel;S.panel=null;try{window.__cotST&&window.__cotST.close(silent)}catch(e){console.warn(e)}root&&root.classList.remove('panel');try{S.api&&S.api.resume()}catch(e){}
 if(!silent&&root&&S.api){const f=S.api.focused();if(f){const st=S.api.stations.find(s=>s.id===f);if(st)openCard(st)}}}
function toast(t){if(!root)return;root.querySelectorAll('.xcot-toast').forEach(e=>e.remove());const e=document.createElement('div');e.className='xcot-toast';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1700)}
function close(){if(!root)return;const r=root,s=S;if(s.panel){try{window.__cotST&&window.__cotST.close(true)}catch(e){}s.panel=null}root=null;r.classList.remove('on');try{s.api&&s.api.pause()}catch(e){}
 setTimeout(()=>{try{s.api&&s.api.dispose()}catch(e){}r.remove();window.scDeskRecheck&&window.scDeskRecheck()},380)}
window.__xcot={get S(){return S},get root(){return root},close,openPanel,closePanel,sync3D};
})();
