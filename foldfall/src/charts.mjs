import {width,stairs,trench,motes,chain,stepping,rocks,route} from './expedition.mjs'
import {cache,launch,rails,basin} from './lagoon.mjs'
export function control(s,k,base){
 if(s.lake&&k==='freeze')return '锁影'
 if(s.lake&&k==='echo')return !s.parts[2]&&s.near(s.items[0],1.31)?'留影':'引路'
 if(s.garden&&k==='echo')return '引路'
 if(k==='echo'&&s.winding)return s.reverse?'顺行':'回拨'
 if(s.wet||s.hanging){
  if(k==='shift')return s.pole?'红极':'蓝极'
  if(s.hanging)return k==='jump'?'换链':base
  return ({jump:'上浮',slam:'下潜',echo:'寻宝',e:s.cells.every(t=>t===1)?'互动':s.found?'磁力':'开箱'})[k]||base
 }
 if(k==='e'&&s.action?.kind==='ride'&&chain(s.level,s.action.i))return '悬链'
 return base
}
export function diagram(s){
 const n=s.level,i=s.i,c=s.base
 const cyan='#00bdda',amber='#ffae38',white='#fff3cc',dark='#112c43',ink='#20465b'
 let out='<svg style="font-size:1.18px;height:min(37vh,245px)" class="chart" viewBox="-19 -12.5 38 25">'
 function disk(x,y,r,col,outline=white){out+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+outline+'" stroke-width=".116"/>'}
 function caption(x,y,word,col=white){out+='<text y="'+y+'" x="'+x+'" fill="'+col+'">'+word+'</text>'}
 function line(a,b,c,d,col){out+='<path d="M'+a+' '+b+' L'+c+' '+d+'" stroke="'+col+'" fill="none" stroke-width=".3"/>'}
 const wet=s.wet,me=wet?basin(s):{x:s.x-c.x,z:s.z-c.z}
 if(wet){
  out+='<rect x="-12" y="-10" width="24" height="20" rx="4" fill="'+ink+'"/>'
  for(let [j,r] of rails.entries()){
   line(r.x,r.z,r.end,r.z,white)
   disk(r.end,r.z,.93,s.cells[j]===1?amber:dark)
   disk(r.x+(r.end-r.x)*s.cells[j],r.z,.54,j?'#ff5265':cyan)
   caption((r.x+r.end)/2,r.z-1.56,r.name+' · 高 '+r.y)
  }
  for(let p of [cache,launch]){
   disk(p.x,p.z,.63,amber);caption(p.x,p.z+1.96,p.name)
  }
  caption(-6,8,'珊瑚礁');caption(0,11.6,'当前高度 '+me.y.toFixed(1)+'　·　同色推，异色拉',dark)
 }else if(s.rail||Math.abs(me.x)>10){
  let k=s.rail?.i??(s.x<c.x?i-1:i)
  k=Math.max(0,Math.min(3,k))
  const start=route(n,k,0)
  let last
  for(let j=0;j<=50;j++){
   let p=route(n,k,j/50),a=[(p.x-start.x)*1.26-13.2,(p.z-start.z)*.86+(k%2?-4:4)]
   if(last)line(...last,...a,ink)
   last=a
  }
  const pts=stepping(n,k)?rocks(k):s.rail?.checks?.map(g=>({...route(n,k,g.t),phase:g.side,name:({lane:g.side*s.rail.d>0?'右':'左',jump:'跳',phase:g.side?'金':'蓝',chain:g.side?'红链':'蓝链'})[g.type]}))||[]
  for(let p of pts){
   let x=(p.x-start.x)*1.26-13.2,y=(p.z-start.z)*.86+(k%2?-4:4)
   disk(x,y,1.27,p.phase?amber:cyan)
   caption(x,y+.4,p.name||(p.phase?'金':'蓝'),ink)
  }
  me.x=(s.x-start.x)*1.26-13.2;me.z=(s.z-start.z)*.86+(k%2?-4:4)
 }else{
  let pts=Array.from({length:96},(_,k)=>{let a=k*Math.PI/48,r=width(n,i,a);return r*Math.cos(a)+','+r*Math.sin(a)})
  out+='<polygon points="'+pts.join(' ')+'" fill="'+ink+'"/>'
  const cut=trench(n,i)
  if(cut)out+='<rect x="'+(-cut)+'" y="-10" width="'+cut*2+'" height="20" rx="1" fill="#71b9bc" opacity=".65"/>'
  for(let p of stairs(n,i,s.env))disk(p.x-c.x,p.z-c.z,p.r*.82,dark,p.phase==null?white:p.phase?amber:cyan)
  for(let p of s.items){
   if(n===1&&i===2&&p.j&&!s.flags[i])continue
   const x=p.x-c.x,y=p.z-c.z
   disk(x,y,1.18,p.phase==null?dark:p.phase?amber:cyan)
   caption(x,y+.38,p.name.replace('包裹','').replace('双生',''),p.phase==null?white:dark)
  }
  for(const [j,p] of motes(n,i).entries())if(!s.collected.has(i*3+j)&&Math.abs(p.x-c.x)<11)disk(p.x-c.x,p.z-c.z,.25,amber)
  if(i<4)caption(13,0,'往下一站 →',dark)
 }
 disk(me.x,me.z,.52,'#ea483d')
 line(me.x,me.z,me.x+1.33*Math.cos(s.yaw),me.z+1.33*Math.sin(s.yaw),'#ea483d')
 return out+'</svg><div class="legend">红点是你，短线指向镜头前方　·　'+s.hint+'</div>'
}
