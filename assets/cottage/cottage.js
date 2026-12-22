/* 小屋 · COTTAGE（第三页 08）—— 情侣小屋应用外壳。
   第一期：每个角色一间复式小木屋（3D，assets/cottage/cottage3d.js，打开应用时才加载）；
   切换角色 = 换一间屋（毯子/抱枕颜色、信箱名牌、昼夜各自记住）；拖动转、双指缩放、点物件飞过去；
   7 个站点先占位（即将开放）；灯绳切换屋里的昼夜。
   数据：appData.partitionsData.cottage = {[charId]:{night:bool,t:更新时间}}（只新增这一项，savePersistent 保存）。 */
(function(){
'use strict';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return window.__cotMock||(window.__cotMock={partitionsData:{archiveProfiles:[]}})}};
const PD=()=>AD().partitionsData||(AD().partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const chars=()=>PD().archiveProfiles||[];
const activeId=()=>PD().activeCharId||(chars()[0]||{}).id||'';
const hashStr=t=>{let h=2166136261;for(const c of String(t||''))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const store=()=>{const pd=PD();if(!pd.cottage||typeof pd.cottage!=='object')pd.cottage={};return pd.cottage};
const siteNight=()=>{const v=VP();return !!(v&&v.classList.contains('night-mode'))};
const stateOf=id=>{const s=id&&store()[id];return {night:s&&typeof s.night==='boolean'?s.night:siteNight()}};
const setState=(id,patch)=>{if(!id)return;const st=store();st[id]=Object.assign({},st[id]||{},patch,{t:Date.now()});save()};
const V='c1';
const SVG={bk:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',pv:'<svg viewBox="0 0 12 12"><path d="M8 2L4 6l4 4"/></svg>',nx:'<svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg>'};
const NO=['01','02','03','04','05','06','07'];

let root=null,S=null;
window.scOpenCottage=function(){
 const vp=VP();if(!vp)return;if(root){try{S.api&&S.api.dispose()}catch(e){}root.remove()}
 root=document.createElement('div');root.className='xcot';vp.appendChild(root);
 const ids=chars().map(c=>c.id);
 S={ids,idx:Math.max(0,ids.indexOf(activeId())),api:null,tags:{},dead:false};
 root.innerHTML=`<div class="xcot-stage"></div>
  <div class="xcot-tags"></div>
  <div class="xcot-top"><button class="rb bk" aria-label="返回">${SVG.bk}</button><div class="xcot-chips"><span>STRATUM CLAUSUM</span><span class="ch2">COTTAGE // 08</span></div></div>
  <div class="xcot-hd"><b>小屋</b><i>Cottage</i><small class="mn dn"></small></div>
  <div class="xcot-load"><small class="mn">LOADING</small><b class="mn">0%</b><i><s></s></i></div>
  <div class="xcot-card" aria-live="polite"></div>
  <div class="xcot-ft"><div class="sel"><button class="pv" aria-label="上一个">${SVG.pv}</button><div class="nm"></div><button class="nx" aria-label="下一个">${SVG.nx}</button></div><div class="dots"></div><small class="mn hint">拖动转一转 · 轻点物件 · 拉灯绳换昼夜</small></div>`;
 const $=s=>root.querySelector(s);
 $('.bk').onclick=()=>{if(S.api&&S.api.focused())S.api.overview();else close()};
 $('.pv').onclick=()=>switchChar(-1);$('.nx').onclick=()=>switchChar(1);
 // 在名字那一栏左右滑也能换角色
 {const sel=$('.xcot-ft');let sx=null;sel.addEventListener('pointerdown',e=>{sx=e.clientX});sel.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40)switchChar(d<0?1:-1)});sel.addEventListener('pointercancel',()=>{sx=null})}
 renderFoot();applyNightClass(stateOf(curId()).night);
 requestAnimationFrame(()=>root&&root.classList.add('on'));
 boot();
};
function curId(){return S.ids[S.idx]||''}
function curChar(){return chars().find(c=>c.id===curId())||null}
function applyNightClass(n){if(root)root.classList.toggle('nt',!!n);const d=root&&root.querySelector('.xcot-hd .dn');if(d)d.textContent=n?'NIGHT · 灯亮着':'DAY · 天光'}
function renderFoot(){const c=curChar(),n=S.ids.length,f=root.querySelector('.xcot-ft');
 f.querySelector('.nm').textContent=c?(c.name||'对方')+' 的小屋':'还没有角色';
 f.querySelector('.pv').disabled=n<2;f.querySelector('.nx').disabled=n<2;
 f.querySelector('.dots').innerHTML=n>1?S.ids.slice(0,12).map((_,i)=>`<i class="${i===S.idx?'on':''}"></i>`).join(''):''}
function switchChar(d){const n=S.ids.length;if(n<2||!S.api)return;S.idx=(S.idx+d+n)%n;const st=root.querySelector('.xcot-stage');
 st.classList.add('sw');
 setTimeout(()=>{if(!root)return;const c=curChar(),s=stateOf(curId());renderFoot();closeCard();
  S.api.setChar({seed:hashStr(curId()||'cottage'),name:c?c.name:'',night:s.night});applyNightClass(s.night);
  setTimeout(()=>root&&st.classList.remove('sw'),60)},RM()?0:220)}
async function boot(){
 const host=root.querySelector('.xcot-stage'),ld=root.querySelector('.xcot-load'),my=root;
 let mod;
 try{mod=await import(new URL('assets/cottage/cottage3d.js?v='+V,document.baseURI).href)}catch(e){console.warn('cottage load',e);ld.querySelector('small').textContent='加载失败 · 轻点返回再试';return}
 if(root!==my)return;
 const c=curChar(),s=stateOf(curId());
 try{
  S.api=await mod.mount(host,{base:new URL('assets/cottage/',document.baseURI).href,night:s.night,seed:hashStr(curId()||'cottage'),name:c?c.name:'',reduced:RM(),
   onProgress:p=>{if(root!==my)return;ld.querySelector('b').textContent=Math.round(p*100)+'%';ld.querySelector('s').style.transform=`scaleX(${p})`},
   onFocus:(st,again)=>{if(root!==my)return;st?openCard(st,again):closeCard()},
   onToggle:n=>{if(root!==my)return;applyNightClass(n);setState(curId(),{night:n});toast(n?'灯亮了':'拉开了窗帘')},
   onFrame:()=>placeTags()});
 }catch(e){console.warn('cottage mount',e);ld.querySelector('small').textContent='这台设备暂时打不开 3D 小屋';return}
 if(root!==my){S&&S.api&&S.api.dispose();return}
 buildTags();ld.classList.add('done');root.classList.add('ready');
}
/* ---------- 站点标签（总览时浮在物件旁边） ---------- */
function buildTags(){const box=root.querySelector('.xcot-tags');
 const list=S.api.stations.map((s,i)=>({id:s.id,no:NO[i],name:s.name})).concat([{id:'cord',no:'',name:'灯绳'}]);
 box.innerHTML=list.map(t=>`<button class="tg${t.id==='cord'?' cord':''}" data-id="${t.id}"><i></i>${t.no?`<em>${t.no}</em>`:''}<span>${E(t.name)}</span></button>`).join('');
 box.querySelectorAll('.tg').forEach(b=>{S.tags[b.dataset.id]={el:b,last:''};b.onclick=e=>{e.stopPropagation();const id=b.dataset.id;if(id==='cord')S.api.pull();else S.api.focus(id)}});
 placeTags()}
function placeTags(){if(!root||!S.api)return;const foc=S.api.focused(),used=[];const H=root.offsetHeight,top=150,bot=H-150;
 const hit=(x,y,w)=>used.find(u=>x<u[0]+u[2]+4&&x+w+4>u[0]&&Math.abs(u[1]-y)<21);
 const order=Object.keys(S.tags).map(id=>[id,S.api.project(id)]).sort((a,b)=>(b[1]?b[1].y:0)-(a[1]?a[1].y:0));
 for(const [id,p] of order){const t=S.tags[id];let vis=p&&p.vis&&!foc&&p.y>top&&p.y<bot;
  if(vis){if(!t.w)t.w=t.el.offsetWidth||70;let x=p.x,y=p.y-14,n=0,u;while((u=hit(x-6,y,t.w))&&n++<5)y=u[1]-22;used.push([x-6,y,t.w]);
   const tf=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;if(tf!==t.last){t.el.style.transform=tf;t.last=tf}}
  if(t.vis!==vis){t.el.classList.toggle('on',!!vis);t.vis=vis}}}
/* ---------- 站点卡片 ---------- */
function openCard(st,again){const card=root.querySelector('.xcot-card'),i=S.api.stations.findIndex(s=>s.id===st.id);
 card.innerHTML=`<div class="hd"><small class="mn">STATION ${NO[i]} / 07</small><small class="mn soon">即将开放</small></div><b>${E(st.name)}</b><small class="mn en">${E(st.en)}</small>
  <p>这一站还在布置。下一次更新，就能在这里${({cake:'一起吹蜡烛',cam:'拍一张拍立得',card:'拆开一张小卡',gacha:'扭一颗扭蛋',film:'拉开回忆胶卷',notes:'贴一张便签',mail:'收一封信'})[st.id]||'玩'}。</p>
  <div class="bt"><button class="ov">全景</button><button class="nx">下一站 <span>→</span></button></div>`;
 card.querySelector('.ov').onclick=()=>S.api.overview();card.querySelector('.nx').onclick=()=>S.api.next(1);
 root.classList.add('focus');card.classList.add('on');if(again)toast('即将开放')}
function closeCard(){if(!root)return;root.classList.remove('focus');root.querySelector('.xcot-card').classList.remove('on')}
function toast(t){if(!root)return;root.querySelectorAll('.xcot-toast').forEach(e=>e.remove());const e=document.createElement('div');e.className='xcot-toast';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1500)}
function close(){if(!root)return;const r=root,s=S;root=null;r.classList.remove('on');try{s.api&&s.api.pause()}catch(e){}
 setTimeout(()=>{try{s.api&&s.api.dispose()}catch(e){}r.remove();window.scDeskRecheck&&window.scDeskRecheck()},380)}
window.__xcot={get S(){return S},get root(){return root},close};
})();
