/* 角色包导入（设置 › 导入与导出 › 选择备份文件）
   备份文件里带 partitions.charPack 时：把一个角色连同聊天记录、聊天设置（含记忆总结层/章节）、事实卡片、铭记合并进本机数据。
   只替换这一个角色（按 profile.id）的内容，其他角色、其他聊天记录不动。和原来的整包导入并存：原处理器照常处理其他分区。
   charPack = {v:1, profile:{id,name,...,memories}, messages:[chatHistory 格式], convo:{chatConvo[id] 的字段}, facts:[memFacts 格式]} */
(function(){
'use strict';
if(typeof appData==='undefined')return;
function apply(pk){
 const pd=appData.partitionsData||(appData.partitionsData={});const p=pk&&pk.profile;if(!p||!p.id)return 0;const id=p.id;
 const chars=pd.archiveProfiles||(pd.archiveProfiles=[]);const i=chars.findIndex(c=>c&&c.id===id);
 if(i>-1)chars[i]=Object.assign({},chars[i],p);else chars.push(p);
 if(!pd.activeCharId)pd.activeCharId=id;
 const msgs=Array.isArray(pk.messages)?pk.messages.map(m=>Object.assign({},m,{charId:id})):[];
 pd.chatHistory=(pd.chatHistory||[]).filter(m=>!(m&&m.charId===id)).concat(msgs);
 if(pk.convo){pd.chatConvo=pd.chatConvo||{};pd.chatConvo[id]=Object.assign({},pd.chatConvo[id]||{},pk.convo)}
 if(Array.isArray(pk.facts)){pd.memFacts=pd.memFacts||{};pd.memFacts[id]=pk.facts}
 const sh=pd.chatShell;if(sh&&Array.isArray(sh.contacts)&&!sh.contacts.includes(id))sh.contacts.unshift(id);
 if(sh&&Array.isArray(sh.hidden))sh.hidden=sh.hidden.filter(x=>x!==id);
 if(sh&&sh.seen&&msgs.length)sh.seen[id]=msgs.reduce((a,m)=>typeof m.id==='number'&&m.id>a?m.id:a,0);/* 导入的旧记录不算未读 */
 if(sh&&sh.unread)delete sh.unread[id];
 return msgs.length}
window.scCharPack={apply};
document.addEventListener('change',e=>{const inp=e.target;if(!inp||inp.id!=='backupFileInput')return;const f=inp.files&&inp.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{let pk=null;try{pk=(JSON.parse(r.result).partitions||{}).charPack}catch(err){return}if(!pk)return;
  const n=apply(pk);try{savePersistent()}catch(err){}
  try{window.dispatchEvent(new CustomEvent('sc-convo-change',{detail:{charId:pk.profile.id}}));window.dispatchEvent(new CustomEvent('ccs:change',{detail:{key:'contacts'}}))}catch(err){}
  const msg=`已导入角色「${pk.profile.name||''}」：${n} 条消息和记忆`;
  setTimeout(()=>{const b=document.getElementById('importStatusBanner');if(b){b.className='stat ios-status-banner show ok';b.textContent=msg}try{showToast(msg)}catch(err){}},120)};
 r.readAsText(f)},true);
})();
