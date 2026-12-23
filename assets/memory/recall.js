/* 长期记忆召回（不多发请求；事实卡片和章节摘要搭在已有的「记忆总结」请求上一起出）
   1. 往事检索：回复前取用户最新的话，抽关键词（中文 2–4 字 n-gram + 分词 + 英文/数字），
      在这个角色的全部线上消息、线下各场消息、线上记忆层/章节、线下摘要里打分（关键词重合 × 稀有度 + 一点点新近加成），
      跳过已在最近上下文里的，取前 ~5 条（带日期，共 ~600 字）→「你记得的往事（相关）」。
   2. 事实卡片：partitionsData.memFacts[charId] = [{id,t,kind,text,date,src:'on'|'off',pin}]，
      总结时让模型另起「【事实】」逐行输出；每次回复都带「关于你们的事实」（~500 字，临近 ±3 天的计划置顶并标出）。
   3. 章节：线上记忆层超出提示词能带的层数时，下一次总结顺带把更早的层并成「【章节】」，存 chatConvo[id].mem.chapters。
   跨线上/线下检索遵守 scMemBridge 开关（关掉时只查本模式的内容与本模式来的事实）。 */
(function(){
'use strict';
const AD=()=>{try{return appData}catch(e){return window.__memMock||window.__offMock||{}}};
const PD=()=>{const a=AD();return a.partitionsData||(a.partitionsData={})};
const save=()=>{try{savePersistent()}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const WK='日一二三四五六';
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const ago=t=>{const n=Math.round((dayStart(Date.now())-dayStart(t))/864e5);return n<=0?'今天':n===1?'昨天':n===2?'前天':n<14?n+'天前':n<60?Math.round(n/7)+'周前':Math.round(n/30)+'个月前'};
const dLabel=t=>{if(!t)return '';const d=new Date(t);if(isNaN(d))return '';return `${ymd(d)} 周${WK[d.getDay()]} · ${ago(t)}`};
const uid=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const bridgeOn=id=>{try{return !!(window.scMemBridge&&window.scMemBridge.isOn(id))}catch(e){return false}};
const charOf=id=>(PD().archiveProfiles||[]).find(c=>c&&c.id===id)||null;
const activeId=()=>PD().activeCharId||((PD().archiveProfiles||[])[0]||{}).id||'';
const offT=s=>{const v=Date.parse(String(s.start||'').replace(' ','T'));return isNaN(v)?(+s.id||0):v};
const CAP_RECALL=600,CAP_FACTS=500,TOPK=5,MAX_FACTS=80;

/* ---------- 关键词 ---------- */
const STOPW=new Set(('我们 你们 他们 她们 它们 自己 一个 一些 一下 一点 没有 什么 这个 那个 这些 那些 因为 所以 但是 然后 已经 还是 就是 可以 一起 时候 知道 觉得 不是 这样 那样 如果 现在 之后 之前 开始 关于 并且 而且 或者 还有 只是 不过 这次 那次 今天 昨天 明天 有些 不会 不要 需要 希望 起来 出来 下来 一直 继续 最后 这里 那里 怎么 为什么 真的 好像 感觉 那天 这天 有点 一样 应该 可能 突然 刚才 刚刚 其实 而已 的话 怎样 哈哈 嗯嗯 好的 好吧 晚安 早安 谢谢 没事 不用 我也 你也 你的 我的 他的 她的 什么时候 时间 东西 事情').split(' '));
const FN='我你他她它的了吗呢吧啊呀哦嗯是在有和就也都很好要去说这那个们会能想看把被给让还又才再没不对从到着过得地么啦哈噢喔诶嘛呐吗';
const isFn=w=>[...w].every(ch=>FN.includes(ch));
let SEG=null;try{SEG=new Intl.Segmenter('zh',{granularity:'word'})}catch(e){}
function terms(text){const s=String(text||'').toLowerCase(),out=new Set();
 const add=w=>{w=w.trim();if(w.length<2||STOPW.has(w)||isFn(w))return;out.add(w)};
 (s.match(/[a-z][a-z0-9'_-]{1,}|\d{2,}/g)||[]).forEach(add);
 (s.match(/[\u4e00-\u9fff]{2,}/g)||[]).forEach(r=>{for(let n=2;n<=4;n++)for(let i=0;i+n<=r.length;i++)add(r.slice(i,i+n))});
 if(SEG){try{for(const x of SEG.segment(s))if(x.isWordLike&&/[\u4e00-\u9fff]/.test(x.segment))add(x.segment)}catch(e){}}
 // 去掉被更长且同样出现的词完全覆盖的 2 字碎片（如「紧张」在「好紧张」里时保留「紧张」，丢「好紧」）
 const arr=[...out];return arr.filter(w=>!(w.length===2&&isFn(w[0])&&arr.some(v=>v.length>2&&v.includes(w)&&v!==w&&!isFn(v[0]))))}

/* ---------- 语料 ---------- */
function msgText(m){const ty=m.type||'text';
 switch(ty){case 'voice':return m.text||'';case 'gift':return `[礼物：${m.gift||''}]${m.note?m.note:''}`;case 'location':return `[位置：${m.place||''}]`;
  case 'transfer':return `[转账 ${m.amount||''} ${m.note||''}]`;case 'image':return (m.images||[]).map(x=>x&&x.d).filter(Boolean).join('；');
  case 'sticker':case 'theater':case 'system':return '';default:return m.text||''}}
function onlineMsgs(id){return (PD().chatHistory||[]).filter(m=>m&&(m.charId===id||(!m.charId&&id===activeId())))}
function corpus(id,o){const pd=PD(),c=charOf(id)||{},me=o.userName||'我',nm=c.nickname||c.name||'对方',docs=[];
 const both=bridgeOn(id),wantOn=o.mode==='online'||both,wantOff=o.mode==='offline'||both;
 const ex=o.exclude||new Set(),exL=o.excludeLayers||new Set();
 if(wantOn){const M=onlineMsgs(id).filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');
  M.forEach((m,i)=>{if(ex.has(m.id))return;const t=msgText(m);if(!t||t.length<2)return;
   const tm=m.t||Date.parse(String(m.ts||'').replace(' ','T'))||0;
   // 前后各带一句对方的话（同一段对话里，相隔 6 小时以内）
   // 前后各带两句（同一段对话里，相隔 6 小时以内），让模型看到前因后果
   const nb=x=>x&&!ex.has(x.id)&&(!tm||!x.t||Math.abs(x.t-tm)<216e5)&&msgText(x)?(x.role==='user'?me:nm)+'：'+msgText(x):'';
   const bf=[nb(M[i-2]),nb(M[i-1])].filter(Boolean).join(' ／ '),af=[nb(M[i+1]),nb(M[i+2])].filter(Boolean).join(' ／ ');
   docs.push({k:'m',src:'on',key:'on:'+i,mid:m.id,t:tm,text:t,who:m.role==='user'?me:nm,before:bf,after:af,grp:'on',idx:i})});
  const cv=(pd.chatConvo||{})[id]||{},mem=cv.mem||{};
  (mem.list||[]).forEach(x=>{if(x&&x.text&&!exL.has(String(x.id)))docs.push({k:'L',src:'on',key:'L:'+x.id,t:x.t||0,text:x.text,who:'',lab:'线上记忆'})});
  (mem.chapters||[]).forEach(x=>{if(x&&x.text&&!exL.has(String(x.id)))docs.push({k:'L',src:'on',key:'C:'+x.id,t:x.t||0,text:x.text,who:'',lab:'章节'})})}
 if(wantOff){const ss=((AD().offline||{}).sessions||[]).filter(s=>s&&s.charId===id);const off=AD().offline||{},uN=(off.set&&off.set.userName)||me;
  ss.forEach(s=>{const t0=offT(s),ms=s.msgs||[],cut=o.offSess===s.id?Math.max(0,ms.length-(o.offCtx||0)):ms.length;
   const nb=x=>x&&x.t?(x.r==='u'?uN:nm)+'：'+x.t:'';
   for(let i=0;i<cut;i++){const m=ms[i];if(!m||!m.t)continue;
    const bf=[nb(ms[i-2]),nb(ms[i-1])].filter(Boolean).join(' ／ '),af=[i+1<cut?nb(ms[i+1]):'',i+2<cut?nb(ms[i+2]):''].filter(Boolean).join(' ／ ');
    docs.push({k:'m',src:'off',key:'off:'+s.id+':'+i,t:t0,text:String(m.t),who:m.r==='u'?uN:nm,before:bf,after:af,grp:'off'+s.id,idx:i,lab:'线下'})}
   if(s.sum&&!exL.has('off:'+s.id)&&o.offSess!==s.id)docs.push({k:'L',src:'off',key:'S:'+s.id,t:t0,text:s.sum,who:'',lab:'线下摘要'})})}
 return docs}

/* ---------- 检索 ---------- */
function search(id,query,o){o=o||{};const q=terms(query);if(!q.length)return [];const docs=corpus(id,o);if(!docs.length)return [];
 const N=docs.length,df=new Map();q.forEach(w=>{let n=0;for(const d of docs)if(d.text.includes(w))n++;df.set(w,n)});
 const now=Date.now(),scored=[];
 for(const d of docs){let s=0,hit=[];for(const w of q){if(!df.get(w)||!d.text.includes(w))continue;
   const idf=Math.log(1+N/df.get(w));s+=idf*(w.length-1);hit.push(w)}
  if(!hit.length)continue;
  // 只碰上一个很常见的 2 字词不算
  if(hit.every(w=>w.length===2)&&s<1.2)continue;
  // 只靠一个词撞上、且很常见的，不算（防止看到关键词就硬联系）
  if(hit.length===1&&df.get(hit[0])>Math.max(3,N*.05))continue;
  const age=d.t?Math.max(0,(now-d.t)/864e5):60;s*=1+.25*Math.exp(-age/30);if(d.k==='L')s*=.85;
  scored.push({...d,score:s,hit})}
 scored.sort((a,b)=>b.score-a.score||b.t-a.t);
 const out=[],near=(a,b)=>a.grp&&a.grp===b.grp&&Math.abs(a.idx-b.idx)<=1;
 for(const d of scored){if(out.length>=(o.k||TOPK))break;if(out.some(x=>near(x,d)||x.text===d.text))continue;out.push(d)}
 return out}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n)+'…':s}
/* ---------- 向量 + 关键词混合（scVecMem 可用且已为这句话备好向量时）---------- */
const CAP_HYB=800,W_VEC=.6,W_KW=.4,W_NEW=.1,Z0=1,Z_MIN=1.8; // 相似度高出平均 1 个标准差才算，单靠向量要 1.8 个
function hybrid(id,query,o,V){const both=bridgeOn(id),wantOn=o.mode==='online'||both,wantOff=o.mode==='offline'||both;
 const ex=o.exclude||new Set(),exL=o.excludeLayers||new Set();let fb='';try{fb=factsBlock(id,o.mode,o.factsCap)}catch(e){}
 let cut=Infinity;if(o.offSess!=null){const s=((AD().offline||{}).sessions||[]).find(x=>x&&x.id===o.offSess);if(s)cut=Math.max(0,(s.msgs||[]).length-(o.offCtx||0))}
 const okV=d=>{if(d.src==='pin')return false; // 铭记整段已在人设里
  if(d.src==='on'&&!wantOn||d.src==='off'&&!wantOff)return false;
  if(d.kind==='F')return !fb.includes(d.text);
  if(d.kind==='m'&&d.src==='on')return !(d.mids||[]).some(x=>ex.has(x));
  if(d.kind==='m'&&d.src==='off')return !(d.sess===o.offSess&&d.b>=cut);
  if(d.k.startsWith('S:'))return !(exL.has('off:'+d.sess)||o.offSess===d.sess);
  if(d.lid)return !exL.has(d.lid);return true};
 const zOf=d=>(d.sim-V.mu)/V.sd;const all=V.hits.filter(okV),vh=all.filter(d=>zOf(d)>=Z0);
 const kw=search(id,query,Object.assign({},o,{k:12}));const kmax=Math.max(0,...kw.map(x=>x.score))||1;
 const items=new Map();const vnOf=d=>Math.max(0,Math.min(1,(zOf(d)-Z0)/2+.25));vh.forEach(d=>items.set(d.k,{key:d.k,v:d,vn:vnOf(d),kw:null,kn:0,t:d.t}));
 kw.forEach(k=>{let ck=k.key;
  if(k.k==='m'&&k.src==='on'){const c=all.find(d=>d.kind==='m'&&d.src==='on'&&(d.mids||[]).includes(k.mid));if(c)ck=c.k}
  else if(k.k==='m'&&k.src==='off'){const sid=String(k.key).split(':')[1],c=all.find(d=>d.kind==='m'&&d.src==='off'&&String(d.sess)===sid&&k.idx>=d.a&&k.idx<=d.b);if(c)ck=c.k}
  const it=items.get(ck);const kn=k.score/kmax;
  if(it){if(!it.kw||kn>it.kn){it.kw=k;it.kn=kn}}else{const vd=all.find(d=>d.k===ck)||null;items.set(ck,{key:ck,v:vd,vn:vd&&zOf(vd)>=Z0?vnOf(vd):0,kw:k,kn,t:k.t})}});
 const now=Date.now(),arr=[...items.values()].filter(x=>x.kw||zOf(x.v)>=Z_MIN).map(x=>{const age=x.t?Math.max(0,(now-x.t)/864e5):60;
  let s=W_VEC*x.vn+W_KW*x.kn+W_NEW*Math.exp(-age/30);const k=x.v?x.v.kind:x.kw.k;if(k==='L')s*=.95;return Object.assign(x,{score:s})});
 arr.sort((a,b)=>b.score-a.score||b.t-a.t);
 const lines=[],dbg=[];let n=0;
 for(const x of arr){if(lines.length>=(o.k||6))break;const src=x.v?x.v.src:x.kw.src;
  const head=`· [${dLabel(x.t)||'较早'}${src==='off'?' · 线下见面':''}] `;let body;
  if(x.kw&&x.kw.k==='m'){const h=x.kw;body=`${h.before?'（前）'+clip(h.before,90)+' ／ ':''}【${h.who}：${clip(h.text,100)}】${h.after?' ／ （后）'+clip(h.after,90):''}`}
  else if(x.v&&x.v.kind==='m')body=`（片段）${clip(x.v.text.split('\n').join(' ／ '),220)}`;
  else{const d=x.v||x.kw;body=`（${d.lab||'记忆'}）${clip(d.text,160)}`}
  const l=head+body;if(n+l.length>(o.cap||CAP_HYB)&&lines.length)continue;lines.push(l);n+=l.length;
  dbg.push(`${x.score.toFixed(3)} = 向量 ${x.v?x.v.sim.toFixed(3)+'（z '+zOf(x.v).toFixed(1)+'）':'—'} / 关键词 ${x.kw?x.kn.toFixed(2)+'（'+x.kw.hit.join('、')+'）':'—'} · ${x.key}\n    ${l}`)}
 try{window.scVecMem.debug({id,query,mode:o.mode,ms:V.ms,indexed:V.n,candidates:arr.length,chars:n,lines:dbg})}catch(e){}
 if(!lines.length)return '';
 return `\n\n你记得的往事（相关）：\n下面是和用户刚才的话有关、你们以前聊过或经历过的事（带日期，今天是 ${ymd(new Date())} 周${WK[new Date().getDay()]}）。这些是按意思和字面找出来的片段，不一定真是同一件事：先看前后文、时间和说话人，确认和用户现在说的是同一件事、同一个人，才自然地提起或接上（比如问问后来怎样了）；只是话题相近就当没看见。拿不准就不要下结论，可以轻轻问一句。片段里没写的细节（结果、地点、人名、原因、感受）一律不要补、不要猜，用户没说过的就是不知道。不要逐条复述。\n`+lines.join('\n')}
function recallBlock(id,query,o){o=o||{};
 try{const VM=window.scVecMem,V=VM&&VM.usable()&&VM.peek(id,query);if(V)return hybrid(id,query,o,V)}catch(e){console.warn('[recall] 向量召回出错，改用关键词',e)}
 const hits=search(id,query,o);if(!hits.length)return '';let n=0;const lines=[];
 for(const h of hits){const head=`· [${dLabel(h.t)||'较早'}${h.src==='off'?' · 线下见面':''}] `;
  const body=h.k==='m'?`${h.before?'（前）'+clip(h.before,90)+' ／ ':''}【${h.who}：${clip(h.text,100)}】${h.after?' ／ （后）'+clip(h.after,90):''}`:`（${h.lab}）${clip(h.text,140)}`;
  const l=head+body;if(n+l.length>(o.cap||CAP_RECALL)&&lines.length)break;lines.push(l);n+=l.length}
 return `\n\n你记得的往事（相关）：\n下面是和用户刚才的话有关、你们以前聊过或经历过的事（带日期，今天是 ${ymd(new Date())} 周${WK[new Date().getDay()]}）。这些是按字面词语找出来的片段，不一定真是同一件事：先看前后文、时间和说话人，确认和用户现在说的是同一件事、同一个人，才自然地提起或接上（比如问问后来怎样了）；只是碰巧用了同一个词就当没看见。拿不准就不要下结论，可以轻轻问一句。片段里没写的细节（结果、地点、人名、原因、感受）一律不要补、不要猜，用户没说过的就是不知道。不要逐条复述。\n`+lines.join('\n')}

/* ---------- 事实卡片 ---------- */
const store=()=>{const pd=PD();return pd.memFacts||(pd.memFacts={})};
function facts(id){const s=store();return Array.isArray(s[id])?s[id]:(s[id]=[])}
const norm=s=>String(s||'').replace(/[\s，。,.!！?？、；;：:“”"'‘’（）()【】\[\]·…~～-]/g,'').toLowerCase();
function addFacts(id,list,src){if(!id||!Array.isArray(list)||!list.length)return 0;const F=facts(id);let n=0;
 list.forEach(f=>{const text=String(f.text||'').trim();if(!text||text.length<2)return;const k=norm(text);if(!k)return;
  const dup=F.find(x=>{const y=norm(x.text);return y===k||(Math.min(y.length,k.length)>=6&&(y.includes(k)||k.includes(y)))});
  if(dup){if(text.length>dup.text.length)dup.text=text;if(f.date)dup.date=f.date;if(f.kind)dup.kind=f.kind;dup.t=Date.now();n++;return}
  F.push({id:uid(),t:Date.now(),kind:String(f.kind||'事实').slice(0,6),text:text.slice(0,120),date:f.date||'',src:src||'on',pin:false});n++});
 while(F.length>MAX_FACTS){const i=F.findIndex(x=>!x.pin);if(i<0)break;F.splice(i,1)}
 if(n)save();return n}
function editFact(id,fid,patch){const f=facts(id).find(x=>x.id===fid);if(!f)return false;Object.assign(f,patch);save();return true}
function delFact(id,fid){const F=facts(id),i=F.findIndex(x=>x.id===fid);if(i<0)return false;F.splice(i,1);save();return true}
function near(f,now){if(!f.date)return null;const v=Date.parse(f.date+'T00:00');if(isNaN(v))return null;const d=Math.round((v-dayStart(now||Date.now()))/864e5);
 if(Math.abs(d)>3)return null;return {d,lab:d===0?'就是今天':d===1?'明天':d===2?'后天':d===3?'大后天':d===-1?'昨天':d===-2?'前天':'3 天前'}}
function factsFor(id,mode){const both=bridgeOn(id);return facts(id).filter(f=>both||!mode||(f.src||'on')===(mode==='offline'?'off':'on'))}
function factsBlock(id,mode,cap){const F=factsFor(id,mode);if(!F.length)return '';const now=Date.now();
 const rows=F.map(f=>({f,n:near(f,now)})).sort((a,b)=>(!!b.n-!!a.n)||(a.n&&b.n?Math.abs(a.n.d)-Math.abs(b.n.d):0)||(!!b.f.pin-!!a.f.pin)||(b.f.t-a.f.t));
 const lines=[];let n=0,flag=false;
 for(const r of rows){const f=r.f,l=`· ${r.n?'【临近·'+r.n.lab+'】':''}[${f.kind||'事实'}] ${f.text}${f.date?'（'+f.date+'）':''}`;
  if(n+l.length>(cap||CAP_FACTS)&&lines.length)break;lines.push(l);n+=l.length;if(r.n)flag=true}
 return `\n\n关于你们的事实：\n（长期记住的事，按需自然用上，不要罗列；只用这里写明的内容，不要在上面推出没写的新细节。${flag?'标了【临近】的就在这几天，合适时可以主动问起或提醒。':''}）\n`+lines.join('\n')}

/* ---------- 总结请求顺带输出事实 / 章节 ---------- */
function sumAddon(withChapter){return `\n\n输出格式：先写总结正文（就是上面要求的那条记忆）。然后另起一行写「【事实】」，下面逐行列出这段里用户或角色明确说出来的、以后还用得着的长期事实（只写原话里确实有的，不要推测、不要补全；玩笑、假设、反问、角色扮演里的虚构内容不算；拿不准的不写）：生日、约定/承诺、喜好与雷区、重要事件、人名/宠物名、有日期的计划。每行格式「- 类别｜内容｜日期」，类别用 生日/约定/喜好/雷区/事件/人物/计划 之一；日期按聊天里的时间换算成 YYYY-MM-DD，没有就留空；没有新事实就写「- 无」。`
 +(withChapter?`\n最后另起一行写「【章节】」，把用户消息里「更早的记忆层」并成一段章节摘要（250 字以内，保留事实、约定和关系变化，不要遗漏重要的事）。`:'')}
function parseSum(r){const s=String(r||'').replace(/\r/g,'');const iF=s.search(/【\s*事实\s*】/),iC=s.search(/【\s*章节(?:摘要)?\s*】/);
 const cut=[iF,iC].filter(i=>i>-1);const head=(cut.length?s.slice(0,Math.min(...cut)):s).replace(/^\s*【\s*总结\s*】\s*/,'').trim();
 let fBlock='',chapter='';
 if(iF>-1)fBlock=s.slice(iF).replace(/^【\s*事实\s*】/,'').split(/【\s*章节(?:摘要)?\s*】/)[0];
 if(iC>-1)chapter=s.slice(iC).replace(/^【\s*章节(?:摘要)?\s*】/,'').split(/【\s*事实\s*】/)[0].trim();
 const fs=[];fBlock.split('\n').forEach(l=>{l=l.trim().replace(/^[-·•*\d.、)\s]+/,'').trim();if(!l||/^无$|^（?无）?$/.test(l))return;
  const p=l.split(/[｜|]/).map(x=>x.trim());let kind='',text='',date='';
  if(p.length>=2){kind=p[0];text=p[1];date=p[2]||''}else text=p[0];
  const dm=(date||text).match(/(\d{4})[-./年](\d{1,2})[-./月](\d{1,2})/);date=dm?`${dm[1]}-${pad(+dm[2])}-${pad(+dm[3])}`:'';
  if(kind.length>6){text=kind+' '+text;kind=''}
  if(text&&text!=='无')fs.push({kind:kind||'事实',text,date})});
 return {summary:head,facts:fs,chapter}}
// 线上：哪些层已经放不进提示词（最近 layers-1 层之外、还没并进章节的）
function overflowLayers(mem){const list=Array.isArray(mem.list)?mem.list:[];const keep=Math.max(0,(mem.layers||3)-1);
 return list.slice(0,Math.max(0,list.length-keep)).filter(x=>x&&!x.folded).slice(0,8)}
function applyChapter(mem,layers,text){if(!text||!layers.length)return false;mem.chapters=Array.isArray(mem.chapters)?mem.chapters:[];
 mem.chapters.push({id:uid(),t:layers[layers.length-1].t||Date.now(),from:layers[0].t||0,text:text.slice(0,500),count:layers.reduce((a,b)=>a+(b.count||0),0),n:layers.length,ids:layers.map(x=>String(x.id))});
 layers.forEach(x=>x.folded=true);
 // 章节太多：最旧两章在下次合并前先简单相接（仍可检索到原层）
 while(mem.chapters.length>6){const a=mem.chapters.shift(),b=mem.chapters.shift();mem.chapters.unshift({id:uid(),t:b.t,from:a.from,text:(a.text+' '+b.text).slice(0,500),count:(a.count||0)+(b.count||0),n:(a.n||0)+(b.n||0),ids:[...(a.ids||[]),...(b.ids||[])]})}
 return true}
function chaptersBlock(mem,cap){const ch=(mem&&mem.chapters)||[];if(!ch.length)return '';const out=[];let n=0;
 for(const c of ch.slice().reverse()){const l=`· [${c.from?ymd(new Date(c.from)):''}～${c.t?ymd(new Date(c.t)):''}] ${c.text}`;if(n+l.length>(cap||700)&&out.length)break;out.unshift(l);n+=l.length}
 return `\n\n更早的章节摘要（由远到近）：\n`+out.join('\n')}
function dayMarked(lines){let last='';return lines.map(x=>{const d=x.t?new Date(x.t):null,k=d&&!isNaN(d)?ymd(d)+' 周'+WK[d.getDay()]:'';const pre=k&&k!==last?`—— ${k} ——\n`:'';if(k)last=k;return pre+x.line}).join('\n')}

window.scMemRecall={terms,search,recallBlock,hybrid,facts,factsFor,addFacts,editFact,delFact,factsBlock,near,sumAddon,parseSum,overflowLayers,applyChapter,chaptersBlock,dayMarked,dLabel,CAP_RECALL,CAP_FACTS};
})();
