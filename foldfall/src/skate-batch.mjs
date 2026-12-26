import * as T from './vendor/three.module.min.js'

// Split a large static mesh into independently culled index lists. Positions,
// normals, colours, and UVs are shared. Bounds include every triangle vertex.
// Each pass (eye, mirror, sun, panorama) culls against its own frustum.
export function district(parent,mesh,span){
 const g=mesh.geometry,p=g.attributes.position,index=g.index
 const count=index?index.count:p.count
 const parts=new Map(),pt=new T.Vector3()
 for(let i=0;i<count;i+=3){
  const a=index?index.getX(i):i
  const key=Math.floor(p.getX(a)/span)*4096+Math.floor(p.getZ(a)/span)
  let chunk=parts.get(key)
  if(!chunk){chunk={ids:[],bounds:new T.Box3()};parts.set(key,chunk)}
  for(let j=i;j<i+3;j++){
   const v=index?index.getX(j):j
   chunk.ids.push(v)
   chunk.bounds.expandByPoint(pt.fromBufferAttribute(p,v))
  }
 }
 if(parts.size<2)return
 parent.remove(mesh)
 for(const {ids,bounds} of parts.values()){
  const geom=new T.BufferGeometry()
  for(const name in g.attributes)geom.setAttribute(name,g.attributes[name])
  geom.setIndex(ids);geom.boundingBox=bounds;geom.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
  const draw=new T.Mesh(geom,mesh.material)
  draw.castShadow=mesh.castShadow;draw.receiveShadow=mesh.receiveShadow
  draw.matrixAutoUpdate=false;draw.matrix.copy(mesh.matrix)
  parent.add(draw)
 }
}
export function cluster(group,span){
 for(const child of [...group.children]){
  const g=child.geometry
  if(child.isMesh&&(g.index?.count??g.attributes.position.count)>=42000)district(group,child,span)
 }
}

// Static additive lantern sprites use the same texture and blending. Keep
// their centres in parent space and align each quad to the current camera.
export function lights(parent){
 const all=parent.children.filter(o=>o.isSprite&&o.material.blending===T.AdditiveBlending)
 if(all.length<3)return
 const data=[],corners=[],colors=[],ids=[]
 const g=new T.BufferGeometry(),map=all[0].material.map
 for(const sprite of all){
  if(sprite.material.map!==map)continue
  const base=data.length/3
  for(let j=0;j<4;j++){
   data.push(...sprite.position.toArray())
   corners.push(j===0||j===3?0:1,j<2?0:1,sprite.scale.x)
   colors.push(...sprite.material.color.toArray(),sprite.material.opacity)
  }
  ids.push(base,base+1,base+2,base,base+2,base+3)
  parent.remove(sprite);sprite.material.dispose()
 }
 g.setAttribute('position',new T.Float32BufferAttribute(data,3))
 g.setAttribute('corner',new T.Float32BufferAttribute(corners,3))
 g.setAttribute('tint',new T.Float32BufferAttribute(colors,4))
 g.setIndex(ids)
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:true,
  uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),map:{value:map}},
  vertexShader:`attribute vec3 corner;attribute vec4 tint;
   varying vec2 v;varying vec4 colorLamp;
   #include <fog_pars_vertex>
   void main(){
    v=corner.xy;colorLamp=tint;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    mvPosition.xy+=(v-.5)*corner.z;
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
   }`,
  fragmentShader:`uniform sampler2D map;varying vec2 v;varying vec4 colorLamp;
   #include <fog_pars_fragment>
   void main(){
    gl_FragColor=texture2D(map,v)*colorLamp;
    #include <colorspace_fragment>
    #include <fog_fragment>
   }`
 })
 const lamps=new T.Mesh(g,mat)
 lamps.frustumCulled=false;parent.add(lamps)
}
