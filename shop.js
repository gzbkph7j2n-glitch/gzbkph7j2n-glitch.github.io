/* 商城 v2 · 淘宝/京东式购物 App（黑白灰 + 实物照片）
   接管 renderModuleView('shop')，数据沿用 partitionsData.axsShop {cart,orders,favs,checkin} 与 shopPoints（星尘），
   旧商品 g1–g12（白百合风干书签…）id/名字/羁绊值不变，旧订单照常显示。
   新增：addrs 收货地址、hist 浏览足迹、qh 搜索历史、rv 我的评价；订单 {status,mode:self|gift|char,pay,paidAt,addr,peer,...}
   支付：钱包余额（window.scWallet）/ 星尘 / 找人代付（聊天里发代付卡，角色 [代付:同意|拒绝]）；送给TA：羁绊 + 聊天礼物卡。
   角色可用 [网购:商品名:附言] 给你下单 → 我的订单 + 物流 + 快递短信（window.scSms）。
   聊天卡片走 chat-convo.js 的 window.scConvoExt 扩展；代付卡是共享的 window.scPayRequest（外卖等也可用）。 */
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
const uid=p=>(p||'')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const money=n=>(Math.round((+n||0)*100)/100).toFixed(2);
const yuan=n=>{const s=money(n);return s.endsWith('.00')?s.slice(0,-3):s};
const MIN=60e3;
const fmtT=ts=>{const d=new Date(ts);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const mdhm=ts=>{const d=new Date(ts);return `${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const salesTxt=n=>n>=10000?(n/10000).toFixed(1).replace(/\.0$/,'')+'万+':n>=1000?Math.floor(n/100)*100+'+':String(n);

/* ---------- 人 ---------- */
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const charById=id=>chars().find(c=>c.id===id);
const shellD=()=>{try{return window.scShell&&scShell.data?scShell.data():PD().chatShell}catch(e){return PD().chatShell}};
const blocked=id=>{const d=shellD();return !!(d&&Array.isArray(d.blocked)&&d.blocked.includes(id))};
const cName=id=>{try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return short(n)}}catch(e){}return short((charById(id)||{}).name)||'TA'};
const myName=()=>{const d=shellD();return (d&&d.profile&&d.profile.name)||(appData.account&&appData.account.name)||'我'};
const myAv=()=>{const d=shellD();return (d&&d.profile&&d.profile.avatar)||(appData.account||{}).avatar||''};
const okSrc=s=>typeof s==='string'&&/^(data:image|https?:|assets\/|blob:)/.test(s);
const avHTML=(src,nm,cls)=>okSrc(src)?`<span class="sp-av ${cls||''}" style="background-image:url('${E(src)}')"></span>`:`<span class="sp-av ${cls||''}"><i>${E(String(nm||'·').trim()[0]||'·')}</i></span>`;
const cAv=(id,cls)=>{const c=charById(id)||{};return avHTML(c.avatar,cName(id),cls)};
const apiOK=()=>{const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)};

/* ---------- 图标 ---------- */
const IC={search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',cart:'<path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.2a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.1"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
 home:'<path d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
 user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.9-3.8 3.9-5.8 7.5-5.8s6.6 2 7.5 5.8"/>',chev:'<path d="M9 5l7 7-7 7"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10.1A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20z"/>',
 star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',gift:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/>',
 store:'<path d="M4 9.5L5.5 4h13L20 9.5M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5M5.5 12v8h13v-8"/>',
 headset:'<path d="M5 14v-2a7 7 0 0 1 14 0v2"/><rect x="4" y="13.5" width="3.5" height="5.5" rx="1.3"/><rect x="16.5" y="13.5" width="3.5" height="5.5" rx="1.3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17.5" cy="17.5" r="1.7"/>',box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
 pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',wallet:'<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M16 14.5h1.5"/>',
 coin:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3z"/>',people:'<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.7-3.2 2.8-4.8 5.5-4.8s4.8 1.6 5.5 4.8"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M15.5 14.3c2.4 0 4.2 1.4 5 4.2"/>',
 clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',edit:'<path d="M5 19h4L19 9l-4-4L5 15z"/>',
 flame:'<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.6 3.2-5.4 3.6-9.4 2.8 1.6 4.4 4 4.2 6.6 1-.6 1.6-1.6 1.8-2.8 1.6 1.4 2.4 3.4 2.4 5.6 0 3.2-2.4 5.6-6 5.6z"/>',
 msg:'<path d="M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2z"/>',back:'<path d="M15 5l-7 7 7 7"/>',
 flower:'<circle cx="12" cy="9" r="2.4"/><path d="M12 6.6c0-2.2 1.4-3.6 2.6-3 1.2.6.8 2.6-.8 3.9M14.4 9c2.2 0 3.6 1.4 3 2.6-.6 1.2-2.6.8-3.9-.8M12 11.4c0 2.2-1.4 3.6-2.6 3-1.2-.6-.8-2.6.8-3.9M9.6 9c-2.2 0-3.6-1.4-3-2.6.6-1.2 2.6-.8 3.9.8M12 12v9M12 17c-2-.2-3.4-1.4-3.8-3M12 18.5c1.8-.2 3-1.2 3.5-2.6"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',shirt:'<path d="M9 4l3 2 3-2 5 3-2 4-2-1v10H8V10l-2 1-2-4z"/>',lip:'<path d="M9 21h6V11H9zM10 11V6.5L14 4v7"/>',
 cookie:'<circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="10" r=".9" class="f"/><circle cx="14.5" cy="9" r=".9" class="f"/><circle cx="13" cy="14.5" r=".9" class="f"/><circle cx="9" cy="14" r=".9" class="f"/>',
 lamp:'<path d="M8 4h8l3 7H5zM12 11v8M8 20h8"/>',book:'<path d="M5 4.5h5.5A2.5 2.5 0 0 1 13 7v13a2 2 0 0 0-2-2H5zM19 4.5h-3.5A2.5 2.5 0 0 0 13 7"/><path d="M19 4.5V18h-6"/>',
 sign:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 14.5l2 2 4-4"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.8" cy="6" r=".9" class="f"/><circle cx="4.8" cy="12" r=".9" class="f"/><circle cx="4.8" cy="18" r=".9" class="f"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',share:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>',
 spark:'<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
 shield:'<path d="M12 3.5l7 2.8v5.2c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6.3z"/><path d="M9 12l2 2 4-4"/>',refund:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/><path d="M12 8v8M9.5 10.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>'};
const ic=(k,cls)=>`<svg class="sp-i ${cls||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

/* ---------- 商品 ---------- */
const IMG=k=>`assets/shop/${k}.webp`;
const CATS=[['鲜花','flower','flower','花间集鲜花'],['礼物','gift','gift','星尘小铺'],['数码','digital','phone','拾光数码旗舰店'],['服饰','wear','shirt','素衣服饰'],['美妆','beauty','lip','雾屿美妆'],['零食','snack','cookie','深夜食堂零食铺'],['家居','home','lamp','栖木家居'],['书籍','book','book','旧书页书店']];
const catOf=k=>CATS.find(c=>c[0]===k)||CATS[1];
const W2=['燕麦','炭灰','黑色'],SZ=['S','M','L','XL'];
/* [id,名字,分类,价格,原价,羁绊,销量,描述,图(第二张),sku,标签] */
const RAW=[
 ['g4','雨夜白玫瑰','鲜花',60,79,6,203,'一枝带刺的白玫瑰，附手写卡片。花头饱满，适合放在床头的细口瓶里。',1,[['规格',['单支','三支|+98','十一支|+380']],['贺卡',['手写贺卡','不需要']]]],
 ['lily','白百合花束','鲜花',168,218,10,1630,'六枝重瓣白百合配尤加利叶，雾面白纸包装，香气清淡。当天花材，顺丰冷链。',1,[['规格',['六枝','十枝|+90']],['贺卡',['手写贺卡','不需要']]]],
 ['redrose','红玫瑰花束','鲜花',199,259,16,4210,'卡罗拉红玫瑰，深红丝绒质感，配满天星与白色韩素纸。',1,[['支数',['11支','33支|+260','99支|+720']],['贺卡',['手写贺卡','不需要']]],['热卖']],
 ['sunflower','向日葵花束','鲜花',129,169,9,980,'三枝向日葵与黄莺草，藤编手提篮，送给需要一点阳光的人。',1,[['规格',['三枝','五枝|+60']]]],
 ['tulip','粉色郁金香花束','鲜花',139,179,9,1210,'荷兰进口郁金香十枝，粉白渐变，花苞期发货，回家慢慢开。',1,[['颜色',['粉色','白色','混色']]]],
 ['succulent','多肉组合盆栽','鲜花',59,79,4,3320,'桃蛋、白牡丹等三种多肉，铁艺小盆，半个月浇一次水。',1,[['款式',['单盆','三盆组合|+79']]]],
 ['g10','银杏叶标本框','鲜花',70,90,7,58,'压平的银杏叶，装在细黑框里。秋天被留下来了。',1,[['尺寸',['A5','A4|+40']]]],
 ['g2','星尘微光玻璃瓶','礼物',85,99,8,88,'摇晃后会浮起银白点阵微光。内置暖光灯串，USB 充电。',1,[['款式',['暖光','冷白光']]]],
 ['g3','古典希腊怀表','礼物',150,199,15,41,'刻着罗马数字的静谧时轮纪念物。机械机芯，附长链。',1,[['表盘',['白瓷','金色']],['刻字',['不刻字','刻字|+30']]]],
 ['g11','黑胶 · 夜曲集','礼物',120,148,12,36,'十二首极简钢琴曲，B 面是雨声。180g 黑胶。',1,[['版本',['标准版','限量蓝胶|+40']]]],
 ['musicbox','旋转木马八音盒','礼物',199,269,14,2160,'上弦后木马会转起来，曲目《天空之城》。',1,[['曲目',['天空之城','卡农','生日快乐']]],['热卖']],
 ['teddy','泰迪熊毛绒公仔','礼物',129,169,10,5230,'焦糖色长毛泰迪熊，40cm，抱起来软软的。',1,[['尺寸',['40cm','60cm|+70']]]],
 ['headphones','头戴式降噪耳机','数码',1999,2399,40,860,'主动降噪，铝合金头梁，续航 20 小时，适合通勤和熬夜写东西。',0,[['颜色',['天蓝','银色','深空灰']]],['新品']],
 ['earbuds','真无线蓝牙耳机','数码',899,1099,25,2.3e4,'入耳式主动降噪，单次续航 6 小时，充电盒无线充。',1,[['颜色',['雾白','曜黑']],['版本',['标准版','礼盒版|+50']]],['热卖']],
 ['instax','复古拍立得相机','数码',699,799,20,3600,'自动对焦，即拍即出，附 10 张相纸。',1,[['颜色',['焦糖棕','奶油白']],['套餐',['单机','加 40 张相纸|+199']]]],
 ['keyboard','复古机械键盘','数码',459,599,14,1720,'87 键热插拔，奶茶色 PBT 键帽，线性轴。',1,[['轴体',['线性轴','茶轴','静音轴']]]],
 ['watch','智能运动手表','数码',1299,1599,30,4100,'心率、血氧、睡眠监测，蓝宝石镜面，续航 14 天。',1,[['颜色',['钛灰','深海蓝']],['表带',['硅胶','尼龙|+60']]]],
 ['speaker','便携蓝牙音箱','数码',249,329,8,6200,'巴掌大小，防水，皮质提绳，适合放在窗台。',1,[['颜色',['雾白','炭黑']]]],
 ['ereader','电子书阅读器','数码',958,1099,22,1900,'6.8 英寸墨水屏，暖光可调，适合睡前读书。',1,[['容量',['16GB','32GB|+150']]]],
 ['scarf','羊绒围巾','服饰',399,599,12,2800,'内蒙古山羊绒，180×30cm，绕两圈刚好。',1,[['颜色',['燕麦','炭灰','酒红']]]],
 ['cardigan','慵懒针织毛衣','服饰',329,429,10,3900,'宽松落肩，羊毛混纺，不扎人。',1,[['颜色',W2],['尺码',SZ]]],
 ['sneaker','经典小白鞋','服饰',599,699,14,1.2e4,'头层牛皮，百搭低帮，鞋底防滑。',1,[['尺码',['36','37','38','39','40','41','42','43']]],['热卖']],
 ['beanie','针织毛线帽','服饰',89,129,4,8800,'粗针翻边，羊毛混纺，男女同款。',1,[['颜色',['墨绿','黑色','粉色']]]],
 ['gloves','小羊皮手套','服饰',269,359,8,1100,'意大利小羊皮，羊绒内衬，可触屏。',1,[['颜色',['黑色','棕色']],['尺码',['S','M','L']]]],
 ['perfume','冷杉木质淡香水','美妆',680,780,20,2700,'前调佛手柑，中调冷杉，后调雪松与旧书页。',0,[['容量',['30ml','50ml|+260']]]],
 ['lipstick','丝绒哑光口红','美妆',320,360,10,9600,'黑金管身，丝绒雾面，不拔干。',1,[['色号',['#01 枯玫瑰','#02 砖红','#03 豆沙']]]],
 ['handcream','护手霜礼盒','美妆',128,168,5,7400,'乳木果与白茶香，三支装，冬天放包里。',1,[['规格',['三支装','五支装|+60']]]],
 ['g9','雪松与旧书香薰','家居',90,119,9,97,'点上之后，房间像一座安静的图书馆。燃烧约 40 小时。',1,[['尺寸',['200g','400g|+60']]]],
 ['g7','深夜热可可','零食',25,32,2,512,'加一点肉桂，适合聊到很晚的夜里。冲泡装 10 包。',1,[['规格',['10包','20包|+22']]]],
 ['g8','柠檬磅蛋糕','零食',35,45,3,271,'切成薄片，配一杯不加糖的红茶。',1,[['规格',['整条','切片装']]]],
 ['macaron','法式马卡龙礼盒','零食',98,128,6,1.5e4,'十二枚，玫瑰、开心果、海盐焦糖等六种口味。',1,[['规格',['12枚','24枚|+88']]],['热卖']],
 ['truffle','松露巧克力礼盒','零食',168,218,10,6100,'比利时可可，手工松露，十六颗装。',1,[['规格',['16颗','25颗|+80']]]],
 ['cookies','手工巧克力曲奇','零食',45,59,3,2.1e4,'现烤厚曲奇，外酥里软，八块装。',1,[['口味',['经典巧克力','海盐焦糖','抹茶']]]],
 ['nuts','每日坚果','零食',79,99,3,3.6e4,'腰果、巴旦木、核桃与蔓越莓，30 小包。',1,[['规格',['30包','60包|+70']]]],
 ['mug','手作陶瓷马克杯','家居',69,89,4,4800,'窑变釉手作杯，380ml，每只纹路都不一样。',1,[['颜色',['月白','岩茶']]]],
 ['blanket','羊毛针织毯','家居',299,399,10,2300,'粗棒针编织，130×170cm，沙发和膝盖都需要。',1,[['颜色',['芥末黄','燕麦白']]]],
 ['lamp','复古台灯','家居',239,299,7,1500,'奶白玻璃灯罩，黄铜灯杆，暖光三档。',1,[['款式',['蘑菇款','木架款']]]],
 ['vase','玻璃花瓶','家居',59,79,3,5200,'手吹玻璃细口瓶，配一枝郁金香刚好。',1,[['尺寸',['小号','大号|+30']]]],
 ['cushion','针织抱枕','家居',89,119,3,6300,'粗针织面料，羽绒芯，45×45cm。',1,[['颜色',['奶白','焦糖']]]],
 ['g1','白百合风干书签','书籍',40,55,4,126,'夹在世界书里的低饱和花瓣标本。',1,[['款式',['单枚','三枚套装|+60']]]],
 ['g5','铜版画明信片 · 六枚','书籍',30,39,3,317,'旧植物图谱翻印，背面留白可写字。',1,[['款式',['植物图谱','城市旧影']]]],
 ['g6','苔绿封蜡套组','书籍',55,69,5,64,'火漆、印章与一小卷苔绿丝线。',1,[['印章',['月桂','字母','星星']]]],
 ['g12','玻璃笔与墨水','书籍',65,85,6,83,'墨色是很深的绿，像夜里的森林。',1,[['墨水',['森林绿','夜空蓝','炭黑']]]],
 ['fountainpen','金尖钢笔','书籍',268,328,9,970,'14K 金尖，细字，书写顺滑，附礼盒。',1,[['笔尖',['EF','F','M']]]],
 ['notebook','皮面手账本','书籍',88,118,4,5600,'植鞣皮封面，可替换内芯，越用越好看。',1,[['颜色',['棕色','焦糖']]]],
 ['poetry','外国诗选 · 精装五册','书籍',128,168,6,2200,'里尔克、叶芝、狄金森等五位诗人的诗选，布面精装。',1,[['版本',['精装五册','单册|-80']]]]
];
const P=RAW.map(r=>({id:r[0],name:r[1],cat:r[2],price:r[3],orig:r[4],boost:r[5],sales:Math.round(r[6]),desc:r[7],imgs:r[8]?[IMG(r[0]),IMG(r[0]+'-2')]:[IMG(r[0])],sku:r[9]||[],tags:r[10]||[],store:catOf(r[2])[3]}));
const pById=id=>P.find(p=>p.id===id);
const optP=o=>{const m=String(o).match(/\|([+-]\d+)$/);return m?+m[1]:0};
const optN=o=>String(o).replace(/\|[+-]\d+$/,'');
const skuPrice=(p,sel)=>p.price+(p.sku||[]).reduce((a,g,i)=>a+optP(g[1][(sel||[])[i]||0]||''),0);
const skuName=(p,sel)=>(p.sku||[]).map((g,i)=>optN(g[1][(sel||[])[i]||0])).join(' / ');
const skuKey=sel=>(sel||[]).join('-');

/* ---------- 数据 ---------- */
function S(){const pd=PD();const s=pd.axsShop||(pd.axsShop={cart:[],orders:[],favs:[],checkin:''});
  ['cart','orders','favs','addrs','hist','qh'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=[]});if(!s.rv||typeof s.rv!=='object')s.rv={};return s}
const pts=()=>PD().shopPoints??0;
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const cartN=()=>S().cart.reduce((a,c)=>a+(pById(c.id)?c.qty:0),0);
const W=()=>window.scWallet&&typeof scWallet.balance==='function'?scWallet:null;
const CARDN={debit:'银行卡',credit:'信用卡',family:'亲属卡'};
const wBal=()=>{const w=W();if(!w)return null;try{return +w.balance()}catch(e){return null}};
const wName=()=>{const w=W();try{return CARDN[w.active()]||'钱包'}catch(e){return '钱包'}};
const defAddr=()=>{const a=S().addrs;return a.find(x=>x.def)||a[0]||null};
const oItems=o=>(o.items||[]).map(it=>Object.assign({},it,{p:pById(it.id)}));
const oImg=o=>{const it=(o.items||[])[0];const p=it&&pById(it.id);return p?p.imgs[0]:''};
const oTitle=o=>{const its=o.items||[];return its.length?its[0].name+(its.length>1?` 等${its.reduce((a,x)=>a+x.qty,0)}件`:its[0].qty>1?` ×${its[0].qty}`:''):'商品'};

/* ---------- AI 上新（itemgen.js · window.scItemGen） ---------- */
const IG=window.scItemGen&&window.scItemGen.__v?window.scItemGen:null;
const GEN=()=>{const s=S();if(!Array.isArray(s.gen))s.gen=[];return s.gen};
const BASE_N=P.length;
const genP=g=>({id:g.id,name:g.name,cat:g.cat,price:g.price,orig:g.orig,boost:g.boost,sales:g.sales,desc:g.desc,imgs:[IG?IG.src(g.img):g.lib||IMG('g2')],sku:g.sku||[],tags:['上新'],store:g.store,gen:1,q:g.q||''});
function genSync(){const ids=new Set(GEN().map(g=>g.id));for(let i=P.length-1;i>=BASE_N;i--)if(!ids.has(P[i].id))P.splice(i,1);
  GEN().slice().reverse().forEach(g=>{const k=P.findIndex(p=>p.id===g.id);if(k<0)P.push(genP(g));else P[k]=genP(g)})}
try{if(IG){genSync();IG.regRefs(()=>GEN().map(g=>IG.keyIn(g.img)).filter(Boolean))}}catch(e){console.warn('[shop] gen',e)}
const LIBPOOL=()=>{const L=[];P.slice(0,BASE_N).forEach(p=>p.imgs.forEach(u=>L.push({src:u,text:p.name+' '+p.desc+' '+p.cat,cat:p.cat})));return L};
const CATN=CATS.map(c=>c[0]);
const GSYS=`你是国内电商平台的选品编辑。根据用户给的关键词 / 品牌名 / 主题，生成 8 件真实可信、能在淘宝京东买到的商品。只输出 JSON，不要解释，不要代码块。格式：
{"items":[{"name":"商品名，像电商标题但简洁，不超过 20 字","brand":"品牌或店铺名（用户给了品牌就用这个品牌）","price":售价数字,"orig":划线原价数字,"cat":"${CATN.join('/')} 中选一个","desc":"一句卖点描述，不超过 40 字","specs":[{"name":"规格名","options":["选项1","选项2"]}],"en":"short English description of how the product looks, for a product photo"}]}
要求：价格是人民币，符合该品牌和品类的真实价位；specs 0–2 组、每组 2–4 个选项；8 件之间不要重复；不写夸张功效。`;
function genNorm(arr,q){const out=[],seen=new Set(P.slice(0,BASE_N).map(p=>p.name));
  arr.forEach(r=>{if(!r||typeof r!=='object'||out.length>=10)return;const name=IG.str(r.name||r.title||r.商品名,30);if(!name||seen.has(name))return;seen.add(name);
    let price=IG.num(r.price??r.售价,0);if(!(price>0))return;price=Math.min(99999,price<100?Math.round(price*10)/10:Math.round(price));
    let orig=IG.num(r.orig??r.original_price??r.原价,0);if(!(orig>price))orig=Math.round(price*(1.15+(IG.hsh(name)%20)/100));
    const cat=CATN.includes(String(r.cat||r.category||'').trim())?String(r.cat||r.category).trim():(CATN.find(c=>String(r.cat||r.category||'').includes(c))||'礼物');
    const brand=IG.str(r.brand||r.shop||r.store||r.品牌,16);const store=!brand?catOf(cat)[3]:/店|铺|馆|社|坊|屋|旗舰|官方/.test(brand)?brand:brand+'官方旗舰店';
    const sku=(Array.isArray(r.specs||r.sku)?(r.specs||r.sku):[]).slice(0,2).map(g=>[IG.str(g&&(g.name||g.规格),6)||'规格',(Array.isArray(g&&g.options)?g.options:[]).map(o=>IG.str(o,12).replace(/\|/g,'/')).filter(Boolean).slice(0,4)]).filter(g=>g[1].length>=2);
    const h=IG.hsh(name+q);
    out.push({id:'gx_'+Date.now().toString(36)+h.toString(36).slice(0,4)+out.length,name,brand,store,price,orig,cat,desc:IG.str(r.desc||r.description||r.描述,60)||name,sku,en:IG.str(r.en||r.english||'',160),
      boost:Math.max(2,Math.min(40,Math.round(Math.sqrt(price)*.8))),sales:[60,180,420,960,2300,5200,12000][h%7]+h%97,q,ts:Date.now()})});
  return out}
const GS=IG?IG.state():null;let lastGenErr='';
async function genRun(q,mode){if(!IG||GS.busy)return;GS.busy=true;GS.err='';GS.ok='';GS.step='正在挑选「'+q+'」相关的商品…';const ctl=new AbortController();GS.ctl=ctl;rr();
  try{const txt=await IG.chat([{role:'system',content:GSYS},{role:'user',content:'关键词 / 品牌 / 主题：'+q}],{signal:ctl.signal});
    const items=genNorm(IG.arrOf(IG.json(txt),['items','products','goods','商品']),q);
    if(!items.length)throw new Error('模型返回的内容没法解析成商品，换个说法再试一次');
    const pool=LIBPOOL(),used=new Set();items.forEach(it=>{it.lib=IG.lib(pool,it.name+' '+it.desc+' '+q,it.cat,used);it.img=it.lib});
    let fail=0,cached=0;
    if(mode==='ai'){let done=0;IG.step('shop',GS,`商品已生成，正在配图 0/${items.length}`);
      await IG.pool(items,2,async it=>{const key=IG.keyOf('shop',it.name,it.brand);
        try{const r=await IG.draw(`Professional e-commerce product photograph of ${it.en||it.name} (${it.name}${it.brand?', '+it.brand:''}). Single product centered, soft diffused studio lighting, clean light grey seamless background, realistic materials and true colors, sharp focus, high detail, square composition, no text, no watermark.`,key,{signal:ctl.signal});
          it.img=IG.ref(key,it.lib);if(r.cached)cached++}catch(e){if(e&&e.name==='AbortError')throw e;fail++;lastGenErr=e.message||''}
        done++;IG.step('shop',GS,`商品已生成，正在配图 ${done}/${items.length}`)})}
    const nm=new Set(items.map(x=>x.name));const s0=S();s0.gen=GEN().filter(g=>!nm.has(g.name));const G=s0.gen;items.slice().reverse().forEach(it=>{delete it.en;G.unshift(it)});if(G.length>64)G.length=64;genSync();save();
    GS.ok=`已上新 ${items.length} 件「${q}」${mode==='ai'?(fail?`；${fail} 张生图失败，已用照片库代替（${lastGenErr}）`:cached?`；${cached} 张用了之前的缓存`:''):''}`;
    if(mode==='ai'&&fail===items.length){GS.err='生图全部失败，已用照片库代替：'+lastGenErr;GS.ok=`已上新 ${items.length} 件「${q}」`}
    ST.fresh=items.map(x=>x.id);ST.anim=2;GS.q=''}
  catch(e){GS.err=e&&e.name==='AbortError'?'已取消生成':(e&&e.message)||'生成失败'}
  GS.busy=false;GS.ctl=null;GS.step='';rr()}
function genClear(){const n=GEN().length;if(!n)return;confirmDo('清空 AI 上新',`删除 ${n} 件生成的商品？购物车和收藏里的会一起移除，已下的订单不受影响。`,()=>{
  const ids=new Set(GEN().map(g=>g.id));const s=S();s.gen=[];s.cart=s.cart.filter(c=>!ids.has(c.id));s.favs=s.favs.filter(x=>!ids.has(x));s.hist=s.hist.filter(x=>!ids.has(x));
  genSync();try{IG.trim(12)}catch(e){}ST.fresh=null;GS.ok='';GS.err='';save();toast('已清空上新商品');rr()})}
window.addEventListener('sc-itemgen-cfg',()=>{if(ST.v==='home'||ST.v==='me')rr()});

/* ---------- 物流 ---------- */
const CARR=[{name:'顺丰速运',num:'95338',pre:'SF'},{name:'京东物流',num:'950616',pre:'JD'},{name:'中通快递',num:'95311',pre:'78'}];
const SURN='王李张刘陈杨赵黄周吴徐孙马朱胡郭何林罗高';
const STEPS=[0,3,15,28,40,50,70];
function oNorm(o){/* 兼容旧订单（星尘兑换即送达） */
  if(!o.status){o.status='done';o.mode=o.mode||'gift';o.pay=o.pay||'stars';o.paidAt=o.paidAt||o.ts;o.legacy=true}
  if(!o.store){const p=pById(((o.items||[])[0]||{}).id);o.store=p?p.store:'星尘小铺'}
  if(o.status==='paid'&&o.carrier==null){const h=hsh(o.id);o.carrier=hsh(((o.items||[])[0]||{}).id||o.id)%3;o.no=CARR[o.carrier].pre+String(1e11+h%9e11).slice(0,12);o.rider=SURN[h%SURN.length]+'师傅';o.rph='1'+(3+h%6)+String(1e8+(h*7)%9e8).slice(0,9)}
  return o}
function stage(o){if(o.status!=='paid'&&o.status!=='done')return -1;if(o.status==='done'||o.recvAt)return 6;const t=(Date.now()-(o.paidAt||o.ts))/MIN;let k=0;STEPS.forEach((m,i)=>{if(t>=m)k=i});return k}
function stLabel(o){if(o.status==='unpaid')return o.peer&&!o.peer.refused?'等待代付':'待付款';if(o.status==='cancel')return '已取消';const k=stage(o);
  if(k>=6)return o.mode==='gift'?'已送达':(o.rated?'已完成':'待评价');if(k>=1)return k>=5?'派送中':'待收货';return '待发货'}
function track(o){oNorm(o);const c=CARR[o.carrier||0],k=stage(o),t0=o.paidAt||o.ts,to=o.mode==='gift'?cName(o.toId):'本人';
  const city=(o.addr&&o.addr.region||'').split(/\s+/).filter(Boolean).slice(-1)[0]||'市区';
  const L=[[`商家已接单，正在为您打包（${o.store}）`],[`已发货，${c.name}快递员已揽收，运单号 ${o.no}`],['快件已到达【本地转运中心】'],['快件已从转运中心发出，正在发往目的地'],[`快件已到达【${city}营业部】`],[`派送中：快递员${o.rider}（${o.rph}）正在为您派送，请保持电话畅通`],[o.mode==='gift'?`已签收，签收人：${to}。礼物已送到 TA 手上`:'已签收，签收人：本人。感谢使用'+c.name]];
  return L.map((x,i)=>({text:x[0],t:i===6&&o.recvAt&&o.recvAt<t0+STEPS[6]*MIN?o.recvAt:t0+STEPS[i]*MIN,done:i<=k})).filter(x=>x.done).reverse()}

/* ---------- 订单动作 ---------- */
function syncSmsN(){try{const d=window.scSms&&scSms.data&&scSms.data();if(d)d.shopN=S().orders.length}catch(e){}}
function newOrder(o){const s=S();o=Object.assign({id:'od'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ts:Date.now(),status:'unpaid'},o);
  o.total=+money(o.items.reduce((a,x)=>a+x.price*x.qty,0));s.orders.unshift(o);syncSmsN();save();return o}
function applyGift(o){const c=charById(o.toId);if(!c||o.giftDone)return;o.giftDone=true;const its=o.items||[];
  const add=its.reduce((a,x)=>a+((pById(x.id)||{}).boost||2)*x.qty,0);c.affinity=(c.affinity||0)+add;c.memories=c.memories||[];
  its.forEach(x=>c.memories.unshift(`收到你送的「${x.name}」${x.qty>1?' ×'+x.qty:''}`));
  const names=its.map(x=>x.name).join('、');
  const msg={type:'shopgift',text:'',gift:names,note:o.note||'',shop:{oid:o.id,pid:(its[0]||{}).id,n:its.reduce((a,x)=>a+x.qty,0)}};
  try{if(window.scConvo&&scConvo._add)scConvo._add(o.toId,'user',msg);else throw 0}catch(e){const now=new Date();(PD().chatHistory||(PD().chatHistory=[])).push(Object.assign({id:Date.now()*1000+Math.floor(Math.random()*1000),charId:o.toId,role:'user',ts:fmtT(now.getTime()),t:now.getTime()},msg,{type:'gift'}))}
  save();return add}
function markPaid(o,pay,payer){o.status='paid';o.pay=pay;o.paidAt=Date.now();if(payer)o.payer=payer;oNorm(o);let add=0;if(o.mode==='gift')add=applyGift(o)||0;save();return add}
function cancelOrder(o){if(o.status!=='unpaid')return;o.status='cancel';o.cancelAt=Date.now();if(o.peerMsg){const m=findMsg(o.peer&&o.peer.id,o.peerMsg);if(m&&m.status==='pending'){m.status='cancel';try{scConvo._draw()}catch(e){}}}save()}
function receive(o){if(o.status!=='paid')return;o.recvAt=Date.now();o.status='done';giveOwned(o);save()}
function giveOwned(o){if(o.owned||o.mode==='gift')return;o.owned=true;const g=PD().ownedGifts||(PD().ownedGifts=[]);(o.items||[]).forEach(x=>{for(let i=0;i<Math.min(x.qty,5);i++)g.push(x.name)})}
const findMsg=(cid,mid)=>{try{return (scConvo.messages(cid)||[]).find(m=>String(m.id)===String(mid))}catch(e){return null}};
/* 定时推进：签收、快递短信 */
function tick(){let ch=false;const sm=window.scSms;const smsOn=()=>{try{const d=sm.data();return d.set.on&&d.set.courier}catch(e){return false}};
  S().orders.forEach(o=>{if(o.status!=='paid')return;oNorm(o);const k=stage(o),c=CARR[o.carrier||0],it=oTitle(o).slice(0,18);
    if(sm&&sm.deliver&&!o.noSms&&smsOn()){const key='n:'+c.num;
      if(k>=1&&!o.sm1&&o.mode==='gift'){o.sm1=1;ch=true;sm.deliver({kind:'svc',key:'n:xcxp',name:'星尘小铺',num:'1069 2026 0029',text:`【星尘小铺】您赠送给${cName(o.toId)}的「${it}」已打包完成，交由${c.name}发出，运单号 ${o.no}，可在商城订单页查看物流。`})}
      if(k>=5&&!o.sm5&&o.mode!=='gift'){o.sm5=1;ch=true;sm.deliver({kind:'svc',key,name:c.name,num:c.num,text:`【${c.name}】${o.mode==='char'?cName(o.fromId)+'寄给您的':'您的'}快件（${it}）正在派送中，派件员${o.rider}（${o.rph}）预计 30 分钟内送达，请保持电话畅通。`})}
      if(k>=6&&!o.sm6&&o.mode!=='gift'){o.sm6=1;ch=true;sm.deliver({kind:'svc',key,name:c.name,num:c.num,text:`【${c.name}】您的快件 ${o.no}（${it}）已签收，签收人：本人。感谢使用${c.name}，期待再次为您服务。`})}}
    if(k>=6){o.status='done';o.recvAt=o.recvAt||((o.paidAt||o.ts)+STEPS[6]*MIN);giveOwned(o);ch=true}});
  if(ch){save();if(cur()==='shop'&&appEl.classList.contains('open')&&['orders','order','track','me'].includes(ST.v))rr()}}
setInterval(tick,20000);setTimeout(tick,4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

/* ---------- 共享代付卡（scPayRequest） ---------- */
const PR=window.scPayRequest&&window.scPayRequest.__v?window.scPayRequest:(window.scPayRequest={__v:1,H:{},
  register(src,h){this.H[src]=Object.assign(this.H[src]||{},h||{})},
  send(cid,req){req=Object.assign({src:'shop',title:'',amount:0},req||{});const m={type:'payreq',text:'',req,status:'pending'};
    try{if(window.scConvo&&scConvo._add)return scConvo._add(cid,'user',m)}catch(e){console.warn('[payreq]',e)}return null},
  pending(cid){try{return (scConvo.messages(cid)||[]).filter(m=>m.type==='payreq'&&m.role==='user'&&m.status==='pending')}catch(e){return (PD().chatHistory||[]).filter(m=>m.charId===cid&&m.type==='payreq'&&m.status==='pending')}},
  resolve(cid,act){const L=this.pending(cid);const m=L[L.length-1];if(!m)return null;m.status=act==='pay'?'paid':'refused';m.doneAt=Date.now();
    const h=this.H[m.req.src]||{};try{act==='pay'?h.paid&&h.paid(m.req,cid,m):h.refused&&h.refused(m.req,cid,m)}catch(e){console.warn('[payreq]',e)}save();try{scConvo._draw()}catch(e){}return m}});
(window.scPayRequestQ||[]).forEach(q=>{try{if(q[0]==='register')PR.register(q[1],q[2])}catch(e){}});window.scPayRequestQ={push:q=>{if(q&&q[0]==='register')PR.register(q[1],q[2])}};
PR.register('shop',{paid(req,cid){const o=S().orders.find(x=>x.id===req.ref);if(!o||o.status!=='unpaid')return;markPaid(o,'peer',cid);o.peer=Object.assign(o.peer||{},{paidAt:Date.now()});save();toast(`${cName(cid)} 帮你付了 ¥${yuan(o.total)}`);if(cur()==='shop')rr()},
  refused(req,cid){const o=S().orders.find(x=>x.id===req.ref);if(!o||o.status!=='unpaid')return;o.peer=Object.assign(o.peer||{},{refused:true,refAt:Date.now()});save();toast(`${cName(cid)} 拒绝了代付`);if(cur()==='shop')rr()},
  open(req){openOrder(req.ref)}});

/* ---------- 聊天卡片（chat-convo 的 scConvoExt） ---------- */
const X=window.scConvoExt||(window.scConvoExt={});
const prLabel=(m,me)=>m.status==='paid'?(me?'对方已代付':'已代付'):m.status==='refused'?'对方已拒绝':m.status==='cancel'?'已取消':(me?'等待对方付款':'轻触查看');
X.payreq=X.payreq||{
  preview:m=>`[代付请求] ¥${yuan((m.req||{}).amount)}`,
  describe:m=>{const r=m.req||{};return `[发来代付请求：${r.title||'订单'}${(r.items||[]).length?'（'+r.items.map(x=>x.name+(x.qty>1?'×'+x.qty:'')).join('、')+'）':''}，金额 ¥${money(r.amount)}，${m.status==='paid'?'你已帮忙付款':m.status==='refused'?'你已拒绝':m.status==='cancel'?'对方已取消':'等待你决定是否帮忙付'}]`},
  body:(m,me)=>{const r=m.req||{};return `<div class="scv-card spc pr ${m.status!=='pending'?'done':''}" data-scx><div class="spc-h">${ic('people')}<span>代付请求</span></div><div class="bd">${r.img?`<img class="spc-th" src="${E(r.img)}" alt="">`:`<span class="ic">${ic('cart')}</span>`}<span class="tx"><b>¥${money(r.amount)}</b><span>${E(r.title||'订单')}</span></span></div><div class="ft">${prLabel(m,me)}</div></div>`},
  tap:m=>{const r=m.req||{},h=PR.H[r.src]||{};if(h.open){try{h.open(r,m)}catch(e){}}else toast(prLabel(m,m.role==='user'))},
  prompt:(id)=>{const L=PR.pending(id);if(!L.length)return '';const m=L[L.length-1],r=m.req||{};
    return `\n\n用户刚请你帮忙代付：「${r.title||'订单'}」，金额 ¥${money(r.amount)}${(r.items||[]).length?'，内容：'+r.items.map(x=>x.name+(x.qty>1?'×'+x.qty:'')).join('、'):''}。按你的性格、你们的关系和你的经济状况决定：愿意付就单独一行写 [代付:同意]，不愿意就单独一行写 [代付:拒绝]，并像平时一样说几句话。`},
  parse:l=>{const mt=l.match(/^[\[【]\s*代付\s*[:：]\s*(同意|付款|帮付|已付|付了|拒绝|不付|不同意)\s*[\]】]$/);return mt?{ctl:{ext:'payreq',act:/拒绝|不/.test(mt[1])?'refuse':'pay'}}:null},
  control:(id,c)=>{if(latestPend(id)==='other'&&X.takeout&&X.takeout.__spOrig)return X.takeout.__spOrig(id,{ext:'takeout',act:c.act==='pay'?'accept':'refuse'});PR.resolve(id,c.act)}};
/* 和外卖的代付卡共存：[代付:同意/拒绝] 交给最近那一张待处理的卡 */
function latestPend(id){let M=[];try{M=scConvo.messages(id)||[]}catch(e){}let mine=0,other=0;
  M.forEach(m=>{if(m.role!=='user'||m.status!=='pending')return;if(m.type==='payreq')mine=Math.max(mine,m.t||0);else if(m.type==='takeout'&&m.kind==='payreq')other=Math.max(other,m.t||0)});
  return mine>=other?(mine?'mine':''):'other'}
function wrapTakeout(){const t=X.takeout;if(!t||t.__spOrig||typeof t.control!=='function')return;const orig=t.control;t.__spOrig=orig;
  t.control=(id,c)=>{if((c.act==='accept'||c.act==='refuse')&&latestPend(id)==='mine')return PR.resolve(id,c.act==='accept'?'pay':'refuse');return orig(id,c)}}
setTimeout(wrapTakeout,0);window.addEventListener('load',wrapTakeout);setTimeout(wrapTakeout,3000);
X.shopgift={
  preview:m=>`[礼物] ${m.gift||''}`,
  describe:m=>`[送出礼物：${m.gift||''}${m.note?'，附言：'+m.note:''}（在商城买的，已经寄给你）]`,
  body:(m,me)=>{const p=pById((m.shop||{}).pid);const n=(m.shop||{}).n||1;return `<div class="scv-card spc gf" data-scx>${p?`<div class="spc-im"><img src="${E(p.imgs[0])}" alt=""></div>`:''}<div class="bd">${p?'':`<span class="ic">${ic('gift')}</span>`}<span class="tx"><b>${E(m.gift||'礼物')}${n>1&&!/、/.test(m.gift||'')?' ×'+n:''}</b><span>${E(m.note||(me?'送出的礼物':'送你的礼物'))}</span></span></div><div class="ft">${ic('gift')}礼物 · 商城</div></div>`},
  tap:m=>{const o=(m.shop||{}).oid;if(o&&S().orders.some(x=>x.id===o))openOrder(o);else toast('礼物已送达')}};
X.shoporder={
  preview:m=>`[网购] ${m.name||''}`,
  describe:m=>`[你在商城给对方下单买了：${m.name||''}${m.note?'，附言：'+m.note:''}]`,
  body:(m,me)=>{const p=pById(m.pid);return `<div class="scv-card spc so" data-scx>${p?`<div class="spc-im"><img src="${E(p.imgs[0])}" alt=""></div>`:''}<div class="bd">${p?'':`<span class="ic">${ic('box')}</span>`}<span class="tx"><b>${E(m.name||'商品')}</b><span>${E(m.note||(me?'我下单了':'给你买的，记得签收'))}</span></span></div><div class="ft">${ic('truck')}网购订单 · 查看物流</div></div>`},
  tap:m=>{if(m.oid&&S().orders.some(x=>x.id===m.oid))openOrder(m.oid);else toast('订单还在生成')},
  prompt:(id,mode)=>{if(mode==='sms')return '';const L=P.slice().sort((a,b)=>hsh(a.id+id)%97-hsh(b.id+id)%97).slice(0,14).map(p=>p.name);
    return `\n需要时可以单独一行写 [网购:商品名] 或 [网购:商品名:附言]，表示你在商城给用户下单买东西（真的会寄到用户手上，别太频繁），商品名尽量从这些里选：${L.join('、')}。`},
  parse:l=>{const mt=l.match(/^[\[【]\s*网购\s*[:：]\s*([^:：\]】]{1,30}?)\s*(?:[:：]\s*(.{0,40}?))?\s*[\]】]$/);return mt?{type:'shoporder',text:'',name:mt[1].trim(),note:(mt[2]||'').trim()}:null},
  made:(m,id)=>{if(m.oid)return;const p=matchP(m.name);const price=p?p.price:0;m.pid=p?p.id:'';if(p)m.name=p.name;
    const o=newOrder({mode:'char',fromId:id,items:[{id:p?p.id:'x_'+hsh(m.name),name:p?p.name:m.name,qty:1,price,sku:p?skuName(p,[]):''}],note:m.note||'',addr:defAddr(),store:p?p.store:'商城',status:'paid'});
    o.pay='peer';o.payer=id;o.paidAt=Date.now();oNorm(o);m.oid=o.id;save()}};
function matchP(n){n=String(n||'').trim();if(!n)return null;return P.find(p=>p.name===n)||P.find(p=>p.name.includes(n)||n.includes(p.name))||P.find(p=>{let k=0;for(const ch of new Set(n))if(p.name.includes(ch))k++;return k>=Math.min(3,n.length)})||null}
/* 没填 API 时：角色回复后按好感度决定是否代付 */
window.addEventListener('sc-convo-change',e=>{const id=e.detail&&e.detail.charId;if(!id||apiOK())return;clearTimeout(window['__spPR'+id]);window['__spPR'+id]=setTimeout(()=>{try{
  if(window.scConvo&&scConvo.busy&&scConvo.busy(id))return;const L=PR.pending(id);if(!L.length)return;const m=L[L.length-1];const M=scConvo.messages(id)||[];
  if(!M.some(x=>x.role!=='user'&&(x.t||0)>(m.t||0)))return;const c=charById(id)||{};const pay=(c.affinity??60)>=55||Math.random()<.5;PR.resolve(id,pay?'pay':'refuse');
  scConvo._add&&scConvo._add(id,'peer',{type:'text',text:pay?'帮你付好了，记得查收。':'这次就不帮你付啦，自己来吧。'})}catch(err){console.warn('[shop]',err)}},1600)});

/* ---------- 评价 ---------- */
const NICK=['t***9','小***鱼','j***n','w***3','夏***日','m***o','阿***白','l***7','鹿***鹿','n***e','十***月','k***2'];
const RVP={鲜花:['花很新鲜，包装也好看，收到的人很开心','比图片还漂亮，第二天全开了','配送准时，卡片字写得很工整'],礼物:['质感很好，拿在手里沉甸甸的','送人很体面，包装用心','做工精致，比想象中好'],数码:['音质很好，降噪效果明显','颜值很高，续航也够用','发货快，正品，客服耐心'],
 服饰:['面料舒服，不起球，尺码标准','颜色很高级，穿着很暖和','版型好看，第二件了'],美妆:['味道很好闻，留香久','颜色显白，不拔干','包装精致，送礼很合适'],零食:['好吃不腻，已经回购','甜度刚好，包装严实','分量足，配茶刚好'],家居:['放在房间里氛围感一下就有了','做工好，没有异味','实物很好看，很喜欢'],书籍:['纸张厚实，印刷清楚','送给喜欢写字的朋友，很喜欢','包装很仔细，没有磕碰']};
function reviews(p){const h=hsh(p.id),n=4+h%3,pool=RVP[p.cat]||RVP.礼物,L=[];
  for(let i=0;i<n;i++){const k=hsh(p.id+i);L.push({who:NICK[k%NICK.length],star:k%7?5:4,text:pool[(k>>3)%pool.length]+(k%3?'':'，推荐！'),sku:p.sku.length?skuName(p,p.sku.map(g=>(k>>5)%g[1].length)):'',ts:Date.now()-((k%40)+1)*864e5})}
  return (S().rv[p.id]||[]).concat(L)}
const rvCount=p=>Math.max(6,Math.round(p.sales*.31))+(S().rv[p.id]||[]).length;

/* ---------- 状态 / 接管 ---------- */
const ST={v:'home',stack:[],tab:'home',q:'',sort:'all',cat:'鲜花',pid:null,oid:null,ot:'all',co:null,manage:false,sel:{},scroll:{}};
let SHEET=null,pending=null,bannerT=0;
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function clearMine(){if(String(appEl.dataset.axrv||'').startsWith('sp-'))delete appEl.dataset.axrv;appEl.classList.remove('sp-on','sp-scrolled');closeSheet(true);clearInterval(bannerT)}
window.openModuleApp=function(id){if(id==='shop'){Object.assign(ST,{v:'home',tab:'home',stack:[],q:'',manage:false});if(pending){Object.assign(ST,pending.st);ST.stack=pending.stack||[];pending=null}}else clearMine();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='shop'){try{return render()}catch(e){console.error('[shop]',e);clearMine()}}else clearMine();return prevRender.apply(this,arguments)};
const rr=()=>{if(cur()==='shop'&&appEl.classList.contains('open')){const b=box.querySelector('.sp-body');const sc=b?b.scrollTop:0;const same=b&&b.dataset.key===vkey();render();const nb2=box.querySelector('.sp-body');if(same&&nb2)nb2.scrollTop=sc}};
const vkey=()=>ST.v+':'+(ST.pid||ST.oid||ST.q||ST.cat||'');
function go(v,o){const b=box.querySelector('.sp-body');if(b)ST.scroll[vkey()]=b.scrollTop;ST.stack.push({v:ST.v,pid:ST.pid,oid:ST.oid,q:ST.q,cat:ST.cat});ST.v=v;Object.assign(ST,o||{});closeSheet(true);render();const nb2=box.querySelector('.sp-body');if(nb2)nb2.scrollTop=0}
function goBack(){closeSheet(true);const s=ST.stack.pop();if(!s){ST.v=ST.tab;render();return}Object.assign(ST,s);render();const b=box.querySelector('.sp-body');if(b)b.scrollTop=ST.scroll[vkey()]||0}
function goTab(t){ST.tab=t;ST.v=t;ST.stack=[];closeSheet(true);render();const b=box.querySelector('.sp-body');if(b)b.scrollTop=0}
function openOrder(oid){const st={v:'order',oid,tab:'me'};const stack=[{v:'me'},{v:'orders',ot:'all'}];
  if(cur()==='shop'&&appEl.classList.contains('open')){ST.tab='me';ST.stack=stack;Object.assign(ST,st);closeSheet(true);render();return}
  pending={st,stack};openModuleApp('shop')}
window.scShop={open:()=>openModuleApp('shop'),openOrder,products:()=>P.slice(),lib:()=>LIBPOOL(),find:matchP,orders:()=>S().orders,tick,state:ST,render:()=>rr(),
  _force:(oid,k)=>{const o=S().orders.find(x=>x.id===oid);if(o&&o.status==='paid'){o.paidAt=Date.now()-STEPS[k]*MIN-1000;tick()}}};
back&&back.addEventListener('click',e=>{if(cur()!=='shop')return;
  if(SHEET){e.stopImmediatePropagation();e.preventDefault();closeSheet();return}
  if(ST.stack.length||!['home','cat','cart','me'].includes(ST.v)){e.stopImmediatePropagation();e.preventDefault();goBack();return}
  if(ST.v!=='home'){e.stopImmediatePropagation();e.preventDefault();goTab('home')}},true);
function render(){appEl.classList.remove('scv-on','ccx-chat','ccx-sel');appEl.classList.add('sp-on');clearInterval(bannerT);
  const V={home,cat:catPage,cart,me,search,list,item,reviews:reviewsPage,checkout,paid:paidPage,orders,order:orderPage,track:trackPage,addr:addrPage,addrEdit,favs:favsPage,hist:histPage};
  const f=V[ST.v];if(!f){ST.v='home';return home()}return f()}
function page(view,html,opt){opt=opt||{};titleEl.textContent=opt.title||'';slot.innerHTML='';appEl.dataset.axrv='sp-'+view;appEl.classList.remove('sp-scrolled');
  box.innerHTML=`<div class="mod-body sp-body ${opt.tabs?'has-tab':''} ${opt.bar?'has-bar':''}" data-view="${view}" data-key="${E(vkey())}">${html}</div>${opt.bar||''}${opt.tabs?tabBar():''}`;
  const b=box.querySelector('.sp-body');b.addEventListener('scroll',()=>appEl.classList.toggle('sp-scrolled',b.scrollTop>8),{passive:true});
  box.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>goTab(x.dataset.tab));
  b.querySelectorAll('[data-p]').forEach(a=>a.addEventListener('click',ev=>{if(ev.target.closest('[data-add]'))return;go('item',{pid:a.dataset.p})}));
  b.querySelectorAll('[data-add]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();const p=pById(x.dataset.add);if(p)skuSheet(p,'cart')});
  b.querySelectorAll('img').forEach(im=>{im.addEventListener('load',()=>im.classList.add('ok'),{once:true});if(im.complete)im.classList.add('ok')});
  return b}
function nb(html,label,fn){const b=document.createElement('button');b.type='button';b.className='sp-nb';b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;slot.appendChild(b);return b}
function cartNb(){nb(`${ic('cart')}${cartN()?`<em>${cartN()>99?'99+':cartN()}</em>`:''}`,'购物车',()=>go('cart'))}
function tabBar(){const n=cartN();return `<nav class="sp-tab">${[['home','首页','home'],['cat','分类','grid'],['cart','购物车','cart'],['me','我的','user']].map(t=>`<button type="button" data-tab="${t[0]}" class="${ST.v===t[0]?'on':''}"><span>${ic(t[2])}${t[0]==='cart'&&n?`<em>${n>99?'99+':n}</em>`:''}</span><i>${t[1]}</i></button>`).join('')}</nav>`}
const priceH=(n,cls)=>`<span class="sp-pp ${cls||''}"><small>¥</small><b>${yuan(n).split('.')[0]}</b>${yuan(n).includes('.')?`<small>.${yuan(n).split('.')[1]}</small>`:''}</span>`;
function card(p){return `<article class="sp-pc" data-p="${p.id}"><div class="sp-ph"><img loading="lazy" src="${p.imgs[0]}" alt="${E(p.name)}"></div><div class="sp-pi"><h4>${p.tags.length?`<i class="sp-flag">${E(p.tags[0])}</i>`:''}${E(p.name)}</h4><div class="sp-tg"><span>包邮</span><span>羁绊+${p.boost}</span></div><div class="sp-pr">${priceH(p.price)}<span class="sp-sold">${salesTxt(p.sales)}人付款</span><button type="button" class="sp-add" data-add="${p.id}" aria-label="加入购物车">${ic('plus')}</button></div></div></article>`}
const grid=L=>`<div class="sp-grid">${L.map(card).join('')}</div>`;
function hist(id){const h=S().hist;const i=h.indexOf(id);if(i>-1)h.splice(i,1);h.unshift(id);if(h.length>30)h.length=30;save()}

/* ---------- 首页 ---------- */
const BANNERS=[{t:'冬日花礼',s:'满 199 减 30 · 当天配送',img:'lily',k:'鲜花'},{t:'送 TA 一点心意',s:'下单即送手写贺卡',img:'musicbox',k:'礼物'},{t:'数码好物季',s:'耳机 · 相机 · 阅读器',img:'headphones',k:'数码'},{t:'夜读时光',s:'诗集 · 钢笔 · 香薰',img:'g9',k:'书籍'}];
function home(){const s=S(),signed=s.checkin===today(),bal=wBal();
  const sd=ST.seed||0;const flash=sd?P.filter(p=>p.price>=40).sort((a,b)=>hsh(a.id+'fl'+sd)%997-hsh(b.id+'fl'+sd)%997).slice(0,6):['redrose','earbuds','macaron','scarf','perfume','teddy'].map(pById);
  const end=new Date();end.setHours(24,0,0,0);
  const fr=(ST.fresh||[]).map(pById).filter(Boolean);const feed=fr.concat(P.filter(p=>!fr.includes(p)).sort((a,b)=>hsh(a.id+'f'+(sd||''))%101-hsh(b.id+'f'+(sd||''))%101));
  const b=page('home',`<div class="sp-hero"><button type="button" class="sp-sbar" data-search>${ic('search')}<span>搜索 玫瑰 / 耳机 / 围巾</span><b>搜索</b></button></div>
    <div class="sp-ban"><div class="sp-bt">${BANNERS.map(x=>`<button type="button" class="sp-bs" data-cat="${x.k}"><img src="${IMG(x.img)}" alt=""><span class="sp-bx"><b>${x.t}</b><i>${x.s}</i></span></button>`).join('')}</div><div class="sp-bd">${BANNERS.map((x,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
    <div class="sp-cats">${CATS.map(c=>`<button type="button" data-cat="${c[0]}"><span>${ic(c[2])}</span><i>${c[0]}</i></button>`).join('')}<button type="button" data-go="favs"><span>${ic('star')}</span><i>收藏</i></button><button type="button" data-go="orders"><span>${ic('box')}</span><i>订单</i></button></div>
    <div class="sp-strip"><button type="button" data-go="wallet"><i>${ic('wallet')}</i><span><b>${bal==null?'未接入':'¥'+money(bal)}</b><em>${bal==null?'钱包':wName()+'余额'}</em></span></button><button type="button" data-go="sign"><i>${ic('coin')}</i><span><b>${pts()}</b><em>星尘 · ${signed?'今日已签':'签到 +20'}</em></span></button></div>
    ${IG?IG.panel('shop',GS,{count:GEN().length,ph:'如 无印良品 收纳 / 圣诞 / 露营',n:8}):''}
    <section class="sp-sec sp-flash"><div class="sp-sh2"><b>${ic('flame')}限时秒杀</b><span class="sp-cd" data-end="${end.getTime()}"></span><button type="button" data-cat="全部">更多 ${ic('chev')}</button></div>
      <div class="sp-hs">${flash.map(p=>`<button type="button" class="sp-fi" data-p="${p.id}"><img loading="lazy" src="${p.imgs[0]}" alt=""><b>${priceH(Math.round(p.price*.85))}</b><s>¥${yuan(p.price)}</s></button>`).join('')}</div></section>
    <div class="sp-ft" data-feed>${ic('heart')}猜你喜欢<button type="button" class="ig-rf" data-rf aria-label="换一批">${IG?IG.svg('ref'):''}换一批</button></div>${grid(feed)}<p class="sp-end">— 到底了 —</p>`,{tabs:1,title:'商城'});
  cartNb();
  if(IG)IG.bindPanel(b,'shop',GS,{gen:genRun,clear:genClear,opt:()=>({count:GEN().length,n:8})});
  {const rf=b.querySelector('[data-rf]');rf.onclick=()=>{ST.seed=(ST.seed||0)+1+Math.floor(Math.random()*997);ST.fresh=null;ST.anim=1;rr()};
   if(ST.anim){const a=ST.anim;ST.anim=0;if(a===1)b.querySelector('[data-rf]').classList.add('spin');
     [...b.querySelectorAll('.sp-flash .sp-fi')].concat([...b.querySelectorAll('.sp-grid .sp-pc')].slice(0,12)).forEach((el,i)=>{el.style.setProperty('--k',i%12);el.classList.add('ig-new')});
     if(a===2){const ft=b.querySelector('[data-feed]');if(ft)setTimeout(()=>{try{b.scrollTo({top:Math.max(0,ft.offsetTop-70),behavior:'smooth'})}catch(e){b.scrollTop=ft.offsetTop-70}},120)}}}
  b.querySelector('[data-search]').onclick=()=>go('search');
  b.querySelectorAll('[data-cat]').forEach(x=>x.onclick=()=>go('list',{cat:x.dataset.cat,q:'',sort:'all'}));
  b.querySelectorAll('[data-go]').forEach(x=>x.onclick=()=>{const g=x.dataset.go;if(g==='favs')go('favs');else if(g==='orders')go('orders',{ot:'all'});else if(g==='sign')sign();else if(g==='wallet'){const w=W();if(w&&w.open)w.open();else toast('在聊天「我的 › 钱包」里管理余额')}});
  const bt=b.querySelector('.sp-bt'),dots=b.querySelectorAll('.sp-bd i');let bi=0;
  const show=i=>{bi=(i+BANNERS.length)%BANNERS.length;bt.style.transform=`translateX(${-bi*100}%)`;dots.forEach((d,k)=>d.classList.toggle('on',k===bi))};
  bannerT=setInterval(()=>{if(!bt.isConnected)return clearInterval(bannerT);show(bi+1)},3800);
  let x0=null;bt.addEventListener('pointerdown',e=>{x0=e.clientX});bt.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>30){show(bi+(dx<0?1:-1));clearInterval(bannerT);e.preventDefault()}});
  const cd=b.querySelector('.sp-cd');const tk=()=>{if(!cd.isConnected)return;const l=Math.max(0,+cd.dataset.end-Date.now());const h=Math.floor(l/36e5),m=Math.floor(l/6e4)%60,s2=Math.floor(l/1e3)%60;cd.innerHTML=`<i>${pad(h)}</i>:<i>${pad(m)}</i>:<i>${pad(s2)}</i>`;setTimeout(tk,1000)};tk()}
function sign(){const s=S();if(s.checkin===today())return toast('今天已经签过了');s.checkin=today();PD().shopPoints=pts()+20;save();toast('签到成功，星尘 +20');rr()}

/* ---------- 分类 ---------- */
function catPage(){const c=catOf(ST.cat);const L=P.filter(p=>p.cat===c[0]);
  const b=page('cat',`<div class="sp-hero sm"><button type="button" class="sp-sbar" data-search>${ic('search')}<span>搜索商品</span></button></div><div class="sp-cw"><aside>${CATS.map(x=>`<button type="button" class="${x[0]===c[0]?'on':''}" data-c="${x[0]}">${x[0]}</button>`).join('')}</aside>
    <div class="sp-cr"><div class="sp-cban" data-more><img src="${L[0].imgs[0]}" alt=""><span><b>${c[3]}</b><i>${c[0]} · ${L.length} 件好物 ${ic('chev')}</i></span></div>
    ${L.map(p=>`<div class="sp-row" data-p="${p.id}"><img loading="lazy" src="${p.imgs[0]}" alt=""><div><b>${E(p.name)}</b><span>${salesTxt(p.sales)}人付款 · 羁绊+${p.boost}</span>${priceH(p.price)}</div><button type="button" class="sp-add" data-add="${p.id}" aria-label="加入购物车">${ic('plus')}</button></div>`).join('')}</div></div>`,{tabs:1,title:'分类'});
  cartNb();b.querySelector('[data-search]').onclick=()=>go('search');
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{ST.cat=x.dataset.c;render()});b.querySelector('[data-more]').onclick=()=>go('list',{cat:c[0],q:'',sort:'all'})}

/* ---------- 搜索 / 列表 ---------- */
const HOT=['玫瑰','耳机','围巾','巧克力','香水','八音盒','拍立得','毛衣','台灯','钢笔'];
function search(){const s=S();
  const b=page('search',`<div class="sp-sin"><label>${ic('search')}<input type="search" placeholder="搜索商品、品类" value="${E(ST.q)}" aria-label="搜索"></label><button type="button" data-go>搜索</button></div>
    ${s.qh.length?`<div class="sp-sh2 sm"><b>历史搜索</b><button type="button" data-clr aria-label="清空">${ic('trash')}</button></div><div class="sp-chips">${s.qh.map(q=>`<button type="button" data-q="${E(q)}">${E(q)}</button>`).join('')}</div>`:''}
    <div class="sp-sh2 sm"><b>猜你想搜</b></div><div class="sp-chips">${HOT.map(q=>`<button type="button" data-q="${q}">${q}</button>`).join('')}</div>
    <div class="sp-sh2 sm"><b>热销榜</b></div><ol class="sp-rank">${P.slice().sort((a,b)=>b.sales-a.sales).slice(0,6).map((p,i)=>`<li data-p="${p.id}"><em>${i+1}</em><img src="${p.imgs[0]}" alt=""><span><b>${E(p.name)}</b><i>${salesTxt(p.sales)}人付款</i></span></li>`).join('')}</ol>`,{title:'搜索'});
  const inp=b.querySelector('input');setTimeout(()=>{try{inp.focus()}catch(e){}},250);
  const run=q=>{q=String(q||'').trim();if(!q)return toast('输入想找的东西');const h=s.qh;const i=h.indexOf(q);if(i>-1)h.splice(i,1);h.unshift(q);if(h.length>12)h.length=12;save();ST.v='list';ST.q=q;ST.cat='';ST.sort='all';render()};
  inp.onkeydown=e=>{if(e.key==='Enter')run(inp.value)};b.querySelector('[data-go]').onclick=()=>run(inp.value);
  b.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>run(x.dataset.q));const c=b.querySelector('[data-clr]');c&&(c.onclick=()=>{s.qh=[];save();render()})}
function list(){const q=ST.q.trim().toLowerCase(),cat=ST.cat&&ST.cat!=='全部'?ST.cat:'';
  let L=P.filter(p=>(!cat||p.cat===cat)&&(!q||(p.name+p.desc+p.cat+p.store).toLowerCase().includes(q)||[...q].filter(ch=>p.name.includes(ch)).length>=Math.min(2,q.length)));
  if(ST.sort==='sales')L.sort((a,b)=>b.sales-a.sales);else if(ST.sort==='up')L.sort((a,b)=>a.price-b.price);else if(ST.sort==='down')L.sort((a,b)=>b.price-a.price);
  const b=page('list',`<div class="sp-sin top"><label data-s>${ic('search')}<span>${E(ST.q||cat||'全部商品')}</span></label></div><div class="sp-sort">${[['all','综合'],['sales','销量'],[ST.sort==='up'?'down':'up','价格'+(ST.sort==='up'?' ↑':ST.sort==='down'?' ↓':'')]].map(x=>`<button type="button" class="${ST.sort===x[0]||(x[1].startsWith('价格')&&/up|down/.test(ST.sort))?'on':''}" data-o="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${L.length?grid(L):`<div class="sp-empty">${ic('search')}<p>没有找到「${E(ST.q)}」相关的商品</p><span>换个词试试，比如 玫瑰、耳机</span></div>`}`,{title:cat||'搜索结果'});
  cartNb();b.querySelector('[data-s]').onclick=()=>go('search');b.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{ST.sort=x.dataset.o;render()})}
function favsPage(){const L=S().favs.map(pById).filter(Boolean);const b=page('favs',L.length?grid(L):`<div class="sp-empty">${ic('star')}<p>还没有收藏的商品</p><button type="button" class="sp-ghost" data-tab="home">去逛逛</button></div>`,{title:'我的收藏'});cartNb()}
function histPage(){const L=S().hist.map(pById).filter(Boolean);const b=page('hist',L.length?grid(L):`<div class="sp-empty">${ic('eye')}<p>还没有浏览记录</p></div>`,{title:'浏览足迹'});
  if(L.length)nb('<span class="sp-txt">清空</span>','清空足迹',()=>{S().hist=[];save();render()})}

/* ---------- 详情 ---------- */
function item(){const p=pById(ST.pid);if(!p){ST.v='home';return home()}hist(p.id);const s=S(),fav=s.favs.includes(p.id),R=reviews(p),sel=ST.sel[p.id]||(ST.sel[p.id]=p.sku.map(()=>0));
  const b=page('item',`<div class="sp-gal"><div class="sp-gt">${p.imgs.map(u=>`<div class="sp-gs"><img src="${u}" alt="${E(p.name)}"></div>`).join('')}</div>${p.imgs.length>1?`<span class="sp-gn">1/${p.imgs.length}</span>`:''}</div>
    <div class="sp-cd1"><div class="sp-prow">${priceH(skuPrice(p,sel),'lg')}<s>¥${yuan(p.orig)}</s><span class="sp-sold">已售 ${salesTxt(p.sales)}</span></div>
      <h2>${p.tags.length?`<i class="sp-flag">${E(p.tags[0])}</i>`:''}${E(p.name)}</h2><p class="sp-dsc">${E(p.desc)}</p>
      <div class="sp-svc"><span>${ic('check')}包邮</span><span>${ic('check')}7天无理由</span><span>${ic('check')}可送给TA</span><span>${ic('heart')}羁绊 +${p.boost}</span></div></div>
    <div class="sp-cd1 sp-kv"><button type="button" data-sku><span>选择</span><b>${p.sku.length?E(skuName(p,sel)):'默认'}</b>${ic('chev')}</button>
      <div><span>发货</span><b>${CARR[hsh(p.id)%3].name} · 包邮 · 预计 1 小时内送达</b></div><div><span>保障</span><b>正品保证 · 极速退款 · 运费险</b></div></div>
    <div class="sp-cd1 sp-rv"><div class="sp-sh2 sm"><b>评价 (${salesTxt(rvCount(p))})</b><button type="button" data-rv>好评率 ${96+hsh(p.id)%4}% ${ic('chev')}</button></div>
      ${R.slice(0,2).map(rvHTML).join('')}</div>
    <div class="sp-cd1 sp-shop"><span class="sp-slogo">${ic(catOf(p.cat)[2])}</span><div><b>${E(p.store)}</b><i>${P.filter(x=>x.store===p.store).length} 件在售 · 4.9 分</i></div><button type="button" data-store>进店</button></div>
    <div class="sp-cd1 sp-more"><div class="sp-sh2 sm"><b>看了又看</b></div><div class="sp-hs">${P.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,6).map(x=>`<button type="button" class="sp-fi" data-p="${x.id}"><img loading="lazy" src="${x.imgs[0]}" alt=""><b>${priceH(x.price)}</b></button>`).join('')}</div></div>
    <div class="sp-detail"><div class="sp-dh">商品详情</div><p>${E(p.desc)}</p>${p.imgs.map(u=>`<img loading="lazy" src="${u}" alt="">`).join('')}</div>`,
   {title:'',bar:`<div class="sp-bb"><button type="button" data-b="store">${ic('store')}<i>店铺</i></button><button type="button" data-b="cs">${ic('headset')}<i>客服</i></button><button type="button" data-b="fav" class="${fav?'on':''}">${ic('star')}<i>${fav?'已收藏':'收藏'}</i></button><button type="button" data-b="gift">${ic('gift')}<i>送TA</i></button><div class="sp-bp"><button type="button" data-b="cart">加入购物车</button><button type="button" data-b="buy">立即购买</button></div></div>`});
  cartNb();nb(ic('share'),'分享',()=>toast('链接已复制，快去分享给好友'));
  const gt=b.querySelector('.sp-gt'),gn=b.querySelector('.sp-gn');gt&&gt.addEventListener('scroll',()=>{if(gn)gn.textContent=`${Math.round(gt.scrollLeft/gt.clientWidth)+1}/${p.imgs.length}`},{passive:true});
  b.querySelector('[data-sku]').onclick=()=>skuSheet(p,'pick');b.querySelector('[data-rv]').onclick=()=>go('reviews',{pid:p.id});
  const st=()=>go('list',{cat:p.cat,q:'',sort:'all'});b.querySelector('[data-store]').onclick=st;
  box.querySelector('[data-b=store]').onclick=st;box.querySelector('[data-b=cs]').onclick=()=>toast(`客服：亲，${p.name}今天下单今天发，可以直接送给 TA 哦～`);
  box.querySelector('[data-b=fav]').onclick=()=>{const f=S().favs,i=f.indexOf(p.id);i<0?f.unshift(p.id):f.splice(i,1);save();toast(i<0?'已收藏':'已取消收藏');rr()};
  box.querySelector('[data-b=gift]').onclick=()=>skuSheet(p,'gift');box.querySelector('[data-b=cart]').onclick=()=>skuSheet(p,'cart');box.querySelector('[data-b=buy]').onclick=()=>skuSheet(p,'buy')}
const stars=n=>`<span class="sp-st">${[1,2,3,4,5].map(i=>ic('star',i<=n?'on':'')).join('')}</span>`;
const rvHTML=r=>`<div class="sp-rvi"><div class="sp-rvh">${r.mine?avHTML(myAv(),myName(),'xs'):`<span class="sp-av xs"><i>${E(r.who[0])}</i></span>`}<b>${E(r.mine?myName():r.who)}</b>${stars(r.star)}<i>${mdhm(r.ts).slice(0,5)}</i></div><p>${E(r.text)}</p>${r.sku?`<span class="sp-rvs">${E(r.sku)}</span>`:''}</div>`;
function reviewsPage(){const p=pById(ST.pid);if(!p)return goBack();const R=reviews(p);
  page('reviews',`<div class="sp-cd1"><div class="sp-rvtop"><b>${96+hsh(p.id)%4}%</b><span>好评率 · 共 ${salesTxt(rvCount(p))} 条评价</span></div><div class="sp-chips sm">${['全部','有图','回头客','包装好','质量好','物流快'].map((t,i)=>`<button type="button" class="${i?'':'on'}">${t}${i?' '+(10+hsh(p.id+t)%90):''}</button>`).join('')}</div></div>
    <div class="sp-cd1">${R.map(rvHTML).join('')}</div>`,{title:'商品评价'})}

/* ---------- 规格 / 购物车 ---------- */
function sheet(html,cls){closeSheet(true);const dim=document.createElement('div');dim.className='sp-dim';const sh=document.createElement('div');sh.className='sp-shw '+(cls||'');sh.innerHTML=html;
  appEl.appendChild(dim);appEl.appendChild(sh);requestAnimationFrame(()=>{dim.classList.add('on');sh.classList.add('on')});dim.onclick=()=>closeSheet();SHEET={dim,sh};
  sh.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>closeSheet());return sh}
function closeSheet(now){if(!SHEET)return;const {dim,sh}=SHEET;SHEET=null;if(now){dim.remove();sh.remove();return}dim.classList.remove('on');sh.classList.remove('on');setTimeout(()=>{dim.remove();sh.remove()},260)}
function skuSheet(p,mode){const sel=(ST.sel[p.id]||(ST.sel[p.id]=p.sku.map(()=>0))).slice();let qty=1;
  const draw=()=>{const pr=skuPrice(p,sel);sh.querySelector('.sp-skp').innerHTML=priceH(pr,'lg');sh.querySelector('.sp-sks').textContent='已选：'+(p.sku.length?skuName(p,sel):'默认')+(qty>1?` ×${qty}`:'');sh.querySelector('.sp-qn').textContent=qty;
    sh.querySelectorAll('[data-g]').forEach(b=>b.classList.toggle('on',sel[+b.dataset.g]===+b.dataset.o))};
  const btns=mode==='pick'?`<button type="button" class="b2" data-a="cart">加入购物车</button><button type="button" class="b1" data-a="buy">立即购买</button>`:mode==='cart'?`<button type="button" class="b1 w" data-a="cart">加入购物车</button>`:mode==='gift'?`<button type="button" class="b1 w" data-a="gift">${ic('gift')}送给 TA</button>`:`<button type="button" class="b1 w" data-a="buy">立即购买</button>`;
  const sh=sheet(`<div class="sp-skh"><img src="${p.imgs[0]}" alt=""><div><div class="sp-skp"></div><span class="sp-sks"></span></div><button type="button" class="sp-x" data-x aria-label="关闭">${ic('x')}</button></div>
    <div class="sp-skb">${p.sku.map((g,i)=>`<div class="sp-skg"><b>${E(g[0])}</b><div>${g[1].map((o,k)=>`<button type="button" data-g="${i}" data-o="${k}">${E(optN(o))}${optP(o)?`<small>${optP(o)>0?'+':''}${optP(o)}</small>`:''}</button>`).join('')}</div></div>`).join('')}
    <div class="sp-skg row"><b>数量</b><span class="sp-step"><button type="button" data-q="-1" aria-label="减少">${ic('minus')}</button><i class="sp-qn">1</i><button type="button" data-q="1" aria-label="增加">${ic('plus')}</button></span></div></div>
    <div class="sp-ska">${btns}</div>`,'sku');
  sh.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{sel[+b.dataset.g]=+b.dataset.o;draw()});
  sh.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{qty=Math.max(1,Math.min(99,qty+ +b.dataset.q));draw()});
  sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ST.sel[p.id]=sel.slice();const a=b.dataset.a,line={id:p.id,qty,sk:skuKey(sel),sku:p.sku.length?skuName(p,sel):'',price:skuPrice(p,sel)};
    if(a==='cart'){addCart(line);closeSheet();toast('已加入购物车');rr();return}
    ST.co={items:[line],mode:a==='gift'?'gift':'self',to:a==='gift'?firstChar():null,note:'',addrId:(defAddr()||{}).id,fromCart:false};go('checkout')});
  draw()}
function addCart(l){const c=S().cart;const x=c.find(y=>y.id===l.id&&(y.sk||'')===(l.sk||''));if(x)x.qty=Math.min(99,x.qty+l.qty);else c.unshift({id:l.id,qty:l.qty,sk:l.sk,sku:l.sku});save()}
const lineOf=c=>{const p=pById(c.id);if(!p)return null;const sel=(c.sk||'').split('-').filter(x=>x!=='').map(Number);return {id:c.id,qty:c.qty,sk:c.sk||'',sku:c.sku||(p.sku.length?skuName(p,sel):''),price:skuPrice(p,sel),p}};
function cart(){const s=S();s.cart=s.cart.filter(c=>pById(c.id));const L=s.cart.map(lineOf);const chosen=L.filter((l,i)=>s.cart[i].sel!==false);const all=L.length&&chosen.length===L.length;
  const total=chosen.reduce((a,l)=>a+l.price*l.qty,0);const groups={};L.forEach((l,i)=>{(groups[l.p.store]=groups[l.p.store]||[]).push([l,i])});
  const ck=(on,attr)=>`<button type="button" class="sp-ck ${on?'on':''}" ${attr} aria-label="选择">${ic('check')}</button>`;
  const b=page('cart',L.length?Object.keys(groups).map(st=>`<div class="sp-cd1 sp-cg"><div class="sp-cgh">${ck(groups[st].every(([l,i])=>s.cart[i].sel!==false),`data-gs="${E(st)}"`)}${ic('store')}<b>${E(st)}</b>${ic('chev')}</div>
      ${groups[st].map(([l,i])=>`<div class="sp-ci">${ck(s.cart[i].sel!==false,`data-ck="${i}"`)}<img data-p="${l.id}" src="${l.p.imgs[0]}" alt=""><div class="sp-cm"><b data-p="${l.id}">${E(l.p.name)}</b>${l.sku?`<span class="sp-ckv">${E(l.sku)}</span>`:''}<div>${priceH(l.price)}<span class="sp-step sm"><button type="button" data-cq="${i}" data-d="-1" aria-label="减少">${ic('minus')}</button><i>${l.qty}</i><button type="button" data-cq="${i}" data-d="1" aria-label="增加">${ic('plus')}</button></span></div></div></div>`).join('')}</div>`).join('')
      +`<div class="sp-ft">${ic('heart')}你可能还喜欢</div>${grid(P.filter(p=>!s.cart.some(c=>c.id===p.id)).slice(0,6))}`
     :`<div class="sp-empty big">${ic('cart')}<p>购物车竟然是空的</p><span>再忙，也要记得买点什么犒赏自己</span><button type="button" class="sp-ghost" data-tab="home">去逛逛</button></div><div class="sp-ft">${ic('heart')}猜你喜欢</div>${grid(P.slice(6,14))}`,
   {title:`购物车${cartN()?`(${cartN()})`:''}`,tabs:1,bar:L.length?`<div class="sp-pay"><label data-all>${ck(all,'')}<span>全选</span></label>${ST.manage?`<span class="sp-sum"></span><button type="button" class="sp-go del" data-del ${chosen.length?'':'disabled'}>删除(${chosen.length})</button>`:`<span class="sp-sum">合计 ${priceH(total)}</span><button type="button" class="sp-go" data-co ${chosen.length?'':'disabled'}>结算(${chosen.reduce((a,l)=>a+l.qty,0)})</button>`}</div>`:''});
  if(L.length)nb(`<span class="sp-txt">${ST.manage?'完成':'管理'}</span>`,'管理',()=>{ST.manage=!ST.manage;render()});
  box.querySelectorAll('[data-all]').forEach(x=>x.onclick=e=>{e.preventDefault();s.cart.forEach(c=>c.sel=!all);save();render()});
  b.querySelectorAll('[data-ck]').forEach(x=>x.onclick=()=>{const c=s.cart[+x.dataset.ck];c.sel=c.sel===false;save();render()});
  b.querySelectorAll('[data-gs]').forEach(x=>x.onclick=()=>{const g=groups[x.dataset.gs];const on=g.every(([l,i])=>s.cart[i].sel!==false);g.forEach(([l,i])=>s.cart[i].sel=!on);save();render()});
  b.querySelectorAll('[data-cq]').forEach(x=>x.onclick=()=>{const c=s.cart[+x.dataset.cq];const n=c.qty+ +x.dataset.d;if(n<1)return confirmDo('删除商品','确定把这件商品移出购物车？',()=>{s.cart.splice(+x.dataset.cq,1);save();render()});c.qty=Math.min(99,n);save();render()});
  const del=box.querySelector('[data-del]');del&&(del.onclick=()=>confirmDo('删除商品',`确定删除选中的 ${chosen.length} 件商品？`,()=>{s.cart=s.cart.filter(c=>c.sel===false);ST.manage=false;save();render()}));
  const co=box.querySelector('[data-co]');co&&(co.onclick=()=>{ST.co={items:chosen.map(l=>({id:l.id,qty:l.qty,sk:l.sk,sku:l.sku,price:l.price})),mode:'self',to:null,note:'',addrId:(defAddr()||{}).id,fromCart:true};go('checkout')})}
const firstChar=()=>{const c=chars().find(c=>!blocked(c.id));return c?c.id:null};

/* ---------- 结算 ---------- */
function checkout(){const co=ST.co;if(!co||!co.items.length){ST.v='cart';return cart()}const s=S();const a=s.addrs.find(x=>x.id===co.addrId)||defAddr();if(a)co.addrId=a.id;
  const total=co.items.reduce((x,l)=>x+l.price*l.qty,0),boost=co.items.reduce((x,l)=>x+((pById(l.id)||{}).boost||0)*l.qty,0);const gift=co.mode==='gift',to=co.to&&charById(co.to);
  const b=page('checkout',`<div class="sp-seg"><button type="button" class="${gift?'':'on'}" data-m="self">${ic('box')}寄给自己</button><button type="button" class="${gift?'on':''}" data-m="gift">${ic('gift')}送给 TA</button></div>
    ${gift?`<div class="sp-cd1 sp-to"><div class="sp-sh2 sm"><b>收礼人</b><span>由 TA 本人签收，地址对你保密</span></div><div class="sp-peers">${chars().map(c=>`<button type="button" class="${co.to===c.id?'on':''}" data-to="${c.id}" ${blocked(c.id)?'disabled':''}>${cAv(c.id)}<i>${E(cName(c.id))}</i>${blocked(c.id)?'<em>已拉黑</em>':''}</button>`).join('')||'<p class="sp-mut">还没有角色，先去档案里添加</p>'}</div>
      <label class="sp-note">${ic('edit')}<input type="text" maxlength="30" placeholder="写一句附言（会和礼物一起出现在聊天里）" value="${E(co.note)}"></label></div>`
     :`<button type="button" class="sp-cd1 sp-ad" data-addr>${ic('pin')}${a?`<div><b>${E(a.name)}<span>${E(a.phone)}</span>${a.def?'<em>默认</em>':''}</b><i>${E(a.region+' '+a.detail)}</i></div>`:'<div><b>添加收货地址</b><i>填写后才能下单</i></div>'}${ic('chev')}</button>`}
    <div class="sp-cd1 sp-col">${co.items.map(l=>{const p=pById(l.id);return `<div class="sp-oi"><img src="${p.imgs[0]}" alt=""><div><b>${E(p.name)}</b>${l.sku?`<span class="sp-ckv">${E(l.sku)}</span>`:''}<span class="sp-mut">7天无理由退货</span></div><span class="sp-oip">${priceH(l.price)}<i>×${l.qty}</i></span></div>`}).join('')}
      <div class="sp-kvl"><span>配送</span><b>${CARR[hsh(co.items[0].id)%3].name} · 包邮</b></div><div class="sp-kvl"><span>运费险</span><b>商家赠送</b></div>${gift?`<div class="sp-kvl"><span>心意</span><b>羁绊 +${boost}</b></div>`:''}
      <div class="sp-kvl"><span>商品金额</span><b>¥${money(total)}</b></div></div>
    <p class="sp-fine">提交订单即表示同意《商城用户协议》。送给 TA 的礼物会在聊天里出现礼物卡片。</p>`,
   {title:'确认订单',bar:`<div class="sp-pay"><span class="sp-sum">共 ${co.items.reduce((x,l)=>x+l.qty,0)} 件，合计 ${priceH(total)}</span><button type="button" class="sp-go" data-sub>提交订单</button></div>`});
  b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{co.mode=x.dataset.m;if(co.mode==='gift'&&!co.to)co.to=firstChar();render()});
  b.querySelectorAll('[data-to]').forEach(x=>x.onclick=()=>{co.to=x.dataset.to;render()});
  const n=b.querySelector('.sp-note input');n&&(n.oninput=()=>co.note=n.value);
  const ad=b.querySelector('[data-addr]');ad&&(ad.onclick=()=>go('addr',{pick:true}));
  box.querySelector('[data-sub]').onclick=()=>{if(gift){if(!to)return toast('选一个收礼人');if(blocked(to.id))return toast('已拉黑，无法送礼')}else if(!a){toast('请先添加收货地址');return go('addrEdit',{aid:null,pick:true})}
    const o=newOrder({mode:co.mode,toId:gift?to.id:null,note:gift?co.note.trim():'',addr:gift?null:Object.assign({},a),store:(pById(co.items[0].id)||{}).store,items:co.items.map(l=>({id:l.id,name:pById(l.id).name,qty:l.qty,price:l.price,sku:l.sku}))});
    if(co.fromCart){s.cart=s.cart.filter(c=>!co.items.some(l=>l.id===c.id&&(l.sk||'')===(c.sk||'')));save()}
    ST.co=null;ST.stack=ST.stack.filter(x=>x.v!=='checkout');ST.v='order';ST.oid=o.id;render();paySheet(o)}}
function paySheet(o){const bal=wBal(),gift=o.mode==='gift';let m=bal!=null&&bal>=o.total?'wallet':pts()>=o.total?'stars':bal!=null?'wallet':'stars';let peer=null;
  const peers=chars().filter(c=>!blocked(c.id)&&c.id!==o.toId);
  const sh=sheet(`<div class="sp-ph2"><button type="button" class="sp-x" data-x aria-label="关闭">${ic('x')}</button><b>确认付款</b><span></span></div><div class="sp-amt">${priceH(o.total,'xl')}<i>${E(oTitle(o))}${gift?' · 送给 '+E(cName(o.toId)):''}</i></div>
    <div class="sp-pm">${bal!=null?`<button type="button" data-pm="wallet">${ic('wallet')}<span><b>${wName()}余额</b><i>可用 ¥${money(bal)}${bal<o.total?' · 余额不足':''}</i></span><em></em></button>`:''}
      <button type="button" data-pm="stars">${ic('coin')}<span><b>星尘抵扣</b><i>1 星尘 = ¥1 · 剩余 ${pts()}${pts()<o.total?' · 不足':''}</i></span><em></em></button>
      <button type="button" data-pm="peer">${ic('people')}<span><b>找人代付</b><i>发给 TA，TA 在聊天里决定付不付</i></span><em></em></button></div>
    <div class="sp-peers sm" hidden>${peers.map(c=>`<button type="button" data-pe="${c.id}">${cAv(c.id)}<i>${E(cName(c.id))}</i></button>`).join('')||'<p class="sp-mut">没有可以代付的人</p>'}</div>
    <button type="button" class="sp-big" data-ok>确认付款</button>`,'pay');
  const draw=()=>{sh.querySelectorAll('[data-pm]').forEach(b=>b.classList.toggle('on',b.dataset.pm===m));const pe=sh.querySelector('.sp-peers');pe.hidden=m!=='peer';
    sh.querySelectorAll('[data-pe]').forEach(b=>b.classList.toggle('on',b.dataset.pe===peer));sh.querySelector('[data-ok]').textContent=m==='peer'?(peer?`发给 ${cName(peer)} 代付`:'选择代付人'):m==='stars'?`用 ${Math.ceil(o.total)} 星尘支付`:`确认付款 ¥${money(o.total)}`};
  sh.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{m=b.dataset.pm;draw()});sh.querySelectorAll('[data-pe]').forEach(b=>b.onclick=()=>{peer=b.dataset.pe;draw()});
  sh.querySelector('[data-ok]').onclick=()=>{
    if(m==='peer'){if(!peer)return toast('选一个人帮你付');const msg=PR.send(peer,{src:'shop',ref:o.id,title:oTitle(o),amount:o.total,img:oImg(o),items:(o.items||[]).map(x=>({name:x.name,qty:x.qty}))});
      if(!msg)return toast('聊天还没准备好，稍后再试');o.peer={id:peer,at:Date.now()};o.peerMsg=msg.id;save();closeSheet();rr();
      setTimeout(()=>sheet(`<div class="sp-done">${ic('msg')}<b>代付请求已发给 ${E(cName(peer))}</b><p>TA 会在聊天里决定要不要帮你付。付款后订单会自动更新。</p><button type="button" class="sp-big" data-chat>去聊天</button><button type="button" class="sp-big ghost" data-x>留在商城</button></div>`,'done').querySelector('[data-chat]').onclick=()=>{closeSheet(true);try{scConvo.open(peer)}catch(e){toast('打开聊天失败')}},280);return}
    const btn=sh.querySelector('[data-ok]');
    if(m==='wallet'){const w=W();const r=w.addTxn({type:'shop',amount:o.total,peer:o.store||'商城',note:oTitle(o)});if(!r||r.ok===false)return toast(r&&r.reason==='insufficient'?'余额不足，换个方式吧':'付款失败')}
    else{if(pts()<o.total)return toast(`星尘不足，还差 ${Math.ceil(o.total-pts())}`);PD().shopPoints=pts()-Math.ceil(o.total)}
    btn.disabled=true;btn.innerHTML='<i class="sp-spin"></i>支付中…';
    setTimeout(()=>{const add=markPaid(o,m);closeSheet(true);ST.v='paid';ST.oid=o.id;render();if(gift)toast(`已送给 ${cName(o.toId)}，羁绊 +${add}`)},650)};
  draw()}
function paidPage(){const o=S().orders.find(x=>x.id===ST.oid);if(!o){ST.v='home';return home()}const gift=o.mode==='gift';
  const b=page('paid',`<div class="sp-ok">${ic('check')}<b>${gift?'礼物已送出':'支付成功'}</b><p>${gift?`${E(cName(o.toId))} 会在聊天里收到你的礼物${o.note?'和附言':''}`:'商家正在为你打包，物流信息会通过短信通知你'}</p>${priceH(o.total,'lg')}
    <div class="sp-okb"><button type="button" data-o>查看订单</button>${gift?`<button type="button" data-chat>去聊天</button>`:''}<button type="button" data-h>继续逛逛</button></div></div><div class="sp-ft">${ic('heart')}为你推荐</div>${grid(P.filter(p=>p.cat===((pById(o.items[0].id)||{}).cat)).slice(0,6))}`,{title:'支付结果'});
  b.querySelector('[data-o]').onclick=()=>{ST.v='order';render()};b.querySelector('[data-h]').onclick=()=>goTab('home');const c=b.querySelector('[data-chat]');c&&(c.onclick=()=>{try{scConvo.open(o.toId)}catch(e){}})}

/* ---------- 地址 ---------- */
function addrPage(){const s=S();const b=page('addr',`${s.addrs.length?s.addrs.map(a=>`<div class="sp-cd1 sp-ai" data-a="${a.id}"><div><b>${E(a.name)}<span>${E(a.phone)}</span>${a.def?'<em>默认</em>':''}</b><i>${E(a.region+' '+a.detail)}</i></div><button type="button" data-e="${a.id}" aria-label="编辑">${ic('edit')}</button></div>`).join(''):`<div class="sp-empty">${ic('pin')}<p>还没有收货地址</p></div>`}`,{title:'收货地址',bar:`<div class="sp-pay"><button type="button" class="sp-go w" data-new>${ic('plus')}新增收货地址</button></div>`});
  b.querySelectorAll('[data-a]').forEach(x=>x.onclick=e=>{if(e.target.closest('[data-e]'))return;if(ST.pick&&ST.co){ST.co.addrId=x.dataset.a;goBack()}});
  b.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>go('addrEdit',{aid:x.dataset.e}));box.querySelector('[data-new]').onclick=()=>go('addrEdit',{aid:null})}
function addrEdit(){const s=S();const a=s.addrs.find(x=>x.id===ST.aid)||{name:myName()==='我'?'':myName(),phone:'',region:'',detail:'',def:!s.addrs.length};
  const b=page('addrEdit',`<div class="sp-cd1 sp-form"><label><span>收货人</span><input data-f="name" value="${E(a.name)}" placeholder="名字"></label><label><span>手机号</span><input data-f="phone" inputmode="tel" value="${E(a.phone)}" placeholder="11 位手机号"></label>
    <label><span>所在地区</span><input data-f="region" value="${E(a.region)}" placeholder="省 市 区，如 上海市 徐汇区"></label><label><span>详细地址</span><input data-f="detail" value="${E(a.detail)}" placeholder="街道、楼牌号"></label>
    <div class="sp-sw"><span>设为默认地址</span><button type="button" class="sp-tg2 ${a.def?'on':''}" data-def aria-label="默认地址"></button></div></div>${a.id?`<button type="button" class="sp-cd1 sp-del" data-rm>删除地址</button>`:''}`,{title:a.id?'编辑地址':'新增地址',bar:`<div class="sp-pay"><button type="button" class="sp-go w" data-sv>保存</button></div>`});
  let def=!!a.def;b.querySelector('[data-def]').onclick=e=>{def=!def;e.currentTarget.classList.toggle('on',def)};
  box.querySelector('[data-sv]').onclick=()=>{const v={};b.querySelectorAll('[data-f]').forEach(i=>v[i.dataset.f]=i.value.trim());if(!v.name||!v.phone||!v.region||!v.detail)return toast('请把地址填完整');if(!/^1\d{10}$/.test(v.phone.replace(/\s/g,'')))return toast('手机号格式不对');
    let x=s.addrs.find(y=>y.id===a.id);if(!x){x={id:uid('ad')};s.addrs.push(x)}Object.assign(x,v);if(def||s.addrs.length===1)s.addrs.forEach(y=>y.def=y===x);else x.def=false;
    if(ST.co&&(ST.pick||!ST.co.addrId))ST.co.addrId=x.id;save();toast('已保存');goBack()};
  const rm=b.querySelector('[data-rm]');rm&&(rm.onclick=()=>confirmDo('删除地址','确定删除这个地址？',()=>{s.addrs=s.addrs.filter(y=>y.id!==a.id);if(s.addrs.length&&!s.addrs.some(y=>y.def))s.addrs[0].def=true;save();goBack()}))}

/* ---------- 我的 / 订单 ---------- */
const OT=[['all','全部'],['unpaid','待付款'],['ship','待发货'],['recv','待收货'],['done','已完成']];
const oCat=o=>{oNorm(o);if(o.status==='unpaid')return 'unpaid';if(o.status==='cancel')return 'cancel';const k=stage(o);return k>=6?'done':k>=1?'recv':'ship'};
function me(){const s=S(),O=s.orders.map(oNorm),bal=wBal();const cnt=k=>O.filter(o=>oCat(o)===k).length;
  const b=page('me',`<div class="sp-mh">${avHTML(myAv(),myName(),'lg')}<div><b>${E(myName())}</b><span>商城会员 · ${O.filter(o=>o.status!=='cancel').length} 笔订单</span></div></div>
    <div class="sp-cd1 sp-ms"><button type="button" data-go="favs"><b>${s.favs.length}</b><i>收藏</i></button><button type="button" data-go="hist"><b>${s.hist.length}</b><i>足迹</i></button><button type="button" data-go="wallet"><b>${bal==null?'—':'¥'+yuan(bal)}</b><i>${bal==null?'钱包':wName()}</i></button><button type="button" data-go="sign"><b>${pts()}</b><i>星尘</i></button></div>
    <div class="sp-cd1 sp-mo"><div class="sp-sh2 sm"><b>我的订单</b><button type="button" data-ot="all">全部 ${ic('chev')}</button></div><div class="sp-moi">${[['unpaid','待付款','wallet'],['ship','待发货','box'],['recv','待收货','truck'],['done','已完成','check'],['gift','送礼','gift']].map(x=>{const n=x[0]==='gift'?0:cnt(x[0]);return `<button type="button" data-ot="${x[0]}"><span>${ic(x[2])}${n?`<em>${n}</em>`:''}</span><i>${x[1]}</i></button>`}).join('')}</div></div>
    ${O.filter(o=>o.mode==='char').length?`<div class="sp-cd1 sp-fromta" data-ot="char">${ic('gift')}<div><b>TA 给我买的</b><i>${E(O.filter(o=>o.mode==='char').slice(0,3).map(o=>cName(o.fromId)+'：'+oTitle(o)).join('；'))}</i></div>${ic('chev')}</div>`:''}
    ${window.scStoreOpen&&scStoreOpen.entry?scStoreOpen.entry():''}
    <div class="sp-cd1 sp-ml">${[['addr','pin','收货地址'],['favs','star','我的收藏'],['hist','eye','浏览足迹'],['sign','sign',s.checkin===today()?'今日已签到':'每日签到 +20 星尘'],['cs','headset','联系客服']].concat(IG?[['igm','spark','上新配图默认：'+(IG.mode('shop')==='ai'?'AI 生图':'真实照片库')]]:[]).map(x=>`<button type="button" data-go="${x[0]}">${ic(x[1])}<span>${x[2]}</span>${ic('chev')}</button>`).join('')}</div>`,{title:'我的',tabs:1});
  b.querySelectorAll('[data-ot]').forEach(x=>x.onclick=()=>go('orders',{ot:x.dataset.ot}));
  b.querySelectorAll('[data-go]').forEach(x=>x.onclick=()=>{const g=x.dataset.go;if(g==='sign')sign();else if(g==='wallet'){const w=W();w&&w.open?w.open():toast('在聊天「我的 › 钱包」里管理余额')}else if(g==='cs')toast('客服：在的亲，有什么可以帮您？');else if(g==='igm'){if(IG.mode('shop')==='ai'){IG.mode('shop','lib');GS.mode=null;toast('上新配图默认：真实照片库');rr()}else if(!IG.imgOK()){toast('先在 设置 › 生图 API 填好地址和密钥');IG.openSettings('imageApi')}else{IG.mode('shop','ai');GS.mode=null;toast('上新配图默认：AI 生图（按张计费）');rr()}}else go(g)})}
function orderCard(o){const st=stLabel(o),its=oItems(o),c=oCat(o);
  const btns=[];if(c==='unpaid'){btns.push(['cancel','取消订单'],['peer','找人代付'],['pay','去支付','pri'])}else if(c==='recv'||c==='ship'){btns.push(['track','查看物流']);if(o.mode!=='gift')btns.push(['recv','确认收货','pri'])}else if(c==='done'){if(o.status!=='cancel'&&o.mode!=='gift'&&!o.rated&&!o.legacy)btns.push(['rate','评价']);btns.push(['again','再次购买','pri'])}else if(c==='cancel')btns.push(['again','重新购买'],['delo','删除订单']);
  return `<div class="sp-cd1 sp-od" data-o="${o.id}"><div class="sp-odh">${ic('store')}<b>${E(o.store||'商城')}</b>${ic('chev')}<em class="${c}">${st}</em></div>
    ${o.mode==='gift'?`<div class="sp-odt">${ic('gift')}送给 ${E(cName(o.toId))}${o.note?' · '+E(o.note):''}</div>`:o.mode==='char'?`<div class="sp-odt">${ic('gift')}${E(cName(o.fromId))} 给你买的${o.note?' · '+E(o.note):''}</div>`:o.peer&&o.status==='unpaid'?`<div class="sp-odt">${ic('people')}${o.peer.refused?E(cName(o.peer.id))+' 拒绝了代付':'已请 '+E(cName(o.peer.id))+' 代付，等待 TA 决定'}</div>`:o.pay==='peer'&&o.payer?`<div class="sp-odt">${ic('people')}${E(cName(o.payer))} 帮你付的款</div>`:''}
    ${its.map(it=>`<div class="sp-oi">${it.p?`<img src="${it.p.imgs[0]}" alt="">`:`<span class="sp-noimg">${ic('box')}</span>`}<div><b>${E(it.name)}</b>${it.sku?`<span class="sp-ckv">${E(it.sku)}</span>`:''}</div><span class="sp-oip">${priceH(it.price)}<i>×${it.qty}</i></span></div>`).join('')}
    <div class="sp-odf"><span>${o.legacy?'星尘兑换':o.mode==='char'?'TA 已付款':(c==='unpaid'?'需付款':'实付款')}</span>${o.legacy?`<b>✦ ${o.total}</b>`:priceH(o.total)}</div>
    ${btns.length?`<div class="sp-odb">${btns.map(x=>`<button type="button" class="${x[2]||''}" data-act="${x[0]}">${x[1]}</button>`).join('')}</div>`:''}</div>`}
function bindOrders(b){b.querySelectorAll('.sp-od').forEach(el=>{const o=S().orders.find(x=>x.id===el.dataset.o);if(!o)return;
  el.onclick=e=>{if(e.target.closest('[data-act]'))return;if(ST.v!=='order')go('order',{oid:o.id})};
  el.querySelectorAll('[data-act]').forEach(x=>x.onclick=()=>orderAct(o,x.dataset.act))})}
function orderAct(o,a){
  if(a==='pay')return paySheet(o);
  if(a==='peer'){paySheet(o);const sh=SHEET&&SHEET.sh;const b=sh&&sh.querySelector('[data-pm=peer]');b&&b.click();return}
  if(a==='cancel')return confirmDo('取消订单','确定取消这笔订单？',()=>{cancelOrder(o);toast('订单已取消');rr()});
  if(a==='track')return go('track',{oid:o.id});
  if(a==='recv')return confirmDo('确认收货','确认已经收到商品了吗？',()=>{receive(o);toast('已确认收货');rr()});
  if(a==='again'){o.items.forEach(it=>{const p=pById(it.id);if(p)addCart({id:p.id,qty:it.qty,sk:'',sku:it.sku||''})});toast('已加入购物车');return go('cart')}
  if(a==='delo')return confirmDo('删除订单','删除后无法恢复',()=>{const s=S();s.orders=s.orders.filter(x=>x!==o);syncSmsN();save();if(ST.v==='order')goBack();else rr()});
  if(a==='rate')return rateSheet(o)}
function rateSheet(o){let n=5;const sh=sheet(`<div class="sp-ph2"><button type="button" class="sp-x" data-x aria-label="关闭">${ic('x')}</button><b>评价商品</b><span></span></div><div class="sp-rate"><div class="sp-oi"><img src="${oImg(o)}" alt=""><div><b>${E(oTitle(o))}</b></div></div>
    <div class="sp-rst">${[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}">${ic('star')}</button>`).join('')}</div><textarea maxlength="120" placeholder="说说你的使用感受吧"></textarea><button type="button" class="sp-big" data-ok>发布评价</button></div>`,'rate');
  const draw=()=>sh.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s<=n));sh.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{n=+b.dataset.s;draw()});draw();
  sh.querySelector('[data-ok]').onclick=()=>{const t=sh.querySelector('textarea').value.trim()||'很满意，好评！';const s=S();(o.items||[]).forEach(it=>{if(!pById(it.id))return;(s.rv[it.id]=s.rv[it.id]||[]).unshift({mine:1,who:myName(),star:n,text:t,sku:it.sku||'',ts:Date.now()})});o.rated=true;save();closeSheet();toast('评价成功');rr()}}
function orders(){const s=S(),ot=ST.ot||'all';const L=s.orders.map(oNorm).filter(o=>ot==='all'||(ot==='gift'?o.mode==='gift':ot==='char'?o.mode==='char':oCat(o)===ot));
  const b=page('orders',`<div class="sp-segs">${OT.concat(ot==='gift'?[['gift','送礼']]:ot==='char'?[['char','TA 买的']]:[]).map(x=>`<button type="button" class="${ot===x[0]?'on':''}" data-t="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${L.length?L.map(orderCard).join(''):`<div class="sp-empty">${ic('box')}<p>还没有相关订单</p><button type="button" class="sp-ghost" data-tab="home">去逛逛</button></div>`}`,{title:'我的订单'});
  b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{ST.ot=x.dataset.t;render()});bindOrders(b)}
function orderPage(){const o=S().orders.find(x=>x.id===ST.oid);if(!o){ST.v='orders';return orders()}oNorm(o);const c=oCat(o),tr=track(o),gift=o.mode==='gift';
  const hd=c==='unpaid'?(o.peer&&!o.peer.refused?['等待代付',`已发给 ${cName(o.peer.id)}，TA 付款后自动发货`]:['等待付款',o.peer&&o.peer.refused?`${cName(o.peer.id)} 拒绝了代付，可以换个方式付款`:'请尽快完成支付']):c==='cancel'?['订单已取消','期待下次光临']:c==='done'?[gift?'礼物已送达':'交易成功',gift?`${cName(o.toId)} 已经收到了`:'感谢你的购买']:c==='recv'?[stage(o)>=5?'派送中':'运输中',tr[0]?tr[0].text:'']:['待发货','商家正在为你打包'];
  const a=o.addr;
  const b=page('order',`<div class="sp-oh ${c}"><b>${hd[0]}</b><span>${E(hd[1])}</span></div>
    ${tr.length?`<button type="button" class="sp-cd1 sp-tl1" data-track>${ic('truck')}<div><b>${E(tr[0].text)}</b><i>${fmtT(tr[0].t)}</i></div>${ic('chev')}</button>`:''}
    <div class="sp-cd1 sp-ad st">${ic(gift?'gift':'pin')}<div>${gift?`<b>${E(cName(o.toId))}<span>收礼人</span></b><i>由 TA 本人签收${o.note?' · 附言：'+E(o.note):''}</i>`:a?`<b>${E(a.name)}<span>${E(a.phone)}</span></b><i>${E(a.region+' '+a.detail)}</i>`:`<b>${E(myName())}</b><i>${o.mode==='char'?E(cName(o.fromId))+' 填的是你的地址':'—'}</i>`}</div></div>
    ${orderCard(o).replace(/<div class="sp-odb">[\s\S]*<\/div><\/div>$/,'</div>')}
    <div class="sp-cd1 sp-info">${[['订单编号',o.id.toUpperCase()],['下单时间',fmtT(o.ts)],o.paidAt&&o.status!=='unpaid'&&o.status!=='cancel'?['付款时间',fmtT(o.paidAt)]:null,['支付方式',o.legacy?'星尘兑换':o.status==='unpaid'?'—':o.pay==='wallet'?wName()+'余额':o.pay==='stars'?'星尘抵扣':o.pay==='peer'?`${cName(o.payer||o.fromId)} 代付`:'—'],o.no&&c!=='unpaid'?['运单号',`${CARR[o.carrier||0].name} ${o.no}`]:null,o.mode==='char'?['下单人',cName(o.fromId)]:null].filter(Boolean).map(x=>`<div class="sp-kvl"><span>${x[0]}</span><b>${E(x[1])}</b></div>`).join('')}</div>`,
   {title:'订单详情',bar:(()=>{const m=orderCard(o).match(/<div class="sp-odb">([\s\S]*)<\/div><\/div>$/);return m?`<div class="sp-pay end">${m[1]}</div>`:''})()});
  bindOrders(b);box.querySelectorAll('.sp-pay [data-act]').forEach(x=>x.onclick=()=>orderAct(o,x.dataset.act));const t=b.querySelector('[data-track]');t&&(t.onclick=()=>go('track',{oid:o.id}))}
function trackPage(){const o=S().orders.find(x=>x.id===ST.oid);if(!o)return goBack();oNorm(o);const tr=track(o),c=CARR[o.carrier||0],k=stage(o);
  const b=page('track',`<div class="sp-cd1 sp-trh"><img src="${oImg(o)||IMG('g2')}" alt=""><div><b>${k>=6?'已签收':k>=5?'派送中':k>=1?'运输中':'待揽收'}</b><i>${c.name} ${E(o.no||'')}</i><i>官方电话 ${c.num}</i></div><button type="button" data-cp>复制</button></div>
    <div class="sp-prog">${['已下单','已发货','运输中','派送中','已签收'].map((x,i)=>`<span class="${[0,1,2,5,6][i]<=k?'on':''}"><i></i>${x}</span>`).join('')}</div>
    <div class="sp-cd1 sp-tl">${tr.map((x,i)=>`<div class="${i?'':'now'}"><i></i><b>${E(x.text)}</b><span>${fmtT(x.t)}</span></div>`).join('')||'<p class="sp-mut">商家还没有发货</p>'}
      <div class="last"><i></i><b>订单已提交${o.pay==='peer'?'，'+E(cName(o.payer||o.fromId))+' 已付款':''}</b><span>${fmtT(o.ts)}</span></div></div>`,{title:'物流详情'});
  b.querySelector('[data-cp]').onclick=()=>{try{navigator.clipboard.writeText(o.no||'')}catch(e){}toast('运单号已复制')}}

/* 如果当前就停在商城，立即换成新版 */
try{if(appEl.classList.contains('open')&&cur()==='shop')render()}catch(e){}
})();
