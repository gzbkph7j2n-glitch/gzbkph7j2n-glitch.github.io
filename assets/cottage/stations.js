/* 小屋 · 7 个站点（第二期）。由 cottage.js 在第一次打开站点时加载；交互参考 birthday-cafe-template（MIT）的 stations.js，按本站风格重做。
   window.__cotST = {open(id, ctx), close(silent)}；ctx = {root,id,api,core,toast,sync3D,close,night}
   每个站点的数据都在 partitionsData.cottage[charId] 里（core.cst(id)）；需要文字时先用聊天 API（core.ai），没填 API 就用记忆拼出来。 */
(function(){
'use strict';
const C=window.__cotCore;if(!C)return;
const {E,RM,cst,save}=C;
const META={cake:['01','蛋糕桌','CAKE TABLE'],cam:['02','拍立得相机','INSTANT CAMERA'],card:['03','小卡','PHOTO CARDS'],gacha:['04','扭蛋机','GACHA'],film:['05','回忆胶卷','FILM ROLL'],notes:['06','便签墙','NOTE WALL'],mail:['07','信箱','MAILBOX']};
const BUILD={};
let P=null;
const today=()=>C.ymd(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hsh=t=>{let h=2166136261;for(const c of String(t||''))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const dots=t=>{const d=new Date(t);return `${d.getFullYear()}.${C.pad(d.getMonth()+1)}.${C.pad(d.getDate())}`};
function later(fn,ms){const p=P;if(!p)return 0;const t=setTimeout(()=>{if(P===p)fn()},RM()?Math.min(ms,80):ms);p.bag.push(()=>clearTimeout(t));return t}
function loop(fn){const p=P;let r=0,on=true;const step=t=>{if(P!==p||!on)return;if(fn(t)===false){on=false;return}r=requestAnimationFrame(step)};r=requestAnimationFrame(step);p.bag.push(()=>{on=false;cancelAnimationFrame(r)});return ()=>{on=false;cancelAnimationFrame(r)}}
function listen(t,ev,fn,o){t.addEventListener(ev,fn,o);P.bag.push(()=>t.removeEventListener(ev,fn,o))}
const $=(r,s)=>r.querySelector(s),$$=(r,s)=>[...r.querySelectorAll(s)];
function sub(t){const e=P&&$(P.el,'.xcs-hd .sub');if(e)e.textContent=t}
function btn(label,cls,fn){const b=document.createElement('button');b.className='btn'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;return b}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms||6)}catch(e){}}
/* 声音：很轻的咔哒/快门/提示音，第一次用户手势后才建 AudioContext */
let AC=null;function ac(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}return AC}
function tick(f,dur,vol,type){const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.value=f||1800;g.gain.setValueAtTime(vol||0.04,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(dur||0.04));o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+(dur||0.04)+0.02)}catch(e){}}
function noise(dur,vol){const a=ac();if(!a)return;try{const n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=a.createBufferSource(),g=a.createGain();g.gain.value=vol||0.12;s.buffer=b;s.connect(g).connect(a.destination);s.start()}catch(e){}}
function chime(){[1320,1760,2093].forEach((f,i)=>setTimeout(()=>tick(f,0.5,0.025,'sine'),i*90))}
/* 彩纸：纸色/墨色/苔绿/沙金，慢一点、会翻面 */
function burst(x,y,n){if(RM()||!P)return;const c=$(P.el,'.xcs-fx'),dpr=Math.min(2,devicePixelRatio||1),W=P.el.clientWidth,H=P.el.clientHeight;c.width=W*dpr;c.height=H*dpr;const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const cols=['#2f6233','#1d2b22','#d8c9a3','#f4f1ea','#9fb59f','#c7b07a'],Q=[];
 for(let i=0;i<(n||70);i++){const a=-Math.PI/2+(Math.random()-0.5)*2.4,v=3+Math.random()*7;Q.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:4+Math.random()*5,h:2+Math.random()*3,r:Math.random()*6,vr:(Math.random()-0.5)*0.3,sp:Math.random()*6,c:cols[i%cols.length],l:1,round:Math.random()<0.25})}
 loop(()=>{g.clearRect(0,0,W,H);let alive=0;for(const p of Q){if(p.l<=0)continue;alive++;p.x+=p.vx;p.y+=p.vy;p.vy+=0.13;p.vx*=0.985;p.vy*=0.99;p.r+=p.vr;p.sp+=0.18;p.l-=0.008;
  g.save();g.globalAlpha=Math.min(1,p.l*1.6);g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.sp));g.fillStyle=p.c;if(p.round){g.beginPath();g.arc(0,0,p.h,0,7);g.fill()}else g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()}
  if(!alive){g.clearRect(0,0,W,H);return false}})}
function centerOf(e){const a=e.getBoundingClientRect(),b=P.el.getBoundingClientRect();return [a.left-b.left+a.width/2,a.top-b.top+a.height/2]}
/* FLIP：把元素从旧位置平滑地挪到新位置 */
function flip(el,mutate,dur){const a=el.getBoundingClientRect();mutate();const b=el.getBoundingClientRect();if(RM())return;el.style.transition='none';el.style.transform=`translate(${a.left-b.left}px,${a.top-b.top}px)`;void el.offsetWidth;el.style.transition=`transform ${dur||800}ms cubic-bezier(.2,.8,.2,1)`;el.style.transform='';later(()=>{el.style.transition='';el.style.transform=''},(dur||800)+40)}
/* 记忆 → 角色的第一人称（「我」= 用户 → 「你」，角色名 → 「我」） */
function voice(id,t){const nm=(C.charOf(id)||{}).name||'',me=C.myName();let s=String(t||'');
 s=s.replace(/我们/g,'\u0001').replace(/我/g,'你');if(me&&me!=='我')s=s.split(me).join('你');if(nm)s=s.split(nm).join('我');s=s.replace(/\u0001/g,'我们').replace(/你和你|你与你/g,'我们').replace(/^(我|你)?\s*与\s*/,'');return s}
function snippets(id,max){const out=[],seen=new Set();C.memOf(id).sort((a,b)=>(b.t||0)-(a.t||0)).forEach(m=>{String(m.text||'').split(/[。！？!?；;\n]/).forEach(x=>{x=x.trim().replace(/^[，,、]+/,'');if(x.length<6||x.length>42||seen.has(x))return;seen.add(x);out.push({t:m.t,text:voice(id,x),kind:m.kind})})});return out.slice(0,max||40)}
async function avatarOf(id){const c=C.charOf(id)||{};const s=await C.mediaSrc(c.avatar||c.avatarUrl||'');return s||''}

function open(id,ctx){close(true);const m=META[id];if(!m||!BUILD[id])return null;
 const el=document.createElement('div');el.className='xcs xcs-'+id;
 el.innerHTML=`<div class="xcs-bg"></div><div class="xcs-hd"><small class="mn">STATION ${m[0]} · ${m[2]}</small><b>${m[1]}</b><small class="mn sub"></small></div><div class="xcs-bd"></div><canvas class="xcs-fx" aria-hidden="true"></canvas>`;
 ctx.root.appendChild(el);P={el,id,ctx,bag:[]};
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
 try{BUILD[id]($(el,'.xcs-bd'),P)}catch(e){console.warn('[cottage station]',id,e)}
 return {id}}
function close(silent){if(!P)return;const p=P;P=null;p.bag.forEach(f=>{try{f()}catch(e){}});p.el.classList.remove('on');setTimeout(()=>p.el.remove(),silent?0:420)}
window.__cotST={open,close,get P(){return P}};

/* =================================================================
   01 蛋糕桌 · 在一起第 N 天；纪念日/生日蜡烛自动点上；许愿 → 麦克风吹（或长按蛋糕）→ 烟、彩纸、TA 说一句
   ================================================================= */
function cakeSVG(nm,n){const cx=[128,150,172];
 const pearls=(y,x0,x1,r)=>{let h='';for(let x=x0;x<=x1;x+=r*2.6)h+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="${r}" fill="url(#ckP)"/>`;return h};
 const leaf=(x,y,a,s)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0 C 4 -6, 12 -7, 16 -2 C 11 2, 4 3, 0 0 Z" fill="#2f6233" opacity=".88"/><path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0 L 14 -2.5" stroke="#9fbf9a" stroke-width=".5" fill="none"/>`;
 return `<svg viewBox="0 0 300 300" aria-label="蛋糕">
 <defs>
  <linearGradient id="ckT" x1="0" x2="1"><stop offset="0" stop-color="#ddd7ca"/><stop offset=".28" stop-color="#fbf9f4"/><stop offset=".62" stop-color="#f3efe6"/><stop offset="1" stop-color="#d6cfc0"/></linearGradient>
  <radialGradient id="ckTop" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fffefb"/><stop offset="1" stop-color="#f1ece2"/></radialGradient>
  <radialGradient id="ckP" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcd5c6"/></radialGradient>
  <linearGradient id="ckC" x1="0" x2="1"><stop offset="0" stop-color="#e9e3d6"/><stop offset=".45" stop-color="#fbf9f3"/><stop offset="1" stop-color="#d9d2c3"/></linearGradient>
  <pattern id="ckS" width="7" height="9" patternUnits="userSpaceOnUse" patternTransform="skewY(-28)"><rect width="7" height="9" fill="url(#ckC)"/><rect y="6" width="7" height="1.6" fill="#2f6233" opacity=".55"/></pattern>
  <radialGradient id="ckF" cx=".5" cy=".72" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#fff3c9"/><stop offset=".75" stop-color="#ffb760"/><stop offset="1" stop-color="#ff8a3c" stop-opacity=".1"/></radialGradient>
  <radialGradient id="ckH"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".75"/><stop offset=".45" stop-color="#ffc27a" stop-opacity=".22"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
  <radialGradient id="ckGlow" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".28"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse class="glow" cx="150" cy="120" rx="150" ry="130" fill="url(#ckGlow)"/>
 <ellipse cx="150" cy="274" rx="132" ry="15" fill="#1d2b22" opacity=".12"/>
 <ellipse cx="150" cy="264" rx="130" ry="17" fill="#e6e1d6"/><ellipse cx="150" cy="261" rx="126" ry="15" fill="#f6f3ec"/>
 <rect x="58" y="172" width="184" height="86" rx="9" fill="url(#ckT)"/>
 <ellipse cx="150" cy="258" rx="92" ry="12" fill="#e9e3d7"/>
 ${pearls(255,64,236,4.2)}
 <ellipse cx="150" cy="172" rx="92" ry="14" fill="url(#ckTop)"/>
 <path d="M58 172 q0 10 6 12 q5 2 6 14 q1 7 4 0 q2 -9 8 -9 q8 0 10 6 q2 9 5 2 q2 -6 10 -6 q12 1 15 8 q2 5 4 -1 q3 -6 14 -6 q10 0 13 8 q2 10 5 1 q2 -7 12 -7 q9 0 12 5 q3 6 5 -1 q3 -5 10 -6 q6 0 7 6 q1 5 3 -2 q1 -6 5 -9 q3 -2 3 -9 Z" fill="#fdfbf7"/>
 <text x="150" y="226" text-anchor="middle" font-family="Songti SC,Noto Serif SC,serif" font-size="13" letter-spacing="3" fill="#1d2b22" opacity=".62">${E(String(nm||'').slice(0,8))}</text>
 <text x="150" y="243" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="6.5" letter-spacing="2" fill="#7d817c">DAY ${n}</text>
 <rect x="96" y="108" width="108" height="66" rx="8" fill="url(#ckT)"/>
 ${pearls(171,101,199,3.3)}
 <ellipse cx="150" cy="108" rx="54" ry="10" fill="url(#ckTop)"/>
 <path d="M96 108 q1 8 5 9 q4 1 5 9 q1 5 3 0 q1 -6 6 -6 q7 0 9 5 q1 6 3 1 q2 -4 8 -4 q8 0 10 6 q1 4 3 -1 q2 -5 9 -5 q7 0 9 5 q2 5 3 -1 q1 -4 6 -5 q4 0 5 5 q1 3 2 -2 q1 -5 4 -6 q2 -2 2 -6 Z" fill="#fdfbf7"/>
 ${leaf(72,170,-150,1.1)}${leaf(76,166,-115,.9)}${leaf(226,170,-30,1.1)}${leaf(222,166,-62,.9)}${leaf(108,106,-160,.8)}${leaf(192,106,-20,.8)}
 <circle cx="80" cy="173" r="3.6" fill="#7d2f2b"/><circle cx="85.5" cy="171" r="3" fill="#8d3a34"/><circle cx="220" cy="173" r="3.6" fill="#7d2f2b"/><circle cx="114" cy="108" r="3" fill="#7d2f2b"/><circle cx="187" cy="107" r="3" fill="#7d2f2b"/>
 ${cx.map((x,i)=>`<g class="cdl"><rect x="${x-3.6}" y="${64+(i%2)*4}" width="7.2" height="${44-(i%2)*4}" rx="2.2" fill="url(#ckS)"/><line x1="${x}" y1="${64+(i%2)*4}" x2="${x}" y2="${58+(i%2)*4}" stroke="#2a2622" stroke-width="1.3" stroke-linecap="round"/>
  <g class="flame" data-x="${x}" data-y="${58+(i%2)*4}"><ellipse class="halo" cx="${x}" cy="${46+(i%2)*4}" rx="20" ry="24" fill="url(#ckH)"/><g class="core"><path d="M${x} ${33+(i%2)*4} C ${x+6.5} ${42+(i%2)*4}, ${x+6} ${55+(i%2)*4}, ${x} ${58+(i%2)*4} C ${x-6} ${55+(i%2)*4}, ${x-6.5} ${42+(i%2)*4}, ${x} ${33+(i%2)*4} Z" fill="url(#ckF)"/><ellipse cx="${x}" cy="${54.5+(i%2)*4}" rx="2" ry="3" fill="#8fb3ff" opacity=".55"/></g></g></g>`).join('')}
 </svg>`}
function micBlow(){let st=null,a=null,an=null,buf=null,floor=0.012,dead=false;
 return {async start(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('no mic');
   st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(dead){st.getTracks().forEach(t=>t.stop());return}
   a=new (window.AudioContext||window.webkitAudioContext)();const src=a.createMediaStreamSource(st);an=a.createAnalyser();an.fftSize=1024;src.connect(an);buf=new Float32Array(an.fftSize)},
  level(){if(!an)return 0;an.getFloatTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];const rms=Math.sqrt(s/buf.length);if(rms<floor*1.6)floor=floor*0.97+rms*0.03;return clamp((rms-floor*2.2)*7,0,1)},
  stop(){dead=true;try{st&&st.getTracks().forEach(t=>t.stop())}catch(e){}try{a&&a.close()}catch(e){}an=null}}}
BUILD.cake=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id),me=C.myName();
 const render=()=>{const n=C.daysTogether(id),st=C.startOf(id);$(bd,'.days .big b').textContent=n;$(bd,'.days .since small').textContent='SINCE '+dots(st);sub(`${nm} & ${me}`)};
 const sp=C.todaySpecial(id),lit0=s.lit===today()||(sp.length&&s.blown!==today());
 bd.innerHTML=`<div class="days"><div class="big"><span>在一起第</span><b></b><span>天</span></div><div class="since"><small class="mn"></small><button class="ed">EDIT</button><input class="dt" type="date" hidden></div></div>
  <div class="stage ${lit0?'':'unlit'}">${cakeSVG(nm,C.daysTogether(id))}</div>
  <div class="msg"><p class="ln"></p><small class="mn hint"></small><div class="slot"></div><div class="meter"><i></i></div></div>
  <div class="act"><div class="row bt"></div><button class="mn dts" style="padding:6px">纪念日 · ANNIVERSARIES</button></div>
  <div class="sheet ds"></div>`;
 render();
 const stage=$(bd,'.stage'),ln=$(bd,'.ln'),hint=$(bd,'.hint'),slot=$(bd,'.slot'),bt=$(bd,'.bt'),meter=$(bd,'.meter');
 const flames=$$(stage,'.flame'),str=flames.map(()=>1);let phase='idle',blow=0,hold=false,mic=null;
 // 改开始日期
 const dt=$(bd,'.dt');$(bd,'.ed').onclick=()=>{dt.hidden=!dt.hidden;if(!dt.hidden){dt.value=C.ymd(new Date(C.startOf(id)));try{dt.showPicker&&dt.showPicker()}catch(e){}}};
 dt.onchange=()=>{if(!dt.value)return;s.start=dt.value;save();render();dt.hidden=true;$(stage,'svg text:last-of-type').textContent='DAY '+C.daysTogether(id);p.ctx.sync3D();p.ctx.toast('改好了')};
 function idle(){phase='idle';stage.classList.add('unlit');const nx=C.nextSpecial(id),blown=s.blown===today();
  ln.textContent=blown?'今天的愿望已经许过了。':nx?`离${nx.name}还有 ${nx.k} 天。`:'普通的一天。';hint.textContent=blown?'WISH KEPT · 蜡烛熄了':'ANY DAY · 平常日子也可以许愿';slot.innerHTML='';bt.innerHTML='';
  bt.appendChild(btn('点上蜡烛','pri',()=>{s.lit=today();save();p.ctx.sync3D();light()}))}
 function light(){phase='lit';stage.classList.remove('unlit');flames.forEach((f,i)=>{f.classList.remove('out');str[i]=1;f.style.opacity=0;later(()=>{f.style.opacity='';tick(2400-i*300,0.05,0.03)},180+i*260)});
  const sp=C.todaySpecial(id);ln.textContent=sp.length?`今天是${sp.map(x=>x.name).join('、')}。`:'蜡烛点好了。';hint.textContent='MAKE A WISH · 只有你看得到';
  slot.innerHTML=`<input class="wish" maxlength="40" placeholder="把愿望写下来（也可以不写）">`;bt.innerHTML='';bt.appendChild(btn('许好了','pri',ready))}
 function ready(){const w=$(slot,'.wish');p.wish=w?w.value.trim():'';phase='blow';ln.textContent='现在，吹灭蜡烛。';hint.textContent='对着手机吹一口气 · 或者按住蛋糕';slot.innerHTML='';bt.innerHTML='';
  const mb=btn('用麦克风吹','pri',async()=>{mb.disabled=true;mb.textContent='听着呢…';try{mic=micBlow();await mic.start();meter.classList.add('on');hint.textContent='MIC ON · 对着话筒下方吹气'}catch(e){mic=null;mb.textContent='麦克风用不了';hint.textContent='那就按住蛋糕，吹';}});bt.appendChild(mb)}
 listen(stage,'pointerdown',e=>{if(phase!=='blow')return;hold=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}});
 const up=()=>{hold=false};listen(stage,'pointerup',up);listen(stage,'pointercancel',up);listen(stage,'lostpointercapture',up);
 p.bag.push(()=>{mic&&mic.stop()});
 function puff(f){const svg=$(stage,'svg'),x=+f.dataset.x,y=+f.dataset.y;for(let k=0;k<5;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x+(Math.random()-0.5)*4);c.setAttribute('cy',y-2-k*3);c.setAttribute('r',2.5+Math.random()*2.5);c.setAttribute('class','smoke');c.style.setProperty('--dx',(Math.random()-0.5)*34+'px');c.style.animationDelay=k*0.14+'s';c.style.transformBox='fill-box';svg.appendChild(c);setTimeout(()=>c.remove(),3000)}}
 let prev=performance.now();
 loop(now=>{const dt=Math.min(0.25,(now-prev)/1000);prev=now;if(phase!=='blow')return;const lv=mic?mic.level():0;$(meter,'i').style.transform=`scaleX(${lv.toFixed(2)})`;
  const push=(hold?1.1:0)+(lv>0.12?lv*3.2:0);blow=push>0?Math.min(1.5,blow+push*dt):Math.max(0,blow-1.2*dt);
  flames.forEach((f,i)=>{if(str[i]<=0)return;const target=1-blow*(0.75+i*0.14)+(push?(Math.random()-0.5)*0.2:0);str[i]+=(target-str[i])*(1-Math.exp(-dt*12));const v=Math.max(0.12,str[i]);
   f.style.transform=`skewX(${(-blow*22).toFixed(1)}deg) scale(${(0.55+v*0.45).toFixed(3)},${v.toFixed(3)})`;
   if(str[i]<0.14){str[i]=0;f.classList.add('out');f.style.transform='';puff(f);tick(300,0.12,0.04,'sine');buzz(8)}});
  if(str.every(v=>v<=0))done()});
 function done(){phase='done';mic&&mic.stop();mic=null;meter.classList.remove('on');stage.classList.add('unlit');
  const sp=C.todaySpecial(id),occ=sp.length?sp[0].name:'';s.wishes=(s.wishes||[]).concat([{t:Date.now(),text:p.wish||'',occ}]).slice(-30);s.blown=today();s.lit=null;save();p.ctx.sync3D();
  later(()=>{const [x,y]=centerOf(stage);burst(x,y-60,90);chime()},500);
  ln.textContent='愿望收好了。';hint.textContent='WISH KEPT';
  const pool=['愿望我替你记着，不偷看。','许了什么都好，我陪你一起等它实现。','下一次吹蜡烛，也要和你一起。','好，接下来交给我们俩。'];
  const tpl=(occ&&/生日/.test(occ)?'生日快乐。':occ?occ+'快乐。':'')+pool[hsh(today()+id)%pool.length];
  slot.innerHTML=`<div class="said fade">「${E(tpl)}」<em>— ${E(nm)}</em></div>`;bt.innerHTML='';bt.appendChild(btn('回到屋里','',()=>p.ctx.close()));
  if(occ&&C.aiOK())C.ai(id,`你们刚在小屋的蛋糕桌为「${occ}」一起吹了蜡烛，${me}许了一个愿。用一句话（25 字以内）对${me}说点什么，只输出这句话。`).then(r=>{r=String(r||'').split('\n')[0].replace(/^[「“"]|[」”"]$/g,'').trim();if(r&&P===p){const d=$(slot,'.said');if(d){d.style.opacity=0;later(()=>{d.innerHTML=`「${E(r.slice(0,40))}」<em>— ${E(nm)}</em>`;d.style.opacity=1},450)}}})}
 // 纪念日清单
 const ds=$(bd,'.ds');function drawDates(){const L=C.specialDays(id),lab={mine:'MINE',fact:'MEMORY',start:'SINCE'};
  ds.innerHTML=`<h4>纪念日<button class="x">CLOSE</button></h4><small class="mn">到了这些日子，蛋糕上的蜡烛会自己点上</small><div class="dlist">${L.map((d,i)=>`<div><span>${E(d.name)}</span><small>${d.md.replace('-',' / ')} · ${lab[d.src]||''}</small>${d.src==='mine'?`<button data-i="${i}">删除</button>`:''}</div>`).join('')}</div>
  <div class="add"><input class="nm" maxlength="10" placeholder="名字，比如 TA 的生日"><input class="dd" type="date"><button class="btn pri" style="height:38px;padding:0 14px">添加</button></div>`;
  $(ds,'.x').onclick=()=>ds.classList.remove('on');
  $$(ds,'.dlist button').forEach(b=>b.onclick=()=>{const d=L[+b.dataset.i];s.dates=(s.dates||[]).filter(x=>!(x.name===d.name&&C.parseMD(x.md)===d.md));save();drawDates();p.ctx.sync3D()});
  $(ds,'.add .btn').onclick=()=>{const n=$(ds,'.add .nm').value.trim(),v=$(ds,'.add .dd').value;const md=C.parseMD(v);if(!md){p.ctx.toast('选一个日期');return}s.dates=(s.dates||[]).concat([{name:n||'纪念日',md}]);save();drawDates();p.ctx.sync3D();
   if(C.todaySpecial(id).length&&phase==='idle'&&s.blown!==today())light()}}
 $(bd,'.dts').onclick=()=>{drawDates();ds.classList.add('on')};
 if(lit0)light();else idle();
};

/* =================================================================
   02 拍立得 · 取景（前/后摄）或相册 → 闪光、咔嚓、相纸一格一格吐出来 → 显影（甩一甩/搓一搓更快）→ 贴纸、写字 → 挂到阁楼梁下的麻绳上
   ================================================================= */
const STK=[
 ['爱心','<svg viewBox="0 0 64 64"><path d="M32 54 C 12 40, 6 28, 10 19 C 14 10, 26 9, 32 19 C 38 9, 50 10, 54 19 C 58 28, 52 40, 32 54 Z" fill="none" stroke="#1d2b22" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/></svg>'],
 ['苔绿心','<svg viewBox="0 0 64 64"><path d="M32 52 C 14 40, 9 29, 12 21 C 15 13, 26 12, 32 21 C 38 12, 49 13, 52 21 C 55 29, 50 40, 32 52 Z" fill="#2f6233"/><path d="M20 22 C 22 18, 26 17, 28 19" stroke="#ffffff70" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'],
 ['星光','<svg viewBox="0 0 64 64"><path d="M32 6 C 34 24, 40 30, 58 32 C 40 34, 34 40, 32 58 C 30 40, 24 34, 6 32 C 24 30, 30 24, 32 6 Z" fill="#f8f5ee" stroke="#1d2b22" stroke-width="2" stroke-linejoin="round"/><circle cx="52" cy="12" r="3" fill="#1d2b22"/></svg>'],
 ['叶子','<svg viewBox="0 0 64 64"><path d="M10 56 C 20 40, 30 26, 52 10" stroke="#3a5a36" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M22 40 C 12 36, 10 26, 14 22 C 22 24, 26 32, 22 40 Z M32 30 C 30 18, 36 12, 42 12 C 44 20, 38 28, 32 30 Z M30 34 C 40 30, 48 34, 50 40 C 42 44, 34 40, 30 34 Z M42 22 C 50 16, 56 18, 58 22 C 52 28, 46 26, 42 22 Z" fill="#2f6233"/></svg>'],
 ['和纸胶带','<svg viewBox="0 0 64 64"><g transform="rotate(-18 32 32)"><path d="M2 22 L62 22 L60 26 L62 30 L60 34 L62 38 L62 42 L2 42 L4 38 L2 34 L4 30 L2 26 Z" fill="#d8c9a3" opacity=".82"/><path d="M8 22 L8 42 M20 22 L20 42 M32 22 L32 42 M44 22 L44 42 M56 22 L56 42" stroke="#ffffff70" stroke-width="3"/></g></svg>'],
 ['日期','<svg viewBox="0 0 64 64"><text x="32" y="38" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="11" letter-spacing=".5" fill="#e08a32" style="filter:drop-shadow(0 0 2px #ff9a3c)">{{D}}</text></svg>'],
 ['LOVE','<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="none" stroke="#2f6233" stroke-width="2.2"/><circle cx="32" cy="32" r="20" fill="none" stroke="#2f6233" stroke-width="1" stroke-dasharray="2 2.5"/><text x="32" y="36" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-style="italic" letter-spacing="1.5" fill="#2f6233">love</text></svg>'],
 ['月亮','<svg viewBox="0 0 64 64"><path d="M40 8 A 25 25 0 1 0 56 44 A 20 20 0 1 1 40 8 Z" fill="#f1e7c9" stroke="#1d2b22" stroke-width="1.6"/><circle cx="16" cy="14" r="2" fill="#1d2b22"/><circle cx="50" cy="20" r="1.4" fill="#1d2b22"/></svg>'],
 ['小屋','<svg viewBox="0 0 64 64"><path d="M10 30 L32 12 L54 30 M16 26 L16 52 L48 52 L48 26" fill="#f8f5ee" stroke="#1d2b22" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="27" y="36" width="10" height="16" fill="#2f6233"/><rect x="40" y="16" width="5" height="9" fill="#1d2b22"/></svg>'],
 ['花','<svg viewBox="0 0 64 64"><g fill="#f8f5ee" stroke="#1d2b22" stroke-width="1.6">'+[0,72,144,216,288].map(a=>'<ellipse cx="32" cy="19" rx="7" ry="11" transform="rotate('+a+' 32 32)"/>').join('')+'</g><circle cx="32" cy="32" r="6" fill="#d8b26a" stroke="#1d2b22" stroke-width="1.4"/></svg>']];
function stkSVG(i){const s=STK[i][1],d=new Date();return s.replace('{{D}}',`'${String(d.getFullYear()).slice(2)} ${C.pad(d.getMonth()+1)} ${C.pad(d.getDate())}`)}
BUILD.cam=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id);
 sub(`麻绳上 ${(s.photos||[]).length} 张`);
 bd.innerHTML=`<div class="vf"><video playsinline muted autoplay class="mir"></video><div class="grid"></div><span class="corner">● 1:1 · ${E(nm)}</span><button class="flip" aria-label="翻转镜头"><svg viewBox="0 0 24 24"><path d="M4 9a8 8 0 0 1 14.5-3M20 15a8 8 0 0 1-14.5 3"/><path d="M18.5 2.5v3.6h-3.6M5.5 21.5v-3.6h3.6"/></svg></button>
   <div class="nocam" hidden><svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="18" height="13" rx="3"/><circle cx="12" cy="13" r="3.6"/><path d="M8.5 6.5l1.4-2.5h4.2l1.4 2.5"/></svg><span>相机暂时用不了<br>从相册挑一张也可以</span></div></div>
  <div class="body"><div class="printbox"><div class="print"><div class="ph"><img alt=""><div class="fog"></div></div><input class="cap" maxlength="14" placeholder="写一句…" disabled></div></div>
   <div class="shell"><div class="band"><i class="slot"></i><span class="brand">COTTAGE · INSTANT</span></div><i class="win"></i><i class="lens"></i><i class="fl"></i></div>
   <button class="shut" aria-label="快门"></button><button class="alb">相册</button></div>
  <div class="stage2"></div><div class="flash"></div>
  <small class="mn hint" style="top:500px"></small><div class="tray" hidden></div>
  <div class="act" hidden><div class="row bt"></div></div><div class="wall"></div><div class="view"></div>
  <input class="file" type="file" accept="image/*" hidden>`;
 const vf=$(bd,'.vf'),video=$(vf,'video'),nocam=$(vf,'.nocam'),body=$(bd,'.body'),print=$(bd,'.print'),img=$(print,'img'),ph=$(print,'.ph'),cap=$(print,'.cap'),hint=$(bd,'.hint'),tray=$(bd,'.tray'),act=$(bd,'.act'),bt=$(bd,'.bt'),file=$(bd,'.file'),stage2=$(bd,'.stage2'),wall=$(bd,'.wall'),view=$(bd,'.view');
 let stream=null,facing='user',phase='live',shot='',dev=0,stks=[];
 hint.textContent='SHOOT · 对准你想留下的';
 async function startCam(){stopCam();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){nocam.hidden=false;return}
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:960},height:{ideal:960}},audio:false});if(!P||P.id!=='cam'||phase!=='live'){stopCam();return}video.srcObject=stream;video.classList.toggle('mir',facing==='user');nocam.hidden=true;await video.play().catch(()=>{})}
  catch(e){nocam.hidden=false;stream=null}}
 function stopCam(){try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}stream=null;try{video.srcObject=null}catch(e){}}
 p.bag.push(stopCam);listen(document,'visibilitychange',()=>{if(document.hidden)stopCam();else if(phase==='live')startCam()});
 function square(src,w,h,mirror){const S=720,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),m=Math.min(w,h);if(mirror){g.translate(S,0);g.scale(-1,1)}g.drawImage(src,(w-m)/2,(h-m)/2,m,m,0,0,S,S);return c.toDataURL('image/jpeg',0.9)}
 $(body,'.shut').onclick=()=>{if(phase!=='live')return;ac();if(!stream||!video.videoWidth){file.click();return}
  $(body,'.shut').classList.add('press');setTimeout(()=>$(body,'.shut').classList.remove('press'),160);
  shot=square(video,video.videoWidth,video.videoHeight,facing==='user');noise(0.09,0.16);later(()=>tick(900,0.05,0.05),90);buzz(12);
  const f=$(bd,'.flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');printOut()};
 $(body,'.alb').onclick=()=>{if(phase==='live')file.click()};
 $(vf,'.flip').onclick=()=>{facing=facing==='user'?'environment':'user';startCam()};
 file.onchange=()=>{const fl=file.files&&file.files[0];file.value='';if(!fl)return;const u=URL.createObjectURL(fl),im=new Image();im.onload=()=>{shot=square(im,im.naturalWidth,im.naturalHeight,false);URL.revokeObjectURL(u);if(phase==='live'){noise(0.06,0.1);printOut()}};im.onerror=()=>{URL.revokeObjectURL(u);p.ctx.toast('这张图读不出来')};im.src=u};
 function setDev(d){dev=clamp(d,0,1);const e=Math.pow(dev,0.8);print.style.setProperty('--fog',(1-e*1.15).toFixed(3));print.style.setProperty('--sat',(0.15+e*0.85).toFixed(3));print.style.setProperty('--con',(0.7+e*0.3).toFixed(3));print.style.setProperty('--bri',(0.8+e*0.2).toFixed(3));print.style.setProperty('--sep',((1-e)*0.55).toFixed(3))}
 function printOut(){phase='print';stopCam();wall.classList.add('gone');img.src=shot;setDev(0);vf.style.opacity=0;vf.style.transform='scale(.96)';hint.textContent='PRINTING…';
  for(let i=0;i<9;i++)later(()=>tick(140+i*8,0.05,0.035,'square'),220*i);
  requestAnimationFrame(()=>print.classList.add('out'));
  later(()=>{flip(print,()=>{stage2.appendChild(print);print.style.top='18px';body.classList.add('away')},900);develop()},RM()?100:2300)}
 function develop(){phase='dev';hint.textContent='显影中 · 甩一甩手机，或在照片上来回搓';hint.style.top='330px';let last=performance.now(),rub=null;
  const mot=e=>{const a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;const m=Math.hypot(a.x||0,a.y||0,a.z||0);if(m>16)setDev(dev+0.035)};listen(window,'devicemotion',mot);
  listen(ph,'pointerdown',e=>{rub={x:e.clientX,y:e.clientY}});listen(ph,'pointermove',e=>{if(!rub||phase!=='dev')return;const d=Math.hypot(e.clientX-rub.x,e.clientY-rub.y);rub={x:e.clientX,y:e.clientY};setDev(dev+d/2400)});listen(window,'pointerup',()=>{rub=null});
  loop(now=>{if(phase!=='dev')return false;const dt=(now-last)/1000;last=now;setDev(dev+dt/(RM()?0.6:9));if(dev>=1){edit();return false}})}
 function edit(){phase='edit';setDev(1);hint.textContent='贴一点什么 · 拖出照片就删掉';hint.style.top='352px';cap.disabled=false;
  tray.hidden=false;tray.innerHTML=STK.map((x,i)=>`<button data-i="${i}" aria-label="${x[0]}">${stkSVG(i)}</button>`).join('');
  $$(tray,'button').forEach(b=>b.onclick=()=>addStk(+b.dataset.i));act.hidden=false;bt.innerHTML='';
  bt.appendChild(btn('重拍','',reshoot));bt.appendChild(btn('挂到墙上','pri',hang))}
 function addStk(i){const r=ph.getBoundingClientRect(),o={i,x:r.width*(0.3+Math.random()*0.4),y:r.height*(0.25+Math.random()*0.4),s:0.85,a:(Math.random()-0.5)*0.5};
  const e=document.createElement('div');e.className='stk';e.innerHTML=stkSVG(i)+'<i class="h"></i>';ph.appendChild(e);o.el=e;stks.push(o);place(o);sel(o);tick(1600,0.04,0.03);
  let drag=null;e.addEventListener('pointerdown',ev=>{ev.stopPropagation();sel(o);const isH=ev.target.classList.contains('h');drag={x:ev.clientX,y:ev.clientY,ox:o.x,oy:o.y,h:isH,a0:o.a,s0:o.s};const rr=ph.getBoundingClientRect();drag.cx=rr.left+o.x;drag.cy=rr.top+o.y;drag.d0=Math.hypot(ev.clientX-drag.cx,ev.clientY-drag.cy);drag.an0=Math.atan2(ev.clientY-drag.cy,ev.clientX-drag.cx);try{e.setPointerCapture(ev.pointerId)}catch(_){}});
  e.addEventListener('pointermove',ev=>{if(!drag)return;if(drag.h){const d=Math.hypot(ev.clientX-drag.cx,ev.clientY-drag.cy),an=Math.atan2(ev.clientY-drag.cy,ev.clientX-drag.cx);o.s=clamp(drag.s0*d/Math.max(10,drag.d0),0.4,2.4);o.a=drag.a0+an-drag.an0}else{o.x=drag.ox+ev.clientX-drag.x;o.y=drag.oy+ev.clientY-drag.y;const W=ph.clientWidth,out=o.x<-26||o.y<-26||o.x>W+26||o.y>W+26;e.style.opacity=out?0.35:1}place(o)});
  e.addEventListener('pointerup',()=>{if(!drag)return;const W=ph.clientWidth;if(!drag.h&&(o.x<-26||o.y<-26||o.x>W+26||o.y>W+26)){e.remove();stks=stks.filter(x=>x!==o)}drag=null})}
 function place(o){o.el.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.a}rad) scale(${o.s})`}
 function sel(o){stks.forEach(x=>x.el.classList.toggle('sel',x===o))}
 listen(ph,'pointerdown',e=>{if(phase==='edit'&&!e.target.closest('.stk'))sel(null)});
 function reshoot(){phase='live';stks.forEach(x=>x.el.remove());stks=[];cap.value='';cap.disabled=true;tray.hidden=true;act.hidden=true;
  flip(print,()=>{$(body,'.printbox').appendChild(print);print.style.top=''},10);print.classList.remove('out');body.classList.remove('away');vf.style.opacity='';vf.style.transform='';hint.style.top='500px';hint.textContent='SHOOT · 对准你想留下的';wall.classList.remove('gone');startCam()}
 async function compose(){const W=480,H=580,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#f4f1ea';g.fillRect(0,0,W,H);
  const im=await loadImg(shot);g.drawImage(im,24,24,432,432);
  const k=432/ph.clientWidth;for(const o of stks){const si=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(stkSVG(o.i).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" ')));g.save();g.translate(24+o.x*k,24+o.y*k);g.rotate(o.a);g.scale(o.s,o.s);g.drawImage(si,-32*k,-32*k,64*k,64*k);g.restore()}
  const t=cap.value.trim();if(t){try{await document.fonts.load('34px CotHand')}catch(e){}g.fillStyle='#2a2f2a';g.font='400 34px "CotHand","Kaiti SC","STKaiti",serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,518)}
  return c.toDataURL('image/jpeg',0.82)}
 function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
 async function hang(){if(phase!=='edit')return;phase='hang';sel(null);bt.querySelectorAll('button').forEach(b=>b.disabled=true);let data='';try{data=await compose()}catch(e){console.warn(e);p.ctx.toast('合成失败');phase='edit';bt.querySelectorAll('button').forEach(b=>b.disabled=false);return}
  const src=await C.mediaPut(data);s.photos=(s.photos||[]).concat([{id:uid(),src,cap:cap.value.trim(),t:Date.now()}]);if(s.photos.length>30)s.photos=s.photos.slice(-30);save();
  print.style.transition='transform .8s cubic-bezier(.5,0,.6,1),opacity .6s .2s';print.style.transform='translateY(-520px) scale(.4) rotate(-10deg)';print.style.opacity=0;tray.hidden=true;act.hidden=true;hint.textContent='';
  later(()=>{const ctx=p.ctx;ctx.close(true);ctx.api.focusSpot('photos');ctx.sync3D(true);ctx.toast('挂好了')},RM()?60:760)}
 // 墙上的照片（最近 7 张）
 async function drawWall(){const L=(s.photos||[]).slice(-7);if(!L.length){wall.innerHTML='<small class="mn">还没有照片 · NO PHOTOS YET</small>';return}const urls=await Promise.all(L.map(x=>C.mediaSrc(x.src)));if(P!==p)return;
  wall.innerHTML='<small class="mn">ON THE STRING</small>'+urls.map((u,i)=>`<img data-i="${i}" src="${E(u)}" alt="">`).join('');
  $$(wall,'img').forEach(im=>im.onclick=()=>{const x=L[+im.dataset.i];view.innerHTML=`<img src="${E(im.src)}" alt=""><small class="mn">${dots(x.t)}${x.cap?' · '+E(x.cap):''}</small><div class="row"><button class="btn rm">取下</button><button class="btn pri cl">好</button></div>`;view.classList.add('on');
   $(view,'.cl').onclick=()=>view.classList.remove('on');$(view,'.rm').onclick=()=>{s.photos=(s.photos||[]).filter(y=>y.id!==x.id);save();view.classList.remove('on');drawWall();p.ctx.sync3D();sub(`麻绳上 ${s.photos.length} 张`)}})}
 drawWall();startCam();
};

/* =================================================================
   03 小卡 · 撕开卡套（沿虚线拖，或点小标签）→ 卡滑出来 → 倾斜看镭射、点一下 3D 翻面 → 背面是 TA 写的一句 → 收进卡册
   一次用聊天 API 生成 5 句（缓存），没填 API 就从记忆里挑句子改成 TA 的口吻
   ================================================================= */
const GENERIC=['今天也想你，比昨天多一点。','小屋的灯我一直留着，等你回来。','你笑的时候，我会多看一会儿。','没什么特别的事，就是想写给你。','下一次见面，先抱一下再说。','有你在的日子，连下雨都好听。'];
async function cardBatch(id){const me=C.myName();let lines=[];
 if(C.aiOK()){const r=await C.ai(id,`请以你的口吻写 5 句写在小卡背面的话，给${me}。每句 14–40 字，每句都要具体落在上面某一件你们之间真实发生过的事（只能用上面写到的细节，不要编造），像手写的悄悄话。只输出 5 行，每行一句，不要编号，不要引号。`,{temperature:1});
  lines=String(r||'').split('\n').map(l=>l.replace(/^\s*(\d+\s*[.、)）:：]|[-*•·])\s*/,'').replace(/^[「“"]|[」”"]$/g,'').trim()).filter(l=>l.length>=4&&l.length<=80)}
 const src=lines.length?'ai':'mem';
 if(lines.length<5){const sn=snippets(id,30).sort(()=>Math.random()-0.5),T=[x=>`还记得吗，${x}。`,x=>`${x}——这件事我一直记着。`,x=>`${x}。想起来还是会笑。`,x=>`${x}。下一次，也一起。`,x=>`那天${x.replace(/^那天/,'')}，我记得很清楚。`];
  sn.forEach((x,i)=>{if(lines.length<5)lines.push(T[(i+lines.length)%T.length](x.text))});
  GENERIC.forEach(g=>{if(lines.length<5&&!lines.includes(g))lines.push(g)})}
 return lines.slice(0,5).map(t=>({id:uid(),text:t.slice(0,80),src}))}
BUILD.card=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id);s.cards=s.cards||{batch:[],i:0,got:[],n:0};const K=s.cards;let av='';
 bd.innerHTML=`<div class="zone"></div><div class="gen fade gone"></div><small class="mn hint" style="position:absolute;left:0;right:0;top:412px;text-align:center"></small>
  <div class="binder" role="button" aria-label="卡册"></div><div class="act"><div class="row bt"></div><small class="note cn"></small></div><div class="sheet bk"></div>`;
 const zone=$(bd,'.zone'),gen=$(bd,'.gen'),hint=$(bd,'.hint'),bt=$(bd,'.bt'),cn=$(bd,'.cn'),binder=$(bd,'.binder'),bk=$(bd,'.bk');
 const upd=()=>sub(`卡册 ${K.got.length} 张${K.batch.length-K.i>0?` · 这一包还剩 ${K.batch.length-K.i}`:''}`);
 const thumb=g=>av?`style="background-image:url('${E(av)}')"`:'';
 function drawBinder(nw){binder.innerHTML=K.got.slice(-10).map((g,i,a)=>`<i class="${nw&&i===a.length-1?'new':''}" ${thumb(g)}></i>`).join('')+(K.got.length?`<small class="mn" style="align-self:center;margin-left:6px">${K.got.length}</small>`:'');
  binder.onclick=()=>{bk.innerHTML=`<h4>卡册<button class="x">CLOSE</button></h4><small class="mn">${K.got.length} 张 · 背面都是${E(nm)}写的</small><div style="display:grid;gap:12px;margin-top:14px">${K.got.slice().reverse().map(g=>`<div style="padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--ink) 5%,transparent)"><small class="mn">No.${String(g.no).padStart(3,'0')} · ${dots(g.t)}</small><div style="margin-top:8px;font:400 15px/1.6 var(--hand)">${E(g.text)}</div></div>`).join('')||'<div class="empty" style="padding:30px 0;text-align:center;color:var(--t2);font-size:12px">还没有收好的卡</div>'}</div>`;bk.classList.add('on');$(bk,'.x').onclick=()=>bk.classList.remove('on')}}
 function noMore(){zone.innerHTML='';bt.innerHTML='';hint.textContent='';gen.classList.remove('gone');
  gen.innerHTML=`<p style="margin:0;font:400 16px/1.7 var(--hand)">这一包拆完了。<br>要不要再拆一包？</p>`;
  bt.appendChild(btn('拆一包新的 · 5 张','pri',newPack));cn.innerHTML=C.aiOK()?`会调用 <b>一次</b> 聊天 API，${E(nm)}一口气写好 5 句`:`没有填聊天 API，会从你们的回忆里挑句子`}
 async function newPack(){bt.innerHTML='';cn.textContent='';gen.classList.remove('gone');gen.innerHTML=`<i class="pen"></i><p style="margin:0;font:400 15px/1.6 var(--hand)">${E(nm)} 正在写…</p>`;
  const t0=performance.now(),L=await cardBatch(id);await new Promise(r=>setTimeout(r,Math.max(0,(RM()?0:900)-(performance.now()-t0))));if(P!==p)return;
  K.batch=L;K.i=0;save();gen.classList.add('gone');deal()}
 function deal(){upd();cn.textContent='';bt.innerHTML='';const c=K.batch[K.i];if(!c){noMore();return}const no=(K.n||0)+1;
  zone.innerHTML=`<div class="pc in"><div class="tilt"><div class="inner">
    <div class="face front">${av?`<div class="ph" style="background-image:url('${E(av)}')"></div>`:`<div class="mono">${E((nm||'·')[0])}</div>`}<div class="shade"></div><div class="holo"></div><div class="shine"></div><span class="no">No.${String(no).padStart(3,'0')}</span><span class="no2">COTTAGE · PHOTO CARD</span><span class="nm">${E(nm)}</span></div>
    <div class="face back"><span class="k">FROM ${E(nm)} · ${dots(Date.now())}</span><i class="stamp">LOVE<br>${String(no).padStart(3,'0')}</i><p>${E(c.text)}</p><div class="sg">— ${E(nm)}</div></div></div></div></div>
   <div class="sleeve"><div class="gl"></div><div class="lab"><b>${E(nm)}</b><small>CARD No.${String(no).padStart(3,'0')} · SEALED</small></div>
    <div class="strip"><div class="torn"><div class="gl" style="position:absolute;inset:0"></div></div><i class="perf"></i><i class="cut"></i><span class="tab">← 撕开</span></div></div>`;
  const pc=$(zone,'.pc'),tilt=$(zone,'.tilt'),inner=$(zone,'.inner'),sleeve=$(zone,'.sleeve'),strip=$(zone,'.strip');let torn=false,flipped=false;
  hint.textContent='沿虚线拖过去，撕开卡套';
  // 撕：拖动进度 → 虚线变成裂口；松手不够一半就回弹；轻点小标签自动撕
  let tr=null,tp=0;const setTp=v=>{tp=v;strip.style.setProperty('--tp',(v*100).toFixed(1)+'%');$(strip,'.torn').style.transform=`rotate(${(-v*4).toFixed(2)}deg)`};
  strip.addEventListener('pointerdown',e=>{if(torn)return;ac();tr={x:e.clientX,v:tp,moved:false};try{strip.setPointerCapture(e.pointerId)}catch(_){}});
  strip.addEventListener('pointermove',e=>{if(!tr)return;const d=Math.abs(e.clientX-tr.x);if(d>4)tr.moved=true;const v=clamp(tr.v+d/(strip.clientWidth*0.75),0,1);if(Math.floor(v*12)>Math.floor(tp*12)){tick(3200+Math.random()*600,0.02,0.02,'square');buzz(3)}setTp(v);if(v>=1)tear()});
  const end=()=>{if(!tr)return;const m=tr.moved;tr=null;if(torn)return;if(!m||tp>0.55){autoTear()}else{setTp(0)}};strip.addEventListener('pointerup',end);strip.addEventListener('pointercancel',()=>{tr=null;if(!torn)setTp(0)});
  function autoTear(){const t0=performance.now(),v0=tp;loop(now=>{const k=Math.min(1,(now-t0)/(RM()?1:480));setTp(v0+(1-v0)*k);if(k>=1){tear();return false}})}
  function tear(){if(torn)return;torn=true;noise(0.18,0.07);buzz(14);strip.classList.add('off');later(()=>{sleeve.classList.add('drop');pc.classList.remove('in')},260);later(()=>{hint.textContent='倾斜看看镭射 · 轻点翻面'},700)}
  // 倾斜 + 翻面
  let dr=null;pc.addEventListener('pointerdown',e=>{if(!torn)return;dr={x:e.clientX,y:e.clientY,moved:false,r:pc.getBoundingClientRect()};pc.classList.add('track');try{pc.setPointerCapture(e.pointerId)}catch(_){}tiltTo(e)});
  pc.addEventListener('pointermove',e=>{if(!dr)return;if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)>6)dr.moved=true;tiltTo(e)});
  const pend=()=>{if(!dr)return;const m=dr.moved;dr=null;pc.classList.remove('track');tilt.style.transform='';if(!m)turn()};pc.addEventListener('pointerup',pend);pc.addEventListener('pointercancel',()=>{dr=null;pc.classList.remove('track');tilt.style.transform=''});
  function tiltTo(e){const r=dr.r,x=clamp(((e.clientX-r.left)/r.width-0.5)*2,-1,1),y=clamp(((e.clientY-r.top)/r.height-0.5)*2,-1,1);if(!RM())tilt.style.transform=`rotateY(${x*14}deg) rotateX(${-y*11}deg)`;pc.style.setProperty('--hx',50+x*45+'%');pc.style.setProperty('--hy',50+y*45+'%');pc.style.setProperty('--ha',(x*90+y*40).toFixed(0)+'deg')}
  function turn(){flipped=!flipped;inner.style.transform=flipped?'rotateY(180deg)':'';tick(1200,0.04,0.025);if(flipped&&!bt.children.length){bt.appendChild(btn(K.i+1<K.batch.length?'收进卡册，再拆一张':'收进卡册','pri',keep));hint.textContent='再点一下翻回正面'}}
  function keep(){bt.innerHTML='';pc.classList.add('fly');K.got.push({id:c.id,text:c.text,t:Date.now(),no});K.n=no;K.i++;save();chime();later(()=>{drawBinder(true);deal()},RM()?60:700)}}
 avatarOf(id).then(u=>{av=u;if(P!==p)return;drawBinder();if(K.i<K.batch.length)deal();else if(!K.batch.length)newPack();else noMore()});
};

/* =================================================================
   04 扭蛋机 · 转旋钮（拖着转一圈或轻点）→ 扭蛋从出口滚出来 → 点开 → 刮开恋爱券 → 收进券包；券包里「使用」= 在聊天里递给 TA 一张券
   每个角色每天 3 次
   ================================================================= */
const COUPONS=[['抱抱券','凭此券可以要一个很久很久的拥抱','N',3],['撒娇券','无理由撒娇一次，对方必须接住','N',3],['约会券','下一次约会去哪里，由你决定','R',2],['免生气券','吵架时出示，立刻停战，先和好再说','R',2],['晚安电话券','今晚要听着对方的声音睡着','R',2],['听你的券','今天有一件小事，全听你的','N',2],['陪看电影券','一起看一部你挑的电影，不许快进','N',2],['早餐券','兑换一份对方做（或买）的早餐','N',2],['牵手散步券','饭后牵手散步二十分钟','N',2],['夸夸券','兑换对方认真夸你三句','N',2],['秘密券','对方要告诉你一个还没说过的小秘密','SR',1],['许愿券','一个小小的愿望，对方要帮你实现','SR',1]];
function pickCoupon(){const tot=COUPONS.reduce((a,c)=>a+c[3],0);let r=Math.random()*tot;for(const c of COUPONS){r-=c[3];if(r<=0)return c}return COUPONS[0]}
const CAPC=[['#2f6233','#f4f1ea'],['#1d2b22','#f4f1ea'],['#d8c9a3','#f4f1ea'],['#9c9f99','#f4f1ea'],['#e9e4d8','#c9c3b5'],['#6f8a64','#f4f1ea']];
function gachaSVG(){const caps=[],R=n=>{let x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
 [[184,7],[164,8],[144,8],[124,7],[106,5]].forEach(([y,n],row)=>{const half=Math.sqrt(Math.max(0,92*92-Math.pow(y-104,2)))-14;for(let i=0;i<n;i++){const t=n===1?0.5:i/(n-1);caps.push([130-half+t*2*half+(R(row*9+i)-0.5)*6,y+(R(row*7+i+3)-0.5)*6])}});
 return `<svg viewBox="0 0 260 372" aria-label="扭蛋机"><defs>
  <radialGradient id="gaG" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".55" stop-color="#e9efe9" stop-opacity=".16"/><stop offset="1" stop-color="#c9d2cb" stop-opacity=".34"/></radialGradient>
  <linearGradient id="gaB" x1="0" x2="1"><stop offset="0" stop-color="#dcd7cb"/><stop offset=".3" stop-color="#f5f2eb"/><stop offset=".7" stop-color="#ece8df"/><stop offset="1" stop-color="#d2ccbe"/></linearGradient>
  <radialGradient id="gaK" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#3b4a40"/><stop offset="1" stop-color="#121a15"/></radialGradient><radialGradient id="gaKn" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fbf9f4"/><stop offset="1" stop-color="#d3cdbf"/></radialGradient>
  <clipPath id="gaC"><circle cx="130" cy="104" r="92"/></clipPath></defs>
  <ellipse cx="130" cy="362" rx="104" ry="9" fill="#1d2b22" opacity=".14"/>
  <g class="dome"><circle class="gl" cx="130" cy="104" r="94" fill="#f1f3ef" opacity=".35"/>
   <g clip-path="url(#gaC)">${caps.map(([x,y],i)=>{const c=CAPC[i%CAPC.length];return `<g transform="rotate(${((i*37)%80)-40} ${x.toFixed(1)} ${y.toFixed(1)})"><circle cx="${x}" cy="${y}" r="15.5" fill="#e2ddd1"/><path d="M${x-15.5} ${y} a15.5 15.5 0 0 1 31 0 Z" fill="${c[0]}"/><path d="M${x-15.5} ${y} a15.5 15.5 0 0 0 31 0" fill="none" stroke="#00000014" stroke-width="1"/><rect x="${x-15.5}" y="${y-0.8}" width="31" height="1.6" fill="#0000001f"/><ellipse cx="${x-6}" cy="${y-8}" rx="4.5" ry="2.4" fill="#fff" opacity=".5"/></g>`}).join('')}</g>
   <circle cx="130" cy="104" r="94" fill="url(#gaG)"/><path d="M66 60 A 80 80 0 0 1 120 22" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/><path d="M58 82 A 80 80 0 0 1 62 72" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/></g>
  <rect x="58" y="188" width="144" height="16" rx="8" fill="#1d2b22"/>
  <path d="M46 214 Q46 200 60 200 L200 200 Q214 200 214 214 L222 340 Q223 352 210 352 L50 352 Q37 352 38 340 Z" fill="url(#gaB)"/>
  <rect x="70" y="216" width="120" height="38" rx="9" fill="#f8f6f0"/><text x="130" y="233" text-anchor="middle" font-family="Songti SC,Noto Serif SC,serif" font-size="12" letter-spacing="3" fill="#1d2b22">恋爱扭蛋</text><text x="130" y="246" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="5.5" letter-spacing="2" fill="#7d817c">LOVE GACHA · 3 / DAY</text>
  <circle cx="96" cy="301" r="28" fill="#1d2b2218"/><g class="knob"><circle cx="96" cy="298" r="27" fill="#1d2b22"/><circle cx="96" cy="298" r="23" fill="url(#gaKn)"/><rect x="88" y="274" width="16" height="48" rx="8" fill="url(#gaK)"/><rect x="91" y="278" width="4" height="40" rx="2" fill="#ffffff22"/><circle cx="96" cy="298" r="5" fill="#2f6233"/></g>
  <rect x="148" y="280" width="48" height="44" rx="10" fill="#141a16"/><path d="M150 286 Q172 278 194 286 L194 300 Q172 294 150 300 Z" fill="#2c332e"/><rect x="152" y="318" width="40" height="3" rx="1.5" fill="#ffffff18"/>
 </svg>`}
BUILD.gacha=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id);s.coupons=s.coupons||[];s.gacha=s.gacha||{};
 const left=()=>Math.max(0,3-(s.gacha.day===today()?s.gacha.n||0:0));
 bd.innerHTML=`<div class="mach">${gachaSVG()}</div><div class="cap"><div class="h1"></div><div class="h2"></div></div>
  <div class="cpn"><div class="tk"><div class="l"><small>LOVE COUPON · 恋爱券</small><b></b><span></span></div><div class="r"><em></em><small></small></div></div><canvas class="scr"></canvas></div>
  <div class="left"><small class="mn lc"></small></div>
  <div class="act"><div class="row bt"></div><button class="mn wbtn" style="padding:6px"></button></div><div class="sheet wl-s"></div>`;
 const mach=$(bd,'.mach'),knob=$(mach,'.knob'),dome=$(mach,'.dome'),cap=$(bd,'.cap'),cpn=$(bd,'.cpn'),scr=$(bd,'.scr'),bt=$(bd,'.bt'),lc=$(bd,'.lc'),wb=$(bd,'.wbtn'),ws=$(bd,'.wl-s');
 let phase='idle',rot=0,cur=null;
 const upd=()=>{const l=left(),w=s.coupons.filter(c=>!c.used).length;lc.textContent=l?`今天还能扭 ${l} 次 · 拖着旋钮转一圈，或轻点`:'今天的 3 次用完了 · 明天再来';wb.textContent=`券包 · ${w} 张可用`;sub(`券包 ${s.coupons.length} 张`);knob.style.opacity=l?1:0.45};
 upd();
 // 旋钮：拖着转（按角度累计），转够一圈出扭蛋；轻点自动转一圈
 const kc=()=>{const r=knob.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};let kd=null;
 const setRot=v=>{rot=v;knob.style.transform=`rotate(${v}deg)`};
 knob.addEventListener('pointerdown',e=>{if(phase!=='idle'||!left())return;ac();const [cx,cy]=kc();kd={a:Math.atan2(e.clientY-cy,e.clientX-cx),acc:0,moved:false,cx,cy};knob.style.transition='none';try{knob.setPointerCapture(e.pointerId)}catch(_){}});
 knob.addEventListener('pointermove',e=>{if(!kd)return;const a=Math.atan2(e.clientY-kd.cy,e.clientX-kd.cx);let d=a-kd.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;kd.a=a;if(d<0)d*=0.3;const before=kd.acc;kd.acc+=d*180/Math.PI;if(Math.abs(kd.acc)>6)kd.moved=true;
  if(Math.floor(kd.acc/45)>Math.floor(before/45)){tick(700,0.04,0.05,'square');buzz(4)}setRot(kd.acc);if(kd.acc>=330){kd=null;finishTurn()}});
 const kend=()=>{if(!kd)return;const m=kd.moved;kd=null;if(!m)autoTurn();else{knob.style.transition='transform .5s cubic-bezier(.3,1.4,.5,1)';setRot(0)}};knob.addEventListener('pointerup',kend);knob.addEventListener('pointercancel',kend);
 function autoTurn(){const t0=performance.now(),r0=rot;let lastQ=Math.floor(r0/45);loop(now=>{const k=Math.min(1,(now-t0)/(RM()?1:1050)),e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const v=r0+(360-r0)*e;const q=Math.floor(v/45);if(q>lastQ){lastQ=q;tick(700,0.04,0.05,'square');buzz(4)}setRot(v);if(k>=1){finishTurn();return false}})}
 function finishTurn(){phase='drop';knob.style.transition='none';setRot(360);requestAnimationFrame(()=>{setRot(0)});
  s.gacha={day:today(),n:(s.gacha.day===today()?s.gacha.n||0:0)+1};save();upd();
  dome.classList.remove('shake');void dome.getBoundingClientRect();dome.classList.add('shake');noise(0.35,0.05);
  cur=pickCoupon();const col=CAPC[Math.floor(Math.random()*CAPC.length)];$(cap,'.h1').style.background=`linear-gradient(160deg,${col[0]},color-mix(in srgb,${col[0]} 70%,#000))`;$(cap,'.h2').style.background=`linear-gradient(160deg,${col[1]},color-mix(in srgb,${col[1]} 85%,#000))`;
  later(()=>{cap.classList.remove('open');cap.classList.remove('drop');void cap.offsetWidth;cap.classList.add('drop');[0,430,720,900].forEach(t=>later(()=>tick(260,0.06,0.06,'sine'),t+300))},700);
  later(()=>{phase='cap';lc.textContent='点开扭蛋'},RM()?200:2000)}
 cap.onclick=()=>{if(phase!=='cap')return;phase='open';cap.classList.add('open');tick(1900,0.08,0.04,'sine');buzz(10);mach.style.transition='opacity .5s,filter .5s';mach.style.opacity=0.18;mach.style.filter='blur(3px)';
  const no=String((s.coupons.length||0)+1).padStart(3,'0');$(cpn,'b').textContent=cur[0];$(cpn,'.l span').textContent=cur[1];$(cpn,'.r em').textContent=cur[2];$(cpn,'.r small').textContent='No.'+no;
  later(()=>{cpn.classList.add('on');setupScratch();lc.textContent='刮开看看'},450)};
 function setupScratch(){const dpr=Math.min(2,devicePixelRatio||1),w=scr.clientWidth||212,h=scr.clientHeight||112;scr.width=w*dpr;scr.height=h*dpr;scr.classList.remove('done');const g=scr.getContext('2d',{willReadFrequently:true});g.setTransform(dpr,0,0,dpr,0,0);
  const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#c9cac5');gr.addColorStop(0.5,'#e4e4df');gr.addColorStop(1,'#bdbeb8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<0.5?255:0},${Math.random()<0.5?255:0},${Math.random()<0.5?255:0},.05)`;g.fillRect(Math.random()*w,Math.random()*h,1.5,1.5)}
  g.fillStyle='#8b8d88';g.font='400 8px ui-monospace,Menlo,monospace';g.textAlign='center';g.fillText('S C R A T C H',w/2,h/2-6);g.font='400 13px "Songti SC","Noto Serif SC",serif';g.fillText('刮 开 看 看',w/2,h/2+13);
  g.globalCompositeOperation='destination-out';g.lineCap=g.lineJoin='round';g.lineWidth=26;let last=null,n=0,done=false;
  const pt=e=>{const r=scr.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  scr.onpointerdown=e=>{if(done)return;last=pt(e);try{scr.setPointerCapture(e.pointerId)}catch(_){}g.beginPath();g.arc(last[0],last[1],13,0,7);g.fill()};
  scr.onpointermove=e=>{if(!last||done)return;const q=pt(e);g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(q[0],q[1]);g.stroke();last=q;if(++n%3===0)noise(0.03,0.02);if(n%8===0&&cleared()>0.5)reveal()};
  scr.onpointerup=scr.onpointercancel=()=>{last=null;if(!done&&cleared()>0.5)reveal()};
  function cleared(){const d=g.getImageData(0,0,scr.width,scr.height).data;let z=0,t=0;for(let i=3;i<d.length;i+=4*16){t++;if(d[i]<40)z++}return z/t}
  function reveal(){if(done)return;done=true;scr.classList.add('done');chime();buzz(18);const [x,y]=centerOf(cpn);burst(x,y,80);lc.textContent=`抽到「${cur[0]}」 · ${cur[2]}`;bt.innerHTML='';bt.appendChild(btn('收进券包','pri',keepIt))}
  p.reveal=reveal}
 function keepIt(){s.coupons.push({id:uid(),name:cur[0],desc:cur[1],rar:cur[2],no:String(s.coupons.length+1).padStart(3,'0'),t:Date.now(),used:0});save();bt.innerHTML='';
  cpn.style.transition='transform .7s cubic-bezier(.5,0,.6,1),opacity .5s .2s';cpn.style.transform='translateY(360px) scale(.3)';cpn.style.opacity=0;
  later(()=>{cpn.classList.remove('on');cpn.style.transition='none';cpn.style.transform='';cpn.style.opacity='';cap.classList.remove('drop','open');mach.style.opacity='';mach.style.filter='';phase='idle';upd();requestAnimationFrame(()=>{cpn.style.transition=''})},RM()?60:760)}
 function wallet(){const L=s.coupons.slice().reverse();
  ws.innerHTML=`<h4>券包<button class="x">CLOSE</button></h4><small class="mn">使用 = 在聊天里把这张券递给${E(nm)}</small><div class="wl">${L.map(c=>`<div class="it ${c.used?'used':''}" data-id="${c.id}"><div><b>${E(c.name)}</b><span>${E(c.desc)}</span></div>${c.used?`<span class="u">USED<br>${dots(c.used)}</span>`:`<button>使用</button>`}</div>`).join('')||'<div class="empty">券包还是空的，去扭一个吧</div>'}</div>`;
  ws.classList.add('on');$(ws,'.x').onclick=()=>ws.classList.remove('on');
  $$(ws,'.it button').forEach(b=>{let armed=0;b.onclick=()=>{const c=s.coupons.find(x=>x.id===b.closest('.it').dataset.id);if(!c)return;if(!armed){armed=setTimeout(()=>{armed=0;b.textContent='使用'},2600);b.textContent='递给 TA？';return}clearTimeout(armed);
   c.used=Date.now();save();C.addChat(id,'user',{type:'cotcoupon',text:'',coupon:{name:c.name,desc:c.desc,no:c.no}});chime();
   const row=b.closest('.it');b.outerHTML=`<button class="go">去聊天 →</button>`;$(row,'.go').onclick=()=>C.openChat(id);p.ctx.toast(`已经把「${c.name}」递给${nm}`);upd()}})}
 wb.onclick=wallet;
};

/* =================================================================
   05 回忆胶卷 · 从暗盒里把胶片拉出来（拖动，有惯性；每过一格咔哒一下）
   格子 = 记忆层 / 章节 / 事实 / 线下见面 / 聊天里的照片 / 拍立得，按日期；最后一格空着：下一格留给我们
   ================================================================= */
BUILD.film=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id);
 const items=[];C.memOf(id).forEach(m=>items.push({t:m.t||0,kind:m.kind,text:m.kind==='回忆'?voice(id,m.text):m.text}));
 (s.photos||[]).forEach(x=>items.push({t:x.t,kind:'拍立得',text:x.cap||'',img:x.src}));C.chatPhotos(id).forEach(x=>items.push({t:x.t,kind:'照片',text:x.desc||'',img:x.src}));
 items.sort((a,b)=>(a.t||0)-(b.t||0));const L=items.filter(x=>!x.t).slice(0,4).concat(items.filter(x=>x.t).slice(-36));
 const KIND={记忆:'MEMORY',章节:'CHAPTER',见面:'MET',回忆:'LONG AGO',拍立得:'POLAROID',照片:'PHOTO'};
 const dsOf=t=>{if(!t)return '';const d=new Date(t);return `'${String(d.getFullYear()).slice(2)} ${C.pad(d.getMonth()+1)} ${C.pad(d.getDate())}`};
 sub(`${L.length} 格 · ${nm}`);
 // 显示顺序：最左是空白格（最后拉出来），最右是领片头（最先出来）
 const fr=L.map((x,i)=>({...x,no:i+1})).reverse();
 bd.innerHTML=`<div class="rig"><div class="can"><svg viewBox="0 0 84 158" preserveAspectRatio="none"><defs><linearGradient id="fmM" x1="0" x2="1"><stop offset="0" stop-color="#1b1e1c"/><stop offset=".35" stop-color="#4a4f4b"/><stop offset=".6" stop-color="#2d312e"/><stop offset="1" stop-color="#141614"/></linearGradient></defs>
    <g class="spool"><rect x="31" y="0" width="22" height="9" rx="2" fill="#2d312e"/><rect x="40" y="0" width="4" height="9" fill="#7d817c"/></g>
    <rect x="14" y="7" width="56" height="12" rx="4" fill="#1d2b22"/><rect x="8" y="16" width="68" height="128" rx="8" fill="url(#fmM)"/><rect x="14" y="140" width="56" height="12" rx="4" fill="#1d2b22"/>
    <rect x="8" y="46" width="68" height="64" fill="#f4f1ea"/><rect x="8" y="46" width="68" height="10" fill="#2f6233"/>
    <text x="42" y="53.5" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="5" letter-spacing="1.5" fill="#f4f1ea">MEMORY 400</text>
    <text x="42" y="80" text-anchor="middle" font-family="Didot,Georgia,serif" font-size="20" fill="#1d2b22">${L.length}</text>
    <text x="42" y="96" text-anchor="middle" font-family="Songti SC,Noto Serif SC,serif" font-size="8" letter-spacing="1.5" fill="#1d2b22">${E(String(nm).slice(0,5))}</text>
    <text x="42" y="105" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="4" letter-spacing="1" fill="#7d817c">EXP. ∞</text>
    <rect x="72" y="34" width="6" height="94" rx="2" fill="#0b0c0b"/></svg></div>
   <div class="win"><div class="strip">
    <div class="fr blank"><div class="pic"><p>下一格<br>留给我们</p></div><span class="no">${L.length+1}</span></div>
    ${fr.map((x,i)=>`<div class="fr" data-i="${i}"><div class="pic">${x.img?`<img alt="" data-src="${E(x.img)}">`:`<p>${E(x.text)}</p><span class="kd">${KIND[x.kind]||'FACT'}</span>`}<span class="ds">${dsOf(x.t)}</span></div><span class="no">${x.no}${x.no%2?'A':''}</span></div>`).join('')}
    <div class="lead"><i></i></div></div></div>
   <div class="pull"><span>拉出来</span><i></i></div></div>
  <div class="read"><div class="d"><b></b><small class="mn"></small></div><p></p></div>`;
 const rig=$(bd,'.rig'),win=$(bd,'.win'),strip=$(bd,'.strip'),spool=$(bd,'.spool'),pull=$(bd,'.pull'),read=$(bd,'.read'),frames=$$(strip,'.fr');
 $$(strip,'img[data-src]').forEach(im=>C.mediaSrc(im.dataset.src).then(u=>{if(u)im.src=u;else im.closest('.pic').innerHTML='<p>（照片找不到了）</p>'}));
 let Lp=96,vel=0,dragging=null,lastCell=-1,curI=-2;const SW=()=>strip.scrollWidth,WW=()=>win.clientWidth;
 const maxL=()=>SW()+30;
 function apply(){Lp=clamp(Lp,60,maxL());strip.style.transform=`translateX(${(Lp-SW()).toFixed(1)}px)`;spool.style.transform=`rotate(${(Lp*1.1).toFixed(1)}deg)`;
  const cell=Math.floor(Lp/150);if(cell!==lastCell){if(lastCell>=0){tick(2600,0.015,0.03,'square');buzz(3)}lastCell=cell}
  if(Lp>200)pull.style.opacity=0;
  // 离窗口中线最近的那一格 → 下方读出来
  const mid=WW()/2,off=Lp-SW();let best=-1,bd2=1e9;frames.forEach((f,i)=>{const c=off+f.offsetLeft+75,d=Math.abs(c-mid);if(c>-40&&c<WW()+40&&d<bd2){bd2=d;best=i}});
  frames.forEach((f,i)=>{const on=i===best;f.classList.toggle('cur',on);f.classList.toggle('dim',!on)});
  if(best!==curI){curI=best;showRead(frames[best])}}
 function showRead(f){if(!f){read.classList.add('sw');return}read.classList.add('sw');later(()=>{
  if(f.classList.contains('blank')){$(read,'.d b').textContent='明天';$(read,'.d small').textContent='NEXT FRAME';$(read,'p').innerHTML=`下一格留给我们。<br><span style="color:var(--t2);font-size:13px">和${E(nm)}多聊一点、多拍一张，胶卷就会长一点。</span>`}
  else{const x=fr[+f.dataset.i];$(read,'.d b').textContent=x.t?dots(x.t):'很久以前';$(read,'.d small').textContent=(KIND[x.kind]||'FACT')+' · '+x.kind;
   const im=f.querySelector('img');$(read,'p').innerHTML=(x.text?E(x.text):'')+(im&&im.src?`<img src="${E(im.src)}" alt="">`:'')}
  read.classList.remove('sw')},170)}
 rig.addEventListener('pointerdown',e=>{ac();dragging={x:e.clientX,l:Lp,t:performance.now(),lx:e.clientX};vel=0;try{rig.setPointerCapture(e.pointerId)}catch(_){}});
 rig.addEventListener('pointermove',e=>{if(!dragging)return;const now=performance.now(),dx=e.clientX-dragging.lx;vel=dx/Math.max(1,now-dragging.t)*16;dragging.lx=e.clientX;dragging.t=now;Lp=dragging.l+(e.clientX-dragging.x);apply()});
 const up=()=>{if(!dragging)return;dragging=null;if(RM())vel=0};rig.addEventListener('pointerup',up);rig.addEventListener('pointercancel',up);
 loop(()=>{if(dragging||Math.abs(vel)<0.05)return;Lp+=vel;vel*=0.94;apply()});
 apply();
 // 第一次进来：自己往外吐一点，提示能拉
 if(!RM())later(()=>{const t0=performance.now();loop(now=>{const k=Math.min(1,(now-t0)/900);if(dragging)return false;Lp=96+k*k*(3-2*k)*150;apply();if(k>=1)return false})},500);
};

/* =================================================================
   06 便签墙 · 写一张便签贴上去（纸色、和纸胶带、微微歪着）；TA 的回音：搭在下一次聊天请求里（不额外花 API），
   也可以「现在就要回音」单独请求一次；没填 API 时由模板回，下次来看就有
   ================================================================= */
const NCOL=['#f4f1ea','#ece6d5','#e3e8df','#e9e4ea','#e7e2d6'];
function noteReplyTpl(t){t=String(t||'');const P=[[/想你|想念|好想/,'我也想你，想到便签上写不下。'],[/晚安|睡|困/,'晚安。梦里见，不许赖床。'],[/早安|早上|早/,'早。记得吃早餐，我看着呢。'],[/爱/,'收到了，折好放进口袋里，一直带着。'],[/累|辛苦|难过|哭|烦/,'辛苦啦。过来，先抱一下。'],[/谢谢/,'跟我还客气什么。'],[/吃|饭|饿/,'等我，下次一起去吃。']];
 for(const [r,a] of P)if(r.test(t))return a;const D=['看到了，偷偷笑了很久。','好，听你的。','这张我要收起来。','下次见面，当面回答你。','嗯，记住了。'];return D[hsh(t)%D.length]}
BUILD.notes=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id);s.notes=s.notes||[];const seen=s.noteSeen||0;
 // 没填 API：贴了超过 90 秒、还没回的，这次来看就回上
 if(!C.aiOK()){let ch=0;s.notes.forEach(n=>{if(!n.reply&&Date.now()-n.t>90e3){n.reply=noteReplyTpl(n.text);n.replyT=Date.now();ch++}});if(ch){save();p.ctx.sync3D()}}
 bd.innerHTML=`<div class="board"><div class="grid"></div></div>
  <div class="bar"><div class="row"><button class="btn pri add">＋ 贴一张</button><button class="btn now" hidden>现在就要回音</button></div><small class="note how"></small></div>
  <div class="cmp"><div class="pp"><textarea maxlength="60" placeholder="写给 ${E(nm)} 的一句话…"></textarea></div><div class="sw">${NCOL.map((c,i)=>`<button style="--c:${c}" data-c="${c}" class="${i?'':'on'}" aria-label="纸色"></button>`).join('')}</div><div class="row"><button class="btn cc">算了</button><button class="btn pri ok">贴上去</button></div></div>`;
 const grid=$(bd,'.grid'),cmp=$(bd,'.cmp'),ta=$(cmp,'textarea'),pp=$(cmp,'.pp'),how=$(bd,'.how'),now=$(bd,'.now');let col=NCOL[0];
 function draw(land){const L=s.notes.slice().reverse();sub(`${L.length} 张 · ${L.filter(n=>n.reply).length} 张有回音`);
  grid.innerHTML=L.length?L.map((n,i)=>{const h=hsh(n.id),r=((h%70)/10-3.5).toFixed(1),tr=(((h>>4)%90)/10-4.5).toFixed(1),r2=(((h>>8)%50)/10-1).toFixed(1);
   return `<div class="nt${land&&i===0?' land':''}" data-id="${n.id}" style="--c:${n.c||NCOL[0]};--r:${r}deg;--tr:${tr}deg"><i class="tape"></i><p>${E(n.text)}</p><small>${dots(n.t)}</small>
    ${n.reply?`<div class="rp${n.replyT>seen?' new':''}" style="--r2:${r2}deg"><i class="pin"></i><p>${E(n.reply)}</p><small>— ${E(nm)}</small></div>`:''}</div>`}).join('')
   :`<div class="emp">墙上还空着。<br>贴第一张吧，${E(nm)}会回你。</div>`;
  const pend=s.notes.filter(n=>!n.reply).length;now.hidden=!pend;
  how.innerHTML=pend?(C.aiOK()?`${E(nm)}会在你们下次聊天时顺手回你（<b>不额外</b>用 API）；等不及就点「现在就要回音」，会单独调用一次`:`没有填聊天 API：${E(nm)}会在你下次来看时回你`):`长按自己的便签可以撕掉`;
  // 长按撕掉
  $$(grid,'.nt').forEach(el=>{let t=0;el.onpointerdown=()=>{t=setTimeout(()=>{t=0;if(!el.querySelector('.rip')){const b=document.createElement('button');b.className='btn rip';b.textContent='撕掉';b.style.cssText='position:absolute;right:6px;bottom:6px;height:28px;padding:0 12px;font-size:11px;background:#1d2b22;color:#f4f1ea;z-index:2';b.onclick=ev=>{ev.stopPropagation();s.notes=s.notes.filter(n=>n.id!==el.dataset.id);save();noise(0.2,0.06);el.style.transition='transform .5s,opacity .4s';el.style.transform='translateY(40px) rotate(12deg)';el.style.opacity=0;setTimeout(()=>{draw();p.ctx.sync3D()},420)};el.appendChild(b);buzz(10)}},600)};el.onpointerup=el.onpointerleave=el.onpointercancel=()=>{clearTimeout(t)}})}
 draw();s.noteNew=0;s.noteSeen=Date.now();save();
 $(bd,'.add').onclick=()=>{ta.value='';pp.classList.remove('fly');cmp.classList.add('on');setTimeout(()=>{try{ta.focus()}catch(e){}},350)};
 $(cmp,'.cc').onclick=()=>cmp.classList.remove('on');
 $$(cmp,'.sw button').forEach(b=>b.onclick=()=>{col=b.dataset.c;pp.style.setProperty('--c',col);$$(cmp,'.sw button').forEach(x=>x.classList.toggle('on',x===b))});
 $(cmp,'.ok').onclick=()=>{const t=ta.value.trim();if(!t){p.ctx.toast('写点什么吧');return}try{ta.blur()}catch(e){}s.notes.push({id:uid(),text:t.slice(0,60),c:col,t:Date.now()});if(s.notes.length>40)s.notes=s.notes.slice(-40);save();
  pp.classList.add('fly');tick(500,0.06,0.05,'sine');later(()=>{cmp.classList.remove('on');$(bd,'.board').scrollTop=0;draw(true);p.ctx.sync3D();buzz(8)},RM()?40:520)};
 now.onclick=async()=>{const n=s.notes.find(x=>!x.reply);if(!n)return;now.disabled=true;now.textContent=`${nm} 在写…`;let r='';
  if(C.aiOK()){r=await C.ai(id,`你们小屋的便签墙上，${C.myName()}贴了一张便签：「${n.text}」。用手写便签的口吻回一句（30 字以内），只输出回的话。`);r=String(r||'').split('\n')[0].replace(/^[「“"\[]|[」”"\]]$/g,'').replace(/^便签\s*[:：]\s*/,'').trim()}
  if(!r)r=noteReplyTpl(n.text);if(P!==p)return;n.reply=r.slice(0,60);n.replyT=Date.now();s.noteSeen=Date.now()-1;save();now.disabled=false;now.textContent='现在就要回音';draw();p.ctx.sync3D();chime()};
};

/* =================================================================
   07 信箱 · 请 TA 写信（聊天 API，缓存；可以再写一封）→ 信到了，小旗竖起来 → 按封蜡 → 封蜡裂开、信封翻盖、信纸抽出来、三折展开、字一行一行显出来
   ================================================================= */
function letterTpl(id){const me=C.myName(),nm=(C.charOf(id)||{}).name||C.nameOf(id),n=C.daysTogether(id),sn=snippets(id,12);
 const a=sn[0],b=sn[1],c=sn[2];const L=[`${me}：`,`今天是我们在一起的第 ${n} 天。写信这件事有点笨拙，可我想用笨一点的方式，把话说慢一点。`];
 if(a)L.push(`我还记得，${a.text}。那时候没说出口的话，现在补给你：我很珍惜。`);
 if(b)L.push(`${b.text}——这件事我常常想起，想着想着就笑了。`);
 if(c)L.push(`还有${c.text.replace(/^还有/,'')}。这些小事，我都替我们收着。`);
 L.push('小屋的灯我留着，蛋糕也替你看着。你什么时候回来，我都在。');L.push(nm);return L.join('\n')}
async function writeLetter(id){const me=C.myName(),n=C.daysTogether(id);let t='',src='ai';
 if(C.aiOK())t=await C.ai(id,`给${me}写一封手写信。要求：第一行是称呼（例如「${me}：」）；正文 3–5 段，共 180–320 字；具体提到你们之间真实发生过的 2–3 件事（只能用上面写到的细节，不要编造）；可以提到今天是你们在一起第 ${n} 天；用你自己的语气；最后一行只写落款（你的名字）。不要标题，不要引号，不要 markdown。`,{temperature:0.95});
 t=String(t||'').replace(/\*\*/g,'').replace(/^#+\s*/gm,'').trim();if(t.length<40){t=letterTpl(id);src='mem'}return {id:uid(),text:t.slice(0,1200),t:Date.now(),read:0,src}}
function letterLines(text,font,w){const c=document.createElement('canvas').getContext('2d');c.font=font;const out=[];
 const NOHEAD='，。、！？；：」』）》…—,.!?;:)';String(text).split('\n').forEach(para=>{para=para.trim();if(!para)return;let cur='';for(const ch of para){if(c.measureText(cur+ch).width>w&&cur&&!NOHEAD.includes(ch)){out.push(cur);cur=ch}else cur+=ch}if(cur)out.push(cur)});return out}
BUILD.mail=(bd,p)=>{const id=p.ctx.id,s=cst(id),nm=C.nameOf(id),me=C.myName();s.letters=s.letters||[];
 const latest=()=>s.letters[s.letters.length-1];
 function view(){const L=latest();sub(`${s.letters.length} 封信 · ${nm}`);if(!L)empty();else if(!L.read)sealed(L,false);else reading(L)}
 // 真实信箱照片（Unsplash，见 LICENSES.md）拆成几层：箱体 / 箱内 / 前门 / 小旗 / 旗座，门可以放下、小旗可以竖起
 const MB=new URL('assets/cottage/img/',document.baseURI).href+'mailbox-';
 function boxSVG(){return `<div class="mbx" aria-hidden="true"><img class="bd" src="${MB}body.webp?v=c4" alt="" draggable="false"><img class="in" src="${MB}inside.webp?v=c4" alt="" draggable="false">
  <i class="lt"></i><div class="dr"><img src="${MB}door.webp?v=c4" alt="" draggable="false"><span class="nm">${E(String(nm).slice(0,4))}</span></div>
  <img class="fg" src="${MB}flag.webp?v=c4" alt="" draggable="false"><img class="bk" src="${MB}bracket.webp?v=c4" alt="" draggable="false"></div>`}
 function costNote(){return C.aiOK()?`会调用 <b>一次</b> 聊天 API`:`没有填聊天 API，会用你们的回忆拼一封`}
 function empty(){bd.innerHTML=`<div class="box">${boxSVG()}<p>信箱空着。</p><small class="mn">THE MAILBOX IS EMPTY</small></div><div class="act"><button class="btn pri w">请 ${E(nm)} 写一封信</button><small class="note">${costNote()}</small></div>`;$(bd,'.w').onclick=gen}
 async function gen(){bd.innerHTML=`<div class="box writing">${boxSVG()}<p>${E(nm)} 正在写信…</p><small class="mn">WRITING · 写好会自己投进信箱</small></div>`;
  {const mb=$(bd,'.mbx');requestAnimationFrame(()=>requestAnimationFrame(()=>{if(mb&&mb.isConnected)mb.classList.add('open')}))}
  const t0=performance.now(),L=await writeLetter(id);await new Promise(r=>setTimeout(r,Math.max(0,(RM()?0:1400)-(performance.now()-t0))));if(P!==p)return;
  s.letters.push(L);if(s.letters.length>10)s.letters=s.letters.slice(-10);save();p.ctx.sync3D();
  // 信投进去了：门合上 → 小旗竖起 → 信封出来
  const bx=$(bd,'.box'),mb=$(bd,'.mbx');if(bx)bx.classList.remove('writing');if(mb)mb.classList.remove('open');tick(260,0.06,0.04);
  const tx=$(bd,'.box p'),sm=$(bd,'.box .mn');if(tx)tx.textContent=`${nm} 的信到了。`;if(sm)sm.textContent='DELIVERED · 小旗竖起来了';
  later(()=>{if(mb)mb.classList.add('up');tick(420,0.12,0.05,'sine');buzz(10)},RM()?0:420);
  later(()=>sealed(L,true),RM()?0:1800)}
 function paperHTML(L){const W=242,font='400 16px "CotHand","Kaiti SC","STKaiti",serif';const lines=letterLines(L.text,font,W);
  let sign=`— ${nm}`;const last=lines[lines.length-1]||'';if(last.length<=12&&(last.includes((C.charOf(id)||{}).name||'#')||/^[—-]/.test(last))){lines.pop();sign=last.replace(/^[—-]\s*/,'— ')}
  const all=lines.map(l=>`<span>${E(l)}</span>`).concat([`<span class="sg">${E(sign)}</span>`,`<span class="dt">${dots(L.t)}</span>`]);
  const H=(all.length+1)*32+24,ph=Math.ceil(H/3/32)*32;
  const ink=k=>`<div class="ink" style="top:${24-k*ph}px">${all.join('')}</div>`;
  return {html:`<div class="pg" style="--ph:${ph}px"><div class="p t" style="--bo:${24}px">${ink(0)}</div><div class="p m" style="--bo:${24-ph}px">${ink(1)}</div><div class="p b" style="--bo:${24-2*ph}px">${ink(2)}</div></div>`,n:all.length}}
 function sealed(L,arrive){bd.innerHTML=`<div class="st"><div class="env${arrive?' arrive':''}"><div class="bk"></div><div class="ppr"></div><div class="pk"></div><div class="fl"><i></i></div>
   <div class="to"><small>FROM ${E(nm)}</small>给 ${E(me)}</div><div class="pm">COTTAGE<br>${dots(L.t).slice(2)}<br>POST</div></div>
   <button class="seal" aria-label="揭开封蜡"><span class="ring"></span><i></i><i></i><b>${E((nm||'·')[0])}</b></button></div>
  <small class="mn hint" style="position:absolute;left:0;right:0;top:340px;text-align:center">轻点封蜡，拆开它</small><div class="scroll" hidden></div><div class="act"><div class="row bt"></div></div>`;
  const env=$(bd,'.env'),seal=$(bd,'.seal'),ppr=$(bd,'.ppr'),hint=$(bd,'.hint'),scroll=$(bd,'.scroll'),bt=$(bd,'.bt');
  const P2=paperHTML(L);ppr.innerHTML=P2.html;
  // 封蜡跟着信封一起移动（它在信封外层，叠在翻盖尖上）
  if(arrive&&!RM()){seal.style.animation='cotArrive 1.1s cubic-bezier(.34,1.4,.5,1)'}
  seal.onclick=()=>{if(seal.classList.contains('crack'))return;ac();seal.classList.add('crack');noise(0.12,0.12);tick(180,0.1,0.06,'sine');buzz(16);hint.textContent='';
   later(()=>{env.classList.add('open');tick(900,0.05,0.02)},380);
   later(()=>{ppr.classList.add('rise')},1150);
   later(()=>{scroll.hidden=false;flip(ppr,()=>{scroll.appendChild(ppr);ppr.classList.add('free')},900);env.classList.add('down')},2100);
   later(()=>{ppr.classList.add('unf');noise(0.25,0.03)},2700);
   const spans=()=>$$(ppr,'.ink span');const per=P2.n;for(let i=0;i<per;i++)later(()=>{spans().filter((_,k)=>k%per===i).forEach(x=>x.classList.add('on'))},3700+i*(RM()?0:230));
   later(()=>{L.read=Date.now();save();p.ctx.sync3D();after(bt)},3700+per*(RM()?0:230)+300)};}
 function after(bt){bt.innerHTML='';bt.appendChild(btn('往来信件','',archive));bt.appendChild(btn('再写一封','pri',gen))}
 function reading(L){bd.innerHTML=`<div class="scroll"><div class="ppr free unf"></div><div style="height:14px"></div><small class="note" style="display:block">${costNote()}</small></div><div class="act"><div class="row bt"></div></div><div class="sheet ar"></div>`;
  const ppr=$(bd,'.ppr');ppr.innerHTML=paperHTML(L).html;$$(ppr,'.ink span').forEach(x=>x.classList.add('on'));after($(bd,'.bt'))}
 function archive(){let ar=$(bd,'.ar');if(!ar){ar=document.createElement('div');ar.className='sheet ar';bd.appendChild(ar)}
  ar.innerHTML=`<h4>往来信件<button class="x">CLOSE</button></h4><small class="mn">${s.letters.length} 封 · 最多留 10 封</small><div class="arch">${s.letters.slice().reverse().map(x=>`<button data-id="${x.id}"><span>${E(String(x.text).split('\n').find(l=>l.trim().length>4)||'')}</span><small class="mn">${dots(x.t)}</small></button>`).join('')}</div>`;
  requestAnimationFrame(()=>ar.classList.add('on'));$(ar,'.x').onclick=()=>ar.classList.remove('on');
  $$(ar,'.arch button').forEach(b=>b.onclick=()=>{const x=s.letters.find(y=>y.id===b.dataset.id);if(x){x.read=x.read||Date.now();save();reading(x)}})}
 view();
};
})();
