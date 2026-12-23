/* 栖居 · 人物 v4：公开 Q 版模型（Mint.gg，CC0，AI 生成）蒙皮到 KayKit 骨架上播放动作。
   每个造型一个 chr/m_<id>.glb（单网格 + JOINTS/WEIGHTS + webp 贴图，Meshopt 压缩，关节点在 scene.extras）
   和一张部位遮罩 chr/m_<id>_mask.png（像素值/32 = 部位号：1 头发 2 上衣 3 下装 4 鞋 5 瞳 6 皮肤 7 配饰）。
   只在用到时才下载（懒加载），同一造型多人共用几何和贴图。
   换色：着色器里按遮罩把该部位的贴图按亮度比例重着色（保留原来的明暗、褶皱和高光），色板第 0 格＝原色。
   骨架：clone chr/rig.glb，按每个造型的关节点把骨头摆到模型的姿势再绑定（bind pose＝模型原姿势），
   动作只用旋转轨道 + 按腿长缩放的骨盆位移，所以各造型保持原比例。
   新造型的生产流程见 /workspace/work/chibi/v4/pipeline/README.md，加好后在下面 MODELS 里登记一行。
   【接口不变】new Avatar(W,clips,outfit) .root .height .walkSpeed .reach .sitBack .set .play .update .pelvis .head .dispose；OUT、CLIPS、defaultOutfit */
import * as THREE from 'three';
import {clone as skClone} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
/* 造型登记（regions＝这个模型能换色的部位；orig＝各部位原色，色板第 0 格的预览） */
export const MODELS=[{"id":"hoodie","name":"连帽卫衣女孩","g":"F","regions":["hair","top","bottom","shoes","eyes","skin"],"orig":{"hair":"#212328","top":"#bc92d3","bottom":"#0f1116","shoes":"#eef0f6","eyes":"#1c1a19","skin":"#f2bfb3"}},{"id":"maid","name":"女仆","g":"F","regions":["hair","top","bottom","shoes","eyes","skin","acc"],"orig":{"hair":"#3c4146","top":"#292d31","bottom":"#313234","shoes":"#161819","eyes":"#4a3936","skin":"#f3cbbc","acc":"#dfe2e5"}},{"id":"boy","name":"卫衣男孩","g":"M","regions":["hair","top","bottom","shoes","eyes","skin","acc"],"orig":{"hair":"#36383e","top":"#d42938","bottom":"#696565","shoes":"#ece3e0","eyes":"#141416","skin":"#f1b39e","acc":"#eadad8"}},{"id":"cat","name":"猫耳斗篷","g":"F","regions":["hair","top","shoes","eyes","skin","acc"],"orig":{"hair":"#edf2f8","top":"#a2c6de","shoes":"#a0c8e0","eyes":"#98bfd3","skin":"#f3cabf","acc":"#dfe4ee"}},{"id":"magic","name":"魔法少女","g":"F","regions":["hair","top","bottom","shoes","eyes","skin","acc"],"orig":{"hair":"#f5bb49","top":"#4fcaaa","bottom":"#93d6cc","shoes":"#d9e6f1","eyes":"#6e8cd5","skin":"#f8c4ac","acc":"#dbe7eb"}},{"id":"key","name":"雨衣挂件","g":"F","regions":["hair","top","eyes","skin"],"orig":{"hair":"#ee92b6","top":"#f5c66b","eyes":"#e16f78","skin":"#f5bdac"}},{"id":"girl2","name":"小黄裙","g":"F","regions":["hair","top","bottom","shoes","eyes","skin","acc"],"orig":{"hair":"#68443a","top":"#efda8d","bottom":"#efd88b","shoes":"#e0adab","eyes":"#48436c","skin":"#f1c8a6","acc":"#eb4047"}},{"id":"boy2","name":"背带裤男孩","g":"M","regions":["hair","top","bottom","shoes","eyes","skin","acc"],"orig":{"hair":"#825a52","top":"#7dc7f1","bottom":"#7fbd60","shoes":"#dbe3e8","eyes":"#200f0a","skin":"#ecb8a5","acc":"#9bc7dc"}}];
const MID=MODELS.map(m=>m.id);
const ORIG=[['原色',null]];
export const OUT={
 model:MODELS.map(m=>[m.id,m.name]),
 skin:ORIG.concat([['瓷白','#fbe6da'],['暖白','#f6d8c4'],['自然','#eec3a5'],['小麦','#d9a57f'],['蜜棕','#b07c58'],['深棕','#7d5139']]),
 hairC:ORIG.concat([['乌黑','#2a2627'],['深棕','#4a3427'],['栗棕','#7b5540'],['奶茶','#b48a6a'],['奶金','#e6cf9e'],['银灰','#cfcfd2'],['雾粉','#e9bfd0'],['香芋','#cdbbe3'],['雾蓝','#9fb3cf'],['薄荷','#a9d6c4']]),
 eye:ORIG.concat([['墨黑','#1d1d22'],['深褐','#5a3a26'],['琥珀','#b07a35'],['灰蓝','#5a7a99'],['墨绿','#3f7a5c'],['湖蓝','#3aa6b0'],['紫罗兰','#8a6cc0'],['樱粉','#d07a95']]),
 pal:{top:ORIG.concat([['奶白','#f4efe6'],['燕麦','#e3d3bb'],['雾灰','#c5c6c3'],['炭灰','#5d5f63'],['藏青','#47546c'],['雾蓝','#a9c0da'],['樱粉','#f3c6cc'],['奶黄','#f5df98'],['抹茶','#b6cd9b'],['香芋','#cbbbe0'],['杏橙','#f2b98f'],['番茄红','#d9474f'],['墨黑','#2e2e31']]),
  bottom:ORIG.concat([['牛仔蓝','#6f8ab3'],['浅牛仔','#a9bcd6'],['卡其','#d0b893'],['炭灰','#57585c'],['墨黑','#2b2b2d'],['奶白','#f0ebe0'],['樱粉','#efc3c7'],['抹茶','#adc296'],['藏青','#3f4a66']]),
  shoes:ORIG.concat([['奶白','#f6f3ee'],['墨黑','#2e2e2f'],['深棕','#74533f'],['烟灰','#9a9a97'],['樱粉','#f2c3c7'],['奶黄','#f2da97'],['雾蓝','#a8c2e6']]),
  acc:ORIG.concat([['奶白','#f6f2ea'],['奶黄','#f6dc7a'],['樱粉','#f2b3c0'],['薄荷','#a9dcc8'],['雾蓝','#a8c2e6'],['香芋','#cbbbe0'],['墨黑','#2e2e31']])}
};
/* 部位 → [部位号, 搭配字段, 色板] */
export const REGIONS={hair:[1,'hc',OUT.hairC,'发色'],top:[2,'topC',OUT.pal.top,'衣服'],bottom:[3,'botC',OUT.pal.bottom,'裤 / 裙'],shoes:[4,'shoeC',OUT.pal.shoes,'鞋'],eyes:[5,'eye',OUT.eye,'瞳色'],skin:[6,'skin',OUT.skin,'肤色'],acc:[7,'accC',OUT.pal.acc,'配饰']};
const CK=['hc','topC','botC','shoeC','eye','skin','accC'];
export function defaultOutfit(seed,g){seed=(seed>>>0)||7;const r=k=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>16)%k};r(2);r(2);g=g||(r(2)?'F':'M');
 const L=MODELS.filter(m=>m.g===g);const md=(L.length?L:MODELS)[r(L.length||MODELS.length)].id;
 const pick=(list,p)=>r(100)<p?1+r(list.length-1):0;
 return {v:4,model:md,g,h:1,hc:pick(OUT.hairC,25),topC:pick(OUT.pal.top,45),botC:pick(OUT.pal.bottom,30),shoeC:0,eye:0,skin:0,accC:0}}
/* 旧存档（v1–v3：top/hair/颜色下标都是旧色板的）→ 映射到一个默认造型、颜色回到原色；身高保留 */
function norm(o,seed){o=o&&typeof o==='object'?o:{};
 if(!MID.includes(o.model)){const g=o.g==='M'?'M':'F';const md=g==='M'?'boy':o.top==='maid'?'maid':o.top==='pjs'||o.top==='dress'?'cat':'hoodie';
  const d=defaultOutfit(seed||1,g);o={...d,model:MID.includes(md)?md:d.model,g,h:o.h||1,hc:0,topC:0,botC:0,shoeC:0,eye:0,skin:0,accC:0}}
 const n={v:4,model:o.model,g:o.g==='M'?'M':'F',h:Math.max(.9,Math.min(1.1,+o.h||1))};
 const pl={hc:OUT.hairC,topC:OUT.pal.top,botC:OUT.pal.bottom,shoeC:OUT.pal.shoes,eye:OUT.eye,skin:OUT.skin,accC:OUT.pal.acc};
 CK.forEach(k=>{const v=Math.abs(o[k]|0);n[k]=v<pl[k].length?v:0});return n}
export {norm as normOutfit};
export const CLIPS={lieBack:'Idle',idle:'Idle',walk:'Walking_A',sit:'Sit_Chair_Idle',sitTalk:'Sit_Chair_Idle',cook:'Interact',water:'Use_Item',eat:'Sit_Chair_Idle',phone:'Unarmed_Idle',
 fold:'Unarmed_Idle',talk:'Idle',lie:'Lie_Idle',yes:'Cheer',no:'Idle',dance:'Cheer',kneel:'Sit_Floor_Idle',pick:'PickUp',plant:'PickUp',jog:'Running_A'};
const EAT=(globalThis.__EAT||[-1.25,0,-1.1]),LIE=(globalThis.__LIE||[.0]);
const ONCE=new Set(['yes','pick','plant']);
const MUG=new Set(['eat']);
const SITK=new Set(['sit','sitTalk','eat']);   // 这些动作用程序化坐姿（大腿水平前伸、背靠）
const LEAN=.1,SPREAD=.09;
const RIG_HIPS=.406;   // KayKit 骨架骨盆高度（骨架单位）
/* ---------- 资源：按需加载、共享 ---------- */
let URLF=p=>'assets/house/'+p;export function setAssetURL(f){URLF=f}
const LOAD=new Map();const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
function toFloat(geo,k){const a=geo.attributes[k];if(!a)return;if(a.array instanceof Float32Array&&!a.normalized)return;const s=a.itemSize,n=new Float32Array(a.count*s);
 for(let i=0;i<a.count;i++){n[i*s]=a.getX(i);if(s>1)n[i*s+1]=a.getY(i);if(s>2)n[i*s+2]=a.getZ(i);if(s>3)n[i*s+3]=a.getW(i)}geo.setAttribute(k,new THREE.BufferAttribute(n,s))}
export function loadModel(id){if(!LOAD.has(id))LOAD.set(id,(async()=>{
  const [g,mask]=await Promise.all([loader.loadAsync(URLF('chr/m_'+id+'.glb')),new THREE.TextureLoader().loadAsync(URLF('chr/m_'+id+'_mask.png'))]);
  let mesh=null;g.scene.traverse(o=>{if(o.isMesh&&!mesh)mesh=o});g.scene.updateMatrixWorld(true);
  const geo=mesh.geometry.clone();['position','normal','uv'].forEach(k=>toFloat(geo,k));geo.applyMatrix4(mesh.matrixWorld);geo.computeBoundingSphere();
  mask.minFilter=mask.magFilter=THREE.NearestFilter;mask.generateMipmaps=false;mask.flipY=false;mask.colorSpace=THREE.NoColorSpace;mask.needsUpdate=true;
  const mt=mesh.material;if(mt.map)mt.map.anisotropy=4;
  return {geo,map:mt.map,nmap:mt.normalMap,mask,meta:g.scene.userData}})());
 return LOAD.get(id)}
export function preload(ids){(ids||MID).forEach(id=>loadModel(id).catch(()=>{}))}
const CLIPC=new Map();const DROP=new Map();
function modelClip(meta,clip){const k=meta.id+'|'+clip.name;if(CLIPC.has(k))return CLIPC.get(k);const s=meta.J.hips[1]/RIG_HIPS;
 const tr=[];for(const t of clip.tracks){const [nd,pr]=t.name.split('.');if(pr==='scale')continue;
  if(pr==='position'){if(nd!=='hips'&&nd!=='root')continue;const c=t.clone();for(let i=0;i<c.values.length;i++)c.values[i]*=s;tr.push(c);continue}tr.push(t)}
 const c=new THREE.AnimationClip(clip.name,clip.duration,tr);CLIPC.set(k,c);return c}
/* 着色：按遮罩重着色 */
const REGN=8;
function makeMat(R){const m=new THREE.MeshStandardMaterial({map:R.map,normalMap:R.nmap||null,roughness:.78,metalness:0});
 const U={uMask:{value:R.mask},uRC:{value:Array.from({length:REGN},()=>new THREE.Color())},uRO:{value:new Array(REGN).fill(0)},uRL:{value:new Array(REGN).fill(.2)}};
 R.meta.regions.forEach(nm=>{const r=REGIONS[nm];if(r)U.uRL.value[r[0]]=R.meta.lref[nm]||.2});m.userData.U=U;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.fragmentShader=s.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nuniform sampler2D uMask;uniform vec3 uRC['+REGN+'];uniform float uRO['+REGN+'];uniform float uRL['+REGN+'];')
   .replace('#include <map_fragment>',`#include <map_fragment>
  { int rid=int(texture2D(uMask,vMapUv).r*255./32.+.5);
    if(rid>0&&rid<${REGN}&&uRO[rid]>.5){ float L=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)); float r=pow(L/max(uRL[rid],.004),.6);
      vec3 c=uRC[rid]*min(r,1.15); c=mix(c,vec3(1.),clamp((r-1.15)*.18,0.,.45)); diffuseColor.rgb=c; } }`)};
 m.customProgramCacheKey=()=>'chibi-recolor';return m}
const MAP={upperarm:'shoulder',lowerarm:'elbow',wrist:'wrist',hand:'hand',upperleg:'hip',lowerleg:'knee',foot:'ankle',toes:'toes'};
const CHILD={hips:'spine',spine:'chest',chest:'head',upperarml:'lowerarml',lowerarml:'wristl',wristl:'handl',upperarmr:'lowerarmr',lowerarmr:'wristr',wristr:'handr',upperlegl:'lowerlegl',lowerlegl:'footl',footl:'toesl',upperlegr:'lowerlegr',lowerlegr:'footr',footr:'toesr'};
function jointOf(J,b){if(J[b])return J[b];const m=b.match(/^(upperarm|lowerarm|wrist|hand|upperleg|lowerleg|foot|toes)([lr])$/);return m?J[MAP[m[1]]+m[2].toUpperCase()]:null}
const XA=new THREE.Vector3(1,0,0),ZA=new THREE.Vector3(0,0,1),_v3=new THREE.Vector3();const _v=new THREE.Vector3(),_v2=new THREE.Vector3(),_q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_m=new THREE.Matrix4(),UP=new THREE.Vector3(0,1,0);
export class Avatar{
 constructor(W,clips,outfit){this.W=W;this.clips=clips;this.root=new THREE.Group();this.root.name='avatar';this.walkSpeed=.78;this.reach=.76;this.sitBack=.06;
  this.height=1.25;this.meta=null;this.mesh=null;this.mat=null;this.inner=null;this.mixer=null;this.acts={};this.cur=null;this.outfit=null;this.gen=0;
  this.white=new THREE.MeshStandardMaterial({color:0xf7f4ee,roughness:.68});
  this.mug=new THREE.Group();{const m=new THREE.Mesh(new THREE.CylinderGeometry(.04,.036,.075,20,1,true),this.white);m.material.side=THREE.DoubleSide;const hd=new THREE.Mesh(new THREE.TorusGeometry(.022,.007,8,16),this.white);hd.position.set(.045,0,0);this.mug.add(m,hd);this.mug.visible=false}
  this.set(outfit)}
 set(o){o=norm(o,7);const prev=this.outfit;this.outfit=JSON.parse(JSON.stringify(o));
  if(!prev||prev.model!==o.model)this.build(o.model);else this.colors()}
 build(id){const gen=++this.gen;loadModel(id).then(R=>{if(gen!==this.gen||this.dead)return;this.mount(R)}).catch(e=>console.warn('[house] model',id,e))}
 mount(R){const want=this.cur||'idle';
  if(this.inner){this.mixer&&this.mixer.stopAllAction();this.root.remove(this.inner);this.mat&&this.mat.dispose()}
  const c=skClone(this.W.scene);c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.setScalar(1);this.inner=c;this.root.add(c);
  const B={};c.traverse(b=>{if(b.isBone||b.type==='Bone'||b.isObject3D){if(b.name&&!B[b.name])B[b.name]=b}});this.bones=B;
  const meta=this.meta=R.meta,J=meta.J;
  // 在原点、不旋转的状态下摆骨头并绑定（避免父级矩阵没更新导致的偏移）
  // 注意：存/还原用 Euler 而不是四元数——三维里转身 >90° 的四元数回写 Euler 会变成 (π, π-ry, π)，之后只改 rotation.y 就会整个人反向（背对镜头）
  const sp=this.root.position.clone(),sr=this.root.rotation.clone(),ss=this.root.scale.clone(),par=this.root.parent;if(par)par.remove(this.root);this.root.position.set(0,0,0);this.root.quaternion.identity();this.root.scale.set(1,1,1);this.root.updateMatrixWorld(true);
  // 骨头摆到模型姿势（父在前）
  c.updateMatrixWorld(true);const order=[];c.traverse(b=>{if(meta.bones.includes(b.name))order.push(b)});
  for(const b of order){const p=jointOf(J,b.name);if(!p)continue;b.parent.updateMatrixWorld(true);b.updateMatrixWorld(true);
   const pW=b.parent.matrixWorld;b.getWorldQuaternion(_q);
   const ch=CHILD[b.name];if(ch){const pc=jointOf(J,ch);const d0=UP.clone().applyQuaternion(_q).normalize();const d1=_v2.set(pc[0]-p[0],pc[1]-p[1],pc[2]-p[2]).normalize();_q.premultiply(_q2.setFromUnitVectors(d0,d1))}
   b.parent.getWorldQuaternion(_q2).invert();b.quaternion.copy(_q2.multiply(_q));
   _v.set(p[0],p[1],p[2]);_m.copy(pW).invert();_v.applyMatrix4(_m);b.position.copy(_v);b.updateMatrixWorld(true)}
  const mat=this.mat=makeMat(R);const mesh=this.mesh=new THREE.SkinnedMesh(R.geo,mat);mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=false;
  c.add(mesh);c.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(meta.bones.map(n=>B[n])));
  this.bq={};meta.bones.forEach(n=>{this.bq[n]=B[n].quaternion.clone()});c.updateMatrixWorld(true);this.hipW=B.hips.getWorldQuaternion(new THREE.Quaternion());this.hipP=B.hips.getWorldPosition(new THREE.Vector3());this.hp0=B.hips.position.clone();this.rt0=B.root?[B.root.position.clone(),B.root.quaternion.clone()]:null;
  if(par)par.add(this.root);this.root.position.copy(sp);this.root.rotation.copy(sr);this.root.scale.copy(ss);this.root.updateMatrixWorld(true);
  const hr=B.handr;if(hr){hr.add(this.mug);this.mug.position.set(0,.035,.03);this.mug.rotation.set(0,0,0)}
  this.root.traverse(m=>{m.userData.person=this.root.userData.person});
  this.mixer=new THREE.AnimationMixer(c);this.acts={};this.cur=null;this.colors();
  if(!DROP.has(meta.id))DROP.set(meta.id,this.measure());this.drop=DROP.get(meta.id);this.play(want,0)}
 /* 量一次：坐姿时骨盆骨到屁股/衣摆最低点、躺姿时骨盆到最低点（多半是后脑勺）的距离，坐下/躺下时用它贴住座面和床面 */
 measure(){const c=this.inner,m=this.mesh,g=m.geometry,P=g.attributes.position,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,n=P.count,v=new THREE.Vector3(),hp=new THREE.Vector3();const res={};
  const bn=this.meta.bones,bi=k=>bn.indexOf(k),IH=[bi('hips'),bi('spine'),bi('chest')],IL=[bi('upperlegl'),bi('upperlegr')];
  const wOf=(i,set)=>{let w=0;for(let j=0;j<4;j++)if(set.includes(SI.getComponent(i,j)))w+=SW.getComponent(i,j);return w};
  const sc=c.scale.x;c.scale.setScalar(1);this.root.updateMatrixWorld(true);
  // 坐：程序化坐姿（腿伸直）下量 骨盆→大腿/屁股底面、骨盆→后背、骨盆在根节点里的位置、大腿长
  {this.mixer.stopAllAction();const cl=this.clip('sit');if(cl){const a=this.mixer.clipAction(cl);a.reset().play();this.mixer.update(.4)}
   this.sitPose(0);c.updateMatrixWorld(true);m.skeleton.update();const inv=new THREE.Matrix4().copy(this.root.matrixWorld).invert();const B=this.bones;
   B.hips.getWorldPosition(hp).applyMatrix4(inv);const ch=new THREE.Vector3();B.chest.getWorldPosition(ch).applyMatrix4(inv);
   const k1=new THREE.Vector3(),k0=new THREE.Vector3();B.upperlegl.getWorldPosition(k0).applyMatrix4(inv);B.lowerlegl.getWorldPosition(k1).applyMatrix4(inv);
   const bot=[],back=[];
   for(let i=0;i<n;i++){const wl=wOf(i,IL),wh=wOf(i,IH);if(wl<.8&&!(wh>.75))continue;v.fromBufferAttribute(P,i);m.applyBoneTransform(i,v);v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);
    if(wl>.8&&v.z<k1.z)bot.push(v.y);else if(wh>.75&&wl<.1&&Math.abs(v.x)<.14&&v.z<hp.z+.04&&v.y<hp.y+.02&&v.y>hp.y-.1)bot.push(v.y);
    if(wh>.75&&Math.abs(v.x)<.16&&v.y>hp.y-.02&&v.y<ch.y)back.push(v.z)}
   const pct=(a,q)=>{a.sort((x,y)=>x-y);return a.length?a[Math.min(a.length-1,Math.floor(a.length*q))]:null};
   const by=pct(bot,.02),bz=pct(back,.03);
   res.sit={H:hp.toArray(),bot:by!=null?hp.y-by:.08,back:bz!=null?hp.z-bz:.08,thigh:k1.distanceTo(k0),hipZ:k0.z-hp.z};this.mixer.stopAllAction()}
  // 躺：骨盆到最低点（多半是后脑勺）
  {const cl=this.clip('lieBack');if(cl){c.rotation.x=-Math.PI/2;const a=this.mixer.clipAction(cl);a.reset().play();this.mixer.update(.4);
   this.root.updateMatrixWorld(true);m.skeleton.update();const inv=new THREE.Matrix4().copy(this.root.matrixWorld).invert();this.bones.hips.getWorldPosition(hp).applyMatrix4(inv);let mn=9;
   for(let i=0;i<n;i+=2){v.fromBufferAttribute(P,i);m.applyBoneTransform(i,v);v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);mn=Math.min(mn,v.y)}
   res.lie=mn<9?hp.y-mn:null;a.stop()}}
  c.rotation.x=0;c.scale.setScalar(sc);this.mixer.stopAllAction();return res}
 /* 程序化坐姿：躯干回到模型原姿势并略后仰（靠背），大腿水平前伸、小腿按 shin（0＝伸直向前，1＝自然下垂）弯；脚保持原姿势相对小腿 */
 rotW(b,ax,ang){b.parent.updateWorldMatrix(true,false);b.updateWorldMatrix(false,false);b.getWorldQuaternion(_q);_v.copy(ax).applyQuaternion(this.iq);_q2.setFromAxisAngle(_v,ang);_q.premultiply(_q2);b.parent.getWorldQuaternion(_q2).invert();b.quaternion.copy(_q2.multiply(_q))}
 dirW(b,d){b.parent.updateWorldMatrix(true,false);b.updateWorldMatrix(false,false);b.getWorldQuaternion(_q);const cur=_v.copy(UP).applyQuaternion(_q).normalize();const t=_v2.copy(d).normalize().applyQuaternion(this.iq);
  _q2.setFromUnitVectors(cur,t);_q.premultiply(_q2);b.parent.getWorldQuaternion(_q2).invert();b.quaternion.copy(_q2.multiply(_q))}
 sitPose(shin){const B=this.bones,Q=this.bq;if(!B||!Q)return;this.iq=this.iq||new THREE.Quaternion();this.inner.getWorldQuaternion(this.iq);
  B.hips.position.copy(this.hp0);if(this.rt0){B.root.position.copy(this.rt0[0]);B.root.quaternion.copy(this.rt0[1])}['hips','spine','chest','head','footl','footr','toesl','toesr'].forEach(k=>B[k]&&B[k].quaternion.copy(Q[k]));
  {const hb=B.hips;hb.parent.updateWorldMatrix(true,false);_q.copy(this.iq).multiply(this.hipW);hb.parent.getWorldQuaternion(_q2).invert();hb.quaternion.copy(_q2.multiply(_q));
   this.inner.updateWorldMatrix(true,false);_v.copy(this.hipP).applyMatrix4(this.inner.matrixWorld);_m.copy(hb.parent.matrixWorld).invert();hb.position.copy(_v.applyMatrix4(_m))}
  this.rotW(B.hips,XA,-LEAN);
  const th=shin*1.3;
  for(const [s,sx] of [['l',1],['r',-1]]){this.dirW(B['upperleg'+s],_v3.set(sx*SPREAD,-.02,1));B['lowerleg'+s].quaternion.copy(Q['lowerleg'+s]);this.dirW(B['lowerleg'+s],_v3.set(sx*SPREAD*.6,-Math.sin(th),Math.cos(th)))}}
 colors(){const o=this.outfit;this.height=(this.meta?this.meta.height:1.25)*(o.h||1);if(this.inner)this.inner.scale.setScalar(o.h||1);
  if(!this.mat)return;const U=this.mat.userData.U;
  for(const nm in REGIONS){const [k,key,pal]=REGIONS[nm];const e=pal[o[key]|0];if(e&&e[1]){U.uRO.value[k]=1;U.uRC.value[k].set(e[1])}else U.uRO.value[k]=0}}
 clip(k){const nm=CLIPS[k]||k;const c=this.clips[nm];return c&&this.meta?modelClip(this.meta,c):null}
 play(k,fade=.3,opt={}){const k0=k,L=k==='lie';if(!this.mixer){this.cur=k0;this._lie=L;return}
  this._lie=L;this._sit=SITK.has(k0);this.inner.rotation.x=L?-Math.PI/2:0;if(L)k='lieBack';const c=this.clip(k);if(!c)return;let a=this.acts[k];if(!a){a=this.acts[k]=this.mixer.clipAction(c);}
  if(this.cur===k0&&!opt.restart&&a.isRunning())return a;
  const prevK=this.cur,prev=prevK&&this.acts[prevK==='lie'?'lieBack':prevK];
  a.reset();a.enabled=true;a.setEffectiveWeight(1);a.timeScale=opt.ts??1;a.setLoop(ONCE.has(k)||opt.once?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=true;
  if(opt.at!=null)a.time=opt.at;
  if(prev&&prev!==a&&fade>0){a.play();prev.crossFadeTo(a,fade,false)}else{if(prev!==a)this.mixer.stopAllAction();a.play()}
  this.cur=k0;this.mug.visible=MUG.has(k0);return a}
 speed(ts){const a=this.cur&&this.acts[this.cur];if(a)a.timeScale=ts}
 update(dt){if(!this.mixer)return;this.mixer.update(dt);const B=this.bones;
  if(this._sit)this.sitPose(this.shin||0);
  if(this.cur==='eat'&&B.upperarmr){B.upperarmr.rotation.x+=EAT[0];B.upperarmr.rotation.z+=EAT[1];B.lowerarmr&&(B.lowerarmr.rotation.x+=EAT[2])}
  if(this._lie&&B.upperarml){B.upperarml.rotation.z+=LIE[0];B.upperarmr.rotation.z-=LIE[0]}
  if(B.upperarml&&(this.pose||(this._pt&&this._pt.size)))this.applyPose(this.pose,this.poseSide||1)}
 /* 合照姿势：在动画之上用骨骼方向覆盖（方向都在角色自身坐标里：+z 朝前、+x 是角色左手边、+y 朝上）；side=±1 表示双人姿势搭档在左(+1)/右(-1) */
 applyPose(k,side){const B=this.bones;if(!B)return;this.iq=this.iq||new THREE.Quaternion();this.inner.updateWorldMatrix(true,false);this.inner.getWorldQuaternion(this.iq);
  const A=(s,u,l)=>{const sx=s==='l'?1:-1;if(u&&B['upperarm'+s])this.dirW(B['upperarm'+s],_v3.set(u[0]*sx,u[1],u[2]));if(l&&B['lowerarm'+s])this.dirW(B['lowerarm'+s],_v3.set(l[0]*sx,l[1],l[2]))};
  // 没有动画轨道的骨头每帧不会被重置：先还原上一帧叠上去的倾斜，避免越叠越歪
  const PT=this._pt||(this._pt=new Map());PT.forEach((v,b)=>{if(b.quaternion.equals(v[1]))b.quaternion.copy(v[0])});PT.clear();
  const tilt=(b,ang)=>{const o=B[b];if(!o)return;const pre=o.quaternion.clone();this.rotW(o,ZA,ang);PT.set(o,[pre,o.quaternion.clone()])};
  switch(k){
   case 'wave':A('r',[.88,.42,.22],[.42,.9,.12]);break;
   case 'peace':A('r',[.5,-.15,.55],[-.25,.95,.25]);tilt('head',-.12);break;
   case 'hips':A('l',[.92,-.3,-.18],[-.55,-.7,-.05]);A('r',[.92,-.3,-.18],[-.55,-.7,-.05]);break;
   case 'fold':A('l',[.3,-.8,.4],[-.95,.08,.3]);A('r',[.3,-.8,.45],[-.95,.12,.25]);break;
   case 'cheer':A('l',[.8,.55,.2],[.55,.82,.15]);A('r',[.8,.55,.2],[.55,.82,.15]);break;
   case 'lean':tilt('spine',-.06*side);tilt('chest',-.05*side);tilt('head',-.14*side);A(side>0?'l':'r',[.15,-.98,.05],[.05,-1,.15]);break;
   case 'hand':{const s=side>0?'l':'r';A(s,[.42,-.9,.12],[.55,-.82,.15]);tilt('head',-.1*side);break}
  }}

 // 骨盆（坐下对齐座面用）：报屁股底面，这样坐下时贴着座面、不浮
 /* 坐下的落点：给座位信息（世界坐标：座面点 x,y,z、朝向 ry、靠背在座面点后方 back 米（null＝没靠背）、前沿在前方 edge 米），返回根节点该放的位置，并定好小腿弯度 */
 sitRoot(si,out){const S=this.drop&&this.drop.sit,h=this.outfit.h||1;if(!S)return null;const fx=Math.sin(si.ry),fz=Math.cos(si.ry);
  const thighF=(S.hipZ+S.thigh)*h;let hz;   // 骨盆在座面点前方多少
  if(si.back!=null)hz=-si.back+S.back*h+.01;else hz=si.edge-thighF-.03;
  hz=Math.min(hz,si.edge-S.back*h*.5);const room=si.edge-hz;this.shin=Math.max(0,Math.min(1,(thighF-room+.01)/.07));
  const H=S.H;const hx=H[0]*h,hzr=H[2]*h;   // 骨盆在根节点里的水平偏移（转到世界）
  const ox=hx*fz+hzr*fx,oz=-hx*fx+hzr*fz;
  out.set(si.x+fx*hz-ox,si.top+S.bot*h-.012-H[1]*h,si.z+fz*hz-oz);return out}
 pelvis(v){const B=this.bones;const p=B&&B.hips;if(!p||!this.meta)return v.copy(this.root.position).setY(this.root.position.y+.3);this.inner.updateMatrixWorld(true);p.getWorldPosition(v);
  const J=this.meta.J,h=this.outfit.h||1,D=this.drop||{};if(this._lie)v.y-=(D.lie??.07)*h;else v.y-=(D.sit??((J.hips[1]-J.hipL[1])+.08))*h;return v}
 head(v){const p=this.bones&&this.bones.head;if(!p||!this.meta)return v.copy(this.root.position).setY(this.root.position.y+this.height);p.getWorldPosition(v);v.y+=(this.meta.height-this.meta.J.head[1])*(this.outfit.h||1)*.9;return v}
 dispose(){this.dead=true;this.mixer&&this.mixer.stopAllAction();this.mat&&this.mat.dispose();this.white.dispose()}
}
