/* 设置 + 美化（新版界面）。与银行同一套样式（.xst）。
   入口：window.scOpenSettings2(route) / window.scOpenBeauty2()；同时接管原 openSettingsApp / openBeautifyApp（桌面标签、旧网格图标、搜索都走这里）。
   原来的处理函数与数据全部沿用：appData.chatApi / voiceApi / imageApi / memoryApi / theme / lockScreen / system / account，
   setBackgroundGuard、computePerAppMemory、showLockScreen、drawWallpaper、applyThemeClasses、renderHomeGrids，以及原有隐藏文件输入框。
   新增数据：appData.rolePerms[charId][key]=0|1|2（头像一组沿用 scRolePerms 的 {changeUser,changeSelf,notice}），
   appData.chatDefaults、appData.notify、appData.privacy、appData.beauty2、appData.system.apiStat、appData.roleActivity。 */
(function(){
'use strict';
if(typeof appData==='undefined'||!document.getElementById('phoneViewport'))return;
const VP=()=>document.getElementById('phoneViewport');
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{savePersistent()}catch(e){}};
const call=(fn,...a)=>{try{return typeof fn==='function'?fn(...a):undefined}catch(e){console.warn('[xst]',e)}};
const G=n=>{try{return eval(n)}catch(e){return undefined}}; // 读取 index.html 顶层的 let/const/function（不在 window 上）
const chars=()=>(((appData.partitionsData||{}).archiveProfiles)||[]).filter(c=>c&&c.id);
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const pad=n=>String(n).padStart(2,'0');
const VER='2026.12';
const fmtT=t=>{const d=new Date(t);return `${d.getMonth()+1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`};

const IC={back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',chev:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
 ck:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};

/* ================= 数据 ================= */
function D(){const a=appData;
 a.system=a.system||{};a.system.apiStat=a.system.apiStat||{};
 if(!a.rolePerms||typeof a.rolePerms!=='object')a.rolePerms={};
 a.chatDefaults=Object.assign({persona:'',ctx:30,replyLen:1,timeAware:true,autoSum:true},a.chatDefaults||{});
 a.notify=Object.assign({banner:true,sound:true,dnd:false,dndFrom:'23:00',dndTo:'07:00'},a.notify||{});
 a.privacy=Object.assign({hideAmount:false},a.privacy||{});
 const b=a.beauty2=Object.assign({themeMode:'manual',fontSize:1,labelStyle:'plain',bubble:'ink',chatBg:'none',chatFs:'m',clock:'ink',note:''},a.beauty2||{});
 b.walls=b.walls||{};['lock','p1','p2','p3'].forEach(k=>{b.walls[k]=Object.assign({url:'',blur:0,scale:100,vig:0},b.walls[k]||{})});
 if(!Array.isArray(a.roleActivity))a.roleActivity=[];
 return a}
const activated=()=>{const a=appData.account||{};const f=G('isValidActivationKey');return !!(a.activationCode&&(typeof f!=='function'||f(a.activationCode)))};

/* ================= 外壳：根、页面栈、提示 ================= */
let R=null;
function mount(kind,title,en,render){closeNow();const vp=VP();D();
 const root=document.createElement('div');root.className='xst';root.dataset.k=kind;
 root.innerHTML=`<div class="stg"><div class="vw home"><div class="bd"></div><div class="hdr glass"><button class="rb bk" aria-label="返回">${IC.back}</button><b>${E(title)}</b><span class="mono">${E(en)}</span><span class="sp"></span></div></div></div>`;
 vp.appendChild(root);R={root,stage:root.querySelector('.stg'),kind,stack:[],render};
 root.querySelector('.home .bk').onclick=close;render(root.querySelector('.home .bd'));
 root.offsetWidth;root.classList.add('on');return R}
function close(){if(!R)return;const r=R.root;R=null;r.classList.remove('on');setTimeout(()=>r.remove(),380)}
function closeNow(){if(!R)return;R.root.remove();R=null}
function push(title,render,o={}){if(!R)return;const el=document.createElement('div');el.className='vw pg out'+(o.cls?' '+o.cls:'');
 el.innerHTML=`<div class="bd"></div><div class="hdr glass"><button class="rb bk" aria-label="返回">${IC.back}</button><b>${E(title)}</b><span class="mono">${E(o.en||'')}</span></div>`;
 R.stage.appendChild(el);const prev=(R.stack[R.stack.length-1]||{}).el||R.stage.querySelector('.home');R.stack.push({el,render});
 el.querySelector('.bk').onclick=pop;render(el.querySelector('.bd'),el);el.offsetWidth;el.classList.remove('out');prev.classList.add('back');return el}
function pop(){if(!R)return;const it=R.stack.pop();if(!it)return;const prev=R.stack[R.stack.length-1];(prev?prev.el:R.stage.querySelector('.home')).classList.remove('back');
 it.el.classList.add('out');setTimeout(()=>it.el.remove(),460);rr()}
/* 重画所有页面（保留滚动位置）；输入框聚焦时不重画当前页 */
function rr(){if(!R)return;const act=document.activeElement;
 const redo=(bd,fn,el)=>{if(act&&bd.contains(act)&&/INPUT|TEXTAREA|SELECT/.test(act.tagName))return;const st=bd.scrollTop;fn(bd,el);bd.scrollTop=st};
 redo(R.root.querySelector('.home .bd'),R.render);R.stack.forEach(s=>redo(s.el.querySelector('.bd'),s.render,s.el))}
function toast(t){const host=R?R.root:VP();const e=document.createElement('div');e.className='xst-toast glass';e.textContent=t;
 if(!R){e.style.cssText='position:absolute;z-index:99;color:#1f2120'}host.appendChild(e);setTimeout(()=>e.remove(),2100)}
function confirmX(title,msg,ok,okText){if(!R)return;const d=document.createElement('div');d.className='xst-dlg';
 d.innerHTML=`<div class="glass" style="background:var(--bg)"><b>${E(title)}</b><p>${E(msg)}</p><div class="btns"><button class="pill ghost no">取消</button><button class="pill main yes">${E(okText||'确认')}</button></div></div>`;
 R.root.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));const x=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),250)};
 d.querySelector('.no').onclick=x;d.onclick=e=>{if(e.target===d)x()};d.querySelector('.yes').onclick=()=>{x();ok()}}

/* 小部件 */
const tg=(on,attr)=>`<button class="tg ${on?'on':''}" ${attr}></button>`;
const sg=(opts,val,attr,full)=>`<span class="sg${full?' full':''}">${opts.map(([v,t])=>`<button data-v="${E(v)}" class="${String(v)===String(val)?'on':''}" ${attr}>${E(t)}</button>`).join('')}</span>`;
const row=(label,sub,right,attr='',tag='div')=>`<${tag} class="row" ${attr}><span class="rl">${label}${sub?`<small>${sub}</small>`:''}</span>${right||''}</${tag}>`;
const link=(label,sub,val,go)=>row(label,sub,`${val?`<em>${val}</em>`:''}${IC.chev}`,`data-go="${go}"`,'button');
const gh=(t,en)=>`<div class="gh"><span>${t}</span>${en?`<span class="mono">${en}</span>`:''}</div>`;
function avatar(size){const a=appData.account||{},src=a.avatar||a.avatarUrl||'',ini=E((a.name||'我').trim()[0]||'我');
 return `<span class="av" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.36)}px">${src?`<img src="${E(src)}" alt="" onerror="this.replaceWith(document.createTextNode('${ini}'))">`:ini}</span>`}
/* 段控件点选：在 bd 内绑定 data-x 的分段，回调 (key,value) */
function bindSeg(bd,attr,fn){bd.querySelectorAll(`[${attr}]`).forEach(b=>b.onclick=()=>{const sp=b.parentElement;sp.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.getAttribute(attr),b.dataset.v)})}
function bindTg(bd,attr,fn){bd.querySelectorAll(`[${attr}]`).forEach(b=>b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);fn(b.getAttribute(attr),on)})}
function bindGo(bd,map){bd.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go,[k,arg]=g.split(':');if(map[k])map[k](arg)})}
function pickFile(accept){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept;i.style.display='none';
 i.onchange=()=>{res(i.files[0]||null);i.remove()};(R?R.root:document.body).appendChild(i);i.click()})}
function shrinkImage(file,max=1400){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onload=()=>{
  const k=Math.min(1,max/Math.max(im.width,im.height));if(k>=1&&file.size<600e3)return res(fr.result);
  const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.86))};
  im.onerror=rej;im.src=fr.result};fr.readAsDataURL(file)})}
function download(name,obj){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
/* 原有文件输入框的处理是异步的，这里只负责在它处理完后刷新新界面 */
function viaInput(id){const i=document.getElementById(id);if(!i)return false;const f=()=>{i.removeEventListener('change',f);setTimeout(rr,450);setTimeout(rr,1300)};i.addEventListener('change',f);i.click();return true}

/* ================= API ================= */
const API={
 chat:{n:'对话',en:'CHAT',d:()=>appData.chatApi,val:c=>c.model||'未选模型'},
 voice:{n:'语音',en:'VOICE',d:()=>appData.voiceApi,val:v=>({openai:'OpenAI TTS',elevenlabs:'ElevenLabs',fishaudio:'Fish Audio'}[v.provider]||v.provider||'—')+(v.voice?' · '+v.voice:'')},
 image:{n:'生图',en:'IMAGE',d:()=>appData.imageApi,val:i=>i.size||'—'},
 memory:{n:'记忆',en:'MEMORY',d:()=>appData.memoryApi,val:m=>m.model||'—'}};
const testing={};
const HOME_API=['chat','voice','image'];
function apiState(k){const d=API[k].d()||{},st=D().system.apiStat[k];
 if(testing[k])return {dot:'run',t:'测试中'};
 if(k==='memory'&&!d.enabled)return {dot:'off',t:'已关闭'};
 if(!d.apiKey)return {dot:'off',t:'未填写密钥'};
 if(!st)return {dot:'off',t:'未测试'};
 if(st.ok===true)return {dot:'',t:'已连通'};
 if(st.ok===null)return {dot:'off',t:st.msg||'已填写'};
 return {dot:'off',t:'未连通'+(st.msg?' · '+st.msg:'')}}
const stale=k=>{delete D().system.apiStat[k]};
const trim=s=>String(s||'').trim().replace(/\/+$/,'');
const apiRoot=u=>trim(u).replace(/\/(chat\/completions|audio\/speech|images\/generations|embeddings|models)$/,'');
async function testApi(k){const d=API[k].d()||{};testing[k]=1;rr();let res;
 const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),15000);const H={'Authorization':'Bearer '+d.apiKey};
 const chk=async r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r};
 try{
  if(k==='memory'&&!d.enabled)throw new Error('已关闭');
  if(!d.apiKey)throw new Error('未填写密钥');
  if(!trim(d.baseUrl))throw new Error('未填写地址');
  if(k==='chat'){await chk(await fetch(apiRoot(d.baseUrl)+'/chat/completions',{method:'POST',signal:ctl.signal,headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({model:d.model,messages:[{role:'user',content:'ping'}],max_tokens:1})}));res={ok:true}}
  else if(k==='memory'){const u=/\/embeddings$/.test(trim(d.baseUrl))?trim(d.baseUrl):apiRoot(d.baseUrl)+'/embeddings';await chk(await fetch(u,{method:'POST',signal:ctl.signal,headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({model:d.model,input:'ping'})}));res={ok:true}}
  else if(k==='voice'&&d.provider!=='openai'){res={ok:null,msg:'已填写 · 该服务商不做在线测试'}}
  else{await chk(await fetch(apiRoot(d.baseUrl)+'/models',{signal:ctl.signal,headers:H}));res={ok:true}}
 }catch(e){res={ok:false,msg:e&&e.name==='AbortError'?'超时':String(e&&e.message||e).slice(0,40)}}
 clearTimeout(tm);delete testing[k];res.t=Date.now();D().system.apiStat[k]=res;save();rr();return res}
async function testAll(){const ks=HOME_API;await Promise.all(ks.map(testApi));const n=ks.filter(k=>(D().system.apiStat[k]||{}).ok===true).length;toast(`${n} / ${ks.length} 已连通`)}

/* ================= 设置 · 首页 ================= */
function sHome(bd){const a=appData.account||{},act=activated(),cs=chars(),sys=D().system;
 const ok=HOME_API.filter(k=>apiState(k).t==='已连通').length;
 let kb='—';try{kb=G('calcTotalMemoryKB')()+' KB'}catch(e){}
 bd.innerHTML=`<button class="blk acct" data-go="account">${avatar(52)}<span class="rl"><b>${E(a.name||'未命名')}</b><small><i class="dt ${act?'':'off'}"></i>${act?'已激活':'未激活'}${a.qq?' · QQ '+E(a.qq):''}</small></span>${IC.chev}</button>
 ${gh('API','MODELS')}
 <div class="blk api"><div class="sum"><span><small>已连通</small><div class="big">${ok}<span>/ ${HOME_API.length}</span></div></span><span class="mono">CONNECTED</span></div>
  ${HOME_API.map(k=>{const s=apiState(k),d=API[k].d()||{};return row(`${API[k].n}`,`${E(API[k].val(d))}`,`<em>${E(s.t)}</em><i class="dt ${s.dot}"></i>${IC.chev}`,`data-go="api:${k}"`,'button')}).join('')}
  <button class="pill main wide" data-testall ${Object.keys(testing).length?'disabled':''}>一键测试</button></div>
 ${gh('角色','ROLES')}
 <div class="blk grp">${link('角色权限','每个角色能替你做什么',cs.length?cs.length+' 个角色':'还没有角色','perm')}</div>
 ${gh('通用','GENERAL')}
 <div class="blk grp">${link('聊天默认','人设、上下文、回复字数','','chatdef')}${link('通知','横幅、声音、免打扰',D().notify.dnd?'免打扰':'','notify')}${link('隐私','锁屏密码、隐藏金额',appData.lockScreen&&appData.lockScreen.enabled?'锁屏已开':'','privacy')}</div>
 ${gh('数据','DATA')}
 <div class="blk grp">${link('导入与导出','','','data')}${link('存储占用','',kb,'storage')}
  ${row('后台保护','静音循环，切到后台时保持运行',tg(sys.backgroundGuard,'data-bg'))}${link('清空与重置','','','reset')}</div>
 ${gh('关于','ABOUT')}
 <div class="blk grp">${row('版本','',`<em>${VER}</em>`)}${row('设备码','',`<em>${E(G('CURRENT_DEVICE_CODE')||a.deviceCode||'—')}</em>`)}
  ${row('激活码','',`<em>${a.activationCode?E(String(a.activationCode).replace(/^(\w+-)\w{4}/,'$1····')):'未激活'}</em>`)}${row('注册时间','',`<em>${E(a.registeredAt||'—')}</em>`)}</div>
 <div class="foot mono">STRATUM CLAUSUM · 数据只保存在本机</div>`;
 bindGo(bd,{account:pAccount,api:pApi,perm:pPerm,chatdef:pChatDef,notify:pNotify,privacy:pPrivacy,data:pData,storage:pStorage,reset:pReset});
 bd.querySelector('[data-testall]').onclick=testAll;
 bindTg(bd,'data-bg',(k,on)=>{const f=G('setBackgroundGuard');if(typeof f==='function')call(f,on);else{sys.backgroundGuard=on;save()}})}

/* ---- 账户 ---- */
function pAccount(){push('账户',bd=>{const a=appData.account||{},act=activated();
 bd.innerHTML=`<div class="ahero"><button data-av>${avatar(78)}</button><small>轻点更换头像</small></div>
 ${gh('资料','PROFILE')}<div class="blk grp"><label class="fld"><span>名字</span><input class="nm" value="${E(a.name||'')}" maxlength="24"></label>
  ${row('QQ',a.qq?'登录时识别，不可修改':'',`<em>${E(a.qq||'—')}</em>`)}${row('激活状态','',`<em>${act?'已激活':'未激活'}</em><i class="dt ${act?'':'off'}"></i>`)}</div>
 ${gh('登录密码','PASSWORD')}<div class="blk grp"><label class="fld"><span>原密码</span><input type="password" class="p0"></label><label class="fld"><span>新密码</span><input type="password" class="p1" placeholder="至少 4 位"></label><label class="fld"><span>再输一次</span><input type="password" class="p2"></label>
  <div class="stat ps"></div><div style="padding:4px 0 14px"><button class="pill main wide sv">修改密码</button></div></div>`;
 bd.querySelector('[data-av]').onclick=()=>viaInput('avatarFileInput');
 bd.querySelector('.nm').onchange=e=>{const v=e.target.value.trim();if(!v){e.target.value=a.name||'';return toast('名字不能为空')}a.name=v;save();toast('已保存');rr()};
 bd.querySelector('.sv').onclick=()=>{const o=bd.querySelector('.p0').value,n=bd.querySelector('.p1').value,c=bd.querySelector('.p2').value,st=bd.querySelector('.ps');const h=G('simpleHash');
  const okOld=a.passwordHash&&typeof h==='function'?h(o)===a.passwordHash:o===(a.password||'');
  if(!okOld)return st.textContent='原密码不正确';if(n.length<4)return st.textContent='新密码至少 4 位';if(n!==c)return st.textContent='两次输入不一致';
  if(typeof h==='function'){a.passwordHash=h(n);a.password=''}else a.password=n;save();st.textContent='';bd.querySelectorAll('input[type=password]').forEach(i=>i.value='');toast('密码已修改')}},{en:'ACCOUNT'})}

/* ---- API 详情 ---- */
const VOICES={openai:['nova','alloy','shimmer','echo'],elevenlabs:['Rachel','Aria','Domi'],fishaudio:['温柔女声','清冷少年']};
function pApi(k){const A=API[k];push(A.n+' API',bd=>{const d=A.d(),s=apiState(k),st=D().system.apiStat[k];
 const fld=(key,label,o={})=>`<label class="fld"><span>${label}${o.r||''}</span>${o.ta?`<textarea data-f="${key}" placeholder="${E(o.ph||'')}">${E(d[key]||'')}</textarea>`:`<input data-f="${key}" type="${o.t||'text'}" value="${E(d[key]==null?'':d[key])}" placeholder="${E(o.ph||'')}" autocomplete="off" spellcheck="false">`}</label>`;
 const head=`<div class="blk grp">${row('状态',st&&st.t?'上次测试 '+fmtT(st.t):'',`<em>${E(s.t)}</em><i class="dt ${s.dot}"></i>`)}</div>`;
 const testBtn=`<div class="btns"><button class="pill main asv">保存设置</button><button class="pill ghost tst" ${testing[k]?'disabled':''}>测试连接</button></div>`;
 let h='';
 if(k==='chat'){const ms=[...new Set([...(d.availableModels||[]),d.model].filter(Boolean))];
  h=`${head}${gh('接口','ENDPOINT')}<div class="blk grp">${fld('baseUrl','地址',{ph:'https://…/v1'})}${fld('apiKey','密钥',{t:'password',ph:'sk-…'})}<div style="height:6px"></div></div>
  ${gh('模型','MODEL')}<div class="blk grp"><label class="fld"><span>选择模型</span><div class="in2"><select data-msel>${ms.map(m=>`<option ${m===d.model?'selected':''}>${E(m)}</option>`).join('')}</select><button class="pill ghost sm fm">拉取列表</button></div></label>
   ${fld('model','或手动填写模型 ID')}<div class="sl"><span>温度<em class="tv">${(+d.temperature||0).toFixed(1)}</em></span><input type="range" min="0" max="2" step="0.1" value="${+d.temperature||0}" data-temp></div><div class="stat ms"></div></div>${testBtn}${sumBlock()}${vecBlock()}${builtinBlock()}${presetBlock(d.presets)}`}
 else if(k==='voice'){const vs=VOICES[d.provider]||VOICES.openai;
  h=`${head}${gh('服务商','PROVIDER')}${sg([['openai','OpenAI'],['elevenlabs','ElevenLabs'],['fishaudio','Fish Audio']],d.provider,'data-prov',1)}
  ${gh('接口','ENDPOINT')}<div class="blk grp">${fld('baseUrl','地址')}${fld('apiKey','密钥',{t:'password'})}<label class="fld"><span>音色</span><select data-voice>${[...new Set([...vs,d.voice].filter(Boolean))].map(v=>`<option ${v===d.voice?'selected':''}>${E(v)}</option>`).join('')}</select></label>
  <div class="sl"><span>语速<em class="sv2">${(+d.speed||1).toFixed(1)}x</em></span><input type="range" min="0.5" max="2" step="0.1" value="${+d.speed||1}" data-spd></div></div>${testBtn}`}
 else if(k==='image'){
  h=`${head}${gh('接口','ENDPOINT')}<div class="blk grp">${fld('baseUrl','地址')}${fld('apiKey','密钥',{t:'password'})}<div style="height:6px"></div></div>
  ${gh('尺寸','SIZE')}${sg([['1024x1024','方'],['768x1024','竖'],['1024x768','横'],['720x1280','长竖'],['1280x720','长横']],d.size,'data-size',1)}
  ${gh('提示词','PROMPT')}<div class="blk grp">${fld('artistTag','画师串',{ta:1})}${fld('positivePrompt','正向',{ta:1})}${fld('negativePrompt','负向',{ta:1})}<div style="height:6px"></div></div>${testBtn}${presetBlock(d.presets)}`}
 else{
  h=`${head}<div class="blk grp" style="margin-top:14px">${row('启用长期记忆','把聊天整理成记忆，回复时取回相关的几条',tg(d.enabled,'data-men'))}</div>
  ${gh('接口','ENDPOINT')}<div class="blk grp">${fld('baseUrl','地址')}${fld('apiKey','密钥',{t:'password'})}${fld('model','模型')}
   ${row('每次取回','',`<span class="step"><button data-tk="-1">−</button><b>${+d.topK||5} 条</b><button data-tk="1">+</button></span>`)}</div>${testBtn}`}
 bd.innerHTML=h;
 bd.querySelectorAll('[data-f]').forEach(i=>i.onchange=()=>{const f=i.dataset.f;d[f]=i.value.trim();if(f==='baseUrl'||f==='apiKey'||f==='model')stale(k);save();if(f==='model'&&k==='chat')rr()});
 const ab=bd.querySelector('.asv');if(ab)ab.onclick=()=>{bd.querySelectorAll('[data-f]').forEach(i=>{d[i.dataset.f]=i.value.trim()});stale(k);save();toast('已保存设置')};
 const tb=bd.querySelector('.tst');if(tb)tb.onclick=()=>{bd.querySelectorAll('[data-f]').forEach(i=>{d[i.dataset.f]=i.value.trim()});save();testApi(k).then(r=>toast(r.ok===true?'已连通':r.ok===null?r.msg:'未连通 · '+(r.msg||'')))};
 if(k==='chat'){bd.querySelector('[data-msel]').onchange=e=>{d.model=e.target.value;stale(k);save();rr()};
  const tr=bd.querySelector('[data-temp]');tr.oninput=()=>{d.temperature=+tr.value;bd.querySelector('.tv').textContent=(+tr.value).toFixed(1);save()};
  bd.querySelector('.fm').onclick=async()=>{bd.querySelectorAll('[data-f]').forEach(i=>{d[i.dataset.f]=i.value.trim()});const m=bd.querySelector('.ms');m.textContent='正在拉取…';
   try{const r=await fetch(apiRoot(d.baseUrl)+'/models',{headers:d.apiKey?{'Authorization':'Bearer '+d.apiKey}:{}});if(!r.ok)throw new Error('HTTP '+r.status);
    const j=await r.json(),list=(j.data||[]).map(x=>x.id).filter(Boolean);if(!list.length)throw new Error('列表为空');d.availableModels=list;if(!list.includes(d.model))d.model=list[0];save();toast(`拉取到 ${list.length} 个模型`);rr()}
   catch(e){m.textContent='拉取失败 · '+(e.message||e)}}}
 if(k==='voice'){bindSeg(bd,'data-prov',(_,v)=>{d.provider=v;d.voice=(VOICES[v]||[])[0]||'';stale(k);save();rr()});
  bd.querySelector('[data-voice]').onchange=e=>{d.voice=e.target.value;save()};const sp=bd.querySelector('[data-spd]');sp.oninput=()=>{d.speed=+sp.value;bd.querySelector('.sv2').textContent=(+sp.value).toFixed(1)+'x';save()}}
 if(k==='image')bindSeg(bd,'data-size',(_,v)=>{d.size=v;save();rr()});
 if(k==='memory'){bindTg(bd,'data-men',(_,on)=>{d.enabled=on;stale(k);save();rr()});bd.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{d.topK=Math.max(1,Math.min(20,(+d.topK||5)+ +b.dataset.tk));save();rr()})}
 if(k==='chat'){bindBuiltin(bd);bindSum(bd);bindVec(bd)}bindPresets(bd,k,d)},{en:A.en})}
/* 记忆总结 API（appData.sumApi）与向量记忆（appData.vecMem，assets/memory/vecmem.js）：每项留空就用主 API 的 */
const xfld=(attr,key,o,label,ph,pw)=>`<label class="fld"><span>${label}</span><input ${attr}="${key}" type="${pw?'password':'text'}" value="${E(o[key]||'')}" placeholder="${E(ph)}" autocomplete="off" spellcheck="false"></label>`;
function sumBlock(){const s=appData.sumApi=appData.sumApi||{baseUrl:'',apiKey:'',model:''},c=appData.chatApi||{};
 return `<div style="height:22px"></div>${gh('记忆总结','SUMMARY')}<div class="note" style="padding:0 6px 10px">整理记忆、事实和章节时用的接口。留空的项用主 API。</div>
 <div class="blk grp">${xfld('data-sf','baseUrl',s,'接口地址','留空用主 API')}${xfld('data-sf','apiKey',s,'Key','留空用主 API',1)}${xfld('data-sf','model',s,'模型','留空用 '+(c.model||'主 API 的模型'))}<div style="height:6px"></div></div>`}
function bindSum(bd){const s=appData.sumApi;bd.querySelectorAll('[data-sf]').forEach(i=>i.onchange=()=>{s[i.dataset.sf]=i.value.trim();save();toast('已保存')})}
function vecInfo(){const VM=window.scVecMem;if(!VM)return {cnt:'—',st:''};const s=VM.state;
 return {cnt:s.count==null?'—':s.count+' 条',st:s.running?`正在建立索引 ${s.done} / ${s.total}`:(s.unsupported||s.msg||'')}}
function vecBlock(){const VM=window.scVecMem;if(!VM)return '';const v=VM.cfgRaw(),c=VM.cfg(),i=vecInfo(),run=VM.state.running;
 if(VM.state.count==null)VM.refreshCount();
 return `<div style="height:22px"></div>${gh('向量记忆','VECTOR')}<div class="note" style="padding:0 6px 10px">按意思找回以前聊过的事，和关键词一起用。地址、Key 留空用主 API；接口不可用时只用关键词。</div>
 <div class="blk grp">${row('启用向量记忆','',tg(v.enabled,'data-ven'))}
  ${xfld('data-vf','baseUrl',v,'接口地址','留空用主 API')}${xfld('data-vf','apiKey',v,'Key','留空用主 API',1)}${xfld('data-vf','model',v,'模型','留空用 '+VM.defModel(c.base))}
  ${row('已索引','',`<em class="vcnt">${E(i.cnt)}</em>`)}<div class="stat vst">${E(i.st)}</div></div>
 <div class="btns"><button class="pill main vrb" ${run?'disabled':''}>重建索引</button><button class="pill ghost vts">测试</button></div>`}
let vecOff=null;
function bindVec(bd){const VM=window.scVecMem;if(!VM)return;const v=VM.cfgRaw();
 bd.querySelectorAll('[data-vf]').forEach(i=>i.onchange=()=>{v[i.dataset.vf]=i.value.trim();VM.state.unsupported='';VM.state.msg='';VM.state.count=null;save();VM.refreshCount();toast('已保存')});
 bindTg(bd,'data-ven',(_,on)=>{v.enabled=on;VM.state.unsupported='';save();if(on)VM.schedule((appData.partitionsData||{}).activeCharId,500)});
 const grab=()=>bd.querySelectorAll('[data-vf]').forEach(i=>{v[i.dataset.vf]=i.value.trim()});
 bd.querySelector('.vrb').onclick=()=>{grab();save();VM.rebuild()};
 bd.querySelector('.vts').onclick=async()=>{grab();save();const st=bd.querySelector('.vst');if(st)st.textContent='测试中…';const r=await VM.test();if(st)st.textContent=r.msg;toast(r.ok?'已连通':r.msg)};
 if(vecOff)vecOff();vecOff=VM.on(()=>{if(!R)return;const i=vecInfo();R.root.querySelectorAll('.vcnt').forEach(e=>e.textContent=i.cnt);
  R.root.querySelectorAll('.vst').forEach(e=>e.textContent=i.st);R.root.querySelectorAll('.vrb').forEach(e=>e.disabled=VM.state.running)})}
/* 内置预设（assets/rooms2/preset-builtin.js）：每份只有查看、启用/停用；启用即写入 appData.builtinPreset，整份正文注入，聊天与线下下一次回复生效；与「保存设置」、自存预设分开 */
const bpOpen={};
function builtinBlock(){const BP=window.scBuiltinPreset;if(!BP)return '';const s=BP.state();
 return `<div style="height:22px"></div>${gh('内置预设','BUILT-IN')}<div class="note" style="padding:0 6px 10px">启用后整份生效，各部分按自身触发条件起作用。线上用于聊天，线下用于线下见面，可以同时启用。</div><div class="blk grp">${BP.LIST.map(p=>`<div class="pre bpre"><span class="rl">${E(p.name)}<small>${E(p.sub)}</small></span>${s[p.k]?'<i class="dt"></i>':''}<button class="pill ghost sm" data-bpv="${p.k}">${bpOpen[p.k]?'收起':'查看'}</button><button class="pill ${s[p.k]?'main':'ghost'} sm" data-bpe="${p.k}">${s[p.k]?'停用':'启用'}</button></div>
  ${bpOpen[p.k]?`<pre class="bptx">${E(BP.full(p.k))}</pre>`:''}`).join('')}</div>`}
function bindBuiltin(bd){const BP=window.scBuiltinPreset;if(!BP)return;
 bd.querySelectorAll('[data-bpe]').forEach(b=>b.onclick=()=>{const k=b.dataset.bpe,on=!BP.state()[k];BP.set(k,on);const n=(BP.LIST.find(x=>x.k===k)||{}).name;toast(on?'已启用「'+n+'」':'已停用「'+n+'」');rr()});
 bd.querySelectorAll('[data-bpv]').forEach(b=>b.onclick=()=>{const k=b.dataset.bpv;bpOpen[k]=!bpOpen[k];rr()})}
function presetBlock(list){list=list||[];return `<div style="height:22px"></div>${gh('预设','PRESETS')}<div class="note" style="padding:0 6px 10px">预设单独保存，把当前这套配置存一份，之后可一键切换；不影响上面的「保存设置」。</div><div class="blk grp">${list.length?list.map((p,i)=>`<div class="pre"><span class="rl">${E(p.name)}</span><button class="pill ghost sm" data-pl="${i}">使用</button><button class="pill ghost sm" data-pd="${i}">删除</button></div>`).join(''):'<div class="empty" style="padding:16px">还没有预设</div>'}
 <label class="fld"><div class="in2"><input class="pn" placeholder="预设名字"><button class="pill ghost sm ps">存为预设</button></div></label></div>`}
function bindPresets(bd,k,d){const ps=bd.querySelector('.ps');if(!ps)return;d.presets=d.presets||[];
 ps.onclick=()=>{const n=bd.querySelector('.pn').value.trim();if(!n)return toast('先填一个名字');
  const snap=k==='chat'?(({presets,availableModels,...r})=>r)(d):{artistTag:d.artistTag,positivePrompt:d.positivePrompt,negativePrompt:d.negativePrompt,size:d.size};d.presets.push({name:n,...snap});save();toast('已保存预设');rr()};
 bd.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const p=d.presets[+b.dataset.pl];if(!p)return;const {name,presets,...r}=p;Object.assign(d,r);stale(k);save();toast('已使用「'+name+'」');rr()});
 bd.querySelectorAll('[data-pd]').forEach(b=>b.onclick=()=>{d.presets.splice(+b.dataset.pd,1);save();rr()})}

/* ---- 角色权限 ---- */
const LV=[['0','关'],['1','偶尔'],['2','常常']];
const PERM_GROUPS=[
 {t:'消息',en:'MESSAGES',items:[['msgActive','主动发消息',1],['msgVoice','发语音和表情包',2],['msgRecall','撤回消息',1],['msgPat','拍一拍',1],['msgCall','视频电话',1],['msgMoments','发朋友圈与评论',1]]},
 {t:'银行',en:'BANK',items:[['bankTransfer','转账给你',1],['bankFreeze','冻结你的卡',1,'freeze'],['bankFund','替你买基金',1,'fund'],['bankAllow','发零花钱',1],['bankRemind','催还款',1,'remind'],['bankForgive','免除借款',1,'forgive']]},
 {t:'头像',en:'AVATAR',avatar:1},
 {t:'查手机',en:'PEEK',items:[['peekView','查看聊天、相册、备忘录',1],['peekNotify','查看后通知你',2]]},
 {t:'外卖与商城',en:'SHOP',items:[['shopFood','点外卖',1],['shopGift','买礼物',1],['shopOrders','看订单',1]]},
 {t:'地图',en:'MAP',items:[['mapView','看你的位置',1],['mapShare','共享位置',1]]},
 {t:'线下',en:'OFFLINE',items:[['offlineMeet','主动约线下',1]]},
 {t:'论坛与世界书',en:'FORUM · CODEX',items:[['forumPost','发帖',1],['forumReply','回帖',1],['wbDiary','写日记',1],['wbAnniv','记纪念日',1]]},
 {t:'美化',en:'STYLE',items:[['beautyWall','替你换壁纸',0]]}];
const AV_ITEMS=[['changeUser','可以换你的头像',false],['changeSelf','可以换自己的头像',false],['notice','能发现头像变化',true]];
function bankPerm(cid){const b=appData.bank;return b&&b.set&&b.set.perm?b.set.perm[cid]:null}
function getLv(cid,key,def,bk){const r=(D().rolePerms[cid]||{})[key];if(typeof r==='number')return r;
 if(bk){const p=bankPerm(cid);if(p&&typeof p[bk]==='boolean')return p[bk]?def||1:0}return def}
function setLv(cid,key,v,bk){const rp=D().rolePerms;rp[cid]=rp[cid]||{};rp[cid][key]=v;
 if(bk&&appData.bank&&appData.bank.set){const b=appData.bank.set;b.perm=b.perm||{};b.perm[cid]=Object.assign({},b.perm[cid]||{},{[bk]:v>0})}
 save();try{window.dispatchEvent(new CustomEvent('sc-role-perms',{detail:{charId:cid,path:key}}))}catch(e){}}
function getAv(cid){if(window.scRolePerms)try{return window.scRolePerms.get(cid,'avatar')}catch(e){}
 const o={};AV_ITEMS.forEach(([k,,d])=>o[k]=d);return Object.assign(o,(D().rolePerms[cid]||{}).avatar||{})}
function setAv(cid,k,on){if(window.scRolePerms)try{window.scRolePerms.set(cid,'avatar.'+k,on);return}catch(e){}
 const rp=D().rolePerms;rp[cid]=rp[cid]||{};rp[cid].avatar=Object.assign({},rp[cid].avatar||{},{[k]:!!on});save()}
let permChar='';
function pPerm(){push('角色权限',bd=>{const cs=chars();
 if(!cs.length){bd.innerHTML=`<div class="blk empty" style="margin-top:8px">还没有角色<small>在档案里创建角色后，可以在这里设置 TA 能替你做什么</small></div>`;return}
 if(!cs.find(c=>c.id===permChar))permChar=((appData.partitionsData||{}).activeCharId&&cs.find(c=>c.id===appData.partitionsData.activeCharId)||cs[0]).id;
 const cid=permChar,av=getAv(cid),cn=short((cs.find(c=>c.id===cid)||{}).name);
 const log=D().roleActivity.filter(x=>x.charId===cid).sort((a,b)=>b.t-a.t).slice(0,30);
 bd.innerHTML=`<div class="chips">${cs.map(c=>{const img=c.avatar||c.avatarUrl||'';return `<button data-c="${E(c.id)}" class="${c.id===cid?'on':''}"><i>${img?`<img src="${E(img)}" alt="">`:E(short(c.name)[0]||'?')}</i>${E(short(c.name))}</button>`}).join('')}</div>
 <div class="note" style="padding:12px 6px 0">关：不会做。偶尔：少数时候会做。常常：经常会做。</div>
 ${PERM_GROUPS.map(g=>`${gh(g.t,g.en)}<div class="blk grp">${g.avatar?AV_ITEMS.map(([k,l])=>row(l,'',sg([['0','关'],['1','开']],av[k]?1:0,`data-av="${k}"`))).join('')
   :g.items.map(([k,l,d,bk])=>row(l,bk?'与银行设置同步':'',sg(LV,getLv(cid,k,d,bk),`data-lv="${k}"`))).join('')}</div>`).join('')}
 ${gh('角色动态记录','ACTIVITY')}<div class="blk log">${log.length?log.map(x=>row(E(x.text),fmtT(x.t),'','')).join(''):`<div class="empty">还没有动态<small>${E(cn)} 用到这些权限时，会记在这里</small></div>`}</div>`;
 bd.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{permChar=b.dataset.c;rr()});
 const BK={};PERM_GROUPS.forEach(g=>(g.items||[]).forEach(([k,,,bk])=>{if(bk)BK[k]=bk}));
 bindSeg(bd,'data-lv',(k,v)=>setLv(cid,k,+v,BK[k]));bindSeg(bd,'data-av',(k,v)=>setAv(cid,k,v==='1'))},{en:'PERMISSIONS',cls:'pg-perm'})}
/* 其它应用记录角色动态：scRoleLog(charId,'替你换了壁纸') */
window.scRoleLog=function(charId,text){const a=D().roleActivity;a.push({charId,text:String(text||''),t:Date.now()});if(a.length>300)a.splice(0,a.length-300);save()};

/* ---- 聊天默认 ---- */
function pChatDef(){push('聊天默认',bd=>{const c=D().chatDefaults;
 bd.innerHTML=`${gh('我的人设','PERSONA')}<div class="blk grp"><label class="fld"><textarea class="ps" placeholder="写给角色看的「我」：称呼、性格、习惯…">${E(c.persona)}</textarea></label></div>
 ${gh('对话','CONVERSATION')}<div class="blk grp">${row('上下文条数','每次回复带上最近多少条消息',`<span class="step"><button data-cx="-1">−</button><b>${c.ctx}</b><button data-cx="1">+</button></span>`)}
  ${row('回复字数','',sg([['0','简短'],['1','适中'],['2','详细']],c.replyLen,'data-rl'))}
  ${row('时间感知','让角色知道现在几点、隔了多久没聊',tg(c.timeAware,'data-t="timeAware"'))}${row('自动总结','消息多了自动整理成记忆',tg(c.autoSum,'data-t="autoSum"'))}</div>
 <div class="note">作为新对话的默认值；每个对话也可以在聊天设置里单独调整。</div>`;
 bd.querySelector('.ps').onchange=e=>{c.persona=e.target.value;save();toast('已保存')};
 bd.querySelectorAll('[data-cx]').forEach(b=>b.onclick=()=>{c.ctx=Math.max(10,Math.min(200,c.ctx+ +b.dataset.cx*10));save();rr()});
 bindSeg(bd,'data-rl',(_,v)=>{c.replyLen=+v;save()});bindTg(bd,'data-t',(k,on)=>{c[k]=on;save()})},{en:'CHAT DEFAULTS'})}

/* ---- 通知 ---- */
function pNotify(){push('通知',bd=>{const n=D().notify;
 bd.innerHTML=`<div class="blk grp" style="margin-top:8px">${row('横幅','新消息在屏幕顶部弹出',tg(n.banner,'data-t="banner"'))}${row('声音','',tg(n.sound,'data-t="sound"'))}</div>
 ${gh('免打扰','DO NOT DISTURB')}<div class="blk grp">${row('定时免打扰','这段时间内不弹横幅、不响',tg(n.dnd,'data-t="dnd"'))}
  ${n.dnd?`<div class="row"><span class="rl">从</span><input type="time" class="inp" style="width:110px" data-tm="dndFrom" value="${E(n.dndFrom)}"></div><div class="row"><span class="rl">到</span><input type="time" class="inp" style="width:110px" data-tm="dndTo" value="${E(n.dndTo)}"></div>`:''}</div>`;
 bindTg(bd,'data-t',(k,on)=>{n[k]=on;save();if(k==='dnd')rr()});bd.querySelectorAll('[data-tm]').forEach(i=>i.onchange=()=>{n[i.dataset.tm]=i.value;save()})},{en:'NOTIFICATIONS'})}
/* 其它应用可读：scNotifyAllowed() → 当前是否允许横幅（考虑免打扰时段） */
window.scNotifyAllowed=function(){const n=D().notify;if(!n.banner)return false;if(!n.dnd)return true;const m=t=>{const[a,b]=String(t).split(':');return +a*60+ +b};
 const d=new Date(),x=d.getHours()*60+d.getMinutes(),f=m(n.dndFrom),t=m(n.dndTo);return f<=t?!(x>=f&&x<t):!(x>=f||x<t)};

/* ---- 隐私 ---- */
function pPrivacy(){push('隐私',bd=>{const L=appData.lockScreen=appData.lockScreen||{enabled:false,passcode:'1234'},p=D().privacy;
 bd.innerHTML=`${gh('锁屏密码','LOCK')}<div class="blk grp">${row('打开小手机时要输入密码','',tg(L.enabled,'data-lk'))}
  <label class="fld"><span>新的 4 位密码</span><div class="in2"><input class="pin" type="password" inputmode="numeric" maxlength="4" placeholder="····"><button class="pill main sm sp">保存</button></div></label>
  <button class="row" data-now><span class="rl">现在锁屏看看</span>${IC.chev}</button></div>
 ${gh('金额','AMOUNT')}<div class="blk grp">${row('隐藏金额','银行和钱包里的余额显示为 ****',tg(p.hideAmount,'data-hm'))}</div>`;
 bindTg(bd,'data-lk',(_,on)=>{L.enabled=on;save();toast(on?'锁屏密码已开启':'锁屏密码已关闭')});
 bd.querySelector('.sp').onclick=()=>{const v=bd.querySelector('.pin').value.trim();if(!/^\d{4}$/.test(v))return toast('请输入 4 位数字');L.passcode=v;save();bd.querySelector('.pin').value='';toast('锁屏密码已更新')};
 bd.querySelector('[data-now]').onclick=()=>{close();setTimeout(()=>call(G('showLockScreen')),200)};
 bindTg(bd,'data-hm',(_,on)=>{p.hideAmount=on;if(appData.bank&&appData.bank.cards)appData.bank.hide=on;save()})},{en:'PRIVACY'})}

/* ---- 数据 ---- */
const PARTS=[['chatHistory','聊天记录'],['theme','美化'],['worldbookEntries','世界书'],['archiveProfiles','角色档案'],['apis','API 与预设'],['account','账户']];
let partSel=null;
function pData(){push('导入与导出',bd=>{if(!partSel)partSel=new Set(PARTS.map(p=>p[0]));
 bd.innerHTML=`${gh('导出','EXPORT')}<div class="blk grp">${PARTS.map(([k,l])=>`<button class="ck ${partSel.has(k)?'on':''}" data-pk="${k}"><span>${l}</span><i>${IC.ck}</i></button>`).join('')}<div style="padding:8px 0 14px"><button class="pill main wide ex">导出所选</button></div></div>
 ${gh('导入','IMPORT')}<div class="blk grp"><div class="note" style="padding:12px 0 4px">只覆盖备份文件里包含的部分，其余保持不变。</div><div style="padding:8px 0 14px"><button class="pill ghost wide im">选择备份文件</button></div><div class="stat" id="importStatusBanner"></div></div>`;
 bd.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const k=b.dataset.pk;partSel.has(k)?partSel.delete(k):partSel.add(k);b.classList.toggle('on',partSel.has(k))});
 bd.querySelector('.ex').onclick=()=>{const sel=[...partSel];if(!sel.length)return toast('至少选一项');const pd=appData.partitionsData||{},p={version:2,partitions:{}};
  if(sel.includes('chatHistory'))p.partitions.chatHistory=pd.chatHistory;
  if(sel.includes('worldbookEntries')){p.partitions.worldbookEntries=pd.worldbookEntries;p.partitions.worldbooks=pd.worldbooks||[]}
  if(sel.includes('archiveProfiles'))p.partitions.archiveProfiles=pd.archiveProfiles;
  if(sel.includes('theme')){p.partitions.theme=appData.theme;p.partitions.beauty2=appData.beauty2}
  if(sel.includes('apis'))p.partitions.apis={chatApi:appData.chatApi,voiceApi:appData.voiceApi,imageApi:appData.imageApi,memoryApi:appData.memoryApi,sumApi:appData.sumApi,vecMem:appData.vecMem};
  if(sel.includes('account'))p.partitions.account=appData.account;
  download(`mini-phone-backup-${sel.length}parts.json`,p);toast('已导出')};
 bd.querySelector('.im').onclick=()=>{const inp=document.getElementById('backupFileInput');if(!inp)return;
  /* 原处理器负责导入；这里额外带上新版美化数据 */
  const cap=e=>{inp.removeEventListener('change',cap,true);const f=inp.files&&inp.files[0];if(f){const r=new FileReader();r.onload=()=>{try{const b=(JSON.parse(r.result).partitions||{}).beauty2;if(b){appData.beauty2=b;D();save();applyAll()}}catch(e){}};r.readAsText(f)}};
  inp.addEventListener('change',cap,true);viaInput('backupFileInput')}},{en:'IMPORT · EXPORT'})}
function pStorage(){push('存储占用',bd=>{let ms=[],tot='—';try{ms=G('computePerAppMemory')();tot=G('calcTotalMemoryKB')()}catch(e){}
 let ls=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls+=(k.length+(localStorage.getItem(k)||'').length)*2}}catch(e){}
 const mx=Math.max(...ms.map(m=>m.kb),1);
 bd.innerHTML=`<div class="blk bars" style="margin-top:8px"><div class="tot"><span>小手机数据</span><em>${tot} KB</em></div><div class="bar"><i style="width:${Math.min(100,ls/1024/5120*100).toFixed(1)}%"></i></div>
  <div class="note" style="padding:8px 0 4px">本机存储已用约 ${(ls/1024/1024).toFixed(2)} MB，浏览器通常允许 5 MB 左右。</div></div>
 ${gh('各部分','BREAKDOWN')}<div class="blk bars">${ms.map(m=>`<div class="it"><span>${E(m.name)}<em>${m.kb.toFixed(1)} KB</em></span><div class="bar"><i style="width:${(m.kb/mx*100).toFixed(1)}%;opacity:.75"></i></div></div>`).join('')}</div>`},{en:'STORAGE'})}
function pReset(){push('清空与重置',bd=>{
 bd.innerHTML=`<div class="note" style="padding:6px 6px 12px">这些操作不能撤销，建议先导出备份。</div>
 <div class="blk grp">${[['chat','清空聊天记录','所有对话的消息'],['bank','清空银行数据','卡片、余额与明细'],['theme','重置美化','壁纸、图标、主题、字体'],['api','重置 API 设置','地址、密钥与预设']].map(([k,l,s])=>row(l,s,IC.chev,`data-rs="${k}"`,'button')).join('')}</div>
 ${gh('全部','ALL')}<div class="blk grp">${row('抹掉小手机里的全部数据','账户、角色、聊天、设置，全部恢复成刚安装的样子',IC.chev,'data-rs="all"','button')}</div>`;
 const DP=G('DEFAULT_PERSISTENT')||{},cl=o=>JSON.parse(JSON.stringify(o||{}));
 const act={chat:['清空聊天记录','所有对话的消息都会删除。',()=>{appData.partitionsData.chatHistory=[]}],
  bank:['清空银行数据','卡片、余额和所有明细都会删除。',()=>{delete appData.bank}],
  theme:['重置美化','壁纸、图标、主题与字体恢复默认。',()=>{appData.theme=cl(DP.theme);delete appData.beauty2;D()}],
  api:['重置 API 设置','四个接口的地址、密钥与预设都会清空。',()=>{['chatApi','voiceApi','imageApi','memoryApi'].forEach(k=>appData[k]=cl(DP[k]));appData.sumApi={baseUrl:'',apiKey:'',model:''};appData.vecMem={enabled:false,baseUrl:'',apiKey:'',model:''};D().system.apiStat={}}],
  all:['抹掉全部数据','小手机会回到刚安装的样子，并重新载入。',()=>{try{localStorage.removeItem(G('STORAGE_KEY')||'mini_phone_companion_v2')}catch(e){}location.reload()}]};
 bd.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const [t,m,fn]=act[b.dataset.rs];confirmX(t,m,()=>{fn();if(b.dataset.rs!=='all'){save();applyAll();toast('已完成');rr()}},b.dataset.rs==='all'?'抹掉':'清空')})},{en:'RESET'})}

window.scOpenSettings2=function(route){mount('settings','设置','SETTINGS',sHome);
 const m={account:pAccount,perm:pPerm,chatdef:pChatDef,notify:pNotify,privacy:pPrivacy,data:pData,storage:pStorage,reset:pReset};
 if(route&&route!=='home'){const[k,a]=String(route).split(':');if(k==='api'&&API[a])pApi(a==='memory'?'chat':a);else if(m[k])m[k]()}};

/* ================= 美化 ================= */
const WT=[['lock','锁屏','LOCK'],['p1','桌面 1','HOME 1'],['p2','桌面 2','HOME 2'],['p3','桌面 3','HOME 3']];
let wTarget='p1';
const night=()=>!!(appData.theme&&appData.theme.nightMode);
function wallOf(k){const b=D().beauty2,w=b.walls[k],t=appData.theme||{};
 if(k==='lock')return {url:t.lockWallUrl||'',blur:w.blur,scale:w.scale,vig:w.vig};
 if(k==='p1')return {url:t.homeWallUrl||'',blur:+t.wallBlur||0,scale:+t.wallScale||100,vig:w.vig};
 return w}
function setWall(k,patch){const b=D().beauty2,w=b.walls[k],t=appData.theme;
 if('url' in patch){if(k==='lock')t.lockWallUrl=patch.url;else if(k==='p1')t.homeWallUrl=patch.url;else w.url=patch.url}
 if('blur' in patch){if(k==='p1')t.wallBlur=patch.blur;else w.blur=patch.blur}
 if('scale' in patch){if(k==='p1')t.wallScale=patch.scale;else w.scale=patch.scale}
 if('vig' in patch)w.vig=patch.vig;save();applyWalls();if(k==='p1')call(G('drawWallpaper'))}
/* 预览：把桌面该页里的画布、图片、线稿与文字按位置缩绘到小画布（不克隆 DOM；只在打开美化时画一次） */
const SKIP_TAGS={SCRIPT:1,STYLE:1,BUTTON:0};
function svgImg(el){return new Promise(res=>{try{const c=el.cloneNode(true),os=[el,...el.querySelectorAll('*')],cs=[c,...c.querySelectorAll('*')];
  os.slice(0,400).forEach((o,i)=>{const st=getComputedStyle(o),n=cs[i];['fill','stroke','stroke-width','opacity','stroke-dasharray','stroke-dashoffset'].forEach(k=>{const v=st.getPropertyValue(k);if(v)n.style.setProperty(k,v)});n.style.color=st.color});
  const r=el.getBoundingClientRect();c.setAttribute('width',r.width);c.setAttribute('height',r.height);if(!c.getAttribute('xmlns'))c.setAttribute('xmlns','http://www.w3.org/2000/svg');
  const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c))}catch(e){res(null)}})}
async function snapPane(i,cv,hasWall){const BX=localStorage.getItem('scDeskV2')==='off'?document.querySelector(`.xbs-pg[data-pg="${i-1}"]`):null,D0=BX?null:document.getElementById('scDesk'),p=BX||(D0&&D0.querySelector(`.dk-pane.p${i}`)),g=cv.getContext('2d'),vr=VP().getBoundingClientRect();
 const W=cv.width,H=cv.height,s=W/vr.width,n=night();g.clearRect(0,0,W,H);
 if(!hasWall){g.fillStyle=n?'#0b0b0c':'#eceee9';g.fillRect(0,0,W,H);g.fillStyle=n?'#ffffff17':'#2f623324';for(let y=7;y<vr.height;y+=14)for(let x=7;x<vr.width;x+=14){g.beginPath();g.arc(x*s,y*s,.8*s,0,6.283);g.fill()}}
 if(!p){const hi=document.getElementById('homeWallImg'),wc=document.getElementById('wallpaperCanvas');if(i===1)try{g.drawImage(hi&&hi.style.display!=='none'&&hi.complete&&hi.naturalWidth?hi:wc,0,0,W,H)}catch(e){}return}
 const pr=p.getBoundingClientRect(),roots=[[p,pr]];if(i===1&&D0){const t=D0.querySelector(':scope>.dk-title');if(t)roots.push([t,D0.getBoundingClientRect()])}
 const jobs=[];let count=0;
 for(const [root,rr0] of roots){const walk=[root];while(walk.length&&count<500){const el=walk.shift();if(el.classList&&el.classList.contains('xst-pw'))continue;count++;
  const st=getComputedStyle(el);if(st.display==='none'||+st.opacity===0)continue;const r=el.getBoundingClientRect();
  const X=(r.left-rr0.left)*s,Y=(r.top-rr0.top)*s,RW=r.width*s,RH=r.height*s;
  if(el.tagName==='CANVAS'){if(el.width&&el.height&&r.width)jobs.push(()=>{try{g.drawImage(el,X,Y,RW,RH)}catch(e){}});continue}
  if(el.tagName==='IMG'){if(el.complete&&el.naturalWidth&&r.width)jobs.push(()=>{try{g.globalAlpha=Math.min(1,+st.opacity||1);g.drawImage(el,X,Y,RW,RH);g.globalAlpha=1}catch(e){}});continue}
  if(el.tagName==='svg'||el.tagName==='SVG'){if(r.width>4&&r.width<vr.width*1.6){const pm=svgImg(el);jobs.push(async()=>{const im=await pm;if(im)try{g.drawImage(im,X,Y,RW,RH)}catch(e){}})}continue}
  const tx=[...el.childNodes].filter(x=>x.nodeType===3&&x.textContent.trim()).map(x=>x.textContent.trim()).join(' ');
  if(tx&&r.width){const fs=parseFloat(st.fontSize)||12;const vert=/vertical/.test(st.writingMode||'');jobs.push(()=>{g.save();g.font=`${st.fontStyle} ${st.fontWeight} ${fs*s}px ${st.fontFamily}`;g.fillStyle=st.color;g.textBaseline='middle';
    if(vert){g.translate(X+RW/2,Y+RH);g.rotate(-Math.PI/2);g.fillText(tx,0,0)}else{const ta=st.textAlign;g.textAlign=ta==='right'||ta==='end'?'right':ta==='center'?'center':'left';g.fillText(tx,ta==='right'||ta==='end'?X+RW:ta==='center'?X+RW/2:X,Y+Math.min(RH,fs*1.4)/2)}g.restore()})}
  walk.push(...el.children)}}
 for(const j of jobs)await j()}
function phone(k,w){const vp=VP().getBoundingClientRect(),h=Math.round(w*(vp.height/vp.width||2.16)),wl=k==='chat'?null:wallOf(k),n=night();
 const base=n?'#0b0b0c':'#eceee9',img=wl&&wl.url?`<img src="${E(wl.url)}" alt="" style="filter:blur(${(wl.blur||0)*w/390}px);transform:scale(${(wl.scale||100)/100})">`:'';
 const vg=wl?`<i class="vg" style="box-shadow:inset 0 0 ${Math.round(w*.3)}px ${Math.round(w*.04)}px rgba(0,0,0,${(wl.vig||0)/100})"></i>`:'';
 if(k==='chat'){const b=D().beauty2,bub={ink:[n?'#ececec':'#1f2120',n?'#1d1e1e':'#ffffff'],moss:['#1c1c1e',n?'#1d1e1e':'#ffffff'],pale:['#dcdcd8','#f3f3f1'],line:['transparent','transparent']}[b.bubble]||[];
  const ln=b.bubble==='line'?`box-shadow:inset 0 0 0 1px ${n?'#ececec':'#1f2120'}`:'',bgc=b.chatBg==='paper'?(n?'#121212':'#f7f4ec'):b.chatBg==='grey'?(n?'#161616':'#e9e9e6'):(n?'#000':'#fbfaf7');
  const ws=[[.55,0],[.42,1],[.66,0],[.3,1],[.5,0]];
  return `<div class="ph" style="height:${h}px;background:${bgc};color:${n?'#ececec':'#1f2120'}"><div class="chat"><i class="hd"></i>${ws.map(([x,me])=>`<i class="${me?'me':''}" style="width:${x*100}%;background:${me?bub[0]:bub[1]};${ln}"></i>`).join('')}</div></div>`}
 if(k==='lock'){const d=new Date();return `<div class="ph ${img||n?'':'lt'}" style="height:${h}px;background:${base}">${img}${vg}<div class="tm"><small>${d.getMonth()+1}月${d.getDate()}日</small>${pad(d.getHours())}:${pad(d.getMinutes())}</div></div>`}
 return `<div class="ph" style="height:${h}px;background:${base}">${img}<canvas data-snap="${k.slice(1)}" data-wall="${img?1:''}" width="${w*2}" height="${h*2}"></canvas>${vg}</div>`}
function bHome(bd){const b=D().beauty2,t=appData.theme,w=wallOf(wTarget),fonts=t.fontPresets||[{name:'系统默认',family:''}];
 const presets=t.desktopPresets||[],cur=(t.activePresetIdx||0)%Math.max(1,presets.length);
 bd.innerHTML=`<div class="pvw">${[...WT.map(x=>[x[0],x[1],x[2]]),['chat','聊天','CHAT']].map(([k,l,en])=>`<button class="pv" data-pv="${k}">${phone(k,122)}<span>${l}<i class="mono">${en}</i></span></button>`).join('')}</div>
 ${gh('主题','THEME')}${sg([['day','白天'],['night','黑夜'],['auto','跟随时间']],b.themeMode==='auto'?'auto':(night()?'night':'day'),'data-th',1)}
  ${b.themeMode==='auto'?'<div class="note" style="padding:10px 6px 0">早上 7 点到晚上 7 点是白天，其余时间是黑夜。</div>':''}
 ${gh('壁纸','WALLPAPER').replace('class="gh"','class="gh" id="xstWall"')}${sg(WT.map(x=>[x[0],x[1]]),wTarget,'data-wt',1)}<div class="blk" style="margin-top:10px">
  <div class="wp">${phone(wTarget,92)}<div class="ctl"><b>${WT.find(x=>x[0]===wTarget)[1]}</b><small>${w.url?'已使用你的图片':wTarget==='lock'?'默认锁屏':'默认桌面画面'}</small>
   <span style="display:flex;gap:8px"><button class="pill main sm wpick">更换</button>${w.url?'<button class="pill ghost sm wclr">恢复默认</button>':''}</span></div></div>
  <div class="grp" style="padding-bottom:10px"><div class="sl"><span>模糊<em class="v1">${w.blur} px</em></span><input type="range" min="0" max="24" step="1" value="${w.blur}" data-ws="blur"></div>
   <div class="sl"><span>缩放<em class="v2">${w.scale}%</em></span><input type="range" min="100" max="160" step="2" value="${w.scale}" data-ws="scale"></div>
   <div class="sl"><span>暗角<em class="v3">${w.vig}%</em></span><input type="range" min="0" max="80" step="2" value="${w.vig}" data-ws="vig"></div></div></div>
 ${gh('字体','FONT')}<div class="blk grp">${fonts.map(f=>`<button class="pre" data-font="${E(f.name)}"><span class="rl" style="${f.family?`font-family:'${E(f.family)}'`:''}">${E(f.name==='system'?'系统默认':f.name)}</span>${(t.activeFont===f.name||(t.activeFont==='system'&&!f.family))?'<i class="dt"></i>':''}</button>`).join('')}
  <button class="row" data-gofont><span class="rl">导入字体<small>.ttf / .otf / .woff</small></span>${IC.chev}</button>
  ${row('字号','',sg([['0','小'],['1','标准'],['2','大']],b.fontSize,'data-fs'))}</div>
 ${gh('应用图标','ICONS')}<div class="blk grp">${row('显示名称','',tg(t.showLabels,'data-lbl'))}${row('名称样式','',sg([['plain','简洁'],['mono','等宽']],b.labelStyle,'data-ls'))}${link('替换图标','用自己的图片换掉应用图标',Object.keys(t.customIcons||{}).length?Object.keys(t.customIcons).length+' 个已换':'','icons')}</div>
 ${gh('聊天','CHAT')}<div class="blk grp">${row('气泡样式','',sg([['ink','墨色'],['moss','深灰'],['pale','浅灰'],['line','线描']],b.bubble,'data-bub'))}
  ${row('聊天背景','',sg([['none','干净'],['paper','纸'],['grey','浅灰']],b.chatBg,'data-cbg'))}${row('字号','',sg([['s','小'],['m','标准'],['l','大']],b.chatFs,'data-cfs'))}</div>
 ${gh('桌面组件','WIDGETS')}<div class="blk grp">${row('时间样式','',sg([['ink','墨线'],['thin','细体'],['mono','等宽']],b.clock,'data-clk'))}
  <label class="fld"><span>便签内容<em style="font-style:normal">留空则显示角色在线状态</em></span><input class="nt" maxlength="40" value="${E(b.note)}" placeholder="夜色很轻，我在听"></label></div>
 ${gh('预设','PRESETS')}<div class="blk grp">${presets.map((p,i)=>`<button class="pre" data-pr="${i}"><span class="rl">${E(p.name)}</span>${i===cur?'<i class="dt"></i>':''}</button>`).join('')||'<div class="empty">还没有预设</div>'}
  <div class="btns" style="padding-bottom:14px"><button class="pill main sm psv">保存当前</button><button class="pill ghost sm pim">导入</button><button class="pill ghost sm pex">导出</button></div></div>
 ${gh('更多','MORE')}<div class="blk grp">${row('桌面','',sg([['on','复杂'],['off','基础']],localStorage.getItem('scDeskV2')==='off'?'off':'on','data-dm'))}${row('顶部状态栏','',tg(t.showStatusBar,'data-sb'))}
  ${link('小组件','基础桌面上的小组件',(t.activeWidgets||[]).length?(t.activeWidgets.length+' 个'):'','widgets')}
  <button class="row" data-x="splash"><span class="rl">重播开屏动画</span>${IC.chev}</button><button class="row" data-x="fold"><span class="rl">重看登录折页</span>${IC.chev}</button><button class="row" data-x="reset"><span class="rl">恢复默认美化</span>${IC.chev}</button></div>`;
 bd.querySelectorAll('[data-snap]').forEach(c=>snapPane(+c.dataset.snap,c,!!c.dataset.wall));
 bd.querySelectorAll('[data-pv]').forEach(x=>x.onclick=()=>{const k=x.dataset.pv;if(k==='chat'){const el=[...bd.querySelectorAll('.gh')].find(g=>g.textContent.startsWith('聊天'));el&&bd.scrollTo({top:el.offsetTop-90,behavior:'smooth'});return}
  wTarget=k;rr();const el=bd.querySelector('#xstWall');el&&bd.scrollTo({top:el.offsetTop-80,behavior:'smooth'})});
 bindSeg(bd,'data-th',(_,v)=>{b.themeMode=v==='auto'?'auto':'manual';if(v!=='auto')setNight(v==='night');else autoTheme();save();rr()});
 bindSeg(bd,'data-wt',(_,v)=>{wTarget=v;rr()});
 bd.querySelector('.wpick').onclick=async()=>{const f=await pickFile('image/*');if(!f)return;try{const u=await shrinkImage(f);setWall(wTarget,{url:u});toast('壁纸已更换');rr()}catch(e){toast('图片读取失败')}};
 const wc=bd.querySelector('.wclr');if(wc)wc.onclick=()=>{setWall(wTarget,{url:''});rr()};
 bd.querySelectorAll('[data-ws]').forEach(r=>{r.oninput=()=>{const k=r.dataset.ws,v=+r.value;bd.querySelector(k==='blur'?'.v1':k==='scale'?'.v2':'.v3').textContent=v+(k==='blur'?' px':'%');setWall(wTarget,{[k]:v})};r.onchange=()=>rr()});
 bd.querySelectorAll('[data-font]').forEach(x=>x.onclick=()=>{t.activeFont=x.dataset.font;save();call(G('applyThemeClasses'));rr()});
 bd.querySelector('[data-gofont]').onclick=()=>viaInput('fontFileInput');
 bindSeg(bd,'data-fs',(_,v)=>{b.fontSize=+v;save()});
 bindTg(bd,'data-lbl',(_,on)=>{t.showLabels=on;save();call(G('applyThemeClasses'))});
 bindSeg(bd,'data-ls',(_,v)=>{b.labelStyle=v;save();applyAll()});
 bindSeg(bd,'data-bub',(_,v)=>{b.bubble=v;save();rr()});bindSeg(bd,'data-cbg',(_,v)=>{b.chatBg=v;save();rr()});bindSeg(bd,'data-cfs',(_,v)=>{b.chatFs=v;save();applyAll()});
 bindSeg(bd,'data-clk',(_,v)=>{b.clock=v;save()});
 bd.querySelector('.nt').onchange=e=>{b.note=e.target.value.trim();save();applyNote();toast('已保存')};
 bd.querySelectorAll('[data-pr]').forEach(x=>x.onclick=()=>applyPreset(+x.dataset.pr));
 bd.querySelector('.psv').onclick=()=>{const ps=t.desktopPresets=t.desktopPresets||[];const n='预设 '+(ps.length+1);const {walls,...b2}=b;
  ps.push({id:'p_'+Date.now(),name:n,iconTheme:t.iconTheme,accentMode:t.accentMode,nightMode:t.nightMode,wallBlur:t.wallBlur,wallScale:t.wallScale,b2:JSON.parse(JSON.stringify(b2))});t.activePresetIdx=ps.length-1;save();toast('已保存「'+n+'」');rr()};
 bd.querySelector('.pex').onclick=()=>{download('mini-phone-home-layout.json',{homeTheme:appData.theme,lockScreen:appData.lockScreen,beauty2:appData.beauty2});toast('已导出')};
 bd.querySelector('.pim').onclick=async()=>{const f=await pickFile('.json,application/json');if(!f)return;const tx=await f.text();try{const p=JSON.parse(tx);
  if(p.homeTheme)appData.theme={...appData.theme,...p.homeTheme};if(p.lockScreen)appData.lockScreen={...appData.lockScreen,...p.lockScreen};if(p.beauty2){appData.beauty2=p.beauty2;D()}
  save();applyTheme();applyAll();toast('已导入');rr()}catch(e){toast('文件格式不对')}};
 bindSeg(bd,'data-dm',(_,v)=>{call(window.scSetHomeMode,v==='on');setTimeout(()=>{applyWalls();applyNote();rr()},60)});
 bindTg(bd,'data-sb',(_,on)=>{t.showStatusBar=on;save();call(G('applyThemeClasses'))});
 bindGo(bd,{icons:pIcons,widgets:pWidgets});
 bd.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>{const k=x.dataset.x;
  if(k==='splash'){close();call(G('playSplashAnimation'),true)}else if(k==='fold'){close();call(G('presentClosedFold'),'app')}
  else confirmX('恢复默认美化','壁纸、图标、主题、字体与本页设置都会恢复默认。',()=>{const DP=G('DEFAULT_PERSISTENT');if(DP)appData.theme=JSON.parse(JSON.stringify(DP.theme));delete appData.beauty2;D();save();applyTheme();applyAll();toast('已恢复默认');rr()},'恢复')})}
function setNight(on){appData.theme.nightMode=!!on;save();applyTheme()}
function applyTheme(){call(G('applyThemeClasses'));call(G('drawWallpaper'));call(G('renderHomeGrids'))}
function applyPreset(i){const t=appData.theme,ps=t.desktopPresets||[],p=ps[i];if(!p)return;t.activePresetIdx=i;
 ['iconTheme','accentMode'].forEach(k=>{if(p[k]!==undefined)t[k]=p[k]});t.nightMode=!!p.nightMode;t.wallBlur=p.wallBlur||0;t.wallScale=p.wallScale||100;
 if(p.b2){Object.assign(D().beauty2,JSON.parse(JSON.stringify(p.b2)))}D().beauty2.themeMode='manual';save();applyTheme();applyAll();toast('已切换到「'+p.name+'」');rr()}
function pIcons(){push('替换图标',bd=>{const apps=(G('ALL_APPS')||[]).filter(a=>!a.isPlaceholder),ci=appData.theme.customIcons=appData.theme.customIcons||{};
 bd.innerHTML=`<div class="note" style="padding:4px 6px 12px">轻点图标换成自己的图片；已换的可以再点一次恢复。</div><div class="blk icl">${apps.map(a=>`<button data-ic="${E(a.id)}"><span class="ic">${ci[a.id]?`<img src="${E(ci[a.id])}" alt=""><i class="dt"></i>`:(window.xbsIconSvg?window.xbsIconSvg(a.id):`<canvas width="104" height="104"></canvas>`)}</span>${E(a.name)}</button>`).join('')}</div>`;
 const dm=G('drawDotMatrixIcon');bd.querySelectorAll('[data-ic]').forEach(b=>{const a=apps.find(x=>x.id===b.dataset.ic),c=b.querySelector('canvas');if(c&&typeof dm==='function')try{dm(c,a)}catch(e){}
  b.onclick=()=>{if(ci[a.id])return confirmX('恢复默认图标',`把「${a.name}」换回原来的图标？`,()=>{delete ci[a.id];save();call(G('renderHomeGrids'));rr()},'恢复');
   try{iconUploadTargetId=a.id}catch(e){}viaInput('iconFileInput')}})},{en:'ICONS'})}
function pWidgets(){push('小组件',bd=>{const cat=G('WIDGET_CATALOG')||[],act=appData.theme.activeWidgets=appData.theme.activeWidgets||[];
 bd.innerHTML=`<div class="note" style="padding:4px 6px 12px">显示在基础桌面上。照片在桌面上轻点小组件添加，只存在这台设备上。</div><div class="blk grp">${cat.map(w=>row(E(w.name),E(w.desc),tg(act.includes(w.id),`data-w="${E(w.id)}"`))).join('')}</div>`;
 bindTg(bd,'data-w',(id,on)=>{const i=act.indexOf(id);if(on&&i<0)act.push(id);if(!on&&i>=0)act.splice(i,1);save();call(G('renderHomeWidgets'))})},{en:'WIDGETS'})}
window.scOpenBeauty2=function(){mount('beauty','美化','STYLE',bHome)};

/* ================= 应用到外部（便宜的部分） ================= */
function applyWalls(){const D2=D();
 for(const i of [1,2,3]){const p=document.querySelector(`#scDesk .dk-pane.p${i}`);if(!p)continue;const w=wallOf('p'+i);let l=p.querySelector(':scope>.xst-pw');
  if(!w.url){if(l)l.remove();continue}
  if(!l){l=document.createElement('div');l.className='xst-pw';l.innerHTML='<i></i>';p.prepend(l)}
  const im=l.firstChild,u=`url("${w.url}")`;if(im.style.backgroundImage!==u)im.style.backgroundImage=u;
  im.style.filter=w.blur?`blur(${w.blur}px)`:'';im.style.transform=w.scale!==100?`scale(${w.scale/100})`:'';l.style.setProperty('--vg',(w.vig||0)/100)}
 const vp=VP(),lk=D2.beauty2.walls.lock;vp.classList.add('xst-lk');vp.style.setProperty('--xst-lb',(lk.blur||0)+'px');vp.style.setProperty('--xst-ls',(lk.scale||100)/100);vp.style.setProperty('--xst-lv',(lk.vig||0)/100)}
function applyNote(){const n=document.getElementById('dkNote1');if(!n)return;const b=D().beauty2;
 if(b.note){if(!n.dataset.xstOrig)n.dataset.xstOrig=n.textContent;n.textContent=b.note+' · '}else if(n.dataset.xstOrig){n.textContent=n.dataset.xstOrig;delete n.dataset.xstOrig}}
function applyAll(){const vp=VP(),b=D().beauty2;vp.dataset.xstCfs=b.chatFs;vp.dataset.xstLbl=b.labelStyle;applyWalls();applyNote();autoTheme()}
function autoTheme(){const b=appData.beauty2;if(!b||b.themeMode!=='auto')return;const h=new Date().getHours(),want=h>=19||h<7;if(night()!==want)setNight(want)}
setInterval(autoTheme,60000);
window.scBeauty2Apply=applyAll;
const boot=()=>{try{applyAll()}catch(e){console.warn('[xst]',e)}};
if(document.readyState==='complete')setTimeout(boot,0);else window.addEventListener('load',()=>setTimeout(boot,0));
document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));

/* ================= 接管原入口 ================= */
const legacyS=window.openSettingsApp,legacyB=window.openBeautifyApp;
window.scOpenSettingsLegacy=legacyS;window.scOpenBeautifyLegacy=legacyB;
const hide=()=>{['spotlightOverlay','appSheet'].forEach(id=>{const e=document.getElementById(id);e&&e.classList.remove('open')})};
window.openSettingsApp=function(route){hide();window.scOpenSettings2(route)};
window.openBeautifyApp=function(){hide();window.scOpenBeauty2()};
})();
