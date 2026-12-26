import assert from 'node:assert/strict'
import {terrainPatch} from '../src/terrain.mjs'
import {skiView,skiDrag,readCamera,saveCamera,cameraDefaults} from '../src/ski-camera.mjs'
import {Powder,spots} from '../src/powder.mjs'
import {height,deepIce} from '../src/range.mjs'
const store=new Map(),local={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
assert.deepEqual(readCamera(local),cameraDefaults)
assert.ok(saveCamera(local,{distance:2,fov:83,sensitivity:1.5,tilt:7}))
assert.equal(readCamera(local).fov,83)
assert.equal(readCamera(local).distance,2)
for(const tilt of [-65,0,60]){
 const cfg={...cameraDefaults,tilt}
 assert.ok(skiView(cfg,skiDrag(0,-650,1,tilt)).aim< -1.4)
 assert.ok(skiView(cfg,skiDrag(0,650,1,tilt)).aim>1.4)
}
assert.equal(spots.length,29)
const s=new Powder()
s.reset(17);assert.ok(deepIce(s.x,s.z)>.98)
s.yaw=0;s.tick(2,0,-1);assert.ok(s.x>400 && s.ground)
s.reset(19);assert.ok(deepIce(s.x,s.z)>.98)
s.tick(5,0,-1);assert.ok(s.x> -120 && s.ground)
assert.ok(Math.abs(height(414,312)-height(414,343))<.01)
function edge(g,axis){
 const ids=[...new Set(g.index.array)].filter(i=>g.attributes.position.getComponent(i,axis)===48)
 return ids.map(i=>Object.values(g.attributes).flatMap(a=>[a.getX(i),a.getY(i),a.getZ(i)])).sort((a,b)=>a[0]-b[0]||a[2]-b[2])
}
for(const n of [8,12,16,24,32,48]){
 const k=n/2
 const fine=terrainPatch(0,0,n,[n,k,k,n])
 const east=terrainPatch(48,0,k,[k,k,k,k])
 const south=terrainPatch(0,48,k,[k,k,k,k])
 assert.deepEqual(edge(fine,0),edge(east,0))
 assert.deepEqual(edge(fine,2),edge(south,2))
 assert.equal(edge(fine,0).length,k+1)
 for(const g of [fine,east,south])g.dispose()
}
console.log('PASS camera persistence, full tilt, town, sea ice and matching LOD edges, heights, normals and materials')
