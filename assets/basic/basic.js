/* 基础桌面（scDeskV2==='off'）。与「复杂」桌面同一套应用、同一种打开方式：
   第一页 聊天/档案/商城/美化/设置；底栏 论坛/应用/查手机/世界书；
   第二页 短信/外卖/地图/待办/银行/今日签；第三页 07–12（07 记忆，08 小屋，09 栖居，10 线下，其余待定）；第四至六页是五个样式小组件（按原稿尺寸排版，整体等比缩放到与网格同宽，像 iOS 的中号/大号小组件）。
   v7 网格：图标顶对齐、6 行铺满一页，小组件高度 = (行数-1)×行距 + 图标边长；配色只用灰阶（白天 #eceee9，夜里 #0b0b0c），无描边、柔和阴影、等宽小标签。
   小组件仿 ins 主页：appData.theme.activeWidgets 决定显示哪些；照片（压缩到 400px 内）、便签、倒数日等存在 appData.theme.xbs。 */
(function(){
'use strict';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return null}};
const PD=()=>{const a=AD();return (a&&a.partitionsData)||{}};
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const night=()=>{const v=VP();return !!(v&&v.classList.contains('night-mode'))};

/* ---------- 图标：细线 ---------- */
const P={
 chat:'<path d="M4.5 7c0-1.4 1.1-2.5 2.5-2.5h10c1.4 0 2.5 1.1 2.5 2.5v6.5c0 1.4-1.1 2.5-2.5 2.5h-6.5l-3.5 3v-3H7c-1.4 0-2.5-1.1-2.5-2.5z"/>',
 archive:'<path d="M4 7.2c0-.9.7-1.7 1.6-1.7h3.8l1.8 2h7.2c.9 0 1.6.7 1.6 1.6v8.3c0 .9-.7 1.6-1.6 1.6H5.6c-.9 0-1.6-.7-1.6-1.6z"/><path d="M8 13.5h8"/>',
 shop:'<path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
 beautify:'<path d="M12 4a8 8 0 1 0 0 16c1.1 0 1.5-.8 1.1-1.7-.5-1-.1-2.1 1.1-2.1h1.6A4.2 4.2 0 0 0 20 12c0-4.4-3.6-8-8-8z"/><circle cx="8.3" cy="11" r=".9" fill="currentColor" stroke="none"/><circle cx="11.5" cy="7.8" r=".9" fill="currentColor" stroke="none"/><circle cx="15.3" cy="9.6" r=".9" fill="currentColor" stroke="none"/>',
 settings:'<path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15"/><circle cx="9" cy="7.5" r="1.5" class="k"/><circle cx="15" cy="12" r="1.5" class="k"/><circle cx="10.5" cy="16.5" r="1.5" class="k"/>',
 forum:'<path d="M4 5.5h10.5v7.5H8.5l-3 2.5V13H4z"/><path d="M14.5 9H20v7.5h-1.5V19L16 16.5h-5V13"/>',
 apps:'<rect x="4.5" y="4.5" width="6" height="6" rx="1.8"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.8"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.8"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.8"/>',
 peek:'<rect x="6.5" y="3.5" width="11" height="17" rx="2.6"/><circle cx="11.6" cy="11" r="2.4"/><path d="M13.4 12.8l1.8 1.8"/>',
 worldbook:'<path d="M12 6.8C10 5.3 7.2 4.8 4.5 5.2v12.6c2.7-.4 5.5.1 7.5 1.6 2-1.5 4.8-2 7.5-1.6V5.2c-2.7-.4-5.5.1-7.5 1.6z"/><path d="M12 6.8v12.6"/>',
 sms:'<rect x="4" y="6" width="16" height="12" rx="2.2"/><path d="M4.8 7.2L12 12.6l7.2-5.4"/>',
 takeout:'<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 8.2c0-1 1-1.2 1-2.2M13.5 8.2c0-1 1-1.2 1-2.2"/>',
 map:'<path d="M12 20.3s5.8-5.4 5.8-10.2a5.8 5.8 0 0 0-11.6 0c0 4.8 5.8 10.2 5.8 10.2z"/><circle cx="12" cy="10" r="2"/>',
 todo:'<path d="M5 8l1.5 1.5L9 7M5 14l1.5 1.5L9 13"/><path d="M12 8.3h7M12 14.3h7M12 19h4"/>',
 bank:'<rect x="3.8" y="6" width="16.4" height="12" rx="2.2"/><path d="M3.8 10h16.4M7 14.6h4"/>',
 fortune:'<path d="M7.5 3.8h9v16.4l-4.5-2.8-4.5 2.8z"/><path d="M10.2 8.5h3.6M10.2 11.5h3.6"/>',
 cottage:'<path d="M4.5 11.2L12 5l7.5 6.2"/><path d="M6.5 9.8V19h11V9.8"/><path d="M10.3 19v-4.2h3.4V19"/><path d="M15.5 7.2V5.2h1.6v3.4"/>',
 memory:'<path d="M14.5 4.2c-2.4-.4-4.4 1-4.6 3.1l-2.6.7 2.5 1.2c-.2 2.3 1.5 3.4 1.6 5.6.1 2.4-2.2 3.6-1.4 5.2.8 1.6 3.4.9 3-1-.3-1.3-1.8-1.2-1.6.1"/><path d="M14.5 4.2c1.6 1.4 1.7 3.6.4 5.6"/>',
 house:'<path d="M3.5 11.2L9 6.6l5.5 4.6"/><path d="M5 10v9.5h8.6V10"/><path d="M13.6 13.4l6.9-1.5v7.6h-6.9"/><path d="M17 12.6v6.9M13.6 16.2h6.9"/><path d="M7.6 19.5v-3.6h2.8v3.6"/>',
 offline:'<path d="M5 9.5h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h1.4a2.4 2.4 0 0 1 0 4.8H16"/><path d="M9 4.5c-.6.8.6 1.6 0 2.5M12.5 4.5c-.6.8.6 1.6 0 2.5"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- 应用：与复杂桌面一一对应 ---------- */
const PAGE_APPS=[
 [['chat','聊天'],['archive','档案'],['shop','商城'],['beautify','美化'],['settings','设置']],
 [['sms','短信'],['takeout','外卖'],['map','地图'],['todo','待办'],['bank','银行'],['fortune','今日签']],
 [['memory','记忆','07'],['cottage','小屋','08'],['house','栖居','09'],['offline','线下','10'],['','待定','11'],['','待定','12']]];
const DOCK=[['forum','论坛'],['apps','应用'],['peek','查手机'],['worldbook','世界书']];
const EXTRA=[['sms','短信','MESSAGES'],['takeout','外卖','TAKEOUT'],['map','地图','MAP'],['todo','待办','TO-DO'],['bank','银行','BANK'],['fortune','今日签','FORTUNE'],['offline','线下','OFFLINE'],['memory','记忆','MEMORY'],['cottage','小屋','COTTAGE'],['house','栖居','DWELL']];
// 「替换图标」列表读 ALL_APPS：把第二、三页的应用也放进去（只追加，不改原有项）
try{EXTRA.forEach(([id,name,en])=>{if(!ALL_APPS.some(a=>a.id===id))ALL_APPS.push({id,name,en,zone:'xbs',accent:'green',xbs:1})})}catch(e){}

/* 打开方式与复杂桌面相同：银行 scOpenBank，线下 scOpenOffline，其余点旧网格里的同名图标，没有就 openModuleApp */
function openApp(id){
 if(!id)return;
 if(id==='bank'){window.scOpenBank&&window.scOpenBank();return}
 if(id==='offline'){window.scOpenOffline&&window.scOpenOffline();return}
 if(id==='memory'){window.scOpenMemory&&window.scOpenMemory();return}
 if(id==='cottage'){window.scOpenCottage&&window.scOpenCottage();return}
 if(id==='house'){window.scOpenHouse&&window.scOpenHouse();return}
 const n=document.querySelector(`.app-item[data-app-id="${id}"]`);
 if(n)n.click();else if(typeof window.openModuleApp==='function')window.openModuleApp(id);
}
window.xbsOpenApp=openApp;
// 美化 → 替换图标 用同一套细线图标预览
window.xbsIconSvg=id=>P[id]?'<span style="display:grid;place-items:center;width:100%;height:100%">'+svg(id).replace('<svg ','<svg style="width:26px;height:26px" ')+'</span>':'';

/* ---------- 小组件目录（仿 ins 主页） ---------- */
const CAT=[
 {id:'xb_ins',name:'ins 主页',desc:'头像、名字、简介和四宫格照片，轻点编辑'},
 {id:'xb_polar',name:'拍立得',desc:'两三张照片叠放，轻点换下一张'},
 {id:'xb_clock',name:'大时钟',desc:'细体时间与今天的日期'},
 {id:'xb_film',name:'胶片条',desc:'一条胶片放四张照片'},
 {id:'xb_note',name:'便利贴',desc:'贴在桌面上的一张便签，直接写'},
 {id:'xb_cal',name:'小月历',desc:'本月日历，轻点打开待办'},
 {id:'xb_music',name:'最近在听',desc:'自己写下歌名和歌手，可换封面'},
 {id:'xb_couple',name:'头像卡',desc:'你和当前角色的头像，在一起多少天'},
 {id:'xb_anniv',name:'倒数日',desc:'设一个日子，看还有几天'},
 {id:'xb_role',name:'角色近况',desc:'最近聊天的角色和最后一条消息'},
 {id:'xb_lyric',name:'歌词播放器',desc:'歌名、封面和四句歌词，两张透明小卡'},
 {id:'xb_pcard',name:'签名卡',desc:'头像、一句签名、两枚胶囊标签和三张照片'},
 {id:'xb_star',name:'七颗心',desc:'黑底星座连线，一句话一个字一个字亮起'},
 {id:'xb_duet',name:'一起听',desc:'两个头像、对话气泡和一起听歌的进度'},
 {id:'xb_vcode',name:'验证卡',desc:'黑白指令条，一张照片盖上格子'}];
const NEW3=['xb_lyric','xb_pcard','xb_star','xb_duet','xb_vcode'];
window.XBS_WIDGETS=CAT;
/* 每页的摆放顺序（网格 4 列，自动紧凑排布；关掉的小组件让位给图标） */
/* 默认摆法（v7）：每页按 6 行排满——
   第一页 ins 主页卡 / 大时钟+拍立得 / 聊天 档案 商城 美化 / 设置；
   第二页 胶片条 / 短信 外卖 地图 待办 / 便利贴+小月历 / 最近在听 / 银行 今日签；
   第三页 头像卡+倒数日 / 角色近况 / 07–10 / 11 12；
   第四至六页 大号在上、中号在下（中号落在第 4 行，与前三页的格子对齐）。 */
const LAYOUT=[
 ['xb_ins','xb_clock','xb_polar','@chat','@archive','@shop','@beautify','@settings'],
 ['xb_film','@sms','@takeout','@map','@todo','xb_note','xb_cal','xb_music','@bank','@fortune'],
 ['xb_couple','xb_anniv','xb_role','@memory','@cottage','@house','@offline','#11','#12'],
 ['xb_duet','xb_lyric'],['xb_star','xb_pcard'],['xb_vcode']];
const KW={xb_lyric:1,xb_pcard:1,xb_star:1,xb_duet:1,xb_vcode:1};
const APPN={};PAGE_APPS.flat().forEach(a=>{APPN[a[0]||a[2]]=a});
function st(){const a=AD();if(!a)return {xbs:{}};const t=a.theme=a.theme||{};
 if(t.xbsW===2){const a=t.activeWidgets=t.activeWidgets||[];NEW3.forEach(id=>{if(!a.includes(id))a.push(id)});t.xbsW=3;save()} // 已在用基础桌面：保留原来的开关，只把新加的五个打开一次
 else if(t.xbsW!==3){t.activeWidgets=CAT.map(w=>w.id);t.xbsW=3;save()} // 换成新的一套：全部打开，都有空状态，不放示例数据
 // 只补缺的键、不换对象：编辑面板开着时 2 秒一次的 sig() 也会调到这里，换了对象面板里的改动就丢了
 const fill=(o,k,d)=>{if(!o[k]||typeof o[k]!=='object')o[k]={};for(const j in d)if(!(j in o[k]))o[k][j]=d[j];return o[k]};
 const x=fill(t,'xbs',{note:'',anniv:null});
 fill(x,'me',{name:'',bio:'',fans:0,avatar:''});fill(x,'photos',{ins:[],polar:[],film:[]});fill(x,'music',{title:'',artist:'',cover:''});fill(x,'couple',{date:''});
 fill(x,'tx',{}); // 小组件上的固定文字：留空＝默认
 fill(x,'img',{}); // 第四页起的样式小组件：每个图片位一张
 return t}
const X=()=>st().xbs;
const on=id=>(st().activeWidgets||[]).includes(id);
const MAXP={ins:4,polar:3,film:4};

/* ---------- 数据 ---------- */
const WK=['日','一','二','三','四','五','六'],WKE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MOE=['January','February','March','April','May','June','July','August','September','October','November','December'];
const p2=n=>String(n).padStart(2,'0');
const MOS=['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'],MOZ=['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
/* 小组件上可改的固定文字：键 → [面板里的名字, 默认值, 最长] ；空字符串＝不显示 */
const TXD={wd:['抬头',()=>WKE[new Date().getDay()],16],memo:['标签','memo',12],cal:['标题',()=>calMon(new Date().getMonth()),12],music:['标签','最近在听',12],
 cpl:['标签','在一起',6],amp:['符号','&',3],since:['前缀','since',8],anniv:['前缀','距离',6],polar:['配文','',16],film:['配文','',20],role:['标题','',12],
 lyT:['歌名','High',24],lyA:['歌手','Cafuné',24],ly1:['歌词1','Held up space',30],ly2:['歌词2','My state of mind',30],ly3:['歌词3','But not coming down',30],ly4:['歌词4',"I'm over the line",30],
 pcT:['标题','To: Pain as always。',24],pcS:['副标题','坚定的唯物者也会在深夜恳求命运高抬贵手',40],pcC1:['标签1','世界太坏',6],pcC2:['标签2','位置 北京',6],
 stW:['主句','我需要七颗心',6],st1:['星1','真心',3],st2:['星2','用心',3],st3:['星3','耐心',3],st4:['星4','细心',3],st5:['星5','良心',3],st6:['星6','倾心',3],st7:['星7','偏心',3],
 dgL:['左气泡','我有一滴眼泪砸进你的心里吗',16],dgR:['右气泡','有 很痛',16],dgKm:['相距','285',6],dgMin:['分钟','124',5],dgT1:['已播','00:17',5],dgT2:['总长','02:29',5],
 vcS:['上行','Where should I yearn outside of fate?',44],vcT:['大字','miniYu',14],vcTip:['下行','Always in your heart',40],vcBtn:['按钮','SKIP',8]};
const dflt=k=>{const d=TXD[k][1];return typeof d==='function'?d():d};
const T=k=>{const s=X().tx[k];return s!=null&&String(s).trim()?String(s):dflt(k)};
function calMon(m){const y=X().tx.calSt;return y==='short'?MOS[m]:y==='zh'?MOZ[m]:MOE[m]}
function ago(t){const d=(Date.now()-t)/1000;if(!(d>=0))return '';if(d<60)return '刚刚';if(d<3600)return Math.floor(d/60)+' 分钟前';if(d<86400)return Math.floor(d/3600)+' 小时前';if(d<86400*7)return Math.floor(d/86400)+' 天前';const x=new Date(t);return `${x.getMonth()+1}月${x.getDate()}日`}
function msgText(m){if(!m)return '';if(m.type==='sticker')return '[表情]';if(m.type==='image'||m.img)return '[图片]';if(m.type==='voice')return '[语音]';if(m.type==='gift')return '[礼物]';if(m.type==='transfer')return '[转账]';
 return String(m.text||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
function roleInfo(){const pd=PD(),L=pd.archiveProfiles||[];if(!L.length)return null;
 const H=(pd.chatHistory||[]).filter(m=>m&&m.type!=='system'&&m.type!=='theater');let last=null;
 for(let i=H.length-1;i>=0;i--){const m=H[i];const cid=m.charId||pd.activeCharId;if(L.some(c=>c.id===cid)){last=m;break}}
 const cid=last?(last.charId||pd.activeCharId):(pd.activeCharId||L[0].id);const c=L.find(x=>x.id===cid)||L[0];
 return {c,last,count:L.length}}
function curChar(){const pd=PD(),L=pd.archiveProfiles||[];if(!L.length)return null;return L.find(c=>c.id===pd.activeCharId)||L[0]}
const avOf=c=>c&&c.avatar&&!/^\s*$/.test(c.avatar)?`<img src="${E(c.avatar)}" alt="">`:`<b>${E(String((c&&c.name)||'?').trim().charAt(0)||'?')}</b>`;
const day0=()=>{const t=new Date();t.setHours(0,0,0,0);return t};
const parseD=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return m?new Date(y,m-1,d):null};
function annivInfo(){const a=X().anniv;if(!a||!a.date)return null;const o=parseD(a.date);if(!o)return null;
 const t0=day0();let nx=new Date(t0.getFullYear(),o.getMonth(),o.getDate());if(nx<t0)nx=new Date(t0.getFullYear()+1,o.getMonth(),o.getDate());
 return {name:a.name||'倒数日',left:Math.round((nx-t0)/864e5),m:o.getMonth()+1,d:o.getDate()}}
function togetherDays(){const o=parseD(X().couple.date);if(!o)return null;return Math.round((day0()-o)/864e5)+1}

/* ---------- 小部件绘制 ---------- */
const PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M12 6.5v11M6.5 12h11"/></svg>';
const ph=(txt,act)=>`<span class="ph" ${act?`data-act="${act}"`:''}>${PLUS}${txt?`<em>${txt}</em>`:''}</span>`;
function wIns(){const x=X(),me=x.me,P=x.photos.ins,n=(PD().archiveProfiles||[]).length;
 const av=me.avatar?`<img src="${E(me.avatar)}" alt="">`:PLUS;
 let g='';for(let i=0;i<MAXP.ins;i++)g+=P[i]?`<span class="gp" data-act="ph:ins"><img src="${E(P[i])}" alt=""></span>`:(i===P.length?ph(i===0?'点此添加照片':'添加','pk:ins'):`<span class="ph mute"></span>`);
 return `<div class="xbs-w w42 ins" data-w="xb_ins"><div class="hd" data-act="ed:ins"><span class="av${me.avatar?'':' none'}">${av}</span>
 <div class="id"><div class="nm${me.name?'':' dim'}">${E(me.name||'你的名字')}</div><div class="bio${me.bio?'':' dim'}">${E(me.bio||'轻点编辑简介')}</div></div>
 <div class="ct"><span><b>${P.length}</b>帖子</span><span><b>${+me.fans||0}</b>粉丝</span><span><b>${n}</b>关注</span></div></div>
 <div class="gr">${g}</div></div>`}
function wPolar(){const P=X().photos.polar;
 if(!P.length)return `<div class="xbs-w w22 polar empty" data-w="xb_polar"><span class="pf g2"></span><span class="pf g1"></span><span class="pf f0" data-act="pk:polar"><span class="tp"></span>${ph('点此添加照片')}<i class="cap">${E(T('polar')||'polaroid')}</i></span></div>`;
 const k=P.length;return `<div class="xbs-w w22 polar" data-w="xb_polar">${P.map((u,i)=>`<span class="pf s${k-1-i}" ${i===k-1?'data-act="cyc"':''}>${i===k-1?'<span class="tp"></span>':''}<span class="im"><img src="${E(u)}" alt=""></span>${i===k-1&&T('polar')?`<i class="cap">${E(T('polar'))}</i>`:''}</span>`).join('')}
 <button type="button" class="mini" data-act="ph:polar" aria-label="管理照片">${PLUS}</button></div>`}
function wClock(){return `<div class="xbs-w w22 clock" data-w="xb_clock" data-act="ed:clock"><div class="wd" data-wd></div><div class="tm"><span data-h></span><span data-m></span></div><div class="dt"><i></i><span data-dt></span></div></div>`}
function wFilm(){const P=X().photos.film;let f='';
 for(let i=0;i<MAXP.film;i++)f+=P[i]?`<span class="fr" data-act="ph:film"><img src="${E(P[i])}" alt=""></span>`:`<span class="fr e" data-act="pk:film">${i===P.length?PLUS:''}</span>`;
 return `<div class="xbs-w w41 film${P.length?'':' empty'}" data-w="xb_film"><div class="strip"><span class="tp"></span><div class="frs">${f}</div>${P.length?'':'<em class="hint">点此添加照片</em>'}</div>${T('film')?`<i class="fcap">${E(T('film'))}</i>`:''}</div>`}
function wNote(){return `<div class="xbs-w w22 note" data-w="xb_note"><span class="tp"></span><small data-act="ed:note">${E(T('memo'))}</small><textarea data-note maxlength="400" placeholder="写点什么…" aria-label="便利贴">${E(X().note)}</textarea></div>`}
function wCal(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();let c='';
 for(let i=0;i<first;i++)c+='<i></i>';for(let d=1;d<=days;d++)c+=`<i${d===n.getDate()?' class="td"':''}>${d}</i>`;
 return `<div class="xbs-w w22 cal" data-w="xb_cal" data-open="todo"><div class="mh"><span class="se">${E(T('cal'))}</span><span>${y}</span></div><div class="hd">${['一','二','三','四','五','六','日'].map(x=>`<i>${x}</i>`).join('')}</div><div class="gd">${c}</div></div>`}
function wMusic(){const mu=X().music,has=mu.title||mu.artist;
 return `<div class="xbs-w w41 music${has?'':' empty'}" data-w="xb_music" data-act="ed:music"><span class="mu-cv"><span class="mu-vy"></span><span class="mu-ar">${mu.cover?`<img src="${E(mu.cover)}" alt="">`:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 17V6.5l9-2V15"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="15" r="2"/></svg>'}</span></span>
 <div class="mu-tx"><small>${E(T('music'))}</small><div class="mu-ti">${E(mu.title||'写下一首歌')}</div><div class="mu-at">${E(mu.artist||(has?'':'轻点填写歌名和歌手'))}</div><div class="mu-ln"><i></i></div></div></div>`}
function wCouple(){const c=curChar(),me=X().me,n=togetherDays();
 const a1=me.avatar?`<img src="${E(me.avatar)}" alt="">`:'<b>我</b>',a2=c?avOf(c):'<b>TA</b>';
 return `<div class="xbs-w w22 couple${n==null?' empty':''}" data-w="xb_couple" data-act="ed:couple"><div class="avs"><span class="av">${a1}</span><span class="amp">${E(T('amp'))}</span><span class="av">${a2}</span></div>
 ${n==null?`<div class="em">在一起的日子</div><div class="sub">轻点设定日期</div>`:`<div class="cnt"><small>${E(T('cpl'))}</small><b>${n}</b><span>天</span></div><div class="sub">${E(T('since'))} ${E(X().couple.date.replace(/-/g,'.'))}${c?' · '+E(c.name||''):''}</div>`}</div>`}
function wAnniv(){const a=annivInfo();
 if(!a)return `<div class="xbs-w w22 anniv empty" data-w="xb_anniv" data-act="ed:anniv"><small>countdown</small><div class="em">设一个日子</div><div class="sub">轻点填写</div></div>`;
 return `<div class="xbs-w w22 anniv" data-w="xb_anniv" data-act="ed:anniv"><small>${E(T('anniv'))} ${E(a.name)}</small><div class="big">${a.left===0?'<b class="td">今天</b>':`<b>${a.left}</b><span>天</span>`}</div><div class="sub">${a.m}月${a.d}日</div></div>`}
function wRole(){const r=roleInfo();
 if(!r)return `<div class="xbs-w w41 role empty" data-w="xb_role" data-open="archive"><span class="av"><b>?</b></span><div class="tx"><div class="nm">还没有角色</div><div class="bb">去档案里添加第一位</div></div></div>`;
 const {c,last}=r,txt=last?msgText(last):'',who=last&&last.role==='user'?'我：':'';
 return `<div class="xbs-w w41 role" data-w="xb_role" data-open="chat"><span class="av">${avOf(c)}</span><div class="tx${T('role')?' hh':''}">${T('role')?`<small class="rh">${E(T('role'))}</small>`:''}<div class="nm">${E(c.name||'未命名')}<span class="tg">${last&&last.t?E(ago(last.t)):''}</span></div><div class="bb">${last?E(who+(txt||'…')):'还没有聊过，轻点去聊天'}</div></div></div>`}
/* ---------- 第四至六页：ming 发来的五个样式小组件（原代码改成局部作用域，图片位换成自己选的照片，文字长按可改）
   原代码里的隐藏注释（零宽字符，原样保留）：<!--⁣​​​‌​​​⁠⁠‍‍‌‍​​⁠‍​​‌​​​‌​​​​⁠‍‍​​‌⁠​​‌‍​‌‍‍‍​‍‍⁠​‌​⁠⁤--> ---------- */
const IMX={ly:400,pcav:240,pc0:240,pc1:240,pc2:240,dgL:240,dgR:240,vc:480};
const IMG=k=>X().img[k]||'';
const FE='\uFE0E'; // 让 ♥ ▶ ◀ 按文字显示，不变成彩色表情
/* 图片位：有图 → 轻点打开这张小组件的编辑面板；没图 → 轻点直接选图 */
const imS=(k,cls,w,txt)=>IMG(k)?`<span class="${cls}" data-act="ed:${w}"><img src="${E(IMG(k))}" alt=""></span>`:`<span class="${cls} k-e" data-act="im:${k}">${PLUS}${txt?`<em>${txt}</em>`:''}</span>`;
function wLyric(){const L=['ly1','ly2','ly3','ly4'];
 return `<div class="xbs-w kh kM" data-w="xb_lyric"><div class="k-sz kM xbsl"><div class="k-cb k-lc"><div class="k-mh"><span class="k-st">${E(T('lyT'))}</span><span class="k-dh">-</span><span class="k-an">${E(T('lyA'))}</span></div>
 <div class="k-ir"><span class="k-is">♡</span><span class="k-bi"></span><span class="k-is">☆</span></div>${imS('ly','k-aw','lyric','添加封面')}</div>
 <div class="k-cb k-rc">${L.map(k=>`<div class="k-ll">${E(T(k))}</div>`).join('')}</div></div></div>`}
function wPcard(){const n=new Date();
 return `<div class="xbs-w kh kM" data-w="xb_pcard"><div class="k-sz kM xbsp"><div class="k-top"><span class="k-avb">${imS('pcav','k-avi','pcard')}<span class="k-eb">✎</span></span>
 <div class="k-tm"><div class="k-mt">${E(T('pcT'))}</div><div class="k-sbt">${E(T('pcS'))}</div></div></div>
 <div class="k-bot"><div class="k-cg"><span class="k-cap">${E(T('pcC1'))}</span><span class="k-cap">${E(T('pcC2'))}</span></div>
 <div class="k-pb"><div class="k-dr"><span>${p2(n.getMonth()+1)}-${p2(n.getDate())}</span><span class="k-fi"></span></div><div class="k-pg">${[0,1,2].map(i=>imS('pc'+i,'k-pi','pcard')).join('')}</div></div></div></div></div>`}
const STAR=[[50,145,'a'],[76,208,'b'],[146,195,'a'],[138,140,'c'],[188,114,'d'],[232,78,'a'],[280,48,'b']];
const SP={a:['0,-8 2.2,-2.6 7.6,-2.2 3.5,1.8 4.9,7.1 0,4 -4.9,7.1 -3.5,1.8 -7.6,-2.2 -2.2,-2.6','0,-3.6 1,-1.1 3.6,-1 1.7,0.8 2.3,3.4 0,1.9 -2.3,3.4 -1.7,0.8 -3.6,-1 -1,-1.1',1.2,2.5],
 b:['0,-9.5 2.6,-3.1 9,-2.7 4.2,2.1 5.8,8.5 0,4.8 -5.8,8.5 -4.2,2.1 -9,-2.7 -2.6,-3.1','0,-4.2 1.2,-1.3 4.2,-1.1 2,0.9 2.7,3.9 0,2.2 -2.7,3.9 -2,0.9 -4.2,-1.1 -1.2,-1.3',1.3,3],
 c:['0,-6.5 1.8,-2.1 6.2,-1.8 2.9,1.5 4,5.8 0,3.3 -4,5.8 -2.9,1.5 -6.2,-1.8 -1.8,-2.1','0,-3 0.8,-0.9 3,-0.8 1.4,0.7 1.9,2.8 0,1.6 -1.9,2.8 -1.4,0.7 -3,-0.8 -0.8,-0.9',1.1,2],
 d:['0,-7.5 2.1,-2.5 7.2,-2.1 3.3,1.7 4.6,6.7 0,3.8 -4.6,6.7 -3.3,1.7 -7.2,-2.1 -2.1,-2.5','0,-3.4 0.9,-1 3.4,-0.9 1.6,0.8 2.2,3.2 0,1.8 -2.2,3.2 -1.6,0.8 -3.4,-0.9 -0.9,-1',1.1,2.2]};
const SNAME=[[50,131,'mid'],[76,232,'front'],[150,218,'mid'],[138,127,'deep'],[188,101,'deep'],[232,64,'mid'],[280,34,'front']];
function wStar(){const c=Array.from(T('stW')),ch=i=>E(c[i]||'');
 let ln='';for(let i=0;i<6;i++){const a=STAR[i],b=STAR[i+1];ln+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="k-pl k-sp${i+1}"></line>`}
 const st=STAR.map(([x,y,t],i)=>{const s=SP[t];return `<g class="k-spt k-sp${i+1}" transform="translate(${x}, ${y})"><polygon points="${s[0]}" fill="none" stroke="#ffffff" stroke-width="${s[2]}" stroke-linejoin="round" style="filter:drop-shadow(0 0 ${s[3]}px #fff)"></polygon><polygon points="${s[1]}" fill="#ffffff"></polygon></g>`}).join('');
 const nm=SNAME.map(([x,y,t],i)=>`<text x="${x}" y="${y}" text-anchor="middle" class="k-snt k-t${t} k-nt${i+1}" fill="url(#xbsSilverGrad)">${E(T('st'+(i+1)))}</text>`).join('');
 return `<div class="xbs-w kh kL" data-w="xb_star"><div class="k-sz kL xbsk"><div class="k-gd"></div><svg class="k-sky" viewBox="0 0 360 330"><defs><linearGradient id="xbsSilverGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"></stop><stop offset="40%" stop-color="#f0f0f0"></stop><stop offset="75%" stop-color="#b0b0b0"></stop><stop offset="100%" stop-color="#555555"></stop></linearGradient></defs>
 <g transform="translate(-15, -15)">${ln}${st}${nm}</g></svg>
 <div class="k-rb"><div class="k-sc k-wo k-shr">${ch(0)}</div><div class="k-sc k-xu k-shr">${ch(1)}</div><div class="k-sc k-yao k-shb">${ch(2)}</div><div class="k-sc k-ke k-shb">${ch(4)}</div>
 <div class="k-qi k-fh">${ch(3)}</div><div class="k-sc k-xin k-fh">${ch(5)}</div>
 <div class="k-dl"><svg viewBox="0 0 90 12"><polygon points="4,6 0,6 1.8,5.2 4,0 6.2,5.2 8,6 4,6 6.2,6.8 4,12 1.8,6.8" fill="#ffffff" style="filter:drop-shadow(0 0 2px #fff)"></polygon><line x1="7" y1="4" x2="64" y2="4" stroke="#666666" stroke-width="0.8"></line><line x1="7" y1="8" x2="64" y2="8" stroke="#cccccc" stroke-width="1.1"></line><line x1="67" y1="9" x2="70" y2="3" stroke="#eeeeee" stroke-width="1.1"></line><line x1="71" y1="9" x2="74" y2="3" stroke="#cccccc" stroke-width="1.1"></line><line x1="75" y1="9" x2="78" y2="3" stroke="#777777" stroke-width="1.1"></line><circle cx="85" cy="6" r="1.3" fill="#ffffff"></circle></svg></div></div></div></div>`}
function wDuet(){
 return `<div class="xbs-w kh kL" data-w="xb_duet"><div class="k-sz kL xbsd"><div class="k-tb"><span class="k-tc">✕</span><span>2/2</span><span style="width:14px"></span></div>
 <div class="k-stg"><div class="k-lk"></div><div class="k-avs">
 <div class="k-aw k-al"><div class="k-bub k-bl">${E(T('dgL'))}</div>${imS('dgL','k-ai','duet')}</div>
 <div class="k-dots"><i></i><i></i></div>
 <div class="k-aw k-ar"><div class="k-bub k-br">${E(T('dgR'))}</div>${imS('dgR','k-ai','duet')}</div></div>
 <div class="k-im"><div>相距 <b>${E(T('dgKm'))} km</b></div><div style="opacity:.3">|</div><div>一起听了 <b>${E(T('dgMin'))} 分钟</b></div></div>
 <div class="k-pw"><div class="k-tt"><span>${E(T('dgT1'))}</span><span>${E(T('dgT2'))}</span></div><div class="k-tbg"><div class="k-tac"></div></div></div>
 <div class="k-ip"><span>▶${FE}</span></div>
 <div class="k-cp"><span class="k-cs">♥${FE}</span><span class="k-cs" style="font-size:12px">|◀${FE}</span><span class="k-cpz">❚❚</span><span class="k-cs" style="font-size:12px">▶${FE}|</span><span class="k-cs" style="font-size:16px">☰</span></div></div>
 <div class="k-bt"><div class="k-bn">DESIGN BY CENSY · TOGETHER</div><div class="k-spk">🔊</div></div></div></div>`}
function wVcode(){
 return `<div class="xbs-w kh kL" data-w="xb_vcode"><div class="k-sz kL xbsv"><div class="k-hb"><div class="k-hs">${E(T('vcS'))}</div><div class="k-ht">${E(T('vcT'))}</div><div class="k-hp">${E(T('vcTip'))}</div></div>
 <div class="k-iw">${imS('vc','k-mi','vcode','点此添加照片')}<div class="k-go">${'<i></i>'.repeat(12)}</div></div>
 <div class="k-fb"><div class="k-ai2"><span class="k-ir2">↻</span><span class="k-hph"></span><span class="k-inf">!</span></div><div class="k-sk">${E(T('vcBtn'))}</div></div></div></div>`}
/* 编辑面板：照片行 + 文字行 */
const GEN={
 xb_lyric:{t:'歌词播放器',im:[['ly','封面']],tx:['lyT','lyA','ly1','ly2','ly3','ly4'],g2:[],hn:'左边歌名、歌手和封面，右边四句歌词。'},
 xb_pcard:{t:'签名卡',im:[['pcav','头像'],['pc0','照片1'],['pc1','照片2'],['pc2','照片3']],tx:['pcT','pcS'],g2:['pcC1','pcC2'],hn:'右上角的日期跟着今天走。'},
 xb_star:{t:'七颗心',im:[],tx:['stW'],g2:['st1','st2','st3','st4','st5','st6','st7'],hn:'主句六个字依次落在：小字、小字、小字、大字、小字、嵌在大字里的字。星名从左下到右上。'},
 xb_duet:{t:'一起听',im:[['dgL','左头像'],['dgR','右头像']],tx:['dgL','dgR'],g2:['dgKm','dgMin','dgT1','dgT2'],hn:'动画会一轮一轮播：先只有左边，再连上右边。'},
 xb_vcode:{t:'验证卡',im:[['vc','照片']],tx:['vcS','vcT','vcTip','vcBtn'],g2:[],hn:'照片会转成黑白，盖上 4×3 白格。'}};
function imRow(k,lb,src){return `<div class="arow" data-ir="${k}"><span>${lb}</span><span class="th${k==='pcav'||k.startsWith('dg')?'':' sq'}" data-im="${k}">${src?`<img src="${E(src)}" alt="">`:PLUS}</span><button type="button" class="lk" data-im="${k}">${src?'更换':'选一张'}</button><button type="button" class="lk rm" data-rim="${k}"${src?'':' hidden'}>移除</button></div>`}
function edG(id){const g=GEN[id],I=X().img,tmp={};g.im.forEach(([k])=>tmp[k]=I[k]||'');
 const s=sheet(g.t,`<div class="hn">${g.hn}</div>`+g.im.map(([k,lb])=>imRow(k,lb,tmp[k])).join('')+txF(g.tx)+(g.g2.length?`<div class="g2">${txF(g.g2)}</div>`:''),
  s=>{const o={...I},u=txSave(s);for(const k in tmp){if(tmp[k])I[k]=tmp[k];else delete I[k]}persist(()=>{for(const k in I)delete I[k];Object.assign(I,o);u()})});
 s.classList.add('lg');
 const upd=k=>{const r=s.querySelector(`[data-ir="${k}"]`);r.querySelector('.th').innerHTML=tmp[k]?`<img src="${tmp[k]}" alt="">`:PLUS;r.querySelector('.lk[data-im]').textContent=tmp[k]?'更换':'选一张';r.querySelector('[data-rim]').hidden=!tmp[k]};
 s.querySelectorAll('[data-im]').forEach(b=>b.onclick=()=>{const k=b.dataset.im;pick(1,IMX[k]||400,o=>{tmp[k]=o[0];upd(k)})});
 s.querySelectorAll('[data-rim]').forEach(b=>b.onclick=()=>{tmp[b.dataset.rim]='';upd(b.dataset.rim)})}
function addImg(k){pick(1,IMX[k]||400,o=>{const I=X().img,old=I[k];I[k]=o[0];persist(()=>{if(old)I[k]=old;else delete I[k]});render()})}

const WF={xb_lyric:wLyric,xb_pcard:wPcard,xb_star:wStar,xb_duet:wDuet,xb_vcode:wVcode,xb_ins:wIns,xb_polar:wPolar,xb_clock:wClock,xb_film:wFilm,xb_note:wNote,xb_cal:wCal,xb_music:wMusic,xb_couple:wCouple,xb_anniv:wAnniv,xb_role:wRole};

/* ---------- 绘制 ---------- */
let root=null,main=null,pg=0,lastSig='';
function icon(id,name,num){const ci=(st().customIcons||{})[id];
 const inner=!id?`<b class="num">${num}</b>`:ci?`<img src="${E(ci)}" alt="">`:svg(id);
 return `<button type="button" class="xbs-app${id?'':' vac'}" ${id?`data-open="${id}"`:'aria-hidden="true" tabindex="-1"'} aria-label="${E(name)}"><span class="ic">${inner}</span><span class="lb">${E(name)}</span></button>`}
function cell(k){if(k[0]==='@'||k[0]==='#'){const a=APPN[k.slice(1)];return a?icon(a[0],a[1],a[2]):''}return on(k)&&WF[k]?WF[k]():''}
function render(){if(!root)return;const t=st();
 if(!main){main=document.createElement('div');main.className='xbs-main';root.prepend(main)}
 root.className='xbs'+(t.homeWallUrl?' wall':'');
 main.innerHTML=`<div class="xbs-trk" style="transform:translateX(${-pg*100}%)">${LAYOUT.map((L,i)=>`<section class="xbs-pg${L.some(k=>KW[k])?' kp':''}" data-pg="${i}">${L.map(cell).join('')}</section>`).join('')}</div>
 <div class="xbs-dots">${LAYOUT.map((_,i)=>`<button type="button" class="${i===pg?'on':''}" data-dot="${i}" aria-label="第${'一二三四五六'[i]}页"></button>`).join('')}</div>
 <nav class="xbs-dock">${DOCK.map(a=>icon(a[0],a[1])).join('')}</nav>`;
 main.querySelectorAll('.xbs-pg').forEach((p,i)=>p.inert=i!==pg);
 tick(true);lastSig=sig();fit()}
/* 网格：列宽 cw、图标 ic≈0.66×列距（与 iOS 60px 图标/84px 列距同比例）；行高取「2×2 小组件正好是正方形」的值，屏幕矮时压到 6 行放得下。
   小组件高 = (行数-1)×行距 + 图标边长：底边与第二行图标的底边齐平，上下两块小组件之间空出的正好是一行名字的位置。 */
let G={pitch:0,ic:50,w:0,h:0};
function fit(){if(!root)return;const p=root.querySelector('.xbs-pg:not(.kp)')||root.querySelector('.xbs-pg');if(!p)return;const cs=getComputedStyle(p);
 const w=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=p.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 if(!(w>0&&h>0))return;const gx=14,gy=14,cw=(w-3*gx)/4,ic=Math.round(Math.max(44,Math.min(64,(cw+gx)*.66))),rh=Math.max(ic+24,Math.min(2*cw+gx-ic-gy,(h-5*gy)/6));
 const S=root.style;S.setProperty('--r',rh.toFixed(1)+'px');S.setProperty('--gy',gy+'px');S.setProperty('--ic',ic+'px');S.setProperty('--u',Math.min(cw,rh).toFixed(1)+'px');
 G={pitch:rh+gy,ic,w,h};scaleK(w,h)}
/* 第四页起的样式小组件：原稿按固定尺寸排（中号 346×152、大号 346×316，即原来 4×2 / 4×4 格的大小），
   再整体等比缩小：大号约占屏宽 0.68 的高度（参照 iOS 主屏上大号小组件的比例），中号用同一个比例，宽度对齐。 */
const KD={M:[346,152],L:[346,316]},KG=24;
/* v7：宽度与网格同宽（和 ins 主页卡一样宽）；中号的高度与网格里 4×2 的小组件相同（内部按比例拉高一点，排版是弹性的），
   大号保持原稿比例；上下两块之间的空隙与网格里上下两块小组件之间的空隙相同（行距−图标边长）。 */
function scaleK(w,h){const P=[...root.querySelectorAll('.xbs-pg.kp')];if(!P.length)return;
 const pitch=G.pitch||(h/6),ic=G.ic||50,mH=pitch+ic;
 let k=w/KD.L[0];
 P.forEach(p=>{const z=[...p.querySelectorAll('.k-sz')];if(!z.length)return;const nL=z.filter(e=>e.classList.contains('kL')).length,nM=z.length-nL;
  if(nL)k=Math.min(k,(h-nM*mH-KG*(z.length-1)-4)/(nL*KD.L[1]))});
 k=Math.max(.5,k);
 P.forEach(p=>{const z=[...p.querySelectorAll('.k-sz')];let gap=KG;
  if(z.length>1){const vg=pitch-ic,tot=z.reduce((a,e)=>a+(e.classList.contains('kL')?KD.L[1]*k:mH),0);gap=tot+vg*(z.length-1)<=h-2?vg:KG}
  p.style.setProperty('--kg',gap.toFixed(1)+'px')});
 root.querySelectorAll('.k-sz').forEach(z=>{const L=z.classList.contains('kL'),d=KD[L?'L':'M'],o=z.parentElement,oh=L?d[1]*k:mH;
  o.style.width=(d[0]*k).toFixed(2)+'px';o.style.height=oh.toFixed(2)+'px';z.style.height=L?'':(oh/k).toFixed(2)+'px';z.style.transform=`scale(${k.toFixed(4)})`})}
function tick(force){if(!root)return;const n=new Date(),q=s=>root.querySelector(s);
 const h=q('[data-h]'),m=q('[data-m]');if(h&&(force||h.textContent!==p2(n.getHours())))h.textContent=p2(n.getHours());if(m&&(force||m.textContent!==p2(n.getMinutes())))m.textContent=p2(n.getMinutes());
 const w=q('[data-wd]');if(w){const s=T('wd');if(w.textContent!==s)w.textContent=s}
 const d=q('[data-dt]');if(d)d.textContent=`${n.getMonth()+1}月${n.getDate()}日 · 星期${WK[n.getDay()]}`}
function sig(){const pd=PD(),H=pd.chatHistory||[],l=H[H.length-1],t=st(),c=curChar();
 return [(pd.archiveProfiles||[]).length,pd.activeCharId,c&&(c.avatar||'').length,H.length,l&&l.t,(t.activeWidgets||[]).join(),JSON.stringify(t.customIcons||{}).length,!!t.homeWallUrl,new Date().getDate(),t.xbs.anniv&&t.xbs.anniv.date].join('|')}

/* ---------- 照片：选图并压缩到 400px 以内 ---------- */
function shrink(file,max){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*s)),h=Math.max(1,Math.round(im.naturalHeight*s));
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};
 im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
function pick(n,max,cb){let f=document.getElementById('xbsFile');if(!f){f=document.createElement('input');f.type='file';f.accept='image/*';f.id='xbsFile';f.style.display='none';document.body.appendChild(f)}
 f.multiple=n>1;f.value='';f.onchange=async()=>{const L=[...(f.files||[])].slice(0,n),out=[];for(const x of L){const d=await shrink(x,max);if(d)out.push(d)}if(out.length)cb(out)};f.click()}
function persist(undo){let ok=true;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(appData))}catch(e){ok=!(e&&/quota/i.test(e.name+e.message))}
 if(!ok){undo&&undo();save();try{showToast('本机空间不够，照片没存上')}catch(e){}}return ok}
function addPhotos(slot,done){const L=X().photos[slot],room=MAXP[slot]-L.length;if(room<=0){try{showToast(`最多 ${MAXP[slot]} 张`)}catch(e){}return}
 pick(room,400,out=>{const n0=L.length;L.push(...out);persist(()=>L.splice(n0));render();done&&done()})}

/* ---------- 编辑面板 ---------- */
function sheet(title,body,onSave,extra){const s=document.createElement('div');s.className='xbs-sheet';
 s.innerHTML=`<div class="sc"></div><div class="pn" role="dialog" aria-label="${E(title)}"><b>${E(title)}</b>${body}<div class="bt">${extra||''}<button type="button" data-c class="gh">${onSave?'取消':'完成'}</button>${onSave?'<button type="button" data-s class="ok">保存</button>':''}</div></div>`;
 root.appendChild(s);requestAnimationFrame(()=>s.classList.add('on'));
 const close=()=>{s.classList.remove('on');setTimeout(()=>s.remove(),220)};s.close=close;
 s.querySelector('.sc').onclick=close;s.querySelector('[data-c]').onclick=close;
 if(onSave)s.querySelector('[data-s]').onclick=()=>{if(onSave(s)!==false){close();render()}};return s}
const fld=(lb,attr,val,ph,type)=>`<label><span>${lb}</span><input ${attr} ${type?`type="${type}"`:''} placeholder="${E(ph||'')}" value="${E(val||'')}"></label>`;
const v=(s,a)=>s.querySelector(`[${a}]`).value.trim();
/* 固定文字输入行：占位显示默认值，留空＝恢复默认 */
const txF=keys=>keys.map(k=>{const [lb,,mx]=TXD[k],d=dflt(k);return fld(lb,`data-tx="${k}" maxlength="${mx}"`,X().tx[k],d||'留空不显示')}).join('');
function txSave(s){const x=X().tx,o={...x};s.querySelectorAll('[data-tx]').forEach(i=>{const t=i.value.trim();if(t)x[i.dataset.tx]=t;else delete x[i.dataset.tx]});return ()=>{for(const k in x)delete x[k];Object.assign(x,o)}}
function edText(t,keys,hn,extra){const s=sheet(t,(hn?`<div class="hn">${hn}</div>`:'')+txF(keys)+(extra||''),s=>{const u=txSave(s);persist(u)});return s}
function edCal(){const x=X().tx;let cs=x.calSt||'en';const m=new Date().getMonth();
 const s=edText('小月历',['cal'],'轻点月历打开待办；长按来这里改标题。',`<div class="seg" role="group" aria-label="标题样式">${[['en',MOE[m]],['short',MOS[m]],['zh',MOZ[m]]].map(([k,l])=>`<button type="button" data-cs="${k}" class="${k===cs?'on':''}">${l}</button>`).join('')}</div>`);
 s.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{cs=b.dataset.cs;s.querySelectorAll('[data-cs]').forEach(z=>z.classList.toggle('on',z===b));
  const i=s.querySelector('[data-tx="cal"]');i.placeholder=({en:MOE,short:MOS,zh:MOZ})[cs][m]});
 const ok=s.querySelector('[data-s]'),f=ok.onclick;ok.onclick=()=>{const o=x.calSt;if(cs==='en')delete x.calSt;else x.calSt=cs;if(!persist(()=>{if(o)x.calSt=o;else delete x.calSt}))return;f()}}
const EDW={xb_ins:()=>edIns(),xb_polar:()=>photoSheet('polar'),xb_clock:()=>edText('大时钟',['wd'],'第一行默认显示星期，可以换成一句自己的话。'),xb_film:()=>photoSheet('film'),
 xb_note:()=>edText('便利贴',['memo']),xb_cal:edCal,xb_music:()=>edMusic(),xb_couple:()=>edCouple(),xb_anniv:()=>edAnniv(),
 xb_role:()=>edText('角色近况',['role'],'轻点卡片去聊天；标题留空就不显示。')};
NEW3.forEach(id=>EDW[id]=()=>edG(id));
function avRow(lb,src,attr){return `<div class="arow"><span>${lb}</span><span class="th" ${attr}>${src?`<img src="${E(src)}" alt="">`:PLUS}</span><button type="button" class="lk" ${attr}>${src?'更换':'选一张'}</button></div>`}
function bindAv(s,attr,get,set){s.querySelectorAll(`[${attr}]`).forEach(b=>b.onclick=()=>pick(1,240,o=>{set(o[0]);const th=s.querySelector(`.th[${attr}]`);th.innerHTML=`<img src="${o[0]}" alt="">`;s.querySelector(`.lk[${attr}]`).textContent='更换'}))}
function edIns(){const me=X().me;let av=me.avatar;
 const s=sheet('ins 主页',avRow('头像',av,'data-av')+fld('名字','data-n maxlength="16"',me.name,'你的名字')+fld('简介','data-b maxlength="40"',me.bio,'一句话介绍自己')+fld('粉丝','data-f inputmode="numeric" maxlength="7"',me.fans?String(me.fans):'','0'),
  s=>{const o={...me};me.avatar=av;me.name=v(s,'data-n');me.bio=v(s,'data-b');me.fans=Math.max(0,parseInt(v(s,'data-f'),10)||0);persist(()=>Object.assign(me,o))},
  `<button type="button" class="gh lft" data-ph>管理照片</button>`);
 bindAv(s,'data-av',()=>av,x=>av=x);s.querySelector('[data-ph]').onclick=()=>{s.close();setTimeout(()=>photoSheet('ins'),230)}}
function edMusic(){const mu=X().music;let cv=mu.cover;
 const s=sheet('最近在听',avRow('封面',cv,'data-cv')+fld('歌名','data-t maxlength="30"',mu.title,'歌名')+fld('歌手','data-a maxlength="30"',mu.artist,'歌手')+txF(['music']),
  s=>{const o={...mu},u=txSave(s);mu.cover=cv;mu.title=v(s,'data-t');mu.artist=v(s,'data-a');persist(()=>{Object.assign(mu,o);u()})},
  (mu.title||mu.cover)?'<button type="button" class="gh lft" data-x>清除</button>':'');
 bindAv(s,'data-cv',()=>cv,x=>cv=x);const x=s.querySelector('[data-x]');if(x)x.onclick=()=>{Object.assign(mu,{title:'',artist:'',cover:''});save();s.close();render()}}
function edCouple(){const cp=X().couple,me=X().me;let av=me.avatar;
 const s=sheet('头像卡',avRow('我的头像',av,'data-av')+fld('开始','data-d',cp.date,'','date')+txF(['cpl','amp','since'])+'<div class="hn">另一位是当前聊天的角色，头像跟着档案走。</div>',
  s=>{const d=v(s,'data-d');if(!d){s.querySelector('[data-d]').focus();return false}const o=[cp.date,me.avatar],u=txSave(s);cp.date=d;me.avatar=av;persist(()=>{cp.date=o[0];me.avatar=o[1];u()})},
  cp.date?'<button type="button" class="gh lft" data-x>清除</button>':'');
 bindAv(s,'data-av',()=>av,x=>av=x);const x=s.querySelector('[data-x]');if(x)x.onclick=()=>{cp.date='';save();s.close();render()}}
function edAnniv(){const cur=X().anniv||{};
 const s=sheet('倒数日',fld('名字','data-n maxlength="16"',cur.name,'比如 生日')+fld('日期','data-d',cur.date,'','date')+txF(['anniv']),
  s=>{const d=v(s,'data-d');if(!d){s.querySelector('[data-d]').focus();return false}txSave(s);X().anniv={name:v(s,'data-n')||'倒数日',date:d};save()},
  cur.date?'<button type="button" class="gh lft" data-x>清除</button>':'');
 const x=s.querySelector('[data-x]');if(x)x.onclick=()=>{X().anniv=null;save();s.close();render()}}
function photoSheet(slot){const L=X().photos[slot],nm={ins:'主页照片',polar:'拍立得',film:'胶片条'}[slot];
 const body=()=>`<div class="hn">最多 ${MAXP[slot]} 张，只存在这台设备上。</div><div class="pg">${L.map((u,i)=>`<span class="pt"><img src="${E(u)}" alt=""><button type="button" data-rm="${i}" aria-label="移除">×</button></span>`).join('')}${L.length<MAXP[slot]?`<button type="button" class="pt add" data-add>${PLUS}</button>`:''}</div>`;
 const s=sheet(nm,`<div class="pbx">${body()}</div>`+(slot==='ins'?'':txF([slot])));
 const ci=s.querySelector('[data-tx]');if(ci){let tm=0;const put=()=>{const t=ci.value.trim(),x=X().tx;if(t)x[slot]=t;else delete x[slot];save()};
  ci.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(put,300)});s.querySelector('[data-c]').addEventListener('click',()=>{clearTimeout(tm);put();render()});
  s.querySelector('.sc').addEventListener('click',()=>{clearTimeout(tm);put();render()})}
 const draw=()=>{s.querySelector('.pbx').innerHTML=body();s.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{L.splice(+b.dataset.rm,1);save();render();draw()});
  const a=s.querySelector('[data-add]');if(a)a.onclick=()=>addPhotos(slot,draw)};draw()}

/* ---------- 交互 ---------- */
let sx=null,sy=0,moved=false,lpt=0,lpd=false;
/* 长按任一小组件 → 打开它的编辑面板（与轻点 ins/在听/头像卡/倒数日 是同一张面板） */
let lpGo=null,lp0=0;
function lpStart(t){clearTimeout(lpt);lpGo=null;lpd=false;const w=t&&t.closest&&t.closest('.xbs-w');if(!w||t.closest('textarea,.mini,.xbs-sheet'))return;
 lp0=performance.now();lpGo=()=>{lpGo=null;if(moved||root.querySelector('.xbs-sheet'))return;const f=EDW[w.dataset.w];if(!f)return;lpd=true;sx=null;try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}f()};
 lpt=setTimeout(()=>lpGo&&lpGo(),520)}
/* 手松开时计时器还没轮到（页面一时卡住），但确实按够了 520ms，也算长按 */
function lpEnd(){clearTimeout(lpt);const g=lpGo;lpGo=null;if(g&&!moved&&performance.now()-lp0>=520){g();return true}return false}
function setPg(k){pg=Math.max(0,Math.min(LAYOUT.length-1,k));const tr=root&&root.querySelector('.xbs-trk');if(tr)tr.style.transform=`translateX(${-pg*100}%)`;
 root&&root.querySelectorAll('[data-dot]').forEach((d,i)=>d.classList.toggle('on',i===pg));
 root&&root.querySelectorAll('.xbs-pg').forEach((p,i)=>p.inert=i!==pg)}
function act(a){const [k,arg]=a.split(':');
 if(k==='pk')return addPhotos(arg);if(k==='im')return addImg(arg);if(k==='ph')return photoSheet(arg);
 if(k==='cyc'){const L=X().photos.polar;if(L.length>1){L.unshift(L.pop());save();const w=root.querySelector('.xbs-w.polar');if(w){w.classList.add('flip');setTimeout(render,180)}else render()}return}
 if(k==='ed')return (EDW['xb_'+arg]||(()=>{}))()}
function onClick(e){if(lpd){lpd=false;e.stopPropagation();return}if(moved||e.target.closest('.xbs-sheet,textarea'))return;
 const d=e.target.closest('[data-dot]');if(d)return setPg(+d.dataset.dot);
 const a=e.target.closest('[data-act]');if(a){e.stopPropagation();return act(a.dataset.act)}
 const o=e.target.closest('[data-open]');if(o){o.classList.add('tap');setTimeout(()=>o.classList.remove('tap'),260);openApp(o.dataset.open)}}
function gestures(){
 root.addEventListener('click',onClick);
 let tm=0;root.addEventListener('input',e=>{const ta=e.target.closest('[data-note]');if(!ta)return;clearTimeout(tm);tm=setTimeout(()=>{X().note=ta.value;save()},400)});
 root.addEventListener('focusout',e=>{const ta=e.target.closest&&e.target.closest('[data-note]');if(ta){X().note=ta.value;save()}});
 const down=(x,y,t)=>{sx=x;sy=y;moved=false;lpStart(t)},move=(x,y)=>{if(sx!==null&&Math.hypot(x-sx,y-sy)>10){moved=true;clearTimeout(lpt);lpGo=null}},
 up=(x,y)=>{if(lpEnd())return;if(sx===null)return;const dx=x-sx,dy=y-sy;sx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)setPg(pg+(dx<0?1:-1));setTimeout(()=>moved=false,30)};
 root.addEventListener('touchstart',e=>{if(e.target.closest('.xbs-sheet'))return;const t=e.touches[0];if(e.target.closest('textarea')){sx=null;return}down(t.clientX,t.clientY,e.target)},{passive:true});
 root.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY)},{passive:true});
 root.addEventListener('touchend',e=>{const t=e.changedTouches[0];up(t.clientX,t.clientY)});
 root.addEventListener('mousedown',e=>{if(e.target.closest('textarea,.xbs-sheet'))return;if(e.button)return;down(e.clientX,e.clientY,e.target)});
 root.addEventListener('contextmenu',e=>{if(e.target.closest('.xbs-w')&&!e.target.closest('textarea'))e.preventDefault()});
 root.addEventListener('mousemove',e=>{if(e.buttons)move(e.clientX,e.clientY)}); // 没按着键的移动（含 WebKit 排版后补发的）不算拖动
 root.addEventListener('mouseup',e=>up(e.clientX,e.clientY))}

/* ---------- 开关与可见性 ---------- */
const COVER='#moduleApp.open,.app-sheet.open,#ccsShell.on,.ios-settings-app.open,.beautify-app.open,.xbk.on,.xoff.on,.xst.on,#lockScreen.locked';
window.xbsVisible=()=>!!(root&&VP().classList.contains('xbs-on')&&!document.hidden&&!document.querySelector(COVER));
function mode(){return localStorage.getItem('scDeskV2')==='off'}
function sync(){const vp=VP();if(!vp)return;const b=mode();vp.classList.toggle('xbs-on',b);
 if(b){if(!root){root=document.createElement('div');root.id='xbsHome';vp.appendChild(root);gestures()}pg=0;render()}
 else if(root){root.innerHTML='';main=null}}
window.xbsSync=sync;
window.xbsRender=()=>{if(root&&mode())render()};
let iv=0;function loop(){clearInterval(iv);iv=setInterval(()=>{if(!window.xbsVisible())return;tick();
 const s=sig();if(s!==lastSig){const ae=document.activeElement;if(!(ae&&ae.matches&&ae.matches('[data-note]'))&&!root.querySelector('.xbs-sheet'))render()}},2000)}
window.addEventListener('resize',()=>root&&fit());
window.addEventListener('sc-convo-change',()=>{if(root&&mode())lastSig=''});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&root)tick(true)});
const boot=()=>{try{sync();loop()}catch(e){console.warn('[xbs]',e)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));else setTimeout(boot,0);
})();
