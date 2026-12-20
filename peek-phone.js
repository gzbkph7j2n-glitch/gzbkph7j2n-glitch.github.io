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
  const activeChar=()=>{try{return getActiveChar()}catch(e){return chars()[0]||{id:'ar_1',name:'星野',persona:'',memories:[]}}};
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
    star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'};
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
  const appIcon=(k,lbl=true)=>{const a=APPS[k];const svg=typeof APPICON[k]==='function'?APPICON[k](new Date()):APPICON[k];
    return `<button type="button" class="pp-app" data-pt="${k}" aria-label="${a[0]}"><span class="pp-sq pp-sq-${a[1]}">${svg}</span>${lbl?`<i>${a[0]}</i>`:''}</button>`};

  /* ---------- 图像：沿用 apps-skin 的照片与线稿 ---------- */
  const thumb=(g,cls='')=>{if(g.src)return `<div class="pp-th ${cls}" style="background-image:url('${E(g.src)}');background-size:cover;background-position:center"></div>`;
    const t=g.t||'p1',k=t[0],n=+t.slice(1)||1;
    if(k==='a'){const m=['rose-twig','la-rose','bramble','rose-twig'][(n-1)%4];return `<div class="pp-th art ${cls}"><i style="-webkit-mask-image:url(assets/apps-skin/${m}.webp);mask-image:url(assets/apps-skin/${m}.webp);transform:rotate(${[-18,0,12,70][(n-1)%4]}deg)"></i></div>`}
    const P=[['curio',38,28,190],['curio',60,70,260],['torn-b',50,40,200],['torn-a',45,35,210],['curio',30,90,320],['torn-b',70,80,260],['torn-a',60,70,300],['curio',80,20,280]][(n-1)%8];
    return `<div class="pp-th ${cls}" style="background-image:url(assets/apps-skin/${P[0]}.webp);background-position:${P[1]}% ${P[2]}%;background-size:${P[3]}%"></div>`};

  /* ---------- 数据 ---------- */
  const POOL={
    music:[['Gymnopédie No.1','Erik Satie'],['Clair de Lune','Debussy'],['Nuvole Bianche','Ludovico Einaudi'],['Spiegel im Spiegel','Arvo Pärt'],['On the Nature of Daylight','Max Richter'],['Comptine d\'un autre été','Yann Tiersen'],['雨的印记','Yiruma'],['Ballade pour Adeline','Richard Clayderman'],['Hoppípolla','Sigur Rós'],['Re: Stacks','Bon Iver']],
    lists:['深夜','不睡的时候','雨天','只给一个人听']
  };
  function persona(c){return `${c.tag||''} ${c.persona||''}`}
  function derive(c){const p=persona(c),nm=short(c.name),me=myName(),r=hsh(c.id);const now=Date.now(),D=864e5,H=3600e3;
    const night=/夜|月|星|观测|光/.test(p),water=/水|祭|神殿|静/.test(p);
    const work=night?'天文台值班':water?'神殿晨祷':`${c.tag||'工作'}`;
    const t0=new Date();t0.setHours(0,0,0,0);const base=t0.getTime();
    const events=[
      {title:work,at:base+(night?21:7)*H,end:base+(night?23.5:8)*H,where:night?'旧天文台':water?'静水神殿':''},
      {title:`提醒${me}早点睡`,at:base+23*H,end:base+23*H+15*60e3,where:''},
      {title:`和${me}通话`,at:base+D+20.5*H,end:base+D+21.5*H,where:''},
      {title:night?'英仙座流星雨 · 观测窗口':water?'月相：满月，记得换水':'整理旧信',at:base+3*D+22*H,end:base+3*D+24*H,where:night?'天台':''},
      {title:'买白百合',at:base+5*D+17*H,end:base+5*D+17.5*H,where:'街角花店'}];
    const music=POOL.music.map((m,i)=>POOL.music[(i+r)%POOL.music.length]).slice(0,7).map((m,i)=>({t:m[0],a:m[1],plays:40-i*5-(r%5)}));
    const searches=night?['今晚云量预报','怎么分辨对方是不是累了','凌晨三点还醒着正常吗']:water?['银杏叶怎么做成书签','怎么不动声色地关心一个人','护短是缺点吗']:['送什么礼物不会太刻意','怎么说晚安比较自然'];
    return {events,music,searches,list:POOL.lists[r%POOL.lists.length]}}
  function seed(c){const all=PD().axsPeek||(PD().axsPeek={});let d=all[c.id];
    if(!d){const others=chars().filter(x=>x.id!==c.id).map(x=>short(x.name));const now=Date.now(),H=3600e3;
      d={photos:[{t:'p1',cap:'窗台上的花，忘了换水',ts:now-2*H},{t:'a2',cap:'旧书里夹着的玫瑰',ts:now-20*H},{t:'p3',cap:'路过的花店',ts:now-26*H},{t:'p2',cap:'雾散之前',ts:now-50*H},{t:'a1',cap:'图谱第 7 页',ts:now-74*H},{t:'p6',cap:'桌上的光',ts:now-98*H},{t:'p4',cap:'这张拍糊了',ts:now-150*H},{t:'a3',cap:'荆棘',ts:now-200*H},{t:'p7',cap:'凌晨两点',ts:now-260*H}],
        calls:[{who:'你',type:'out',ts:now-3*H,dur:'12:41'},{who:'你',type:'miss',ts:now-27*H,dur:''},{who:others[0]||'旧友',type:'in',ts:now-52*H,dur:'03:05'},{who:'你',type:'in',ts:now-75*H,dur:'48:10'},{who:'未知号码',type:'miss',ts:now-120*H,dur:''}],
        chats:[{who:others[0]||'旧友',last:'下次再一起去长廊吧。',ts:now-30*H},{who:'文件传输助手',last:'[图片]',ts:now-60*H},{who:'天文台值班群',last:'今晚云层太厚，观测取消。',ts:now-80*H}]};
      all[c.id]=d;save()}
    d.photos=d.photos||[];d.calls=d.calls||[];d.chats=d.chats||[];d.ai=d.ai||{};return d}
  const thread=c=>(PD().chatHistory||[]).filter(m=>(m.charId||PD().activeCharId)===c.id&&m.type!=='system');
  const mTxt=m=>{const t=m.type||'text';if(t==='image')return '[图片]';if(t==='sticker')return '[表情]';if(t==='voice')return '[语音]';if(t==='transfer')return '[转账]';if(t==='location')return '[位置]';if(t==='gift')return '[礼物]';if(t==='file')return '[文件]';return String(m.text||'')};
  const mTs=m=>{if(m.t)return m.t;if(typeof m.id==='number'&&m.id>1e12)return m.id;return 0};
  function memos(c){const pd=PD().peekData||{};const ai=(seed(c).ai.memos)||[];const mem=(c.memories||[]).map(x=>typeof x==='string'?x:(x&&(x.text||x.content))||'').filter(Boolean);
    const L=[...ai.map(m=>({...m,ai:1})),...(pd.memos||[]).map(m=>({...m}))];
    if(mem.length)L.push({title:'不想忘的事',content:mem.map(x=>'· '+x).join('\n'),time:'置顶',pin:1});
    return L}
  function searches(c){const pd=PD().peekData||{};const ai=seed(c).ai.searches||[];return [...ai,...(pd.searches||[]),...derive(c).searches.filter(x=>!(pd.searches||[]).includes(x))]}
  function music(c){return seed(c).ai.music||derive(c).music}
  function events(c){const ai=seed(c).ai.events;return (ai&&ai.length?ai:derive(c).events).slice().sort((a,b)=>a.at-b.at)}
  function photos(c){const ex=seed(c);const extra=[];thread(c).forEach(m=>{if(m.role!=='user'&&Array.isArray(m.images))m.images.forEach(x=>{const s=typeof x==='string'?x:(x&&x.u)||'';if(s&&!s.startsWith('idb:'))extra.push({src:s,cap:'发给'+myName()+'的照片',ts:mTs(m)||Date.now()})})});return [...extra.reverse(),...ex.photos]}

  /* ---------- AI（有 API Key 才可用） ---------- */
  const hasAI=()=>{const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)};
  async function callAI(messages){const a=appData.chatApi||{};if(!a.apiKey||!a.baseUrl)return '';
    try{const res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:.9})});
      if(!res.ok)return '';const d=await res.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}catch(e){return ''}}
  const ASK={memos:'写 3 条 TA 手机备忘录。JSON 数组，每项 {"title":"","content":"","time":"今天 02:14 这样的时间"}',
    searches:'写 6 条 TA 浏览器里最近的搜索记录。JSON 字符串数组',
    music:'写 7 首 TA 最近常听的真实存在的歌。JSON 数组，每项 {"t":"歌名","a":"歌手"}',
    events:'写 5 条 TA 未来一周日历里的日程。JSON 数组，每项 {"title":"","day":0到6的整数(0是今天),"time":"HH:MM","mins":时长分钟,"where":""}'};
  async function gen(kind){const c=S.c;const recent=thread(c).slice(-12).map(m=>(m.role==='user'?myName():short(c.name))+'：'+mTxt(m)).join('\n');
    const sys=`你在为一个虚构角色生成 TA 手机里的内容。角色：${c.name}（${c.tag||''}）。人设：${c.persona||''}。记忆：${(c.memories||[]).join('；')}。TA 最在意的人叫 ${myName()}。内容要贴合人设、克制、真实，像真人手机里会有的。只输出 JSON，不要解释。`;
    const r=await callAI([{role:'system',content:sys},{role:'user',content:ASK[kind]+(recent?'\n最近和'+myName()+'的聊天：\n'+recent:'')}]);
    const m=r.match(/\[[\s\S]*\]/);if(!m)return false;let arr;try{arr=JSON.parse(m[0])}catch(e){return false}if(!Array.isArray(arr)||!arr.length)return false;
    if(kind==='events'){const t0=new Date();t0.setHours(0,0,0,0);arr=arr.map(e=>{const[h,mi]=String(e.time||'20:00').split(':').map(Number);const at=t0.getTime()+(+e.day||0)*864e5+((h||0)*60+(mi||0))*60e3;return{title:String(e.title||''),at,end:at+(+e.mins||60)*60e3,where:String(e.where||'')}})}
    if(kind==='music')arr=arr.map((x,i)=>({t:String(x.t||x.title||''),a:String(x.a||x.artist||''),plays:40-i*5}));
    if(kind==='searches')arr=arr.map(String);
    seed(c).ai[kind]=arr;save();return true}

  /* ---------- 状态 ---------- */
  const S={c:null,locked:true,app:null,sub:null,playing:false,track:0,cf:'all',pickOpen:false,unlocking:false};
  let root=null,ro=null,clockT=0;

  function statusBar(dark){const d=new Date();return `<div class="pp-sb ${dark?'lt':''}"><b>${hhmm(d)}</b><span class="pp-island"></span><span class="pp-sbr"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8" opacity=".35"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5l2.2-2.6a3.2 3.2 0 0 0-4.4 0zM3.4 6.6a6.6 6.6 0 0 1 9.2 0l1.4-1.6a8.8 8.8 0 0 0-12 0zM.4 3.4a11 11 0 0 1 15.2 0L16.9 2A12.8 12.8 0 0 0-.9 2z"/></svg><span class="pp-bat"><i style="width:${40+hsh(S.c.id)%55}%"></i></span></span></div>`}
  function wallStyle(c){const k=hsh(c.id)%3;const W=[['curio','30% 50%','260%'],['torn-b','50% 40%','230%'],['torn-a','50% 30%','240%']][k];return `background-image:url(assets/apps-skin/${W[0]}.webp);background-position:${W[1]};background-size:${W[2]}`}

  function lockHTML(c){const d=new Date(),th=thread(c),lastU=[...th].reverse().find(m=>m.role==='user'),ex=seed(c),miss=ex.calls.filter(x=>x.type==='miss').length;
    const notes=[];if(lastU)notes.push(`<div class="pp-ntf"><span class="pp-ntf-ic pp-sq-dk">${APPICON.chats}</span><div><div class="t"><b>${E(myName())}</b><i>${mTs(lastU)?dayLbl(mTs(lastU)):'现在'}</i></div><p>${E(mTxt(lastU).slice(0,40))}</p></div></div>`);
    if(miss)notes.push(`<div class="pp-ntf"><span class="pp-ntf-ic pp-sq-md">${APPICON.calls}</span><div><div class="t"><b>电话</b><i>${dayLbl(ex.calls.find(x=>x.type==='miss').ts)}</i></div><p>${miss} 个未接来电</p></div></div>`);
    return `<div class="pp-lock ${S.unlocking?'go':''}"><div class="pp-wall" style="${wallStyle(c)}"></div><div class="pp-wall-sh"></div>${statusBar(true)}
      <div class="pp-lk-ic">${ic(S.unlocking?'unlock':'lock')}</div>
      <div class="pp-lk-date">${d.getMonth()+1}月${d.getDate()}日 星期${WK[d.getDay()]}</div><div class="pp-lk-time">${hhmm(d)}</div>
      <div class="pp-ntfs">${notes.join('')}</div>
      <div class="pp-lk-bot"><span class="pp-lk-btn">${ic('flash')}</span><span class="pp-lk-hint">上滑或轻点解锁</span><span class="pp-lk-btn">${ic('cam')}</span></div><div class="pp-hb lt"></div></div>`}

  function homeHTML(c){const d=new Date(),ev=events(c).filter(e=>e.end>Date.now()),nx=ev[0],ph=photos(c)[0],mu=music(c)[S.track%music(c).length];
    return `<div class="pp-home"><div class="pp-wall" style="${wallStyle(c)}"></div><div class="pp-wall-sh home"></div>${statusBar(true)}
      <div class="pp-hs">
        <div class="pp-wg pp-wg-cal" data-pt="calendar" role="button" tabindex="0"><em>星期${WK[d.getDay()]}</em><b>${d.getDate()}</b>${nx?`<div class="ev"><i></i><div><strong>${E(nx.title)}</strong><span>${hhmm(new Date(nx.at))}–${hhmm(new Date(nx.end))}</span></div></div>`:'<p>今天没有日程</p>'}</div>
        <div class="pp-wg pp-wg-ph" data-pt="photos" role="button" tabindex="0">${ph?thumb(ph,'fill'):''}<span>回忆</span></div>
        <div class="pp-wg pp-wg-mu" data-pt="music" role="button" tabindex="0"><span class="art"></span><div><strong>${E(mu.t)}</strong><span>${E(mu.a)}</span></div><span class="pl">${ic(S.playing?'pause':'play')}</span></div>
        ${['photos','memos','calendar','footprints'].map(k=>appIcon(k)).join('')}
        <div class="pp-wg pp-wg-sm pp-wg-memo" data-pt="memos" role="button" tabindex="0"><em>备忘录</em>${(memos(c)[0]?`<b>${E(memos(c)[0].title||'')}</b><p>${E(String(memos(c)[0].content||'').replace(/\n/g,' '))}</p>`:'<p>没有备忘录</p>')}</div>
        <div class="pp-wg pp-wg-sm pp-wg-sr" data-pt="searches" role="button" tabindex="0"><em>${ic('search')}最近搜索</em>${searches(c).slice(0,3).map(q=>`<p>${E(q)}</p>`).join('')}</div>
      </div>
      <div class="pp-dots"><i class="on"></i><i></i></div>
      <div class="pp-dock">${['calls','chats','searches','music'].map(k=>appIcon(k,false)).join('')}</div>
      <div class="pp-hb lt"></div></div>`}

  /* ---------- 各 App ---------- */
  function nav(title,o={}){return `<div class="pp-nv">${o.back?`<button type="button" class="pp-nb" data-sub-back>${ic('back')}<span>${E(o.back)}</span></button>`:'<span></span>'}<b>${E(o.small||'')}</b>${o.right||'<span></span>'}</div>${title?`<h1 class="pp-lt">${E(title)}</h1>`:''}`}
  const aiBtn=k=>hasAI()?`<button type="button" class="pp-nb r" data-gen="${k}" aria-label="让 AI 按人设重新生成">${ic('redo')}</button>`:'<span></span>';
  const sf=ph=>`<div class="pp-sf">${ic('search')}<input type="search" placeholder="${ph}" aria-label="${ph}"></div>`;
  const A={};
  A.photos=c=>{const L=photos(c);
    if(S.sub!=null&&L[S.sub]){const p=L[S.sub];return `<div class="pp-a pp-a-dark">${nav('',{back:'图库',small:fmt(p.ts)})}<div class="pp-phv">${thumb(p,'big')}</div><div class="pp-phc"><b>${E(p.cap||'')}</b><p>${fmt(p.ts)} · ${E(short(c.name))} 的 iPhone</p></div></div>`}
    return `<div class="pp-a">${nav('图库',{small:''})}<p class="pp-lts">${L.length} 张照片 · 最近项目</p><div class="pp-pgrid">${L.map((p,i)=>`<button type="button" data-ph="${i}" aria-label="${E(p.cap||'照片')}">${thumb(p,'sq')}</button>`).join('')}</div>
      <div class="pp-tabbar">${['图库','为你推荐','相簿','搜索'].map((t,i)=>`<span class="${i?'':'on'}">${t}</span>`).join('')}</div></div>`};
  A.memos=c=>{const L=memos(c);
    if(S.sub!=null&&L[S.sub]){const m=L[S.sub];return `<div class="pp-a pp-a-note">${nav('',{back:'备忘录'})}<article class="pp-note"><i>${E(m.time||'')}</i><h2>${E(m.title||'')}</h2><div>${E(m.content||'').replace(/\n/g,'<br>')}</div></article></div>`}
    return `<div class="pp-a pp-a-grp">${nav('备忘录',{right:aiBtn('memos')})}${sf('搜索')}<div class="pp-sh">${L.some(m=>m.pin)?'':'最近'}</div><div class="pp-grp">${L.map((m,i)=>`<div class="pp-li tap" data-memo="${i}" data-s="${E(((m.title||'')+' '+(m.content||'')).toLowerCase())}"><div><b>${m.pin?'<span class="pp-pin">●</span>':''}${E(m.title||'无标题')}</b><p><span>${E(m.time||'')}</span>${E(String(m.content||'').replace(/\n/g,' '))}</p></div></div>`).join('')||'<div class="pp-empty">没有备忘录</div>'}</div><p class="pp-foot">${L.length} 个备忘录</p></div>`};
  A.chats=c=>{const th=thread(c),me=myName(),ex=seed(c);
    if(S.sub==='me'){return `<div class="pp-a pp-a-th">${nav('',{back:'信息',small:''})}<div class="pp-thh"><span class="pp-av lg">${E(me[0]||'你')}</span><b>${E(me)} ›</b></div><div class="pp-thread">${th.map((m,i)=>{const prev=th[i-1];const ts=mTs(m);const gap=ts&&(!prev||!mTs(prev)||ts-mTs(prev)>36e5);
      return `${gap?`<i class="pp-tsep">${E(fmt(ts))}</i>`:''}<div class="pp-bub ${m.role==='user'?'l':'r'}">${E(mTxt(m))}</div>`}).join('')||'<div class="pp-empty">还没有聊天记录</div>'}${th.length&&th[th.length-1].role!=='user'?'<i class="pp-read">已读</i>':''}</div><div class="pp-inp"><span>iMessage 信息</span></div></div>`}
    if(typeof S.sub==='number'&&ex.chats[S.sub]){const x=ex.chats[S.sub];return `<div class="pp-a pp-a-th">${nav('',{back:'信息'})}<div class="pp-thh"><span class="pp-av lg g">${E(x.who[0])}</span><b>${E(x.who)} ›</b></div><div class="pp-thread"><i class="pp-tsep">${E(fmt(x.ts))}</i><div class="pp-bub l">${E(x.last)}</div></div><div class="pp-inp"><span>信息</span></div></div>`}
    const last=th[th.length-1];
    return `<div class="pp-a">${nav('信息',{right:`<button type="button" class="pp-nb r" aria-label="新信息">${ic('compose')}</button>`})}${sf('搜索')}
      <div class="pp-pins"><button type="button" data-thread="me"><span class="pp-av xl">${E(me[0]||'你')}</span><i>${E(me)}</i>${last?`<em>${E(mTxt(last).slice(0,12))}</em>`:''}</button></div>
      <div class="pp-msgs">${last?`<div class="pp-mr tap" data-thread="me" data-s="${E((me+mTxt(last)).toLowerCase())}"><span class="pp-av lg">${E(me[0]||'你')}</span><div><div class="t"><b>${E(me)}</b><i>${mTs(last)?dayLbl(mTs(last)):''} ›</i></div><p>${E(last.role==='user'?mTxt(last):'你：'+mTxt(last))}</p></div></div>`:''}
      ${ex.chats.map((x,i)=>`<div class="pp-mr tap" data-thread="${i}" data-s="${E((x.who+x.last).toLowerCase())}"><span class="pp-av lg g">${E(x.who[0])}</span><div><div class="t"><b>${E(x.who)}</b><i>${dayLbl(x.ts)} ›</i></div><p>${E(x.last)}</p></div></div>`).join('')}</div></div>`};
  A.calls=c=>{const ex=seed(c),me=myName();const L=ex.calls.filter(x=>S.cf==='all'||x.type==='miss');
    return `<div class="pp-a">${nav('',{right:'<span class="pp-nb r t">编辑</span>'})}<div class="pp-segs"><button type="button" class="${S.cf==='all'?'on':''}" data-cf="all">全部</button><button type="button" class="${S.cf==='miss'?'on':''}" data-cf="miss">未接来电</button></div><h1 class="pp-lt">最近通话</h1>
      <div class="pp-calls">${L.map(x=>`<div class="pp-cr"><span class="d">${x.type==='out'?ic('phoneOut'):''}</span><div><b class="${x.type==='miss'?'miss':''}">${E(x.who==='你'?me:x.who)}</b><p>${x.type==='out'?'呼出':x.type==='in'?'呼入':'未接来电'}${x.dur?' · '+x.dur:''}</p></div><i>${dayLbl(x.ts)}</i>${ic('info','inf')}</div>`).join('')||'<div class="pp-empty">没有未接来电</div>'}</div>
      <div class="pp-tabbar">${['个人收藏','最近通话','通讯录','拨号键盘','语音留言'].map((t,i)=>`<span class="${i===1?'on':''}">${t}</span>`).join('')}</div></div>`};
  A.searches=c=>{const L=searches(c),nm=short(c.name);
    return `<div class="pp-a pp-a-grp">${nav('历史记录',{right:aiBtn('searches')})}${sf('搜索历史记录')}<div class="pp-sh">今天</div><div class="pp-grp">${L.map((q,i)=>`<div class="pp-li" data-s="${E(String(q).toLowerCase())}"><span class="pp-fav">${ic(i%3?'search':'globe')}</span><div><b class="n">${E(q)}</b><p>搜索 · ${E(nm)} 的 iPhone</p></div></div>`).join('')||'<div class="pp-empty">没有历史记录</div>'}</div><p class="pp-foot">无痕浏览已关闭</p></div>`};
  A.music=c=>{const L=music(c),cur=L[S.track%L.length],d=derive(c);
    return `<div class="pp-a">${nav('',{right:aiBtn('music')})}<h1 class="pp-lt">资料库</h1><p class="pp-lts">歌单 · ${E(d.list)}</p>
      <div class="pp-np"><span class="art"><i></i></span><div><strong>${E(cur.t)}</strong><span>${E(cur.a)}</span><div class="bar"><i style="width:${S.playing?46:32}%"></i></div></div></div>
      <div class="pp-ctl"><button type="button" data-mu="prev" aria-label="上一首">${ic('prev')}</button><button type="button" data-mu="play" class="big" aria-label="${S.playing?'暂停':'播放'}">${ic(S.playing?'pause':'play')}</button><button type="button" data-mu="next" aria-label="下一首">${ic('next')}</button></div>
      <div class="pp-sh">最近常听</div><div class="pp-songs">${L.map((s,i)=>`<div class="pp-song tap ${i===S.track%L.length?'on':''}" data-track="${i}"><span class="n">${i+1}</span><div><b>${E(s.t)}</b><p>${E(s.a)}</p></div><i>${s.plays>0?s.plays+' 次':''}</i></div>`).join('')}</div></div>`};
  A.calendar=c=>{const L=events(c),d=new Date(),y=d.getFullYear(),mo=d.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
    const has=new Set(L.filter(e=>new Date(e.at).getMonth()===mo).map(e=>new Date(e.at).getDate()));
    const cells=[];for(let i=0;i<first;i++)cells.push('<span></span>');for(let k=1;k<=days;k++)cells.push(`<span class="${k===d.getDate()?'td':''}">${k}${has.has(k)?'<i></i>':''}</span>`);
    const groups={};L.forEach(e=>{const k=new Date(e.at).toDateString();(groups[k]=groups[k]||[]).push(e)});
    return `<div class="pp-a">${nav('',{right:aiBtn('events')})}<h1 class="pp-lt">${mo+1}月</h1><div class="pp-cal"><div class="wk">${[...WK].map(w=>`<b>${w}</b>`).join('')}</div><div class="ds">${cells.join('')}</div></div>
      <div class="pp-evs">${Object.keys(groups).map(k=>{const dd=new Date(k);return `<div class="pp-sh">${dd.getMonth()+1}月${dd.getDate()}日 星期${WK[dd.getDay()]}${dd.toDateString()===d.toDateString()?' · 今天':''}</div>${groups[k].map(e=>`<div class="pp-ev"><i></i><div><b>${E(e.title)}</b><p>${hhmm(new Date(e.at))} – ${hhmm(new Date(e.end))}${e.where?' · '+E(e.where):''}</p></div></div>`).join('')}`}).join('')}</div></div>`};
  A.footprints=c=>{const L=(PD().peekData||{}).footprints||[];
    return `<div class="pp-a pp-a-map"><div class="pp-map">${Array.from({length:7},(_,i)=>`<i style="top:${8+i*14}%;transform:rotate(${(i%2?-1:1)*(8+i*3)}deg)"></i>`).join('')}${Array.from({length:5},(_,i)=>`<b style="left:${10+i*20}%;transform:rotate(${(i%2?1:-1)*12}deg)"></b>`).join('')}${L.map((f,i)=>`<span class="pin" style="left:${22+(hsh(f.place)%56)}%;top:${18+(hsh(f.place+i)%50)}%"><i></i><em>${E(f.place)}</em></span>`).join('')}</div>
      <div class="pp-sheet"><span class="grab"></span>${sf('搜索地图')}<div class="pp-sh">重要地点 · ${L.length}</div><div class="pp-grp">${L.map(f=>`<div class="pp-li"><span class="pp-fav">${ic('pin')}</span><div><div class="t"><b class="n">${E(f.place)}</b><i>${E(f.time||'')}</i></div><p>${E(f.note||'')}</p></div></div>`).join('')||'<div class="pp-empty">没有足迹</div>'}</div></div></div>`};

  /* ---------- 渲染 ---------- */
  function picker(){const L=chars();if(L.length<2)return '';
    return `<div class="pp-pick ${S.pickOpen?'on':''}" role="dialog" aria-label="查看谁的手机"><b>查看谁的手机</b>${L.map(x=>`<button type="button" data-who="${E(x.id)}" class="${x.id===S.c.id?'on':''}"><span class="pp-av md">${E(short(x.name)[0]||'·')}</span><span><strong>${E(short(x.name))}</strong><small>${E(x.tag||'')}</small></span>${x.id===S.c.id?'<i>✓</i>':''}</button>`).join('')}</div>`}
  function screenHTML(){const c=S.c;let app='';if(S.app&&A[S.app]){try{app=`<div class="pp-appwin">${statusBar(false)}${A[S.app](c)}<div class="pp-hb" data-home role="button" aria-label="回到主屏幕"></div></div>`}catch(e){console.error('[peek-phone]',e);app=''}}
    return `${homeHTML(c)}${app}${S.locked?lockHTML(c):''}`}
  function render(){const c=S.c;const nm=short(c.name);
    titleEl.textContent='查手机';slot.innerHTML=chars().length>1?`<button type="button" class="pp-who" aria-label="切换角色">${E(nm)}${ic('chevD')}</button>`:'';
    if(appEl.dataset.axrv!=='peek-phone')appEl.dataset.axrv='peek-phone';if(!appEl.classList.contains('pp-on'))appEl.classList.add('pp-on');
    box.innerHTML=`<div class="pp-stage"><div class="pp-dwrap"><div class="pp-device" aria-label="${E(nm)} 的 iPhone"><div class="pp-screen ${isNight()?'dark':''}" data-app="${S.app||''}">${screenHTML()}</div><span class="pp-btn a"></span><span class="pp-btn b"></span><span class="pp-btn c"></span><span class="pp-btn d"></span></div></div><p class="pp-cap">${E(nm)} 的 iPhone · 只读</p>${picker()}</div>`;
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
    root.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{const c=chars().find(x=>x.id===b.dataset.who);if(c){S.c=c;S.locked=true;S.app=null;S.sub=null;S.pickOpen=false;S.track=0;S.playing=false;render()}});
    root.addEventListener('click',e=>{if(S.pickOpen&&!e.target.closest('.pp-pick')){S.pickOpen=false;root.querySelector('.pp-pick').classList.remove('on')}});
    bindScreen(root.querySelector('.pp-screen'))}
  function bindScreen(sc){
    sc.querySelectorAll('[data-pt]').forEach(b=>{b.onclick=e=>{e.stopPropagation();openApp(b.dataset.pt)};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openApp(b.dataset.pt)}}});
    const lk=sc.querySelector('.pp-lock');if(lk){swipeUp(lk,unlock);lk.addEventListener('click',unlock)}
    const hb=sc.querySelector('[data-home]');if(hb){swipeUp(hb,goHome);hb.addEventListener('click',goHome)}
    const win=sc.querySelector('.pp-appwin');if(!win)return;
    win.querySelectorAll('[data-sub-back]').forEach(b=>b.onclick=()=>{S.sub=null;repaint()});
    win.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{S.sub=+b.dataset.ph;repaint()});
    win.querySelectorAll('[data-memo]').forEach(b=>b.onclick=()=>{S.sub=+b.dataset.memo;repaint()});
    win.querySelectorAll('[data-thread]').forEach(b=>b.onclick=()=>{S.sub=b.dataset.thread==='me'?'me':+b.dataset.thread;repaint();const t=root.querySelector('.pp-appwin .pp-a');t&&(t.scrollTop=t.scrollHeight)});
    win.querySelectorAll('[data-cf]').forEach(b=>b.onclick=()=>{S.cf=b.dataset.cf;repaint()});
    win.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{S.track=+b.dataset.track;S.playing=true;const k=repaint();const a=root.querySelector('.pp-appwin .pp-a');a&&(a.scrollTop=k)});
    win.querySelectorAll('[data-mu]').forEach(b=>b.onclick=()=>{const n=music(S.c).length;if(b.dataset.mu==='play')S.playing=!S.playing;else{S.track=(S.track+(b.dataset.mu==='next'?1:n-1))%n;S.playing=true}repaint()});
    win.querySelectorAll('[data-gen]').forEach(b=>b.onclick=async()=>{if(b.classList.contains('busy'))return;b.classList.add('busy');const ok=await gen(b.dataset.gen);b.classList.remove('busy');if(ok)repaint();else toast('生成失败，检查 API 设置或网络')});
    const q=win.querySelector('.pp-sf input');q&&(q.oninput=()=>{const k=q.value.trim().toLowerCase();win.querySelectorAll('[data-s]').forEach(a=>a.style.display=!k||a.dataset.s.includes(k)?'':'none')});
  }

  /* ---------- 接管查手机 ---------- */
  const prevRender=window.renderModuleView,prevOpen=window.openModuleApp;
  window.openModuleApp=function(id){if(id==='peek'){S.c=null;S.locked=true;S.app=null;S.sub=null;S.pickOpen=false}return prevOpen.apply(this,arguments)};
  window.renderModuleView=function(id){if(id!=='peek'){if(appEl.classList.contains('pp-on'))appEl.classList.remove('pp-on');return prevRender.apply(this,arguments)}
    try{if(!S.c||!chars().some(x=>x.id===S.c.id))S.c=activeChar();else S.c=chars().find(x=>x.id===S.c.id)||S.c;render();return}catch(e){console.error('[peek-phone]',e);appEl.classList.remove('pp-on');return prevRender.apply(this,arguments)}};
  new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('pp-on')){appEl.classList.remove('pp-on');S.pickOpen=false}}).observe(appEl,{attributes:true,attributeFilter:['class']});
  const pv=document.getElementById('phoneViewport');if(pv)new MutationObserver(()=>{const sc=root&&document.contains(root)&&root.querySelector('.pp-screen');if(sc)sc.classList.toggle('dark',isNight())}).observe(pv,{attributes:true,attributeFilter:['class']});
  window.scPeekPhone={open:(app)=>{window.openModuleApp('peek');if(app)openApp(app)},state:S};
})();
