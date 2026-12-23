/* 栖居 · 建筑：阳光房别墅（两层主屋 + 玻璃阳光房 + 花园）
   墙、楼板、楼梯、屋顶、阳光房钢框玻璃用几何体搭，贴 Poly Haven 的 PBR 材质（CC0）。家具与植物全是真实模型（catalog.js）。 */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const H1=3.0,SLAB=.2,F2=H1+SLAB,H2=2.8,TOP=F2+H2;
export const HOUSE={x0:-6,x1:6,z0:-5,z1:1},SUN={x0:-5.6,x1:3.4,z0:1,z1:5.4,h:2.62,hw:3.38},STAIR={x0:-1.6,x1:2.4,z0:-4.95,z1:-3.9,n:16};
export const SUN_DOOR=[-2.225,-1.1];
export function buildArch(T,M){ // T: 纹理表；M: 共享材质工厂
 const root=new THREE.Group();root.name='arch';
 const G={f1:new THREE.Group(),f2:new THREE.Group(),roof:new THREE.Group(),sun:new THREE.Group(),out:new THREE.Group()};for(const k in G){G[k].name='g_'+k;root.add(G[k])}
 const walls=[];
 const box=(w,h,d,mat,x,y,z,parent,ry=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;parent&&parent.add(m);return m};
 /* 世界坐标 UV 的盒子（地面、台面） */
 const uvBox=(w,h,d,mat,x,y,z,parent,s=1)=>{const g=new THREE.BoxGeometry(w,h,d);const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const X=p.getX(i)+x,Y=p.getY(i)+y,Z=p.getZ(i)+z,ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i));if(ay>.5)uv.setXY(i,X/s,Z/s);else if(ax>.5)uv.setXY(i,Z/s,Y/s);else uv.setXY(i,X/s,Y/s)}
  const m=new THREE.Mesh(g,mat);m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=true;parent&&parent.add(m);return m};
 /* 墙：沿 (x0,z0)->(x1,z1)，底 y0，高 h；holes:[{a,b,y0,y1,door,glass,mull}]（a,b 为沿墙距离，y 相对墙底）；inner:+1 表示左手法线朝内 */
 function wall(o){const {x0,z0,x1,z1,y0,h,holes=[],th=.2,ext=true,parent,floor,name}=o;const L=Math.hypot(x1-x0,z1-z0);
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(L,0);sh.lineTo(L,h);sh.lineTo(0,h);sh.lineTo(0,0);
  holes.forEach(q=>{const p=new THREE.Path();p.moveTo(q.a,q.y0);p.lineTo(q.a,q.y1);p.lineTo(q.b,q.y1);p.lineTo(q.b,q.y0);p.lineTo(q.a,q.y0);sh.holes.push(p)});
  const g=new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:1});g.translate(0,0,-th/2);
  const grp=new THREE.Group();grp.name=name||'wall';const outer=new THREE.Mesh(g,ext?M.extWall:M.intWall);outer.castShadow=true;outer.receiveShadow=true;grp.add(outer);
  // 室内一侧贴内墙漆，外墙两面都留外墙
  const sg=new THREE.ShapeGeometry(sh);if(ext){const a=new THREE.Mesh(sg,M.intWall);a.position.z=th/2+.003;a.receiveShadow=true;grp.add(a)}
  else{const a=new THREE.Mesh(sg,M.intWall);a.position.z=th/2+.002;a.receiveShadow=true;grp.add(a);const b=new THREE.Mesh(sg,M.intWall);b.position.z=-th/2-.002;b.rotation.y=0;b.scale.z=-1;b.receiveShadow=true;grp.add(b)}
  // 踢脚线（室内侧）
  const segs=[];let u=0;holes.filter(q=>q.y0<.05).sort((p,q)=>p.a-q.a).forEach(q=>{segs.push([u,q.a]);u=q.b});segs.push([u,L]);
  segs.forEach(([a,b])=>{if(b-a<.05)return;const s=box(b-a,.09,.018,M.skirt,(a+b)/2,.045,th/2+.012,grp);s.castShadow=false;if(!ext){const s2=box(b-a,.09,.018,M.skirt,(a+b)/2,.045,-th/2-.012,grp);s2.castShadow=false}});
  // 窗框 / 门框（黑钢细框）+ 玻璃
  holes.forEach(q=>{const w=q.b-q.a,hh=q.y1-q.y0,cx=(q.a+q.b)/2,cy=(q.y0+q.y1)/2,f=.045,d=Math.min(th,.12);
   // 框比洞口边多伸进 6mm，不和墙洞内侧面共面（共面会 z-fighting 闪）
   const o=.006,fr=[[w+f*2,f+o,cx,q.y1+f/2-o/2],[f+o,hh,q.a-f/2+o/2,cy],[f+o,hh,q.b+f/2-o/2,cy]];if(!q.door)fr.push([w+f*2,f+o,cx,q.y0-f/2+o/2]);
   fr.forEach(([fw,fh,fx,fy])=>{const m=box(fw,fh,d,M.steel,fx,fy,0,grp);m.castShadow=false;m.receiveShadow=false});
   if(!q.door){const sill=box(w+.12,.035,th+.06,M.sill,cx,q.y0-.0135,0,grp);sill.castShadow=false}
   if(q.glass!==false&&!q.door){const gl=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),M.glass);gl.position.set(cx,cy,0);grp.add(gl);
    const nm=q.mull??(w>1.1?Math.round(w/.75)-1:0);for(let k=1;k<=nm;k++){const m=box(.03,hh-.002,.05,M.steel,q.a+w*k/(nm+1),cy,0,grp);m.castShadow=false;m.receiveShadow=false}
    if(hh>1.6){const m=box(w-.002,.03,.05,M.steel,cx,q.y0+hh*.72,0,grp);m.castShadow=false;m.receiveShadow=false}}});
  const dx=(x1-x0)/L,dz=(z1-z0)/L;grp.position.set(x0,y0,z0);grp.rotation.y=-Math.atan2(dz,dx);
  parent.add(grp);const n=o.n||[dz,-dx];walls.push({grp,n,floor,kind:ext?'ext':'int',y0,h,cut:0});return grp}
 /* ---------- 一层 ---------- */
 const f1=G.f1,f2=G.f2;
 uvBox(12.2,.3,6.2,M.parquet,0,-.15,-2,f1,1);
 uvBox(9.2,.3,4.6,M.tiles,(SUN.x0+SUN.x1)/2,-.151,(SUN.z0+SUN.z1)/2+.1,G.sun,1);
 // 用世界坐标写洞口更直观：把 [x 区间] 换算成沿墙距离
 const along=(seg,v)=>seg.x0!==seg.x1?Math.abs(v-seg.x0):Math.abs(v-seg.z0);
 function W(spec){const holes=(spec.ho||[]).map(q=>{const a=along(spec,q[0]),b=along(spec,q[1]);return {a:Math.min(a,b),b:Math.max(a,b),y0:q[2],y1:q[3],door:q[4]==='d',mull:q[5]}});return wall({...spec,holes})}
 // 外墙法线朝外：沿墙方向的左手边朝外
 W({name:'w1_back',x0:6,z0:-5,x1:-6,z1:-5,y0:0,h:H1,parent:f1,floor:1,n:[0,-1],ho:[[-4.6,-3.2,.95,2.35],[3.3,5.4,1.3,2.3]]});
 W({name:'w1_left',x0:-6,z0:-5,x1:-6,z1:1,y0:0,h:H1,parent:f1,floor:1,n:[-1,0],ho:[[-3.3,-1.7,.55,2.5]]});
 W({name:'w1_right',x0:6,z0:1,x1:6,z1:-5,y0:0,h:H1,parent:f1,floor:1,n:[1,0],ho:[[-.3,-1.35,0,2.3,'d']]});
 W({name:'w1_front',x0:-6,z0:1,x1:6,z1:1,y0:0,h:H1,parent:f1,floor:1,n:[0,1],ho:[[-5.2,-.8,0,2.55,'d'],[.8,2.8,0,2.55,'d'],[4.0,5.4,.9,2.3]]});
 // 一层顶（二层楼板，带楼梯洞）
 {const sh=new THREE.Shape();sh.moveTo(-6.1,-5.1);sh.lineTo(6.1,-5.1);sh.lineTo(6.1,1.1);sh.lineTo(-6.1,1.1);sh.lineTo(-6.1,-5.1);
  const hp=new THREE.Path();hp.moveTo(STAIR.x0,STAIR.z0-.05);hp.lineTo(STAIR.x0,STAIR.z1);hp.lineTo(STAIR.x1,STAIR.z1);hp.lineTo(STAIR.x1,STAIR.z0-.05);hp.lineTo(STAIR.x0,STAIR.z0-.05);sh.holes.push(hp);
  const g=new THREE.ExtrudeGeometry(sh,{depth:SLAB,bevelEnabled:false});g.rotateX(Math.PI/2);g.translate(0,F2,0);
  // 顶面 UV：用 x,z（ExtrudeGeometry 的 cap UV 就是 shape 坐标），侧面用外墙
  const m=new THREE.Mesh(g,[M.parquet,M.extWall]);m.receiveShadow=true;m.castShadow=true;m.name='slab2';f2.add(m)}
 // 楼梯：实心踏步 + 橡木踏板 + 玻璃栏板
 {const n=STAIR.n,run=(STAIR.x1-STAIR.x0)/n,rise=F2/n,wd=STAIR.z1-STAIR.z0;const gs=[],gt=[];
  for(let k=0;k<n;k++){const top=(k+1)*rise,x=STAIR.x0+run*(k+.5);const b=new THREE.BoxGeometry(run,top-.03,wd);b.translate(x,(top-.03)/2,(STAIR.z0+STAIR.z1)/2);gs.push(b);
   const t=new THREE.BoxGeometry(run+.02,.035,wd+.01);t.translate(x+.01,top-.0175,(STAIR.z0+STAIR.z1)/2);gt.push(t)}
  const ms=new THREE.Mesh(mergeGeometries(gs),M.intWall);ms.castShadow=ms.receiveShadow=true;f1.add(ms);
  const mt=new THREE.Mesh(mergeGeometries(gt),M.oak);mt.castShadow=mt.receiveShadow=true;f1.add(mt);
  const L=Math.hypot(STAIR.x1-STAIR.x0,F2),ang=Math.atan2(F2,STAIR.x1-STAIR.x0);const gl=new THREE.Mesh(new THREE.PlaneGeometry(L,.9),M.glass);gl.position.set((STAIR.x0+STAIR.x1)/2,F2/2+.55,STAIR.z1+.02);gl.rotation.z=ang;f1.add(gl);
  const rail=box(L,.035,.05,M.steel,(STAIR.x0+STAIR.x1)/2,F2/2+1.0,STAIR.z1+.02,f1);rail.rotation.z=ang}
 /* ---------- 二层 ---------- */
 W({name:'w2_back',x0:6,z0:-5,x1:-6,z1:-5,y0:F2,h:H2,parent:f2,floor:2,n:[0,-1],ho:[[3.6,5.0,.9,2.2]]});
 W({name:'w2_left',x0:-6,z0:-5,x1:-6,z1:1,y0:F2,h:H2,parent:f2,floor:2,n:[-1,0],ho:[[-2.9,-1.3,.7,2.3]]});
 W({name:'w2_right',x0:6,z0:1,x1:6,z1:-5,y0:F2,h:H2,parent:f2,floor:2,n:[1,0],ho:[[-3.6,-4.6,.85,2.2]]});
 W({name:'w2_front',x0:-6,z0:1,x1:6,z1:1,y0:F2,h:H2,parent:f2,floor:2,n:[0,1],ho:[[-4.8,-1.8,.5,2.4],[1.0,2.2,.4,2.4],[3.0,4.8,.95,2.3]]});
 W({name:'w2_part',x0:0,z0:-3.9,x1:0,z1:1,y0:F2,h:H2,parent:f2,floor:2,ext:false,th:.12,n:[1,0],ho:[[-3.85,-2.95,0,2.15,'d']]});
 // 楼梯井护栏（玻璃 + 钢扶手）
 {const y=F2+.5;const a=new THREE.Mesh(new THREE.PlaneGeometry(STAIR.x1-STAIR.x0,.95),M.glass);a.position.set((STAIR.x0+STAIR.x1)/2,y,STAIR.z1);f2.add(a);
  box(STAIR.x1-STAIR.x0,.035,.05,M.steel,(STAIR.x0+STAIR.x1)/2,F2+.98,STAIR.z1,f2);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(STAIR.z1-STAIR.z0,.95),M.glass);b.rotation.y=Math.PI/2;b.position.set(STAIR.x0,y,(STAIR.z0+STAIR.z1)/2);f2.add(b);box(.05,.035,STAIR.z1-STAIR.z0,M.steel,STAIR.x0,F2+.98,(STAIR.z0+STAIR.z1)/2,f2)}
 /* ---------- 屋顶（双坡，灰瓦） ---------- */
 {const rz=-2,rh=1.6,ov=.5;
  [[1.0+ov,1],[-5-ov,-1]].forEach(([ze,s])=>{const ye=TOP-ov*rh/3.0,dz=rz-ze,dy=TOP+rh-ye,L=Math.hypot(dz,dy);const g=new THREE.BoxGeometry(13.0,.16,L);
   const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/1.6,p.getZ(i)/1.6);
   const m=new THREE.Mesh(g,M.roof);m.castShadow=m.receiveShadow=true;m.position.set(0,(ye+TOP+rh)/2+.08,(ze+rz)/2);m.rotation.x=Math.atan2(dy,dz)*(s>0?1:1)*(s>0?1:-1)*-1+(s>0?0:0);
   m.rotation.x=s>0?Math.atan2(dy,-dz):-Math.atan2(dy,dz);G.roof.add(m)});
  [-6,6].forEach(x=>{const sh=new THREE.Shape();sh.moveTo(-3,0);sh.lineTo(3,0);sh.lineTo(0,rh);sh.lineTo(-3,0);const g=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false});g.translate(0,0,-.1);
   const m=new THREE.Mesh(g,M.extWall);m.rotation.y=Math.PI/2;m.position.set(x,TOP,rz);m.castShadow=true;m.receiveShadow=true;G.roof.add(m)});
  box(13.05,.1,.26,M.steel,0,TOP+rh+.1,rz,G.roof);
  box(12.3,.16,.3,M.extWall,0,TOP+.08,1.02,G.roof);box(12.3,.16,.3,M.extWall,0,TOP+.08,-5.02,G.roof);box(.3,.16,6.3,M.extWall,-6.02,TOP+.08,-2,G.roof);box(.3,.16,6.3,M.extWall,6.02,TOP+.08,-2,G.roof)}

 /* ---------- 阳光房：钢框 + 玻璃墙 + 玻璃屋顶 + 矮墙；朝镜头的一面也能压低 ---------- */
 {const S=G.sun,P=.075,bays=8,bx=(SUN.x1-SUN.x0)/bays,sideB=4,bz=(SUN.z1-SUN.z0)/sideB,pl=.38,eave=SUN.h,hw=SUN.hw;
  const xs=[...Array(bays+1)].map((_,k)=>SUN.x0+bx*k),zs=[...Array(sideB+1)].map((_,k)=>SUN.z0+bz*k);
  const door=k=>Math.abs(xs[k]-SUN_DOOR[0])<.01;const yAt=z=>eave+(hw-eave)*(SUN.z1-z)/(SUN.z1-SUN.z0);
  const face=(name,n)=>{const g=new THREE.Group();g.name=name;S.add(g);walls.push({grp:g,n,floor:1,kind:'sun',y0:0,h:eave,cut:0});return g};
  const FR=face('sun_front',[0,1]),LF=face('sun_left',[-1,0]),RT=face('sun_right',[1,0]);const RF=new THREE.Group();RF.name='sun_roof';S.add(RF);G.sunRoof=RF;
  xs.forEach(x=>box(P,eave,P,M.steel,x,eave/2,SUN.z1,FR));
  zs.slice(0,-1).forEach(z=>{const h=yAt(z);box(P,h,P,M.steel,SUN.x0,h/2,z,LF);box(P,h,P,M.steel,SUN.x1,h/2,z,RT)});
  box(SUN.x1-SUN.x0+P,.14,.12,M.steel,(SUN.x0+SUN.x1)/2,eave-.07,SUN.z1,FR);
  for(let k=0;k<bays;k++){const cx=xs[k]+bx/2;if(door(k)){box(bx,.06,.1,M.steel,cx,2.2,SUN.z1,FR);continue}
   uvBox(bx-P,pl,.22,M.extWall,cx,pl/2,SUN.z1,FR,1.2);box(bx-P+.02,.03,.28,M.sill,cx,pl+.015,SUN.z1,FR);
   const g=new THREE.Mesh(new THREE.PlaneGeometry(bx-P,eave-.14-pl-.03),M.glass);g.position.set(cx,(pl+.03+eave-.14)/2,SUN.z1);FR.add(g);box(bx,.04,.06,M.steel,cx,2.2,SUN.z1,FR)}
  [[SUN.x0,LF],[SUN.x1,RT]].forEach(([x,F])=>{for(let k=0;k<sideB;k++){const za=zs[k],zb=zs[k+1],cz=(za+zb)/2;
   uvBox(.22,pl,bz-P,M.extWall,x,pl/2,cz,F,1.2);box(.28,.03,bz-P+.02,M.sill,x,pl+.015,cz,F);
   const sh=new THREE.Shape();const ya=yAt(za)-.14,yb=yAt(zb)-.14;sh.moveTo(za+P/2,pl+.03);sh.lineTo(zb-P/2,pl+.03);sh.lineTo(zb-P/2,yb);sh.lineTo(za+P/2,ya);
   const g=new THREE.Mesh(new THREE.ShapeGeometry(sh),M.glass);g.rotation.y=-Math.PI/2;g.position.x=x;F.add(g);box(.06,.04,bz,M.steel,x,2.2,cz,F)}
   const L=Math.hypot(SUN.z1-SUN.z0,hw-eave);const b=box(.12,.14,L,M.steel,x,(eave+hw)/2-.07,(SUN.z0+SUN.z1)/2,RF);b.rotation.x=Math.atan2(hw-eave,SUN.z1-SUN.z0)});
  const L=Math.hypot(SUN.z1-SUN.z0,hw-eave),ang=Math.atan2(hw-eave,SUN.z1-SUN.z0);
  const rg=new THREE.Mesh(new THREE.PlaneGeometry(SUN.x1-SUN.x0,L),M.glassRoof);rg.rotation.x=-Math.PI/2+ang;rg.position.set((SUN.x0+SUN.x1)/2,(eave+hw)/2+.01,(SUN.z0+SUN.z1)/2);rg.name='sunroof';RF.add(rg);
  xs.forEach(x=>{const r=box(.05,.09,L,M.steel,x,(eave+hw)/2-.04,(SUN.z0+SUN.z1)/2,RF);r.rotation.x=ang});
  box(SUN.x1-SUN.x0,.1,.1,M.steel,(SUN.x0+SUN.x1)/2,hw-.05,SUN.z0+.05,RF)}
 /* ---------- 花园：草地、石板露台、小径 ---------- */
 {const O=G.out;
  const gg=new THREE.CircleGeometry(60,72);gg.rotateX(-Math.PI/2);const uv=gg.attributes.uv,p=gg.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/2.6,p.getZ(i)/2.6);
  const gr=new THREE.Mesh(gg,M.grass);gr.position.y=-.02;gr.receiveShadow=true;gr.name='ground';O.add(gr);
  uvBox(11.4,.06,2.4,M.paving,(SUN.x0+SUN.x1)/2,-.0,SUN.z1+1.3,O,1.5);
  uvBox(1.4,.06,4.6,M.paving,-1.66,-.001,SUN.z1+4.6,O,1.5);
  uvBox(2.2,.06,1.4,M.paving,6.9,-.002,-.8,O,1.5);
  uvBox(12.6,.05,.6,M.paving,0,-.003,-5.35,O,1.5);
  // 主屋外墙基座（勒脚）
  uvBox(12.3,.25,.02,M.paving,0,.0,-5.11,O,1.5)}
 return {root,G,walls}
}
