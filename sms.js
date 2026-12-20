/* ===== 郁闭层 · 短信 v1 =====
   iOS「信息」里的短信/彩信：灰色气泡、按号码或联系人分组、未读点、搜索。黑白灰，无绿色。
   数据：appData.partitionsData.smsData = {set, threads[], pending[], blk{}, scan{}, aiAt{}, nextSpam, shopN}
   短信来源：
   a) 在聊天里被拉黑的角色仍可用手机号发短信（有 API 时按人设生成，用户可回复，AI 知道自己被拉黑了只能发短信）
   b) 角色送礼物 / 说给你点了外卖、买了东西，或商城下单 → 稍后来一条快递 / 外卖短信
   c) 偶尔的骚扰短信（广告、验证码、运营商、贷款、取件码）
   d) 跟随角色正常回复一起生成：chat-convo 的提示词里允许一行 [短信:发送方:内容]，解析后进这里，不额外调用 API
   入口：openModuleApp('sms')；window.scSms.open(key?) */
(function(){
'use strict';
if(window.scSms&&window.scSms.__v)return;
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
const MIN=6e4,HR=36e5;
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const isNight=()=>!!(pv&&pv.classList.contains('night-mode'));
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const toast=t=>{try{showToast(t)}catch(e){}};
const digits=n=>Array.from({length:n},()=>ri(0,9)).join('');
const hhmm=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
const WK='日一二三四五六';
function dayLbl(t){const d=new Date(t),n=new Date();const a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate());const k=Math.round((a-b)/864e5);
  if(k===0)return hhmm(d);if(k===1)return '昨天';if(k>1&&k<7)return '星期'+WK[d.getDay()];return `${d.getFullYear()%100}/${d.getMonth()+1}/${d.getDate()}`}
function tsLbl(t){const d=new Date(t),n=new Date();const a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate());const k=Math.round((a-b)/864e5);
  const day=k===0?'今天':k===1?'昨天':k>1&&k<7?'星期'+WK[d.getDay()]:`${d.getMonth()+1}月${d.getDate()}日`;return `<b>${day}</b> ${hhmm(d)}`}

/* ---------- 角色 ---------- */
const chars=()=>(PD().archiveProfiles||[]).filter(Boolean);
const charOf=id=>chars().find(c=>c.id===id);
const sc=()=>window.scConvo&&window.scConvo.__v?window.scConvo:null;
function nameOf(id){const s=sc();if(s&&s.displayName){try{const n=s.displayName(id);if(n)return n}catch(e){}}const c=charOf(id);return c?String(c.name||'对方').split('·')[0].trim():'对方'}
function isBlocked(id){try{const s=window.scShell&&window.scShell.data&&window.scShell.data();if(s&&Array.isArray(s.blocked))return s.blocked.includes(id)}catch(e){}const cv=(PD().chatConvo||{})[id];return !!(cv&&cv.blocked)}
const PFX=['138','139','135','136','137','150','151','152','158','159','182','183','187','188','130','131','132','155','156','185','186','133','153','180','181','189','177','199','176','173'];
function fmtNum(s){s=String(s||'').replace(/\s+/g,'');if(/^1\d{10}$/.test(s))return `${s.slice(0,3)} ${s.slice(3,7)} ${s.slice(7)}`;return s}
function charNum(id){const c=charOf(id)||{};const own=c.phone||c.tel||c.mobile;if(own&&String(own).replace(/\D/g,'').length>=5)return fmtNum(String(own));const h=hsh('sms:'+id);return fmtNum(PFX[h%PFX.length]+String(h*7919%100000000).padStart(8,'0'))}
const randMobile=()=>fmtNum(pick(['170','171','162','165','167','192'].concat(PFX))+digits(8));
function apiOK(){const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)}

/* ---------- 数据 ---------- */
const DEFSET={on:true,blocked:true,courier:true,spam:true,follow:true,banner:true};
function D(){const pd=PD();let d=pd.smsData;if(!d||typeof d!=='object')d=pd.smsData={v:1};
  d.set=Object.assign({},DEFSET,d.set||{});if(!Array.isArray(d.threads))d.threads=[];if(!Array.isArray(d.pending))d.pending=[];
  ['blk','scan','aiAt','cAt'].forEach(k=>{if(!d[k]||typeof d[k]!=='object')d[k]={}});
  if(!d.born){d.born=Date.now();d.nextSpam=Date.now()+rnd(20,50)*MIN;
    const t=Date.now()-rnd(3,9)*HR;const th=thread({key:'n:10086',kind:'svc',name:'10086',num:'10086'});
    th.msgs.push({id:uid(),t,role:'in',text:`【中国移动】尊敬的客户，截至${new Date(t).getMonth()+1}月${new Date(t).getDate()}日，您本月套餐内通用流量剩余 ${(rnd(3,28)).toFixed(1)}GB，语音剩余 ${ri(80,400)} 分钟。回复“CXLL”查询详情，回复“TD”退订提醒。`});th.unread=0}
  if(d.shopN==null){const s=pd.axsShop;d.shopN=s&&Array.isArray(s.orders)?s.orders.length:0}
  return d}
function thread(o){const d=PD().smsData;let th=d.threads.find(x=>x.key===o.key);
  if(!th){th={key:o.key,kind:o.kind||'svc',name:o.name||o.num||'未知号码',num:o.num||'',charId:o.charId||null,msgs:[],unread:0};d.threads.push(th)}
  else{if(o.name&&o.kind!=='char')th.name=o.name;if(o.num&&!th.num)th.num=o.num}
  return th}
const lastT=th=>{const m=th.msgs[th.msgs.length-1];return m?m.t:0};
function unreadAll(){try{const d=D();if(!d.set.on)return 0;return d.threads.reduce((a,t)=>a+(t.unread||0),0)}catch(e){return 0}}
function charThread(id){return thread({key:'c:'+id,kind:'char',name:nameOf(id),num:charNum(id),charId:id})}
function threadName(th){return th.kind==='char'&&th.charId?nameOf(th.charId):th.name}

/* 收到一条 */
function deliver(o){const d=D();if(!d.set.on)return null;
  const th=o.kind==='char'?charThread(o.charId):thread(o);
  const m={id:uid(),t:o.t||Date.now(),role:'in',text:String(o.text||'').slice(0,600)};th.msgs.push(m);
  if(th.msgs.length>300)th.msgs.splice(0,th.msgs.length-300);
  const viewing=appEl.classList.contains('open')&&cur()==='sms'&&UI.v==='thread'&&UI.key===th.key&&!document.hidden;
  if(!viewing)th.unread=(th.unread||0)+1;
  save();badge();
  if(appEl.classList.contains('open')&&cur()==='sms')rr(viewing);
  if(!viewing&&d.set.banner)banner(th,m);
  return m}

/* ---------- 模板：快递 / 外卖 / 骚扰 ---------- */
const SURN='王李张刘陈杨赵黄周吴徐孙马朱胡郭何林罗高';
const rider=()=>pick(SURN)+pick(['师傅','师傅','先生'])
const fut=m=>hhmm(new Date(Date.now()+m*MIN));
const TAKEOUT=[{name:'美团外卖',num:'1069 0751 0000'},{name:'饿了么',num:'1069 0700 6900'}];
const PARCEL=[{name:'顺丰速运',num:'95338'},{name:'京东物流',num:'950616'},{name:'中通快递',num:'95311'}];
function courierText(kind,o){o=o||{};
  if(kind==='takeout'){const b=o.brand||pick(TAKEOUT);const stage=o.stage||'done';
    if(stage==='pick')return [b,`【${b.name}】骑手${rider()}已取餐，正在火速赶往您的地址，预计 ${fut(ri(18,32))} 送达，骑手电话 ${randMobile()}。`];
    return [b,pick([`【${b.name}】您的订单已送达，骑手${rider()}已将餐品放在门口，请及时取餐。祝您用餐愉快！`,`【${b.name}】叮咚～您的外卖已送达${o.from?'（由 '+o.from+' 为您下单）':''}，请尽快取餐，凉了就不好吃啦。`])]}
  const b=o.brand||pick(PARCEL);const no=(b.name==='顺丰速运'?'SF':b.name==='京东物流'?'JD':'78')+digits(12);const item=o.item?`（${o.item}）`:'';
  if(o.stage==='sign')return [b,`【${b.name}】您的快件 ${no}${item} 已签收，签收人：本人。感谢使用${b.name}，期待再次为您服务。`];
  return [b,pick([`【${b.name}】${o.from?o.from+'寄给您的':'您的'}快件${item}正在派送中，派件员${rider()}（${randMobile()}）预计今天 ${fut(ri(30,90))} 前送达，请保持电话畅通。`,`【${b.name}】您有一个${o.from?'来自 '+o.from+' 的':''}快件${item}已由派件员${rider()}送达，单号 ${no}，如有疑问请致电 ${b.num}。`])]}
const SPAM=[
 ()=>({kind:'svc',name:'10086',num:'10086',text:`【中国移动】尊敬的客户，您当前话费余额 ${(rnd(3,26)).toFixed(2)} 元，为避免影响使用，请及时充值。回复“CZ”办理充值。`}),
 ()=>({kind:'svc',name:'10010',num:'10010',text:`【中国联通】您本月已使用流量 ${(rnd(10,60)).toFixed(1)}GB，套餐内剩余 ${(rnd(1,12)).toFixed(1)}GB，夜间流量包限时 5 折，回复“YJ”订购。`}),
 ()=>{const a=pick(['小红书','闲鱼','网易云音乐','美团','哔哩哔哩','12306','高德地图']);return {kind:'svc',name:'1069 5'+digits(7).replace(/(\d{3})(\d{4})/,'$1 $2'),num:'',text:`【${a}】验证码 ${digits(6)}，用于${pick(['登录','身份验证','绑定手机号'])}，5 分钟内有效。如非本人操作，请忽略本短信。`}},
 ()=>({kind:'svc',name:'菜鸟驿站',num:'1069 1186 8888',text:`【菜鸟驿站】您的包裹已到${pick(['小区东门','楼下便利店','学校南门','公司附近'])}菜鸟驿站，凭取件码 ${ri(1,9)}-${ri(1,6)}-${digits(4)} 取件，营业时间 09:00-21:30。`}),
 ()=>({kind:'spam',name:'1069 8'+digits(7).replace(/(\d{3})(\d{4})/,'$1 $2'),num:'',text:`【${pick(['鑫易借','闪电花','安心贷'])}】尊敬的用户，您有一笔 ${ri(3,20)} 万元额度待领取，最快 3 分钟到账，日息低至 0.02%，戳 t.cn/${Math.random().toString(36).slice(2,8)} 立即申请，拒收请回复R`}),
 ()=>({kind:'spam',name:'1069 6'+digits(7).replace(/(\d{3})(\d{4})/,'$1 $2'),num:'',text:`【${pick(['某宝精选','品牌特卖','年货节'])}】年终狂欢！全场低至 3 折，会员再享满 300 减 50，今晚 24 点截止，点击 m.tb.cn/${Math.random().toString(36).slice(2,7)} 抢购，退订回T`}),
 ()=>({kind:'spam',name:randMobile(),num:'',text:pick(['您好，我是房产顾问小陈，附近新出一套南北通透急售房源，业主诚心卖，您方便的话我发您看看？','在吗？上次说的那个事你考虑得怎么样了','恭喜您的手机号被抽中为平台幸运用户，可领取价值 2999 元的大礼包，回复 1 领取。','【ETC 服务】您的 ETC 卡已失效，请尽快点击 etc-renz.cc 进行认证，逾期将停止使用。','你好，周末有空吗？兼职刷单日结 200-500，加微信详聊。'])}),
];

/* ---------- 定时：待发、骚扰、拉黑 ---------- */
function queue(o,delay){const d=D();d.pending.push(Object.assign({due:Date.now()+delay},o));if(d.pending.length>30)d.pending.splice(0,d.pending.length-30);save()}
let ticking=false;
async function tick(){if(ticking)return;ticking=true;try{const d=D();const now=Date.now();
  if(!d.set.on){d.pending=d.pending.filter(p=>p.due>now-HR);ticking=false;return}
  /* 待发 */
  const due=d.pending.filter(p=>p.due<=now);if(due.length){d.pending=d.pending.filter(p=>p.due>now);
    due.slice(-3).forEach(p=>{if(p.cat==='courier'&&!d.set.courier)return;if(p.cat==='spam'&&!d.set.spam)return;deliver(p)});save()}
  /* 骚扰 */
  if(!d.nextSpam)d.nextSpam=now+rnd(5,14)*HR;
  if(now>=d.nextSpam){d.nextSpam=now+rnd(5,14)*HR;save();if(d.set.spam){const s=pick(SPAM)();deliver(Object.assign({key:'n:'+(s.num||s.name).replace(/\s+/g,'')},s))}}
  /* 商城下单 */
  const shop=PD().axsShop;if(shop&&Array.isArray(shop.orders)){const n=shop.orders.length;if(n>d.shopN){const fresh=shop.orders.slice(0,n-d.shopN);d.shopN=n;save();
    fresh.slice(0,2).forEach(o=>{const item=(o.items||[]).map(x=>x.name).join('、').slice(0,24);const to=String(o.to||'').split('·')[0].trim();
      queue({cat:'courier',kind:'svc',key:'n:xcxp',name:'星尘小铺',num:'1069 2026 0029',text:`【星尘小铺】您赠送给${to||'TA'}的「${item||'礼物'}」已打包完成，交由顺丰速运发出，运单号 SF${digits(12)}，可在订单页查看物流。`},rnd(1.5,4)*MIN)})}else if(n<d.shopN){d.shopN=n;save()}}
  /* 拉黑后短信 */
  await blockTick(d,now)}
  catch(e){console.warn('[sms] tick',e)}ticking=false}
function syncBlocked(){const d=D();const now=Date.now();let ch=false;
  chars().forEach(c=>{const b=isBlocked(c.id);if(b&&!d.blk[c.id]){d.blk[c.id]={since:now,next:now+rnd(3,9)*MIN,streak:0};ch=true}else if(!b&&d.blk[c.id]){delete d.blk[c.id];ch=true}});
  Object.keys(d.blk).forEach(id=>{if(!charOf(id)){delete d.blk[id];ch=true}});if(ch)save()}
async function blockTick(d,now){syncBlocked();if(!d.set.blocked)return;
  for(const id of Object.keys(d.blk)){const b=d.blk[id];if(!b||now<b.next||b.streak>=3)continue;if(busy[id])continue;
    b.streak=(b.streak||0)+1;b.next=now+rnd(2.5,6)*HR*b.streak;save();
    await charSpeak(id,'open');break}}

/* ---------- 角色短信（AI / 本地） ---------- */
const busy={};
const OPEN_POOL=['微信被你拉黑了……那我只能发短信了。','我知道你还在生气。看到了就回我一句，好吗？','你可以不理我，但别不吃饭。','号码我不会换。你想找我的时候，它一直都在。','睡了吗？不打扰你，就想说一声晚安。','是我。这个号你应该还存着吧。'];
const REPLY_POOL=['你终于回我了。','嗯，我在。','……好，我听你的。','那你把我从黑名单里放出来，好不好？','收到。我一直在等你这句话。'];
function smsTurns(th,limit){const out=[];th.msgs.slice(-(limit||16)).forEach(m=>{const role=m.role==='out'?'user':'assistant';const c='[短信] '+m.text;const l=out[out.length-1];if(l&&l.role===role)l.content+='\n'+c;else out.push({role,content:c})});return out}
async function aiChar(id,mode,th){const s=sc();if(!apiOK())return '';
  let sys='';try{sys=s&&s._sys?s._sys(id,'sms'):''}catch(e){sys=''}
  const c=charOf(id)||{};if(!sys)sys=`你是${c.name||'对方'}。性格设定：${c.persona||''}。`;
  const bl=isBlocked(id);
  sys+=`\n\n【现在的情况】${bl?'用户（'+myName()+'）在聊天软件里把你拉黑了，你在那边发的消息 TA 收不到。你只能用手机短信（你的号码 '+charNum(id)+'）联系 TA。':'你现在用手机短信（号码 '+charNum(id)+'）和用户（'+myName()+'）联系，不是在聊天软件里。'}
短信是纯文字：不要使用任何 [图片]、[语音]、[转账]、[礼物]、[表情包]、[心声]、[短信] 之类的方括号格式，不要旁白和动作描写，不要加名字前缀。按你的性格和你们最近的情况来写，1 到 2 条，每条单独一行，像真人发短信那样简短。`;
  if(mode==='open')sys+=(th.msgs.some(m=>m.role==='in')?`\n现在 TA 还没有回复你，你决定再发一条短信（你之前的短信 TA 都没回）。不要重复之前说过的话。`:`\n这是你第一次给 TA 发短信。`);
  let ctx=[];try{ctx=s&&s._ctx?s._ctx(id,16):[]}catch(e){ctx=[]}
  const msgs=[{role:'system',content:sys},...ctx];
  const turns=smsTurns(th,16);if(turns.length){msgs.push({role:'user',content:'（以上是你们在聊天软件里的记录。下面是之后的短信往来）'});turns.forEach(t=>{const l=msgs[msgs.length-1];if(l.role===t.role)l.content+='\n'+t.content;else msgs.push(t)})}
  if(msgs[msgs.length-1].role!=='user')msgs.push({role:'user',content:mode==='open'?'（TA 没有回复，你现在给 TA 发短信）':'（请回复 TA 的短信）'});
  let txt='';try{txt=s&&s._call?await s._call(msgs,{}):await callAI(msgs)}catch(e){txt=''}
  return txt}
async function callAI(messages){const a=appData.chatApi||{};if(!a.apiKey||!a.baseUrl)return '';
  try{const res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:a.temperature??0.8})});
    if(!res.ok)return '';const d=await res.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}catch(e){return ''}}
function myName(){try{const s=window.scShell&&window.scShell.data&&window.scShell.data();if(s&&s.profile&&s.profile.name)return s.profile.name}catch(e){}return (appData.account||{}).name||'你'}
function cleanLines(txt){return String(txt||'').replace(/\r/g,'').split('\n').map(l=>l.trim().replace(/^["“「]|["”」]$/g,'').replace(/^\[短信\]\s*/,'').replace(/[\[【]\s*(心声|图片|照片|语音|表情包?|礼物|转账|位置)\s*[:：][^\]】]*[\]】]/g,'').replace(/^[^\s:：]{1,8}[:：]\s*/,m=>m.length<7?'':m).trim()).filter(Boolean).slice(0,3)}
async function charSpeak(id,mode){if(busy[id])return;busy[id]=true;const th=charThread(id);
  if(UI.v==='thread'&&UI.key===th.key){UI.typing=true;rr(true)}
  try{let lines=[];const txt=await aiChar(id,mode,th);lines=cleanLines(txt);
    if(!lines.length){await new Promise(r=>setTimeout(r,mode==='open'?200:1400));lines=[mode==='open'?pick(OPEN_POOL.filter(x=>!th.msgs.some(m=>m.text===x)).concat(OPEN_POOL).slice(0,6)):pick(REPLY_POOL)]}
    for(let i=0;i<lines.length;i++){if(i)await new Promise(r=>setTimeout(r,900+lines[i].length*40));if(i===lines.length-1)UI.typing=false;deliver({kind:'char',charId:id,text:lines[i]})}}
  finally{busy[id]=false;UI.typing=false;if(UI.v==='thread'&&UI.key===th.key)rr(true)}}

/* ---------- 跟随聊天：提示词 / 解析 / 礼物与外卖检测 ---------- */
function promptAddon(id,mode){const d=D();if(!d.set.on||!d.set.follow||!(d.set.courier||d.set.spam))return '';if(mode==='sms')return '';
  return `\n\n（可选，极少使用）如果在这次回复里你真的给用户点了外卖、买了东西寄给用户，或剧情上用户的手机此刻会收到一条通知短信，可以在最后单独一行写 [短信:发送方:短信内容]，例如 [短信:美团外卖:【美团外卖】您的订单已由骑手送达，请及时取餐]。这一行不会出现在聊天里，而是作为用户手机稍后收到的短信。绝大多数回复都不要写，不要用它代替你自己说话，一次最多一行。`}
const RX_COURIER=/外卖|美团|饿了么|顺丰|快递|京东|中通|圆通|韵达|申通|EMS|邮政|驿站|骑手|配送|送达|签收|派送|取件|物流/;
const RX_SPAM=/贷款|额度|退订|回T|回复R|中奖|抽中|大礼包|优惠|折|促销|加微信|兼职|刷单|认证|链接/;
function ingest(id,list){const d=D();if(!d.set.on||!d.set.follow||!Array.isArray(list))return;const now=Date.now();
  if(d.aiAt[id]&&now-d.aiAt[id]<20*MIN)return;
  const it=list[0];if(!it||!it.text)return;let from=String(it.from||'').replace(/[【】\[\]]/g,'').trim().slice(0,16)||'通知';
  const c=charOf(id);if(c&&(from===nameOf(id)||String(c.name||'').includes(from)))return;
  const blob=from+it.text;const cat=RX_COURIER.test(blob)?'courier':'spam';const kind=cat==='courier'?'svc':(RX_SPAM.test(blob)?'spam':'svc');
  if(cat==='courier'&&!d.set.courier)return;if(cat==='spam'&&!d.set.spam)return;
  let text=String(it.text).trim();if(!/^【/.test(text))text=`【${from}】${text}`;
  const known=TAKEOUT.concat(PARCEL).find(b=>from.includes(b.name)||b.name.includes(from));
  d.aiAt[id]=now;d.cAt[id]=now;save();
  queue({cat,kind,key:'n:'+(known?known.num:from).replace(/\s+/g,''),name:known?known.name:from,num:known?known.num:'',text:text.slice(0,300)},rnd(1.5,6)*MIN)}
const RX_TAKE=/(点了?|叫了?)(个|份)?外卖|给你点了|帮你点了|外卖.{0,6}(到|送)|奶茶.{0,4}(点|买)|(点|买)了.{0,4}(奶茶|咖啡|夜宵|宵夜)/;
const RX_SHIP=/寄给你|给你寄|寄过去|快递|给你买了|帮你买了|下单了|网购/;
function scanChat(id){const d=D();if(!d.set.on||!d.set.courier||!id)return;const s=sc();if(!s||!s.messages)return;
  let M=[];try{M=s.messages(id)||[]}catch(e){return}
  const since=d.scan[id]||d.born||Date.now();const fresh=M.filter(m=>m.role==='peer'&&m.t&&m.t>since);if(!fresh.length){if(!d.scan[id]){d.scan[id]=Date.now();save()}return}
  d.scan[id]=Math.max(...fresh.map(m=>m.t));save();
  const now=Date.now();if(d.cAt[id]&&now-d.cAt[id]<20*MIN)return;
  const from=nameOf(id);let job=null;
  const g=fresh.find(m=>m.type==='gift');
  if(g){const [b,text]=courierText('parcel',{from,item:String(g.gift||'').slice(0,16)});job={b,text,delay:rnd(4,12)}}
  else{const tx=fresh.filter(m=>(m.type||'text')==='text').map(m=>m.text||'').join('\n');
    if(RX_TAKE.test(tx)){const brand=pick(TAKEOUT);const [b1,t1]=courierText('takeout',{brand,stage:'pick'});const [b,text]=courierText('takeout',{brand,from});
      queue({cat:'courier',kind:'svc',key:'n:'+b1.num.replace(/\s+/g,''),name:b1.name,num:b1.num,text:t1},rnd(1.5,3)*MIN);job={b,text,delay:rnd(6,12)}}
    else if(RX_SHIP.test(tx)&&Math.random()<.6){const [b,text]=courierText('parcel',{from});job={b,text,delay:rnd(6,15)}}}
  if(job){d.cAt[id]=now;queue({cat:'courier',kind:'svc',key:'n:'+job.b.num.replace(/\s+/g,''),name:job.b.name,num:job.b.num,text:job.text},job.delay*MIN)}}
window.addEventListener('sc-convo-change',e=>{const id=e.detail&&e.detail.charId;if(!id)return;clearTimeout(scanChat['t'+id]);scanChat['t'+id]=setTimeout(()=>{try{scanChat(id)}catch(err){console.warn('[sms]',err)}},800)});
window.addEventListener('ccs:change',e=>{if(e.detail&&e.detail.key==='blocked')setTimeout(()=>{try{syncBlocked();if(cur()==='sms')rr(true)}catch(err){}},50)});

/* ---------- 图标 ---------- */
const P={back:'<path d="M15 4.5L7.5 12l7.5 7.5"/>',chev:'<path d="M9.5 6l6 6-6 6"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 compose:'<path d="M12 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V12"/><path d="M17.6 3.6a1.9 1.9 0 0 1 2.8 2.8L12.5 14.3l-3.6.9.9-3.6z"/>',
 info:'<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4M12 7.9v.01"/>',up:'<path d="M12 18.5V6M6.5 11.3L12 5.8l5.5 5.5"/>',
 person:'<circle cx="12" cy="9.2" r="3.6" fill="currentColor" stroke="none"/><path d="M5.2 19.3c1.1-3.4 3.7-5.2 6.8-5.2s5.7 1.8 6.8 5.2" fill="currentColor" stroke="none"/>',
 bubble:'<path d="M12 4.5c4.8 0 8.5 3 8.5 6.9s-3.7 6.9-8.5 6.9c-.9 0-1.8-.1-2.6-.3L5.6 19.6l1-3.3C4.7 15 3.5 13.3 3.5 11.4 3.5 7.5 7.2 4.5 12 4.5z" fill="currentColor" stroke="none"/>',
 box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',bell:'<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/>'};
const I=(k,c='sms-i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]||''}</svg>`;

/* ---------- 视图 ---------- */
const UI={v:'list',key:null,q:'',typing:false,sheet:null};
function avHTML(th,cls){cls=cls||'';
  if(th.kind==='char'){const c=charOf(th.charId)||{};const src=c.avatar&&!String(c.avatar).startsWith('idb:')?c.avatar:'';
    return src?`<span class="sms-av ${cls}" style="background-image:url('${E(src)}')"></span>`:`<span class="sms-av ${cls} ini">${E((threadName(th)||'?').trim()[0]||'?')}</span>`}
  if(th.kind==='svc'&&/[\u4e00-\u9fa5]/.test(th.name)){const n=th.name.replace(/[【】\s\d]/g,'');return `<span class="sms-av ${cls} ini svc">${E(n[0]||'信')}</span>`}
  return `<span class="sms-av ${cls} anon">${I('person')}</span>`}
function preview(th){const m=th.msgs[th.msgs.length-1];if(!m)return '';return (m.role==='out'?'':'')+m.text}
function sorted(){return D().threads.filter(t=>t.msgs.length).sort((a,b)=>lastT(b)-lastT(a))}
function rowHTML(th){const nm=threadName(th);const s=(nm+' '+th.num+' '+th.msgs.map(m=>m.text).join(' ')).toLowerCase();
  return `<button type="button" class="sms-row ${th.unread?'un':''}" data-open="${E(th.key)}" data-s="${E(s)}"><span class="sms-dot"></span>${avHTML(th)}
   <span class="mid"><span class="t1"><b>${E(nm)}</b><time>${dayLbl(lastT(th))}</time>${I('chev','sms-i chev')}</span><span class="pv">${E(preview(th))}</span></span></button>`}
function listView(){const d=D();const L=sorted();
  const off=!d.set.on?`<div class="sms-off">${I('bell')}<div><b>短信已关闭</b><span>不会再收到新短信，已有的短信仍保留。</span></div><button type="button" data-turnon>打开</button></div>`:'';
  return `<div class="sms-top glass"><button type="button" class="sms-tb l" data-close aria-label="返回主屏">${I('back')}<span>主屏</span></button><b class="sms-tt">短信</b><span class="r"><button type="button" class="sms-tb ic" data-set aria-label="短信设置">${I('gear')}</button><button type="button" class="sms-tb ic" data-new aria-label="新短信">${I('compose')}</button></span></div>
  <div class="sms-scroll" data-sc>
   <h1 class="sms-h1">短信</h1>
   <label class="sms-search">${I('search')}<input type="search" placeholder="搜索" value="${E(UI.q)}" aria-label="搜索短信"></label>
   ${off}
   <div class="sms-list">${L.map(rowHTML).join('')||'<div class="sms-empty">没有短信</div>'}</div>
   <p class="sms-foot">短信/彩信 · ${L.length} 个对话</p>
  </div>`}
function canReply(th){return th.kind==='char'}
function threadView(th){const nm=threadName(th);const others=D().threads.filter(t=>t!==th).reduce((a,t)=>a+(t.unread||0),0);
  let h='',prev=0;const lastOut=th.msgs.map(m=>m.role).lastIndexOf('out');
  th.msgs.forEach((m,i)=>{if(!prev||m.t-prev>15*MIN)h+=`<div class="sms-ts">${tsLbl(m.t)}</div>`;prev=m.t;
    const nx=th.msgs[i+1];const tail=!nx||nx.role!==m.role||nx.t-m.t>15*MIN;
    h+=`<div class="sms-b ${m.role==='out'?'out':'in'} ${tail?'tail':''}">${fmtText(m.text)}</div>`;
    if(i===lastOut&&i===th.msgs.length-1)h+=`<div class="sms-rd">${th.kind==='char'?'已送达':''}</div>`});
  if(UI.typing)h+=`<div class="sms-b in tail typing"><i></i><i></i><i></i></div>`;
  const bl=th.kind==='char'&&isBlocked(th.charId);
  const note=th.kind==='spam'?`<div class="sms-junk">此发件人不在你的通讯录中。<button type="button" data-junk>报告垃圾信息</button></div>`:bl?`<div class="sms-note">你已在聊天里将 ${E(nm)} 拉黑 · TA 只能通过短信联系你</div>`:'';
  return `<div class="sms-nav glass"><button type="button" class="sms-tb l" data-back aria-label="返回短信列表">${I('back')}${others?`<em>${others>99?'99+':others}</em>`:''}</button>
   <button type="button" class="sms-who" data-info>${avHTML(th,'md')}<span class="nm"><span>${E(nm)}</span>${I('chev','sms-i ch')}</span></button>
   <button type="button" class="sms-tb ic r" data-info aria-label="详细信息">${I('info')}</button></div>
  <div class="sms-scroll msgs" data-sc>
   <div class="sms-cap">短信/彩信${th.kind==='char'?' · '+E(th.num||charNum(th.charId)):th.num&&th.num!==th.name?' · '+E(th.num):''}</div>${note}${h}
  </div>
  ${canReply(th)?`<div class="sms-bar glass"><div class="sms-inp"><textarea rows="1" placeholder="短信" aria-label="短信内容"></textarea><button type="button" class="sms-send" aria-label="发送" disabled>${I('up')}</button></div></div>`:`<div class="sms-noreply glass">此发件人不支持回复</div>`}`}
function fmtText(t){let s=E(t);s=s.replace(/(验证码|取件码)(\s*)([\d-]{4,})/g,'$1$2<u>$3</u>').replace(/((?:t\.cn|m\.tb\.cn|[a-z-]+\.cc)\/?[\w]*)/g,'<u>$1</u>');return s}
function setView(){const s=D().set;
  const sw=(k,t,sub,dis)=>`<div class="sms-it ${dis?'dis':''}"><span class="lb">${E(t)}${sub?`<small>${E(sub)}</small>`:''}</span><span class="sms-sw ${s[k]?'on':''}" data-sw="${k}" role="switch" tabindex="0" aria-checked="${!!s[k]}" aria-label="${E(t)}"></span></div>`;
  return `<div class="sms-nav glass flat"><button type="button" class="sms-tb l" data-back aria-label="返回">${I('back')}<span>短信</span></button><b class="sms-tt on">设置</b><span></span></div>
  <div class="sms-scroll set" data-sc>
   <div class="sms-grp">${sw('on','短信','关闭后不再收到任何新短信，已有短信保留')}</div>
   <div class="sms-gh">短信来源</div>
   <div class="sms-grp">${sw('blocked','拉黑后短信','在聊天里被你拉黑的角色，仍可以用手机号给你发短信',!s.on)}${sw('courier','快递外卖短信','角色给你买东西、点外卖，或商城下单后，稍后收到配送短信',!s.on)}${sw('spam','骚扰短信','偶尔收到广告、验证码、运营商、贷款、取件码之类的短信',!s.on)}</div>
   <div class="sms-gh">生成</div>
   <div class="sms-grp">${sw('follow','跟随角色回复生成','角色正常回复时顺带生成短信，不额外调用 API',!s.on)}${sw('banner','横幅通知','收到短信时在屏幕顶部显示',!s.on)}</div>
   <p class="sms-gf">频率都很低：骚扰短信大约每半天以内一条；被拉黑的角色在你没回复时最多连续发 3 条，你回复后才会继续。没有填聊天 API 时使用内置模板。</p>
   <div class="sms-grp"><button type="button" class="sms-it red" data-clear>清空所有短信</button></div>
  </div>`}
function sheetHTML(){if(UI.sheet==='new'){const L=chars();return `<div class="sms-mask" data-mask></div><div class="sms-sheet glass" role="dialog" aria-label="新短信"><div class="sms-sh-h"><b>新短信</b><button type="button" class="sms-tb ic" data-mask aria-label="关闭">${I('x')}</button></div><div class="sms-sh-to">收件人：</div>
    <div class="sms-sh-l">${L.map(c=>{const th={kind:'char',charId:c.id};return `<button type="button" data-to="${E(c.id)}">${avHTML(th,'sm')}<span><b>${E(nameOf(c.id))}</b><small>${E(charNum(c.id))}${isBlocked(c.id)?' · 已在聊天中拉黑':''}</small></span></button>`}).join('')||'<div class="sms-empty">通讯录里还没有角色</div>'}</div></div>`}
  if(UI.sheet==='info'){const th=D().threads.find(t=>t.key===UI.key);if(!th)return '';return `<div class="sms-mask" data-mask></div><div class="sms-acts" role="dialog" aria-label="对话选项"><div class="grp"><div class="cap">${E(threadName(th))}<small>${E(th.kind==='char'?th.num||charNum(th.charId):th.num||th.name)}</small></div><button type="button" data-copy>拷贝号码</button>${th.kind==='char'&&window.scConvo?'<button type="button" data-chat>在聊天中打开</button>':''}<button type="button" class="red" data-del>删除此对话</button></div><div class="grp"><button type="button" class="b" data-mask>取消</button></div></div>`}
  return ''}

function render(keepScroll){const d=D();
  appEl.classList.add('sms-on');appEl.dataset.axrv='sms';
  let th=null;if(UI.v==='thread'){th=d.threads.find(t=>t.key===UI.key);if(!th)UI.v='list'}
  const old=box.querySelector('.sms-app [data-sc]');const st=old?old.scrollTop:0;const atBottom=old?old.scrollHeight-old.scrollTop-old.clientHeight<40:true;
  const draft=box.querySelector('.sms-app textarea');const dv=draft?draft.value:'';
  if(th&&th.unread){th.unread=0;save();badge()}
  const body=UI.v==='thread'?threadView(th):UI.v==='set'?setView():listView();
  box.innerHTML=`<div class="sms-app" data-v="${UI.v}">${body}${sheetHTML()}</div>`;
  const root=box.firstElementChild,sc_=root.querySelector('[data-sc]');
  if(UI.v==='thread'){if(!keepScroll||atBottom)sc_.scrollTop=sc_.scrollHeight;else sc_.scrollTop=st;const ta=root.querySelector('textarea');if(ta&&dv){ta.value=dv;grow(ta)}}
  else if(keepScroll)sc_.scrollTop=st;
  bind(root)}
const rr=keep=>{if(cur()==='sms'&&appEl.classList.contains('open'))render(keep)};
function grow(ta){ta.style.height='auto';ta.style.height=Math.min(110,ta.scrollHeight)+'px';const b=ta.parentNode.querySelector('.sms-send');if(b)b.disabled=!ta.value.trim()}
function bind(root){const q=s=>root.querySelector(s),qa=s=>root.querySelectorAll(s);
  const top=q('.sms-top,.sms-nav'),sc_=q('[data-sc]');
  if(sc_&&top){const f=()=>{top.classList.toggle('sh',sc_.scrollTop>4);const tt=q('.sms-top .sms-tt');if(tt)tt.classList.toggle('on',sc_.scrollTop>38)};sc_.addEventListener('scroll',f,{passive:true});f()}
  q('[data-close]')&&(q('[data-close]').onclick=()=>document.getElementById('modBackBtn').click());
  qa('[data-back]').forEach(b=>b.onclick=()=>{UI.v='list';UI.key=null;UI.typing=false;render()});
  q('[data-set]')&&(q('[data-set]').onclick=()=>{UI.v='set';render()});
  q('[data-new]')&&(q('[data-new]').onclick=()=>{UI.sheet='new';render(true)});
  q('[data-turnon]')&&(q('[data-turnon]').onclick=()=>{D().set.on=true;save();render(true);badge()});
  qa('[data-open]').forEach(b=>b.onclick=()=>{UI.v='thread';UI.key=b.dataset.open;UI.typing=!!(busy[(D().threads.find(t=>t.key===UI.key)||{}).charId]);render()});
  const inp=q('.sms-search input');if(inp){const f=()=>{UI.q=inp.value;const k=inp.value.trim().toLowerCase();qa('.sms-row').forEach(r=>r.style.display=!k||r.dataset.s.includes(k)?'':'none')};inp.oninput=f;if(UI.q)f()}
  qa('[data-sw]').forEach(sw=>{const go=()=>{const k=sw.dataset.sw;const s=D().set;s[k]=!s[k];save();if(k==='blocked'&&s[k])syncBlocked();render(true);badge()};sw.onclick=go;sw.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
  q('[data-clear]')&&(q('[data-clear]').onclick=()=>{if(!confirm('清空所有短信？此操作不能撤销。'))return;const d=D();d.threads=[];d.pending=[];save();badge();toast('短信已清空');render()});
  qa('[data-info]').forEach(b=>b.onclick=()=>{UI.sheet='info';render(true)});
  qa('[data-mask]').forEach(b=>b.onclick=()=>{UI.sheet=null;render(true)});
  qa('[data-to]').forEach(b=>b.onclick=()=>{const th=charThread(b.dataset.to);save();UI.sheet=null;UI.v='thread';UI.key=th.key;render()});
  q('[data-copy]')&&(q('[data-copy]').onclick=()=>{const th=D().threads.find(t=>t.key===UI.key);const n=th?(th.kind==='char'?th.num||charNum(th.charId):th.num||th.name):'';try{navigator.clipboard.writeText(n.replace(/\s+/g,''))}catch(e){}UI.sheet=null;render(true);toast('已拷贝号码')});
  q('[data-del]')&&(q('[data-del]').onclick=()=>{const d=D();d.threads=d.threads.filter(t=>t.key!==UI.key);save();badge();UI.sheet=null;UI.v='list';UI.key=null;render()});
  q('[data-chat]')&&(q('[data-chat]').onclick=()=>{const th=D().threads.find(t=>t.key===UI.key);UI.sheet=null;if(th&&th.charId&&window.scConvo)window.scConvo.open(th.charId)});
  q('[data-junk]')&&(q('[data-junk]').onclick=()=>{const d=D();d.threads=d.threads.filter(t=>t.key!==UI.key);save();badge();UI.v='list';UI.key=null;render();toast('已报告并删除')});
  const ta=q('textarea'),send=q('.sms-send');
  if(ta){ta.oninput=()=>grow(ta);ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();doSend()}};send.onclick=doSend}
  function doSend(){const v=ta.value.trim();if(!v)return;const th=D().threads.find(t=>t.key===UI.key);if(!th)return;
    th.msgs.push({id:uid(),t:Date.now(),role:'out',text:v.slice(0,600)});ta.value='';
    if(th.charId){const b=D().blk[th.charId];if(b){b.streak=0;b.next=Date.now()+rnd(3,7)*HR}}save();render();
    if(th.charId&&D().set.on)setTimeout(()=>charSpeak(th.charId,'reply'),rnd(900,1800))}}

/* ---------- 横幅 / 角标 ---------- */
let banT=0;
function banner(th,m){if(!pv)return;pv.querySelectorAll('.sms-ban').forEach(x=>x.remove());
  const el=document.createElement('div');el.className='sms-ban';el.setAttribute('role','status');
  el.innerHTML=`<span class="ic">${I('bubble')}</span><div class="tx"><div class="h"><b>${E(threadName(th))}</b><time>现在</time></div><p>${E(m.text)}</p></div>`;
  pv.appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));
  const kill=()=>{el.classList.remove('in');el.classList.add('out');setTimeout(()=>el.remove(),380)};
  clearTimeout(banT);banT=setTimeout(kill,5200);
  let y0=null;el.addEventListener('pointerdown',e=>{y0=e.clientY});el.addEventListener('pointerup',e=>{if(y0!=null&&e.clientY-y0<-18){kill();y0=null;return}y0=null;kill();open(th.key)})}
function badge(){const n=unreadAll();document.querySelectorAll('#scDesk .can-link').forEach(b=>{if(b.getAttribute('aria-label')!=='短信')return;let s=b.querySelector('.sms-badge');
  if(!n){s&&s.remove();return}if(!s){s=document.createElement('b');s.className='sms-badge';b.querySelector('strong')?.appendChild(s)}s.textContent=n>99?'99+':n;b.setAttribute('aria-description',`${n} 条未读短信`)})}
function open(key){open._k=true;UI.v=key?'thread':'list';UI.key=key||null;UI.sheet=null;UI.q='';UI.typing=false;window.openModuleApp('sms')}

/* ---------- 接入 openModuleApp / renderModuleView ---------- */
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function leave(){if(appEl.classList.contains('sms-on'))appEl.classList.remove('sms-on');if(appEl.dataset.axrv==='sms')delete appEl.dataset.axrv}
window.openModuleApp=function(id){if(id==='sms'){if(!open._k){UI.v='list';UI.key=null;UI.sheet=null}open._k=false;try{document.getElementById('spotlightOverlay').classList.remove('open');document.getElementById('appSheet').classList.remove('open')}catch(e){}
    [...appEl.classList].forEach(c=>{if(/^(scv-on|pp-on|ccx-|axs)/.test(c))appEl.classList.remove(c)});try{currentModuleId='sms'}catch(e){}render();appEl.classList.add('open');return}
  leave();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='sms'){try{return render(true)}catch(e){console.error('[sms]',e);leave()}return}leave();return prevRender.apply(this,arguments)};
new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('sms-on')){UI.sheet=null;UI.typing=false;setTimeout(()=>{if(!appEl.classList.contains('open'))leave()},400)}}).observe(appEl,{attributes:true,attributeFilter:['class']});

/* 输入框聚焦时浏览器可能把整个手机屏滚动，固定回去 */
if(pv)pv.addEventListener('scroll',()=>{if(appEl.classList.contains('sms-on')&&(pv.scrollTop||pv.scrollLeft)){pv.scrollTop=0;pv.scrollLeft=0}},{passive:true});
/* ---------- 启动 ---------- */
try{D();syncBlocked();save()}catch(e){console.warn('[sms]',e)}
setTimeout(()=>{badge();tick()},3000);setInterval(()=>{tick();badge()},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
const desk=document.getElementById('scDesk');if(desk)new MutationObserver(()=>badge()).observe(desk,{childList:true,subtree:false});

window.scSms={__v:1,open,promptAddon,ingest,unread:unreadAll,data:D,deliver,tick,
  _test:{spam:()=>{const s=pick(SPAM)();return deliver(Object.assign({key:'n:'+(s.num||s.name).replace(/\s+/g,'')},s))},
    courier:(kind,from,item)=>{const [b,text]=courierText(kind||'parcel',{from,item});return deliver({kind:'svc',key:'n:'+b.num.replace(/\s+/g,''),name:b.name,num:b.num,text})},
    charSpeak,banner}};
})();
