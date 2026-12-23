/* 向量记忆（可选，设置 › 对话 API › 向量记忆）
   配置 appData.vecMem={enabled,baseUrl,apiKey,model}；地址 / Key 留空用主 API（appData.chatApi），模型留空按地址给默认。
   索引：线上消息按 ~300–500 字分块（带日期、说话人）、线下各场分块与摘要、线上记忆层、章节、事实卡片、铭记。
     存 IndexedDB「scVecMem」：每条 {id:'角色|模型|键', cm:'角色|模型', k, h(内容 hash), v(Float32Array 的 ArrayBuffer)}，按 hash 增量补。
     新消息 / 新总结后后台批量补嵌入（每批 16 条、批间隔 700ms、失败重试 3 次，离线或关掉时直接跳过，不影响聊天）。
   召回：回复前 prepare(角色, 查询) 取查询向量（8 秒超时）算余弦相似度，结果缓存；recall.js 的 recallBlock 同步取用，
     与关键词分数混合（0.6 向量 + 0.4 关键词 + 新近度）。向量不可用时 peek 返回 null，recall.js 走原关键词召回。
   调试：localStorage.scVecDebug='1' 时在控制台打印命中内容；window.scVecMem.lastDebug 保存最近一次。 */
(function(){
'use strict';
const AD=()=>{try{return appData}catch(e){return window.__memMock||window.__offMock||{}}};
const PD=()=>{const a=AD();return a.partitionsData||(a.partitionsData={})};
const save=()=>{try{savePersistent()}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const WK='日一二三四五六';
const ymd=t=>{const d=new Date(t);return isNaN(d)?'':`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} 周${WK[d.getDay()]}`};
const trim=s=>String(s||'').trim().replace(/\/+$/,'');
const apiRoot=u=>trim(u).replace(/\/(chat\/completions|audio\/speech|images\/generations|embeddings|models)$/,'');
const TIMEOUT=8000,BATCH=16,GAP=700,CHUNK_MIN=300,CHUNK_MAX=500;

/* ---------- 配置 ---------- */
function cfgRaw(){const a=AD();if(a.vecMem&&typeof a.vecMem==='object')return a.vecMem;
 // 旧版「记忆 API」若填过 Key，带过来（默认仍关闭）
 const m=a.memoryApi||{};a.vecMem={enabled:false,baseUrl:'',apiKey:'',model:''};
 if(m.apiKey){a.vecMem.baseUrl=trim(m.baseUrl);a.vecMem.apiKey=m.apiKey;a.vecMem.model=m.model||''}return a.vecMem}
/* 记忆总结用的接口：appData.sumApi 每项留空就用主 API 的 */
window.scSumApi=function(){const a=AD(),s=a.sumApi||{},c=a.chatApi||{};
 return Object.assign({},c,{baseUrl:trim(s.baseUrl)||c.baseUrl,apiKey:String(s.apiKey||'').trim()||c.apiKey,model:String(s.model||'').trim()||c.model,own:!!String(s.model||'').trim()})};
function defModel(base){return /siliconflow/i.test(base)?'BAAI/bge-m3':/dashscope|aliyun/i.test(base)?'text-embedding-v3':/bigmodel|zhipu/i.test(base)?'embedding-3':'text-embedding-3-small'}
function cfg(){const v=cfgRaw(),c=AD().chatApi||{};const own=!!trim(v.baseUrl);
 const base=trim(v.baseUrl)||trim(c.baseUrl),key=String(v.apiKey||'').trim()||String(c.apiKey||'').trim();
 const url=/\/embeddings$/.test(base)?base:apiRoot(base)+'/embeddings';
 return {on:!!v.enabled,base,key,url,model:String(v.model||'').trim()||defModel(base),own,ok:!!(base&&key)}}
const usable=()=>{const c=cfg();return c.on&&c.ok&&!st.unsupported}

/* ---------- 状态 ---------- */
const st={running:false,done:0,total:0,msg:'',count:null,unsupported:'',lastErr:''};
const listeners=new Set();
function emit(){listeners.forEach(f=>{try{f(st)}catch(e){}})}

/* ---------- 工具 ---------- */
function hash(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return (h>>>0).toString(36)+':'+s.length}
function normV(a){let n=0;for(let i=0;i<a.length;i++)n+=a[i]*a[i];n=Math.sqrt(n)||1;const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]/n;return o}
function dot(a,b){const n=Math.min(a.length,b.length);let s=0;for(let i=0;i<n;i++)s+=a[i]*b[i];return s}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const charOf=id=>(PD().archiveProfiles||[]).find(c=>c&&c.id===id)||null;
const activeId=()=>PD().activeCharId||((PD().archiveProfiles||[])[0]||{}).id||'';
const offT=s=>{const v=Date.parse(String(s.start||'').replace(' ','T'));return isNaN(v)?(+s.id||0):v};
function msgText(m){const R=window.scMemRecall;const ty=m.type||'text';
 switch(ty){case 'voice':return m.text||'';case 'gift':return `[礼物：${m.gift||''}]${m.note||''}`;case 'location':return `[位置：${m.place||''}]`;
  case 'transfer':return `[转账 ${m.amount||''} ${m.note||''}]`;case 'image':return (m.images||[]).map(x=>x&&x.d).filter(Boolean).join('；');
  case 'sticker':case 'theater':case 'system':return '';default:return m.text||''}}

/* ---------- IndexedDB ---------- */
let dbP=null;
function db(){if(dbP)return dbP;dbP=new Promise((res,rej)=>{let r;try{r=indexedDB.open('scVecMem',1)}catch(e){return rej(e)}
 r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('vec')){const s=d.createObjectStore('vec',{keyPath:'id'});s.createIndex('cm','cm')}};
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});dbP.catch(()=>{dbP=null});return dbP}
async function tx(mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('vec',mode),s=t.objectStore('vec');let out;
 Promise.resolve(fn(s,v=>out=v)).catch(rej);t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const req=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const cache=new Map(); // cm → Map(k → {h,v})
async function loadCM(cm){if(cache.has(cm))return cache.get(cm);const m=new Map();
 try{const d=await db();const rows=await req(d.transaction('vec','readonly').objectStore('vec').index('cm').getAll(cm));(rows||[]).forEach(r=>m.set(r.k,{h:r.h,v:new Float32Array(r.v)}))}catch(e){}
 cache.set(cm,m);return m}
async function putRows(rows){if(!rows.length)return;await tx('readwrite',s=>{rows.forEach(r=>s.put(r))})}
async function delRows(ids){if(!ids.length)return;await tx('readwrite',s=>{ids.forEach(i=>s.delete(i))})}
async function countAll(model){try{const d=await db();return await new Promise((res,rej)=>{const t=d.transaction('vec','readonly'),s=t.objectStore('vec');let n=0;
 const c=s.openCursor();c.onsuccess=()=>{const x=c.result;if(!x)return res(n);if(!model||String(x.value.cm).endsWith('|'+model))n++;x.continue()};c.onerror=()=>rej(c.error)})}catch(e){return 0}}
async function clearAll(){cache.clear();try{await tx('readwrite',s=>{s.clear()})}catch(e){}}

/* ---------- 语料 → 索引条目 ---------- */
// 返回 [{k,src,kind,t,text,lab,mids?,sess?,a?,b?}]；k 与 recall.js 的键一致（L:/C:/S:），消息块用 on:c:/off:c:
function docs(id){const pd=PD(),c=charOf(id)||{},out=[];if(!id)return out;
 const me=(AD().account&&AD().account.name)||'我',nm=String(c.nickname||c.name||'对方').split('·')[0].trim()||'对方';
 // 线上消息分块
 const M=(pd.chatHistory||[]).filter(m=>m&&(m.charId===id||(!m.charId&&id===activeId()))&&!m.noMem&&m.type!=='theater'&&m.type!=='system');
 let cur=null;const flush=()=>{if(cur&&cur.lines.length){const text=cur.lines.join('\n');out.push({k:'on:c:'+cur.first,src:'on',kind:'m',t:cur.t,text,lab:'线上',mids:cur.mids,embed:`[${ymd(cur.t)}]\n`+text})}cur=null};
 M.forEach(m=>{const t0=msgText(m);if(!t0||t0.trim().length<1)return;const tm=m.t||Date.parse(String(m.ts||'').replace(' ','T'))||0;
  const line=(m.role==='user'?me:nm)+'：'+String(t0).replace(/\s+/g,' ').slice(0,CHUNK_MAX);
  if(cur&&(cur.len+line.length>CHUNK_MAX&&cur.len>=CHUNK_MIN*0.6||cur.len>=CHUNK_MIN&&cur.lines.length>=2&&cur.len+line.length>CHUNK_MIN+120||tm&&cur.last&&tm-cur.last>216e5))flush();
  if(!cur)cur={first:String(m.id),t:tm,last:tm,lines:[],mids:[],len:0};
  cur.lines.push(line);cur.mids.push(m.id);cur.len+=line.length;if(tm)cur.last=tm});flush();
 const cv=(pd.chatConvo||{})[id]||{},mem=cv.mem||{};
 (mem.list||[]).forEach(x=>{if(x&&x.text)out.push({k:'L:'+x.id,src:'on',kind:'L',t:x.t||0,text:x.text,lab:'线上记忆',lid:String(x.id)})});
 (mem.chapters||[]).forEach(x=>{if(x&&x.text)out.push({k:'C:'+x.id,src:'on',kind:'L',t:x.t||0,text:x.text,lab:'章节',lid:String(x.id)})});
 // 线下
 const off=AD().offline||{},uN=(off.set&&off.set.userName)||me;
 (off.sessions||[]).filter(s=>s&&s.charId===id).forEach(s=>{const t0=offT(s),ms=s.msgs||[];let ch=null;
  const fl=()=>{if(ch&&ch.lines.length){const text=ch.lines.join('\n');out.push({k:`off:c:${s.id}:${ch.a}`,src:'off',kind:'m',t:t0,text,lab:'线下',sess:s.id,a:ch.a,b:ch.b,embed:`[${ymd(t0)} 线下${s.scene?' · '+String(s.scene).slice(0,30):''}]\n`+text})}ch=null};
  ms.forEach((m,i)=>{if(!m||!m.t)return;const line=(m.r==='u'?uN:nm)+'：'+String(m.t).replace(/\s+/g,' ').slice(0,CHUNK_MAX);
   if(ch&&(ch.len+line.length>CHUNK_MAX&&ch.len>=CHUNK_MIN*0.6))fl();if(!ch)ch={a:i,b:i,lines:[],len:0};ch.lines.push(line);ch.b=i;ch.len+=line.length});fl();
  if(s.sum)out.push({k:'S:'+s.id,src:'off',kind:'L',t:t0,text:s.sum,lab:'线下摘要',sess:s.id})});
 // 事实卡片、铭记
 const F=(pd.memFacts||{})[id];(Array.isArray(F)?F:[]).forEach(f=>{if(f&&f.text)out.push({k:'F:'+f.id,src:f.src||'on',kind:'F',t:f.t||0,text:`[${f.kind||'事实'}] ${f.text}${f.date?'（'+f.date+'）':''}`,lab:'事实'})});
 (Array.isArray(c.memories)?c.memories:[]).forEach(m=>{const t=typeof m==='string'?m:(m&&(m.text||m.t))||'';if(t)out.push({k:'P:'+hash(t),src:'pin',kind:'P',t:(c.memAt||{})[t]||0,text:t,lab:'铭记'})});
 out.forEach(d=>{d.embed=(d.embed||(d.t?`[${ymd(d.t)}] `:'')+d.text).slice(0,1200)});
 return out}

/* ---------- 接口 ---------- */
async function embed(inputs,signal){const c=cfg();if(!c.ok)throw new Error('未填写接口');
 const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),TIMEOUT);if(signal)signal.addEventListener('abort',()=>ctl.abort());
 try{const r=await fetch(c.url,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.key},body:JSON.stringify({model:c.model,input:inputs})});
  if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}
  const j=await r.json();const data=(j&&j.data)||[];if(data.length!==inputs.length)throw new Error('返回条数不对');
  return data.slice().sort((a,b)=>(a.index||0)-(b.index||0)).map(x=>{if(!x||!Array.isArray(x.embedding)||!x.embedding.length)throw new Error('返回格式不对');return normV(x.embedding)})}
 catch(e){if(e&&e.name==='AbortError'){const x=new Error('超时');x.timeout=true;throw x}throw e}
 finally{clearTimeout(tm)}}
// 主 API 不支持向量（没单独填地址时 404/400/405/501）→ 标记，设置里提示
function markErr(e){const c=cfg();st.lastErr=String(e&&e.message||e).slice(0,60);
 if(!c.own&&e&&[400,404,405,501].includes(e.status))st.unsupported='当前接口不支持向量，请单独填写';emit()}

/* ---------- 增量索引 ---------- */
const dirty=new Set();let timer=null,syncing=null;
function schedule(id,delay){if(!id||!cfg().on)return;dirty.add(id);clearTimeout(timer);timer=setTimeout(runDirty,delay==null?4000:delay)}
async function runDirty(){if(syncing)return schedule([...dirty][0]||activeId(),5000);const ids=[...dirty];dirty.clear();for(const id of ids)await sync(id)}
async function sync(id,o){o=o||{};if(!usable()||!id)return 0;if(typeof navigator!=='undefined'&&navigator.onLine===false)return 0;
 const run=(async()=>{const c=cfg(),cm=id+'|'+c.model,have=await loadCM(cm),D=docs(id);
  const keys=new Set(D.map(d=>d.k)),stale=[...have.keys()].filter(k=>!keys.has(k));
  if(stale.length){await delRows(stale.map(k=>cm+'|'+k)).catch(()=>{});stale.forEach(k=>have.delete(k))}
  const todo=D.filter(d=>{const h=hash(c.model+'\n'+d.embed),x=have.get(d.k);d.h=h;return !x||x.h!==h});
  if(o.progress){st.total+=todo.length;emit()}
  let n=0;
  for(let i=0;i<todo.length;i+=BATCH){if(!usable()||(typeof navigator!=='undefined'&&navigator.onLine===false))break;
   const part=todo.slice(i,i+BATCH);let vs=null;
   for(let a=0;a<3&&!vs;a++){try{vs=await embed(part.map(d=>d.embed))}catch(e){markErr(e);if(st.unsupported||e.status===401||e.status===403)break;await sleep(1500*(a+1))}}
   if(!vs)break;
   const rows=part.map((d,j)=>({id:cm+'|'+d.k,cm,k:d.k,h:d.h,v:vs[j].buffer}));
   try{await putRows(rows)}catch(e){st.lastErr='本地存储失败';emit();break}
   part.forEach((d,j)=>have.set(d.k,{h:d.h,v:vs[j]}));n+=part.length;st.lastErr='';
   if(o.progress){st.done+=part.length;emit()}
   if(i+BATCH<todo.length)await sleep(GAP)}
  if(n||stale.length){st.count=null;refreshCount()}
  return n})();
 syncing=run;try{return await run}finally{if(syncing===run)syncing=null}}
async function rebuild(){if(st.running)return;const c=cfg();if(!c.ok){st.msg='未填写接口';emit();return}
 st.running=true;st.done=0;st.total=0;st.unsupported='';st.lastErr='';st.msg='正在重建…';emit();
 await clearAll();const ids=(PD().archiveProfiles||[]).filter(x=>x&&x.id).map(x=>x.id);
 const was=cfgRaw().enabled;let n=0;
 try{if(!was)cfgRaw().enabled=true;for(const id of ids){if(st.unsupported)break;n+=await sync(id,{progress:true})}}finally{if(!was)cfgRaw().enabled=was}
 st.running=false;st.msg=st.unsupported||(st.lastErr&&n<st.total?`已完成 ${n} / ${st.total}，有失败：${st.lastErr}`:`已完成 ${n} 条`);
 await refreshCount();emit()}
async function refreshCount(){st.count=await countAll(cfg().model);emit();return st.count}
async function test(){const c=cfg();if(!c.ok)return {ok:false,msg:'未填写接口'};
 try{const v=await embed(['测试一下向量接口']);st.unsupported='';emit();return {ok:true,msg:`已连通 · ${v[0].length} 维 · ${c.model}`}}
 catch(e){markErr(e);return {ok:false,msg:st.unsupported||('未连通 · '+String(e.message||e).slice(0,40))}}}

/* ---------- 召回 ---------- */
const qCache=new Map();let last=null;
// 回复前调用：算查询向量与相似度，结果缓存给 peek；任何失败都返回 null，不抛错
async function prepare(id,query,o){o=o||{};last=null;query=String(query||'').trim().slice(-200);if(!id||!query||!usable())return null;
 if(typeof navigator!=='undefined'&&navigator.onLine===false)return null;
 try{const c=cfg(),cm=id+'|'+c.model;const t0=Date.now();
  let qv=qCache.get(c.model+'|'+query);if(!qv){qv=(await embed([query],o.signal))[0];qCache.set(c.model+'|'+query,qv);if(qCache.size>40)qCache.delete(qCache.keys().next().value)}
  const have=await loadCM(cm),D=docs(id),hits=[];
  D.forEach(d=>{const x=have.get(d.k);if(!x)return;if(x.h!==hash(c.model+'\n'+d.embed)&&d.kind!=='m')return;hits.push({...d,sim:dot(qv,x.v)})});
  hits.sort((a,b)=>b.sim-a.sim);
  // 不同模型的相似度量纲不同：记下这句话对全部条目的均值和标准差，召回时按「高出平均多少」判断
  const sims=hits.map(h=>h.sim),mu=sims.reduce((a,b)=>a+b,0)/(sims.length||1),sd=Math.sqrt(sims.reduce((a,b)=>a+(b-mu)*(b-mu),0)/(sims.length||1))||1e-6;
  last={id,query,at:Date.now(),ms:Date.now()-t0,hits:hits.slice(0,60),n:have.size,mu,sd};
  schedule(id,6000);return last}
 catch(e){markErr(e);return null}}
function peek(id,query){query=String(query||'').trim().slice(-200);if(!last||last.id!==id||last.query!==query||Date.now()-last.at>12e4)return null;return last}
const debugOn=()=>{try{return localStorage.getItem('scVecDebug')==='1'}catch(e){return false}};
function debug(info){api.lastDebug=info;if(debugOn()){try{console.log('[向量记忆] 查询：'+info.query+'\n'+info.lines.join('\n'))}catch(e){}}}

/* 新消息 / 新总结：自动排队 */
window.addEventListener('sc-convo-change',e=>{const id=e&&e.detail&&e.detail.charId;if(id)schedule(id)});
setTimeout(()=>{if(usable())schedule(activeId(),8000)},6000);
setInterval(()=>{if(usable())schedule(activeId(),0)},120000);

const api={cfg,cfgRaw,defModel,usable,state:st,on:f=>{listeners.add(f);return ()=>listeners.delete(f)},docs,sync,schedule,rebuild,refreshCount,test,prepare,peek,debug,clearAll,lastDebug:null};
window.scVecMem=api;
})();
