/* Stratum Clausum 专属 PNG 卡片 v1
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

/* ---------- 角色卡 ---------- */
const realAvatar=c=>c&&c.avatar&&!c.avatarAuto&&/^data:image\/(png|jpe?g|webp|gif)/.test(c.avatar)?c.avatar:'';
async function drawCharacter(c,data,coverSrc){const [cv,ctx]=newCanvas();coverSrc=coverSrc||(typeof c.cover==='string'&&/^data:image/.test(c.cover)?c.cover:'');const av=await loadImg(realAvatar(c)),cov=await loadImg(coverSrc);
  ctx.fillStyle='#0d0d0f';ctx.fillRect(0,0,W,H);
  const top=cov||av;
  if(cov){cover(ctx,cov,0,0,W,H*.74,.35);const g=ctx.createLinearGradient(0,H*.36,0,H*.76);g.addColorStop(0,'rgba(13,13,15,0)');g.addColorStop(1,'rgba(13,13,15,1)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H*.8)}
  else if(av){ctx.save();ctx.globalAlpha=.9;ctx.filter='grayscale(.35)';cover(ctx,soft(av,18),-80,-80,W+160,H+160);ctx.restore();ctx.fillStyle='rgba(13,13,15,.55)';ctx.fillRect(0,0,W,H);
    const g=ctx.createLinearGradient(0,H*.45,0,H);g.addColorStop(0,'rgba(13,13,15,0)');g.addColorStop(1,'rgba(13,13,15,.92)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  else{const g=ctx.createRadialGradient(W/2,420,40,W/2,420,760);g.addColorStop(0,'#3a3a3e');g.addColorStop(1,'#0d0d0f');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  // 点阵
  dots(ctx,40,150,W-80,620,16,'rgba(255,255,255,.07)',(x,y)=>2.2*Math.max(0,1-Math.hypot(x-W/2,y-430)/620));
  if(!cov){const S=520,x=(W-S)/2,y=176;ctx.save();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=60;ctx.shadowOffsetY=24;rr(ctx,x,y,S,S,64);ctx.fillStyle='#1c1c1f';ctx.fill();ctx.restore();
    ctx.save();rr(ctx,x,y,S,S,64);ctx.clip();if(av)cover(ctx,av,x,y,S,S,.3);else{const g=ctx.createLinearGradient(x,y,x,y+S);g.addColorStop(0,'#2c2c30');g.addColorStop(1,'#151517');ctx.fillStyle=g;ctx.fillRect(x,y,S,S);
      dots(ctx,x,y,S,S,14,'rgba(255,255,255,.10)',(xx,yy)=>1.8*(1-(yy-y)/S));ctx.fillStyle='rgba(255,255,255,.9)';ctx.font=`400 260px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText((short(c.name).trim()[0]||'?').toUpperCase(),W/2,y+S/2+10);ctx.textAlign='left'}
    ctx.restore();rr(ctx,x+.5,y+.5,S-1,S-1,64);ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=2;ctx.stroke()}
  header(ctx,true,hash(data.srcId||c.name),'CHAR');
  // 毛玻璃信息面板
  const px=56,py=760,pw=W-112,ph=H-py-170;ctx.save();rr(ctx,px,py,pw,ph,44);ctx.clip();
  if(top){ctx.globalAlpha=.5;cover(ctx,soft(top,14),px-40,py-40,pw+80,ph+80);ctx.globalAlpha=1}
  ctx.fillStyle='rgba(30,30,33,.55)';ctx.fillRect(px,py,pw,ph);dots(ctx,px+pw-220,py+24,200,90,12,'rgba(255,255,255,.12)',(x,y)=>1.5*((x-(px+pw-220))/200));ctx.restore();
  ctx.save();rr(ctx,px,py,pw,ph,44);ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  const nm=short(c.name),sub=String(c.name||'').includes('·')?String(c.name).split('·').slice(1).join('·').trim():'';
  let y=py+108;ctx.fillStyle='#fff';ctx.textBaseline='alphabetic';const ns=fit(ctx,nm,pw-120,96,54,`500 $px ${SERIF}`);ctx.fillText(nm,px+56,y);
  if(sub){const nw=ctx.measureText(nm).width;ctx.font=`400 34px ${SERIF}`;ctx.fillStyle='rgba(255,255,255,.55)';if(nw+ctx.measureText(sub).width+90<pw-60)ctx.fillText(sub,px+56+nw+24,y);else{y+=48;ctx.fillText(sub,px+56,y)}}
  y+=36;let cx=px+56;const chips=[c.tag,c.gender,c.mbti,c.relation].filter(Boolean).slice(0,4);chips.forEach(t=>{const w=chip(ctx,cx,y,String(t).slice(0,12),true);cx+=w+14});if(chips.length)y+=50+34;else y+=10;
  const ci=window.charImport||{};const line=[];if(/^\d{4}-\d{2}-\d{2}$/.test(c.birthday||'')){const m=c.birthday.split('-');line.push(`${+m[1]}月${+m[2]}日`);try{const z=ci.zodiac&&ci.zodiac(c.birthday);if(z)line.push(z)}catch(e){}}
  else if(c.age)line.push(c.age+' 岁');if(c.city)line.push(c.city);if(c.height)line.push(c.height+' cm');
  if(line.length){ctx.font=`400 30px ${SANS}`;ctx.fillStyle='rgba(255,255,255,.62)';ctx.textBaseline='alphabetic';ctx.fillText(line.join('  ·  '),px+56,y+8);y+=50}
  ctx.font=`400 30px ${SERIF}`;ctx.fillStyle='rgba(255,255,255,.78)';const maxL=Math.max(2,Math.floor((py+ph-40-y)/48));wrap(ctx,c.persona||'',pw-112,Math.min(5,maxL)).forEach((l,i)=>ctx.fillText(l,px+56,y+28+i*48));
  const st=[];if(Array.isArray(c.memories)&&c.memories.length)st.push(`记忆 ${c.memories.length}`);if(data.worldbooks&&data.worldbooks.length)st.push(`世界书 ${data.worldbooks.length}`);if(c.affinity!=null)st.push(`羁绊 ${c.affinity}`);
  footer(ctx,true,'STRATUM CLAUSUM · CHARACTER CARD',st.join(' · '),hash(c.name));frame(ctx,true);ctx.restore();return cv}

/* ---------- 世界书卡 ---------- */
const FOLDER=new Path2D('M14 0H70C78 0 82 3 86 8L92 15C96 20 99 21 106 21H137C144.5 21 150 26.5 150 34V75C150 82.5 144.5 88 137 88H13C5.5 88 0 82.5 0 75V14C0 6 6 0 14 0Z');
async function drawWorldbook(pk,coverSrc){const [cv,ctx]=newCanvas();const bk=pk.book||{},L=pk.entries||[];const cov=await loadImg(coverSrc);
  const g=ctx.createRadialGradient(W/2,380,60,W/2,520,1100);g.addColorStop(0,'#f6f6f4');g.addColorStop(1,'#dcdcd8');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  dots(ctx,30,30,W-60,H-60,24,'rgba(0,0,0,.07)',()=>1.3);
  header(ctx,false,hash(bk.name+(L.length)),'BOOK');
  // 文件夹
  const s=5.0,fw=150*s,fh=88*s,fx=(W-fw)/2,fy=330;
  ctx.save();ctx.translate(fx,fy-70);ctx.fillStyle='#bdbdb8';rr(ctx,0,0,fw,fh,13*s);ctx.fill();ctx.restore();
  // 纸张
  [[-4,.92,'#fbfbfa',-40],[3,.96,'#ffffff',-10]].forEach(([rot,sc,col,dy])=>{ctx.save();ctx.translate(W/2,fy+dy+40);ctx.rotate(rot*Math.PI/180);const pw=fw*.84*sc,ph=fh*.62;ctx.shadowColor='rgba(0,0,0,.12)';ctx.shadowBlur=18;ctx.shadowOffsetY=4;rr(ctx,-pw/2,-ph/2-60,pw,ph,18);ctx.fillStyle=col;ctx.fill();ctx.shadowColor='transparent';
    ctx.fillStyle='rgba(0,0,0,.10)';for(let i=0;i<5;i++){rr(ctx,-pw/2+44,-ph/2-60+44+i*34,(i===0?pw*.42:pw*(.78-.08*(i%3))),10,5);ctx.fill()}ctx.restore()});
  ctx.save();ctx.translate(fx,fy+30);ctx.scale(s,s);ctx.shadowColor='rgba(0,0,0,.22)';ctx.shadowBlur=40/s*3;ctx.shadowOffsetY=18/s*2;
  const fg=ctx.createLinearGradient(0,0,0,88);fg.addColorStop(0,'#ececea');fg.addColorStop(1,'#d2d2ce');ctx.fillStyle=fg;ctx.fill(FOLDER);ctx.restore();
  if(cov){ctx.save();ctx.translate(fx,fy+30);ctx.scale(s,s);ctx.clip(FOLDER);ctx.setTransform(1,0,0,1,0,0);cover(ctx,cov,fx,fy+30,fw,fh,.4);const gg=ctx.createLinearGradient(0,fy+30+fh*.45,0,fy+30+fh);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=gg;ctx.fillRect(fx,fy+30,fw,fh);ctx.restore()}
  ctx.save();ctx.translate(fx,fy+30);ctx.scale(s,s);ctx.lineWidth=1/s*2;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.stroke(FOLDER);ctx.restore();
  if(!cov)dots(ctx,fx+fw-230,fy+30+150,190,140,13,'rgba(0,0,0,.13)',(x,y)=>1.7*((x-(fx+fw-230))/190));
  const glyph=(String(bk.name||'书').replace(/[《》【】\s]/g,'')[0]||'书');ctx.fillStyle=cov?'rgba(255,255,255,.95)':'rgba(17,17,19,.86)';ctx.font=`400 170px ${SERIF}`;ctx.textBaseline='alphabetic';ctx.fillText(glyph,fx+70,fy+30+fh-70);
  ctx.font=`500 40px ${MONO}`;ctx.textAlign='right';ctx.fillStyle=cov?'rgba(255,255,255,.85)':'rgba(17,17,19,.6)';ctx.fillText(String(L.length),fx+fw-60,fy+30+fh-74);ctx.textAlign='left';
  // 文字
  let y=fy+30+fh+130;ctx.fillStyle='#111113';const nm=String(bk.name||'世界书');fit(ctx,nm,W-200,80,44,`500 $px ${SERIF}`);ctx.textAlign='center';ctx.fillText(nm,W/2,y);
  const meta=[bk.author?'作者 '+bk.author:'',bk.version?'V'+String(bk.version).replace(/^v/i,''):'',bk.scope==='char'?'角色专属':'全局'].filter(Boolean);
  y+=60;ctx.font=`400 30px ${SANS}`;ctx.fillStyle='rgba(17,17,19,.56)';ctx.fillText(meta.join('  ·  '),W/2,y);
  const nk=L.filter(e=>e.trigger==='关键词').length,nc=L.length-nk;y+=56;ctx.font=`500 30px ${SANS}`;ctx.fillStyle='rgba(17,17,19,.78)';ctx.fillText(`${L.length} 条词条  ·  常驻 ${nc}  ·  关键词 ${nk}`,W/2,y);ctx.textAlign='left';
  const cats=[];L.forEach(e=>{const k=String(e.cat||'').trim();if(k&&!cats.includes(k))cats.push(k)});
  y+=40;if(cats.length){ctx.font=`500 26px ${SANS}`;const show=[];let tw=0;for(const k of cats){const t=k.slice(0,10),w=ctx.measureText(t).width+40+14;if(tw+w>W-200)break;show.push(t);tw+=w}
    let cx=(W-tw+14)/2;show.forEach(t=>{cx+=chip(ctx,cx,y,t,false)+14});y+=50}
  if(bk.info){y+=58;ctx.font=`400 28px ${SERIF}`;ctx.fillStyle='rgba(17,17,19,.6)';ctx.textAlign='center';wrap(ctx,bk.info,W-240,Math.max(1,Math.min(2,Math.floor((H-200-y)/44)))).forEach((l,i)=>ctx.fillText(l,W/2,y+i*44));ctx.textAlign='left'}
  footer(ctx,false,'STRATUM CLAUSUM · WORLDBOOK','',hash(nm));frame(ctx,false);ctx.restore();return cv}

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
async function drawTheme(d,coverSrc){const [cv,ctx]=newCanvas();const t=d.theme||{},dark=!!t.nightMode;
  const g=ctx.createLinearGradient(0,0,0,H);if(dark){g.addColorStop(0,'#26262a');g.addColorStop(1,'#0b0b0c')}else{g.addColorStop(0,'#e9e9e6');g.addColorStop(1,'#c9c9c5')}ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  dots(ctx,30,30,W-60,H-60,22,dark?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)',()=>1.2);header(ctx,dark,hash(JSON.stringify(themeStats(t))+(t.activeFont||'')),'THEME');
  // 锁屏（后）+ 主屏（前）
  ctx.save();ctx.translate(690,170);ctx.rotate(7*Math.PI/180);await drawPhone(ctx,0,0,330,690,t.lockWallUrl||t.homeWallUrl,dark,t,true);ctx.restore();
  await drawPhone(ctx,150,150,400,830,coverSrc||t.homeWallUrl,dark,t,false);
  let y=1090;ctx.fillStyle=dark?'#f2f2f4':'#111113';ctx.font=`500 78px ${SERIF}`;ctx.textBaseline='alphabetic';ctx.fillText('主题',86,y);const tw=ctx.measureText('主题').width;ctx.font=`italic 400 44px ${SERIF}`;ctx.fillStyle=dark?'rgba(255,255,255,.5)':'rgba(17,17,19,.45)';ctx.fillText('Theme',86+tw+22,y);
  const st=themeStats(t);y+=62;ctx.font=`400 30px ${SANS}`;ctx.fillStyle=dark?'rgba(255,255,255,.62)':'rgba(17,17,19,.6)';ctx.fillText([dark?'夜间':'日间',t.iconTheme==='dark'?'墨曜图标':'浅瓷图标'].concat(st).join('  ·  '),86,y,W-172);
  if(d.peekDeco){y+=50;ctx.fillText(`含查手机美化${d.peekFrom?'（'+d.peekFrom+'）':''}`,86,y)}
  footer(ctx,dark,'STRATUM CLAUSUM · THEME CARD','',hash('theme'+st.join()));frame(ctx,dark);ctx.restore();return cv}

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
    try{const data=o.build(st.opts);const b=await buildCard(o.kind,data,st.cover);if(my!==seq||SH!==w)return;blob=b;if(w._url)URL.revokeObjectURL(w._url);w._url=URL.createObjectURL(b);img.src=w._url;img.hidden=false;spin.hidden=true;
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
