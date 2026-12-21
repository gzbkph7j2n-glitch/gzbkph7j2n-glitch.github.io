/* 角色权限（每个角色一份）：appData.rolePerms[charId]
   目前只有头像：avatar={changeUser:是否允许角色改你的头像, changeSelf:是否允许角色改自己的头像, notice:是否让角色察觉头像变化}
   用法：scRolePerms.get(charId,'avatar') → {changeUser,changeSelf,notice}
        scRolePerms.set(charId,'avatar.changeUser',true)  或  scRolePerms.set(charId,'avatar',{notice:false})
        scRolePerms.SCHEMA 给设置页渲染开关用。改动后派发 window 事件 'sc-role-perms'。 */
(function(){
'use strict';
if(window.scRolePerms)return;
const SCHEMA={avatar:{label:'头像',items:[
  {key:'notice',label:'察觉头像变化',sub:'你换了自己或对方的头像，对方下一次回复时会知道',def:true},
  {key:'changeUser',label:'允许对方换你的头像',sub:'对方可以从相册、聊天照片、表情包里挑一张给你换上',def:false},
  {key:'changeSelf',label:'允许对方换自己的头像',sub:'对方可以给自己换一张新头像',def:false}]}};
const root=()=>{if(typeof appData==='undefined')return {};if(!appData.rolePerms||typeof appData.rolePerms!=='object')appData.rolePerms={};return appData.rolePerms};
function defs(group){const g=SCHEMA[group];const o={};if(g)g.items.forEach(it=>o[it.key]=it.def);return o}
function get(charId,group){const r=root();const c=charId&&r[charId]||{};
  if(!group){const o={};Object.keys(SCHEMA).forEach(g=>o[g]=Object.assign(defs(g),c[g]||{}));return o}
  const [g,k]=String(group).split('.');const v=Object.assign(defs(g),c[g]||{});return k?!!v[k]:v}
function set(charId,path,val){if(!charId)return;const r=root();const c=r[charId]||(r[charId]={});const [g,k]=String(path).split('.');
  c[g]=Object.assign({},c[g]||{});if(k)c[g][k]=!!val;else if(val&&typeof val==='object')Object.assign(c[g],val);
  try{savePersistent()}catch(e){}
  try{window.dispatchEvent(new CustomEvent('sc-role-perms',{detail:{charId,path}}))}catch(e){}
  return get(charId,g)}
window.scRolePerms={SCHEMA,get,set,defaults:defs};
})();
