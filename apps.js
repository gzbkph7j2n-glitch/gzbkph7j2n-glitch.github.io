/* 应用 v2 · 用户应用商店 / 启动器
   「应用」只放其他用户自己做的小应用：从 .html / .zip（index.html + manifest.json）/ 应用卡片 PNG（tEXt 'sclausum'，kind:'app'）/ 链接 安装。
   每个应用在手机里全屏、沙盒 iframe（allow-scripts allow-forms）运行，通过 postMessage 小桥 window.SC 访问有限能力，见 docs/apps-sdk.md。
   原来「应用」里的 待办 / 计算器 / 今日签 / 专注 / 记账 已搬到第二页，入口 openModuleApp('todo'|'calc'|'fortune'|'focus'|'ledger')。
   数据：元数据 appData.partitionsData.userApps；应用自己的存储 appData.partitionsData.userAppData[id]；应用源码存 IndexedDB 'sc-user-apps'（太大放不进 localStorage）。 */
(function(){
'use strict';
if(window.scApps&&window.scApps.__v)return;
if(typeof appData==='undefined'||typeof window.renderModuleView!=='function')return;
const appEl=document.getElementById('moduleApp'),box=document.getElementById('modContainer'),pv=document.getElementById('phoneViewport');
if(!appEl||!box)return;

/* ---------- 小工具 ---------- */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const toast=t=>{try{showToast(t)}catch(e){}};
const cur=()=>{try{return currentModuleId}catch(e){return null}};
const uid=()=>'ua_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const isNight=()=>!!(pv&&pv.classList.contains('night-mode'));
const kb=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(n<10240?1:0)+' KB':(n/1048576).toFixed(1)+' MB';
const fmtD=t=>{const d=new Date(t);return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`};
const apps=()=>{const L=PD().userApps;if(Array.isArray(L))return L;return PD().userApps=[]};
const appData_=()=>PD().userAppData||(PD().userAppData={});
const byId=id=>apps().find(a=>a.id===id);
const MAX_HTML=4*1048576,MAX_STORE=256*1024;
const TOOLS={todo:'todo',calc:'calc',fortune:'fortune',focus:'focus',ledger:'ledger'};
const BUILTIN=['chat','forum','archive','shop','peek','worldbook','sms','takeout','map','apps',...Object.keys(TOOLS)];

const IC={
  back:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  more:'<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  card:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 16h7M8.5 19h4"/><circle cx="12" cy="9.5" r="3"/>',
  book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
  user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  users:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.7-3.2 2.9-4.8 5.5-4.8s4.8 1.6 5.5 4.8"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M17 14.4c2 .5 3.2 2 3.6 4.6"/>',
  disk:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.7M12 16.8v.01"/>',
  shield:'<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/>',
  chev:'<path d="M9 5l7 7-7 7"/>',reload:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
  share:'<path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M6 11H5v9h14v-9h-1"/>',trash:'<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>',
  grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
  globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'
};
const ic=(k,c='apx-i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

const PERM={
  user:{n:'你的昵称和头像',d:'读取你在这台手机上的昵称与头像',i:'user'},
  characters:{n:'角色名单',d:'读取角色的名字、头像和基本资料；不含人设、记忆与聊天记录',i:'users'},
  storage:{n:'本机存储',d:'在这台手机里保存自己的数据，每个应用独立，最多 256 KB',i:'disk',always:true},
  ai:{n:'使用 AI',d:'用你在设置里填写的聊天 API 发请求，每次都会消耗你的额度；第一次使用时会再问你',i:'spark'}
};
const permList=a=>{const L=[...new Set(['storage',...(a.permissions||[])])];return L};

/* ---------- 应用源码：IndexedDB ---------- */
let dbP=null;
function idb(){if(dbP)return dbP;dbP=new Promise((res,rej)=>{try{const r=indexedDB.open('sc-user-apps',1);r.onupgradeneeded=()=>r.result.createObjectStore('src');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});dbP.catch(()=>{dbP=null});return dbP}
async function srcPut(id,v){try{const db=await idb();await new Promise((res,rej)=>{const t=db.transaction('src','readwrite');t.objectStore('src').put(v,id);t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)});return true}catch(e){const a=byId(id);if(a&&v.length<300000){a._src=v;save();return true}throw new Error('存储空间不足，装不下这个应用')}}
async function srcGet(id){const a=byId(id);if(a&&a._src)return a._src;try{const db=await idb();return await new Promise((res,rej)=>{const t=db.transaction('src','readonly');const q=t.objectStore('src').get(id);q.onsuccess=()=>res(q.result||'');q.onerror=()=>rej(q.error)})}catch(e){return ''}}
async function srcDel(id){try{const db=await idb();await new Promise(res=>{const t=db.transaction('src','readwrite');t.objectStore('src').delete(id);t.oncomplete=res;t.onerror=res})}catch(e){}}

/* ---------- 二进制 / PNG 卡片 / ZIP ---------- */
async function pipe(u,stream){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(stream)).arrayBuffer())}
function u8b64(u){let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
function b64u8(s){const b=atob(String(s).replace(/\s+/g,''));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xffffffff)>>>0}
function pngChunks(u){if(u.length<8||u[0]!==0x89||u[1]!==0x50||u[2]!==0x4e||u[3]!==0x47)return null;const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);const out=[];let p=8;
  while(p+12<=u.length){const len=dv.getUint32(p),type=String.fromCharCode(u[p+4],u[p+5],u[p+6],u[p+7]);out.push({type,off:p,len,data:u.subarray(p+8,p+8+len)});p+=12+len;if(type==='IEND')break}return out}
async function readCardText(u){const C=pngChunks(u);if(!C)return null;
  for(const c of C){const d=c.data;
    if(c.type==='tEXt'){const z=d.indexOf(0);if(z<0)continue;if(new TextDecoder('latin1').decode(d.subarray(0,z))!=='sclausum')continue;return new TextDecoder('latin1').decode(d.subarray(z+1))}
    if(c.type==='iTXt'){const z=d.indexOf(0);if(z<0||new TextDecoder().decode(d.subarray(0,z))!=='sclausum')continue;const comp=d[z+1];let q=z+3;q=d.indexOf(0,q)+1;q=d.indexOf(0,q)+1;let body=d.subarray(q);
      if(comp===1)body=await pipe(body,new DecompressionStream('deflate'));return new TextDecoder().decode(body)}}
  return null}
async function decodeCard(text){text=String(text||'').trim();let u;
  if(text.startsWith('SC1:z:')){if(typeof DecompressionStream==='undefined')throw new Error('这个浏览器太旧，读不了压缩卡片');u=await pipe(b64u8(text.slice(6)),new DecompressionStream('deflate'))}
  else if(text.startsWith('SC1:j:'))u=b64u8(text.slice(6));else if(text.startsWith('{'))return JSON.parse(text);else u=b64u8(text);
  return JSON.parse(new TextDecoder().decode(u))}
async function encodeCard(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));
  if(typeof CompressionStream!=='undefined'){try{const z=await pipe(raw,new CompressionStream('deflate'));if(z.length<raw.length)return 'SC1:z:'+u8b64(z)}catch(e){}}
  return 'SC1:j:'+u8b64(raw)}
function textChunk(key,val){const k=new TextEncoder().encode(key),v=new TextEncoder().encode(val);const body=new Uint8Array(4+k.length+1+v.length);
  body.set([0x74,0x45,0x58,0x74],0);body.set(k,4);body[4+k.length]=0;body.set(v,5+k.length);
  const out=new Uint8Array(12+k.length+1+v.length),dv=new DataView(out.buffer);dv.setUint32(0,k.length+1+v.length);out.set(body,4);dv.setUint32(out.length-4,crc32(body));return out}
async function embedText(pngBlob,text){const u=new Uint8Array(await pngBlob.arrayBuffer());const C=pngChunks(u);const iend=C.find(c=>c.type==='IEND');
  const ch=textChunk('sclausum',text);const out=new Uint8Array(u.length+ch.length);out.set(u.subarray(0,iend.off),0);out.set(ch,iend.off);out.set(u.subarray(iend.off),iend.off+ch.length);return new Blob([out],{type:'image/png'})}

async function unzip(u8){const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);let e=-1;
  for(let i=u8.length-22;i>=Math.max(0,u8.length-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('ZIP 文件损坏');const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={};let total=0;
  for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)break;
    const method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),usize=dv.getUint32(p+24,true),nlen=dv.getUint16(p+28,true),xlen=dv.getUint16(p+30,true),clen=dv.getUint16(p+32,true),loff=dv.getUint32(p+42,true);
    const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nlen));p+=46+nlen+xlen+clen;
    if(name.endsWith('/')||/(^|\/)(__MACOSX|\.DS_Store)/.test(name))continue;total+=usize;if(total>12*1048576)throw new Error('ZIP 解压后超过 12 MB，太大了');
    const start=loff+30+dv.getUint16(loff+26,true)+dv.getUint16(loff+28,true);files[name]={method,data:u8.subarray(start,start+csize)}}
  return files}
async function inflate(f){if(f.method===0)return f.data;if(f.method===8){if(typeof DecompressionStream==='undefined')throw new Error('这个浏览器太旧，解不开 ZIP');return pipe(f.data,new DecompressionStream('deflate-raw'))}throw new Error('不支持的 ZIP 压缩方式')}
const MIME={html:'text/html',htm:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',json:'application/json',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',mp3:'audio/mpeg',ogg:'audio/ogg',wav:'audio/wav',m4a:'audio/mp4',mp4:'video/mp4',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf',txt:'text/plain'};
const mimeOf=n=>MIME[(n.split('.').pop()||'').toLowerCase()]||'application/octet-stream';
function joinPath(base,rel){if(/^([a-z]+:|\/\/|#|data:)/i.test(rel))return null;rel=rel.split(/[?#]/)[0];const parts=(rel.startsWith('/')?[]:base.split('/').slice(0,-1));
  rel.replace(/^\//,'').split('/').forEach(s=>{if(s==='..')parts.pop();else if(s&&s!=='.')parts.push(s)});return parts.join('/')}
async function fromZip(u8){const raw=await unzip(u8);const names=Object.keys(raw);
  const idx=names.filter(n=>/(^|\/)index\.html?$/i.test(n)).sort((a,b)=>a.split('/').length-b.split('/').length)[0];if(!idx)throw new Error('ZIP 里没有 index.html');
  const root=idx.includes('/')?idx.slice(0,idx.lastIndexOf('/')+1):'';const F={};
  for(const n of names){if(!n.startsWith(root))continue;F[n.slice(root.length)]=raw[n]}
  const txt=async n=>new TextDecoder().decode(await inflate(F[n]));const bin=async n=>await inflate(F[n]);
  const dataUrl=async n=>`data:${mimeOf(n)};base64,${u8b64(await bin(n))}`;
  let man={};const mn=Object.keys(F).find(n=>/^manifest\.json$/i.test(n));if(mn){try{man=JSON.parse(await txt(mn))}catch(e){throw new Error('manifest.json 格式不对')}}
  const indexName=idx.slice(root.length);let html=await txt(indexName);
  const cssFix=async(css,base)=>{const ms=[...css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)];for(const m of ms){const p=joinPath(base,m[2]);if(p&&F[p])css=css.split(m[0]).join(`url("${await dataUrl(p)}")`)}return css};
  /* 样式表、脚本内联，其它引用换成 data: */
  for(const m of [...html.matchAll(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi)]){const h=(m[0].match(/href=["']([^"']+)["']/i)||[])[1];const p=h&&joinPath(indexName,h);if(p&&F[p])html=html.split(m[0]).join(`<style>${await cssFix(await txt(p),p)}</style>`)}
  for(const m of [...html.matchAll(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi)]){const p=joinPath(indexName,m[2]);if(p&&F[p]){const js=(await txt(p)).replace(/<\/script/gi,'<\\/script');html=html.split(m[0]).join(`<script${m[1]}${m[3]}>${js}</script>`)}}
  for(const m of [...html.matchAll(/\b(src|href|poster)=["']([^"']+)["']/gi)]){const p=joinPath(indexName,m[2]);if(p&&F[p]&&p!==indexName)html=html.split(m[0]).join(`${m[1]}="${await dataUrl(p)}"`)}
  html=await cssFix(html,indexName);
  if(man.icon&&typeof man.icon==='string'&&!/^data:/.test(man.icon)){const p=joinPath(indexName,man.icon);man.icon=p&&F[p]?await dataUrl(p):''}
  return {man,html}}

/* ---------- manifest ---------- */
function manifestFromHtml(html){let man={};try{const doc=new DOMParser().parseFromString(html,'text/html');
  const s=doc.querySelector('script[type="application/sc-manifest+json"],script#sc-manifest');if(s){try{man=JSON.parse(s.textContent)}catch(e){}}
  const meta=n=>{const m=doc.querySelector(`meta[name="${n}"]`);return m?m.getAttribute('content')||'':''};
  man.name=man.name||meta('sc-name')||(doc.title||'').trim();man.author=man.author||meta('author');man.description=man.description||meta('description');man.version=man.version||meta('sc-version');
  if(!man.permissions&&meta('sc-permissions'))man.permissions=meta('sc-permissions').split(/[,，\s]+/);
  if(!man.icon){const l=doc.querySelector('link[rel~="icon"],link[rel="apple-touch-icon"]');const h=l&&l.getAttribute('href');if(h&&/^data:image\//.test(h))man.icon=h}
 }catch(e){}return man}
function cleanManifest(m,fallbackName){m=m&&typeof m==='object'?m:{};const str=(v,n)=>String(v==null?'':v).trim().slice(0,n);
  const perms=(Array.isArray(m.permissions)?m.permissions:[]).map(p=>String(p).trim().toLowerCase()).filter(Boolean).slice(0,12);
  return {name:str(m.name,24)||fallbackName||'未命名应用',author:str(m.author,30)||'未署名',version:str(m.version,16)||'1.0',description:str(m.description,400),permissions:[...new Set(perms)],icon:typeof m.icon==='string'&&/^data:image\//.test(m.icon)?m.icon:'',id:str(m.id,60)}}
function normIcon(src){return new Promise(res=>{if(!src)return res('');const im=new Image();im.onload=()=>{try{const S=120,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const r=Math.max(S/im.width,S/im.height);g.drawImage(im,(S-im.width*r)/2,(S-im.height*r)/2,im.width*r,im.height*r);res(c.toDataURL('image/png'))}catch(e){res('')}};im.onerror=()=>res('');im.src=src})}
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
function iconHTML(a,cls=''){if(a.icon)return `<span class="apx-icon ${cls}"><img src="${E(a.icon)}" alt=""></span>`;
  const t=(a.name||'?').trim(),ch=/^[a-z0-9]/i.test(t)?t.slice(0,2):t.slice(0,1);return `<span class="apx-icon mono t${hsh(a.name)%4} ${cls}"><b>${E(ch)}</b></span>`}

/* ---------- 读取安装来源 ---------- */
async function readFile(file){const name=file.name||'';const u=new Uint8Array(await file.arrayBuffer());
  if(u[0]===0x89&&u[1]===0x50){let r=null;
    if(window.SCCard&&SCCard.detect){try{r=await SCCard.detect(u)}catch(e){r=null}}
    if(r&&r.kind==='app')return pkgFromCard(r.data,'card');
    const t=await readCardText(u);if(t==null)throw new Error('这张图片不是应用卡片');let o;try{o=await decodeCard(t)}catch(e){throw new Error('卡片数据损坏，读不了')}
    if(!o||o.format!=='sclausum-card')throw new Error('不是能识别的卡片');if(o.kind!=='app')throw new Error('这是一张'+({character:'角色',worldbook:'世界书',theme:'主题',bundle:'合集'}[o.kind]||'')+'卡，不是应用卡');
    return pkgFromCard(o.data,'card')}
  if(u[0]===0x50&&u[1]===0x4b){const z=await fromZip(u);if(z.html.length>MAX_HTML)throw new Error('应用太大（超过 4 MB）');const man=cleanManifest({...manifestFromHtml(z.html),...z.man},name.replace(/\.zip$/i,''));return {man,html:z.html,kind:'html',source:'zip',size:z.html.length}}
  const html=new TextDecoder().decode(u);if(!/<(html|body|script|div|canvas|!doctype)/i.test(html))throw new Error('只支持 .html、.zip 或应用卡片 .png');
  if(html.length>MAX_HTML)throw new Error('应用太大（超过 4 MB）');
  return {man:cleanManifest(manifestFromHtml(html),name.replace(/\.html?$/i,'')),html,kind:'html',source:'file',size:u.length}}
function pkgFromCard(d,source){if(!d||typeof d!=='object')throw new Error('卡片里没有应用');const man=cleanManifest(d.manifest||{},'应用');
  if(d.url)return {man,url:String(d.url),kind:'link',source,size:0};if(typeof d.html!=='string'||!d.html)throw new Error('卡片里没有应用');return {man,html:d.html,kind:'html',source,size:d.html.length}}

/* ---------- 安装 / 卸载 ---------- */
async function install(pkg){const m=pkg.man;let ex=apps().find(a=>(m.id&&a.mid===m.id)||(a.name===m.name&&a.author===m.author&&a.kind===pkg.kind));
  const a=ex||{id:uid(),installedAt:Date.now(),granted:{}};
  Object.assign(a,{mid:m.id||'',name:m.name,author:m.author,version:m.version,description:m.description,permissions:m.permissions,icon:await normIcon(m.icon),kind:pkg.kind,url:pkg.url||'',size:pkg.size||0,source:pkg.source,updatedAt:Date.now()});
  if(!a.permissions.includes('ai'))a.granted.ai=false;
  if(!ex)apps().unshift(a);
  if(pkg.kind==='html'){delete a._src;await srcPut(a.id,pkg.html)}
  save();return {a,updated:!!ex}}
async function uninstall(id){const L=apps(),i=L.findIndex(a=>a.id===id);if(i<0)return;L.splice(i,1);delete appData_()[id];save();await srcDel(id)}

/* ---------- 状态 ---------- */
const UI={v:'home',id:null,q:'',sheet:null,pkg:null,busy:false,dlg:null};
let mode='store',toolOpening=false;

/* ---------- 视图 ---------- */
function topBar(left,title,right,lt){return `<header class="apx-top">${left}<span class="apx-tt${lt?'':' on'}">${E(title)}</span><span class="apx-tr">${right||''}</span></header>`}
function homeView(){const L=apps(),q=UI.q.trim().toLowerCase();const sh=L.filter(a=>!q||(a.name+a.author+a.description).toLowerCase().includes(q));
  const grid=sh.length?`<div class="apx-grid">${sh.map(a=>`<button type="button" class="apx-gi" data-run="${E(a.id)}" data-hold="${E(a.id)}" aria-label="打开 ${E(a.name)}">${iconHTML(a)}<b>${E(a.name)}</b></button>`).join('')}</div>`:`<p class="apx-none">没有找到「${E(UI.q)}」</p>`;
  const list=`<div class="apx-sh">全部应用</div><div class="apx-group">${sh.map(a=>`<div class="apx-row tap" data-detail="${E(a.id)}">${iconHTML(a,'sm')}<div class="apx-rt"><b>${E(a.name)}</b><p>${E(a.author)} · ${E(a.version)}</p></div><button type="button" class="apx-get" data-run="${E(a.id)}">打开</button></div>`).join('')}</div>`;
  const empty=`<div class="apx-empty"><div class="apx-eart" aria-hidden="true"><i></i><i></i><i></i><i></i></div><b>还没有应用</b><p>这里放其他用户自己做的小应用——白噪音、小游戏、占卜、小工具……<br>拿到 .html 文件、应用卡片或一个链接，就能装进这台手机。</p></div>`;
  return `${topBar(`<button type="button" class="apx-tb" data-close aria-label="返回主屏幕">${ic('back')}<span>主屏幕</span></button>`,'应用',`<button type="button" class="apx-tb ic" data-add aria-label="添加应用">${ic('plus')}</button>`,true)}
  <div class="apx-sc" data-sc><h1 class="apx-lt">应用</h1>
   ${L.length?`<label class="apx-search">${ic('search')}<input type="search" placeholder="搜索已安装的应用" value="${E(UI.q)}" aria-label="搜索应用"></label>
   <div class="apx-sh">已安装<i>${L.length}</i></div>${grid}${sh.length?list:''}`:empty}
   <div class="apx-sh">添加应用</div>
   <div class="apx-group apx-addc">
    <button type="button" class="apx-row tap" data-pick><span class="apx-ri">${ic('file')}</span><div class="apx-rt"><b>从文件安装</b><p>单文件 .html、含 manifest 的 .zip、应用卡片 .png</p></div>${ic('chev','apx-i apx-chev')}</button>
    <button type="button" class="apx-row tap" data-url><span class="apx-ri">${ic('link')}</span><div class="apx-rt"><b>添加链接</b><p>粘贴一个网页应用的地址</p></div>${ic('chev','apx-i apx-chev')}</button>
    <button type="button" class="apx-row tap" data-sdk><span class="apx-ri">${ic('help')}</span><div class="apx-rt"><b>自己做一个</b><p>写一个 HTML 就行，看看能用哪些能力</p></div>${ic('chev','apx-i apx-chev')}</button>
   </div>
   <p class="apx-foot">${ic('shield','apx-fi')}应用在沙盒里运行，读不到你的聊天记录、世界书和 API 密钥。<br>原来的待办、计算器、今日签等已放到主屏幕第二页。</p>
  </div>`}
function detailView(){const a=byId(UI.id);if(!a){UI.v='home';return homeView()}const P=permList(a);
  return `${topBar(`<button type="button" class="apx-tb" data-home aria-label="返回应用">${ic('back')}<span>应用</span></button>`,a.name,`<button type="button" class="apx-tb ic" data-dmore aria-label="更多">${ic('more')}</button>`)}
  <div class="apx-sc" data-sc>
   <div class="apx-dh">${iconHTML(a,'xl')}<div class="apx-dht"><h2>${E(a.name)}</h2><p>${E(a.author)}</p><div class="apx-dha"><button type="button" class="apx-get b" data-run="${E(a.id)}">打开</button><button type="button" class="apx-tb ic sm" data-export aria-label="导出卡片">${ic('share')}</button></div></div></div>
   <div class="apx-strip"><div><i>版本</i><b>${E(a.version)}</b></div><div><i>大小</i><b>${a.kind==='link'?'链接':kb(a.size||0)}</b></div><div><i>权限</i><b>${P.length}</b></div><div><i>来源</i><b>${{file:'文件',zip:'ZIP',card:'卡片',link:'链接'}[a.source]||'文件'}</b></div></div>
   <div class="apx-sh">简介</div><div class="apx-group"><p class="apx-desc">${E(a.description||'作者没有写简介。')}</p></div>
   <div class="apx-sh">权限</div><div class="apx-group">${P.map(p=>{const d=PERM[p];if(!d)return `<div class="apx-row"><span class="apx-ri">${ic('help')}</span><div class="apx-rt"><b>未知权限「${E(p)}」</b><p>这台手机不认识它，不会授予</p></div></div>`;
     const sw=p==='ai'?`<button type="button" class="apx-sw ${a.granted&&a.granted.ai?'on':''}" data-ai role="switch" aria-checked="${!!(a.granted&&a.granted.ai)}" aria-label="允许使用 AI"></button>`:'';
     return `<div class="apx-row"><span class="apx-ri">${ic(d.i)}</span><div class="apx-rt"><b>${d.n}</b><p>${d.d}</p></div>${sw}</div>`}).join('')}</div>
   <div class="apx-sh">信息</div><div class="apx-group apx-kv">
    <div><i>开发者</i><b>${E(a.author)}</b></div><div><i>版本</i><b>${E(a.version)}</b></div><div><i>安装于</i><b>${fmtD(a.installedAt)}</b></div>
    ${a.kind==='link'?`<div><i>链接</i><b class="u">${E(a.url)}</b></div>`:''}<div><i>应用数据</i><b>${kb(JSON.stringify(appData_()[a.id]||{}).length)}</b></div></div>
   <div class="apx-group"><button type="button" class="apx-row tap c" data-export>${ic('card','apx-i l')}<b>导出为应用卡片</b></button><button type="button" class="apx-row tap c" data-uninstall>${ic('trash','apx-i l')}<b class="del">卸载应用</b></button></div>
   <p class="apx-foot c">卸载会同时删除这个应用保存的数据。</p>
  </div>`}
function sheetHTML(){const s=UI.sheet;if(!s)return '';
  if(s==='add')return `<div class="apx-mask" data-mask></div><div class="apx-sheet" role="dialog" aria-label="添加应用"><div class="apx-grab"></div><h3>添加应用</h3>
    <div class="apx-opts"><button type="button" data-pick>${ic('file')}<b>文件</b><small>.html · .zip</small></button><button type="button" data-pick>${ic('card')}<b>应用卡片</b><small>.png</small></button><button type="button" data-url>${ic('link')}<b>链接</b><small>网页应用</small></button></div>
    <button type="button" class="apx-cancel" data-mask>取消</button></div>`;
  if(s==='url')return `<div class="apx-mask" data-mask></div><div class="apx-sheet" role="dialog" aria-label="添加链接"><div class="apx-grab"></div><h3>添加链接</h3>
    <div class="apx-form"><input type="url" class="apx-in" id="apxUrl" placeholder="https://" aria-label="网址" inputmode="url"><input type="text" class="apx-in" id="apxUrlName" placeholder="名字（可不填）" maxlength="24" aria-label="名字"></div>
    <p class="apx-note">链接应用直接打开对方网站，部分网站不允许被内嵌显示。</p>
    <div class="apx-btns"><button type="button" class="apx-cancel" data-mask>取消</button><button type="button" class="apx-ok" data-urlgo>下一步</button></div></div>`;
  if(s==='install'&&UI.pkg){const p=UI.pkg,m=p.man,P=[...new Set(['storage',...m.permissions])];const ex=apps().find(a=>(m.id&&a.mid===m.id)||(a.name===m.name&&a.author===m.author&&a.kind===p.kind));
    return `<div class="apx-mask" data-mask></div><div class="apx-sheet tall" role="dialog" aria-label="安装应用"><div class="apx-grab"></div>
     <div class="apx-ih">${iconHTML({name:m.name,icon:m.icon},'lg')}<div><h3>${E(m.name)}</h3><p>${E(m.author)} · 版本 ${E(m.version)}${p.size?' · '+kb(p.size):''}</p></div></div>
     ${m.description?`<p class="apx-idesc">${E(m.description)}</p>`:''}
     <div class="apx-sh in">这个应用会使用</div><div class="apx-group">${P.map(k=>{const d=PERM[k];return d?`<div class="apx-row"><span class="apx-ri">${ic(d.i)}</span><div class="apx-rt"><b>${d.n}</b><p>${d.d}</p></div></div>`:`<div class="apx-row"><span class="apx-ri">${ic('help')}</span><div class="apx-rt"><b>未知权限「${E(k)}」</b><p>不认识，不会授予</p></div></div>`}).join('')}</div>
     <p class="apx-note">${ic('shield','apx-fi')}${p.kind==='link'?'链接应用打开的是对方网站。':'来自其他用户，运行在沙盒里，'}读不到你的聊天记录、世界书和 API 密钥。只安装你信任的应用。</p>
     <div class="apx-btns"><button type="button" class="apx-cancel" data-mask>取消</button><button type="button" class="apx-ok" data-install ${UI.busy?'disabled':''}>${ex?'更新':'安装'}</button></div></div>`}
  if(s==='dmore'){return `<div class="apx-mask" data-mask></div><div class="apx-acts" role="dialog"><div class="grp"><button type="button" data-run="${E(UI.id)}">打开</button><button type="button" data-export>导出为应用卡片</button><button type="button" class="del" data-uninstall>卸载应用</button></div><div class="grp"><button type="button" data-mask>取消</button></div></div>`}
  if(s==='sdk')return `<div class="apx-mask" data-mask></div><div class="apx-sheet tall" role="dialog" aria-label="自己做一个应用"><div class="apx-grab"></div><h3>自己做一个应用</h3>
    <div class="apx-sdk"><p>一个应用就是一个 HTML 文件。在 &lt;head&gt; 里写清名字和要用的权限：</p>
    <pre>&lt;script type="application/sc-manifest+json"&gt;
{"name":"掷骰子","author":"你的名字",
 "version":"1.0","description":"…",
 "icon":"data:image/png;base64,…",
 "permissions":["characters","ai"]}
&lt;/script&gt;</pre>
    <p>运行时页面里有 <code>window.SC</code>：</p>
    <pre>await SC.getUser()          // 需要 user
await SC.listCharacters()   // 需要 characters
await SC.storage.get(k) / set(k,v)
SC.toast('你好')   SC.openApp('chat')
await SC.callAI([{role:'user',content:'…'}]) // 需要 ai</pre>
    <p>多个文件就打成 .zip（根目录放 index.html 和 manifest.json）。装好后可以在应用详情里「导出为应用卡片」发给别人。完整说明见仓库 docs/apps-sdk.md。</p></div>
    <button type="button" class="apx-cancel" data-mask>好</button></div>`;
  return ''}
function dlgHTML(){const d=UI.dlg;if(!d)return '';return `<div class="apx-dmask"></div><div class="apx-dlg" role="alertdialog" aria-label="${E(d.t)}"><b>${E(d.t)}</b><p>${E(d.m)}</p><div><button type="button" data-dno>${E(d.no||'取消')}</button><button type="button" data-dyes class="${d.danger?'del':''}">${E(d.yes||'好')}</button></div></div>`}

function render(keep){appEl.classList.add('apx-on');appEl.dataset.axrv='apps-store';
  [...appEl.classList].forEach(c=>{if(/^(axs|sms-on|scv-on|pp-on|ccx-)/.test(c))appEl.classList.remove(c)});
  const old=box.querySelector('.apx-app [data-sc]');const st=old?old.scrollTop:0;
  box.innerHTML=`<div class="apx-app" data-v="${UI.v}">${UI.v==='detail'?detailView():homeView()}${sheetHTML()}${dlgHTML()}</div>`;
  const root=box.firstElementChild;const sc=root.querySelector('[data-sc]');if(keep&&sc)sc.scrollTop=st;bind(root)}
const rr=keep=>{if(cur()==='apps'&&mode==='store'&&appEl.classList.contains('open'))render(keep)};
function ask(t,m,yes,fn,o){UI.dlg={t,m,yes,fn,...(o||{})};render(true)}
function bind(root){const q=s=>root.querySelector(s),qa=s=>root.querySelectorAll(s);
  const top=q('.apx-top'),sc=q('[data-sc]');
  if(sc&&top){const f=()=>{top.classList.toggle('sh',sc.scrollTop>4);if(UI.v==='home')q('.apx-tt').classList.toggle('on',sc.scrollTop>40)};sc.addEventListener('scroll',f,{passive:true});f()}
  q('[data-close]')&&(q('[data-close]').onclick=()=>document.getElementById('modBackBtn').click());
  q('[data-home]')&&(q('[data-home]').onclick=()=>{UI.v='home';UI.id=null;render()});
  qa('[data-add]').forEach(b=>b.onclick=()=>{UI.sheet='add';render(true)});
  qa('[data-pick]').forEach(b=>b.onclick=pickFile);
  qa('[data-url]').forEach(b=>b.onclick=()=>{UI.sheet='url';render(true);setTimeout(()=>{const i=box.querySelector('#apxUrl');i&&i.focus()},60)});
  q('[data-sdk]')&&(q('[data-sdk]').onclick=()=>{UI.sheet='sdk';render(true)});
  qa('[data-mask]').forEach(b=>b.onclick=()=>{UI.sheet=null;UI.pkg=null;render(true)});
  const ug=q('[data-urlgo]');if(ug)ug.onclick=()=>{let u=q('#apxUrl').value.trim();if(!u)return toast('请粘贴网址');if(!/^https?:\/\//i.test(u))u='https://'+u;
    let host='';try{const x=new URL(u);if(!/^https?:$/.test(x.protocol))throw 0;host=x.hostname}catch(e){return toast('网址格式不对')}
    const nm=q('#apxUrlName').value.trim()||host.replace(/^www\./,'').split('.')[0];UI.pkg={man:cleanManifest({name:nm,author:host,description:'网页应用 · '+u},nm),url:u,kind:'link',source:'link',size:0};UI.sheet='install';render(true)};
  const ins=q('[data-install]');if(ins)ins.onclick=async()=>{if(UI.busy)return;UI.busy=true;ins.disabled=true;try{const r=await install(UI.pkg);UI.sheet=null;UI.pkg=null;UI.busy=false;UI.q='';render();toast(r.updated?`已更新「${r.a.name}」`:`已安装「${r.a.name}」`)}catch(e){UI.busy=false;ins.disabled=false;toast(e.message||'安装失败')}};
  qa('[data-run]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b._held){b._held=false;return}UI.sheet=null;run(b.dataset.run)});
  qa('[data-detail]').forEach(b=>b.onclick=()=>{UI.v='detail';UI.id=b.dataset.detail;render()});
  qa('[data-hold]').forEach(b=>{let t=0;const go=()=>{b._held=true;UI.v='detail';UI.id=b.dataset.hold;render()};
    b.addEventListener('pointerdown',()=>{clearTimeout(t);t=setTimeout(go,520)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearTimeout(t)));b.addEventListener('contextmenu',e=>{e.preventDefault();clearTimeout(t);go()})});
  const si=q('.apx-search input');if(si)si.oninput=()=>{UI.q=si.value;const p=si.selectionStart;render(true);const n=box.querySelector('.apx-search input');n.focus();try{n.setSelectionRange(p,p)}catch(e){}};
  q('[data-dmore]')&&(q('[data-dmore]').onclick=()=>{UI.sheet='dmore';render(true)});
  qa('[data-export]').forEach(b=>b.onclick=()=>{UI.sheet=null;exportCard(UI.id).then(()=>render(true))});
  qa('[data-uninstall]').forEach(b=>b.onclick=()=>{const a=byId(UI.id);if(!a)return;UI.sheet=null;ask(`卸载「${a.name}」？`,'这个应用和它保存的数据都会被删除。','卸载',async()=>{await uninstall(a.id);UI.v='home';UI.id=null;render();toast('已卸载')},{danger:true})});
  const ai=q('[data-ai]');if(ai)ai.onclick=()=>{const a=byId(UI.id);if(!a)return;a.granted=a.granted||{};if(a.granted.ai){a.granted.ai=false;save();render(true);toast('已关闭 AI 权限')}else aiConsent(a,ok=>{if(ok)toast('已允许使用 AI')},()=>render(true))};
  q('[data-dno]')&&(q('[data-dno]').onclick=()=>{const d=UI.dlg;UI.dlg=null;render(true);d&&d.onNo&&d.onNo()});
  q('[data-dyes]')&&(q('[data-dyes]').onclick=()=>{const d=UI.dlg;UI.dlg=null;render(true);d&&d.fn&&d.fn()})}

/* ---------- 选文件 ---------- */
function pickFile(){const inp=document.createElement('input');inp.type='file';inp.accept='.html,.htm,.zip,.png,text/html,application/zip,image/png';inp.style.display='none';document.body.appendChild(inp);
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;await installFromFile(f)};inp.click()}
async function installFromFile(f){try{if(f.size>16*1048576)throw new Error('文件太大');const pkg=await readFile(f);UI.pkg=pkg;UI.sheet='install';if(cur()!=='apps'||mode!=='store')openStore();render(true);return pkg}catch(e){toast(e.message||'读取失败');UI.sheet=null;rr(true);return null}}

/* ---------- AI 授权 ---------- */
function aiConsent(a,cb,after,inRun){const msg=`「${a.name}」想使用 AI。它会用你在设置里填写的聊天 API 发请求，每次调用都会消耗你的额度。你可以随时在应用详情里关闭。`;
  const done=ok=>{if(ok){a.granted=a.granted||{};a.granted.ai=true;save()}cb&&cb(ok);after&&after()};
  if(inRun&&runner){runDialog('允许使用 AI？',msg,'允许',()=>done(true),()=>done(false));return}
  ask('允许使用 AI？',msg,'允许',()=>done(true),{no:'不允许',onNo:()=>done(false)})}

/* ---------- 运行 ---------- */
let runner=null;
const BRIDGE=`<script>(function(){var n=0,P={},L={};function call(m,a){return new Promise(function(res,rej){var id=++n;P[id]={res:res,rej:rej};parent.postMessage({__sc:1,id:id,m:m,a:a||[]},'*')})}
addEventListener('message',function(e){var d=e.data;if(!d||d.__sc!==2)return;if(d.ev){(L[d.ev]||[]).forEach(function(f){try{f(d.r)}catch(x){}});if(d.ev==='theme')document.documentElement.setAttribute('data-sc-theme',d.r.night?'dark':'light');return}var p=P[d.id];if(!p)return;delete P[d.id];d.ok?p.res(d.r):p.rej(new Error(d.err||'失败'))});
window.SC={version:1,getUser:function(){return call('getUser')},listCharacters:function(){return call('listCharacters')},
storage:{get:function(k){return call('storage.get',[k])},set:function(k,v){return call('storage.set',[k,v])},remove:function(k){return call('storage.remove',[k])},keys:function(){return call('storage.keys')}},
toast:function(t){return call('toast',[String(t)])},openApp:function(id){return call('openApp',[String(id)])},callAI:function(m,o){return call('callAI',[m,o||{}])},
env:function(){return call('env')},close:function(){return call('close')},on:function(ev,f){(L[ev]=L[ev]||[]).push(f)}};})();<\/script>`;
function inject(html,a){const head=`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><script>document.documentElement.setAttribute('data-sc-theme','${isNight()?'dark':'light'}')<\/script>${BRIDGE}`;
  if(/<head[^>]*>/i.test(html))return html.replace(/<head[^>]*>/i,m=>m+head);if(/<html[^>]*>/i.test(html))return html.replace(/<html[^>]*>/i,m=>m+'<head>'+head+'</head>');return '<!doctype html><html><head>'+head+'</head><body>'+html+'</body></html>'}
async function run(id){const a=byId(id);if(!a)return toast('应用不存在');closeRunner(true);
  const el=document.createElement('div');el.className='apx-run';el.setAttribute('role','dialog');el.setAttribute('aria-label',a.name);
  el.innerHTML=`<header class="apx-rbar"><button type="button" class="apx-tb" data-rback aria-label="返回">${ic('back')}<span>返回</span></button><b>${E(a.name)}</b><button type="button" class="apx-tb ic" data-rmore aria-label="更多">${ic('more')}</button></header>
   <div class="apx-rfw"><div class="apx-rload">${iconHTML(a,'lg')}</div></div>`;
  (appEl.classList.contains('open')?appEl:pv||document.body).appendChild(el);
  runner={el,a,frame:null,aiBusy:false};requestAnimationFrame(()=>el.classList.add('in'));
  el.querySelector('[data-rback]').onclick=()=>closeRunner();
  el.querySelector('[data-rmore]').onclick=()=>runMenu();
  await loadFrame()}
async function loadFrame(){if(!runner)return;const {el,a}=runner;const fw=el.querySelector('.apx-rfw');const f=document.createElement('iframe');
  f.className='apx-frame';f.setAttribute('title',a.name);f.setAttribute('allow','autoplay');f.setAttribute('referrerpolicy','no-referrer');
  if(a.kind==='link'){f.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin allow-popups');f.src=a.url}
  else{const src=await srcGet(a.id);if(!runner||runner.a!==a)return;if(!src){fw.innerHTML='<div class="apx-rerr"><b>应用文件丢失</b><p>可能是浏览器清理了存储，请重新安装。</p></div>';return}
    f.setAttribute('sandbox','allow-scripts allow-forms');f.srcdoc=inject(src,a)}
  fw.querySelectorAll('.apx-frame').forEach(x=>x.remove());fw.appendChild(f);runner.frame=f;
  f.addEventListener('load',()=>{const l=fw.querySelector('.apx-rload');l&&l.classList.add('gone')},{once:true});
  if(a.kind==='link')setTimeout(()=>{if(runner&&runner.frame===f){const l=fw.querySelector('.apx-rload');if(l&&!l.classList.contains('gone')){l.classList.add('gone')}}},6000)}
function closeRunner(now){if(!runner)return;const el=runner.el;runner=null;if(now){el.remove();return}el.classList.remove('in');el.classList.add('out');setTimeout(()=>el.remove(),260)}
function runMenu(){if(!runner)return;const el=runner.el,a=runner.a;el.querySelectorAll('.apx-rmenu,.apx-mask').forEach(x=>x.remove());
  el.insertAdjacentHTML('beforeend',`<div class="apx-mask clear" data-x></div><div class="apx-rmenu" role="menu">
   <button type="button" data-m="reload">重新加载${ic('reload')}</button><button type="button" data-m="share">分享为卡片${ic('share')}</button>
   ${a.kind==='link'?`<button type="button" data-m="ext">在浏览器中打开${ic('globe')}</button>`:''}<button type="button" data-m="info">应用详情${ic('help')}</button><button type="button" class="del" data-m="del">卸载${ic('trash')}</button></div>`);
  const kill=()=>el.querySelectorAll('.apx-rmenu,.apx-mask').forEach(x=>x.remove());
  el.querySelector('[data-x]').onclick=kill;
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{kill();const m=b.dataset.m;
    if(m==='reload')loadFrame();if(m==='share')exportCard(a.id);if(m==='ext')window.open(a.url,'_blank','noopener');
    if(m==='info'){closeRunner();openStore();UI.v='detail';UI.id=a.id;render()}
    if(m==='del')runDialog(`卸载「${a.name}」？`,'这个应用和它保存的数据都会被删除。','卸载',async()=>{closeRunner();await uninstall(a.id);UI.v='home';UI.id=null;rr();toast('已卸载')},null,true)})}
function runDialog(t,m,yes,fn,no,danger){if(!runner)return;const el=runner.el;el.querySelectorAll('.apx-dmask,.apx-dlg').forEach(x=>x.remove());
  el.insertAdjacentHTML('beforeend',`<div class="apx-dmask"></div><div class="apx-dlg" role="alertdialog"><b>${E(t)}</b><p>${E(m)}</p><div><button type="button" data-dno>${no?'不允许':'取消'}</button><button type="button" data-dyes class="${danger?'del':''}">${E(yes)}</button></div></div>`);
  const kill=()=>el.querySelectorAll('.apx-dmask,.apx-dlg').forEach(x=>x.remove());
  el.querySelector('[data-dno]').onclick=()=>{kill();no&&no()};el.querySelector('[data-dyes]').onclick=()=>{kill();fn&&fn()}}

/* ---------- 小桥 window.SC ---------- */
const chars=()=>(PD().archiveProfiles||[]).filter(Boolean);
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const pickChar=c=>{const o={id:c.id,name:short(c.name),avatar:typeof c.avatar==='string'&&c.avatar.length<400000?c.avatar:'',tag:c.tag||''};
  ['gender','age','birthday','height','city','mbti','relation'].forEach(k=>{if(c[k]!=null&&c[k]!=='')o[k]=String(c[k]).slice(0,60)});return o};
function need(a,p){if(!(a.permissions||[]).includes(p))throw new Error(`没有声明权限「${p}」`)}
async function aiCall(a,messages,opt){need(a,'ai');
  if(!(a.granted&&a.granted.ai)){const ok=await new Promise(r=>aiConsent(a,r,null,true));if(!ok)throw new Error('用户没有允许使用 AI')}
  const api=appData.chatApi||{};if(!api.apiKey||!api.baseUrl)throw new Error('还没有在设置里填写聊天 API');
  if(!Array.isArray(messages)||!messages.length)throw new Error('messages 需要是数组');
  const msgs=messages.slice(-40).map(m=>({role:['system','user','assistant'].includes(m&&m.role)?m.role:'user',content:String(m&&m.content!=null?m.content:'').slice(0,8000)}));
  if(msgs.reduce((s,m)=>s+m.content.length,0)>32000)throw new Error('内容太长');
  if(runner&&runner.aiBusy)throw new Error('上一次 AI 调用还没结束');if(runner)runner.aiBusy=true;
  try{const t=opt&&typeof opt.temperature==='number'?Math.max(0,Math.min(2,opt.temperature)):(api.temperature??0.7);
    const res=await fetch(api.baseUrl.replace(/\/+$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+api.apiKey},body:JSON.stringify({model:api.model||'gpt-4o-mini',messages:msgs,temperature:t})});
    if(!res.ok)throw new Error('AI 请求失败（'+res.status+'）');const d=await res.json();return String(d&&d.choices&&d.choices[0]&&d.choices[0].message&&d.choices[0].message.content||'').trim()}
  finally{if(runner)runner.aiBusy=false}}
async function handle(a,m,args){const st=()=>appData_()[a.id]||(appData_()[a.id]={});const key=k=>{k=String(k==null?'':k);if(!k||k.length>120)throw new Error('key 不合法');return k};
  switch(m){
    case 'getUser':need(a,'user');{const ac=appData.account||{};return {name:ac.name||'我',avatar:typeof ac.avatar==='string'&&ac.avatar.length<400000?ac.avatar:''}}
    case 'listCharacters':need(a,'characters');return chars().map(pickChar);
    case 'storage.get':{const v=st()[key(args[0])];return v===undefined?null:v}
    case 'storage.set':{const k=key(args[0]);let v=args[1];if(v===undefined)v=null;const s=JSON.stringify(v);const o=st();const next={...o,[k]:JSON.parse(s)};if(JSON.stringify(next).length>MAX_STORE)throw new Error('存储超过 256 KB');appData_()[a.id]=next;save();return true}
    case 'storage.remove':{const o=st();delete o[key(args[0])];save();return true}
    case 'storage.keys':return Object.keys(st());
    case 'toast':toast(String(args[0]||'').slice(0,80));return true;
    case 'env':return {night:isNight(),app:{id:a.id,name:a.name,version:a.version},permissions:(a.permissions||[]).filter(p=>PERM[p]),aiGranted:!!(a.granted&&a.granted.ai)};
    case 'close':setTimeout(()=>closeRunner(),0);return true;
    case 'openApp':{const id=String(args[0]||'');const ua=byId(id)||apps().find(x=>x.mid&&x.mid===id);
      if(ua){setTimeout(()=>run(ua.id),0);return true}
      if(!BUILTIN.includes(id))throw new Error('没有这个应用');setTimeout(()=>{closeRunner(true);window.openModuleApp(id)},0);return true}
    case 'callAI':return aiCall(a,args[0],args[1]);
  }throw new Error('不支持的方法 '+m)}
window.addEventListener('message',async e=>{if(!runner||!runner.frame||e.source!==runner.frame.contentWindow)return;const d=e.data;if(!d||d.__sc!==1||typeof d.m!=='string')return;
  const a=runner.a,src=e.source;let out;try{out={__sc:2,id:d.id,ok:true,r:await handle(a,d.m,Array.isArray(d.a)?d.a:[])}}catch(err){out={__sc:2,id:d.id,ok:false,err:String(err&&err.message||err)}}
  try{src.postMessage(out,'*')}catch(x){}});
if(pv)new MutationObserver(()=>{if(runner&&runner.frame&&runner.frame.contentWindow)try{runner.frame.contentWindow.postMessage({__sc:2,ev:'theme',r:{night:isNight()}},'*')}catch(e){}}).observe(pv,{attributes:true,attributeFilter:['class']});

/* ---------- 导出为应用卡片 ---------- */
function rr_(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
async function exportCard(id){const a=byId(id);if(!a)return;try{
  const data={manifest:{id:a.mid||'',name:a.name,author:a.author,version:a.version,description:a.description,permissions:a.permissions,icon:a.icon||''}};
  if(a.kind==='link')data.url=a.url;else{data.html=await srcGet(a.id);if(!data.html)throw new Error('应用文件丢失')}
  const W=600,H=840,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#f4f4f5');bg.addColorStop(1,'#dcdcde');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.72)';rr_(g,40,40,W-80,H-80,44);g.fill();
  const S=200,X=(W-S)/2,Y=170;g.save();g.shadowColor='rgba(0,0,0,.18)';g.shadowBlur=40;g.shadowOffsetY=14;g.fillStyle='#fff';rr_(g,X,Y,S,S,46);g.fill();g.restore();
  g.save();rr_(g,X,Y,S,S,46);g.clip();
  if(a.icon){const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=a.icon});if(im)g.drawImage(im,X,Y,S,S)}
  else{const gr=g.createLinearGradient(X,Y,X,Y+S);gr.addColorStop(0,'#5a5a5e');gr.addColorStop(1,'#1c1c1e');g.fillStyle=gr;g.fillRect(X,Y,S,S);g.fillStyle='#fff';g.font='600 92px -apple-system,"PingFang SC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText((a.name||'?').slice(0,1),W/2,Y+S/2+4)}
  g.restore();g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#111113';g.font='600 46px -apple-system,"PingFang SC",sans-serif';g.fillText(a.name.slice(0,12),W/2,470);
  g.fillStyle='#6e6e73';g.font='400 24px -apple-system,"PingFang SC",sans-serif';g.fillText(`${a.author} · 版本 ${a.version}`.slice(0,30),W/2,512);
  const desc=(a.description||'').replace(/\s+/g,' ');g.font='400 22px -apple-system,"PingFang SC",sans-serif';g.fillStyle='#3a3a3c';let line='',ly=580,n=0;
  for(const ch of desc){if(g.measureText(line+ch).width>420){g.fillText(line,W/2,ly);ly+=34;line='';if(++n>=3)break}line+=ch}if(line&&n<3)g.fillText(line,W/2,ly);
  g.fillStyle='#8e8e93';g.font='500 16px ui-monospace,Menlo,monospace';g.fillText('STRATUM CLAUSUM · APP CARD',W/2,H-86);
  const png=await new Promise(r=>c.toBlob(r,'image/png'));
  const text=await encodeCard({format:'sclausum-card',v:1,kind:'app',app:'Stratum Clausum',created:new Date().toISOString(),data});
  const blob=await embedText(png,text);const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`SC-应用-${a.name.replace(/[\\/:*?"<>|\s]+/g,'_')}.png`;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast('应用卡片已导出，发给别人就能安装');return blob}catch(e){toast(e.message||'导出失败')}}

/* ---------- 接入 openModuleApp / renderModuleView ---------- */
function openStore(){mode='store';try{document.getElementById('spotlightOverlay').classList.remove('open');document.getElementById('appSheet').classList.remove('open')}catch(e){}
  try{currentModuleId='apps'}catch(e){}render();appEl.classList.add('open')}
function leave(){appEl.classList.remove('apx-on');if(appEl.dataset.axrv==='apps-store')delete appEl.dataset.axrv}
const prevOpen=window.openModuleApp,prevRender=window.renderModuleView;
window.openModuleApp=function(id){
  if(TOOLS[id]&&typeof window.axOpenTool==='function'){closeRunner(true);leave();mode='tool';toolOpening=true;try{return window.axOpenTool(TOOLS[id])}finally{toolOpening=false}}
  if(id==='apps'&&!toolOpening){closeRunner(true);UI.v='home';UI.id=null;UI.sheet=null;UI.dlg=null;UI.q='';return openStore()}
  if(id!=='apps'){closeRunner(true);leave()}else mode='tool';
  return prevOpen.apply(this,arguments)};
window.renderModuleView=function(id){if(id==='apps'&&mode==='store'){try{return render(true)}catch(e){console.error('[apps]',e);leave()}return}
  if(!(id==='apps'&&mode==='tool'))leave();else leave();return prevRender.apply(this,arguments)};
new MutationObserver(()=>{if(!appEl.classList.contains('open')){closeRunner(true);UI.sheet=null;UI.dlg=null;setTimeout(()=>{if(!appEl.classList.contains('open'))leave()},400)}}).observe(appEl,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if(appEl.classList.contains('apx-on')&&!box.querySelector('.apx-app'))leave()}).observe(box,{childList:true});
/* 系统返回键：详情 → 列表 */
const back=document.getElementById('modBackBtn');
back&&back.addEventListener('click',e=>{if(runner){e.stopImmediatePropagation();e.preventDefault();closeRunner();return}
  if(cur()==='apps'&&mode==='store'&&(UI.v!=='home'||UI.sheet||UI.dlg)){e.stopImmediatePropagation();e.preventDefault();UI.sheet=null;UI.dlg=null;UI.v='home';render()}},true);

/* ---------- 第二页：专注 / 记账 小组件行（槽位不够，放成一行小胶囊） ---------- */
function p2w(){const pg=document.querySelector('#scDesk .dk-pane.p2 .can-page');if(!pg||pg.querySelector('.apx-p2w'))return !!pg;
  const w=document.createElement('div');w.className='apx-p2w';w.setAttribute('role','group');w.setAttribute('aria-label','小工具');
  w.innerHTML=`<button type="button" data-t="focus" aria-label="专注"><b>[ FOCUS ]</b><small>专注</small></button><button type="button" data-t="ledger" aria-label="记账"><b>[ LEDGER ]</b><small>记账</small></button>`;
  w.querySelectorAll('[data-t]').forEach(b=>{b.addEventListener('mousedown',e=>e.stopPropagation());b.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});b.onclick=e=>{e.stopPropagation();window.openModuleApp(b.dataset.t)}});
  pg.appendChild(w);return true}
if(!p2w()){let n=0;const t=setInterval(()=>{if(p2w()||++n>120)clearInterval(t)},500)}

window.scApps={__v:1,open:openStore,run,install:installFromFile,list:()=>apps().map(a=>({id:a.id,name:a.name,author:a.author,version:a.version})),exportCard};
})();
