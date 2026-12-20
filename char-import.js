/* 角色导入 / 新建 / 编辑 v1
   数据：PD().archiveProfiles[] = {id,name,tag,persona,style(说话风格),background(背景),wxid,phone,avatar,avatarAuto,affinity,memories}
   入口：档案（＋ / 编辑）、聊天的「添加联系人」。对外：window.charImport.open(id|null,{onSave,addContact}) / cardHTML(c)
   酒馆卡导入需要解锁码（只存 SHA-256），解锁状态存 PD().charImportUnlocked */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const vp=document.getElementById('phoneViewport')||document.body;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const chars=()=>PD().archiveProfiles||(PD().archiveProfiles=[]);
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){console.log(t)}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const UNLOCK_HASH='834ad017e788e7dba4d161156df3b77c507fce3f85694d184d1764118f9baba6';

/* ---------- 自动生成 ---------- */
const SUR='林沈顾陆周许江苏叶程宋温秦白谢季裴贺萧夏方唐韩徐陈李张王赵孙杨吴郑何罗梁谭'.split('');
const GIV='知夏 砚 屿 然 川 北 晚 舟 遥 宁 清 野 星 辞 言 安 澈 意 棠 予 洲 念 白 雾 岚 迟 眠 initial'.split(' ').filter(x=>x!=='initial');
const GIV2='予安 时雨 星河 南乔 慕白 景行 疏桐 听澜 知意 稚鱼 以宁 闻笙 清和 青禾 云深 晚晴 怀瑾 书遥'.split(' ');
function genName(){return pick(SUR)+(Math.random()<.5?pick(GIV):pick(GIV2))}
const WXW='moon,quiet,lune,mist,ember,river,cedar,north,echo,dawn,pine,raven,sol,nox,haze,iris,cloud,wren,tide,lumen'.split(',');
function genWxid(name){const lat=(String(name||'').match(/[A-Za-z][A-Za-z ]*/)||[''])[0].trim().toLowerCase().replace(/\s+/g,'_');
  const head=lat&&lat.length<=14?lat:pick(WXW)+(Math.random()<.5?'_'+pick(WXW):'');
  const tail=Math.random()<.5?String(1+rnd(12)).padStart(2,'0')+String(1+rnd(28)).padStart(2,'0'):String(rnd(1000)).padStart(3,'0');
  return head+(Math.random()<.4?'_':'')+tail}
const PRE=['134','135','136','137','138','139','150','151','152','157','158','159','182','183','187','188','198','130','131','132','155','156','166','175','176','185','186','133','153','173','177','180','181','189','199'];
function genPhone(){const s=pick(PRE)+String(rnd(1e8)).padStart(8,'0');return s.slice(0,3)+' '+s.slice(3,7)+' '+s.slice(7)}
function fmtPhone(v){const d=String(v||'').replace(/[^\d+]/g,'');const m=d.replace(/^\+?86/,'');if(/^1\d{10}$/.test(m))return m.slice(0,3)+' '+m.slice(3,7)+' '+m.slice(7);return String(v||'').trim()}
function initialAvatar(name){const ch=(short(name).trim()[0]||'?').toUpperCase();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d9dd"/><stop offset="1" stop-color="#b9b9bf"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><text x="60" y="61" dy=".35em" text-anchor="middle" font-family="-apple-system,PingFang SC,Helvetica Neue,sans-serif" font-size="52" font-weight="500" fill="#fff">${E(ch)}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}

/* ---------- SHA-256（crypto.subtle 不可用时的后备） ---------- */
function sha256js(str){const K=[],H=[];let n=2,c=0;const isP=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};const fr=x=>(x-Math.floor(x))*4294967296|0;
  while(c<64){if(isP(n)){if(c<8)H[c]=fr(Math.pow(n,1/2));K[c]=fr(Math.pow(n,1/3));c++}n++}
  const b=new TextEncoder().encode(str),l=b.length,w=new Uint8Array(((l+9+63)>>6)<<6);w.set(b);w[l]=0x80;const bl=l*8;const dv=new DataView(w.buffer);dv.setUint32(w.length-4,bl>>>0);dv.setUint32(w.length-8,Math.floor(bl/4294967296));
  const r=(x,y)=>(x>>>y)|(x<<(32-y));const h=H.slice();
  for(let o=0;o<w.length;o+=64){const W=new Array(64);for(let i=0;i<16;i++)W[i]=dv.getUint32(o+i*4);
    for(let i=16;i<64;i++){const s0=r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3),s1=r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)|0}
    let [a,bb,cc,d,e,f,g,hh]=h;
    for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(hh+S1+ch+K[i]+W[i])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&cc)^(bb&cc),t2=(S0+mj)|0;hh=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=bb;bb=a;a=(t1+t2)|0}
    h[0]=(h[0]+a)|0;h[1]=(h[1]+bb)|0;h[2]=(h[2]+cc)|0;h[3]=(h[3]+d)|0;h[4]=(h[4]+e)|0;h[5]=(h[5]+f)|0;h[6]=(h[6]+g)|0;h[7]=(h[7]+hh)|0}
  return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
async function sha256(s){try{if(window.crypto&&crypto.subtle){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}return sha256js(s)}
const unlocked=()=>PD().charImportUnlocked===true;

/* ---------- 读文件 ---------- */
function pickFiles(accept,multiple){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept||'*/*';i.multiple=!!multiple;i.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(i);
  let done=false;i.onchange=()=>{done=true;res([...(i.files||[])]);i.remove()};window.addEventListener('focus',()=>setTimeout(()=>{if(!done&&!(i.files&&i.files.length)){res([]);i.remove()}},1500),{once:true});i.click()})}
const bad=t=>(t.match(/\uFFFD/g)||[]).length;
async function readText(f){const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);
  if(bad(t)>Math.max(2,t.length*.005)){for(const enc of ['gb18030','gbk','big5','utf-16le']){try{const g=new TextDecoder(enc).decode(buf);if(bad(g)<bad(t))t=g}catch(e){}}}
  return t.replace(/^\uFEFF/,'')}
async function unzipEntry(buf,name){const u=new Uint8Array(buf),dv=new DataView(buf);let e=-1;for(let i=u.length-22;i>=Math.max(0,u.length-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw new Error('不是有效的 DOCX');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);
  for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)break;const method=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
    const fn=new TextDecoder().decode(u.subarray(p+46,p+46+nl));
    if(fn===name){const st=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true),data=u.subarray(st,st+cs);
      if(method===0)return new TextDecoder().decode(data);
      if(method===8){if(typeof DecompressionStream==='undefined')throw new Error('这台设备不支持解析 DOCX');const out=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();return new TextDecoder().decode(out)}
      throw new Error('DOCX 压缩方式不支持')}
    p+=46+nl+xl+cl}throw new Error('DOCX 里没有正文')}
async function docxText(f){const xml=await unzipEntry(await f.arrayBuffer(),'word/document.xml');const doc=new DOMParser().parseFromString(xml,'application/xml');
  const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';const out=[];
  for(const p of doc.getElementsByTagNameNS(W,'p')){let t='';p.querySelectorAll('*').forEach(n=>{if(n.namespaceURI!==W)return;if(n.localName==='t')t+=n.textContent;else if(n.localName==='tab')t+='\t';else if(n.localName==='br')t+='\n'});out.push(t)}
  return out.join('\n').replace(/\n{3,}/g,'\n\n').trim()}
const pickStr=(o,ks)=>{for(const k of ks){const v=o&&o[k];if(typeof v==='string'&&v.trim())return v.trim()}return ''};
/* 普通文档（只收 TXT / MD / DOCX）→ {name, persona, ...明确写出的资料} */
const isCardFile=f=>{const ext=(String(f.name||'').match(/\.([^.]+)$/)||['',''])[1].toLowerCase();return ext==='json'||ext==='png'||/json|png/.test(f.type||'')};
async function readDoc(f){const name=f.name||'',ext=(name.match(/\.([^.]+)$/)||['',''])[1].toLowerCase();let base=name.replace(/\.[^.]+$/,'');
  if(ext==='json'||ext==='png')throw new Error('这是酒馆角色卡，请用「酒馆角色卡」导入');
  if(/^(jpe?g|gif|webp|heic|mp3|mp4|mov|zip|rar|7z|xlsx?|pptx?|exe|apk|pdf|doc)$/.test(ext))throw new Error(ext==='doc'?'旧版 .doc 读不了，请另存为 .docx':ext==='pdf'?'PDF 暂不支持，请复制文字到 TXT':'只支持 TXT / MD / DOCX');
  let text;
  if(ext==='docx')text=await docxText(f);
  else{text=await readText(f);if(bad(text)>text.length*.1||/[\x00-\x08\x0E-\x1F]{4,}/.test(text.slice(0,2000)))throw new Error('不是文本文件');
    if(/^\s*\{/.test(text)){try{const o=JSON.parse(text);const d=o&&o.data&&typeof o.data==='object'?o.data:o;if(d&&(d.first_mes!=null||d.mes_example!=null||o.spec)){const e=new Error('这是酒馆角色卡，请用「酒馆角色卡」导入');e.card=true;throw e}}catch(e){if(e.card)throw e}}}
  text=String(text||'').replace(/\r\n?/g,'\n').trim();if(!text)throw new Error('文件是空的');
  return Object.assign(labeled(text),{name:guessName(base,text),persona:text})}
/* 文本里明确写出的「性别：女」「生日：3月5日」这类，只取写了的，不编 */
const LB=[['gender','性别'],['age','年龄'],['birthday','生日|出生日期|出生'],['height','身高'],['city','所在城市|现居|居住地|城市'],['mbti','MBTI|mbti'],['relation','与你的关系|和你的关系|与用户的关系|关系'],
  ['callMe','对你的称呼|称呼你|对用户的称呼'],['likes','喜欢|喜好|爱好'],['dislikes','讨厌|雷点|厌恶|不喜欢'],['catchphrase','口头禅'],['tag','职业|身份']];
function labeled(text){const o={};const lines=String(text||'').split('\n').slice(0,200);
  for(const [k,re] of LB){if(o[k])continue;const rx=new RegExp('^\\s*[-*•·]?\\s*[#*【\\[]*\\s*(?:'+re+')\\s*[】\\]*]*\\s*[：:]\\s*(.+)$');
    for(const l of lines){const m=l.match(rx);if(m){const v=m[1].replace(/[*#]+$/,'').trim();if(v&&v.length<=120){o[k]=v;break}}}}
  if(o.gender)o.gender=/女/.test(o.gender)?'女':/男/.test(o.gender)?'男':o.gender.slice(0,6);
  if(o.age){const m=o.age.match(/\d{1,4}/);if(m)o.age=m[0];else delete o.age}
  if(o.height){const m=o.height.match(/\d{2,3}(?:\.\d)?/);if(m)o.height=m[0];else delete o.height}
  if(o.mbti){const m=o.mbti.toUpperCase().match(/[EI][NS][TF][JP]/);if(m)o.mbti=m[0];else delete o.mbti}
  if(o.birthday){const b=o.birthday;let y,mo,da,m;
    if((m=b.match(/(\d{4})\s*[年\-\/.]\s*(\d{1,2})\s*[月\-\/.]\s*(\d{1,2})/)))[y,mo,da]=[+m[1],+m[2],+m[3]];
    else if((m=b.match(/(\d{1,2})\s*[月\-\/.]\s*(\d{1,2})/))){mo=+m[1];da=+m[2];if(o.age){const t=new Date();y=t.getFullYear()-(+o.age)-((mo*100+da)>((t.getMonth()+1)*100+t.getDate())?1:0)}}
    delete o.birthday;if(y&&mo>=1&&mo<=12&&da>=1&&da<=31)o.birthday=y+'-'+String(mo).padStart(2,'0')+'-'+String(da).padStart(2,'0')}
  if(o.tag&&o.tag.length>20)delete o.tag;
  return o}
function guessName(base,text){const m=String(text||'').slice(0,800).match(/(?:^|\n)\s*[#*【\[]*\s*(?:姓名|名字|角色名|角色|名称|Name)\s*[】\]]*\s*[：:]\s*([^\n，。,;；（(]{1,20})/i);
  if(m)return m[1].replace(/[*#\s]+$/,'').trim();
  const f=(String(text||'').split('\n').find(x=>x.trim())||'').replace(/^#+\s*|[*【】《》「」]/g,'').trim();
  const b=String(base||'').replace(/[_\-\s]*(人设|角色卡|设定|档案|资料|profile|persona|character|card|v\d+(\.\d+)*|\(\d+\)|（\d+）)$/ig,'').replace(/^(人设|角色卡|设定)[_\-\s]*/,'').trim();
  if(b&&b.length<=16&&!/^(新建|未命名|untitled|document|文档)/i.test(b))return b;
  if(f&&f.length<=12&&!/[，。,.!?！？：:]/.test(f))return f;
  return ''}

/* ---------- 酒馆卡 ---------- */
function b64utf8(s){const bin=atob(s.replace(/\s+/g,''));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder().decode(u)}
async function pngChunks(buf){const u=new Uint8Array(buf),dv=new DataView(buf);if(dv.getUint32(0)!==0x89504e47)throw new Error('不是 PNG');const out={};let p=8;
  while(p+8<=u.length){const len=dv.getUint32(p),type=String.fromCharCode(u[p+4],u[p+5],u[p+6],u[p+7]),data=u.subarray(p+8,p+8+len);
    if(type==='tEXt'){const z=data.indexOf(0);const k=new TextDecoder('latin1').decode(data.subarray(0,z)),v=new TextDecoder('latin1').decode(data.subarray(z+1));out[k.toLowerCase()]=v}
    else if(type==='iTXt'){const z=data.indexOf(0);const k=new TextDecoder().decode(data.subarray(0,z));const comp=data[z+1];let q=z+3;q=data.indexOf(0,q)+1;q=data.indexOf(0,q)+1;let body=data.subarray(q);
      if(comp===1&&typeof DecompressionStream!=='undefined'){body=new Uint8Array(await new Response(new Blob([body]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}out[k.toLowerCase()]=new TextDecoder().decode(body)}
    if(type==='IEND')break;p+=12+len}
  return out}
async function imgToURL(blob,max){max=max||420;const url=URL.createObjectURL(blob);try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=url});
  const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const cw=Math.max(1,Math.round(im.naturalWidth*s)),ch=Math.max(1,Math.round(im.naturalHeight*s));
  const sz=Math.min(cw,ch),cv=document.createElement('canvas');cv.width=sz;cv.height=sz;cv.getContext('2d').drawImage(im,(im.naturalWidth-Math.min(im.naturalWidth,im.naturalHeight))/2,(im.naturalHeight-Math.min(im.naturalWidth,im.naturalHeight))/4,Math.min(im.naturalWidth,im.naturalHeight),Math.min(im.naturalWidth,im.naturalHeight),0,0,sz,sz);
  let o=cv.toDataURL('image/webp',.84);if(!o.startsWith('data:image/webp'))o=cv.toDataURL('image/jpeg',.86);return o}finally{URL.revokeObjectURL(url)}}
async function readCard(f){const ext=(f.name.match(/\.([^.]+)$/)||['',''])[1].toLowerCase();let o,avatar='';
  if(ext==='png'||/png/.test(f.type)){const ch=await pngChunks(await f.arrayBuffer());const raw=ch.ccv3||ch.chara;if(!raw)throw new Error('这张 PNG 里没有角色卡数据');
    try{o=JSON.parse(b64utf8(raw))}catch(e){try{o=JSON.parse(raw)}catch(e2){throw new Error('角色卡数据损坏')}}
    try{avatar=await imgToURL(f,420)}catch(e){}}
  else{try{o=JSON.parse(await readText(f))}catch(e){throw new Error('不是有效的角色卡 JSON')}}
  const d=o&&o.data&&typeof o.data==='object'&&(o.spec||o.data.name)?o.data:o;if(!d||typeof d!=='object'||!(d.name||d.char_name||d.description))throw new Error('不是酒馆角色卡');
  const nm=pickStr(d,['name','char_name']);
  const sub=s=>String(s||'').replace(/\{\{char\}\}|<BOT>/gi,nm||'角色').replace(/\{\{user\}\}|<USER>/gi,'你').trim();
  const persona=[sub(d.description||d.char_persona),d.personality?'性格：'+sub(d.personality):''].filter(Boolean).join('\n\n');
  const bg=sub(d.scenario||d.world_scenario);
  const ex=sub(d.mes_example||d.example_dialogue);
  const fm=String(d.first_mes||d.char_greeting||'').replace(/\{\{char\}\}|<BOT>/gi,nm||'角色').replace(/<USER>/gi,'{{user}}').trim();
  const style=ex?'对话示例：\n'+ex.replace(/<START>/gi,'').trim():'';
  return Object.assign(labeled(persona),{name:nm,persona,background:bg,style,greeting:fm,avatar,book:d.character_book&&d.character_book.entries?d.character_book:null,src:f.name})}
function bindBook(cid,cname,cb){if(!cb)return 0;const pd=PD();try{window.wbkEnsure&&wbkEnsure()}catch(e){}
  pd.worldbooks=Array.isArray(pd.worldbooks)?pd.worldbooks:[];pd.worldbookEntries=Array.isArray(pd.worldbookEntries)?pd.worldbookEntries:[];
  const L=(Array.isArray(cb.entries)?cb.entries:Object.values(cb.entries||{})).filter(x=>x&&typeof x==='object').sort((a,b)=>(a.insertion_order??a.order??a.display_index??0)-(b.insertion_order??b.order??b.display_index??0));
  if(!L.length)return 0;const bid='wbk_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  pd.worldbooks.unshift({id:bid,name:String(cb.name||(short(cname)+' 的世界书')).slice(0,30),scope:'char',charId:cid,enabled:true,ts:Date.now(),info:String(cb.description||'')});
  L.forEach((e,i)=>{const kw=[...(Array.isArray(e.keys)?e.keys:Array.isArray(e.key)?e.key:String(e.keys||e.key||'').split(',')),...(Array.isArray(e.secondary_keys)?e.secondary_keys:[])].map(s=>String(s).trim()).filter(Boolean);
    pd.worldbookEntries.push({id:'wb_'+Date.now().toString(36)+i+Math.random().toString(36).slice(2,5),book:bid,ord:i+1,title:String(e.comment||e.name||kw[0]||String(e.content||'').slice(0,14)||('词条 '+(i+1))).trim(),keywords:[...new Set(kw)].join(','),content:String(e.content||''),enabled:e.enabled!==false&&e.disable!==true,trigger:(e.constant===true||!kw.length)?'常驻':'关键词'})});
  try{window.wbkEnsure&&wbkEnsure()}catch(e){}return L.length}

/* ---------- 资料字段 ---------- */
const XK=['gender','birthday','age','height','city','tz','mbti','relation','callMe','remark','likes','dislikes','catchphrase','greeting'];
const MORE=['age','height','city','tz','mbti','relation','callMe','remark','likes','dislikes','catchphrase'];
const TZC=[['北京','Asia/Shanghai'],['上海','Asia/Shanghai'],['广州','Asia/Shanghai'],['深圳','Asia/Shanghai'],['杭州','Asia/Shanghai'],['成都','Asia/Shanghai'],['重庆','Asia/Shanghai'],['南京','Asia/Shanghai'],['武汉','Asia/Shanghai'],['西安','Asia/Shanghai'],['苏州','Asia/Shanghai'],['天津','Asia/Shanghai'],['长沙','Asia/Shanghai'],['厦门','Asia/Shanghai'],['青岛','Asia/Shanghai'],['大连','Asia/Shanghai'],['哈尔滨','Asia/Shanghai'],['昆明','Asia/Shanghai'],['乌鲁木齐','Asia/Urumqi'],
 ['香港','Asia/Hong_Kong'],['澳门','Asia/Macau'],['台北','Asia/Taipei'],['东京','Asia/Tokyo'],['大阪','Asia/Tokyo'],['首尔','Asia/Seoul'],['新加坡','Asia/Singapore'],['曼谷','Asia/Bangkok'],['吉隆坡','Asia/Kuala_Lumpur'],['迪拜','Asia/Dubai'],['莫斯科','Europe/Moscow'],
 ['伦敦','Europe/London'],['巴黎','Europe/Paris'],['柏林','Europe/Berlin'],['罗马','Europe/Rome'],['马德里','Europe/Madrid'],['纽约','America/New_York'],['波士顿','America/New_York'],['多伦多','America/Toronto'],['芝加哥','America/Chicago'],['洛杉矶','America/Los_Angeles'],['旧金山','America/Los_Angeles'],['西雅图','America/Los_Angeles'],['温哥华','America/Vancouver'],['悉尼','Australia/Sydney'],['墨尔本','Australia/Melbourne'],['奥克兰','Pacific/Auckland']];
const TZL=[['','自动（和你相同）'],['Asia/Shanghai','北京时间'],['Asia/Hong_Kong','香港'],['Asia/Taipei','台北'],['Asia/Tokyo','东京'],['Asia/Seoul','首尔'],['Asia/Singapore','新加坡'],['Asia/Bangkok','曼谷'],['Asia/Dubai','迪拜'],['Europe/Moscow','莫斯科'],['Europe/London','伦敦'],['Europe/Paris','巴黎 / 柏林'],['America/New_York','纽约'],['America/Chicago','芝加哥'],['America/Los_Angeles','洛杉矶'],['America/Vancouver','温哥华'],['Australia/Sydney','悉尼'],['Australia/Melbourne','墨尔本'],['Pacific/Auckland','奥克兰']];
const tzLabel=tz=>{const a=TZL.find(x=>x[0]===tz);if(a)return a[1];const b=TZC.find(x=>x[1]===tz);return b?b[0]:String(tz||'').split('/').pop().replace(/_/g,' ')};
const cityTz=city=>{const v=String(city||'').trim();if(!v)return '';const m=TZC.find(x=>v.includes(x[0]));return m?m[1]:''};
const MBTI='INTJ INTP ENTJ ENTP INFJ INFP ENFJ ENFP ISTJ ISFJ ESTJ ESFJ ISTP ISFP ESTP ESFP'.split(' ');
const RELS=['恋人','暧昧','青梅竹马','朋友','同学','同事','家人','网友','前任','陌生人'];
const ZOD=[[120,'摩羯座'],[219,'水瓶座'],[321,'双鱼座'],[420,'白羊座'],[521,'金牛座'],[622,'双子座'],[723,'巨蟹座'],[823,'狮子座'],[923,'处女座'],[1024,'天秤座'],[1123,'天蝎座'],[1222,'射手座'],[1232,'摩羯座']];
function bdParts(b){const m=String(b||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?{y:+m[1],m:+m[2],d:+m[3]}:null}
function zodiac(b){const p=bdParts(b);if(!p)return '';const v=p.m*100+p.d;for(const [lim,n] of ZOD)if(v<lim)return n;return '摩羯座'}
function today(tz){try{const s=new Intl.DateTimeFormat('en-CA',{timeZone:tz||undefined,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());const m=s.match(/(\d{4})-(\d{2})-(\d{2})/);if(m)return {y:+m[1],m:+m[2],d:+m[3]}}catch(e){}const t=new Date();return {y:t.getFullYear(),m:t.getMonth()+1,d:t.getDate()}}
function ageFrom(b,tz){const p=bdParts(b);if(!p)return '';const t=today(tz);let a=t.y-p.y-((t.m*100+t.d)<(p.m*100+p.d)?1:0);return a>=0&&a<200?a:''}
function isBday(b,tz){const p=bdParts(b);if(!p)return false;const t=today(tz);return t.m===p.m&&t.d===p.d}
const bdText=b=>{const p=bdParts(b);return p?`${p.m}月${p.d}日`:''};
const ageOf=c=>c.birthday?ageFrom(c.birthday,c.tz):(c.age||'');
const hText=h=>{h=String(h||'').trim();return /^\d+(\.\d+)?$/.test(h)?h+'cm':h};
function remarkOf(c){try{if(window.scConvo&&scConvo.remark)return scConvo.remark.get(c.id)||''}catch(e){}return c.remark||''}
/* 资料条目（展示用），每项 [标签, 值] */
function facts(c){if(!c)return {base:[],rel:[],habit:[]};const g=[];const age=ageOf(c);
  if(c.gender)g.push(['性别',c.gender]);
  if(c.birthday)g.push(['生日',bdText(c.birthday)+' · '+zodiac(c.birthday)+(isBday(c.birthday,c.tz)?' · 今天生日':'')]);
  if(age!=='')g.push(['年龄',age+' 岁']);if(c.height)g.push(['身高',hText(c.height)]);
  if(c.city||c.tz)g.push(['所在城市',[c.city,c.tz&&(!c.city||cityTz(c.city)!==c.tz)?tzLabel(c.tz)+'时间':''].filter(Boolean).join(' · ')]);
  if(c.mbti)g.push(['MBTI',c.mbti]);
  const r=[];if(c.relation)r.push(['与你的关系',c.relation]);if(c.callMe)r.push(['对你的称呼',c.callMe]);const rm=remarkOf(c);if(rm)r.push(['备注名',rm]);
  const h=[];if(c.likes)h.push(['喜欢',c.likes]);if(c.dislikes)h.push(['讨厌 / 雷点',c.dislikes]);if(c.catchphrase)h.push(['口头禅',c.catchphrase]);
  return {base:g,rel:r,habit:h}}
/* 聊天提示词里的一段（紧凑，只写填了的） */
function promptLines(c){if(!c)return '';const o=[];const age=ageOf(c);const b=[];
  if(c.gender)b.push(c.gender);if(age!=='')b.push(age+'岁');if(c.birthday)b.push('生日'+bdText(c.birthday)+'（'+zodiac(c.birthday)+'）');if(c.height)b.push('身高'+hText(c.height));if(c.city)b.push('住在'+c.city);if(c.mbti)b.push(c.mbti);
  if(b.length)o.push('你的资料：'+b.join('，')+'。');
  const r=[];if(c.relation)r.push(`你和用户的关系：${c.relation}`);if(c.callMe)r.push(`你平时称呼用户「${c.callMe}」`);const rm=remarkOf(c);if(rm)r.push(`用户给你的备注是「${rm}」`);
  if(r.length)o.push(r.join('；')+'。');
  const h=[];if(c.likes)h.push('喜欢：'+c.likes);if(c.dislikes)h.push('讨厌/雷点（碰到会不高兴）：'+c.dislikes);if(c.catchphrase)h.push('口头禅（偶尔自然带出，别每句都用）：'+c.catchphrase);
  if(h.length)o.push(h.join('；')+'。');
  if(c.birthday&&isBday(c.birthday,c.tz))o.push('今天是你的生日。');
  return o.length?'\n'+o.join('\n'):''}

/* ---------- 图标 ---------- */
const IC={doc:'<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  unlock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"/>',card:'<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.8"/><path d="M7.5 17.5c.8-2.2 2.5-3.3 4.5-3.3s3.7 1.1 4.5 3.3"/>',
  chev:'<path d="M10 7l5 5-5 5"/>',cam:'<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13.2" r="3.3"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',spark:'<path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.6 2.6M14.9 14.9l2.6 2.6M6.5 17.5l2.6-2.6M14.9 9.1l2.6-2.6"/>'};
const ic=(k,c)=>`<svg class="cim-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

/* ---------- 表单 ---------- */
let OPEN=null;
function open(id,opt){opt=opt||{};close(true);const c=id?chars().find(x=>x.id===id):null;
  const d={name:c?c.name||'':'',tag:c?c.tag||'':'',persona:c?c.persona||'':'',style:c?c.style||'':'',background:c?c.background||'':'',wxid:c?c.wxid||'':'',phone:c?c.phone||'':'',avatar:c&&!c.avatarAuto?c.avatar||'':'',book:null,src:''};
  XK.forEach(k=>d[k]=c&&c[k]!=null?String(c[k]):'');if(c)d.remark=remarkOf(c);const remark0=d.remark;
  if(c&&!d.wxid){try{if(window.scShell&&scShell.wx)d.wxidShown=scShell.wx(c.id).wxid}catch(e){}}
  const f=(k,label,ph,extra)=>`<label class="cim-f"><span>${label}</span><input data-k="${k}" placeholder="${E(ph||'可留空')}" autocomplete="off" ${extra||''}></label>`;
  const w=document.createElement('div');w.className='cim-wrap';w.innerHTML=`<div class="cim-mask"></div><section class="cim-sheet" role="dialog" aria-label="${c?'编辑角色':'新建角色'}">
    <header class="cim-hd"><button type="button" class="cim-tb" data-x>取消</button><b>${c?'编辑角色':'新建角色'}</b><button type="button" class="cim-tb b" data-ok>${c?'完成':'保存'}</button></header>
    <div class="cim-body">
      <div class="cim-avbox"><button type="button" class="cim-av" data-av aria-label="选择头像"></button><button type="button" class="cim-avt" data-av>${d.avatar?'更换头像':'选择头像'}</button><button type="button" class="cim-avrm" data-avrm ${d.avatar?'':'hidden'}>移除</button></div>
      <div class="cim-sec">导入</div>
      <div class="cim-grp">
        <button type="button" class="cim-row" data-imp>${ic('doc','lead')}<span class="t"><b>文档导入</b><small>TXT · MD · DOCX，内容填进人设</small></span>${ic('chev','ch')}</button>
        <button type="button" class="cim-row" data-tav>${ic('card','lead')}<span class="t"><b>酒馆角色卡</b><small data-tavs>${unlocked()?'PNG / JSON 角色卡，自动拆分到各栏':'PNG / JSON · 需要找作者/管理员解锁'}</small></span><span class="cim-lock" data-lock>${ic(unlocked()?'unlock':'lock')}</span>${ic('chev','ch')}</button>
      </div>
      ${c&&window.SCCard?`<div class="cim-grp cim-scg"><button type="button" class="cim-row" data-scexp>${ic('card','lead')}<span class="t"><b>导出为卡片</b><small>按已保存的资料生成 Stratum Clausum PNG 角色卡</small></span>${ic('chev','ch')}</button></div>`:''}
      <p class="cim-note" data-note hidden></p>
      <div class="cim-sec">基本资料</div>
      <div class="cim-grp">
        ${f('name','名字','留空自动生成','maxlength="30"')}
        ${f('wxid','微信号',d.wxidShown?d.wxidShown:'留空自动生成','maxlength="24" autocapitalize="off" spellcheck="false"')}
        ${f('phone','电话号码','留空自动生成','maxlength="20" inputmode="tel"')}
        ${f('tag','职业/身份','例如：大学生、守夜人','maxlength="20"')}
        <div class="cim-f"><span>性别</span><div class="cim-seg" data-seg>${['女','男','其他'].map(x=>`<button type="button" data-g="${x}">${x}</button>`).join('')}</div></div>
        <label class="cim-f cim-date"><span>生日</span><em data-bdv></em><small data-bdx></small><button type="button" class="cim-clr" data-bdc aria-label="清除生日" hidden>${ic('x')}</button><input type="date" data-k="birthday" max="2100-12-31" aria-label="生日"></label>
      </div>
      <button type="button" class="cim-more" data-more aria-expanded="false"><span><b>更多资料</b><small data-morex>年龄、城市、关系、喜好、口头禅…</small></span>${ic('chev','ch')}</button>
      <div class="cim-morebox" data-morebox hidden>
        <div class="cim-sec">基本资料 · 补充</div>
        <div class="cim-grp">
          ${f('age','年龄','可留空','inputmode="numeric" maxlength="4"')}
          <label class="cim-f"><span>身高</span><input data-k="height" placeholder="可留空" inputmode="decimal" maxlength="8" autocomplete="off"><i class="cim-unit">cm</i></label>
          ${f('city','所在城市','例如：上海','maxlength="20"')}
          <label class="cim-f"><span>时区</span><select data-k="tz" aria-label="时区">${TZL.map(x=>`<option value="${x[0]}">${E(x[1])}</option>`).join('')}</select>${ic('chev','ch sel')}</label>
          <label class="cim-f"><span>MBTI</span><select data-k="mbti" aria-label="MBTI"><option value="">不设</option>${MBTI.map(x=>`<option>${x}</option>`).join('')}</select>${ic('chev','ch sel')}</label>
        </div>
        <div class="cim-sec">关系</div>
        <div class="cim-grp">
          ${f('relation','与你的关系','例如：恋人','maxlength="20"')}
          <div class="cim-chips" data-chips>${RELS.map(x=>`<button type="button" data-r="${x}">${x}</button>`).join('')}</div>
          ${f('callMe','对你的称呼','TA 怎么叫你，例如：阿夏','maxlength="20"')}
          ${f('remark','备注名','你给 TA 的备注，只有你看得到','maxlength="20"')}
        </div>
        <div class="cim-sec">习惯与喜好</div>
        <div class="cim-grp">
          ${f('likes','喜欢','例如：猫、雨天、黑咖啡','maxlength="200"')}
          ${f('dislikes','讨厌/雷点','例如：被放鸽子','maxlength="200"')}
          ${f('catchphrase','口头禅','例如：“行吧。”','maxlength="80"')}
        </div>
      </div>
      <div class="cim-sec">人设<em data-cnt></em></div>
      <div class="cim-grp"><textarea class="cim-ta big" data-k="persona" rows="7" placeholder="性格、经历、和你的故事……&#10;留空会用一段默认人设；导入的文件也会填在这里"></textarea></div>
      <div class="cim-sec">说话风格</div>
      <div class="cim-grp"><textarea class="cim-ta" data-k="style" rows="3" placeholder="可留空。例如：句子短，常用省略号，不爱用表情"></textarea></div>
      <div class="cim-sec">背景</div>
      <div class="cim-grp"><textarea class="cim-ta" data-k="background" rows="3" placeholder="可留空。例如：故事发生的城市、时代、你们怎么认识的"></textarea></div>
      <div class="cim-sec">开场白</div>
      <div class="cim-grp"><textarea class="cim-ta" data-k="greeting" rows="3" placeholder="可留空。第一次打开聊天时，TA 发来的第一条消息"></textarea></div>
      <p class="cim-foot">名字、微信号、电话留空时会自动生成，其余留空就不写进设定；没有头像时用名字首字做灰色头像。</p>
    </div></section>`;
  vp.appendChild(w);OPEN=w;
  const $=s=>w.querySelector(s),$$=s=>[...w.querySelectorAll(s)];
  let tzManual=!!d.tz&&d.tz!==cityTz(d.city);
  $$('[data-k]').forEach(el=>{el.value=d[el.dataset.k]||'';const ev=el.tagName==='SELECT'||el.type==='date'?'change':'input';
    el.addEventListener(ev,()=>{const k=el.dataset.k;d[k]=el.value;if(k==='name')drawAv();if(k==='persona')cnt();if(k==='birthday')drawBd();if(k==='relation')drawChips();
      if(k==='tz')tzManual=!!el.value;if(MORE.includes(k)&&!$('[data-morebox]').hidden)setMore(true);if(k==='city'&&!tzManual){const z=cityTz(el.value);d.tz=z;$('[data-k=tz]').value=z}});
    if(ev==='change'&&el.type==='date')el.addEventListener('input',()=>{d.birthday=el.value;drawBd()})});
  const cnt=()=>{const n=String(d.persona||'').length;$('[data-cnt]').textContent=n?n+' 字':''};cnt();
  function drawAv(){const a=$('.cim-av');if(d.avatar){a.style.backgroundImage=`url("${d.avatar}")`;a.innerHTML='';a.classList.add('img')}else{a.style.backgroundImage='';a.classList.remove('img');const ch=short(d.name).trim()[0];a.innerHTML=ch?`<b>${E(ch.toUpperCase())}</b>`:ic('cam','cam')}
    $('.cim-avt').textContent=d.avatar?'更换头像':'选择头像';$('[data-avrm]').hidden=!d.avatar}
  function drawSeg(){$$('[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===d.gender))}
  function drawChips(){$$('[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.r===String(d.relation||'').trim()))}
  function drawBd(){const has=!!bdParts(d.birthday);$('[data-bdv]').textContent=has?bdParts(d.birthday).y+'年'+bdText(d.birthday):'未设置';$('[data-bdv]').classList.toggle('ph',!has);
    const a=has?ageFrom(d.birthday,d.tz):'';$('[data-bdx]').textContent=has?[zodiac(d.birthday),a!==''?a+' 岁':'',isBday(d.birthday,d.tz)?'今天生日':''].filter(Boolean).join(' · '):'';$('[data-bdc]').hidden=!has;
    const ag=$('[data-k=age]');if(has){ag.value=a===''?'':a;ag.disabled=true;ag.placeholder='';ag.closest('.cim-f').classList.add('auto')}else{ag.disabled=false;ag.value=d.age||'';ag.placeholder='可留空';ag.closest('.cim-f').classList.remove('auto')}}
  const anyMore=()=>MORE.some(k=>String(d[k]||'').trim());
  function setMore(on){$('[data-morebox]').hidden=!on;$('[data-more]').classList.toggle('open',on);$('[data-more]').setAttribute('aria-expanded',on?'true':'false');
    const n=MORE.filter(k=>String(d[k]||'').trim()&&k!=='tz').length;$('[data-morex]').textContent=n?`已填 ${n} 项`:'年龄、城市、关系、喜好、口头禅…'}
  drawAv();drawSeg();drawChips();drawBd();setMore(anyMore());
  $$('[data-g]').forEach(b=>b.onclick=()=>{d.gender=d.gender===b.dataset.g?'':b.dataset.g;drawSeg()});
  $$('[data-r]').forEach(b=>b.onclick=()=>{d.relation=String(d.relation||'').trim()===b.dataset.r?'':b.dataset.r;$('[data-k=relation]').value=d.relation;drawChips()});
  $('[data-more]').onclick=()=>setMore($('[data-morebox]').hidden);
  const bdi=$('[data-k=birthday]');$('.cim-date').addEventListener('click',e=>{if(e.target.closest('[data-bdc]'))return;try{if(bdi.showPicker){e.preventDefault();bdi.showPicker()}}catch(_){}});
  $('[data-bdc]').onclick=e=>{e.preventDefault();e.stopPropagation();d.birthday='';bdi.value='';drawBd()};
  const note=t=>{const n=$('[data-note]');n.hidden=!t;n.textContent=t||''};
  const fill=(r,mode)=>{['name','persona','style','background','tag','greeting'].forEach(k=>{if(r[k]==null||r[k]==='')return;if(k==='persona'&&mode==='append'&&d.persona.trim())d.persona=d.persona.replace(/\s+$/,'')+'\n\n'+r[k];else if((k==='name'||k==='tag')&&mode==='append'&&d[k].trim())return;else d[k]=r[k]});
    XK.forEach(k=>{if(k==='greeting')return;if(r[k]&&!String(d[k]||'').trim())d[k]=String(r[k])});if(r.city&&!d.tz&&!tzManual)d.tz=cityTz(r.city);
    if(r.avatar)d.avatar=r.avatar;$$('[data-k]').forEach(el=>el.value=d[el.dataset.k]||'');drawAv();cnt();drawSeg();drawChips();drawBd();if(anyMore())setMore(true)};
  $$('[data-av]').forEach(b=>b.onclick=async()=>{const fs=await pickFiles('image/*',false);if(!fs.length)return;try{d.avatar=await imgToURL(fs[0],420);drawAv()}catch(e){toast('这张图片读不了，换一张试试')}});
  $('[data-avrm]').onclick=()=>{d.avatar='';drawAv()};
  $('[data-x]').onclick=()=>close();$('.cim-mask').onclick=()=>close();
  const tavOn=()=>{$('[data-tavs]').textContent='PNG / JSON 角色卡，自动拆分到各栏';$('[data-lock]').innerHTML=ic('unlock')};
  async function loadCard(file,extra){try{const r=await readCard(file);fill(r,'replace');d.book=r.book;d.src=r.src;
      note(`已导入酒馆卡「${r.name||file.name}」${r.greeting?'，含开场白':''}${r.book?'，附带世界书 '+((r.book.entries&&(r.book.entries.length||Object.keys(r.book.entries).length))||0)+' 条，保存后绑定到这个角色':''}${extra||''}`)}catch(e){toast(e.message||'角色卡读取失败')}}
  /* 角色卡文件（不管从哪个入口选的）都走酒馆卡：未解锁先弹解锁 */
  function cardRoute(files,extra){const f0=files[0],more=files.length>1?`（只读取了第一张，其余 ${files.length-1} 张请单独导入）`:'';
    if(!unlocked())return lockDialog(()=>{tavOn();loadCard(f0,more+(extra||''))},`「${f0.name}」是酒馆角色卡（PNG / JSON），不能当普通文档导入。`);
    loadCard(f0,more+(extra||''))}
  /* 本手机自己的 PNG 卡片（sclausum）：不用解锁，直接按卡片种类导入 */
  async function scTake(fs){if(!window.SCCard)return {rest:fs,got:null};const rest=[];let got=null;
    for(const f of fs){let r=null;if(SCCard.isPng(f)){try{r=await SCCard.import(f,{from:'char'})}catch(e){r={kind:'error'}}}if(r){if(!got||r.kind==='character')got=r}else rest.push(f)}
    if(got&&got.kind==='character'&&got.char){close(true);done(opt,got.char,[got.char])}return {rest,got}}
  const scExp=$('[data-scexp]');if(scExp)scExp.onclick=()=>SCCard.exportCharacter(c.id);
  $('[data-imp]').onclick=async()=>{let fs=await pickFiles('.txt,.md,.markdown,.text,.docx,.png,text/plain,text/markdown,image/png,application/vnd.openxmlformats-officedocument.wordprocessingml.document',true);if(!fs.length)return;
    const sc=await scTake(fs);if(sc.got&&(sc.got.kind==='character'||!sc.rest.length))return;fs=sc.rest;if(!fs.length)return;
    const cards=fs.filter(isCardFile),docs=fs.filter(x=>!isCardFile(x));
    const ok=[],fail=[];for(const f of docs){try{ok.push({...(await readDoc(f)),file:f.name})}catch(e){if(e.card)cards.push(f);else fail.push(f.name+'（'+(e.message||'读取失败')+'）')}}
    if(cards.length&&!ok.length){if(fail.length)toast('跳过 '+fail.length+' 个文件');return cardRoute(cards)}
    if(!ok.length)return toast(fail[0]?'没读到内容：'+fail[0]:'没读到内容');
    const tail=(fail.length?` · 跳过 ${fail.length} 个`:'')+(cards.length?` · ${cards.length} 个角色卡请用「酒馆角色卡」导入`:'');
    const got=r=>{const n=XK.filter(k=>r[k]).length;return n?`，并识别出 ${n} 项资料`:''};
    if(ok.length===1){fill(ok[0],c?'append':'replace');note(`已读取「${ok[0].file}」${String(ok[0].persona).length} 字到人设${ok[0].name?'，名字猜测为「'+ok[0].name+'」，可以改':''}${got(ok[0])}${tail}`);return}
    choose(`选了 ${ok.length} 个文件`,c?[['合并进这个角色的人设','m']]:[['每个文件一个角色','each'],['合并成一个角色','m']],v=>{
      if(v==='m'){fill(Object.assign({},...ok.slice().reverse(),{name:ok[0].name,persona:ok.map(x=>(ok.length>1?`【${x.file}】\n`:'')+x.persona).join('\n\n')}),c?'append':'replace');note(`已合并 ${ok.length} 个文件到人设${tail}`)}
      else{const made=ok.map(x=>commit(null,Object.assign({},x),opt));close(true);toast(`已新建 ${made.length} 个角色${tail}`);done(opt,made[made.length-1],made)}})};
  $('[data-tav]').onclick=async()=>{const fs=await pickFiles('.png,.json,image/png,application/json',false);if(!fs.length)return;
    const sc=await scTake(fs);if(sc.got||!sc.rest.length)return;cardRoute(sc.rest)};
  $('[data-ok]').onclick=()=>{d.remark0=remark0;const nc=commit(c,d,opt);close();toast(c?'已保存':`已创建角色「${short(nc.name)}」`);done(opt,nc,[nc])};
  requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));
  return w}
function done(opt,c,all){try{if(opt.addContact&&window.scShell){(all||[c]).forEach(x=>scShell.addContact(x.id))}}catch(e){}
  try{window.scShell&&scShell.refresh&&scShell.isOpen&&scShell.isOpen()&&scShell.refresh()}catch(e){}
  try{window.dispatchEvent(new CustomEvent('char-import-save',{detail:{charId:c.id}}))}catch(e){}
  if(typeof opt.onSave==='function'){try{opt.onSave(c,all)}catch(e){console.error(e)}}
  else{try{if(typeof currentModuleId!=='undefined'&&currentModuleId==='archive'&&document.getElementById('moduleApp').classList.contains('open'))window.renderModuleView('archive')}catch(e){}}}
function commit(c,d,opt){const L=chars();const t=s=>String(s==null?'':s).trim();const isNew=!c;
  if(!c){c={id:'ar_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),affinity:50,memories:[]};L.push(c)}
  const oldName=c.name;c.name=t(d.name)||oldName||genName();c.tag=t(d.tag);if(!c.tag)delete c.tag;
  c.persona=t(d.persona)||c.persona||'温柔安静的陪伴者。';c.style=t(d.style);c.background=t(d.background);
  let wid=t(d.wxid).replace(/\s+/g,'_');if(!wid){let w0='';try{if(!isNew&&window.scShell)w0=scShell.wx(c.id).wxid}catch(e){}wid=w0||genWxid(c.name)}c.wxid=wid;
  c.phone=fmtPhone(d.phone)||c.phone||genPhone();
  XK.forEach(k=>{if(d[k]===undefined)return;let v=t(d[k]);if(k==='age'){v=v.replace(/[^\d]/g,'');if(c.birthday||t(d.birthday))v=''}if(k==='height')v=v.replace(/\s*(cm|厘米|CM)$/,'');if(v)c[k]=v;else delete c[k]});
  if(d.remark!==undefined&&t(d.remark)!==t(d.remark0)){try{if(window.scConvo&&scConvo.remark)scConvo.remark.set(c.id,t(d.remark))}catch(e){}}
  if(d.avatar){c.avatar=d.avatar;delete c.avatarAuto}else if(!c.avatar||c.avatarAuto||d.avatar===''){c.avatar=initialAvatar(c.name);c.avatarAuto=true}
  try{const sd=window.scShell&&scShell.data&&scShell.data();if(sd&&sd.wx&&sd.wx[c.id]){sd.wx[c.id].wxid=c.wxid;if(oldName!==c.name)sd.wx[c.id].wxname=short(c.name)}}catch(e){}
  if(d.book){const n=bindBook(c.id,c.name,d.book);d.book=null;if(n)setTimeout(()=>toast(`世界书 ${n} 条已绑定到「${short(c.name)}」`),900)}
  if(!PD().activeCharId)PD().activeCharId=c.id;save();return c}
function close(now){const w=OPEN;OPEN=null;if(!w)return;if(now){w.remove();return}w.classList.remove('on');setTimeout(()=>w.remove(),320)}

/* ---------- 选择 / 解锁 弹窗 ---------- */
function choose(title,opts,cb){const w=document.createElement('div');w.className='cim-alertwrap';
  w.innerHTML=`<div class="cim-amask"></div><div class="cim-acts"><div class="cim-actg"><p>${E(title)}</p>${opts.map(o=>`<button type="button" data-v="${E(o[1])}">${E(o[0])}</button>`).join('')}</div><div class="cim-actg"><button type="button" class="b" data-c>取消</button></div></div>`;
  vp.appendChild(w);requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));const x=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),280)};
  w.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{x();cb(b.dataset.v)});w.querySelector('[data-c]').onclick=x;w.querySelector('.cim-amask').onclick=x}
function lockDialog(onOk,why){const w=document.createElement('div');w.className='cim-alertwrap center';
  w.innerHTML=`<div class="cim-amask"></div><div class="cim-alert" role="alertdialog" aria-label="酒馆卡导入已锁定"><div class="cim-alk">${ic('lock')}</div><b>酒馆卡导入已锁定</b><p>${why?E(why)+'<br>':''}这个功能需要找作者/管理员解锁。<br>请向作者/管理员获取解锁码。</p>
    <input class="cim-code" maxlength="16" placeholder="输入解锁码" autocomplete="off" autocapitalize="characters" spellcheck="false"><small class="cim-err" hidden>解锁码不正确</small>
    <div class="cim-abtn"><button type="button" data-c>取消</button><button type="button" class="b" data-u>解锁</button></div></div>`;
  vp.appendChild(w);requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));const inp=w.querySelector('.cim-code'),err=w.querySelector('.cim-err'),al=w.querySelector('.cim-alert');
  const x=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),260)};
  const go=async()=>{const v=inp.value.replace(/\s+/g,'').toUpperCase();if(!v){inp.focus();return}
    if(await sha256(v)===UNLOCK_HASH){PD().charImportUnlocked=true;save();x();toast('酒馆卡导入已解锁');setTimeout(onOk,300)}
    else{err.hidden=false;al.classList.remove('shake');void al.offsetWidth;al.classList.add('shake');inp.select()}};
  w.querySelector('[data-u]').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};inp.oninput=()=>err.hidden=true;w.querySelector('[data-c]').onclick=x;
  setTimeout(()=>{try{inp.focus()}catch(e){}},280)}

/* ---------- 档案卡片补充 ---------- */
function cardHTML(c){if(!c)return '';const row=(k,v,pre)=>v?`<div class="axr-fld"><i>${k}</i><p${pre?' class="cim-pre"':''}>${E(v)}</p></div>`:'';
  let wid=c.wxid;try{if(!wid&&window.scShell)wid=scShell.wx(c.id).wxid}catch(e){}
  const F=facts(c),grp=L=>L.length?`<div class="axr-group">${L.map(x=>row(x[0],x[1])).join('')}</div>`:'';
  const a=row('微信号',wid)+row('电话',c.phone),b=row('说话风格',c.style,1)+row('背景',c.background,1)+row('开场白',c.greeting,1);
  return grp(F.base)+grp(F.rel)+grp(F.habit)+(a?`<div class="axr-group">${a}</div>`:'')+(b?`<div class="axr-group">${b}</div>`:'')}
/* 聊天通讯录名片：几行要紧的 */
function kvHTML(c){if(!c)return '';const F=facts(c);const pick=[...F.base.filter(x=>x[0]==='生日'||x[0]==='所在城市'),...F.rel.filter(x=>x[0]==='与你的关系')];
  return pick.map(x=>`<div class="ccs-kv"><span>${E(x[0]==='与你的关系'?'关系':x[0]==='所在城市'?'城市':x[0])}</span><b>${E(x[1])}</b></div>`).join('')}
/* 聊天设置里的角色卡：资料一张卡 */
function chatCardHTML(c){if(!c)return '';const F=facts(c);const L=[...F.base,...F.rel,...F.habit];let h=L.length?`<div class="scv-card2"><h6>Profile · 资料</h6>${E(L.map(x=>x[0]+'　'+x[1]).join('\n'))}</div>`:'';
  if(c.greeting)h+=`<div class="scv-card2"><h6>Opening · 开场白</h6>${E(c.greeting)}</div>`;return h}

window.charImport={open,close:()=>close(),cardHTML,kvHTML,chatCardHTML,promptLines,facts,KEYS:XK.concat(['avatarAuto','wxname']),zodiac,ageFrom,isBirthday:isBday,labeled,genName,genWxid,genPhone,initialAvatar,readDoc,readCard,isUnlocked:unlocked};

/* 旧版档案页的「+ 角色」也走新表单 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#addCharBtn');if(!b)return;e.stopImmediatePropagation();e.preventDefault();open(null)},true);
})();
