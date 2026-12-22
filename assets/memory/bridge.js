/* 线上 / 线下 记忆互通（只做提示词注入，不多发请求）
   开关：角色档案上的 memBridge（没有这个字段 = 打开；false = 关闭，和以前一样各管各的）。
   线上 → 线下：partitionsData.chatConvo[charId].mem.list（记忆总结层），由近到远，约 1200 字。
                铭记（档案 memories）线下提示词里本来就以「角色记得的事」带上，这里不重复。
   线下 → 线上：appData.offline.sessions 里同一角色的 sum（前情摘要），由近到远，约 1200 字；
                外加线下设置里的长期记忆 longMem（它属于线下当前选中的角色，约 600 字）。
   记忆应用用 picks() 给被带上的条目打「⇄ 互通」小标记。 */
(function(){
'use strict';
const CAP=1200,CAP_LM=600;
const AD=()=>{try{return appData}catch(e){return window.__memMock||window.__offMock||{}}};
const PD=()=>AD().partitionsData||{};
const charOf=id=>(PD().archiveProfiles||[]).find(c=>c&&c.id===id)||null;
const pad=n=>String(n).padStart(2,'0');
const dOn=t=>{if(!t)return '';const d=new Date(t);return isNaN(d)?'':`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const tOff=s=>{const v=Date.parse(String(s.start||'').replace(' ','T'));return isNaN(v)?(+s.id||0):v};
function isOn(c){if(typeof c==='string')c=charOf(c);return !!c&&c.memBridge!==false}
function setOn(id,v){const c=charOf(id);if(!c)return false;c.memBridge=!!v;try{savePersistent()}catch(e){}return true}
// 按「由近到远」取，直到约 cap 字；第一条太长就截断
function take(list,cap){const out=[];let n=0;for(const x of list){const t=String(x.text||'').trim();if(!t)continue;
 if(n+t.length>cap){if(!out.length)out.push({...x,text:t.slice(0,cap)+'…'});break}out.push({...x,text:t});n+=t.length}return out}
function offlineItems(id){const off=AD().offline||{};const ss=Array.isArray(off.sessions)?off.sessions:[];
 return take(ss.filter(s=>s&&s.charId===id&&s.sum&&String(s.sum).trim()).map(s=>({id:s.id,t:tOff(s),date:String(s.start||'').slice(0,10),text:s.sum})).sort((a,b)=>b.t-a.t),CAP)}
function offlineLongMem(id){const off=AD().offline||{},st=off.set||{};const lm=String(st.longMem||'').trim();if(!lm)return '';
 const pd=PD(),L=pd.archiveProfiles||[];const owner=st.charId||pd.activeCharId||(L[0]||{}).id;
 return owner===id?(lm.length>CAP_LM?lm.slice(0,CAP_LM)+'…':lm):''}
function onlineItems(id){const cv=(PD().chatConvo||{})[id];const list=cv&&cv.mem&&Array.isArray(cv.mem.list)?cv.mem.list:[];
 return take(list.filter(x=>x&&x.text).map((x,i)=>({id:x.id,t:x.t||0,i,date:dOn(x.t),text:x.text})).sort((a,b)=>b.t-a.t||b.i-a.i),CAP)}
// 记忆应用：哪些条目正在被另一边带上
function picks(id){if(!isOn(id))return {on:new Set(),off:new Set(),longMem:false};
 return {on:new Set(onlineItems(id).map(x=>String(x.id))),off:new Set(offlineItems(id).map(x=>String(x.id))),longMem:!!offlineLongMem(id)}}
// 线上聊天的系统提示词里追加：线下发生过的事
function forOnline(id){if(!isOn(id))return '';const it=offlineItems(id),lm=offlineLongMem(id);if(!it.length&&!lm)return '';
 return `\n\n线下发生过的事（见面时）：\n下面是你们线下见面时发生的事（由近到远）。线上聊天和线下见面是同一段关系，请保持连贯：自然地记得、可以顺带提起，但不要复述或总结它们。`
  +(it.length?'\n'+it.map(x=>`· ${x.date?'['+x.date+'] ':''}${x.text}`).join('\n'):'')+(lm?`\n线下长期记忆：\n${lm}`:'')}
// 线下的系统提示词里追加：线上聊天里发生过的事
function forOffline(id){if(!isOn(id))return '';const it=onlineItems(id);if(!it.length)return '';
 return `线上聊天里发生过的事：\n下面是你们平时在手机上聊天的记忆总结（由近到远）。这次见面和线上聊天是同一段关系，请保持连贯：人物自然地记得这些，但不要复述或总结它们。\n`
  +it.map(x=>`· ${x.date?'['+x.date+'] ':''}${x.text}`).join('\n')}
window.scMemBridge={isOn,setOn,picks,forOnline,forOffline,offlineItems,onlineItems,offlineLongMem,CAP};
})();
