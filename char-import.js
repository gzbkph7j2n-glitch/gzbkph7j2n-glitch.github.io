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
/* 普通文档 → {name, persona} */
async function readDoc(f){const name=f.name||'',ext=(name.match(/\.([^.]+)$/)||['',''])[1].toLowerCase();let base=name.replace(/\.[^.]+$/,'');
  if(/^(png|jpe?g|gif|webp|heic|mp3|mp4|mov|zip|rar|7z|xlsx?|pptx?|exe|apk|pdf|doc)$/.test(ext))throw new Error(ext==='doc'?'旧版 .doc 读不了，请另存为 .docx':ext==='pdf'?'PDF 暂不支持，请复制文字到 TXT':'不是文本文件');
  let text;
  if(ext==='docx')text=await docxText(f);
  else{text=await readText(f);if(bad(text)>text.length*.1||/[\x00-\x08\x0E-\x1F]{4,}/.test(text.slice(0,2000)))throw new Error('不是文本文件');
    if(ext==='json'||/^\s*[\[{]/.test(text)){try{const o=JSON.parse(text);const d=o&&o.data&&typeof o.data==='object'?o.data:o;
      if(d&&!Array.isArray(d)&&typeof d==='object'){const nm=pickStr(d,['name','char_name','角色名','名字','姓名']);
        const parts=[];Object.keys(d).forEach(k=>{const v=d[k];if(typeof v==='string'&&v.trim()&&!/^(name|char_name|avatar|spec|spec_version|creator|角色名|名字|姓名)$/i.test(k)&&!/^data:/.test(v))parts.push(Object.keys(d).length>1?`【${k}】${v.trim()}`:v.trim())});
        return {name:nm||guessName(base,''),persona:parts.join('\n\n')||text.trim()}}}catch(e){if(ext==='json')throw new Error('JSON 格式有误')}}}
  text=String(text||'').replace(/\r\n?/g,'\n').trim();if(!text)throw new Error('文件是空的');
  return {name:guessName(base,text),persona:text}}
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
  const ex=sub(d.mes_example||d.example_dialogue),fm=sub(d.first_mes||d.char_greeting);
  const style=[ex?'对话示例：\n'+ex.replace(/<START>/gi,'').trim():'',fm?'开场白：\n'+fm:''].filter(Boolean).join('\n\n');
  return {name:nm,persona,background:bg,style,avatar,book:d.character_book&&d.character_book.entries?d.character_book:null,src:f.name}}
function bindBook(cid,cname,cb){if(!cb)return 0;const pd=PD();try{window.wbkEnsure&&wbkEnsure()}catch(e){}
  pd.worldbooks=Array.isArray(pd.worldbooks)?pd.worldbooks:[];pd.worldbookEntries=Array.isArray(pd.worldbookEntries)?pd.worldbookEntries:[];
  const L=(Array.isArray(cb.entries)?cb.entries:Object.values(cb.entries||{})).filter(x=>x&&typeof x==='object').sort((a,b)=>(a.insertion_order??a.order??a.display_index??0)-(b.insertion_order??b.order??b.display_index??0));
  if(!L.length)return 0;const bid='wbk_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  pd.worldbooks.unshift({id:bid,name:String(cb.name||(short(cname)+' 的世界书')).slice(0,30),scope:'char',charId:cid,enabled:true,ts:Date.now(),info:String(cb.description||'')});
  L.forEach((e,i)=>{const kw=[...(Array.isArray(e.keys)?e.keys:Array.isArray(e.key)?e.key:String(e.keys||e.key||'').split(',')),...(Array.isArray(e.secondary_keys)?e.secondary_keys:[])].map(s=>String(s).trim()).filter(Boolean);
    pd.worldbookEntries.push({id:'wb_'+Date.now().toString(36)+i+Math.random().toString(36).slice(2,5),book:bid,ord:i+1,title:String(e.comment||e.name||kw[0]||String(e.content||'').slice(0,14)||('词条 '+(i+1))).trim(),keywords:[...new Set(kw)].join(','),content:String(e.content||''),enabled:e.enabled!==false&&e.disable!==true,trigger:(e.constant===true||!kw.length)?'常驻':'关键词'})});
  try{window.wbkEnsure&&wbkEnsure()}catch(e){}return L.length}

/* ---------- 图标 ---------- */
const IC={doc:'<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  unlock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"/>',card:'<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.8"/><path d="M7.5 17.5c.8-2.2 2.5-3.3 4.5-3.3s3.7 1.1 4.5 3.3"/>',
  chev:'<path d="M10 7l5 5-5 5"/>',cam:'<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13.2" r="3.3"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',spark:'<path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2.6 2.6M14.9 14.9l2.6 2.6M6.5 17.5l2.6-2.6M14.9 9.1l2.6-2.6"/>'};
const ic=(k,c)=>`<svg class="cim-i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;

/* ---------- 表单 ---------- */
let OPEN=null;
function open(id,opt){opt=opt||{};close(true);const c=id?chars().find(x=>x.id===id):null;
  const d={name:c?c.name||'':'',tag:c?c.tag||'':'',persona:c?c.persona||'':'',style:c?c.style||'':'',background:c?c.background||'':'',wxid:c?c.wxid||'':'',phone:c?c.phone||'':'',avatar:c&&!c.avatarAuto?c.avatar||'':'',book:null,src:''};
  if(c&&!d.wxid){try{if(window.scShell&&scShell.wx)d.wxidShown=scShell.wx(c.id).wxid}catch(e){}}
  const w=document.createElement('div');w.className='cim-wrap';w.innerHTML=`<div class="cim-mask"></div><section class="cim-sheet" role="dialog" aria-label="${c?'编辑角色':'新建角色'}">
    <header class="cim-hd"><button type="button" class="cim-tb" data-x>取消</button><b>${c?'编辑角色':'新建角色'}</b><button type="button" class="cim-tb b" data-ok>${c?'完成':'保存'}</button></header>
    <div class="cim-body">
      <div class="cim-avbox"><button type="button" class="cim-av" data-av aria-label="选择头像"></button><button type="button" class="cim-avt" data-av>${d.avatar?'更换头像':'选择头像'}</button><button type="button" class="cim-avrm" data-avrm ${d.avatar?'':'hidden'}>移除</button></div>
      <div class="cim-sec">导入</div>
      <div class="cim-grp">
        <button type="button" class="cim-row" data-imp>${ic('doc','lead')}<span class="t"><b>选择文件导入</b><small>TXT · MD · DOCX · JSON，内容填进人设</small></span>${ic('chev','ch')}</button>
        <button type="button" class="cim-row" data-tav>${ic('card','lead')}<span class="t"><b>酒馆角色卡</b><small data-tavs>${unlocked()?'PNG / JSON 角色卡，自动拆分到各栏':'需要找作者/管理员解锁'}</small></span><span class="cim-lock" data-lock>${ic(unlocked()?'unlock':'lock')}</span>${ic('chev','ch')}</button>
      </div>
      <p class="cim-note" data-note hidden></p>
      <div class="cim-sec">基本资料</div>
      <div class="cim-grp">
        <label class="cim-f"><span>名字</span><input data-k="name" maxlength="30" placeholder="留空自动生成" autocomplete="off"></label>
        <label class="cim-f"><span>微信号</span><input data-k="wxid" maxlength="24" placeholder="${E(d.wxidShown?d.wxidShown:'留空自动生成')}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
        <label class="cim-f"><span>电话号码</span><input data-k="phone" maxlength="20" inputmode="tel" placeholder="留空自动生成" autocomplete="off"></label>
        <label class="cim-f"><span>身份</span><input data-k="tag" maxlength="20" placeholder="可留空，例如：守夜人" autocomplete="off"></label>
      </div>
      <div class="cim-sec">人设<em data-cnt></em></div>
      <div class="cim-grp"><textarea class="cim-ta big" data-k="persona" rows="7" placeholder="性格、经历、和你的关系……&#10;留空会用一段默认人设；导入的文件也会填在这里"></textarea></div>
      <div class="cim-sec">说话风格</div>
      <div class="cim-grp"><textarea class="cim-ta" data-k="style" rows="3" placeholder="可留空。例如：句子短，常用省略号，不爱用表情"></textarea></div>
      <div class="cim-sec">背景</div>
      <div class="cim-grp"><textarea class="cim-ta" data-k="background" rows="3" placeholder="可留空。例如：故事发生的城市、时代、你们怎么认识的"></textarea></div>
      <p class="cim-foot">名字、微信号、电话留空时会自动生成；没有头像时用名字首字做灰色头像。</p>
    </div></section>`;
  vp.appendChild(w);OPEN=w;
  const $=s=>w.querySelector(s),$$=s=>[...w.querySelectorAll(s)];
  $$('[data-k]').forEach(el=>{el.value=d[el.dataset.k]||'';el.addEventListener('input',()=>{d[el.dataset.k]=el.value;if(el.dataset.k==='name')drawAv();if(el.dataset.k==='persona')cnt()})});
  const cnt=()=>{const n=String(d.persona||'').length;$('[data-cnt]').textContent=n?n+' 字':''};cnt();
  function drawAv(){const a=$('.cim-av');if(d.avatar){a.style.backgroundImage=`url("${d.avatar}")`;a.innerHTML='';a.classList.add('img')}else{a.style.backgroundImage='';a.classList.remove('img');const ch=short(d.name).trim()[0];a.innerHTML=ch?`<b>${E(ch.toUpperCase())}</b>`:ic('cam','cam')}
    $('.cim-avt').textContent=d.avatar?'更换头像':'选择头像';$('[data-avrm]').hidden=!d.avatar}
  drawAv();
  const note=t=>{const n=$('[data-note]');n.hidden=!t;n.textContent=t||''};
  const fill=(r,mode)=>{['name','persona','style','background','tag'].forEach(k=>{if(r[k]==null||r[k]==='')return;if(k==='persona'&&mode==='append'&&d.persona.trim())d.persona=d.persona.replace(/\s+$/,'')+'\n\n'+r[k];else if(k==='name'&&mode==='append'&&d.name.trim())return;else d[k]=r[k]});
    if(r.avatar)d.avatar=r.avatar;$$('[data-k]').forEach(el=>el.value=d[el.dataset.k]||'');drawAv();cnt()};
  $$('[data-av]').forEach(b=>b.onclick=async()=>{const fs=await pickFiles('image/*',false);if(!fs.length)return;try{d.avatar=await imgToURL(fs[0],420);drawAv()}catch(e){toast('这张图片读不了，换一张试试')}});
  $('[data-avrm]').onclick=()=>{d.avatar='';drawAv()};
  $('[data-x]').onclick=()=>close();$('.cim-mask').onclick=()=>close();
  $('[data-imp]').onclick=async()=>{const fs=await pickFiles('.txt,.md,.markdown,.text,.docx,.json,text/plain,text/markdown,application/json,application/vnd.openxmlformats-officedocument.wordprocessingml.document',true);if(!fs.length)return;
    const ok=[],fail=[];for(const f of fs){try{ok.push({...(await readDoc(f)),file:f.name})}catch(e){fail.push(f.name+'（'+(e.message||'读取失败')+'）')}}
    if(!ok.length)return toast(fail[0]?'没读到内容：'+fail[0]:'没读到内容');
    const tail=fail.length?` · 跳过 ${fail.length} 个`:'';
    if(ok.length===1){fill(ok[0],c?'append':'replace');note(`已读取「${ok[0].file}」${String(ok[0].persona).length} 字到人设${ok[0].name?'，名字猜测为「'+ok[0].name+'」，可以改':''}${tail}`);return}
    choose(`选了 ${ok.length} 个文件`,c?[['合并进这个角色的人设','m']]:[['每个文件一个角色','each'],['合并成一个角色','m']],v=>{
      if(v==='m'){fill({name:ok[0].name,persona:ok.map(x=>(ok.length>1?`【${x.file}】\n`:'')+x.persona).join('\n\n')},c?'append':'replace');note(`已合并 ${ok.length} 个文件到人设${tail}`)}
      else{const made=ok.map(x=>commit(null,{name:x.name,persona:x.persona},opt));close(true);toast(`已新建 ${made.length} 个角色${tail}`);done(opt,made[made.length-1],made)}})};
  $('[data-tav]').onclick=()=>{if(!unlocked())return lockDialog(()=>{$('[data-tavs]').textContent='PNG / JSON 角色卡，自动拆分到各栏';$('[data-lock]').innerHTML=ic('unlock');$('[data-tav]').click()});
    pickFiles('.png,.json,image/png,application/json',false).then(async fs=>{if(!fs.length)return;try{const r=await readCard(fs[0]);fill(r,'replace');d.book=r.book;d.src=r.src;
      note(`已导入酒馆卡「${r.name||fs[0].name}」${r.book?'，附带世界书 '+((r.book.entries&&(r.book.entries.length||Object.keys(r.book.entries).length))||0)+' 条，保存后绑定到这个角色':''}`)}catch(e){toast(e.message||'角色卡读取失败')}})};
  $('[data-ok]').onclick=()=>{const nc=commit(c,d,opt);close();toast(c?'已保存':`已创建角色「${short(nc.name)}」`);done(opt,nc,[nc])};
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
function lockDialog(onOk){const w=document.createElement('div');w.className='cim-alertwrap center';
  w.innerHTML=`<div class="cim-amask"></div><div class="cim-alert" role="alertdialog" aria-label="酒馆卡导入已锁定"><div class="cim-alk">${ic('lock')}</div><b>酒馆卡导入已锁定</b><p>这个功能需要找作者/管理员解锁。<br>请向作者/管理员获取解锁码。</p>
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
  const a=row('微信号',wid)+row('电话',c.phone),b=row('说话风格',c.style,1)+row('背景',c.background,1);
  return (a?`<div class="axr-group">${a}</div>`:'')+(b?`<div class="axr-group">${b}</div>`:'')}

window.charImport={open,close:()=>close(),cardHTML,genName,genWxid,genPhone,initialAvatar,readDoc,readCard,isUnlocked:unlocked};

/* 旧版档案页的「+ 角色」也走新表单 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#addCharBtn');if(!b)return;e.stopImmediatePropagation();e.preventDefault();open(null)},true);
})();
