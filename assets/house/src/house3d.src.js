/* 栖居 · 3D 主体（打开应用时才加载）：阳光房别墅 + 3D 人物 + 走动/做事 + 布置
   three.js r170（MIT）；模型/贴图/HDRI 来自 Poly Haven（CC0）；Q 版人物与动作来自 KayKit Character Pack: Adventures（Kay Lousberg，CC0）。见 ../LICENSES.md。
   资源第一次下载后存进 Cache Storage（键带版本号），以后打开不再重新下载；关掉应用时场景留在内存里几分钟，马上再打开不用重建。 */
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {buildArch,H1,F2,TOP,HOUSE,SUN,STAIR,SUN_DOOR} from './arch.js';
import {CAT,LAYOUT,ADDABLE} from './catalog.js';
import {Grid} from './nav.js';
import {Avatar,OUT,CLIPS,defaultOutfit,MODELS,REGIONS,normOutfit,setAssetURL,loadModel} from './chars.js';
export {OUT,CAT,ADDABLE,defaultOutfit,MODELS,REGIONS,normOutfit};
const CACHE='sc-house';
let VER='h1';
async function getBuf(url){
 try{if(self.caches){const c=await caches.open(CACHE);let r=await c.match(url);if(!r){r=await fetch(url);if(!r.ok)throw new Error(r.status+' '+url);try{await c.put(url,r.clone())}catch(e){}}return await r.arrayBuffer()}}catch(e){if(/^\d/.test(e.message))throw e}
 const r=await fetch(url);if(!r.ok)throw new Error(r.status+' '+url);return r.arrayBuffer()}
async function pruneCache(){try{if(!self.caches)return;const c=await caches.open(CACHE);for(const k of await c.keys()){if(!k.url.includes('v='+VER))c.delete(k)}}catch(e){}}
const GLB=['Sofa_01','modern_arm_chair_01','mid_century_lounge_chair','Rockingchair_01','Ottoman_01','dining_chair_02','outdoor_table_chair_set_01','modern_coffee_table_01','wooden_table_02','small_wooden_table_01','side_table_01','ClassicNightstand_01','wooden_bookshelf_worn','drawer_cabinet','GothicBed_01','electric_stove','vintage_electric_kettle','tea_set_01','wooden_bowl_01','potted_plant_01','potted_plant_02','potted_plant_04','anthurium_botany_01','calathea_orbifolia_01','fern_02','planter_box_01','planter_pot_clay','ceramic_vase_03','standing_picture_frame_01','vintage_oil_lamp','watering_can_metal_01','ornate_mirror_01','modern_ceiling_lamp_01','flower_gazania'];
const TEX={parquet:['herringbone_parquet',['d','n','r'],1.6],tiles:['interior_tiles',['d','n','r'],1.2],extWall:['plastered_wall_04',['d','n'],2.4],intWall:['painted_plaster_wall',['d','n'],2.2],
 roof:['grey_roof_tiles',['d','n'],1],grass:['leafy_grass',['d','n'],1],paving:['precast_stone_paving',['d','n'],1],marble:['marble_01',['d','r'],1.4],oak:['oak_veneer_01',['d','r'],1],whiteOak:['white_oak_veneer',['d'],1],splash:['long_white_tiles',['d','n'],1]};
let WORLD=null; // 跨次打开复用
export async function mount(host,o){
 o=o||{};VER=o.ver||VER;const base=o.base||'./';
 if(WORLD&&WORLD.alive){WORLD.attach(host,o);return WORLD.api}
 const W=WORLD=await createWorld(base,o);W.attach(host,o);return W.api}
async function createWorld(base,o){
 const url=p=>base+p+(p.includes('?')?'&':'?')+'v='+VER;setAssetURL(url);
 /* ---------- 下载（带进度） ---------- */
 const list=[...GLB.map(n=>'glb/'+n+'.glb'),'chr/rig.glb','chr/anim.glb','env/day.hdr','env/night.hdr','env/day.webp','env/night.webp'];
 for(const k in TEX)TEX[k][1].forEach(m=>list.push('tex/'+TEX[k][0]+'_'+m+'.webp'));
 let done=0;const tick=()=>{done++;o.onProgress&&o.onProgress(Math.min(.99,done/list.length))};
 const bufs={};await Promise.all(list.map(async p=>{bufs[p]=await getBuf(url(p));tick()}));pruneCache();
 /* ---------- 渲染器 ---------- */
 const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 R.setPixelRatio(Math.min(devicePixelRatio||1,o.dpr||1.75));R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.92;
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(40,1,.3,300);
 const pm=new THREE.PMREMGenerator(R);
 const rgbe=new RGBELoader();const envOf=k=>{const d=rgbe.parse(bufs['env/'+k+'.hdr']);const t=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,d.type);t.colorSpace=THREE.LinearSRGBColorSpace;t.mapping=THREE.EquirectangularReflectionMapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;const e=pm.fromEquirectangular(t).texture;t.dispose();return e};
 // 照明用的环境光：用 HDRI 的天空亮度 + 暖色地面反射（避免草地把屋里染绿），背景仍是 HDRI
 const gradEnv=(stops)=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);stops.forEach(([p,col])=>gr.addColorStop(p,col));g.fillStyle=gr;g.fillRect(0,0,256,128);
  const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const e=pm.fromEquirectangular(t).texture;t.dispose();return e};
 const ENV={day:gradEnv([[0,'#e6eef7'],[.38,'#f4f1ea'],[.5,'#f3ece0'],[.62,'#d8cbb7'],[1,'#a8977f']]),night:gradEnv([[0,'#0e1422'],[.45,'#1b2130'],[.55,'#2a2420'],[1,'#17130f']]),hdrDay:envOf('day'),hdrNight:envOf('night')};
 const bmp=async(p,srgb)=>{const b=new Blob([bufs[p]],{type:'image/webp'});const im=await createImageBitmap(b,{imageOrientation:'flipY'});const t=new THREE.Texture(im);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t};
 const BG={day:await bmp('env/day.webp',true),night:await bmp('env/night.webp',true)};for(const k in BG){BG[k].mapping=THREE.EquirectangularReflectionMapping;BG[k].wrapS=THREE.RepeatWrapping}
 const T={};await Promise.all(Object.entries(TEX).map(async([k,[n,maps,rep]])=>{T[k]={};for(const m of maps){const t=await bmp('tex/'+n+'_'+m+'.webp',m==='d');t.repeat.set(1/rep,1/rep);T[k][m]=t}}));
 const std=(k,p)=>new THREE.MeshStandardMaterial(Object.assign({map:T[k].d,normalMap:T[k].n||null,roughnessMap:T[k].r||null,roughness:1},p||{}));
 const M={
  parquet:std('parquet',{roughness:.8,color:0xffffff,normalScale:new THREE.Vector2(.6,.6)}),tiles:std('tiles',{roughness:.7,color:0xfffaf2}),
  extWall:std('extWall',{roughness:.95,color:0xf6f1e8}),intWall:std('intWall',{roughness:.96,color:0xf1ece4,normalScale:new THREE.Vector2(.4,.4)}),
  roof:std('roof',{roughness:.8,color:0xffffff}),grass:std('grass',{roughness:1,color:0xffffff}),paving:std('paving',{roughness:.9,color:0xffffff}),
  marble:std('marble',{roughness:.5}),oak:std('oak',{roughness:.7,color:0xe8d6c0}),whiteOak:std('whiteOak',{roughness:.65}),splash:std('splash',{roughness:.35}),
  steel:new THREE.MeshStandardMaterial({color:0x26282a,metalness:.55,roughness:.42}),sill:new THREE.MeshStandardMaterial({color:0xe9e5de,roughness:.6}),skirt:new THREE.MeshStandardMaterial({color:0xf4f1ea,roughness:.55}),
  glass:new THREE.MeshPhysicalMaterial({color:0xf2f7f6,metalness:0,roughness:.04,transparent:true,opacity:.14,envMapIntensity:1.6,side:THREE.DoubleSide,depthWrite:false,specularIntensity:1,ior:1.5}),
  glassRoof:new THREE.MeshPhysicalMaterial({color:0xf2f7f6,metalness:0,roughness:.06,transparent:true,opacity:.1,envMapIntensity:1.4,side:THREE.DoubleSide,depthWrite:false})};
 M.glass.userData.noShadow=M.glassRoof.userData.noShadow=true;
 M.glass.envMap=M.glassRoof.envMap=null;
 // 草地边缘渐隐进 HDRI 地面
 {const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const gr=g.createRadialGradient(128,128,40,128,128,128);gr.addColorStop(0,'#fff');gr.addColorStop(.55,'#fff');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,256,256);
  const a=new THREE.CanvasTexture(c);M.grass.alphaMap=a;M.grass.transparent=true;M.grass.depthWrite=false;
  M.grass.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv).g;').replace('#include <map_fragment>','vec4 g1=texture2D(map,vMapUv),g2=texture2D(map,vMapUv*.23+vec2(.31,.17)),g3=texture2D(map,vMapUv*.061+vec2(.7,.4));diffuseColor*=mix(g1,g2,.42)*(.82+.36*g3.g);')};
  // alphaMap 用的是 uv（世界坐标/3），改成独立的 0..1：在几何体上加 uv1
 }
 const arch=buildArch(T,M);scene.add(arch.root);
 // 草地 alpha 用自己的 uv（半径映射到 0..1）
 {const gr=arch.root.getObjectByName('ground');const g=gr.geometry,p=g.attributes.position,u1=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u1[i*2]=p.getX(i)/120+.5;u1[i*2+1]=p.getZ(i)/120+.5}g.setAttribute('uv1',new THREE.BufferAttribute(u1,2));M.grass.alphaMap.channel=1;gr.renderOrder=-1}
 // 厨房：橱柜 + 大理石台面 + 白砖墙裙（几何体 + 真实贴图）
 buildKitchen(arch.G.f1,M);
 // 地毯（亚麻织纹）
 {const rug=new THREE.Mesh(new THREE.BoxGeometry(2.6,.012,1.75),new THREE.MeshStandardMaterial({color:0xd9d1c3,roughness:1,map:T.paving.d}));rug.material.map=null;rug.position.set(-3.55,.006,-3.2);rug.receiveShadow=true;arch.G.f1.add(rug)}
 /* ---------- 天空与光 ---------- */
 scene.background=BG.day;scene.backgroundRotation=new THREE.Euler(0,0,0);const sky={material:{}};
 const sun=new THREE.DirectionalLight(0xfff0dc,3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-13;sc.right=13;sc.top=13;sc.bottom=-13;sc.near=1;sc.far=60;sun.shadow.bias=-.0006;sun.shadow.normalBias=.045;sun.shadow.radius=3;
 // HDRI 太阳方位：u=.60 v=.35 → 高度角约 27°（稍抬高一点，让阳光照进阳光房）
 const sunDir=new THREE.Vector3();{const u=.60,el=.62,az=(u-.5)*Math.PI*2;sunDir.set(Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az)).normalize()}
 sun.position.copy(sunDir).multiplyScalar(30);sun.target.position.set(0,0,0);scene.add(sun,sun.target);
 const hemi=new THREE.HemisphereLight(0xfff4e6,0x6b604f,.0);scene.add(hemi);
 /* ---------- 模型 ---------- */
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 const parse=b=>new Promise((res,rej)=>loader.parse(b.slice(0),base,res,rej));
 const MODELS={};await Promise.all(GLB.map(async n=>{const g=await parse(bufs['glb/'+n+'.glb']);g.scene.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;const mt=m.material;if(mt&&mt.transparent){m.castShadow=false}if(mt&&mt.alphaTest>0){mt.side=THREE.DoubleSide;m.customDepthMaterial=null}}});MODELS[n]=g.scene}));
 const WARD=await parse(bufs['chr/rig.glb']),ANIM=await parse(bufs['chr/anim.glb']);const CLIP={};ANIM.animations.forEach(c=>{CLIP[c.name]=c});
 Object.keys(bufs).forEach(k=>delete bufs[k]);
 /* ---------- 家具实例 ---------- */
 const items=[];let uidN=1;const byUid={};
 function makeModel(id){const c=CAT[id];let src=MODELS[c.glb];if(!src)return null;let obj;
  if(c.sub){const s=src.getObjectByName(c.sub);obj=s.clone(true);const b=new THREE.Box3().setFromObject(s);const ctr=b.getCenter(new THREE.Vector3());obj.position.set(-ctr.x,-b.min.y,-ctr.z);obj.rotation.set(0,0,0);obj.updateMatrix();
   // 子物体在原文件里可能带变换：把它包一层，底面中心放到原点
   const w=new THREE.Group();const inner=s.clone(true);inner.position.copy(s.position).sub(new THREE.Vector3(ctr.x,b.min.y,ctr.z));w.add(inner);obj=w}
  else obj=src.clone(true);
  if(c.scale)obj.scale.multiplyScalar(c.scale);
  const g=new THREE.Group();g.add(obj);
  if(c.pot){const pot=MODELS.planter_pot_clay.clone(true);pot.scale.setScalar(c.pot);g.add(pot);obj.position.y+=.2*c.pot;obj.scale.setScalar(.9)}
  if(c.fill){const f=MODELS[c.fill].getObjectByName('flower_gazania_g_LOD0');if(f){for(let k=0;k<3;k++){const w=f.clone(true);const b=new THREE.Box3().setFromObject(f),ctr=b.getCenter(new THREE.Vector3());w.scale.setScalar(.58);w.position.sub(ctr.multiplyScalar(.58)).add(new THREE.Vector3(-.27+k*.27,.34,(k%2)*.06-.03));w.rotation.y=k*1.7;g.add(w)}}}
  return g}
 function addItem(d,silent){const c=CAT[d.id];if(!c)return null;const m=makeModel(d.id);if(!m)return null;const uid=d.uid||('u'+(uidN++));
  const it={uid,id:d.id,f:d.f||1,x:d.x,z:d.z,ry:d.ry||0,y:d.y,obj:m,c,on:true};m.userData.item=it;m.traverse(x=>{x.userData.item=it});
  (it.f===2?arch.G.f2:arch.G.f1).add(m);place(it);items.push(it);byUid[uid]=it;
  if(c.light)it.light=null;
  if(!silent){navDirty=true}return it}
 function place(it){const fy=it.f===2?F2:0;it.obj.position.set(it.x,fy+(it.y||0),it.z);it.obj.rotation.y=it.ry;it.obj.updateMatrixWorld(true);it.box=new THREE.Box3().setFromObject(it.obj)}
 function removeItem(it){it.obj.parent&&it.obj.parent.remove(it.obj);const i=items.indexOf(it);if(i>=0)items.splice(i,1);delete byUid[it.uid];if(it.light){it.light.parent&&it.light.parent.remove(it.light);it.light=null}navDirty=true;
  Object.keys(seatOcc).forEach(k=>{if(k.startsWith(it.uid+':'))delete seatOcc[k]})}
 function loadLayout(L){items.slice().forEach(removeItem);uidN=1;(L&&L.length?L:LAYOUT.map((d,i)=>Object.assign({uid:'d'+i},d))).forEach(d=>{const it=addItem(d,true);if(it&&/^u(\d+)$/.test(it.uid))uidN=Math.max(uidN,+it.uid.slice(1)+1)});navDirty=true}
 const layout=()=>items.map(it=>({uid:it.uid,id:it.id,f:it.f,x:+it.x.toFixed(3),z:+it.z.toFixed(3),ry:+it.ry.toFixed(3),...(it.y!=null?{y:+(+it.y).toFixed(3)}:{}),...(it.on===false?{off:1}:{})}));
 /* ---------- 寻路网格 ---------- */
 const nav={1:new Grid(-12,-9,12,13),2:new Grid(-6.2,-5.2,6.2,1.2)};let navDirty=true;
 {const g=nav[1];g.area(-11.6,-8.6,11.6,12.6,1);
  const wl=(x0,z0,x1,z1,gaps)=>{// 墙线，gaps: [[a,b]] 沿 x 或 z
   const horiz=z0===z1;let cur=horiz?Math.min(x0,x1):Math.min(z0,z1);const end=horiz?Math.max(x0,x1):Math.max(z0,z1);(gaps||[]).sort((p,q)=>p[0]-q[0]).forEach(([a,b])=>{if(a>cur)horiz?g.seg(cur,z0,a,z0,.36):g.seg(x0,cur,x0,a,.36);cur=b});if(end>cur)horiz?g.seg(cur,z0,end,z0,.36):g.seg(x0,cur,x0,end,.36)};
  wl(-6,-5,6,-5);wl(-6,-5,-6,1);wl(6,-5,6,1,[[-1.3,-.3]]);wl(-6,1,6,1,[[-5.2,-.8],[.8,2.8]]);
  wl(SUN.x0,SUN.z1,SUN.x1,SUN.z1,[SUN_DOOR]);wl(SUN.x0,SUN.z0,SUN.x0,SUN.z1);wl(SUN.x1,SUN.z0,SUN.x1,SUN.z1);
  g.area(STAIR.x0-.05,STAIR.z0-.1,STAIR.x1+.05,STAIR.z1+.12,0);
  // 厨房台面
  g.area(2.85,-5,6,-4.3,0);g.area(5.3,-4.4,6,-2.55,0)}
 {const g=nav[2];g.area(-5.85,-4.85,5.85,.85,1);g.area(STAIR.x0-.1,STAIR.z0-.2,STAIR.x1,STAIR.z1+.14,0);
  g.seg(0,-2.95,0,1,.3);}
 nav[1].bake();nav[2].bake();
 const PADS={plant1:.12,plant2:.1};
 function rebuildNav(){for(const k of [1,2]){nav[k].clearDyn()}
  items.forEach(it=>{if(it.c.place==='top'||it.c.place==='ceiling'||it.c.place==='wall')return;const b=it.box;if(!b||b.isEmpty())return;
   // 用局部尺寸做旋转矩形
   const s=new THREE.Box3().setFromObject(it.obj.children[0]);const hx=(it.c.hx)||null;
   const g=nav[it.f];const sz=new THREE.Vector3();const lb=localBox(it);g.rect(it.x+lb.cx,it.z+lb.cz,lb.hx,lb.hz,it.ry,.16+(PADS[it.id]||0))});
  nav[1].bake();nav[2].bake();navDirty=false}
 const LB={};function localBox(it){if(LB[it.id])return rot(LB[it.id],it.ry);const r=it.obj.rotation.y,p=it.obj.position.clone();it.obj.rotation.y=0;it.obj.position.set(0,0,0);it.obj.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(it.obj);it.obj.rotation.y=r;it.obj.position.copy(p);it.obj.updateMatrixWorld(true);
  const v={cx:(b.min.x+b.max.x)/2,cz:(b.min.z+b.max.z)/2,hx:(b.max.x-b.min.x)/2,hz:(b.max.z-b.min.z)/2};if(it.id==='bistro'){v.hx*=.8;v.hz*=.55}LB[it.id]=v;return rot(v,it.ry)}
 function rot(v,ry){const c=Math.cos(ry),s=Math.sin(ry);return {cx:v.cx*c+v.cz*s,cz:-v.cx*s+v.cz*c,hx:v.hx,hz:v.hz}}
 /* ---------- 人物 ---------- */
 const people={};const seatOcc={};
 const STAIR_BOT=[STAIR.x0-.5,(STAIR.z0+STAIR.z1)/2],STAIR_TOP=[STAIR.x1+.55,(STAIR.z0+STAIR.z1)/2];
 function addPerson(p){if(people[p.id]){people[p.id].av.set(p.outfit);people[p.id].name=p.name;return people[p.id]}
  const av=new Avatar(WARD,CLIP,p.outfit);const P={id:p.id,name:p.name,me:!!p.me,av,f:p.f||1,x:p.x??0,z:p.z??0,ry:p.ry||0,task:null,queue:[],next:performance.now()+2000+Math.random()*5000,anchor:null,act:null,seat:null,y:0};
  av.root.userData.person=P;av.root.traverse(m=>m.userData.person=P);
  const hit=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,1.4,8),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=.7;hit.userData.person=P;av.root.add(hit);P.hit=hit;
  const sh=new THREE.Mesh(new THREE.CircleGeometry(.3,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.18,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.012;sh.renderOrder=1;av.root.add(sh);P.blob=sh;
  scene.add(av.root);people[p.id]=P;placeP(P);return P}
 function placeP(P){P.y=P.f===2?F2:0;P.av.root.position.set(P.x,P.y,P.z);P.av.root.rotation.y=P.ry}
 function removePerson(id){const P=people[id];if(!P)return;freeSeat(P);scene.remove(P.av.root);P.av.dispose();delete people[id]}
 function freeSeat(P){if(P.seat){delete seatOcc[P.seat];P.seat=null}}
 /* 路线：同层 A*；跨层经过楼梯 */
 function route(P,f,x,z){if(navDirty)rebuildNav();const legs=[];
  const same=(ff,ax,az,bx,bz)=>{const pts=nav[ff].path(ax,az,bx,bz);return pts?{f:ff,pts}:null};
  if(P.f===f){const l=same(f,P.x,P.z,x,z);if(!l)return null;legs.push(l)}
  else{const [ax,az]=P.f===1?STAIR_BOT:STAIR_TOP,[bx,bz]=P.f===1?STAIR_TOP:STAIR_BOT;const l1=same(P.f,P.x,P.z,ax,az),l2=same(f,bx,bz,x,z);if(!l1||!l2)return null;legs.push(l1,{stair:P.f===1?'up':'down'},l2)}
  return legs}
 function walkTo(P,f,x,z,then){freeSeat(P);P.act=null;P.anchor=null;const r=route(P,f,x,z);if(!r){then&&then(false);return false}P.task={type:'walk',legs:r,li:0,pi:1,then};P.av.play('walk',.25);return true}
 const tmpV=new THREE.Vector3(),tmpV2=new THREE.Vector3();
 function seatWorld(it,s){const c=Math.cos(it.ry),sn=Math.sin(it.ry);const fy=it.f===2?F2:0;const lx=s.x||0,lz=s.z||0;return {x:it.x+lx*c+lz*sn,z:it.z-lx*sn+lz*c,y:fy+(it.y||0)+(s.y||0),ry:it.ry+(s.ry||0)}}
 /* 做事：sit / read / lie / eat / tea / cook / water / browse / dress */
 function doAct(P,it,kind,cb){if(!it)return false;const c=it.c;let s=null,key=null;
  const seats=kind==='lie'?(c.seats||[]).filter(x=>x.lie):(kind==='sit'&&c.sit)?c.sit:(c.seats||[]).filter(x=>!x.lie);
  if(['sit','read','lie','eat'].includes(kind)&&seats.length){const free=seats.map((x,i)=>[x,i]).filter(([x,i])=>!seatOcc[it.uid+':'+kind+i]||seatOcc[it.uid+':'+kind+i]===P.id);
   if(!free.length)return false;let best=free[0];let bd=1e9;free.forEach(f=>{const w=seatWorld(it,f[0]);const d=Math.hypot(w.x-P.x,w.z-P.z);if(d<bd){bd=d;best=f}});s=best[0];key=it.uid+':'+kind+best[1]}
  else if(kind==='tea'||kind==='eat'){// 找最近的有空位的椅子
   let best=null,bd=1e9;items.forEach(o=>{if(!o.c.seats||o.f!==it.f||!['chair','bistro'].includes(o.id))return;o.c.seats.forEach((x,i)=>{const k=o.uid+':sit'+i;if(seatOcc[k]&&seatOcc[k]!==P.id)return;const w=seatWorld(o,x);const d=Math.hypot(w.x-it.x,w.z-it.z);if(d<bd&&d<2.2){bd=d;best=[o,x,k]}})});
   if(!best)return false;return doSeat(P,best[0],best[1],best[2],'eat',cb)}
  if(s)return doSeat(P,it,s,key,kind,cb);
  const st0=c.stand||{x:0,z:.7},rc=P.av.reach||1,st={x:(st0.x||0)*rc,z:st0.z*rc};const w=seatWorld(it,st);const face=Math.atan2(it.x-w.x,it.z-w.z);
  const anim={cook:'cook',water:'water',browse:'pick',dress:'fold',light:'yes'}[kind]||'idle';
  return walkTo(P,it.f,w.x,w.z,ok=>{if(!ok){cb&&cb(false);return}P.task={type:'act',kind,it,anim,t:0,dur:kind==='cook'?14:kind==='water'?7:kind==='browse'?3.2:4,face};P.av.play(anim,.35,{restart:true});o.onActivity&&o.onActivity(P.id,kind,it.c.name);cb&&cb(true)})}
 /* 座位实测（射线打家具网格）：座面高、靠背在座面点后方多远、前沿在前方多远；没有靠背（床沿、脚凳）back=null */
const RC=new THREE.Raycaster(),RO=new THREE.Vector3(),RD=new THREE.Vector3();const SI={};
function seatInfo(it,s,w){const k=it.uid+':'+it.x+':'+it.z+':'+it.ry+':'+s.x+':'+s.z;if(SI[k])return SI[k];it.obj.updateMatrixWorld(true);
 const fx=Math.sin(w.ry),fz=Math.cos(w.ry);const hit=(o,d,far)=>{RC.set(o,d);RC.near=0;RC.far=far;const h=RC.intersectObject(it.obj,true).filter(x=>x.object.isMesh&&x.object.visible);return h[0]||null};
 const down=d=>{let y=-9;for(const l of [-.07,0,.07]){const h=hit(RO.set(w.x+fx*d+fz*l,w.y+.32,w.z+fz*d-fx*l),RD.set(0,-1,0),.6);if(h&&h.point.y>y)y=h.point.y}return y};
 let top=Math.max(down(-.06),down(0),down(.06),down(.1));if(Math.abs(top-w.y)>.14)top=w.y;
 const hb=hit(RO.set(w.x,top+.14,w.z),RD.set(-fx,0,-fz),.7);let back=hb?hb.distance:null;
 let edge=.6,lo=0;for(let d=.06;d<.7;d+=.02){const y=down(d);if(y<top-.09){if(++lo>=2){edge=d-.02;break}}else lo=0}
 if(back!=null&&back>.5)back=null;
 return SI[k]={x:w.x,z:w.z,ry:w.ry,top,back,edge}}
function doSeat(P,it,s,key,kind,cb){const w=seatWorld(it,s);const fwd=[Math.sin(w.ry),Math.cos(w.ry)];const ap=s.lie?{x:w.x+Math.cos(it.ry)*.9*(s.x<0?-1:1),z:w.z-Math.sin(it.ry)*.9*(s.x<0?-1:1)}:{x:w.x+fwd[0]*.62,z:w.z+fwd[1]*.62};
  seatOcc[key]=P.id;
  return walkTo(P,it.f,ap.x,ap.z,ok=>{if(!ok){delete seatOcc[key];cb&&cb(false);return}P.seat=key;
   const anim=s.lie?'lie':kind==='eat'?'eat':kind==='read'?'sit':'sit';P.task={type:'seat',kind,it,s,w,anim,t:0,from:{x:P.x,z:P.z,ry:P.ry,y:P.y}};
   P.av.play(anim,.45,{restart:true});P.anchor=null;o.onActivity&&o.onActivity(P.id,kind,it.c.name);cb&&cb(true)})}
 function stand(P){if(P.task&&P.task.type==='seat'){const w=P.task.w;const fwd=[Math.sin(w.ry),Math.cos(w.ry)];freeSeat(P);P.x=w.x+fwd[0]*.62;P.z=w.z+fwd[1]*.62;P.ry=w.ry;placeP(P);P.anchor=null}P.task=null;P.av.play('idle',.4)}
 const angLerp=(a,b,t)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*t};
 function stepP(P,dt){const av=P.av,T=P.task;if(T&&(T.type==='joy'||T.type==='photo')){P.blob.visible=true;return}
  if(T&&T.type==='walk'){const leg=T.legs[T.li];if(!leg){P.task=null;av.play('idle',.3);T.then&&T.then(true);return}
   if(leg.stair){const up=leg.stair==='up';T.st=(T.st||0)+dt*.42;const u=Math.min(1,T.st);const k=up?u:1-u;const x0=STAIR_BOT[0],x1=STAIR_TOP[0];P.x=x0+(x1-x0)*k;P.z=STAIR_BOT[1];
    const xr=(P.x-STAIR.x0)/(STAIR.x1-STAIR.x0);P.y=Math.max(0,Math.min(1,xr))*F2;P.ry=angLerp(P.ry,up?Math.PI/2:-Math.PI/2,Math.min(1,dt*8));
    if(u>=1){P.f=up?2:1;P.y=P.f===2?F2:0;T.li++;T.pi=1;T.st=0}av.root.position.set(P.x,P.y,P.z);av.root.rotation.y=P.ry;return}
   const pt=leg.pts[T.pi];if(!pt){T.li++;T.pi=1;return}const dx=pt[0]-P.x,dz=pt[1]-P.z,d=Math.hypot(dx,dz);const sp=(P.av.walkSpeed||1.15)*(P.av.outfit.h||1);
   if(d<.05){T.pi++;return}const step=Math.min(d,sp*dt);P.x+=dx/d*step;P.z+=dz/d*step;P.ry=angLerp(P.ry,Math.atan2(dx,dz),Math.min(1,dt*7));av.speed(1.05);
   P.y=P.f===2?F2:0;av.root.position.set(P.x,P.y,P.z);av.root.rotation.y=P.ry;return}
  if(T&&T.type==='act'){T.t+=dt;P.ry=angLerp(P.ry,T.face,Math.min(1,dt*6));av.root.rotation.y=P.ry;if(T.dur&&T.t>T.dur&&!P.me){P.task=null;av.play('idle',.4)}if(T.dur&&T.t>T.dur&&P.me){P.task=null;av.play('idle',.4)}return}
  if(T&&T.type==='seat'){T.t+=dt;const w=T.w;const k=Math.min(1,T.t/.55),e=k*k*(3-2*k);
   // 先转身对准，再用骨盆把人「放」到座位上
   P.ry=angLerp(T.from.ry,w.ry,e);av.root.rotation.y=P.ry;
   if(!P.anchor&&T.t>.5&&!T.s.lie&&av.drop&&av.drop.sit){const si=seatInfo(T.it,T.s,w);T.si=si;av.sitRoot(si,tmpV);P.anchor={dx:tmpV.x-w.x,dy:tmpV.y-w.y,dz:tmpV.z-w.z}}
   if(!P.anchor&&T.t>.5){av.root.position.set(w.x,w.y,w.z);av.root.updateMatrixWorld(true);av.pelvis(tmpV);const sb=T.s.lie?0:(av.sitBack||0);P.anchor={dx:w.x-tmpV.x-Math.sin(w.ry)*sb,dy:w.y-tmpV.y,dz:w.z-tmpV.z-Math.cos(w.ry)*sb}}
   if(P.anchor){const tx=w.x+P.anchor.dx,ty=w.y+P.anchor.dy+(T.s.lie?0:0),tz=w.z+P.anchor.dz;const a=av.root.position;a.x+=(tx-a.x)*Math.min(1,dt*9);a.y+=(ty-a.y)*Math.min(1,dt*9);a.z+=(tz-a.z)*Math.min(1,dt*9);P.x=a.x;P.z=a.z}
   else{const a=av.root.position;a.x=T.from.x+(w.x-T.from.x)*e*.6;a.z=T.from.z+(w.z-T.from.z)*e*.6}
   P.blob.visible=false;return}
  P.blob.visible=true}
 /* 自己安排生活（角色；你的小人只听你的） */
 function autonomy(P,now){if(P.me||now<P.next)return;const busy=P.task&&P.task.type==='walk';if(busy)return;
  const hour=new Date().getHours(),night=W.night;let choices=[];
  const pick=(ids,kind,wt)=>items.forEach(it=>{if(ids.includes(it.id))choices.push([it,kind,wt])});
  pick(['sofa','armchair'],'sit',3);pick(['lounge','rocker'],'read',3);pick(['bistro'],'tea',2);pick(['stove'],'cook',night?1:2);pick(['plant1','plant2','anthurium','calathea','fern','planter','flowers','fernbed','fernbed2'],'water',night?.3:1);
  pick(['shelf'],'browse',1);pick(['table'],'eat',1.5);pick(['bed'],'lie',night||hour<7||hour>=23?6:.4);
  choices.push([null,'wander',night?.6:2.5],[null,'visit',1.6],[null,'phone',.8]);
  let sum=choices.reduce((a,c)=>a+c[2],0),r=Math.random()*sum;let ch=choices[0];for(const c of choices){r-=c[2];if(r<=0){ch=c;break}}
  const [it,kind]=ch;P.next=now+(kind==='lie'?60000:kind==='wander'?9000:16000)+Math.random()*14000;
  if(P.task&&P.task.type==='seat')stand(P);
  if(kind==='wander'){const zones=[[SUN.x0+.6,SUN.z0+.5,SUN.x1-.6,SUN.z1-.5,1],[-5.4,-4.4,5.4,.4,P.f],[-9,6,7,10.5,1],[-10,-7,-7,4,1]];const z=zones[Math.floor(Math.random()*zones.length)];
   walkTo(P,z[4],z[0]+Math.random()*(z[2]-z[0]),z[1]+Math.random()*(z[3]-z[1]),ok=>{if(ok&&Math.random()<.35){P.av.play(Math.random()<.5?'fold':'idle',.4)}});return}
  if(kind==='visit'){const others=Object.values(people).filter(q=>q!==P);if(!others.length)return;const q=others[Math.floor(Math.random()*others.length)];const ang=Math.random()*6.28;
   walkTo(P,q.f,q.x+Math.sin(ang)*.95,q.z+Math.cos(ang)*.95,ok=>{if(!ok)return;const f=Math.atan2(q.x-P.x,q.z-P.z);P.task={type:'act',kind:'talk',anim:'talk',t:0,dur:7,face:f};P.av.play('talk',.35);o.onActivity&&o.onActivity(P.id,'talk',q.name,q.id)});return}
  if(kind==='phone'){P.task={type:'act',kind:'phone',anim:'phone',t:0,dur:8,face:P.ry};P.av.play('phone',.4);o.onActivity&&o.onActivity(P.id,'phone');return}
  doAct(P,it,kind)}
 /* ---------- 镜头 ---------- */
 const camS={yaw:.5,pitch:.74,dist:38,at:new THREE.Vector3(.2,1.2,-.2)},goal={yaw:.5,pitch:.74,dist:38,at:new THREE.Vector3(.2,1.2,-.2)};
 let view=0,follow=null;const PH={on:false,keep:{},cx:null,cz:null};
 const flDist=d=>{const as=W.w&&W.h?W.w/W.h:2;return d*Math.max(1,Math.pow(1.6/as,.5))}; // 楼层初始距离：进门就能看到整层（比原先贴近的视角远 ~25%），竖屏按宽高比再拉远
 const ovDist=()=>{const as=W.w&&W.h?W.w/W.h:.46;return Math.min(68,38*Math.max(1,Math.pow(.75/as,.62)))};
 function setView(v,fly=true){view=v;const vis2=v!==1,roof=v===0;arch.G.roof.visible=roof;arch.G.sunRoof.visible=roof;arch.G.f2.visible=vis2;
  Object.values(people).forEach(P=>{P.av.root.visible=!(v===1&&P.f===2&&!(P.task&&P.task.type==='walk'&&P.task.legs[P.task.li]&&P.task.legs[P.task.li].stair))});
  if(fly){if(v===0){goal.dist=ovDist();goal.pitch=.74;goal.at.set(.2,1.2,-.2)}else if(v===1){goal.dist=flDist(17);goal.pitch=Math.max(goal.pitch,.82);goal.at.set(-.6,.6,.3)}else{goal.dist=flDist(16);goal.pitch=Math.max(goal.pitch,.85);goal.at.set(0,F2+.6,-2)}}
  else if(v!==0&&!follow&&goal.dist<12){goal.dist=flDist(v===2?16:17)*.8}
  o.onView&&o.onView(v)}
 const clampCam=()=>{goal.pitch=Math.max(.3,Math.min(1.38,goal.pitch));goal.dist=Math.max(3.2,Math.min(72,goal.dist));goal.at.x=Math.max(-10,Math.min(10,goal.at.x));goal.at.z=Math.max(-8,Math.min(11,goal.at.z))};
 function updCam(dt){const k=1-Math.pow(.0012,dt);
  if(follow&&people[follow]){const P=people[follow];goal.at.x+=(P.av.root.position.x-goal.at.x)*Math.min(1,dt*3);goal.at.z+=(P.av.root.position.z-goal.at.z)*Math.min(1,dt*3);goal.at.y+=(P.av.root.position.y+1-goal.at.y)*Math.min(1,dt*3)}
  camS.yaw+=(goal.yaw-camS.yaw)*k;camS.pitch+=(goal.pitch-camS.pitch)*k;camS.dist+=(goal.dist-camS.dist)*k;camS.at.lerp(goal.at,k);
  const cp=Math.cos(camS.pitch);cam.position.set(camS.at.x+Math.sin(camS.yaw)*cp*camS.dist,camS.at.y+Math.sin(camS.pitch)*camS.dist,camS.at.z+Math.cos(camS.yaw)*cp*camS.dist);cam.lookAt(camS.at)}
 /* 剖切：朝镜头的外墙压低，露出屋里 */
 function updCut(dt){const cx=Math.sin(camS.yaw),cz=Math.cos(camS.yaw);arch.walls.forEach(w=>{let cut=0;if(view!==0){if(w.kind==='ext'||w.kind==='sun')cut=(w.n[0]*cx+w.n[1]*cz)>.12?1:0;else cut=Math.abs(cx)>.5?1:0;if(view===2&&w.floor===1)cut=1}
  w.cut+=(cut-w.cut)*Math.min(1,dt*6);const s=1-w.cut*.9;w.grp.scale.y=Math.max(.1,s);w.grp.visible=!(view===2&&w.floor===1&&w.cut>.98&&false)})}
 /* ---------- 夜晚 ---------- */
 const lamps=[];function setNight(n,instant){W.night=!!n;scene.environment=n?ENV.night:ENV.day;scene.background=n?BG.night:BG.day;
  scene.environmentIntensity=n?.9:1;M.glass.envMap=M.glassRoof.envMap=n?ENV.hdrNight:ENV.hdrDay;M.glass.needsUpdate=M.glassRoof.needsUpdate=true;scene.backgroundIntensity=n?.7:1;
  sun.color.set(n?0x9fb4d8:0xfff0dc);sun.intensity=n?.42:3.2;sun.position.copy(n?new THREE.Vector3(-.4,.7,.5).normalize():sunDir).multiplyScalar(30);
  R.toneMappingExposure=n?1.1:.92;syncLamps()}
 function syncLamps(){items.forEach(it=>{if(!it.c.light)return;const want=W.night&&it.on!==false;if(want&&!it.light){const L=it.c.light;const l=new THREE.PointLight(L.c,L.i,L.d,1.6);l.position.set(0,L.y,0);if(it.id==='pendant')l.position.y=.35;it.obj.add(l);it.light=l;
    it.obj.traverse(m=>{if(m.isMesh&&m.material&&(/glass|globe|flame/i.test(m.material.name))){m.material=m.material.clone();m.material.emissive=new THREE.Color(L.c);m.material.emissiveIntensity=2.2;m.userData.glow=1}})}
   else if(!want&&it.light){it.obj.remove(it.light);it.light=null;it.obj.traverse(m=>{if(m.userData.glow){m.material.emissiveIntensity=0}})}})}
 /* ---------- 互动 ---------- */
 const ray=new THREE.Raycaster();const ndc=new THREE.Vector2();let edit=false,sel=null,paused=false;
 const ring=new THREE.Mesh(new THREE.RingGeometry(.5,.56,48),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false,depthTest:false}));ring.rotation.x=-Math.PI/2;ring.renderOrder=10;ring.visible=false;scene.add(ring);
 const target=new THREE.Mesh(new THREE.RingGeometry(.12,.17,32),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));target.rotation.x=-Math.PI/2;target.renderOrder=9;scene.add(target);let tgtT=0;
 /* 指针坐标 → 画布本地坐标（竖拿手机时整个视图转 90° 成横屏） */
 function loc(e){const r=W.el.getBoundingClientRect(),L={x:e.clientX,y:e.clientY};return W.rot?{x:L.y-r.top,y:r.right-L.x}:{x:L.x-r.left,y:L.y-r.top}}
 function setNdc(x,y){ndc.set(x/(W.w||1)*2-1,-y/(W.h||1)*2+1)}
 function pickAt(x,y){setNdc(x,y);ray.setFromCamera(ndc,cam);
  const objs=[];Object.values(people).forEach(P=>{if(P.av.root.visible)objs.push(P.hit)});items.forEach(it=>{if(it.obj.parent&&it.obj.parent.visible)objs.push(it.obj)});
  arch.root.traverse(m=>{if(m.isMesh&&m.material!==M.glass&&m.material!==M.glassRoof&&m.visible)objs.push(m)});
  const hits=ray.intersectObjects(objs,true).filter(h=>{let v=true;h.object.traverseAncestors(a=>{if(!a.visible)v=false});return v&&h.object.visible!==false||h.object===h.object});
  for(const h of hits){let ok=true;h.object.traverseAncestors(a=>{if(a.visible===false)ok=false});if(!ok)continue;
   if(h.object.userData.person)return {person:h.object.userData.person,point:h.point};if(h.object.userData.item)return {item:h.object.userData.item,point:h.point};
   const y=h.point.y;if(h.face&&h.face.normal&&Math.abs(h.object.getWorldDirection?1:1)){}return {floor:y>F2-.4&&view!==1?2:1,point:h.point,obj:h.object}}
  return null}
 function tap(x,y){if(PH.on)return;const h=pickAt(x,y);if(!h)return;
  if(edit){if(h.item&&h.item.c.place!=='ceiling'&&!h.item.c.lock){select(h.item)}else select(null);return}
  if(view===0){setView(1);return}
  if(h.person){o.onPerson&&o.onPerson(h.person.id);return}
  if(h.item){const acts=h.item.c.acts||[];o.onItem&&o.onItem({uid:h.item.uid,id:h.item.id,name:h.item.c.name,acts,on:h.item.on!==false});return}
  // 地面：让「我」走过去
  const me=Object.values(people).find(P=>P.me);if(!me)return;let f=h.floor;if(view===1)f=1;const p=h.point;
  if(p.y<-1||p.y>F2+1.5)return;if(f===1&&p.y>2.2)return;
  if(me.task&&me.task.type==='seat')stand(me);
  if(walkTo(me,f,p.x,p.z)){target.position.set(p.x,(f===2?F2:0)+.02,p.z);tgtT=1}else o.onToast&&o.onToast('那里走不过去')}
 function select(it){sel=it;ring.visible=!!it;if(it){const lb=localBox(it);const r=Math.max(lb.hx,lb.hz)+.12;ring.scale.setScalar(r/.53);ring.position.set(it.x+lb.cx,(it.f===2?F2:0)+.03,it.z+lb.cz)}o.onSelect&&o.onSelect(it?{uid:it.uid,id:it.id,name:it.c.name}:null)}
 /* 指针：单指转动 / 双指缩放平移 / 布置模式拖动家具 */
 const ptrs=new Map();let g0=null,dragItem=null,moved=0,downT=0;
 const plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
 function onDown(e){if(paused)return;const L=loc(e);W.el.setPointerCapture&&W.el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:L.x,y:L.y});moved=0;downT=performance.now();
  if(ptrs.size===1){g0={x:L.x,y:L.y,yaw:goal.yaw,pitch:goal.pitch};if(edit&&sel){const h=pickAt(L.x,L.y);if(h&&h.item===sel){dragItem={it:sel,ox:0,oz:0};plane.constant=-((sel.f===2?F2:0));setNdc(L.x,L.y);ray.setFromCamera(ndc,cam);const p=ray.ray.intersectPlane(plane,tmpV);if(p){dragItem.ox=sel.x-p.x;dragItem.oz=sel.z-p.z}}}}
  else if(ptrs.size===2){dragItem=null;const [a,b]=[...ptrs.values()];g0={pinch:Math.hypot(a.x-b.x,a.y-b.y),dist:goal.dist,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,at:goal.at.clone(),yaw:goal.yaw}}}
 function onMove(e){if(!ptrs.has(e.pointerId)||paused)return;const L=loc(e);const p=ptrs.get(e.pointerId);moved=Math.max(moved,Math.hypot(L.x-(g0&&g0.x!=null?g0.x:p.x),L.y-(g0&&g0.y!=null?g0.y:p.y)));p.x=L.x;p.y=L.y;
  if(ptrs.size===1&&g0&&g0.x!=null){if(dragItem){setNdc(L.x,L.y);ray.setFromCamera(ndc,cam);const q=ray.ray.intersectPlane(plane,tmpV);if(q){moveItem(dragItem.it,q.x+dragItem.ox,q.z+dragItem.oz)}return}
   goal.yaw=g0.yaw-(L.x-g0.x)*.0065;goal.pitch=g0.pitch+(L.y-g0.y)*.0045;clampCam()}
  else if(ptrs.size===2&&g0&&g0.pinch){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);goal.dist=g0.dist*g0.pinch/Math.max(20,d);
   const mx=(a.x+b.x)/2-g0.mx,my=(a.y+b.y)/2-g0.my;const s=goal.dist/700;const c=Math.cos(goal.yaw),sn=Math.sin(goal.yaw);goal.at.x=g0.at.x-(mx*c+my*sn)*s;goal.at.z=g0.at.z-(-mx*sn+my*c)*s;follow=null;clampCam()}}
 function onUp(e){const was=ptrs.size;ptrs.delete(e.pointerId);if(paused)return;if(was===1&&moved<9&&performance.now()-downT<500&&!dragItem)tap(loc(e).x,loc(e).y);if(dragItem){dragItem=null;o.onLayout&&o.onLayout(layout())}if(ptrs.size===0)g0=null}
 function onWheel(e){e.preventDefault();goal.dist*=1+Math.sign(e.deltaY)*.08;clampCam()}
 function moveItem(it,x,z){const snap=v=>Math.round(v/.25)*.25;x=snap(x);z=snap(z);
  const lim=it.f===2?[-5.7,-4.8,5.7,.8]:it.c.outdoor?[-11,-8,11,12]:[-11,-8,11,12];x=Math.max(lim[0],Math.min(lim[2],x));z=Math.max(lim[1],Math.min(lim[3],z));
  // 放在桌面上的小物：落到下面最高的家具顶面
  if(it.c.place==='top'){let top=0;items.forEach(q=>{if(q===it||q.f!==it.f||q.c.place)return;const lb=localBox(q);if(Math.abs(x-(q.x+lb.cx))<lb.hx&&Math.abs(z-(q.z+lb.cz))<lb.hz)top=Math.max(top,q.box.max.y-(q.f===2?F2:0))});it.y=top}
  it.x=x;it.z=z;place(it);navDirty=true;select(it)}
 /* ---------- 试衣间（搭配预览） ---------- */
 const studio={scene:new THREE.Scene(),av:null,on:false,rot:0,drag:0};{const S=studio.scene;S.background=null;
  const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(2,4,3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-1.5;key.shadow.camera.right=1.5;key.shadow.camera.top=2.5;key.shadow.camera.bottom=-.5;key.shadow.bias=-.0005;S.add(key);
  const rim=new THREE.DirectionalLight(0xffffff,1.2);rim.position.set(-3,2.5,-2);S.add(rim);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(.62,.66,.06,64),new THREE.MeshStandardMaterial({color:0xe6e6e2,roughness:.55}));disc.position.y=-.03;disc.receiveShadow=true;S.add(disc);studio.disc=disc}
 const stCam=new THREE.PerspectiveCamera(26,1,.1,30);
 /* ---------- 摇杆：直接开着「我」走（按镜头方向），撞到墙/家具就沿着滑 ---------- */
 const joy={x:0,y:0,was:false};
 function drive(dt){const me=Object.values(people).find(P=>P.me);if(!me||PH.on)return;const m=Math.hypot(joy.x,joy.y);
  if(m<.12){if(joy.was){joy.was=false;if(me.task&&me.task.type==='joy'){me.task=null;me.av.play('idle',.25)}}return}
  if(edit||studio.on)return;if(navDirty)rebuildNav();
  if(me.task&&me.task.stairJ)return;   // 摇杆触发的上下楼：走完楼梯前不打断
  if(me.task&&me.task.type==='seat')stand(me);if(me.task&&me.task.type!=='joy'){const T=me.task;me.task=null;T.then&&T.then(false)}
  if(!me.task){me.task={type:'joy'};joy.was=true}
  const k=Math.min(1,m),run=k>.85;const sp=(me.av.walkSpeed||.8)*1.8*(run?1.6:1)*(.5+.5*k);
  const c=Math.cos(camS.yaw),sn=Math.sin(camS.yaw);
  const jx=joy.x/m,jy=joy.y/m;const dx=jx*c+jy*sn,dz=-jx*sn+jy*c;
  // 楼梯口：朝楼梯方向推摇杆就自动沿楼梯上/下，镜头跟着换层
  {const up=me.f===1,E=up?STAIR_BOT:STAIR_TOP,dir=up?dx:-dx;if(dir>.45&&Math.hypot(me.x-E[0],me.z-E[1])<.85){me.task=null;const tf=up?2:1,T2=up?STAIR_TOP:STAIR_BOT;
   if(walkTo(me,tf,T2[0]+(up?.35:-.35),T2[1])){me.task.stairJ=true;follow=me.id;if(view===0)setView(me.f,false);me.av.play(run?'jog':'walk',.2);return}me.task={type:'joy'}}}
  const G=nav[me.f];const ok=(x,z)=>G.ok(G.ix(x),G.iz(z))&&G.ok(G.ix(x+.14*Math.sign(x-me.x)),G.iz(z+.14*Math.sign(z-me.z)));const st=sp*dt;
  if(!G.ok(G.ix(me.x),G.iz(me.z))){const n=G.nearest(me.x,me.z,4);if(n){me.x=G.cx(n[0]);me.z=G.cz(n[1])}}
  const nx=me.x+dx*st,nz=me.z+dz*st;if(ok(nx,nz)){me.x=nx;me.z=nz}else if(ok(nx,me.z)){me.x=nx}else if(ok(me.x,nz)){me.z=nz}
  me.ry=angLerp(me.ry,Math.atan2(dx,dz),Math.min(1,dt*10));const want=run?'jog':'walk';if(me.av.cur!==want)me.av.play(want,.2);me.av.speed(run?1.25:1.1+.5*k);
  me.y=me.f===2?F2:0;me.av.root.position.set(me.x,me.y,me.z);me.av.root.rotation.y=me.ry}
 function nearestItem(P,filter,maxD=1.8){let best=null,bd=maxD;items.forEach(it=>{if(it.f!==P.f||!filter(it))return;const lb=localBox(it);const cx=it.x+lb.cx,cz=it.z+lb.cz;const d=Math.max(0,Math.hypot(cx-P.x,cz-P.z)-Math.min(lb.hx,lb.hz));if(d<bd){bd=d;best=it}});return best}
 /* ---------- 循环 ---------- */
 let raf=0,last=0;const clock={t:0};
 function frame(now){raf=requestAnimationFrame(frame);if(paused||!W.host)return;const dt=Math.min(.05,last?(now-last)/1000:.016);last=now;clock.t+=dt;
  resize();
  if(studio.on){studio.rot+=dt*(studio.drag?0:.35);if(studio.av){studio.av.root.rotation.y=studio.rot;studio.av.update(dt)}studio.scene.environment=ENV.day;studio.scene.environmentIntensity=.9;
   const bg=W.night?0x111112:0xe9ebe6;R.setClearColor(bg,1);studio.scene.background=new THREE.Color(bg);studio.disc.material.color.set(W.night?0x232325:0xdcdcd7);R.render(studio.scene,stCam);return}
  drive(dt);
  {const me=Object.values(people).find(P=>P.me);if(me){if(me.f!==W.myF){if(W.myF&&view!==0)setView(me.f===2?2:1,false);W.myF=me.f}}}
  Object.values(people).forEach(P=>{stepP(P,dt);P.av.update(dt);if(!o.reduced||true)autonomy(P,now);P.av.root.visible=!P.hide&&!(view===1&&P.f===2)&&!(view===1&&P.y>2.4)});
  items.forEach(it=>{if(it.c.rock){const P=Object.values(people).find(p=>p.seat&&p.seat.startsWith(it.uid+':'));it.obj.children[0].rotation.x=P&&!o.reduced?Math.sin(clock.t*1.6)*.045:0}});
  if(tgtT>0){tgtT-=dt*.8;target.material.opacity=Math.max(0,tgtT)*.9;target.scale.setScalar(1+(1-tgtT)*.8)}
  if(ring.visible)ring.material.opacity=.55+Math.sin(clock.t*4)*.25;
  updCam(dt);updCut(dt);R.render(scene,cam);o.onFrame&&o.onFrame()}
 function resize(){const w=W.host.clientWidth|0,h=W.host.clientHeight|0;if(w&&h&&(w!==W.w||h!==W.h)){W.w=w;W.h=h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();stCam.aspect=w/h;stCam.updateProjectionMatrix();if(view===0&&!W.sized){W.sized=1;camS.dist=goal.dist=ovDist()}}}
 /* ---------- 对外 ---------- */
 const W={alive:true,el:R.domElement,night:false,host:null,w:0,h:0};
 R.domElement.style.touchAction='none';R.domElement.addEventListener('pointerdown',onDown);R.domElement.addEventListener('pointermove',onMove);R.domElement.addEventListener('pointerup',onUp);R.domElement.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);dragItem=null});R.domElement.addEventListener('wheel',onWheel,{passive:false});
 const api={
  people:()=>Object.values(people).map(P=>({id:P.id,f:P.f,x:P.x,z:P.z,busy:!!P.task,kind:P.task&&P.task.kind})),
  setPeople(L){const ids=new Set(L.map(p=>p.id));Object.keys(people).forEach(id=>{if(!ids.has(id))removePerson(id)});L.forEach((p,i)=>{if(!people[p.id]){const spots=[[-2.6,-1.6],[1.2,-2.4],[-1.0,3.2],[-3.6,2.6],[1.6,1.9],[-4.2,-1.2],[2.4,-.4],[-.6,-.8]];const s=spots[i%spots.length];p.x=p.x??s[0];p.z=p.z??s[1]}addPerson(p)})},
  joy(x,y){joy.x=x||0;joy.y=y||0},
  /* ---------- 合照 ---------- */
  photoStart(){if(PH.on)return;PH.on=true;follow=null;Object.values(people).forEach(P=>{if(P.task&&P.task.type==='seat')stand(P);PH.keep[P.id]={f:P.f,x:P.x,z:P.z,ry:P.ry,next:P.next};P.task={type:'photo'};P.next=1e15;P.av.play('idle',.3)})},
  photoSet(list){if(!PH.on)return;const me=people.me||Object.values(people)[0];const ids=list.map(q=>q.id).filter(id=>people[id]);const f=me.f,G=nav[f];if(navDirty)rebuildNav();
   const ry=camS.yaw,ax=Math.cos(ry),az=-Math.sin(ry);const PAIR=new Set(['lean','hand']);
   const gap=i=>{const a=list[i]&&list[i].pose,b=list[i+1]&&list[i+1].pose;return (PAIR.has(a)||PAIR.has(b))?.44:(a==='sit'&&b==='sit')?.5:.62};
   let off=[0];for(let i=1;i<ids.length;i++)off.push(off[i-1]+gap(i-1));const mid=off[off.length-1]/2;
   let cx=PH.cx??me.x,cz=PH.cz??me.z;if(PH.cx==null){PH.cx=cx;PH.cz=cz}
   Object.values(people).forEach(P=>{P.hide=!ids.includes(P.id);P.av.pose=null});
   ids.forEach((id,i)=>{const P=people[id],q=list[i];let x=cx+ax*(off[i]-mid),z=cz+az*(off[i]-mid);if(!G.ok(G.ix(x),G.iz(z))){const n=G.nearest(x,z,3);if(n){x=G.cx(n[0]);z=G.cz(n[1])}}
    P.f=f;P.x=x;P.z=z;P.ry=ry;P.task={type:'photo'};placeP(P);P.anchor=null;
    const side=i<ids.length-1?1:-1;P.av.poseSide=side;const k=q.pose||'stand';
    if(k==='sit'){P.av.play('kneel',.3,{restart:true})}else{P.av.play('idle',.3);if(k!=='stand')P.av.pose=k}});
   goal.at.set(cx,(f===2?F2:0)+.62,cz);goal.dist=Math.max(3.2,2.3+off[off.length-1]*.95);goal.pitch=.3;goal.yaw=ry;if(view===0||(f===2)!==(view===2))setView(f===2?2:1,false)},
  photoEnd(){if(!PH.on)return;PH.on=false;PH.cx=PH.cz=null;Object.values(people).forEach(P=>{const k=PH.keep[P.id];P.hide=false;P.av.pose=null;if(k){P.f=k.f;P.x=k.x;P.z=k.z;P.ry=k.ry;P.next=performance.now()+3000}P.task=null;placeP(P);P.av.play('idle',.3)});PH.keep={}},
  shot(scale=2,q=.92){const pr=R.getPixelRatio(),rv=ring.visible,tv=target.visible;ring.visible=false;target.visible=false;let url='';
   try{R.setPixelRatio(Math.min(4,pr*scale));R.setSize(W.w,W.h,false);updCam(1);R.render(scene,cam);url=R.domElement.toDataURL('image/jpeg',q)}finally{R.setPixelRatio(pr);R.setSize(W.w,W.h,false);ring.visible=rv;target.visible=tv;R.render(scene,cam)}
   return url},
  setRot(r){W.rot=!!r;W.w=W.h=0},
  interact(id){const P=people[id||'me'];if(!P)return null;const it=nearestItem(P,it=>(it.c.acts||[]).length>0,2.2);if(!it)return null;return {uid:it.uid,id:it.id,name:it.c.name,acts:it.c.acts||[],on:it.on!==false}},
  sitNear(id){const P=people[id||'me'];if(!P)return false;if(P.task&&P.task.type==='seat'){stand(P);return 'stood'}const KS=['sit','read','eat','tea'];const it=nearestItem(P,it=>(it.c.acts||[]).some(k=>KS.includes(k)),3.2);if(!it)return false;const k=(it.c.acts||[]).find(k=>KS.includes(k));return doAct(P,it,k,ok=>{if(ok===false)o.onToast&&o.onToast('那里现在用不了')})?it.c.name:false},
  setOutfit(id,of){const P=people[id];if(P)P.av.set(of)},
  setNight,night:()=>W.night,setView,view:()=>view,
  follow(id){follow=id||null;if(id&&people[id]){const P=people[id];if(P.f===2&&view!==2)setView(2,false);if(P.f===1&&view===0)setView(1,false);goal.dist=Math.min(goal.dist,11.5);goal.pitch=Math.max(.55,Math.min(goal.pitch,.95))}},following:()=>follow,
  zoom(k){goal.dist*=k;clampCam()},
  act(id,uid,kind){const P=people[id],it=byUid[uid];if(!P||!it)return false;if(!P.me)P.next=performance.now()+(kind==='lie'?90000:50000)+Math.random()*20000;if(kind==='light'){it.on=it.on===false;syncLamps();o.onLayout&&o.onLayout(layout());return true}
   if(P.task&&P.task.type==='seat')stand(P);if(it.f===2&&view===1)setView(2,false);return doAct(P,it,kind,ok=>{if(ok===false)o.onToast&&o.onToast('那里现在用不了')})},
  stand(id){const P=people[id];if(P)stand(P)},
  goTo(id,f,x,z){const P=people[id];if(P&&!P.me)P.next=performance.now()+30000+Math.random()*15000;return P?walkTo(P,f,x,z):false},
  say(id){},
  project(id){const P=people[id];if(!P||!P.av.root.visible||studio.on)return null;P.av.head(tmpV);tmpV.y+=.32;tmpV.project(cam);if(tmpV.z>1)return null;return {x:(tmpV.x*.5+.5)*W.w,y:(-tmpV.y*.5+.5)*W.h,d:camS.dist}},
  edit(on){edit=!!on;if(!on)select(null);follow=null;if(on&&view===0)setView(1)},
  rotateSel(d){if(!sel)return;sel.ry=(sel.ry+(d||Math.PI/4))%(Math.PI*2);place(sel);navDirty=true;select(sel);o.onLayout&&o.onLayout(layout())},
  deleteSel(){if(!sel)return;const it=sel;select(null);removeItem(it);o.onLayout&&o.onLayout(layout())},
  addItem(id){const f=view===2?2:1;const x=Math.round(goal.at.x*4)/4,z=Math.round(goal.at.z*4)/4;const it=addItem({id,f,x,z,ry:0});if(!it)return;if(view===0)setView(1);moveItem(it,x,z);select(it);o.onLayout&&o.onLayout(layout())},
  layout,resetLayout(){loadLayout(null);o.onLayout&&o.onLayout(layout())},
  studio(on,of){studio.on=!!on;if(on){if(!studio.av){studio.av=new Avatar(WARD,CLIP,of);studio.scene.add(studio.av.root);studio.av.root.traverse(m=>{if(m.isSkinnedMesh)m.castShadow=true});studio.av.play('idle',0)}else studio.av.set(of);
    const hh=studio.av.height||1.72;const as=(W.w||390)/(W.h||844),dd=Math.max(7.4,8.2*Math.min(1.25,.62/as))*Math.min(1,hh/1.72+.02);stCam.position.set(0,hh*.6,dd);stCam.lookAt(0,hh*.5,0);if((W.w||390)>(W.h||844)){const L=Math.max(5.6,dd);stCam.position.set(0,hh*.7,L);stCam.lookAt(0,hh*.55,0);stCam.setViewOffset(W.w,W.h,W.w*.22,-W.h*.06,W.w,W.h)}else stCam.setViewOffset(W.w||390,W.h||844,0,(W.h||844)*.19,W.w||390,W.h||844)} else {stCam.clearViewOffset();R.setClearColor(0x000000,1)}},
  studioOutfit(of){if(studio.av){studio.av.set(of);studio.av.play(Math.random()<.5?'yes':'idle',.3,{restart:true});setTimeout(()=>studio.av&&studio.av.play('idle',.4),1600)}},
  studioSpin(dx){studio.rot+=dx*.012;studio.drag=1;clearTimeout(studio.dt);studio.dt=setTimeout(()=>studio.drag=0,1200)},
  pause(){paused=true},resume(){paused=false;last=0},
  dispose(){W.detach()},
  _dbg:{studio,cam:camS,goal,people,items,nav,scene,R,arch,M,sim(sec,auto){const n=Math.round(sec/.05);for(let i=0;i<n;i++){Object.values(people).forEach(P=>{stepP(P,.05);P.av.update(.05);if(auto)autonomy(P,performance.now()+i*50)})}updCam(1);updCut(1)},snap(){Object.assign(camS,{yaw:goal.yaw,pitch:goal.pitch,dist:goal.dist});camS.at.copy(goal.at)}}
 };
 W.api=api;
 W.attach=(host,oo)=>{Object.assign(o,oo||{});W.host=host;host.appendChild(R.domElement);W.w=W.h=0;paused=false;last=0;clearTimeout(W.kill);if(!raf)raf=requestAnimationFrame(frame);setNight(!!o.night);if(o.view!=null)setView(o.view);o.onProgress&&o.onProgress(1)};
 W.detach=()=>{paused=true;if(raf){cancelAnimationFrame(raf);raf=0}R.domElement.remove();W.host=null;clearTimeout(W.kill);
  // 5 分钟内重新打开直接复用；之后释放显存
  W.kill=setTimeout(()=>{W.alive=false;WORLD=null;try{R.dispose();R.forceContextLoss()}catch(e){}},300000)};
 loadLayout(o.layout);setNight(!!o.night);setView(o.view??0,false);Object.assign(camS,{yaw:goal.yaw,pitch:goal.pitch,dist:goal.dist});camS.at.copy(goal.at);
 return W}
/* 厨房：L 形橱柜（白橡木门板 + 黑钢拉手 + 大理石台面）+ 白砖墙裙 */
function buildKitchen(par,M){const g=new THREE.Group();g.name='kitchen';par.add(g);
 const box=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;g.add(b);return b};
 const carcass=new THREE.MeshStandardMaterial({color:0xece8e1,roughness:.7});const toe=new THREE.MeshStandardMaterial({color:0x2a2a2a,roughness:.8});
 const D=.62,Hc=.86;
 const run=(x0,x1,z0,z1,alongX)=>{const L=alongX?x1-x0:z1-z0,n=Math.max(1,Math.round(L/.6)),w=L/n;
  for(let k=0;k<n;k++){const c=(alongX?x0:z0)+w*(k+.5);const [cx,cz]=alongX?[c,(z0+z1)/2]:[(x0+x1)/2,c];
   box(alongX?w-.004:D,Hc-.1,alongX?D-.02:w-.004,carcass,cx,.1+(Hc-.1)/2,cz);
   const f=alongX?[w-.012,Hc-.13,.02]:[.02,Hc-.13,w-.012];const fx=alongX?cx:x0-.0+.0,fz=alongX?z1+.005:cz;
   const door=box(f[0],f[1],f[2],M.whiteOak,alongX?cx:(x0-.005),.11+(Hc-.13)/2,alongX?(z1+.005):cz);
   const hd=alongX?box(.22,.014,.022,M.steel,cx,.74,z1+.03):box(.022,.014,.22,M.steel,x0-.03,.74,cz)}
  box(alongX?L:D,.08,alongX?D-.06:L,toe,alongX?(x0+x1)/2:(x0+x1)/2+.03,.04,alongX?(z0+z1)/2-.03:(z0+z1)/2);
  const top=box(alongX?L+.02:D+.03,.04,alongX?D+.03:L+.02,M.marble,(x0+x1)/2,Hc+.02,(z0+z1)/2)};
 run(2.9,4.08,-5,-4.38,true);run(4.62,5.98,-5,-4.38,true);run(5.36,5.98,-4.38,-2.6,false);
 // 墙裙白砖
 const sp=box(3.1,.62,.012,M.splash,4.45,Hc+.35,-4.89);const sp2=box(.012,.62,2.4,M.splash,5.89,Hc+.35,-3.65);
 // 吊柜下的橡木搁板
 box(1.3,.04,.28,M.oak,3.55,1.72,-4.75);box(1.1,.04,.28,M.oak,5.25,1.72,-4.75);
 // 水槽（台面开口用深色嵌板 + 龙头）
 const ss=new THREE.MeshStandardMaterial({color:0xb4b7ba,metalness:.85,roughness:.22}),dk=new THREE.MeshStandardMaterial({color:0x5d6064,metalness:.7,roughness:.35});
 box(.4,.006,.54,ss,5.6,Hc+.043,-3.4);box(.32,.004,.46,dk,5.6,Hc+.047,-3.4);const drain=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.004,20),ss);drain.position.set(5.6,Hc+.05,-3.4);g.add(drain);
 // 鹅颈龙头：立管在台面后侧，弯过来出水口正对水槽
 const tm=new THREE.MeshStandardMaterial({color:0xd9dcdf,metalness:1,roughness:.16});
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.026,.03,.02,20),tm);base.position.set(5.85,Hc+.05,-3.4);g.add(base);
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,.28,16),tm);stem.position.set(5.85,Hc+.19,-3.4);g.add(stem);
 const arc=new THREE.Mesh(new THREE.TorusGeometry(.085,.013,10,28,Math.PI),tm);arc.position.set(5.765,Hc+.33,-3.4);g.add(arc);
 const spo=new THREE.Mesh(new THREE.CylinderGeometry(.015,.013,.05,16),tm);spo.position.set(5.68,Hc+.305,-3.4);g.add(spo);
 const lev=new THREE.Mesh(new THREE.BoxGeometry(.012,.012,.07),tm);lev.position.set(5.85,Hc+.12,-3.36);lev.rotation.x=-.35;g.add(lev);}
