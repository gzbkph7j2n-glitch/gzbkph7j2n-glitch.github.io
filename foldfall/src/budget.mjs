import * as T from './vendor/three.module.min.js'
export const key='foldfall.render.v21'
export const profiles=[
 {name:'省内存',ratio:1.16,pixels:460800,fps:30,shadow:0,lite:true,post:false},
 {name:'流畅',ratio:1.68,pixels:1020000,fps:45,shadow:0,lite:true,post:false},
 {name:'高清',ratio:2.5,pixels:2150000,fps:60,shadow:1280,lite:false,post:true},
 {name:'精细',ratio:3,pixels:4600000,fps:60,shadow:1536,lite:false,post:true},
 {name:'均衡',ratio:2,pixels:1400000,fps:45,shadow:0,lite:false,post:false}
]
// Keep all old manual IDs, including 0. Previously automatic users start sharp.
export function automatic(){return 2}
export function readProfile(){
 try{const v=localStorage.getItem(key);if(['0','1','2','3','4'].includes(v))return +v}catch{}
 return -1
}
export function ratioFor(w,h,dpr,idx,phone){
 const q=profiles[idx],desktop=!phone&&q.post
 return Math.min(Math.max(dpr,1)*(idx===3?1.26:1),desktop?3:q.ratio,Math.sqrt((desktop?8350000:q.pixels)/(w*h)))
}
// Write directly into sized, indexed buffers. Reuse the input geometry for all copies.
export function pack(root,{timber,bright,rand}){
 const parts=new Map(),inv=new T.Matrix4(),m=new T.Matrix4(),nm=new T.Matrix3()
 const v=new T.Vector3(),color=new T.Color()
 root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert()
 root.traverse(o=>{
  if(o.userData.col===undefined)return
  let p=parts.get(o.material)
  if(!p){p={list:[],vertices:0,indices:0,indexed:false};parts.set(o.material,p)}
  const g=o.geometry,n=g.attributes.position.count
  p.vertices+=n;p.indices+=g.index?.count??n;p.indexed||=!!g.index
  p.list.push({o,ox:o.material===timber?rand(0,2):0,oy:o.material===timber?rand(0,2):0})
 })
 root.clear()
 for(const [mat,{list,vertices,indices,indexed}] of parts){
  const out=new T.BufferGeometry(),pos=new Float32Array(vertices*3)
  const norm=mat.isMeshBasicMaterial?null:new Int8Array(vertices*3)
  const col=mat.vertexColors?new Uint8Array(vertices*3):null
  const uv=mat.map?new Float32Array(vertices*2):null
  const finish=mat.userData.finishes?new Uint8Array(vertices):null
  const ids=indexed?(vertices<65535?new Uint16Array(indices):new Uint32Array(indices)):null
  let cursor=0,base=0
  for(const {o,ox,oy} of list){
   const g=o.geometry,{position,normal,uv:tex}=g.attributes,n=position.count
   m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);color.set(o.userData.col)
   if(ids){
    if(g.index)for(let i=0;i<g.index.count;i++)ids[cursor++]=base+g.index.getX(i)
    else for(let i=0;i<n;i++)ids[cursor++]=base+i
   }
   if(finish)finish.fill(o.userData.finish||0,base,base+n)
   for(let i=0;i<n;i++){
    let k=(base+i)*3
    v.fromBufferAttribute(position,i).applyMatrix4(m).toArray(pos,k)
    v.fromBufferAttribute(normal,i).applyNormalMatrix(nm)
    if(norm){norm[k]=Math.round(v.x*127);norm[k+1]=Math.round(v.y*127);norm[k+2]=Math.round(v.z*127)}
    if(col){
     const f=255*(.88+.12*v.y)
     col[k]=Math.round(color.r*f);col[k+1]=Math.round(color.g*f);col[k+2]=Math.round(color.b*f)
    }
    if(uv&&tex){
     const u=(base+i)*2
     uv[u]=ox+tex.getX(i)*(mat===timber?.78:1)
     uv[u+1]=oy+tex.getY(i)*(mat===timber?.67:1)
    }
   }
   base+=n
  }
  out.setAttribute('position',new T.BufferAttribute(pos,3))
  if(norm)out.setAttribute('normal',new T.BufferAttribute(norm,3,true))
  if(col)out.setAttribute('color',new T.BufferAttribute(col,3,true))
  if(uv)out.setAttribute('uv',new T.BufferAttribute(uv,2))
  if(finish)out.setAttribute("finish",new T.BufferAttribute(finish,1))
  if(ids)out.setIndex(new T.BufferAttribute(ids,1))
  const mesh=new T.Mesh(out,mat)
  mesh.receiveShadow=mesh.castShadow=mat!==bright&&!mat.isMeshBasicMaterial
  root.add(mesh)
 }
}
// Dispose unique resources only. Never release materials/textures used by the player or another chunk.
export function release(root,keep,extra=[]){
 const resources=new Set(extra)
 root.removeFromParent()
 root.traverse(o=>{
  if(o.geometry&&!o.isSprite)resources.add(o.geometry)
  if(o.material){
   resources.add(o.material)
   for(const t of Object.values(o.material))if(t?.isTexture)resources.add(t)
  }
 })
 for(const o of resources)if(o&&!keep.has(o))o.dispose()
 root.clear()
}
