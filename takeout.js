/* ===== 郁闭层 · 外卖 v1 =====
   仿美团外卖：首页（收货地址/搜索/分类/商家列表）→ 店铺点菜（左分类右菜品、规格）→ 购物车 → 结算（地址/送达时间/备注/餐具/红包满减）→ 支付（钱包余额/信用卡/亲属卡/找人代付）→ 订单与配送追踪。
   黑白灰界面、菜品为真实照片（assets/takeout/，来源见 CREDITS.txt）。
   数据：appData.partitionsData.takeout = {v, addr, addrs[], cart, orders[], reds[], scan{}, set{}}
   聊天联动：window.scConvoExt.takeout —— 用户发「代付请求」卡片，角色用 [代付:同意]/[代付:拒绝] 回应；角色写 [外卖:店名:商品] 给用户点外卖，生成真实订单。
   短信联动：骑手取餐/送达时经 window.scSms.deliver 发外卖短信，骑手姓名电话与订单一致。
   入口：openModuleApp('takeout')；window.scTakeout.open(view?) */
(function(){
'use strict';
if(window.scTakeout&&window.scTakeout.__v)return;
if(typeof appData==='undefined'||typeof window.renderModuleView!=='function')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),pv=document.getElementById('phoneViewport');
if(!appEl||!box)return;

/* ---------- 小工具 ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const uid=()=>Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const MIN=6e4;
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const toast=t=>{try{showToast(t)}catch(e){}};
const hhmm=d=>{d=new Date(d);return `${pad(d.getHours())}:${pad(d.getMinutes())}`};
const fmtT=t=>{const d=new Date(t);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${hhmm(d)}`};
const money=n=>(Math.round((+n||0)*100)/100).toFixed(2).replace(/\.00$/,'').replace(/(\.\d)0$/,'$1');
const IMG0=k=>/^(data:|https?:|blob:|assets\/)/.test(k)?k:`assets/takeout/${k}.webp`;
const IMG=k=>{k=String(k||'');if(k.startsWith('gic:')){const r=window.scItemGen?window.scItemGen.src(k):(k.split('|')[1]||'');return r?IMG0(r):''}return IMG0(k)};
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const sc=()=>window.scConvo&&window.scConvo.__v?window.scConvo:null;
const chars=()=>(PD().archiveProfiles||[]).filter(Boolean);
const charOf=id=>chars().find(c=>c.id===id);
function nameOf(id){const s=sc();if(s&&s.displayName){try{const n=s.displayName(id);if(n)return n}catch(e){}}const c=charOf(id);return c?String(c.name||'对方').split('·')[0].trim():'对方'}
function myName(){try{const s=window.scShell&&window.scShell.data&&window.scShell.data();if(s&&s.profile&&s.profile.name)return s.profile.name}catch(e){}return (appData.account||{}).name||'我'}
const SURN='王李张刘陈杨赵黄周吴徐孙马朱胡郭何林罗高梁宋郑谢韩唐冯';
const GIVEN=['师傅','师傅','建国','志强','小军','海涛','明','伟','磊','俊杰','家豪','国栋'];
const mobile=()=>pick(['138','139','135','136','150','151','158','159','182','187','188','130','131','132','155','156','185','186','133','153','180','189','177','176'])+String(ri(0,99999999)).padStart(8,'0');
const fmtNum=s=>`${s.slice(0,3)} ${s.slice(3,7)} ${s.slice(7)}`;

/* ---------- 商家与菜品（照片均为真实实物，见 assets/takeout/CREDITS.txt） ---------- */
const SP={
 drink:[['大小',['中杯','大杯 +¥2']],['甜度',['标准糖','七分糖','五分糖','三分糖','不另外加糖']],['冰量',['正常冰','少冰','去冰','常温','热饮']]],
 coffee:[['大小',['中杯','大杯 +¥3']],['冰量',['冰','少冰','热']],['甜度',['不加糖','少糖','标准糖']]],
 noodle:[['份量',['标准','加面 +¥3','加肉 +¥6']],['辣度',['不辣','微辣','中辣','特辣']]],
 spicy:[['辣度',['不辣','微辣','中辣','特辣']],['米饭',['不要米饭','加一碗米饭 +¥2']]],
 bbq:[['辣度',['不辣','微辣','中辣','特辣']],['孜然',['正常','少放','不放']]],
 size:[['大小',['小份','大份 +¥4']]],
 cola:[['冰量',['正常冰','少冰','去冰']]]
};
/* [菜品图 key, 名称, 价格, 月售, 简介, 分类, 规格组] */
const STORES=[
 {id:'noodle',name:'老街牛肉面馆',cats:['美食'],rate:4.8,sales:3280,mins:28,km:1.2,min:20,fee:2.5,pack:1,full:[[30,6],[50,12]],tags:['门店新客立减3','老字号'],note:'骨汤每天凌晨四点开熬，面条现拉。',cover:'noodle_nrm',
  items:[['noodle_nrm','招牌红烧牛肉面',26,1860,'大块牛腱，红烧汤底，可加辣','招牌',SP.noodle],['noodle_lzlm','兰州清汤牛肉拉面',22,1243,'一清二白三红四绿，现拉二细','招牌',SP.noodle],['noodle_zjm','老北京炸酱面',19,652,'黄酱甜面酱双酱，配菜码六样','面食',SP.noodle],['noodle_slf','重庆酸辣粉',15,977,'红薯粉，酸辣开胃，花生酥黄豆','面食',SP.noodle],['noodle_lp','秦镇凉皮',12,566,'米皮筋道，辣子油香','小吃',null],['noodle_rjm','腊汁肉夹馍',13,1402,'白吉馍外酥里软，肥瘦相间','小吃',null],['noodle_ld','卤蛋',3,2109,'老卤慢浸，入味到蛋黄','加料',null]]},
 {id:'sichuan',name:'蜀味小馆·家常川菜',cats:['美食','快餐'],rate:4.7,sales:2150,mins:34,km:2.1,min:25,fee:3,pack:2,full:[[40,8],[70,18]],tags:['下饭','满40减8'],note:'郫县豆瓣自己炒，辣度可调。',cover:'sichuan_mpdf',
  items:[['sichuan_mpdf','麻婆豆腐',18,1320,'麻辣烫酥嫩，牛肉末豆瓣香','招牌',SP.spicy],['sichuan_gbjd','宫保鸡丁',28,1104,'鸡腿肉丁，花生酥脆，糊辣荔枝味','招牌',SP.spicy],['sichuan_hgr','回锅肉',32,876,'二刀肉配蒜苗，灯盏窝','招牌',SP.spicy],['sichuan_yxrs','鱼香肉丝',24,932,'酸甜微辣，木耳笋丝','热菜',SP.spicy],['sichuan_scy','老坛酸菜鱼',48,644,'现杀黑鱼片，老坛酸菜','热菜',SP.size],['sichuan_fqcd','番茄炒蛋',16,1550,'不辣，番茄现炒出沙','热菜',null],['sichuan_mf','东北大米饭',2,3020,'一碗','主食',null]]},
 {id:'tea',name:'茶屿·鲜奶茶',cats:['奶茶'],rate:4.9,sales:9860,mins:22,km:0.8,min:15,fee:1,pack:1,full:[[25,4],[45,9]],tags:['第二杯半价','鲜奶'],note:'牛乳每日到店，茶底每两小时现萃。',cover:'tea_zznc',
  items:[['tea_zznc','招牌珍珠奶茶',13,4210,'阿萨姆红茶×鲜牛乳，现煮黑糖珍珠','人气',SP.drink],['tea_ynbb','芋泥波波奶茶',16,3006,'荔浦芋头手捣芋泥','人气',SP.drink],['tea_yzgl','杨枝甘露',18,2732,'芒果西柚西米，椰浆','果茶',SP.drink],['tea_hts','黑糖珍珠鲜奶',17,1984,'虎纹挂壁，不含茶','鲜奶',SP.drink],['tea_nmc','暴打香水柠檬茶',14,2210,'现打出汁，鸭屎香底','果茶',SP.drink],['tea_mcnt','宇治抹茶拿铁',19,866,'宇治抹茶，鲜奶分层','鲜奶',SP.drink],['tea_sgc','暖壶鲜果茶',28,1328,'当季鲜果现煮，玻璃壶装约 800ml，可续热','果茶',[['甜度',['标准糖','五分糖','三分糖','不另外加糖']]]]]},
 {id:'coffee',name:'半岛咖啡 Peninsula',cats:['咖啡','甜品'],rate:4.8,sales:4120,mins:25,km:1.0,min:20,fee:2,pack:1,full:[[38,6],[66,13]],tags:['自家烘焙','可开发票'],note:'埃塞俄比亚＋哥伦比亚拼配，中深烘。',cover:'coffee_nt',
  items:[['coffee_ms','冰美式',16,2840,'双份浓缩，清爽回甘','咖啡',SP.coffee],['coffee_nt','拿铁',22,2310,'丝滑奶泡，拉花','咖啡',SP.coffee],['coffee_kbqn','卡布奇诺',22,960,'厚奶泡，可撒肉桂粉','咖啡',SP.coffee],['coffee_ab','澳白',24,1180,'Ristretto 萃取，薄奶泡','咖啡',SP.coffee],['coffee_mk','摩卡',26,642,'比利时黑巧，奶油顶','咖啡',SP.coffee],['coffee_lc','冷萃咖啡',25,708,'低温萃取 16 小时','咖啡',null],['coffee_kh','黄油可颂',14,1320,'法国发酵黄油，层层酥','烘焙',null],['coffee_bsk','巴斯克芝士蛋糕',28,836,'焦香外皮，内里流心','烘焙',null]]},
 {id:'dessert',name:'白鹭甜品铺',cats:['甜品'],rate:4.8,sales:2690,mins:30,km:1.6,min:20,fee:2,pack:1,full:[[35,5],[60,12]],tags:['港式糖水','少糖可选'],note:'动物奶油，当日现做，当日售完。',cover:'dessert_mgbj',
  items:[['dessert_tlms','提拉米苏',26,980,'马斯卡彭，手指饼浸咖啡酒','蛋糕',null],['dessert_mgbj','芒果班戟',18,1620,'整块芒果肉，薄饼皮','港式',null],['dessert_spn','顺德双皮奶',15,1210,'水牛奶，两层奶皮','港式',[['温度',['冷','热']],['加料',['不加','红豆 +¥3','芋圆 +¥3']]]],['dessert_dt','葡式蛋挞',6,3360,'酥皮焦糖面，单只','烘焙',null],['dessert_sfl','舒芙蕾松饼',29,744,'现点现做，约 15 分钟','烘焙',null],['dessert_yy','芋圆烧仙草',16,1388,'手作芋圆，仙草冻，奶茶底','港式',[['温度',['冷','热']]]],['dessert_cmdg','草莓奶油蛋糕',32,690,'丹东草莓，戚风胚','蛋糕',null]]},
 {id:'burger',name:'炙烤汉堡研究所',cats:['快餐','美食'],rate:4.6,sales:5470,mins:26,km:1.4,min:20,fee:3,pack:1,full:[[30,5],[55,13]],tags:['现烤牛肉饼','套餐优惠'],note:'澳洲谷饲牛肉，饼胚每日送达。',cover:'burger_nrb',
  items:[['burger_nrb','双层牛肉芝士堡',36,1920,'两片牛肉饼，切达芝士','汉堡',null],['burger_zjb','香辣鸡腿堡',22,2710,'整块去骨鸡腿，酥脆裹粉','汉堡',[['辣度',['不辣','香辣']]]],['burger_st','黄金薯条',12,3804,'粗切，现炸','小食',SP.size],['burger_zj','美式炸鸡',29,1406,'带骨，四块装','小食',[['辣度',['原味','香辣']]]],['burger_jk','鸡块',14,2088,'六块，配番茄酱','小食',null],['burger_ycq','洋葱圈',13,910,'啤酒面糊','小食',null],['burger_kl','可乐',7,3310,'冰镇','饮品',SP.cola]]},
 {id:'bbq',name:'夜猫子烧烤·宵夜',cats:['夜宵','美食'],rate:4.7,sales:3940,mins:38,km:2.4,min:40,fee:4,pack:2,full:[[60,10],[100,22]],tags:['营业至凌晨3点','炭火现烤'],note:'羊肉每日从内蒙古冷链到店。',cover:'bbq_yrc',
  items:[['bbq_yrc','新疆羊肉串（10串）',36,2804,'肥瘦相间，孜然辣椒面','烤串',SP.bbq],['bbq_kjc','烤鸡翅（2串）',16,1902,'蜜汁或麻辣','烤串',SP.bbq],['bbq_kqz','蒜蓉烤茄子',14,1506,'整只，蒜蓉剁椒','烤串',SP.bbq],['bbq_xlx','麻辣小龙虾（1.5斤）',88,1088,'十三香可选','招牌',[['口味',['麻辣','十三香','蒜蓉']]]],['bbq_ksh','蒜蓉烤生蚝（6只）',42,1312,'乳山生蚝','招牌',null],['bbq_pj','冰镇啤酒',8,2340,'500ml','饮品',null]]},
 {id:'fruit',name:'鲜果时光',cats:['水果'],rate:4.8,sales:2210,mins:30,km:1.8,min:29,fee:2,pack:0,full:[[49,8],[99,20]],tags:['坏果包赔','当日到店'],note:'产地直采，到手称重不足双倍赔。',cover:'fruit_gq',
  items:[['fruit_cm','丹东草莓 500g',39.9,988,'红颜品种，个大汁多','当季',null],['fruit_clz','智利车厘子 500g',49.9,860,'JJ 级','当季',null],['fruit_mg','小台芒 1kg',19.9,1206,'香甜少纤维','热带',null],['fruit_xg','西瓜切块 1kg',16.8,1820,'盒装冷藏','果切',null],['fruit_lm','蓝莓 125g×2',29.9,1322,'云南蓝莓，果霜明显','当季',null],['fruit_pt','阳光玫瑰葡萄 500g',26.9,940,'玫瑰香，脆','当季',null],['fruit_gq','鲜切水果拼盘',32,1508,'六种鲜果，约 600g','果切',null],['fruit_cz','赣南脐橙 2.5kg',29.9,760,'化渣多汁','当季',null]]},
 {id:'store',name:'邻里 24h 便利店',cats:['便利店','夜宵'],rate:4.7,sales:6120,mins:20,km:0.5,min:9.9,fee:1,pack:0,full:[[39,5]],tags:['24小时营业','30分钟达'],note:'日用零食冷饮，深夜也送。',cover:'store_gdz',
  items:[['store_kqs','矿泉水 550ml',2,4120,'','饮料',null],['store_fbm','桶装方便面',5.5,2030,'红烧牛肉味','速食',null],['store_sp','薯片 70g',8.9,1866,'原味','零食',null],['store_gdz','关东煮（5串）',15,1408,'萝卜 鱼丸 魔芋 竹轮 海带','速食',null],['store_ft','金枪鱼饭团',7.5,1302,'冷藏，可加热','速食',null],['store_nn','纯牛奶 250ml',5,1704,'','饮料',null],['store_qkl','巧克力',9.9,960,'牛奶巧克力','零食',null],['store_jjz','抽纸（3包）',12.9,822,'','日用',null]]},
 {id:'breakfast',name:'巷口早点·小笼生煎',cats:['快餐','美食'],rate:4.8,sales:4380,mins:24,km:0.9,min:15,fee:1.5,pack:1,full:[[25,3],[40,7]],tags:['现包现蒸','早6点营业'],note:'猪腿肉现剁，皮冻慢熬。',cover:'breakfast_xlb',
  items:[['breakfast_xlb','鲜肉小笼包（8只）',16,2380,'皮薄汤多，配姜丝醋','招牌',null],['breakfast_sjb','生煎包（4只）',12,1906,'底脆，芝麻葱花','招牌',null],['breakfast_jjz2','猪肉白菜煎饺（10只）',15,1210,'','点心',null],['breakfast_ytdj','豆浆油条',7,2620,'现磨豆浆＋一根油条','早餐',[['豆浆',['甜','咸','无糖']]]],['breakfast_jbgz','煎饼果子',9,1880,'薄脆＋鸡蛋，可加肠','早餐',[['加料',['标准','加蛋 +¥1.5','加肠 +¥2']]]],['breakfast_sm','糯米烧卖（4只）',10,880,'酱油糯米，香菇丁','点心',null],['breakfast_ccf','虾仁肠粉',14,1024,'现拉米浆，鲜虾仁','点心',null]]}
];
const S_BY=Object.fromEntries(STORES.map(s=>[s.id,s]));
STORES.forEach(s=>{s.menu=s.items.map(([img,name,price,sold,desc,cat,spec])=>({id:img,img,name,price,sold,desc,cat,spec:spec||null,store:s.id}));s.sections=[...new Set(s.menu.map(x=>x.cat))]});
const DISH=id=>{for(const s of STORES){const d=s.menu.find(x=>x.id===id);if(d)return d}return null};
const CATS=[['美食','food'],['奶茶','tea'],['咖啡','coffee'],['甜品','cake'],['快餐','burger'],['夜宵','moon'],['水果','fruit'],['便利店','bag']];
const RED_DEF=[{id:'r1',name:'无门槛红包',amt:3,min:0,src:'平台'},{id:'r2',name:'满25减6',amt:6,min:25,src:'平台'},{id:'r3',name:'夜宵红包 满40减10',amt:10,min:40,src:'平台',night:true},{id:'r4',name:'会员红包 满20减5',amt:5,min:20,src:'会员'}];

/* ---------- 数据 ---------- */
function D(){const pd=PD();let d=pd.takeout;if(!d||typeof d!=='object')d=pd.takeout={v:1};
  if(!d.addr||typeof d.addr!=='object')d.addr=null;if(!Array.isArray(d.addrs))d.addrs=[];if(!Array.isArray(d.orders))d.orders=[];
  if(!d.cart||typeof d.cart!=='object')d.cart={store:null,items:[]};if(!Array.isArray(d.cart.items))d.cart.items=[];
  if(!Array.isArray(d.reds))d.reds=RED_DEF.map(r=>Object.assign({used:false,exp:Date.now()+7*864e5},r));
  if(!d.scan||typeof d.scan!=='object')d.scan={};if(!d.set||typeof d.set!=='object')d.set={};if(d.set.charOrder==null)d.set.charOrder=true;
  return d}

/* ---------- AI 上新（itemgen.js · window.scItemGen）：生成的商家存 takeout.gen，和自带商家一样能点、能代付、能被角色下单 ---------- */
const IG=window.scItemGen&&window.scItemGen.__v?window.scItemGen:null;
const BASE_N=STORES.length;
const GEN=()=>{const d=D();if(!Array.isArray(d.gen))d.gen=[];return d.gen};
function genSync(){const ids=new Set(GEN().map(g=>g.id));for(let i=STORES.length-1;i>=BASE_N;i--)if(!ids.has(STORES[i].id)){delete S_BY[STORES[i].id];STORES.splice(i,1)}
  GEN().forEach(g=>{const st=Object.assign({},g,{menu:g.menu.map(m=>Object.assign({},m,{store:g.id})),gen:1});st.sections=[...new Set(st.menu.map(x=>x.cat))];
    const k=STORES.findIndex(x=>x.id===g.id);if(k<0)STORES.push(st);else STORES[k]=st;S_BY[g.id]=st})}
const LIBPOOL=()=>{const L=[];STORES.slice(0,BASE_N).forEach(s=>s.menu.forEach(m=>L.push({src:m.img,text:m.name+' '+(m.desc||'')+' '+m.cat+' '+s.name+' '+s.cats.join(' '),cat:s.cats.join(',')})));return L};
const CATN=CATS.map(c=>c[0]);
const GSYS=`你是外卖平台的运营。根据用户给的关键词 / 品牌名 / 主题，生成 2–3 家附近真实可信的外卖商家（用户给了品牌就以该品牌的门店为主），每家 3–4 个菜品，菜品合计 8 个左右。只输出 JSON，不要解释，不要代码块。格式：
{"shops":[{"name":"店名，可带分店名","cat":"${CATN.join('/')} 中选一个","rating":4.7,"mins":配送分钟数,"km":距离公里数,"min":起送价,"fee":配送费,"note":"店铺公告，一句话","tags":["标签1","标签2"],"dishes":[{"name":"菜品名","price":价格数字,"desc":"一句描述，不超过 20 字","section":"菜单分组，如 招牌/热菜/主食/饮品","en":"short English description of the dish for a food photo"}]}]}
要求：价格是人民币，符合该品类外卖的真实价位；评分 4.3–4.9；配送 20–45 分钟。`;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function genNorm(arr,q){const out=[],seen=new Set(STORES.slice(0,BASE_N).map(x=>x.name));let n=0;
  arr.forEach(r=>{if(!r||typeof r!=='object'||out.length>=4)return;const name=IG.str(r.name||r.shop||r.店名,22);if(!name||seen.has(name))return;seen.add(name);
    const cr=String(r.cat||r.category||'').trim();const cat=CATN.includes(cr)?cr:(CATN.find(c=>cr.includes(c))||'美食');const h=IG.hsh(name+q);
    const min=Math.round(clamp(IG.num(r.min??r.起送,20),0,60));const fl=Math.max(20,Math.ceil((min+10)/5)*5);
    const id='tg_'+Date.now().toString(36)+h.toString(36).slice(0,4)+out.length;
    const ds=(Array.isArray(r.dishes||r.menu||r.items)?(r.dishes||r.menu||r.items):[]).slice(0,6).map((x,i)=>{if(!x||typeof x!=='object')return null;const dn=IG.str(x.name||x.菜品,18);const pr=IG.num(x.price??x.价格,0);if(!dn||!(pr>0))return null;
      return {id:id+'_d'+i,name:dn,price:Math.round(clamp(pr,.5,999)*10)/10,sold:[86,210,460,980,1600,2600][IG.hsh(dn)%6]+IG.hsh(dn)%90,desc:IG.str(x.desc||x.description,30),cat:IG.str(x.section||x.cat||'招牌',6)||'招牌',spec:null,en:IG.str(x.en||'',140)}}).filter(Boolean);
    if(!ds.length)return;n+=ds.length;
    out.push({id,name,cats:cat==='夜宵'?['夜宵','美食']:[cat],rate:Math.round(clamp(IG.num(r.rating??r.rate,4.7),4,5)*10)/10,sales:[380,860,1500,2600,4100,6800][h%6]+h%99,
      mins:Math.round(clamp(IG.num(r.mins??r.time??r.配送时间,30),15,60)),km:Math.round(clamp(IG.num(r.km??r.distance,1.5),.3,6)*10)/10,min,fee:Math.round(clamp(IG.num(r.fee,2.5),0,9)*10)/10,
      pack:/水果|便利店/.test(cat)?0:1,full:[[fl,Math.max(2,Math.round(fl*.15))],[fl*2,Math.max(5,Math.round(fl*.3))]],
      tags:(Array.isArray(r.tags)?r.tags:[]).map(t=>IG.str(t,8)).filter(Boolean).slice(0,2),note:IG.str(r.note||r.公告,40)||'新店上线，欢迎品尝。',menu:ds,q,ts:Date.now()})});
  return out}
const GT=IG?IG.state():null;
async function genRun(q,mode){if(!IG||GT.busy)return;GT.busy=true;GT.err='';GT.ok='';GT.step='正在找「'+q+'」相关的商家…';const ctl=new AbortController();GT.ctl=ctl;rr(true);
  try{const txt=await IG.chat([{role:'system',content:GSYS},{role:'user',content:'关键词 / 品牌 / 主题：'+q}],{signal:ctl.signal});
    const shops=genNorm(IG.arrOf(IG.json(txt),['shops','stores','商家']),q);if(!shops.length)throw new Error('模型返回的内容没法解析成商家和菜品，换个说法再试一次');
    const pool=LIBPOOL(),used=new Set();const dishes=[];shops.forEach(s=>s.menu.forEach(m=>{m.lib=IG.lib(pool,m.name+' '+m.desc+' '+m.cat+' '+q,s.cats[0],used);m.img=m.lib;dishes.push([s,m])}));
    let fail=0,cached=0,le='';
    if(mode==='ai'){let done=0;IG.step('takeout',GT,`菜单已生成，正在配图 0/${dishes.length}`);
      await IG.pool(dishes,2,async([s,m])=>{const key=IG.keyOf('takeout',m.name,s.name);
        try{const r=await IG.draw(`Appetizing realistic food photograph of ${m.en||m.name} (${m.name}), Chinese takeaway dish from ${s.name}, served in a simple bowl or plate, 45-degree angle, soft natural daylight, plain light neutral table, shallow depth of field, true colors, no text, no watermark.`,key,{signal:ctl.signal});
          m.img=IG.ref(key,m.lib);if(r.cached)cached++}catch(e){if(e&&e.name==='AbortError')throw e;fail++;le=e.message||''}
        done++;IG.step('takeout',GT,`菜单已生成，正在配图 ${done}/${dishes.length}`)})}
    shops.forEach(s=>{s.menu.forEach(m=>{delete m.en;delete m.lib});s.cover=s.menu[0].img});
    const nm=new Set(shops.map(x=>x.name));const d0=D();d0.gen=GEN().filter(g=>!nm.has(g.name));const G=d0.gen;shops.slice().reverse().forEach(s=>G.unshift(s));if(G.length>24)G.length=24;genSync();save();
    GT.ok=`已上新 ${shops.length} 家商家、${dishes.length} 个菜品${mode==='ai'?(fail?`；${fail} 张生图失败，已用照片库代替（${le}）`:cached?`；${cached} 张用了之前的缓存`:''):''}`;
    if(mode==='ai'&&fail===dishes.length){GT.err='生图全部失败，已用照片库代替：'+le;GT.ok=`已上新 ${shops.length} 家商家、${dishes.length} 个菜品`}
    UI.fresh=shops.map(s=>s.id);UI.anim=2;UI.cat=null;UI.sort='综合排序';GT.q=''}
  catch(e){GT.err=e&&e.name==='AbortError'?'已取消生成':(e&&e.message)||'生成失败'}
  GT.busy=false;GT.ctl=null;GT.step='';rr(true)}
function genClear(){const n=GEN().length;if(!n)return;if(!confirm(`删除 ${n} 家 AI 上新的商家？购物车里它们的菜会一起清掉，已下的订单不受影响。`))return;
  const ids=new Set(GEN().map(g=>g.id));D().gen=[];const c=cartOf();if(c.store&&ids.has(c.store)){c.items=[];c.store=null}genSync();try{IG.trim(12)}catch(e){}
  UI.fresh=null;GT.ok='';GT.err='';save();toast('已清空上新商家');rr(true)}
try{if(IG){genSync();IG.regRefs(()=>{const L=[];GEN().forEach(s=>s.menu.forEach(m=>{const k=IG.keyIn(m.img);if(k)L.push(k)}));return L})}}catch(e){console.warn('[takeout] gen',e)}
window.addEventListener('sc-itemgen-cfg',()=>{if(UI.v==='home'||UI.v==='me')rr(true)});

/* ---------- 状态 ---------- */
const UI={v:'home',tab:'home',store:null,sec:null,cat:null,sort:'综合排序',q:'',order:null,sheet:null,sx:null,co:null,stack:[]};
function go(v,o){UI.stack.push({v:UI.v,store:UI.store,order:UI.order});UI.v=v;Object.assign(UI,o||{});UI.sheet=null;render()}
function back(){const p=UI.stack.pop();if(!p){document.getElementById('modBackBtn').click();return}UI.v=p.v;UI.store=p.store;UI.order=p.order;UI.sheet=null;render()}

/* ---------- 图标 ---------- */
const P={back:'<path d="M15 4.5L7.5 12l7.5 7.5"/>',chev:'<path d="M9.5 6l6 6-6 6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
 pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',down:'<path d="M6.5 9.5L12 15l5.5-5.5"/>',
 plus:'<path d="M12 6v12M6 12h12"/>',minus:'<path d="M6 12h12"/>',star:'<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" fill="currentColor" stroke="none"/>',
 bag:'<path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',home:'<path d="M4 11l8-6.5 8 6.5v8.5a1 1 0 0 1-1 1h-4.5V15h-5v5.5H5a1 1 0 0 1-1-1z"/>',
 list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h3"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c1.2-3.8 4-5.8 7.2-5.8s6 2 7.2 5.8"/>',
 food:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 8.5c0-1.5 1-1.5 1-3M12 8.5c0-1.5 1-1.5 1-3M16 8.5c0-1.5 1-1.5 1-3"/>',
 tea:'<path d="M7 7.5h10l-1.3 12.5H8.3z"/><path d="M6 7.5h12M13.5 7.5L15 3"/><circle cx="10.5" cy="17" r=".8" fill="currentColor"/><circle cx="13" cy="16" r=".8" fill="currentColor"/><circle cx="12" cy="18.2" r=".8" fill="currentColor"/>',
 coffee:'<path d="M5 9h11v5.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.3 2.3 0 0 1 0 4.6H16M8.5 3.5c0 1.5 1 1.5 1 3M12 3.5c0 1.5 1 1.5 1 3"/>',
 cake:'<path d="M4.5 20h15v-7.5h-15z"/><path d="M4.5 15.5c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 1.5-.3 1.5-.3M12 12.5V9M12 6.5v.01"/>',
 burger:'<path d="M4.5 11a7.5 5 0 0 1 15 0z"/><path d="M4 14h16M5 17h14a0 0 0 0 1 0 0 2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 17z"/>',
 moon:'<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/><path d="M16 4v3M14.5 5.5h3"/>',
 fruit:'<path d="M12 7.5c-4-2-7.5.5-7.5 4.8 0 4.5 3.3 8.2 5.3 8.2 1 0 1.4-.5 2.2-.5s1.2.5 2.2.5c2 0 5.3-3.7 5.3-8.2 0-4.3-3.5-6.8-7.5-4.8z"/><path d="M12 7.5c0-2 .8-3.3 2.5-4"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',note:'<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',
 ware:'<path d="M8 3.5v17M5.5 3.5v5a2.5 2.5 0 0 0 5 0v-5M16.5 20.5V3.5c-2 1-3 3.5-3 7h3"/>',red:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M5 8.5c2.3 2 4.6 3 7 3s4.7-1 7-3"/><circle cx="12" cy="11.5" r="1.6"/>',
 phone:'<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>',chat:'<path d="M12 4.5c4.8 0 8.5 3 8.5 6.9s-3.7 6.9-8.5 6.9c-.9 0-1.8-.1-2.6-.3L5.6 19.6l1-3.3C4.7 15 3.5 13.3 3.5 11.4 3.5 7.5 7.2 4.5 12 4.5z"/>',
 wallet:'<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M16 14.5h1.5"/>',card:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 9.5h18M6.5 15h4"/>',
 heart:'<path d="M12 19.5s-7.5-4.4-7.5-9.6A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6z"/>',people:'<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.9-3 3-4.6 5.5-4.6s4.6 1.6 5.5 4.6M15.5 6a3 3 0 0 1 0 6M17.5 14.6c1.6.6 2.6 2 3 4.4"/>',
 check:'<path d="M5.5 12.5l4.2 4.2 8.8-9.2"/>',ride:'<circle cx="6.5" cy="17" r="2.5"/><circle cx="17.5" cy="17" r="2.5"/><path d="M6.5 17l4-7h5l2 7M10.5 10L9 6.5H6.5M15.5 10l1-3.5h2.5"/>',
 store:'<path d="M4 9.5l1.5-5h13L20 9.5M4 9.5h16M4 9.5c0 1.6 1.2 2.6 2.7 2.6S9.3 11 9.3 9.5c0 1.6 1.2 2.6 2.7 2.6s2.7-1 2.7-2.6c0 1.6 1.2 2.6 2.7 2.6S20 11 20 9.5M5.5 12v8h13v-8"/>',
 edit:'<path d="M14.5 5.5l4 4L9 19H5v-4z"/>',trash:'<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M6 18l1.8-1.8M16.2 7.8L18 6"/>'};
const I=(k,c)=>`<svg class="tko-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;
const img=(k,alt,cls)=>k?`<img class="${cls||''}" src="${IMG(k)}" alt="${E(alt||'')}" loading="lazy" decoding="async">`:`<span class="${cls||''} tko-noimg">${E(String(alt||'·').slice(0,1))}</span>`;

/* ---------- 计价 ---------- */
const optAdd=o=>{const m=String(o).match(/\+¥\s*([\d.]+)/);return m?+m[1]:0};
const optName=o=>String(o).replace(/\s*\+¥\s*[\d.]+/,'');
function cartOf(){return D().cart}
function cartStore(){const c=cartOf();return c.store?S_BY[c.store]:null}
function cartCount(sid){const c=cartOf();if(sid&&c.store!==sid)return 0;return c.items.reduce((a,x)=>a+x.qty,0)}
function cartSum(){return cartOf().items.reduce((a,x)=>a+x.price*x.qty,0)}
function dishQty(id){const c=cartOf();return c.items.filter(x=>x.dish===id).reduce((a,x)=>a+x.qty,0)}
function addCart(dish,spec){const c=cartOf();
  if(c.store&&c.store!==dish.store&&c.items.length){c.items=[]}
  c.store=dish.store;const specTxt=spec&&spec.length?spec.map(optName).join(' / '):'';const price=dish.price+(spec||[]).reduce((a,o)=>a+optAdd(o),0);
  const key=dish.id+'|'+specTxt;const ex=c.items.find(x=>x.key===key);if(ex)ex.qty++;else c.items.push({key,dish:dish.id,name:dish.name,img:dish.img,spec:specTxt,price,qty:1});save()}
function decCart(key){const c=cartOf();const ex=c.items.find(x=>x.key===key||x.dish===key);if(!ex)return;ex.qty--;if(ex.qty<=0)c.items.splice(c.items.indexOf(ex),1);if(!c.items.length)c.store=null;save()}
function fullOff(s,sub){let off=0;(s.full||[]).forEach(([a,b])=>{if(sub>=a)off=Math.max(off,b)});return off}
function isNightHour(){const h=new Date().getHours();return h>=21||h<4}
function redsFor(amount){return D().reds.filter(r=>!r.used&&r.exp>Date.now()&&amount>=r.min&&(!r.night||isNightHour()))}
function bestRed(amount){return redsFor(amount).sort((a,b)=>b.amt-a.amt)[0]||null}
function bill(s,items,redId){const sub=items.reduce((a,x)=>a+x.price*x.qty,0);const pack=s.pack*items.reduce((a,x)=>a+x.qty,0)>0?+(s.pack*Math.min(3,items.length)).toFixed(1):0;
  const off=fullOff(s,sub);const after=sub-off;let red=null;if(redId==='none')red=null;else if(redId){red=D().reds.find(r=>r.id===redId&&!r.used&&after>=r.min)||null}else red=bestRed(after);
  const total=Math.max(.01,sub+pack+s.fee-off-(red?red.amt:0));return {sub,pack,fee:s.fee,off,red,total:+total.toFixed(2)}}

/* ---------- 钱包 ---------- */
const W=()=>window.scWallet&&window.scWallet.balance?window.scWallet:null;
function walletCards(){const w=W();const out=[];
  if(w){let raw=null;try{raw=window.scShell&&window.scShell.data&&window.scShell.data().wallet}catch(e){}
    const fam=raw&&raw.cards&&raw.cards.family;
    out.push({k:'debit',name:'钱包余额',sub:'银行卡',bal:w.balance('debit'),ic:'wallet'});
    out.push({k:'credit',name:'信用卡',sub:'可用额度',bal:w.balance('credit'),ic:'card'});
    if(fam&&fam.limit>0)out.push({k:'family',name:'亲属卡',sub:fam.from?`${nameOf(fam.from)} 赠送 · 本月剩余`:'本月剩余',bal:w.balance('family'),ic:'heart'})}
  else{const d=D();if(d.bal==null)d.bal=200;out.push({k:'local',name:'外卖余额',sub:'余额',bal:d.bal,ic:'wallet'})}
  return out}
function payWith(k,amount,storeName){const w=W();
  if(k==='local'){const d=D();if(d.bal<amount)return {ok:false,reason:'insufficient'};d.bal=+(d.bal-amount).toFixed(2);save();return {ok:true}}
  if(!w)return {ok:false,reason:'nowallet'};
  try{return w.addTxn({type:'shop',card:k,amount,peer:storeName,note:'外卖 · '+storeName})||{ok:true}}catch(e){return {ok:false,reason:'error'}}}
function refundTo(o){if(!o.paid||o.payBy||o.refunded)return;const w=W();o.refunded=true;
  if(o.card==='local'){const d=D();d.bal=+((d.bal||0)+o.total).toFixed(2);return}
  if(w){try{w.addTxn({type:'refund',card:o.card,amount:o.total,peer:o.storeName,note:'外卖退款'})}catch(e){}}}

/* ---------- 订单与配送 ---------- */
const ST=['待支付','商家已接单','骑手已取餐','已送达'];
function mkOrder(s,items,o){o=o||{};const b=bill(s,items,o.red);const now=Date.now();
  const ord={id:uid(),no:String(now).slice(-10)+ri(10,99),store:s.id,storeName:s.name,items:items.map(x=>({dish:x.dish||null,name:x.name,img:x.img||null,spec:x.spec||'',price:x.price,qty:x.qty})),
    sub:b.sub,pack:b.pack,fee:b.fee,off:b.off,red:b.red?b.red.amt:0,redName:b.red?b.red.name:'',redId:b.red?b.red.id:null,total:b.total,
    addr:Object.assign({},o.addr||D().addr||{}),when:o.when||'now',note:o.note||'',ware:o.ware==null?1:o.ware,t0:now,status:0,paid:false,payBy:null,payState:null,from:o.from||null,card:null,
    rider:{name:pick(SURN)+pick(GIVEN),phone:mobile()},sms:{}};
  return ord}
function startTimeline(o,t){const base=Math.max(t||Date.now(),o.when&&o.when!=='now'?o.when-22*MIN:0);
  o.tAccept=base+rnd(15,35)*1e3;o.tPick=o.tAccept+rnd(2.2,4)*MIN;o.tDone=o.tPick+rnd(4,7)*MIN;o.status=Math.max(o.status,0)}
function markPaid(o,how){o.paid=true;o.tPaid=Date.now();o.payState='paid';startTimeline(o);if(how)Object.assign(o,how);
  if(o.redId){const r=D().reds.find(x=>x.id===o.redId);if(r)r.used=true}save()}
function orderById(id){return D().orders.find(o=>o.id===id)}
function eta(o){return o.tDone?hhmm(o.tDone+ri(0,0)):''}
function smsOK(){const s=window.scSms;if(!s||!s.deliver||!s.data)return false;try{const d=s.data();return d.set.on&&d.set.courier}catch(e){return false}}
function smsSend(o,stage){if(o.sms[stage])return;o.sms[stage]=Date.now();if(!smsOK())return;
  const b={name:'美团外卖',num:'1069 0751 0000'};const who=o.from?`（由 ${nameOf(o.from)} 为您下单）`:o.payBy?`（${nameOf(o.payBy)} 已为您代付）`:'';
  const r=o.rider,ph=fmtNum(r.phone),item=o.items.map(x=>x.name).join('、').slice(0,18);
  const text=stage==='pick'?`【${b.name}】骑手${r.name}已在「${o.storeName}」取餐${who}，正在赶往${o.addr&&o.addr.text?o.addr.text.slice(0,14):'您的地址'}，预计 ${hhmm(o.tDone)} 送达，骑手电话 ${ph}。`
    :`【${b.name}】您的外卖（${item}）已送达，骑手${r.name}已将餐品放在${pick(['门口','门口外卖架','前台','楼下取餐柜'])}，请及时取餐。祝您用餐愉快！`;
  try{window.scSms.deliver({kind:'svc',key:'n:'+b.num.replace(/\s+/g,''),name:b.name,num:b.num,text})}catch(e){}
  try{const d=window.scSms.data();if(o.from)d.cAt[o.from]=Date.now()}catch(e){}}
function advance(){const d=D();const now=Date.now();let ch=false;
  d.orders.forEach(o=>{if(!o.paid||o.status<0||o.status>=3)return;
    let st=0;if(now>=o.tAccept)st=1;if(now>=o.tPick)st=2;if(now>=o.tDone)st=3;
    if(st>o.status){if(o.status<2&&st>=2)smsSend(o,'pick');if(st>=3)smsSend(o,'done');o.status=st;ch=true;if(st===3)notifyChar(o)}});
  if(ch)save();return ch}
function notifyChar(o){/* 送达后在聊天里留一条系统提示，便于角色知道外卖已到 */
  const id=o.from||o.payBy;const s=sc();if(!id||!s||!s._add)return;
  try{const M=s.messages(id)||[];const card=M.find(m=>m.type==='takeout'&&m.orderId===o.id);if(card){card.status='done';save();s._draw&&s._draw()}}catch(e){}}

/* ---------- 渲染 ---------- */
function stars(r){return `<span class="tko-rate">${I('star')}${r.toFixed(1)}</span>`}
function sTags(s){return (s.full||[]).map(([a,b])=>`<span class="tg">${a}减${b}</span>`).join('')+s.tags.map(t=>`<span class="tg ln">${E(t)}</span>`).join('')}
function storeRow(s){return `<button type="button" class="tko-srow" data-store="${s.id}">${img(s.cover,s.name,'cv')}<div class="in"><div class="nm"><b>${E(s.name)}</b></div>
  <div class="mt">${stars(s.rate)}<span>月售${s.sales>9999?Math.floor(s.sales/1e4)+'万+':s.sales+'+'}</span><span class="r">${s.mins}分钟 ${s.km}km</span></div>
  <div class="mt mt2"><span>起送 ¥${money(s.min)}</span><span>配送 ¥${money(s.fee)}</span>${cartCount(s.id)?`<span class="incart">已选 ${cartCount(s.id)} 件</span>`:''}</div>
  <div class="tags">${sTags(s)}</div>
  <div class="picks">${s.menu.slice(0,3).map(m=>`<span>${img(m.img,m.name)}<i>¥${money(m.price)}</i></span>`).join('')}</div></div></button>`}
function sorted(){let L=STORES.slice();if(UI.cat)L=L.filter(s=>s.cats.includes(UI.cat));
  const k=UI.sort;if(k==='销量最高')L.sort((a,b)=>b.sales-a.sales);else if(k==='距离最近')L.sort((a,b)=>a.km-b.km);else if(k==='评分最高')L.sort((a,b)=>b.rate-a.rate);else if(k==='起送最低')L.sort((a,b)=>a.min-b.min);
  else{const sd=UI.seed||0,fr=UI.fresh||[];const sc=x=>(fr.includes(x.id)?1e7-fr.indexOf(x.id):0)+x.rate*1000+x.sales/10-x.km*200+(sd?(hsh(x.id+'r'+sd)%1000)*2.4:0);L.sort((a,b)=>sc(b)-sc(a))}return L}
function addrLine(){const a=D().addr;return a&&a.text?a.text:'添加收货地址'}
function homeView(){const d=D();const active=d.orders.filter(o=>o.status>=0&&o.status<3&&(o.paid||o.payState==='pending'))[0];
  return `<div class="tko-top glass"><button type="button" class="tko-addr" data-addr>${I('pin')}<b>${E(addrLine())}</b>${I('down','sm')}</button><button type="button" class="tko-x" data-close aria-label="关闭">${I('close')}</button></div>
  <div class="tko-scroll" data-sc>
   <button type="button" class="tko-search" data-search>${I('search')}<span>搜索商家、菜品，如 牛肉面 奶茶</span></button>
   <div class="tko-cats">${CATS.map(([n,ic])=>`<button type="button" class="${UI.cat===n?'on':''}" data-cat="${n}"><span>${I(ic)}</span><em>${n}</em></button>`).join('')}</div>
   ${(()=>{const sd=UI.seed||0;const bs=sd?STORES[hsh('b'+sd)%STORES.length]:S_BY.noodle;const t=sd?['换个口味','今天吃点','附近好店','顺手来一份'][sd%4]+'：'+bs.name:'天冷了，来碗热汤面';
     return `<div class="tko-banner ${UI.anim===1?'ig-new':''}" data-bstore="${bs.id}"><div><b>${E(t)}</b><small>${E(bs.name)}${bs.full&&bs.full[0]?' · 满'+bs.full[0][0]+'减'+bs.full[0][1]:''}</small></div>${img(bs.menu[0]?bs.menu[0].img:bs.cover,bs.name)}</div>`})()}
   ${IG?IG.panel('takeout',GT,{count:GEN().length,unit:'家商家',ph:'如 川菜 火锅 / 圣诞 / 瑞幸',n:8}):''}
   <div class="tko-lh" data-feed><b>附近商家</b><button type="button" class="ig-rf" data-rf aria-label="换一批">${IG?IG.svg('ref'):''}换一批</button></div>
   ${active?`<button type="button" class="tko-live" data-order="${active.id}">${I('ride')}<div><b>${active.status===0&&active.paid?'已支付，等待商家接单':active.status===0?(active.payState==='pending'?'等待 '+E(nameOf(active.payBy))+' 代付':'订单待支付'):active.status===1?'商家已接单，正在备餐':'骑手正在送餐'}</b><small>${E(active.storeName)}${active.tDone&&active.status>0?' · 预计 '+eta(active)+' 送达':''}</small></div>${I('chev','sm')}</button>`:''}
   <div class="tko-sorts">${['综合排序','销量最高','距离最近','评分最高','起送最低'].map(k=>`<button type="button" class="${UI.sort===k?'on':''}" data-sort="${k}">${k}</button>`).join('')}</div>
   ${UI.cat?`<div class="tko-catnote">${E(UI.cat)} · ${sorted().length} 家<button type="button" data-cat="${UI.cat}">清除筛选</button></div>`:''}
   <div class="tko-slist">${sorted().map(storeRow).join('')||'<div class="tko-empty">附近暂时没有这类商家</div>'}</div>
   <div class="tko-foot">— 已经到底了 —</div>
  </div>${tabbar()}`}
function tabbar(){const n=D().orders.filter(o=>o.status>=0&&o.status<3&&(o.paid||o.payState==='pending')).length;
  return `<nav class="tko-tabs glass">${[['home','首页','home'],['orders','订单','list'],['me','我的','user']].map(([k,l,ic])=>`<button type="button" class="${UI.tab===k?'on':''}" data-tab="${k}">${I(ic)}<em>${l}</em>${k==='orders'&&n?`<b>${n}</b>`:''}</button>`).join('')}</nav>`}

function searchView(){const q=UI.q.trim();let hs=[],hd=[];
  if(q){hs=STORES.filter(s=>s.name.includes(q)||s.cats.some(c=>c.includes(q))||s.tags.some(t=>t.includes(q)));
    STORES.forEach(s=>s.menu.forEach(m=>{if(m.name.includes(q)||(m.desc||'').includes(q))hd.push(m)}))}
  const hot=['牛肉面','奶茶','拿铁','小龙虾','蛋挞','汉堡','草莓','关东煮'];
  return `<div class="tko-nav glass"><button type="button" class="tko-tb" data-back>${I('back')}</button><label class="tko-sin">${I('search')}<input type="search" placeholder="搜索商家、菜品" value="${E(UI.q)}" enterkeyhint="search"></label><span></span></div>
  <div class="tko-scroll" data-sc>${!q?`<div class="tko-h3">大家都在搜</div><div class="tko-chips">${hot.map(h=>`<button type="button" data-hot="${h}">${h}</button>`).join('')}</div>`:
   (hs.length||hd.length?`${hs.length?`<div class="tko-h3">商家</div><div class="tko-slist">${hs.map(storeRow).join('')}</div>`:''}${hd.length?`<div class="tko-h3">菜品</div><div class="tko-dres">${hd.slice(0,30).map(m=>`<button type="button" class="tko-dr" data-dish="${m.id}">${img(m.img,m.name)}<div><b>${E(m.name)}</b><small>${E(S_BY[m.store].name)} · 月售${m.sold}</small><i>¥${money(m.price)}</i></div></button>`).join('')}</div>`:''}`:`<div class="tko-empty">没有找到「${E(q)}」相关的商家或菜品</div>`)}</div>`}

function storeView(){const s=S_BY[UI.store];if(!s){UI.v='home';return homeView()}const sec=UI.sec||s.sections[0];
  return `<div class="tko-store">
  <div class="tko-shead"><div class="bg" style="background-image:url('${IMG(s.cover)}')"></div>
   <div class="tko-nav clear"><button type="button" class="tko-tb round" data-back>${I('back')}</button><span></span><button type="button" class="tko-tb round" data-fav>${I(D().set['fav_'+s.id]?'heart':'heart',D().set['fav_'+s.id]?'fill':'')}</button></div>
   <div class="card">${img(s.cover,s.name,'lg')}<div class="in"><h2>${E(s.name)}</h2><div class="mt">${stars(s.rate)}<span>月售${s.sales}+</span><span>约${s.mins}分钟</span><span>${s.km}km</span></div>
   <div class="tags">${sTags(s)}</div><p>公告：${E(s.note)}</p></div></div></div>
  <div class="tko-mbody">
   <div class="tko-msec" data-msec>${s.sections.map(c=>`<button type="button" class="${c===sec?'on':''}" data-sec="${E(c)}">${E(c)}${s.menu.filter(m=>m.cat===c).reduce((a,m)=>a+dishQty(m.id),0)?`<b>${s.menu.filter(m=>m.cat===c).reduce((a,m)=>a+dishQty(m.id),0)}</b>`:''}</button>`).join('')}</div>
   <div class="tko-mlist" data-ml>${s.sections.map(c=>`<div class="tko-mgrp" data-g="${E(c)}"><h4>${E(c)}</h4>${s.menu.filter(m=>m.cat===c).map(dishRow).join('')}</div>`).join('')}<div style="height:120px"></div></div>
  </div>${cartBar(s)}</div>`}
function dishRow(m){const q=dishQty(m.id);return `<div class="tko-dish" data-dish="${m.id}">${img(m.img,m.name,'ph')}<div class="in"><b>${E(m.name)}</b><small>${E(m.desc||'')}</small><span class="sold">月售 ${m.sold}</span>
  <div class="row"><i>¥<em>${money(m.price)}</em></i>${m.spec?`<button type="button" class="tko-spec" data-spec="${m.id}">选规格${q?`<b>${q}</b>`:''}</button>`:`<span class="tko-qty">${q?`<button type="button" class="mi" data-dec="${m.id}" aria-label="减少">${I('minus')}</button><em>${q}</em>`:''}<button type="button" class="pl" data-add="${m.id}" aria-label="加入购物车">${I('plus')}</button></span>`}</div></div></div>`}
function cartBar(s){const c=cartOf();const n=cartCount(s.id);const sum=n?cartSum():0;const short=s.min-sum;
  return `<div class="tko-cbar glass ${n?'on':''}"><button type="button" class="bagb" data-cart ${n?'':'disabled'}>${I('bag')}${n?`<b>${n}</b>`:''}</button>
  <div class="sum">${n?`<b>¥${money(sum)}</b>${fullOff(s,sum)?`<s>已减 ¥${fullOff(s,sum)}</s>`:''}<small>另需配送费 ¥${money(s.fee)}</small>`:`<small class="e">未选购商品</small><small>另需配送费 ¥${money(s.fee)}</small>`}</div>
  <button type="button" class="go" data-checkout ${n&&short<=0?'':'disabled'}>${!n?`¥${money(s.min)} 起送`:short>0?`差 ¥${money(short)} 起送`:'去结算'}</button></div>`}

/* 结算 */
function coState(){if(!UI.co)UI.co={when:'now',note:'',ware:1,red:null};return UI.co}
function checkoutView(){const s=cartStore();const c=cartOf();if(!s||!c.items.length){UI.v='home';return homeView()}
  const co=coState();const b=bill(s,c.items,co.red);const a=D().addr;const sendAt=co.when==='now'?hhmm(Date.now()+s.mins*MIN):hhmm(co.when);
  return `<div class="tko-nav glass"><button type="button" class="tko-tb" data-back>${I('back')}</button><b class="tt">提交订单</b><span></span></div>
  <div class="tko-scroll gray" data-sc>
   <button type="button" class="tko-card tko-acard" data-addr>${a&&a.text?`<div class="l"><b>${E(a.text)}</b><small>${E(a.name||myName())} ${E(a.phone?fmtNum(a.phone.replace(/\D/g,'').padEnd(11,'0').slice(0,11)):'')}${a.tag?' · '+E(a.tag):''}</small></div>`:`<div class="l"><b>添加收货地址</b><small>外卖需要一个送达地址</small></div>`}${I('chev','sm')}</button>
   <div class="tko-card">
    <div class="tko-when"><button type="button" class="${co.when==='now'?'on':''}" data-when="now"><b>立即送出</b><small>预计 ${hhmm(Date.now()+s.mins*MIN)} 送达</small></button><button type="button" class="${co.when!=='now'?'on':''}" data-when="pick"><b>预约时间</b><small>${co.when!=='now'?sendAt+' 送达':'选择送达时间'}</small></button></div>
   </div>
   <div class="tko-card"><div class="tko-ch">${img(s.cover,s.name,'xs')}<b>${E(s.name)}</b></div>
    ${c.items.map(x=>`<div class="tko-li">${img(x.img,x.name)}<div class="in"><b>${E(x.name)}</b><small>${E(x.spec||'')}</small><span>×${x.qty}</span></div><i>¥${money(x.price*x.qty)}</i></div>`).join('')}
    <div class="tko-kv"><span>打包费</span><b>¥${money(b.pack)}</b></div><div class="tko-kv"><span>配送费</span><b>¥${money(b.fee)}</b></div>
    ${b.off?`<div class="tko-kv"><span><em class="tg">减</em>店铺满减</span><b class="neg">-¥${money(b.off)}</b></div>`:''}
    <button type="button" class="tko-kv btn" data-reds><span><em class="tg">红</em>平台红包</span><b class="${b.red?'neg':''}">${b.red?'-¥'+money(b.red.amt)+' · '+E(b.red.name):redsFor(b.sub-b.off).length?redsFor(b.sub-b.off).length+' 个可用':'暂无可用'}${I('chev','sm')}</b></button>
    <div class="tko-kv tot"><span>${b.off+(b.red?b.red.amt:0)?`已优惠 ¥${money(b.off+(b.red?b.red.amt:0))}`:''}</span><b>小计 <em>¥${money(b.total)}</em></b></div></div>
   <div class="tko-card">
    <button type="button" class="tko-kv btn" data-note><span>备注</span><b class="${co.note?'':'ph'}">${co.note?E(co.note.slice(0,18)):'口味、偏好等要求'}${I('chev','sm')}</b></button>
    <button type="button" class="tko-kv btn" data-ware><span>餐具份数</span><b>${co.ware===0?'无需餐具（环保）':co.ware+' 份'}${I('chev','sm')}</b></button>
    <div class="tko-kv"><span>支付方式</span><b class="ph">提交后选择</b></div></div>
   <p class="tko-fine">提交订单即表示同意《外卖服务协议》。商家接单后取消可能需要商家同意。</p>
  </div>
  <div class="tko-sbar glass"><div><small>合计</small><b>¥${money(b.total)}</b>${b.off+(b.red?b.red.amt:0)?`<s>已优惠 ¥${money(b.off+(b.red?b.red.amt:0))}</s>`:''}</div><button type="button" data-submit>提交订单</button></div>`}

/* 订单列表 */
function oStatus(o){if(o.status<0)return o.payState==='refused'?'代付被拒 · 已取消':'已取消';if(o.status===0&&o.paid)return '等待商家接单';if(o.status===0)return o.payState==='pending'?`等待 ${nameOf(o.payBy)} 代付`:o.payState==='refused'?`${nameOf(o.payBy)} 拒绝了代付`:'待支付';return ST[o.status]==='已送达'?'已送达':o.status===1?'商家已接单':'骑手配送中'}
function ordersView(){const L=D().orders.slice().sort((a,b)=>b.t0-a.t0);
  return `<div class="tko-top glass"><b class="tko-ttl">订单</b><button type="button" class="tko-x" data-close aria-label="关闭">${I('close')}</button></div>
  <div class="tko-scroll gray" data-sc>${L.length?L.map(o=>`<div class="tko-card tko-ocard" data-order="${o.id}"><div class="h">${img((S_BY[o.store]||{}).cover,o.storeName,'xs')}<b>${E(o.storeName)}</b>${I('chev','sm')}<span class="st ${o.status===3||o.status<0?'dim':''}">${E(oStatus(o))}</span></div>
   ${o.from?`<div class="by">${I('heart')} ${E(nameOf(o.from))} 为你点的</div>`:o.payBy&&o.paid?`<div class="by">${I('people')} ${E(nameOf(o.payBy))} 已代付</div>`:''}
   <div class="pics">${o.items.slice(0,4).map(x=>img(x.img,x.name)).join('')}<div class="sm"><b>¥${money(o.total)}</b><small>共 ${o.items.reduce((a,x)=>a+x.qty,0)} 件</small></div></div>
   <div class="ft"><small>${fmtT(o.t0)}</small>${o.status===3||o.status<0?`<button type="button" data-again="${o.id}">再来一单</button>`:o.status===0&&!o.paid&&!o.from?`<button type="button" class="pri" data-order="${o.id}">${o.payState==='pending'?'查看':'去支付'}</button>`:`<button type="button" data-order="${o.id}">查看配送</button>`}</div></div>`).join(''):`<div class="tko-empty big">${I('list')}<b>还没有订单</b><small>去首页挑点好吃的吧</small></div>`}</div>${tabbar()}`}

/* 我的 */
function meView(){const d=D();const cards=walletCards();const reds=d.reds.filter(r=>!r.used&&r.exp>Date.now());
  return `<div class="tko-top glass"><b class="tko-ttl">我的</b><button type="button" class="tko-x" data-close aria-label="关闭">${I('close')}</button></div>
  <div class="tko-scroll gray" data-sc>
   <div class="tko-me"><span class="av">${E(String(myName()).slice(0,1))}</span><div><b>${E(myName())}</b><small>${d.orders.filter(o=>o.status===3).length} 单已完成</small></div></div>
   <div class="tko-card tko-assets"><div><b>${reds.length}</b><small>红包</small></div><div><b>¥${money(cards[0]?cards[0].bal:0)}</b><small>${E(cards[0]?cards[0].name:'余额')}</small></div><div><b>${d.orders.length}</b><small>订单</small></div></div>
   <div class="tko-card"><div class="tko-ch"><b>收货地址</b></div>${(d.addrs.length?d.addrs:[]).map((a,i)=>`<div class="tko-kv adr"><span><b>${E(a.text)}</b><small>${E(a.name||'')} ${E(a.phone||'')}${a.tag?' · '+E(a.tag):''}</small></span><b>${d.addr&&d.addr.text===a.text?'<em class="cur">当前</em>':`<button type="button" data-useaddr="${i}">使用</button>`}<button type="button" class="ic" data-deladdr="${i}" aria-label="删除">${I('trash')}</button></b></div>`).join('')}<button type="button" class="tko-kv btn" data-addr><span>${I('plus')} 新增 / 修改当前地址</span><b>${I('chev','sm')}</b></button></div>
   <div class="tko-card"><div class="tko-ch"><b>我的红包</b></div>${reds.length?reds.map(r=>`<div class="tko-red"><b>¥${r.amt}</b><div><span>${E(r.name)}</span><small>${r.min?'满'+r.min+'可用':'无门槛'}${r.night?' · 21点后可用':''} · ${E(r.src)}</small></div></div>`).join(''):'<div class="tko-kv"><span class="ph">暂无可用红包</span></div>'}</div>
   <div class="tko-card"><div class="tko-kv sw"><span>允许角色给我点外卖<small>聊天中角色可以用 [外卖:店名:商品] 给你下单，订单会出现在这里</small></span><button type="button" class="tko-sw ${d.set.charOrder?'on':''}" data-sw="charOrder" role="switch" aria-checked="${!!d.set.charOrder}"><i></i></button></div>
    ${IG?`<button type="button" class="tko-kv sw" data-igm2><span>上新配图默认<small>首页「AI 上新」生成商家时的配图方式；AI 生图会按张消耗生图 API 额度</small></span><b>${IG.mode('takeout')==='ai'?'AI 生图':'真实照片库'}${I('chev','sm')}</b></button>`:''}
    <button type="button" class="tko-kv btn" data-clear><span class="danger">清空订单记录</span><b></b></button></div>
   <p class="tko-fine">菜品图片来自 Wikimedia Commons 等自由许可图库，作者与许可见 assets/takeout/CREDITS.txt。</p>
  </div>${tabbar()}`}

/* 订单详情 / 追踪 */
function mapSVG(o){const p=o.status<=1?0:o.status>=3?1:Math.min(.97,Math.max(.03,(Date.now()-o.tPick)/(o.tDone-o.tPick)));
  const path='M62 168 C 110 160, 120 118, 170 112 S 250 92, 300 54';
  return `<svg class="tko-map" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <rect width="360" height="220" class="m0"/>
   <g class="mb">${[[14,16,70,46],[96,10,58,60],[176,18,84,34],[278,8,70,30],[10,80,40,60],[202,64,60,30],[290,90,62,52],[12,190,90,30],[130,150,64,56],[220,140,56,40],[300,160,50,56],[60,110,44,30]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`).join('')}</g>
   <g class="mr"><path d="M0 72H360M0 136H360M86 0V220M196 0V220M282 0V220" /><path d="M0 200L360 40" class="w"/></g>
   <path d="${path}" class="mp"/><path d="${path}" class="mp2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-p}"/>
   <g transform="translate(62 168)"><circle r="13" class="pin0"/><path d="M-5-3l1-3h8l1 3M-5-3h10v6h-10z" class="pinI"/></g>
   <g transform="translate(300 54)"><circle r="13" class="pin1"/><path d="M-5 0l5-4.5 5 4.5v5h-10z" class="pinI"/></g>
   ${o.status>=1&&o.status<3?`<g class="rider" data-p="${(o.status<2?0:p).toFixed(3)}"><circle r="11"/><path d="M-5 2.5a1.6 1.6 0 1 0 .1 0M5 2.5a1.6 1.6 0 1 0 .1 0M-5 2.5l2.5-4h3.5l1.5 4M-1-1.5l-1-2.5" /></g>`:''}
  </svg>`}
function orderView(){const o=orderById(UI.order);if(!o){UI.v=UI.tab;return UI.tab==='orders'?ordersView():homeView()}advance();
  const s=S_BY[o.store]||{cover:null,name:o.storeName};const pend=o.status===0&&!o.paid;const wait=o.status===0&&o.paid;
  const big=o.status<0?oStatus(o):wait?'等待商家接单':pend?(o.payState==='pending'?`等待 ${nameOf(o.payBy)} 代付`:o.payState==='refused'?`${nameOf(o.payBy)} 拒绝了代付`:'等待支付'):o.status===1?'商家正在备餐':o.status===2?'骑手正在送餐':'订单已送达';
  const sub=o.status<0?(o.paid?'订单已取消，款项原路退回':'订单已取消'):wait?`已支付，商家通常 1 分钟内接单 · 预计 ${hhmm(o.tDone)} 送达`:pend?(o.payState==='pending'?'对方支付后商家会立刻接单':o.payState==='refused'?'可以改为自己支付，或取消订单':'请尽快完成支付'):o.status===3?`${hhmm(o.tDone)} 送达 · 感谢你的耐心`:`预计 ${hhmm(o.tDone)} 送达`;
  const steps=[['商家已接单',o.tAccept],['骑手已取餐',o.tPick],['已送达',o.tDone]];
  return `<div class="tko-nav clear abs"><button type="button" class="tko-tb round" data-back>${I('back')}</button><span></span><span></span></div>
  <div class="tko-scroll gray nopad" data-sc>
   <div class="tko-mapw">${mapSVG(o)}</div>
   <div class="tko-card tko-stat"><h2>${E(big)}</h2><p>${E(sub)}</p>
    ${o.paid&&o.status>=0?`<div class="tko-steps">${steps.map(([l,t],i)=>`<div class="${o.status>=i+1?'on':''} ${o.status===i+1&&o.status<3?'now':''}"><i></i><b>${l}</b><small>${o.status>=i+1?hhmm(t):i===2?'约 '+hhmm(t):''}</small></div>`).join('')}</div>`:''}
    ${pend&&!o.from?`<div class="tko-acts">${o.payState==='pending'?`<button type="button" data-remind="${o.id}">${I('chat')}提醒 TA</button>`:''}<button type="button" class="pri" data-paynow="${o.id}">${o.payState?'改为自己支付':'去支付'}</button><button type="button" data-cancel="${o.id}">取消订单</button></div>`:''}
    ${(o.status===1||wait)&&!o.from?`<div class="tko-acts"><button type="button" data-cancel="${o.id}">取消订单</button><button type="button" data-hurry>催单</button></div>`:''}
    ${o.status===3||o.status<0?`<div class="tko-acts"><button type="button" class="pri" data-again="${o.id}">再来一单</button></div>`:''}</div>
   ${o.paid&&o.status>=1?`<div class="tko-card tko-rider"><span class="av">${E(o.rider.name.slice(0,1))}</span><div><b>骑手 ${E(o.rider.name)}</b><small>${o.status>=2?(o.status===3?'已送达':'正在配送中'):'正在前往商家'} · ${fmtNum(o.rider.phone)}</small></div><button type="button" data-call aria-label="联系骑手">${I('phone')}</button></div>`:''}
   ${o.from?`<div class="tko-card tko-gift">${I('heart')}<div><b>${E(nameOf(o.from))} 给你点的外卖</b><small>已由 TA 支付，无需你付款</small></div></div>`:''}
   <div class="tko-card"><div class="tko-ch">${img(s.cover,o.storeName,'xs')}<b>${E(o.storeName)}</b></div>
    ${o.items.map(x=>`<div class="tko-li">${img(x.img,x.name)}<div class="in"><b>${E(x.name)}</b><small>${E(x.spec||'')}</small><span>×${x.qty}</span></div><i>¥${money(x.price*x.qty)}</i></div>`).join('')}
    <div class="tko-kv"><span>打包费</span><b>¥${money(o.pack)}</b></div><div class="tko-kv"><span>配送费</span><b>¥${money(o.fee)}</b></div>
    ${o.off?`<div class="tko-kv"><span>店铺满减</span><b class="neg">-¥${money(o.off)}</b></div>`:''}${o.red?`<div class="tko-kv"><span>红包</span><b class="neg">-¥${money(o.red)}</b></div>`:''}
    <div class="tko-kv tot"><span></span><b>${o.paid?'实付':'应付'} <em>¥${money(o.total)}</em></b></div></div>
   <div class="tko-card"><div class="tko-ch"><b>订单信息</b></div>
    <div class="tko-kv"><span>送达时间</span><b>${o.when==='now'?'立即送出':hhmm(o.when)+'（预约）'}</b></div>
    <div class="tko-kv"><span>收货地址</span><b class="wrap">${E((o.addr&&o.addr.text)||'—')}<br><small>${E((o.addr&&o.addr.name)||'')} ${E((o.addr&&o.addr.phone)||'')}</small></b></div>
    <div class="tko-kv"><span>订单号</span><b>${o.no}</b></div><div class="tko-kv"><span>下单时间</span><b>${fmtT(o.t0)}</b></div>
    <div class="tko-kv"><span>支付方式</span><b>${o.from?E(nameOf(o.from))+' 支付':o.payBy?(o.paid?E(nameOf(o.payBy))+' 代付':'找人代付'):o.paid?E(o.cardName||'在线支付'):'未支付'}</b></div>
    <div class="tko-kv"><span>餐具</span><b>${o.ware===0?'无需餐具':o.ware+' 份'}</b></div>${o.note?`<div class="tko-kv"><span>备注</span><b class="wrap">${E(o.note)}</b></div>`:''}</div>
  </div>`}

/* ---------- 弹层 ---------- */
function sheetHTML(){const x=UI.sheet;if(!x)return '';const wrap=(h,cls)=>`<div class="tko-mask" data-mask></div><div class="tko-sheet ${cls||''}" role="dialog">${h}</div>`;
  if(x==='spec'){const m=DISH(UI.sx.dish);const sel=UI.sx.sel;const price=m.price+sel.reduce((a,o)=>a+optAdd(o),0);
    return wrap(`<div class="tko-sh-img">${img(m.img,m.name)}<button type="button" class="tko-tb round" data-mask>${I('close')}</button></div><div class="tko-sh-b"><h3>${E(m.name)}</h3><p>${E(m.desc||'')}</p>
     ${(m.spec||[]).map(([g,opts],gi)=>`<div class="tko-sg"><b>${E(g)}</b><div>${opts.map(o=>`<button type="button" class="${sel[gi]===o?'on':''}" data-opt="${gi}|${E(o)}">${E(optName(o))}${optAdd(o)?`<small>+¥${optAdd(o)}</small>`:''}</button>`).join('')}</div></div>`).join('')}</div>
     <div class="tko-sh-f"><div><b>¥${money(price)}</b><small>${sel.map(optName).join(' / ')}</small></div><button type="button" class="tko-btn" data-specadd>加入购物车</button></div>`,'spec')}
  if(x==='cart'){const c=cartOf();const s=cartStore();
    return wrap(`<div class="tko-sh-h"><b>已选商品</b><button type="button" data-clearcart>${I('trash')}清空</button></div><div class="tko-sh-list">${c.items.map(i=>`<div class="tko-li">${img(i.img,i.name)}<div class="in"><b>${E(i.name)}</b><small>${E(i.spec||'')}</small><i>¥${money(i.price)}</i></div><span class="tko-qty"><button type="button" class="mi" data-dec="${E(i.key)}">${I('minus')}</button><em>${i.qty}</em><button type="button" class="pl" data-inc="${E(i.key)}">${I('plus')}</button></span></div>`).join('')}
     ${s&&s.pack?`<div class="tko-kv"><span>打包费</span><b>¥${money(bill(s,c.items).pack)}</b></div>`:''}</div>`,'cart')}
  if(x==='addr'){const a=D().addr||{};
    return wrap(`<div class="tko-sh-h"><b>收货地址</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-form">
     <label>地址<input data-f="text" value="${E(a.text||'')}" placeholder="小区 / 写字楼 / 学校 + 门牌号"></label>
     <label>联系人<input data-f="name" value="${E(a.name||myName())}" placeholder="姓名"></label>
     <label>手机号<input data-f="phone" inputmode="tel" value="${E(a.phone||'')}" placeholder="收货人手机号"></label>
     <div class="tko-chips">${['家','公司','学校'].map(t=>`<button type="button" class="${a.tag===t?'on':''}" data-tag="${t}">${t}</button>`).join('')}</div></div>
     <div class="tko-sh-f"><span></span><button type="button" class="tko-btn" data-saveaddr>保存并使用</button></div>`)}
  if(x==='when'){const s=cartStore()||{mins:30};const t0=Date.now()+(s.mins+15)*MIN;const st=new Date(Math.ceil(t0/(15*MIN))*15*MIN);const slots=[];for(let i=0;i<14;i++)slots.push(st.getTime()+i*15*MIN);
    return wrap(`<div class="tko-sh-h"><b>选择送达时间</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-slots">${slots.map(t=>`<button type="button" class="${coState().when===t?'on':''}" data-slot="${t}">${new Date(t).getDate()!==new Date().getDate()?'明天 ':'今天 '}${hhmm(t)}</button>`).join('')}</div>`)}
  if(x==='note'){const co=coState();return wrap(`<div class="tko-sh-h"><b>备注</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-form"><textarea data-notev maxlength="80" placeholder="请输入口味、偏好等要求">${E(co.note)}</textarea>
     <div class="tko-chips">${['少放辣','不要香菜','不要葱','多放醋','放门口即可','请敲门','不要打电话'].map(t=>`<button type="button" data-ntag="${t}">${t}</button>`).join('')}</div></div><div class="tko-sh-f"><span></span><button type="button" class="tko-btn" data-savenote>完成</button></div>`)}
  if(x==='ware'){const co=coState();return wrap(`<div class="tko-sh-h"><b>餐具份数</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-opts">${[[0,'无需餐具（环保）'],[1,'1 份'],[2,'2 份'],[3,'3 份'],[4,'4 份'],[6,'6 份以上']].map(([v,l])=>`<button type="button" class="${co.ware===v?'on':''}" data-wv="${v}">${l}${co.ware===v?I('check'):''}</button>`).join('')}</div>`)}
  if(x==='reds'){const s=cartStore();const c=cartOf();const b=bill(s,c.items,coState().red);const L=D().reds.filter(r=>!r.used&&r.exp>Date.now());const ok=redsFor(b.sub-b.off);
    return wrap(`<div class="tko-sh-h"><b>选择红包</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-opts">${L.map(r=>{const can=ok.includes(r);return `<button type="button" class="tko-red ${b.red&&b.red.id===r.id?'on':''}" ${can?`data-rv="${r.id}"`:'disabled'}><b>¥${r.amt}</b><div><span>${E(r.name)}</span><small>${r.min?'满'+r.min+'可用':'无门槛'}${r.night?' · 21点后可用':''}${can?'':' · 未满足条件'}</small></div>${b.red&&b.red.id===r.id?I('check'):''}</button>`}).join('')}<button type="button" class="${coState().red==='none'?'on':''}" data-rv="none">不使用红包</button></div>`)}
  if(x==='pay'){const o=orderById(UI.sx.order);if(!o)return '';const cards=walletCards();const sel=UI.sx.k||(cards.find(c=>c.bal>=o.total)||{}).k||'friend';UI.sx.k=sel;
    const left=Math.max(0,15*MIN-(Date.now()-o.t0));
    return wrap(`<div class="tko-sh-h"><b>收银台</b><button type="button" data-mask>${I('close')}</button></div><div class="tko-pay"><small>支付剩余时间 ${pad(Math.floor(left/MIN))}:${pad(Math.floor(left%MIN/1e3))}</small><b>¥<em>${money(o.total)}</em></b><span>${E(o.storeName)}</span></div>
     <div class="tko-opts pay">${cards.map(c=>`<button type="button" class="${sel===c.k?'on':''}" data-pk="${c.k}" ${c.bal<o.total?'data-low="1"':''}>${I(c.ic)}<div><span>${E(c.name)}</span><small>${E(c.sub)} ¥${money(c.bal)}${c.bal<o.total?' · 余额不足':''}</small></div><i class="rd"></i></button>`).join('')}
     <button type="button" class="${sel==='friend'?'on':''}" data-pk="friend">${I('people')}<div><span>找人代付</span><small>发给聊天里的 TA，请 TA 帮你付</small></div><i class="rd"></i></button></div>
     <div class="tko-sh-f"><span></span><button type="button" class="tko-btn" data-paygo>${sel==='friend'?'选择代付人':'确认支付 ¥'+money(o.total)}</button></div>`,'pay')}
  if(x==='friend'){const L=chars();return wrap(`<div class="tko-sh-h"><b>找谁代付</b><button type="button" data-mask>${I('close')}</button></div>
     ${L.length?`<div class="tko-opts">${L.map(c=>`<button type="button" data-fr="${E(c.id)}"><span class="av">${c.avatar?`<i style="background-image:url('${E(c.avatar)}')"></i>`:E(nameOf(c.id).slice(0,1))}</span><div><span>${E(nameOf(c.id))}</span><small>${E((c.tag||'').slice(0,20))}</small></div>${I('chev','sm')}</button>`).join('')}</div><p class="tko-fine">会在你们的聊天里发送一张代付请求卡片，TA 可以帮你付，也可能拒绝。</p>`:'<div class="tko-empty">还没有可以代付的联系人，先去聊天里添加一个吧</div>'}`)}
  return ''}

/* ---------- 主渲染 ---------- */
function render(keep){const d=D();appEl.classList.add('tko-on');appEl.dataset.axrv='takeout';
  const old=box.querySelector('.tko-app [data-sc]'),ml=box.querySelector('.tko-app [data-ml]');const st=old?old.scrollTop:0,mst=ml?ml.scrollTop:0;
  let body;const v=UI.v;
  body=v==='search'?searchView():v==='store'?storeView():v==='checkout'?checkoutView():v==='order'?orderView():v==='orders'?ordersView():v==='me'?meView():homeView();
  box.innerHTML=`<div class="tko-app" data-v="${UI.v}" data-sheet="${UI.sheet||''}">${body}${sheetHTML()}</div>`;
  const root=box.firstElementChild;const sc_=root.querySelector('[data-sc]'),ml2=root.querySelector('[data-ml]');
  if(keep){if(sc_)sc_.scrollTop=st;if(ml2)ml2.scrollTop=mst}
  bind(root)}
const rr=keep=>{if(cur()==='takeout'&&appEl.classList.contains('open'))render(keep)};

function bind(root){const q=s=>root.querySelector(s),qa=s=>root.querySelectorAll(s),on=(s,f)=>qa(s).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();f(b,e)}));
  {const mp=q('.tko-map .mp'),rd=q('.tko-map .rider');if(mp&&rd){try{const L=mp.getTotalLength(),pt=mp.getPointAtLength(L*(+rd.dataset.p||0));rd.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)}catch(e){}}}
  const top=q('.tko-top,.tko-nav'),sc_=q('[data-sc]');if(sc_&&top){const f=()=>top.classList.toggle('sh',sc_.scrollTop>4);sc_.addEventListener('scroll',f,{passive:true});f()}
  on('[data-close]',()=>document.getElementById('modBackBtn').click());
  on('[data-back]',()=>back());
  on('[data-tab]',b=>{UI.tab=b.dataset.tab;UI.v=UI.tab==='home'?'home':UI.tab;UI.stack=[];render()});
  on('[data-addr]',()=>{UI.sheet='addr';render(true)});
  on('[data-search]',()=>go('search',{q:''}));
  on('[data-cat]',b=>{UI.cat=UI.cat===b.dataset.cat?null:b.dataset.cat;render(true)});
  on('[data-sort]',b=>{UI.sort=b.dataset.sort;render(true)});
  on('[data-store]',b=>go('store',{store:b.dataset.store,sec:null}));
  on('.tko-banner',b=>go('store',{store:b.dataset.bstore||'noodle',sec:null}));
  if(IG&&UI.v==='home')IG.bindPanel(root,'takeout',GT,{gen:genRun,clear:genClear,opt:()=>({count:GEN().length,unit:'家商家',n:8})});
  on('[data-rf]',()=>{UI.seed=(UI.seed||0)+1+Math.floor(Math.random()*997);UI.fresh=null;UI.sort='综合排序';UI.anim=1;render(true)});
  if(UI.anim&&UI.v==='home'){const a=UI.anim;UI.anim=0;const rf=q('[data-rf]');if(rf&&a===1)rf.classList.add('spin');
    [...qa('.tko-slist .tko-srow')].slice(0,8).forEach((el,i)=>{el.style.setProperty('--k',i);el.classList.add('ig-new')});
    if(a===2){const ft=q('[data-feed]'),sc2=q('[data-sc]');if(ft&&sc2)setTimeout(()=>{try{sc2.scrollTo({top:Math.max(0,ft.offsetTop-110),behavior:'smooth'})}catch(e){}},120)}}
  on('[data-igm2]',()=>{if(!IG)return;if(IG.mode('takeout')==='ai'){IG.mode('takeout','lib');GT.mode=null;toast('上新配图默认：真实照片库');render(true)}else if(!IG.imgOK()){toast('先在 设置 › 生图 API 填好地址和密钥');IG.openSettings('imageApi')}else{IG.mode('takeout','ai');GT.mode=null;toast('上新配图默认：AI 生图（按张计费）');render(true)}});
  on('[data-hot]',b=>{UI.q=b.dataset.hot;render()});
  const si=q('.tko-sin input');if(si){si.oninput=()=>{UI.q=si.value;clearTimeout(si._t);si._t=setTimeout(()=>{const p=si.selectionStart;render();const n=box.querySelector('.tko-sin input');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}},260)};if(!UI.q)setTimeout(()=>si.focus(),60)}
  on('.tko-dr[data-dish]',b=>{const m=DISH(b.dataset.dish);if(m)go('store',{store:m.store,sec:m.cat})});
  /* 店铺 */
  const ml=q('[data-ml]');if(ml){const secs=[...qa('[data-msec] button')];
    const sync=()=>{const g=[...ml.querySelectorAll('.tko-mgrp')];let curg=g[0];g.forEach(x=>{if(x.offsetTop-ml.offsetTop<=ml.scrollTop+20)curg=x});if(curg){UI.sec=curg.dataset.g;secs.forEach(b=>b.classList.toggle('on',b.dataset.sec===UI.sec))}};
    ml.addEventListener('scroll',sync,{passive:true});
    if(UI.sec&&!root._kept){const g=[...ml.querySelectorAll('.tko-mgrp')].find(x=>x.dataset.g===UI.sec);if(g&&ml.scrollTop===0)ml.scrollTop=g.offsetTop-ml.offsetTop}
    secs.forEach(b=>b.onclick=()=>{const g=[...ml.querySelectorAll('.tko-mgrp')].find(x=>x.dataset.g===b.dataset.sec);if(g)ml.scrollTo({top:g.offsetTop-ml.offsetTop,behavior:'smooth'});UI.sec=b.dataset.sec;secs.forEach(x=>x.classList.toggle('on',x===b))})}
  const confirmSwitch=(dish,fn)=>{const c=cartOf();if(c.store&&c.store!==dish.store&&c.items.length){if(!confirm(`购物车里还有「${S_BY[c.store].name}」的商品，切换店铺会清空购物车，继续吗？`))return}fn()};
  on('[data-add]',b=>{const m=DISH(b.dataset.add);confirmSwitch(m,()=>{addCart(m,[]);render(true);bump()})});
  on('[data-dec]',b=>{decCart(b.dataset.dec);if(UI.sheet==='cart'&&!cartCount())UI.sheet=null;render(true)});
  on('[data-inc]',b=>{const c=cartOf();const it=c.items.find(x=>x.key===b.dataset.inc);if(it){it.qty++;save()}render(true)});
  on('[data-spec]',b=>{const m=DISH(b.dataset.spec);UI.sx={dish:m.id,sel:m.spec.map(g=>g[1][0])};UI.sheet='spec';render(true)});
  qa('.tko-dish').forEach(r=>r.addEventListener('click',e=>{if(e.target.closest('button'))return;const m=DISH(r.dataset.dish);if(!m)return;UI.sx={dish:m.id,sel:m.spec?m.spec.map(g=>g[1][0]):[]};if(m.spec){UI.sheet='spec';render(true)}else{UI.sheet='spec';UI.sx.sel=[];render(true)}}));
  on('[data-opt]',b=>{const [gi,o]=b.dataset.opt.split('|');UI.sx.sel[+gi]=o;render(true)});
  on('[data-specadd]',()=>{const m=DISH(UI.sx.dish);confirmSwitch(m,()=>{addCart(m,UI.sx.sel);UI.sheet=null;render(true);bump()})});
  on('[data-cart]',()=>{UI.sheet=UI.sheet==='cart'?null:'cart';render(true)});
  on('[data-clearcart]',()=>{const c=cartOf();c.items=[];c.store=null;save();UI.sheet=null;render(true)});
  on('[data-fav]',()=>{const k='fav_'+UI.store;D().set[k]=!D().set[k];save();toast(D().set[k]?'已收藏店铺':'已取消收藏');render(true)});
  on('[data-checkout]',()=>{UI.co={when:'now',note:'',ware:1,red:null};go('checkout')});
  /* 结算 */
  on('[data-when]',b=>{if(b.dataset.when==='now'){coState().when='now';render(true)}else{UI.sheet='when';render(true)}});
  on('[data-slot]',b=>{coState().when=+b.dataset.slot;UI.sheet=null;render(true)});
  on('[data-note]',()=>{UI.sheet='note';render(true)});
  on('[data-ntag]',b=>{const ta=q('[data-notev]');if(ta){ta.value=(ta.value?ta.value.replace(/[，,\s]+$/,'')+'，':'')+b.dataset.ntag;ta.focus()}});
  on('[data-savenote]',()=>{coState().note=(q('[data-notev]').value||'').trim().slice(0,80);UI.sheet=null;render(true)});
  on('[data-ware]',()=>{UI.sheet='ware';render(true)});
  on('[data-wv]',b=>{coState().ware=+b.dataset.wv;UI.sheet=null;render(true)});
  on('[data-reds]',()=>{UI.sheet='reds';render(true)});
  on('[data-rv]',b=>{coState().red=b.dataset.rv;UI.sheet=null;render(true)});
  on('[data-submit]',()=>{const d=D();if(!d.addr||!d.addr.text){toast('请先填写收货地址');UI.sheet='addr';render(true);return}
    const s=cartStore(),c=cartOf(),co=coState();const o=mkOrder(s,c.items,{when:co.when,note:co.note,ware:co.ware,red:co.red});d.orders.unshift(o);if(d.orders.length>60)d.orders.length=60;
    c.items=[];c.store=null;save();UI.stack=[];UI.tab='orders';UI.v='order';UI.order=o.id;UI.stack=[{v:'orders'}];UI.sx={order:o.id,k:null};UI.sheet='pay';render()});
  /* 地址 */
  on('[data-tag]',b=>{qa('[data-tag]').forEach(x=>x.classList.toggle('on',x===b))});
  on('[data-saveaddr]',()=>{const g=k=>(q(`[data-f="${k}"]`).value||'').trim();const a={text:g('text'),name:g('name'),phone:g('phone').replace(/\s+/g,''),tag:(q('[data-tag].on')||{}).dataset?.tag||''};
    if(!a.text){toast('请填写地址');return}const d=D();d.addr=a;const k=d.addrs.findIndex(x=>x.text===a.text);if(k>-1)d.addrs[k]=a;else d.addrs.unshift(a);if(d.addrs.length>8)d.addrs.length=8;save();UI.sheet=null;render(true);toast('地址已保存')});
  on('[data-useaddr]',b=>{const d=D();d.addr=Object.assign({},d.addrs[+b.dataset.useaddr]);save();render(true)});
  on('[data-deladdr]',b=>{const d=D();const a=d.addrs.splice(+b.dataset.deladdr,1)[0];if(a&&d.addr&&d.addr.text===a.text)d.addr=d.addrs[0]||null;save();render(true)});
  /* 订单 */
  on('[data-order]',b=>go('order',{order:b.dataset.order}));
  qa('.tko-ocard').forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('button'))return;go('order',{order:c.dataset.order})}));
  on('[data-again]',b=>{const o=orderById(b.dataset.again);const s=o&&S_BY[o.store];if(!s){toast('该商家暂不可用');return}const c=cartOf();c.store=s.id;c.items=[];
    o.items.forEach(x=>{const m=x.dish&&DISH(x.dish);if(m)c.items.push({key:m.id+'|'+(x.spec||''),dish:m.id,name:m.name,img:m.img,spec:x.spec||'',price:x.price,qty:x.qty})});if(!c.items.length){c.store=null;toast('菜品已下架');save();return}save();go('store',{store:s.id,sec:null})});
  on('[data-paynow]',b=>{UI.sx={order:b.dataset.paynow,k:null};UI.sheet='pay';render(true)});
  on('[data-cancel]',b=>{const o=orderById(b.dataset.cancel);if(!o)return;if(!confirm('确定取消这个订单吗？'))return;cancelOrder(o);render(true);toast('订单已取消')});
  on('[data-remind]',b=>{const o=orderById(b.dataset.remind);if(o&&o.payBy&&window.scConvo)window.scConvo.open(o.payBy)});
  on('[data-hurry]',()=>toast('已帮你催单，商家正在加急'));
  on('[data-call]',()=>{const o=orderById(UI.order);if(o)toast('骑手电话 '+fmtNum(o.rider.phone))});
  /* 支付 */
  on('[data-pk]',b=>{UI.sx.k=b.dataset.pk;render(true)});
  on('[data-paygo]',()=>{const o=orderById(UI.sx.order);if(!o)return;const k=UI.sx.k;
    if(k==='friend'){UI.sheet='friend';render(true);return}
    const card=walletCards().find(c=>c.k===k);const r=payWith(k,o.total,o.storeName);
    if(!r||r.ok===false){toast(r&&r.reason==='insufficient'?'余额不足，换一种方式吧':'支付失败');return}
    markPaid(o,{card:k,cardName:card?card.name:'在线支付',payBy:null,payState:'paid'});UI.sheet=null;render(true);toast('支付成功，商家马上接单')});
  on('[data-fr]',b=>{const o=orderById(UI.sx.order);if(!o)return;askFriend(o,b.dataset.fr)});
  on('[data-sw]',b=>{const d=D();d.set[b.dataset.sw]=!d.set[b.dataset.sw];save();render(true)});
  on('[data-clear]',()=>{if(!confirm('清空全部订单记录？'))return;D().orders=[];save();render()});
  qa('[data-mask]').forEach(b=>b.addEventListener('click',()=>{UI.sheet=null;render(true)}));
}
function bump(){const b=box.querySelector('.tko-cbar .bagb');if(b){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function cancelOrder(o){if(o.paid)refundTo(o);o.status=-1;o.tCancel=Date.now();if(o.redId&&!o.paid){}
  const s=sc();if(o.payBy&&s){try{const M=s.messages(o.payBy)||[];const card=M.find(m=>m.type==='takeout'&&m.orderId===o.id);if(card&&card.status==='pending'){card.status='cancel';s._draw&&s._draw()}}catch(e){}}save()}

/* ---------- 找人代付 ---------- */
function itemsLine(o){return o.items.map(x=>x.name+(x.qty>1?'×'+x.qty:'')).join('、')}
function askFriend(o,id){const s=sc();if(!s||!s._add){toast('聊天模块未就绪');return}
  o.payBy=id;o.payState='pending';o.tAsk=Date.now();save();
  s._add(id,'user',{type:'takeout',kind:'payreq',orderId:o.id,store:o.storeName,items:itemsLine(o),img:(o.items[0]||{}).img||null,total:o.total,status:'pending',text:''});
  UI.sheet=null;render(true);toast(`已发送给 ${nameOf(id)}`);
  setTimeout(()=>{try{s.open(id);setTimeout(()=>{try{s.generate(id)}catch(e){}},900)}catch(e){}},600)}
function settleReq(id,accept,quiet){const d=D();const o=d.orders.filter(x=>x.payBy===id&&x.payState==='pending'&&x.status===0).sort((a,b)=>b.tAsk-a.tAsk)[0];if(!o)return false;
  if(accept){markPaid(o,{payState:'paid',card:null,cardName:nameOf(id)+' 代付'})}else{o.payState='refused'}save();
  const s=sc();try{const M=s.messages(id)||[];const card=M.filter(m=>m.type==='takeout'&&m.orderId===o.id).pop();if(card){card.status=accept?'paid':'refused';save();s._draw&&s._draw()}}catch(e){}
  if(!quiet)try{const t=accept?`${nameOf(id)} 已为你代付「${o.storeName}」¥${money(o.total)}`:`${nameOf(id)} 拒绝了你的代付请求`;const pvv=pv;if(pvv)banner(t,o)}catch(e){}
  rr(true);return true}
let banT=0;function banner(t,o){pv.querySelectorAll('.tko-ban').forEach(x=>x.remove());const el=document.createElement('div');el.className='tko-ban';el.setAttribute('role','status');
  el.innerHTML=`<span class="ic">${o&&o.items[0]&&o.items[0].img?`<img src="${IMG(o.items[0].img)}" alt="">`:I('bag')}</span><div class="tx"><div class="h"><b>外卖</b><time>现在</time></div><p>${E(t)}</p></div>`;
  pv.appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));const kill=()=>{el.classList.remove('in');setTimeout(()=>el.remove(),380)};clearTimeout(banT);banT=setTimeout(kill,4800);
  el.addEventListener('click',()=>{kill();if(o)openOrder(o.id)})}

/* ---------- 角色给用户点外卖 ---------- */
function findStore(name){name=String(name||'').trim();if(!name)return null;
  return STORES.find(s=>s.name===name)||STORES.find(s=>s.name.includes(name)||name.includes(s.name.split(/[·\s]/)[0]))||STORES.find(s=>s.cats.some(c=>name.includes(c)))||null}
function guessStore(text){const t=String(text||'');const map=[[/奶茶|珍珠|果茶|柠檬茶|杨枝/,'tea'],[/咖啡|拿铁|美式|可颂/,'coffee'],[/烧烤|串|小龙虾|夜宵|宵夜|啤酒/,'bbq'],[/甜品|蛋糕|蛋挞|提拉米苏|双皮奶/,'dessert'],[/汉堡|炸鸡|薯条/,'burger'],[/水果|草莓|车厘子|西瓜/,'fruit'],[/面|粉|肉夹馍/,'noodle'],[/川菜|麻婆|宫保|回锅|酸菜鱼/,'sichuan'],[/早餐|包子|小笼|生煎|豆浆|煎饼/,'breakfast'],[/便利店|零食|水|牛奶/,'store']];
  for(const [rx,id] of map)if(rx.test(t))return S_BY[id];return null}
function matchItems(s,txt){const parts=String(txt||'').split(/[、,，+＋和及\/]/).map(x=>x.trim()).filter(Boolean);const out=[];
  parts.forEach(p=>{const qn=(p.match(/[×xX*]\s*(\d+)|(\d+)\s*(份|杯|个|碗|串)/)||[]);const qty=Math.max(1,Math.min(9,+(qn[1]||qn[2]||1)));const nm=p.replace(/[×xX*]\s*\d+|\d+\s*(份|杯|个|碗|串)/,'').trim();
    const m=s&&(s.menu.find(x=>x.name===nm)||s.menu.find(x=>x.name.includes(nm)||nm.includes(x.name.replace(/[（(].*$/,'')))||s.menu.find(x=>nm.length>=2&&[...nm].filter(ch=>x.name.includes(ch)).length>=Math.min(2,nm.length)));
    if(m)out.push({dish:m.id,name:m.name,img:m.img,spec:m.spec?m.spec.map(g=>optName(g[1][0])).join(' / '):'',price:m.price,qty});
    else if(nm)out.push({dish:null,name:nm.slice(0,16),img:null,spec:'',price:s?Math.round(s.menu.reduce((a,x)=>a+x.price,0)/s.menu.length):20,qty})});
  if(!out.length&&s){const m=s.menu[0];out.push({dish:m.id,name:m.name,img:m.img,spec:'',price:m.price,qty:1})}return out}
function charOrder(id,storeName,itemsTxt,quiet){const d=D();if(!d.set.charOrder)return null;
  let s=findStore(storeName)||guessStore(storeName+' '+itemsTxt);let custom=null;
  if(!s){custom={id:'x_'+uid(),name:String(storeName||'附近的店').slice(0,16),cover:null,pack:1,fee:3,full:[],mins:30}}
  const items=matchItems(s,itemsTxt);const st=s||custom;
  const o=mkOrder(Object.assign({},st,{full:st.full||[]}),items,{red:'none',addr:d.addr||{text:''},from:id,note:''});
  if(!s){o.store=custom.id;o.storeName=custom.name}
  o.payState='paid';o.cardName=nameOf(id)+' 支付';markPaid(o);d.orders.unshift(o);if(d.orders.length>60)d.orders.length=60;save();
  try{const sm=window.scSms&&window.scSms.data&&window.scSms.data();if(sm){sm.cAt[id]=Date.now()}}catch(e){}
  if(!quiet)banner(`${nameOf(id)} 给你点了外卖：${o.storeName}`,o);rr(true);return o}

/* ---------- 聊天扩展 ---------- */
const RX_TAKE=/(点了?|叫了?)(个|份)?外卖|给你点了|帮你点了|外卖.{0,6}(到|送)|奶茶.{0,4}(点|买)|(点|买)了.{0,4}(奶茶|咖啡|夜宵|宵夜)/;
const RX_YES=/(帮你|给你|替你|已经?)(付|买单|代付)|付好了|付过了|已付|我来付|我付了|买单了/;
const RX_NO=/不(帮你)?付|自己付|不给你付|没钱|拒绝|不行|别想/;
function storeList(){return STORES.slice(0,BASE_N+6).map(s=>`${s.name}（${s.menu.slice(0,2).map(m=>m.name).join('、')}）`).join('；')}
window.scConvoExt=window.scConvoExt||{};
window.scConvoExt.takeout={
  preview:m=>m.kind==='payreq'?`[代付请求] ¥${money(m.total)}`:`[外卖] ${m.store||''}`,
  describe:m=>{if(m.kind==='payreq'){const st=m.status==='paid'?'你已经帮 TA 付了':m.status==='refused'?'你拒绝了':m.status==='cancel'?'TA 已取消':'等你决定';return `[外卖代付请求：${m.store} · ${m.items}，共 ¥${money(m.total)}，${st}]`}
    const o=orderById(m.orderId);return `[你给用户点了外卖：${m.store} · ${m.items}${o?'，订单状态：'+(o.status===3?'已送达':o.status===2?'骑手配送中':'商家备餐中'):''}]`},
  body:(m,me)=>{const o=orderById(m.orderId);
    if(m.kind==='payreq'){const st=m.status||'pending';const lab=st==='paid'?(me?'对方已代付':'你已代付'):st==='refused'?(me?'对方已拒绝':'你已拒绝'):st==='cancel'?'已取消':(me?'等待对方代付':'轻触查看');
      return `<div class="scv-card tko-cc ${st!=='pending'?'done':''}" data-scx><div class="hd">${I('bag')}<span>外卖代付请求</span></div><div class="bd">${img(m.img,m.items,'ph')}<span class="tx"><b>¥${money(m.total)}</b><span>${E(m.store)}</span><span>${E(m.items)}</span></span></div><div class="ft">找人代付 · ${lab}</div></div>`}
    const s2=o?(o.status===3?'已送达':o.status===2?'骑手配送中':o.status<0?'已取消':'商家已接单'):'已下单';
    return `<div class="scv-card tko-cc" data-scx><div class="hd">${I('heart')}<span>${me?'我点的外卖':'给你点了外卖'}</span></div><div class="bd">${img(o&&o.items[0]?o.items[0].img:m.img,m.items,'ph')}<span class="tx"><b style="font-size:15px">${E(m.store||'外卖')}</b><span>${E(m.items||'')}</span></span></div><div class="ft">外卖 · ${s2}</div></div>`},
  tap:m=>{if(m.orderId&&orderById(m.orderId))openOrder(m.orderId);else toast(m.kind==='payreq'?'订单已不存在':'外卖订单')},
  prompt:(id,mode)=>{if(mode==='sms')return '';const d=D();let p='';
    const pend=d.orders.find(o=>o.payBy===id&&o.payState==='pending'&&o.status===0);
    if(pend)p+=`\n\n【外卖代付】用户刚刚请你帮忙付一单外卖：${pend.storeName} · ${itemsLine(pend)}，共 ¥${money(pend.total)}。按你的性格和你们的关系决定：愿意付就在回复里单独一行写 [代付:同意]，不愿意就单独一行写 [代付:拒绝]，并像平常一样说几句话。`;
    if(d.set.charOrder)p+=`\n\n（可选）如果你真的想给用户点一份外卖，单独一行写 [外卖:店名:商品1、商品2]，用户会收到一份真实的外卖订单（你来付钱）。附近的店：${storeList()}。不要频繁使用。`;
    return p},
  parse:l=>{let mt;
    if((mt=l.match(/^[\[【]\s*代付\s*[:：]?\s*(同意|接受|已付|付款|好|拒绝|不付|不同意)\s*[\]】]$/)))return {ctl:{ext:'takeout',act:/拒绝|不/.test(mt[1])?'refuse':'accept'}};
    if((mt=l.match(/^[\[【]\s*外卖\s*[:：]\s*([^:：\]】]{1,24}?)\s*[:：]\s*(.+?)[\]】]$/)))return {type:'takeout',kind:'gift',store:mt[1].trim(),items:mt[2].trim(),text:''};
    return null},
  control:(id,c)=>{if(c.act==='accept'||c.act==='refuse')settleReq(id,c.act==='accept')},
  made:(m,id)=>{if(m.kind!=='gift'||m.orderId)return;const o=charOrder(id,m.store,m.items,false);if(o){m.orderId=o.id;m.store=o.storeName;m.items=itemsLine(o);m.img=(o.items[0]||{}).img||null}}
};
/* 没写标签时的兜底：角色说「给你点了外卖」/「帮你付了」 */
window.addEventListener('sc-convo-change',e=>{const id=e.detail&&e.detail.charId;if(!id)return;clearTimeout(scan['t'+id]);scan['t'+id]=setTimeout(()=>{try{scan(id)}catch(err){console.warn('[takeout]',err)}},250)});
function scan(id){const d=D();const s=sc();if(!s||!s.messages)return;let M=[];try{M=s.messages(id)||[]}catch(e){return}
  const since=d.scan[id]||d.born||(d.born=Date.now());const fresh=M.filter(m=>m.role==='peer'&&m.t&&m.t>since);if(!fresh.length){if(!d.scan[id]){d.scan[id]=Date.now();save()}return}
  d.scan[id]=Math.max(...fresh.map(m=>m.t));save();
  const tx=fresh.filter(m=>(m.type||'text')==='text').map(m=>m.text||'').join('\n');
  const pend=d.orders.find(o=>o.payBy===id&&o.payState==='pending'&&o.status===0);
  if(pend&&pend.tAsk&&fresh.some(m=>m.t>pend.tAsk)){if(RX_YES.test(tx)&&!RX_NO.test(tx))settleReq(id,true);else if(RX_NO.test(tx))settleReq(id,false)}
  if(fresh.some(m=>m.type==='takeout'))return;
  if(d.set.charOrder&&RX_TAKE.test(tx)){const recent=d.orders.find(o=>o.from===id&&Date.now()-o.t0<20*MIN);if(recent)return;
    const st=guessStore(tx)||pick(STORES.filter(x=>['tea','noodle','burger','dessert'].includes(x.id)));const m=st.menu.slice().sort((a,b)=>b.sold-a.sold);
    const txt=(st.menu.filter(x=>tx.includes(x.name.replace(/[（(].*$/,'').slice(-3))).map(x=>x.name).join('、'))||m[0].name+(Math.random()<.5?'、'+m[1].name:'');
    charOrder(id,st.name,txt,false)}}

/* ---------- 接入 openModuleApp / renderModuleView ---------- */
function openOrder(id){UI.tab='orders';UI.v='order';UI.order=id;UI.stack=[{v:'orders'}];UI.sheet=null;open._k=true;window.openModuleApp('takeout')}
function open(v){open._k=true;if(v){UI.v=v;UI.tab=['orders','me'].includes(v)?v:'home';UI.stack=[]}window.openModuleApp('takeout')}
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function leave(){if(appEl.classList.contains('tko-on'))appEl.classList.remove('tko-on');if(appEl.dataset.axrv==='takeout')delete appEl.dataset.axrv}
window.openModuleApp=function(id){if(id==='takeout'){if(!open._k){UI.v='home';UI.tab='home';UI.stack=[];UI.sheet=null}open._k=false;
    try{document.getElementById('spotlightOverlay').classList.remove('open');document.getElementById('appSheet').classList.remove('open')}catch(e){}
    [...appEl.classList].forEach(c=>{if(/^(scv-on|pp-on|ccx-|axs|sms-on)/.test(c))appEl.classList.remove(c)});try{currentModuleId='takeout'}catch(e){}advance();render();appEl.classList.add('open');return}
  leave();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='takeout'){try{return render(true)}catch(e){console.error('[takeout]',e);leave()}return}leave();return prevRender.apply(this,arguments)};
new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('tko-on')){UI.sheet=null;setTimeout(()=>{if(!appEl.classList.contains('open'))leave()},400)}}).observe(appEl,{attributes:true,attributeFilter:['class']});
if(pv)pv.addEventListener('scroll',()=>{if(appEl.classList.contains('tko-on')&&(pv.scrollTop||pv.scrollLeft)){pv.scrollTop=0;pv.scrollLeft=0}},{passive:true});

/* ---------- 定时 ---------- */
function tick(){try{const ch=advance();if(ch||UI.v==='order'||UI.sheet==='pay'){if(cur()==='takeout'&&appEl.classList.contains('open')&&!box.querySelector('.tko-app input:focus,.tko-app textarea:focus'))render(true)}}catch(e){console.warn('[takeout] tick',e)}}
try{D();save()}catch(e){console.warn('[takeout]',e)}
setInterval(tick,5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

window.scTakeout={__v:1,open,openOrder,data:D,stores:STORES,charOrder,settle:settleReq,advance,_ui:UI};
})();
