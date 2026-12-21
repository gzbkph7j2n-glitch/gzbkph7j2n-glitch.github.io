/* 银行：第二页桌面的「银行」应用。
   首页 = 总资产 + 卡片堆叠 + 功能宫格 + 收支明细；卡片详情（共享元素旋转转场）；冻结/解冻（结冰 · 冰裂融化）；
   大额刷卡终端；理财 8 项；通知横幅；设置。数据存在 appData.bank（随主存档一起保存）。
   对外：window.scOpenBank(view) / window.scBank = {freezeByRole, unfreeze, pay, transfer, roleSpend, openKinCard, requestKinCard, state}
   新用户：只有一张 ¥0 储蓄卡、没有任何明细；亲属卡只在「申请 → 角色同意」或「给 TA 开通」之后才出现。 */
(function(){
 const VP=()=>document.getElementById('phoneViewport')
 const AD=()=>{try{return appData}catch(e){return window.__bkMock||(window.__bkMock={partitionsData:{archiveProfiles:[],activeCharId:''},chatApi:{},account:{}})}}
 const save=()=>{try{savePersistent()}catch(e){}}
 const HR=3600e3,DAY=86400e3,YEAR=365*DAY
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
 const fm=(n,d=2)=>(+n||0).toLocaleString('zh-CN',{minimumFractionDigits:d,maximumFractionDigits:d})
 const sg=n=>(n>=0?'+':'−')+fm(Math.abs(n))
 const z=n=>String(n).padStart(2,'0')
 const ft=ts=>{const d=new Date(ts);return `${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`}
 const fd=ts=>{const d=new Date(ts);return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`}
 const fdc=ts=>{const d=new Date(ts);return `${d.getMonth()+1}月${d.getDate()}日`}
 const dayIdx=(ts=Date.now())=>Math.floor((ts-new Date(ts).getTimezoneOffset()*60e3)/DAY)
 const monthKey=(ts=Date.now())=>{const d=new Date(ts);return d.getFullYear()+'-'+z(d.getMonth()+1)}
 const addMonths=(ts,m)=>{const d=new Date(ts);d.setMonth(d.getMonth()+m);return +d}
 const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
 const rng=seed=>{let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
 const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6)
 const sleep=ms=>new Promise(r=>setTimeout(r,ms))
 const chars=()=>(AD().partitionsData&&AD().partitionsData.archiveProfiles)||[]
 const short=n=>String(n||'对方').split(/\s*·\s*/)[0]
 const charOf=id=>chars().find(c=>c.id===id)||{id,name:'对方'}
 const cname=id=>short(charOf(id).name)
 const activeChar=()=>{const a=AD().partitionsData||{};return chars().find(c=>c.id===a.activeCharId)||chars()[0]||{id:'',name:'对方'}}
 const me=()=>{const a=AD().account||{};return (a.name&&String(a.name).trim())||'我'}

 /* ================= 数据 ================= */
 const SET={threshold:10000,pin:'123456',minFreezeH:1,coolH:24,autoUnH:24,perm:{},allow:{}}
 const PERM={freeze:true,fund:true,remind:true,forgive:true}
 const ALLOW={on:true,cycle:'week',amt:200,kinLimit:3000}
 const RATE={demand:1.35,t3:1.75,t6:2.05,t12:2.4}
 const FUNDS=[{c:'F01',n:'稳健债券 A',k:'BOND',kz:'债券',base:1.0832,vol:.0016,dr:.00018},
  {c:'F02',n:'沪深 300 指数',k:'INDEX',kz:'指数',base:1.462,vol:.011,dr:.0003},
  {c:'F03',n:'消费精选混合',k:'MIXED',kz:'混合',base:2.315,vol:.014,dr:.0002},
  {c:'F04',n:'科技成长股票',k:'EQUITY',kz:'股票',base:0.986,vol:.019,dr:.0004}]
 const GOLD={c:'AU',base:586,vol:.0075,dr:.0004}
 const perm=cid=>{const b=B();return {...PERM,...(b.set.perm[cid]||{})}}
 /* 新银行（kinV≥2）零花钱默认不发放，需要在零花钱页里手动开启；老存档保持原来的默认（发放中） */
 const allowOf=cid=>{const b=B();return {...ALLOW,...(b.set.allowOff?{on:false}:{}),...(b.set.allow[cid]||{})}}

 function tailOf(seed){return String(1000+hash(seed)%9000)}
 /* 亲属卡不再按角色自动生成：只有申请成功 / 主动给角色开通后才出现 */
 function mkKinCard(cid,dir,limit){const n=B().cards.filter(c=>c.type!=='my').length
  const c=dir==='in'?{id:'in_'+cid,type:'in',charId:cid,pre:'6230',tail:tailOf('in'+cid),motif:n%2?'shell':'flower',face:'wht',used:0,month:monthKey(),fz:null}
   :{id:'out_'+cid,type:'out',charId:cid,pre:'6214',tail:tailOf('out'+cid),motif:n%2?'moon':'tree',face:'blk',used:0,month:monthKey(),fz:null,cool:0}
  c.limit=Math.round(+limit>0?+limit:ALLOW.kinLimit);c.opened=Date.now();return c}
 function blank(){const now=Date.now();return {v:1,kinV:2,hide:false,set:{...SET,perm:{},allow:{},allowOff:true},kinReq:[],cards:[{id:'my',type:'my',pre:'4514',tail:'9385',motif:'column',face:'blk',bal:0,fz:null}],
  tx:[],demand:{bal:0,last:now},terms:[],co:[],funds:{hold:{},log:[],lastRole:now},gold:{g:0,cost:0},loans:[],allowLast:{},scratch:{},inbox:[],lastTick:now}}
 function ensure(b){b.cards.forEach(c=>{if(c.motif==='eye')c.motif='moon'})
  if(!Array.isArray(b.kinReq))b.kinReq=[]
  /* 老存档迁移（只做一次）：旧版按角色自动生成的亲属卡，没用过的（无明细、已用 0、没冻结、没冷却）悄悄去掉；用过的保留 */
  if(!(b.kinV>=2)){const used=new Set((b.tx||[]).map(t=>t.card));b.cards=b.cards.filter(c=>c.type==='my'||used.has(c.id)||(+c.used>0)||c.fz||(c.cool>0)||c.opened);b.kinV=2}
  if(!b.set)b.set={};for(const k in SET)if(b.set[k]===undefined)b.set[k]=k==='perm'||k==='allow'?{}:SET[k];return b}
 function B(){const a=AD();if(!a.bank||!a.bank.cards){a.bank=blank();save()}return ensure(a.bank)}
 const card=id=>B().cards.find(c=>c.id===id)
 const cardsShown=()=>{const b=B(),live=new Set(chars().map(c=>c.id));return b.cards.filter(c=>c.type==='my'||live.has(c.charId))}
 function addTx(card,title,amt,cat){B().tx.unshift({id:uid(),ts:Date.now(),card,title,amt:+amt.toFixed(2),cat});B().tx.length>400&&(B().tx.length=400)}
 const cardLabel=c=>c.type==='my'?'储蓄卡':c.type==='in'?`亲属卡 · ${cname(c.charId)}给我`:`亲属卡 · 我给${cname(c.charId)}`
 const cardSub=c=>c.type==='my'?'DEBIT':c.type==='in'?'FAMILY · IN':'FAMILY · OUT'
 const holder=c=>c.type==='out'?cname(c.charId):me()
 const kinLimit=c=>c.limit>0?c.limit:allowOf(c.charId).kinLimit
 const avail=c=>c.type==='my'?c.bal:Math.max(0,kinLimit(c)-c.used)

 /* ---- 价格 ---- */
 const PC={}
 function series(f){const k=f.c+dayIdx();if(PC[k])return PC[k];const D1=dayIdx(),D0=D1-400,r=rng(hash(f.c)),out=[];let p=f.base
  for(let d=D0;d<=D1;d++){const a=r(),b2=r();const n=Math.sqrt(-2*Math.log(a+1e-9))*Math.cos(6.283*b2);p=Math.max(f.base*.4,p*(1+f.dr+f.vol*n));out.push(+p.toFixed(f===GOLD?2:4))}
  return PC[k]=out}
 const price=(f,back=0)=>{const s=series(f);return s[s.length-1-back]}
 const fundOf=c=>FUNDS.find(f=>f.c===c)

 /* ---- 资产 ---- */
 const demandLive=()=>{const d=B().demand;return d.bal*(1+RATE.demand/100*(Date.now()-d.last)/YEAR)}
 const termEnd=t=>addMonths(t.start,t.m)
 const termVal=t=>t.amt*(1+t.rate/100*Math.min(Date.now()-t.start,termEnd(t)-t.start)/YEAR)
 const fundVal=()=>Object.entries(B().funds.hold).reduce((s,[c,h])=>s+h.u*price(fundOf(c)),0)
 const goldVal=()=>B().gold.g*price(GOLD)
 const coMine=()=>B().co.reduce((s,g)=>s+g.list.filter(x=>x.who==='me').reduce((a,x)=>a+x.amt,0),0)
 function total(){const b=B();return card('my').bal+demandLive()+b.terms.reduce((s,t)=>s+termVal(t),0)+fundVal()+goldVal()+coMine()}
 function yday(){const b=B();let v=b.demand.bal*RATE.demand/100/365+b.terms.reduce((s,t)=>s+t.amt*t.rate/100/365,0)
  for(const [c,h] of Object.entries(b.funds.hold)){const f=fundOf(c);v+=h.u*(price(f,1)-price(f,2))}
  v+=b.gold.g*(price(GOLD,1)-price(GOLD,2));return v}
 function monthSpend(){const mk=monthKey();return B().tx.filter(t=>t.amt<0&&t.cat!=='inner'&&t.card!=='out'&&!String(t.card).startsWith('out_')&&monthKey(t.ts)===mk).reduce((s,t)=>s-t.amt,0)}

 /* ================= 角色台词 ================= */
 const CANNED={
  freezeMe:['先冻一下，等你冷静了再说。','这几天先别乱花了，好不好。','我替你保管一阵子。'],
  myFreeze:['……好吧，听你的。','知道了，我会乖一点的。','行，你说了算。'],
  unreq:['再等等，我会看着解的。','嗯，我考虑一下。','你先说说想买什么。'],
  thaw:['解开了，别让我后悔。','好了，下次记得跟我说一声。'],
  remind:['借的钱快到期了，记得哦。','那笔钱不急，但别忘了。'],
  forgive:['那笔钱就算了，不用还了。','别还了，本来就想给你的。'],
  co:['我往里面又放了一点。','离目标又近一点了。'],
  fund:['看这只最近不错，帮你买了一点。','顺手帮你补了一点仓。'],
  allow:['这周的零花钱，省着点花。','给你的，买点喜欢的。'],
  kinIn:['开好了，想买什么就刷吧。','给你开了，别不舍得用。','好，额度不够再跟我说。'],
  kinOut:['收到了……谢谢你。','你给我开的？那我会好好用的。','嗯，我收下了。']}
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 async function roleLine(cid,situation,kind){const fb=pick(CANNED[kind]||['嗯。']);const a=AD().chatApi||{};if(!a.baseUrl||!a.apiKey)return fb
  const c=charOf(cid);try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),9000)
   const r=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},
    body:JSON.stringify({model:a.model||'gpt-4o-mini',temperature:.8,max_tokens:80,messages:[{role:'system',content:`你是${short(c.name)}。${c.persona?'人设：'+c.persona:''}现在在一个手机银行应用里，用一句简短自然的中文口语回应对方，不超过30字，不要加引号或动作描写。`},{role:'user',content:situation}]})})
   clearTimeout(t);const j=await r.json();const s=((j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'').trim().split('\n')[0].replace(/^["「]|["」]$/g,'').slice(0,60);return s||fb}catch(e){return fb}}

 /* ================= 通知横幅 ================= */
 function notify(title,text,go,silent){const b=B();b.inbox.unshift({id:uid(),ts:Date.now(),title,text,go,read:false});b.inbox.length>60&&(b.inbox.length=60);save();if(!silent)banner(title,text,go)}
 const bq=[];let bshow=false
 function banner(title,text,go){bq.push({title,text,go});if(!bshow)nextBanner()}
 function nextBanner(){const it=bq.shift(),vp=VP();if(!it||!vp){bshow=false;return}bshow=true
  const e=document.createElement('div');e.className='xbk-ban';e.innerHTML=`<i class="ico"><canvas></canvas></i><div class="bt"><div class="r1"><span>银行</span><em>刚刚</em></div><b>${esc(it.title)}</b>${it.text?`<p>${esc(it.text)}</p>`:''}</div>`
  vp.appendChild(e);miniLogo(e.querySelector('canvas'))
  let done=false,y0=null,dy=0;const off=()=>{if(done)return;done=true;e.classList.remove('on');setTimeout(()=>{e.remove();nextBanner()},420)}
  e.offsetWidth;setTimeout(()=>e.classList.add('on'),20);const tm=setTimeout(off,5200)
  e.addEventListener('pointerdown',ev=>{y0=ev.clientY;dy=0});e.addEventListener('pointermove',ev=>{if(y0==null)return;dy=Math.min(0,ev.clientY-y0);e.style.transform=`translateY(${dy}px)`})
  e.addEventListener('pointerup',()=>{y0=null;e.style.transform='';if(dy<-24){clearTimeout(tm);off();return}clearTimeout(tm);off();window.scOpenBank(it.go)})}
 function miniLogo(cv){const s=64;cv.width=cv.height=s;const g=cv.getContext('2d');g.fillStyle='#0d0d0d';g.fillRect(0,0,s,s);g.fillStyle='#f2f2ee'
  for(let y=4;y<s;y+=5)for(let x=4;x<s;x+=5){const dx=(x-32)/22,dy=(y-30)/22,v=Math.max(0,1-Math.abs(dx)*2.2)*(y>10&&y<56?1:0)+(Math.abs(y-12)<4&&Math.abs(dx)<1.1?.8:0)+(Math.abs(y-54)<3&&Math.abs(dx)<1?.7:0);const r=2.2*Math.sqrt(Math.min(1,v));if(r>.3){g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}}}

 /* ================= 后台结算 ================= */
 function tick(quiet){const a=AD();if(!a.bank)return;const b=B(),now=Date.now(),my=card('my')
  // 活期计息
  b.demand.bal=demandLive();b.demand.last=now
  // 冻结到期
  b.cards.forEach(c=>{if(c.fz&&c.fz.until&&c.fz.until<=now){const by=c.fz.by;c.fz=null;c.fx='thaw';if(c.type==='out'){c.cool=now+b.set.coolH*HR};notify(`尾号 ${c.tail} ${c.type==='my'?'储蓄卡':'亲属卡'}已自动解冻`,by==='me'?'冻结时长已到':'冻结时长已到，可以正常付款了','card:'+c.id,quiet)}
   if(c.fz&&c.fz.by!=='me'&&c.fz.req&&!c.fz.reqDone&&now-c.fz.req>15*60e3){c.fz.reqDone=1;if(Math.random()<.5){const by=c.fz.by;c.fz=null;c.fx='thaw';notify(`${cname(by)} 同意了解冻`,`尾号 ${c.tail} 已解冻`,'card:'+c.id,quiet)}}
   if(c.type!=='my'&&c.month!==monthKey()){c.used=0;c.month=monthKey()}})
  // 定期到期
  b.terms=b.terms.filter(t=>{if(now<termEnd(t))return true;const v=t.amt*(1+t.rate/100*t.m/12);b.demand.bal+=v;addTx('dm',`${t.m} 个月定期到期 · 本息转入零钱`,v,'inner');notify(`定期存单到期 ¥${fm(v)}`,`${t.m} 个月 · 本息已转入零钱活期`,'demand',quiet);return false})
  // 零花钱
  chars().forEach(c=>{const al=allowOf(c.id);if(!al.on||!al.amt)return;const per=al.cycle==='month'?30*DAY:7*DAY;const last=b.allowLast[c.id]||0
   if(!last){b.allowLast[c.id]=now;return}if(now-last>=per){b.allowLast[c.id]=now;my.bal+=al.amt;addTx('my',`零花钱 · ${cname(c.id)}`,al.amt,'role');notify(`${cname(c.id)} 发来零花钱 ¥${fm(al.amt)}`,pick(CANNED.allow),'allow',quiet)}})
  // 共同储蓄：角色偶尔存入
  b.co.forEach(g=>{const got=g.list.reduce((s,x)=>s+x.amt,0);if(got>=g.target)return;if(now-(g.lastAuto||0)>2*DAY){g.lastAuto=now;if(Math.random()<.55){const amt=Math.round((50+Math.random()*550)/10)*10;g.list.push({who:g.charId,amt,ts:now});notify(`共同储蓄 · ${cname(g.charId)} 存入 ¥${fm(amt)}`,`${g.name} · 已完成 ${Math.round((got+amt)/g.target*100)}%`,'co',quiet)}}})
  // 基金：角色替我买
  const ac=activeChar();if(ac.id&&perm(ac.id).fund&&now-(b.funds.lastRole||0)>3*DAY){b.funds.lastRole=now;if(Math.random()<.35&&my.bal>3000){const f=pick(FUNDS),amt=Math.round(500+Math.random()*1500),p=price(f);buyFund(f.c,amt,ac.id);notify(`${cname(ac.id)} 替你买入 ${f.n} ¥${fm(amt)}`,pick(CANNED.fund),'fund:'+f.c,quiet)}}
  // 借款提醒 / 免除
  b.loans.forEach(l=>{if(l.status!=='open')return;const p=perm(l.charId)
   if(p.remind&&!l.reminded&&l.due-now<2*DAY){l.reminded=1;notify(`借款将于 ${fdc(l.due)} 到期`,`${cname(l.charId)}：${pick(CANNED.remind)}`,'loan',quiet)}
   if(p.forgive&&now>l.due&&!l.fchk){l.fchk=1;if(Math.random()<.3){l.status='forgiven';notify(`${cname(l.charId)} 免除了 ¥${fm(l.amt)} 借款`,pick(CANNED.forgive),'loan',quiet)}}})
  kinTick(quiet)
  b.lastTick=now;save()}

 /* ================= 资金动作 ================= */
 function buyFund(c,amt,by){const b=B(),f=fundOf(c),p=price(f),my=card('my');if(my.bal<amt)return '储蓄卡余额不足';my.bal-=amt;const h=b.funds.hold[c]||(b.funds.hold[c]={u:0,cost:p});const u=amt/p;h.cost=(h.cost*h.u+amt)/(h.u+u);h.u+=u
  b.funds.log.unshift({ts:Date.now(),c,amt,by:by||'me'});addTx('my',(by&&by!=='me'?cname(by)+' 替你买入 ':'买入 ')+f.n,-amt,'inner');save()}
 function pay({amount,cardId='my',payee='',note='',pin}={}){const b=B(),c=card(cardId),amt=+amount
  if(!c)return {ok:false,err:'卡片不存在'};if(!(amt>0))return {ok:false,err:'金额不正确'}
  if(c.fz)return {ok:false,err:'卡片已冻结',code:'FROZEN'}
  if(pin!=null&&String(pin)!==String(b.set.pin))return {ok:false,err:'密码错误',code:'PIN'}
  if(c.type==='out')return {ok:false,err:'这张卡由对方使用'}
  if(avail(c)<amt)return {ok:false,err:c.type==='my'?'余额不足':'本月额度不足',code:'FUNDS'}
  if(c.type==='my')c.bal-=amt;else c.used+=amt
  const to=chars().find(x=>short(x.name)===payee||x.id===payee)
  addTx(c.id,(to?'转账给 '+short(to.name):(payee||'付款'))+(note?' · '+note:''),-amt,to?'role':'shop');save();return {ok:true,card:c,amount:amt}}

 /* ================= 卡面点阵图 ================= */
 const MOT={
  column(g,W,H,r){let gr=g.createRadialGradient(W*.72,H*.42,0,W*.72,H*.42,W*.55);gr.addColorStop(0,'rgba(255,255,255,.2)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)
   const col=(cx,sw,top,bot,k)=>{for(let x=0;x<sw;x++){const t=x/sw,cyl=Math.pow(Math.sin(Math.PI*t),.55)*(.5+.5*(1-t)),fl=.68+.32*Math.cos(t*Math.PI*2*7);g.fillStyle=`rgba(255,255,255,${(cyl*fl*k).toFixed(3)})`;g.fillRect(cx-sw/2+x,top,1.2,bot-top)}
    const ab=(y,h,w,v)=>{const lg=g.createLinearGradient(cx-w/2,0,cx+w/2,0);lg.addColorStop(0,`rgba(255,255,255,${v})`);lg.addColorStop(.7,`rgba(255,255,255,${v*.55})`);lg.addColorStop(1,`rgba(255,255,255,${v*.2})`);g.fillStyle=lg;g.fillRect(cx-w/2,y,w,h)}
    ab(top-H*.05,H*.035,sw*1.75,.9*k);ab(top-H*.017,H*.017,sw*1.25,.6*k)
    for(const s of [-1,1]){const vx=cx+s*sw*.78,vy=top-H*.015,R=H*.045;const rg=g.createRadialGradient(vx-R*.3,vy-R*.3,0,vx,vy,R);rg.addColorStop(0,`rgba(255,255,255,${.95*k})`);rg.addColorStop(1,`rgba(255,255,255,${.15*k})`);g.fillStyle=rg;g.beginPath();g.arc(vx,vy,R,0,6.283);g.fill()
     g.strokeStyle=`rgba(0,0,0,.7)`;g.lineWidth=2.2;g.beginPath();for(let a=0;a<14;a+=.2){const rr=R*(1-a/15);const px=vx+Math.cos(a*s)*rr,py=vy+Math.sin(a)*rr;a?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}
    ab(bot,H*.025,sw*1.3,.75*k);ab(bot+H*.025,H*.02,sw*1.45,.55*k);ab(bot+H*.045,H*.05,sw*1.75,.85*k)}
   col(W*.53,W*.085,H*.36,H*.8,.42);col(W*.76,W*.15,H*.2,H*.8,1)
   // 断裂的檐口残块
   g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(W*.6,H*.09);g.lineTo(W*.95,H*.06);g.lineTo(W*.93,H*.11);g.lineTo(W*.62,H*.13);g.fill()
   const lg=g.createLinearGradient(0,H*.9,0,H);lg.addColorStop(0,'rgba(255,255,255,.35)');lg.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=lg;g.fillRect(W*.4,H*.9,W*.6,H*.1)},
  tree(g,W,H,r){let gr=g.createRadialGradient(W*.72,H*.35,0,W*.72,H*.35,W*.5);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)
   const blobs=[];g.lineCap='round'
   const br=(x,y,a,l,w,d)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.strokeStyle=`rgba(255,255,255,${.55+.1*d})`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+x2)/2+(r()-.5)*l*.3,(y+y2)/2,x2,y2);g.stroke()
    if(d<=0){blobs.push([x2,y2]);return}const n=2+(r()<.4);for(let i=0;i<n;i++)br(x2,y2,a+(r()-.5)*1.3+(i-(n-1)/2)*.5,l*(.68+r()*.12),w*.62,d-1)}
   br(W*.74,H*1.02,-Math.PI/2,H*.3,W*.028,5)
   blobs.forEach(([x,y])=>{for(let k=0;k<3;k++){const R=H*(.04+r()*.05),bx=x+(r()-.5)*R*1.4,by=y+(r()-.5)*R;const rg=g.createRadialGradient(bx-R*.35,by-R*.4,0,bx,by,R);rg.addColorStop(0,'rgba(255,255,255,.95)');rg.addColorStop(.6,'rgba(255,255,255,.45)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.arc(bx,by,R,0,6.283);g.fill()}})
   const lg=g.createLinearGradient(0,H*.88,0,H);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(255,255,255,.3)');g.fillStyle=lg;g.fillRect(W*.4,H*.88,W*.6,H*.12)},
  flower(g,W,H,r){const cx=W*.73,cy=H*.56
   g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=W*.008;g.beginPath();g.moveTo(cx,cy);g.bezierCurveTo(cx+W*.02,cy+H*.25,cx-W*.06,cy+H*.4,cx-W*.03,H*1.05);g.stroke()
   g.save();g.translate(cx-W*.03,cy+H*.38);g.rotate(-.7);let lg=g.createLinearGradient(0,0,W*.16,0);lg.addColorStop(0,'rgba(255,255,255,.2)');lg.addColorStop(1,'rgba(255,255,255,.75)');g.fillStyle=lg;g.beginPath();g.ellipse(W*.08,0,W*.08,H*.035,0,0,6.283);g.fill();g.restore()
   const layer=(n,R,w,off,v)=>{for(let i=0;i<n;i++){const a=off+i/n*6.283;g.save();g.translate(cx,cy);g.rotate(a);const pg=g.createLinearGradient(0,0,R,0);pg.addColorStop(0,`rgba(255,255,255,${v*.15})`);pg.addColorStop(.75,`rgba(255,255,255,${v})`);pg.addColorStop(1,`rgba(255,255,255,${v*.6})`);g.fillStyle=pg
     g.beginPath();g.moveTo(0,0);g.bezierCurveTo(R*.35,-w,R*.95,-w*.8,R,0);g.bezierCurveTo(R*.95,w*.8,R*.35,w,0,0);g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;g.stroke();g.restore()}}
   layer(9,H*.36,H*.11,.1,.75);layer(8,H*.26,H*.09,.45,.9);layer(6,H*.16,H*.07,.2,1)
   const rg=g.createRadialGradient(cx,cy,0,cx,cy,H*.06);rg.addColorStop(0,'rgba(255,255,255,.2)');rg.addColorStop(1,'rgba(255,255,255,.85)');g.fillStyle=rg;g.beginPath();g.arc(cx,cy,H*.06,0,6.283);g.fill()
   g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<14;i++){const a=r()*6.283,d=H*.03*r();g.beginPath();g.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,1.8,0,6.283);g.fill()}},
  moon(g,W,H,r){const cx=W*.8,cy=H*.46,R=H*.42
   const halo=g.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.6);halo.addColorStop(0,'rgba(255,255,255,.18)');halo.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=halo;g.fillRect(0,0,W,H)
   g.save();g.beginPath();g.arc(cx,cy,R,0,6.283);g.clip()
   const sh=g.createRadialGradient(cx-R*.45,cy-R*.35,R*.1,cx-R*.1,cy,R*1.15);sh.addColorStop(0,'rgba(255,255,255,.98)');sh.addColorStop(.55,'rgba(255,255,255,.72)');sh.addColorStop(1,'rgba(255,255,255,.08)');g.fillStyle=sh;g.fillRect(cx-R,cy-R,R*2,R*2)
   for(let i=0;i<22;i++){const a=r()*6.283,d=Math.sqrt(r())*R*.9,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d,cr=R*(.03+Math.pow(r(),2.2)*.16)
    const cg=g.createRadialGradient(x+cr*.3,y+cr*.3,0,x,y,cr);cg.addColorStop(0,'rgba(0,0,0,.42)');cg.addColorStop(.8,'rgba(0,0,0,.18)');cg.addColorStop(1,'rgba(255,255,255,.25)');g.fillStyle=cg;g.beginPath();g.arc(x,y,cr,0,6.283);g.fill()}
   for(let i=0;i<5;i++){const x=cx+(r()-.4)*R,y=cy+(r()-.5)*R,rx=R*(.15+r()*.25);g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.ellipse(x,y,rx,rx*.6,r()*3,0,6.283);g.fill()}
   g.restore()
   for(let i=0;i<3;i++){const y=H*(.62+i*.1),x0=W*(.38+r()*.15),len=W*(.3+r()*.25);const lg=g.createLinearGradient(x0,0,x0+len,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,`rgba(255,255,255,${.35-.08*i})`);lg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=lg;g.beginPath();g.ellipse(x0+len/2,y,len/2,H*.025,0,0,6.283);g.fill()}
   for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.3+r()*.6})`;g.beginPath();g.arc(r()*W*.55,r()*H,1+r()*2.2,0,6.283);g.fill()}},
  shell(g,W,H,r){const cx=W*.72,cy=H*.52,b=.18,a=H*.012
   const glow=g.createRadialGradient(cx,cy,0,cx,cy,H*.55);glow.addColorStop(0,'rgba(255,255,255,.12)');glow.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=glow;g.fillRect(0,0,W,H)
   const P=t=>{const rr=a*Math.exp(b*t);return [cx+Math.cos(t)*rr,cy+Math.sin(t)*rr,rr]}
   const T0=2,T1=6.283*2.6
   for(let t=T1;t>=T0;t-=.02){const [x,y,rr]=P(t),w=rr*.42,v=.35+.55*(.5+.5*Math.cos(t*1.0-1.2));const sg=g.createRadialGradient(x-w*.3,y-w*.3,0,x,y,w);sg.addColorStop(0,`rgba(255,255,255,${Math.min(1,v+.15)})`);sg.addColorStop(1,`rgba(255,255,255,${v*.35})`);g.fillStyle=sg;g.beginPath();g.arc(x,y,w,0,6.283);g.fill()}
   g.strokeStyle='rgba(0,0,0,.55)';g.lineCap='round'
   for(let t=T0+.2;t<T1;t+=.42){const [x,y,rr]=P(t),w=rr*.42,n=Math.atan2(y-cy,x-cx);g.lineWidth=Math.max(1,rr*.035);g.beginPath();g.moveTo(x-Math.cos(n)*w*.95,y-Math.sin(n)*w*.95);g.quadraticCurveTo(x+Math.cos(n+1.57)*w*.5,y+Math.sin(n+1.57)*w*.5,x+Math.cos(n)*w*.95,y+Math.sin(n)*w*.95);g.stroke()}
   g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.7)';g.beginPath();for(let t=T0;t<T1;t+=.03){const [x,y,rr]=P(t),n=Math.atan2(y-cy,x-cx),px=x+Math.cos(n)*rr*.42,py=y+Math.sin(n)*rr*.42;t===T0?g.moveTo(px,py):g.lineTo(px,py)}g.stroke()
   const lg=g.createLinearGradient(0,H*.86,0,H);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(255,255,255,.28)');g.fillStyle=lg;g.fillRect(W*.35,H*.86,W*.65,H*.14)},
  pond(g,W,H,r){const lg=g.createLinearGradient(0,0,W,H);lg.addColorStop(0,'rgba(255,255,255,.04)');lg.addColorStop(1,'rgba(255,255,255,.16)');g.fillStyle=lg;g.fillRect(0,0,W,H)
   for(let i=0;i<4;i++){const x=W*(.45+r()*.5),y=H*(.15+r()*.7);for(let k=1;k<5;k++){g.strokeStyle=`rgba(255,255,255,${.2-.04*k})`;g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,H*.06*k,H*.035*k,0,0,6.283);g.stroke()}}
   const pad=(x,y,R,rot)=>{const pg=g.createRadialGradient(x-R*.3,y-R*.3,0,x,y,R);pg.addColorStop(0,'rgba(255,255,255,.75)');pg.addColorStop(1,'rgba(255,255,255,.3)');g.fillStyle=pg;g.beginPath();g.moveTo(x,y);g.arc(x,y,R,rot+.25,rot+6.03);g.closePath();g.fill()
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1.4;for(let k=0;k<9;k++){const aa=rot+.4+k*.65;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(aa)*R*.9,y+Math.sin(aa)*R*.9);g.stroke()}}
   pad(W*.93,H*.12,H*.14,2.2);pad(W*.82,H*.05,H*.08,1);pad(W*.97,H*.9,H*.16,3.8);pad(W*.84,H*.97,H*.09,5)}}
 function raw(motif,W,H){const s=document.createElement('canvas');s.width=W;s.height=H;const g=s.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H)
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'rgba(255,255,255,.03)');bg.addColorStop(1,'rgba(255,255,255,.1)');g.fillStyle=bg;g.fillRect(0,0,W,H)
  ;(MOT[motif]||MOT.column)(g,W,H,rng(hash(motif)));return g.getImageData(0,0,W,H).data}
 /* 点阵网格：每个点的位置 + 底图亮度 */
 const GRID={}
 function grid(motif,W,H){const key=motif+W+'x'+H;if(GRID[key])return GRID[key];const d=raw(motif,W,H),xs=[],ys=[],vs=[],cell=W/128
  for(let y=cell/2,row=0;y<H;y+=cell*.866,row++)for(let x=row%2?cell:cell/2;x<W;x+=cell){const xi=x|0,yi=y|0;let v=0;for(const [ox,oy] of [[0,0],[1,0],[0,1],[1,1]]){const i=(Math.min(H-1,yi+oy)*W+Math.min(W-1,xi+ox))*4;v+=d[i]}xs.push(x);ys.push(y);vs.push(v/1020)}
  return GRID[key]={xs,ys,vs:new Float32Array(vs),cell}}
 function dots(q,G,face,W,H,extra){const wh=face==='wht',rs=G.cell*.6
  q.fillStyle=wh?'#f1f0eb':'#0e0e0e';q.fillRect(0,0,W,H);q.fillStyle=wh?'#151515':'#efeeea';q.beginPath()
  for(let i=0;i<G.xs.length;i++){let v=G.vs[i];if(extra){const e=extra(G.xs[i],G.ys[i]);if(e>v)v=e}
   const rr=wh?rs*.74*Math.pow(Math.min(1,v),.85):rs*Math.sqrt(Math.min(1,v*1.08));if(rr<.45)continue;q.moveTo(G.xs[i]+rr,G.ys[i]);q.arc(G.xs[i],G.ys[i],rr,0,6.283)}q.fill()}
 const ART={}
 function art(motif,face,W,H){const key=motif+face+W+'x'+H;if(ART[key])return ART[key]
  const o=document.createElement('canvas');o.width=W;o.height=H;dots(o.getContext('2d'),grid(motif,W,H),face,W,H);return ART[key]=o}

 /* ---- 余额 ≥ 阈值的卡：卡面是水面，点阵鱼在游 ---- */
 const isRich=c=>{try{return avail(c)>=(+B().set.threshold||10000)}catch(e){return false}}
 const SWIM=new Set();let swimRaf=0,swimLast=0
 function mkFish(W,H,seed){const r=rng(seed),n=5,f=[];for(let i=0;i<n;i++){const L=H*(.2+r()*.16)*(i===0?1.35:1);f.push({x:W*(.5+r()*.42),y:H*(.15+r()*.7),a:r()*6.283,L,sp:H*(.045+r()*.035)*(i===0?.8:1),ph:r()*6,turn:0,tw:r()*9,lv:i===0?1:.72+r()*.22,spot:r()})}return f}
 function drawFish(m,f,t,k){/* m = 1/4 尺寸遮罩 */const N=12,pts=[];const wav=t*5.2+f.ph
  for(let i=0;i<=N;i++){const u=i/N,back=u*f.L,off=Math.sin(wav-u*3.4)*f.L*.09*Math.pow(u,1.4)
   pts.push([(f.x-Math.cos(f.a)*back-Math.sin(f.a)*off)*k,(f.y-Math.sin(f.a)*back+Math.cos(f.a)*off)*k])}
  const v=Math.round(255*f.lv);m.fillStyle=`rgb(${v},${v},${v})`
  for(let i=0;i<N;i++){const u=i/N,w=f.L*k*(.16*Math.pow(Math.sin(Math.PI*Math.min(1,(u+.12)*.95)),.8))*(1-u*.55);m.beginPath();m.arc(pts[i][0],pts[i][1],Math.max(.6,w),0,6.283);m.fill()}
  const [tx,ty]=pts[N],[px,py]=pts[N-2],ta=Math.atan2(ty-py,tx-px),tl=f.L*k*.28,sw=Math.sin(wav-3.6)*.5
  m.beginPath();m.moveTo(px,py);m.lineTo(tx+Math.cos(ta+.55+sw)*tl,ty+Math.sin(ta+.55+sw)*tl);m.lineTo(tx+Math.cos(ta)*tl*.45,ty+Math.sin(ta)*tl*.45);m.lineTo(tx+Math.cos(ta-.55+sw)*tl,ty+Math.sin(ta-.55+sw)*tl);m.closePath();m.fill()
  const [hx,hy]=pts[3],fa=Math.sin(wav*.8)*.35;m.globalAlpha=.75;for(const s of [-1,1]){m.beginPath();m.ellipse(hx+Math.cos(f.a+s*2.1)*f.L*k*.12,hy+Math.sin(f.a+s*2.1)*f.L*k*.12,f.L*k*.11,f.L*k*.04,f.a+s*(2.3+fa),0,6.283);m.fill()}m.globalAlpha=1
}
 function swimStep(o,t,dt){const {W,H,fish}=o
  for(const f of fish){f.tw+=dt;if(f.tw>2.5+Math.random()*3){f.tw=0;f.turn=(Math.random()-.5)*1.1}
   const mx=W*.7,my=H*.48,toC=Math.atan2(my-f.y,mx-f.x),far=Math.hypot((f.x-mx)*1.2,f.y-my)>W*.36;let da=(far?Math.atan2(Math.sin(toC-f.a),Math.cos(toC-f.a))*.9:f.turn)*dt;f.a+=da
   f.x+=Math.cos(f.a)*f.sp*dt;f.y+=Math.sin(f.a)*f.sp*dt}
  const k=.25,m=o.mask;m.fillStyle='#000';m.fillRect(0,0,o.mw,o.mh);for(const f of fish)drawFish(m,f,t,k)
  const d=m.getImageData(0,0,o.mw,o.mh).data,mw=o.mw,mh=o.mh
  dots(o.q,o.G,o.face,W,H,(x,y)=>{const xi=Math.min(mw-1,(x*k)|0),yi=Math.min(mh-1,(y*k)|0);return d[(yi*mw+xi)*4]/255})}
 /* 只画在屏幕上的卡；页面隐藏时整个循环停下，回来再续（各卡自己的时间 o.t 不跳） */
 const swimIO=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{for(const e of es){const o=e.target.__swim;if(o)o.vis=e.isIntersecting}swimWake()}):null
 function swimWake(){if(!swimRaf&&SWIM.size&&!window.__bkStill&&!document.hidden){swimLast=0;swimRaf=requestAnimationFrame(swimLoop)}}
 document.addEventListener('visibilitychange',swimWake)
 function swimLoop(ts){swimRaf=0;if(document.hidden){swimLast=0;return}const now=ts/1000,dt=Math.min(.05,swimLast?now-swimLast:.016);swimLast=now;let any=false
  for(const o of SWIM){if(!o.cv.isConnected){SWIM.delete(o);if(swimIO)swimIO.unobserve(o.cv);continue}if(o.vis===false)continue;any=true;if(o.frozen())continue;o.t+=dt;swimStep(o,o.t,dt)}
  if(any&&SWIM.size&&!(window.__bkStill))swimRaf=requestAnimationFrame(swimLoop);else swimLast=0}
 function addSwim(cv,c){const W=cv.width,H=cv.height,mw=Math.ceil(W*.25),mh=Math.ceil(H*.25),mc=document.createElement('canvas');mc.width=mw;mc.height=mh
  const o={cv,q:cv.getContext('2d'),G:grid('pond',W,H),face:c.face,W,H,mask:mc.getContext('2d',{willReadFrequently:true}),mw,mh,fish:mkFish(W,H,hash(c.id)),t:(hash(c.id)%100)/10,frozen:()=>cv.closest('.cd')?.classList.contains('frz')}
  for(let i=0;i<40;i++)swimStep(o,o.t+=.05,.05);SWIM.add(o);if(swimIO){cv.__swim=o;swimIO.observe(cv)}if(!swimRaf&&!window.__bkStill)swimRaf=requestAnimationFrame(swimLoop)}

 /* ================= 卡片 DOM ================= */
 let CW=350,CH=220
 function cardEl(c){const e=document.createElement('div');e.className='cd '+c.face+(c.fz?' frz':'');e.dataset.id=c.id
  e.innerHTML=`<canvas class="art"></canvas><canvas class="ice"></canvas><div class="cf"><div class="t1"><b>银行</b><span>${esc(cardLabel(c))}</span></div><div class="mid"><i class="chip"></i><svg class="nfc" viewBox="0 0 24 24"><path d="M8 8.5a5 5 0 0 1 0 7M11.5 6a8.5 8.5 0 0 1 0 12M15 3.5a12 12 0 0 1 0 17"/></svg></div><div class="no">${c.pre} **** ${c.tail}</div><div class="t2"><span>${esc(holder(c))}</span><span class="mono">${cardSub(c)} · 12/29</span></div></div><i class="fzb">已冻结</i>`
  const cv=e.querySelector('.art'),W=Math.round(CW*2),H=Math.round(CH*2);cv.width=W;cv.height=H;if(isRich(c)){e.classList.add('rich');addSwim(cv,c)}else cv.getContext('2d').drawImage(art(c.motif==='eye'?'moon':c.motif,c.face,W,H),0,0)
  const ic=e.querySelector('.ice');ic.width=W/2|0;ic.height=H/2|0;if(c.fz)frost(ic,1,hash(c.id))
  return e}

 /* ---- 结冰：边缘向内爬的冰花 + 雾面 ---- */
 const FERN={}
 function fern(W,H,seed){const k=W+'x'+H+seed;if(FERN[k])return FERN[k];const r=rng(seed),segs=[],pts=[]
  for(let i=0;i<84;i++){const e=i%4,t=r();let x,y,a;if(e===0){x=t*W;y=0;a=Math.PI/2}else if(e===1){x=W;y=t*H;a=Math.PI}else if(e===2){x=t*W;y=H;a=-Math.PI/2}else{x=0;y=t*H;a=0}
   const st=[[x,y,a+(r()-.5)*.9,r()*.3,8+r()*16,1]];while(st.length){let [px,py,pa,t0,n,w]=st.pop();for(let s=0;s<n;s++){const L=2.5+r()*2.5,nx=px+Math.cos(pa)*L,ny=py+Math.sin(pa)*L;segs.push([px,py,nx,ny,t0+s*.03,w]);px=nx;py=ny;pa+=(r()-.5)*.35
    if(r()<.16&&n-s>5&&segs.length<4000)st.push([px,py,pa+(r()<.5?-1:1)*(.9+r()*.3),t0+s*.03,(n-s)*.5,w*.7])}}}
  for(let i=0;i<260;i++)pts.push([r()*W,r()*H,r()*.9+.1,r()])
  return FERN[k]={segs,pts}}
 function frost(cv,p,seed){const g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);if(p<=0)return;const f=fern(W,H,seed),m=Math.min(W,H)
  const d=m*(.08+.3*p),a=Math.min(1,p*1.1)
  ;[[0,0,0,d],[0,H,0,H-d],[0,0,d,0],[W,0,W-d,0]].forEach(([x0,y0,x1,y1])=>{const lg=g.createLinearGradient(x0,y0,x1,y1);lg.addColorStop(0,`rgba(250,250,248,${.92*a})`);lg.addColorStop(.45,`rgba(250,250,248,${.4*a})`);lg.addColorStop(1,'rgba(250,250,248,0)');g.fillStyle=lg;g.fillRect(0,0,W,H)})
  g.fillStyle=`rgba(236,238,236,${.24*a})`;g.fillRect(0,0,W,H)
  g.lineCap='round';for(const [x0,y0,x1,y1,t,w] of f.segs){if(t>p*1.25)continue;g.strokeStyle=`rgba(255,255,255,${Math.min(.62,(p*1.25-t)*4)})`;g.lineWidth=w*.75;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
  for(const [x,y,s,t] of f.pts){const ed=Math.min(x,y,W-x,H-y)/m;if(ed>p*.45)continue;g.fillStyle=`rgba(255,255,255,${.85*s})`;g.beginPath();g.arc(x,y,.4+s*.9,0,6.283);g.fill()}}
 function cracks(cv,q,seed){const g=cv.getContext('2d'),W=cv.width,H=cv.height,r=rng(seed+7);const cx=W*(.35+r()*.3),cy=H*(.35+r()*.3)
  g.lineJoin='round';for(let i=0;i<9;i++){let a=i/9*6.283+r()*.4,x=cx,y=cy;const n=14+r()*10|0;g.beginPath();g.moveTo(x,y);for(let s=0;s<n*q;s++){a+=(r()-.5)*.7;x+=Math.cos(a)*9;y+=Math.sin(a)*9;g.lineTo(x,y)}
   g.strokeStyle='rgba(20,22,22,.9)';g.lineWidth=1.8;g.stroke();g.strokeStyle='rgba(255,255,255,1)';g.lineWidth=.8;g.translate(.8,.8);g.stroke();g.setTransform(1,0,0,1,0,0)}}
 function icicles(host,on){let w=host.querySelector('.icl');if(!w){w=document.createElement('div');w.className='icl';host.appendChild(w);const r=rng(7)
   let h='';for(let i=0;i<13;i++){const wd=4+r()*7,ht=8+r()*24;h+=`<i style="left:${(i+.3+r()*.4)/13*100}%;width:${wd}px;height:${ht}px;transition-delay:${(r()*.7).toFixed(2)}s"></i>`}w.innerHTML=h}
  return w}

 /* ================= 根与页面栈 ================= */
 let root=null,stage=null,tmr=0
 const ic={back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
  eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  eyeOff:'<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><path d="M4 4l16 16"/></svg>',
  bell:'<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
  chev:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'}
 const GI={kinReq:'<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17M12 21v-3M9.5 2.8l2.5 2.4 2.5-2.4"/>',kinGive:'<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17M14 14.5h3.5M15.8 12.8v3.4"/>',pay:'<path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/>',wm:'<path d="M4 19V11m5.3 8V7m5.4 12v-6M20 19V4"/>',demand:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5v4.5l3 2"/>',term:'<rect x="5" y="4" width="14" height="16" rx="3"/><path d="M9 9h6M9 13h6M9 17h3"/>',
  fund:'<path d="M3 17l5-6 4 3 4-6 5 5"/>',gold:'<path d="M4 18l3-7h10l3 7Z M9 11l2-5h2l2 5"/>',co:'<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',allow:'<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M12 11v4"/>',
  loan:'<path d="M6 3.5h9l3 3V20.5H6Z"/><path d="M9 10h6M9 14h6M9 18h3"/>',scratch:'<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M7 14l3-3 2 2 4-4"/>'}
 const svg=p=>`<svg viewBox="0 0 24 24">${p}</svg>`
 window.scOpenBank=function(view,opt){const vp=VP();if(!vp)return
  B();tick(true)
  if(!root||!root.isConnected){root=document.createElement('div');root.className='xbk';vp.appendChild(root)
   root.innerHTML=`<div class="xbk-stage"><div class="vw home"></div></div><div class="xbk-dim"></div><div class="xbk-sheet glass"><i class="grab"></i><div class="sb"></div></div>`
   stage=root.querySelector('.xbk-stage');sizeCards();home();sheetDrag();requestAnimationFrame(()=>root.classList.add('on'))
   clearInterval(tmr);tmr=setInterval(()=>{if(!root||!root.isConnected){clearInterval(tmr);return}live()},1000)}
  else{closeSheet(true);while(stack.length)popNow();home()}
  if(view)route(view,opt)}
 function sizeCards(){const w=root.getBoundingClientRect().width||390;CW=Math.round(Math.min(360,w-40));CH=Math.round(CW/1.586);root.style.setProperty('--cw',CW+'px');root.style.setProperty('--ch',CH+'px')}
 function route(v,opt){v=String(v);if(v.startsWith('card:')){const id=v.slice(5);const c=card(id);if(!c)return;setTimeout(()=>openCard(id),opt&&opt.instant?0:500);return}
  if(v.startsWith('fund:')){openWealth('fund',true);openFund(v.slice(5));return}
  if(v==='wealth')return openWealth(null);if(['demand','term','co','fund','gold','allow','loan','scratch'].includes(v))return openWealth(v,true)
  if(v==='set')return openSet();if(v==='msg')return openMsg();if(v==='pay')return paySheet()}
 function close(){if(!root)return;const r=root;root=null;clearInterval(tmr);r.classList.remove('on');setTimeout(()=>r.remove(),380)}
 function toast(t){if(!root)return;const e=document.createElement('div');e.className='xbk-toast glass';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),2100)}
 const stack=[]
 function push(title,render,o={}){const el=document.createElement('div');el.className='vw pg out'+(o.fade?' fade':'');el.innerHTML=`<div class="hdr"><button class="rb glass bk">${ic.back}</button><b>${esc(title)}</b><span class="hr">${o.right||''}</span></div><div class="bd"></div>`
  stage.appendChild(el);const prev=(stack[stack.length-1]||{}).el||stage.querySelector('.home');stack.push({el,render,o});el.querySelector('.bk').onclick=()=>pop()
  render(el.querySelector('.bd'),el);el.offsetWidth;el.classList.remove('out');prev.classList.add('back');return el}
 function pop(){const it=stack.pop();if(!it)return;if(it.o.onPop&&it.o.onPop(it)===false){return}const prev=stack[stack.length-1];(prev?prev.el:stage.querySelector('.home')).classList.remove('back');it.el.classList.add('out');setTimeout(()=>it.el.remove(),460);rerender()}
 function popNow(){const it=stack.pop();it&&it.el.remove();stage.querySelector('.home').classList.remove('back')}
 function rerender(){home();stack.forEach(s=>{if(s.o.keep)return;const bd=s.el.querySelector('.bd');const st=bd.scrollTop;s.render(bd,s.el);bd.scrollTop=st})}
 const refresh=()=>{save();rerender()}

 /* ================= 首页 ================= */
 const txIcon=t=>t.cat==='role'?'亲':t.cat==='food'?'食':t.cat==='trip'?'行':t.cat==='home'?'住':t.cat==='pay'?'薪':t.cat==='fun'?'乐':t.cat==='inner'?'转':'购'
 function txRows(list){if(!list.length)return '<div class="empty">暂无记录</div>';return list.map(t=>{const c=card(t.card);return `<div class="tx"><i class="ti">${txIcon(t)}</i><div class="tm"><b>${esc(t.title)}</b><small>${ft(t.ts)}${c?' · 尾号 '+c.tail:''}</small></div><em class="${t.amt>0?'in':''}">${t.amt?sg(t.amt):''}</em></div>`}).join('')}
 function home(){const el=stage.querySelector('.home'),b=B(),cs=cardsShown(),hid=b.hide,ys=yday(),unread=b.inbox.some(x=>!x.read)
  const st=el.querySelector('.scr')?el.querySelector('.scr').scrollTop:0
  const grid=[['pay','转账付款'],['wm','理财'],['demand','零钱活期'],['term','定期存单'],['fund','基金'],['gold','黄金积存'],['co','共同储蓄'],['allow','零花钱'],['loan','借款'],['scratch','刮刮卡']]
  const GAP=58
  el.innerHTML=`<div class="top"><button class="rb glass bk">${ic.back}</button><div class="tt"><b>银行</b><span class="mono">BANK</span></div><div class="rr"><button class="rb glass bell">${ic.bell}${unread?'<i class="nd"></i>':''}</button><button class="rb glass gs">${ic.gear}</button></div></div><div class="scr">
   <div class="asset"><div class="al"><span>总资产（元）</span><button class="eyeb">${hid?ic.eyeOff:ic.eye}</button></div><div class="big" data-live="total">${hid?'****':fm(total())}</div>
    <div class="sub"><div><small>昨日收益</small><em>${hid?'**':sg(ys)}</em></div><div><small>本月支出</small><em>${hid?'**':fm(monthSpend())}</em></div><div><small>零钱活期</small><em data-live="demandS">${hid?'**':fm(demandLive())}</em></div></div></div>
   <div class="gh"><span>我的卡</span><span class="mono">CARDS · ${z(cs.length)}</span></div>
   <div class="stack" style="height:${(cs.length-1)*GAP+CH}px"></div>
   <div class="kinbar"><button data-kin="req"><i>${svg(GI.kinReq)}</i><span>申请亲属卡</span></button><button data-kin="give"><i>${svg(GI.kinGive)}</i><span>给 TA 开通亲属卡</span></button></div>
   ${kinPending().map(r=>`<button class="kinrow blk" data-kr="${esc(r.id)}"><span class="kdots"><i></i><i></i><i></i></span><span>亲属卡申请已发送 · 等待 ${esc(cname(r.charId))} 回复</span></button>`).join('')}
   <div class="grid blk">${grid.map(([k,n])=>`<button data-g="${k}"><i>${svg(GI[k])}</i><span>${n}</span></button>`).join('')}</div>
   <div class="gh"><span>收支明细</span><span class="mono">RECENT</span></div>
   <div class="list blk">${txRows(b.tx.slice(0,8))}</div><div class="foot mono">SC BANK · 仅为虚构 · ${fd(Date.now())}</div></div>`
  const sk=el.querySelector('.stack');cs.forEach((c,i)=>{const e=cardEl(c);e.style.top=i*GAP+'px';e.style.zIndex=i+1;e.onclick=()=>openCard(c.id);sk.appendChild(e)})
  el.querySelector('.bk').onclick=close;el.querySelector('.gs').onclick=openSet;el.querySelector('.bell').onclick=openMsg
  el.querySelector('.eyeb').onclick=()=>{b.hide=!b.hide;save();home()}
  el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{const k=x.dataset.g;if(k==='pay')paySheet();else if(k==='wm')openWealth(null);else openWealth(k,true)})
  el.querySelectorAll('[data-kin]').forEach(x=>x.onclick=()=>x.dataset.kin==='req'?kinReqSheet():kinGiveSheet())
  el.querySelectorAll('[data-kr]').forEach(x=>x.onclick=()=>{const r=B().kinReq.find(q=>q.id===x.dataset.kr);if(r)pendSheet(r)})
  el.querySelector('.scr').scrollTop=st
  if(!shOpen&&!stack.length){const nb=cs.filter(c=>c.born);if(nb.length){nb.forEach(c=>delete c.born);save();setTimeout(()=>nb.forEach(c=>bornFX(c.id)),80)}}}
 function live(){if(!root)return;const b=B();if(b.hide)return;root.querySelectorAll('[data-live]').forEach(e=>{const k=e.dataset.live;e.textContent=k==='total'?fm(total()):k==='demandS'?fm(demandLive()):k==='demand'?fm(demandLive(),4):k==='demandToday'?'+'+fm(B().demand.bal*RATE.demand/100*((Date.now()-new Date().setHours(0,0,0,0))/YEAR),4):e.textContent})}

 /* ================= 卡片详情（共享元素转场） ================= */
 const S_DET=.8
 function openCard(id,anim){const c=card(id);if(!c||!root)return;const homeCard=stage.querySelector(`.home .cd[data-id="${id}"]`)
  let detCard=null,slot=null
  const el=push(c.type==='my'?'储蓄卡':'亲属卡',(bd,pg)=>{detail(bd,c);detCard=bd.querySelector('.slot .cd');slot=bd.querySelector('.slot')},{fade:1,keep:0,onPop:it=>{flyBack(it,id);return false}})
  const fx=anim||c.fx;c.fx=null;save()
  // 动画前的状态
  const real=el.querySelector('.slot .cd');if(fx==='freeze'){real.classList.remove('frz');frost(real.querySelector('.ice'),0,0);el.querySelector('.slot').classList.remove('frozen')}
  if(fx==='thaw'){real.classList.add('frz');frost(real.querySelector('.ice'),1,hash(c.id));el.querySelector('.slot').classList.add('frozen');icicles(el.querySelector('.slot')).classList.add('on')}
  if(!homeCard){afterFly();return}
  const rr=root.getBoundingClientRect(),r0=homeCard.getBoundingClientRect(),sl=el.querySelector('.slot').getBoundingClientRect()
  const fl=cardEl(c);fl.classList.add('fly');if(fx==='freeze'){fl.classList.remove('frz');frost(fl.querySelector('.ice'),0,0)}if(fx==='thaw')fl.classList.add('frz');fl.style.left=(r0.left-rr.left)+'px';fl.style.top=(r0.top-rr.top)+'px';root.appendChild(fl);real.style.visibility='hidden';homeCard.style.visibility='hidden'
  const dx=(sl.left+sl.width/2)-(r0.left+r0.width/2),dy=(sl.top+sl.height/2)-(r0.top+r0.height/2)
  const a=fl.animate([{transform:'translate(0,0) rotate(0) scale(1)'},{transform:`translate(${dx}px,${dy}px) rotate(90deg) scale(${S_DET})`}],{duration:620,easing:'cubic-bezier(.3,.7,.15,1)',fill:'forwards'})
  let landed=false;const land=()=>{if(landed)return;landed=true;real.style.visibility='';fl.remove();afterFly()};a.onfinish=land;setTimeout(land,760)
  function afterFly(){if(fx==='freeze')setTimeout(()=>freezeFX(el.querySelector('.slot'),true),150);if(fx==='thaw')setTimeout(()=>freezeFX(el.querySelector('.slot'),false),150)}}
 function flyBack(it,id){const pg=it.el,real=pg.querySelector('.slot .cd');stage.querySelector('.home').classList.remove('back');home();const hc=stage.querySelector(`.home .cd[data-id="${id}"]`);const c=card(id)
  if(!real||!hc||!c){pg.classList.add('out');setTimeout(()=>pg.remove(),460);return}
  const rr=root.getBoundingClientRect(),r0=hc.getBoundingClientRect(),sl=real.getBoundingClientRect()
  const fl=cardEl(c);fl.classList.add('fly');fl.style.left=(r0.left-rr.left)+'px';fl.style.top=(r0.top-rr.top)+'px';root.appendChild(fl);hc.style.visibility='hidden';real.style.visibility='hidden'
  const dx=(sl.left+sl.width/2)-(r0.left+r0.width/2),dy=(sl.top+sl.height/2)-(r0.top+r0.height/2)
  pg.classList.add('out')
  let done=false;const fin=()=>{if(done)return;done=true;hc.style.visibility='';fl.remove();pg.remove()};fl.animate([{transform:`translate(${dx}px,${dy}px) rotate(90deg) scale(${S_DET})`},{transform:'translate(0,0) rotate(0) scale(1)'}],{duration:560,easing:'cubic-bezier(.3,.7,.15,1)',fill:'forwards'}).onfinish=fin;setTimeout(fin,700)}
 function detail(bd,c){const b=B(),now=Date.now(),hid=b.hide,fz=c.fz,list=b.tx.filter(t=>t.card===c.id).slice(0,12)
  const lim=c.type!=='my'?kinLimit(c):0
  let stat=''
  if(fz){const by=fz.by==='me'?'你':cname(fz.by);const minLeft=fz.by==='me'?(fz.at+b.set.minFreezeH*HR-now):0
   stat=`<div class="frzbox blk"><div class="fl"><i class="dt off"></i><b>已冻结 · 付款会被拒绝</b></div><p class="rs"><span>${esc(by)}：</span>${esc(fz.reason||'没有说明')}</p>${fz.reply?`<p class="rp"><span>${esc(cname(c.charId||fz.by))}：</span>${esc(fz.reply)}</p>`:''}
    <div class="meta"><span>冻结于 ${ft(fz.at)}</span><span>${fz.until?'自动解冻 '+ft(fz.until):'无自动解冻时间'}</span></div>
    ${fz.by==='me'?`<button class="pill main act-un" ${minLeft>0?'disabled':''}>${minLeft>0?'最短冻结时长未到 · 还需 '+Math.ceil(minLeft/60e3)+' 分钟':'解冻此卡'}</button>`
     :fz.req?`<button class="pill ghost" disabled>已申请解冻 · 等待 ${esc(cname(fz.by))} 处理</button>${fz.reqReply?`<p class="rp"><span>${esc(cname(fz.by))}：</span>${esc(fz.reqReply)}</p>`:''}`:`<button class="pill main act-req">申请解冻</button>`}</div>`}
  const cool=c.type==='out'&&!fz&&c.cool>now
  const acts=c.type==='my'?[['pay','转账付款'],['inc','模拟入账']]:c.type==='in'?[['pay','用此卡付款']]:[...(fz?[]:[[cool?'cool':'frz',cool?`冷却中 · 还需 ${Math.ceil((c.cool-now)/HR)} 小时`:'冻结此卡']]),['lim','修改额度'],['spend','模拟消费']]
  bd.innerHTML=`<div class="slot${fz?' frozen':''}"></div>
   <div class="dh"><div class="nm"><i class="dt ${fz?'off':''}"></i><span>${esc(cardLabel(c))}</span><span class="mono">${c.pre} **** ${c.tail}</span></div>
    ${c.type==='my'?`<div class="big">${hid?'****':fm(c.bal)}</div><small>可用余额（元）</small>`:`<div class="big">${hid?'****':fm(avail(c))}</div><small>${c.type==='in'?'本月剩余额度':'对方本月剩余额度'} · 总额度 ${fm(lim,0)} · 已用 ${fm(c.used)} · 每月 1 日刷新</small><div class="bar"><i style="width:${Math.min(100,c.used/lim*100)}%"></i></div>`}</div>
   ${stat}
   ${fz&&fz.by!=='me'?'':`<div class="acts">${acts.map(([k,n])=>`<button class="pill ${k==='frz'||k==='pay'?'main':'ghost'}" data-a="${k}" ${k==='cool'?'disabled':''}>${n}</button>`).join('')}</div>`}
   <div class="gh"><span>本卡明细</span><span class="mono">${list.length} RECORDS</span></div><div class="list blk">${txRows(list)}</div>`
  const slot=bd.querySelector('.slot'),e=cardEl(c);slot.appendChild(e);e.style.transform=`translate(-50%,-50%) rotate(90deg) scale(${S_DET})`;if(fz)icicles(slot).classList.add('on')
  bd.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const k=x.dataset.a
   if(k==='pay')paySheet(c.id);if(k==='frz')myFreezeSheet(c);if(k==='lim')limitSheet(c)
   if(k==='inc'){const amt=12800;c.bal+=amt;addTx('my',cname(activeChar().id)+' 转入',amt,'role');save();notify(`大额入账 ¥${fm(amt)}`,`尾号 ${c.tail} 储蓄卡 · ${cname(activeChar().id)} 转入`,'card:my');refresh()}
   if(k==='spend'){const r=window.scBank.roleSpend(c.charId,Math.round(30+Math.random()*200),'便利店');toast(r.ok?`${cname(c.charId)} 用这张卡消费了 ¥${fm(r.amount)}`:'被拒绝：'+r.err)}})
  const un=bd.querySelector('.act-un');if(un)un.onclick=()=>{if(un.disabled)return;unfreeze(c.id,'me')}
  const rq=bd.querySelector('.act-req');if(rq)rq.onclick=()=>reqUnfreeze(c)}
 function detSlot(id){const it=stack[stack.length-1];if(!it)return null;const s=it.el.querySelector('.slot');return s&&s.querySelector(`.cd[data-id="${id}"]`)?s:null}
 /* 冻结 / 解冻 动画 */
 function freezeFX(slot,on){if(!slot)return;const cdv=slot.querySelector('.cd'),cv=cdv.querySelector('.ice'),seed=hash(cdv.dataset.id),icl=icicles(slot)
  if(on){slot.classList.add('frozen');cdv.classList.add('frz');icl.classList.remove('on','melt');const t0=performance.now(),D=2000
   const f=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,2.2);frost(cv,e,seed);if(p>.55&&!icl.classList.contains('on'))icl.classList.add('on');if(p<1)requestAnimationFrame(f);else drip(slot,icl,3)};requestAnimationFrame(f)
   cdv.animate([{transform:cdv.style.transform},{transform:cdv.style.transform+' scale(.985)'},{transform:cdv.style.transform}],{duration:500,delay:1700})}
  else{const t0=performance.now()
   const f=now=>{const q=Math.min(1,(now-t0)/520);frost(cv,1,seed);cracks(cv,q,seed);if(q<1)requestAnimationFrame(f);else melt()};requestAnimationFrame(f)
   cdv.animate([{transform:cdv.style.transform},{transform:cdv.style.transform+' translateX(-2px)'},{transform:cdv.style.transform+' translateX(2px)'},{transform:cdv.style.transform}],{duration:240,iterations:2})
   function melt(){cdv.classList.remove('frz');drip(slot,icl,14,true);const t1=performance.now(),D=1600,ics=[...icl.querySelectorAll('i')]
    const m=now=>{const p=Math.min(1,(now-t1)/D),e=p*p*(3-2*p);frost(cv,1-e*.75,seed);cracks(cv,1,seed);cv.style.opacity=String(1-e);ics.forEach((x,i)=>{x.style.transitionDelay='0s';x.style.transform=`scaleY(${Math.max(0,1-e*(1.2+i%3*.15))})`})
     if(p<1)requestAnimationFrame(m);else{slot.classList.remove('frozen');frost(cv,0,0);cv.style.opacity='';ics.forEach(x=>{x.style.transform='';x.style.transitionDelay=''});icl.classList.remove('on','melt')}};requestAnimationFrame(m)}}}
 function drip(slot,icl,n,all){const sr=slot.getBoundingClientRect(),cd=slot.querySelector('.cd').getBoundingClientRect(),ir=icl.querySelectorAll('i')
  for(let k=0;k<n;k++){const d=document.createElement('i');d.className='drop';let x,y
   if(!all||k<ir.length&&k%2===0){const t=ir[k%ir.length].getBoundingClientRect();x=t.left+t.width/2-sr.left;y=t.bottom-sr.top-2}else{x=cd.left-sr.left+Math.random()*cd.width;y=cd.top-sr.top+Math.random()*cd.height*.6}
   d.style.left=x+'px';d.style.top=y+'px';slot.appendChild(d);const fall=all?(cd.bottom-sr.top-y)+60+Math.random()*40:50+Math.random()*30
   d.animate([{transform:'translateY(0) scale(.4)',opacity:0},{transform:'translateY(4px) scale(1)',opacity:1,offset:.25},{transform:`translateY(${fall}px) scale(.9,1.2)`,opacity:0}],{duration:1100+Math.random()*700,delay:k*90+Math.random()*300,easing:'cubic-bezier(.5,0,.9,.6)',fill:'both'}).onfinish=()=>d.remove()}}

 /* ================= 冻结逻辑 ================= */
 function freezeByRole(cardId,reason,o={}){const b=B();const c=card(cardId||'my')||card('my');if(c.type==='out')return {ok:false,err:'这张卡是你给对方的'}
  const cid=o.charId||(c.type==='in'?c.charId:activeChar().id);if(!perm(cid).freeze)return {ok:false,err:'未授权该角色冻结'}
  const h=o.hours!=null?o.hours:b.set.autoUnH;c.fz={by:cid,reason:reason||'',at:Date.now(),until:h>0?Date.now()+h*HR:0,req:0};c.fx='freeze';save()
  const title=`尾号 ${c.tail} ${c.type==='my'?'储蓄卡':'亲属卡'}已被 ${cname(cid)} 冻结`
  if(root&&detSlot(c.id)){c.fx=null;rerender();const s=detSlot(c.id);const cd=s.querySelector('.cd');cd.classList.remove('frz');frost(cd.querySelector('.ice'),0,0);s.classList.remove('frozen');icicles(s).classList.remove('on');freezeFX(s,true);notify(title,reason,'card:'+c.id,true)}
  else{if(root)rerender();notify(title,reason,'card:'+c.id)}
  return {ok:true}}
 function unfreeze(cardId,by){const b=B(),c=card(cardId);if(!c||!c.fz)return {ok:false,err:'未冻结'};const wasMe=c.fz.by==='me';const who=c.fz.by;c.fz=null;if(c.type==='out'&&wasMe)c.cool=Date.now()+b.set.coolH*HR;c.fx='thaw';save()
  const s=root&&detSlot(c.id);if(s){c.fx=null;save();freezeFX(s,false);setTimeout(()=>{rerender()},1800)}
  if(!wasMe)notify(`尾号 ${c.tail} 已解冻`,`${cname(who)}：${pick(CANNED.thaw)}`,'card:'+c.id,!!s);else if(!s&&root)rerender()
  if(wasMe)toast(`已解冻 · ${b.set.coolH} 小时内不能再次冻结`)
  return {ok:true}}
 async function reqUnfreeze(c){c.fz.req=Date.now();save();rerender();toast(`已向 ${cname(c.fz.by)} 申请解冻`);const s=await roleLine(c.fz.by,`我申请解冻被你冻结的银行卡（尾号${c.tail}）。你冻结的理由是：${c.fz.reason||'无'}。`,'unreq');if(c.fz){c.fz.reqReply=s;save();rerender()}}
 function myFreezeSheet(c){const b=B(),now=Date.now();if(c.cool>now){toast('冷却中，暂时不能冻结');return}const mh=b.set.minFreezeH
  const opts=[1,3,12,24,72].filter(h=>h>=mh);if(!opts.includes(mh))opts.unshift(mh)
  form(`冻结 ${cname(c.charId)} 的亲属卡`,`尾号 ${c.tail} · 冻结后对方付款会被拒绝 · 最短 ${mh} 小时，解冻后 ${b.set.coolH} 小时内不能再次冻结`,[
   {k:'reason',t:'text',l:'冻结原因（必填）',ph:'比如：这个月花太多了'},{k:'h',t:'chips',l:'冻结时长',opts:opts.map(h=>[h,h<24?h+' 小时':h/24+' 天']),v:opts[0]}],'确认冻结',async v=>{
   if(!v.reason.trim())return '请填写冻结原因';c.fz={by:'me',reason:v.reason.trim(),at:Date.now(),until:Date.now()+v.h*HR};save();closeSheet()
   setTimeout(()=>{rerender();const s=detSlot(c.id);if(s){const cd=s.querySelector('.cd');cd.classList.remove('frz');frost(cd.querySelector('.ice'),0,0);s.classList.remove('frozen');icicles(s).classList.remove('on');freezeFX(s,true)}},420)
   const line=await roleLine(c.charId,`我把给你的亲属卡冻结了${v.h}小时，原因是：${v.reason}`,'myFreeze');if(c.fz){c.fz.reply=line;save();setTimeout(()=>{const s=detSlot(c.id);if(s)rerender()},2400)}})}
 function limitSheet(c){form('修改亲属卡额度',`${cname(c.charId)} 每月可用额度，每月 1 日刷新`,[{k:'v',t:'amt',l:'每月额度（元）',v:kinLimit(c)}],'保存',v=>{if(!(v.v>0))return '请输入额度';c.limit=+v.v;save();closeSheet();rerender()})}

 /* ================= 底部弹层（背景缩放压暗，可下拉） ================= */
 let shOpen=false,onShClose=null
 function sheet(html,mount,onClose){const sh=root.querySelector('.xbk-sheet'),sb=sh.querySelector('.sb');sb.innerHTML=html;sb.scrollTop=0;onShClose=onClose||null;root.classList.add('shon');root.style.setProperty('--sp',1);sh.style.transform='';shOpen=true;mount&&mount(sb);return sb}
 function closeSheet(inst){if(!root||!shOpen)return;shOpen=false;const sh=root.querySelector('.xbk-sheet');if(inst)root.classList.add('drag');root.classList.remove('shon');root.style.setProperty('--sp',0);sh.style.transform='';if(inst){root.offsetWidth;root.classList.remove('drag')}const f=onShClose;onShClose=null;f&&f()}
 function sheetDrag(){const sh=root.querySelector('.xbk-sheet'),sb=sh.querySelector('.sb'),dim=root.querySelector('.xbk-dim');dim.onclick=()=>closeSheet()
  let y0=null,dy=0,h=1,t0=0;sh.addEventListener('pointerdown',e=>{if(e.target.closest('input,textarea,button,canvas,.keys')&&!e.target.closest('.grab'))return;if(sb.scrollTop>0&&!e.target.closest('.grab'))return;y0=e.clientY;dy=0;h=sh.getBoundingClientRect().height;t0=performance.now();root.classList.add('drag')})
  sh.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);sh.style.transform=`translateY(${dy}px)`;root.style.setProperty('--sp',Math.max(0,1-dy/h).toFixed(3))})
  const end=()=>{if(y0==null)return;y0=null;root.classList.remove('drag');const v=dy/(performance.now()-t0);if(dy>h*.3||v>.6)closeSheet();else{sh.style.transform='';root.style.setProperty('--sp',1)}}
  sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end)}
 /* 通用表单弹层 */
 function form(title,sub,fields,btn,onOk){const sb=sheet(`<div class="shh"><b>${esc(title)}</b>${sub?`<p>${esc(sub)}</p>`:''}</div>${fields.map(f=>fieldHtml(f)).join('')}<div class="err"></div><button class="pill main ok wide">${esc(btn)}</button>`)
  const vals={};fields.forEach(f=>vals[f.k]=f.v!=null?f.v:'')
  sb.querySelectorAll('[data-f]').forEach(w=>{const f=fields.find(x=>x.k===w.dataset.f)
   if(f.t==='chips'||f.t==='seg')w.querySelectorAll('button').forEach(b=>b.onclick=()=>{w.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');vals[f.k]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;f.on&&f.on(vals[f.k],sb)})
   else{const i=w.querySelector('input,textarea');i.oninput=()=>{vals[f.k]=f.t==='amt'?+i.value:i.value;f.on&&f.on(vals[f.k],sb)}
    w.querySelectorAll('.q button').forEach(b=>b.onclick=()=>{i.value=b.dataset.v;i.oninput()})}})
  sb.querySelector('.ok').onclick=async()=>{const r=await onOk(vals,sb);if(r)sb.querySelector('.err').textContent=r};return sb}
 function fieldHtml(f){if(f.t==='chips'||f.t==='seg')return `<div class="fld"><label>${esc(f.l)}</label><div class="${f.t}" data-f="${f.k}">${f.opts.map(([v,n])=>`<button data-v="${v}" class="${v==f.v?'on':''}">${esc(n)}</button>`).join('')}</div></div>`
  if(f.t==='text')return `<div class="fld" data-f="${f.k}"><label>${esc(f.l)}</label><textarea placeholder="${esc(f.ph||'')}">${esc(f.v||'')}</textarea></div>`
  if(f.t==='line')return `<div class="fld" data-f="${f.k}"><label>${esc(f.l)}</label><input class="line" type="text" placeholder="${esc(f.ph||'')}" value="${esc(f.v||'')}"></div>`
  if(f.t==='pin')return `<div class="fld" data-f="${f.k}"><label>${esc(f.l)}</label><input type="password" inputmode="numeric" maxlength="6" placeholder="6 位数字"></div>`
  return `<div class="fld amt" data-f="${f.k}"><label>${esc(f.l)}</label><div class="ai"><span>¥</span><input type="number" inputmode="decimal" value="${f.v!=null&&f.v!==''?f.v:''}" placeholder="0.00"></div>${f.q?`<div class="q">${f.q.map(v=>`<button data-v="${v}">${v>=10000?v/10000+' 万':fm(v,0)}</button>`).join('')}</div>`:''}${f.hint?`<small>${esc(f.hint)}</small>`:''}</div>`}

 /* ================= 转账 / 付款 ================= */
 function paySheet(cardId){const b=B(),cs=cardsShown().filter(c=>c.type!=='out'),ch=chars()
  const payees=[...ch.map(c=>[c.id,short(c.name)]),['便利店','便利店'],['花店','花店'],['数码店','数码店']]
  let cur=cardId||'my'
  form('转账 / 付款',`单笔 ≥ ${fm(b.set.threshold,0)} 元时需要刷卡并输入支付密码`,[
   {k:'card',t:'chips',l:'付款卡',opts:cs.map(c=>[c.id,(c.type==='my'?'储蓄卡':cname(c.charId)+'给我')+' '+c.tail+(c.fz?' · 已冻结':'')]),v:cur},
   {k:'to',t:'chips',l:'收款方',opts:payees,v:payees[0][0]},
   {k:'amt',t:'amt',l:'金额',q:[52,520,1314,12000],hint:'可用 '+fm(avail(card(cur)))},
   {k:'note',t:'line',l:'备注（选填）',ph:''}],'下一步',(v)=>{const amt=+v.amt;if(!(amt>0))return '请输入金额';const c=card(v.card);const to=chars().find(x=>x.id===v.to);const payee=to?short(to.name):v.to
   if(amt>=b.set.threshold){closeSheet();setTimeout(()=>terminal({amount:amt,cardId:c.id,payee,note:v.note}),380);return}
   const r=pay({amount:amt,cardId:c.id,payee,note:v.note});if(!r.ok)return '付款失败：'+r.err;okSheet(amt,payee,c)})}
 function okSheet(amt,payee,c){sheet(`<div class="done"><i class="ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>付款成功</b><div class="big">¥ ${fm(amt)}</div><p>${esc(payee)} · 尾号 ${c.tail}</p><button class="pill ghost wide ok">完成</button></div>`,sb=>{sb.querySelector('.ok').onclick=()=>closeSheet()},()=>rerender())}

 /* ================= 大额刷卡终端 ================= */
 let T=null
 function terminal({amount,cardId='my',payee='',note=''}){const c=card(cardId);if(!c||!root)return
  const el=document.createElement('div');el.className='xbk-pos';const keys=['1','2','3','4','5','6','7','8','9','clr','0','del']
  el.innerHTML=`<div class="pz"><div class="pcard"></div><div class="dev"><i class="slotl"></i><div class="lights"><i class="y"></i><i class="g"></i><i class="r"></i></div><div class="lcdw"><canvas class="lcd"></canvas></div>
   <div class="keys">${keys.map(k=>`<button data-k="${k}">${k==='clr'?'清除':k==='del'?'←':k}</button>`).join('')}</div><span class="brand mono">SC · POS 80</span><i class="pslot"></i></div><div class="paper"><canvas></canvas></div></div>
   <div class="pact"><button class="pill ghost cx">取消</button></div>`
  root.appendChild(el);const pc=el.querySelector('.pcard'),ce=cardEl(c);ce.style.transform=`translate(-50%,-50%) rotate(90deg) scale(.5)`;pc.appendChild(ce)
  const L=el.querySelector('.lcd'),lights=el.querySelector('.lights'),dev=el.querySelector('.dev'),paper=el.querySelector('.paper')
  let pin='',state='insert',alive=true;T={el,state:()=>state,press:k=>press(k)}
  const light=(k,blink)=>{lights.querySelectorAll('i').forEach(i=>i.className=i.classList[0]);if(k){const i=lights.querySelector('.'+k);i.classList.add('lit');blink&&i.classList.add('blink')}}
  const show=(l1,l2)=>lcd(L,[l1,l2])
  const end=()=>{alive=false;T=null;el.classList.remove('on');setTimeout(()=>el.remove(),400);rerender()}
  el.querySelector('.cx').onclick=end
  requestAnimationFrame(()=>el.classList.add('on'));show('请插卡','¥ '+fm(amount));light('y')
  pc.animate([{transform:'translate(-50%,-260px)'},{transform:'translate(-50%,0)'}],{duration:900,delay:350,easing:'cubic-bezier(.3,.8,.25,1)',fill:'both'})
  ;(async()=>{await sleep(1250);if(!alive)return;state='read';show('读卡中…','请勿拔卡');light('y',1);await sleep(1600);if(!alive)return
   if(c.fz)return fail('卡片已冻结')
   state='pin';show('¥ '+fm(amount),'密码 ······');light('y')})()
  function press(k){if(state!=='pin')return;const b=el.querySelector(`[data-k="${k}"]`);b&&(b.classList.add('pr'),setTimeout(()=>b.classList.remove('pr'),140))
   if(k==='clr')pin='';else if(k==='del')pin=pin.slice(0,-1);else if(pin.length<6)pin+=k
   show('¥ '+fm(amount),'密码 '+'●'.repeat(pin.length)+'·'.repeat(6-pin.length));if(pin.length===6){state='proc';setTimeout(process,300)}}
  el.querySelectorAll('[data-k]').forEach(b=>b.onpointerdown=()=>press(b.dataset.k))
  async function process(){show('处理中…','请稍候');light('y',1);await sleep(1300);if(!alive)return
   const r=pay({amount,cardId,payee,note,pin});if(!r.ok)return fail(r.err)
   state='ok';light('g');show('交易成功','请取回凭条');el.querySelector('.cx').textContent='完成';el.classList.add('printing')
   const pcv=paper.querySelector('canvas');receipt(pcv,[['SC BANK  签购单',1],['————————————',0],['商户  '+(payee||'付款'),0],['卡号  '+c.pre+' **** '+c.tail,0],['类型  消费',0],['时间  '+ft(Date.now()),0],['————————————',0],['金额  ¥'+fm(amount),1],['',0],['持卡人签名 '+holder(c),0],['* * * 谢谢惠顾 * * *',0]])
   paper.animate([{height:'0px'},{height:paper.dataset.h+'px'}],{duration:2200,easing:'steps(22)',fill:'forwards'})
   pc.animate([{transform:'translate(-50%,0)'},{transform:'translate(-50%,-70px)'}],{duration:500,delay:600,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'forwards'})
   notify(`大额支出 ¥${fm(amount)}`,`尾号 ${c.tail} · ${payee||'付款'}`,'card:'+c.id,true)}
  async function fail(msg){state='err';light('r');show('ERROR',msg);dev.animate([0,-9,9,-7,7,-4,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:520,easing:'ease-out'})
   await sleep(450);pc.animate([{transform:'translate(-50%,0)'},{transform:'translate(-50%,-150px)',offset:.55},{transform:'translate(-50%,-118px)'}],{duration:700,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'forwards'});el.querySelector('.cx').textContent='关闭'}}
 /* 点阵字：LCD 与凭条共用 */
 function dotText(cv,lines,o){const dpr=2,Wc=cv.clientWidth||o.w,Hc=cv.clientHeight||o.h;cv.width=Wc*dpr;cv.height=Hc*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr)
  const pitch=o.pitch,cols=Math.floor(Wc/pitch),rows=Math.floor(Hc/pitch);const t=document.createElement('canvas');t.width=cols;t.height=rows;const q=t.getContext('2d');q.fillStyle='#000';q.textBaseline='top'
  lines.forEach((l,i)=>{const txt=Array.isArray(l)?l[0]:l,bold=Array.isArray(l)&&l[1];q.font=`${bold?700:500} ${o.fs}px "PingFang SC","Noto Sans SC","Hiragino Sans GB",sans-serif`;q.fillText(txt,o.px||1,(o.py||1)+i*o.lh)})
  const d=q.getImageData(0,0,cols,rows).data;g.fillStyle=o.bg;g.fillRect(0,0,Wc,Hc)
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const a=d[(y*cols+x)*4+3];const on=a>90;if(!on&&!o.ghost)continue;g.fillStyle=on?o.fg:o.ghost;g.beginPath();g.arc(x*pitch+pitch/2,y*pitch+pitch/2,pitch*.42,0,6.283);g.fill()}}
 function lcd(cv,lines){dotText(cv,lines,{pitch:2.3,fs:11,lh:13,py:2,px:2,bg:'#b9bca7',fg:'#23261e',ghost:'rgba(35,38,30,.07)'})}
 function receipt(cv,lines){const h=lines.length*15+20;cv.parentElement.dataset.h=h;cv.style.height=h+'px';dotText(cv,lines,{w:156,h,pitch:1.55,fs:8.5,lh:9.6,py:5,px:5,bg:'#fbfaf6',fg:'#3a3a38'})}

 /* ================= 理财 ================= */
 function openWealth(sub,direct){if(direct&&sub){return WM[sub]&&WM[sub]()}
  push('理财',bd=>{const b=B(),hid=b.hide,co=b.co[0],ln=b.loans.filter(l=>l.status==='open'),ac=activeChar()
   const items=[['demand','零钱活期',`<span data-live="demandS">${fm(demandLive())}</span>`,`年化 ${RATE.demand}% · 每秒计息 · 随存随取`],
    ['term','定期存单',fm(b.terms.reduce((s,t)=>s+termVal(t),0)),`${b.terms.length} 张 · 3/6/12 个月 · 最高 ${RATE.t12}%`],
    ['co','共同储蓄',co?Math.round(co.list.reduce((s,x)=>s+x.amt,0)/co.target*100)+'%':'—',co?`和 ${cname(co.charId)} · ${co.name}`:'和角色一起攒钱'],
    ['fund','基金',fm(fundVal()),`${Object.keys(b.funds.hold).length} 只持有 · 昨日 ${sg(Object.entries(b.funds.hold).reduce((s,[c,h])=>s+h.u*(price(fundOf(c),1)-price(fundOf(c),2)),0))}`],
    ['gold','黄金积存',fm(b.gold.g,3)+' 克',`今日金价 ¥${fm(price(GOLD))}/克`],
    ['allow','零花钱',ac.id?(allowOf(ac.id).on?fm(allowOf(ac.id).amt)+'/'+(allowOf(ac.id).cycle==='month'?'月':'周'):'未开启'):'—',ac.id?`${cname(ac.id)} 发放 · 亲属卡额度每月刷新`:'还没有角色'],
    ['loan','借款',ln.length?fm(ln.reduce((s,l)=>s+l.amt,0)):'无',ln.length?`${ln.length} 笔未还 · 最近 ${fdc(Math.min(...ln.map(l=>l.due)))} 到期`:'向角色借钱，写一张借条'],
    ['scratch','每日刮刮卡',b.scratch.day===dayIdx()&&b.scratch.done?'已刮':'1 次',b.scratch.day===dayIdx()&&b.scratch.done?`今日奖励 ¥${fm(b.scratch.prize)}`:'每天一张，奖励存入零钱']]
   bd.innerHTML=`<div class="wtop"><small>理财资产（元）</small><div class="big">${hid?'****':fm(demandLive()+b.terms.reduce((s,t)=>s+termVal(t),0)+fundVal()+goldVal()+coMine())}</div><div class="sub"><span>昨日收益 ${hid?'**':sg(yday())}</span></div></div>
    <div class="wl">${items.map(([k,n,v,s])=>`<button class="wi blk" data-w="${k}"><div><b>${n}</b><small>${s}</small></div><em>${hid&&k!=='scratch'?'**':v}</em>${ic.chev}</button>`).join('')}</div>`
   bd.querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>WM[x.dataset.w]())})}
 const spark=(cv,data,o={})=>{const W=cv.clientWidth||o.w||80,H=cv.clientHeight||o.h||28,dpr=2;cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);const mn=Math.min(...data),mx=Math.max(...data),k=(mx-mn)||1
  const nt=VP().classList.contains('night-mode'),ink=nt?'#e8e8e6':'#1f2120';const P=i=>[i/(data.length-1)*(W-4)+2,H-3-(data[i]-mn)/k*(H-6)]
  if(o.fill){g.beginPath();data.forEach((v,i)=>{const [x,y]=P(i);i?g.lineTo(x,y):g.moveTo(x,y)});g.lineTo(W-2,H);g.lineTo(2,H);const lg=g.createLinearGradient(0,0,0,H);lg.addColorStop(0,nt?'rgba(255,255,255,.12)':'rgba(0,0,0,.07)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fill()}
  g.beginPath();data.forEach((v,i)=>{const [x,y]=P(i);i?g.lineTo(x,y):g.moveTo(x,y)});g.strokeStyle=ink;g.lineWidth=o.lw||1;g.lineJoin='round';g.stroke();const [x,y]=P(data.length-1);g.fillStyle=nt?'#8fb59a':'#5f7f67';g.beginPath();g.arc(x,y,2.2,0,6.283);g.fill()}
 const WM={
  demand(){push('零钱活期',bd=>{const b=B()
   bd.innerHTML=`<div class="wtop"><small>零钱余额（元）· 每秒计息</small><div class="big tick" data-live="demand">${fm(demandLive(),4)}</div><div class="sub"><span>年化 ${RATE.demand}%</span><span>今日已赚 <b data-live="demandToday">+0.0000</b></span><span>万份收益 ${fm(10000*RATE.demand/100/365,4)}</span></div></div>
    <div class="acts"><button class="pill main" data-a="in">从储蓄卡存入</button><button class="pill ghost" data-a="out">取出到储蓄卡</button></div>
    <div class="gh"><span>说明</span></div><div class="blk note">随存随取，存入后立即开始按秒计息。定期到期、刮刮卡奖励都会转入零钱。</div>
    <div class="gh"><span>零钱记录</span></div><div class="list blk">${txRows(b.tx.filter(t=>/零钱/.test(t.title)).slice(0,10))}</div>`
   bd.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const isIn=x.dataset.a==='in',my=card('my')
    form(isIn?'存入零钱':'取出到储蓄卡',isIn?`储蓄卡可用 ${fm(my.bal)}`:`零钱可取 ${fm(demandLive())}`,[{k:'a',t:'amt',l:'金额',q:[100,1000,5000]}],isIn?'存入':'取出',v=>{const a=+v.a;if(!(a>0))return '请输入金额'
     tick(true);if(isIn){if(my.fz)return '储蓄卡已冻结';if(my.bal<a)return '储蓄卡余额不足';my.bal-=a;b.demand.bal+=a;addTx('my','存入零钱活期',-a,'inner')}else{if(b.demand.bal<a)return '零钱余额不足';b.demand.bal-=a;my.bal+=a;addTx('my','零钱活期取出',a,'inner')}
     save();closeSheet();toast(isIn?'已存入':'已取出');refresh()})})})},
  term(){push('定期存单',bd=>{const b=B(),now=Date.now()
   bd.innerHTML=`<div class="rates">${[[3,RATE.t3],[6,RATE.t6],[12,RATE.t12]].map(([m,r])=>`<div class="blk"><small>${m} 个月</small><b>${r}%</b></div>`).join('')}<div class="blk"><small>活期</small><b>${RATE.demand}%</b></div></div>
    <div class="acts"><button class="pill main nw">存一笔定期</button></div><div class="gh"><span>我的存单</span><span class="mono">${b.terms.length} CERTIFICATES</span></div>
    ${b.terms.length?b.terms.map(t=>{const e=termEnd(t),p=Math.min(1,(now-t.start)/(e-t.start));return `<div class="cert blk"><div class="r1"><b>¥ ${fm(t.amt)}</b><span class="mono">${t.m} MONTHS · ${t.rate}%</span></div><div class="bar"><i style="width:${p*100}%"></i></div><div class="r2"><span>${fd(t.start)} 存入</span><span>${fd(e)} 到期 · 还有 ${Math.max(0,Math.ceil((e-now)/DAY))} 天</span></div><div class="r3"><span>到期本息 ¥${fm(t.amt*(1+t.rate/100*t.m/12))}</span><button class="lnk" data-x="${t.id}">提前支取</button></div></div>`}).join(''):'<div class="empty blk">还没有定期存单</div>'}
    <div class="blk note">提前支取只按活期利率 ${RATE.demand}% 计息，本息转入零钱活期。</div>`
   bd.querySelector('.nw').onclick=()=>form('存一笔定期','从储蓄卡转入，到期本息自动转入零钱',[{k:'m',t:'seg',l:'期限',opts:[[3,'3 个月 · '+RATE.t3+'%'],[6,'6 个月 · '+RATE.t6+'%'],[12,'12 个月 · '+RATE.t12+'%']],v:6},{k:'a',t:'amt',l:'金额',q:[5000,10000,50000]}],'确认存入',v=>{const a=+v.a,my=card('my');if(!(a>0))return '请输入金额';if(my.fz)return '储蓄卡已冻结';if(my.bal<a)return '储蓄卡余额不足'
    my.bal-=a;b.terms.push({id:uid(),amt:a,m:v.m,rate:RATE['t'+v.m],start:Date.now()});addTx('my',`存入 ${v.m} 个月定期`,-a,'inner');save();closeSheet();toast('存单已生成');refresh()})
   bd.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>{const t=b.terms.find(q=>q.id===x.dataset.x);const v=t.amt*(1+RATE.demand/100*(Date.now()-t.start)/YEAR)
    sheet(`<div class="shh"><b>提前支取</b><p>只按活期 ${RATE.demand}% 计息，可得 ¥${fm(v)}（到期可得 ¥${fm(t.amt*(1+t.rate/100*t.m/12))}）</p></div><button class="pill main wide ok">确认支取到零钱</button><button class="pill ghost wide no">再想想</button>`,sb=>{sb.querySelector('.no').onclick=()=>closeSheet()
     sb.querySelector('.ok').onclick=()=>{tick(true);b.terms=b.terms.filter(q=>q!==t);b.demand.bal+=v;save();closeSheet();toast('已支取到零钱');refresh()}})})})},
  co(){push('共同储蓄',bd=>{const b=B();if(!b.co.length&&!chars().length){bd.innerHTML='<div class="empty blk">还没有角色，先在档案里创建一个角色再一起攒钱</div>';return}if(!b.co.length){const c=activeChar();b.co.push({id:uid(),charId:c.id,name:'一起攒的钱',target:10000,list:[],lastAuto:Date.now()})}
   bd.innerHTML=b.co.map(g=>{const got=g.list.reduce((s,x)=>s+x.amt,0),mine=g.list.filter(x=>x.who==='me').reduce((s,x)=>s+x.amt,0),p=Math.min(1,got/g.target)
    return `<div class="goal blk"><div class="r1"><b>${esc(g.name)}</b><span class="mono">WITH ${esc(cname(g.charId))}</span></div><div class="ring"><canvas data-p="${p}"></canvas><div><em>${Math.round(p*100)}%</em><small>¥${fm(got,0)} / ${fm(g.target,0)}</small></div></div>
     <div class="split"><div><small>我存入</small><b>¥${fm(mine)}</b></div><div><small>${esc(cname(g.charId))} 存入</small><b>¥${fm(got-mine)}</b></div></div>
     <div class="acts"><button class="pill main" data-d="${g.id}">我也存一笔</button><button class="pill ghost" data-e="${g.id}">修改目标</button></div></div>
     <div class="gh"><span>存入记录</span><span class="mono">${esc(cname(g.charId))} 会不定期存入</span></div><div class="list blk">${g.list.slice().reverse().map(x=>`<div class="tx"><i class="ti">${x.who==='me'?'我':esc(cname(x.who).slice(0,1))}</i><div class="tm"><b>${x.who==='me'?'我':esc(cname(x.who))} 存入</b><small>${ft(x.ts)}</small></div><em class="in">+${fm(x.amt)}</em></div>`).join('')||'<div class="empty">还没有存入</div>'}</div>`}).join('')
   bd.querySelectorAll('canvas[data-p]').forEach(cv=>ring(cv,+cv.dataset.p))
   bd.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const g=b.co.find(q=>q.id===x.dataset.d);form('存入共同储蓄',`${g.name} · 从储蓄卡转入`,[{k:'a',t:'amt',l:'金额',q:[100,520,1000]}],'存入',v=>{const a=+v.a,my=card('my');if(!(a>0))return '请输入金额';if(my.fz)return '储蓄卡已冻结';if(my.bal<a)return '余额不足';my.bal-=a;g.list.push({who:'me',amt:a,ts:Date.now()});addTx('my','共同储蓄 · '+g.name,-a,'inner');save();closeSheet();toast('已存入');refresh()})})
   bd.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{const g=b.co.find(q=>q.id===x.dataset.e);form('修改目标','',[{k:'n',t:'text',l:'目标名称',v:g.name},{k:'t',t:'amt',l:'目标金额',v:g.target}],'保存',v=>{if(!v.n.trim()||!(v.t>0))return '请填写完整';g.name=v.n.trim();g.target=+v.t;save();closeSheet();refresh()})})})},
  fund(){push('基金',bd=>{const b=B(),ac=activeChar()
   bd.innerHTML=`<div class="wtop"><small>基金市值（元）</small><div class="big">${b.hide?'****':fm(fundVal())}</div><div class="sub"><span>持有收益 ${sg(Object.entries(b.funds.hold).reduce((s,[c,h])=>s+h.u*(price(fundOf(c))-h.cost),0))}</span></div></div>
    ${ac.id?`<div class="blk tgl"><span>允许 ${esc(cname(ac.id))} 替我买入</span><button class="tg ${perm(ac.id).fund?'on':''}"></button></div>`:''}
    <div class="gh"><span>全部基金</span><span class="mono">NAV · DAILY</span></div>
    <div class="funds">${FUNDS.map(f=>{const p=price(f),ch=(p/price(f,1)-1)*100,h=b.funds.hold[f.c];return `<button class="fd blk" data-f="${f.c}"><div class="fn"><b>${f.n}</b><small><span class="mono">${f.c} · ${f.k}</span>${h?` · 持有 ¥${fm(h.u*p)}`:''}</small></div><canvas class="sp"></canvas><div class="fv"><b>${p.toFixed(4)}</b><small>${ch>=0?'+':''}${ch.toFixed(2)}%</small></div></button>`}).join('')}</div>
    <div class="gh"><span>交易记录</span></div><div class="list blk">${b.funds.log.slice(0,8).map(l=>`<div class="tx"><i class="ti">${l.by==='me'?'我':esc(cname(l.by).slice(0,1))}</i><div class="tm"><b>${l.by==='me'?'':esc(cname(l.by))+' 替你'}${l.amt>0?'买入':'卖出'} ${esc(fundOf(l.c).n)}</b><small>${ft(l.ts)}</small></div><em>${fm(Math.abs(l.amt))}</em></div>`).join('')||'<div class="empty">暂无</div>'}</div>`
   bd.querySelectorAll('.fd').forEach(x=>{spark(x.querySelector('canvas'),series(fundOf(x.dataset.f)).slice(-30));x.onclick=()=>openFund(x.dataset.f)})
   const tgb=bd.querySelector('.tg');if(tgb)tgb.onclick=()=>{b.set.perm[ac.id]={...perm(ac.id),fund:!perm(ac.id).fund};refresh()}})},
  gold(){push('黄金积存',bd=>{const b=B(),p=price(GOLD),ch=(p/price(GOLD,1)-1)*100,s=series(GOLD).slice(-60)
   bd.innerHTML=`<div class="wtop"><small>今日金价（元/克）</small><div class="big">${fm(p)}</div><div class="sub"><span>${ch>=0?'+':''}${ch.toFixed(2)}% 较昨日</span><span>60 日 ${fm(Math.min(...s))} – ${fm(Math.max(...s))}</span></div></div>
    <div class="blk chart"><canvas></canvas><div class="ax mono"><span>60 DAYS AGO</span><span>TODAY</span></div></div>
    <div class="split blk"><div><small>持有</small><b>${fm(b.gold.g,3)} 克</b></div><div><small>市值</small><b>¥${fm(goldVal())}</b></div><div><small>持仓均价</small><b>${fm(b.gold.cost)}</b></div></div>
    <div class="acts"><button class="pill main" data-a="buy">按克买入</button><button class="pill ghost" data-a="sell">卖出</button></div>`
   spark(bd.querySelector('.chart canvas'),s,{fill:1,lw:1.2})
   bd.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const buy=x.dataset.a==='buy'
    form(buy?'买入黄金':'卖出黄金',`今日 ¥${fm(p)}/克 · ${buy?'从储蓄卡扣款':'卖出款转入储蓄卡'}`,[{k:'g',t:'amt',l:'克数',q:[1,5,10],hint:buy?'储蓄卡可用 '+fm(card('my').bal):'可卖 '+fm(b.gold.g,3)+' 克'}],buy?'买入':'卖出',v=>{const g=+v.g,my=card('my'),amt=g*p;if(!(g>0))return '请输入克数'
     if(buy){if(my.fz)return '储蓄卡已冻结';if(my.bal<amt)return '余额不足';my.bal-=amt;b.gold.cost=(b.gold.cost*b.gold.g+amt)/(b.gold.g+g);b.gold.g+=g;addTx('my',`买入黄金 ${g} 克`,-amt,'inner')}
     else{if(b.gold.g<g)return '持有不足';b.gold.g-=g;my.bal+=amt;addTx('my',`卖出黄金 ${g} 克`,amt,'inner')}
     save();closeSheet();toast(buy?'已买入':'已卖出');refresh()})})})},
  allow(){push('零花钱',bd=>{const b=B(),now=Date.now()
   if(!chars().length){bd.innerHTML='<div class="empty blk">还没有角色</div>';return}
   bd.innerHTML=chars().map(c=>{const al=allowOf(c.id),last=b.allowLast[c.id]||now,per=al.cycle==='month'?30*DAY:7*DAY,kin=card('in_'+c.id)
    return `<div class="alw blk"><div class="r1"><b>${esc(short(c.name))} 给我的零花钱</b><span class="mono">${al.cycle==='month'?'MONTHLY':'WEEKLY'}</span></div><div class="big">¥ ${fm(al.amt)}<small> / ${al.cycle==='month'?'月':'周'}</small></div>
     <div class="r2"><span>${al.on?'下次发放 '+fdc(last+per):'已暂停'}</span><span>上次 ${fdc(last)}</span></div>
     ${kin?`<div class="kl"><div class="r2"><span>亲属卡 · 尾号 ${kin.tail} 本月已用 ¥${fm(kin.used)}</span><span>额度 ${fm(kinLimit(kin),0)}</span></div><div class="bar"><i style="width:${Math.min(100,kin.used/kinLimit(kin)*100)}%"></i></div><small>每月 1 日刷新额度</small></div>`:''}
     <div class="acts"><button class="pill ghost" data-s="${c.id}">修改</button></div></div>`}).join('')+`<div class="gh"><span>发放记录</span></div><div class="list blk">${txRows(b.tx.filter(t=>/零花钱/.test(t.title)).slice(0,10))}</div>`
   bd.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>allowSheet(x.dataset.s))})},
  loan(){push('借款',bd=>{const b=B(),now=Date.now()
   bd.innerHTML=`<div class="acts"><button class="pill main nw">向角色借钱</button></div>${b.loans.slice().reverse().map(l=>{const left=Math.ceil((l.due-now)/DAY)
    return `<div class="iou ${l.status}"><div class="ih"><b>借条</b><span class="mono">IOU · ${l.id.slice(-5).toUpperCase()}</span></div><p>今借到 <u>${esc(cname(l.charId))}</u> 人民币 <u>¥ ${fm(l.amt)}</u>${l.note?'，用于'+esc(l.note):''}，约定于 <u>${fd(l.due)}</u> 前归还。</p>
     <div class="if"><span>借款人 ${esc(me())}</span><span>${fd(l.ts)}</span></div>${l.status==='open'?`<div class="ia"><span class="mono">${left>=0?'还有 '+left+' 天到期':'已逾期 '+(-left)+' 天'}</span><button class="pill main" data-r="${l.id}">还款</button></div>`:`<i class="stamp">${l.status==='paid'?'已还清':'已免除'}</i>`}</div>`}).join('')||'<div class="empty blk">没有借款</div>'}`
   bd.querySelector('.nw').onclick=()=>{const cs=chars();if(!cs.length){toast('还没有角色');return}form('向角色借钱','写一张借条，钱会转入储蓄卡',[{k:'c',t:'chips',l:'向谁借',opts:cs.map(c=>[c.id,short(c.name)]),v:activeChar().id},{k:'a',t:'amt',l:'金额',q:[500,1000,3000]},{k:'d',t:'seg',l:'借多久',opts:[[7,'7 天'],[14,'14 天'],[30,'30 天']],v:14},{k:'n',t:'line',l:'用途（选填）'}],'写借条',v=>{const a=+v.a;if(!(a>0))return '请输入金额'
    b.loans.push({id:uid(),charId:v.c,amt:a,ts:Date.now(),due:Date.now()+v.d*DAY,status:'open',note:v.n.trim()});card('my').bal+=a;addTx('my',`${cname(v.c)} 借给我`,a,'role');save();closeSheet();notify(`${cname(v.c)} 借给你 ¥${fm(a)}`,`${v.d} 天后到期`,'loan',true);toast('借条已生成');refresh()})}
   bd.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{const l=b.loans.find(q=>q.id===x.dataset.r),my=card('my');sheet(`<div class="shh"><b>归还 ¥${fm(l.amt)}</b><p>从尾号 ${my.tail} 储蓄卡转给 ${esc(cname(l.charId))}</p></div><div class="err"></div><button class="pill main wide ok">确认还款</button>`,sb=>{sb.querySelector('.ok').onclick=()=>{const r=pay({amount:l.amt,cardId:'my',payee:cname(l.charId),note:'还款'});if(!r.ok){sb.querySelector('.err').textContent='还款失败：'+r.err;return}l.status='paid';save();closeSheet();toast('已还清');refresh()}})})})},
  scratch(){push('每日刮刮卡',bd=>{const b=B(),d=dayIdx();if(b.scratch.day!==d){const r=rng(hash('sc'+d)),P=[0.88,1.68,2.88,5.2,6.66,8.88,18.8,52];b.scratch={day:d,prize:P[Math.floor(r()*P.length)],done:false};save()}
   const s=b.scratch
   bd.innerHTML=`<div class="scr-card blk"><div class="sh1"><b>今日刮刮卡</b><span class="mono">${fd(Date.now())} · N° ${String(d%1000).padStart(3,'0')}</span></div><div class="sa"><div class="prize"><small>今日奖励</small><b>¥ ${fm(s.prize)}</b><span>${s.done?'已存入零钱活期':'刮开后自动存入零钱'}</span></div>${s.done?'':'<canvas class="coat"></canvas>'}</div><p class="tip">${s.done?'明天再来':'用手指刮开灰色区域'}</p></div>
    <div class="blk note">每天一张，0 点刷新。奖励存入零钱活期，随时可以取出。</div>`
   const cv=bd.querySelector('.coat');if(cv)requestAnimationFrame(()=>scratchSetup(cv,s))},{keep:1})}}
 function openFund(c){const f=fundOf(c);push(f.n,bd=>{const b=B(),p=price(f),h=b.funds.hold[c],s=series(f).slice(-90),ch=(p/price(f,1)-1)*100
  bd.innerHTML=`<div class="wtop"><small><span class="mono">${f.c} · ${f.k}</span> · ${f.kz}型 · 单位净值</small><div class="big">${p.toFixed(4)}</div><div class="sub"><span>${ch>=0?'+':''}${ch.toFixed(2)}% 日涨跌</span><span>近 90 日 ${((p/s[0]-1)*100).toFixed(2)}%</span></div></div>
   <div class="blk chart"><canvas></canvas><div class="ax mono"><span>90 DAYS AGO</span><span>TODAY</span></div></div>
   <div class="split blk"><div><small>持有份额</small><b>${h?fm(h.u):'0.00'}</b></div><div><small>市值</small><b>¥${h?fm(h.u*p):'0.00'}</b></div><div><small>持有收益</small><b>${h?sg(h.u*(p-h.cost)):'0.00'}</b></div></div>
   <div class="acts"><button class="pill main" data-a="buy">买入</button><button class="pill ghost" data-a="sell" ${h?'':'disabled'}>卖出</button></div>
   <div class="blk note">净值每天变动一次，为虚构数据。买入从储蓄卡扣款，卖出款转回储蓄卡。</div>`
  spark(bd.querySelector('.chart canvas'),s,{fill:1,lw:1.2})
  bd.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{if(x.disabled)return;const buy=x.dataset.a==='buy'
   form(buy?'买入 '+f.n:'卖出 '+f.n,buy?'储蓄卡可用 '+fm(card('my').bal):'可卖 '+fm(h.u)+' 份 · 约 ¥'+fm(h.u*p),[{k:'a',t:'amt',l:buy?'金额（元）':'份额',q:buy?[500,1000,5000]:[Math.floor(h.u/2),Math.floor(h.u)]}],buy?'买入':'卖出',v=>{const a=+v.a;if(!(a>0))return '请输入'
    if(buy){if(card('my').fz)return '储蓄卡已冻结';const e=buyFund(c,a);if(e)return e}else{if(a>h.u+1e-6)return '份额不足';h.u-=a;card('my').bal+=a*p;b.funds.log.unshift({ts:Date.now(),c,amt:-a*p,by:'me'});addTx('my','卖出 '+f.n,a*p,'inner');if(h.u<.01)delete b.funds.hold[c]}
    save();closeSheet();toast(buy?'已买入':'已卖出');refresh()})})})}
 function ring(cv,p){const S=96,dpr=2;cv.width=cv.height=S*dpr;cv.style.width=cv.style.height=S+'px';const g=cv.getContext('2d');g.scale(dpr,dpr);const nt=VP().classList.contains('night-mode')
  g.lineCap='round';g.lineWidth=5;g.strokeStyle=nt?'rgba(255,255,255,.1)':'rgba(0,0,0,.07)';g.beginPath();g.arc(S/2,S/2,40,0,6.283);g.stroke();g.strokeStyle=nt?'#e8e8e6':'#1f2120';g.beginPath();g.arc(S/2,S/2,40,-Math.PI/2,-Math.PI/2+6.283*p);g.stroke()
  const a=-Math.PI/2+6.283*p;g.fillStyle=nt?'#8fb59a':'#5f7f67';g.beginPath();g.arc(S/2+Math.cos(a)*40,S/2+Math.sin(a)*40,3.2,0,6.283);g.fill()}
 function allowSheet(cid){const al=allowOf(cid);form(`${cname(cid)} 的零花钱`,'由角色发放到你的储蓄卡',[{k:'cy',t:'seg',l:'发放周期',opts:[['week','每周'],['month','每月']],v:al.cycle},{k:'a',t:'amt',l:'每次金额',v:al.amt},{k:'k',t:'amt',l:'亲属卡每月额度',v:card('in_'+cid)?kinLimit(card('in_'+cid)):al.kinLimit},{k:'on',t:'seg',l:'状态',opts:[['1','发放中'],['0','暂停']],v:al.on?'1':'0'}],'保存',v=>{if(!(v.a>=0)||!(v.k>0))return '请填写金额'
  B().set.allow[cid]={...al,cycle:v.cy,amt:+v.a,kinLimit:+v.k,on:String(v.on)==='1'};const kc=card('in_'+cid);if(kc)kc.limit=+v.k;save();closeSheet();refresh()})}
 function scratchSetup(cv,s){const W=cv.clientWidth,H=cv.clientHeight,dpr=2;cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);const nt=VP().classList.contains('night-mode')
  g.fillStyle=nt?'#2c2d2d':'#cfcdc6';g.fillRect(0,0,W,H);g.fillStyle=nt?'#3d3e3e':'#bdbbb3';const r=rng(5);for(let y=3;y<H;y+=6)for(let x=(y/6|0)%2?6:3;x<W;x+=6){const v=.5+.5*Math.sin(x*.05+y*.04);g.beginPath();g.arc(x,y,1.1+v*.9,0,6.283);g.fill()}
  g.fillStyle=nt?'#8e918f':'#7d7b74';g.font='500 15px -apple-system,"PingFang SC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('刮 开',W/2,H/2-6);g.font='400 8px ui-monospace,Menlo,monospace';g.fillText('S C R A T C H',W/2,H/2+14)
  let down=false,n=0;const er=(e)=>{const rc=cv.getBoundingClientRect();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(e.clientX-rc.left,e.clientY-rc.top,16,0,6.283);g.fill();g.globalCompositeOperation='source-over';if(++n%6===0)check()}
  const check=()=>{const d=g.getImageData(0,0,cv.width,cv.height).data;let c=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(d[i]<40)c++}if(c/t>.5&&!s.done){s.done=true;tick(true);B().demand.bal+=s.prize;addTx('dm','刮刮卡奖励 · 存入零钱',s.prize,'inner');save();cv.style.transition='opacity .6s';cv.style.opacity=0;setTimeout(()=>{cv.remove();const tp=cv.ownerDocument&&root&&root.querySelector('.scr-card');if(tp){tp.querySelector('.prize span').textContent='已存入零钱活期';tp.querySelector('.tip').textContent='明天再来'}},620);toast(`¥${fm(s.prize)} 已存入零钱`)}}
  cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);er(e)};cv.onpointermove=e=>{if(down)er(e)};cv.onpointerup=()=>{down=false;check()}
  cv.__er=er}

 /* ================= 消息 ================= */
 function openMsg(){push('银行消息',bd=>{const b=B();bd.innerHTML=`<div class="list blk msgs">${b.inbox.map(m=>`<button class="tx" data-go="${esc(m.go||'')}"><i class="ti">${m.read?'·':'<i class="nd"></i>'}</i><div class="tm"><b>${esc(m.title)}</b><small>${esc(m.text||'')}${m.text?' · ':''}${ft(m.ts)}</small></div>${ic.chev}</button>`).join('')||'<div class="empty">暂无消息</div>'}</div>`
  bd.querySelectorAll('[data-go]').forEach(x=>x.onclick=()=>{const g=x.dataset.go;if(g)window.scOpenBank(g)});b.inbox.forEach(m=>m.read=true);save()},{keep:1})}

 /* ================= 设置 ================= */
 let setChar=''
 function openSet(){push('银行设置',bd=>{const b=B(),cs=chars();if(!setChar||!cs.find(c=>c.id===setChar))setChar=activeChar().id;const p=perm(setChar),s=b.set
  const tg=(k,n,sub)=>`<div class="row"><span>${n}${sub?`<small>${sub}</small>`:''}</span><button class="tg ${p[k]?'on':''}" data-p="${k}"></button></div>`
  const stp=(k,n,sub,u)=>`<div class="row"><span>${n}${sub?`<small>${sub}</small>`:''}</span><div class="step"><button data-s="${k}" data-d="-1">−</button><b>${s[k]}${u}</b><button data-s="${k}" data-d="1">+</button></div></div>`
  bd.innerHTML=`${cs.length?'':'<div class="blk note">还没有角色。创建角色后，可以在这里设置 TA 的权限和零花钱。</div>'}${cs.length?`<div class="gh"><span>角色权限</span><span class="mono">PERMISSIONS</span></div><div class="chips cs">${cs.map(c=>`<button data-c="${c.id}" class="${c.id===setChar?'on':''}">${esc(short(c.name))}</button>`).join('')}</div>
   <div class="grp blk">${tg('freeze','可以冻结我的卡','储蓄卡和 TA 给我的亲属卡')}${tg('fund','可以替我买基金','不定期从储蓄卡买入')}${tg('remind','提醒我还款','借款到期前 2 天')}${tg('forgive','可以免除借款','逾期后可能直接免除')}</div>`:''}
   <div class="gh"><span>冻结规则</span><span class="mono">FREEZE</span></div>
   <div class="grp blk">${stp('minFreezeH','我冻结角色 · 最短时长','冻结后这段时间内不能手动解冻',' 小时')}${stp('coolH','解冻后冷却','冷却期内不能再次冻结',' 小时')}${stp('autoUnH','角色冻结我 · 自动解冻','0 表示不自动解冻',' 小时')}</div>
   <div class="gh"><span>大额交易</span><span class="mono">LARGE AMOUNT</span></div>
   <div class="grp blk"><div class="row"><span>刷卡阈值<small>单笔达到该金额需刷卡输密码</small></span><div class="ai sm"><span>¥</span><input type="number" class="thr" value="${s.threshold}"></div></div><button class="row lk pinb"><span>修改支付密码<small>6 位数字</small></span>${ic.chev}</button></div>
   ${cs.length?`<div class="gh"><span>零花钱</span><span class="mono">ALLOWANCE</span></div>
   <div class="grp blk"><button class="row lk alb"><span>${esc(cname(setChar))} 的零花钱与亲属卡额度<small>${allowOf(setChar).on?(allowOf(setChar).cycle==='month'?'每月':'每周')+' ¥'+fm(allowOf(setChar).amt):'零花钱未开启'} · 额度 ${fm(card('in_'+setChar)?kinLimit(card('in_'+setChar)):allowOf(setChar).kinLimit,0)}</small></span>${ic.chev}</button></div>`:''}
   <div class="gh"><span>数据</span><span class="mono">DATA</span></div>
   <div class="grp blk"><button class="row lk exp"><span>导出银行数据<small>JSON 文件</small></span>${ic.chev}</button><button class="row lk clr"><span>清除数据</span>${ic.chev}</button></div>
   <div class="foot mono">SC BANK · 所有数据只保存在本机</div>`
  bd.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{setChar=x.dataset.c;refresh()})
  bd.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{const k=x.dataset.p;b.set.perm[setChar]={...perm(setChar),[k]:!perm(setChar)[k]};x.classList.toggle('on');save()})
  bd.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const k=x.dataset.s,mn=k==='minFreezeH'?1:0;s[k]=Math.max(mn,Math.min(720,s[k]+ +x.dataset.d*(s[k]>=24&&k!=='minFreezeH'?12:1)));refresh()})
  bd.querySelector('.thr').onchange=e=>{const v=+e.target.value;if(v>0){s.threshold=v;save();toast('已保存')}else e.target.value=s.threshold}
  bd.querySelector('.pinb').onclick=()=>form('修改支付密码','',[{k:'o',t:'pin',l:'原密码'},{k:'n',t:'pin',l:'新密码'}],'保存',v=>{if(String(v.o)!==String(s.pin))return '原密码不正确';if(!/^\d{6}$/.test(v.n))return '新密码需为 6 位数字';s.pin=v.n;save();closeSheet();toast('支付密码已修改')})
  const alb=bd.querySelector('.alb');if(alb)alb.onclick=()=>{if(!setChar){toast('还没有角色');return}allowSheet(setChar)}
  bd.querySelector('.exp').onclick=()=>{try{const bl=new Blob([JSON.stringify(b,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='bank-'+fd(Date.now())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('已导出')}catch(e){toast('导出失败')}}
  bd.querySelector('.clr').onclick=openClear})}
 function openClear(){push('清除数据',bd=>{bd.innerHTML=`<div class="blk note">将清除银行里的全部记录：卡片余额、收支明细、定期、基金、黄金、共同储蓄、借条、消息和设置。角色档案和聊天不受影响。清除后无法恢复，建议先导出。</div><div class="acts"><button class="pill main wide clrb">清除银行数据</button></div>`
  bd.querySelector('.clrb').onclick=()=>sheet(`<div class="shh"><b>确定清除？</b><p>清除后无法恢复</p></div><button class="pill main wide ok">确定清除</button><button class="pill ghost wide no">取消</button>`,sb=>{sb.querySelector('.no').onclick=()=>closeSheet();sb.querySelector('.ok').onclick=()=>{AD().bank=ensure(blank());save();closeSheet(true);while(stack.length)popNow();home();toast('已清除')}})})}

 /* ================= 亲属卡：申请 / 开通 ================= */
 const findChar=id=>chars().find(c=>String(c.id)===String(id))
 const kinBusy=new Set()
 function openKinCard(charId,o={}){const dir=o.dir==='out'?'out':'in',ch=findChar(charId);if(!ch)return {ok:false,err:'角色不存在'}
  const b=B(),cid=ch.id,id=dir+'_'+cid;if(card(id))return {ok:false,err:'已经开通过了',cardId:id}
  const c=mkKinCard(cid,dir,o.limit);c.born=1;b.cards.push(c)
  b.kinReq.forEach(r=>{if(String(r.charId)===String(cid)&&r.dir===dir&&r.status==='pending'){r.status='done';r.done=Date.now()}})
  save();const n=cname(cid)
  notify(dir==='in'?`${n} 给你开通了亲属卡`:`已为 ${n} 开通亲属卡`,(o.reply?`${n}：${o.reply} · `:'')+`每月额度 ¥${fm(c.limit,0)}`,'card:'+c.id,!!o.silent)
  if(root)rerender()
  return {ok:true,cardId:c.id,limit:c.limit}}
 /* 新开的卡：回到首页时从下方滑入 + 一道光扫过 */
 function bornFX(id){if(!root)return;const e=stage.querySelector(`.home .cd[data-id="${id}"]`);if(!e)return
  const sc=stage.querySelector('.home .scr');if(sc){const er=e.getBoundingClientRect(),sr=sc.getBoundingClientRect();if(er.bottom>sr.bottom||er.top<sr.top+60)sc.scrollTop+=er.top-sr.top-120}
  e.animate([{transform:'translateY(70px) scale(.88)',opacity:0,filter:'brightness(1.5)'},{transform:'translateY(-6px) scale(1.015)',opacity:1,offset:.62},{transform:'none',opacity:1,filter:'none'}],{duration:950,easing:'cubic-bezier(.25,.8,.25,1)'})
  const sh=document.createElement('i');sh.className='born-shine';e.appendChild(sh);sh.animate([{transform:'translateX(-120%) skewX(-18deg)'},{transform:'translateX(260%) skewX(-18deg)'}],{duration:1100,delay:520,easing:'ease-in-out',fill:'both'}).onfinish=()=>sh.remove()
  const tg=document.createElement('div');tg.className='born-tag glass';tg.textContent='新卡已开通';e.appendChild(tg);setTimeout(()=>{tg.classList.add('off');setTimeout(()=>tg.remove(),500)},2200)}
 function kinPending(){return B().kinReq.filter(r=>r.status==='pending'&&findChar(r.charId))}
 async function kinDecide(cid,note){const t0=Date.now(),fb={reply:pick(CANNED.kinIn),limit:ALLOW.kinLimit},a=AD().chatApi||{};let out=fb
  if(a.baseUrl&&a.apiKey){const c=charOf(cid);try{const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),15000)
    const r=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},
     body:JSON.stringify({model:a.model||'gpt-4o-mini',temperature:.8,max_tokens:120,messages:[{role:'system',content:`你是${short(c.name)}。${c.persona?'人设：'+c.persona:''}现在在一个手机银行应用里，对方向你申请一张亲属卡（你付款，对方在每月额度内消费）。你同意了。只输出一行 JSON，不要别的内容：{"reply":"一句简短自然的中文口语回应，不超过30字，不要引号和动作描写","limit":每月额度（整数，单位元，按你的人设和经济状况决定，一般在 500 到 20000 之间）}`},{role:'user',content:'我想申请一张亲属卡。'+(note||'')}]})})
    clearTimeout(tm);const j=await r.json();const txt=((j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||'').trim()
    let reply='',lim=0;const m=txt.match(/\{[\s\S]*\}/)
    if(m){try{const o=JSON.parse(m[0]);reply=String(o.reply||'').trim();lim=+String(o.limit==null?'':o.limit).replace(/[^\d.]/g,'')}catch(e){}}
    if(!reply&&txt&&!/[{}]/.test(txt))reply=txt.split('\n')[0]
    if(!lim){const n=txt.match(/"?limit"?\s*[:：]\s*(\d{2,6})/);if(n)lim=+n[1]}
    reply=reply.replace(/^["「“]|["」”]$/g,'').slice(0,60)
    out={reply:reply||fb.reply,limit:lim>0?Math.round(Math.min(50000,Math.max(100,lim))):fb.limit}}catch(e){}}
  const wait=2200+Math.random()*1200-(Date.now()-t0);if(wait>0)await sleep(wait)
  return out}
 function isPendOpen(r){return !!(root&&shOpen&&root.querySelector(`.xbk-sheet .kinp[data-req="${r.id}"]`))}
 async function sendKinReq(charId,note){const ch=findChar(charId);if(!ch)return {ok:false,err:'角色不存在'};const cid=ch.id
  if(card('in_'+cid))return {ok:false,err:'已经开通过了'};if(kinPending().some(r=>String(r.charId)===String(cid)&&r.dir==='in'))return {ok:false,err:'已经在等 TA 回复了'}
  const b=B(),r={id:uid(),charId:cid,dir:'in',note:note||'',ts:Date.now(),status:'pending'};b.kinReq.unshift(r);b.kinReq.length>30&&(b.kinReq.length=30);save();kinBusy.add(r.id)
  if(root){pendSheet(r);home()}
  const d=await kinDecide(cid,note);kinBusy.delete(r.id);if(r.status!=='pending')return {ok:false,err:'已处理'}
  const open=isPendOpen(r);r.reply=d.reply;r.limit=d.limit
  const res=openKinCard(cid,{dir:'in',limit:d.limit,reply:d.reply,silent:open});r.status='done';r.done=Date.now();save()
  if(open)doneSheet(r,res);return {...res,reply:d.reply}}
 function pendSheet(r){const n=cname(r.charId)
  sheet(`<div class="kinp" data-req="${esc(r.id)}"><div class="kc"><i class="ghost-cd"><b></b><b></b></i></div><b class="kt">申请已发送给 ${esc(n)}</b><p class="ks">等待 TA 回复<span class="kdots"><i></i><i></i><i></i></span></p>${r.note?`<p class="kn">“${esc(r.note)}”</p>`:''}<button class="pill ghost wide no">先关掉，等会儿再看</button></div>`,sb=>{sb.querySelector('.no').onclick=()=>closeSheet()},()=>rerender())}
 function doneSheet(r,res){if(!res||!res.ok)return closeSheet();const n=cname(r.charId),c=card(res.cardId)
  sheet(`<div class="done kind"><i class="ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>${esc(n)} 同意了</b>${r.reply?`<p class="rq">“${esc(r.reply)}”</p>`:''}<div class="big">¥ ${fm(c.limit,0)}<small> / 月</small></div><p>亲属卡 · 尾号 ${c.tail} · 每月 1 日刷新额度</p><button class="pill main wide go">查看卡片</button><button class="pill ghost wide ok">完成</button></div>`,sb=>{
   sb.querySelector('.ok').onclick=()=>closeSheet();sb.querySelector('.go').onclick=()=>{closeSheet();setTimeout(()=>openCard(c.id),1300)}},()=>rerender())}
 function kinReqSheet(){const cs=chars();if(!cs.length){toast('还没有角色，先去档案里创建一个');return}
  const av=cs.filter(c=>!card('in_'+c.id));if(!av.length){toast('每个角色都已经给你开通过亲属卡了');return}
  const pend=new Set(kinPending().filter(r=>r.dir==='in').map(r=>String(r.charId))),ac=activeChar(),v0=(av.find(c=>c.id===ac.id)||av[0]).id
  form('申请亲属卡','向角色申请一张亲属卡：TA 付款，你在每月额度内消费。TA 同意后才会开通。',[
   {k:'c',t:'chips',l:'向谁申请',opts:av.map(c=>[c.id,short(c.name)+(pend.has(String(c.id))?' · 申请中':'')]),v:v0},
   {k:'n',t:'text',l:'想对 TA 说的话（选填）',ph:'比如：最近想自己买点小东西'}],'发送申请',v=>{
   if(pend.has(String(v.c)))return '已经在等 TA 回复了';sendKinReq(v.c,String(v.n||'').trim())})}
 function kinGiveSheet(){const cs=chars();if(!cs.length){toast('还没有角色，先去档案里创建一个');return}
  const av=cs.filter(c=>!card('out_'+c.id));if(!av.length){toast('已经给每个角色都开通过了');return}
  const ac=activeChar(),v0=(av.find(c=>c.id===ac.id)||av[0]).id
  form('给 TA 开通亲属卡','你来付款，TA 每月在额度内消费，每月 1 日刷新额度',[
   {k:'c',t:'chips',l:'给谁开通',opts:av.map(c=>[c.id,short(c.name)]),v:v0},
   {k:'l',t:'amt',l:'每月额度（元）',v:3000,q:[1000,3000,5000,10000]}],'开通',async v=>{const lim=+v.l;if(!(lim>0))return '请填写每月额度'
   const res=openKinCard(v.c,{dir:'out',limit:lim,silent:true});if(!res.ok)return res.err;const cid=findChar(v.c).id
   closeSheet();setTimeout(()=>rerender(),320);toast(`已为 ${cname(cid)} 开通 · 每月 ¥${fm(lim,0)}`)
   const line=await roleLine(cid,`我刚给你开通了一张亲属卡，每月额度${lim}元，由我付款。`,'kinOut');notify(`${cname(cid)} 收到了你开通的亲属卡`,`${cname(cid)}：${line}`,'card:'+res.cardId)})}
 function kinTick(quiet){const b=B(),now=Date.now();b.kinReq.forEach(r=>{if(r.status!=='pending'||kinBusy.has(r.id))return;if(!findChar(r.charId)){r.status='gone';return}
   if(now-r.ts>20e3){r.reply=pick(CANNED.kinIn);r.limit=ALLOW.kinLimit;r.status='done';r.done=now;openKinCard(r.charId,{dir:r.dir,limit:r.limit,reply:r.reply,silent:quiet})}})}

 /* ================= 对外 ================= */
 window.scBank={freezeByRole,unfreeze:(id,by)=>unfreeze(id||'my',by),pay,
  transfer(charId,amount,note){const c=card('my'),amt=+amount;if(!(amt>0))return {ok:false};c.bal+=amt;addTx('my',cname(charId)+' 转入'+(note?' · '+note:''),amt,'role');save();notify(`${amt>=5000?'大额入账 · ':''}${cname(charId)} 给你转账 ¥${fm(amt)}`,note?'备注：'+note:'','card:my');if(root)rerender();return {ok:true}},
  roleSpend(charId,amount,title){const c=card('out_'+charId),amt=+amount;if(!c)return {ok:false,err:'没有亲属卡'};if(c.fz)return {ok:false,err:'卡片已冻结'};if(kinLimit(c)-c.used<amt)return {ok:false,err:'额度不足'};c.used+=amt;addTx(c.id,`${cname(charId)} 用亲属卡 · ${title||'消费'}`,-amt,'role');save();if(root)rerender();return {ok:true,amount:amt}},
  /* 亲属卡：openKinCard 直接开通（dir:'in' 角色给我 / 'out' 我给角色，limit 每月额度）；requestKinCard 走「申请 → 角色同意」流程 */
  openKinCard:(charId,o)=>openKinCard(charId,o||{}),requestKinCard:(charId,note)=>sendKinReq(charId,note),
  terminal,notify,tick,get state(){return B()}}
 window.__bk={cardEl:(c)=>cardEl(c),term:()=>T,scratch:(pts)=>{const cv=root&&root.querySelector('.coat');if(!cv)return;const rc=cv.getBoundingClientRect();pts.forEach(([x,y])=>cv.__er({clientX:rc.left+x*rc.width,clientY:rc.top+y*rc.height}))},freezeFX:(id,on)=>freezeFX(detSlot(id),on),fx:(id,kind,p)=>{const sl=detSlot(id);if(!sl)return;const cd=sl.querySelector('.cd'),cv=cd.querySelector('.ice'),seed=hash(id),icl=icicles(sl),ics=[...icl.querySelectorAll('i')];sl.querySelectorAll('.drop').forEach(d=>d.remove())
  if(kind==='freeze'){cd.classList.add('frz');frost(cv,p,seed);icl.classList.add('on');ics.forEach((x,i)=>x.style.transform=`scaleY(${Math.max(0,Math.min(1,(p-.5)*2.2-i%4*.08))})`)}
  else{frost(cv,kind==='crack'?1:1-p*.75,seed);cracks(cv,kind==='crack'?p:1,seed);cv.style.opacity=kind==='crack'?'':String(1-p);if(kind==='melt')cd.classList.remove('frz');icl.classList.add('on');ics.forEach((x,i)=>x.style.transform=`scaleY(${kind==='crack'?1:Math.max(0,1-p*(1.2+i%3*.15))})`)
   if(kind==='melt'){const sr=sl.getBoundingClientRect(),r=cd.getBoundingClientRect(),q=rng(3);for(let k=0;k<12;k++){const d=document.createElement('i');d.className='drop';const x=r.left-sr.left+q()*r.width,y=r.top-sr.top+r.height*(.2+q()*.9);d.style.left=x+'px';d.style.top=y+'px';d.style.transform=`scale(${.7+q()*.6},${1+q()*.6})`;sl.appendChild(d)}}}},root:()=>root,closeSheet,pop}
 setTimeout(()=>{try{if(AD().bank)tick(false)}catch(e){}},6000)
})();
