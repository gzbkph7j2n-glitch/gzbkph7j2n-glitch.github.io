/* 档案 v3 · 唱片墙（cover-flow）
   首页：每个角色是一张「唱片封套」，立在 3D 架子上（透视、侧封套 rotateY 斜放重叠、中间正对且更大、倒影与地面阴影），拖动/滑动带惯性并吸附，
         点侧边封套移到中间，点中间封套「抽出唱片」打开档案页。
   档案页：大封面＋抽出的黑胶、名字/身份、资料 chips、关系与好感度、资料 / 回忆（时间线）/ 世界书 / 聊天 四个分页，编辑走 char-import，导出卡片走 window.SCCard（存在才显示）。
   数据不变：PD().archiveProfiles（name, tag, persona, affinity, memories[], avatar, avatarAuto, …char-import 字段），新增可选 c.cover（自定义封面）、c.memAt{文本:时间戳}。 */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),titleEl=document.getElementById('modTitle'),slot=document.getElementById('modActionSlot'),back=document.getElementById('modBackBtn');
if(!appEl||!box)return;
const vp=document.getElementById('phoneViewport')||document.body;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const chars=()=>(PD().archiveProfiles||(PD().archiveProfiles=[])).filter(c=>c&&c.id);
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){console.log(t)}};
const confirmDo=(t,m,fn)=>{try{openConfirmModal(t,m,fn)}catch(e){if(window.confirm(m))fn()}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const latin=n=>{const p=String(n||'').split('·');return p.length>1?p.slice(1).join('·').trim():''};
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const CI=()=>window.charImport||null;
const hash=s=>{let h=2166136261;s=String(s||'');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- 图标 ---------- */
const IC={search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',
  msg:'<path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4 3.5v-3.5h0a2 2 0 0 1-1.5-2z"/>',edit:'<path d="M5 19l1-4L15.5 5.5a2 2 0 0 1 3 3L9 18z"/><path d="M13.5 7.5l3 3"/>',
  share:'<path d="M12 4v11M8 7.5L12 4l4 3.5"/><path d="M6 12v6.5h12V12"/>',dots:'<circle cx="6" cy="12" r="1.4" class="f"/><circle cx="12" cy="12" r="1.4" class="f"/><circle cx="18" cy="12" r="1.4" class="f"/>',
  book:'<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H18v14H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H18"/>',right:'<path d="M10 7l5 5-5 5"/>',
  img:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9.5" cy="10" r="1.6"/><path d="M5 17l4.5-4 3 2.5L16 12l3 3"/>',cake:'<path d="M5 20v-6.5h14V20zM4 20h16"/><path d="M12 13.5V10M12 7.5c-.9-.8-.9-1.8 0-3 .9 1.2.9 2.2 0 3z"/>',
  phone:'<rect x="7.5" y="3.5" width="9" height="17" rx="2"/><path d="M11 17.5h2"/>',gift:'<path d="M4.5 10h15v3h-15zM6 13v7h12v-7M12 10v10"/><path d="M12 10c-1.5-3-5-3.5-5-1.5S10 10 12 10zm0 0c1.5-3 5-3.5 5-1.5S14 10 12 10z"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',trash:'<path d="M5.5 7h13M9.5 7V5h5v2M7 7l1 13h8l1-13"/>',heart:'<path d="M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.6 12 19 12 19z"/>'};
const ic=(k,c='arc-i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

/* ---------- 资料工具 ---------- */
function bdParts(b){const m=String(b||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?{y:+m[1],m:+m[2],d:+m[3]}:null}
function daysToBday(c){const p=bdParts(c&&c.birthday);if(!p)return null;const t=new Date();t.setHours(0,0,0,0);let n=new Date(t.getFullYear(),p.m-1,p.d);if(n<t)n=new Date(t.getFullYear()+1,p.m-1,p.d);return Math.round((n-t)/864e5)}
const zod=b=>{try{return CI()&&CI().zodiac?CI().zodiac(b):''}catch(e){return ''}};
const ageOf=c=>{try{if(c.birthday&&CI()&&CI().ageFrom)return CI().ageFrom(c.birthday,c.tz)}catch(e){}return c.age||''};
const hasImg=c=>!!(c&&(c.cover||(c.avatar&&!c.avatarAuto)));
const imgOf=c=>c.cover||c.avatar;
function chipsOf(c){const o=[];if(c.gender)o.push(c.gender);const a=ageOf(c);if(a!==''&&a!=null)o.push(a+' 岁');const p=bdParts(c.birthday);if(p){o.push(p.m+'月'+p.d+'日');const z=zod(c.birthday);if(z)o.push(z)}
  if(c.city)o.push(c.city);if(c.mbti)o.push(c.mbti);if(c.height)o.push(/^\d+(\.\d+)?$/.test(String(c.height))?c.height+' cm':c.height);return o}
function bdBadge(c){const d=daysToBday(c);if(d==null||d>14)return '';return `<span class="arc-bd">${ic('cake')}${d===0?'今天生日':d===1?'明天生日':d+' 天后生日'}</span>`}
const msgsOf=id=>(PD().chatHistory||[]).filter(m=>m&&(m.charId===id||(!m.charId&&id===PD().activeCharId)));
const books=id=>(PD().worldbooks||[]).filter(b=>b&&b.scope==='char'&&b.charId===id);
const entriesOf=bid=>(PD().worldbookEntries||[]).filter(e=>e&&e.book===bid);

/* ---------- 封面 ---------- */
const TONES=[['#e9e9eb','#cfcfd3','#1a1a1c'],['#2a2a2d','#111113','#f2f2f4'],['#c9c9cd','#9d9da2','#121214'],['#f6f6f4','#e2e2df','#2a2a2c'],['#5a5a5f','#323236','#f0f0f2'],['#141416','#050506','#d9d9dc']];
function coverHTML(c,idx){const nm=short(c.name)||'?',lt=latin(c.name);
  if(hasImg(c))return `<div class="arc-art img" style="background-image:url('${E(imgOf(c))}')"></div>`;
  const h=hash(c.id+nm),t=TONES[h%TONES.length],v=(h>>4)%3,no=String((idx||0)+1).padStart(2,'0');
  const big=nm.length<=2?'xl':nm.length<=4?'l':'m';
  return `<div class="arc-art ty v${v}" style="--a:${t[0]};--b:${t[1]};--ink:${t[2]}"><i class="arc-dot"></i>
    <span class="arc-tno">No.${no}</span><b class="arc-tnm ${big}">${E(nm)}</b>${lt?`<span class="arc-tlt">${E(lt)}</span>`:''}<span class="arc-ttg">${E(c.tag||'ARCHIVE')}</span><i class="arc-rule"></i></div>`}

/* ---------- 状态 ---------- */
const ST={v:'home',id:null,tab:'info',pos:0,q:'',search:false,lastId:null};
let SHEET=null,anim=0;
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
function clearMine(){if(String(appEl.dataset.axrv||'').startsWith('arc-'))delete appEl.dataset.axrv;appEl.classList.remove('arc-on');cancelAnimationFrame(anim);closeSheet(true)}
window.openModuleApp=function(id){if(id==='archive'){ST.v='home';ST.q='';ST.search=false;const L=chars(),a=PD().activeCharId;const k=L.findIndex(c=>c.id===(ST.lastId||a));ST.pos=k>=0?k:0}else clearMine();return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='archive'){try{return render()}catch(e){console.error('[arc]',e);clearMine()}}else clearMine();return prevRender.apply(this,arguments)};
function render(o){appEl.classList.add('arc-on');cancelAnimationFrame(anim);
  if(ST.v==='card'){const c=chars().find(x=>x.id===ST.id);if(c)return profile(c,o)}
  ST.v='home';return home(o)}
const rr=o=>{if(cur()==='archive'&&appEl.classList.contains('open'))render(o)};
back&&back.addEventListener('click',e=>{if(cur()!=='archive')return;
  if(SHEET){e.stopImmediatePropagation();e.preventDefault();closeSheet();return}
  if(ST.v==='card'){e.stopImmediatePropagation();e.preventDefault();closeCard()}},true);
new MutationObserver(()=>{if(!appEl.classList.contains('open')&&appEl.classList.contains('arc-on'))clearMine()}).observe(appEl,{attributes:true,attributeFilter:['class']});
function page(view,title,html){titleEl.textContent=title;slot.innerHTML='';appEl.dataset.axrv='arc-'+view;
  box.innerHTML=`<div class="arc-body" data-view="${view}">${html}</div>`;return box.querySelector('.arc-body')}
function nb(html,id,label){const b=document.createElement('button');b.type='button';b.className='arc-nb';b.id=id;b.innerHTML=html;b.setAttribute('aria-label',label||'');slot.appendChild(b);return b}

/* =================== 首页 · 唱片墙 =================== */
let SH=null;/* 当前架子 */
function list(){const q=ST.q.trim().toLowerCase();const L=chars();if(!q)return L;return L.filter(c=>(String(c.name)+' '+(c.tag||'')+' '+(c.relation||'')+' '+(c.persona||'')).toLowerCase().includes(q))}
function home(o){const L=list(),all=chars();
  const b=page('home','',`
    <div class="arc-head"><div><h1>档案</h1><p>${all.length} 张唱片 · Archive</p></div></div>
    <div class="arc-sbar${ST.search?' on':''}"><label>${ic('search')}<input type="search" placeholder="搜索名字、身份、关系" value="${E(ST.q)}" aria-label="搜索档案"></label><button type="button" class="arc-sx">取消</button></div>
    <div class="arc-stage" tabindex="0" aria-label="角色唱片墙，左右滑动浏览"><div class="arc-ghost" aria-hidden="true"><b></b><em></em><span class="l"></span><span class="r"></span></div><div class="arc-floor"></div><div class="arc-shelf"></div><div class="arc-caps"></div></div>
    <div class="arc-now"><div class="arc-hk"></div><div class="arc-nm"></div><div class="arc-tg"></div><div class="arc-meta"></div><div class="arc-ps"></div><div class="arc-mem"></div></div>
    <div class="arc-scrub"><span class="arc-pg"></span><div class="arc-track"><i></i></div><span class="arc-hint">轻触唱片打开</span></div>
    <div class="arc-strip"></div>`);
  titleEl.textContent='';
  nb(ic('search'),'arcSearchBtn','搜索').onclick=()=>{ST.search=!ST.search;const s=b.querySelector('.arc-sbar');s.classList.toggle('on',ST.search);if(ST.search)setTimeout(()=>s.querySelector('input').focus(),60);else if(ST.q){ST.q='';s.querySelector('input').value='';build()}};
  nb(ic('plus'),'arcAddBtn','新建角色').onclick=()=>addChar();
  const inp=b.querySelector('.arc-sbar input');inp.oninput=()=>{ST.q=inp.value;build()};
  b.querySelector('.arc-sx').onclick=()=>{ST.search=false;ST.q='';inp.value='';b.querySelector('.arc-sbar').classList.remove('on');build()};
  const stage=b.querySelector('.arc-stage'),shelf=b.querySelector('.arc-shelf'),caps=b.querySelector('.arc-caps');
  SH={b,stage,shelf,caps,L:[],pos:ST.pos,els:[],capEls:[]};let lastC=-1;
  function build(){const L2=list();SH.L=L2;lastC=-1;const ids=L2.map(c=>c.id);
    const keep=ST.lastId?ids.indexOf(ST.lastId):-1;SH.pos=clamp(keep>=0?keep:Math.round(SH.pos),0,Math.max(0,L2.length-1));
    shelf.innerHTML=L2.map((c,i)=>`<div class="arc-sl" data-i="${i}"><div class="arc-cv">${coverHTML(c,all.indexOf(c))}<i class="arc-gl"></i>${bdBadge(c)}</div></div>`).join('')+
      (L2.length?'':`<div class="arc-empty">${ST.q?'没有找到匹配的角色':'架子还空着'}<button type="button" class="arc-pill">${ic('plus')}新建角色</button></div>`);
    caps.innerHTML=L2.map(c=>`<div class="arc-cap"><b>${E(short(c.name))}</b><span>${E(c.tag||c.relation||'')}</span></div>`).join('');
    const eb=shelf.querySelector('.arc-empty .arc-pill');eb&&(eb.onclick=addChar);
    SH.els=[...shelf.querySelectorAll('.arc-sl')];SH.capEls=[...caps.children];
    b.querySelector('.arc-strip').innerHTML=L2.length>1?L2.map((c,i)=>`<button type="button" data-j="${i}" aria-label="${E(short(c.name))}">${hasImg(c)?`<span style="background-image:url('${E(imgOf(c))}')"></span>`:`<span class="t">${E(short(c.name)[0]||'?')}</span>`}</button>`).join(''):'';
    b.querySelectorAll('.arc-strip [data-j]').forEach(x=>x.onclick=()=>glide(+x.dataset.j));
    measure();layout(true)}
  SH.build=build;
  function measure(){const w=stage.clientWidth||box.clientWidth||390,h=stage.clientHeight||360;const S=Math.round(clamp(Math.min(w*.42,h*.5),120,220));
    SH.W=w;SH.S=S;SH.D1=S*.70;SH.D2=S*.16;SH.Z=S*.8;SH.P=Math.max(700,S*4.4);stage.style.setProperty('--S',S+'px');stage.style.perspective=SH.P+'px'}
  function geo(p){const a=Math.abs(p),s=Math.sign(p),m=Math.min(a,1),r=Math.max(a-1,0);
    return {x:s*(m*SH.D1+r*SH.D2),z:-m*SH.Z-r*SH.S*.05+(1-m)*SH.S*.32,ry:-s*m*70,a}}
  function layout(force){const L2=SH.L,n=L2.length;if(!n){upNow();return}const pos=SH.pos;
    SH.els.forEach((el,i)=>{const p=i-pos;const g=geo(p);if(g.a>7.5){if(el.style.display!=='none')el.style.display='none';SH.capEls[i]&&(SH.capEls[i].style.opacity=0);return}
      el.style.display='';el.style.transform=`translate3d(${g.x.toFixed(2)}px,0,${g.z.toFixed(1)}px) rotateY(${g.ry.toFixed(2)}deg)`;el.style.zIndex=String(1000-Math.round(g.a*20));
      el.style.opacity=g.a>5.5?String(clamp(7.5-g.a,0,2)/2):'';el.classList.toggle('c',g.a<.5);el.style.setProperty('--sh',(Math.min(g.a,1)).toFixed(3));
      const ce=SH.capEls[i];if(ce){const sx=g.x*SH.P/(SH.P-g.z);const vis=g.a<.5?0:g.a<=1.6?clamp(1.6-g.a,0,1)*.85:0;
        ce.style.transform=`translateX(${(sx+(p>0?-SH.S*.06:SH.S*.06)).toFixed(1)}px) translateX(-50%) scale(${(1-Math.min(g.a,1)*.12).toFixed(3)})`;ce.style.opacity=vis.toFixed(2)}});
    upNow()}
  function upNow(){const L2=SH.L,n=L2.length;const ci=n?clamp(Math.round(SH.pos),0,n-1):-1;
    const tr=b.querySelector('.arc-track i');if(tr){tr.style.width=n?Math.max(8,100/n)+'%':'0';tr.style.left=n>1?(SH.pos/(n-1))*(100-Math.max(8,100/n))+'%':'0'}
    if(ci===lastC)return;lastC=ci;const c=L2[ci];
    b.querySelector('.arc-pg').textContent=n?String(ci+1).padStart(2,'0')+' / '+String(n).padStart(2,'0'):'';
    const nm=b.querySelector('.arc-nm'),tg=b.querySelector('.arc-tg'),mt=b.querySelector('.arc-meta');
    const hk=b.querySelector('.arc-hk'),ps=b.querySelector('.arc-ps');
    if(!c){nm.textContent='';tg.textContent='';mt.innerHTML='';hk.innerHTML='';ps.textContent='';return}
    nm.textContent=short(c.name);tg.textContent=[c.tag,latin(c.name)].filter(Boolean).join(' · ')||'—';
    const act=c.id===PD().activeCharId;const d=daysToBday(c);const aff=clamp(Math.round(c.affinity||0),0,100);const bp=bdParts(c.birthday);const z=bp?zod(c.birthday):'';
    hk.innerHTML=`<span>SUBJECT. ${String(all.indexOf(c)+1).padStart(2,'0')}</span><i></i><span>STATUS · ${act?'ACTIVE':d!=null&&d<=14?'BIRTHDAY '+d+'D':'ARCHIVED'}</span>`;
    const kv=(k,v)=>`<div><dt>${k}</dt><dd>${v}</dd></div>`;
    mt.innerHTML=`<dl class="arc-kv">${kv('RELATION',E(c.relation||c.tag||'—'))}${kv('AFFINITY',`${aff}<s><b style="width:${aff}%"></b></s>`)}${kv('BIRTH',bp?bp.m+'.'+String(bp.d).padStart(2,'0')+(z?' '+E(z):''):'—')}${kv('MBTI',E(c.mbti||'—'))}</dl>`;
    ps.textContent=String(c.persona||c.desc||'').replace(/\s+/g,' ').slice(0,60)||'—';
    {const gh=b.querySelector('.arc-ghost');if(gh){const lt=latin(c.name)||String(c.tag||'')||'Archive';gh.querySelector('b').textContent=lt;gh.querySelector('em').textContent=short(c.name);
      gh.querySelector('.l').textContent='ARCHIVE · N°'+String(ci+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');gh.querySelector('.r').textContent=(c.city?String(c.city).toUpperCase()+' · ':'')+'WHERE LEAVES CLOSE'}}
    {const me=b.querySelector('.arc-mem');if(me){const M=Array.isArray(c.memories)?c.memories.filter(Boolean):[];const last=M.length?String(M[M.length-1].text||M[M.length-1]).replace(/\s+/g,' '):'';
      const dd=daysToBday(c);me.innerHTML=(last?`<span><small>MEMORY · ${String(M.length).padStart(2,'0')}</small>${E(last.slice(0,34))}${last.length>34?'…':''}</span>`:'')+(dd!=null?`<span><small>BIRTHDAY</small>${dd===0?'就是今天':'还有 '+dd+' 天'}</span>`:'')}}
    [nm,tg,mt,hk,ps,b.querySelector('.arc-mem')].filter(Boolean).forEach(x=>{x.classList.remove('in');void x.offsetWidth;x.classList.add('in')});
    b.querySelectorAll('.arc-strip [data-j]').forEach(x=>x.classList.toggle('on',+x.dataset.j===ci))}
  SH.layout=layout;
  /* —— 动画 —— */
  function glide(t,ms){cancelAnimationFrame(anim);const n=SH.L.length;if(!n)return;t=clamp(t,0,n-1);const f=SH.pos,d=t-f;if(Math.abs(d)<.001){SH.pos=t;layout();settle();return}
    const T=ms||clamp(320+Math.abs(d)*70,340,900),t0=performance.now();
    const step=now=>{const k=clamp((now-t0)/T,0,1),e=1-Math.pow(1-k,3);SH.pos=f+d*e;layout();if(k<1)anim=requestAnimationFrame(step);else{SH.pos=t;layout();settle()}};anim=requestAnimationFrame(step)}
  function settle(){ST.pos=SH.pos;const c=SH.L[Math.round(SH.pos)];if(c)ST.lastId=c.id}
  SH.glide=glide;
  /* —— 拖动 / 惯性 —— */
  let dn=null;
  stage.addEventListener('pointerdown',e=>{if(e.button>0||!SH.L.length)return;cancelAnimationFrame(anim);dn={x:e.clientX,y:e.clientY,p:SH.pos,t:performance.now(),moved:false,hist:[[performance.now(),e.clientX]],id:e.pointerId,tgt:e.target};});
  stage.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;
    if(!dn.moved){if(Math.abs(dx)<6)return;if(Math.abs(dy)>Math.abs(dx)*1.2){dn=null;return}dn.moved=true;stage.classList.add('drag');try{stage.setPointerCapture(e.pointerId)}catch(_){}}
    const n=SH.L.length,PX=SH.S*1.7;let p=dn.p-dx/PX;const lo=Math.max(0,Math.round(dn.p)-1),hi=Math.min(n-1,Math.round(dn.p)+1);if(p<lo)p=lo-(lo-p)/(1+(lo-p)*2.4);if(p>hi)p=hi+(p-hi)/(1+(p-hi)*2.4);SH.pos=p;layout();
    const now=performance.now();dn.hist.push([now,e.clientX]);while(dn.hist.length>2&&now-dn.hist[0][0]>100)dn.hist.shift();e.preventDefault()});
  const up=e=>{if(!dn||(e.pointerId!=null&&e.pointerId!==dn.id))return;const d=dn;dn=null;stage.classList.remove('drag');
    if(!d.moved){if(e.type==='pointercancel')return;const sl=d.tgt&&d.tgt.closest&&d.tgt.closest('.arc-sl');if(!sl)return;const i=+sl.dataset.i;
      if(i===Math.round(SH.pos)&&Math.abs(SH.pos-i)<.2)openCard(i);else glide(i);return}
    const h=d.hist,a=h[0],z=h[h.length-1];const dt=Math.max(16,z[0]-a[0]);const vx=(z[1]-a[1])/dt;/* px/ms */
    const base=Math.round(d.p);/* 一次只走一张：拖过半张或明显甩动才换 */let t=base;const moved=SH.pos-d.p;if(Math.abs(moved)>.5)t=base+Math.sign(moved);else if(Math.abs(vx)>.5&&Math.abs(moved)>.15)t=base+(vx<0?1:-1);
    t=clamp(t,0,SH.L.length-1);glide(t,clamp(460+Math.abs(t-SH.pos)*140,460,780))};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  let wt=0;stage.addEventListener('wheel',e=>{if(!SH.L.length)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;e.preventDefault();cancelAnimationFrame(anim);
    const n=SH.L.length;SH.pos=clamp(SH.pos+d/(SH.S*3.2),0,n-1);layout();clearTimeout(wt);wt=setTimeout(()=>glide(Math.round(SH.pos)),140)},{passive:false});
  stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight')glide(Math.round(SH.pos)+1);else if(e.key==='ArrowLeft')glide(Math.round(SH.pos)-1);else if(e.key==='Enter')openCard(Math.round(SH.pos))});
  build();
  if(o&&o.from)backFlip(o.from);
  else{/* 入场：封套从远处滑上架 */const p0=SH.pos;SH.pos=p0+2.2;layout();requestAnimationFrame(()=>glide(p0,720))}
}
function addChar(){const ci=CI();if(ci&&ci.open)ci.open(null,{onSave:c=>{if(c&&c.id){ST.lastId=c.id;ST.q='';const k=chars().findIndex(x=>x.id===c.id);ST.pos=k>=0?k:0}ST.v='home';rr();toast('已添加到唱片墙')}});else toast('角色表单还没加载好')}

/* —— 打开 / 关闭（抽出唱片） —— */
let opening=false;
function openCard(i){if(opening||!SH)return;const c=SH.L[i];if(!c)return;opening=true;ST.lastId=c.id;ST.pos=i;
  const sl=SH.els[i],cv=sl.querySelector('.arc-cv');sl.classList.add('lift');SH.b.classList.add('leaving');
  setTimeout(()=>{const r=cv.getBoundingClientRect();ST.v='card';ST.id=c.id;ST.tab='info';opening=false;render({from:r})},190)}
function closeCard(){const cv=box.querySelector('.arc-pcv');const r=cv?cv.getBoundingClientRect():null;const L=chars();ST.v='home';ST.q=ST.search?ST.q:'';
  const k=list().findIndex(x=>x.id===ST.id);if(k>=0){ST.pos=k;ST.lastId=ST.id}render(r?{from:r}:null)}
function flip(el,from,ms){if(!el||!from||!el.animate)return;const to=el.getBoundingClientRect();if(!to.width)return;
  const sx=from.width/to.width,sy=from.height/to.height,dx=from.left-to.left,dy=from.top-to.top;
  el.style.transformOrigin='0 0';el.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transform:'none'}],{duration:ms||560,easing:'cubic-bezier(.2,.82,.22,1)'})}
function backFlip(from){const i=Math.round(SH.pos),sl=SH.els[i];if(!sl)return;const cv=sl.querySelector('.arc-cv');
  SH.els.forEach((el,j)=>{if(j===i||!el.animate)return;const s=Math.sign(j-i)||1;el.animate([{opacity:0,translate:`${s*60}px 0`},{opacity:1,translate:'0 0'}],{duration:520,delay:80+Math.min(Math.abs(j-i),5)*30,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
  flip(cv,from,520)}

/* =================== 档案页 =================== */
function profile(c,o){const L=chars(),idx=L.indexOf(c),act=c.id===PD().activeCharId;const chips=chipsOf(c);const aff=clamp(Math.round(c.affinity||0),0,100);
  const hasSC=!!(window.SCCard&&(typeof SCCard==='function'||typeof SCCard==='object'));
  const b=page('card','',`
    <div class="arc-pbg">${hasImg(c)?`<i style="background-image:url('${E(imgOf(c))}')"></i>`:''}</div>
    <div class="arc-ptop">
      <div class="arc-sleeve"><div class="arc-disc"><i></i></div><div class="arc-pcv">${coverHTML(c,idx)}<i class="arc-gl"></i>${bdBadge(c)}</div></div>
      <h2 class="arc-pnm">${E(short(c.name))}</h2>
      <p class="arc-ptg">${E([c.tag,latin(c.name)].filter(Boolean).join(' · ')||'未填写身份')}${act?' <em>陪伴中</em>':''}</p>
      ${chips.length?`<div class="arc-chips">${chips.map(x=>`<span>${E(x)}</span>`).join('')}</div>`:''}
      <div class="arc-rel"><div><small>关系</small><b>${E(c.relation||'未设定')}</b></div><div class="arc-aff"><small>好感度</small><span class="arc-meter"><s style="width:${aff}%"></s></span><b>${aff}</b></div></div>
      <div class="arc-acts">
        <button type="button" class="arc-pill k" data-a="chat">${ic('msg')}聊天</button>
        <button type="button" class="arc-pill" data-a="edit">${ic('edit')}编辑</button>
        ${hasSC?`<button type="button" class="arc-pill" data-a="card">${ic('share')}导出卡片</button>`:''}
        <button type="button" class="arc-pill o" data-a="more" aria-label="更多">${ic('dots')}</button>
      </div>
    </div>
    <div class="arc-tabs" role="tablist">${[['info','资料'],['mem','回忆'],['wb','世界书'],['chat','聊天']].map(t=>`<button type="button" role="tab" data-t="${t[0]}" class="${ST.tab===t[0]?'on':''}">${t[1]}</button>`).join('')}<i class="arc-tabi"></i></div>
    <div class="arc-pane"></div>`);
  titleEl.textContent=short(c.name);
  nb(ic('img'),'arcCoverBtn','更换封面').onclick=()=>coverMenu(c);
  b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const a=x.dataset.a;
    if(a==='chat')return goChat(c);
    if(a==='edit')return editChar(c);
    if(a==='card'){try{const S=window.SCCard;if(S.exportCharacter)S.exportCharacter(c.id);else if(typeof S==='function')S(c.id,c);else if(S.export)S.export(c.id,c);else if(S.open)S.open(c.id,c);else toast('卡片功能还没准备好')}catch(err){console.error(err);toast('导出失败')}return}
    if(a==='more')return moreMenu(c)});
  b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{ST.tab=x.dataset.t;b.querySelectorAll('[data-t]').forEach(y=>y.classList.toggle('on',y===x));moveTab(b);pane(b,c,true)});
  /* 标题随滚动出现 */
  const top=b.querySelector('.arc-ptop');b.addEventListener('scroll',()=>appEl.classList.toggle('arc-scr',b.scrollTop>top.offsetHeight-140),{passive:true});appEl.classList.remove('arc-scr');
  pane(b,c,false);requestAnimationFrame(()=>moveTab(b,true));
  if(o&&o.from){const cv=b.querySelector('.arc-pcv');flip(cv,o.from,600);b.classList.add('enter');const disc=b.querySelector('.arc-disc');disc&&disc.classList.add('out');setTimeout(()=>b.classList.remove('enter'),900)}
  else b.querySelector('.arc-disc').classList.add('out','now')}
function moveTab(b,now){const on=b.querySelector('.arc-tabs .on'),i=b.querySelector('.arc-tabi');if(!on||!i)return;if(now)i.style.transition='none';i.style.width=on.offsetWidth+'px';i.style.transform=`translateX(${on.offsetLeft}px)`;if(now){void i.offsetWidth;i.style.transition=''}}
function pane(b,c,anim){const p=b.querySelector('.arc-pane');const t=ST.tab;
  p.innerHTML=t==='mem'?memPane(c):t==='wb'?wbPane(c):t==='chat'?chatPane(c):infoPane(c);
  if(anim){p.classList.remove('in');void p.offsetWidth;p.classList.add('in')}
  bindPane(p,c)}
function grp(title,rows){rows=rows.filter(r=>r&&r[1]!=null&&String(r[1]).trim()!=='');if(!rows.length)return '';return `<div class="arc-sh">${title}</div><div class="arc-g">${rows.map(r=>`<div class="arc-row${r[2]?' long':''}"><i>${E(r[0])}</i><p>${E(r[1])}</p></div>`).join('')}</div>`}
function infoPane(c){const L=chars();let tz='';
  const p=bdParts(c.birthday);const zz=p?zod(c.birthday):'';const d=daysToBday(c);
  return grp('基本资料',[['性别',c.gender],['生日',p?`${p.y}年${p.m}月${p.d}日${zz?' · '+zz:''}${d===0?' · 今天':d!=null&&d<=30?` · 还有 ${d} 天`:''}`:''],['年龄',(()=>{const a=ageOf(c);return a!==''&&a!=null?a+' 岁':''})()],['身高',c.height?(/^\d+(\.\d+)?$/.test(String(c.height))?c.height+' cm':c.height):''],['所在城市',c.city],['MBTI',c.mbti]])+
    grp('关系',[['与你的关系',c.relation],['对你的称呼',c.callMe],['备注名',c.remark]])+
    grp('人设',[['性格',c.persona,1],['说话风格',c.style,1],['背景',c.background,1]])+
    grp('习惯与喜好',[['喜欢',c.likes,1],['讨厌 / 雷点',c.dislikes,1],['口头禅',c.catchphrase,1],['开场白',c.greeting,1]])+
    grp('联系方式',[['微信号',c.wxid],['电话',c.phone],['档案编号',c.id]])+
    `<div class="arc-g arc-ops"><button type="button" data-op="act" ${c.id===PD().activeCharId?'disabled':''}>${ic('user')}${c.id===PD().activeCharId?'当前陪伴中':'设为陪伴角色'}</button><button type="button" data-op="peek">${ic('phone')}查看 TA 的手机</button><button type="button" data-op="shop">${ic('gift')}送 TA 礼物</button></div>`+
    (L.length>1?`<div class="arc-g arc-ops"><button type="button" class="red" data-op="del">${ic('trash')}删除档案</button></div>`:'')+`<p class="arc-foot">聊天记录不会因删除档案而丢失</p>`}
function memAt(c,m){return c.memAt&&c.memAt[m]}
function fmtD(ts){const d=new Date(ts);if(isNaN(d))return '';const n=new Date();return (d.getFullYear()!==n.getFullYear()?d.getFullYear()+'年':'')+(d.getMonth()+1)+'月'+d.getDate()+'日'}
function memPane(c){const M=c.memories||[];const n=M.length;
  return `<div class="arc-madd"><input type="text" maxlength="80" placeholder="记下一段回忆…" aria-label="新回忆"><button type="button" aria-label="添加">${ic('plus')}</button></div>
  ${n?`<div class="arc-tl">${M.map((m,i)=>{const ts=memAt(c,m);return `<div class="arc-te"><span class="arc-tdot"></span><div class="arc-tc"><small>No.${String(n-i).padStart(2,'0')}${ts?' · '+fmtD(ts):''}</small><p>${E(m)}</p></div><button type="button" class="arc-tx" data-mx="${i}" aria-label="删除这条回忆">${ic('x')}</button></div>`}).join('')}<div class="arc-tend">— 第一段回忆 —</div></div>`
   :`<div class="arc-none"><b>还没有回忆</b><p>聊天、送礼时会自动留下，也可以自己写一条。</p></div>`}`}
function wbPane(c){const B=books(c.id);const gl=(PD().worldbooks||[]).filter(b=>b&&b.scope!=='char'&&b.enabled!==false).length;
  return `${B.length?`<div class="arc-g">${B.map(b=>{const n=entriesOf(b.id).length;return `<button type="button" class="arc-bk" data-b="${E(b.id)}"><span class="arc-bki">${ic('book')}</span><div><b>${E(b.name||'未命名')}</b><small>${n} 条词条${b.enabled===false?' · 已停用':''}</small></div>${ic('right','arc-i ch')}</button>`}).join('')}</div>`
    :`<div class="arc-none"><b>没有绑定的世界书</b><p>在世界书里新建一本「仅 ${E(short(c.name))}」的世界书，或导入酒馆卡时自动绑定。</p></div>`}
    <div class="arc-g arc-ops"><button type="button" data-op="wb">${ic('book')}打开世界书</button></div><p class="arc-foot">另有 ${gl} 本全局世界书对所有角色生效</p>`}
function chatPane(c){const M=msgsOf(c.id).filter(m=>m.type!=='system');const n=M.length;const last=M.slice(-4);
  const txt=m=>{const t=String(m.text||m.content||'').replace(/\[[^\]]{0,40}\]/g,'').trim();return t||'［'+(m.type==='image'?'图片':m.type==='voice'?'语音':m.type||'消息')+'］'};
  const first=M[0],lm=M[n-1];
  return `<div class="arc-stats"><div><b>${n}</b><small>条消息</small></div><div><b>${(c.memories||[]).length}</b><small>段回忆</small></div><div><b>${first&&first.t?Math.max(1,Math.ceil((Date.now()-first.t)/864e5)):'—'}</b><small>天前开始</small></div></div>
    ${n?`<div class="arc-sh">最近</div><div class="arc-g arc-msgs">${last.map(m=>`<div class="arc-mg ${m.role==='user'?'me':''}"><p>${E(txt(m).slice(0,120))}</p></div>`).join('')}${lm&&lm.ts?`<small class="arc-mts">${E(lm.ts)}</small>`:''}</div>`:`<div class="arc-none"><b>还没有聊过</b><p>开场白会作为 TA 的第一条消息。</p></div>`}
    <button type="button" class="arc-pill k wide" data-op="chat">${ic('msg')}进入聊天</button>`}
function bindPane(p,c){const L=chars();
  p.querySelectorAll('[data-op]').forEach(x=>x.onclick=()=>{const o=x.dataset.op;
    if(o==='act'){PD().activeCharId=c.id;save();toast('已切换当前陪伴角色');rr();return}
    if(o==='peek'||o==='shop'){PD().activeCharId=c.id;save();openModuleApp(o);return}
    if(o==='chat')return goChat(c);
    if(o==='wb'){openModuleApp('worldbook');return}
    if(o==='del')return delChar(c)});
  p.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{const id=x.dataset.b;openModuleApp('worldbook');setTimeout(()=>{const t=box.querySelector(`[data-b="${CSS.escape(id)}"]`);t&&t.click()},30)});
  const mi=p.querySelector('.arc-madd input');if(mi){const add=()=>{const v=mi.value.trim();if(!v)return;(c.memories=c.memories||[]).unshift(v);(c.memAt=c.memAt||{})[v]=Date.now();save();pane(p.closest('.arc-body'),c,false);const f=box.querySelector('.arc-te');f&&f.classList.add('new')};
    mi.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add()}};p.querySelector('.arc-madd button').onclick=add}
  p.querySelectorAll('[data-mx]').forEach(x=>x.onclick=()=>{const i=+x.dataset.mx;const m=c.memories[i];const row=x.closest('.arc-te');row.classList.add('gone');setTimeout(()=>{c.memories.splice(i,1);if(c.memAt&&m in c.memAt&&!c.memories.includes(m))delete c.memAt[m];save();pane(p.closest('.arc-body'),c,false)},220)})}
function goChat(c){PD().activeCharId=c.id;save();try{if(window.scConvo&&scConvo.open){scConvo.open(c.id);return}}catch(e){}openModuleApp('chat')}
function editChar(c){const ci=CI();if(ci&&ci.open)ci.open(c.id,{onSave:()=>{rr()}});else toast('角色表单还没加载好')}
function delChar(c){confirmDo('删除档案',`确定删除「${short(c.name)}」吗？聊天记录会保留。`,()=>{const A=PD().archiveProfiles;const k=A.indexOf(c);if(k<0)return;A.splice(k,1);
  if(PD().activeCharId===c.id)PD().activeCharId=(A.find(x=>x&&x.id)||{}).id;try{window.dispatchEvent(new CustomEvent('sc-contact-delete',{detail:{charId:c.id}}))}catch(e){}
  save();ST.v='home';ST.lastId=null;ST.pos=clamp(k-1,0,Math.max(0,A.length-1));rr();toast('已删除档案')})}
function moreMenu(c){const act=c.id===PD().activeCharId;sheet(short(c.name),[
  !act&&{t:'设为陪伴角色',ic:'user',fn:()=>{PD().activeCharId=c.id;save();toast('已切换当前陪伴角色');rr()}},
  {t:'更换封面',ic:'img',fn:()=>coverMenu(c)},{t:'查看 TA 的手机',ic:'phone',fn:()=>{PD().activeCharId=c.id;save();openModuleApp('peek')}},
  {t:'送 TA 礼物',ic:'gift',fn:()=>{PD().activeCharId=c.id;save();openModuleApp('shop')}},
  chars().length>1&&{t:'删除档案',ic:'trash',red:1,fn:()=>delChar(c)}].filter(Boolean))}
function coverMenu(c){sheet('封面',[{t:'从相册选择封面',ic:'img',fn:()=>pickCover(c)},c.cover&&{t:'恢复为头像 / 文字封面',ic:'x',fn:()=>{delete c.cover;save();rr();toast('已恢复')}}].filter(Boolean))}
function pickCover(c){const i=document.createElement('input');i.type='file';i.accept='image/*';i.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(i);
  i.onchange=()=>{const f=i.files&&i.files[0];i.remove();if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const M=640,s=Math.min(1,M/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      try{c.cover=cv.toDataURL('image/jpeg',.84)}catch(e){c.cover=r.result}save();rr();toast('封面已更新')};im.onerror=()=>toast('读不了这张图片');im.src=r.result};r.readAsDataURL(f)};i.click()}
/* —— 底部动作表 —— */
function sheet(title,items){closeSheet(true);const w=document.createElement('div');w.className='arc-shw';
  w.innerHTML=`<div class="arc-mask"></div><div class="arc-sheet"><div class="arc-sg"><p>${E(title)}</p>${items.map((x,k)=>`<button type="button" data-k="${k}" class="${x.red?'red':''}">${ic(x.ic)}${E(x.t)}</button>`).join('')}</div><div class="arc-sg"><button type="button" class="b" data-c>取消</button></div></div>`;
  vp.appendChild(w);SHEET=w;requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));
  w.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{closeSheet();setTimeout(()=>items[+b.dataset.k].fn(),120)});w.querySelector('[data-c]').onclick=()=>closeSheet();w.querySelector('.arc-mask').onclick=()=>closeSheet()}
function closeSheet(now){const w=SHEET;SHEET=null;if(!w)return;if(now){w.remove();return}w.classList.remove('on');setTimeout(()=>w.remove(),280)}

/* 尺寸变化时重新量架子 */
window.addEventListener('resize',()=>{if(cur()==='archive'&&ST.v==='home'&&SH&&SH.b.isConnected){SH.build()}});
window.addEventListener('char-import-save',()=>{});
window.scArchive={open:id=>{openModuleApp('archive');if(id&&chars().some(c=>c.id===id)){ST.v='card';ST.id=id;ST.tab='info';rr()}},state:ST};
try{if(appEl.classList.contains('open')&&cur()==='archive')render()}catch(e){}
})();
