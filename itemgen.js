/* 上新生成 · 商城 / 外卖共用（window.scItemGen）
   - chat(): 调用 设置 › 对话 API（appData.chatApi，OpenAI 兼容 /chat/completions），错误转成看得懂的中文
   - json(): 从模型回复里稳健地抠出 JSON（去代码块、中文引号、尾逗号、截断补全）
   - lib(): 按 分类 / 关键词 在应用自带的真实照片里挑一张（免费，不一定完全对得上）
   - draw(): 调 设置 › 生图 API（appData.imageApi，OpenAI 兼容 images/generations）画商品照，压到 ≤400px 存进缓存，同名商品不重复花钱
   - 图片缓存在 partitionsData.itemGen.img（key → dataURL），商品里只存 'gic:key|备用照片'，不在购物车/订单里重复存图
   - 默认配图方式 partitionsData.itemGen.mode[app] = 'lib' | 'ai' */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
function G(){const pd=PD();let g=pd.itemGen;if(!g||typeof g!=='object')g=pd.itemGen={};
  if(!g.img||typeof g.img!=='object')g.img={};if(!Array.isArray(g.order))g.order=[];if(!g.mode||typeof g.mode!=='object')g.mode={};return g}
const chatOK=()=>{const a=appData.chatApi||{};return !!(a.apiKey&&a.baseUrl)};
const imgOK=()=>{const a=appData.imageApi||{};return !!(a.apiKey&&a.baseUrl)};
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const norm=s=>String(s||'').toLowerCase().replace(/[\s·・\-_/|,，。.!！?？:：;；"'“”‘’()（）\[\]【】]+/g,'');

function httpMsg(st,body){const b=String(body||'').replace(/\s+/g,' ').slice(0,80);
  const m=st===401||st===403?'密钥无效或没有权限':st===404?'API 地址或模型名不对':st===429?'请求太频繁或额度用完了':st===400?'请求被拒绝（可能是模型名或参数不支持）':st>=500?'API 服务暂时出错':'请求失败';
  return `${m}（${st}）${b?'：'+b:''}`}

async function chat(messages,opt){opt=opt||{};const a=appData.chatApi||{};if(!a.apiKey||!a.baseUrl)throw new Error('还没有配置对话 API，去 设置 › 对话 API 设置 填一下');
  let res;try{res=await fetch(a.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',signal:opt.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},
    body:JSON.stringify({model:a.model||'gpt-4o-mini',messages,temperature:opt.temperature??0.9})})}
  catch(e){if(e&&e.name==='AbortError')throw e;throw new Error('连不上对话 API，检查网络或 API 地址')}
  if(!res.ok){let t='';try{t=await res.text()}catch(e){}throw new Error(httpMsg(res.status,t))}
  let d;try{d=await res.json()}catch(e){throw new Error('API 返回的不是 JSON')}
  const c=d&&d.choices&&d.choices[0];const txt=String(c&&(c.message&&c.message.content||c.text)||'').trim();
  if(!txt)throw new Error('模型没有返回内容，换个关键词再试');return txt}

/* 从模型回复里取出 JSON */
function json(text){let t=String(text||'').replace(/^\uFEFF/,'');
  const fence=t.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);if(fence)t=fence[1];
  t=t.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");
  const i=t.search(/[\[{]/);if(i<0)return null;t=t.slice(i);
  const tryP=s=>{try{return JSON.parse(s)}catch(e){return undefined}};
  const clean=s=>s.replace(/,\s*([\]}])/g,'$1').replace(/\/\/[^\n"]*$/gm,'');
  let r=tryP(t);if(r!==undefined)return r;r=tryP(clean(t));if(r!==undefined)return r;
  /* 按括号配平截取第一个完整的值；被截断就补齐 */
  let dep=0,inS=false,esc=false,end=-1;const st=[];
  for(let k=0;k<t.length;k++){const ch=t[k];if(inS){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')inS=false;continue}
    if(ch==='"')inS=true;else if(ch==='{'||ch==='[')st.push(ch==='{'?'}':']');else if(ch==='}'||ch===']'){st.pop();if(!st.length){end=k;break}}}
  if(end>0){r=tryP(clean(t.slice(0,end+1)));if(r!==undefined)return r}
  /* 截断：丢掉最后一个不完整的对象，再补括号 */
  let s=t;const lastObj=s.lastIndexOf('},');if(lastObj>0)s=s.slice(0,lastObj+1);
  const st2=[];inS=false;esc=false;for(const ch of s){if(inS){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')inS=false;continue}if(ch==='"')inS=true;else if(ch==='{')st2.push('}');else if(ch==='[')st2.push(']');else if(ch==='}'||ch===']')st2.pop()}
  r=tryP(clean(s+st2.reverse().join('')));return r===undefined?null:r}
/* 在对象里找第一个数组（{items:[...]} / {shops:[...]} / 直接数组） */
function arrOf(o,keys){if(Array.isArray(o))return o;if(!o||typeof o!=='object')return [];for(const k of keys||[])if(Array.isArray(o[k]))return o[k];
  for(const k in o)if(Array.isArray(o[k]))return o[k];return []}
const num=(v,d)=>{if(typeof v==='number'&&isFinite(v))return v;const m=String(v==null?'':v).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?+m[0]:d};
const str=(v,n)=>String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,n||60);

/* 真实照片库匹配：pool=[{src,text,cat}] */
function lib(pool,q,cat,used){const qs=norm(q);const bi=new Set();for(let i=0;i<qs.length-1;i++)bi.add(qs.slice(i,i+2));
  let best=null,bs=-1;pool.forEach((p,i)=>{const t=norm(p.text);let s=0;if(cat&&p.cat&&String(p.cat).split(/[,，]/).includes(cat))s+=3;
    bi.forEach(b=>{if(t.includes(b))s+=2});for(const ch of new Set(qs))if(/[\u4e00-\u9fff]/.test(ch)&&t.includes(ch))s+=.35;
    if(used&&used.has(p.src))s-=6;s+=(hsh(p.src+qs)%100)/1000;if(s>bs){bs=s;best=p}});
  if(best&&used)used.add(best.src);return best?best.src:''}

/* 压缩成 ≤max px 的 webp（不支持就 jpeg） */
function shrink(u,max){max=max||400;return new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';
  im.onload=()=>{try{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
    const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);
    let d=cv.toDataURL('image/webp',.74);if(!/^data:image\/webp/.test(d))d=cv.toDataURL('image/jpeg',.78);ok(d)}catch(e){no(e)}};im.onerror=()=>no(new Error('图片加载失败'));im.src=u})}

/* 缓存：key → dataURL；最多 48 张，淘汰时跳过还在用的 */
const CAP=48;
function cacheGet(k){return G().img[k]||''}
function cachePut(k,d){const g=G();g.img[k]=d;g.order=g.order.filter(x=>x!==k);g.order.push(k);trim(CAP)}
function trim(cap,inUse){const g=G();const use=inUse||refs();let i=0;while(g.order.length>cap&&i<g.order.length){const k=g.order[i];if(use.has(k)){i++;continue}g.order.splice(i,1);delete g.img[k]}
  Object.keys(g.img).forEach(k=>{if(!g.order.includes(k))g.order.unshift(k)})}
/* 还被商品引用的图片 key（各应用注册） */
const REF=[];function refs(){const s=new Set();REF.forEach(f=>{try{(f()||[]).forEach(x=>s.add(x))}catch(e){}});return s}
const keyOf=(app,name,extra)=>app+':'+norm(name).slice(0,24)+':'+hsh(norm(extra||'')).toString(36);
/* 'gic:key|备用' → 可用 src */
function src(v){v=String(v||'');if(!v.startsWith('gic:'))return v;const i=v.indexOf('|');const k=v.slice(4,i<0?undefined:i),fb=i<0?'':v.slice(i+1);return cacheGet(k)||fb}
const ref=(k,fb)=>'gic:'+k+'|'+(fb||'');
const keyIn=v=>{v=String(v||'');if(!v.startsWith('gic:'))return '';const i=v.indexOf('|');return v.slice(4,i<0?undefined:i)};

async function draw(prompt,key,opt){opt=opt||{};const hit=cacheGet(key);if(hit)return {src:hit,cached:true};
  const a=appData.imageApi||{};if(!a.apiKey||!a.baseUrl)throw new Error('还没有配置生图 API');
  let res;try{res=await fetch(a.baseUrl,{method:'POST',signal:opt.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+a.apiKey},
    body:JSON.stringify(Object.assign({prompt,n:1,size:'1024x1024'},a.model?{model:a.model}:{}))})}catch(e){if(e&&e.name==='AbortError')throw e;throw new Error('连不上生图 API')}
  if(!res.ok){let t='';try{t=await res.text()}catch(e){}throw new Error(httpMsg(res.status,t))}
  const d=await res.json().catch(()=>null);const it=d&&d.data&&d.data[0];if(!it)throw new Error('生图 API 没有返回图片');
  let out='';if(it.b64_json)out=await shrink('data:image/png;base64,'+it.b64_json);
  else if(it.url){try{out=await shrink(it.url)}catch(e){try{const b=await (await fetch(it.url)).blob();const ou=URL.createObjectURL(b);out=await shrink(ou);URL.revokeObjectURL(ou)}catch(e2){out=''}}}
  if(!out)throw new Error('生成的图片没法读取（跨域）');cachePut(key,out);save();return {src:out,cached:false}}

/* 默认配图方式 */
function mode(app,v){const g=G();if(v){g.mode[app]=v;save();return v}const m=g.mode[app]||'lib';return m==='ai'&&!imgOK()?'lib':m}
/* 设置页关掉后通知应用刷新（生图 API 可能刚填好） */
try{const st=document.getElementById('iosSettingsApp');if(st)new MutationObserver(()=>{if(!st.classList.contains('open'))window.dispatchEvent(new CustomEvent('sc-itemgen-cfg'))}).observe(st,{attributes:true,attributeFilter:['class']})}catch(e){}
function openSettings(route){try{openSettingsApp(route)}catch(e){try{showToast('去 设置 › '+(route==='imageApi'?'生图 API':'对话 API 设置')+' 填写')}catch(e2){}}}

/* 并发跑任务（AI 生图用 2 路） */
async function pool(list,n,fn){let i=0;const run=async()=>{while(i<list.length){const k=i++;await fn(list[k],k)}};await Promise.all(Array.from({length:Math.min(n,list.length)},run))}


/* ---------- 共用面板 ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SV={spark:'<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  ref:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>'};
const svg=(k,c)=>`<svg class="ig-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${SV[k]}</svg>`;
function state(){return {q:'',mode:null,busy:false,step:'',err:'',ok:'',ctl:null}}
function panel(app,st,o){o=o||{};const ai=imgOK(),cok=chatOK();const m=st.mode&&(st.mode!=='ai'||ai)?st.mode:mode(app);
  const note=!cok?`生成需要先填好对话 API。<button type="button" data-igset="chatApi">去设置</button>`:
    m==='ai'?`每件生成一张图，会按张消耗生图 API 额度（这次约 ${o.n||8} 张）；同名商品的图会缓存，不重复花钱。`:
    `从应用自带的真实照片里挑最接近的一张，免费，不一定完全对得上。${ai?'':`想要更贴切的图可以用 AI 生图（需要先 <button type="button" data-igset="imageApi">设置生图 API</button>）。`}`;
  return `<section class="ig ${st.busy?'busy':''}" data-ig="${app}"><div class="ig-h">${svg('spark')}<b>${E(o.title||'AI 上新')}</b><span>${E(o.sub||'输入关键词、品牌或主题')}</span></div>
   <div class="ig-in"><input type="text" data-igq maxlength="40" enterkeyhint="go" placeholder="${E(o.ph||'如 无印良品 收纳 / 圣诞')}" value="${E(st.q)}" ${st.busy?'disabled':''}><button type="button" data-iggo ${cok&&!st.busy?'':'disabled'}>生成</button></div>
   <div class="ig-seg"><span>配图</span><div><button type="button" data-igm="lib" class="${m==='lib'?'on':''}" ${st.busy?'disabled':''}>真实照片库</button><button type="button" data-igm="ai" class="${m==='ai'?'on':''}" ${ai&&!st.busy?'':'disabled'} ${ai?'':'title="先在 设置 › 生图 API 填好"'}>AI 生图</button></div></div>
   <p class="ig-note">${note}</p>
   ${st.busy?`<div class="ig-busy" role="status"><i class="ig-spin"></i><span data-igstep>${E(st.step||'正在生成…')}</span><button type="button" data-igx>取消</button></div>`:''}
   ${st.err&&!st.busy?`<p class="ig-err" role="alert">${E(st.err)}</p>`:''}${st.ok&&!st.busy?`<p class="ig-ok">${E(st.ok)}</p>`:''}
   ${o.count?`<div class="ig-foot"><span>已生成 ${o.count} ${E(o.unit||'件')}，混在下面的列表里</span><button type="button" data-igclr ${st.busy?'disabled':''}>清空</button></div>`:''}</section>`}
function bindPanel(root,app,st,h){const q=root.querySelector(`[data-ig="${app}"]`);if(!q)return;const inp=q.querySelector('[data-igq]');
  const go=()=>{st.q=(inp.value||'').trim();if(!st.q){try{showToast('先输入关键词、品牌或主题')}catch(e){}inp.focus();return}h.gen(st.q,st.mode&&(st.mode!=='ai'||imgOK())?st.mode:mode(app))};
  inp.addEventListener('input',()=>{st.q=inp.value});inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();go()}});
  q.querySelectorAll('[data-igm]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();if(b.disabled)return;st.mode=b.dataset.igm;q.querySelectorAll('[data-igm]').forEach(x=>x.classList.toggle('on',x===b));
    const n=q.querySelector('.ig-note');if(n){const tmp=document.createElement('div');tmp.innerHTML=panel(app,st,h.opt?h.opt():{});const nn=tmp.querySelector('.ig-note');if(nn){n.innerHTML=nn.innerHTML;bindSet(n)}}}));
  const g=q.querySelector('[data-iggo]');g&&g.addEventListener('click',e=>{e.stopPropagation();go()});
  const x=q.querySelector('[data-igx]');x&&x.addEventListener('click',e=>{e.stopPropagation();try{st.ctl&&st.ctl.abort()}catch(err){}});
  const c=q.querySelector('[data-igclr]');c&&c.addEventListener('click',e=>{e.stopPropagation();h.clear()});
  const bindSet=el=>el.querySelectorAll('[data-igset]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openSettings(b.dataset.igset)}));bindSet(q)}
function step(app,st,t){st.step=t;const el=document.querySelector(`[data-ig="${app}"] [data-igstep]`);if(el)el.textContent=t}

window.scItemGen={__v:1,svg,state,panel,bindPanel,step,E,chatOK,imgOK,chat,json,arrOf,num,str,lib,draw,src,ref,keyIn,keyOf,mode,trim,regRefs:f=>REF.push(f),cacheGet,openSettings,pool,hsh,norm,data:G};
})();
