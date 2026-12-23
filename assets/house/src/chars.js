/* 栖居 · 人物：Quaternius Universal Base Characters + Modular Outfits（CC0），动作来自 Universal Animation Library 1/2（CC0）
   一个衣橱 glb 里有女/男两副骨架和全部部件；每个人物 = 克隆一副骨架，按搭配显示部件、换颜色。
   【可替换】house3d.src.js 只通过下面这个接口用人物，换一套模型只需重写本文件（或新建一个同接口的文件改 import）：
     new Avatar(W,clips,outfit)  W.scene 里有资源；clips = 动作名→AnimationClip
     .root（放进场景的 Group）  .height（米）  .set(outfit)  .play(name,fade,opt)  .update(dt)
     OUT（搭配面板的选项表）、CLIPS（动作名）、defaultOutfit(seed,g)
   衣橱/动作资源由 house3d.src.js 加载 chr/wardrobe.glb、chr/anim.glb。 */
import * as THREE from 'three';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';
export const OUT={
 body:[['F','女'],['M','男']],
 skin:[['瓷白',[1.3,1.22,1.16]],['暖白',[1.16,1.08,1.02]],['自然',[1,1,1]],['小麦',[.88,.78,.7]],['蜜棕',[.7,.58,.5]],['深棕',[.5,.4,.35]]],
 hair:[['long','长发'],['buns','丸子头'],['simpleparted','侧分'],['buzzedfemale','短发'],['buzzed','寸头'],['none','光头']],
 hairC:[['乌黑','#1d1b1a'],['深棕','#3b2a21'],['栗棕','#6a4630'],['蜜糖','#a2774c'],['亚麻','#cdb28a'],['银灰','#b8b8b5'],['雾粉','#c79a9b'],['墨蓝','#2b3343']],
 eye:[['琥珀',null],['深褐','#3a2a22'],['灰蓝','#6f8796'],['墨绿','#4f6650'],['浅灰','#9a9d9f']],
 top:[['peasant','长袖衬衫',['cl_peasant_body','cl_peasant_arms'],['torso','uarm','larm']],['ranger','休闲夹克',['cl_ranger_body','cl_ranger_arms'],['torso','uarm','larm']],['vest','无袖背心',['cl_peasant_body'],['torso']],['rvest','短款外套',['cl_ranger_body','cl_peasant_arms'],['torso','uarm','larm']]],
 bottom:[['peasant','直筒长裤',['cl_peasant_legs'],['hips','thigh','calf']],['ranger','工装束脚裤',['cl_ranger_legs'],['hips','thigh','calf']]],
 shoes:[['peasant','短靴',['cl_peasant_feet'],['foot']],['ranger','高帮靴',['cl_ranger_feet_boots'],['foot','calf']],['none','赤脚',[],[]]],
 // 原包是奇幻服装：护腕、披肩、护膝这类一看就是冒险装的部件不再提供；保留兜帽（像卫衣帽）和腰带
 acc:[['hood','连帽',['cl_ranger_head_hood']],['belt','腰带',['cl_ranger_body_belts']]],
 // 现代日常色：原贴图转成灰度保留布纹和褶皱，再按这里的颜色整体染色
 pal:{top:[['燕麦白','#e6dfd1'],['雾灰','#a7a8a4'],['炭灰','#4b4c4f'],['藏青','#2e3949'],['驼色','#b38e68'],['橄榄','#6b6d53'],['雾蓝','#8ea0b2'],['墨黑','#262628'],['奶咖','#c9b49a'],['砖红','#9c5a4a']],
  bottom:[['牛仔蓝','#4e6483'],['浅牛仔','#8196b0'],['卡其','#b8a281'],['炭灰','#45464a'],['墨黑','#232325'],['米白','#dcd5c7']],
  shoes:[['黑皮','#2a2a2b'],['深棕','#5a3f2f'],['米白','#e6e3dc'],['烟灰','#8a8a87']]}
};
export function defaultOutfit(seed,g){const r=k=>{seed=(seed*1103515245+12345)>>>0;return seed%k};g=g||(r(2)?'F':'M');
 return {g,h:+(.97+r(7)*.01).toFixed(2),w:1,skin:r(4),hair:g==='F'?['long','buns','simpleparted'][r(3)]:['simpleparted','buzzed'][r(2)],hc:r(6),beard:g==='M'&&r(3)===0,eye:r(5),
  top:['peasant','ranger','rvest'][r(3)],topC:r(10),bottom:['peasant','ranger'][r(2)],botC:r(6),shoes:['peasant','ranger'][r(2)],shoeC:r(4),acc:{}}}
export const CLIPS={idle:'Idle_Loop',walk:'Walk_Loop',sit:'Sitting_Idle_Loop',sitTalk:'Sitting_Talking_Loop',cook:'Interact',water:'Farm_Watering',eat:'Consume',phone:'Idle_TalkingPhone_Loop',
 fold:'Idle_FoldArms_Loop',talk:'Idle_Talking_Loop',lie:'LayToIdle',yes:'Yes',no:'Idle_No_Loop',dance:'Dance_Loop',kneel:'Fixing_Kneeling',pick:'PickUp_Table',plant:'Farm_PlantSeed',jog:'Jog_Fwd_Loop'};
const ONCE=new Set(['yes','pick']);
let REFBONES=null;
/* 衣服贴图 → 灰度（保留布纹/褶皱/缝线的明暗，去掉原来的奇幻配色），再乘上现代色 */
const GREY=new Map();
function greyMap(tex){if(!tex||!tex.image)return null;if(GREY.has(tex))return GREY.get(tex);let out=null;
 try{const im=tex.image,w=Math.min(1024,im.width||1024),h=Math.min(1024,im.height||1024);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0,w,h);
  const d=g.getImageData(0,0,w,h),a=d.data;let sum=0,n=0;for(let i=0;i<a.length;i+=4){const L=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i]=L;sum+=L;n++}const m=sum/n;
  for(let i=0;i<a.length;i+=4){const v=Math.max(70,Math.min(255,226+(a[i]-m)*.9));a[i]=a[i+1]=a[i+2]=v}g.putImageData(d,0,0);
  out=new THREE.CanvasTexture(c);out.flipY=tex.flipY;out.colorSpace=THREE.SRGBColorSpace;out.wrapS=tex.wrapS;out.wrapT=tex.wrapT;out.anisotropy=4}catch(e){out=null}
 GREY.set(tex,out);return out}
export class Avatar{
 constructor(W,clips,outfit,cwTex){this.W=W;this.clips=clips;this.cwTex=cwTex;this.root=new THREE.Group();this.root.name='avatar';this.inner=null;this.mixer=null;this.acts={};this.cur=null;this.outfit=null;this.set(outfit)}
 set(o){o=Object.assign(defaultOutfit(1,o&&o.g||'F'),o||{});const rebuild=!this.inner||!this.outfit||this.outfit.g!==o.g;this.outfit=JSON.parse(JSON.stringify(o));
  if(rebuild){if(this.inner){this.root.remove(this.inner);this.mixer&&this.mixer.stopAllAction()}
   if(!REFBONES){REFBONES=[];this.W.scene.getObjectByName('F').traverse(m=>{if(m.isSkinnedMesh&&!REFBONES.length)m.skeleton.bones.forEach(b=>REFBONES.push(b.name))})}
   const src=this.W.scene.getObjectByName(o.g);const c=skClone(src);c.position.set(0,0,0);c.rotation.set(0,0,0);
   const seen=new Set();c.traverse(m=>{if(m.isSkinnedMesh){if(!seen.has(m.skeleton)){seen.add(m.skeleton);m.skeleton.bones.forEach((b,k)=>{if(REFBONES[k])b.name=REFBONES[k]})}
     m.material=m.material.clone();m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false;m.userData.part=m.name}});
   this.inner=c;this.root.add(c);this.mixer=new THREE.AnimationMixer(c);this.acts={};this.cur=null;this.bones={};c.traverse(b=>{if(b.isBone)this.bones[b.name]=b});
   this.meshes=[];c.traverse(m=>{if(m.isSkinnedMesh)this.meshes.push(m)});this.play('idle',0)}
  this.apply()}
 apply(){const o=this.outfit,show=new Set(['eyes','brow']),hide=new Set();
  const pick=(list,id)=>list.find(x=>x[0]===id);
  const t=pick(OUT.top,o.top)||OUT.top[0],b=pick(OUT.bottom,o.bottom)||OUT.bottom[0],s=pick(OUT.shoes,o.shoes)||OUT.shoes[0];
  [t,b,s].forEach(x=>{x[2].forEach(p=>show.add(p));x[3].forEach(r=>hide.add(r))});
  OUT.acc.forEach(a=>{if(o.acc&&o.acc[a[0]])a[2].forEach(p=>show.add(p))});
  if(o.acc&&o.acc.hood)hide.add('hairlong');
  if(o.hair&&o.hair!=='none'&&!(o.acc&&o.acc.hood&&o.hair!=='buzzed'&&o.hair!=='buzzedfemale'))show.add('hair_'+o.hair);
  if(o.g==='M'&&o.beard)show.add('hair_beard');
  ['head','torso','hips','uarm','larm','hand','thigh','calf','foot'].forEach(r=>{if(!hide.has(r))show.add('body_'+r)});
  const skin=new THREE.Color(...(OUT.skin[o.skin|0]||OUT.skin[2])[1]);
  const hc=new THREE.Color((OUT.hairC[o.hc|0]||OUT.hairC[0])[1]);const hcl=hc.clone().multiplyScalar(1/.3);
  const eye=(OUT.eye[o.eye|0]||OUT.eye[0])[1];
  this.meshes.forEach(m=>{const n=m.name,base=n.replace(/_\d+$/,'');let v=show.has(n)||show.has(base)||[...show].some(s=>n.startsWith(s+'_'));if(/cl_ranger_(acc_pauldron|arms_bracer|feet_kneepads)/.test(n))v=false;m.visible=v;
   const mat=m.material;if(!mat.userData.base){mat.userData.base={map:mat.map,color:mat.color.clone()}}
   if(n.startsWith('body_'))mat.color.copy(skin);
   else if(n.startsWith('hair_')||n==='brow'){mat.color.copy(hcl);mat.roughness=.62}
   else if(n==='eyes'){if(!mat.userData.eyeU){const U=mat.userData.eyeU={uEye:{value:new THREE.Color(1,1,1)},uEyeOn:{value:0}};
     mat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      {float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));float k=smoothstep(.08,.22,mx-mn)*uEyeOn;
       float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,uEye*clamp(l*2.6,0.,1.4),k);}`).replace('void main() {','uniform vec3 uEye;uniform float uEyeOn;\nvoid main() {')};mat.customProgramCacheKey=()=>'eyeTint';mat.needsUpdate=true}
    const U=mat.userData.eyeU;U.uEyeOn.value=eye?1:0;if(eye)U.uEye.value.set(eye)}
   else if(n.startsWith('cl_')){const isTop=t[2].some(p=>n.startsWith(p)),isBot=b[2].some(p=>n.startsWith(p)),isShoe=s[2].some(p=>n.startsWith(p));
    const P=OUT.pal,c=isTop?P.top[(o.topC|0)%P.top.length]:isBot?P.bottom[(o.botC|0)%P.bottom.length]:isShoe?P.shoes[(o.shoeC|0)%P.shoes.length]:P.shoes[(o.accC|0)%P.shoes.length];
    const g=greyMap(mat.userData.base.map);mat.map=g||mat.userData.base.map;mat.color.set(g?c[1]:'#ffffff');mat.roughness=isShoe?.55:.9;mat.metalness=0;mat.needsUpdate=true}});
  // 身高与体格
  const h=Math.max(.88,Math.min(1.1,o.h||1)),w=Math.max(.9,Math.min(1.12,o.w||1));this.inner.scale.setScalar(h);
  const sp=this.bones.spine_01;if(sp){sp.scale.set(w,1,Math.sqrt(w));const nk=this.bones.neck_01;if(nk)nk.scale.set(1/w,1,1/Math.sqrt(w))}
  ['thigh_l','thigh_r'].forEach(k=>{const bn=this.bones[k];if(bn)bn.scale.set(1,1,1)});
  this.height=1.72*h}
 clip(k){const nm=CLIPS[k]||k;return this.clips[nm]}
 play(k,fade=.3,opt={}){const c=this.clip(k);if(!c)return;let a=this.acts[k];if(!a){a=this.acts[k]=this.mixer.clipAction(c);}
  if(this.cur===k&&!opt.restart)return a;
  a.reset();a.enabled=true;a.setEffectiveWeight(1);a.timeScale=opt.ts??1;a.setLoop(ONCE.has(k)||opt.once?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=true;
  if(k==='lie'){a.time=0.02;a.timeScale=0;}
  if(opt.at!=null)a.time=opt.at;
  const prev=this.cur&&this.acts[this.cur];if(prev&&fade>0){a.play();prev.crossFadeTo(a,fade,false)}else{this.mixer.stopAllAction();a.play()}
  this.cur=k;return a}
 speed(ts){const a=this.cur&&this.acts[this.cur];if(a&&this.cur!=='lie')a.timeScale=ts}
 update(dt){this.mixer&&this.mixer.update(dt)}
 pelvis(v){const p=this.bones.pelvis;if(!p)return v.set(0,0,0);this.inner.updateMatrixWorld(true);return p.getWorldPosition(v)}
 head(v){const p=this.bones.Head;if(!p)return v.copy(this.root.position).setY(this.root.position.y+1.7);return p.getWorldPosition(v)}
 dispose(){this.mixer&&this.mixer.stopAllAction();this.meshes.forEach(m=>m.material.dispose())}
}
