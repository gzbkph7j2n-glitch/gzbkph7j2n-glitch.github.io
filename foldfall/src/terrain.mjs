import * as T from './vendor/three.module.min.js'
import {height,iceDistance,tunnel,deepIce,step,oldTown} from './range.mjs'
import {bay,shoreLine} from './shore.mjs'
const {floor,hypot,min,max}=Math
const span=48
function surface(x,z){
 const d=iceDistance(x,z)
 return d<0?max(-1,d*.33):height(x,z)
}
// Coarser neighbours use a subset of each edge. Stitch with common indices,
// so even grazing views see one continuous surface rather than vertical skirts.
export function terrainPatch(x,z,n,edges,sample=surface){
 const row=n+1,total=row*row,h=span/n
 const pos=new Float32Array(total*3),climate=new Float32Array(total*3)
 const detail=new Float32Array(total*3),tri=[]
 const index=(i,j)=>{
  if(j===0||j===n)i-=i%(n/edges[j?2:0])
  if(i===0||i===n)j-=j%(n/edges[i?1:3])
  return j*row+i
 }
 const face=(a,b,c)=>{if(a!==b&&a!==c&&b!==c)tri.push(a,b,c)}
 for(let j=0,k=0;j<=n;j++)for(let i=0;i<=n;i++,k+=3){
  const X=x+i*h,Z=z+j*h,Y=sample(X,Z),c=tunnel(X,Z)
  pos.set([X,Y,Z],k)
  climate.set([deepIce(X,Z),c?step(0,8,min(X-c.a,c.b-X)):0,oldTown(X,Z)],k)
  const coast=bay(X,Z)
  // Sample along the sunlight vector for soft shadows beyond the local shadow map.
  const slope=max((sample(X+9,Z-3)-Y)/9,(sample(X+30,Z-10)-Y)/30)
  detail.set([coast,coast?Z-shoreLine(X):0,step(.19,.77,slope)],k)
  if(i&&j){
   const a=index(i-1,j-1),b=index(i-1,j),d=index(i,j-1),e=index(i,j)
   face(a,b,e);face(a,e,d)
  }
 }
 const g=new T.BufferGeometry()
 for(const [name,data] of Object.entries({position:pos,climate,detail}))g.setAttribute(name,new T.BufferAttribute(data,3))
 g.setIndex(tri);g.computeVertexNormals()
 // Normals at shared vertices must also agree across different sample rates.
 const normal=g.attributes.normal
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  if(i&&j&&i<n&&j<n)continue
  const X=x+i*h,Z=z+j*h
  const dx=sample(X-1,Z)-sample(X+1,Z),dz=sample(X,Z-1)-sample(X,Z+1)
  const l=hypot(dx,2,dz)
  normal.setXYZ(j*row+i,dx/l,2/l,dz/l)
 }
 g.computeBoundingSphere()
 return g
}
export function tiles(root,K,mat){
 const cache=new Map(),lite=K.lite
 // Reuse height samples across neighbouring patches and LOD changes.
 // Evict distant cells on travel so long sessions stay bounded.
 const samplesByCell=new Map()
 function sample(x,z){
  const a=floor(x/48),b=floor(z/48),id=a*256+b
  let cell=samplesByCell.get(id)
  if(!cell){cell={a,b,heights:new Map()};samplesByCell.set(id,cell)}
  const key=x*8192+z
  if(!cell.heights.has(key))cell.heights.set(key,surface(x,z))
  return cell.heights.get(key)
 }
 let prev=''
 return (s,wide)=>{
  const X=floor(s.x/24),Z=floor(s.z/24),key=X+','+Z+','+wide
  if(key===prev)return
  prev=key
  const active=new Set(),reach=wide?(lite?395:568):(lite?272:371),r=Math.ceil(reach/span)
  const samples=(a,b)=>{
   const d=hypot(span*a+12-24*X,span*b+12-24*Z)
   if(d>reach)return 0
   const level=d<59?0:d<119?1:d<(wide?240:180)?2:3
   return (lite?32:48)>>level
  }
  for(let a=floor(X/2)-r;a<=floor(X/2)+r;a++)for(let b=floor(Z/2)-r;b<=floor(Z/2)+r;b++){
   const n=samples(a,b)
   if(!n)continue
   const edges=[samples(a,b-1),samples(a+1,b),samples(a,b+1),samples(a-1,b)].map(v=>min(v||n,n))
   const id=a*256+b,signature=[n,...edges].join(',')
   let part=cache.get(id)
   if(part?.name!==signature){
    if(part){part.removeFromParent();part.geometry.dispose()}
    part=new T.Mesh(terrainPatch(span*a,span*b,n,edges,sample),mat)
    part.name=signature;part.receiveShadow=n>=16;root.add(part);cache.set(id,part)
   }
   active.add(id)
  }
  for(const [id,{a,b}] of samplesByCell)if(hypot(a*span-s.x,b*span-s.z)>reach+122)samplesByCell.delete(id)
  for(const [id,part] of cache)if(!active.has(id)){part.removeFromParent();part.geometry.dispose();cache.delete(id)}
 }
}
