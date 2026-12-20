/* 世界书 v2 · 文件夹式（一本世界书＝一个文件夹）
   数据：PD().worldbooks = [{id,name,scope:'global'|'char',charId,enabled,ts}]
         PD().worldbookEntries 仍是扁平词条数组（老代码照常可读），每条多了 book / trigger('常驻'|'关键词') / cat 字段
   旧词条自动归入「未分类」本：有关键词的保持「关键词」触发，没有的设为「常驻」。
   聊天读取统一走 window.wbkActive(charId, text, {ids}) */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),titleEl=document.getElementById('modTitle'),slot=document.getElementById('modActionSlot'),back=document.getElementById('modBackBtn');
if(!appEl||!box)return;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){}};
const confirmDo=(t,m,fn)=>{try{openConfirmModal(t,m,fn)}catch(e){if(window.confirm(m))fn()}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const DEF_ID='wbk_default';
/* 规则型分类（没有原文分节时用）。导入的规则文档默认按原文的顶层分节分组 */
const RCATS=['总则·定位','排版·断句','称呼','解码·容错','逻辑·记忆','交互协议','情绪·人设','禁止·红线','语料·示例','其他'];
const OLD_CATS=['人物','地点','势力组织','物品','设定规则','事件历史'];
const RK={
  '总则·定位':['总则','定位','核心','公理','底层','铁律','原则','最高优先','引擎','system','directive','priority','override','bootloader','core','essence','positioning','engine'],
  '排版·断句':['排版','断句','换行','气泡','标点','句号','感叹号','字数','短句','连发','回车','typography','format','bubble','line break','punctuation','cadence','burst','texting'],
  '称呼':['称呼','自称','人称','宝宝','老婆','老公','address','vocative','nickname'],
  '解码·容错':['解码','容错','缩写','错字','引用','手滑','乱码','decod','error','toleran','quote','typo','abbrev'],
  '逻辑·记忆':['逻辑','因果','记忆','上下文','锚定','连贯','注意力','logic','memory','context','coheren','causal','anchor'],
  '交互协议':['protocol','协议','交互','接梗','话题','回应','互动','钩子','破冰','interactive','reply','respond'],
  '情绪·人设':['情绪','人设','性格','撒娇','卖萌','深度','崩溃','熔断','共情','脏话','荤话','persona','emotion','mood','affection','cute','calibration','deep talk','profanity'],
  '禁止·红线':['禁止','严禁','红线','违禁','禁用','不得','taboo','ban','forbid','firewall','prohibit'],
  '语料·示例':['示例','例子','语料','例句','范例','语录','台词','capsule','example','sample']};
function autoCat(e){const t=String(e.title||'').toLowerCase(),k=String(e.keywords||'').toLowerCase(),c=String(e.content||'').toLowerCase().slice(0,500);let best='其他',bs=0;
  for(const cat of RCATS.slice(0,-1)){let s=0;for(const w of RK[cat]){if(t.includes(w))s+=4;if(k.includes(w))s+=2;if(c.includes(w))s+=(cat==='禁止·红线'?.5:1)}if(s>bs){bs=s;best=cat}}
  return bs>=1?best:'其他'}
const isDoc=e=>e&&e.fmt==='doc';
const kws=e=>String(e&&e.keywords||'').split(/[,，、;；\n]/).map(k=>k.trim()).filter(Boolean);
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const charName=id=>{const c=chars().find(x=>x.id===id);return c?short(c.name):'未知角色'};

/* ---------- 数据迁移（不丢旧数据） ---------- */
function ensure(){const pd=PD();let ch=false;
  if(!Array.isArray(pd.worldbookEntries)){pd.worldbookEntries=[];ch=true}
  if(!Array.isArray(pd.worldbooks)){pd.worldbooks=[];ch=true}
  const B=pd.worldbooks;/* 旧版自带的两条示例：原样未改才移除；「未分类」因此变空就一并去掉 */
  {const SP={wb_1:['灰白都市设定','常年微雾的近未来寂静街区，路灯泛着低饱和银白微光。'],wb_2:['时轮与星象','古老传说中太阳曾被困于希腊星象时轮之内，唯有一滴泪落入静水方可重启昼夜。']};
   const E0=pd.worldbookEntries;let rm=0;for(let i=E0.length-1;i>=0;i--){const e=E0[i];if(e&&SP[e.id]&&e.title===SP[e.id][0]&&e.content===SP[e.id][1]){E0.splice(i,1);rm++}}
   if(rm){ch=true;const bi=B.findIndex(b=>b&&b.id===DEF_ID);if(bi>=0&&!E0.some(e=>e&&e.book===DEF_ID))B.splice(bi,1)}}
  const ids=new Set(B.map(b=>b&&b.id));
  pd.worldbookEntries.forEach(e=>{if(!e||typeof e!=='object')return;
    if(!e.id){e.id=uid('wb_');ch=true}
    if(typeof e.keywords!=='string'){e.keywords=Array.isArray(e.keywords)?e.keywords.join(','):String(e.keywords||'');ch=true}
    if(!e.book||!ids.has(e.book)){if(!ids.has(DEF_ID)){B.push({id:DEF_ID,name:'未分类',scope:'global',charId:'',enabled:true,ts:Date.now()});ids.add(DEF_ID)}e.book=DEF_ID;ch=true}
    if(e.trigger!=='常驻'&&e.trigger!=='关键词'){e.trigger=kws(e).length?'关键词':'常驻';ch=true}
    if(typeof e.cat!=='string'||!e.cat.trim()||(e.catAuto&&OLD_CATS.includes(e.cat))){e.cat=autoCat(e);e.catAuto=true;ch=true}});
  const mx={};pd.worldbookEntries.forEach(e=>{if(e&&typeof e.ord==='number')mx[e.book]=Math.max(mx[e.book]||0,e.ord)});
  pd.worldbookEntries.forEach(e=>{if(e&&typeof e.ord!=='number'){mx[e.book]=(mx[e.book]||0)+1;e.ord=mx[e.book];ch=true}});
  B.forEach(b=>{if(!b)return;if(b.scope!=='char'&&b.scope!=='global'){b.scope='global';ch=true}if(b.enabled==null){b.enabled=true;ch=true}if(!b.name){b.name='未命名';ch=true}});
  if(ch)save()}
const books=()=>PD().worldbooks.filter(Boolean);
const book=id=>books().find(b=>b.id===id);
const entriesOf=id=>PD().worldbookEntries.filter(e=>e&&e.book===id).sort((a,b)=>(a.ord||0)-(b.ord||0));
/* 发送顺序：设了「发送顺序」就按它；否则全局在前、单角色在后，同类按书架顺序 */
const sendKey=(b,i)=>typeof b.pri==='number'?b.pri:(b.scope==='char'?2000:1000)+i;
const sendBooks=()=>books().map((b,i)=>[b,sendKey(b,i)]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
const renum=id=>entriesOf(id).forEach((e,i)=>e.ord=i+1);
const nextOrd=id=>entriesOf(id).reduce((m,e)=>Math.max(m,e.ord||0),0)+1;
function groupOrder(bk,L){const seen=[];L.forEach(e=>{if(!seen.includes(e.cat))seen.push(e.cat)});
  if((bk.heads&&Object.keys(bk.heads).length)||L.some(isDoc))return seen;
  return [...RCATS.filter(c=>seen.includes(c)),...seen.filter(c=>!RCATS.includes(c))]}
/* 一本书组装成发给 AI 的文本：按词条顺序，保留原文分节标题 */
function bookText(bk,pass){const H=bk.heads||{},out=[],done=new Set();
  entriesOf(bk.id).forEach(e=>{if(!pass(e))return;if(H[e.cat]&&!done.has(e.cat)){done.add(e.cat);out.push(H[e.cat])}
    const c=String(e.content||'').trim();out.push(isDoc(e)?c:`[${e.title||'未命名词条'}] ${c}`)});
  return out.length?`《${bk.name}》\n`+out.join('\n\n'):''}
const estTok=t=>{const cjk=(t.match(/[\u3000-\u9fff\uff00-\uffef]/g)||[]).length;return Math.round(cjk*1.05+(t.length-cjk)/3.8)};
const scopeLabel=b=>b.scope==='char'&&b.charId?charName(b.charId):'全局';

/* ---------- 聊天读取 ---------- */
const hit=(e,low,ids)=>e&&e.enabled!==false&&(ids?ids.includes(e.id):(e.trigger==='常驻'||kws(e).some(k=>low.includes(k.toLowerCase()))));
const bookOn=(b,charId)=>b.enabled!==false&&!(b.scope==='char'&&b.charId&&b.charId!==charId);
window.wbkActive=function(charId,text,opt){ensure();const low=String(text||'').toLowerCase(),ids=opt&&Array.isArray(opt.ids)?opt.ids:null;
  return sendBooks().filter(b=>bookOn(b,charId)).flatMap(b=>entriesOf(b.id).filter(e=>hit(e,low,ids)))};
/* 聊天用：按书的发送顺序 → 词条顺序拼好全文（含分节标题） */
window.wbkAssemble=function(charId,text,opt){ensure();const low=String(text||'').toLowerCase(),ids=opt&&Array.isArray(opt.ids)?opt.ids:null;
  return sendBooks().filter(b=>bookOn(b,charId)).map(b=>bookText(b,e=>hit(e,low,ids))).filter(Boolean).join('\n\n')};
window.wbkEnsure=ensure;

/* ---------- 图标 ---------- */
const IC={search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  dots:'<circle cx="6" cy="12" r="1.3" class="f"/><circle cx="12" cy="12" r="1.3" class="f"/><circle cx="18" cy="12" r="1.3" class="f"/>',
  check:'<path d="M6 12.5l4 4L18 8"/>',chev:'<path d="M8 10l4 4 4-4"/>',xc:'<circle cx="12" cy="12" r="9" class="f"/><path d="M9 9l6 6M15 9l-6 6" class="w"/>',
  imp:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>',fold:'<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M12 11v5M9.5 13.5h5"/>',
  globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',
  up:'<path d="M12 18.5V6M6.5 11.5L12 6l5.5 5.5"/>',down:'<path d="M12 5.5V18M6.5 12.5L12 18l5.5-5.5"/>',doc:'<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/>',right:'<path d="M10 7l5 5-5 5"/>'};
const ic=(k,c='wbk-i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

/* ---------- 视图状态 ---------- */
const ST={v:'home',q:'',b:null,bq:'',sel:null,col:{}};
let SHEET=null;
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function clearMine(){if(String(appEl.dataset.axrv||'').startsWith('wbk-'))delete appEl.dataset.axrv;closeSheet(true)}
window.openModuleApp=function(id){if(id==='worldbook'){ST.v='home';ST.sel=null;ST.bq='';ST.q=''}else clearMine();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='worldbook'){try{return render()}catch(e){console.error('[wbk]',e)}}else clearMine();return prevRender.apply(this,arguments)};
function render(){ensure();if(ST.v==='book'&&book(ST.b))return bookView();ST.v='home';return homeView()}
const rr=()=>{if(cur()==='worldbook')render()};
back&&back.addEventListener('click',e=>{if(cur()!=='worldbook')return;
  if(SHEET){e.stopImmediatePropagation();e.preventDefault();closeSheet();return}
  if(ST.v==='book'){e.stopImmediatePropagation();e.preventDefault();if(ST.sel){ST.sel=null;rr();return}ST.v='home';ST.bq='';rr()}},true);
function page(view,title,html,after){titleEl.textContent=title;slot.innerHTML='';appEl.dataset.axrv='wbk-'+view;
  box.innerHTML=`<div class="mod-body wbk-body" data-view="${view}">${html}</div>${after||''}`;return box.querySelector('.mod-body')}
function nb(html,cls,label){slot.insertAdjacentHTML('beforeend',`<button type="button" class="wbk-nb ${cls||''}" aria-label="${E(label||'')}">${html}</button>`);return slot.lastElementChild}

/* ---------- 首页：文件夹网格 ---------- */
const glyph=n=>{const s=String(n||'').trim();return s?[...s][0]:'·'};
function folder(bk,hits){const L=entriesOf(bk.id),n=L.length,on=L.filter(e=>e.enabled!==false).length,pp=Math.max(1,Math.min(3,n));
  return `<button type="button" class="wbk-fd ${bk.enabled===false?'off':''}" data-b="${E(bk.id)}">
    <span class="wbk-art" aria-hidden="true"><i class="bk"></i>${pp>2?'<i class="pp p3"></i>':''}${pp>1?'<i class="pp p2"></i>':''}<i class="pp p1"></i>
      <i class="fr"><svg class="rim" viewBox="0 0 150 88" aria-hidden="true"><path d="M14 0H70C78 0 82 3 86 8L92 15C96 20 99 21 106 21H137C144.5 21 150 26.5 150 34V75C150 82.5 144.5 88 137 88H13C5.5 88 0 82.5 0 75V14C0 6 6 0 14 0Z"/></svg><em>${E(glyph(bk.name))}</em><u>${n}</u><s class="${bk.scope==='char'?'ch':''}">${E(scopeLabel(bk))}</s></i></span>
    <span class="wbk-nm"><span class="h">♡</span><span class="t">${E(bk.name)}</span><span class="h">♡</span></span>
    <span class="wbk-meta">${hits!=null?`命中 ${hits} 条`:bk.enabled===false?'已停用':`${on}/${n} 启用`}</span></button>`}
const hay=e=>(String(e.title||'')+'\n'+String(e.keywords||'')+'\n'+String(e.content||'')).toLowerCase();
function homeView(){const B=books();
  const b=page('home','',`<div class="wbk-hd"><h1 class="wbk-lt">世界书</h1><p class="wbk-sub">${B.length} 本 · ${PD().worldbookEntries.length} 条词条</p></div>
    <label class="wbk-sf">${ic('search')}<input type="search" placeholder="搜索世界书、词条或关键词" value="${E(ST.q)}" enterkeyhint="search" aria-label="搜索"><button type="button" class="wbk-sfx" ${ST.q?'':'hidden'} aria-label="清除">${ic('xc')}</button></label>
    <div class="wbk-grid"></div><div class="wbk-empty" hidden></div><div class="wbk-pad"></div>`);
  nb(ic('plus'),'c','添加世界书').onclick=addMenu;
  const grid=b.querySelector('.wbk-grid'),emp=b.querySelector('.wbk-empty'),inp=b.querySelector('.wbk-sf input'),clr=b.querySelector('.wbk-sfx');
  const draw=()=>{const q=ST.q.trim().toLowerCase();let html='',n=0;
    B.forEach(bk=>{if(!q){html+=folder(bk);n++;return}
      if(String(bk.name).toLowerCase().includes(q)){html+=folder(bk);n++;return}
      const h=entriesOf(bk.id).filter(e=>hay(e).includes(q)).length;if(h){html+=folder(bk,h);n++}});
    grid.innerHTML=html;emp.hidden=!!n;
    emp.innerHTML=B.length?`没有找到「${E(ST.q.trim())}」`:`<b>还没有世界书</b><span>点右上角 ＋ 导入文件，或新建一本空白世界书</span><button type="button" class="wbk-btn" data-add>添加世界书</button>`;
    const ab=emp.querySelector('[data-add]');ab&&(ab.onclick=addMenu);
    grid.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{ST.v='book';ST.b=x.dataset.b;ST.bq=q&&!String(book(ST.b).name).toLowerCase().includes(q)?ST.q.trim():'';ST.sel=null;rr();const nbd=box.querySelector('.mod-body');if(nbd)nbd.scrollTop=0})};
  inp.oninput=()=>{ST.q=inp.value;clr.hidden=!inp.value;draw()};
  clr.onclick=e=>{e.preventDefault();ST.q='';inp.value='';clr.hidden=true;draw();inp.focus()};
  draw()}
function addMenu(){menu('添加世界书',[{t:'导入文件',sub:'可多选；JSON / TXT / MD / CSV / DOCX 等',ic:'imp',fn:()=>doImport(null)},{t:'新建空白世界书',ic:'fold',fn:()=>scopeSheet({title:'新建世界书',name:'',scope:'global',charId:'',ok:'创建',onOk:r=>{const bk={id:uid('wbk_'),name:r.name||'新的世界书',scope:r.scope,charId:r.charId,enabled:true,ts:Date.now()};PD().worldbooks.unshift(bk);save();ST.v='book';ST.b=bk.id;rr();toast('已创建')}})}])}

/* ---------- 书内：分类 + 词条 ---------- */
const preview=e=>{let c=String(e.content||'');if(isDoc(e)){const ls=c.split('\n'),f=ls[0].replace(/^#+\s*/,'').replace(MARK,'').replace(/[【】*]/g,'').trim(),t=String(e.title||'').replace(/…$/,'');
    if(t&&f.startsWith(t))c=[f.slice(t.length).replace(/^\s*[：:]\s*/,''),...ls.slice(1)].join('\n')}return c.replace(/\s+/g,' ').trim()||'（无内容）'};
function row(e,sel,no){const on=e.enabled!==false,k=e.trigger==='关键词',kw=kws(e);
  return `<div class="wbk-row ${on?'':'off'} ${sel&&sel.has(e.id)?'sel':''}" data-e="${E(e.id)}">
    ${sel?`<span class="wbk-ck" aria-hidden="true">${ic('check')}</span>`:`<button type="button" class="wbk-sw ${on?'on':''}" data-sw role="switch" aria-checked="${on}" aria-label="启用"></button>`}
    <div class="wbk-tx"><b><span class="n">${no}</span><span class="t">${E(e.title||'未命名词条')}</span><span class="wbk-tg ${k?'k':'c'}">${k?'关键词':'常驻'}</span></b>
    <p>${k?`<span class="kw">${kw.length?E(kw.slice(0,3).join(' · ')):'未设关键词'}</span>`:''}${E(preview(e))}</p></div>
    ${sel?'':`<button type="button" class="wbk-more" data-more aria-label="编辑词条">${ic('dots')}</button>`}</div>`}
const sendPos=bk=>sendBooks().indexOf(bk)+1;
const constText=bk=>bookText(bk,e=>e.enabled!==false&&e.trigger==='常驻');
function infoMeta(bk){const a=[];if(bk.author)a.push('作者 '+bk.author);if(bk.version)a.push('V'+bk.version);return a.join(' · ')}
function bookView(){const bk=book(ST.b),L=entriesOf(bk.id),sel=ST.sel,q=(ST.bq||'').trim().toLowerCase();
  const no=new Map(L.map((e,i)=>[e.id,i+1]));
  const shown=q?L.filter(e=>hay(e).includes(q)):L,on=L.filter(e=>e.enabled!==false).length,nk=L.filter(e=>e.trigger==='关键词').length;
  const groups=groupOrder(bk,L).map(c=>({c,r:shown.filter(e=>e.cat===c)})).filter(g=>g.r.length);
  const cnt=()=>`${L.length} 条 · ${L.filter(z=>z.enabled!==false).length} 条启用${nk?` · ${nk} 条关键词`:''}`;
  const info=String(bk.info||'').trim(),meta=infoMeta(bk),iopen=!!ST.col['i|'+bk.id];
  const b=page('book',sel?`已选择 ${sel.size} 项`:bk.name,`
    ${sel?'':`<div class="wbk-bh"><span class="wbk-scope ${bk.scope==='char'?'ch':''}">${ic(bk.scope==='char'?'user':'globe')}${bk.scope==='char'?'仅 '+E(charName(bk.charId))+' 生效':'全局生效'}</span>
      <button type="button" class="wbk-pri" data-pri>发送顺序 第 ${sendPos(bk)} 本</button></div>
    <div class="wbk-card wbk-bk ${bk.enabled===false?'off':''}">
      <div class="wbk-ln"><span class="wbk-lt2"><b>整本启用</b><small class="wbk-bs">${cnt()}</small></span><button type="button" class="wbk-sw ${bk.enabled!==false?'on':''}" data-master role="switch" aria-checked="${bk.enabled!==false}" aria-label="整本启用"></button></div>
      ${info||meta?`<button type="button" class="wbk-ln wbk-ib ${iopen?'op':''}" data-info><span class="wbk-lt2"><b>简介</b><small>${E(meta||info.split('\n')[0].slice(0,30))}</small></span>${ic('chev','wbk-i chev')}</button>
      <div class="wbk-ibody" ${iopen?'':'hidden'}>${E(info.replace(/\n[ \t]*(\n[ \t]*)+/g,'\n\n')||'（无）')}</div>`:''}
      <button type="button" class="wbk-ln wbk-pv" data-prev><span class="wbk-lt2"><b>预览全文</b><small>按顺序拼好、实际发给 AI 的文本</small></span>${ic('right','wbk-i chev')}</button></div>`}
    <label class="wbk-sf">${ic('search')}<input type="search" placeholder="在本书中搜索" value="${E(ST.bq)}" aria-label="在本书中搜索"><button type="button" class="wbk-sfx" ${ST.bq?'':'hidden'} aria-label="清除">${ic('xc')}</button></label>
    <div class="wbk-secs">${groups.map(g=>{const key=bk.id+'|'+g.c,cl=!!ST.col[key];return `<section class="wbk-sec ${cl?'cl':''}"><button type="button" class="wbk-sech" data-c="${E(key)}"><span>${E(g.c)}</span><i>${g.r.length}</i>${ic('chev','wbk-i chev')}</button>
      <div class="wbk-card">${g.r.map(e=>row(e,sel,no.get(e.id))).join('')}</div></section>`}).join('')}</div>
    ${groups.length?'':`<div class="wbk-empty">${q?`本书没有匹配「${E(ST.bq.trim())}」的词条`:'<b>这本世界书还是空的</b><span>点下方「新建词条」，或在右上角 ··· 里导入文件</span>'}</div>`}
    <div class="wbk-pad"></div>`,
    sel?`<div class="wbk-bar" role="toolbar"><button type="button" data-a="all">${sel.size&&sel.size===shown.length?'全不选':'全选'}</button><button type="button" data-a="c">常驻</button><button type="button" data-a="k">关键词</button><button type="button" data-a="on">开启</button><button type="button" data-a="off">关闭</button><button type="button" data-a="del" class="red">删除</button></div>`
       :`<button type="button" class="wbk-fab">${ic('plus')}新建词条</button>`);
  if(sel){nb('完成','t b','完成选择').onclick=()=>{ST.sel=null;rr()}}
  else{nb('选择','t','多选').onclick=()=>{if(!L.length)return toast('还没有词条');ST.sel=new Set();rr()};nb(ic('dots'),'c','世界书操作').onclick=()=>bookMenu(bk)}
  const inp=b.querySelector('.wbk-sf input'),clr=b.querySelector('.wbk-sfx');
  inp.oninput=()=>{ST.bq=inp.value;const pos=inp.selectionStart;rr();const ni=box.querySelector('.wbk-sf input');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch(e){}}};
  clr.onclick=e=>{e.preventDefault();ST.bq='';rr()};
  const ms=b.querySelector('[data-master]');ms&&(ms.onclick=()=>{bk.enabled=bk.enabled===false;save();ms.classList.toggle('on',bk.enabled!==false);ms.setAttribute('aria-checked',bk.enabled!==false);b.querySelector('.wbk-bk').classList.toggle('off',bk.enabled===false);toast(bk.enabled?'整本已启用':'整本已停用，聊天时不会发送')});
  const ib=b.querySelector('[data-info]');ib&&(ib.onclick=()=>{const k='i|'+bk.id;ST.col[k]=!ST.col[k];ib.classList.toggle('op',!!ST.col[k]);b.querySelector('.wbk-ibody').hidden=!ST.col[k]});
  const pv=b.querySelector('[data-prev]');pv&&(pv.onclick=()=>previewSheet(bk));
  const pr=b.querySelector('[data-pri]');pr&&(pr.onclick=()=>orderSheet());
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const k=x.dataset.c;ST.col[k]=!ST.col[k];x.parentElement.classList.toggle('cl',!!ST.col[k])});
  b.querySelectorAll('.wbk-row').forEach(r=>{const e=L.find(z=>z.id===r.dataset.e);if(!e)return;
    r.onclick=ev=>{if(sel){sel.has(e.id)?sel.delete(e.id):sel.add(e.id);const sc=b.scrollTop;rr();box.querySelector('.mod-body').scrollTop=sc;return}
      if(ev.target.closest('[data-sw]'))return;entrySheet(bk,e)};
    const sw=r.querySelector('[data-sw]');sw&&(sw.onclick=ev=>{ev.stopPropagation();e.enabled=e.enabled===false;save();sw.classList.toggle('on',e.enabled!==false);sw.setAttribute('aria-checked',e.enabled!==false);r.classList.toggle('off',e.enabled===false);const bs=b.querySelector('.wbk-bs');if(bs)bs.textContent=cnt()});
    const mo=r.querySelector('[data-more]');mo&&(mo.onclick=ev=>{ev.stopPropagation();entrySheet(bk,e)})});
  const fab=box.querySelector('.wbk-fab');fab&&(fab.onclick=()=>entrySheet(bk,null));
  box.querySelectorAll('.wbk-bar [data-a]').forEach(x=>x.onclick=()=>bulk(x.dataset.a,shown))}
function previewSheet(bk){const t=constText(bk),L=entriesOf(bk.id),n=L.filter(e=>e.enabled!==false&&e.trigger==='常驻').length,nk=L.filter(e=>e.enabled!==false&&e.trigger==='关键词').length;
  const s=sheet(`<div class="wbk-eh"><button type="button" data-x>关闭</button><b>预览全文</b><button type="button" data-ok class="b">复制</button></div><div class="wbk-eb">
    <div class="wbk-pvs"><span><b>${n}</b>条</span><span><b>${t.length.toLocaleString()}</b>字符</span><span><b>≈${estTok(t).toLocaleString()}</b>tokens</span></div>
    ${bk.enabled===false?'<p class="wbk-info">整本已停用：现在聊天时不会发送这些内容。</p>':''}
    ${nk?`<p class="wbk-info">另有 ${nk} 条关键词词条，聊天里出现关键词时才会插入到各自的位置，未计入上面。</p>`:''}
    <pre class="wbk-pre">${t?E(t):'（没有启用的常驻词条，不会发送任何内容）'}</pre></div>`,'full');
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{try{navigator.clipboard.writeText(t).then(()=>toast('已复制全文'),()=>toast('复制失败'))}catch(e){toast('复制失败')}}}
function orderSheet(){let L=sendBooks();const s=sheet(`${head('发送顺序')}<div class="wbk-eb"><p class="wbk-info">聊天时按这个顺序把世界书发给 AI，排在前面的先发送；书里的词条再按各自的顺序排列。默认全局世界书在前、单角色世界书在后。</p><div class="wbk-card wbk-ordl"></div></div>`,'tall');
  const draw=()=>{const w=s.querySelector('.wbk-ordl');w.innerHTML=L.map((b,i)=>`<div class="wbk-ln"><span class="wbk-on">${i+1}</span><span class="wbk-lt2 f"><b>${E(b.name)}</b><small>${E(scopeLabel(b))}${b.enabled===false?' · 已停用':''}</small></span><span class="wbk-ud"><button type="button" data-u="${i}" ${i?'':'disabled'} aria-label="上移">${ic('up')}</button><button type="button" data-d="${i}" ${i<L.length-1?'':'disabled'} aria-label="下移">${ic('down')}</button></span></div>`).join('');
    w.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>{const i=+x.dataset.u;[L[i-1],L[i]]=[L[i],L[i-1]];draw()});
    w.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const i=+x.dataset.d;[L[i+1],L[i]]=[L[i],L[i+1]];draw()})};draw();
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{L.forEach((b,i)=>b.pri=i+1);save();closeSheet();rr();toast('发送顺序已保存')}}
function infoSheet(bk){const s=sheet(`${head('编辑简介')}<div class="wbk-eb"><p class="wbk-info">作者、版本、更新说明等，只显示在书的顶部，不会发给 AI。</p><textarea class="wbk-ta" placeholder="简介" aria-label="简介">${E(bk.info||'')}</textarea></div>`,'full');
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{bk.info=s.querySelector('textarea').value.trim();const m=metaOf(bk.info);bk.author=m.author;bk.version=m.version;save();closeSheet();rr()}}
function bulk(a,shown){const sel=ST.sel;if(a==='all'){if(sel.size===shown.length)sel.clear();else shown.forEach(e=>sel.add(e.id));const sc=box.querySelector('.mod-body').scrollTop;rr();box.querySelector('.mod-body').scrollTop=sc;return}
  if(!sel.size)return toast('先选择词条');const pick=PD().worldbookEntries.filter(e=>e&&sel.has(e.id));const n=pick.length;
  if(a==='del')return confirmDo('删除词条',`确定删除选中的 ${n} 条词条吗？删除后不能恢复。`,()=>{PD().worldbookEntries=PD().worldbookEntries.filter(e=>!(e&&sel.has(e.id)));save();ST.sel=null;rr();toast(`已删除 ${n} 条`)});
  if(a==='c')pick.forEach(e=>e.trigger='常驻');
  if(a==='k'){pick.forEach(e=>e.trigger='关键词');const miss=pick.filter(e=>!kws(e).length).length;if(miss)setTimeout(()=>toast(`${miss} 条还没有关键词，补上后才会触发`),900)}
  if(a==='on')pick.forEach(e=>e.enabled=true);if(a==='off')pick.forEach(e=>e.enabled=false);
  save();const sc=box.querySelector('.mod-body').scrollTop;rr();box.querySelector('.mod-body').scrollTop=sc;
  toast({c:`${n} 条设为常驻`,k:`${n} 条设为关键词触发`,on:`已开启 ${n} 条`,off:`已关闭 ${n} 条`}[a])}
function bookMenu(bk){menu(bk.name,[
  {t:'重命名',fn:()=>renameSheet(bk)},
  {t:'生效范围',sub:bk.scope==='char'?'仅 '+charName(bk.charId):'全局生效',fn:()=>scopeSheet({title:'生效范围',scope:bk.scope,charId:bk.charId,ok:'完成',onOk:r=>{bk.scope=r.scope;bk.charId=r.charId;save();rr();toast(r.scope==='char'?'已改为仅 '+charName(r.charId)+' 生效':'已改为全局生效')}})},
  {t:bk.enabled===false?'启用整本':'停用整本',sub:'停用后本书所有词条都不会发给 AI',fn:()=>{bk.enabled=bk.enabled===false;save();rr();toast(bk.enabled?'已启用':'已停用')}},
  {t:'编辑简介',sub:'作者、版本、更新说明',fn:()=>infoSheet(bk)},
  {t:'发送顺序',sub:'第 '+sendPos(bk)+' 本 · 调整多本世界书发给 AI 的先后',fn:()=>orderSheet()},
  {t:'预览全文',fn:()=>previewSheet(bk)},
  {t:'导入词条到本书',sub:'可多选文件',fn:()=>doImport(bk)},
  ...(window.SCCard?[{t:'导出为卡片',sub:'Stratum Clausum PNG 世界书卡，可直接导入',fn:()=>SCCard.exportWorldbook(bk.id)}]:[]),
  {t:'导出为 JSON',fn:()=>exportBook(bk)},
  {t:'删除世界书',red:1,fn:()=>confirmDo('删除世界书',`确定删除「${bk.name}」和里面的 ${entriesOf(bk.id).length} 条词条吗？删除后不能恢复。`,()=>{PD().worldbookEntries=PD().worldbookEntries.filter(e=>!(e&&e.book===bk.id));PD().worldbooks=PD().worldbooks.filter(b=>b!==bk);save();ST.v='home';rr();toast('已删除')})}])}

/* ---------- 弹层 ---------- */
function sheet(html,cls){closeSheet(true);const w=document.createElement('div');w.className='wbk-shw';w.innerHTML=`<div class="wbk-shb"></div><div class="wbk-sh ${cls||''}" role="dialog">${html}</div>`;
  appEl.appendChild(w);SHEET=w;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));w.querySelector('.wbk-shb').onclick=()=>closeSheet();return w.querySelector('.wbk-sh')}
function closeSheet(now){const w=SHEET;if(!w)return;SHEET=null;if(now)return w.remove();w.classList.remove('on');setTimeout(()=>w.remove(),280)}
function menu(title,items){const s=sheet(`<div class="wbk-mt">${E(title)}</div><div class="wbk-mc">${items.map((it,i)=>`<button type="button" data-i="${i}" class="${it.red?'red':''}">${it.ic?ic(it.ic):''}<span><b>${E(it.t)}</b>${it.sub?`<small>${E(it.sub)}</small>`:''}</span></button>`).join('')}</div><button type="button" class="wbk-mx">取消</button>`,'menu');
  s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=items[+b.dataset.i];closeSheet(true);it.fn()});s.querySelector('.wbk-mx').onclick=()=>closeSheet()}
function head(t,ok){return `<div class="wbk-eh"><button type="button" data-x>取消</button><b>${E(t)}</b><button type="button" data-ok class="b">${E(ok||'完成')}</button></div>`}
function renameSheet(bk){const s=sheet(`${head('重命名')}<div class="wbk-eb"><input class="wbk-in" maxlength="30" value="${E(bk.name)}" placeholder="世界书名称" aria-label="名称"></div>`,'small');
  const i=s.querySelector('input');setTimeout(()=>{i.focus();i.select()},300);s.querySelector('[data-x]').onclick=()=>closeSheet();
  const ok=()=>{const v=i.value.trim();if(!v)return toast('名称不能为空');bk.name=v;save();closeSheet();rr()};s.querySelector('[data-ok]').onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok()}}
function scopeSheet(o){const C=chars();let scope=o.scope==='char'?'char':'global',cid=o.charId&&C.some(c=>c.id===o.charId)?o.charId:'';
  const s=sheet(`${head(o.title,o.ok)}<div class="wbk-eb">${o.info?`<p class="wbk-info">${E(o.info)}</p>`:''}
    ${o.name!=null?`<div class="wbk-lab">名称</div><input class="wbk-in" maxlength="30" value="${E(o.name)}" placeholder="世界书名称" aria-label="名称">`:''}
    <div class="wbk-lab">生效范围</div><div class="wbk-card wbk-opts"><button type="button" data-s="global">${ic('globe')}<span><b>全局生效</b><small>和所有角色聊天时都会读取</small></span><i class="r"></i></button>
    <button type="button" data-s="char" ${C.length?'':'disabled'}>${ic('user')}<span><b>仅单角色生效</b><small>${C.length?'只在和选定的角色聊天时读取':'档案里还没有角色'}</small></span><i class="r"></i></button></div>
    <div class="wbk-chs" hidden><div class="wbk-lab">选择角色</div><div class="wbk-chl">${C.map(c=>`<button type="button" data-c="${E(c.id)}">${c.avatar?`<span class="av" style="background-image:url('${E(c.avatar)}')"></span>`:`<span class="av">${E(glyph(short(c.name)))}</span>`}<span>${E(short(c.name))}</span></button>`).join('')}</div></div></div>`,'tall');
  const sync=()=>{s.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===scope));s.querySelector('.wbk-chs').hidden=scope!=='char';s.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===cid))};
  s.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{scope=b.dataset.s;if(scope==='char'&&!cid&&C[0])cid=C[0].id;sync()});
  s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cid=b.dataset.c;sync()});sync();
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{if(scope==='char'&&!cid)return toast('请选择一个角色');const ni=s.querySelector('.wbk-in');closeSheet();o.onOk({scope,charId:scope==='char'?cid:'',name:ni?ni.value.trim():''})}}
function entrySheet(bk,e){const isNew=!e;const d=e?{...e}:{title:'',keywords:'',content:'',enabled:true,trigger:'常驻',cat:'',catAuto:true};let kw=kws(d);
  const baseCats=[...new Set([...groupOrder(bk,entriesOf(bk.id)),...RCATS])];
  const s=sheet(`${head(isNew?'新建词条':'编辑词条')}<div class="wbk-eb">
    <input class="wbk-ti" maxlength="60" placeholder="标题" value="${E(d.title)}" aria-label="标题">
    <div class="wbk-card">
      <div class="wbk-ln"><span>启用</span><button type="button" class="wbk-sw ${d.enabled!==false?'on':''}" data-en role="switch" aria-label="启用"></button></div>
      <div class="wbk-ln"><span>触发方式</span><div class="wbk-seg"><button type="button" data-t="常驻">常驻</button><button type="button" data-t="关键词">关键词</button></div></div>
      <div class="wbk-kwb"><div class="wbk-chips"></div><input class="wbk-kwi" placeholder="输入关键词，回车添加" aria-label="添加关键词" enterkeyhint="done"></div>
      <p class="wbk-hint"></p></div>
    ${isNew?'':`<div class="wbk-card" style="margin-top:12px"><div class="wbk-ln"><span>顺序</span><span class="wbk-ud"><span class="wbk-ordn"></span><button type="button" data-mv="-1" aria-label="上移">${ic('up')}</button><button type="button" data-mv="1" aria-label="下移">${ic('down')}</button></span></div></div>`}
    <div class="wbk-lab">分类 <small>同一分类显示为一组</small></div><div class="wbk-cats"></div>
    <input class="wbk-in wbk-cin" maxlength="40" placeholder="输入自定义分类名" aria-label="自定义分类" hidden>
    <div class="wbk-lab">内容 <small class="wbk-cnt"></small></div><textarea class="wbk-ta" placeholder="写下设定正文…" aria-label="内容">${E(d.content)}</textarea>
    ${isNew?'':'<button type="button" class="wbk-del">删除词条</button>'}<div style="height:18px"></div></div>`,'full');
  const ti=s.querySelector('.wbk-ti'),ta=s.querySelector('.wbk-ta'),ki=s.querySelector('.wbk-kwi');
  const curCat=()=>(d.catAuto&&!isDoc(d))||!d.cat?autoCat({title:ti.value,keywords:kw.join(','),content:ta.value}):d.cat;
  const sync=()=>{s.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===d.trigger));const k=d.trigger==='关键词';s.querySelector('.wbk-kwb').hidden=!k;
    s.querySelector('.wbk-hint').textContent=k?'聊天里出现任意一个关键词时，才把这条发给 AI':'启用时，每次聊天都会把这条发给 AI';
    s.querySelector('.wbk-chips').innerHTML=kw.map((w,i)=>`<span>${E(w)}<button type="button" data-k="${i}" aria-label="移除 ${E(w)}">${ic('x')}</button></span>`).join('');
    s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{kw.splice(+b.dataset.k,1);sync()});
    const cc=curCat(),cl=baseCats.includes(cc)?baseCats:[...baseCats,cc];const cw=s.querySelector('.wbk-cats');
    cw.innerHTML=cl.map(c=>`<button type="button" data-cat="${E(c)}" class="${c===cc?'on':''}">${E(c)}</button>`).join('')+'<button type="button" data-cus>＋ 自定义</button>';
    cw.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{d.cat=b.dataset.cat;d.catAuto=false;ci.hidden=true;sync()});
    cw.querySelector('[data-cus]').onclick=()=>{ci.hidden=false;ci.value=baseCats.includes(cc)?'':cc;ci.focus()};
    const on=s.querySelector('.wbk-ordn');if(on&&e){const i=entriesOf(bk.id).indexOf(e);on.textContent=`第 ${i+1} / ${entriesOf(bk.id).length} 条`}
    s.querySelector('.wbk-cnt').textContent=`${ta.value.length} 字`};
  const ci=s.querySelector('.wbk-cin');
  ci.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();const v=ci.value.trim();if(v){d.cat=v;d.catAuto=false}ci.hidden=true;sync()}};
  ci.onblur=()=>{const v=ci.value.trim();if(v){d.cat=v;d.catAuto=false;sync()}};
  s.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const dir=+b.dataset.mv;renum(bk.id);const grp=entriesOf(bk.id).filter(x=>x.cat===e.cat),i=grp.indexOf(e),o=grp[i+dir];
    if(!o)return toast(dir<0?'已经是本组第一条':'已经是本组最后一条');const t=e.ord;e.ord=o.ord;o.ord=t;save();sync();const bd=box.querySelector('.mod-body'),sc=bd?bd.scrollTop:0;rr();const nbd=box.querySelector('.mod-body');if(nbd)nbd.scrollTop=sc});
  const addKw=()=>{const v=ki.value.split(/[,，、;；]/).map(x=>x.trim()).filter(Boolean);v.forEach(x=>{if(!kw.includes(x))kw.push(x)});ki.value='';sync()};
  ki.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();addKw()}else if(ev.key==='Backspace'&&!ki.value&&kw.length){kw.pop();sync()}};
  ki.oninput=()=>{if(/[,，、;；]/.test(ki.value))addKw()};ki.onblur=()=>{if(ki.value.trim())addKw()};
  s.querySelector('[data-en]').onclick=ev=>{d.enabled=d.enabled===false;ev.currentTarget.classList.toggle('on',d.enabled!==false)};
  s.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{d.trigger=b.dataset.t;sync();if(d.trigger==='关键词'&&!kw.length)setTimeout(()=>ki.focus(),50)});
  ta.oninput=sync;ti.oninput=()=>{if(d.catAuto)sync()};
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{if(ki.value.trim())addKw();const t=ti.value.trim(),c=ta.value;
    if(isNew&&!t&&!c.trim()){closeSheet();return}
    const ci2=ci.value.trim();if(!ci.hidden&&ci2){d.cat=ci2;d.catAuto=false}
    const out=e||{id:uid('wb_'),book:bk.id,ord:nextOrd(bk.id)};out.title=t||c.trim().replace(/\s+/g,' ').slice(0,14)||'未命名词条';out.content=c;out.keywords=kw.join(',');out.enabled=d.enabled!==false;out.trigger=d.trigger;
    out.cat=curCat();out.catAuto=!!d.catAuto;
    if(isNew)PD().worldbookEntries.push(out);save();closeSheet();const bd=box.querySelector('.mod-body'),sc=bd?bd.scrollTop:0;rr();const nbd=box.querySelector('.mod-body');if(nbd)nbd.scrollTop=sc;
    toast(isNew?'词条已添加':'已保存');if(out.trigger==='关键词'&&!kw.length)setTimeout(()=>toast('还没有关键词，这条暂时不会触发'),900)};
  const del=s.querySelector('.wbk-del');del&&(del.onclick=()=>confirmDo('删除词条',`确定删除「${e.title||'未命名词条'}」吗？`,()=>{const L=PD().worldbookEntries,i=L.indexOf(e);if(i>-1)L.splice(i,1);save();closeSheet();rr();toast('已删除')}));
  sync();if(isNew)setTimeout(()=>ti.focus(),320)}

/* ---------- 导入 ---------- */
function pickFiles(){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='*/*';i.multiple=true;i.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(i);
  let done=false;i.onchange=()=>{done=true;res([...(i.files||[])]);i.remove()};window.addEventListener('focus',()=>setTimeout(()=>{if(!done&&!(i.files&&i.files.length)){res([]);i.remove()}},1200),{once:true});i.click()})}
window.wbkPickFiles=pickFiles;
const bad=t=>(t.match(/\uFFFD/g)||[]).length;
async function readText(f){const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);
  if(bad(t)>Math.max(2,t.length*.005)){for(const enc of ['gb18030','gbk','big5','utf-16le']){try{const g=new TextDecoder(enc).decode(buf);if(bad(g)<bad(t))t=g}catch(e){}}}
  return t.replace(/^\uFEFF/,'')}
const arr=v=>Array.isArray(v)?v.map(String):(typeof v==='string'&&v.trim()?v.split(/[,，、]/):[]);
function fromObj(e,i){if(e==null||typeof e!=='object')return {title:'词条 '+(i+1),content:String(e??'')};
  const kw=[...arr(e.key??e.keys??e.keywords),...arr(e.keysecondary??e.secondary_keys)].map(s=>s.trim()).filter(Boolean);
  const content=String(e.content??e.text??e.value??e.description??e.entry??'');
  const title=String(e.comment||e.title||e.name||e.memo||kw[0]||content.replace(/\s+/g,' ').slice(0,14)||('词条 '+(i+1))).trim();
  const trigger=e.trigger==='关键词'||e.trigger==='常驻'?e.trigger:(e.constant===true||!kw.length)?'常驻':'关键词';
  return {title,keywords:[...new Set(kw)].join(','),content,enabled:!(e.disable===true||e.disabled===true||e.enabled===false),trigger,cat:typeof e.cat==='string'&&e.cat.trim()?e.cat.trim():undefined,fmt:e.fmt==='doc'?'doc':undefined}}
function jsonEntries(o){if(Array.isArray(o))return o.map(fromObj);
  if(o&&typeof o==='object'){const src=o.entries||(o.data&&o.data.character_book&&o.data.character_book.entries)||(o.character_book&&o.character_book.entries)||o.worldbookEntries||(o.partitions&&o.partitions.worldbookEntries)||(o.data&&o.data.entries);
    if(src&&typeof src==='object'){const L=Array.isArray(src)?src:Object.values(src);return L.filter(x=>x&&typeof x==='object').sort((a,b)=>(a.displayIndex??a.display_index??a.uid??0)-(b.displayIndex??b.display_index??b.uid??0)).map(fromObj)}
    const ks=Object.keys(o);if(ks.length&&ks.every(k=>typeof o[k]==='string'))return ks.map(k=>({title:k,content:o[k]}));
    if(o.content||o.title||o.key||o.keys)return [fromObj(o,0)];
    return [{title:'导入内容',content:JSON.stringify(o,null,2)}]}
  return [{title:'导入内容',content:String(o)}]}
function chunks(t){return t.split(/\n[ \t\u3000]*\n+/).map(s=>s.trim()).filter(Boolean).map(c=>{const ls=c.split('\n');let title,content;
  const m=ls[0].match(/^【([^】]{1,30})】\s*(.*)$/)||ls[0].match(/^\[([^\]]{1,30})\]\s*(.*)$/)||ls[0].match(/^([^：:，。,.!?！？]{1,20})[：:]\s*(.*)$/);
  if(m){title=m[1].trim();content=[m[2],...ls.slice(1)].join('\n').trim()}
  else if(ls.length>1&&ls[0].trim().length<=30){title=ls[0].replace(/^[*\-_=\s#]+|[*_=\s]+$/g,'');content=ls.slice(1).join('\n').trim()}
  else{title=c.replace(/\s+/g,' ').slice(0,14);content=c}
  return {title:title||c.slice(0,14),content:content||c}})}
function textEntries(t){t=String(t||'').replace(/\r\n?/g,'\n').trim();if(!t)return[];const lines=t.split('\n');
  if(lines.some(l=>/^#{1,6}\s+\S/.test(l))){const out=[],pre=[];let cur=null;lines.forEach(l=>{const m=l.match(/^#{1,6}\s+(.+?)\s*#*$/);if(m){if(cur)out.push(cur);cur={title:m[1].trim(),body:[]}}else(cur?cur.body:pre).push(l)});if(cur)out.push(cur);
    const res=out.map(c=>({title:c.title,content:c.body.join('\n').trim()})).filter(x=>x.content);const p=pre.join('\n').trim();return (p?chunks(p):[]).concat(res)}
  return chunks(t)}
function parseCSV(t){t=t.replace(/\r\n?/g,'\n');const first=t.split('\n')[0]||'';const dl=(first.match(/\t/g)||[]).length>(first.match(/,/g)||[]).length?'\t':',';
  const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"'&&!f)q=true;else if(c===dl){row.push(f);f=''}else if(c==='\n'){row.push(f);rows.push(row);row=[];f=''}else f+=c}
  if(f||row.length){row.push(f);rows.push(row)}return rows.filter(r=>r.some(x=>x.trim()))}
function csvEntries(t){const R=parseCSV(t);if(!R.length)return[];const h=R[0].map(x=>x.trim().toLowerCase());
  const fi=re=>h.findIndex(x=>re.test(x));const it=fi(/^(title|name|comment|标题|名称|名字|词条|条目)$/),ik=fi(/(key|keyword|关键词|触发词)/),ic2=fi(/(content|text|内容|正文|描述|设定)/),ica=fi(/(category|分类|类别)/),itr=fi(/(constant|trigger|触发|常驻)/),ien=fi(/(enabled|启用)/);
  if(it>-1||ic2>-1){return R.slice(1).map((r,i)=>{const kw=ik>-1?r[ik]||'':'';const tr=itr>-1?String(r[itr]||'').trim():'';
    return {title:(it>-1?r[it]:'')||'',keywords:kw,content:ic2>-1?r[ic2]||'':r.join(' '),cat:ica>-1&&(r[ica]||'').trim()?r[ica].trim():undefined,
      trigger:/^(常驻|true|1|yes|constant)$/i.test(tr)?'常驻':/^(关键词|false|0|no)$/i.test(tr)?'关键词':(kws({keywords:kw}).length?'关键词':'常驻'),enabled:ien>-1?!/^(false|0|no|否|关)$/i.test(String(r[ien]||'').trim()):true}})}
  return R.map(r=>r.length===1?{content:r[0]}:r.length===2?{title:r[0],content:r[1]}:{title:r[0],keywords:r[1],content:r.slice(2).join(' ')})}
async function unzipFile(buf,name){const u=new Uint8Array(buf),dv=new DataView(buf);let e=-1;for(let i=u.length-22;i>=Math.max(0,u.length-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw new Error('不是有效的 DOCX');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);
  for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)break;const method=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const fn=new TextDecoder().decode(u.subarray(p+46,p+46+nl));
    if(fn===name){const st=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true),data=u.subarray(st,st+cs);
      if(method===0)return new TextDecoder().decode(data);
      if(method===8){if(typeof DecompressionStream==='undefined')throw new Error('这台设备不支持解析 DOCX');const out=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();return new TextDecoder().decode(out)}
      throw new Error('DOCX 压缩方式不支持')}
    p+=46+nl+xl+cl}throw new Error('DOCX 里没有正文')}
async function docxLines(f){const xml=await unzipFile(await f.arrayBuffer(),'word/document.xml');const doc=new DOMParser().parseFromString(xml,'application/xml');
  const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';const out=[];
  for(const p of doc.getElementsByTagNameNS(W,'p')){let t='';p.querySelectorAll('*').forEach(n=>{if(n.namespaceURI!==W)return;if(n.localName==='t')t+=n.textContent;else if(n.localName==='tab')t+='\t';else if(n.localName==='br')t+='\n'});
    const ps=p.getElementsByTagNameNS(W,'pStyle')[0],sv=ps?(ps.getAttributeNS(W,'val')||ps.getAttribute('w:val')||''):'';
    let sty=0;const hm=sv.match(/(?:heading|标题)\s*([1-6])/i)||sv.match(/^([1-6])$/);if(t.trim()){if(hm)sty=+hm[1];else if(/^(title|标题)$/i.test(sv))sty='title'}
    t.split('\n').forEach((x,i)=>out.push({t:x,sty:i?0:sty}))}
  return out}

/* ---------- 规则文档解析：前言→书的简介；正文按原文分节拆成词条 ---------- */
const MARK=/^[☑☒✅❌✔★☆]\s*/;
function lvlOf(raw){const t=String(raw).replace(/\s+$/,'');let m=t.match(/^(#{1,6})\s+\S/);if(m)return m[1].length;
  if(!t||/^\s/.test(t))return 0;if(/^={3,}/.test(t))return 'dir';
  const s=t.replace(MARK,'');
  if(/^PROTOCOL\s+\d+(?:\.\d+)?(?![\d])/.test(s))return 3;
  if(/^\d{1,2}\.\d{1,2}(?:\.\d+)?(?![\d.])\s*\S/.test(s))return 3;
  if(/^\d{1,2}[.．、]\s*\S/.test(s)&&s.length<=60&&!/[：:=，。,;；！？!?"“”]/.test(s)&&!/^\d{1,2}[.．、]\s*\*/.test(s))return 2;
  if(/^第[一二三四五六七八九十百\d]+[章节部篇卷]/.test(s)&&s.length<=40)return 2;
  if(/^[一二三四五六七八九十]+、\S/.test(s)&&s.length<=40&&!/[，。；]/.test(s))return 2;
  return 0}
function titleOf(raw){let s=String(raw).trim().replace(/^#{1,6}\s+/,'').replace(/^=+\s*|\s*=+$/g,'').replace(MARK,'').replace(/\*\*/g,'').replace(/[【】]/g,'').trim();
  const m=s.match(/^((?:PROTOCOL\s+)?\d+(?:\.\d+)*[.．、]?)\s*/);const i=s.search(/[：:]/);
  if(i>0&&i<s.length-1){const pre=s.slice(0,i).trim();if(!m||pre.length>m[1].length+1)s=pre}
  s=s.replace(/\s*[：:]\s*$/,'');return s.length>80?s.slice(0,78)+'…':s||'未命名'}
function metaOf(info){info=String(info||'');const a=(info.match(/by\s*([^\s《》()（）,，。]{1,12})/i)||info.match(/作者[：:]\s*(\S{1,12})/)||[])[1]||'';
  const v=(info.match(/(?:^|[^A-Za-z])[Vv]\s?(\d+(?:\.\d+)+)/)||[])[1]||'';return {author:a,version:v}}
const pb0=p=>p.body.some(z=>/^={3,}|PRIORITY|SYSTEM|DIRECTIVE|[A-Z][A-Z0-9_]{8,}/.test(z));
const clean=s=>String(s).replace(/^\s*\n/,'').replace(/\s+$/,'');
function docParse(L){if(!L.length)return null;
  const lv=L.map(x=>x.sty==='title'?1:(x.sty||lvlOf(x.t)));
  const isHd=i=>lv[i]===1||lv[i]===2||(lv[i]===3&&(L[i].sty||/^#/.test(L[i].t)))||lv[i]==='dir';
  let f=L.findIndex((x,i)=>isHd(i));if(f<0)return null;
  const h1=lv.filter(v=>v===1).length,first=L.findIndex(x=>x.t.trim());
  const norm2=x=>x.replace(/[\s《》「」"#]/g,'').replace(/by.*$/i,'');
  let title=-1;if(lv[f]===1&&(L[f].sty==='title'||h1===1||/by|作者|[Vv]\d/.test(L[f].t)||(first>-1&&first<f&&norm2(L[f].t)&&norm2(L[first].t).startsWith(norm2(L[f].t).slice(0,4)))))title=f;
  let p=L.findIndex((x,i)=>i>title&&(isHd(i)||(!x.sty&&/^-{3,}\s*$/.test(x.t))||(!x.sty&&/^[A-Z][A-Z0-9_]{8,}\s*$/.test(x.t.trim()))));if(p<0)p=L.length;
  let info=clean(L.slice(0,p).map(x=>x.t).join('\n'));
  if(info.length>3000&&title<0){info='';p=0}
  const pre={body:[]},roots=[];let stack=[],seenTop=false,nH=0;
  for(let i=p;i<L.length;i++){const x=L[i];let v=lv[i];
    if(!x.sty&&/^-{3,}\s*$/.test(x.t)){if(!roots.length&&!pre.body.some(z=>z.trim()))continue;const tn={tail:true,lvl:9,head:'',body:[],kids:[]};roots.push(tn);stack=[tn];continue}
    if(v==='dir'){if(!nH){pre.body.push(x.t);continue}v=1}
    if(v===3&&!x.sty&&!/^#/.test(x.t)&&!seenTop)v=0;
    if(v){nH++;if(v<=2)seenTop=true;const n={lvl:v,head:x.t,title:titleOf(x.t),body:[],kids:[]};
      while(stack.length&&stack[stack.length-1].lvl>=v)stack.pop();if(stack.length&&stack[stack.length-1].tail)stack.pop();
      (stack.length?stack[stack.length-1].kids:roots).push(n);stack.push(n)}
    else (stack.length?stack[stack.length-1].body:pre.body).push(x.t)}
  if(nH<2)return null;
  const numd=n=>/^\s*(#{1,6}\s+)?[☑☒]?\s*(\d|PROTOCOL|第|[一二三四五六七八九十]+、)/.test(n.head);
  if(!pb0(pre)&&!roots.some(r=>r.kids.length)&&!roots.some(numd))return null; /* 纯「# 名字」式设定集：按旧方式拆 */
  const rawOf=n=>[n.head,...n.body,...n.kids.map(rawOf)].filter((z,i)=>i||z).join('\n');
  const out=[],heads={};const pb=clean(pre.body.join('\n'));if(pb)out.push({title:'总则',cat:'总则',content:pb});
  roots.forEach(r=>{if(r.tail){const c=clean(rawOf(r));if(!c)return;const f1=c.split('\n')[0].trim();out.push({title:f1.length<=20?f1:'附注',cat:'其他',content:c,enabled:c.length>20});return}
    const cat=r.title;if(!r.kids.length){out.push({title:r.title,cat,content:clean(rawOf(r))});return}
    heads[cat]=r.head.trim();const intro=clean(r.body.join('\n'));if(intro)out.push({title:r.title+' · 导语',cat,content:intro});
    r.kids.forEach(k=>out.push({title:k.title,cat,content:clean(rawOf(k))}))});
  out.forEach(e=>{e.fmt='doc';e.trigger='常驻';e.keywords=''});
  const m=metaOf(info);let name='';const tl=title>-1?L[title].t:(info.split('\n')[0]||'');
  name=tl.replace(/^#+\s*/,'').replace(/\s*by\s*\S*\s*$/i,'').replace(/[《》]/g,'').trim();if(name.length>30)name='';
  return {entries:out,info,heads,author:m.author,version:m.version,title:name}}
const linesOf=t=>String(t||'').replace(/\r\n?/g,'\n').split('\n').map(x=>({t:x,sty:0}));
async function parseFile(f){const name=f.name||'导入',ext=(name.match(/\.([^.]+)$/)||['',''])[1].toLowerCase(),base=name.replace(/\.[^.]+$/,'')||'导入';
  const asDoc=(L,fb)=>{const r=docParse(L);if(r)return {...r,name:r.title||base};return {name:base,entries:fb()}};
  if(ext==='docx'){const L=await docxLines(f);return asDoc(L,()=>textEntries(L.map(x=>(x.sty?'# ':'')+x.t).join('\n')))}
  if(/^(png|jpe?g|gif|webp|heic|mp3|mp4|mov|zip|rar|7z|pdf|xlsx?|pptx?|doc|exe|apk)$/.test(ext))throw new Error('无法识别');
  const t=await readText(f);
  if(ext==='json'||/^\s*[\[{]/.test(t)){try{const o=JSON.parse(t);const nm=(o&&!Array.isArray(o)&&(o.name||(o.data&&o.data.character_book&&o.data.character_book.name)))||base;const r={name:String(nm),entries:jsonEntries(o)};if(o&&!Array.isArray(o)&&o.app==='gio-worldbook'){if(typeof o.info==='string')r.info=o.info;if(o.heads&&typeof o.heads==='object')r.heads=o.heads;r.author=o.author||'';r.version=o.version||''}return r}catch(e){if(ext==='json')throw new Error('JSON 格式有误')}}
  if(ext==='csv'||ext==='tsv')return {name:base,entries:csvEntries(t)};
  if(bad(t)>t.length*.1||/[\x00-\x08\x0E-\x1F]{4,}/.test(t.slice(0,2000)))throw new Error('无法识别');
  if(ext==='txt'||ext==='md'||ext==='markdown'||ext==='text')return asDoc(linesOf(t),()=>textEntries(t));
  return {name:base,entries:[{title:base,content:t.trim()}]}}
const norm=x=>{const e={id:uid('wb_'),title:String(x.title||'').trim()||String(x.content||'').replace(/\s+/g,' ').slice(0,14)||'未命名词条',keywords:String(x.keywords||''),content:String(x.content||''),enabled:x.enabled!==false,trigger:x.trigger==='关键词'||x.trigger==='常驻'?x.trigger:(kws(x).length?'关键词':'常驻')};
  if(x.fmt==='doc')e.fmt='doc';
  if(typeof x.cat==='string'&&x.cat.trim()&&!OLD_CATS.includes(x.cat.trim())){e.cat=x.cat.trim().slice(0,60);e.catAuto=false}else{e.cat=autoCat(e);e.catAuto=true}return e};
async function doImport(target){let files=await pickFiles();if(!files.length)return;
  /* 本手机的 PNG 卡片（sclausum）先识别：世界书卡进这本/新书，角色卡、主题卡也照样导入 */
  if(window.SCCard){const rest=[];let hit=0;for(const f of files){let r=null;if(SCCard.isPng(f)){try{r=await SCCard.import(f,{from:'worldbook',target:target&&target.id})}catch(e){r={kind:'error'}}}if(r)hit++;else rest.push(f)}
    if(hit){ST.q='';rr();if(!rest.length)return}files=rest}toast(`正在读取 ${files.length} 个文件…`);
  const ok=[],fail=[];for(const f of files){try{const r=await parseFile(f);r.entries=r.entries.filter(x=>x&&(String(x.title||'').trim()||String(x.content||'').trim())).map(norm);if(r.entries.length)ok.push(r);else fail.push(f.name)}catch(e){fail.push(f.name)}}
  const n=ok.reduce((a,r)=>a+r.entries.length,0);
  if(!ok.length)return toast(fail.length?`没有读到词条：${fail.slice(0,2).join('、')}`:'没有读到词条');
  const tail=fail.length?`（跳过 ${fail.length} 个无法识别的文件）`:'';
  const meta=(bk,x)=>{if(x.heads&&Object.keys(x.heads).length)bk.heads={...(bk.heads||{}),...x.heads};if(x.info&&!bk.info){bk.info=x.info;bk.author=x.author||'';bk.version=x.version||''}};
  if(target){ok.forEach(r=>{let o=nextOrd(target.id);meta(target,r);r.entries.forEach(e=>{e.book=target.id;e.ord=o++;PD().worldbookEntries.push(e)})});save();rr();return toast(`已导入 ${n} 条${tail}`)}
  scopeSheet({title:'导入世界书',ok:'导入',info:`${ok.length} 个文件 · ${n} 条词条，每个文件成为一本世界书${tail}`,scope:'global',charId:'',onOk:r=>{
    const made=ok.map(x=>{const bk={id:uid('wbk_'),name:x.name.slice(0,30),scope:r.scope,charId:r.charId,enabled:true,ts:Date.now()};meta(bk,x);x.entries.forEach((e,i)=>{e.book=bk.id;e.ord=i+1;PD().worldbookEntries.push(e)});return bk});
    PD().worldbooks.unshift(...made);save();ST.v='home';ST.q='';rr();toast(`已导入 ${made.length} 本 · ${n} 条`)}})}
window.wbkParseFile=parseFile;
function exportBook(bk){const L=entriesOf(bk.id);
  const data={name:bk.name,scope:bk.scope,charId:bk.charId||'',app:'gio-worldbook',info:bk.info||'',author:bk.author||'',version:bk.version||'',heads:bk.heads||{},entries:L.map((e,i)=>({uid:i,displayIndex:i,fmt:e.fmt,title:e.title,comment:e.title,keywords:e.keywords,key:kws(e),content:e.content,enabled:e.enabled!==false,disable:e.enabled===false,trigger:e.trigger,constant:e.trigger==='常驻',cat:e.cat}))};
  try{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=(bk.name||'worldbook')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1500);toast('已导出')}catch(e){toast('导出失败')}}

try{ensure()}catch(e){}
})();
