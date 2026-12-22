/* 商城 ·「我要开店」（window.scStoreOpen）
   全是手机里的模拟：证件都是填表后「办事大厅」各窗口审核、制证出来的虚拟文件，不收真实证件。
   入口：商城 我的 →「我要开店」。开店进度 5 步：实名认证(店主证) → 营业执照 → 类目资质 → 首件商品质检 → 保证金（从 银行 App 储蓄卡扣）→ 开业。
   办事大厅：A 实名核验台 / B 市场监管局（执照、食品许可）/ C 认证中心（3C）/ D 药监备案（化妆品）/ E 商标局·品牌方（商标/授权）/ F 质检机构（质检报告）。
   每件申请：填表 → 提交 → 取号 → 受理 → 审核 → 制证（模拟 20–60 秒，可加急），偶尔「补正」。
   数据：partitionsData.axsShop.store；银行：window.scBank（state.cards 'my' 储蓄卡）；上新：window.scItemGen；角色来逛店用 设置·对话 API（可关）。 */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const appEl=document.getElementById('moduleApp');if(!appEl)return;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const uid=p=>(p||'')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const money=n=>(Math.round((+n||0)*100)/100).toFixed(2);
const yuan=n=>{const s=money(n);return s.endsWith('.00')?s.slice(0,-3):s};
const cnDate=ts=>{const d=new Date(ts);return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`};
const dotDate=ts=>{const d=new Date(ts);return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())}`};
const hm=ts=>{const d=new Date(ts);return `${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const addY=(ts,y)=>{const d=new Date(ts);d.setFullYear(d.getFullYear()+y);return +d};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const sleep=ms=>new Promise(r=>setTimeout(r,RM()?0:ms));
const IG=()=>window.scItemGen&&window.scItemGen.__v?window.scItemGen:null;
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const myName=()=>{try{const d=window.scShell&&scShell.data?scShell.data():PD().chatShell;if(d&&d.profile&&d.profile.name)return d.profile.name}catch(e){}return (appData.account&&appData.account.name)||''};
const blocked=id=>{try{const d=window.scShell&&scShell.data?scShell.data():PD().chatShell;return !!(d&&Array.isArray(d.blocked)&&d.blocked.includes(id))}catch(e){return false}};
const CFG={speed:1,fix:.16,visitH:6};

/* ---------- 数据 ---------- */
function D(){const pd=PD();const s=pd.axsShop||(pd.axsShop={cart:[],orders:[],favs:[],checkin:''});let d=s.store;if(!d||typeof d!=='object')d=s.store={};
  ['apps','docs','items','orders','reviews'].forEach(k=>{if(!Array.isArray(d[k]))d[k]=[]});
  if(!d.visit||typeof d.visit!=='object')d.visit={on:true,last:0};if(!d.tut||typeof d.tut!=='object')d.tut={};if(!d.info||typeof d.info!=='object')d.info={};if(!d.tk||typeof d.tk!=='object')d.tk={};d.v=1;return d}
const hasDoc=k=>D().docs.some(x=>x.k===k);
const docOf=k=>D().docs.filter(x=>x.k===k).slice(-1)[0]||null;
const brandOK=()=>hasDoc('tm')||hasDoc('auth');

/* ---------- 证件 / 窗口 ---------- */
const CITY='星尘市';
const DOC={
 owner:{t:'店主证',en:'SHOP OWNER CERTIFICATE',org:'星尘商城 · 平台实名核验中心',seal:'星尘商城实名核验专用章',win:'A',dur:20},
 lic:{t:'营业执照',en:'BUSINESS LICENSE',org:CITY+'市场监督管理局',seal:CITY+'市场监督管理局',win:'B',dur:45},
 food:{t:'食品经营许可证',en:'FOOD BUSINESS LICENSE',org:CITY+'市场监督管理局',seal:CITY+'市场监督管理局',win:'B',dur:40},
 ccc:{t:'强制性产品认证证书',en:'CCC CERTIFICATE',org:CITY+'产品认证中心',seal:CITY+'产品认证中心',win:'C',dur:50},
 cosm:{t:'化妆品备案凭证',en:'COSMETICS FILING',org:CITY+'药品监督管理局',seal:CITY+'药品监督管理局备案专用章',win:'D',dur:40},
 tm:{t:'商标注册证',en:'TRADEMARK REGISTRATION',org:'商标局（模拟）',seal:'商标局商标注册专用章',win:'E',dur:60},
 auth:{t:'品牌授权书',en:'BRAND AUTHORIZATION',org:'品牌方',seal:'',win:'E',dur:30},
 qc:{t:'产品质量检验报告',en:'INSPECTION REPORT',org:CITY+'产品质量监督检验院',seal:CITY+'产品质量监督检验院检验专用章',win:'F',dur:35}};
const WIN={A:{n:'实名核验台',org:'星尘商城平台',ks:['owner'],d:'核对身份，发「店主证」'},B:{n:'市场监管局',org:CITY+'市场监督管理局',ks:['lic','food'],d:'营业执照 · 食品经营许可'},
 C:{n:'认证中心',org:CITY+'产品认证中心',ks:['ccc'],d:'电器数码 3C 认证'},D:{n:'药监备案',org:CITY+'药品监督管理局',ks:['cosm'],d:'美妆护肤 化妆品备案'},
 E:{n:'商标局 · 品牌方',org:'商标局 / 品牌方',ks:['tm'],d:'商标注册证 · 品牌授权书'},F:{n:'质检机构',org:CITY+'产品质量监督检验院',ks:['qc'],d:'送样检测，出质检报告'}};
const SVC={owner:'实名认证（领店主证）',lic:'营业执照登记',food:'食品经营许可',ccc:'3C 强制性认证',cosm:'普通化妆品备案',tm:'商标注册 / 品牌授权',qc:'产品送检（质检报告）'};
const SCOPE=[['食品','food'],['电器数码','ccc'],['美妆护肤','cosm'],['服饰鞋包',''],['家居百货',''],['文创礼品',''],['鲜花绿植','']];
const CAT_NEED={零食:'food',数码:'ccc',美妆:'cosm'};
const NEED_SCOPE={food:'食品',ccc:'电器数码',cosm:'美妆护肤'};
function reqDocs(){const d=D();if(!d.lic)return [];const L=[];(d.lic.scope||[]).forEach(s=>{const x=SCOPE.find(y=>y[0]===s);if(x&&x[1])L.push(x[1])});if(d.lic.brand)L.push('brand');return L}
const reqOK=k=>k==='brand'?brandOK():hasDoc(k);
const reqName=k=>k==='brand'?'商标注册证 或 品牌授权书':DOC[k].t;

/* ---------- 表单 ---------- */
const BANNED=['中国','中华','国家','国际','全国','最','第一','顶级','官方','特供'];
const FAMOUS=['苹果','华为','小米','香奈儿','迪奥','耐克','阿迪达斯','雅诗兰黛','兰蔻','apple','nike','chanel','dior','adidas','huawei','xiaomi'];
const TMCLS=['第3类 化妆品','第9类 电子产品','第16类 文具纸品','第21类 家居厨具','第25类 服装鞋帽','第29类 坚果零食','第30类 糕点糖果','第31类 鲜花绿植'];
const ridNo=()=>{const a='3501'+String(10+Math.floor(Math.random()*89))+(1988+Math.floor(Math.random()*15))+pad(1+Math.floor(Math.random()*12))+pad(1+Math.floor(Math.random()*28))+String(100+Math.floor(Math.random()*899));return a+'0123456789X'[Math.floor(Math.random()*11)]};
const rPhone=()=>'1'+[3,5,7,8,9][Math.floor(Math.random()*5)]+String(Math.floor(1e8+Math.random()*9e8)).slice(0,9);
function FORMS(k,item){const d=D(),L=d.lic||{},o=d.owner||{};
  return ({
  owner:{hint:'填一份模拟的身份信息，平台核验后发给你「店主证」。这里不需要、也请不要填写真实证件号。',fields:[
    {n:'name',l:'店主姓名',ph:'你的名字',v:myName()&&myName()!=='我'?myName():'',req:1},
    {n:'idno',l:'证件号（模拟）',ph:'18 位，点「生成」获得模拟号',gen:'idno',req:1},
    {n:'phone',l:'手机号',ph:'11 位手机号',gen:'phone',req:1},
    {n:'promise',l:'我承诺以上信息仅用于手机里的模拟开店',t:'check',req:1}]},
  lic:{hint:'登记一个营业主体。个体工商户手续最简单；公司要填注册资本。经营范围决定第 3 步要办哪些资质。',fields:[
    {n:'kind',l:'主体类型',t:'seg',opts:['个体工商户','有限责任公司'],v:'个体工商户'},
    {n:'name',l:'店铺名称（字号）',ph:'如 雾屿小铺',req:1},
    {n:'scope',l:'经营范围（可多选）',t:'chips',opts:SCOPE.map(x=>x[0]),req:1},
    {n:'brand',l:'会卖品牌商品（需要商标注册证或品牌授权书）',t:'check'},
    {n:'addr',l:'经营场所',ph:'如 星尘市 南湖路 18 号 2 楼',req:1},
    {n:'capital',l:'注册资本（公司填写）',ph:'如 10 万元',show:v=>v.kind==='有限责任公司',req:v=>v.kind==='有限责任公司'}]},
  food:{hint:'卖吃的需要它。线上小店一般选「预包装食品销售」。',fields:[
    {n:'items',l:'经营项目',t:'chips',opts:['预包装食品销售','散装食品销售','自制饮品','热食类制售'],v:['预包装食品销售'],req:1},
    {n:'store',l:'贮存条件',t:'seg',opts:['常温','冷藏冷冻'],v:'常温'},
    {n:'addr',l:'经营场所',v:L.addr||'',req:1},
    {n:'health',l:'从业人员已办理健康证明',t:'check',req:1}]},
  ccc:{hint:'电器、数码产品出厂前要过 3C 强制性认证。模拟里每个店铺办一次即可覆盖电器数码类目。',fields:[
    {n:'product',l:'产品名称',ph:'如 便携蓝牙音箱',req:1},{n:'model',l:'型号',ph:'如 XC-S1',req:1},
    {n:'rated',l:'额定参数',ph:'如 5V⎓2A 10W',req:1},{n:'maker',l:'生产者',ph:'工厂或品牌名称',v:L.name||'',req:1}]},
  cosm:{hint:'国产普通化妆品（保湿、清洁这类）上市前要备案。美白、防晒、祛斑属于「特殊化妆品」，要注册，这里办不了。',fields:[
    {n:'product',l:'产品名称',ph:'如 白茶保湿面霜',req:1},
    {n:'effect',l:'功效宣称',t:'chips',opts:['保湿','清洁','舒缓','修护','美白','防晒','祛斑'],v:['保湿'],req:1},
    {n:'inci',l:'全成分（按含量从高到低）',t:'area',ph:'水、甘油、丁二醇、角鲨烷…',req:1},
    {n:'std',l:'执行标准',v:'Q/XC 0001-2026',req:1}]},
  tm:{hint:'卖品牌货要证明你有权用这个牌子：自己的牌子去注册商标；别人的牌子找品牌方要授权书。',fields:[
    {n:'mode',l:'办理方式',t:'seg',opts:['注册自有商标','品牌方授权'],v:'注册自有商标'},
    {n:'brand',l:'品牌名',ph:'如 雾屿',v:L.name?L.name.replace(/(小铺|小店|店铺|旗舰店|工作室|商行|有限公司)$/,''):'',req:1},
    {n:'cls',l:'核定使用类别',t:'select',opts:TMCLS,v:TMCLS[0]},
    {n:'holder',l:'品牌方名称（授权时填写）',ph:'如 雾屿化妆品有限公司',show:v=>v.mode==='品牌方授权',req:v=>v.mode==='品牌方授权'}]},
  qc:{hint:'每件商品上架前，把样品寄给质检机构检测，合格后拿到质检报告才能卖。',fields:[
    {n:'item',l:'送检商品',t:'select',opts:d.items.filter(x=>!x.qc).map(x=>x.id),lab:id=>{const x=d.items.find(y=>y.id===id);return x?x.name:id},v:item||'',req:1},
    {n:'n',l:'样品数量',t:'seg',opts:['2 件','3 件','5 件'],v:'3 件'},
    {n:'way',l:'送样方式',t:'seg',opts:['快递送样','上门取样'],v:'快递送样'}]}})[k]}
/* 必须补正的规则（返回原因） */
function rule(k,v){
  if(k==='lic'){const w=BANNED.find(b=>String(v.name||'').includes(b));if(w)return `店名含有限制性用语「${w}」，按名称登记规定不能使用，请修改店名后补正`;
    if(!/\d+\s*号/.test(v.addr||''))return '经营场所需要写到门牌号（例如「18 号」），请补充完整后补正'}
  if(k==='food'&&(v.items||[]).includes('热食类制售'))return '「热食类制售」需要后厨现场核查，线上小店请去掉这一项后补正';
  if(k==='ccc'&&!/\d\s*(V|伏)/i.test(v.rated||''))return '额定参数需要写明电压（例如 5V 或 220V~），请补正';
  if(k==='cosm'){const s=(v.effect||[]).find(x=>['美白','防晒','祛斑'].includes(x));if(s)return `「${s}」属于特殊化妆品，要走注册而不是备案。请去掉这项功效后补正`}
  if(k==='tm'&&v.mode==='注册自有商标'){const b=String(v.brand||'').toLowerCase().replace(/\s/g,'');const f=FAMOUS.find(x=>b.includes(x));if(f)return `与已注册商标「${f}」近似，不能注册。请换一个品牌名，或改为「品牌方授权」后补正`}
  return ''}
const RAND={owner:'核验短信没有送达，请确认手机号无误后补正',lic:'经营场所说明缺少房屋用途，请确认地址后再次提交',food:'健康证明有效期未填写清楚，请确认后补正',ccc:'型号与产品铭牌描述不一致，请核对型号后补正',
  cosm:'全成分需按含量从高到低排列，请检查顺序后补正',tm:'商品项目名称不规范，请确认类别后补正',qc:'样品在运输中包装破损，需要重新寄送样品'};

/* ---------- 申请 ---------- */
function frac(a){if(a.st==='done')return 1;if(a.st==='fix')return a.fixAt||.45;return Math.max(0,Math.min(1,(Date.now()-a.start)/a.dur))}
const STG=[['受理',0],['审核',.15],['制证',.75]];
const stIdx=f=>f>=.75?2:f>=.15?1:0;
const eta=a=>Math.max(0,Math.ceil((a.dur*(1-frac(a)))/1000));
function ticketNo(w){const d=D();d.tk[w]=(d.tk[w]||20+hsh(w+Date.now())%30)+1;return w+pad(d.tk[w]).padStart(3,'0')}
function submit(k,v,opt){opt=opt||{};const d=D();
  if(opt.fixId){const a=d.apps.find(x=>x.id===opt.fixId);if(!a)return null;a.form=v;a.st='run';a.fixed=(a.fixed||0)+1;a.fix=null;a.start=Date.now()-.3*a.dur;a.resub=Date.now();save();return a}
  const r=rule(k,v);const rand=!r&&Math.random()<CFG.fix;const dur=Math.round(DOC[k].dur*1000*(.85+Math.random()*.3)/Math.max(.05,CFG.speed));
  const a={id:uid('ap'),k,win:DOC[k].win,form:v,ticket:ticketNo(DOC[k].win),ts:Date.now(),start:Date.now(),dur,st:'run',rush:false,fixed:0,will:r||(rand?RAND[k]:''),item:k==='qc'?v.item:null};
  d.apps.unshift(a);if(k==='qc'){const it=d.items.find(x=>x.id===v.item);if(it)it.qcApp=a.id}save();return a}
function rush(a){if(a.rush||a.st==='done')return;const f=frac(a);a.rush=true;const nd=Math.max(4000,Math.round(a.dur/3));a.start=Date.now()-f*nd;a.dur=nd;save()}
function serial(k,seed){const h=n=>{let s='';let x=hsh(seed+n);for(let i=0;i<n;i++){s+=String(x%10);x=Math.floor(x/10)||hsh(s+seed)}return s};
  const A='0123456789ABCDEFGHJKLMNPQRTUWXY';const al=n=>{let s='',x=hsh(seed);for(let i=0;i<n;i++){s+=A[x%A.length];x=hsh(s+seed+i)}return s};
  return ({owner:'XC-SO-'+new Date().getFullYear()+'-'+h(6),lic:'9235'+'0100'+al(10),food:'JY1'+'3501'+h(9),ccc:new Date().getFullYear()+'0109'+h(8),cosm:'星妆网备字'+new Date().getFullYear()+h(6),tm:'第 '+(6+hsh(seed)%3)+h(7)+' 号',auth:'SQ-'+h(8),qc:'XC-QJ'+new Date().getFullYear()+'-'+h(5)})[k]||h(10)}
function issue(a){const d=D();const v=a.form||{};let k=a.k;if(k==='tm'&&v.mode==='品牌方授权')k='auth';const now=Date.now(),L=d.lic||{},o=d.owner||{};
  const doc={id:uid('dc'),k,app:a.id,ts:now,serial:serial(k,a.id),org:k==='auth'?(v.holder||'品牌方'):DOC[k].org};
  const mask=s=>{s=String(s||'');return s.length>8?s.slice(0,3)+'*'.repeat(Math.max(4,s.length-7))+s.slice(-4):s};
  if(k==='owner'){d.owner={name:v.name,idno:v.idno,phone:v.phone};doc.rows=[['店主姓名',v.name],['证件号码',mask(v.idno)],['手机号码',mask(v.phone)],['核验方式','平台实名核验（模拟）'],['有效期限','长期']];doc.big=v.name}
  else if(k==='lic'){d.lic={kind:v.kind,name:v.name,scope:v.scope||[],brand:!!v.brand,addr:v.addr,capital:v.capital||''};if(!d.info.name)d.info.name=v.name;
    doc.code=doc.serial;doc.rows=[['名　　称',v.name],['类　　型',v.kind==='有限责任公司'?'有限责任公司（自然人独资）':'个体工商户'],[v.kind==='有限责任公司'?'法定代表人':'经 营 者',o.name||myName()||'店主'],
      v.kind==='有限责任公司'?['注册资本',v.capital||'—']:null,['经营范围',(v.scope||[]).join('、')+(v.brand?'、品牌商品':'')+' 网络销售（依法须经批准的项目，经相关部门批准后方可开展经营活动）'],['经营场所',v.addr],['成立日期',cnDate(now)]].filter(Boolean)}
  else if(k==='food'){doc.rows=[['经营者名称',L.name||'—'],['社会信用代码',(docOf('lic')||{}).serial||'—'],['经营项目',(v.items||[]).join('、')],['贮存条件',v.store],['经营场所',v.addr],['有效期至',cnDate(addY(now,5))]]}
  else if(k==='ccc'){doc.rows=[['产品名称',v.product],['型号规格',v.model],['额定参数',v.rated],['生 产 者',v.maker],['认证依据','GB 4943.1（模拟）'],['有效期至',cnDate(addY(now,5))]]}
  else if(k==='cosm'){doc.rows=[['产品名称',v.product],['功效宣称',(v.effect||[]).join('、')],['备 案 人',L.name||o.name||'—'],['执行标准',v.std],['备案日期',cnDate(now)]]}
  else if(k==='tm'){doc.big=v.brand;doc.rows=[['核定使用商品',v.cls],['注 册 人',L.name||o.name||'—'],['注册有效期',cnDate(now)+' 至 '+cnDate(addY(now,10))]]}
  else if(k==='auth'){doc.big=v.brand;doc.rows=[['授 权 方',v.holder],['被授权方',L.name||o.name||'—'],['授权品牌',v.brand],['授权范围','线上店铺销售（'+v.cls.replace(/^第\d+类\s*/,'')+'）'],['授权期限',cnDate(now)+' 至 '+cnDate(addY(now,1))]]}
  else if(k==='qc'){const it=d.items.find(x=>x.id===a.item)||{};doc.item=a.item;doc.big='合格';
    const std={零食:'GB 7099 / GB 2762（模拟）',数码:'GB 4943.1（模拟）',美妆:'化妆品安全技术规范（模拟）',服饰:'GB 18401（模拟）',家居:'GB/T 3920（模拟）',鲜花:'GB/T 18247（模拟）'}[it.cat]||'GB/T 2828.1 抽样检验（模拟）';
    doc.rows=[['样品名称',it.name||'—'],['商品类目',it.cat||'—'],['委 托 方',L.name||'—'],['样品数量',v.n],['检验依据',std],['检验日期',cnDate(now)]];if(it.id){it.qc=doc.id;it.st=it.st==='live'?'live':'ready'}}
  d.docs.push(doc);a.st='done';a.docId=doc.id;a.doneAt=now;save();return doc}
function tick(){const d=D();let ch=[];d.apps.forEach(a=>{if(a.st!=='run')return;const f=frac(a);
  if(a.will&&!a.fixed&&f>=.45){a.st='fix';a.fixAt=.45;a.fix={reason:a.will,at:Date.now()};ch.push(['fix',a]);return}
  if(f>=1){issue(a);ch.push(['done',a])}});if(ch.length)save();return ch}

/* ---------- 银行 ---------- */
const BK=()=>window.scBank&&window.scBank.state?window.scBank:null;
const myCard=()=>{const b=BK();try{return b?b.state.cards.find(c=>c.id==='my'):null}catch(e){return null}};
const bal=()=>{const c=myCard();return c?+c.bal||0:null};
function income(amt,title){const b=BK(),c=myCard();if(!b||!c||!(amt>0))return false;c.bal=+(c.bal+amt).toFixed(2);
  try{b.state.tx.unshift({id:uid(),ts:Date.now(),card:'my',title,amt:+(+amt).toFixed(2),cat:'pay'});if(b.state.tx.length>400)b.state.tx.length=400}catch(e){}
  try{b.notify('店铺收入 ¥'+money(amt),title,'card:my',true)}catch(e){save()}return true}
function depositAmt(){const L=D().lic||{};let n=L.kind==='有限责任公司'?1000:500;(L.scope||[]).forEach(s=>{if(s==='食品'||s==='美妆护肤')n+=500;if(s==='电器数码')n+=300});if(L.brand)n+=200;return n}

/* ---------- 证件渲染 ---------- */
const GUI={};
function guilloche(w,h){const key=w+'x'+h;if(GUI[key])return GUI[key];const m=10,pts=[],per=2*(w+h-4*m);
  const at=t=>{let s=t*per;const W=w-2*m,H=h-2*m;if(s<W)return [m+s,m,0,1];s-=W;if(s<H)return [w-m,m+s,-1,0];s-=H;if(s<W)return [w-m-s,h-m,0,-1];s-=W;return [m,h-m-s,1,0]};
  let P='';for(let j=0;j<4;j++){let p='';const N=900;for(let i=0;i<=N;i++){const t=i/N;const [x,y,nx,ny]=at(t);const a=2.6*Math.sin(t*Math.PI*2*96+j*1.3)+1.4*Math.sin(t*Math.PI*2*31-j);p+=(i?'L':'M')+(x+nx*(a+2)).toFixed(1)+' '+(y+ny*(a+2)).toFixed(1)}P+=`<path d="${p}Z"/>`}
  let R='';[[m+16,m+16],[w-m-16,m+16],[m+16,h-m-16],[w-m-16,h-m-16]].forEach(([cx,cy])=>{let p='';for(let i=0;i<=360;i++){const t=i/360*Math.PI*2*7;const r=9+4*Math.cos(t*13/7);p+=(i?'L':'M')+(cx+r*Math.cos(t)).toFixed(1)+' '+(cy+r*Math.sin(t)).toFixed(1)}R+=`<path d="${p}"/>`});
  return GUI[key]=`<svg class="so-gui" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${P}${R}<rect x="${m+7}" y="${m+7}" width="${w-2*m-14}" height="${h-2*m-14}" rx="2"/></svg>`}
function dotcode(seed,n){n=n||21;const c=7;let s=`<svg class="so-qr" viewBox="0 0 ${n} ${n}" aria-hidden="true">`;const fin=(x,y)=>`<rect x="${x}" y="${y}" width="${c}" height="${c}" class="o"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
  let x=hsh(seed);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if((i<8&&j<8)||(i<8&&j>n-9)||(i>n-9&&j<8))continue;x=(x*1103515245+12345)&0x7fffffff;if(x%7<3)s+=`<circle cx="${j+.5}" cy="${i+.5}" r=".42"/>`}
  return s+fin(0,0)+fin(n-c,0)+fin(0,n-c)+'</svg>'}
function stamp(text,sub,id){const t=String(text||'').slice(0,18);const pid='sop'+(id||hsh(t));
  return `<svg class="so-seal" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="${pid}" d="M18 54 A32 32 0 1 1 82 54"/></defs><g filter="url(#so-ink)"><circle cx="50" cy="50" r="44" fill="none" stroke-width="3.6"/><circle cx="50" cy="50" r="40" fill="none" stroke-width=".8"/>
   <text font-size="${t.length>14?8.4:t.length>11?9.6:10.6}" letter-spacing="${t.length>14?.2:.8}"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${E(t)}</textPath></text>
   <path d="M50 35l3.5 10.8h11.3l-9.2 6.7 3.5 10.8-9.1-6.7-9.2 6.7 3.5-10.8-9.1-6.7h11.3z"/>${sub?`<text x="50" y="78" font-size="7.4" text-anchor="middle" letter-spacing="1">${E(sub)}</text>`:''}</g></svg>`}
function cert(doc,opt){opt=opt||{};const k=DOC[doc.k]||{};const d=D();const sealT=doc.k==='auth'?(doc.org||'品牌方')+' 授权专用章':k.seal;
  const title=k.t.length<=4?k.t.split('').join(' '):k.t;const big=doc.k==='qc'?`<div class="so-cbig qc">检验结论 <b>合 格</b></div>`:doc.big&&['tm','auth'].includes(doc.k)?`<div class="so-cbig tm">${E(doc.big)}</div>`:'';
  return `<div class="so-cert k-${doc.k} ${opt.cls||''}" data-doc="${doc.id}">${guilloche(300,420)}<div class="so-cin">
    <div class="so-ctop"><span>№ ${E(doc.k==='lic'?'S'+String(hsh(doc.serial)).slice(0,10):doc.serial)}</span><span>${k.en}</span></div>
    ${doc.k==='lic'?`<div class="so-ccode"><i>统一社会信用代码</i><b>${E(doc.serial)}</b></div>`:''}
    <h3 class="so-ct">${E(title)}</h3>${doc.k==='lic'?'<p class="so-cs">（副本）</p>':doc.k==='qc'?`<p class="so-cs">委托检验 · 共 1 页</p>`:''}
    ${big}<dl class="so-crows">${(doc.rows||[]).map(r=>`<div><dt>${E(r[0])}</dt><dd>${E(r[1])}</dd></div>`).join('')}</dl>
    <div class="so-cfoot">${dotcode(doc.serial)}<div class="so-corg"><span>${doc.k==='qc'?'检验机构':doc.k==='auth'?'授权方':doc.k==='owner'?'核验机构':'发证机关'}</span><b>${E(doc.org)}</b><i>${cnDate(doc.ts)}</i></div>
    <div class="so-sealw ${opt.unsealed?'pending':''}">${stamp(sealT,doc.k==='qc'?'检验专用':doc.k==='lic'?'登记机关':'',doc.id)}</div></div>
    <p class="so-cnote">本证件为手机内模拟开店游戏生成，不具任何法律效力</p></div></div>`}

/* ---------- 新手说明 ---------- */
const HELP={
 1:{t:'第 1 步 · 实名认证',p:['开店前，平台要先知道「谁是店主」。','去办事大厅 A 窗口「实名核验台」，填名字、模拟证件号和手机号，提交后约 20 秒发给你一张「店主证」。','证件号点「生成」就行，这是游戏里的模拟号，不要填真实的。'],w:'A'},
 2:{t:'第 2 步 · 营业执照',p:['营业执照是店铺的「身份证」，由市场监督管理局发。','个体工商户：一个人开小店，最简单。有限责任公司：要多填注册资本，保证金也更高。','店名不能用「中国、国际、最、第一、官方」这类词；经营场所要写到门牌号，不然会被要求补正。','经营范围勾了什么，第 3 步就要办对应的资质。'],w:'B'},
 3:{t:'第 3 步 · 类目资质',p:['有些东西国家管得更严，卖之前要额外许可：','卖吃的 → 食品经营许可证（B 市场监管局）','卖电器数码 → 3C 认证证书（C 认证中心）','卖美妆护肤 → 化妆品备案凭证（D 药监备案）','卖品牌货 → 商标注册证（自己的牌子）或 品牌授权书（别人的牌子）（E 商标局 · 品牌方）','经营范围里只有服饰、家居、文创、鲜花的话，这一步自动完成。'],w:'B'},
 4:{t:'第 4 步 · 首件商品质检',p:['每件商品上架前都要有一份「质检报告」，证明它是合格的。','先添加一件商品（自己填，或用关键词生成），再去 F「质检机构」送样，约 35 秒出报告。','以后每上新一件，都要单独送检。'],w:'F'},
 5:{t:'第 5 步 · 缴纳保证金',p:['平台会从你的「银行」App 储蓄卡里冻结一笔保证金，用来保障买家权益。','个体户 ¥500 起，公司 ¥1000 起；卖食品、美妆、电器、品牌货会多一点。','余额不够的话，先去银行 App 里看看，或者让 TA 给你转一点。']},
 qc:{t:'产品合格证 / 质检报告',p:['质检报告由质检机构出具：你寄样品，他们按国家标准检测，合格后出报告。','没有质检报告的商品不能上架。']},
 hall:{t:'办事大厅怎么用',p:['所有证件都在这里办。每个窗口负责不同的事，点「办理」填表就行。','提交后会打印一张取号单，然后依次「受理 → 审核 → 制证」，大约 20–60 秒，着急可以点「加急」。','偶尔会被要求「补正」：按提示改一下再提交，进度会接着走。','制证完成后点「领取证件」，证件会收进「店铺档案」。']}};
const GUIDE=[['owner','店主证','证明你是这家店的店主。','A 实名核验台','约 20 秒'],['lic','营业执照','店铺的「身份证」，写着店名、类型、经营范围。','B 市场监管局','约 45 秒'],
 ['food','食品经营许可证','卖零食、饮品等吃的东西要有它。','B 市场监管局','约 40 秒'],['ccc','3C 认证证书','电器、数码类产品的强制性安全认证。','C 认证中心','约 50 秒'],
 ['cosm','化妆品备案凭证','普通护肤品、彩妆上市前的备案。美白防晒属于特殊化妆品，办不了备案。','D 药监备案','约 40 秒'],['tm','商标注册证 / 品牌授权书','卖品牌货时证明你能用这个牌子。','E 商标局 · 品牌方','约 30–60 秒'],
 ['qc','质检报告','每件商品上架前都要。寄样品 → 检测 → 出报告。','F 质检机构','约 35 秒']];

/* 导出给后面的部分 */
window.__so={D,hasDoc,docOf,brandOK,DOC,WIN,SVC,SCOPE,CAT_NEED,NEED_SCOPE,reqDocs,reqOK,reqName,FORMS,rule,submit,rush,frac,STG,stIdx,eta,tick,issue,BK,myCard,bal,income,depositAmt,cert,stamp,dotcode,HELP,GUIDE,CFG,
  E,save,toast,uid,hsh,money,yuan,hm,dotDate,cnDate,RM,sleep,IG,chars,short,myName,blocked,ridNo,rPhone,appEl,PD};
})();

/* ================= 界面 ================= */
(function(){
'use strict';
const S=window.__so;if(!S)return;
const {D,hasDoc,docOf,brandOK,DOC,WIN,SVC,SCOPE,CAT_NEED,reqDocs,reqOK,reqName,FORMS,rule,submit,rush,frac,STG,stIdx,eta,tick,BK,myCard,bal,income,depositAmt,cert,HELP,GUIDE,CFG,
  E,save,toast,uid,hsh,money,yuan,hm,dotDate,cnDate,RM,sleep,IG,chars,short,myName,blocked,ridNo,rPhone,appEl}=S;
const IC={back:'<path d="M15 5l-7 7 7 7"/>',fold:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 10.5h17"/>',
 q:'<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1.9-1.1 1.7v.4"/><circle cx="12" cy="16.6" r=".7" class="f"/>',
 hall:'<path d="M3.5 9.5L12 4l8.5 5.5M5.5 10v8M9.8 10v8M14.2 10v8M18.5 10v8M3.5 20h17"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',bolt:'<path d="M13 3L5 13.5h6L10 21l9-11h-6z"/>',
 edit:'<path d="M5 19h4L19 9l-4-4L5 15z"/>',store:'<path d="M4 9.5L5.5 4h13L20 9.5M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5M5.5 12v8h13v-8"/>',
 book:'<path d="M5 4.5h5.5A2.5 2.5 0 0 1 13 7v13a2 2 0 0 0-2-2H5zM19 4.5h-3.5A2.5 2.5 0 0 0 13 7"/><path d="M19 4.5V18h-6"/>',spark:'<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/>',
 people:'<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.7-3.2 2.8-4.8 5.5-4.8s4.8 1.6 5.5 4.8"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M15.5 14.3c2.4 0 4.2 1.4 5 4.2"/>',
 card:'<rect x="3.5" y="6" width="17" height="12" rx="2.2"/><path d="M3.5 10h17M7 14.5h3"/>',box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
 flag:'<path d="M6 21V4M6 4.5h11l-2.5 4 2.5 4H6"/>',star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',doc:'<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 12h6M9 15.5h6"/>'};
const ic=(k,c)=>`<svg class="so-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;
const CATN=['鲜花','礼物','数码','服饰','美妆','零食','家居','书籍'];
const PICS=['g2','lily','redrose','musicbox','teddy','earbuds','instax','speaker','scarf','cardigan','lipstick','handcream','perfume','macaron','truffle','cookies','nuts','mug','lamp','vase','cushion','notebook','poetry','g9','g7'];
function pool(){try{if(window.scShop&&scShop.lib)return scShop.lib()}catch(e){}try{return scShop.products().filter(p=>!p.gen).flatMap(p=>p.imgs.map(u=>({src:u,text:p.name+' '+p.desc+' '+p.cat,cat:p.cat})))}catch(e){return PICS.map(k=>({src:'assets/shop/'+k+'.webp',text:k,cat:''}))}}
function picks(q,cat,n){const ig=IG(),P=pool(),used=new Set(),L=[];if(!ig)return P.slice(0,n).map(x=>x.src);for(let i=0;i<n;i++){const s=ig.lib(P,q||cat||'礼物',cat,used);if(s&&!L.includes(s))L.push(s)}return L}
const isrc=v=>{const ig=IG();return ig?ig.src(v):v};

let R=null,BODY=null,SH=null,TM=0,busy=0,coach=null;const V={v:'home',arg:null,stack:[],tab:'items',anim:null,vis:0};
const vp=()=>document.getElementById('phoneViewport');
function reveal(el,mid,smooth){if(!el||!BODY||!BODY.contains(el))return;const t=el.getBoundingClientRect().top-BODY.getBoundingClientRect().top+BODY.scrollTop-(mid?Math.max(8,(BODY.clientHeight-el.offsetHeight)/2):10);
  try{BODY.scrollTo({top:Math.max(0,t),behavior:smooth&&!RM()?'smooth':'auto'})}catch(e){BODY.scrollTop=t}}
function ensureDefs(){if(document.getElementById('so-defs'))return;const s=document.createElement('div');s.id='so-defs';s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  s.innerHTML=`<svg width="0" height="0"><defs><filter id="so-ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="3" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.55" result="ma"/><feComposite in="d" in2="ma" operator="in"/></filter></defs></svg>`;document.body.appendChild(s)}
function open(view,arg){ensureDefs();if(!R){R=document.createElement('div');R.className='so-root';R.innerHTML=`<header class="so-nav"><button type="button" class="so-nb" data-a="back" aria-label="返回">${ic('back')}</button><b class="so-title"></b><div class="so-nr"><button type="button" class="so-nb" data-a="ctxhelp" aria-label="说明">${ic('q')}</button><button type="button" class="so-nb so-fold" data-a="docs" aria-label="店铺档案">${ic('fold')}<em></em></button></div></header><div class="so-body"></div>`;
    appEl.appendChild(R);BODY=R.querySelector('.so-body');R.addEventListener('click',onClick);R.addEventListener('change',onChange)}
  const pt=getComputedStyle(appEl).paddingTop;R.style.setProperty('--so-top',pt);
  V.stack=[];V.v=view||(D().open?'shop':'home');V.arg=arg||null;V.vis=0;render();requestAnimationFrame(()=>R&&R.classList.add('on'));clearInterval(TM);TM=setInterval(live,500)}
function close(now){clearInterval(TM);closeSheet(true);endCoach();if(!R)return;const r=R;R=null;BODY=null;if(now||RM()){r.remove()}else{r.classList.remove('on');setTimeout(()=>r.remove(),300)}
  try{if(window.scShop&&scShop.render)scShop.render()}catch(e){}}
try{new MutationObserver(()=>{if(R&&!appEl.classList.contains('open'))close(true)}).observe(appEl,{attributes:true,attributeFilter:['class']})}catch(e){}
const prevOpen=window.openModuleApp;if(typeof prevOpen==='function')window.openModuleApp=function(){if(R)close(true);return prevOpen.apply(this,arguments)};
function go(v,arg){V.stack.push({v:V.v,arg:V.arg,top:BODY?BODY.scrollTop:0});V.v=v;V.arg=arg==null?null:arg;closeSheet(true);render();if(BODY)BODY.scrollTop=0}
function back(){if(coach)return endCoach(true);if(SH)return closeSheet();const s=V.stack.pop();if(!s)return close();V.v=s.v;V.arg=s.arg;render();if(BODY)BODY.scrollTop=s.top||0}
const TITLES={home:'我要开店',hall:'办事大厅',app:'办件进度',docs:'店铺档案',doc:'证件',shop:'我的店铺'};
function render(){if(!R)return;const f={home,hall,app:appView,docs,doc:docView,shop}[V.v]||home;R.dataset.v=V.v;
  R.querySelector('.so-title').textContent=V.v==='shop'?(D().info.name||'我的店铺'):V.v==='doc'?((DOC[(D().docs.find(x=>x.id===V.arg)||{}).k]||{}).t||'证件'):TITLES[V.v]||'';
  fold();BODY.innerHTML=f()||'';BODY.querySelectorAll('img').forEach(im=>{im.addEventListener('error',()=>im.classList.add('bad'),{once:true})});const a=V.anim;V.anim=null;post(a)}
function fold(){if(!R)return;const n=D().docs.length;const em=R.querySelector('.so-fold em');em.textContent=n||'';em.hidden=!n}

/* ---------- 步骤 ---------- */
const lastApp=k=>D().apps.find(a=>a.k===k&&a.st!=='done')||null;
const appK=k=>k==='brand'?'tm':k;
function liveBar(a){return `<span class="so-mini" data-live="${a.id}"><i style="width:${Math.round(frac(a)*100)}%"></i></span>`}
const appTxt=a=>a.st==='fix'?'需要补正':`${STG[stIdx(frac(a))][0]}中 · ${Math.round(frac(a)*100)}%`;
function steps(){const d=D(),L=[];
  const one=(n,t,k,doneSub)=>{if(hasDoc(k))return {n,t,st:'done',sub:doneSub};const a=lastApp(k);if(a)return {n,t,st:a.st==='fix'?'fix':'run',sub:`${WIN[a.win].n} · <b data-live-t="${a.id}">${appTxt(a)}</b>`,bar:a,act:['app',a.id,a.st==='fix'?'去补正':'查看']};return {n,t,st:'todo',sub:'去 '+DOC[k].win+' '+WIN[DOC[k].win].n+' 办理',act:['apply',k,'去办理']}};
  L.push(one(1,'实名认证','owner','店主证 · '+E((d.owner||{}).name||'')));
  const s2=one(2,'营业执照','lic','营业执照 · '+E((d.lic||{}).name||''));if(L[0].st!=='done'){s2.st='lock';s2.sub='先完成实名认证';s2.act=null;s2.bar=null}L.push(s2);
  const rq=reqDocs();const s3={n:3,t:'类目资质'};if(!hasDoc('lic')){s3.st='lock';s3.sub='领到营业执照后，按经营范围办理'}
  else if(!rq.length){s3.st='done';s3.sub='当前经营范围无需额外资质'}
  else{s3.rows=rq.map(k=>{const ok=reqOK(k),a=lastApp(appK(k));return {k,ok,a,name:reqName(k)}});s3.st=s3.rows.every(r=>r.ok)?'done':s3.rows.some(r=>r.a&&r.a.st==='fix')?'fix':s3.rows.some(r=>r.a)?'run':'todo';
    s3.sub=s3.st==='done'?s3.rows.map(r=>r.name.split(' ')[0]).join(' · '):`需要 ${s3.rows.filter(r=>!r.ok).length} 项`}
  L.push(s3);
  const s4={n:4,t:'首件商品质检'};const q=d.items.slice().reverse().find(x=>x.qc);
  if(s3.st!=='done'){s4.st='lock';s4.sub='类目资质齐全后，准备第一件商品'}
  else if(q){s4.st='done';s4.sub='质检合格 · '+E(q.name)}
  else{const it=d.items.find(x=>x.qcApp&&D().apps.some(a=>a.id===x.qcApp&&a.st!=='done'));const a=it&&d.apps.find(x=>x.id===it.qcApp);
    if(a){s4.st=a.st==='fix'?'fix':'run';s4.sub=`${E(it.name)} · <b data-live-t="${a.id}">${appTxt(a)}</b>`;s4.bar=a;s4.act=['app',a.id,a.st==='fix'?'去补正':'查看']}
    else if(d.items.length){const x=d.items[0];s4.st='todo';s4.sub=`已添加「${E(x.name)}」，把样品寄去质检`;s4.act=['apply','qc','去送检',x.id]}
    else{s4.st='todo';s4.sub='添加一件要卖的商品（可用关键词生成）';s4.act=['additem','','添加商品']}}
  L.push(s4);
  const s5={n:5,t:'缴纳保证金'};if(s4.st!=='done'){s5.st='lock';s5.sub='质检通过后缴纳'}else if(d.deposit){s5.st='done';s5.sub=`已从储蓄卡缴纳 ¥${yuan(d.deposit.amt)}`}else{s5.st='todo';s5.sub=`从银行储蓄卡缴纳 ¥${depositAmt()}`;s5.act=['deposit','','去缴纳']}
  L.push(s5);return L}
function stepHTML(s){const no=String(s.n).padStart(2,'0');
  return `<div class="so-step s-${s.st}" data-step="${s.n}"><span class="so-sn">${s.st==='done'?ic('check'):s.st==='lock'?ic('lock'):no}</span><div class="so-sx"><b>${s.t}</b><i>${s.sub||''}</i>${s.bar?liveBar(s.bar):''}
    ${s.rows?`<div class="so-req">${s.rows.map(r=>`<div class="${r.ok?'ok':''}"><span>${r.ok?ic('check'):ic('doc')}${E(r.name)}</span>${r.ok?'<em>已取得</em>':r.a?`<button type="button" data-a="app" data-id="${r.a.id}"><b data-live-t="${r.a.id}">${appTxt(r.a)}</b></button>`:`<button type="button" data-a="apply" data-id="${appK(r.k)}">去办理</button>`}</div>`).join('')}</div>`:''}</div>
    <button type="button" class="so-q" data-a="help" data-id="${s.n}" aria-label="这一步是什么">?</button>${s.act?`<button type="button" class="so-sb ${s.st==='fix'?'warn':''}" data-a="${s.act[0]}" data-id="${E(s.act[1])}" ${s.act[3]?`data-item="${E(s.act[3])}"`:''}>${s.act[2]}</button>`:''}</div>`}
function home(){const d=D(),L=steps(),n=L.filter(s=>s.st==='done').length,all=n===5;
  setTimeout(()=>{if(R&&V.v==='home'&&!d.tut.seen&&!coach)startCoach()},RM()?50:450);
  return `<section class="so-hero"><span class="so-mono">STORE · OPENING</span><h2>${d.open?'店铺已开业':all?'一切就绪，可以开业了':'开一家自己的小店'}</h2><p>${d.open?'证件和资质都在店铺档案里，上新商品记得逐件送检。':'按顺序办好五样东西。每一步卡住时，会告诉你缺什么、去哪办。'}</p>
    <div class="so-prg"><i style="width:${n/5*100}%"></i></div><span class="so-mono">${n} / 5 已完成</span></section>
    <div class="so-steps">${L.map(stepHTML).join('')}</div>
    <button type="button" class="so-big ${all?'':'dis'}" data-a="${d.open?'goshop':'openshop'}">${d.open?'进入我的店铺':all?ic('flag')+'开业':'完成以上五步后开业'}</button>
    <div class="so-links"><button type="button" data-a="hall">${ic('hall')}<span><b>办事大厅</b><i>所有证件在这里办</i></span></button><button type="button" data-a="docs">${ic('fold')}<span><b>店铺档案</b><i>${d.docs.length} 份证件</i></span></button>
    <button type="button" data-a="guidebook">${ic('book')}<span><b>图文说明</b><i>每种证件是什么</i></span></button><button type="button" data-a="coach">${ic('spark')}<span><b>新手指引</b><i>再看一遍</i></span></button></div>`}

/* ---------- 办事大厅 ---------- */
function canApply(k){const d=D();if(k==='owner')return hasDoc('owner')?'已经有店主证了':'';if(!hasDoc('owner'))return '先在 A 窗口完成实名认证';if(k==='lic')return hasDoc('lic')?'已经领到营业执照了':'';
  if(!hasDoc('lic'))return '先办好营业执照';if(k==='qc'&&!d.items.some(x=>!x.qc&&!(x.qcApp&&d.apps.some(a=>a.id===x.qcApp&&a.st!=='done'))))return d.items.length?'所有商品都已送检':'先添加一件商品';
  const a=lastApp(k);if(a&&k!=='qc')return '这项正在办理中';if(k!=='qc'&&k!=='tm'&&hasDoc(k))return '已经取得';return ''}
function hall(){const d=D(),last=d.apps[0];
  return `<section class="so-hero hall"><span class="so-mono">SERVICE HALL · ${dotDate(Date.now())}</span><div class="so-call"><div><i>当前叫号</i><b>${last?E(last.ticket):'—'}</b></div><div><i>我的办件</i><b>${d.apps.length}</b></div><div><i>已领证件</i><b>${d.docs.length}</b></div></div>
    <p>选一个窗口办理。提交后取号，依次 受理 → 审核 → 制证。</p></section>
   ${Object.keys(WIN).map(w=>{const x=WIN[w];return `<div class="so-win" data-win="${w}"><span class="so-wl">${w}</span><div class="so-wx"><b>${x.n}</b><i>${x.d}</i>
     ${x.ks.map(k=>{const why=canApply(k);return `<div class="so-svc"><span>${SVC[k]}</span><button type="button" data-a="apply" data-id="${k}" class="${why?'dis':''}" ${why?`data-why="${E(why)}"`:''}>办理</button></div>`}).join('')}</div></div>`}).join('')}
   ${d.apps.length?`<div class="so-sh">我的办件</div>${d.apps.slice(0,20).map(appRow).join('')}`:''}`}
function appRow(a){const k=a.k==='tm'&&(a.form||{}).mode==='品牌方授权'?'auth':a.k;return `<button type="button" class="so-arow s-${a.st}" data-a="app" data-id="${a.id}"><span class="so-tkn">${E(a.ticket)}</span><span class="so-ax"><b>${DOC[k].t}${a.k==='qc'?' · '+E(itemName(a.item)):''}</b><i>${WIN[a.win].n} · ${hm(a.ts)}</i>${a.st==='done'?'':liveBar(a)}</span><em data-live-t="${a.id}">${a.st==='done'?(a.got?'已领取':'待领取'):appTxt(a)}</em>${ic('chev')}</button>`}
const itemName=id=>(D().items.find(x=>x.id===id)||{}).name||'商品';

/* ---------- 申请表 ---------- */
function applyK(k,item,fixId){const why=fixId?'':canApply(k);if(why){toast(why);return}const F=FORMS(k,item);const a=fixId?D().apps.find(x=>x.id===fixId):null;const pre=a?a.form:{};
  const val=f=>pre[f.n]!==undefined?pre[f.n]:f.v!==undefined?f.v:f.t==='chips'?[]:f.t==='check'?false:'';
  const fh=f=>{const v=val(f);const lab=`<span class="so-fl">${E(f.l)}${f.req===1?'<em>*</em>':''}</span>`;
    if(f.t==='seg')return `<div class="so-f" data-n="${f.n}" data-t="seg">${lab}<div class="so-seg">${f.opts.map(o=>`<button type="button" data-seg="${E(o)}" class="${o===v?'on':''}">${E(o)}</button>`).join('')}</div></div>`;
    if(f.t==='chips')return `<div class="so-f" data-n="${f.n}" data-t="chips">${lab}<div class="so-chips">${f.opts.map(o=>`<button type="button" data-chip="${E(o)}" class="${v.includes(o)?'on':''}">${E(o)}</button>`).join('')}</div></div>`;
    if(f.t==='check')return `<label class="so-f so-ck" data-n="${f.n}" data-t="check"><input type="checkbox" ${v?'checked':''}><i>${ic('check')}</i><span>${E(f.l)}</span></label>`;
    if(f.t==='select')return `<label class="so-f" data-n="${f.n}" data-t="select">${lab}<select>${f.opts.length?f.opts.map(o=>`<option value="${E(o)}" ${o===v?'selected':''}>${E(f.lab?f.lab(o):o)}</option>`).join(''):'<option value="">（没有可选的）</option>'}</select></label>`;
    if(f.t==='area')return `<label class="so-f" data-n="${f.n}" data-t="area">${lab}<textarea rows="2" placeholder="${E(f.ph||'')}">${E(v)}</textarea></label>`;
    return `<label class="so-f" data-n="${f.n}" data-t="text">${lab}<span class="so-in"><input type="text" placeholder="${E(f.ph||'')}" value="${E(v)}" maxlength="40">${f.gen?`<button type="button" data-gen="${f.gen}">生成</button>`:''}</span></label>`};
  const dk=k==='tm'?'tm':k;const w=WIN[DOC[dk].win];
  const sh=sheet(`<div class="so-paper"><div class="so-ph"><span class="so-mono">${E(w.org)} · ${DOC[dk].win} 窗口</span><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div>
    <h3>${E(SVC[k])}${a?' · 补正':''} 申请表</h3><p class="so-fh">${E(F.hint)}</p>${a&&a.fix?`<div class="so-fixn"><span class="so-mono">补正通知</span><p>${E(a.fix.reason)}</p></div>`:''}
    <div class="so-fs">${F.fields.map(fh).join('')}</div><p class="so-ferr" role="alert"></p>
    <div class="so-pfoot"><span class="so-mono">表单 ${E(DOC[dk].win)}-${String(hsh(k+Date.now())%9000+1000)}</span><button type="button" class="so-big sm" data-a="dosubmit">${a?'提交补正':'提交申请'}</button></div></div>`,'paper');
  sh._form={k,F,fixId,item};const sync=()=>{const v=vals(sh);F.fields.forEach(f=>{if(f.show){const el=sh.querySelector(`.so-f[data-n="${f.n}"]`);if(el)el.hidden=!f.show(v)}})};sh._sync=sync;sync()}
function vals(sh){const v={};sh.querySelectorAll('.so-f[data-n]').forEach(el=>{const n=el.dataset.n,t=el.dataset.t;
  if(t==='seg')v[n]=(el.querySelector('[data-seg].on')||{}).dataset?.seg||'';else if(t==='chips')v[n]=[...el.querySelectorAll('[data-chip].on')].map(b=>b.dataset.chip);
  else if(t==='check')v[n]=el.querySelector('input').checked;else if(t==='select')v[n]=el.querySelector('select').value;else if(t==='area')v[n]=el.querySelector('textarea').value.trim();else v[n]=el.querySelector('input').value.trim()});return v}
async function doSubmit(sh){const {k,F,fixId}=sh._form;const v=vals(sh);const err=sh.querySelector('.so-ferr');
  for(const f of F.fields){const req=typeof f.req==='function'?f.req(v):f.req;if(!req||(f.show&&!f.show(v)))continue;const x=v[f.n];if(x===''||x===false||(Array.isArray(x)&&!x.length)){err.textContent=`「${f.l.replace(/（.*?）/g,'')}」还没填`;shake(sh);return}}
  if(k==='owner'){if(!/^\d{17}[\dX]$/.test(v.idno)){err.textContent='证件号应为 18 位（点「生成」获得一个模拟号）';shake(sh);return}if(!/^1\d{10}$/.test(v.phone)){err.textContent='手机号应为 11 位';shake(sh);return}}
  if(k==='lic'&&String(v.name).length<2){err.textContent='店名至少两个字';shake(sh);return}
  if(fixId){const r=rule(k,v);if(r){err.textContent='还没有改好：'+r;shake(sh);return}}
  const a=submit(k,v,{fixId});if(!a){err.textContent='提交失败';return}
  sh.classList.add('sent');await sleep(420);closeSheet(true);
  if(fixId){V.anim='resub';if(V.v==='app'&&V.arg===a.id)render();else go('app',a.id)}else{V.anim='ticket';go('app',a.id)}}
function shake(el){if(RM()||!el.animate)return;el.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}],{duration:320})}

/* ---------- 办件详情 ---------- */
function appView(){const d=D(),a=d.apps.find(x=>x.id===V.arg);if(!a){V.v='hall';return hall()}const f=frac(a),si=stIdx(f);const dk=a.k==='tm'&&(a.form||{}).mode==='品牌方授权'?'auth':a.k;const w=WIN[a.win];const doc=a.docId&&d.docs.find(x=>x.id===a.docId);
  const F=FORMS(a.k,a.item);const sum=F.fields.filter(x=>x.t!=='check').map(x=>{let v=(a.form||{})[x.n];if(v==null||v==='')return null;if(Array.isArray(v))v=v.join('、');if(x.lab)v=x.lab(v)||itemName(v);if(x.n==='idno')v=String(v).slice(0,3)+'***********'+String(v).slice(-4);return [x.l.replace(/（.*?）/g,''),v]}).filter(Boolean);
  return `<div class="so-tkm ${V.anim==='ticket'?'print':''}"><div class="so-tslot"><i></i></div><div class="so-tkw"><div class="so-tk"><span class="so-mono">${E(w.org)}</span><b>${E(a.ticket)}</b><i>${E(SVC[a.k])}</i><span class="so-mono">${hm(a.ts)} · 请留意叫号</span><s></s></div></div>${a.k==='qc'?`<div class="so-parcel ${V.anim==='ticket'?'go':''}">${ic('box')}<span>样品已${(a.form||{}).way==='上门取样'?'预约上门取样':'寄出'}</span></div>`:''}</div>
   <section class="so-card"><div class="so-ah"><b>${DOC[dk].t}${a.k==='qc'?' · '+E(itemName(a.item)):''}</b><span class="so-mono">${a.win} · ${E(w.n)}</span></div>
     <div class="so-pr3" data-live="${a.id}" data-p3>${STG.map((s,i)=>`<span class="${i<si||a.st==='done'?'done':i===si?'now':''}"><i></i>${s[0]}</span>`).join('')}<div class="so-pl"><i style="width:${Math.round(f*100)}%"></i></div></div>
     <p class="so-ast" data-live-t="${a.id}" data-long>${statusLong(a)}</p>
     ${a.st==='run'?`<div class="so-abtn"><button type="button" class="so-ghost" data-a="rush" data-id="${a.id}" ${a.rush?'disabled':''}>${ic('bolt')}${a.rush?'已加急':'加急办理'}</button></div>`:''}
     ${a.st==='fix'?`<div class="so-fixn"><span class="so-mono">补正通知 · ${hm(a.fix.at)}</span><p>${E(a.fix.reason)}</p><button type="button" class="so-big sm" data-a="fix" data-id="${a.id}">去补正</button></div>`:''}</section>
   ${a.st==='done'&&doc?`<section class="so-printer ${a.got?'got':''}"><div class="so-pslot"><i></i></div><div class="so-pout"><div class="so-cwrap" style="--s:1">${cert(doc,{unsealed:!a.got})}</div></div></section>
     <button type="button" class="so-big" data-a="${a.got?'doc':'collect'}" data-id="${a.got?doc.id:a.id}">${a.got?'在店铺档案中查看':'领取证件'}</button>`:''}
   <section class="so-card so-sum"><div class="so-sh in">提交内容${a.fixed?` · 已补正 ${a.fixed} 次`:''}</div>${sum.map(r=>`<div><span>${E(r[0])}</span><b>${E(r[1])}</b></div>`).join('')}</section>`}
function statusLong(a){if(a.st==='done')return a.got?'已领取，收在店铺档案里':'制证完成，可以领取了';if(a.st==='fix')return '审核暂停：需要补正材料';const f=frac(a),i=stIdx(f);
  return `${['窗口受理中，正在核对材料','审核中，工作人员在逐项核对','制证中，正在打印并加盖公章'][i]} · 预计还需 ${eta(a)} 秒${a.rush?'（已加急）':''}`}
async function collect(a){const d=D(),doc=d.docs.find(x=>x.id===a.docId);if(!doc||busy)return;const pr=BODY.querySelector('.so-printer');const btn=BODY.querySelector('[data-a=collect]');
  if(RM()||!pr){a.got=true;save();toast(`${DOC[doc.k].t} 已收入店铺档案`);render();return}
  busy=1;btn&&(btn.disabled=true,btn.textContent='正在打印…');pr.classList.add('printing');await sleep(1700);
  const sw=pr.querySelector('.so-sealw');sw.classList.remove('pending');sw.classList.add('slam');pr.querySelector('.so-cert').classList.add('hit');btn&&(btn.textContent='盖章');await sleep(1000);
  const c=pr.querySelector('.so-cwrap'),f=R.querySelector('.so-fold');const rr=R.getBoundingClientRect(),cr=c.getBoundingClientRect(),fr=f.getBoundingClientRect();
  const cl=c.cloneNode(true);cl.classList.add('so-fly');Object.assign(cl.style,{left:(cr.left-rr.left)+'px',top:(cr.top-rr.top)+'px',width:cr.width+'px',height:cr.height+'px'});R.appendChild(cl);c.style.visibility='hidden';
  const dx=fr.left+fr.width/2-(cr.left+cr.width/2),dy=fr.top+fr.height/2-(cr.top+cr.height/2);
  try{await cl.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.35}px,${dy*.55-40}px) scale(.55) rotate(-6deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.06) rotate(-14deg)`,opacity:.3}],{duration:780,easing:'cubic-bezier(.5,0,.3,1)'}).finished}catch(e){}
  cl.remove();a.got=true;save();fold();f.classList.remove('bump');void f.offsetWidth;f.classList.add('bump');busy=0;toast(`${DOC[doc.k].t} 已收入店铺档案`);render()}

/* ---------- 店铺档案 ---------- */
function docs(){const d=D();const pend=d.apps.filter(a=>a.st!=='done'||!a.got);
  return `<section class="so-hero"><span class="so-mono">ARCHIVE · ${d.docs.length} DOCUMENTS</span><h2>店铺档案</h2><p>办好的证件都收在这里，点开可以看全文。</p></section>
   ${d.docs.length?`<div class="so-dgrid">${d.docs.slice().reverse().map(x=>`<button type="button" class="so-thumb" data-a="doc" data-id="${x.id}"><div class="so-cwrap" style="--s:.5">${cert(x)}</div><b>${DOC[x.k].t}</b><i>${dotDate(x.ts)}${x.k==='qc'?' · '+E(itemName(x.item)):''}</i></button>`).join('')}</div>`
    :`<div class="so-empty">${ic('fold')}<p>还没有证件</p><span>去办事大厅办理，领取后会飞进这里</span><button type="button" class="so-ghost" data-a="hall">去办事大厅</button></div>`}
   ${pend.length?`<div class="so-sh">办理中 / 待领取</div>${pend.map(appRow).join('')}`:''}`}
function docView(){const x=D().docs.find(y=>y.id===V.arg);if(!x){V.v='docs';return docs()}const s=Math.min(1.24,(Math.min(430,(R.clientWidth||390))-32)/300);
  return `<div class="so-docv"><div class="so-cwrap" style="--s:${s.toFixed(3)}">${cert(x)}</div></div><p class="so-fine">发证：${E(x.org)} · ${cnDate(x.ts)}<br>编号 ${E(x.serial)}</p>`}

/* ---------- 弹层 ---------- */
function sheet(html,cls){closeSheet(true);const dim=document.createElement('div');dim.className='so-dim';const sh=document.createElement('div');sh.className='so-sheet '+(cls||'');sh.innerHTML=html;
  R.appendChild(dim);R.appendChild(sh);requestAnimationFrame(()=>{dim.classList.add('on');sh.classList.add('on')});dim.onclick=()=>{if(!busy)closeSheet()};SH={dim,sh};return sh}
function closeSheet(now){if(!SH)return;const {dim,sh}=SH;SH=null;if(now||RM()){dim.remove();sh.remove();return}dim.classList.remove('on');sh.classList.remove('on');setTimeout(()=>{dim.remove();sh.remove()},300)}
function helpSheet(key){const h=HELP[key];if(!h)return;const w=h.w;
  sheet(`<div class="so-shh"><b>${E(h.t)}</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div><div class="so-help">${h.p.map((p,i)=>`<p class="${i?'':'lead'}">${E(p)}</p>`).join('')}</div>
    ${w?`<button type="button" class="so-big" data-a="towin" data-id="${w}">去 ${w} ${E(WIN[w].n)}</button>`:key==5?`<button type="button" class="so-big" data-a="deposit">去缴纳</button>`:''}<button type="button" class="so-big ghost" data-a="guidebook">看全部证件说明</button>`,'help')}
function miniCert(k){return `<svg class="so-mc" viewBox="0 0 60 78" aria-hidden="true"><rect x="2" y="2" width="56" height="74" rx="3" class="pp"/><rect x="6" y="6" width="48" height="66" rx="1.5" class="bd"/><path d="M18 16h24" class="tt"/>${[26,32,38,44].map(y=>`<path d="M12 ${y}h${k==='qc'&&y===26?16:36}" class="ln"/>`).join('')}${k==='qc'?'<path d="M32 26h16" class="tt"/>':''}<rect x="11" y="54" width="11" height="11" class="qr"/><circle cx="43" cy="58" r="8.5" class="sl"/><path d="M43 53.6l1.2 2.9 3.1.2-2.4 2 .8 3-2.7-1.7-2.6 1.7.7-3-2.4-2 3.1-.2z" class="st"/></svg>`}
function guidebook(){sheet(`<div class="so-shh"><b>开店证件 · 图文说明</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div>
  <div class="so-flow">${['填表','取号','受理','审核','制证','领取'].map((t,i)=>`<span><i>${i+1}</i>${t}</span>`).join('<b></b>')}</div><p class="so-fine l">每份证件都是这样办出来的：在办事大厅找对应窗口，填表提交后取号，等它走完审核，最后领取。被要求「补正」时按提示改一下再交。</p>
  <div class="so-gb">${GUIDE.map(g=>`<div class="so-gi">${miniCert(g[0])}<div><b>${g[1]}</b><p>${g[2]}</p><span class="so-mono">${g[3]} · ${g[4]}</span></div></div>`).join('')}</div>
  <p class="so-fine l">所有证件都是游戏里填表生成的虚拟文件，只在这部手机里有效，不需要也不要上传任何真实证件。</p>`,'help tall')}

/* ---------- 保证金 ---------- */
function depositSheet(){const d=D();if(d.deposit)return toast('保证金已经缴过了');const amt=depositAmt(),c=myCard(),b=bal();
  const short_=b==null?null:Math.max(0,amt-b);
  const sh=sheet(`<div class="so-shh"><b>缴纳店铺保证金</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div>
   <div class="so-dep"><div class="so-bcard"><span class="so-mono">DEBIT · ${c?E(c.tail):'----'}</span><b>储蓄卡</b><i data-bal>¥${b==null?'—':money(b)}</i></div><div class="so-coins" aria-hidden="true"></div>
     <div class="so-vault">${ic('store')}<b>店铺保证金</b><i data-vin>¥0</i></div></div>
   <div class="so-damt"><span>本次缴纳</span><b>¥${money(amt)}</b><i>${E(((d.lic||{}).kind)||'')} · ${(d.lic&&d.lic.scope||[]).join('、')}${d.lic&&d.lic.brand?' · 品牌商品':''}</i></div>
   ${b==null?`<p class="so-warnp">银行 App 还没有准备好，稍后再试。</p>`:short_>0?`<div class="so-warnp"><b>储蓄卡余额不足</b><p>余额 ¥${money(b)}，还差 ¥${money(short_)}。可以先去「银行」App 看看，或者让 TA 给你转一点。</p><button type="button" class="so-ghost" data-a="bank">打开银行</button></div>`:''}
   <p class="so-fine l">保证金存放在平台，关店时退回原卡。缴纳会在银行 App 里留下一笔明细。</p>
   <button type="button" class="so-big ${b==null||short_>0?'dis':''}" data-a="paydep">${b==null||short_>0?'余额不足，暂时不能缴纳':'从储蓄卡缴纳 ¥'+money(amt)}</button>`,'dep');return sh}
async function payDep(){const d=D(),amt=depositAmt(),b=bal();if(b==null||b<amt){toast(b==null?'银行还没准备好':`储蓄卡余额不足，还差 ¥${money(amt-b)}`);return}
  const r=BK().pay({amount:amt,cardId:'my',payee:'星尘商城',note:'店铺保证金'});if(!r||!r.ok){toast('扣款失败：'+((r&&r.err)||'未知错误'));return}
  d.deposit={amt,at:Date.now(),card:(myCard()||{}).tail||''};save();const sh=SH&&SH.sh;
  if(sh&&!RM()){busy=1;const btn=sh.querySelector('[data-a=paydep]');btn.disabled=true;btn.textContent='正在转入…';const box=sh.querySelector('.so-dep'),cs=sh.querySelector('.so-coins');const br=box.getBoundingClientRect(),a=sh.querySelector('.so-bcard').getBoundingClientRect(),v=sh.querySelector('.so-vault').getBoundingClientRect();
    const x0=a.left-br.left+a.width*.5,y0=a.top-br.top+a.height*.45,x1=v.left-br.left+v.width*.5,y1=v.top-br.top+v.height*.4;const N=9,ps=[];
    for(let i=0;i<N;i++){const c=document.createElement('i');c.textContent='¥';cs.appendChild(c);const h=36+i%3*14;const fr=[];for(let t=0;t<=10;t++){const u=t/10;fr.push({transform:`translate(${x0+(x1-x0)*u-14}px,${y0+(y1-y0)*u-h*4*u*(1-u)-14}px) scale(${1-.25*Math.sin(u*Math.PI)}) rotate(${u*360}deg)`,opacity:t===0?0:t===10?0:1})}
      ps.push(c.animate(fr,{duration:760,delay:i*95,easing:'linear',fill:'both'}).finished.catch(()=>{}))}
    const t0=performance.now(),bi=sh.querySelector('[data-bal]'),vi=sh.querySelector('[data-vin]');const D_=760+N*95;
    await new Promise(ok=>{const st=()=>{const u=Math.min(1,(performance.now()-t0)/D_),e=1-Math.pow(1-u,2);bi.textContent='¥'+money(b-amt*e);vi.textContent='¥'+money(amt*e);if(u<1)requestAnimationFrame(st);else ok()};requestAnimationFrame(st)});
    await Promise.all(ps);sh.querySelector('.so-vault').classList.add('full');btn.innerHTML=ic('check')+'已缴纳';await sleep(700);busy=0}
  closeSheet();toast(`保证金 ¥${money(amt)} 已从储蓄卡缴纳`);render()}

/* ---------- 开业 ---------- */
async function openShop(){const d=D();if(d.open)return go('shop');if(steps().some(s=>s.st!=='done'))return toast('还有步骤没完成');
  d.open=true;d.openedAt=Date.now();if(!d.info.name)d.info.name=(d.lic||{}).name||'我的小店';if(!d.info.intro)d.info.intro='新开的小店，每一件都送检过。';
  d.items.forEach(x=>{if(x.qc&&!needMissing(x))x.st='live'});save();
  const sc=document.createElement('div');sc.className='so-open';sc.innerHTML=`<div class="so-front"><div class="so-awn"></div><div class="so-sign"><b>${E(d.info.name)}</b><span class="so-mono">EST. ${dotDate(d.openedAt)}</span></div>
    <div class="so-door"><div class="so-inside">${ic('store')}<b>营业中</b><i>${d.items.filter(x=>x.st==='live').length} 件商品已上架</i></div><div class="so-shut"><i></i></div><div class="so-rib l"></div><div class="so-rib r"></div><div class="so-bow"></div></div></div>
    <div class="so-ot"><span class="so-mono">GRAND OPENING</span><h2>开业大吉</h2><p>${E(d.info.name)} 正式营业。之后每上新一件商品，记得先送检。</p><button type="button" class="so-big" data-a="goshop">进入我的店铺</button></div><div class="so-conf"></div>`;
  R.appendChild(sc);const cf=sc.querySelector('.so-conf');if(!RM())for(let i=0;i<34;i++){const p=document.createElement('i');p.style.cssText=`left:${(i*37)%100}%;--d:${(i%7)*.09}s;--x:${((i*53)%60)-30}px;--r:${(i*71)%360}deg;--g:${['#111','#8e8e93','#d1d1d6','#fff','#48484a'][i%5]}`;cf.appendChild(p)}
  requestAnimationFrame(()=>sc.classList.add('go'));}

/* ---------- 我的店铺 ---------- */
function needMissing(x){const n=CAT_NEED[x.cat];if(n&&!hasDoc(n))return n;if(x.brand&&!brandOK())return 'brand';return ''}
function itemState(x){const d=D();if(x.st==='live')return 'live';const a=x.qcApp&&d.apps.find(y=>y.id===x.qcApp);if(!x.qc){if(a&&a.st!=='done')return a.st==='fix'?'fix':'qc';return 'draft'}return 'ready'}
function shop(){const d=D();if(!d.open){V.v='home';return home()}const live=d.items.filter(x=>x.st==='live'),inc=d.orders.filter(o=>o.st==='done').reduce((a,o)=>a+o.amt,0);const rv=d.reviews;const avg=rv.length?(rv.reduce((a,r)=>a+r.stars,0)/rv.length).toFixed(1):'—';
  if(!V.vis){V.vis=1;setTimeout(()=>visit(false),600)}const tab=V.tab;const nm=d.info.name||'我的小店';const pend=d.orders.filter(o=>o.st==='paid').length;
  return `<section class="so-shead"><span class="so-logo">${E(nm.trim()[0]||'店')}</span><div><b>${E(nm)}</b><p>${E(d.info.intro||'')}</p><span class="so-mono">OPEN · SINCE ${dotDate(d.openedAt||Date.now())}</span></div><button type="button" class="so-nb sm" data-a="editinfo" aria-label="编辑店铺">${ic('edit')}</button></section>
   <div class="so-stats"><div><b>${live.length}</b><i>在售</i></div><div><b>${d.orders.length}</b><i>订单</i></div><div><b>¥${yuan(inc)}</b><i>收入</i></div><div><b>${avg}</b><i>评分</i></div></div>
   <section class="so-card so-visit"><div><b>${ic('people')}角色来逛店</b><p>${d.visit.on?`开启时，打开店铺最多每 ${CFG.visitH} 小时自动来一次；也可以现在请 TA 们来。会用到 对话 API（一次批量）。`:'已关闭：不会有角色来，也不会调用 API。'}</p></div>
     <button type="button" class="so-tg ${d.visit.on?'on':''}" data-a="togvisit" role="switch" aria-checked="${d.visit.on}" aria-label="角色来逛店"></button>
     ${d.visit.on?`<button type="button" class="so-ghost w" data-a="visitnow" ${V.vbusy?'disabled':''}>${V.vbusy?'<i class="so-spin"></i>TA 们正在逛…':'请 TA 们现在来逛逛'}</button>`:''}</section>
   <div class="so-tabs">${[['items','商品',d.items.length],['orders','订单',pend],['reviews','评价',rv.length]].map(t=>`<button type="button" data-a="tab" data-id="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}${t[2]?`<em>${t[2]}</em>`:''}</button>`).join('')}</div>
   ${tab==='items'?`<button type="button" class="so-add" data-a="additem">${ic('plus')}上新商品<i>手动填写 / 关键词生成 · 上架前需质检</i></button>${d.items.map(itemRow).join('')||'<div class="so-empty sm"><p>还没有商品</p></div>'}`
    :tab==='orders'?(d.orders.map(orderRow).join('')||`<div class="so-empty sm">${ic('box')}<p>还没有订单</p><span>${d.visit.on?'请 TA 们来逛逛，或者等等看':'打开「角色来逛店」后才会有人来'}</span></div>`)
    :(rv.map(r=>`<div class="so-rv"><div><span class="so-av">${E((r.name||'·')[0])}</span><b>${E(r.name)}</b><span class="so-stars">${[1,2,3,4,5].map(i=>ic('star',i<=r.stars?'on':'')).join('')}</span><i>${hm(r.ts)}</i></div><p>${E(r.text)}</p><span class="so-mono">${E(r.iname)}</span></div>`).join('')||'<div class="so-empty sm"><p>还没有评价</p><span>订单发货完成后，TA 们会留下评价</span></div>')}
   <div class="so-links"><button type="button" data-a="hall">${ic('hall')}<span><b>办事大厅</b><i>送检 · 补办资质</i></span></button><button type="button" data-a="docs">${ic('fold')}<span><b>店铺档案</b><i>${d.docs.length} 份证件</i></span></button><button type="button" data-a="tohome">${ic('flag')}<span><b>开店进度</b><i>五步回顾</i></span></button><button type="button" data-a="guidebook">${ic('book')}<span><b>图文说明</b><i>证件是什么</i></span></button></div>`}
function itemRow(x){const s=itemState(x),d=D();const a=x.qcApp&&d.apps.find(y=>y.id===x.qcApp);const miss=needMissing(x);
  const st={live:['在售',`已售 ${x.sold||0}`],ready:['质检合格','待上架'],qc:['质检中',''],fix:['需要补正',''],draft:['待送检','上架前要质检报告']}[s];
  const btn=s==='live'?`<button type="button" class="so-ghost" data-a="unlist" data-id="${x.id}">下架</button>`:s==='ready'?`<button type="button" class="so-sb" data-a="list" data-id="${x.id}">上架</button>`:s==='draft'?`<button type="button" class="so-sb" data-a="apply" data-id="qc" data-item="${x.id}">送检</button>`:`<button type="button" class="so-ghost" data-a="app" data-id="${a.id}">${s==='fix'?'去补正':'查看'}</button>`;
  return `<div class="so-item s-${s}"><img src="${E(isrc(x.img))}" alt=""><div><b>${E(x.name)}</b><span class="so-pp">¥${yuan(x.price)}</span><i><em class="so-chip ${s}">${st[0]}</em>${s==='qc'||s==='fix'?`<span data-live-t="${a.id}">${appTxt(a)}</span>`:st[1]}${miss&&s!=='live'?` · 缺${E(reqName(miss).split(' ')[0])}`:''}</i>${s==='qc'?liveBar(a):''}</div>${btn}</div>`}
function orderRow(o){return `<div class="so-ord ${o.st}"><span class="so-av">${E((o.name||'·')[0])}</span><div><b>${E(o.name)} 买了「${E(o.iname)}」${o.qty>1?' ×'+o.qty:''}</b>${o.say?`<p>“${E(o.say)}”</p>`:''}<i>${hm(o.ts)} · ¥${money(o.amt)}${o.st==='done'?' · 已结算到储蓄卡':''}</i></div>${o.st==='paid'?`<button type="button" class="so-sb" data-a="ship" data-id="${o.id}">发货</button>`:`<span class="so-mono">已完成</span>`}</div>`}
function listItem(x){const miss=needMissing(x);if(!x.qc)return toast('先送检，拿到质检报告才能上架');
  if(miss){const k=miss==='brand'?'tm':miss;sheet(`<div class="so-shh"><b>暂时不能上架</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div><div class="so-help"><p class="lead">上架「${E(x.name)}」还需要 <b>${E(reqName(miss))}</b>。</p><p>${miss==='brand'?'这件商品填了品牌，要证明你能卖这个牌子。':`「${E(x.cat)}」类商品国家有专门的许可要求。`}去 ${DOC[k].win} ${E(WIN[DOC[k].win].n)} 办理，办好后回来就能上架。</p></div><button type="button" class="so-big" data-a="apply" data-id="${k}">去办理</button>`,'help');return}
  x.st='live';save();toast(`「${x.name}」已上架`);render()}
function infoSheet(){const d=D();const sh=sheet(`<div class="so-shh"><b>店铺资料</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div><div class="so-fs plain"><label class="so-f"><span class="so-fl">店铺名称</span><span class="so-in"><input data-k="name" maxlength="16" value="${E(d.info.name||'')}"></span></label>
  <label class="so-f"><span class="so-fl">简介</span><textarea data-k="intro" rows="2" maxlength="60">${E(d.info.intro||'')}</textarea></label></div><button type="button" class="so-big" data-a="saveinfo">保存</button>`);return sh}

/* ---------- 上新 ---------- */
function addSheet(){const ig=IG();const sh=sheet(`<div class="so-shh"><b>上新商品</b><button type="button" class="so-x" data-a="xsheet" aria-label="关闭">${ic('x')}</button></div>
  <div class="so-seg2"><button type="button" class="on" data-m="man">手动填写</button><button type="button" data-m="gen">关键词生成</button></div>
  <div data-pane="man"><div class="so-fs plain"><label class="so-f"><span class="so-fl">商品名称<em>*</em></span><span class="so-in"><input data-k="name" maxlength="24" placeholder="如 白茶护手霜"></span></label>
    <div class="so-f2"><label class="so-f"><span class="so-fl">类目</span><select data-k="cat">${CATN.map(c=>`<option>${c}</option>`).join('')}</select></label><label class="so-f"><span class="so-fl">售价（元）<em>*</em></span><span class="so-in"><input data-k="price" inputmode="decimal" placeholder="59"></span></label></div>
    <label class="so-f"><span class="so-fl">品牌（可不填；填了要商标或授权）</span><span class="so-in"><input data-k="brand" maxlength="16" placeholder="自有品牌名，或留空"></span></label>
    <label class="so-f"><span class="so-fl">一句话介绍</span><textarea data-k="desc" rows="2" maxlength="60" placeholder="卖点、规格"></textarea></label>
    <div class="so-f"><span class="so-fl">商品图 <button type="button" class="so-lk" data-a="repick">按名称重新匹配</button>${ig&&ig.imgOK()?`<button type="button" class="so-lk" data-a="aipic">AI 生图</button>`:''}</span><div class="so-pics"></div></div></div>
    <p class="so-ferr"></p><button type="button" class="so-big" data-a="saveitem">保存为待送检商品</button></div>
  <div data-pane="gen" hidden><p class="so-fine l">输入关键词、品牌或主题，用 设置 · 对话 API 生成 4 件商品，作为待送检商品加入店铺。</p><div class="so-in big"><input data-k="q" maxlength="30" placeholder="如 手作果酱 / 露营灯"><button type="button" data-a="genitems" ${ig&&ig.chatOK()?'':'disabled'}>生成</button></div>
    <div class="so-seg2 sm"><button type="button" class="on" data-pm="lib">真实照片库</button><button type="button" data-pm="ai" ${ig&&ig.imgOK()?'':'disabled'}>AI 生图</button></div>
    <p class="so-fine l" data-gnote>${!ig||!ig.chatOK()?'还没有配置对话 API（设置 › 对话 API 设置），可以先用手动填写。':'照片库：从应用自带的实拍图里挑最接近的，免费。'}</p><p class="so-ferr" data-gerr></p></div>`,'tall');
  sh._pic='';const drawPics=()=>{const n=sh.querySelector('[data-k=name]').value,c=sh.querySelector('[data-k=cat]').value;const L=picks(n+' '+c,c,6);if(sh._ai&&!L.includes(sh._ai))L.unshift(sh._ai);if(!sh._pic||!L.includes(sh._pic))sh._pic=L[0]||'';
    sh.querySelector('.so-pics').innerHTML=L.slice(0,6).map(u=>`<button type="button" data-pic="${E(u)}" class="${u===sh._pic?'on':''}"><img src="${E(isrc(u))}" alt=""></button>`).join('')};sh._draw=drawPics;drawPics();
  sh.querySelector('[data-k=cat]').onchange=drawPics;let tmr=0;sh.querySelector('[data-k=name]').oninput=()=>{clearTimeout(tmr);tmr=setTimeout(drawPics,500)};sh._pm='lib';return sh}
function newItem(o){const d=D();const x={id:uid('si'),name:o.name,cat:CATN.includes(o.cat)?o.cat:'礼物',price:+o.price,brand:o.brand||'',desc:o.desc||'',img:o.img||'',st:'draft',qc:'',qcApp:'',ts:Date.now(),sold:0};d.items.unshift(x);save();return x}
async function aiPic(sh){const ig=IG();const n=sh.querySelector('[data-k=name]').value.trim();if(!n)return toast('先填商品名称');const b=sh.querySelector('[data-a=aipic]');b.disabled=true;b.textContent='生图中…';
  try{const key=ig.keyOf('store',n,'');await ig.draw(`Professional e-commerce product photograph of ${n}. Single product centered, soft diffused studio lighting, clean light grey seamless background, realistic, no text.`,key);sh._ai=ig.ref(key,picks(n,'',1)[0]);sh._pic=sh._ai;sh._draw()}catch(e){toast(e.message||'生图失败')}b.disabled=false;b.textContent='AI 生图'}
async function genItems(sh){const ig=IG();const q=sh.querySelector('[data-k=q]').value.trim();const err=sh.querySelector('[data-gerr]');err.textContent='';if(!q)return toast('先输入关键词');
  const b=sh.querySelector('[data-a=genitems]');b.disabled=true;b.innerHTML='<i class="so-spin"></i>';const note=sh.querySelector('[data-gnote]');note.textContent='正在构思「'+q+'」相关的商品…';busy=1;
  try{const sys=`你是网店店主的选品助手。根据关键词生成 4 件适合小网店自产自销的商品。只输出 JSON：{"items":[{"name":"商品名，不超过 16 字","cat":"${CATN.join('/')} 中选一个","price":售价数字,"brand":"品牌名（没有就空字符串）","desc":"一句卖点，不超过 30 字","en":"short English description for a product photo"}]}。价格是人民币、符合真实价位，不写夸张功效。`;
    const txt=await ig.chat([{role:'system',content:sys},{role:'user',content:'关键词：'+q}]);const arr=ig.arrOf(ig.json(txt),['items','products']).slice(0,6);const P=pool(),used=new Set();let n=0,fail=0;const out=[];
    arr.forEach(r=>{const name=ig.str(r&&(r.name||r.title),20);const price=ig.num(r&&r.price,0);if(!name||!(price>0))return;const cat=CATN.includes(String(r.cat||'').trim())?String(r.cat).trim():'礼物';out.push({name,cat,price:Math.round(price*10)/10,brand:ig.str(r.brand,12),desc:ig.str(r.desc,40),en:ig.str(r.en,120),img:ig.lib(P,name+' '+(r.desc||'')+' '+q,cat,used)})});
    if(!out.length)throw new Error('模型返回的内容没法解析成商品，换个关键词再试');
    if(sh._pm==='ai'){let k=0;await ig.pool(out,2,async it=>{const key=ig.keyOf('store',it.name,it.brand);try{await ig.draw(`Professional e-commerce product photograph of ${it.en||it.name} (${it.name}). Single product centered, soft studio lighting, light grey background, realistic, no text.`,key);it.img=ig.ref(key,it.img)}catch(e){fail++}k++;note.textContent=`商品已生成，正在配图 ${k}/${out.length}`})}
    out.forEach(it=>{delete it.en;newItem(it);n++});busy=0;closeSheet();toast(`已添加 ${n} 件待送检商品${fail?`（${fail} 张生图失败，用了照片库）`:''}`);V.tab='items';render()}
  catch(e){busy=0;err.textContent=e.message||'生成失败';note.textContent='';b.disabled=false;b.textContent='生成'}}

/* ---------- 角色来逛店 ---------- */
const CANNED=[['包装很用心，拆开的时候心情很好。','路过看看，顺手带一件。'],['和描述一样，下次还来。','店主眼光不错嘛。'],['质量挺好，就是想多买几个。','给你捧个场。'],['用了几天，很喜欢。','这家店我收藏了。']];
async function visit(force){const d=D();if(!d.open||!d.visit.on||V.vbusy)return;const live=d.items.filter(x=>x.st==='live');
  if(!live.length){if(force)toast('先上架商品，TA 们才有东西可买');return}if(!force&&Date.now()-(d.visit.last||0)<CFG.visitH*3600e3)return;
  const cs=chars().filter(c=>!blocked(c.id)).sort(()=>Math.random()-.5).slice(0,4);if(!cs.length){if(force)toast('还没有角色，先去档案里添加');return}
  d.visit.last=Date.now();save();V.vbusy=1;if(V.v==='shop')render();const ig=IG();let L=[];
  try{if(ig&&ig.chatOK()){const sys=`你在手机模拟游戏里同时扮演几位角色。他们逛了用户新开的网店「${d.info.name}」（${d.info.intro||''}）。按各自性格和与用户的关系决定买不买、买什么。只输出 JSON：{"visits":[{"name":"角色名","item":"商品名（必须从清单里原样选）","qty":1,"stars":1到5,"say":"逛店时对店主说的一句话，不超过 20 字","review":"收到货后的评价，角色自己的口吻，不超过 40 字"}]}。1 到 ${cs.length} 条，不想买的角色不出现。`;
      const u='角色：\n'+cs.map(c=>`- ${short(c.name)}：${String(c.persona||'').slice(0,80)}`).join('\n')+'\n商品清单：\n'+live.map(x=>`- ${x.name} ¥${yuan(x.price)}（${x.cat}）${x.desc?'：'+x.desc:''}`).join('\n');
      const txt=await ig.chat([{role:'system',content:sys},{role:'user',content:u}],{temperature:.9});L=ig.arrOf(ig.json(txt),['visits','orders'])}
    else L=cs.slice(0,1+Math.floor(Math.random()*cs.length)).map((c,i)=>{const x=live[(hsh(c.id)+i)%live.length];const t=CANNED[(hsh(c.id+x.id))%CANNED.length];return {name:short(c.name),item:x.name,qty:1,stars:5-(i%3===2?1:0),say:t[1],review:t[0]}})}
  catch(e){V.vbusy=0;if(force)toast('TA 们没来成：'+(e.message||'请求失败'));if(V.v==='shop')render();return}
  const made=[];(Array.isArray(L)?L:[]).slice(0,4).forEach(v=>{if(!v)return;const nm=String(v.name||'').trim();const c=cs.find(x=>short(x.name)===nm)||cs.find(x=>nm&&(x.name.includes(nm)||nm.includes(short(x.name))));if(!c)return;
    const it=live.find(x=>x.name===String(v.item||'').trim())||live.find(x=>String(v.item||'').includes(x.name)||x.name.includes(String(v.item||'')))||null;if(!it)return;const q=Math.max(1,Math.min(5,Math.round(+v.qty||1)));
    const o={id:uid('so'),cid:c.id,name:short(c.name),item:it.id,iname:it.name,qty:q,amt:+(it.price*q).toFixed(2),st:'paid',ts:Date.now(),say:String(v.say||'').slice(0,30),rv:{stars:Math.max(1,Math.min(5,Math.round(+v.stars||5))),text:String(v.review||'').slice(0,60)||'很满意'}};
    it.sold=(it.sold||0)+q;d.orders.unshift(o);made.push(o)});if(d.orders.length>200)d.orders.length=200;
  V.vbusy=0;save();if(made.length){toast(made.length===1?`${made[0].name} 来逛店，买了「${made[0].iname}」`:`${made.map(o=>o.name).join('、')} 来逛店，下了 ${made.length} 单`);if(force)V.tab='orders'}else if(force)toast('TA 们逛了一圈，这次没有买');if(V.v==='shop')render()}
function ship(o){const d=D();if(o.st!=='paid')return;o.st='done';o.doneAt=Date.now();const ok=income(o.amt,`店铺收入 · ${d.info.name||'小店'} · ${o.iname}`);d.reviews.unshift({id:uid('rv'),cid:o.cid,name:o.name,stars:o.rv.stars,text:o.rv.text,item:o.item,iname:o.iname,ts:Date.now()});save();
  toast(ok?`已发货，¥${money(o.amt)} 已结算到储蓄卡`:'已发货（银行未就绪，收入稍后入账）');render()}

/* ---------- 新手指引 ---------- */
const COACH=[['.so-hero','这里是开店进度。五步都完成就能开业。'],['.so-step[data-step="1"]','从第 1 步开始：先实名认证，拿到「店主证」。没完成的步骤会告诉你缺什么。'],['.so-step[data-step="1"] .so-q','每一步都有「?」。看不懂就点它，用大白话讲这一步要什么、去哪办。'],
  ['.so-links [data-a="hall"]','所有证件都在「办事大厅」办：填表 → 取号 → 受理 → 审核 → 制证。'],['.so-fold','领到的证件会飞进这个证件夹，也就是「店铺档案」。'],['.so-links [data-a="guidebook"]','想一次看懂每种证件是什么，看这份图文说明。']];
function startCoach(){if(!R)return;endCoach();let i=0;const el=document.createElement('div');el.className='so-coach';el.innerHTML=`<div class="so-hole"></div><div class="so-bub" role="dialog" aria-live="polite"><span class="so-mono" data-cn></span><p data-ct></p><div><button type="button" data-c="skip">跳过</button><button type="button" data-c="next">下一步</button></div></div>`;R.appendChild(el);coach=el;
  const show=()=>{const s=COACH[i];const t=R.querySelector(s[0]);if(t&&BODY.contains(t))reveal(t,1);const rr=R.getBoundingClientRect();const r=t?t.getBoundingClientRect():{left:rr.left+20,top:rr.top+120,width:rr.width-40,height:60};
    const h=el.querySelector('.so-hole'),b=el.querySelector('.so-bub');const p=6;Object.assign(h.style,{left:(r.left-rr.left-p)+'px',top:(r.top-rr.top-p)+'px',width:(r.width+2*p)+'px',height:(r.height+2*p)+'px'});
    el.querySelector('[data-cn]').textContent=`新手指引 ${i+1} / ${COACH.length}`;el.querySelector('[data-ct]').textContent=s[1];el.querySelector('[data-c=next]').textContent=i===COACH.length-1?'知道了':'下一步';
    const below=r.top-rr.top+r.height+p+12;const bh=b.offsetHeight||120;const top=below+bh<rr.height-20?below:Math.max(60,r.top-rr.top-p-12-bh);b.style.top=top+'px';b.classList.remove('in');void b.offsetWidth;b.classList.add('in')};
  el.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(!c)return;e.stopPropagation();if(c.dataset.c==='skip'||i>=COACH.length-1)return endCoach(true);i++;show()});requestAnimationFrame(()=>{el.classList.add('on');show()})}
function endCoach(mark){if(!coach)return;coach.remove();coach=null;if(mark!==false){const d=D();if(!d.tut.seen){d.tut.seen=Date.now();save()}}}

/* ---------- 动画后处理 ---------- */
function post(a){if(!a||RM())return;if(a==='resub'){const p=BODY.querySelector('.so-pr3');p&&p.animate&&p.animate([{opacity:.3},{opacity:1}],{duration:500})}}

/* ---------- 实时 ---------- */
function live(){if(!R)return;const ch=tick();const d=D();
  R.querySelectorAll('[data-live]').forEach(el=>{const a=d.apps.find(x=>x.id===el.dataset.live);if(!a)return;const f=frac(a);const i=el.querySelector('.so-pl i')||el.querySelector('i');if(i)i.style.width=Math.round(f*100)+'%';
    if(el.hasAttribute('data-p3')){const si=stIdx(f);el.querySelectorAll(':scope>span').forEach((s,k)=>{s.classList.toggle('done',k<si||a.st==='done');s.classList.toggle('now',k===si&&a.st!=='done')})}});
  R.querySelectorAll('[data-live-t]').forEach(el=>{const a=d.apps.find(x=>x.id===el.dataset.liveT);if(!a)return;el.textContent=el.hasAttribute('data-long')?statusLong(a):a.st==='done'?(a.got?'已领取':'待领取'):appTxt(a)});
  if(!ch.length)return;let re=false;
  ch.forEach(([t,a])=>{const k=a.k==='tm'&&(a.form||{}).mode==='品牌方授权'?'auth':a.k;const here=V.v==='app'&&V.arg===a.id;
    if(t==='fix')toast(`「${SVC[a.k]}」需要补正，点开看看原因`);else if(!here)toast(`${DOC[k].t} 制证完成，可以领取了`);if(here||['home','hall','docs','shop'].includes(V.v))re=true});
  if(re&&!busy&&!SH&&!coach){const top=BODY.scrollTop;render();BODY.scrollTop=top;const a=ch.find(([t,x])=>t==='done'&&V.v==='app'&&V.arg===x.id);if(a&&!RM()){const pr=BODY.querySelector('.so-printer');if(pr)reveal(pr,0,1)}}}

/* ---------- 事件 ---------- */
function onChange(e){if(SH&&SH.sh._sync&&SH.sh.contains(e.target))SH.sh._sync()}
function onClick(e){const sh=SH&&SH.sh;
  if(sh&&sh.contains(e.target)){const sg=e.target.closest('[data-seg]');if(sg){sg.parentNode.querySelectorAll('[data-seg]').forEach(b=>b.classList.toggle('on',b===sg));sh._sync&&sh._sync();return}
    const cp=e.target.closest('[data-chip]');if(cp){cp.classList.toggle('on');sh._sync&&sh._sync();return}
    const gn=e.target.closest('[data-gen]');if(gn){const inp=gn.parentNode.querySelector('input');inp.value=gn.dataset.gen==='idno'?ridNo():rPhone();return}
    const pc=e.target.closest('[data-pic]');if(pc){sh._pic=pc.dataset.pic;sh.querySelectorAll('[data-pic]').forEach(b=>b.classList.toggle('on',b===pc));return}
    const m=e.target.closest('[data-m]');if(m){sh.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b===m));sh.querySelectorAll('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==m.dataset.m);return}
    const pm=e.target.closest('[data-pm]');if(pm&&!pm.disabled){sh._pm=pm.dataset.pm;sh.querySelectorAll('[data-pm]').forEach(b=>b.classList.toggle('on',b===pm));const n=sh.querySelector('[data-gnote]');if(n)n.textContent=sh._pm==='ai'?'每件生成一张图，会按张消耗生图 API 额度（约 4 张）。':'照片库：从应用自带的实拍图里挑最接近的，免费。';return}}
  const b=e.target.closest('[data-a]');if(!b||!R.contains(b))return;if(busy&&b.dataset.a!=='goshop')return;const a=b.dataset.a,id=b.dataset.id,d=D();
  if(b.classList.contains('dis')&&a!=='apply'){if(a==='openshop'){const s=steps().find(x=>x.st!=='done');if(s){toast(`还差第 ${s.n} 步：${s.t}`);const el=BODY.querySelector(`.so-step[data-step="${s.n}"]`);reveal(el,1,1);el&&el.classList.add('flash');setTimeout(()=>el&&el.classList.remove('flash'),1200)}}return}
  switch(a){
   case 'back':return back();case 'xsheet':return closeSheet();case 'docs':return V.v==='docs'?null:go('docs');case 'hall':return go('hall');case 'tohome':return go('home');
   case 'ctxhelp':return helpSheet(V.v==='hall'||V.v==='app'?'hall':V.v==='shop'?'qc':'hall');case 'help':return helpSheet(id);case 'guidebook':return guidebook();case 'coach':return V.v==='home'?startCoach():(go('home'),setTimeout(startCoach,80));
   case 'apply':{if(b.dataset.why)return toast(b.dataset.why);if(id==='qc'&&!b.dataset.item&&!d.items.some(x=>!x.qc))return addSheet();return applyK(id,b.dataset.item||'')}
   case 'dosubmit':return sh&&doSubmit(sh);case 'app':return go('app',id);case 'rush':{const x=d.apps.find(y=>y.id===id);if(x){rush(x);toast('已加急，预计时间缩短到三分之一');render()}return}
   case 'fix':{const x=d.apps.find(y=>y.id===id);if(x)applyK(x.k,x.item,x.id);return}case 'collect':{const x=d.apps.find(y=>y.id===id);if(x)collect(x);return}case 'doc':return go('doc',id);
   case 'towin':{closeSheet(true);go('hall');setTimeout(()=>{const w=BODY&&BODY.querySelector(`.so-win[data-win="${id}"]`);if(w){reveal(w,1,1);w.classList.add('flash');setTimeout(()=>w.classList.remove('flash'),1400)}},60);return}
   case 'deposit':return depositSheet();case 'paydep':return payDep();case 'bank':{closeSheet(true);try{window.scOpenBank()}catch(err){toast('打开银行失败')}return}
   case 'openshop':return openShop();case 'goshop':{const sc=R.querySelector('.so-open');if(sc)sc.remove();V.stack=[];V.v='shop';V.vis=0;render();return}
   case 'additem':return addSheet();case 'repick':return sh&&sh._draw();case 'aipic':return sh&&aiPic(sh);case 'genitems':return sh&&genItems(sh);
   case 'saveitem':{const g=k=>(sh.querySelector(`[data-k=${k}]`)||{}).value||'';const err=sh.querySelector('.so-ferr');const name=g('name').trim(),price=parseFloat(g('price'));
     if(!name){err.textContent='填一下商品名称';return shake(sh)}if(!(price>0)){err.textContent='售价要大于 0';return shake(sh)}const x=newItem({name,cat:g('cat'),price:Math.round(price*100)/100,brand:g('brand').trim(),desc:g('desc').trim(),img:sh._pic});closeSheet();
     toast(`已添加「${x.name}」，下一步送检`);V.tab='items';render();return}
   case 'list':{const x=d.items.find(y=>y.id===id);if(x)listItem(x);return}case 'unlist':{const x=d.items.find(y=>y.id===id);if(x){x.st='ready';save();toast('已下架');render()}return}
   case 'tab':V.tab=id;return render();case 'togvisit':d.visit.on=!d.visit.on;save();toast(d.visit.on?'已开启角色来逛店':'已关闭：不会再调用 API');return render();case 'visitnow':return visit(true);
   case 'ship':{const o=d.orders.find(y=>y.id===id);if(o)ship(o);return}case 'editinfo':return infoSheet();
   case 'saveinfo':{const n=sh.querySelector('[data-k=name]').value.trim(),t=sh.querySelector('[data-k=intro]').value.trim();if(!n)return toast('店名不能为空');d.info.name=n;d.info.intro=t;save();closeSheet();render();return}}}

/* ---------- 入口（商城 我的） ---------- */
function entry(){const d=D();const n=steps().filter(s=>s.st==='done').length;
  return `<button type="button" class="sp-cd1 so-entry" data-so-open>${ic('store')}<div><b>${d.open?'我的店铺 · '+E(d.info.name||''):'我要开店'}</b><i>${d.open?`在售 ${d.items.filter(x=>x.st==='live').length} 件 · 待发货 ${d.orders.filter(o=>o.st==='paid').length} 单`:n?`开店进度 ${n}/5 · 继续办理`:'实名 · 执照 · 资质 · 质检 · 保证金'}</i></div><span class="so-mono">${d.open?'OPEN':n+'/5'}</span>${ic('chev')}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-so-open]');if(!b)return;e.preventDefault();e.stopPropagation();open()},true);
/* 后台推进：不在开店页面时也会制证/补正 */
setInterval(()=>{if(R)return;try{const ch=tick();ch.forEach(([t,a])=>{const k=a.k==='tm'&&(a.form||{}).mode==='品牌方授权'?'auth':a.k;toast(t==='fix'?`开店 · 「${SVC[a.k]}」需要补正`:`开店 · ${DOC[k].t} 制证完成，可以领取了`)})}catch(e){}},5000);
try{const ig=IG();if(ig)ig.regRefs(()=>D().items.map(x=>ig.keyIn(x.img)).filter(Boolean))}catch(e){}
window.scStoreOpen={open,close,entry,_reveal:sel=>reveal(BODY&&BODY.querySelector(sel),1),state:V,data:D,tick,render:()=>render(),startCoach,_cfg:o=>Object.assign(CFG,o||{}),_visit:f=>visit(f),
  _ff:id=>{const a=D().apps.find(x=>x.id===id);if(a&&a.st==='run'){a.start=Date.now()-a.dur*.999-50;}live()}};
})();
