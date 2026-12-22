/* Stratum Clausum 专属 PNG 卡片 v2（车票卡面）
   一张普通 PNG（任何地方都能看），tEXt 块 keyword 'sclausum' 里装数据：
     'SC1:z:'+base64(deflate(JSON))  或  'SC1:j:'+base64(JSON)
   JSON = {format:'sclausum-card',v:1,kind:'character'|'worldbook'|'theme'|'bundle',app:'Stratum Clausum',created,data:{…}}
   对外：window.SCCard = {exportCharacter(id), exportWorldbook(bookId), exportTheme(), detect(file|ArrayBuffer), import(file,opt)} */
(function(){
'use strict';
if(typeof appData==='undefined')return;
const vp=()=>document.getElementById('phoneViewport')||document.body;
const PD=()=>appData.partitionsData||(appData.partitionsData={});
const chars=()=>PD().archiveProfiles||(PD().archiveProfiles=[]);
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=n=>String(n||'').split('·')[0].trim()||String(n||'');
const clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const KW='sclausum',FMT='sclausum-card',APP='Stratum Clausum';
const KIND_CN={character:'角色卡',worldbook:'世界书卡',theme:'主题卡',bundle:'合集卡'};

/* ---------- 轻提示（盖在所有弹层之上） ---------- */
function toast(t){let el=document.querySelector('.scc-toast');if(!el){el=document.createElement('div');el.className='scc-toast';vp().appendChild(el)}
  el.textContent=t;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('show'),2600)}

/* ---------- PNG 读写 ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xffffffff)>>>0}
function u8b64(u){let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
function b64u8(s){const b=atob(String(s).replace(/\s+/g,''));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
async function pipe(u,stream){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(stream)).arrayBuffer())}
async function encode(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));
  if(typeof CompressionStream!=='undefined'){try{const z=await pipe(raw,new CompressionStream('deflate'));if(z.length<raw.length)return 'SC1:z:'+u8b64(z)}catch(e){}}
  return 'SC1:j:'+u8b64(raw)}
async function decode(text){text=String(text||'').trim();let u;
  if(text.startsWith('SC1:z:')){if(typeof DecompressionStream==='undefined')throw new Error('这个浏览器太旧，读不了压缩卡片');u=await pipe(b64u8(text.slice(6)),new DecompressionStream('deflate'))}
  else if(text.startsWith('SC1:j:'))u=b64u8(text.slice(6));
  else if(text.startsWith('{'))return JSON.parse(text);
  else u=b64u8(text);
  return JSON.parse(new TextDecoder().decode(u))}
function chunksOf(u){const dv=new DataView(u.buffer,u.byteOffset,u.byteLength);if(u.length<8||dv.getUint32(0)!==0x89504e47||dv.getUint32(4)!==0x0d0a1a0a)return null;
  const out=[];let p=8;while(p+12<=u.length){const len=dv.getUint32(p),type=String.fromCharCode(u[p+4],u[p+5],u[p+6],u[p+7]);out.push({type,off:p,len,data:u.subarray(p+8,p+8+len)});p+=12+len;if(type==='IEND')break}return out}
async function rawPayload(u){const C=chunksOf(u);if(!C)return null;
  for(const c of C){const d=c.data;
    if(c.type==='tEXt'){const z=d.indexOf(0);if(z<0)continue;if(new TextDecoder('latin1').decode(d.subarray(0,z))!==KW)continue;return new TextDecoder('latin1').decode(d.subarray(z+1))}
    if(c.type==='iTXt'){const z=d.indexOf(0);if(z<0||new TextDecoder().decode(d.subarray(0,z))!==KW)continue;const comp=d[z+1];let q=z+3;q=d.indexOf(0,q)+1;q=d.indexOf(0,q)+1;let body=d.subarray(q);
      if(comp===1)body=await pipe(body,new DecompressionStream('deflate'));return new TextDecoder().decode(body)}}
  return null}
function textChunk(key,val){const k=new TextEncoder().encode(key),v=new TextEncoder().encode(val);const body=new Uint8Array(4+k.length+1+v.length);
  body.set([0x74,0x45,0x58,0x74],0);body.set(k,4);body[4+k.length]=0;body.set(v,5+k.length);
  const out=new Uint8Array(12+k.length+1+v.length),dv=new DataView(out.buffer);dv.setUint32(0,k.length+1+v.length);out.set(body,4);dv.setUint32(out.length-4,crc32(body));return out}
async function embed(pngBlob,text){const u=new Uint8Array(await pngBlob.arrayBuffer());const C=chunksOf(u);const iend=C.find(c=>c.type==='IEND');
  const ch=textChunk(KW,text);const out=new Uint8Array(u.length+ch.length);out.set(u.subarray(0,iend.off),0);out.set(ch,iend.off);out.set(u.subarray(iend.off),iend.off+ch.length);return new Blob([out],{type:'image/png'})}

async function toU8(x){if(!x)return null;if(x instanceof Uint8Array)return x;if(x instanceof ArrayBuffer)return new Uint8Array(x);if(x.arrayBuffer)return new Uint8Array(await x.arrayBuffer());return null}
/* detect：是本手机的卡 → {kind,data,v,created,app}；不是 → null；是但读坏了 → 抛错 */
async function detect(x){const u=await toU8(x);if(!u)return null;const raw=await rawPayload(u);if(raw==null)return null;
  let o;try{o=await decode(raw)}catch(e){const er=new Error(e.message&&/浏览器/.test(e.message)?e.message:'卡片数据损坏，读不了');er.sc=true;throw er}
  if(!o||o.format!==FMT||!o.data||!KIND_CN[o.kind]){const er=new Error('不是能识别的 Stratum Clausum 卡片');er.sc=true;throw er}
  return {kind:o.kind,data:o.data,v:o.v,created:o.created,app:o.app}}
const isPng=f=>f&&(/png/i.test(f.type||'')||/\.png$/i.test(f.name||''));

/* ---------- 数据打包 ---------- */
const books=()=>(PD().worldbooks||[]).filter(Boolean);
const entriesOf=id=>(PD().worldbookEntries||[]).filter(e=>e&&e.book===id).sort((a,b)=>(a.ord||0)-(b.ord||0));
function packBook(bk){const b=clone(bk);delete b.id;delete b.pri;const ents=entriesOf(bk.id).map(e=>{const x=clone(e);delete x.id;delete x.book;return x});return {book:b,entries:ents}}
function remarkOf(id){try{if(window.scConvo&&scConvo.remark)return scConvo.remark.get(id)||''}catch(e){}return ''}
function packChar(c,o){o=o||{};const ch=clone(c);const srcId=ch.id;delete ch.id;
  if(!o.affinity)delete ch.affinity;if(!o.memories)delete ch.memories;
  let w=null;try{if(window.scShell&&scShell.wx)w=scShell.wx(c.id)}catch(e){}
  const data={char:ch,srcId,remark:remarkOf(c.id)||'',wx:w?{wxid:w.wxid,wxname:w.wxname}:null,worldbooks:[]};
  if(o.books!==false)data.worldbooks=books().filter(b=>b.scope==='char'&&b.charId===c.id).map(packBook);
  if(o.peek){const pk=PD().axsPeek&&PD().axsPeek[c.id];if(pk&&pk.deco)data.peekDeco=clone(pk.deco)}
  return data}
function activeChar(){const L=chars();return L.find(c=>c.id===PD().activeCharId)||L[0]||null}
function packTheme(o){o=o||{};const t=clone(appData.theme||{});const data={theme:t,homeMode:localStorage.getItem('scDeskV2')==='off'?'off':'on'};
  if(o.peek){const c=activeChar(),pk=c&&PD().axsPeek&&PD().axsPeek[c.id];if(pk&&pk.deco){data.peekDeco=clone(pk.deco);data.peekFrom=short(c.name)}}
  return data}
const wrapPayload=(kind,data)=>({format:FMT,v:1,kind,app:APP,created:new Date().toISOString(),data});

/* ---------- 导入 ---------- */
function ensureWB(){const pd=PD();pd.worldbooks=Array.isArray(pd.worldbooks)?pd.worldbooks:[];pd.worldbookEntries=Array.isArray(pd.worldbookEntries)?pd.worldbookEntries:[];try{window.wbkEnsure&&wbkEnsure()}catch(e){}}
function addBook(pk,scope,charId,target){ensureWB();const pd=PD();
  if(target){const bk=books().find(b=>b.id===target);if(bk){let o=entriesOf(bk.id).reduce((m,e)=>Math.max(m,e.ord||0),0)+1;
      (pk.entries||[]).forEach(e=>{const x=clone(e);x.id=uid('wb_');x.book=bk.id;x.ord=o++;pd.worldbookEntries.push(x)});
      if(pk.book&&pk.book.heads)bk.heads=Object.assign({},bk.heads||{},pk.book.heads);return {book:bk,n:(pk.entries||[]).length,into:true}}}
  const bk=Object.assign({},clone(pk.book||{}));bk.id=uid('wbk_');bk.name=String(bk.name||'导入的世界书').slice(0,30);bk.scope=scope;bk.charId=scope==='char'?charId:'';bk.enabled=bk.enabled!==false;bk.ts=Date.now();delete bk.pri;
  pd.worldbooks.unshift(bk);(pk.entries||[]).forEach((e,i)=>{const x=clone(e);x.id=uid('wb_')+i;x.book=bk.id;if(x.ord==null)x.ord=i+1;pd.worldbookEntries.push(x)});
  try{window.wbkEnsure&&wbkEnsure()}catch(e){}return {book:bk,n:(pk.entries||[]).length}}
function importCharacter(d){const L=chars();const c=clone(d.char||{});c.id='ar_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  if(!c.name)c.name='未命名';if(c.affinity==null)c.affinity=50;if(!Array.isArray(c.memories))c.memories=[];if(!c.persona)c.persona='温柔安静的陪伴者。';
  if(!c.wxid&&d.wx&&d.wx.wxid)c.wxid=d.wx.wxid;L.push(c);
  try{const sd=window.scShell&&scShell.data&&scShell.data();if(sd&&sd.wx&&d.wx)sd.wx[c.id]={wxid:c.wxid||d.wx.wxid,wxname:d.wx.wxname||short(c.name)}}catch(e){}
  if(d.remark){try{window.scConvo&&scConvo.remark&&scConvo.remark.set(c.id,d.remark)}catch(e){}}
  if(d.peekDeco){const all=PD().axsPeek||(PD().axsPeek={});all[c.id]=Object.assign(all[c.id]||{photos:[],calls:[],chats:[],ai:{},cleaned:1},{deco:clone(d.peekDeco)})}
  let nb=0,ne=0;(d.worldbooks||[]).forEach(pk=>{const r=addBook(pk,'char',c.id);nb++;ne+=r.n});
  if(!PD().activeCharId)PD().activeCharId=c.id;save();
  try{window.dispatchEvent(new CustomEvent('char-import-save',{detail:{charId:c.id}}))}catch(e){}
  refreshViews();return {char:c,books:nb,entries:ne}}
function importWorldbook(d,opt){const r=addBook(d,'global','',opt&&opt.target);save();refreshViews();return r}
function applyTheme(d,withPeek){const t=d.theme||{};appData.theme=Object.assign({},appData.theme||{},clone(t));
  if(withPeek&&d.peekDeco){const c=activeChar();if(c){const all=PD().axsPeek||(PD().axsPeek={});all[c.id]=Object.assign(all[c.id]||{photos:[],calls:[],chats:[],ai:{},cleaned:1},{deco:clone(d.peekDeco)})}}
  save();['applyThemeClasses','drawWallpaper','renderHomeGrids','renderHomeWidgets','renderBeautifyScale','renderBeautifyPanels'].forEach(k=>{try{typeof window[k]==='function'&&window[k]()}catch(e){}})}
function importTheme(d,opt){return new Promise(res=>{const n=themeStats(d.theme||{});
  const peekC=activeChar();const hasPeek=!!(d.peekDeco&&peekC);
  sheetAlert({title:'应用这张主题卡？',msg:`会替换当前的壁纸、图标、字体、小组件与桌面预设（${n.join(' · ')||'基础设置'}）。锁屏密码等不会改动。`,
    check:hasPeek?`同时应用查手机美化到「${short(peekC.name)}」`:'',ok:'应用',onOk:chk=>{applyTheme(d,chk);res({applied:true,peek:!!chk})},onCancel:()=>res({applied:false})})})}
function refreshViews(){try{if(typeof currentModuleId!=='undefined'&&document.getElementById('moduleApp').classList.contains('open')&&/archive|worldbook/.test(currentModuleId))window.renderModuleView(currentModuleId)}catch(e){}
  try{window.scShell&&scShell.isOpen&&scShell.isOpen()&&scShell.refresh()}catch(e){}}
/* import：识别并按卡片种类导入（不管从哪个按钮进来）。不是本手机的卡 → null */
async function importCard(file,opt){opt=opt||{};let r;try{r=await detect(file)}catch(e){toast(e.message||'卡片读取失败');return {kind:'error',error:e}}
  if(!r)return null;toast(`识别到 Stratum Clausum ${KIND_CN[r.kind]}`);await wait(650);
  if(r.kind==='character'){const x=importCharacter(r.data);toast(`已导入角色「${short(x.char.name)}」${x.books?` · 世界书 ${x.books} 本 ${x.entries} 条`:''}`);return {kind:'character',char:x.char,books:x.books}}
  if(r.kind==='worldbook'){const x=importWorldbook(r.data,opt);toast(x.into?`已导入 ${x.n} 条到「${x.book.name}」`:`已导入世界书「${x.book.name}」· ${x.n} 条 · 全局生效`);return {kind:'worldbook',book:x.book}}
  if(r.kind==='theme'){const x=await importTheme(r.data,opt);if(x.applied)toast('主题已应用'+(x.peek?'，查手机美化也已更新':''));return {kind:'theme',applied:x.applied}}
  if(r.kind==='bundle'){const d=r.data;let nc=0,nb=0,last=null;(d.characters||[]).forEach(cd=>{last=importCharacter(cd).char;nc++});(d.worldbooks||[]).forEach(bd=>{importWorldbook(bd);nb++});
    let th=false;if(d.theme){th=(await importTheme(d.theme,opt)).applied}
    toast(`已导入合集：角色 ${nc} · 世界书 ${nb}${th?' · 主题':''}`);return {kind:'bundle',char:last,characters:nc,worldbooks:nb}}
  return null}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function pickFile(accept){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept||'image/png,.png';i.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(i);
  let done=false;i.onchange=()=>{done=true;res((i.files||[])[0]||null);i.remove()};window.addEventListener('focus',()=>setTimeout(()=>{if(!done&&!(i.files&&i.files.length)){res(null);i.remove()}},1500),{once:true});i.click()})}
async function pickAndImport(opt){const f=await pickFile('image/png,.png');if(!f)return null;const r=await importCard(f,opt);if(r===null)toast('这张图片不是 Stratum Clausum 卡片');return r}

/* ---------- 画布工具 ---------- */
const SERIF='"Songti SC","STSong","Noto Serif SC","Noto Serif CJK SC","Source Han Serif SC",Georgia,"Times New Roman",serif';
const SANS='-apple-system,"SF Pro Text","PingFang SC","Helvetica Neue","Noto Sans SC","WenQuanYi Zen Hei",Arial,sans-serif';
const MONO='"SF Mono",Menlo,"DejaVu Sans Mono",monospace';
const W=1080,H=1440;
function loadImg(src){return new Promise(res=>{if(!src)return res(null);const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function cover(ctx,img,x,y,w,h,fy){const s=Math.max(w/img.width,h/img.height),iw=img.width*s,ih=img.height*s;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)*(fy==null?.5:fy),iw,ih)}
function soft(img,n){const c=document.createElement('canvas');c.width=n;c.height=Math.max(1,Math.round(n*img.height/img.width));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c.width,c.height);return c}
function spaced(ctx,t,x,y,sp,align){t=String(t);const ws=[...t].map(ch=>ctx.measureText(ch).width);const tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
  let cx=align==='right'?x-tot:align==='center'?x-tot/2:x;const a0=ctx.textAlign;ctx.textAlign='left';[...t].forEach((ch,i)=>{ctx.fillText(ch,cx,y);cx+=ws[i]+sp});ctx.textAlign=a0;return tot}
function fit(ctx,t,maxW,size,min,font){let s=size;do{ctx.font=font.replace('$',s);if(ctx.measureText(t).width<=maxW)break;s-=2}while(s>min);return s}
function wrap(ctx,text,maxW,maxLines){const out=[];const paras=String(text||'').replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean);
  for(const p of paras){let line='';const toks=p.match(/[A-Za-z0-9’'\-.,!?:;]+ ?|./gu)||[];
    for(const tk of toks){if(ctx.measureText(line+tk).width>maxW&&line){out.push(line.trimEnd());line=tk.trimStart();if(out.length>=maxLines)break}else line+=tk}
    if(out.length>=maxLines)break;if(line)out.push(line.trimEnd());if(out.length>=maxLines)break}
  const full=out.join('').length<String(text||'').replace(/\s+/g,'').length-1;
  if(out.length>maxLines)out.length=maxLines;
  if(full&&out.length){let l=out[out.length-1];while(l&&ctx.measureText(l+'…').width>maxW)l=l.slice(0,-1);out[out.length-1]=l+'…'}
  return out}
function dots(ctx,x,y,w,h,step,col,rFn){ctx.fillStyle=col;for(let yy=y;yy<y+h;yy+=step)for(let xx=x+((Math.round((yy-y)/step)%2)*step/2);xx<x+w;xx+=step){const r=rFn?rFn(xx,yy):1.6;if(r<=.15)continue;ctx.beginPath();ctx.arc(xx,yy,r,0,6.2832);ctx.fill()}}
function hash(s){let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0}
function barcode(ctx,x,y,w,h,seed,col){ctx.fillStyle=col;let r=seed||1;let cx=x;while(cx<x+w){r=(Math.imul(r,1103515245)+12345)>>>0;const bw=1+(r>>>28)%4;if((r>>>20)&1)ctx.fillRect(cx,y,bw*1.6,h);cx+=bw*1.6+2}}
function frame(ctx,dark){ctx.save();rr(ctx,22,22,W-44,H-44,46);ctx.lineWidth=2;ctx.strokeStyle=dark?'rgba(255,255,255,.16)':'rgba(0,0,0,.10)';ctx.stroke();
  // 角标
  ctx.strokeStyle=dark?'rgba(255,255,255,.42)':'rgba(0,0,0,.36)';ctx.lineWidth=2.4;[[46,46,1,1],[W-46,46,-1,1],[46,H-46,1,-1],[W-46,H-46,-1,-1]].forEach(([x,y,a,b])=>{ctx.beginPath();ctx.moveTo(x,y+b*26);ctx.lineTo(x,y);ctx.lineTo(x+a*26,y);ctx.stroke()});ctx.restore()}
function header(ctx,dark,no,label){ctx.save();ctx.fillStyle=dark?'rgba(255,255,255,.82)':'rgba(17,17,19,.82)';ctx.font=`600 22px ${SANS}`;ctx.textBaseline='middle';spaced(ctx,'STRATUM CLAUSUM',86,96,6);
  ctx.font=`500 20px ${MONO}`;ctx.fillStyle=dark?'rgba(255,255,255,.55)':'rgba(17,17,19,.5)';spaced(ctx,(label?label+'  ':'')+'No.'+String(no%10000).padStart(4,'0'),W-86,96,3,'right');
  dots(ctx,86,124,150,10,10,dark?'rgba(255,255,255,.35)':'rgba(0,0,0,.28)',()=>1.4);ctx.restore()}
function footer(ctx,dark,title,right,seed){ctx.save();ctx.textBaseline='middle';const y=H-96;ctx.strokeStyle=dark?'rgba(255,255,255,.14)':'rgba(0,0,0,.12)';ctx.setLineDash([2,8]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(86,y-44);ctx.lineTo(W-86,y-44);ctx.stroke();ctx.setLineDash([]);
  ctx.font=`600 20px ${SANS}`;ctx.fillStyle=dark?'rgba(255,255,255,.66)':'rgba(17,17,19,.62)';spaced(ctx,title,86,y,5);
  barcode(ctx,W-86-170,y-14,170,28,seed,dark?'rgba(255,255,255,.5)':'rgba(17,17,19,.5)');
  if(right){ctx.font=`500 22px ${SANS}`;ctx.fillStyle=dark?'rgba(255,255,255,.5)':'rgba(17,17,19,.5)';ctx.textAlign='right';ctx.fillText(right,W-86-190,y)}ctx.restore()}
function chip(ctx,x,y,t,dark){ctx.font=`500 26px ${SANS}`;const w=ctx.measureText(t).width+40;rr(ctx,x,y,w,50,25);ctx.fillStyle=dark?'rgba(255,255,255,.11)':'rgba(0,0,0,.06)';ctx.fill();ctx.fillStyle=dark?'rgba(255,255,255,.86)':'rgba(17,17,19,.78)';ctx.textBaseline='middle';ctx.fillText(t,x+20,y+26);return w}
function newCanvas(){const c=document.createElement('canvas');c.width=W;c.height=H;const ctx=c.getContext('2d');ctx.save();rr(ctx,0,0,W,H,64);ctx.clip();return [c,ctx]}

/* ---------- 车票卡面（灰阶纸质车票） ---------- */
const realAvatar=c=>c&&c.avatar&&!c.avatarAuto&&/^data:image\/(png|jpe?g|webp|gif)/.test(c.avatar)?c.avatar:'';
const TX={x:60,y:64,w:960,h:1312,perf:1046};
const INK='#141416',INK2='rgba(20,20,22,.62)',INK3='rgba(20,20,22,.38)';
function ell(ctx,t,maxW){t=String(t==null?'':t);if(ctx.measureText(t).width<=maxW)return t;while(t&&ctx.measureText(t+'…').width>maxW)t=t.slice(0,-1);return t+'…'}
function noisePat(ctx,seed){const n=document.createElement('canvas');n.width=n.height=192;const x=n.getContext('2d'),id=x.createImageData(192,192);let r=seed||7;
  for(let i=0;i<id.data.length;i+=4){r=(Math.imul(r,1664525)+1013904223)>>>0;const v=(r>>>24);const d=v>128?255:0;id.data[i]=id.data[i+1]=id.data[i+2]=d;id.data[i+3]=((r>>>16)&255)<30?10+((r>>>8)&15):0}
  x.putImageData(id,0,0);return ctx.createPattern(n,'repeat')}
function userCity(){try{const m=PD().mapData;const n=m&&m.me&&m.me.name;if(n)return String(n).split(/[,，·\s]/)[0]||String(n)}catch(e){}return '你身边'}
function tno(seed){const L='ABCDEFGHJKLMNPQRSTUVWXYZ';return L[seed%24]+String(seed%1000000).padStart(6,'0')}
function trainNo(seed){return 'GDKZTC'[seed%6]+String(1+(seed>>>8)%9899)}
function bdOf(b){const m=String(b||'').match(/(?:\d{4}-)?(\d{1,2})-(\d{1,2})$/);return m?{m:+m[1],d:+m[2]}:null}
/* 纸张：锯齿边、两侧半圆缺口、撕线、纹理、防伪波纹 */
function paper(seed){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const {x:X,y:Y,w:Wd,h:Ht,perf:P}=TX;
  rr(x,X,Y,Wd,Ht,26);const g=x.createLinearGradient(0,Y,0,Y+Ht);g.addColorStop(0,'#f6f5f1');g.addColorStop(.55,'#efeee9');g.addColorStop(1,'#e6e5df');x.fillStyle=g;x.fill();
  x.save();x.clip();x.fillStyle=noisePat(x,seed);x.fillRect(X,Y,Wd,Ht);
  // 防伪波纹
  x.strokeStyle='rgba(20,20,22,.045)';x.lineWidth=1.4;for(let k=0;k<26;k++){x.beginPath();for(let xx=X;xx<=X+Wd;xx+=8){const yy=Y+150+k*34+Math.sin((xx+k*37)/58)*9+Math.sin((xx-k*11)/23)*3;xx===X?x.moveTo(xx,yy):x.lineTo(xx,yy)}x.stroke()}
  // 大号底纹字
  x.fillStyle='rgba(20,20,22,.035)';x.font=`700 260px ${SERIF}`;x.textAlign='center';x.textBaseline='middle';x.fillText('郁闭层',W/2,600);x.textAlign='left';
  // 顶部深色票头条
  x.fillStyle='#1c1c1e';x.fillRect(X,Y,Wd,118);x.fillStyle=noisePat(x,seed+3);x.fillRect(X,Y,Wd,118);
  x.restore();
  x.globalCompositeOperation='destination-out';
  // 两侧缺口
  [X,X+Wd].forEach(cx=>{x.beginPath();x.arc(cx,P,34,0,6.2832);x.fill()});
  // 顶/底锯齿
  for(let xx=X+40;xx<=X+Wd-40;xx+=32){x.beginPath();x.arc(xx,Y,7,0,6.2832);x.fill();x.beginPath();x.arc(xx,Y+Ht,7,0,6.2832);x.fill()}
  // 撕线小孔
  for(let xx=X+52;xx<=X+Wd-52;xx+=22){x.beginPath();x.arc(xx,P,3.6,0,6.2832);x.fill()}
  x.globalCompositeOperation='source-over';return c}
function qr(ctx,x,y,s,seed){const n=25,m=s/n;let r=seed||9;ctx.fillStyle=INK;
  const fin=(i,j)=>(i<7&&j<7)||(i>=n-7&&j<7)||(i<7&&j>=n-7);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(fin(i,j))continue;r=(Math.imul(r,1103515245)+12345)>>>0;if((r>>>17)&1){ctx.beginPath();ctx.arc(x+(i+.5)*m,y+(j+.5)*m,m*.42,0,6.2832);ctx.fill()}}
  [[0,0],[n-7,0],[0,n-7]].forEach(([i,j])=>{ctx.fillRect(x+i*m,y+j*m,7*m,7*m);ctx.clearRect&&0;ctx.fillStyle='#efeee9';ctx.fillRect(x+(i+1)*m,y+(j+1)*m,5*m,5*m);ctx.fillStyle=INK;ctx.fillRect(x+(i+2)*m,y+(j+2)*m,3*m,3*m)})}
function stamp(ctx,cx,cy,text,sub,rot){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.globalAlpha=.78;ctx.strokeStyle=INK;ctx.fillStyle=INK;ctx.lineWidth=5;
  ctx.beginPath();ctx.ellipse(0,0,118,70,0,0,6.2832);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,104,57,0,0,6.2832);ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 44px ${SANS}`;spaced(ctx,text,0,-6,8,'center');ctx.font=`600 15px ${MONO}`;spaced(ctx,sub,0,30,3,'center');
  // 墨迹斑驳
  ctx.globalCompositeOperation='destination-out';let r=77;for(let i=0;i<90;i++){r=(Math.imul(r,1664525)+1013904223)>>>0;ctx.beginPath();ctx.arc(((r>>>8)%240)-120,((r>>>16)%150)-75,1+(r>>>28)%3,0,6.2832);ctx.fill()}
  ctx.restore()}
function avatarStamp(ctx,cx,cy,R,img,glyph){ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,6.2832);ctx.closePath();ctx.save();ctx.clip();
  if(img){ctx.filter='grayscale(1) contrast(1.08)';cover(ctx,img,cx-R,cy-R,2*R,2*R,.3);ctx.filter='none'}else{ctx.fillStyle='#d9d8d3';ctx.fillRect(cx-R,cy-R,2*R,2*R);ctx.fillStyle=INK;ctx.font=`500 ${R*1.05}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph||'?',cx,cy+4)}
  ctx.restore();ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();ctx.setLineDash([3,5]);ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R+10,0,6.2832);ctx.strokeStyle=INK2;ctx.stroke();ctx.restore()}
/* t: {kind,label,no,from,fromEn,to,toEn,train,date,dateSub,seat,seatSub,fare,cls,name,nameSub,idLine,fine,img,glyph,stub(ctx,x,y,w,h),stubLines,seed,chk} */
async function drawTicket(t){const [cv,ctx]=newCanvas();{const g=ctx.createRadialGradient(W/2,H*.4,100,W/2,H*.5,1000);g.addColorStop(0,'#dedeDA');g.addColorStop(1,'#c9c9c5');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  const p=paper(t.seed);ctx.save();ctx.shadowColor='rgba(0,0,0,.28)';ctx.shadowBlur=46;ctx.shadowOffsetY=20;ctx.drawImage(p,0,0);ctx.restore();
  const {x:X,y:Y,w:Wd,perf:P}=TX,L=X+56,R=X+Wd-56,CW=R-L;ctx.textBaseline='alphabetic';
  // 票头
  ctx.fillStyle='rgba(255,255,255,.92)';ctx.font=`600 26px ${SANS}`;spaced(ctx,'STRATUM CLAUSUM',L,Y+56,5);ctx.font=`500 22px ${SANS}`;ctx.fillStyle='rgba(255,255,255,.58)';spaced(ctx,'郁闭层 · '+t.label,L,Y+92,4);
  ctx.font=`600 46px ${MONO}`;ctx.fillStyle='#fff';ctx.textAlign='right';ctx.fillText(t.no,R,Y+74);ctx.font=`500 18px ${MONO}`;ctx.fillStyle='rgba(255,255,255,.5)';spaced(ctx,'TICKET NO.',R,Y+100,3,'right');ctx.textAlign='left';
  // 站名
  const sy=Y+268,half=CW*.36;
  ctx.fillStyle=INK;let fs=fit(ctx,t.from,half,84,40,`600 $px ${SERIF}`);ctx.fillText(t.from,L,sy);
  fs=fit(ctx,t.to,half,84,40,`600 $px ${SERIF}`);ctx.textAlign='right';ctx.fillText(t.to,R,sy);ctx.textAlign='left';
  ctx.font=`500 22px ${MONO}`;ctx.fillStyle=INK3;spaced(ctx,ell(ctx,t.fromEn,half),L,sy+44,3);spaced(ctx,ell(ctx,t.toEn,half),R,sy+44,3,'right');
  const mx=X+Wd/2;ctx.font=`700 40px ${MONO}`;ctx.fillStyle=INK;ctx.textAlign='center';ctx.fillText(t.train,mx,sy-44);ctx.textAlign='left';
  ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx-90,sy-18);ctx.lineTo(mx+90,sy-18);ctx.lineTo(mx+74,sy-30);ctx.stroke();
  ctx.font=`500 18px ${MONO}`;ctx.fillStyle=INK3;spaced(ctx,'TRAIN',mx,sy+12,4,'center');
  // 分隔
  ctx.strokeStyle='rgba(20,20,22,.18)';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(L,sy+86);ctx.lineTo(R,sy+86);ctx.stroke();ctx.setLineDash([]);
  // 信息格
  const cell=(x,y,w,lab,en,val,sub)=>{ctx.font=`500 20px ${SANS}`;ctx.fillStyle=INK3;spaced(ctx,lab+'  '+en,x,y,2);ctx.fillStyle=INK;fit(ctx,val,w,50,26,`600 $px ${SANS}`);ctx.fillText(ell(ctx,val,w),x,y+58);
    if(sub){ctx.font=`400 24px ${SANS}`;ctx.fillStyle=INK2;ctx.fillText(ell(ctx,sub,w),x,y+96)}};
  const gy=sy+144,cw=CW/2-20;
  cell(L,gy,cw,'发车','DEPART',t.date,t.dateSub);cell(L+CW/2+20,gy,cw,'座位','SEAT',t.seat,t.seatSub);
  cell(L,gy+150,cw,'票价','FARE',t.fare,'');cell(L+CW/2+20,gy+150,cw,'席别','CLASS',t.cls,'');
  // 乘客
  const py=gy+300;ctx.strokeStyle='rgba(20,20,22,.18)';ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(L,py-26);ctx.lineTo(R,py-26);ctx.stroke();ctx.setLineDash([]);
  avatarStamp(ctx,L+64,py+66,58,t.img,t.glyph);
  const nx=L+160,nw=R-nx-210;ctx.fillStyle=INK;fit(ctx,t.name,nw,62,34,`600 $px ${SERIF}`);ctx.fillText(ell(ctx,t.name,nw),nx,py+60);
  ctx.font=`500 22px ${MONO}`;ctx.fillStyle=INK3;spaced(ctx,ell(ctx,t.nameSub,nw),nx,py+98,2);ctx.font=`500 22px ${MONO}`;ctx.fillStyle=INK2;ctx.fillText(ell(ctx,t.idLine,nw+190),nx,py+134);
  // 细则
  const fy=py+168,fh=P-40-fy;ctx.save();rr(ctx,L,fy,CW,fh,14);ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(20,20,22,.28)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  ctx.font=`400 25px ${SERIF}`;ctx.fillStyle=INK2;const lines=wrap(ctx,t.fine||'——',CW-48,Math.max(1,Math.floor((fh-28)/38)));lines.forEach((l,i)=>ctx.fillText(l,L+24,fy+44+i*38));
  if(t.chk!==false)stamp(ctx,R-130,py+40,'已检票',t.no+' SC',-.22);
  // 存根
  const st=P+30,sh=TX.y+TX.h-st-30;ctx.font=`500 18px ${MONO}`;ctx.fillStyle=INK3;spaced(ctx,'— 存根 STUB · 沿虚线撕下 —',X+Wd/2,P-16,3,'center');
  const bx=L,bs=sh-30;if(t.stub)await t.stub(ctx,bx,st+8,bs,bs);else qr(ctx,bx,st+8,bs,t.seed);
  const tx=bx+bs+40,tw=R-tx;ctx.fillStyle=INK;ctx.font=`600 34px ${SANS}`;ctx.fillText(ell(ctx,t.from+' → '+t.to,tw),tx,st+48);
  ctx.font=`500 24px ${SANS}`;ctx.fillStyle=INK2;(t.stubLines||[]).slice(0,2).forEach((l,i)=>ctx.fillText(ell(ctx,l,tw),tx,st+90+i*36));
  barcode(ctx,tx,st+bs-82,tw,52,t.seed,INK);ctx.font=`500 19px ${MONO}`;ctx.fillStyle=INK2;ctx.fillText(ell(ctx,String(t.seed).padStart(10,'0')+t.no+' SC售',tw),tx,st+bs+2);
  ctx.restore();return cv}

/* ---------- 档案卡（黑底 · 灰阶肖像 · 衬线大名 · HUD 键值） ---------- */
/* d: {label,no,subj,img,glyph,name,nameSub,status,kv:[[k,v]x6],para,paraLab,tags,seed,portrait(ctx,x,y,w,h)} */
/* ---------- 学院风档案卡 v4：同一张「郁闭学院」表格纸，角色=学籍档案 / 世界书=藏书目录卡 / 主题=学院配色册 ---------- */
const ASSET=(()=>{const s=document.querySelector('script[src*="sccard.js"]');return s?s.src.replace(/sccard\.js.*$/,''):''})();
const CG='"Cormorant Garamond",Georgia,"Times New Roman",serif';
async function fontsReady(){try{await Promise.race([Promise.all([document.fonts.load('italic 500 80px "Cormorant Garamond"'),document.fonts.load('500 80px "Cormorant Garamond"')]),new Promise(r=>setTimeout(r,1200))])}catch(e){}}
function crest(ctx,cx,cy,R,col,mono){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;
  // 月桂枝：左右两弧叶片
  for(const s of [-1,1]){ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(cx,cy,R,s<0?Math.PI*.62:Math.PI*.38,s<0?Math.PI*1.42:-Math.PI*.42,s>0);ctx.stroke();
    for(let i=0;i<9;i++){const a=s<0?Math.PI*(.66+i*.085):Math.PI*(.34-i*.085);const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
      for(const o of [1,-1]){ctx.save();ctx.translate(x,y);ctx.rotate(a+(s<0?-1:1)*Math.PI/2*-1+o*.55+(s<0?Math.PI:0));ctx.beginPath();ctx.ellipse(0,-9,3.4,9,0,0,Math.PI*2);ctx.fill();ctx.restore()}}}
  ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,R*.62,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,R*.55,0,Math.PI*2);ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 500 ${R*.56}px ${CG}`;ctx.fillText(mono||'SC',cx,cy+2);
  ctx.font=`500 ${Math.round(R*.17)}px ${CG}`;ctx.beginPath();ctx.moveTo(cx-R*.35,cy+R*1.05);ctx.lineTo(cx+R*.35,cy+R*1.05);ctx.stroke();
  ctx.restore();ctx.textAlign='left';ctx.textBaseline='alphabetic'}
function clip(ctx,x,y){ctx.save();ctx.translate(x,y);ctx.rotate(-.2);ctx.strokeStyle='rgba(90,92,88,.9)';ctx.lineWidth=4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,60);ctx.lineTo(0,8);ctx.arc(12,8,12,Math.PI,0);ctx.lineTo(24,74);ctx.arc(14,74,10,0,Math.PI);ctx.lineTo(4,18);ctx.stroke();ctx.restore()}
function ruled(ctx,x0,x1,y,col,dash){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1.2;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();ctx.restore()}
function biLab(ctx,cn,en,x,y,G,I3){ctx.font=`600 17px ${SERIF}`;ctx.fillStyle=G;ctx.fillText(cn,x,y);const w=ctx.measureText(cn).width;ctx.font=`500 12px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,en,x+w+10,y-1,3);}
async function drawDossier(d){const [cv,ctx]=newCanvas();await fontsReady();
  const P='#f2ede2',INKc='#1d1f1b',I2='rgba(29,31,27,.66)',I3='rgba(29,31,27,.42)',I4='rgba(29,31,27,.16)',G='#24452f',G2='rgba(36,69,47,.55)',seed=d.seed||1;
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  // 纸
  ctx.fillStyle=P;ctx.fillRect(0,0,W,H);{const g=ctx.createRadialGradient(W/2,H*.45,300,W/2,H/2,960);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(120,96,60,.12)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.save();ctx.globalAlpha=.4;ctx.fillStyle=noisePat(ctx,seed);ctx.fillRect(0,0,W,H);ctx.restore();
  // 双线边框
  ctx.strokeStyle=G;ctx.lineWidth=2.4;ctx.strokeRect(40,40,W-80,H-80);ctx.lineWidth=.9;ctx.strokeRect(52,52,W-104,H-104);
  [[52,52],[W-52,52],[52,H-52],[W-52,H-52]].forEach(([x,y])=>{ctx.fillStyle=G;ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillRect(-5,-5,10,10);ctx.restore()});
  // 抬头
  ctx.font=`500 14px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,'EST. MMXXVI',92,104,4);spaced(ctx,'FILE N° '+String(d.no||'').slice(-6),W-92,104,4,'right');
  crest(ctx,W/2,150,52,G,'SC');
  ctx.fillStyle=INKc;ctx.font=`500 30px ${CG}`;spaced(ctx,'STRATUM CLAUSUM ACADEMY',W/2,262,7,'center');
  ctx.fillStyle=G;ctx.font=`500 21px ${SERIF}`;spaced(ctx,d.label||'郁闭学院 · 学籍档案',W/2,298,9,'center');
  ruled(ctx,92,W-92,322,G);ruled(ctx,92,W-92,328,G2);
  // 照片（衬纸 + 回形针）
  const PX=100,PY=372,PW=300,PH=400;ctx.save();ctx.translate(PX+PW/2,PY+PH/2);ctx.rotate(-.018);ctx.translate(-PW/2,-PH/2);
  ctx.shadowColor='rgba(60,45,20,.18)';ctx.shadowBlur=16;ctx.shadowOffsetY=6;ctx.fillStyle='#fbf9f3';ctx.fillRect(-12,-12,PW+24,PH+24);ctx.shadowColor='transparent';
  ctx.save();ctx.beginPath();ctx.rect(0,0,PW,PH);ctx.clip();ctx.fillStyle='#d9d4c7';ctx.fillRect(0,0,PW,PH);
  if(d.portrait)await d.portrait(ctx,0,0,PW,PH);
  else if(d.img){ctx.filter='sepia(.25) grayscale(.55) contrast(1.04)';cover(ctx,d.img,0,0,PW,PH,.3);ctx.filter='none'}
  else{ctx.strokeStyle=I4;ctx.lineWidth=1;for(let i=-PH;i<PW;i+=18){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+PH,PH);ctx.stroke()}
    ctx.fillStyle='rgba(29,31,27,.82)';ctx.textAlign='center';ctx.font=`500 190px ${SERIF}`;ctx.fillText(d.glyph||'?',PW/2,PH*.62);ctx.textAlign='left'}
  ctx.globalAlpha=.5;ctx.fillStyle=noisePat(ctx,seed+5);ctx.fillRect(0,0,PW,PH);ctx.restore();ctx.restore();
  clip(ctx,PX+44,PY-34);
  ctx.font=`500 12px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,(d.fig||'PHOTO')+' · '+(d.figCn||'照片'),PX,PY+PH+44,3);
  // 右侧表格字段
  const FX=452,FR=W-100;let fy=410;
  biLab(ctx,d.nameLab||'姓名',d.nameEn||'NAME',FX,fy,G,I3);ctx.fillStyle=INKc;fit(ctx,d.name,FR-FX,66,34,`600 $px ${SERIF}`);ctx.fillText(ell(ctx,d.name,FR-FX),FX,fy+74);ruled(ctx,FX,FR,fy+92,I2);
  if(d.nameSub){ctx.font=`italic 500 24px ${CG}`;ctx.fillStyle=I2;ctx.fillText(ell(ctx,d.nameSub,FR-FX),FX,fy+124)}
  fy+=170;const kv=(d.kv||[]).slice(0,6);const KS=kv.length>4?54:62,NL=kv.length>4?2:3;
  kv.forEach(([k,v],i)=>{const [cn,...en]=String(k).split(/\s+/);const y=fy+i*KS;ctx.font=`600 16px ${SERIF}`;ctx.fillStyle=G;ctx.fillText(cn,FX,y);ctx.font=`500 11px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,(en.join(' ')||'').toUpperCase(),FX,y+18,2);
    ctx.fillStyle=INKc;const vs=String(v==null||v===''?'—':v);fit(ctx,vs,FR-FX-150,30,18,`500 $px ${SERIF}`);ctx.fillText(ell(ctx,vs,FR-FX-150),FX+150,y+12);ruled(ctx,FX+140,FR,y+24,I4,[2,5])});
  // Ⅰ 段落（横格纸）
  let sy=Math.max(PY+PH+90,fy+kv.length*KS+26);
  const sec=(no,cn,en,y)=>{ctx.font=`500 26px ${CG}`;ctx.fillStyle=G;ctx.fillText(no,92,y);ctx.font=`600 20px ${SERIF}`;ctx.fillStyle=INKc;ctx.fillText(cn,130,y);const w=ctx.measureText(cn).width;ctx.font=`500 12px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,en,130+w+14,y-2,4);ruled(ctx,92,W-92,y+16,G2)};
  sec('Ⅰ.',d.paraCn||'品行评语',d.paraLab||'CHARACTER',sy);
  ctx.font=`400 25px ${SERIF}`;const pl=wrap(ctx,d.para||'——',W-200,NL);for(let i=0;i<NL;i++){const y=sy+58+i*44;ruled(ctx,92,W-92,y+12,I4);if(pl[i]){ctx.fillStyle=I2;ctx.fillText(pl[i],100,y)}}
  // Ⅱ 列表
  sy+=58+NL*44+36;sec('Ⅱ.',d.listCn||'记事',d.listLab||'RECORDS',sy);const L=(d.list||[]).filter(Boolean).slice(0,NL);
  for(let i=0;i<NL;i++){const y=sy+54+i*42;ruled(ctx,92,W-92,y+12,I4);if(L[i]||(!L.length&&i===0)){ctx.font=`500 14px ${MONO}`;ctx.fillStyle=G;ctx.fillText(L[i]?String(i+1).padStart(2,'0'):'—',100,y);
      if(L[i]){ctx.font=`400 23px ${SERIF}`;ctx.fillStyle=I2;ctx.fillText(ell(ctx,String(L[i]),W-260),146,y)}}}
  // 签名与勾选
  const by=H-150;ruled(ctx,92,420,by,I2);ctx.font=`italic 500 38px ${CG}`;ctx.fillStyle=G;ctx.fillText('Xiao Yumi',120,by-10);ctx.font=`500 12px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,'REGISTRAR · 教务 小郁米',92,by+24,3);
  const ch=d.checks||[];let cx=W-92;ctx.textBaseline='middle';for(let i=ch.length-1;i>=0;i--){const [t,on]=ch[i];ctx.font=`500 15px ${SERIF}`;const tw=ctx.measureText(t).width;cx-=tw;ctx.fillStyle=on?INKc:I3;ctx.fillText(t,cx,by-14);cx-=30;
    ctx.strokeStyle=on?INKc:I3;ctx.lineWidth=1.4;ctx.strokeRect(cx,by-24,20,20);if(on){ctx.strokeStyle=G;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(cx+3,by-15);ctx.lineTo(cx+9,by-8);ctx.lineTo(cx+22,by-28);ctx.stroke()}cx-=26}
  ctx.textBaseline='alphabetic';
  // 页脚
  ctx.font=`500 11px ${MONO}`;ctx.fillStyle=I3;spaced(ctx,'SC-'+String(seed%100000000).padStart(8,'0')+' · 仅供本手机导入',92,H-80,3);spaced(ctx,'WHERE LEAVES CLOSE OVER THE LIGHT',W/2+40,H-80,3,'center');
  barcode(ctx,W-92-150,H-98,150,24,seed,'rgba(29,31,27,.55)');
  ctx.restore();return cv}

/* ---------- 版头卡（v40）：大字刊头 + 竖排中文名 + 细线网格，三种卡共用 ---------- */
async function drawMast(d){const [cv,ctx]=newCanvas();await fontsReady();
  const P='#eceee9',K='#1b1d1a',K2='rgba(27,29,26,.68)',K3='rgba(27,29,26,.42)',K4='rgba(27,29,26,.14)',G='#2f6233',seed=d.seed||1;
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  ctx.fillStyle=P;ctx.fillRect(0,0,W,H);{const g=ctx.createRadialGradient(W*.3,H*.35,120,W*.4,H*.5,1100);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(40,60,45,.06)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.save();ctx.globalAlpha=.28;ctx.fillStyle=noisePat(ctx,seed);ctx.fillRect(0,0,W,H);ctx.restore();
  const L=72,R=W-72,CX=640,TOP=112,MID=1112;
  // 网格细线
  const hl=(x0,x1,y,c,w)=>{ctx.strokeStyle=c||K4;ctx.lineWidth=w||1.2;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke()};
  const vl=(x,y0,y1,c)=>{ctx.strokeStyle=c||K4;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y1);ctx.stroke()};
  hl(0,W,TOP);vl(L-24,TOP,H-70);vl(CX-28,TOP+300,MID);hl(0,W,MID,K3);hl(CX-28,W,TOP+300);
  // 顶栏
  ctx.font=`500 15px ${MONO}`;ctx.fillStyle=K3;spaced(ctx,'STRATUM CLAUSUM',L,70,5);spaced(ctx,'Nº '+String(d.no||'').slice(-4),W/2+40,70,5,'center');spaced(ctx,d.top||'郁闭层',R,70,5,'right');
  ctx.fillStyle=G;ctx.fillRect(L-36,58,10,10);
  // 刊头大字
  const lat=String(d.latin||'Persona');ctx.fillStyle=K;const fs=fit(ctx,lat,R-L+20,230,110,`italic 500 $px ${CG}`);ctx.font=`italic 500 ${fs}px ${CG}`;
  // 照片
  const PX=L,PY=TOP+150,PW=CX-28-L-40,PH=MID-PY-92;
  ctx.save();ctx.beginPath();ctx.rect(PX,PY,PW,PH);ctx.clip();ctx.fillStyle='#dcdfd8';ctx.fillRect(PX,PY,PW,PH);
  if(d.portrait)await d.portrait(ctx,PX,PY,PW,PH);
  else if(d.img){ctx.filter='grayscale(.85) contrast(1.06) brightness(1.02)';cover(ctx,d.img,PX,PY,PW,PH,.28);ctx.filter='none';
    const g=ctx.createLinearGradient(0,PY+PH*.7,0,PY+PH);g.addColorStop(0,'rgba(236,238,233,0)');g.addColorStop(1,'rgba(236,238,233,.55)');ctx.fillStyle=g;ctx.fillRect(PX,PY,PW,PH)}
  else{ctx.fillStyle='rgba(27,29,26,.10)';ctx.textAlign='center';ctx.font=`500 340px ${SERIF}`;ctx.fillText(d.glyph||'?',PX+PW/2,PY+PH*.64);ctx.textAlign='left'}
  ctx.restore();
  // 大字压在照片上缘
  ctx.font=`italic 500 ${fs}px ${CG}`;ctx.fillStyle=K;ctx.fillText(lat,L-6,TOP+fs*.78+6);
  ctx.font=`500 14px ${MONO}`;ctx.fillStyle=K3;spaced(ctx,(d.fig||'FIG. 01')+' — '+(d.figCn||''),PX,PY+PH+34,3);
  // 竖排中文名（右栏顶部）
  const nm=String(d.name||'').slice(0,6);const ns=nm.length>4?64:84;ctx.font=`600 ${ns}px ${SERIF}`;ctx.fillStyle=K;ctx.textAlign='center';
  const nx=R-ns/2+4;[...nm].forEach((ch,i)=>ctx.fillText(ch,nx,TOP+300+ns*1.02*(i+1)));
  ctx.textAlign='left';
  ctx.fillStyle=G;ctx.fillRect(nx-ns/2-26,TOP+330,3,ns*1.02*nm.length-10);
  // 右栏：标签 + 副标题
  const CL=CX,CW=R-CL-ns-40;let y=TOP+354;
  ctx.font=`500 14px ${MONO}`;ctx.fillStyle=G;spaced(ctx,d.tagEn||'PROFILE',CL,y,4);y+=40;
  if(d.nameSub){ctx.font=`italic 500 30px ${CG}`;ctx.fillStyle=K2;wrap(ctx,d.nameSub,CW,2).forEach(l=>{ctx.fillText(l,CL,y);y+=38})}
  y+=18;
  // 字段
  const kv=(d.kv||[]).slice(0,6);kv.forEach(([k,v])=>{const [cn,...en]=String(k).split(/\s+/);hl(CL,R-ns-30,y,K4);
    ctx.font=`500 12px ${MONO}`;ctx.fillStyle=K3;spaced(ctx,(en.join(' ')||'').toUpperCase(),CL,y+28,2);ctx.font=`500 17px ${SERIF}`;ctx.fillStyle=K3;ctx.fillText(cn,CL,y+54);
    const vs=String(v==null||v===''?'—':v);ctx.fillStyle=K;fit(ctx,vs,CW-120,30,18,`500 $px ${SERIF}`);ctx.textAlign='right';ctx.fillText(ell(ctx,vs,CW-110),R-ns-30,y+46);ctx.textAlign='left';y+=72});
  hl(CL,R-ns-30,y,K4);
  // 下半：01 段落（左）/ 02 列表（右）
  const sec=(n,cn,en,x,yy)=>{ctx.font=`500 14px ${MONO}`;ctx.fillStyle=G;ctx.fillText(n,x,yy);ctx.font=`600 22px ${SERIF}`;ctx.fillStyle=K;ctx.fillText(cn,x+44,yy+1);const w=ctx.measureText(cn).width;ctx.font=`500 12px ${MONO}`;ctx.fillStyle=K3;spaced(ctx,en,x+44+w+14,yy,3)};
  let by=MID+62;sec('01',d.paraCn||'人设',d.paraLab||'ABOUT',L,by);
  ctx.font=`400 24px ${SERIF}`;ctx.fillStyle=K2;wrap(ctx,d.para||'——',CX-L-70,5).forEach((l,i)=>ctx.fillText(l,L,by+50+i*40));
  sec('02',d.listCn||'记事',d.listLab||'NOTES',CX,by);const LI=(d.list||[]).filter(Boolean).slice(0,4);
  if(!LI.length){ctx.font=`400 22px ${SERIF}`;ctx.fillStyle=K3;ctx.fillText('暂无',CX,by+50)}
  LI.forEach((t,i)=>{const yy=by+50+i*44;ctx.font=`500 13px ${MONO}`;ctx.fillStyle=K3;ctx.fillText(String(i+1).padStart(2,'0'),CX,yy);ctx.font=`400 22px ${SERIF}`;ctx.fillStyle=K2;ctx.fillText(ell(ctx,String(t),R-CX-48),CX+40,yy)});
  // 页脚
  ctx.font=`italic 500 22px ${CG}`;ctx.fillStyle=K3;ctx.fillText('where leaves close over the light',L,H-46);
  ctx.font=`500 13px ${MONO}`;ctx.fillStyle=K3;spaced(ctx,(d.kindEn||'CARD')+' · SC-'+String(seed%100000000).padStart(8,'0'),R,H-48,3,'right');
  ctx.fillStyle=G;ctx.fillRect(R-6,H-110,6,40);
  ctx.restore();return cv}

/* ---------- 暗场卡面（黑底 · 灰阶 · 细线 · HUD 标签 · 少量点阵） ---------- */
const NB='#09090a',N1='rgba(244,243,239,.94)',N2='rgba(244,243,239,.62)',N3='rgba(244,243,239,.38)',N4='rgba(244,243,239,.12)';
const HERO={x:0,y:108,w:W,h:660};
function rng(s){let a=s>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function hair(ctx,x0,x1,y,a){const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(244,243,239,0)');g.addColorStop(.12,`rgba(244,243,239,${a||.16})`);g.addColorStop(.88,`rgba(244,243,239,${a||.16})`);g.addColorStop(1,'rgba(244,243,239,0)');
  ctx.fillStyle=g;ctx.fillRect(x0,y,x1-x0,1.2)}
/* 六角点阵：src 为亮度遮罩（canvas），按亮度给点半径 */
function halftone(ctx,src,ox,oy,cell,col,gamma,maxR){const w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data,sx=w/(src._W||w),rs=maxR||cell*.52;
  ctx.fillStyle=col;ctx.beginPath();const SW=src._W||w,SH=src._H||h;
  for(let y=cell/2,row=0;y<SH;y+=cell*.866,row++)for(let x=row%2?cell:cell/2;x<SW;x+=cell){const xi=Math.min(w-1,(x*sx)|0),yi=Math.min(h-1,(y*sx)|0);const v=d[(yi*w+xi)*4]/255;if(v<.04)continue;
    const r=rs*Math.pow(v,gamma||.5);if(r<.5)continue;ctx.moveTo(ox+x+r,oy+y);ctx.arc(ox+x,oy+y,r,0,6.2832)}ctx.fill()}
function maskCanvas(Wd,Ht,k){const c=document.createElement('canvas');c.width=Math.ceil(Wd*k);c.height=Math.ceil(Ht*k);c._W=Wd;c._H=Ht;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.scale(k,k);return [c,g]}
/* 银行卡面同款俯视点阵鱼（同一套身形，静帧） */
function fishShape(m,f){const N=12,pts=[];const wav=f.ph;
  for(let i=0;i<=N;i++){const u=i/N,back=u*f.L,off=Math.sin(wav-u*3.4)*f.L*.09*Math.pow(u,1.4);pts.push([f.x-Math.cos(f.a)*back-Math.sin(f.a)*off,f.y-Math.sin(f.a)*back+Math.cos(f.a)*off])}
  const v=Math.round(255*f.lv);m.fillStyle=`rgb(${v},${v},${v})`;
  for(let i=0;i<N;i++){const u=i/N,w=f.L*(.16*Math.pow(Math.sin(Math.PI*Math.min(1,(u+.12)*.95)),.8))*(1-u*.55);m.beginPath();m.arc(pts[i][0],pts[i][1],Math.max(.6,w),0,6.283);m.fill()}
  const [tx,ty]=pts[N],[px,py]=pts[N-2],ta=Math.atan2(ty-py,tx-px),tl=f.L*.28,sw=Math.sin(wav-3.6)*.5;
  m.beginPath();m.moveTo(px,py);m.lineTo(tx+Math.cos(ta+.55+sw)*tl,ty+Math.sin(ta+.55+sw)*tl);m.lineTo(tx+Math.cos(ta)*tl*.45,ty+Math.sin(ta)*tl*.45);m.lineTo(tx+Math.cos(ta-.55+sw)*tl,ty+Math.sin(ta-.55+sw)*tl);m.closePath();m.fill();
  const [hx,hy]=pts[3],fa=Math.sin(wav*.8)*.35;m.globalAlpha=.75;for(const s of [-1,1]){m.beginPath();m.ellipse(hx+Math.cos(f.a+s*2.1)*f.L*.12,hy+Math.sin(f.a+s*2.1)*f.L*.12,f.L*.11,f.L*.04,f.a+s*(2.3+fa),0,6.283);m.fill()}m.globalAlpha=1}
/* 不规则水波圈 */
function ripple(g,cx,cy,R,amp,seed,squash){const r=rng(seed),k=[r()*6,r()*6,r()*6];g.beginPath();for(let i=0;i<=120;i++){const a=i/120*6.2832;const rr=R+amp*(Math.sin(a*3+k[0])*.5+Math.sin(a*5+k[1])*.3+Math.sin(a*2+k[2])*.4);
  const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*(squash||1);i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
/* 版式：顶栏 / 主视觉 / 名字 / HUD 键值 / 摘录 / 页脚 */
async function drawNoir(d){const [cv,ctx]=newCanvas();await fontsReady();const seed=d.seed||1;const L=84,R=W-84;
  ctx.fillStyle=NB;ctx.fillRect(0,0,W,H);
  {const g=ctx.createRadialGradient(W/2,HERO.y+HERO.h*.48,40,W/2,HERO.y+HERO.h*.5,820);g.addColorStop(0,'rgba(255,255,255,.075)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  // 顶栏
  ctx.font=`500 15px ${MONO}`;ctx.fillStyle=N3;spaced(ctx,'STRATUM CLAUSUM',L,74,6);spaced(ctx,d.top||'',W/2,74,6,'center');spaced(ctx,'Nº '+tno(seed),R,74,6,'right');
  ctx.fillStyle=N2;ctx.beginPath();ctx.arc(L-22,69,3,0,6.2832);ctx.fill();
  hair(ctx,L-40,R+40,98,.14);
  // 主视觉
  {const hc=document.createElement('canvas');hc.width=W;hc.height=HERO.h;const hx=hc.getContext('2d');hx.translate(0,-HERO.y);await d.hero(hx,HERO);hx.setTransform(1,0,0,1,0,0);
    hx.globalCompositeOperation='destination-in';const fv=hx.createLinearGradient(0,0,0,HERO.h);fv.addColorStop(0,'rgba(0,0,0,0)');fv.addColorStop(.1,'#000');fv.addColorStop(.8,'#000');fv.addColorStop(1,'rgba(0,0,0,0)');hx.fillStyle=fv;hx.fillRect(0,0,W,HERO.h);
    const fh=hx.createLinearGradient(0,0,W,0);fh.addColorStop(0,'rgba(0,0,0,0)');fh.addColorStop(.08,'#000');fh.addColorStop(.92,'#000');fh.addColorStop(1,'rgba(0,0,0,0)');hx.fillStyle=fh;hx.fillRect(0,0,W,HERO.h);ctx.drawImage(hc,0,HERO.y)}
  if(d.heroFg)await d.heroFg(ctx,HERO);
  // 主视觉里的 HUD 角标
  ctx.font=`500 13px ${MONO}`;ctx.fillStyle=N3;(d.heroTags||[]).forEach(([t,x,y,al])=>spaced(ctx,t,x,y,4,al));
  // 名字区
  let y=HERO.y+HERO.h+40;ctx.font=`500 14px ${MONO}`;ctx.fillStyle=N3;spaced(ctx,d.tag||'',L,y,6);
  if(d.tagR){spaced(ctx,d.tagR,R,y,6,'right')}
  y+=82;const nm=String(d.name||'');const fs=fit(ctx,nm,R-L,84,44,`600 $px ${SERIF}`);ctx.font=`600 ${fs}px ${SERIF}`;ctx.fillStyle=N1;ctx.fillText(ell(ctx,nm,R-L),L,y);
  if(d.sub){y+=46;ctx.font=`italic 500 30px ${CG}`;ctx.fillStyle=N2;ctx.fillText(ell(ctx,d.sub,R-L),L,y)}
  // 键值（三列两行，无框）
  y+=40;hair(ctx,L-40,R+40,y,.14);const kv=(d.kv||[]).slice(0,6),cw=(R-L)/3;
  kv.forEach(([k,v],i)=>{const cx=L+(i%3)*cw,cy=y+42+Math.floor(i/3)*82;const [cn,...en]=String(k).split(/\s+/);
    ctx.font=`500 12px ${MONO}`;ctx.fillStyle=N3;const ew=spaced(ctx,(en.join(' ')||'').toUpperCase(),cx,cy,3);ctx.font=`400 15px ${SERIF}`;ctx.fillText(cn,cx+ew+10,cy);
    const vs=String(v==null||v===''?'—':v);ctx.font=`500 30px ${SERIF}`;ctx.fillStyle=N1;ctx.fillText(ell(ctx,vs,cw-28),cx,cy+40)});
  y+=42+82*Math.ceil(kv.length/3)-28;hair(ctx,L-40,R+40,y,.1);
  // 摘录
  y+=44;ctx.font=`500 13px ${MONO}`;ctx.fillStyle=N3;spaced(ctx,d.paraLab||'EXCERPT',L,y,5);ctx.font=`italic 500 34px ${CG}`;ctx.fillStyle=N3;ctx.fillText('“',L-30,y+44);
  ctx.font=`400 25px ${SERIF}`;ctx.fillStyle=N2;const lines=wrap(ctx,d.para||'——',R-L,3);lines.forEach((l,i)=>ctx.fillText(l,L,y+42+i*38));
  // 页脚
  const fy=H-52;ctx.font=`italic 500 22px ${CG}`;ctx.fillStyle=N3;ctx.fillText(d.motto||'where leaves close over the light',L,fy);
  ctx.font=`500 12px ${MONO}`;ctx.fillStyle=N3;const sw=spaced(ctx,(d.kindEn||'CARD')+' · SC-'+String(seed%100000000).padStart(8,'0'),R,fy-1,4,'right');
  // 页脚小点阵
  ctx.fillStyle=N3;let r=seed;for(let i=0;i<14;i++){r=(Math.imul(r,1103515245)+12345)>>>0;const on=(r>>>27)&3;ctx.globalAlpha=on?.25+on*.18:.08;ctx.beginPath();ctx.arc(R-sw-36-i*11,fy-6,2.1,0,6.2832);ctx.fill()}ctx.globalAlpha=1;
  ctx.restore();return cv}

/* 角色卡主视觉：头像 + 环游点阵鱼 + 水波 */
function heroFishRing(img,glyph,seed){return [async(ctx,B)=>{const cx=B.x+B.w/2,cy=B.y+B.h*.5,AR=148,r=rng(seed);
  // 水波（细线）
  ctx.save();ctx.lineWidth=1.2;for(let i=0;i<6;i++){const RR=AR+38+i*(34+i*6)+r()*10;ripple(ctx,cx,cy,RR,6+i*3.5,seed+i*13,.9);ctx.strokeStyle=`rgba(244,243,239,${(.16-i*.022).toFixed(3)})`;if(i%2)ctx.setLineDash([2,7+i*2]);else ctx.setLineDash([]);ctx.stroke()}ctx.restore();
  // 点阵：鱼 + 波光
  const [m,g]=maskCanvas(B.w,B.h,.25);const ly=cy-B.y;
  g.lineWidth=7;for(let i=0;i<4;i++){ripple(g,cx,ly,AR+60+i*58+r()*16,10+i*4,seed+i*7+3,.9);const v=Math.round(255*(.22-i*.04));g.strokeStyle=`rgb(${v},${v},${v})`;g.setLineDash([30+r()*60,20+r()*40]);g.stroke()}g.setLineDash([]);
  const n=6,base=r()*6.28;for(let i=0;i<n;i++){const th=base+i/n*6.2832+(r()-.5)*.5,rad=AR+110+(r()-.5)*90,L=(i===0?140:84+r()*46);
    fishShape(g,{x:cx+Math.cos(th)*rad,y:ly+Math.sin(th)*rad*.9,a:th+Math.PI/2+(r()-.5)*.2,L,ph:r()*6,lv:i===0?1:.7+r()*.25})}
  // 头像附近淡出
  const fade=g.createRadialGradient(cx,ly,AR+4,cx,ly,AR+30);fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=fade;g.beginPath();g.arc(cx,ly,AR+30,0,6.2832);g.fill();
  ctx.save();ctx.shadowColor='rgba(255,255,255,.22)';ctx.shadowBlur=8;halftone(ctx,m,B.x,B.y,7.5,'rgba(240,239,235,.92)',.75,3.1);ctx.restore()},
  async(ctx,B)=>{const cx=B.x+B.w/2,cy=B.y+B.h*.5,AR=148;
  // 头像
  ctx.save();ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=70;ctx.shadowOffsetY=24;ctx.fillStyle='#141416';ctx.beginPath();ctx.arc(cx,cy,AR,0,6.2832);ctx.fill();ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,AR,0,6.2832);ctx.clip();
  if(img){ctx.filter='grayscale(1) contrast(1.08) brightness(.96)';cover(ctx,img,cx-AR,cy-AR,AR*2,AR*2,.3);ctx.filter='none';
    const v=ctx.createRadialGradient(cx,cy,AR*.55,cx,cy,AR);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=v;ctx.fillRect(cx-AR,cy-AR,AR*2,AR*2)}
  else{const gg=ctx.createRadialGradient(cx-40,cy-50,10,cx,cy,AR);gg.addColorStop(0,'#2c2c30');gg.addColorStop(1,'#111113');ctx.fillStyle=gg;ctx.fillRect(cx-AR,cy-AR,AR*2,AR*2);
    ctx.fillStyle='rgba(244,243,239,.75)';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`500 150px ${SERIF}`;ctx.fillText(glyph||'?',cx,cy+6);ctx.textAlign='left';ctx.textBaseline='alphabetic'}
  ctx.restore();ctx.strokeStyle='rgba(244,243,239,.28)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,AR+14,0,6.2832);ctx.stroke();
  // 刻度
  ctx.strokeStyle='rgba(244,243,239,.3)';for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*(AR+20),cy+Math.sin(a)*(AR+20));ctx.lineTo(cx+Math.cos(a)*(AR+32),cy+Math.sin(a)*(AR+32));ctx.stroke()}}]}

/* 世界书主视觉：开屏白树 + 落花 */
const DOOR={tree:ASSET+'assets/sc-door/tree-day.webp',petal:ASSET+'assets/sc-door/petal-day.webp'};
function heroTree(coverImg,seed){return async(ctx,B)=>{const r=rng(seed);const [tree,petal]=await Promise.all([loadImg(DOOR.tree),loadImg(DOOR.petal)]);
  if(coverImg){ctx.save();ctx.filter='grayscale(1) contrast(1.05) brightness(.8)';cover(ctx,coverImg,B.x,B.y,B.w,B.h,.4);ctx.restore()}
  else if(tree){const tw=900,th=tw*tree.height/tree.width,tx=B.x+(B.w-tw)/2-10,ty=B.y+B.h-th+10;
    const tc=document.createElement('canvas');tc.width=Math.round(tw);tc.height=Math.round(th);const tg=tc.getContext('2d');tg.drawImage(tree,0,0,tc.width,tc.height);tg.globalCompositeOperation='destination-in';
    const fx=tg.createLinearGradient(0,0,tc.width,0);fx.addColorStop(0,'rgba(0,0,0,0)');fx.addColorStop(.1,'#000');fx.addColorStop(.8,'#000');fx.addColorStop(1,'rgba(0,0,0,0)');tg.fillStyle=fx;tg.fillRect(0,0,tc.width,tc.height);
    ctx.save();ctx.shadowColor='rgba(255,255,255,.18)';ctx.shadowBlur=28;ctx.filter='grayscale(1) brightness(.78)';ctx.drawImage(tc,tx,ty,tw,th);ctx.restore()}
  else{ctx.strokeStyle='rgba(244,243,239,.6)';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(B.w/2,B.y+B.h);ctx.quadraticCurveTo(B.w/2-20,B.y+B.h*.6,B.w/2+60,B.y+B.h*.3);ctx.stroke()}
  // 落花
  const P=[[.14,.36,46,.85],[.80,.20,30,.6],[.60,.50,54,.9],[.30,.66,30,.55],[.84,.66,40,.75],[.48,.80,24,.45],[.10,.70,20,.35],[.70,.84,18,.3]];
  P.forEach(([px,py,s,a],i)=>{const x=B.x+B.w*(px+(r()-.5)*.05),y=B.y+B.h*(py+(r()-.5)*.05);ctx.save();ctx.translate(x,y);ctx.rotate(r()*6.28);ctx.globalAlpha=a;
    if(petal){ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=14;ctx.shadowOffsetY=6;ctx.filter='grayscale(1)';ctx.drawImage(petal,-s/2,-s/2,s,s*petal.height/petal.width)}
    else{ctx.fillStyle='rgba(244,243,239,.85)';ctx.beginPath();ctx.ellipse(0,0,s*.4,s*.22,0,0,6.2832);ctx.fill()}
    ctx.restore();
    // 下落轨迹（几颗点）
    ctx.fillStyle='rgba(244,243,239,.35)';for(let k=1;k<4;k++){ctx.globalAlpha=.5-k*.13;ctx.beginPath();ctx.arc(x-k*9,y-k*26,1.8,0,6.2832);ctx.fill()}ctx.globalAlpha=1})}}

/* 主题卡主视觉：压花标本（银行卡面「花」的点阵版）+ 小手机 */
function flowerMask(Wd,Ht,cx,cy,S,rot,r){const [m,g]=maskCanvas(Wd,Ht,1/3);g.translate(cx,cy);g.rotate(rot);
  // 茎与叶
  g.strokeStyle='rgba(255,255,255,.62)';g.lineWidth=S*.03;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(S*.08,S*.7,-S*.18,S*1.1,-S*.06,S*1.9);g.stroke();
  const leaf=(x,y,a,l,w)=>{g.save();g.translate(x,y);g.rotate(a);const lg=g.createLinearGradient(0,0,l,0);lg.addColorStop(0,'rgba(255,255,255,.25)');lg.addColorStop(1,'rgba(255,255,255,.8)');g.fillStyle=lg;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,w,0,0);g.fill();
    g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=S*.012;g.beginPath();g.moveTo(0,0);g.lineTo(l*.92,0);g.stroke();g.restore()};
  leaf(-S*.02,S*1.05,-.75,S*.6,S*.15);leaf(-S*.08,S*1.45,-2.55,S*.48,S*.12);
  const layer=(n,Rr,w,off,v)=>{for(let i=0;i<n;i++){const a=off+i/n*6.283+(r()-.5)*.12;g.save();g.rotate(a);const pg=g.createLinearGradient(0,0,Rr,0);pg.addColorStop(0,`rgba(255,255,255,${v*.15})`);pg.addColorStop(.75,`rgba(255,255,255,${v})`);pg.addColorStop(1,`rgba(255,255,255,${v*.6})`);g.fillStyle=pg;
    const R2=Rr*(.88+r()*.18);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(R2*.35,-w,R2*.95,-w*.8,R2,0);g.bezierCurveTo(R2*.95,w*.8,R2*.35,w,0,0);g.fill();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=S*.012;g.stroke();g.restore()}};
  layer(9,S,S*.3,.1,.72);layer(8,S*.72,S*.25,.45,.9);layer(6,S*.44,S*.19,.2,1);
  const rg=g.createRadialGradient(0,0,0,0,0,S*.16);rg.addColorStop(0,'rgba(255,255,255,.2)');rg.addColorStop(1,'rgba(255,255,255,.9)');g.fillStyle=rg;g.beginPath();g.arc(0,0,S*.16,0,6.283);g.fill();
  g.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<16;i++){const a=r()*6.283,dd=S*.09*r();g.beginPath();g.arc(Math.cos(a)*dd,Math.sin(a)*dd,S*.014,0,6.283);g.fill()}
  return m}
function heroSpecimen(t,wallSrc,dark,seed){const cxF=B=>B.x+B.w*.38,cyF=B=>B.y+B.h*.36,S=190;return [async(ctx,B)=>{const r=rng(seed);const cx=cxF(B),cy=cyF(B);
  const m=flowerMask(B.w,B.h,cx-B.x,cy-B.y,S,-.18,r);
  // 压痕投影
  ctx.save();ctx.globalAlpha=.55;ctx.filter='blur(18px)';ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(cx+18,cy+30,S*1.05,S*.95,0,0,6.2832);ctx.fill();ctx.restore();
  halftone(ctx,m,B.x,B.y,7,'rgba(238,237,232,.95)',1.05,3.3)},
  async(ctx,B)=>{const cx=cxF(B),cy=cyF(B);
  // 采集标注线
  ctx.strokeStyle='rgba(244,243,239,.32)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx+S*.55,cy-S*.62);ctx.lineTo(cx+S*1.05,cy-S*.9);ctx.lineTo(cx+S*1.55,cy-S*.9);ctx.stroke();
  ctx.fillStyle='rgba(244,243,239,.6)';ctx.beginPath();ctx.arc(cx+S*.55,cy-S*.62,3,0,6.2832);ctx.fill();
  ctx.font=`italic 500 30px ${CG}`;ctx.fillStyle=N2;ctx.fillText('Flos clausus',cx+S*1.08,cy-S*.9-14);
  ctx.font=`500 12px ${MONO}`;ctx.fillStyle=N3;spaced(ctx,'PRESSED · '+new Date().toISOString().slice(0,10),cx+S*1.08,cy-S*.9+24,3);
  // 小手机
  const pw=140,ph=pw*2.1,px=B.x+B.w-96-pw,py=B.y+B.h-ph-70;await drawPhone(ctx,px,py,pw,ph,wallSrc,dark,t,false);
  ctx.font=`500 11px ${MONO}`;ctx.fillStyle=N3;spaced(ctx,'FIG. B — 桌面',px+pw/2,py+ph+30,3,'center')}]}

/* ---------- 角色卡 ---------- */
async function drawCharacter(c,data,coverSrc){coverSrc=coverSrc||(typeof c.cover==='string'&&/^data:image/.test(c.cover)?c.cover:'');const img=await loadImg(coverSrc)||await loadImg(realAvatar(c));
  const live=chars().find(x=>x.id===data.srcId)||c,seed=hash(data.srcId||c.name),nm=short(c.name),sub=String(c.name||'').includes('·')?String(c.name).split('·').slice(1).join('·').trim():'';
  const bd=bdOf(c.birthday);let z='';try{z=window.charImport&&charImport.zodiac&&c.birthday?charImport.zodiac(c.birthday):''}catch(e){}
  const idx=Math.max(0,chars().findIndex(x=>x.id===data.srcId));const aff=live.affinity!=null?Math.round(+live.affinity||0):null;const act=!!(live.id&&live.id===PD().activeCharId);
  return drawNoir({seed,top:'SUBJECT '+String(idx+1).padStart(2,'0'),tag:'CHARACTER · 角色',tagR:act?'STATUS · ACTIVE':'STATUS · ARCHIVED',kindEn:'CHARACTER',name:nm,
    sub:[sub,c.tag,c.city].filter(Boolean).join(' · '),...(([h,f])=>({hero:h,heroFg:f}))(heroFishRing(img,(nm.trim()[0]||'?').toUpperCase(),seed)),
    heroTags:[['FIG. '+String(idx+1).padStart(2,'0'),84,HERO.y+40],['DEPTH 0.4 M',W-84,HERO.y+40,'right'],['SHOAL · '+6,84,HERO.y+HERO.h-24],['N 31°14′',W-84,HERO.y+HERO.h-24,'right']],
    kv:[['性格 MBTI',c.mbti||'—'],['身高 HEIGHT',c.height?(/^\d+(\.\d+)?$/.test(String(c.height))?c.height+' cm':c.height):'—'],
      ['生日 BIRTH',bd?`${bd.m}.${String(bd.d).padStart(2,'0')}${z?' '+z:''}`:'—'],['关系 RELATION',c.relation||c.tag||'—'],['好感 AFFINITY',aff!=null?aff+' / 100':'—'],['记忆 MEMORY',Array.isArray(c.memories)?c.memories.length+' 条':'—']],
    paraLab:'PERSONA · 人设',para:String(c.persona||c.background||'').replace(/\s+/g,' ')})}

/* ---------- 世界书卡 ---------- */
async function drawWorldbook(pk,coverSrc){const bk=pk.book||{},L=pk.entries||[];const img=await loadImg(coverSrc);const nm=String(bk.name||'世界书');const seed=hash(nm+L.length);
  const nk=L.filter(e=>e.trigger==='关键词').length,nc=L.length-nk;let to='全局';if(bk.scope==='char'){const ch=chars().find(x=>x.id===bk.charId);to=ch?short(ch.name):'角色'}
  const ver='V'+String(bk.version||'1.0').replace(/^v/i,'');
  return drawNoir({seed,top:'CODEX',tag:'WORLDBOOK · 世界书',tagR:bk.scope==='char'?'SCOPE · BOUND':'SCOPE · GLOBAL',kindEn:'WORLDBOOK',name:nm,sub:'by '+(bk.author||'佚名')+' · '+ver,
    hero:heroTree(img,seed),heroTags:[['ARBOR · 白树',84,HERO.y+40],[L.length+' LEAVES',W-84,HERO.y+40,'right']],motto:'every leaf a line of the world',
    kv:[['词条 ENTRIES',L.length+' 条'],['常驻 CONSTANT',nc],['关键词 KEYWORD',nk],['版本 VERSION',ver],['作者 AUTHOR',bk.author||'佚名'],['作用 SCOPE',to]],
    paraLab:'ABSTRACT · 简介',para:bk.info||L.map(e=>e.title).filter(Boolean).join('、')})}

/* ---------- 主题卡 ---------- */
function themeStats(t){const a=[];const f=(t.fontPresets||[]).find(x=>x.name===t.activeFont);if(f&&f.family)a.push('字体 '+f.name);
  if(t.homeWallUrl||t.lockWallUrl)a.push('壁纸');const ic=Object.keys(t.customIcons||{}).length;if(ic)a.push(`图标 ${ic}`);const wg=(t.activeWidgets||[]).length;if(wg)a.push(`小组件 ${wg}`);
  const pr=(t.desktopPresets||[]).length;if(pr)a.push(`预设 ${pr}`);return a}
async function drawPhone(ctx,x,y,w,h,wallSrc,dark,t,lock){const r=w*.16;ctx.save();ctx.shadowColor='rgba(0,0,0,.32)';ctx.shadowBlur=60;ctx.shadowOffsetY=30;rr(ctx,x,y,w,h,r);ctx.fillStyle='#111113';ctx.fill();ctx.restore();
  const b=w*.035,sx=x+b,sy=y+b,sw=w-2*b,sh=h-2*b,sr=r-b;ctx.save();rr(ctx,sx,sy,sw,sh,sr);ctx.clip();
  const wall=await loadImg(wallSrc);if(wall){ctx.save();if(t.wallBlur)ctx.filter=`blur(${Math.min(24,t.wallBlur)*sw/390}px)`;cover(ctx,wall,sx,sy,sw,sh,.5);ctx.restore()}
  else{const g=ctx.createLinearGradient(sx,sy,sx+sw*.3,sy+sh);if(dark){g.addColorStop(0,'#2a2a2d');g.addColorStop(1,'#0b0b0c')}else{g.addColorStop(0,'#f4f4f2');g.addColorStop(1,'#cfcfcb')}ctx.fillStyle=g;ctx.fillRect(sx,sy,sw,sh);
    dots(ctx,sx,sy+sh*.55,sw,sh*.45,12,dark?'rgba(255,255,255,.08)':'rgba(0,0,0,.08)',(xx,yy)=>1.6*((yy-sy-sh*.55)/(sh*.45)))}
  const fg=dark||(wall&&!lock)?'rgba(255,255,255,.92)':'rgba(17,17,19,.85)';ctx.fillStyle=lock&&wall?'rgba(255,255,255,.95)':fg;
  if(t.showStatusBar!==false){ctx.font=`600 ${sw*.045}px ${SANS}`;ctx.textBaseline='middle';ctx.fillText('9:41',sx+sw*.1,sy+sh*.035);rr(ctx,sx+sw*.37,sy+sh*.018,sw*.26,sh*.036,sh*.018);ctx.fillStyle='#000';ctx.fill()}
  if(lock){ctx.fillStyle='rgba(255,255,255,.95)';ctx.textAlign='center';ctx.font=`500 ${sw*.07}px ${SANS}`;ctx.fillText('12月21日 星期一',sx+sw/2,sy+sh*.15);ctx.font=`600 ${sw*.27}px ${SANS}`;ctx.fillText('9:41',sx+sw/2,sy+sh*.27);ctx.textAlign='left';ctx.restore();
    rr(ctx,sx,sy,sw,sh,sr);ctx.strokeStyle='rgba(255,255,255,.08)';ctx.stroke();return}
  // 小组件
  const glass=dark?'rgba(40,40,44,.62)':'rgba(255,255,255,.62)';const pad=sw*.07,gy=sy+sh*.08;
  const wg=(t.activeWidgets||[]).length;rr(ctx,sx+pad,gy,sw-2*pad,sh*.17,sw*.07);ctx.fillStyle=glass;ctx.fill();
  ctx.fillStyle=dark?'rgba(255,255,255,.85)':'rgba(17,17,19,.8)';ctx.font=`500 ${sw*.1}px ${SERIF}`;ctx.textBaseline='alphabetic';ctx.fillText('21',sx+pad*1.6,gy+sh*.1);ctx.font=`500 ${sw*.04}px ${SANS}`;ctx.fillStyle=dark?'rgba(255,255,255,.5)':'rgba(17,17,19,.5)';ctx.fillText(wg?`WIDGETS · ${wg}`:'MONDAY',sx+pad*1.6,gy+sh*.14);
  dots(ctx,sx+sw*.52,gy+sh*.03,sw*.36,sh*.12,sw*.035,dark?'rgba(255,255,255,.22)':'rgba(0,0,0,.18)',(xx)=>sw*.006*((xx-sx-sw*.52)/(sw*.36))+.6);
  // 图标
  const ic=t.customIcons||{},icSrc=Object.values(ic).filter(v=>typeof v==='string'&&v.startsWith('data:image'));const imgs=await Promise.all(icSrc.slice(0,16).map(loadImg));
  const cols=4,isz=sw*.15,gap=(sw-2*pad-cols*isz)/(cols-1),iy=gy+sh*.21;const tileDark=t.iconTheme==='dark'||dark;
  for(let i=0;i<16;i++){const cx=sx+pad+(i%cols)*(isz+gap),cy=iy+Math.floor(i/cols)*(isz+sh*.055);ctx.save();rr(ctx,cx,cy,isz,isz,isz*.24);ctx.clip();
    const im=imgs[i];if(im)cover(ctx,im,cx,cy,isz,isz);else{ctx.fillStyle=tileDark?'#1f1f22':'rgba(255,255,255,.88)';ctx.fillRect(cx,cy,isz,isz);dots(ctx,cx+isz*.28,cy+isz*.28,isz*.5,isz*.5,isz*.12,tileDark?'rgba(255,255,255,.55)':'rgba(17,17,19,.6)',(xx,yy)=>((i*7+Math.round(xx+yy))%3)?isz*.03:0)}
    ctx.restore();if(t.showLabels!==false){rr(ctx,cx+isz*.2,cy+isz+sh*.012,isz*.6,sh*.01,sh*.005);ctx.fillStyle=fg.replace(/[\d.]+\)$/,'.45)');ctx.fill()}}
  rr(ctx,sx+pad*.7,sy+sh-sh*.13,sw-pad*1.4,sh*.1,sw*.08);ctx.fillStyle=glass;ctx.fill();
  for(let i=0;i<4;i++){const cx=sx+pad+(i)*(isz+gap),cy=sy+sh-sh*.13+(sh*.1-isz)/2;rr(ctx,cx,cy,isz,isz,isz*.24);ctx.fillStyle=tileDark?'#1f1f22':'rgba(255,255,255,.92)';ctx.fill()}
  ctx.restore();rr(ctx,sx,sy,sw,sh,sr);ctx.strokeStyle='rgba(255,255,255,.08)';ctx.stroke()}
async function drawTheme(d,coverSrc){const t=d.theme||{},dark=!!t.nightMode;const st=themeStats(t);const seed=hash(JSON.stringify(st)+(t.activeFont||''));const f=(t.fontPresets||[]).find(x=>x.name===t.activeFont);
  const ws=coverSrc||t.homeWallUrl;
  return drawNoir({seed,top:'HERBARIUM',tag:'THEME · 主题 · SPECIMEN',tagR:dark?'NOCTURNE':'DAYLIGHT',kindEn:'THEME',name:'桌面主题',sub:(dark?'Nocturne':'Daylight')+(d.peekFrom?' · peek · '+d.peekFrom:' · desktop pack'),
    ...(([h,f])=>({hero:h,heroFg:f}))(heroSpecimen(t,ws,dark,seed)),heroTags:[['SPECIMEN Nº '+String(seed%1000).padStart(3,'0'),84,HERO.y+40]],motto:'pressed between two screens',
    kv:[['模式 MODE',dark?'夜间':'日间'],['图标 ICONS',Object.keys(t.customIcons||{}).length||(t.iconTheme==='dark'?'墨曜':'浅瓷')],['字体 FONT',f&&f.family?f.name:'系统'],
      ['壁纸 WALL',t.homeWallUrl||t.lockWallUrl?'已含':'—'],['组件 WIDGET',(t.activeWidgets||[]).length],['查手机 PEEK',d.peekDeco?'含':'—']],
    paraLab:'LABEL · 标签',para:[dark?'夜间':'日间'].concat(st).join(' · ')+(d.peekDeco?` · 含查手机美化${d.peekFrom?'（'+d.peekFrom+'）':''}`:'')})}

/* ---------- 生成 PNG ---------- */
const toBlob=cv=>new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(new Error('生成图片失败')),'image/png'));
async function buildCard(kind,data,coverSrc,meta){let cv;
  if(kind==='character')cv=await drawCharacter(data.char,data,coverSrc);else if(kind==='worldbook')cv=await drawWorldbook(data,coverSrc);else cv=await drawTheme(data,coverSrc);
  const text=await encode(wrapPayload(kind,data));return embed(await toBlob(cv),text)}
const fname=s=>String(s||'card').replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,40);
function download(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},4000)}
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';

/* ---------- 导出弹层 ---------- */
const IC={x:'<path d="M7 7l10 10M17 7L7 17"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4.5 17l5-4.5 3.5 3 2.5-2 4 3.5"/>',dl:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',share:'<path d="M12 15V4M8 7.5L12 3.5l4 4M6.5 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5"/>',card:'<rect x="5" y="3.5" width="14" height="17" rx="2.6"/><path d="M8.5 16.5h7M8.5 13h4"/><circle cx="12" cy="8.5" r="2"/>',imp:'<path d="M12 4v10M7.5 9.5L12 14l4.5-4.5M5 19.5h14"/>'};
const ic=k=>`<svg class="scc-i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;
/* 预览：拼图拼合动画（仅预览，尊重减少动态） */
function jigsaw(card,url){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}if(!card.animate)return;
  card.animate([{opacity:0,clipPath:'inset(0 0 100% 0)',filter:'blur(6px)'},{opacity:1,clipPath:'inset(0 0 0% 0)',filter:'blur(0)'}],{duration:760,easing:'cubic-bezier(.2,.8,.2,1)'})}
let SH=null;
function closeSheet(now){const w=SH;SH=null;if(!w)return;if(w._url)URL.revokeObjectURL(w._url);if(now)return w.remove();w.classList.remove('on');setTimeout(()=>w.remove(),320)}
/* o: {kind,title,name,opts:[{k,label,on}],build:(opts)=>data,file} */
function exportSheet(o){closeSheet(true);const st={cover:'',opts:{}};(o.opts||[]).forEach(x=>st.opts[x.k]=!!x.on);
  const w=document.createElement('div');w.className='scc-wrap';w.innerHTML=`<div class="scc-mask"></div><section class="scc-sheet" role="dialog" aria-label="${E(o.title)}">
    <header class="scc-hd"><span></span><b>${E(o.title)}</b><button type="button" class="scc-tb" data-x>完成</button></header>
    <div class="scc-body"><div class="scc-prev"><div class="scc-card"><img alt="卡片预览" hidden><i class="scc-spin"></i></div></div>
      <p class="scc-meta" data-meta>正在生成…</p>
      <div class="scc-grp">
        <button type="button" class="scc-row" data-cover>${ic('img')}<span><b>自定义封面</b><small data-covs>${o.coverHint||'可选，换一张图做卡面'}</small></span></button>
        <button type="button" class="scc-row" data-covrm hidden>${ic('x')}<span><b>恢复默认封面</b></span></button>
        ${(o.opts||[]).map(x=>`<div class="scc-row sw"><span><b>${E(x.label)}</b>${x.sub?`<small>${E(x.sub)}</small>`:''}</span><button type="button" class="scc-sw ${x.on?'on':''}" data-opt="${x.k}" role="switch" aria-checked="${x.on?'true':'false'}" aria-label="${E(x.label)}"></button></div>`).join('')}
      </div>
      <p class="scc-note">这是 Stratum Clausum 专属卡片：一张普通 PNG，发给朋友后在本手机任意「导入」入口选这张图即可直接导入，无需解锁。</p>
    </div>
    <footer class="scc-ft"><button type="button" class="scc-btn" data-share hidden>${ic('share')}<span>分享</span></button><button type="button" class="scc-btn b" data-dl disabled>${ic('dl')}<span>保存图片</span></button></footer></section>`;
  vp().appendChild(w);SH=w;const $=s=>w.querySelector(s);let blob=null,seq=0;
  const img=$('.scc-card img'),meta=$('[data-meta]'),spin=$('.scc-spin');
  async function redraw(){const my=++seq;spin.hidden=false;$('[data-dl]').disabled=true;meta.textContent='正在生成…';
    try{const data=o.build(st.opts);const b=await buildCard(o.kind,data,st.cover);if(my!==seq||SH!==w)return;blob=b;if(w._url)URL.revokeObjectURL(w._url);w._url=URL.createObjectURL(b);const first=!w._shown;w._shown=1;img.src=w._url;img.hidden=false;spin.hidden=true;if(first){const u=w._url;(img.decode?img.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(SH===w)jigsaw($('.scc-card'),u)})}
      meta.textContent=`${o.metaText?o.metaText(data):KIND_CN[o.kind]} · PNG ${kb(b.size)}`;$('[data-dl]').disabled=false;
      let can=false;try{can=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[new File([b],'x.png',{type:'image/png'})]}))}catch(e){}$('[data-share]').hidden=!can;w._blob=b}
    catch(e){console.error(e);if(my===seq){spin.hidden=true;meta.textContent='生成失败：'+(e.message||e)}}}
  w.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const k=b.dataset.opt;st.opts[k]=!st.opts[k];b.classList.toggle('on',st.opts[k]);b.setAttribute('aria-checked',st.opts[k]?'true':'false');redraw()});
  $('[data-cover]').onclick=async()=>{const f=await pickFile('image/*');if(!f)return;try{st.cover=await fileToURL(f,1440);$('[data-covs]').textContent='已使用自定义封面';$('[data-covrm]').hidden=false;redraw()}catch(e){toast('这张图片读不了，换一张试试')}};
  $('[data-covrm]').onclick=()=>{st.cover='';$('[data-covs]').textContent=o.coverHint||'可选，换一张图做卡面';$('[data-covrm]').hidden=true;redraw()};
  $('[data-dl]').onclick=()=>{if(!blob)return;download(blob,o.file+'.png');toast('卡片已保存')};
  $('[data-share]').onclick=async()=>{if(!blob)return;try{await navigator.share({files:[new File([blob],o.file+'.png',{type:'image/png'})],title:o.name})}catch(e){if(e&&e.name!=='AbortError')download(blob,o.file+'.png')}};
  $('[data-x]').onclick=()=>closeSheet();$('.scc-mask').onclick=()=>closeSheet();
  requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));setTimeout(redraw,60);return w}
async function fileToURL(f,max){const url=URL.createObjectURL(f);try{const im=await loadImg(url);if(!im)throw new Error('bad');const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.88)}finally{URL.revokeObjectURL(url)}}

/* 简单确认弹窗（带可选勾选） */
function sheetAlert(o){const w=document.createElement('div');w.className='scc-alw';w.innerHTML=`<div class="scc-mask"></div><div class="scc-al" role="alertdialog"><div class="scc-alk">${ic('card')}</div><b>${E(o.title)}</b><p>${E(o.msg||'')}</p>
  ${o.check?`<label class="scc-chk"><input type="checkbox" checked><span>${E(o.check)}</span></label>`:''}<div class="scc-abtn"><button type="button" data-c>取消</button><button type="button" class="b" data-ok>${E(o.ok||'好')}</button></div></div>`;
  vp().appendChild(w);requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('on')));const x=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),260)};
  w.querySelector('[data-ok]').onclick=()=>{const cb=w.querySelector('.scc-chk input');x();o.onOk&&o.onOk(cb?cb.checked:false)};
  const cancel=()=>{x();o.onCancel&&o.onCancel()};w.querySelector('[data-c]').onclick=cancel;w.querySelector('.scc-mask').onclick=cancel}

/* ---------- 对外导出 ---------- */
function exportCharacter(id){const c=chars().find(x=>x.id===id);if(!c){toast('找不到这个角色');return null}
  const nb=books().filter(b=>b.scope==='char'&&b.charId===c.id);const hasPeek=!!(PD().axsPeek&&PD().axsPeek[c.id]&&PD().axsPeek[c.id].deco);
  const opts=[{k:'memories',label:'包含记忆碎片',sub:`${(c.memories||[]).length} 条`,on:true},{k:'affinity',label:'包含羁绊值',sub:`当前 ${c.affinity||0}`,on:false}];
  if(nb.length)opts.push({k:'books',label:'附带绑定的世界书',sub:`${nb.length} 本 · ${nb.reduce((a,b)=>a+entriesOf(b.id).length,0)} 条`,on:true});
  if(hasPeek)opts.push({k:'peek',label:'附带查手机美化',on:false});
  return exportSheet({kind:'character',title:'导出角色卡',name:short(c.name),file:'SC-角色-'+fname(short(c.name)),opts,coverHint:'默认用头像；可换一张竖图做卡面',
    build:o=>packChar(c,{memories:o.memories,affinity:o.affinity,books:o.books!==undefined?o.books:false,peek:o.peek}),metaText:d=>`角色卡 · ${short(c.name)}${d.worldbooks.length?' · 世界书 '+d.worldbooks.length:''}`})}
function exportWorldbook(bookId){try{window.wbkEnsure&&wbkEnsure()}catch(e){}const bk=books().find(b=>b.id===bookId);if(!bk){toast('找不到这本世界书');return null}
  return exportSheet({kind:'worldbook',title:'导出世界书卡',name:bk.name,file:'SC-世界书-'+fname(bk.name),coverHint:'可选，换一张图放在文件夹封面',build:()=>packBook(bk),metaText:d=>`世界书卡 · ${d.entries.length} 条`})}
function exportTheme(){const c=activeChar();const hasPeek=!!(c&&PD().axsPeek&&PD().axsPeek[c.id]&&PD().axsPeek[c.id].deco);
  const opts=hasPeek?[{k:'peek',label:'附带查手机美化',sub:`来自「${short(c.name)}」的手机`,on:false}]:[];
  return exportSheet({kind:'theme',title:'导出主题卡',name:'主题',file:'SC-主题-'+new Date().toISOString().slice(0,10),opts,coverHint:'可选，换一张图放进卡面的手机屏幕',build:o=>packTheme({peek:o.peek}),metaText:()=>'主题卡'})}

window.SCCard={exportCharacter,exportWorldbook,exportTheme,detect,import:importCard,pickAndImport,isPng,export:id=>exportCharacter(id),
  _build:buildCard,_pack:{character:(id,o)=>packChar(chars().find(x=>x.id===id),o||{memories:true,affinity:true,books:true}),worldbook:id=>packBook(books().find(b=>b.id===id)),theme:o=>packTheme(o)},_toast:toast};

/* ---------- 挂到现有界面 ---------- */
/* 1) 档案卡片页：加「导出为卡片」 */
function hookArchive(){const app=document.getElementById('moduleApp');if(!app)return;
  const run=()=>{const cc=app.querySelector('.axr-cc');if(!cc||cc.classList.contains('sm')||app.querySelector('.scc-arg'))return;
    let id='';app.querySelectorAll('.axr-fld').forEach(f=>{const i=f.querySelector('i');if(i&&i.textContent.trim()==='档案编号'){const p=f.querySelector('p');if(p)id=p.textContent.trim()}});
    if(!id||!chars().some(c=>c.id===id))return;const grp=[...app.querySelectorAll('.axr-group')].find(g=>/档案编号/.test(g.textContent));if(!grp)return;
    const d=document.createElement('div');d.className='axr-group scc-arg';d.innerHTML=`<button type="button" class="scc-arbtn">${ic('card')}<span>导出为卡片</span><small>PNG 角色卡</small></button>`;
    grp.parentNode.insertBefore(d,grp);d.querySelector('button').onclick=()=>exportCharacter(id)};
  new MutationObserver(()=>run()).observe(app,{childList:true,subtree:true});run()}
/* 2) 美化 App：主题卡 导出/导入；原「导入主页配置」也认主题卡 PNG */
function hookBeautify(){const po=document.getElementById('panelOthers');if(!po)return;
  const run=()=>{if(po.querySelector('.scc-bty'))return;const ex=po.querySelector('#exportHomeBtn');if(!ex)return;const field=ex.closest('.ios-field');if(!field)return;
    const row=document.createElement('div');row.className='ios-btn-row scc-bty';row.style.marginTop='4px';row.innerHTML=`<button class="ios-btn ios-btn-primary" type="button" data-scexp>导出主题卡</button><button class="ios-btn ios-btn-secondary" type="button" data-scimp>导入主题卡</button>`;
    field.insertBefore(row,field.children[1]||null);row.querySelector('[data-scexp]').onclick=()=>exportTheme();row.querySelector('[data-scimp]').onclick=()=>pickAndImport({from:'theme'})};
  new MutationObserver(run).observe(po,{childList:true});run();
  const inp=document.getElementById('homeLayoutFileInput');if(inp)inp.setAttribute('accept','.json,application/json,.png,image/png');
  document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='homeLayoutFileInput')return;const f=t.files&&t.files[0];if(!isPng(f))return;e.stopImmediatePropagation();
    importCard(f,{from:'theme'}).then(r=>{if(r===null)toast('这张图片不是 Stratum Clausum 卡片')});t.value=''},true)}
function boot(){try{hookArchive()}catch(e){console.error('[sccard]',e)}try{hookBeautify()}catch(e){console.error('[sccard]',e)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
