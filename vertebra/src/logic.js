const $=id=>document.getElementById(id),make=(tag,cls='',str='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=str;return e}
const icon={list:'M3 5h18M3 12h18M3 19h18',directory:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19L19 5',moon:'M20 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11 12ZM17 3v5M14.5 5.5h5',sun:'M12 7a5 5 0 1 1 0 10a5 5 0 1 1 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2'}
function svg(k){const el=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(el.namespaceURI,'path');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('aria-hidden','true');path.setAttribute('d',icon[k]);el.append(path);return el}
for(const [n,k] of Object.entries({directory:'directory',prev:'back',next:'next',back:'back',all:'list',close:'close',blurFocus:'close'}))$(n).append(svg(k))
const embed=typeof location!=='undefined'&&/[?&]embed=phone\b/.test(location.search)
// 两份内置预设：结构相同的 9 个分组 + 21 个系统占位项，但年上版少一些条目、活人感分组完全不同，块序号也不同。
const PRESETS=[
 {id:'y',tag:'年下版',src:'source',K:'vertebra.nuo.2.0.y.v1',vivid:'年下活人感',file:'如果你懂得我2.0-年下版-白咪饭.nuopreset.json',
  alias:{0:'@来审查',6:'气泡多 · 软性',7:'气泡多 · 硬性',19:'默认 · 简短',20:'多气泡 · 简短',122:'软性气泡尾',123:'硬性气泡尾'}},
 {id:'s',tag:'年上版',src:'source-s',K:'vertebra.nuo.2.0.s.v1',vivid:'年上活人感',file:'如果你懂得我2.0-年上版-白咪饭.nuopreset.json',
  alias:{0:'@来审查',6:'气泡多 · 软性',7:'气泡多 · 硬性',19:'默认 · 简短',20:'多气泡 · 简短',28:'年上必开',112:'软性气泡尾',113:'硬性气泡尾'}}
]
const ACTIVE='vertebra.nuo.2.0.active'
const mk=['角色核心','世界书 · 越狱','世界书 · 高优先','内心状态','拟人化','关系','社交','用户档案','心智模型','长期记忆','记忆回顾','世界书 · 中优先','世界书 · 低优先','日程','健康','桥接','消息格式','时间感知','约束规则','思考预设','对话上下文']
const pad=n=>String(n).padStart(2,'0')
const shorten=s=>s.replace(/[［］\[\]：]/g,'').replace(/（(?:选开|建议开|必开|年下版|年上版|自由选择喜欢的|全部选开)）/g,'').replace(/^(必开|默认|年下版|年上版|气泡多)-/,'').replace(/[^\p{L}\p{N}（）@·\-\s]/gu,'').trim().replace(/^(年下版|年上版)-/,'')
let P,K,original,blocks,labels,groups,entries,records
function build(p){
 P=p;K=p.K
 original=JSON.parse($(p.src).textContent);blocks=original.blocks
 labels=['对话详细规则','反 AI 毒性行为','真人小细节',p.vivid,'特别板块','对话进阶 · 默认','对话进阶 · 多气泡','尾部气泡 · 默认','尾部气泡 · 多气泡','独立条目','系统占位项']
 groups=labels.map((name,g)=>({name,g,items:[],head:null}));entries=[];records=new Map()
 let gi=-1
 for(const [i,b] of blocks.entries()){
  if(b.type==='groupEnd'){gi=-1;continue}
  if(b.type==='group')gi=groups.findIndex(x=>!x.head)
  const g=b.type==='marker'?10:gi<0?9:gi,group=groups[g]
  const name=b.name?.trim()||mk[group.items.length]||b.key
  const e={i,g,b,n:group.items.length,name,key:b.key,caption:shorten(name)||name,def:b.enabled}
  if(p.alias[i])e.caption=p.alias[i]
  records.set(i,e)
  if(b.type==='group')group.head=e
  else {group.items.push(e);entries.push(e)}
 }
}
build(PRESETS[0])
const inHost=!!window.SC?.storage,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let group=3,page=0,master=true,night=false,autoTheme=true,view=[],selected=null,noteTimer,tipTimer,writeQ=Promise.resolve(),savedOK=true,loaded=false
const state=()=>({master,group,page,night:autoTheme?null:night,flags:Object.fromEntries([...records.values()].map(e=>[e.key,e.b.enabled]))})
function tip(msg){$('notice').textContent=msg;$('notice').hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>$('notice').hidden=true,2300)}
function persist(){
 if(!loaded)return
 const s=state()
 writeQ=writeQ.then(async()=>{if(inHost)await SC.storage.set(K,s);else localStorage.setItem(K,JSON.stringify(s));savedOK=true}).catch(()=>{savedOK=false;tip('当前环境无法保存，请导出预设备份')})
}
function theme(flag){night=!!flag;document.documentElement.classList.toggle('night',night);$('theme').replaceChildren(svg(night?'sun':'moon'));$('theme').setAttribute('aria-label',night?'切换日间模式':'切换夜间模式');document.querySelector('meta[name=theme-color]').content=night?'#101318':'#f5f3ed';refreshFilm()}
$('theme').onclick=()=>{autoTheme=false;theme(!night);persist()}
const groupsOn=g=>groups[g].head?.b.enabled!==false
const enabled=e=>master&&groupsOn(e.g)&&e.b.enabled
const total=g=>g.items.filter(v=>v.b.enabled).length
const counts=g=>pad(total(g))+' / '+pad(g.items.length)
const pageCount=()=>Math.ceil(groups[group].items.length/6)
function hint(s,ms=1850){
 clearTimeout(noteTimer)
 $('note').textContent=s||(!master?'预设已暂停 · 保留各条开关':!groupsOn(group)?'本组已暂停 · 点分组名可恢复':selected?'拖动取景框 · 再点名称查看原文':pageCount()>1?'点名称放大 · 上下滑动翻页':'点名称放大 · 点方框切换')
 if(s)noteTimer=setTimeout(()=>hint(),ms)
}
function feedback(e){
 const text=e.caption.slice(0,10)+(e.b.enabled?' 已开启':' 已关闭')
 hint(text)
 const u=view.find(v=>v.e===e)
 if(!reduce&&u&&!sheet.open&&master&&groupsOn(group)){fx={id:e.i,start:performance.now(),on:e.b.enabled};refreshFilm()}
}
function update(){
 for(const el of document.querySelectorAll('[data-switch]')){
  const e=records.get(+el.dataset.switch)
  el.setAttribute('aria-checked',String(e.b.enabled));el.title=e.name+(e.b.enabled?' · 已开启':' · 已关闭')
 }
 for(const u of view){
  u.pin.classList.toggle('enabled',enabled(u.e))
  u.pin.querySelector('i').textContent=u.e.b.enabled?'ON':'OFF'
 }
 $('master').setAttribute('aria-checked',String(master))
 $('masterName').textContent=master?'已启用':'已暂停'
 $('activeCount').querySelector('.stat').textContent=counts(groups[group])
 $('groupTitle').textContent=groups[group].name
 $('groupTitle').title=groups[group].head?.name||groups[group].name
 document.querySelectorAll('[data-cnt]').forEach(v=>v.textContent=counts(groups[+v.dataset.cnt]))
 $('pins').style.opacity=master&&groupsOn(group)?'1':'.66'
 refreshFilm()
}
function flip(e){e.b.enabled=!e.b.enabled;update();persist();feedback(e);if(sheet.open&&mode==='list')syncFilter();if(sheet.open&&mode==='dir')syncDir();if(sheet.open&&mode==='detail')$('detailStatus').textContent=e.b.enabled?'已开启':'已关闭'}
function sw(e){
 const x=make('button','sq');x.setAttribute('role','switch');x.setAttribute('aria-checked',String(e.b.enabled));x.setAttribute('aria-label',e.name);x.dataset.switch=e.i;x.onclick=()=>flip(e);return x
}
$('master').onclick=()=>{master=!master;persist();update();hint(master?'预设已恢复':'预设已暂停，原有选择已保留')}
function button(cls,label,fn){const el=make('button',cls,label);el.onclick=fn;return el}
function mount(g=group,pg=0){
 clearFocus(true);fx=null;group=(g+groups.length)%groups.length;page=Math.max(0,Math.min(pageCount()-1,pg))
 const list=groups[group].items.slice(page*6,page*6+6)
 $('pins').replaceChildren()
 view=list.map((e,i)=>{
  const pin=make('div','pin'),right=!!(i%2)
  pin.style[right?'right':'left']='var(--gap)'
  const bone=[1,4,6,9,12,15][i]
  const pct=[.155,.25,.39,.545,.71,.85][i]
  pin.style.top=pct*100+'%'
  const btn=button('focus','',()=>focusOn(e)),num=make('b','micro',pad(e.n+1))
  num.append(make('i'));btn.title=e.name;btn.setAttribute('aria-label','查看'+e.name)
  const word=make('span',e.caption.length>4?'small':'',e.caption)
  btn.append(num,word);pin.append(btn,sw(e));$('pins').append(pin)
  return {e,bone,pin,right,pct}
 })
 $('pager').replaceChildren()
 if(pageCount()>1){
  for(let i=-1;i<=pageCount();i++){
   let dir=i<0?-1:i===pageCount()?1:0
   const b=button(dir?'':'mark'+(page===i?' current':''),'',()=>goPage(dir?page+dir:i))
   b.setAttribute('aria-label',dir===1?'下一页':dir===-1?'上一页':'第'+(i+1)+'页')
   if(dir){b.disabled=dir<0?!page:page===pageCount()-1;b.append(svg(dir<0?'back':'next'))}
   else if(i===page)b.setAttribute('aria-current','page')
   $('pager').append(b)
  }
 }else $('pager').append(make('span','mono','01　/　01'))
 update();hint();resize();persist()
}
function goPage(p){if(p<0||p>=pageCount()){hint(p<0?'已是本组第一页':'已是本组最后一页');return}if(p!==page)mount(group,p)}
$('prev').onclick=()=>mount(group-1);$('next').onclick=()=>mount(group+1)
function clearFocus(quick=false){
 selected=null;targetZoom=0;panX=0;panY=0
 if(quick){zoom=0;focal=null}
 $('focusTools').hidden=true;$('pins').classList.remove('zoom')
 view.forEach(u=>u.pin.classList.remove('selected'));refreshFilm();hint()
}
function focusOn(e){
 if(selected===e){detail(e);return}
 clearFocus(true);focal=view.find(v=>v.e===e);if(!focal)return
 selected=e;targetZoom=1;focal.pin.classList.add('selected');$('pins').classList.add('zoom')
 $('focusTools').style.top=focal.pct>.66?'6px':'auto';$('focusTools').style.bottom=focal.pct>.66?'auto':'6px';$('readFocus').textContent=e.caption+' · 原文';$('focusTools').hidden=false;refreshFilm();hint()
}
$('readFocus').onclick=()=>{if(selected)detail(selected)}
$('blurFocus').onclick=()=>clearFocus()
const sheet=$('sheet'),scrollArea=$('scroll'),tools=$('tools')
let mode='',goBack=null,query='',range=-1,filter='all'
function panel(m,title,fn){
 mode=m;goBack=fn;$('back').hidden=!fn;$('heading').textContent=title
 tools.replaceChildren();scrollArea.replaceChildren();scrollArea.scrollTop=0
 if(!sheet.open)sheet.showModal()
}
function closeSheet(){sheet.close();mode='';refreshFilm();lastTime=0;hint()}
$('close').onclick=closeSheet;$('back').onclick=()=>goBack?.()
sheet.oncancel=ev=>{ev.preventDefault();goBack?goBack():closeSheet()}
sheet.onclick=ev=>{if(ev.target===sheet&&ev.clientY<sheet.getBoundingClientRect().top)closeSheet()}
function syncDir(){
 document.querySelectorAll('[data-gr]').forEach(n=>n.textContent=groupsOn(+n.dataset.gr)?'已启用':'已暂停')
}
function directory(){
 panel('dir','预设分组')
 let top=make('div','strip');top.append(button('plain','全部条目',()=>openList()),button('plain','切换预设',presetPanel),button('plain','预设与导出',info))
 tools.append(top)
 for(const g of groups){
 let row=make('div','slice'+(g.g===group?' active':'')),b=button('jump','',()=>{closeSheet();mount(g.g,g.g===group?page:0)})
 const label=make('span','entry',g.name),num=make('span','count',counts(g));num.dataset.cnt=g.g
 if(g.head){let tag=make('small');tag.dataset.gr=g.g;label.append(tag)}
 b.append(make('span','id',pad(g.g+1)),label,num);row.append(b);if(g.head)row.append(sw(g.head))
 scrollArea.append(row)
 }
 syncDir()
 scrollArea.append(make('p','para','点分组名切换骨骼视图。暂停分组会保留组内选择。独立条目和系统占位项按原文件单独管理。'))
}
$('directory').onclick=$('groupTitle').onclick=directory
function openList(g=-1,f='all'){query='';filter=f;range=g;showList()}
$('all').onclick=()=>openList();$('activeCount').onclick=()=>openList(group)
function option(v,s){const o=make('option','',s);o.value=v;return o}
function showList(y=0){
 panel('list','全部条目',directory)
 const q=make('input');q.type='search';q.id='query';q.placeholder='搜索名称、原文或备注';q.setAttribute('aria-label','搜索条目');q.value=query
 const ctrl=make('div');ctrl.id='controls'
 const a=make('select');a.id='range';a.setAttribute('aria-label','分组范围');a.append(option(-1,'所有分组'));for(let g of groups)a.append(option(g.g,g.name));a.value=range
 const b=make('select');b.id='filter';b.setAttribute('aria-label','开关筛选');b.append(option('all','全部状态'),option('on','已开启'),option('off','已关闭'),option('diff','有改动'));b.value=filter
 const count=make('span');count.id='sum';ctrl.append(a,b,count);tools.append(q,ctrl)
 const change=()=>{range=+a.value;filter=b.value;query=q.value;scrollArea.scrollTop=0;syncFilter()}
 a.onchange=b.onchange=q.oninput=change
 for(const e of entries){
 const row=make('div','slice');row.dataset.idx=e.i
 let btn=button('jump','',()=>{let top=scrollArea.scrollTop;detail(e,()=>showList(top))})
 const label=make('span','entry',e.name)
 label.append(make('small','',groups[e.g].name+' · '+pad(e.n+1)))
 btn.append(label);row.append(btn,sw(e));scrollArea.append(row)
 }
 const empty=make('p','para','没有匹配的条目，试试其他关键词或筛选条件。');empty.id='empty';scrollArea.append(empty)
 syncFilter();scrollArea.scrollTop=y
}
function syncFilter(){
 let n=0,c=0
 for(const row of scrollArea.querySelectorAll('[data-idx]')){
 let e=records.get(+row.dataset.idx)
 const match=(range<0||range===e.g)&&(filter==='all'||(filter==='diff'?e.def!==e.b.enabled:e.b.enabled===(filter==='on')))&&[e.name,e.key,e.b.content,e.b.note,e.b.thinkingCustom,groups[e.g].name].join(' ').toLowerCase().includes(query.trim().toLowerCase())
 row.hidden=!match;if(match){n++;if(e.b.enabled)c++}
 }
 $('empty').hidden=n>0;$('sum').textContent=c+' / '+n
}
function detail(e,back=null){
 panel('detail','条目原文',back)
 const s=make('div','slice'),title=make('div','entry',e.name),status=make('small','',e.b.enabled?'已开启':'已关闭')
 status.id='detailStatus';title.append(status);s.append(title,sw(e));tools.append(s)
 let nav=make('div','strip')
 nav.append(button('plain','定位到骨节',()=>{closeSheet();mount(e.g,Math.floor(e.n/6));focusOn(e)}),button('plain','恢复本条默认',()=>{if(e.b.enabled!==e.def)flip(e)}))
 scrollArea.append(make('div','caption',groups[e.g].name+'　/　'+pad(e.n+1)+'　 ·　默认'+(e.def?'开启':'关闭')),nav)
 if(!master||!groupsOn(e.g))scrollArea.append(make('p','rule','预设或所属分组已暂停。开启后将使用这里的选择。'))
 if(e.b.note)scrollArea.append(make('p','rule',e.b.note))
 const role=e.b.role||'system'
 scrollArea.append(make('p','para',role+'　·　'+e.key))
 if(e.b.type==='marker')scrollArea.append(make('p','rule','系统占位项。实际注入内容由支持该格式的聊天应用提供。'))
 if(e.b.content||e.b.thinkingCustom)scrollArea.append(make('div','full',e.b.content||e.b.thinkingCustom))
}
function exportData(){
 const content=JSON.stringify(original,null,2)
 if(inHost){
 const ta=make('textarea');ta.readOnly=true;ta.value=content;ta.setAttribute('aria-label','预设 JSON');scrollArea.prepend(ta);ta.focus();ta.select()
 scrollArea.prepend(make('p','rule','已生成完整预设。长按复制文本，可另存为 .nuopreset.json。'));scrollArea.scrollTop=0
 }else{
 const a=make('a');a.href=URL.createObjectURL(new Blob([content],{type:'application/json'}));a.download=P.file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
function info(){
 panel('info','预设与导出',directory)
 const changed=[...records.values()].filter(e=>e.b.enabled!==e.def).length
 scrollArea.append(make('div','caption','BUILT-IN   /   '+P.tag+'   /   ONLINE'),make('h3','',original.name),make('p','para',entries.filter(e=>e.b.type!=='marker').length+' 条自定义规则 · '+groups[10].items.length+' 个系统占位项 · '+groups.filter(g=>g.head).length+' 个原始分组。已改动 '+changed+' 个开关。'))
 let nav=make('div','strip');nav.append(button('plain','切换预设',presetPanel),button('plain','导出预设',exportData),button('plain','恢复原始设置',confirmReset));scrollArea.append(nav)
 scrollArea.append(make('p','rule',(savedOK?'当前选择保存在'+(inHost?'小手机的应用存储':'此浏览器')+'中。':'此环境无法持久保存，请导出预设。')+'这里的调整只用于试用，不会改动聊天设置。导出保留全部条目和原有顺序，总开关仅作用于此界面。'))
 scrollArea.append(make('h3','','交互说明'),make('p','para','触碰方框里的小开关可独立切换条目。轻触名称放大骨节，再点一次阅读原文。上下滑动骨骼区域可翻页。'),make('p','para','底部点分组名进入目录，点已开启数量查看本组清单。不同条目的开关互不联动，标注必开或二选一的条目也可以手动调整。'))
 scrollArea.append(make('div','caption','PARAMETERS'),make('p','para','频率惩罚 '+original.params.frequencyPenalty+'　存在惩罚 '+original.params.presencePenalty+'　Top P '+original.params.topP),make('p','para','原作  /  '+original.credits.map(c=>c.name).join('、')))
}
function confirmReset(){panel('reset','恢复原始设置',info);scrollArea.append(make('p','para','这会把所有分组和条目的开关还原到文件里的初始状态。'));let nav=make('div','strip');nav.append(button('plain','保留当前设置',info),button('plain','确认恢复',()=>{for(let e of records.values())e.b.enabled=e.def;master=true;clearFocus(true);update();persist();closeSheet();hint('已恢复内置预设')}));scrollArea.append(nav)}
$('info').onclick=()=>presetPanel()

/* ---------- 内置预设切换：每份预设各自保存开关、分组和页码 ---------- */
function readStore(key){return inHost?SC.storage.get(key):Promise.resolve(JSON.parse(localStorage.getItem(key)||'null'))}
function writeStore(key,v){return inHost?SC.storage.set(key,v):Promise.resolve(localStorage.setItem(key,JSON.stringify(v)))}
const summary={}
function rememberSummary(){summary[P.id]={on:entries.filter(e=>e.b.enabled).length,all:entries.length}}
async function peekSummary(p){
 if(p===P){rememberSummary();return summary[p.id]}
 if(summary[p.id])return summary[p.id]
 const data=JSON.parse($(p.src).textContent).blocks.filter(b=>b.type!=='groupEnd'&&b.type!=='group')
 let s=null;try{s=await readStore(p.K)}catch{}
 const on=data.filter(b=>typeof s?.flags?.[b.key]==='boolean'?s.flags[b.key]:b.enabled).length
 return summary[p.id]={on,all:data.length}
}
async function loadState(){
 let s=null
 try{s=await readStore(K)}catch{savedOK=false}
 master=true;group=3;page=0
 if(s&&typeof s==='object'){
  for(let e of records.values())if(typeof s.flags?.[e.key]==='boolean')e.b.enabled=s.flags[e.key]
  master=s.master!==false
  if(Number.isInteger(s.group)&&groups[s.group])group=s.group
  if(Number.isInteger(s.page))page=s.page
 }
 return s
}
function labelPreset(){
 $('presetTag').textContent='· '+P.tag
 document.title='预设 · 如果你懂得我 2.0 · '+P.tag
}
async function usePreset(id){
 const p=PRESETS.find(x=>x.id===id)||PRESETS[0]
 if(p===P&&loaded)return
 if(loaded){rememberSummary();await writeQ}
 loaded=false;clearFocus(true);if(sheet.open)closeSheet()
 build(p);labelPreset();await loadState()
 loaded=true;mount(group,page)
 writeStore(ACTIVE,p.id).catch(()=>{})
 hint('已切换到 '+p.tag,2200)
}
async function presetPanel(){
 panel('presets','内置预设',null)
 tools.append(make('p','para','两份预设各自记住开关、分组和页码，切换不会互相影响。'))
 for(const [k,p] of PRESETS.entries()){
  const cur=p===P,row=make('div','slice'+(cur?' active':'')),b=button('jump','',()=>{if(cur)closeSheet();else usePreset(p.id)})
  const label=make('span','entry','如果你懂得我 2.0 · '+p.tag),num=make('span','count','')
  label.append(make('small',cur?'cur':'',cur?'当前使用':'点按切换'))
  b.append(make('span','id',pad(k+1)),label,num);b.setAttribute('aria-label',(cur?'当前预设 ':'切换到 ')+p.tag);row.append(b);scrollArea.append(row)
  peekSummary(p).then(v=>{num.textContent=pad(v.on)+' / '+pad(v.all)})
 }
 let nav=make('div','strip');nav.append(button('plain','预设与导出',info),button('plain','预设分组',directory));scrollArea.append(nav)
}
if(embed){
 document.documentElement.classList.add('embed')
 const t=new URLSearchParams(location.search).get('theme');if(t)document.documentElement.dataset.scTheme=t==='night'?'dark':'light'
 const x=$('exitApp');x.hidden=false;x.append(svg('back'))
 x.onclick=()=>{writeQ.finally(()=>parent.postMessage('vertebra:close',location.origin))}
 addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.vertebraTheme&&autoTheme)theme(e.data.vertebraTheme==='night')})
}
