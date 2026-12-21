/* 查手机 · 角色自己的手机（phone inside the phone）
   锁屏 → 主屏 → 各 App。数据沿用：partitionsData.peekData（备忘录/搜索/足迹）、
   partitionsData.axsPeek[charId]（照片/通话/会话，v4 已有的种子，这里补 music/events）、
   partitionsData.chatHistory（和"你"的真实聊天）、archiveProfiles（人设、记忆）。
   深链：#modContainer [data-pt="photos|memos|chats|calls|searches|footprints|music|calendar"] 点一下直接进对应 App。 */
(function(){
  if(typeof renderModuleView!=='function'||typeof appData==='undefined')return;
  const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),titleEl=document.getElementById('modTitle'),slot=document.getElementById('modActionSlot');
  const PD=()=>appData.partitionsData;
  const save=()=>{try{savePersistent()}catch(e){}};
  const toast=t=>{try{showToast(t)}catch(e){}};
  const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad=n=>String(n).padStart(2,'0');
  const WK='日一二三四五六';
  const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
  const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
  const chars=()=>(PD().archiveProfiles||[]).filter(Boolean);
  const activeChar=()=>{try{return getActiveChar()}catch(e){return chars()[0]||{id:'',name:'',persona:'',memories:[]}}};
  const myName=()=>{const d=PD().chatShell;return (d&&d.profile&&d.profile.name)||(appData.account&&appData.account.name)||'你'};
  const isNight=()=>!!document.querySelector('#phoneViewport.night-mode');
  const hhmm=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const dayLbl=ts=>{const d=new Date(ts),n=new Date();const a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate());const k=Math.round((a-b)/864e5);
    if(k===0)return hhmm(d);if(k===1)return '昨天';if(k<7)return '星期'+WK[d.getDay()];return `${d.getFullYear()%100}/${d.getMonth()+1}/${d.getDate()}`};
  const fmt=ts=>{const d=new Date(ts);return `${d.getMonth()+1}月${d.getDate()}日 ${hhmm(d)}`};

  /* ---------- 图标 ---------- */
  const G={
    back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 6l6 6-6 6"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
    info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.01"/>',phoneOut:'<path d="M14 4h6v6M20 4l-7 7"/>',
    play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/>',
    prev:'<path d="M6 6v12M18 6l-9 6 9 6z" fill="currentColor"/>',next:'<path d="M18 6v12M6 6l9 6-9 6z" fill="currentColor"/>',
    pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
    lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',unlock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>',
    flash:'<path d="M13 3L6 13h5l-1 8 7-10h-5z"/>',cam:'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    redo:'<path d="M19 8a8 8 0 1 0 1.5 6"/><path d="M20 3v5h-5"/>',chevD:'<path d="M6 9l6 6 6-6"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',
    compose:'<path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2 2 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',brush:'<path d="M14.5 4.5l5 5-7.5 7.5-5-5z"/><path d="M7 12l-1.8 1.8a2.5 2.5 0 0 0 0 3.5L3.5 19c2 1 4.6.6 6-1l1-1"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'};
  const ic=(k,c='')=>`<svg class="pp-g ${c}" viewBox="0 0 24 24" aria-hidden="true">${G[k]||''}</svg>`;
  /* App 图标：都是低饱和的灰阶，不用绿色 */
  const APPICON={
    chats:`<svg viewBox="0 0 60 60"><path d="M30 14c-10.5 0-19 6.8-19 15.2 0 4.8 2.8 9.1 7.2 11.9L16.5 47l7.6-3.6c1.9.5 3.9.8 5.9.8 10.5 0 19-6.8 19-15.2S40.5 14 30 14z" fill="#fff"/></svg>`,
    calls:`<svg viewBox="0 0 60 60"><path d="M22 14h6l3 9-4.5 3a20 20 0 0 0 7.5 7.5l3-4.5 9 3v6a3 3 0 0 1-3 3C28 41 19 32 19 17a3 3 0 0 1 3-3z" fill="#fff"/></svg>`,
    photos:`<svg viewBox="0 0 60 60">${[0,45,90,135,180,225,270,315].map((a,i)=>`<ellipse cx="30" cy="19" rx="5.6" ry="10" transform="rotate(${a} 30 30)" fill="${['#2c2c2e','#48484a','#636366','#8e8e93','#aeaeb2','#c7c7cc','#9a9aa0','#5a5a5f'][i]}" opacity=".9"/>`).join('')}</svg>`,
    memos:`<svg viewBox="0 0 60 60"><rect x="0" y="0" width="60" height="17" fill="#d9d9de"/><path d="M0 17h60" stroke="#bdbdc2"/><path d="M9 28h42M9 36h42M9 44h30" stroke="#d1d1d6" stroke-width="1.4"/><circle cx="12" cy="9" r="1.3" fill="#8e8e93"/><circle cx="18" cy="9" r="1.3" fill="#8e8e93"/><circle cx="24" cy="9" r="1.3" fill="#8e8e93"/></svg>`,
    searches:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" fill="none" stroke="#8e8e93" stroke-width="1.6"/>${Array.from({length:24},(_,i)=>`<path d="M30 11v${i%6?2:4}" stroke="#aeaeb2" stroke-width="1" transform="rotate(${i*15} 30 30)"/>`).join('')}<path d="M30 30l9-12-3 15z" fill="#3a3a3c"/><path d="M30 30l-9 12 3-15z" fill="#c7c7cc"/></svg>`,
    music:`<svg viewBox="0 0 60 60"><path d="M25 40V19l17-4v21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="21" cy="40.5" rx="5" ry="4" fill="#fff"/><ellipse cx="38" cy="36.5" rx="5" ry="4" fill="#fff"/></svg>`,
    calendar:d=>`<svg viewBox="0 0 60 60"><text x="30" y="17" text-anchor="middle" font-size="8.5" font-weight="600" fill="#8e8e93" font-family="-apple-system,PingFang SC,sans-serif">星期${WK[d.getDay()]}</text><text x="30" y="46" text-anchor="middle" font-size="28" font-weight="300" fill="#1c1c1e" font-family="-apple-system,Helvetica Neue,sans-serif">${d.getDate()}</text></svg>`,
    footprints:`<svg viewBox="0 0 60 60"><path d="M0 40l22-16 16 10 22-18" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/><path d="M14 0l10 60M44 0L36 60" stroke="#fff" stroke-width="2.5" opacity=".55"/><path d="M30 18c-4.4 0-8 3.4-8 7.8 0 5.6 8 13.2 8 13.2s8-7.6 8-13.2c0-4.4-3.6-7.8-8-7.8z" fill="#3a3a3c"/><circle cx="30" cy="26" r="2.8" fill="#fff"/></svg>`
  };
  const APPS={chats:['信息','dk'],calls:['电话','md'],photos:['照片','wt'],memos:['备忘录','wt'],searches:['Safari','wt'],music:['音乐','dk2'],calendar:['日历','wt'],footprints:['地图','map']};
  const appIcon=(k,lbl=true)=>{const a=APPS[k];const svg=typeof APPICON[k]==='function'?APPICON[k](new Date()):APPICON[k];const cu=S.c&&deco(S.c).icons[k];
    return `<button type="button" class="pp-app" data-pt="${k}" aria-label="${a[0]}">${cu?`<span class="pp-sq pp-sq-cu" style="background-image:url('${E(cu)}')"></span>`:`<span class="pp-sq pp-sq-${a[1]}">${svg}</span>`}${lbl?`<i>${a[0]}</i>`:''}</button>`};

  /* ---------- 图像：沿用 apps-skin 的照片与线稿 ---------- */
  const thumb=(g,cls='')=>{if(!g.src&&g.desc){const h=hsh(g.desc),a=200+h%40,b=150+(h>>3)%50,ang=(h>>5)%360;
      return `<div class="pp-th txt ${cls}" style="--a:rgb(${a},${a},${a+2});--b:rgb(${b},${b},${b+3});--ang:${ang}deg"><span>${E(g.desc)}</span></div>`}
    if(g.src)return `<div class="pp-th ${cls}" style="background-image:url('${E(g.src)}');background-size:cover;background-position:center"></div>`;
    const t=g.t||'p1',k=t[0],n=+t.slice(1)||1;
    if(k==='a'){const m=['rose-twig','la-rose','bramble','rose-twig'][(n-1)%4];return `<div class="pp-th art ${cls}"><i style="-webkit-mask-image:url(assets/apps-skin/${m}.webp);mask-image:url(assets/apps-skin/${m}.webp);transform:rotate(${[-18,0,12,70][(n-1)%4]}deg)"></i></div>`}
    const P=[['curio',38,28,190],['curio',60,70,260],['torn-b',50,40,200],['torn-a',45,35,210],['curio',30,90,320],['torn-b',70,80,260],['torn-a',60,70,300],['curio',80,20,280]][(n-1)%8];
    return `<div class="pp-th ${cls}" style="background-image:url(assets/apps-skin/${P[0]}.webp);background-position:${P[1]}% ${P[2]}%;background-size:${P[3]}%"></div>`};

  /* ---------- 数据：默认全空，内容由「生成手机内容」按人设一次生成，存在 axsPeek[id].ai ---------- */
  /* 旧版自动塞进去的示例（原样未改的）在这里清掉 */
  const SAMPLE={memos:['关于你|记得提醒对方晚上早点睡，不要总盯着屏幕到凌晨。','未寄出的草稿|如果今天见面，想带一束低饱和的白百合。'],
    searches:['失眠时听什么纯音乐比较安心','白百合花语','怎么分辨对方是不是累了'],footprints:['旧天文台长廊|停驻 24 分钟 · 录了一段风声','街角旧书店|买了一本希腊神话线稿集'],
    caps:['窗台上的花，忘了换水','旧书里夹着的玫瑰','路过的花店','雾散之前','图谱第 7 页','桌上的光','这张拍糊了','荆棘','凌晨两点'],
    lasts:['下次再一起去长廊吧。','[图片]','今晚云层太厚，观测取消。'],durs:['12:41','03:05','48:10']};
  function cleanSamples(){const pd=PD();let ch=false;const P=pd.peekData;
    if(P){const f=(arr,key)=>{if(!Array.isArray(arr))return arr;const n=arr.filter(x=>!SAMPLE[key].includes(typeof x==='string'?x:key==='memos'?`${x&&x.title}|${x&&x.content}`:`${x&&x.place}|${x&&x.note}`));if(n.length!==arr.length)ch=true;return n};
      P.memos=f(P.memos,'memos');P.searches=f(P.searches,'searches');P.footprints=f(P.footprints,'footprints')}
    Object.values(pd.axsPeek||{}).forEach(d=>{if(!d||d.cleaned)return;
      if(Array.isArray(d.photos))d.photos=d.photos.filter(p=>p&&(p.src||!SAMPLE.caps.includes(p.cap)));
      if(Array.isArray(d.chats))d.chats=d.chats.filter(x=>x&&!(SAMPLE.lasts.includes(x.last)&&!x.msgs));
      if(Array.isArray(d.calls)&&d.calls.length===5&&d.calls.filter(x=>x&&(SAMPLE.durs.includes(x.dur)||x.dur==='')).length===5)d.calls=[];
      d.cleaned=1;ch=true});
    if(ch)save()}
  function seed(c){const all=PD().axsPeek||(PD().axsPeek={});let d=all[c.id];
    if(!d){d=all[c.id]={photos:[],calls:[],chats:[],ai:{},cleaned:1};save()}
    d.photos=d.photos||[];d.calls=d.calls||[];d.chats=d.chats||[];d.ai=d.ai||{};return d}
  const AI=c=>seed(c).ai;
  /* ---------- 美化（每个角色一份，存在 axsPeek[id].deco） ---------- */
  const WIDGETS={calendar:'日历',photos:'照片',music:'正在播放',apps:'App 图标行',memo:'备忘录',search:'最近搜索'};
  const DECO0=()=>({look:'auto',lock:'auto',home:'same',lockImg:'',homeImg:'',frame:'black',icon:'default',icons:{},clock:'sf',wg:Object.keys(WIDGETS),wgOff:[]});
  function deco(c){const d=seed(c);const o=d.deco=Object.assign(DECO0(),d.deco||{});o.icons=o.icons||{};
    o.wg=(o.wg||[]).filter(k=>WIDGETS[k]);Object.keys(WIDGETS).forEach(k=>{if(!o.wg.includes(k))o.wg.push(k)});o.wgOff=(o.wgOff||[]).filter(k=>WIDGETS[k]);return o}
  const arr=x=>Array.isArray(x)?x:[];
  const thread=c=>(PD().chatHistory||[]).filter(m=>(m.charId||PD().activeCharId)===c.id&&m.type!=='system');
  const mTxt=m=>{const t=m.type||'text';if(t==='image')return '[图片]';if(t==='sticker')return '[表情]';if(t==='voice')return '[语音]';if(t==='transfer')return '[转账]';if(t==='location')return '[位置]';if(t==='gift')return '[礼物]';if(t==='file')return '[文件]';return String(m.text||'')};
  const mTs=m=>{if(m.t)return m.t;if(typeof m.id==='number'&&m.id>1e12)return m.id;return 0};
  function memos(c){const pd=PD().peekData||{};return [...arr(AI(c).memos),...arr(pd.memos)]}
  function searches(c){const pd=PD().peekData||{};return [...arr(AI(c).searches),...arr(pd.searches)]}
  function music(c){return arr(AI(c).music)}
  function events(c){return arr(AI(c).events).slice().sort((a,b)=>a.at-b.at)}
  function calls(c){return [...arr(AI(c).calls),...seed(c).calls].sort((a,b)=>b.ts-a.ts)}
  function others(c){return [...arr(AI(c).chats),...seed(c).chats]}
  function footprints(c){const pd=PD().peekData||{};return [...arr(AI(c).footprints),...arr(pd.footprints)]}
  function photos(c){const ex=seed(c);const extra=[];thread(c).forEach(m=>{if(m.role!=='user'&&Array.isArray(m.images))m.images.forEach(x=>{const s=typeof x==='string'?x:(x&&x.u)||'';if(s&&!s.startsWith('idb:'))extra.push({src:s,cap:'发给'+myName()+'的照片',ts:mTs(m)||Date.now()})})});return [...extra.reverse(),...arr(AI(c).photos),...ex.photos]}
  const isEmpty=c=>!AI(c).at;

  /* ---------- 生成（调用一次对话 API） ---------- */
  const hasAI=()=>{const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)};
  const hasImg=()=>{const a=appData.imageApi||{};return !!(a.apiKey&&a.baseUrl)};
  async function callAI(messages){const a=appData.chatApi||{};if(!a.apiKey||!a.baseUrl)throw new Error('先在设置里填写对话 API');
    let res;try{res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:.9})})}catch(e){throw new Error('网络连接失败')}
    if(!res.ok){let t='';try{t=(await res.text()).slice(0,80)}catch(e){}throw new Error(`API 返回 ${res.status}${t?'：'+t:''}`)}
    const d=await res.json().catch(()=>null);const out=String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim();if(!out)throw new Error('API 没有返回内容');return out}
  const SPEC={
    photos:'"photos":[8~12项 {"desc":"照片画面的具体描述，30字内","cap":"TA 自己的一句备注或空","ago_hours":几小时前拍的(数字)}]',
    memos:'"memos":[3~5项 {"title":"","content":"可多行，用\\n换行","time":"今天 02:14 / 昨天 23:40 这样"}]',
    searches:'"searches":[6~8条 Safari 搜索记录字符串]',
    calls:'"calls":[5~8项 {"who":"联系人名（和用户通话就写用户的名字）","type":"in|out|miss","ago_hours":数字,"dur":"mm:ss，未接留空"}]',
    chats:'"chats":[3~4个除用户以外的会话 {"who":"联系人或群名","ago_hours":数字,"msgs":[3~6条 {"from":"me|them","text":""}]}]（me 是角色自己）',
    music:'"music":{"list":"一个歌单名","songs":[7~10首真实存在的歌 {"t":"歌名","a":"歌手"}]}',
    events:'"events":[4~6项未来一周日程 {"title":"","day":0到6(0是今天),"time":"HH:MM","mins":时长分钟,"where":""}]',
    footprints:'"footprints":[3~5项 {"place":"","note":"停留做了什么","time":"昨天 19:20 / 3 天前 这样"}]',
    wall:'"wall":{"mood":"锁屏墙纸的情绪，4~8字","tone":"dark|mist|light","desc":"墙纸画面一句话"}'};
  const ALL=Object.keys(SPEC);
  function charCard(c){const skip=['id','avatar','affinity','memories'];
    return Object.keys(c).filter(k=>!skip.includes(k)&&typeof c[k]==='string'&&c[k].trim()&&!/^(data:|idb:|https?:)/.test(c[k])).map(k=>`${({name:'名字',tag:'身份',persona:'人设'})[k]||k}：${c[k].slice(0,1500)}`).join('\n')}
  async function generate(kinds){const c=S.c,me=myName(),th=thread(c).slice(-24);
    const recent=th.map(m=>(m.role==='user'?me:short(c.name))+'：'+mTxt(m).slice(0,200)).join('\n');
    let wb='';try{if(typeof window.wbkAssemble==='function')wb=String(window.wbkAssemble(c.id,`${c.persona||''}\n${recent}`)||'').slice(0,5000)}catch(e){}
    const mem=(c.memories||[]).map(x=>typeof x==='string'?x:(x&&(x.text||x.content))||'').filter(Boolean);
    const sys=`你在为一个虚构角色生成 TA 自己 iPhone 里的内容，供“查手机”玩法使用。\n【角色】\n${charCard(c)}${mem.length?'\n共同记忆：'+mem.join('；'):''}\nTA 最在意的人（用户）叫「${me}」。${wb?'\n【世界设定】\n'+wb:''}\n要求：完全贴合人设、说话风格和世界设定，细节具体、克制、真实，像真人手机里会有的东西；可以有和「${me}」相关的痕迹，但不要只围着用户转。只输出一个 JSON 对象，不要代码块，不要解释。`;
    const usr=`${recent?'最近和「'+me+'」的聊天：\n'+recent+'\n\n':''}按下面结构输出 JSON 对象（只包含这些键）：\n{${kinds.map(k=>SPEC[k]).join(',\n')}}`;
    const raw=await callAI([{role:'system',content:sys},{role:'user',content:usr}]);
    let j=null;const t=raw.replace(/^```(?:json)?\s*|\s*```$/g,'');const a=t.indexOf('{'),b=t.lastIndexOf('}');
    try{j=JSON.parse(t.slice(a,b+1))}catch(e){throw new Error('返回的内容不是有效的 JSON，可以再试一次')}
    const ai=AI(c),now=Date.now(),H=3600e3,S_=x=>String(x==null?'':x).slice(0,600),hrs=x=>Math.max(0,+x||0)*H;let got=0;
    if(kinds.includes('photos')&&Array.isArray(j.photos)){ai.photos=j.photos.slice(0,16).map(p=>({desc:S_(p.desc||p.description),cap:S_(p.cap||p.caption),ts:now-hrs(p.ago_hours)})).filter(p=>p.desc).sort((x,y)=>y.ts-x.ts);got++}
    if(kinds.includes('memos')&&Array.isArray(j.memos)){ai.memos=j.memos.slice(0,8).map(m=>({title:S_(m.title),content:S_(m.content),time:S_(m.time)}));got++}
    if(kinds.includes('searches')&&Array.isArray(j.searches)){ai.searches=j.searches.slice(0,12).map(x=>S_(typeof x==='string'?x:x&&(x.q||x.text))).filter(Boolean);got++}
    if(kinds.includes('calls')&&Array.isArray(j.calls)){ai.calls=j.calls.slice(0,12).map(x=>({who:S_(x.who)||'未知号码',type:['in','out','miss'].includes(x.type)?x.type:'in',ts:now-hrs(x.ago_hours),dur:x.type==='miss'?'':S_(x.dur)}));got++}
    if(kinds.includes('chats')&&Array.isArray(j.chats)){ai.chats=j.chats.slice(0,6).map(x=>{const ms=arr(x.msgs).map(m=>({from:m.from==='me'?'me':'them',text:S_(m.text)})).filter(m=>m.text);return {who:S_(x.who)||'联系人',ts:now-hrs(x.ago_hours),msgs:ms,last:ms.length?ms[ms.length-1].text:''}});got++}
    if(kinds.includes('music')&&j.music){const L=Array.isArray(j.music)?j.music:arr(j.music.songs);ai.music=L.slice(0,12).map((x,i)=>({t:S_(x.t||x.title),a:S_(x.a||x.artist),plays:Math.max(1,42-i*4-(hsh(x.t||'')%4))})).filter(x=>x.t);ai.list=S_(j.music.list||'');got++}
    if(kinds.includes('events')&&Array.isArray(j.events)){const t0=new Date();t0.setHours(0,0,0,0);ai.events=j.events.slice(0,10).map(e=>{const[h,mi]=String(e.time||'20:00').split(':').map(Number);const at=t0.getTime()+Math.min(6,Math.max(0,+e.day||0))*864e5+((h||0)*60+(mi||0))*60e3;return{title:S_(e.title),at,end:at+(+e.mins||60)*60e3,where:S_(e.where)}});got++}
    if(kinds.includes('footprints')&&Array.isArray(j.footprints)){ai.footprints=j.footprints.slice(0,8).map(f=>({place:S_(f.place),note:S_(f.note),time:S_(f.time)})).filter(f=>f.place);got++}
    if(kinds.includes('wall')&&j.wall&&typeof j.wall==='object'){ai.wall={mood:S_(j.wall.mood),tone:['dark','mist','light'].includes(j.wall.tone)?j.wall.tone:'mist',desc:S_(j.wall.desc)};got++}
    if(!got)throw new Error('返回的 JSON 里没有可用的内容，可以再试一次');
    ai.at=now;save();return ai}
  /* 有生图 API 时可选：把照片描述画出来（缩成小图再存） */
  async function drawPhotos(c,onStep){const a=appData.imageApi||{},L=arr(AI(c).photos).slice(0,6);let n=0;
    for(let i=0;i<L.length;i++){onStep&&onStep(i+1,L.length);const p=L[i];if(p.src)continue;
      try{const res=await fetch(a.baseUrl,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({prompt:[a.artistTag,a.positivePrompt,p.desc].filter(Boolean).join(', '),n:1,size:a.size||'1024x1024',...(a.model?{model:a.model}:{})})});
        if(!res.ok)continue;const d=await res.json();const it=d&&d.data&&d.data[0];if(!it)continue;
        const src=it.b64_json?await shrink('data:image/png;base64,'+it.b64_json):it.url?await shrink(it.url).catch(()=>it.url):'';if(src){p.src=src;n++;save()}}catch(e){}}
    return n}
  function shrink(u){return new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const k=Math.min(1,480/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',.8))}catch(e){no(e)}};im.onerror=no;im.src=u})}

  /* ---------- 状态 ---------- */
  const S={c:null,busy:null,decoOpen:false,alert:null,locked:true,app:null,sub:null,playing:false,track:0,cf:'all',pickOpen:false,unlocking:false};
  let root=null,ro=null,clockT=0;

  function statusBar(dark){const d=new Date();return `<div class="pp-sb ${dark?'lt':''}"><b>${hhmm(d)}</b><span class="pp-island"></span><span class="pp-sbr"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8" opacity=".35"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5l2.2-2.6a3.2 3.2 0 0 0-4.4 0zM3.4 6.6a6.6 6.6 0 0 1 9.2 0l1.4-1.6a8.8 8.8 0 0 0-12 0zM.4 3.4a11 11 0 0 1 15.2 0L16.9 2A12.8 12.8 0 0 0-.9 2z"/></svg><span class="pp-bat"><i style="width:${40+hsh(S.c.id)%55}%"></i></span></span></div>`}
  const WP={'p:curio':['curio','30% 50%','260%'],'p:torn-a':['torn-a','50% 30%','240%'],'p:torn-b':['torn-b','50% 40%','230%'],'p:bramble':['bramble','50% 50%','150%'],'p:la-rose':['la-rose','50% 45%','160%'],'p:rose-twig':['rose-twig','50% 50%','150%']};
  const WG={'g:mist':'radial-gradient(120% 80% at 70% 15%,#d8d8dc 0,#9a9aa0 45%,#4a4a4f 100%)','g:dark':'radial-gradient(120% 80% at 30% 20%,#4a4a4e 0,#1c1c1e 55%,#0a0a0b 100%)','g:light':'radial-gradient(120% 80% at 40% 10%,#ffffff 0,#e2e2e6 50%,#a9a9ae 100%)','g:graphite':'linear-gradient(160deg,#6e6e73 0,#3a3a3c 50%,#1c1c1e 100%)','g:paper':'linear-gradient(180deg,#f2f2ef 0,#d9d9d4 100%)'};
  function wallOf(c,which){const o=deco(c);let k=which==='home'?(o.home==='same'?o.lock:o.home):o.lock;const img=which==='home'&&o.home!=='same'?o.homeImg:o.lockImg;
    if(k==='img'&&img)return {cls:'img',st:`background-image:url('${E(img)}');background-size:cover;background-position:center`};
    if(WP[k]){const W=WP[k];return {cls:/bramble|rose/.test(k)?'art':'',st:`background-image:url(assets/apps-skin/${W[0]}.webp);background-position:${W[1]};background-size:${W[2]}`}}
    if(WG[k])return {cls:'grad',st:`background:${WG[k]}`};return {cls:'',st:wallStyle(c)}}
  const wallDiv=(c,w)=>{const x=wallOf(c,w);return `<div class="pp-wall ${x.cls}" style="${x.st}"></div>`};
  function wallStyle(c){const w=AI(c).wall;if(w){const T={dark:'radial-gradient(120% 80% at 30% 20%,#4a4a4e 0,#1c1c1e 55%,#0a0a0b 100%)',mist:'radial-gradient(120% 80% at 70% 15%,#d8d8dc 0,#9a9aa0 45%,#4a4a4f 100%)',light:'radial-gradient(120% 80% at 40% 10%,#ffffff 0,#e2e2e6 50%,#a9a9ae 100%)'};return `background:${T[w.tone]||T.mist}`}
    const k=hsh(c.id)%3;const W=[['curio','30% 50%','260%'],['torn-b','50% 40%','230%'],['torn-a','50% 30%','240%']][k];return `background-image:url(assets/apps-skin/${W[0]}.webp);background-position:${W[1]};background-size:${W[2]}`}

  function lockHTML(c){const d=new Date(),th=thread(c),lastU=[...th].reverse().find(m=>m.role==='user'),CL=calls(c),miss=CL.filter(x=>x.type==='miss').length;
    const notes=[];if(lastU)notes.push(`<div class="pp-ntf"><span class="pp-ntf-ic pp-sq-dk">${APPICON.chats}</span><div><div class="t"><b>${E(myName())}</b><i>${mTs(lastU)?dayLbl(mTs(lastU)):'现在'}</i></div><p>${E(mTxt(lastU).slice(0,40))}</p></div></div>`);
    if(miss)notes.push(`<div class="pp-ntf"><span class="pp-ntf-ic pp-sq-md">${APPICON.calls}</span><div><div class="t"><b>电话</b><i>${dayLbl(CL.find(x=>x.type==='miss').ts)}</i></div><p>${miss} 个未接来电</p></div></div>`);
    return `<div class="pp-lock ${S.unlocking?'go':''}">${wallDiv(c,'lock')}<div class="pp-wall-sh"></div>${statusBar(true)}
      <div class="pp-lk-ic">${ic(S.unlocking?'unlock':'lock')}</div>
      <div class="pp-lk-date">${d.getMonth()+1}月${d.getDate()}日 星期${WK[d.getDay()]}</div><div class="pp-lk-time ck-${deco(c).clock}">${deco(c).clock==='stack'?`<span>${pad(d.getHours())}</span><span>${pad(d.getMinutes())}</span>`:hhmm(d)}</div>
      <div class="pp-ntfs">${notes.join('')}</div>${AI(c).wall&&AI(c).wall.desc?`<div class="pp-lk-wall">墙纸 · ${E(AI(c).wall.mood||'')}<br><span>${E(AI(c).wall.desc)}</span></div>`:''}
      <div class="pp-lk-bot"><span class="pp-lk-btn">${ic('flash')}</span><span class="pp-lk-hint">上滑或轻点解锁</span><span class="pp-lk-btn">${ic('cam')}</span></div><div class="pp-hb lt"></div></div>`}

  function homeHTML(c){const d=new Date(),ev=events(c).filter(e=>e.end>Date.now()),nx=ev[0],ph=photos(c)[0],ML=music(c),mu=ML.length?ML[S.track%ML.length]:null;
    const o=deco(c),W={
      calendar:()=>`<div class="pp-wg pp-wg-cal" data-pt="calendar" role="button" tabindex="0"><em>星期${WK[d.getDay()]}</em><b>${d.getDate()}</b>${nx?`<div class="ev"><i></i><div><strong>${E(nx.title)}</strong><span>${hhmm(new Date(nx.at))}–${hhmm(new Date(nx.end))}</span></div></div>`:'<p>今天没有日程</p>'}</div>`,
      photos:()=>`<div class="pp-wg pp-wg-ph ${ph?'':'nil'}" data-pt="photos" role="button" tabindex="0">${ph?thumb(ph,'fill')+'<span>回忆</span>':'<em>照片</em><p>没有照片</p>'}</div>`,
      music:()=>`<div class="pp-wg pp-wg-mu" data-pt="music" role="button" tabindex="0"><span class="art"></span><div><strong>${mu?E(mu.t):'未在播放'}</strong><span>${mu?E(mu.a):'资料库是空的'}</span></div><span class="pl">${ic(S.playing?'pause':'play')}</span></div>`,
      apps:()=>['photos','memos','calendar','footprints'].map(k=>appIcon(k)).join(''),
      memo:()=>`<div class="pp-wg pp-wg-sm pp-wg-memo" data-pt="memos" role="button" tabindex="0"><em>备忘录</em>${(memos(c)[0]?`<b>${E(memos(c)[0].title||'')}</b><p>${E(String(memos(c)[0].content||'').replace(/\n/g,' '))}</p>`:'<p>没有备忘录</p>')}</div>`,
      search:()=>`<div class="pp-wg pp-wg-sm pp-wg-sr" data-pt="searches" role="button" tabindex="0"><em>${ic('search')}最近搜索</em>${searches(c).slice(0,3).map(q=>`<p>${E(q)}</p>`).join('')||'<p class="nil">没有最近搜索</p>'}</div>`};
    return `<div class="pp-home">${wallDiv(c,'home')}<div class="pp-wall-sh home"></div>${statusBar(true)}
      <div class="pp-hs">${o.wg.filter(k=>!o.wgOff.includes(k)).map(k=>W[k]()).join('')}</div>
      <div class="pp-dots"><i class="on"></i><i></i></div>
      <div class="pp-dock">${['calls','chats','searches','music'].map(k=>appIcon(k,false)).join('')}</div>
      <div class="pp-hb lt"></div></div>`}

  /* ---------- 各 App ---------- */
  function nav(title,o={}){return `<div class="pp-nv">${o.back?`<button type="button" class="pp-nb" data-sub-back>${ic('back')}<span>${E(o.back)}</span></button>`:`<button type="button" class="pp-nb pp-hm" data-gohome aria-label="回到主屏幕">${ic('back')}<span>主屏幕</span></button>`}<b>${E(o.small||'')}</b>${o.right||'<span></span>'}</div>${title?`<h1 class="pp-lt">${E(title)}</h1>`:''}`}
  const aiBtn=k=>`<button type="button" class="pp-nb r" data-gen="${k}" aria-label="按人设重新生成这一项">${ic('redo')}</button>`;
  const EMPTYIC={photos:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/>',memos:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',searches:G.search,calls:'<path d="M8 4h3l1.5 4.5-2.3 1.5a10 10 0 0 0 3.8 3.8l1.5-2.3L20 13v3a2 2 0 0 1-2 2C10.3 18 6 13.7 6 6a2 2 0 0 1 2-2z"/>',chats:'<path d="M12 5c-4.7 0-8.5 3-8.5 6.8 0 2.2 1.3 4.1 3.3 5.4L6 20l3.4-1.6c.8.2 1.7.3 2.6.3 4.7 0 8.5-3 8.5-6.9S16.7 5 12 5z"/>',music:'<path d="M9.5 17V6.5l9-2V15"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="15" r="2"/>',calendar:'<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',footprints:G.pin};
  const empty=(k,t)=>`<div class="pp-none"><span class="ic"><svg viewBox="0 0 24 24">${EMPTYIC[k]||''}</svg></span><b>${t}</b><p>这部手机里还什么都没有。<br>可以按 ${E(short(S.c.name))} 的人设生成。</p><button type="button" data-genall>生成手机内容</button></div>`;
  const sf=ph=>`<div class="pp-sf">${ic('search')}<input type="search" placeholder="${ph}" aria-label="${ph}"></div>`;
  const A={};
  A.photos=c=>{const L=photos(c);
    if(S.sub!=null&&L[S.sub]){const p=L[S.sub];return `<div class="pp-a pp-a-dark">${nav('',{back:'图库',small:fmt(p.ts)})}<div class="pp-phv">${thumb(p,'big')}</div><div class="pp-phc"><b>${E(p.cap||'')}</b><p>${fmt(p.ts)} · ${E(short(c.name))} 的 iPhone</p></div></div>`}
    if(!L.length)return `<div class="pp-a">${nav('图库',{right:aiBtn('photos')})}${empty('photos','没有照片')}</div>`;
    return `<div class="pp-a">${nav('图库',{right:aiBtn('photos')})}<p class="pp-lts">${L.length} 张照片 · 最近项目</p><div class="pp-pgrid">${L.map((p,i)=>`<button type="button" data-ph="${i}" aria-label="${E(p.cap||'照片')}">${thumb(p,'sq')}</button>`).join('')}</div>
      <div class="pp-tabbar">${['图库','为你推荐','相簿','搜索'].map((t,i)=>`<span class="${i?'':'on'}">${t}</span>`).join('')}</div></div>`};
  A.memos=c=>{const L=memos(c);
    if(S.sub!=null&&L[S.sub]){const m=L[S.sub];return `<div class="pp-a pp-a-note">${nav('',{back:'备忘录'})}<article class="pp-note"><i>${E(m.time||'')}</i><h2>${E(m.title||'')}</h2><div>${E(m.content||'').replace(/\n/g,'<br>')}</div></article></div>`}
    if(!L.length)return `<div class="pp-a pp-a-grp">${nav('备忘录',{right:aiBtn('memos')})}${empty('memos','没有备忘录')}</div>`;
    return `<div class="pp-a pp-a-grp">${nav('备忘录',{right:aiBtn('memos')})}${sf('搜索')}<div class="pp-sh">${L.some(m=>m.pin)?'':'最近'}</div><div class="pp-grp">${L.map((m,i)=>`<div class="pp-li tap" data-memo="${i}" data-s="${E(((m.title||'')+' '+(m.content||'')).toLowerCase())}"><div><b>${m.pin?'<span class="pp-pin">●</span>':''}${E(m.title||'无标题')}</b><p><span>${E(m.time||'')}</span>${E(String(m.content||'').replace(/\n/g,' '))}</p></div></div>`).join('')||'<div class="pp-empty">没有备忘录</div>'}</div><p class="pp-foot">${L.length} 个备忘录</p></div>`};
  A.chats=c=>{const th=thread(c),me=myName(),OT=others(c);
    if(S.sub==='me'){return `<div class="pp-a pp-a-th">${nav('',{back:'信息',small:''})}<div class="pp-thh"><span class="pp-av lg">${E(me[0]||'你')}</span><b>${E(me)} ›</b></div><div class="pp-thread">${th.map((m,i)=>{const prev=th[i-1];const ts=mTs(m);const gap=ts&&(!prev||!mTs(prev)||ts-mTs(prev)>36e5);
      return `${gap?`<i class="pp-tsep">${E(fmt(ts))}</i>`:''}<div class="pp-bub ${m.role==='user'?'l':'r'}">${E(mTxt(m))}</div>`}).join('')||'<div class="pp-empty">还没有聊天记录</div>'}${th.length&&th[th.length-1].role!=='user'?'<i class="pp-read">已读</i>':''}</div><div class="pp-inp"><span>iMessage 信息</span></div></div>`}
    if(typeof S.sub==='number'&&OT[S.sub]){const x=OT[S.sub];const ms=x.msgs&&x.msgs.length?x.msgs:[{from:'them',text:x.last}];return `<div class="pp-a pp-a-th">${nav('',{back:'信息'})}<div class="pp-thh"><span class="pp-av lg g">${E(x.who[0])}</span><b>${E(x.who)} ›</b></div><div class="pp-thread"><i class="pp-tsep">${E(fmt(x.ts))}</i>${ms.map(m=>`<div class="pp-bub ${m.from==='me'?'r':'l'}">${E(m.text)}</div>`).join('')}</div><div class="pp-inp"><span>信息</span></div></div>`}
    const last=th[th.length-1];
    return `<div class="pp-a">${nav('信息',{right:aiBtn('chats')})}${sf('搜索')}
      <div class="pp-pins"><button type="button" data-thread="me"><span class="pp-av xl">${E(me[0]||'你')}</span><i>${E(me)}</i>${last?`<em>${E(mTxt(last).slice(0,12))}</em>`:''}</button></div>
      <div class="pp-msgs">${last?`<div class="pp-mr tap" data-thread="me" data-s="${E((me+mTxt(last)).toLowerCase())}"><span class="pp-av lg">${E(me[0]||'你')}</span><div><div class="t"><b>${E(me)}</b><i>${mTs(last)?dayLbl(mTs(last)):''} ›</i></div><p>${E(last.role==='user'?mTxt(last):'你：'+mTxt(last))}</p></div></div>`:''}
      ${!last&&!OT.length?empty('chats','没有信息'):''}${OT.map((x,i)=>`<div class="pp-mr tap" data-thread="${i}" data-s="${E((x.who+x.last).toLowerCase())}"><span class="pp-av lg g">${E(x.who[0])}</span><div><div class="t"><b>${E(x.who)}</b><i>${dayLbl(x.ts)} ›</i></div><p>${E(x.last)}</p></div></div>`).join('')}</div></div>`};
  A.calls=c=>{const me=myName(),CL=calls(c);const L=CL.filter(x=>S.cf==='all'||x.type==='miss');
    return `<div class="pp-a">${nav('',{right:aiBtn('calls')})}<div class="pp-segs"><button type="button" class="${S.cf==='all'?'on':''}" data-cf="all">全部</button><button type="button" class="${S.cf==='miss'?'on':''}" data-cf="miss">未接来电</button></div><h1 class="pp-lt">最近通话</h1>
      <div class="pp-calls">${L.map(x=>`<div class="pp-cr"><span class="d">${x.type==='out'?ic('phoneOut'):''}</span><div><b class="${x.type==='miss'?'miss':''}">${E(x.who==='你'?me:x.who)}</b><p>${x.type==='out'?'呼出':x.type==='in'?'呼入':'未接来电'}${x.dur?' · '+x.dur:''}</p></div><i>${dayLbl(x.ts)}</i>${ic('info','inf')}</div>`).join('')||(CL.length?'<div class="pp-empty">没有未接来电</div>':empty('calls','没有通话记录'))}</div>
      <div class="pp-tabbar">${['个人收藏','最近通话','通讯录','拨号键盘','语音留言'].map((t,i)=>`<span class="${i===1?'on':''}">${t}</span>`).join('')}</div></div>`};
  A.searches=c=>{const L=searches(c),nm=short(c.name);
    if(!L.length)return `<div class="pp-a pp-a-grp">${nav('历史记录',{right:aiBtn('searches')})}${empty('searches','没有历史记录')}</div>`;
    return `<div class="pp-a pp-a-grp">${nav('历史记录',{right:aiBtn('searches')})}${sf('搜索历史记录')}<div class="pp-sh">今天</div><div class="pp-grp">${L.map((q,i)=>`<div class="pp-li" data-s="${E(String(q).toLowerCase())}"><span class="pp-fav">${ic(i%3?'search':'globe')}</span><div><b class="n">${E(q)}</b><p>搜索 · ${E(nm)} 的 iPhone</p></div></div>`).join('')||'<div class="pp-empty">没有历史记录</div>'}</div><p class="pp-foot">无痕浏览已关闭</p></div>`};
  A.music=c=>{const L=music(c);if(!L.length)return `<div class="pp-a">${nav('',{right:aiBtn('music')})}<h1 class="pp-lt">资料库</h1>${empty('music','资料库是空的')}</div>`;const cur=L[S.track%L.length];
    return `<div class="pp-a">${nav('',{right:aiBtn('music')})}<h1 class="pp-lt">资料库</h1>${AI(c).list?`<p class="pp-lts">歌单 · ${E(AI(c).list)}</p>`:''}
      <div class="pp-np"><span class="art"><i></i></span><div><strong>${E(cur.t)}</strong><span>${E(cur.a)}</span><div class="bar"><i style="width:${S.playing?46:32}%"></i></div></div></div>
      <div class="pp-ctl"><button type="button" data-mu="prev" aria-label="上一首">${ic('prev')}</button><button type="button" data-mu="play" class="big" aria-label="${S.playing?'暂停':'播放'}">${ic(S.playing?'pause':'play')}</button><button type="button" data-mu="next" aria-label="下一首">${ic('next')}</button></div>
      <div class="pp-sh">最近常听</div><div class="pp-songs">${L.map((s,i)=>`<div class="pp-song tap ${i===S.track%L.length?'on':''}" data-track="${i}"><span class="n">${i+1}</span><div><b>${E(s.t)}</b><p>${E(s.a)}</p></div><i>${s.plays>0?s.plays+' 次':''}</i></div>`).join('')}</div></div>`};
  A.calendar=c=>{const L=events(c),d=new Date(),y=d.getFullYear(),mo=d.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
    const has=new Set(L.filter(e=>new Date(e.at).getMonth()===mo).map(e=>new Date(e.at).getDate()));
    const cells=[];for(let i=0;i<first;i++)cells.push('<span></span>');for(let k=1;k<=days;k++)cells.push(`<span class="${k===d.getDate()?'td':''}">${k}${has.has(k)?'<i></i>':''}</span>`);
    const groups={};L.forEach(e=>{const k=new Date(e.at).toDateString();(groups[k]=groups[k]||[]).push(e)});
    return `<div class="pp-a">${nav('',{right:aiBtn('events')})}<h1 class="pp-lt">${mo+1}月</h1><div class="pp-cal"><div class="wk">${[...WK].map(w=>`<b>${w}</b>`).join('')}</div><div class="ds">${cells.join('')}</div></div>
      <div class="pp-evs">${L.length?'':empty('calendar','没有日程')}${Object.keys(groups).map(k=>{const dd=new Date(k);return `<div class="pp-sh">${dd.getMonth()+1}月${dd.getDate()}日 星期${WK[dd.getDay()]}${dd.toDateString()===d.toDateString()?' · 今天':''}</div>${groups[k].map(e=>`<div class="pp-ev"><i></i><div><b>${E(e.title)}</b><p>${hhmm(new Date(e.at))} – ${hhmm(new Date(e.end))}${e.where?' · '+E(e.where):''}</p></div></div>`).join('')}`}).join('')}</div></div>`};
  A.footprints=c=>{const L=footprints(c);
    return `<div class="pp-a pp-a-map"><button type="button" class="pp-mapx" data-gohome aria-label="回到主屏幕">${ic('back')}<span>主屏幕</span></button><div class="pp-map">${Array.from({length:7},(_,i)=>`<i style="top:${8+i*14}%;transform:rotate(${(i%2?-1:1)*(8+i*3)}deg)"></i>`).join('')}${Array.from({length:5},(_,i)=>`<b style="left:${10+i*20}%;transform:rotate(${(i%2?1:-1)*12}deg)"></b>`).join('')}${L.map((f,i)=>`<span class="pin" style="left:${22+(hsh(f.place)%56)}%;top:${18+(hsh(f.place+i)%50)}%"><i></i><em>${E(f.place)}</em></span>`).join('')}</div>
      <div class="pp-sheet"><span class="grab"></span><div class="pp-shr">${sf('搜索地图')}${aiBtn('footprints')}</div><div class="pp-sh">重要地点 · ${L.length}</div><div class="pp-grp">${L.map(f=>`<div class="pp-li"><span class="pp-fav">${ic('pin')}</span><div><div class="t"><b class="n">${E(f.place)}</b><i>${E(f.time||'')}</i></div><p>${E(f.note||'')}</p></div></div>`).join('')||empty('footprints','没有足迹')}</div></div></div>`};

  /* ---------- 渲染 ---------- */
  function picker(){const L=chars();if(L.length<2)return '';
    return `<div class="pp-pick ${S.pickOpen?'on':''}" role="dialog" aria-label="查看谁的手机"><b>查看谁的手机</b>${L.map(x=>`<button type="button" data-who="${E(x.id)}" class="${x.id===S.c.id?'on':''}"><span class="pp-av md">${E(short(x.name)[0]||'·')}</span><span><strong>${E(short(x.name))}</strong><small>${E(x.tag||'')}</small></span>${x.id===S.c.id?'<i>✓</i>':''}</button>`).join('')}</div>`}
  function screenHTML(){const c=S.c;let app='';if(S.app&&A[S.app]){try{app=`<div class="pp-appwin">${statusBar(false)}${A[S.app](c)}<div class="pp-hb" data-home role="button" aria-label="回到主屏幕"></div></div>`}catch(e){console.error('[peek-phone]',e);app=''}}
    return `${homeHTML(c)}${app}${S.locked?lockHTML(c):''}${S.busy?`<div class="pp-busy" role="status" aria-live="polite"><div><span class="spin"></span><b>${E(S.busy)}</b><p>请稍等，不要关闭</p></div></div>`:''}`}
  function render(){const c=S.c;const nm=short(c.name);
    titleEl.textContent='查手机';slot.innerHTML=chars().length>1?`<button type="button" class="pp-who" aria-label="切换角色">${E(nm)}${ic('chevD')}</button>`:'';
    if(appEl.dataset.axrv!=='peek-phone')appEl.dataset.axrv='peek-phone';if(!appEl.classList.contains('pp-on'))appEl.classList.add('pp-on');
    box.innerHTML=`<div class="pp-stage"><div class="pp-dwrap"><div class="pp-device" style="${frameStyle(c)}" aria-label="${E(nm)} 的 iPhone"><div class="pp-screen ${scrDark(c)?'dark':''} ic-${deco(c).icon}" data-app="${S.app||''}">${screenHTML()}</div><span class="pp-btn a"></span><span class="pp-btn b"></span><span class="pp-btn c"></span><span class="pp-btn d"></span></div></div><div class="pp-capr"><p class="pp-cap">${E(nm)} 的 iPhone · 只读</p><button type="button" class="pp-genb pp-decob" data-deco aria-label="美化这部手机">${ic('brush')}<span>美化</span></button><button type="button" class="pp-genb" data-genall ${S.busy?'disabled':''}>${ic('redo')}<span>${isEmpty(c)?'生成手机内容':'重新生成'}</span></button></div>${picker()}</div>`;
    root=box.querySelector('.pp-stage');size();bind();
    if(ro)ro.disconnect();if(window.ResizeObserver){ro=new ResizeObserver(size);ro.observe(root)}
    clearInterval(clockT);clockT=setInterval(()=>{if(!document.contains(root)){clearInterval(clockT);return}root.querySelectorAll('.pp-sb b').forEach(b=>b.textContent=hhmm(new Date()));const t=root.querySelector('.pp-lk-time');t&&(t.textContent=hhmm(new Date()))},20000)}
  function size(){if(!root)return;const wr=root.querySelector('.pp-dwrap'),dv=root.querySelector('.pp-device');const W=root.clientWidth-36,H=root.clientHeight-40;if(W<=0||H<=0)return;const LW=338,LH=718;const k=Math.min(W/LW,H/LH,1.15);wr.style.width=(LW*k)+'px';wr.style.height=(LH*k)+'px';dv.style.transform=`scale(${k.toFixed(4)})`}
  function repaint(){const sc=root&&root.querySelector('.pp-screen');if(!sc){render();return}const st=sc.querySelector('.pp-appwin .pp-a');const keep=st?st.scrollTop:0;sc.dataset.app=S.app||'';sc.innerHTML=screenHTML();bindScreen(sc);return keep}
  function openApp(k,sub){S.locked=false;S.unlocking=false;S.app=k;S.sub=sub==null?null:sub;repaint();const w=root.querySelector('.pp-appwin');w&&w.classList.add('in');}
  function goHome(){const w=root.querySelector('.pp-appwin');S.app=null;S.sub=null;if(w){w.classList.add('out');setTimeout(repaint,230)}else repaint()}
  function unlock(){if(!S.locked||S.unlocking)return;S.unlocking=true;const l=root.querySelector('.pp-lock');if(l){l.classList.add('go');const i=l.querySelector('.pp-lk-ic');i&&(i.innerHTML=ic('unlock'))}setTimeout(()=>{S.locked=false;S.unlocking=false;repaint()},420)}
  function swipeUp(el,fn){let y0=null;el.addEventListener('pointerdown',e=>{y0=e.clientY;try{el.setPointerCapture(e.pointerId)}catch(err){}});el.addEventListener('pointerup',e=>{if(y0==null)return;const dy=e.clientY-y0;y0=null;if(dy<-30){e.preventDefault();e.stopPropagation();el._sw=1;fn()}});
    el.addEventListener('click',e=>{if(el._sw){el._sw=0;e.stopPropagation();return}})}
  function bind(){const who=slot.querySelector('.pp-who');who&&(who.onclick=e=>{e.stopPropagation();S.pickOpen=!S.pickOpen;root.querySelector('.pp-pick').classList.toggle('on',S.pickOpen)});
    root.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{const c=chars().find(x=>x.id===b.dataset.who);if(c){S.c=c;S.decoOpen=false;S.locked=true;S.app=null;S.sub=null;S.pickOpen=false;S.track=0;S.playing=false;render()}});
    root.addEventListener('click',e=>{if(S.pickOpen&&!e.target.closest('.pp-pick')){S.pickOpen=false;root.querySelector('.pp-pick').classList.remove('on')}});
    root.querySelectorAll('.pp-capr [data-deco]').forEach(b=>b.onclick=e=>{e.stopPropagation();S.decoOpen?closeDeco():openDeco()});
    if(S.decoOpen)openDeco();
    root.querySelectorAll('.pp-capr [data-genall]').forEach(b=>b.onclick=e=>{e.stopPropagation();askGen(ALL)});
    bindScreen(root.querySelector('.pp-screen'))}
  function bindScreen(sc){
    sc.querySelectorAll('[data-pt]').forEach(b=>{b.onclick=e=>{e.stopPropagation();openApp(b.dataset.pt)};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openApp(b.dataset.pt)}}});
    const lk=sc.querySelector('.pp-lock');if(lk){swipeUp(lk,unlock);lk.addEventListener('click',unlock)}
    const hm=sc.querySelector('.pp-home');hm&&longPress(hm,openDeco);
    sc.querySelectorAll('[data-gohome]').forEach(b=>b.onclick=e=>{e.stopPropagation();goHome()});
    const hb=sc.querySelector('[data-home]');if(hb){swipeUp(hb,goHome);hb.addEventListener('click',goHome)}
    const win=sc.querySelector('.pp-appwin');if(!win)return;
    win.querySelectorAll('[data-sub-back]').forEach(b=>b.onclick=()=>{S.sub=null;repaint()});
    win.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{S.sub=+b.dataset.ph;repaint()});
    win.querySelectorAll('[data-memo]').forEach(b=>b.onclick=()=>{S.sub=+b.dataset.memo;repaint()});
    win.querySelectorAll('[data-thread]').forEach(b=>b.onclick=()=>{S.sub=b.dataset.thread==='me'?'me':+b.dataset.thread;repaint();const t=root.querySelector('.pp-appwin .pp-a');t&&(t.scrollTop=t.scrollHeight)});
    win.querySelectorAll('[data-cf]').forEach(b=>b.onclick=()=>{S.cf=b.dataset.cf;repaint()});
    win.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{S.track=+b.dataset.track;S.playing=true;const k=repaint();const a=root.querySelector('.pp-appwin .pp-a');a&&(a.scrollTop=k)});
    win.querySelectorAll('[data-mu]').forEach(b=>b.onclick=()=>{const n=music(S.c).length||1;if(b.dataset.mu==='play')S.playing=!S.playing;else{S.track=(S.track+(b.dataset.mu==='next'?1:n-1))%n;S.playing=true}repaint()});
    win.querySelectorAll('[data-gen]').forEach(b=>b.onclick=e=>{e.stopPropagation();askGen([b.dataset.gen])});
    win.querySelectorAll('[data-genall]').forEach(b=>b.onclick=e=>{e.stopPropagation();askGen(ALL)});
    const q=win.querySelector('.pp-sf input');q&&(q.oninput=()=>{const k=q.value.trim().toLowerCase();win.querySelectorAll('[data-s]').forEach(a=>a.style.display=!k||a.dataset.s.includes(k)?'':'none')});
  }

  /* ---------- 美化面板 ---------- */
  const FRAMES={black:['黑色','linear-gradient(145deg,#3a3a3d,#151516 40%,#2a2a2c)','#5b5b5f'],silver:['银色','linear-gradient(145deg,#f1f1f3,#b9b9be 42%,#e2e2e5)','#ffffff'],
    white:['白色','linear-gradient(145deg,#ffffff,#e6e6ea 45%,#f6f6f8)','#ffffff'],graphite:['石墨','linear-gradient(145deg,#6e6e73,#3f3f43 42%,#5a5a5e)','#8e8e93']};
  function frameStyle(c){const f=deco(c).frame;if(FRAMES[f])return f==='black'?'':`background:${FRAMES[f][1]};box-shadow:0 0 0 1.5px ${FRAMES[f][2]} inset,0 0 0 1px rgba(0,0,0,.25),0 30px 60px -20px rgba(0,0,0,.4),0 12px 24px -10px rgba(0,0,0,.2)`;
    if(/^#[0-9a-f]{6}$/i.test(f))return `background:linear-gradient(145deg,color-mix(in srgb,${f} 80%,#fff),${f} 45%,color-mix(in srgb,${f} 75%,#000));box-shadow:0 0 0 1.5px color-mix(in srgb,${f} 60%,#fff) inset,0 0 0 1px rgba(0,0,0,.3),0 30px 60px -20px rgba(0,0,0,.4)`;return ''}
  const scrDark=c=>{const l=deco(c).look;return l==='dark'||(l!=='light'&&isNight())};
  const CLOCKS={sf:'标准',thin:'纤细',rounded:'圆体',serif:'衬线',stack:'叠放'};
  const WALLS=[['auto','自动'],['p:curio','旧物'],['p:torn-a','撕页 A'],['p:torn-b','撕页 B'],['p:bramble','荆棘'],['p:la-rose','玫瑰'],['p:rose-twig','枝条'],['g:mist','雾'],['g:dark','夜'],['g:light','晨'],['g:graphite','石墨'],['g:paper','纸']];
  function pickImage(max){return new Promise(ok=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.style.display='none';document.body.appendChild(i);
    i.onchange=()=>{const f=i.files&&i.files[0];i.remove();if(!f)return ok('');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',.82))};im.onerror=()=>ok('');im.src=r.result};r.readAsDataURL(f)};i.click()})}
  function swatch(c,which,k,lbl){const o=deco(c);const cur=which==='home'?o.home:o.lock;let st='';
    if(k==='same')st='background:repeating-linear-gradient(135deg,rgba(118,118,128,.18) 0 6px,transparent 6px 12px)';
    else if(k==='auto'){const x=wallStyle(c);st=x}else if(k==='img'){const im=which==='home'?o.homeImg:o.lockImg;st=im?`background-image:url('${E(im)}');background-size:cover;background-position:center`:''}
    else if(WP[k]){const W=WP[k];st=`background-image:url(assets/apps-skin/${W[0]}.webp);background-position:${W[1]};background-size:${W[2]}`}else st=`background:${WG[k]}`;
    return `<button type="button" class="pp-sw ${cur===k?'on':''} ${k==='img'?'up':''} ${/bramble|rose/.test(k)?'art':''}" data-wall="${which}" data-k="${k}"><span style="${st}">${k==='img'&&!(which==='home'?o.homeImg:o.lockImg)?'+':''}</span><i>${E(lbl)}</i></button>`}
  function decoHTML(){const c=S.c,o=deco(c),nm=short(c.name);const seg=(key,opts)=>`<div class="pp-seg">${opts.map(([v,l])=>`<button type="button" class="${o[key]===v?'on':''}" data-set="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
    const d=new Date();
    return `<div class="pp-dk-hd"><span class="grab"></span><b>美化 · ${E(nm)} 的手机</b><button type="button" data-deco-done>完成</button></div><div class="pp-dk-bd">
      <h6>外观</h6>${seg('look',[['auto','跟随系统'],['light','浅色'],['dark','深色']])}
      <h6>锁屏墙纸</h6><div class="pp-sws">${WALLS.map(([k,l])=>swatch(c,'lock',k,l)).join('')}${swatch(c,'lock','img','上传')}</div>
      <h6>主屏墙纸</h6><div class="pp-sws">${swatch(c,'home','same','同锁屏')}${WALLS.map(([k,l])=>swatch(c,'home',k,l)).join('')}${swatch(c,'home','img','上传')}</div>
      <h6>锁屏时钟</h6><div class="pp-cks">${Object.entries(CLOCKS).map(([k,l])=>`<button type="button" class="${o.clock===k?'on':''}" data-set="clock" data-v="${k}"><span class="ck-${k}">${k==='stack'?`<span>${pad(d.getHours())}</span><span>${pad(d.getMinutes())}</span>`:hhmm(d)}</span><i>${l}</i></button>`).join('')}</div>
      <h6>机身颜色</h6><div class="pp-frs">${Object.entries(FRAMES).map(([k,v])=>`<button type="button" class="${o.frame===k?'on':''}" data-set="frame" data-v="${k}" aria-label="${v[0]}"><span style="background:${v[1]}"></span><i>${v[0]}</i></button>`).join('')}<label class="${/^#/.test(o.frame)?'on':''}"><span style="background:${/^#/.test(o.frame)?o.frame:'conic-gradient(#e5e5ea,#8e8e93,#3a3a3c,#c7c7cc,#e5e5ea)'}"><input type="color" value="${/^#/.test(o.frame)?o.frame:'#7a7a80'}" data-frame-custom aria-label="自定义机身颜色"></span><i>自定义</i></label></div>
      <h6>图标风格</h6>${seg('icon',[['default','默认'],['mono','单色'],['glass','玻璃']])}
      <h6>自定义图标</h6><div class="pp-grp pp-dk-ics">${Object.keys(APPS).map(k=>`<div class="pp-li"><span class="pp-dk-ic">${appIcon(k,false)}</span><div><b class="n">${APPS[k][0]}</b></div><button type="button" class="pp-mini" data-icon="${k}">更换</button>${o.icons[k]?`<button type="button" class="pp-mini g" data-icon-reset="${k}">还原</button>`:''}</div>`).join('')}</div>
      <h6>小组件</h6><div class="pp-grp">${o.wg.map((k,i)=>`<div class="pp-li pp-wgr"><div><b class="n">${WIDGETS[k]}</b></div><button type="button" class="pp-mini g" data-wg-up="${k}" ${i?'':'disabled'} aria-label="上移">↑</button><button type="button" class="pp-mini g" data-wg-dn="${k}" ${i<o.wg.length-1?'':'disabled'} aria-label="下移">↓</button><button type="button" class="pp-tg ${o.wgOff.includes(k)?'':'on'}" data-wg-tg="${k}" role="switch" aria-checked="${!o.wgOff.includes(k)}" aria-label="显示${WIDGETS[k]}"><i></i></button></div>`).join('')}</div>
      <button type="button" class="pp-dk-reset" data-deco-reset>恢复默认样式</button></div>`}
  function openDeco(){if(!root)return;let sh=root.querySelector('.pp-deco');if(!sh){sh=document.createElement('div');sh.className='pp-deco-wrap';sh.innerHTML='<div class="pp-deco" role="dialog" aria-label="美化手机"></div>';root.appendChild(sh);
      sh.addEventListener('click',e=>{if(e.target===sh)closeDeco()});requestAnimationFrame(()=>sh.classList.add('on'))}
    S.decoOpen=true;drawDeco()}
  function closeDeco(){const w=root&&root.querySelector('.pp-deco-wrap');S.decoOpen=false;if(w){w.classList.remove('on');setTimeout(()=>w.remove(),220)}}
  function applyDeco(){save();const dv=root.querySelector('.pp-device');dv.setAttribute('style',(dv.getAttribute('style')||'').replace(/background[^;]*;?|box-shadow[^;]*;?/g,'')+';'+frameStyle(S.c));
    const sc=root.querySelector('.pp-screen');sc.className=`pp-screen ${scrDark(S.c)?'dark':''} ic-${deco(S.c).icon}`;repaint();drawDeco()}
  function drawDeco(){const p=root&&root.querySelector('.pp-deco');if(!p)return;const bd=p.querySelector('.pp-dk-bd'),top=bd?bd.scrollTop:0;const sx=[...p.querySelectorAll('.pp-sws')].map(x=>x.scrollLeft);
    p.innerHTML=decoHTML();const nb=p.querySelector('.pp-dk-bd');nb.scrollTop=top;p.querySelectorAll('.pp-sws').forEach((x,i)=>x.scrollLeft=sx[i]||0);const o=deco(S.c);
    p.querySelector('[data-deco-done]').onclick=closeDeco;
    p.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{o[b.dataset.set]=b.dataset.v;applyDeco()});
    const cc=p.querySelector('[data-frame-custom]');cc&&(cc.oninput=()=>{o.frame=cc.value;const dv=root.querySelector('.pp-device');dv.setAttribute('style',dv.getAttribute('style').replace(/background[^;]*;?|box-shadow[^;]*;?/g,'')+';'+frameStyle(S.c))},cc.onchange=()=>{o.frame=cc.value;applyDeco()});
    p.querySelectorAll('[data-wall]').forEach(b=>b.onclick=async()=>{const w=b.dataset.wall,k=b.dataset.k;
      if(k==='img'){const im=await pickImage(900);if(!im&&!(w==='home'?o.homeImg:o.lockImg))return;if(im){if(w==='home')o.homeImg=im;else o.lockImg=im}}
      if(w==='home')o.home=k;else o.lock=k;applyDeco()});
    p.querySelectorAll('[data-icon]').forEach(b=>b.onclick=async()=>{const im=await pickImage(160);if(im){o.icons[b.dataset.icon]=im;applyDeco()}});
    p.querySelectorAll('[data-icon-reset]').forEach(b=>b.onclick=()=>{delete o.icons[b.dataset.iconReset];applyDeco()});
    const mv=(k,dx)=>{const i=o.wg.indexOf(k),j=i+dx;if(j<0||j>=o.wg.length)return;[o.wg[i],o.wg[j]]=[o.wg[j],o.wg[i]];applyDeco()};
    p.querySelectorAll('[data-wg-up]').forEach(b=>b.onclick=()=>mv(b.dataset.wgUp,-1));p.querySelectorAll('[data-wg-dn]').forEach(b=>b.onclick=()=>mv(b.dataset.wgDn,1));
    p.querySelectorAll('[data-wg-tg]').forEach(b=>b.onclick=()=>{const k=b.dataset.wgTg;o.wgOff=o.wgOff.includes(k)?o.wgOff.filter(x=>x!==k):[...o.wgOff,k];applyDeco()});
    p.querySelector('[data-deco-reset]').onclick=()=>{seed(S.c).deco=DECO0();applyDeco()}}
  function longPress(el,fn){let t=0,x0=0,y0=0,fired=false;el.addEventListener('pointerdown',e=>{if(S.locked)return;fired=false;x0=e.clientX;y0=e.clientY;clearTimeout(t);t=setTimeout(()=>{fired=true;fn()},550)});
    const stop=()=>clearTimeout(t);el.addEventListener('pointerup',stop);el.addEventListener('pointercancel',stop);el.addEventListener('pointerleave',stop);
    el.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0)>10)stop()});
    el.addEventListener('click',e=>{if(fired){fired=false;e.stopPropagation();e.preventDefault()}},true);el.addEventListener('contextmenu',e=>e.preventDefault())}

  /* ---------- 生成：确认 → 加载 → 结果/错误 ---------- */
  function showAlert(o){return new Promise(done=>{if(!root)return done(-1);root.querySelector('.pp-alert-wrap')?.remove();const w=document.createElement('div');w.className='pp-alert-wrap';
    w.innerHTML=`<div class="pp-alert" role="alertdialog" aria-modal="true" aria-label="${E(o.title)}"><div class="bd"><b>${E(o.title)}</b><p>${E(o.msg).replace(/\n/g,'<br>')}</p>${o.warn?`<p class="warn">${E(o.warn)}</p>`:''}${o.check?`<label class="ck"><input type="checkbox"><span>${E(o.check)}</span></label>`:''}</div><div class="bt ${o.btns.length>1?'two':''}">${o.btns.map((t,i)=>`<button type="button" data-i="${i}" class="${i===o.btns.length-1&&o.btns.length>1?'pri':''}">${E(t)}</button>`).join('')}</div></div>`;
    root.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));
    w.querySelectorAll('[data-i]').forEach(b=>b.onclick=e=>{e.stopPropagation();const ck=w.querySelector('.ck input');const r={i:+b.dataset.i,check:!!(ck&&ck.checked)};w.classList.remove('on');setTimeout(()=>w.remove(),180);done(r)});
    const f=w.querySelector('.pri')||w.querySelector('[data-i]');f&&f.focus()})}
  const LBL={photos:'照片',memos:'备忘录',searches:'Safari 搜索记录',calls:'通话记录',chats:'其他人的信息',music:'音乐资料库',events:'日历日程',footprints:'地图足迹',wall:'锁屏墙纸'};
  async function askGen(kinds){if(S.busy)return;const c=S.c,nm=short(c.name);
    if(!hasAI()){await showAlert({title:'还不能生成',msg:'先在设置里填写对话 API',btns:['好']});return}
    const all=kinds.length===ALL.length,had=all?!isEmpty(c):kinds.some(k=>{const v=AI(c)[k];return Array.isArray(v)?v.length:!!v});
    const r=await showAlert({title:all?'生成手机内容':'重新生成'+LBL[kinds[0]],
      msg:`会读取 ${nm} 的人设、说话风格、世界书和最近的聊天，调用一次对话 API，生成${all?'照片、备忘录、搜索记录、通话、其他人的信息、音乐、日历、地图足迹和锁屏墙纸':LBL[kinds[0]]}。${had?'\n已生成的'+(all?'内容':LBL[kinds[0]])+'会被替换。':''}`,
      warn:'会消耗 API 额度',check:hasImg()&&kinds.includes('photos')?'同时用生图 API 画出照片（最多 6 张，另计额度）':'',btns:['取消','生成']});
    if(!r||r.i!==1)return;
    S.busy=`正在按 ${nm} 的人设生成…`;render();
    try{await generate(kinds);
      if(r.check){S.busy='正在画照片…';repaint();await drawPhotos(c,(i,n)=>{S.busy=`正在画照片 ${i}/${n}…`;const b=root&&root.querySelector('.pp-busy b');b&&(b.textContent=S.busy)})}
      S.busy=null;if(all){S.locked=false}render();toast(all?'已生成 '+nm+' 的手机内容':'已重新生成'+LBL[kinds[0]])}
    catch(e){S.busy=null;render();await showAlert({title:'生成失败',msg:e&&e.message||'未知错误',btns:['好']})}}

  /* ---------- 接管查手机 ---------- */
  const prevRender=window.renderModuleView,prevOpen=window.openModuleApp;
  window.openModuleApp=function(id){if(id==='peek'){S.c=null;S.decoOpen=false;S.locked=true;S.app=null;S.sub=null;S.pickOpen=false}return prevOpen.apply(this,arguments)};
  window.renderModuleView=function(id){if(id!=='peek'){if(appEl.classList.contains('pp-on'))appEl.classList.remove('pp-on');return prevRender.apply(this,arguments)}
    try{cleanSamples()}catch(e){}
    if(!chars().length){appEl.classList.remove('pp-on');titleEl.textContent='查手机';if(slot)slot.innerHTML='';box.innerHTML='<div class="pp-empty" style="padding-top:120px">还没有角色<br><small style="opacity:.7">先在「档案」里创建一个角色，再来看 TA 的手机</small></div>';return}
    try{if(!S.c||!chars().some(x=>x.id===S.c.id))S.c=activeChar();else S.c=chars().find(x=>x.id===S.c.id)||S.c;render();return}catch(e){console.error('[peek-phone]',e);appEl.classList.remove('pp-on');return prevRender.apply(this,arguments)}};
  new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('pp-on')){appEl.classList.remove('pp-on');S.pickOpen=false}}).observe(appEl,{attributes:true,attributeFilter:['class']});
  const pv=document.getElementById('phoneViewport');if(pv)new MutationObserver(()=>{const sc=root&&document.contains(root)&&root.querySelector('.pp-screen');if(sc&&S.c)sc.classList.toggle('dark',scrDark(S.c))}).observe(pv,{attributes:true,attributeFilter:['class']});
  window.scPeekPhone={open:(app)=>{window.openModuleApp('peek');if(app)openApp(app)},state:S,generate:k=>askGen(k||ALL)};
})();
