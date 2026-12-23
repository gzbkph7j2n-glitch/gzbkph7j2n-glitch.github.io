/* 栖居 · DWELL（第三页 09）—— 能住进去的 3D 家。第一栋：阳光房别墅。
   你和聊天里的每个角色都住在这里：Q 版小人可以自己搭配（体型/肤色/发型/五官/上衣/下装/鞋子/配饰），
   轻点地面走过去、轻点家具做事（坐、看书、躺下、做饭、浇水、喝茶…），角色会自己安排生活、偶尔说句话；
   「布置」里挪家具、旋转、删除、从目录添加。3D 主体 assets/house/house3d.js 打开应用时才加载，资源缓存在 Cache Storage。
   数据：appData.partitionsData.house = {layout,outfits:{me,[charId]},talk,guided,view,lights} */
(function(){
'use strict';
const V='h10';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return window.__hoMock||(window.__hoMock={partitionsData:{archiveProfiles:[]}})}};
const PD=()=>AD().partitionsData||(AD().partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const chars=()=>(PD().archiveProfiles||[]).filter(c=>c&&c.id);
const charOf=id=>chars().find(c=>c.id===id)||null;
const hashStr=t=>{let h=2166136261;for(const c of String(t||''))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const siteNight=()=>{const v=VP();return !!(v&&v.classList.contains('night-mode'))};
const store=()=>{const pd=PD();if(!pd.house||typeof pd.house!=='object')pd.house={};const h=pd.house;if(!h.outfits||typeof h.outfits!=='object')h.outfits={};if(h.talk===undefined)h.talk=true;return h};
function shellProfile(){try{const d=window.scShell&&scShell.data&&scShell.data();if(d&&d.profile)return d.profile}catch(e){}return null}
function myName(){const p=shellProfile();return (p&&p.name)||(AD().account||{}).name||'我'}
function nameOf(id){if(id==='me')return '我';const c=charOf(id);if(!c)return '';try{if(window.scConvo&&scConvo.displayName){const n=scConvo.displayName(id);if(n)return n}}catch(e){}return c.name||'TA'}
function genderOf(c){const g=String((c&&(c.gender||c.sex))||'');return /女|female|^f$/i.test(g)?'F':/男|male|^m$/i.test(g)?'M':null}
const SVG={cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',bk:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',x:'<svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8"/></svg>',
 sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
 moon:'<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.8-3.6 3.4-5.6 6.5-5.6s5.7 2 6.5 5.6"/></svg>',
 more:'<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="18" cy="12" r=".9"/></svg>',
 hanger:'<svg viewBox="0 0 24 24"><path d="M12 7.5a1.8 1.8 0 1 1 1.8-1.8c0 1-1.8 1.4-1.8 2.8l8 5.6c.8.6.4 1.9-.6 1.9H4.6c-1 0-1.4-1.3-.6-1.9z"/></svg>',
 sofa:'<svg viewBox="0 0 24 24"><path d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11"/><path d="M3.5 12.5a1.5 1.5 0 0 1 3 0V14h11v-1.5a1.5 1.5 0 0 1 3 0V17h-17z"/><path d="M6 17v1.5M18 17v1.5"/></svg>',
 rot:'<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2-4.9"/><path d="M19 4.5V8h-3.5"/></svg>'};
const ACT={sit:'坐下',read:'看书',lie:'躺一会',eat:'吃点东西',tea:'喝杯茶',cook:'做饭',water:'浇水',browse:'找本书',dress:'换装',light:'开灯 / 关灯'};
const DOING={sit:'坐着',read:'在看书',lie:'在休息',eat:'在吃东西',tea:'在喝茶',cook:'在做饭',water:'在浇花',browse:'在找书',talk:'在聊天',phone:'在打电话',walk:'在走动',dress:'在换衣服'};
const LINES={sit:['在这儿歇会儿','这沙发好软','坐一会儿就好'],read:['这本还没看完','这一段写得真好','阳光正好，适合看书','书签夹哪了'],lie:['困了…','晚安','再躺五分钟'],eat:['好吃','你也来尝尝','饿了'],
 tea:['泡了壶茶','要不要一起喝','茶有点烫'],cook:['今天做点什么好呢','快好了，等我一下','闻到香味了吗','盐放多了吗…'],water:['喝水啦','叶子又长了一片','多晒晒太阳哦','这盆该换土了'],browse:['找到一本好书','这本好久没翻了'],
 talk:['你在忙什么','过来坐','今天天气真好','晚上吃什么','我刚在想你'],phone:['嗯，我在家呢','晚点打给你','好呀'],wander:['花开了','院子里好舒服','风有点大']};
let root=null,S=null;
window.scOpenHouse=function(){
 const vp=VP();if(!vp)return;if(root){try{S.api&&S.api.dispose()}catch(e){}root.remove()}
 root=document.createElement('div');root.className='xho';vp.appendChild(root);
 const st=store();
 S={api:null,mod:null,card:null,sel:null,who:'me',bubbles:{},lines:{},lastFetch:0,fetching:false,crId:null,crOf:null,crTab:'model',edit:false,follow:null,mo:null};
 root.innerHTML=`<div class="xho-stage"></div><div class="xho-bub"></div>
  <div class="xho-top"><button class="rb gl bk" aria-label="返回">${SVG.bk}</button><div class="xho-chips"><span class="gl">STRATUM CLAUSUM</span><span class="gl">DWELL // 09</span><button class="rb gl more" aria-label="设置">${SVG.more}</button></div></div>
  <div class="xho-hd"><b>栖居</b><i>Sunroom Villa</i><small class="mn dn"></small></div>
  <div class="xho-load"><small class="mn">LOADING · 阳光房别墅</small><b>0%</b><i><s></s></i><small>第一次打开要下载约 5 MB，之后就快了</small></div>
  <div class="xho-rail"><div class="xho-fl gl"><button data-v="0">全景</button><button data-v="1">1F</button><button data-v="2">2F</button></div>
   <button class="ic gl fo" aria-label="跟随我">${SVG.eye}</button><button class="ic gl dn2" aria-label="昼夜">${SVG.sun}</button><button class="ic gl phb" aria-label="合照">${SVG.cam}</button></div>
  <div class="xho-ph"><div class="phh"><button class="rb gl cx" aria-label="退出合照">${SVG.bk}</button><div class="t gl"><small class="mn">PHOTO · 拖动取景 双指缩放</small></div><button class="rb gl alb" aria-label="相册"><small class="mn n">0</small></button></div>
   <div class="sheet gl"><div class="rows"></div></div><button class="shut" aria-label="拍照"><i></i></button>
   <div class="pv"><img alt="合照"><div class="bt"><small class="mn st">SAVED · 已存入本地相册</small><div><button class="gl dl">下载</button><button class="gl sh">分享</button><button class="gl ok">继续拍</button></div></div></div><div class="fl"></div></div>
  <div class="xho-dock"><button class="ic gl crb">${SVG.hanger}<span>搭配</span></button><button class="ic gl edb">${SVG.sofa}<span>布置</span></button></div>
  <div class="xho-people"><button class="xho-pt gl" aria-label="收起 / 展开住户"><i></i></button><div class="xho-ppl gl"></div></div>
  <div class="xho-joy gl" aria-label="摇杆：走动"><i></i></div><div class="xho-act"><button class="ic gl ja" aria-label="互动"><span>互动</span></button><button class="ic gl js" aria-label="坐下"><span>坐下</span></button></div>
  <div class="xho-card gl" aria-live="polite"></div>
  <div class="xho-ed"><div class="bar gl"><div><small class="mn">ARRANGE · 拖动挪位置</small><b class="nm">轻点一件家具</b></div><div class="sb"><button class="rt" disabled>${'旋转'}</button><button class="del" disabled>删除</button></div></div>
   <div class="cat gl"><small class="mn">CATALOGUE · 添加真实家具</small><div class="row"></div><div class="ft" style="padding:0 12px"><button class="rs gl">恢复默认</button><button class="done">完成</button></div></div></div>
  <div class="xho-cr"><div class="spin"></div><div class="crh"><button class="rb gl cx" aria-label="取消">${SVG.bk}</button><div class="t"><b>搭配</b><small class="mn">DRESS · 拖动转一圈</small></div><button class="sv">保存</button></div>
   <div class="who"></div><button class="rnd gl">随机一身</button><div class="sheet"><div class="tabs"></div><div class="opts"></div></div></div>
  <div class="xho-set gl"></div><div class="xho-gd"><div class="hole"></div><div class="tip"></div></div>`;
 const $=s=>root.querySelector(s);
 $('.bk').onclick=()=>{if(root.classList.contains('cr'))closeCreator();else if(S.edit)setEdit(false);else if(S.card)closeCard();else close()};
 $('.more').onclick=e=>{e.stopPropagation();toggleSet()};
 root.querySelectorAll('.xho-fl button').forEach(b=>b.onclick=()=>{if(!S.api)return;S.api.setView(+b.dataset.v);S.follow=null;S.api.follow(null);syncFollow()});
 $('.fo').onclick=()=>{if(!S.api)return;S.follow=S.follow?null:'me';S.api.follow(S.follow);syncFollow();toast(S.follow?'跟着你走':'自由视角')};
 $('.dn2').onclick=()=>{if(!S.api)return;const n=!S.api.night();S.api.setNight(n);st.night=n;st.nightSet=Date.now();save();applyNight(n);toast(n?'入夜了，灯都亮了':'天亮了')};
 $('.phb').onclick=()=>openPhoto();$('.xho-ph .cx').onclick=()=>closePhoto();$('.xho-ph .shut').onclick=()=>shootPhoto();
 $('.xho-ph .ok').onclick=()=>root.querySelector('.xho-ph').classList.remove('pvon');$('.xho-ph .alb').onclick=()=>showLast();
 $('.xho-ph .dl').onclick=()=>phDownload();$('.xho-ph .sh').onclick=()=>phShare();
 $('.crb').onclick=()=>openCreator(S.follow&&S.follow!=='me'?S.follow:'me');
 $('.edb').onclick=()=>setEdit(true);
 root.classList.toggle('pmini',!!st.pplMini);$('.xho-pt').onclick=()=>{const m=!root.classList.contains('pmini');root.classList.toggle('pmini',m);store().pplMini=m;save()};
 $('.xho-ed .rt').onclick=()=>S.api&&S.api.rotateSel(Math.PI/4);
 $('.xho-ed .del').onclick=()=>S.api&&S.api.deleteSel();
 $('.xho-ed .done').onclick=()=>setEdit(false);
 $('.xho-ed .rs').onclick=()=>{if(!S.api)return;S.api.resetLayout();toast('恢复成刚搬进来的样子')};
 root.addEventListener('pointerdown',e=>{if(!e.target.closest('.xho-set,.more'))closeSet()},true);
 applyNight(nightPref());landscape();joystick();
 $('.ja').onclick=()=>{if(!S.api)return;const it=S.api.interact('me');if(it){S.who='me';openItem(it)}else toast('附近没有能用的东西，走近一点')};
 $('.js').onclick=()=>{if(!S.api)return;const r=S.api.sitNear('me');if(r==='stood')toast('站起来了');else if(!r)toast('附近没有能坐的地方')};
 requestAnimationFrame(()=>root&&root.classList.add('on'));
 renderPeople();boot();
};
/* 横屏：手机竖拿时把整个栖居转 90° 显示成横屏；真横屏直接铺满 */
function landscape(){if(!root)return;const vp=VP();if(!vp)return;root.classList.add('land');
 try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}
 let lw=-1,lh=-1;const fit=()=>{if(!root)return;const w=vp.clientWidth,h=vp.clientHeight;if(w===lw&&h===lh)return;lw=w;lh=h;const rot=h>w; // h9：尺寸没变就不重排，避免 ResizeObserver 反复触发
 root.classList.toggle('rot',rot);
  root.style.setProperty('--k',String(Math.max(.82,Math.min(1.15,Math.min(w,h)/390)).toFixed(3))); // 控件按横屏短边缩放（390 → 1）
  if(rot){Object.assign(root.style,{inset:'auto',left:'0',top:'0',width:h+'px',height:w+'px',transformOrigin:'0 0',transform:`translate(${w}px,0) rotate(90deg)`})}
  else Object.assign(root.style,{inset:'',left:'',top:'',width:'',height:'',transformOrigin:'',transform:''});
  S.rot=rot;S.api&&S.api.setRot&&S.api.setRot(rot)};
 fit();if(S.ro)S.ro.disconnect();if(window.ResizeObserver){S.ro=new ResizeObserver(fit);S.ro.observe(vp)}else window.addEventListener('resize',fit);S.fit=fit}
/* 左下摇杆：拖动小圆点，「我」朝镜头方向走；推到边上会小跑 */
function joystick(){const J=root.querySelector('.xho-joy'),dot=J.querySelector('i');let id=null,c=null;let R=28;
 const loc=e=>S.rot?{x:e.clientY,y:-e.clientX}:{x:e.clientX,y:e.clientY};
 const set=(x,y)=>{dot.style.transform=`translate(${x}px,${y}px)`;S.api&&S.api.joy&&S.api.joy(x/R,y/R)};
 J.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();id=e.pointerId;R=Math.max(20,(J.offsetWidth||96)*.3);J.setPointerCapture(e.pointerId);const r=J.getBoundingClientRect();c=loc({clientX:r.left+r.width/2,clientY:r.top+r.height/2});J.classList.add('on');mv(e)});
 const mv=e=>{if(e.pointerId!==id)return;const p=loc(e);let x=p.x-c.x,y=p.y-c.y;const d=Math.hypot(x,y);if(d>R){x*=R/d;y*=R/d}set(x,y)};
 J.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;J.classList.remove('on');set(0,0)};J.addEventListener('pointerup',up);J.addEventListener('pointercancel',up)}
function nightPref(){const st=store();// 跟着手机的昼夜主题；在应用里手动切过的，2 小时内以手动为准
 if(typeof st.night==='boolean'&&st.nightSet&&Date.now()-st.nightSet<72e5)return st.night;return siteNight()}
function applyNight(n){if(!root)return;root.classList.toggle('nt',!!n);const d=root.querySelector('.xho-hd .dn');if(d)d.textContent=n?'NIGHT · 灯亮着':'DAY · 天光正好';const b=root.querySelector('.dn2');if(b)b.innerHTML=n?SVG.moon:SVG.sun}
// 旧版写实人物存下的搭配（选项已不存在）不再沿用，按 Q 版默认生成；用户保存后才覆盖
const okOf=of=>!!(of&&typeof of==='object'); // 旧存档由 chars.normOutfit 自动映射到默认造型
function people(){const st=store(),L=[{id:'me',name:myName(),me:true,outfit:okOf(st.outfits.me)?st.outfits.me:defOutfit('me',genderOf(shellProfile())||'F')}];
 chars().slice(0,8).forEach(c=>L.push({id:c.id,name:nameOf(c.id),outfit:okOf(st.outfits[c.id])?st.outfits[c.id]:defOutfit(c.id,genderOf(c))}));return L}
function defOutfit(id,g){const M=S&&S.mod;if(M&&M.defaultOutfit)return M.defaultOutfit(hashStr(id)||7,g||null);return null}
function renderPeople(){const box=root.querySelector('.xho-ppl');const L=people();
 box.innerHTML=L.map(p=>{const c=charOf(p.id);const av=c&&c.avatar&&!/^idb:/.test(c.avatar)?`style="background-image:url('${E(c.avatar)}')"`:'';const st=S.api?S.api.people().find(x=>x.id===p.id):null;
  return `<button class="xho-p${S.follow===p.id?' on':''}" data-id="${E(p.id)}"><i class="av" ${av}>${av?'':E((p.name||'?').slice(0,1))}</i><div><span>${E(p.id==='me'?'我':p.name)}</span><small>${E(doing(p.id))}</small></div></button>`}).join('');
 box.querySelectorAll('.xho-p').forEach(b=>b.onclick=()=>personTap(b.dataset.id))}
function doing(id){const P=S.api&&S.api._dbg&&S.api._dbg.people[id];if(!P)return 'HOME';const T=P.task;if(!T)return P.f===2?'2F · 闲着':'1F · 闲着';return (P.f===2?'2F · ':'1F · ')+(T.type==='walk'?'走动中':DOING[T.kind]||'忙着')}
function syncFollow(){root.querySelector('.fo').classList.toggle('on',S.follow==='me');root.querySelectorAll('.xho-p').forEach(b=>b.classList.toggle('on',b.dataset.id===S.follow))}
async function boot(){const ld=root.querySelector('.xho-load'),my=root;let mod;
 try{mod=await import(new URL('assets/house/house3d.js?v='+V,document.baseURI).href)}catch(e){console.warn('house load',e);ld.querySelector('small').textContent='加载失败 · 返回再试一次';return}
 if(root!==my)return;S.mod=mod;const st=store();
 try{S.api=await mod.mount(root.querySelector('.xho-stage'),{base:new URL('assets/house/',document.baseURI).href,ver:V,night:nightPref(),reduced:RM(),layout:st.layout||null,view:st.view??0,
  onProgress:p=>{if(root!==my)return;ld.querySelector('b').textContent=Math.round(p*100)+'%';ld.querySelector('s').style.transform=`scaleX(${p})`},
  onItem:it=>{if(root===my)openItem(it)},onPerson:id=>{if(root===my)openPerson(id)},onActivity:(id,k,nm,other)=>{if(root===my)activity(id,k,nm,other)},
  onSelect:s=>{if(root===my)edSel(s)},onLayout:L=>{store().layout=L;save()},onView:v=>{if(root!==my)return;store().view=v;root.classList.toggle('inner',v!==0);root.querySelectorAll('.xho-fl button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))},
  onToast:t=>toast(t),onFrame:()=>frame()});
 }catch(e){console.warn('house mount',e);ld.querySelector('small').textContent='这台设备暂时打不开 3D';return}
 if(root!==my){return}
 S.api.setRot&&S.api.setRot(!!S.rot);S.api.setPeople(people());renderPeople();ld.classList.add('done');root.classList.add('ready');
 const v=S.api.view();root.classList.toggle('inner',v!==0);root.querySelectorAll('.xho-fl button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v));
 buildCatalog();
 // 跟着手机主题的昼夜
 S.mo=new MutationObserver(()=>{if(!S.api)return;const n=nightPref();if(n!==S.api.night()){S.api.setNight(n);applyNight(n)}});S.mo.observe(VP(),{attributes:true,attributeFilter:['class']});
 S.ppT=setInterval(()=>{if(root&&!root.classList.contains('cr'))updPeopleStatus()},2500);
 if(!st.guided)setTimeout(()=>root===my&&guide(0),900)}
function updPeopleStatus(){root.querySelectorAll('.xho-p').forEach(b=>{const s=b.querySelector('small');if(s)s.textContent=doing(b.dataset.id)})}
/* ---------- 家具：做什么 / 谁去做 ---------- */
function openItem(it){S.card={type:'item',it};const acts=it.acts||[];const L=people();if(!L.find(p=>p.id===S.who))S.who='me';
 const card=root.querySelector('.xho-card');
 card.innerHTML=`<button class="x" aria-label="关闭">${SVG.x}</button><div class="hd"><small class="mn">${E((it.id||'').toUpperCase())} · ${acts.length?'轻点去做':'摆设'}</small></div><b>${E(it.name)}</b>
  ${acts.length?`<div class="who">${L.map(p=>`<button data-id="${E(p.id)}" class="${p.id===S.who?'on':''}">${E(p.id==='me'?'我':p.name)}</button>`).join('')}</div>
  <div class="acts">${acts.map((k,i)=>`<button data-k="${k}" class="${i===0?'pri':''}">${k==='light'?(it.on?'关灯':'开灯'):ACT[k]||k}</button>`).join('')}</div>`:`<p>一件摆设。想挪个位置，用「布置」。</p>`}`;
 card.querySelector('.x').onclick=closeCard;
 card.querySelectorAll('.who button').forEach(b=>b.onclick=()=>{S.who=b.dataset.id;card.querySelectorAll('.who button').forEach(x=>x.classList.toggle('on',x===b))});
 card.querySelectorAll('.acts button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='dress'){closeCard();openCreator(S.who);return}
  const ok=S.api.act(S.who,it.uid,k);if(ok===false)toast('那里现在用不了');else{if(k!=='light')toast(`${S.who==='me'?'你':nameOf(S.who)}去${ACT[k]||'做事'}了`);if(S.who==='me'&&k!=='light'){}}closeCard()});
 card.classList.add('on')}
function openPerson(id){S.card={type:'person',id};const card=root.querySelector('.xho-card');const me=id==='me';const nm=me?'我':nameOf(id);
 card.innerHTML=`<button class="x" aria-label="关闭">${SVG.x}</button><div class="hd"><small class="mn">${me?'YOU':'RESIDENT'} · ${E(doing(id))}</small></div><b>${E(nm)}</b>
  <div class="acts"><button class="pri" data-a="dress">搭配</button><button data-a="follow">${S.follow===id?'不跟了':'跟随'}</button>${me?'':`<button data-a="call">叫 TA 过来</button><button data-a="chat">去聊天</button>`}<button data-a="stand">站起来</button></div>`;
 card.querySelector('.x').onclick=closeCard;
 card.querySelectorAll('.acts button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;closeCard();
  if(a==='dress')openCreator(id);else if(a==='follow'){S.follow=S.follow===id?null:id;S.api.follow(S.follow);syncFollow()}
  else if(a==='call'){const P=S.api._dbg.people.me;if(P&&S.api.goTo(id,P.f,P.x+.9,P.z+.4)){toast(`${nm}过来了`);say(id,pick(['来啦','叫我？','怎么啦']))}}
  else if(a==='chat'){close();setTimeout(()=>{try{window.scConvo&&scConvo.open(id)}catch(e){}},420)}
  else if(a==='stand')S.api.stand(id)});
 card.classList.add('on')}
function personTap(id){if(!S.api)return;S.follow=S.follow===id?null:id;S.api.follow(S.follow);syncFollow();if(S.follow)openPerson(id);else closeCard()}
function closeCard(){S.card=null;root&&root.querySelector('.xho-card').classList.remove('on')}
/* ---------- 头顶气泡 ---------- */
const pick=a=>a[Math.floor(Math.random()*a.length)];
function activity(id,k,nm,other){if(id==='me')return;const now=Date.now();if((S.bubbles[id]&&now-S.bubbles[id].t<9000)||Math.random()<.4)return;
 let line=null;const q=S.lines[id];if(store().talk&&q&&q.length)line=q.shift();if(!line)line=pick(LINES[k]||LINES.wander);say(id,line,k==='talk'&&other?(other==='me'?'对你说':''):'');if(store().talk)fetchLines()}
function say(id,text,tag){const box=root.querySelector('.xho-bub');let b=S.bubbles[id];if(!b){const el=document.createElement('i');box.appendChild(el);b=S.bubbles[id]={el,t:0}}
 b.el.innerHTML=`${tag?`<em>${E(tag)}</em>`:''}${E(text)}`;b.t=Date.now();b.el.classList.add('on');clearTimeout(b.h);b.h=setTimeout(()=>b.el.classList.remove('on'),4200)}
function frame(){if(!S||!S.api)return;for(const id in S.bubbles){const b=S.bubbles[id];if(!b.el.classList.contains('on'))continue;const p=S.api.project(id);if(!p){b.el.style.opacity='0';continue}b.el.style.opacity='';b.el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%)`}}
/* 角色台词：开着「角色说话」时，用聊天设置里的 API，几分钟一次、所有角色合在一次请求里；没配 API 就用本地句子 */
function aiOK(){const a=AD().chatApi||{};return !!(a.apiKey&&a.baseUrl)}
async function fetchLines(force){if(!S||S.fetching||!store().talk||!aiOK())return;if(!force&&Date.now()-S.lastFetch<240000)return;const cs=chars().slice(0,6);if(!cs.length)return;
 S.fetching=true;S.lastFetch=Date.now();const me=myName();
 const desc=cs.map(c=>{const P=S.api&&S.api._dbg.people[c.id];return `- id:${c.id} 名字:${c.name||''} 性格:${String(c.persona||'').slice(0,60)} 此刻:${P&&P.task?(DOING[P.task.kind]||'走动'):'闲着'}`}).join('\n');
 const msgs=[{role:'system',content:`你在为一个手机里的「栖居」小游戏写台词。${me}和下面这些角色一起住在一栋带玻璃阳光房的别墅里。\n${desc}\n为每个角色写 3 句此刻在家里随口说的话：每句不超过 14 个字，口语，贴合各自性格和此刻在做的事，不要编造没有发生过的事，不要引号。只输出 JSON，格式：{"角色id":["…","…","…"]}`},{role:'user',content:'写吧'}];
 let txt='';try{if(window.scConvo&&scConvo._call)txt=await scConvo._call(msgs,{temperature:.95});else{const a=AD().chatApi;const r=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},body:JSON.stringify({model:a.model||'gpt-4o-mini',messages:msgs,temperature:.95})});if(r.ok){const d=await r.json();txt=String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'')}}}catch(e){console.warn('[house] lines',e)}
 S.fetching=false;if(!S||!txt)return;try{const m=txt.replace(/```(json)?/g,'').match(/\{[\s\S]*\}/);if(!m)return;const j=JSON.parse(m[0].replace(/[“”]/g,'"').replace(/,\s*([\]}])/g,'$1'));
  for(const id in j){if(charOf(id)&&Array.isArray(j[id]))S.lines[id]=[...new Set((S.lines[id]||[]).concat(j[id].map(x=>String(x).replace(/["“”]/g,'').slice(0,20)).filter(Boolean)))].slice(-6)}}catch(e){}}
/* ---------- 搭配 ---------- */
const TABS=[['model','造型'],['hair','发色'],['top','衣服'],['bottom','裤 / 裙'],['shoes','鞋'],['eyes','瞳色'],['skin','肤色'],['acc','配饰'],['body','身高']];
function openCreator(id){if(!S.api||!S.mod)return;closeCard();if(S.edit)setEdit(false);const L=people();const p=L.find(x=>x.id===id)||L[0];S.crId=p.id;S.crOf=S.mod.normOutfit(JSON.parse(JSON.stringify(p.outfit||defOutfit(p.id,'F'))),hashStr(p.id));if(!S.crTab||!TABS.some(t=>t[0]===S.crTab))S.crTab='model';
 root.classList.add('cr');renderCreator();
 const sp=root.querySelector('.xho-cr .spin');let lx=null;const px=e=>S.rot?e.clientY:e.clientX; // h10：竖拿转横屏时，横向拖动对应屏幕的纵向
 sp.onpointerdown=e=>{lx=px(e);try{sp.setPointerCapture(e.pointerId)}catch(_){}};sp.onpointermove=e=>{if(lx==null)return;const x=px(e);S.api.studioSpin(x-lx);lx=x};sp.onpointerup=sp.onpointercancel=()=>{lx=null};
 root.querySelector('.xho-cr .cx').onclick=closeCreator;root.querySelector('.xho-cr .sv').onclick=()=>{const st=store();st.outfits[S.crId]=S.crOf;save();S.api.setOutfit(S.crId,S.crOf);toast('换好了');closeCreator()};
 root.querySelector('.xho-cr .rnd').onclick=()=>{const g=S.crOf.g;S.crOf=S.mod.defaultOutfit((Math.random()*1e9)|0,Math.random()<.85?g:null);S.api.studioOutfit(S.crOf);renderCreator()}
 // h9：先画好面板、绑好按钮，下一帧再起预览（预览首帧编译着色器较重，不能挡住界面；出错也不让界面卡死）
 const tok=S.crTok=(S.crTok||0)+1;requestAnimationFrame(()=>setTimeout(()=>{if(tok!==S.crTok||!root||!root.classList.contains('cr'))return;try{S.api.studio(true,S.crOf)}catch(e){console.warn('[house] studio',e)}},30))}
function closeCreator(){S.crTok=(S.crTok||0)+1;root.classList.remove('cr');S.api&&S.api.studio(false);S.crId=null}
function renderCreator(){const O=S.mod.OUT,RG=S.mod.REGIONS,MD=S.mod.MODELS,o=S.crOf,L=people();const md=MD.find(m=>m.id===o.model)||MD[0];
 root.querySelector('.xho-cr .t b').textContent='搭配 · '+(S.crId==='me'?'我':nameOf(S.crId));
 const who=root.querySelector('.xho-cr .who');who.innerHTML=L.map(p=>`<button data-id="${E(p.id)}" class="${p.id===S.crId?'on':''}">${E(p.id==='me'?'我':p.name)}</button>`).join('');
 who.querySelectorAll('button').forEach(b=>b.onclick=()=>{const q=L.find(x=>x.id===b.dataset.id);S.crId=q.id;S.crOf=S.mod.normOutfit(JSON.parse(JSON.stringify(q.outfit)),hashStr(q.id));S.api.studioOutfit(S.crOf);renderCreator()});
 const has=k=>k==='model'||k==='body'||md.regions.includes(k);
 if(!has(S.crTab))S.crTab='model';
 const tabs=root.querySelector('.xho-cr .tabs');tabs.innerHTML=TABS.filter(t=>has(t[0])).map(([k,n])=>`<button data-k="${k}" class="${k===S.crTab?'on':''}">${n}</button>`).join('');
 tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{S.crTab=b.dataset.k;renderCreator()});
 const sw=(nm)=>{const [,key,pal,lab]=RG[nm];const cur=o[key]|0;return `<div class="grp"><small class="mn">COLOUR · ${E(lab)}</small><div class="sw">${pal.map((x,i)=>`<button data-set="${key}" data-v="${i}" class="${cur===i?'on':''}${i===0?' og':''}" title="${E(x[0])}" aria-label="${E(x[0])}" style="background:${i===0?(md.orig[nm]||'#ccc'):x[1]}">${i===0?'<i>原</i>':''}</button>`).join('')}</div></div>`};
 const base=new URL('assets/house/chr/',document.baseURI).href;
 let h='';switch(S.crTab){
  case 'model':h=`<div class="grp"><small class="mn">LOOK · 造型（换色在后面几页）</small><div class="mdl">${MD.map(m=>`<button data-model="${E(m.id)}" class="${m.id===o.model?'on':''}"><img src="${base}m_${E(m.id)}_t.webp?v=${V}" alt="" decoding="async" draggable="false"><span>${E(m.name)}</span></button>`).join('')}</div></div>`;break;
  case 'body':h=`<div class="grp"><small class="mn">HEIGHT · 身高</small><div class="sl"><input type="range" min="90" max="108" value="${Math.round((o.h||1)*100)}" data-r="h"><small>${hLab(o.h)}</small></div></div>`;break;
  default:h=sw(S.crTab)+(S.crTab==='eyes'?`<div class="grp"><small class="mn">NOTE</small><div style="font-size:12px;color:var(--t2);line-height:1.6">换色保留原来的明暗和高光；第一格是这个造型的原色。</div></div>`:'')}
 const opts=root.querySelector('.xho-cr .opts');opts.innerHTML=h;
 opts.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>{const m=MD.find(x=>x.id===b.dataset.model);if(!m||m.id===o.model)return;o.model=m.id;o.g=m.g;S.api.studioOutfit(o);renderCreator()});
 opts.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{o[b.dataset.set]=+b.dataset.v;S.api.studioOutfit(o);renderCreator()});
 opts.querySelectorAll('[data-r]').forEach(r=>{r.oninput=()=>{o[r.dataset.r]=+r.value/100;S.api.studioOutfit(o);const s=r.parentNode.querySelector('small');s.textContent=hLab(o.h)}})}
const hLab=h=>{h=h||1;return h<.96?'小一号':h>1.04?'大一号':'标准'};
/* ---------- 布置 ---------- */
function setEdit(on){S.edit=!!on;root.classList.toggle('edit',S.edit);closeCard();if(S.api)S.api.edit(S.edit);if(on)toast('拖动家具挪位置，网格对齐')}
function edSel(s){const ed=root.querySelector('.xho-ed');ed.querySelector('.nm').textContent=s?s.name:'轻点一件家具';ed.querySelector('.rt').disabled=!s;ed.querySelector('.del').disabled=!s}
function buildCatalog(){const row=root.querySelector('.xho-ed .row');const C=S.mod.CAT;row.innerHTML=S.mod.ADDABLE.map(id=>`<button data-id="${id}"><small>${E((C[id].cat||'').toUpperCase?C[id].cat:'')}</small>${E(C[id].name)}</button>`).join('');
 row.querySelectorAll('button').forEach(b=>b.onclick=()=>{S.api.addItem(b.dataset.id);toast('放在了视线中央，拖到想要的位置')})}
/* ---------- 设置 ---------- */
function toggleSet(){const box=root.querySelector('.xho-set');if(box.classList.contains('on')){closeSet();return}const st=store();
 box.innerHTML=`<button data-a="talk"><div>角色说话<small>开着时用聊天设置里的 API 写台词，几分钟一次、所有人合并成一次请求；关掉只用本地句子，不花 API</small></div><i class="tg${st.talk?' on':''}"></i></button>
  <button data-a="guide"><div>新手指引<small>再看一遍怎么玩</small></div></button><button data-a="reset"><div>家具恢复默认<small>刚搬进来的样子</small></div></button>
  <div class="ab">人物模型 Mint.gg · CC0（AI 生成）<br>骨架与动作 KayKit · Kay Lousberg · CC0<br>家具 / 贴图 / 天空 Poly Haven · CC0　three.js · MIT</div>`;
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='talk'){st.talk=!st.talk;save();b.querySelector('.tg').classList.toggle('on',st.talk);toast(st.talk?'角色会说话了':'只用本地句子');if(st.talk)fetchLines(true);return}
  closeSet();if(a==='guide')guide(0);else if(a==='reset'&&S.api){S.api.resetLayout();toast('恢复成刚搬进来的样子')}});
 box.classList.add('on')}
function closeSet(){root&&root.querySelector('.xho-set').classList.remove('on')}
/* ---------- 新手指引 ---------- */
const GUIDE=[['.xho-stage','HOME · 01','这是你们的家','一栋带玻璃阳光房的别墅，你和聊天里的每个角色都住在这里。单指拖动转一圈，双指缩放、平移。'],
 ['.xho-fl','FLOORS · 02','看哪一层','「全景」看整栋房子；「1F」「2F」掀开屋顶看屋里。朝着你的墙会自动压低。'],
 ['.xho-stage','WALK · 03','轻点地面，你就走过去','轻点家具能坐下、看书、躺一会、做饭、浇花、喝茶，还能选让谁去做。右边的小人图标是「跟随我」。'],
 ['.xho-people','RESIDENTS · 04','大家都在','轻点头像跟着 TA。角色会自己找事做，偶尔说句话；「角色说话」在右上角 ··· 里，可以关掉。'],
 ['.xho-dock','STYLE · 05','搭配，或者挪挪家具','「搭配」给每个人换体型、肤色、发型、衣服鞋子和配饰；「布置」拖动、旋转、删除家具，或者从目录里添。']];
function guide(i){const g=root.querySelector('.xho-gd'),hole=g.querySelector('.hole'),tip=g.querySelector('.tip');if(i>=GUIDE.length){g.classList.remove('on');store().guided=1;save();return}
 const [sel,mn,t,p]=GUIDE[i];const R=root.getBoundingClientRect(),el=root.querySelector(sel),r=el?el.getBoundingClientRect():R;const full=sel==='.xho-stage';
 const x=full?R.width*.08:r.left-R.left-8,y=full?R.height*.3:r.top-R.top-8,w=full?R.width*.84:r.width+16,h=full?R.height*.3:r.height+16;
 Object.assign(hole.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
 tip.innerHTML=`<small class="mn">${mn}</small><b>${t}</b><p>${p}</p><div class="bt"><div class="dots">${GUIDE.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><div><button class="sk">跳过</button> <button class="nx">${i===GUIDE.length-1?'开始住':'下一步'}</button></div></div>`;
 const th=150;tip.style.top=(y+h+14+th<R.height?y+h+14:Math.max(70,y-th-14))+'px';
 tip.querySelector('.nx').onclick=()=>guide(i+1);tip.querySelector('.sk').onclick=()=>guide(GUIDE.length);g.classList.add('on')}
/* ---------- 合照：选人、选姿势、拍照、存本地相册（IndexedDB；主程序暂无公共相册接口） ---------- */
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const POSES=[['stand','站立'],['wave','挥手'],['peace','比耶'],['hips','叉腰'],['fold','抱臂'],['cheer','欢呼'],['sit','并排坐'],['lean','靠肩'],['hand','牵手']];
const PHS={on:false,sel:{},pose:{},last:null};
function phDB(){return new Promise((ok,no)=>{const r=indexedDB.open('xho-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function phSave(blob,meta){const db=await phDB();return new Promise((ok,no)=>{const tx=db.transaction('p','readwrite');const q=tx.objectStore('p').add(Object.assign({t:Date.now(),blob},meta||{}));q.onsuccess=()=>ok(q.result);tx.onerror=()=>no(tx.error)})}
async function phCount(){try{const db=await phDB();return await new Promise(ok=>{const q=db.transaction('p').objectStore('p').count();q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(0)})}catch(e){return 0}}
async function phLast(){const db=await phDB();return new Promise(ok=>{const q=db.transaction('p').objectStore('p').openCursor(null,'prev');q.onsuccess=()=>ok(q.result?q.result.value:null);q.onerror=()=>ok(null)})}
window.xhoPhotos={list:async()=>{const db=await phDB();return new Promise(ok=>{const q=db.transaction('p').objectStore('p').getAll();q.onsuccess=()=>ok(q.result||[]);q.onerror=()=>ok([])})},count:phCount};
function phList(){return people().map(p=>({id:p.id,name:p.name}))}
function phApply(){if(!S.api||!PHS.on)return;const L=phList().filter(p=>PHS.sel[p.id]!==false).map(p=>({id:p.id,pose:PHS.pose[p.id]||'stand'}));S.api.photoSet(L)}
function phRender(){const box=root.querySelector('.xho-ph .rows');box.innerHTML='';
 phList().forEach(p=>{const on=PHS.sel[p.id]!==false,cur=PHS.pose[p.id]||'stand';const r=document.createElement('div');r.className='row'+(on?' on':'');
  r.innerHTML=`<button class="who"><i></i><span>${esc(p.name)}</span></button><div class="ps">${POSES.map(([k,n])=>`<button data-k="${k}" class="${k===cur?'on':''}">${n}</button>`).join('')}</div>`;
  r.querySelector('.who').onclick=()=>{const n=phList().filter(q=>PHS.sel[q.id]!==false).length;if(on&&n<=1){toast('至少留一个人');return}PHS.sel[p.id]=!on;phRender();phApply()};
  r.querySelectorAll('.ps button').forEach(b=>b.onclick=()=>{PHS.pose[p.id]=b.dataset.k;if(PHS.sel[p.id]===false)PHS.sel[p.id]=true;phRender();phApply()});box.appendChild(r)})}
async function phCountUI(){const n=await phCount();const e=root&&root.querySelector('.xho-ph .alb .n');if(e)e.textContent=n}
function openPhoto(){if(!S.api||!root)return;if(S.card)closeCard();if(S.edit)setEdit(false);S.follow=null;S.api.follow(null);syncFollow&&syncFollow();PHS.on=true;S.api.photoStart();root.classList.add('ph');phRender();phApply();phCountUI()}
function closePhoto(){if(!S.api||!root)return;PHS.on=false;root.classList.remove('ph');root.querySelector('.xho-ph').classList.remove('pvon');S.api.photoEnd()}
async function shootPhoto(){if(!S.api||!root)return;const ph=root.querySelector('.xho-ph');ph.classList.add('flash');root.classList.add('shoot');
 await new Promise(r=>requestAnimationFrame(()=>r()));let url='';try{url=S.api.shot(2)}catch(e){console.warn('[house] shot',e)}root.classList.remove('shoot');setTimeout(()=>ph.classList.remove('flash'),260);if(!url){toast('没拍成，再试一次');return}
 const blob=await (await fetch(url)).blob();PHS.last={url,blob};ph.querySelector('.pv img').src=url;ph.classList.add('pvon');
 try{await phSave(blob,{who:phList().filter(p=>PHS.sel[p.id]!==false).map(p=>p.name)});ph.querySelector('.st').textContent='SAVED · 已存入本地相册'}catch(e){ph.querySelector('.st').textContent='没存进相册，可以先下载'}phCountUI()}
async function showLast(){const v=await phLast();if(!v){toast('还没有合照');return}const url=URL.createObjectURL(v.blob);PHS.last={url,blob:v.blob};const ph=root.querySelector('.xho-ph');ph.querySelector('.pv img').src=url;ph.querySelector('.st').textContent='LAST · 最近一张';ph.classList.add('pvon')}
function phDownload(){const L=PHS.last;if(!L)return;const a=document.createElement('a');a.href=L.url;a.download='dwell-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.jpg';document.body.appendChild(a);a.click();a.remove()}
async function phShare(){const L=PHS.last;if(!L)return;try{const f=new File([L.blob],'dwell.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'栖居 · 合照'});return}}catch(e){if(e&&e.name==='AbortError')return}phDownload()}
function toast(t){if(!root)return;root.querySelectorAll('.xho-toast').forEach(e=>e.remove());const e=document.createElement('div');e.className='xho-toast gl';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1950)}
function close(){if(!root)return;const r=root,s=S;root=null;r.classList.remove('on');try{s.ro&&s.ro.disconnect();s.api&&s.api.joy&&s.api.joy(0,0);screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}try{s.mo&&s.mo.disconnect()}catch(e){}clearInterval(s.ppT);
 try{if(s.api){s.api.studio(false);s.api.edit(false);s.api.pause()}}catch(e){}
 setTimeout(()=>{try{s.api&&s.api.dispose()}catch(e){}r.remove();window.scDeskRecheck&&window.scDeskRecheck()},380)}
window.__xho={get S(){return S},get root(){return root},close,openCreator,closeCreator,setEdit,guide,say,fetchLines};
})();
