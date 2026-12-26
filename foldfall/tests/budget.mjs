import assert from 'node:assert/strict'
import * as T from '../src/vendor/three.module.min.js'
import {profiles,automatic,ratioFor,pack,release,readProfile,key} from '../src/budget.mjs'

assert.equal(automatic(true,375,undefined,6),0)
assert.equal(automatic(true,428,4,8),0)
assert.equal(automatic(true,430,undefined,4),0)
assert.equal(automatic(true,430,undefined,6),1)
assert.equal(automatic(false,1080,16,12),2)
assert.equal(profiles[0].fps,30)
assert.equal(profiles[0].shadow,0)
assert.equal(profiles[0].post,false)
for(let [i,q] of profiles.entries()){
 for(let [w,h] of [[812,375],[375,812],[1440,1024],[3840,2160]]){
  const r=ratioFor(w,h,3,i,true)
  assert.ok(r>0&&r<=q.ratio)
  assert.ok(w*h*r*r<=q.pixels+1e-5)
 }
}
assert.equal(readProfile(),-1)
const testStore={getItem:k=>k===key?'0':null}
Object.defineProperty(globalThis,'localStorage',{value:testStore,configurable:true})
assert.equal(readProfile(),0)
testStore.getItem=()=> '99'
assert.equal(readProfile(),-1)
delete globalThis.localStorage

const root=new T.Group(),parent=new T.Group()
parent.add(root);root.position.set(42,0,-5)
const bright=new T.MeshBasicMaterial({vertexColors:true})
const wood=new T.Texture(),timber=new T.MeshLambertMaterial({map:wood,vertexColors:true})
const box=new T.BoxGeometry()
for(const [material,geometry] of [[timber,box],[timber,box.toNonIndexed()],[bright,box]]){
 const part=new T.Mesh(geometry,material)
 part.userData.col=0xffffff;part.position.x=2;root.add(part)
}
pack(root,{timber,bright,rand:()=>0})
const [a,b]=root.children.map(m=>m.geometry)
assert.equal(a.index.count,72)
assert.equal(a.attributes.position.count,60)
assert.equal(a.attributes.position.getX(0),2.5)
assert.ok(a.attributes.normal.array instanceof Int8Array&&a.attributes.normal.normalized)
assert.ok(a.attributes.color.array instanceof Uint8Array&&a.attributes.color.normalized)
assert.equal(a.attributes.uv.count,60)
assert.equal(b.attributes.normal,undefined)
assert.equal(b.attributes.uv,undefined)
const freed=new Set()
for(const x of [a,b,bright,wood,timber])x.addEventListener('dispose',()=>freed.add(x))
release(root,new Set([wood,timber]))
assert.deepEqual(freed,new Set([a,b,bright]))
assert.equal(parent.children.length,0)
assert.equal(root.children.length,0)
console.log('Quality selection, render limits, packed meshes and shared resources passed')
