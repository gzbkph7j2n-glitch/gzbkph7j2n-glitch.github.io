/* 记忆 · HIPPOCAMPUS（第三页 07）
   第一层：地层剖面里的一个小水洼，一只海马用尾巴卷着水草歇着；水草摇、小气泡上升。这里切换角色、看两组概数。
   第二层：轻点海马 → 放大成 X 光解剖图。躯干一节环 = 一层线上记忆，卷尾一节环 = 一层线下记忆；
   六个注释框：头冠·铭记 / 眼·近期 / 躯干环节·线上 / 卷尾·线下 / 背鳍·关键词 / 腹袋·未总结，轻点打开黑白列表。
   数据只读写已有结构：
     线上消息 appData.partitionsData.chatHistory（charId）；线上记忆层 partitionsData.chatConvo[charId].mem.list（upTo = 已总结到的消息 id）
     线下 appData.offline.sessions（charId / msgs / sum：一次线下的摘要 = 一层）
     铭记 = 角色档案的 memories（记忆碎片）
   上次看到的层数存在 localStorage scMemSeen，用来播放「巩固」。 */
(function(){
'use strict';
const VP=()=>document.getElementById('phoneViewport');
const AD=()=>{try{return appData}catch(e){return window.__memMock||(window.__memMock={partitionsData:{archiveProfiles:[]}})}};
const PD=()=>AD().partitionsData||(AD().partitionsData={});
const save=()=>{try{savePersistent()}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const pad=n=>String(n).padStart(2,'0');
const fmtD=t=>{if(!t)return '—';const d=new Date(t);return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())}`};
const fmtN=n=>Number(n||0).toLocaleString('en-US');
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const eio=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const chars=()=>PD().archiveProfiles||[];
const activeId=()=>PD().activeCharId||(chars()[0]||{}).id||'';
const userName=()=>{try{return (AD().offline&&AD().offline.set&&AD().offline.set.userName)||'我'}catch(e){return '我'}};

/* ================= 数据 ================= */
const STOP=new Set('我们 你们 他们 她们 它们 自己 一个 一些 一下 一点 没有 什么 这个 那个 这些 那些 因为 所以 但是 然后 已经 还是 就是 可以 一起 时候 知道 觉得 不是 这样 那样 如果 现在 对方 早期 合并 之后 之前 开始 表示 关于 并且 而且 或者 还有 只是 不过 这次 那次 今天 昨天 明天 有些 不会 不要 需要 希望 起来 出来 下来 进行 发现 告诉 决定 两人 二人 彼此 用户 角色 聊天 记忆 总结 提到 说道 问道 回答 觉得 感到 看到 听到 时间 事情 东西 地方 一直 继续 仍然 依然 最后 以及 通过 对于 这里 那里 怎么 为什么 自己的'.split(' '));
function keywords(texts,exclude){
 const cnt=new Map();const ex=new Set(exclude.filter(Boolean));
 const add=w=>{w=w.trim();if(w.length<2||w.length>6||STOP.has(w)||ex.has(w)||/^[\d\s\p{P}a-z]+$/iu.test(w))return;cnt.set(w,(cnt.get(w)||0)+1)};
 let seg=null;try{seg=new Intl.Segmenter('zh',{granularity:'word'})}catch(e){}
 for(const t of texts){const s=String(t||'');
  if(seg){for(const x of seg.segment(s))if(x.isWordLike)add(x.segment)}
  else{const runs=s.match(/[\u4e00-\u9fa5]{2,}/g)||[];runs.forEach(r=>{for(let i=0;i<r.length-1;i++)add(r.slice(i,i+2))})}}
 return [...cnt.entries()].filter(e=>e[1]>1||cnt.size<12).sort((a,b)=>b[1]-a[1]||b[0].length-a[0].length).slice(0,10)}
function collect(id){
 const pd=PD(),c=chars().find(x=>x.id===id)||null;
 if(!c)return {c:null,id:'',name:'',on:[],onMsgs:0,off:[],offAll:[],offMsgs:0,pins:[],pendOn:[],pendOff:0,latest:null,kw:[]};
 const msgs=(pd.chatHistory||[]).filter(m=>m&&(m.charId===id||(!m.charId&&id===activeId())));
 const cv=(pd.chatConvo||{})[id],mem=cv&&cv.mem&&Array.isArray(cv.mem.list)?cv.mem.list:[];
 const M=msgs.filter(m=>!m.noMem&&m.type!=='theater'&&m.type!=='system');
 const k=cv&&cv.mem&&cv.mem.upTo?M.findIndex(m=>m.id===cv.mem.upTo):-1;
 const ss=((AD().offline||{}).sessions||[]).filter(s=>s&&s.charId===id);
 const off=ss.filter(s=>s.sum&&String(s.sum).trim());
 const pins=(Array.isArray(c.memories)?c.memories:[]).map((m,i)=>({i,text:typeof m==='string'?m:(m&&(m.text||m.t))||''})).filter(x=>x.text);
 const tOff=s=>{const v=Date.parse(String(s.start||'').replace(' ','T'));return isNaN(v)?(+s.id||0):v};
 let latest=null;mem.forEach((x,i)=>{if(!latest||(x.t||0)>=latest.t)latest={src:'on',t:x.t||0,text:x.text,count:x.count||0,n:i+1,ref:x}});
 off.forEach((s,i)=>{const t=tOff(s);if(!latest||t>latest.t)latest={src:'off',t,text:s.sum,count:(s.msgs||[]).length,n:i+1,ref:s}});
 const kw=keywords([...mem.map(x=>x.text),...off.map(s=>s.sum),...pins.map(p=>p.text)],[c.name,c.nickname,userName(),'对方']);
 return {c,id,name:c.name||'对方',on:mem,onMsgs:msgs.length,off,offAll:ss,offMsgs:ss.reduce((n,s)=>n+((s.msgs||[]).length),0),pins,
  pendOn:M.slice(k+1),pendOff:ss.filter(s=>!(s.sum&&String(s.sum).trim())).reduce((n,s)=>n+((s.msgs||[]).length),0),latest,kw,tOff}}
const SEEN='scMemSeen';
const seenGet=id=>{try{return (JSON.parse(localStorage.getItem(SEEN)||'{}')[id])||null}catch(e){return null}};
const seenSet=(id,v)=>{try{const o=JSON.parse(localStorage.getItem(SEEN)||'{}');o[id]=v;localStorage.setItem(SEEN,JSON.stringify(o))}catch(e){}};

/* ================= 海马几何（设计坐标，头朝左） ================= */
// [x, y, 前侧宽(腹/下巴), 后侧宽(背/头顶)]
const CP=[[11,35.5,2.3,2.3],[21,35.2,1.8,1.8],[32,34.6,2,2.1],[41.5,33.2,3.4,3.9],[50.5,30.6,6.2,8.2],[58.8,33.4,5.6,9.6],[64,44,5.8,6.8],[65,57,10.5,7.2],[62.6,71,15,8.2],[59.6,85,15.6,8.2],[59,98.5,11.6,7.4],[61.8,110.5,7,5.8],[66.6,124,4.6,4.4],[67.4,138,3.6,3.4],[62.4,150.4,2.8,2.7],[52.6,156,2.2,2.1],[44.6,151.2,1.8,1.7],[45.2,143.4,1.4,1.35],[52,141,1.05,1],[55.8,145.6,.72,.72]];
const ST=16;
const G=(function(){
 const P=[],n=CP.length;const at=i=>CP[Math.max(0,Math.min(n-1,i))];
 for(let s=0;s<n-1;s++)for(let q=0;q<ST;q++){const t=q/ST,t2=t*t,t3=t2*t,p0=at(s-1),p1=at(s),p2=at(s+1),p3=at(s+2);
  const cr=k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);
  P.push({x:cr(0),y:cr(1),wf:Math.max(.3,cr(2)),wb:Math.max(.3,cr(3))})}
 P.push({x:at(n-1)[0],y:at(n-1)[1],wf:at(n-1)[2],wb:at(n-1)[3]});
 let a=0;P.forEach((p,i)=>{if(i)a+=Math.hypot(p.x-P[i-1].x,p.y-P[i-1].y);p.s=a});
 P.forEach((p,i)=>{const A=P[Math.max(0,i-1)],B=P[Math.min(P.length-1,i+1)];let tx=B.x-A.x,ty=B.y-A.y,l=Math.hypot(tx,ty)||1;p.tx=tx/l;p.ty=ty/l;p.nx=-p.ty;p.ny=p.tx;
  p.L={x:p.x+p.nx*p.wf,y:p.y+p.ny*p.wf};p.R={x:p.x-p.nx*p.wb,y:p.y-p.ny*p.wb};p.V={x:p.x-p.nx*p.wb*.42,y:p.y-p.ny*p.wb*.42}});
 const I=k=>Math.round(k*ST);
 const tS=I(6.6),tE=I(11),N=P.length-1;
 // 躯干 10 节等弧长；尾部按粗细递减
 const trunk=[];{const NT=10,s0=P[tS].s,s1=P[tE].s;let j=tS;for(let r=0;r<=NT;r++){const ss=s0+(s1-s0)*r/NT;while(j<tE&&P[j].s<ss)j++;trunk.push(j)}}
 const tail=[tE];{let j=tE;while(j<N-2){const w=P[j].wf+P[j].wb,target=P[j].s+Math.max(1.35,w*.72);while(j<N&&P[j].s<target)j++;if(N-j<3)j=N;tail.push(j)}}
 // 卷尾中心
 let cx=0,cy=0,cn=0;for(let i=I(14.6);i<=N;i++){cx+=P[i].x;cy+=P[i].y;cn++}
 const eyeP=P[I(4.35)],crownB=P[I(4.9)];
 return {P,I,tS,tE,N,trunk,tail,curl:{x:cx/cn,y:cy/cn},
  eye:{x:eyeP.x-eyeP.nx*eyeP.wb*.12,y:eyeP.y-eyeP.ny*eyeP.wb*.12-.4},
  crown:{x:crownB.R.x,y:crownB.R.y},bbox:[4,3,88,168]}})();
const P=G.P;
const CROWN=[[-.55,-1,5.2],[-.15,-1,6.6],[.25,-1,5.8],[.62,-.9,4.6],[.9,-.6,3.2]];
const crownTip=()=>({x:G.crown.x+(-.15)*6.6*.62,y:G.crown.y-6.6*.86});
function bodyPath(g,i0,i1){g.beginPath();g.moveTo(P[i0].L.x,P[i0].L.y);for(let i=i0+1;i<=i1;i++)g.lineTo(P[i].L.x,P[i].L.y);for(let i=i1;i>=i0;i--)g.lineTo(P[i].R.x,P[i].R.y);g.closePath()}
function edge(g,i0,i1,side){g.beginPath();g.moveTo(P[i0][side].x,P[i0][side].y);for(let i=i0+1;i<=i1;i++)g.lineTo(P[i][side].x,P[i][side].y)}
const W8=(a)=>`rgba(236,238,242,${Math.max(0,Math.min(1,a)).toFixed(3)})`;

/* X 光：一段身体（不分节，头部用） */
function xChunk(g,i0,i1,a){const m=P[(i0+i1)>>1],gr=g.createLinearGradient(m.L.x,m.L.y,m.R.x,m.R.y);
 gr.addColorStop(0,W8(a*.36));gr.addColorStop(.18,W8(a*.1));gr.addColorStop(.5,W8(a*.035));gr.addColorStop(.82,W8(a*.1));gr.addColorStop(1,W8(a*.4));
 bodyPath(g,i0,i1);g.fillStyle=gr;g.fill()}
/* X 光：一节环（lit=是否代表一层记忆） */
function xRing(g,i0,i1,a,u,trunk){
 xChunk(g,i0,i1,a);
 g.lineCap='round';
 for(const [lw,al] of [[2.6,.05],[1.2,.14],[.5,.55]]){g.lineWidth=lw*u*(.6+a*.4);g.strokeStyle=W8(al*a);edge(g,i0,i1,'L');g.stroke();edge(g,i0,i1,'R');g.stroke()}
 // 环节分界：向尾部微微鼓起的薄板
 const p=P[i0],w=p.wf+p.wb,bx=p.x+p.tx*w*.28,by=p.y+p.ty*w*.28;
 for(const [lw,al] of [[1.6,.08],[.55,.5]]){g.lineWidth=lw*u;g.strokeStyle=W8(al*a);g.beginPath();g.moveTo(p.L.x,p.L.y);g.quadraticCurveTo(bx,by,p.R.x,p.R.y);g.stroke()}
 // 二级纹：每节里两三道细弧（像贝壳 X 光的层纹）
 const steps=Math.max(1,Math.min(3,Math.round((i1-i0)/4)));for(let s=1;s<=steps;s++){const q=P[i0+Math.round((i1-i0)*s/(steps+1))],qw=q.wf+q.wb;g.lineWidth=.35*u;g.strokeStyle=W8(.16*a);g.beginPath();g.moveTo(q.L.x,q.L.y);g.quadraticCurveTo(q.x+q.tx*qw*.22,q.y+q.ty*qw*.22,q.R.x,q.R.y);g.stroke()}
 // 脊棱上的小突起和细刺
 for(const [side,sg] of [['L',1],['R',-1]]){const e=p[side],len=.55+w*.14;g.lineWidth=.45*u;g.strokeStyle=W8(.42*a);g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+(p.nx*sg*.8+p.tx*.6)*len,e.y+(p.ny*sg*.8+p.ty*.6)*len);g.stroke()
  g.fillStyle=W8(.5*a);g.beginPath();g.arc(e.x,e.y,Math.max(.2,w*.017),0,7);g.fill()}
 // 椎骨
 const v0=P[i0+1].V,v1=P[Math.max(i0+1,i1-1)].V,vw=P[(i0+i1)>>1].wb*.34;g.lineWidth=vw;g.strokeStyle=W8(.1*a);g.beginPath();g.moveTo(v0.x,v0.y);g.lineTo(v1.x,v1.y);g.stroke()
 g.lineWidth=.4*u;g.strokeStyle=W8(.36*a);g.stroke()
 // 躯干里的肋弧
 if(trunk){const m=P[(i0+i1)>>1];g.lineWidth=.4*u;g.strokeStyle=W8(.13*a);g.beginPath();g.moveTo(m.V.x,m.V.y);g.quadraticCurveTo(m.x+m.tx*m.wf*.5+m.nx*m.wf*.2,m.y+m.ty*m.wf*.5+m.ny*m.wf*.2,m.L.x-m.nx*m.wf*.18,m.L.y-m.ny*m.wf*.18);g.stroke()}
}
function xHead(g,u){
 const end=G.tS;
 for(let i=0;i<end;i+=4)xChunk(g,i,Math.min(end,i+4),.9);
 g.lineCap='round';g.lineJoin='round';
 for(const [lw,al] of [[3,.05],[1.3,.14],[.55,.6]]){g.lineWidth=lw*u;g.strokeStyle=W8(al);edge(g,0,end,'L');g.stroke();edge(g,0,end,'R');g.stroke()}
 // 吻端开口
 g.lineWidth=.55*u;g.strokeStyle=W8(.5);g.beginPath();g.moveTo(P[0].L.x,P[0].L.y);g.quadraticCurveTo(P[0].x-1.2,P[0].y,P[0].R.x,P[0].R.y);g.stroke();
 // 吻管细环
 for(let i=3;i<G.I(3.2);i+=5){const p=P[i];g.lineWidth=.35*u;g.strokeStyle=W8(.22);g.beginPath();g.moveTo(p.L.x,p.L.y);g.lineTo(p.R.x,p.R.y);g.stroke()}
 // 头骨：鳃盖弧、额线
 const o=P[G.I(5.1)];g.lineWidth=.5*u;g.strokeStyle=W8(.32);g.beginPath();g.arc(o.x+o.nx*1.2,o.y+o.ny*1.2,5.2,-2.2,.9);g.stroke();
 g.lineWidth=.35*u;g.strokeStyle=W8(.18);g.beginPath();g.arc(o.x+o.nx*1.6,o.y+o.ny*1.6,3.4,-2.0,.6);g.stroke();
 const h=P[G.I(4)];g.strokeStyle=W8(.2);g.beginPath();g.moveTo(P[G.I(3)].x,P[G.I(3)].y-.6);g.quadraticCurveTo(h.x,h.y-3.2,G.eye.x+2.6,G.eye.y-3.4);g.stroke();
 // 颈椎
 g.strokeStyle=W8(.3);g.lineWidth=.4*u;g.beginPath();for(let i=G.I(5.2);i<=end;i++){const v=P[i].V;i===G.I(5.2)?g.moveTo(v.x,v.y):g.lineTo(v.x,v.y)}g.stroke();
 // 眼
 const e=G.eye;g.lineWidth=.5*u;g.strokeStyle=W8(.75);g.beginPath();g.arc(e.x,e.y,2.15,0,7);g.stroke();
 g.fillStyle=W8(.28);g.beginPath();g.arc(e.x,e.y,1.15,0,7);g.fill();g.fillStyle=W8(.95);g.beginPath();g.arc(e.x-.45,e.y-.45,.36,0,7);g.fill();
 g.setLineDash([.6,1]);g.lineWidth=.3*u;g.strokeStyle=W8(.3);g.beginPath();g.arc(e.x,e.y,3.4,0,7);g.stroke();g.setLineDash([]);
 // 头冠：几根细刺
 const c=G.crown;for(const [dx,dy,len] of CROWN){const tx=c.x+dx*len*.62,ty=c.y+dy*len*.86;
  for(const [lw,al] of [[1.4,.08],[.5,.6]]){g.lineWidth=lw*u;g.strokeStyle=W8(al);g.beginPath();g.moveTo(c.x+dx*.8,c.y+.4);g.quadraticCurveTo(c.x+dx*len*.2,c.y-len*.4,tx,ty);g.stroke()}
  g.fillStyle=W8(.85);g.beginPath();g.arc(tx,ty,.42,0,7);g.fill()}
 g.lineWidth=.45*u;g.strokeStyle=W8(.3);g.beginPath();g.moveTo(c.x-3.2,c.y+.6);g.quadraticCurveTo(c.x,c.y-1.6,c.x+3.6,c.y+.8);g.stroke();
}
/* 腹袋轮廓 */
function xPouch(g,u,a){const i0=G.I(9.3),i1=G.I(10.7);g.lineWidth=.45*u;g.strokeStyle=W8(.3*a);g.setLineDash([.8,1.1]);g.beginPath();
 for(let i=i0;i<=i1;i++){const p=P[i],f=Math.sin((i-i0)/(i1-i0)*Math.PI),d=p.wf*(.92-.28*f);const x=p.x+p.nx*d,y=p.y+p.ny*d;i===i0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();g.setLineDash([])}
const pouchPt=()=>{const p=P[G.I(10)];return {x:p.x+p.nx*p.wf*.75,y:p.y+p.ny*p.wf*.75}};
const trunkPt=()=>{const p=P[G.I(8.4)];return {x:p.x+p.nx*p.wf*.35,y:p.y+p.ny*p.wf*.35}};
/* 背鳍（实时画，会扇动） */
const FIN0=G.I(8.25),FIN1=G.I(9.75),FINR=13;
function finRay(k,t){const f=k/(FINR-1),i=Math.round(FIN0+(FIN1-FIN0)*f),p=P[i],len=(4.2+7.6*Math.sin(Math.PI*(.12+.82*f)))*(1-.12*f);
 const wv=RM()?0:Math.sin(t*4.4-k*.55)*.13,dx=-p.nx*.82+p.tx*.34,dy=-p.ny*.82+p.ty*.34,ca=Math.cos(wv),sa=Math.sin(wv);
 const rx=dx*ca-dy*sa,ry=dx*sa+dy*ca;return {b:p.R,tip:{x:p.R.x+rx*len,y:p.R.y+ry*len},mid:{x:p.R.x+rx*len*.5-p.tx*.4,y:p.R.y+ry*len*.5-p.ty*.4}}}
function xFin(g,t,u,a){const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t));
 g.beginPath();g.moveTo(R[0].b.x,R[0].b.y);R.forEach(r=>g.lineTo(r.tip.x,r.tip.y));for(let k=FINR-1;k>=0;k--)g.lineTo(R[k].b.x,R[k].b.y);g.closePath();g.fillStyle=W8(.06*a);g.fill();
 g.lineCap='round';R.forEach(r=>{g.lineWidth=.4*u;g.strokeStyle=W8(.34*a);g.beginPath();g.moveTo(r.b.x,r.b.y);g.quadraticCurveTo(r.mid.x,r.mid.y,r.tip.x,r.tip.y);g.stroke()});
 g.lineWidth=.3*u;g.strokeStyle=W8(.22*a);g.beginPath();R.forEach((r,k)=>k?g.lineTo(r.tip.x,r.tip.y):g.moveTo(r.tip.x,r.tip.y));g.stroke();
 const m=R[FINR>>1];return m.tip}
function xPect(g,t,u,a){const p=P[G.I(6.2)],b={x:p.x-p.nx*p.wb*.1,y:p.y-p.ny*p.wb*.1};
 for(let k=0;k<6;k++){const an=Math.atan2(p.ty,p.tx)-.9+k*.2+(RM()?0:Math.sin(t*6-k*.8)*.12),len=3.4-Math.abs(k-2.5)*.35;
  g.lineWidth=.32*u;g.strokeStyle=W8(.3*a);g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x+Math.cos(an)*len,b.y+Math.sin(an)*len);g.stroke()}}

/* ================= 主体 ================= */
let root=null,S=null;
window.scOpenMemory=function(){
 const vp=VP();if(!vp)return;if(root)root.remove();
 root=document.createElement('div');root.className='xmem';vp.appendChild(root);
 const ids=chars().map(c=>c.id);let idx=Math.max(0,ids.indexOf(activeId()));
 S={ids,idx,mode:'pond',tr:null,data:null,cache:null,cacheKey:'',scan:null,grow:null,zoom:null,sheet:null,raf:0,t0:performance.now(),bub:[],rip:[],dots:[],ascii:[],nextB:.6,swap:0};
 root.innerHTML=`<div class="xmem-isle"></div><canvas class="xmem-cv"></canvas><svg class="xmem-ov"><path class="ln" stroke-width=".6" opacity=".55"/><path class="bx" stroke-width=".7" opacity=".9"/><path class="sq" stroke-width=".6" opacity=".85"/></svg>
  <div class="xmem-top"><button class="rb bk" aria-label="返回"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="xmem-tags"><span class="tg1">STRATUM CLAUSUM</span><span class="tg2">HIPPOCAMPUS // 07</span></div></div>
  <div class="xmem-hd"><b>记忆</b><i>Hippocampus</i></div>
  <div class="xmem-who"><div class="sel"><button class="pv" aria-label="上一个"><svg viewBox="0 0 12 12"><path d="M8 2L4 6l4 4"/></svg></button><span class="nm"></span><button class="nx" aria-label="下一个"><svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg></button></div><div class="dots"></div></div>
  <div class="xmem-pond"></div>
  <div class="xmem-cos"></div>
  <div class="xmem-empty"><b></b><small class="mn"></small></div>
  <div class="xmem-ft"></div>
  <div class="xmem-scrim"></div><div class="xmem-sh"></div>`;
 const $=s=>root.querySelector(s);
 S.cv=$('.xmem-cv');S.g=S.cv.getContext('2d');
 $('.bk').onclick=()=>{if(S.mode==='xray')toPond();else close()};
 $('.xmem-scrim').onclick=()=>closeSheet();
 S.isO={bg:1,focus:'pond',scale:3.6,cx:.5,cy:.56,pitch:1.02,yaw:-.35,pondN:192,onPond:(pd,c)=>{S.pd=pd;S.pc=c}};if(window.mountTerrain)window.mountTerrain(root.querySelector('.xmem-isle'),VP(),S.isO);
 bindGestures();size();load(true);
 requestAnimationFrame(()=>root&&root.classList.add('on','ready'));
 S.raf=requestAnimationFrame(loop);
 addEventListener('resize',size);
};
function close(){if(!root)return;const r=root;root=null;if(S.isO)S.isO.dead=1;cancelAnimationFrame(S.raf);removeEventListener('resize',size);r.classList.remove('on');setTimeout(()=>{r.remove();window.scDeskRecheck&&window.scDeskRecheck()},380)}
function toast(t){if(!root)return;const e=document.createElement('div');e.className='xmem-toast';e.textContent=t;root.appendChild(e);setTimeout(()=>e.remove(),1700)}

/* ---------- 尺寸与变换 ---------- */
function size(){if(!root)return;const r=root.getBoundingClientRect();S.W=r.width||390;S.H=r.height||844;S.dpr=Math.min(devicePixelRatio||1,2);
 S.cv.width=Math.round(S.W*S.dpr);S.cv.height=Math.round(S.H*S.dpr);
 const cs=getComputedStyle(root);S.top=parseFloat(cs.getPropertyValue('--sc-top'))||47;S.bot=parseFloat(cs.getPropertyValue('--sc-bot'))||20;
 // X 光层：注释区在两侧，海马居中略偏右
 const hy0=S.top+116,hy1=S.H-S.bot-58;S.hero=[0,hy0,S.W,hy1];
 S.kx=Math.min((hy1-hy0)/170,S.W/112)*.86;
 // 水洼层
 S.pond={cx:S.W/2,sy:S.top+Math.max(150,S.H*.19),rw:Math.min(S.W*.42,168),rh:Math.min(S.H*.27,228)};
 S.kp=S.pond.rh*.8/150;
 S.stra=null;S.cache=null;S.cacheKey='';S.sil=null;S.dots=[];S.ascii=[];}
const mat=(a,b,c,d,e,f)=>[a,b,c,d,e,f];
const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
const ap=(M,x,y)=>({x:M[0]*x+M[2]*y+M[4],y:M[1]*x+M[3]*y+M[5]});
function fitM(k,cx,cy,dcx,dcy,rot){const c=Math.cos(rot),s=Math.sin(rot);return mul(mat(c*k,s*k,-s*k,c*k,cx,cy),mat(1,0,0,1,-dcx,-dcy))}
function xrayM(t){const bob=RM()?0:Math.sin(t*.9)*3.2,rot=RM()?0:Math.sin(t*.55)*.012;const [,y0,,y1]=S.hero;
 return fitM(S.kx,S.W*.5,(y0+y1)/2+bob,46,85.5,rot)}
function pondHold(t){const sw=pondSway(0,G.curl.y,t);return sw}
function pondM(t){const p=S.pond,k=S.kp,bx=p.cx+p.rw*.08,by=p.sy+p.rh-6-(168-G.curl.y)*k-k*16;
 const sway=pondHold(t),bob=RM()?0:Math.sin(t*.7)*1.1;return fitM(k,bx+sway*k*.6,by+bob,G.curl.x,G.curl.y,RM()?0:Math.sin(t*.45)*.01)}
function zoomM(M){if(!S.zoom)return M;const z=S.zoom,p=Math.min(1,(performance.now()-z.t0)/(z.dur||480)),e=eio(z.out?1-p:p);
 const s=1+1.6*e,a=ap(M,z.ax,z.ay),tx=(S.W*.5-a.x)*e,ty=(S.H*.115-a.y)*e;return mul(mat(s,0,0,s,a.x-s*a.x+tx,a.y-s*a.y+ty),M)}
function setT(g,M){const d=S.dpr;g.setTransform(M[0]*d,M[1]*d,M[2]*d,M[3]*d,M[4]*d,M[5]*d)}

/* ---------- 载入当前角色 ---------- */
function curId(){return S.ids[S.idx]||''}
function load(first){S.ids=chars().map(c=>c.id);if(S.idx>=S.ids.length)S.idx=Math.max(0,S.ids.length-1);
 S.data=collect(curId());const D=S.data;const sn=D.c?seenGet(D.id):null;
 S.prev=sn?{on:sn.on,off:sn.off}:{on:D.on.length,off:D.off.length};
 S.cacheKey='';renderWho();renderPondUI();if(S.mode==='xray'){renderCallouts();renderFoot()}}
function renderWho(){const $=s=>root.querySelector(s),D=S.data,n=S.ids.length;
 $('.nm').textContent=D.c?D.name:'还没有角色';$('.pv').disabled=n<2;$('.nx').disabled=n<2;
 $('.dots').innerHTML=n>1?S.ids.slice(0,9).map((_,i)=>`<i class="${i===S.idx?'on':''}"></i>`).join(''):''}
function switchChar(d){const n=S.ids.length;if(n<2)return;S.idx=(S.idx+d+n)%n;const nm=root.querySelector('.xmem-pond');nm.style.opacity=0;
 S.swap=performance.now();for(let i=0;i<4;i++)spawnBubble(true);
 setTimeout(()=>{if(!root)return;load();nm.style.opacity=1;if(S.mode==='xray')startScan()},200)}

/* ---------- 第一层：水洼 UI ---------- */
function renderPondUI(){const el=root.querySelector('.xmem-pond'),D=S.data,p=S.pond;
 el.style.cssText=`position:absolute;left:0;right:0;bottom:calc(var(--sc-bottom,20px) + 22px);z-index:3;text-align:center;transition:opacity .4s`;
 const v=(a,b)=>D.c?`<b>${a}</b><u>层</u><span>·</span><b>${fmtN(b)}</b><u>条</u>`:'<b>—</b>';
 const n=S.ids.length;el.innerHTML=`<div class="pn-sel"><button class="pv"${n<2?' disabled':''} aria-label="上一个"><svg viewBox="0 0 12 12"><path d="M8 2L4 6l4 4"/></svg></button><div class="pn-nm">${D.c?E(D.name):'还没有角色'}</div><button class="nx"${n<2?' disabled':''} aria-label="下一个"><svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4"/></svg></button></div>${n>1?`<div class="pn-dots">${S.ids.slice(0,12).map((_,i)=>`<i class="${i===S.idx?'on':''}"></i>`).join('')}</div>`:''}
  <div class="pn-row"><div><small class="mn">ONLINE · 线上</small><p>${v(D.on.length,D.onMsgs)}</p></div><div><small class="mn">OFFLINE · 线下</small><p>${v(D.off.length,D.offMsgs)}</p></div></div>
  <small class="mn pn-hint">${D.c?'轻点海马 · TAP TO SCAN':'先去档案里创建一个角色'}</small>${n>1?'<small class="mn pn-sw">左右滑动换角色 · SWIPE</small>':''}`;
 el.querySelector('.pv').onclick=()=>switchChar(-1);el.querySelector('.nx').onclick=()=>switchChar(1)}

/* ---------- 第二层：注释 ---------- */
function coDefs(){const D=S.data,kw=D.kw;
 return [
  {k:'pin',o:'object (01)',t:'头冠 · 铭记',a:crownTip(),side:'r',fy:.0,val:D.pins.length,unit:'条',sub:'PINNED'},
  {k:'eye',o:'object (02)',t:'眼 · 近期',a:G.eye,side:'l',fy:.03,txt:D.latest?fmtD(D.latest.t):'—',sub:D.latest?`${D.latest.src==='on'?'ONLINE':'OFFLINE'} · L.${pad(D.latest.n)}`:'NO LAYER'},
  {k:'kw',o:'object (03)',t:'背鳍 · 关键词',a:null,side:'r',fy:.3,txt:kw.length?kw.slice(0,2).map(x=>x[0]).join(' / '):'—',w:1,sub:`KEYWORDS × ${kw.length}`},
  {k:'on',o:'object (04)',t:'躯干环节 · 线上',a:trunkPt(),side:'l',fy:.34,val:D.on.length,unit:'层',sub:`${fmtN(D.onMsgs)} MSG`},
  {k:'pouch',o:'object (05)',t:'腹袋 · 未总结',a:pouchPt(),side:'l',fy:.6,val:D.pendOn.length+D.pendOff,unit:'条',sub:`ON ${fmtN(D.pendOn.length)} · OFF ${fmtN(D.pendOff)}`},
  {k:'off',o:'object (06)',t:'卷尾 · 线下',a:G.curl,side:'r',fy:.72,val:D.off.length,unit:'层',sub:`${fmtN(D.offMsgs)} MSG`}]}
function renderCallouts(){const box=root.querySelector('.xmem-cos');S.cos=coDefs();
 box.innerHTML=S.cos.map((c,i)=>`<button class="xmem-co ${c.side}" data-i="${i}"><i class="o">${c.o}</i><b>${c.t}</b>${c.txt!=null?`<em class="${c.w?'w':''}">${E(c.txt)}</em>`:`<em><span class="n">0</span><u>${c.unit}</u></em>`}<small>${E(c.sub)}</small></button>`).join('');
 box.querySelectorAll('.xmem-co').forEach(b=>b.onclick=e=>{e.stopPropagation();openCallout(+b.dataset.i)});
 const [,y0,,y1]=S.hero;S.cos.forEach((c,i)=>{const el=box.children[i];c.el=el;c.ly=y0+(y1-y0)*c.fy;el.style.top=c.ly+'px';
  if(c.side==='l'){el.style.left='18px'}else{el.style.right='18px';el.style.left='auto'}})
 const D=S.data,emp=root.querySelector('.xmem-empty');const none=!D.c||(!D.on.length&&!D.off.length&&!D.pins.length);
 emp.classList.toggle('on',none);emp.style.top=(S.hero[1]-30)+'px';
 emp.querySelector('b').innerHTML=!D.c?'还没有角色':'还没有记忆层';emp.querySelector('small').textContent=!D.c?'NO SUBJECT · 先去档案里创建':'聊得久一点，海马会长出第一节';
 setCounts(1)}
function setCounts(p){if(!S.cos)return;S.cos.forEach(c=>{if(c.val==null||!c.el)return;const n=c.el.querySelector('.n');if(n)n.textContent=fmtN(Math.round(c.val*ease(p)))})}
function renderFoot(){const D=S.data,f=root.querySelector('.xmem-ft');
 f.innerHTML=D.c?`<div class="mn">SUBJECT · <b>${E(D.name)}</b><br>LAYERS <b>${D.on.length+D.off.length}</b> · MSG <b>${fmtN(D.onMsgs+D.offMsgs)}</b></div><div class="mn" style="text-align:right">X-RAY / 01<br>${fmtD(Date.now())}</div>`:`<div class="mn">SUBJECT · —</div><div class="mn">X-RAY / 01</div>`}

/* ---------- 进入 / 返回 ---------- */
function toXray(){if(S.tr||!S.data)return;S.mode='xray';S.tr={dir:1,t0:performance.now(),dur:RM()?1:820};root.classList.add('lv2');
 root.querySelector('.xmem-pond').style.opacity=0;root.querySelector('.tg2').textContent='X-RAY // 07';
 renderCallouts();renderFoot();root.classList.remove('ready');setCounts(0);
 setTimeout(()=>{if(root&&S.tr&&S.tr.dir===1){S.tr=null;startScan()}},RM()?0:820)}
function toPond(){if(S.tr)return;closeSheet(true);S.zoom=null;root.classList.remove('zoom');S.scan=null;S.grow=null;root.classList.remove('ready');
 S.tr={dir:-1,t0:performance.now(),dur:RM()?1:640};root.querySelector('.tg2').textContent='HIPPOCAMPUS // 07';
 setTimeout(()=>{if(!root)return;S.tr=null;S.mode='pond';root.classList.remove('lv2');root.querySelector('.xmem-cos').innerHTML='';root.querySelector('.xmem-ft').innerHTML='';
  root.querySelector('.xmem-empty').classList.remove('on');renderPondUI();root.querySelector('.xmem-pond').style.opacity=1;root.classList.add('ready')},RM()?0:640)}
function startScan(){const D=S.data;S.grow=null;
 // 巩固：层数比上次多 → 先按旧层数画，扫完后一个光点沿脊柱爬上去，长出新的一节
 const q=[];if(D.c){if(D.on.length>S.prev.on&&S.prev.on<G.trunk.length-1)q.push({part:'on',ring:Math.min(D.on.length,G.trunk.length-1)-1});
  if(D.off.length>S.prev.off&&S.prev.off<G.tail.length-1)q.push({part:'off',ring:Math.min(D.off.length,G.tail.length-1)-1})}
 S.pendGrow=q;S.cacheKey='';
 if(RM()){S.scan=null;root.classList.add('ready');setCounts(1);finishGrow(true);return}
 S.scan={t0:performance.now(),dur:1900};root.classList.remove('ready');setTimeout(()=>root&&root.classList.add('ready'),700)}
function finishGrow(all){if(all){S.pendGrow=[];S.grow=null}const D=S.data;if(D.c)seenSet(D.id,{on:D.on.length,off:D.off.length});S.prev={on:D.on.length,off:D.off.length};S.cacheKey=''}

/* ---------- 画：X 光缓存 ---------- */
function litCounts(){const D=S.data,maxOn=G.trunk.length-1,maxOff=G.tail.length-1;let on=Math.min(D.on.length,maxOn),off=Math.min(D.off.length,maxOff);
 (S.pendGrow||[]).forEach(g=>{if(g.part==='on')on=Math.min(on,g.ring);else off=Math.min(off,g.ring)});
 if(S.grow){if(S.grow.part==='on')on=Math.min(on,S.grow.ring);else off=Math.min(off,S.grow.ring)}return {on,off}}
function xrayCache(){const lc=litCounts(),key=lc.on+'|'+lc.off+'|'+S.kx;if(S.cache&&S.cacheKey===key)return S.cache;
 const [bx0,by0,bx1,by1]=G.bbox,R=S.kx*S.dpr*1.25,u=1/(S.kx*1.25)*1.25;
 const cv=S.cache||document.createElement('canvas');cv.width=Math.ceil((bx1-bx0)*R);cv.height=Math.ceil((by1-by0)*R);const g=cv.getContext('2d');
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(R,0,0,R,-bx0*R,-by0*R);g.globalCompositeOperation='lighter';
 xHead(g,u);
 G.trunk.forEach((j,r)=>{if(r===G.trunk.length-1)return;const lit=r<lc.on;xRing(g,j,G.trunk[r+1],lit?(r===lc.on-1?1.12:.92):.3,u,true)});
 G.tail.forEach((j,r)=>{if(r===G.tail.length-1)return;const lit=r<lc.off;xRing(g,j,G.tail[r+1],lit?(r===lc.off-1?1.12:.92):.28,u,false)});
 // 尾尖
 g.lineWidth=.4*u;g.strokeStyle=W8(.4);g.beginPath();g.arc(P[G.N].x,P[G.N].y,.5,0,7);g.stroke();
 xPouch(g,u,1);
 // 颗粒
 bodyPath(g,0,G.N);g.save();g.clip();let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;g.fillStyle=W8(.09);for(let i=0;i<900;i++){const x=bx0+rnd()*(bx1-bx0),y=by0+rnd()*(by1-by0);g.fillRect(x,y,.22,.22)}g.restore();
 // 柔光：缩小再放大叠回
 const sm=document.createElement('canvas');sm.width=Math.max(1,cv.width>>3);sm.height=Math.max(1,cv.height>>3);const sg=sm.getContext('2d');sg.imageSmoothingQuality='high';sg.drawImage(cv,0,0,sm.width,sm.height);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=.75;g.imageSmoothingQuality='high';g.drawImage(sm,0,0,cv.width,cv.height);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 S.cache=cv;S.cacheKey=key;S.cacheR=R;return cv}
function drawCache(g,M,alpha,clipY){const cv=xrayCache(),[bx0,by0]=G.bbox,R=S.cacheR;
 g.save();if(clipY!=null){g.setTransform(S.dpr,0,0,S.dpr,0,0);g.beginPath();g.rect(0,clipY[0],S.W,clipY[1]-clipY[0]);g.clip()}
 setT(g,M);g.translate(bx0,by0);g.scale(1/R,1/R);g.globalAlpha=alpha;g.drawImage(cv,0,0);g.restore();g.globalAlpha=1}

/* ---------- 画：水洼里的海马（实心灰阶） ---------- */
function silCache(){if(S.sil)return S.sil;const [bx0,by0,bx1,by1]=G.bbox,R=S.kp*S.dpr*1.3,u=1/(S.kp*1.3);
 const cv=document.createElement('canvas');cv.width=Math.ceil((bx1-bx0)*R);cv.height=Math.ceil((by1-by0)*R);const g=cv.getContext('2d');g.setTransform(R,0,0,R,-bx0*R,-by0*R);
 const col=(a,l)=>`rgba(${l},${l+2},${l+5},${a})`;
 for(let i=0;i<G.N;i+=2){const j=Math.min(G.N,i+3),m=P[(i+j)>>1],gr=g.createLinearGradient(m.L.x,m.L.y,m.R.x,m.R.y);
  gr.addColorStop(0,col(1,120));gr.addColorStop(.35,col(1,92));gr.addColorStop(.8,col(1,70));gr.addColorStop(1,col(1,150));bodyPath(g,i,j);g.fillStyle=gr;g.fill()}
 g.lineCap='round';g.lineJoin='round';g.lineWidth=.9*u;g.strokeStyle=col(.9,178);edge(g,0,G.N,'R');g.stroke();g.lineWidth=.6*u;g.strokeStyle=col(.6,150);edge(g,0,G.N,'L');g.stroke();
 const rings=[...G.trunk.slice(0,-1),...G.tail.slice(1,-1)];rings.forEach(j=>{const p=P[j];g.lineWidth=.5*u;g.strokeStyle=col(.55,48);g.beginPath();g.moveTo(p.L.x,p.L.y);g.quadraticCurveTo(p.x+p.tx*(p.wf+p.wb)*.25,p.y+p.ty*(p.wf+p.wb)*.25,p.R.x,p.R.y);g.stroke()
  g.fillStyle=col(.8,190);g.beginPath();g.arc(p.R.x,p.R.y,Math.max(.3,(p.wf+p.wb)*.03),0,7);g.fill()});
 const c=G.crown;for(const [dx,dy,len] of CROWN){g.lineWidth=.8*u;g.strokeStyle=col(.95,150);g.beginPath();g.moveTo(c.x+dx*.8,c.y+.6);g.quadraticCurveTo(c.x+dx*len*.2,c.y-len*.4,c.x+dx*len*.62*.8,c.y+dy*len*.86*.8);g.stroke()}
 const o=P[G.I(5.1)];g.lineWidth=.5*u;g.strokeStyle=col(.6,50);g.beginPath();g.arc(o.x+o.nx*1.2,o.y+o.ny*1.2,5,-2.1,.8);g.stroke();
 const e=G.eye;g.fillStyle=col(1,30);g.beginPath();g.arc(e.x,e.y,1.7,0,7);g.fill();g.fillStyle=col(1,215);g.beginPath();g.arc(e.x-.45,e.y-.45,.45,0,7);g.fill();
 S.sil=cv;S.silR=R;return cv}
function silFin(g,t){const R=[];for(let k=0;k<FINR;k++)R.push(finRay(k,t*.6));g.beginPath();g.moveTo(R[0].b.x,R[0].b.y);R.forEach(r=>g.lineTo(r.tip.x,r.tip.y));for(let k=FINR-1;k>=0;k--)g.lineTo(R[k].b.x,R[k].b.y);g.closePath();
 g.fillStyle='rgba(170,174,180,.16)';g.fill();g.lineWidth=.35/S.kp;g.strokeStyle='rgba(190,194,200,.38)';R.forEach(r=>{g.beginPath();g.moveTo(r.b.x,r.b.y);g.lineTo(r.tip.x,r.tip.y);g.stroke()})}

/* ---------- 水洼：地层剖面 ---------- */
function bowlY(x){const p=S.pond,d=(x-p.cx)/p.rw;if(Math.abs(d)>=1)return p.sy;const ad=Math.abs(d),k=Math.pow(1-Math.pow(ad,2.3),.72);return p.sy+p.rh*k+Math.sin(x*.13)*1.2*k+Math.sin(x*.031+1)*3*k*(1-k)*2}
function strata(){if(S.stra)return S.stra;const p=S.pond,W=S.W,H=S.H,cv=document.createElement('canvas');cv.width=Math.round(W*S.dpr);cv.height=Math.round(H*S.dpr);
 const g=cv.getContext('2d');g.scale(S.dpr,S.dpr);let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const x0=Math.max(8,p.cx-p.rw-90),x1=Math.min(W-8,p.cx+p.rw+90),gap=6.5,NL=12;
 const rim=x=>{const d=(x-p.cx)/(p.rw+6);return Math.abs(d)>=1?0:Math.pow(1-d*d,.62)*(p.rh+6)};
 // 同心的洼形等高线（向外逐层扩大），截在地面以下，外侧接近水平的岩层
 for(let j=1;j<NL;j++){const off=j*gap,fade=Math.max(0,1-j/NL);const a=p.rw+off*1.25,b=p.rh+off;
  g.beginPath();let first=true;for(let x=x0;x<=x1;x+=2.5){const d=(x-p.cx)/a;let y;if(Math.abs(d)<1)y=p.sy+off*.15+(b-off*.15)*Math.pow(1-Math.pow(Math.abs(d),2.3),.72);else y=p.sy+off*.15;
   y=Math.max(y,p.sy+off*.15);y+=Math.sin(x*.05+j)*.8;const e=Math.min(1,Math.min(x-x0,x1-x)/70);if(first){g.moveTo(x,y);first=false}else g.lineTo(x,y)}
  const gr=g.createLinearGradient(x0,0,x1,0);const al=(j%3===0?.32:.17)*(1-.7*j/NL);gr.addColorStop(0,`rgba(220,222,226,0)`);gr.addColorStop(.16,`rgba(220,222,226,${al})`);gr.addColorStop(.84,`rgba(220,222,226,${al})`);gr.addColorStop(1,`rgba(220,222,226,0)`);
  g.strokeStyle=gr;g.lineWidth=j%3===0?.8:.5;if(j%4===2)g.setLineDash([1,3]);g.stroke();g.setLineDash([])}
 // 点阵：岩层里稀疏的颗粒
 for(let i=0;i<200;i++){const x=x0+rnd()*(x1-x0),y=p.sy+4+rnd()*(p.rh+NL*gap);if(y>bowlY(x)+NL*gap*(1-Math.abs(x-p.cx)/(x1-p.cx))+8)continue;if(y<bowlY(x)+3)continue;const gx=Math.round(x/4)*4,gy=Math.round(y/4)*4;g.fillStyle=`rgba(220,222,226,${.08+rnd()*.16})`;g.fillRect(gx,gy,1.1,1.1)}
 // 地面线与点阵草
 g.strokeStyle='rgba(230,232,236,.55)';g.lineWidth=.7;g.beginPath();g.moveTo(x0+20,p.sy);g.lineTo(p.cx-p.rw-2,p.sy);g.moveTo(p.cx+p.rw+2,p.sy);g.lineTo(x1-20,p.sy);g.stroke();
 for(let i=0;i<46;i++){const side=i%2?1:-1,x=p.cx+side*(p.rw+6+rnd()*84),h=2+rnd()*6;g.strokeStyle=`rgba(200,204,208,${.25+rnd()*.35})`;g.lineWidth=.6;g.beginPath();g.moveTo(x,p.sy);g.quadraticCurveTo(x+rnd()*2-1,p.sy-h*.6,x+rnd()*3-1.5,p.sy-h);g.stroke()}
 // 水体：极暗的灰，洼壁一道亮边
 g.beginPath();g.moveTo(p.cx-p.rw,p.sy);for(let x=p.cx-p.rw;x<=p.cx+p.rw;x+=1)g.lineTo(x,bowlY(x));g.lineTo(p.cx+p.rw,p.sy);g.closePath();
 const wg=g.createLinearGradient(0,p.sy,0,p.sy+p.rh);wg.addColorStop(0,'#151619');wg.addColorStop(1,'#0d0e10');g.fillStyle=wg;g.fill();
 g.strokeStyle='rgba(235,237,240,.42)';g.lineWidth=.7;g.beginPath();for(let x=p.cx-p.rw;x<=p.cx+p.rw+.5;x+=1){const y=bowlY(x);x===p.cx-p.rw?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
 // 洼底细沙点阵
 for(let i=0;i<120;i++){const x=p.cx-p.rw*.85+rnd()*p.rw*1.7,y=bowlY(x)-rnd()*7;g.fillStyle=`rgba(210,212,216,${.12+rnd()*.25})`;g.fillRect(Math.round(x/3)*3,y,1,1)}
 S.stra=cv;return cv}
const WEEDS=[{f:-.62,h:.5,ph:0,w:2.2},{f:-.4,h:.78,ph:1.3,w:2.6},{f:.5,h:.62,ph:2.1,w:2.3},{f:.68,h:.36,ph:.7,w:1.8}];
function pondSway(f,y,t){if(RM())return 0;return Math.sin(t*.75+f*3)*1.0}
function weedPts(wd,t){const p=S.pond,bx=p.cx+wd.f*p.rw,by=bowlY(bx)-1,H=(by-p.sy)*wd.h,pts=[];
 for(let i=0;i<=22;i++){const q=i/22,amp=RM()?0:(6*q*q+1.5*q)*Math.sin(t*.8+wd.ph-q*2.2);pts.push({x:bx+amp+Math.sin(q*9+wd.ph)*1.2,y:by-H*q,q})}return pts}
function drawWeed(g,pts,w,alpha){g.lineCap='round';for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];g.lineWidth=w*(1-b.q*.75);g.strokeStyle=`rgba(190,194,198,${alpha*(.55-.25*b.q)})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
 for(let i=3;i<pts.length-1;i+=2){const a=pts[i],s=i%4<2?1:-1,L=(7+9*(1-a.q))*(.8+.2*Math.sin(i*1.7)),b=pts[Math.min(pts.length-1,i+2)],sw=(b.x-a.x)*1.4;g.lineWidth=.9*(1-a.q*.5);g.strokeStyle=`rgba(190,194,198,${alpha*.3})`;g.beginPath();g.moveTo(a.x,a.y);g.bezierCurveTo(a.x+s*L*.5,a.y-L*.1,a.x+s*L*.8+sw,a.y-L*.5,a.x+s*L*.55+sw,a.y-L*.95);g.stroke()}}
function spawnBubble(burst){const p=S.pond;if(S.bub.length>7)return;const M=pondM((performance.now()-S.t0)/1000);const from=burst||Math.random()<.55?ap(M,P[0].x+1,P[0].y-1):{x:p.cx+(Math.random()-.5)*p.rw*1.2,y:p.sy+p.rh*.8};
 S.bub.push({x:from.x,y:from.y,r:.8+Math.random()*1.4,v:10+Math.random()*9,ph:Math.random()*6,a:0})}
function drawPond(g,t,dt,alpha,M,B){const p=S.pond;setT(g,B);g.globalAlpha=alpha;g.drawImage(strata(),0,0,S.W,S.H);
 // 水草（海马握着的那根在 hold 位置几乎不动）
 const hold={f:G.curl,M};WEEDS.forEach(w=>drawWeed(g,weedPts(w,t),w.w,alpha));
 const hx=ap(M,G.curl.x,G.curl.y),by=bowlY(hx.x)-1;g.lineCap='round';
 const stemTop=hx.y-28;for(let i=0;i<16;i++){const q0=i/16,q1=(i+1)/16,y0=by+(stemTop-by)*q0,y1=by+(stemTop-by)*q1,sw=q=>RM()?0:Math.sin(t*.7-q*2)*Math.max(0,q-.62)*7;
  g.lineWidth=2*(1-q1*.6);g.strokeStyle=`rgba(190,194,198,${alpha*(.5-.2*q1)})`;g.beginPath();g.moveTo(hx.x+sw(q0)+(1-q0)*2,y0);g.lineTo(hx.x+sw(q1)+(1-q1)*2,y1);g.stroke()}
 // 水面：细线 + 气泡碎开的涟漪
 g.lineWidth=.7;g.strokeStyle=`rgba(236,238,242,${.7*alpha})`;g.beginPath();for(let x=p.cx-p.rw;x<=p.cx+p.rw;x+=2){let y=p.sy+(RM()?0:Math.sin(x*.09+t*1.4)*.5);for(const r of S.rip){const d=Math.abs(x-r.x),age=r.t;if(d<age*26+3)y-=Math.sin((d-age*26)*.5)*Math.max(0,1.3-age)*.9*Math.exp(-d*.04)}x===p.cx-p.rw?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
 for(let i=S.rip.length-1;i>=0;i--){const r=S.rip[i];r.t+=dt;if(r.t>1.6){S.rip.splice(i,1);continue}g.strokeStyle=`rgba(230,232,236,${(1-r.t/1.6)*.45*alpha})`;g.lineWidth=.6;g.setLineDash([1,2]);g.beginPath();g.ellipse(r.x,p.sy,4+r.t*22,1.2+r.t*2.4,0,0,7);g.stroke();g.setLineDash([])}
 // 气泡
 if(!RM()){S.nextB-=dt;if(S.nextB<=0){S.nextB=1.6+Math.random()*2.6;spawnBubble()}}
 for(let i=S.bub.length-1;i>=0;i--){const b=S.bub[i];b.y-=b.v*dt;b.ph+=dt*3;b.a=Math.min(1,b.a+dt*2);const x=b.x+Math.sin(b.ph)*1.6;
  if(b.y<=p.sy+1){S.rip.push({x,t:0});S.bub.splice(i,1);continue}g.strokeStyle=`rgba(235,237,240,${.55*b.a*alpha})`;g.lineWidth=.6;g.beginPath();g.arc(x,b.y,b.r,0,7);g.stroke();
  g.fillStyle=`rgba(255,255,255,${.6*b.a*alpha})`;g.fillRect(x-b.r*.4,b.y-b.r*.45,.8,.8)}
 g.globalAlpha=1}

/* ---------- 背景点阵 ---------- */
function particles(g,t,alpha){if(!S.dots.length){let sd=3;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<34;i++)S.dots.push({x:rnd()*S.W,y:rnd()*S.H,s:rnd()<.2?1.6:1,ph:rnd()*6,v:2+rnd()*4});
  const CH=':.-+=#';for(let c=0;c<3;c++){const cx=[.12,.8,.2][c]*S.W,cy=[.3,.52,.84][c]*S.H;for(let i=0;i<22;i++)S.ascii.push({x:Math.round((cx+(rnd()-.5)*90)/6)*6,y:Math.round((cy+(rnd()-.5)*40)/9)*9,c:CH[(rnd()*CH.length)|0],ph:rnd()*9})}}
 g.setTransform(S.dpr,0,0,S.dpr,0,0);for(const d of S.dots){const y=RM()?d.y:((d.y-t*d.v)%S.H+S.H)%S.H,gx=Math.round(d.x/5)*5,gy=Math.round(y/5)*5;
  g.fillStyle=`rgba(220,222,226,${alpha*(.12+.22*(RM()?.5:(.5+.5*Math.sin(t*.8+d.ph))))})`;g.fillRect(gx,gy,d.s,d.s)}
 if(S.mode==='xray'||S.tr){g.font='7px ui-monospace,Menlo,monospace';g.textBaseline='middle';for(const a of S.ascii){const fl=RM()?.5:.5+.5*Math.sin(t*1.3+a.ph);g.fillStyle=`rgba(220,222,226,${alpha*.13*fl})`;g.fillText(a.c,a.x,a.y)}}}

/* ---------- 注释框、引线 ---------- */
function updateOverlay(M,t){const svg=root.querySelector('.xmem-ov');if(S.mode!=='xray'||!S.cos||S.tr){svg.style.opacity=0;return}svg.style.opacity=1;
 let ln='',bx='',sq='';const box=(x,y,s,full)=>{const h=s/2;bx+=`M${x-h} ${y-h}h${s}v${s}h${-s}Z`;const q=full?3.6:3;for(const [cx,cy] of [[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]])sq+=`M${cx-q/2} ${cy-q/2}h${q}v${q}h${-q}Z`};
 const fin=finTip(t);const ready=root.classList.contains('ready');
 S.cos.forEach((c,i)=>{const a=c.k==='kw'?ap(M,fin.x,fin.y):ap(M,c.a.x,c.a.y);c.sx=a.x;c.sy=a.y;
  const zoomed=S.zoom&&S.zoom.i===i;let s=c.k==='pouch'||c.k==='on'?20:16;
  if(zoomed){const p=Math.min(1,(performance.now()-S.zoom.t0)/(S.zoom.dur||480)),e=eio(S.zoom.out?1-p:p);s=s+e*(Math.min(S.W*.6,S.H*.15)-s);box(a.x,a.y,s,true);return}
  if(!ready||S.zoom)return;box(a.x,a.y,s);
  const el=c.el;if(!el)return;const r=el.getBoundingClientRect(),rr=root.getBoundingClientRect();const ly=r.top-rr.top+5,lx=c.side==='l'?r.right-rr.left+6:r.left-rr.left-6;
  const L=r.left-rr.left,Rr=r.right-rr.left,B=r.bottom-rr.top;
  if(a.x>L-8&&a.x<Rr+8&&B<a.y){ln+=`M${a.x} ${a.y-s/2}L${a.x} ${B+4}L${c.side==='l'?L:Rr} ${B+4}`;return}
  const cx=a.x+(c.side==='l'?-s/2:s/2),cy=a.y+(ly<a.y?-s/2:s/2),ex=c.side==='l'?lx+14:lx-14;
  ln+=`M${cx} ${cy}L${ex} ${ly}L${lx} ${ly}`});
 svg.querySelector('.ln').setAttribute('d',ln);svg.querySelector('.bx').setAttribute('d',bx);svg.querySelector('.sq').setAttribute('d',sq)}
function finTip(t){const r=finRay(FINR>>1,t);return r.tip}

/* ---------- 主循环 ---------- */
let last=0;
function loop(now){if(!root)return;S.raf=requestAnimationFrame(loop);
 if(document.hidden)return;
 const t=(now-S.t0)/1000,dt=last?Math.min(.05,(now-last)/1000):.016;last=now;const g=S.g;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S.cv.width,S.cv.height);
 let tp=S.tr?Math.min(1,(now-S.tr.t0)/S.tr.dur):(S.mode==='xray'?1:0);if(S.tr&&S.tr.dir<0)tp=1-tp; // tp: 0=水洼 1=X光
 const showPond=S.mode==='pond'||S.tr,showX=S.mode==='xray'||S.tr;
 const Mp=pondM(t),Mx=xrayM(t);const e=eio(tp);
 if(S.mode==='xray')particles(g,t,1);
 if(false&&showPond&&e<1){// 水洼随过渡淡出并略微放大
  const zz=1+e*.6,anc=ap(Mp,46,85);drawPondScene(g,t,dt,1-e,Mp,[zz,0,0,zz,anc.x-zz*anc.x,anc.y-zz*anc.y])}
 if(showX&&e>0){const M=lerpM(Mp,zoomM(Mx),e);
  // 过渡中：实心海马化成 X 光
  if(S.tr){drawCache(g,M,e*.22)}
  else drawXray(g,M,t,dt)}
 if(S.mode==='xray'&&!S.tr)updateOverlay(zoomM(Mx),t);else updateOverlay(null,t)}
function lerpM(A,B,e){return A.map((v,i)=>v+(B[i]-v)*e)}
function drawSil(g,M,t,alpha){if(alpha<=0)return;const cv=silCache(),[bx0,by0]=G.bbox;g.save();setT(g,M);g.globalAlpha=alpha;g.save();g.translate(bx0,by0);g.scale(1/S.silR,1/S.silR);g.drawImage(cv,0,0);g.restore();silFin(g,t);g.restore();g.globalAlpha=1}
function drawPondScene(g,t,dt,alpha,M,B){drawPond(g,t,dt,alpha,M,B);drawSil(g,mul(B,M),t,alpha)}
function drawXray(g,M,t,dt){const now=performance.now();
 if(S.scan){const sc=S.scan,p=Math.min(1,(now-sc.t0)/sc.dur),[,by0,,by1]=G.bbox,top=ap(M,0,by0).y-8,bot=ap(M,0,by1).y+8,y=top+(bot-top)*ease(p);
  drawCache(g,M,.2);drawCache(g,M,1,[-100,y]);
  // 扫过的环节闪一下
  g.save();setT(g,M);g.globalCompositeOperation='lighter';
  const flash=(j)=>{const q=P[j],sy=ap(M,q.x,q.y).y,d=y-sy;if(d<0||d>46)return;const a=1-d/46;g.lineWidth=1.2/S.kx;g.strokeStyle=W8(.8*a);g.beginPath();g.moveTo(q.L.x,q.L.y);g.quadraticCurveTo(q.x+q.tx*(q.wf+q.wb)*.28,q.y+q.ty*(q.wf+q.wb)*.28,q.R.x,q.R.y);g.stroke()};
  G.trunk.forEach(flash);G.tail.forEach(flash);g.restore();
  // 扫描线
  g.setTransform(S.dpr,0,0,S.dpr,0,0);const lg=g.createLinearGradient(0,y-26,0,y+2);lg.addColorStop(0,'rgba(236,238,242,0)');lg.addColorStop(1,'rgba(236,238,242,.07)');g.fillStyle=lg;g.fillRect(0,y-26,S.W,28);
  g.fillStyle='rgba(240,242,245,.7)';g.fillRect(0,y,S.W,.6);for(let x=6;x<S.W;x+=6){if(Math.sin(x*12.9+now*.01)>.55)g.fillRect(x,y-2,1,1)}
  g.font='7px ui-monospace,Menlo,monospace';g.fillStyle='rgba(236,238,242,.6)';g.fillText(`SCAN ${String(Math.round(p*100)).padStart(3,'0')}%`,S.W-62,y-6);
  setCounts(p);
  if(p>=1){S.scan=null;setCounts(1);nextGrow()}}
 else drawCache(g,M,1);
 // 背鳍和胸鳍
 g.save();setT(g,M);g.globalCompositeOperation='lighter';const sa=S.scan?.4:1;xFin(g,t,1/S.kx,sa);xPect(g,t,1/S.kx,sa);
 // 巩固动画
 if(S.grow){const gr=S.grow,p=(now-gr.t0)/1000,arr=gr.part==='on'?G.trunk:G.tail,j0=arr[gr.ring],j1=arr[gr.ring+1],mid=(j0+j1)>>1;
  if(p<1.3){const f=eio(p/1.3),k=Math.round(G.N+(mid-G.N)*f),v=P[Math.max(0,Math.min(G.N,k))].V;
   const rg=g.createRadialGradient(v.x,v.y,0,v.x,v.y,3.2);rg.addColorStop(0,W8(.95));rg.addColorStop(1,W8(0));g.fillStyle=rg;g.beginPath();g.arc(v.x,v.y,3.2,0,7);g.fill();
   g.lineWidth=.6/S.kx;g.strokeStyle=W8(.35);g.beginPath();for(let i=G.N;i>=k;i-=1){const q=P[i].V;i===G.N?g.moveTo(q.x,q.y):g.lineTo(q.x,q.y)}g.stroke()}
  else if(p<2.3){const f=ease((p-1.3)/1),c=P[mid];g.translate(c.x,c.y);g.scale(.3+.7*f,.3+.7*f);g.translate(-c.x,-c.y);xRing(g,j0,j1,1.1*f+.2*(1-f)*Math.sin(p*30),1/S.kx,gr.part==='on')}
  else{S.grow=null;S.cacheKey='';nextGrow()}}
 g.restore()}
function nextGrow(){const q=S.pendGrow||[];if(!q.length){finishGrow();return}const n=q.shift();S.grow={...n,t0:performance.now()}}

/* ---------- 手势：左右滑换角色、点海马进入 ---------- */
function bindGestures(){const cv=S.cv;let st=null;
 const down=(x,y)=>{st={x,y,t:performance.now(),m:0}};
 const move=(x,y)=>{if(st)st.m=Math.max(st.m,Math.hypot(x-st.x,y-st.y))};
 const up=(x,y)=>{if(!st||!root)return;const dx=x-st.x,dy=y-st.y,r=root.getBoundingClientRect(),lx=x-r.left,ly=y-r.top;const s=st;st=null;
  if(Math.abs(dx)>46&&Math.abs(dy)<60){if(S.mode==='pond')switchChar(dx<0?1:-1);return}
  if(s.m>10||S.tr)return;
  if(S.mode==='pond'){const hb=S.pd&&S.pd.hsBox;if(hb&&lx>hb[0]-20&&lx<hb[0]+hb[2]+20&&ly>hb[1]-20&&ly<hb[1]+hb[3]+20){if(!S.data.c){toast('还没有角色，先去档案里创建一个');return}toXray()}}
  else if(S.mode==='xray'&&S.cos&&!S.sheet){// 点到身体部位也能打开最近的注释
   let best=-1,bd=40;S.cos.forEach((c,i)=>{const d=Math.hypot(lx-c.sx,ly-c.sy);if(d<bd){bd=d;best=i}});if(best>=0)openCallout(best)}};
 cv.addEventListener('touchstart',e=>{const t=e.touches[0];down(t.clientX,t.clientY)},{passive:true});
 cv.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY)},{passive:true});
 cv.addEventListener('touchend',e=>{const t=e.changedTouches[0];up(t.clientX,t.clientY);e.preventDefault()},{passive:false});
 cv.addEventListener('mousedown',e=>down(e.clientX,e.clientY));cv.addEventListener('mousemove',e=>move(e.clientX,e.clientY));cv.addEventListener('mouseup',e=>up(e.clientX,e.clientY));
 // 水洼信息区也能左右滑
 const pn=root.querySelector('.xmem-pond');pn.addEventListener('touchstart',e=>{const t=e.touches[0];down(t.clientX,t.clientY)},{passive:true});pn.addEventListener('touchend',e=>{const t=e.changedTouches[0];up(t.clientX,t.clientY)},{passive:true})}

/* ---------- 注释 → 列表 ---------- */
function openCallout(i){if(S.zoom||S.sheet||S.scan)return;const c=S.cos[i];const fin=finTip((performance.now()-S.t0)/1000);const a=c.k==='kw'?fin:c.a;
 S.zoom={i,ax:a.x,ay:a.y,t0:performance.now(),dur:RM()?1:520};root.classList.add('zoom');
 setTimeout(()=>{if(root&&S.zoom)openSheet(c.k)},RM()?0:430)}
function openSheet(k){S.sheet={k,edit:null,del:null,kw:null};renderSheet();root.classList.add('shon');requestAnimationFrame(()=>root.querySelector('.xmem-sh').classList.add('on'))}
function closeSheet(inst){const sh=root&&root.querySelector('.xmem-sh');if(!sh||!S.sheet)return;S.sheet=null;sh.classList.remove('on');root.classList.remove('shon');
 if(S.zoom){S.zoom={...S.zoom,out:true,t0:performance.now(),dur:inst||RM()?1:460};setTimeout(()=>{if(!root)return;S.zoom=null;root.classList.remove('zoom')},inst||RM()?0:470)}}
const X='<svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
function renderSheet(){const sh=root.querySelector('.xmem-sh'),st=S.sheet;if(!st)return;const D=S.data,c=D.c;
 const pinned=t=>c&&Array.isArray(c.memories)&&c.memories.some(m=>(typeof m==='string'?m:m&&m.text)===t);
 const item=(id,meta,meta2,text,acts,muted)=>{const ed=st.edit===id;return `<div class="it" data-id="${E(id)}"><div class="m"><span class="mn">${meta}</span><span class="mn">${meta2||''}</span></div>${ed?`<textarea>${E(text)}</textarea>`:`<p class="${muted?'u':''}">${E(text)}</p>`}
  ${acts.length?`<div class="ac">${ed?'<button data-a="save" class="on">保存 SAVE</button><button data-a="cancel">取消</button>':acts.map(a=>`<button data-a="${a[0]}" class="${a[2]||''}">${a[1]}</button>`).join('')}</div>`:''}</div>`};
 const onActs=x=>[['pin',pinned(x.text)?'已铭记':'铭记 PIN',pinned(x.text)?'on':''],['edit','编辑'],['del',st.del==='on:'+x.id?'再点一次删除':'删除',st.del==='on:'+x.id?'warn':'']];
 const offActs=s=>[['pin',pinned(s.sum)?'已铭记':'铭记 PIN',pinned(s.sum)?'on':''],['edit','编辑'],['del',st.del==='off:'+s.id?'再点一次删除':'删除摘要',st.del==='off:'+s.id?'warn':'']];
 const onItem=(x,i)=>item('on:'+x.id,`L.${pad(i+1)} · ${fmtD(x.t)}`,`${x.count||0} MSG`,x.text,onActs(x));
 const offItem=(s,i)=>item('off:'+s.id,`L.${pad(i+1)} · ${E(String(s.start||'').slice(0,10).replace(/-/g,'.'))}`,`${(s.msgs||[]).length} MSG`,s.sum,offActs(s));
 let hd='',body='';const none=t=>`<div class="none">${t}</div>`;
 if(st.k==='pin'){hd=['object (01) · CORONET','头冠 · 铭记',`${D.pins.length} PINNED · 与档案「记忆碎片」同步`];
  body=D.pins.length?D.pins.map(p=>item('pin:'+p.i,`N° ${pad(p.i+1)}`,'',p.text,[['edit','编辑'],['del',st.del==='pin:'+p.i?'再点一次移出':'移出铭记',st.del==='pin:'+p.i?'warn':'']])).join(''):none('还没有铭记的记忆<br>在其他记忆上点「铭记」就会放到这里')}
 else if(st.k==='eye'){const L=D.latest;hd=['object (02) · OCULUS','眼 · 近期','LATEST LAYER'];
  body=L?(L.src==='on'?onItem(L.ref,L.n-1):offItem(L.ref,L.n-1))+`<div class="sec">${L.src==='on'?'ONLINE · 线上记忆层':'OFFLINE · 线下摘要'}</div>`:none('还没有记忆层')}
 else if(st.k==='on'){hd=['object (04) · TRUNK','躯干环节 · 线上',`${D.on.length} LAYERS · ${fmtN(D.onMsgs)} MSG`];
  body=D.on.length?D.on.map((x,i)=>[x,i]).reverse().map(([x,i])=>onItem(x,i)).join(''):none('还没有线上记忆层<br>在聊天设置里打开「记忆总结」')}
 else if(st.k==='off'){hd=['object (06) · CAUDA','卷尾 · 线下',`${D.off.length} LAYERS · ${D.offAll.length} SESSIONS · ${fmtN(D.offMsgs)} MSG`];
  body=D.offAll.length?D.offAll.slice().reverse().map(s=>s.sum&&String(s.sum).trim()?offItem(s,D.off.indexOf(s)):item('off:'+s.id,`${E(String(s.start||'').slice(0,10).replace(/-/g,'.'))}`,`${(s.msgs||[]).length} MSG`,'这一次线下还没有摘要',[],true)).join(''):none('还没有线下记录')}
 else if(st.k==='kw'){hd=['object (03) · PINNA DORSALIS','背鳍 · 关键词',`${D.kw.length} KEYWORDS`];
  const all=[...D.on.map((x,i)=>({x,i,t:'on'})),...D.off.map((s,i)=>({x:s,i,t:'off'}))];const hit=st.kw?all.filter(o=>(o.t==='on'?o.x.text:o.x.sum).includes(st.kw)):[];
  body=D.kw.length?`<div class="chips">${D.kw.map(([w,n])=>`<button data-kw="${E(w)}" class="${st.kw===w?'on':''}">${E(w)}<i>${n}</i></button>`).join('')}</div>`+(st.kw?`<div class="sec">含「${E(st.kw)}」的记忆 · ${hit.length}</div>`+hit.map(o=>o.t==='on'?onItem(o.x,o.i):offItem(o.x,o.i)).join(''):'<div class="sec">轻点关键词，看它出现在哪些记忆里</div>'):none('记忆还太少，提不出关键词')}
 else if(st.k==='pouch'){hd=['object (05) · MARSUPIUM','腹袋 · 未总结',`ON ${fmtN(D.pendOn.length)} · OFF ${fmtN(D.pendOff)} · 等待下一次总结`];
  const recent=D.pendOn.slice(-40).reverse();
  body=(recent.length?`<div class="sec">线上 · 最近 ${recent.length} 条</div>`+recent.map(m=>item('m:'+m.id,m.role==='user'?'ME':E(D.name).toUpperCase(),m.time?E(String(m.time).slice(0,16)):'',String(m.text||m.content||(m.type?'['+m.type+']':'')).slice(0,220),[],m.role==='user')).join(''):'')
   +(D.pendOff?`<div class="sec">线下 · 未摘要 ${fmtN(D.pendOff)} 条</div>`:'')+(!recent.length&&!D.pendOff?none('没有待总结的内容'):'')}
 sh.innerHTML=`<div class="hd"><div><span class="mn">${hd[0]}</span><b>${hd[1]}</b><small class="mn">${hd[2]}</small></div><button class="x" aria-label="关闭">${X}</button></div><div class="ls">${body}</div>`;
 sh.querySelector('.x').onclick=()=>closeSheet();
 sh.querySelectorAll('[data-kw]').forEach(b=>b.onclick=()=>{st.kw=st.kw===b.dataset.kw?null:b.dataset.kw;renderSheet()});
 sh.querySelectorAll('.it [data-a]').forEach(b=>b.onclick=()=>act(b.closest('.it').dataset.id,b.dataset.a,b.closest('.it')))}
function findRef(id){const D=S.data,[t,k]=[id.slice(0,id.indexOf(':')),id.slice(id.indexOf(':')+1)];
 if(t==='on')return {t,x:D.on.find(x=>String(x.id)===k)};if(t==='off')return {t,x:D.offAll.find(s=>String(s.id)===k)};if(t==='pin')return {t,i:+k};return {t}}
function act(id,a,el){const st=S.sheet,D=S.data,c=D.c,r=findRef(id);if(!c)return;
 const text=r.t==='on'?r.x&&r.x.text:r.t==='off'?r.x&&r.x.sum:r.t==='pin'?(D.pins.find(p=>p.i===r.i)||{}).text:'';
 if(a==='edit'){st.edit=id;st.del=null;renderSheet();const ta=root.querySelector('.xmem-sh textarea');ta&&ta.focus();return}
 if(a==='cancel'){st.edit=null;renderSheet();return}
 if(a==='save'){const v=(el.querySelector('textarea').value||'').trim();if(!v){toast('内容不能为空');return}
  if(r.t==='on'&&r.x)r.x.text=v;else if(r.t==='off'&&r.x)r.x.sum=v;else if(r.t==='pin'){const m=c.memories[r.i];if(typeof m==='string')c.memories[r.i]=v;else if(m)m.text=v}
  st.edit=null;commit('已保存');return}
 if(a==='pin'){if(!text)return;c.memories=Array.isArray(c.memories)?c.memories:[];const i=c.memories.findIndex(m=>(typeof m==='string'?m:m&&m.text)===text);
  if(i>-1){c.memories.splice(i,1);commit('已移出铭记')}else{c.memories.unshift(text);(c.memAt=c.memAt||{})[text]=Date.now();commit('已铭记')}return}
 if(a==='del'){if(st.del!==id){st.del=id;renderSheet();return}st.del=null;
  if(r.t==='on'){const cv=PD().chatConvo[c.id];cv.mem.list=cv.mem.list.filter(x=>x!==r.x);if(!cv.mem.list.length)cv.mem.upTo=0}
  else if(r.t==='off'&&r.x)r.x.sum='';
  else if(r.t==='pin'){const m=c.memories[r.i];c.memories.splice(r.i,1);if(c.memAt&&typeof m==='string'&&!c.memories.includes(m))delete c.memAt[m]}
  commit('已删除');return}}
function commit(msg){save();const k=S.sheet&&S.sheet.k,kw=S.sheet&&S.sheet.kw;const D0=S.data;S.data=collect(curId());
 // 编辑/删除后不重放巩固动画
 S.prev={on:S.data.on.length,off:S.data.off.length};if(S.data.c)seenSet(S.data.id,S.prev);S.cacheKey='';
 renderCallouts();renderFoot();root.classList.add('ready');if(S.sheet){S.sheet.k=k;S.sheet.kw=kw;renderSheet()}toast(msg);void D0}
window.__xmem={get S(){return S},G,toXray(){toXray()},freeze(on){if(on){S.isO&&(S.isO.dead=1);cancelAnimationFrame(S.raf);S.frozen=1}else{S.frozen=0;S.raf=requestAnimationFrame(loop)}}};
})();
