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
const CATS=['人物','地点','势力组织','物品','设定规则','事件历史','其他'];
const CK={
  '人物':['人物','角色','姓名','名字','性别','年龄','性格','外貌','长相','身高','发色','瞳色','生日','少年','少女','先生','小姐','公主','王子','国王','女王','师父','师傅','弟子','父亲','母亲','哥哥','姐姐','弟弟','妹妹','妻子','丈夫','恋人','青梅','职业','身份','喜欢','讨厌','口头禅','他是','她是','人设','主角','配角','祭司','骑士','法师','医生','侦探','联络人','女，','男，','char','character','he ','she '],
  '地点':['地点','地方','位于','坐落','城市','都市','城镇','小镇','村庄','街道','街区','大陆','王国','国家','首都','森林','山脉','雪山','河流','湖泊','海域','岛屿','神殿','宫殿','城堡','高塔','学院','学校','酒馆','旅馆','公寓','房间','教堂','遗迹','地下城','车站','港口','location','city','town'],
  '势力组织':['组织','势力','公会','工会','教会','教团','帮派','家族','门派','宗门','军团','骑士团','协会','公司','集团','议会','联盟','帝国','政府','部门','社团','学会','阵营','派系','财团','成员','首领','会长','faction','guild','organization'],
  '物品':['物品','道具','武器','长剑','佩剑','匕首','枪械','法杖','戒指','项链','手镯','宝石','药剂','药水','装备','神器','圣物','书籍','钥匙','卷轴','法器','护符','信物','item','weapon','artifact'],
  '设定规则':['设定','规则','法则','体系','魔法','魔力','灵力','能力','异能','等级','境界','系统','规律','禁忌','契约','世界观','种族','货币','历法','科技','原理','机制','法术','咒语','血统','元素','rule','magic','system'],
  '事件历史':['历史','事件','战争','年代','纪元','传说','往事','当年','起源','神话','年前','大战','灾难','灾变','革命','建立','覆灭','编年','史书','纪年','event','history','war']};
function autoCat(e){const t=String(e.title||'').toLowerCase(),k=String(e.keywords||'').toLowerCase(),c=String(e.content||'').toLowerCase().slice(0,600);let best='其他',bs=0;
  for(const cat of CATS.slice(0,-1)){let s=0;for(const w of CK[cat]){if(t.includes(w))s+=3;if(k.includes(w))s+=2;if(c.includes(w))s+=1}if(s>bs){bs=s;best=cat}}
  return bs>=1?best:'其他'}
const kws=e=>String(e&&e.keywords||'').split(/[,，、;；\n]/).map(k=>k.trim()).filter(Boolean);
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const charName=id=>{const c=chars().find(x=>x.id===id);return c?short(c.name):'未知角色'};

/* ---------- 数据迁移（不丢旧数据） ---------- */
function ensure(){const pd=PD();let ch=false;
  if(!Array.isArray(pd.worldbookEntries)){pd.worldbookEntries=[];ch=true}
  if(!Array.isArray(pd.worldbooks)){pd.worldbooks=[];ch=true}
  const B=pd.worldbooks;const ids=new Set(B.map(b=>b&&b.id));
  pd.worldbookEntries.forEach(e=>{if(!e||typeof e!=='object')return;
    if(!e.id){e.id=uid('wb_');ch=true}
    if(typeof e.keywords!=='string'){e.keywords=Array.isArray(e.keywords)?e.keywords.join(','):String(e.keywords||'');ch=true}
    if(!e.book||!ids.has(e.book)){if(!ids.has(DEF_ID)){B.push({id:DEF_ID,name:'未分类',scope:'global',charId:'',enabled:true,ts:Date.now()});ids.add(DEF_ID)}e.book=DEF_ID;ch=true}
    if(e.trigger!=='常驻'&&e.trigger!=='关键词'){e.trigger=kws(e).length?'关键词':'常驻';ch=true}
    if(!CATS.includes(e.cat)){e.cat=autoCat(e);e.catAuto=true;ch=true}});
  B.forEach(b=>{if(!b)return;if(b.scope!=='char'&&b.scope!=='global'){b.scope='global';ch=true}if(b.enabled==null){b.enabled=true;ch=true}if(!b.name){b.name='未命名';ch=true}});
  if(ch)save()}
const books=()=>PD().worldbooks.filter(Boolean);
const book=id=>books().find(b=>b.id===id);
const entriesOf=id=>PD().worldbookEntries.filter(e=>e&&e.book===id);
const scopeLabel=b=>b.scope==='char'&&b.charId?charName(b.charId):'全局';

/* ---------- 聊天读取 ---------- */
window.wbkActive=function(charId,text,opt){ensure();const B=new Map(books().map(b=>[b.id,b]));const low=String(text||'').toLowerCase();
  return PD().worldbookEntries.filter(e=>{if(!e)return false;const b=B.get(e.book);if(!b||b.enabled===false||e.enabled===false)return false;
    if(b.scope==='char'&&b.charId&&b.charId!==charId)return false;
    if(opt&&Array.isArray(opt.ids))return opt.ids.includes(e.id);
    if(e.trigger==='常驻')return true;
    return kws(e).some(k=>low.includes(k.toLowerCase()))})};
window.wbkEnsure=ensure;

/* ---------- 图标 ---------- */
const IC={search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  dots:'<circle cx="6" cy="12" r="1.3" class="f"/><circle cx="12" cy="12" r="1.3" class="f"/><circle cx="18" cy="12" r="1.3" class="f"/>',
  check:'<path d="M6 12.5l4 4L18 8"/>',chev:'<path d="M8 10l4 4 4-4"/>',xc:'<circle cx="12" cy="12" r="9" class="f"/><path d="M9 9l6 6M15 9l-6 6" class="w"/>',
  imp:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>',fold:'<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M12 11v5M9.5 13.5h5"/>',
  globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>'};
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
const preview=e=>String(e.content||'').replace(/\s+/g,' ').trim()||'（无内容）';
function row(e,sel){const on=e.enabled!==false,k=e.trigger==='关键词',kw=kws(e);
  return `<div class="wbk-row ${on?'':'off'} ${sel&&sel.has(e.id)?'sel':''}" data-e="${E(e.id)}">
    ${sel?`<span class="wbk-ck" aria-hidden="true">${ic('check')}</span>`:`<button type="button" class="wbk-sw ${on?'on':''}" data-sw role="switch" aria-checked="${on}" aria-label="启用"></button>`}
    <div class="wbk-tx"><b><span class="t">${E(e.title||'未命名词条')}</span><span class="wbk-tg ${k?'k':'c'}">${k?'关键词':'常驻'}</span></b>
    <p>${k?`<span class="kw">${kw.length?E(kw.slice(0,3).join(' · ')):'未设关键词'}</span>`:''}${E(preview(e))}</p></div>
    ${sel?'':`<button type="button" class="wbk-more" data-more aria-label="编辑词条">${ic('dots')}</button>`}</div>`}
function bookView(){const bk=book(ST.b),L=entriesOf(bk.id),sel=ST.sel,q=(ST.bq||'').trim().toLowerCase();
  const shown=q?L.filter(e=>hay(e).includes(q)):L,on=L.filter(e=>e.enabled!==false).length;
  const groups=CATS.map(c=>({c,r:shown.filter(e=>e.cat===c)})).filter(g=>g.r.length);
  const b=page('book',sel?`已选择 ${sel.size} 项`:bk.name,`
    <div class="wbk-bh"><span class="wbk-scope ${bk.scope==='char'?'ch':''}">${ic(bk.scope==='char'?'user':'globe')}${bk.scope==='char'?'仅 '+E(charName(bk.charId))+' 生效':'全局生效'}</span>
      <span class="wbk-bs">${L.length} 条 · ${on} 条启用${bk.enabled===false?' · 整本已停用':''}</span></div>
    <label class="wbk-sf">${ic('search')}<input type="search" placeholder="在本书中搜索" value="${E(ST.bq)}" aria-label="在本书中搜索"><button type="button" class="wbk-sfx" ${ST.bq?'':'hidden'} aria-label="清除">${ic('xc')}</button></label>
    <div class="wbk-secs">${groups.map(g=>{const key=bk.id+'|'+g.c,cl=!!ST.col[key];return `<section class="wbk-sec ${cl?'cl':''}"><button type="button" class="wbk-sech" data-c="${E(key)}"><span>${g.c}</span><i>${g.r.length}</i>${ic('chev','wbk-i chev')}</button>
      <div class="wbk-card">${g.r.map(e=>row(e,sel)).join('')}</div></section>`}).join('')}</div>
    ${groups.length?'':`<div class="wbk-empty">${q?`本书没有匹配「${E(ST.bq.trim())}」的词条`:'<b>这本世界书还是空的</b><span>点下方「新建词条」，或在右上角 ··· 里导入文件</span>'}</div>`}
    <div class="wbk-pad"></div>`,
    sel?`<div class="wbk-bar" role="toolbar"><button type="button" data-a="all">${sel.size&&sel.size===shown.length?'全不选':'全选'}</button><button type="button" data-a="c">常驻</button><button type="button" data-a="k">关键词</button><button type="button" data-a="on">开启</button><button type="button" data-a="off">关闭</button><button type="button" data-a="del" class="red">删除</button></div>`
       :`<button type="button" class="wbk-fab">${ic('plus')}新建词条</button>`);
  if(sel){nb('完成','t b','完成选择').onclick=()=>{ST.sel=null;rr()}}
  else{nb('选择','t','多选').onclick=()=>{if(!L.length)return toast('还没有词条');ST.sel=new Set();rr()};nb(ic('dots'),'c','世界书操作').onclick=()=>bookMenu(bk)}
  const inp=b.querySelector('.wbk-sf input'),clr=b.querySelector('.wbk-sfx');
  inp.oninput=()=>{ST.bq=inp.value;const pos=inp.selectionStart;rr();const ni=box.querySelector('.wbk-sf input');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch(e){}}};
  clr.onclick=e=>{e.preventDefault();ST.bq='';rr()};
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{const k=x.dataset.c;ST.col[k]=!ST.col[k];x.parentElement.classList.toggle('cl',!!ST.col[k])});
  b.querySelectorAll('.wbk-row').forEach(r=>{const e=L.find(z=>z.id===r.dataset.e);if(!e)return;
    r.onclick=ev=>{if(sel){sel.has(e.id)?sel.delete(e.id):sel.add(e.id);const sc=b.scrollTop;rr();box.querySelector('.mod-body').scrollTop=sc;return}
      if(ev.target.closest('[data-sw]'))return;entrySheet(bk,e)};
    const sw=r.querySelector('[data-sw]');sw&&(sw.onclick=ev=>{ev.stopPropagation();e.enabled=e.enabled===false;save();sw.classList.toggle('on',e.enabled!==false);sw.setAttribute('aria-checked',e.enabled!==false);r.classList.toggle('off',e.enabled===false);b.querySelector('.wbk-bs').textContent=`${L.length} 条 · ${L.filter(z=>z.enabled!==false).length} 条启用${bk.enabled===false?' · 整本已停用':''}`});
    const mo=r.querySelector('[data-more]');mo&&(mo.onclick=ev=>{ev.stopPropagation();entrySheet(bk,e)})});
  const fab=box.querySelector('.wbk-fab');fab&&(fab.onclick=()=>entrySheet(bk,null));
  box.querySelectorAll('.wbk-bar [data-a]').forEach(x=>x.onclick=()=>bulk(x.dataset.a,shown))}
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
  {t:'导入词条到本书',sub:'可多选文件',fn:()=>doImport(bk)},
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
  const s=sheet(`${head(isNew?'新建词条':'编辑词条')}<div class="wbk-eb">
    <input class="wbk-ti" maxlength="60" placeholder="标题" value="${E(d.title)}" aria-label="标题">
    <div class="wbk-card">
      <div class="wbk-ln"><span>启用</span><button type="button" class="wbk-sw ${d.enabled!==false?'on':''}" data-en role="switch" aria-label="启用"></button></div>
      <div class="wbk-ln"><span>触发方式</span><div class="wbk-seg"><button type="button" data-t="常驻">常驻</button><button type="button" data-t="关键词">关键词</button></div></div>
      <div class="wbk-kwb"><div class="wbk-chips"></div><input class="wbk-kwi" placeholder="输入关键词，回车添加" aria-label="添加关键词" enterkeyhint="done"></div>
      <p class="wbk-hint"></p></div>
    <div class="wbk-lab">分类</div><div class="wbk-cats">${CATS.map(c=>`<button type="button" data-cat="${c}">${c}</button>`).join('')}</div>
    <div class="wbk-lab">内容 <small class="wbk-cnt"></small></div><textarea class="wbk-ta" placeholder="写下设定正文…" aria-label="内容">${E(d.content)}</textarea>
    ${isNew?'':'<button type="button" class="wbk-del">删除词条</button>'}<div style="height:18px"></div></div>`,'full');
  const ti=s.querySelector('.wbk-ti'),ta=s.querySelector('.wbk-ta'),ki=s.querySelector('.wbk-kwi');
  const curCat=()=>d.catAuto||!d.cat?autoCat({title:ti.value,keywords:kw.join(','),content:ta.value}):d.cat;
  const sync=()=>{s.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===d.trigger));const k=d.trigger==='关键词';s.querySelector('.wbk-kwb').hidden=!k;
    s.querySelector('.wbk-hint').textContent=k?'聊天里出现任意一个关键词时，才把这条发给 AI':'启用时，每次聊天都会把这条发给 AI';
    s.querySelector('.wbk-chips').innerHTML=kw.map((w,i)=>`<span>${E(w)}<button type="button" data-k="${i}" aria-label="移除 ${E(w)}">${ic('x')}</button></span>`).join('');
    s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{kw.splice(+b.dataset.k,1);sync()});
    const cc=curCat();s.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat===cc));s.querySelector('.wbk-cnt').textContent=`${ta.value.length} 字`};
  const addKw=()=>{const v=ki.value.split(/[,，、;；]/).map(x=>x.trim()).filter(Boolean);v.forEach(x=>{if(!kw.includes(x))kw.push(x)});ki.value='';sync()};
  ki.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();addKw()}else if(ev.key==='Backspace'&&!ki.value&&kw.length){kw.pop();sync()}};
  ki.oninput=()=>{if(/[,，、;；]/.test(ki.value))addKw()};ki.onblur=()=>{if(ki.value.trim())addKw()};
  s.querySelector('[data-en]').onclick=ev=>{d.enabled=d.enabled===false;ev.currentTarget.classList.toggle('on',d.enabled!==false)};
  s.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{d.trigger=b.dataset.t;sync();if(d.trigger==='关键词'&&!kw.length)setTimeout(()=>ki.focus(),50)});
  s.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{d.cat=b.dataset.cat;d.catAuto=false;sync()});
  ta.oninput=sync;ti.oninput=()=>{if(d.catAuto)sync()};
  s.querySelector('[data-x]').onclick=()=>closeSheet();
  s.querySelector('[data-ok]').onclick=()=>{if(ki.value.trim())addKw();const t=ti.value.trim(),c=ta.value;
    if(isNew&&!t&&!c.trim()){closeSheet();return}
    const out=e||{id:uid('wb_'),book:bk.id};out.title=t||c.trim().replace(/\s+/g,' ').slice(0,14)||'未命名词条';out.content=c;out.keywords=kw.join(',');out.enabled=d.enabled!==false;out.trigger=d.trigger;
    out.cat=curCat();out.catAuto=!!d.catAuto;
    if(isNew)PD().worldbookEntries.unshift(out);save();closeSheet();const bd=box.querySelector('.mod-body'),sc=bd?bd.scrollTop:0;rr();const nbd=box.querySelector('.mod-body');if(nbd)nbd.scrollTop=sc;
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
  return {title,keywords:[...new Set(kw)].join(','),content,enabled:!(e.disable===true||e.disabled===true||e.enabled===false),trigger,cat:CATS.includes(e.cat)?e.cat:undefined}}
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
    return {title:(it>-1?r[it]:'')||'',keywords:kw,content:ic2>-1?r[ic2]||'':r.join(' '),cat:ica>-1&&CATS.includes((r[ica]||'').trim())?r[ica].trim():undefined,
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
async function docxText(f){const xml=await unzipFile(await f.arrayBuffer(),'word/document.xml');const doc=new DOMParser().parseFromString(xml,'application/xml');
  const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';const out=[];
  for(const p of doc.getElementsByTagNameNS(W,'p')){let t='';p.querySelectorAll('*').forEach(n=>{if(n.namespaceURI!==W)return;if(n.localName==='t')t+=n.textContent;else if(n.localName==='tab')t+='\t';else if(n.localName==='br')t+='\n'});
    const ps=p.getElementsByTagNameNS(W,'pStyle')[0],sv=ps?(ps.getAttributeNS(W,'val')||ps.getAttribute('w:val')||''):'';
    out.push(/heading|title|标题|^[1-6]$/i.test(sv)&&t.trim()?'# '+t.trim():t)}
  return out.join('\n')}
async function parseFile(f){const name=f.name||'导入',ext=(name.match(/\.([^.]+)$/)||['',''])[1].toLowerCase(),base=name.replace(/\.[^.]+$/,'')||'导入';
  if(ext==='docx'){const t=await docxText(f);return {name:base,entries:textEntries(t)}}
  if(/^(png|jpe?g|gif|webp|heic|mp3|mp4|mov|zip|rar|7z|pdf|xlsx?|pptx?|doc|exe|apk)$/.test(ext))throw new Error('无法识别');
  const t=await readText(f);
  if(ext==='json'||/^\s*[\[{]/.test(t)){try{const o=JSON.parse(t);const nm=(o&&!Array.isArray(o)&&(o.name||(o.data&&o.data.character_book&&o.data.character_book.name)))||base;return {name:String(nm),entries:jsonEntries(o)}}catch(e){if(ext==='json')throw new Error('JSON 格式有误')}}
  if(ext==='csv'||ext==='tsv')return {name:base,entries:csvEntries(t)};
  if(bad(t)>t.length*.1||/[\x00-\x08\x0E-\x1F]{4,}/.test(t.slice(0,2000)))throw new Error('无法识别');
  if(ext==='txt'||ext==='md'||ext==='markdown'||ext==='text')return {name:base,entries:textEntries(t)};
  return {name:base,entries:[{title:base,content:t.trim()}]}}
const norm=x=>{const e={id:uid('wb_'),title:String(x.title||'').trim()||String(x.content||'').replace(/\s+/g,' ').slice(0,14)||'未命名词条',keywords:String(x.keywords||''),content:String(x.content||''),enabled:x.enabled!==false,trigger:x.trigger==='关键词'||x.trigger==='常驻'?x.trigger:(kws(x).length?'关键词':'常驻')};
  if(CATS.includes(x.cat)){e.cat=x.cat;e.catAuto=false}else{e.cat=autoCat(e);e.catAuto=true}return e};
async function doImport(target){const files=await pickFiles();if(!files.length)return;toast(`正在读取 ${files.length} 个文件…`);
  const ok=[],fail=[];for(const f of files){try{const r=await parseFile(f);r.entries=r.entries.filter(x=>x&&(String(x.title||'').trim()||String(x.content||'').trim())).map(norm);if(r.entries.length)ok.push(r);else fail.push(f.name)}catch(e){fail.push(f.name)}}
  const n=ok.reduce((a,r)=>a+r.entries.length,0);
  if(!ok.length)return toast(fail.length?`没有读到词条：${fail.slice(0,2).join('、')}`:'没有读到词条');
  const tail=fail.length?`（跳过 ${fail.length} 个无法识别的文件）`:'';
  if(target){ok.forEach(r=>r.entries.forEach(e=>{e.book=target.id;PD().worldbookEntries.push(e)}));save();rr();return toast(`已导入 ${n} 条${tail}`)}
  scopeSheet({title:'导入世界书',ok:'导入',info:`${ok.length} 个文件 · ${n} 条词条，每个文件成为一本世界书${tail}`,scope:'global',charId:'',onOk:r=>{
    const made=ok.map(x=>{const bk={id:uid('wbk_'),name:x.name.slice(0,30),scope:r.scope,charId:r.charId,enabled:true,ts:Date.now()};x.entries.forEach(e=>{e.book=bk.id;PD().worldbookEntries.push(e)});return bk});
    PD().worldbooks.unshift(...made);save();ST.v='home';ST.q='';rr();toast(`已导入 ${made.length} 本 · ${n} 条`)}})}
window.wbkParseFile=parseFile;
function exportBook(bk){const L=entriesOf(bk.id);
  const data={name:bk.name,scope:bk.scope,charId:bk.charId||'',app:'gio-worldbook',entries:L.map((e,i)=>({uid:i,title:e.title,comment:e.title,keywords:e.keywords,key:kws(e),content:e.content,enabled:e.enabled!==false,disable:e.enabled===false,trigger:e.trigger,constant:e.trigger==='常驻',cat:e.cat}))};
  try{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=(bk.name||'worldbook')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},1500);toast('已导出')}catch(e){toast('导出失败')}}

try{ensure()}catch(e){}
})();
