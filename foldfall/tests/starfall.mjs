import assert from 'node:assert/strict'
import * as T from '../src/vendor/three.module.min.js'
import {cycle,meteorTracks,flight,meteorShower} from '../src/meteors.mjs'
import {Powder} from '../src/powder.mjs'
import {district,lights} from '../src/skate-batch.mjs'
const s=new Powder()
s.camera.tilt=15
s.watchStars()
assert.equal(s.dusk,true);assert.equal(s.camera.tilt,15)
assert.equal(s.starsUntil-s.showerStart,40)
const tracks=meteorTracks(),out={}
assert.deepEqual(tracks,meteorTracks())
for(const q of tracks){
 const [start,x,y,X,Y,d,tail]=q
 assert.ok(y>Y&&x>X)
 assert.ok(!flight(q,start+d+tail+.01,30,out))
 assert.ok(flight(q,start+d*.6,30,out))
 const a={...out}
 assert.ok(flight(q,start+d*.6+cycle,30,out))
 assert.ok(Math.abs(out.x-a.x)<1e-10)
 assert.ok(flight(q,start+d+tail*.5,30,out))
 assert.ok(out.nucleus===0&&out.length>0&&out.intensity>0)
 assert.ok(out.x<a.x&&out.y<a.y)
 assert.ok(!flight(q,start+d*.6,0,out))
}
const root=new T.Group(),render=meteorShower(root)
assert.equal(root.children.length,1)
const [sky]=root.children
s.tick(.86);render(s)
assert.ok(sky.visible&&sky.geometry.drawRange.count>=12)
const old=sky.geometry.attributes.position.array.slice()
render(s)
assert.deepEqual(old,sky.geometry.attributes.position.array)
s.shower(14);assert.equal(s.starsUntil,40)
s.tick(39.2);render(s);assert.equal(sky.visible,false)
s.shower(14);assert.equal(s.showerStart,s.env)
console.log('PASS shooting stars, persistent trails, camera settings, frozen photo clock and end of shower')
const scene=new T.Group(),base=new T.PlaneGeometry(220,120,32,16)
const initial=new T.Mesh(base,new T.MeshBasicMaterial())
initial.castShadow=true;scene.add(initial);district(scene,initial,50)
const indices=[]
for(const m of scene.children){
 assert.equal(m.castShadow,true);assert.equal(m.geometry.attributes.position,base.attributes.position)
 const ids=m.geometry.index.array
 for(let j=0;j<ids.length;j+=3)indices.push(ids.slice(j,j+3).join(','))
 for(const v of ids)assert.ok(m.geometry.boundingBox.containsPoint(new T.Vector3().fromBufferAttribute(base.attributes.position,v)))
}
const before=[]
for(let i=0;i<base.index.count;i+=3)before.push(base.index.array.slice(i,i+3).join(','))
assert.deepEqual(indices.sort(),before.sort())
const lamps=new T.Group()
for(let n=0;n<8;n++)lamps.add(new T.Sprite(new T.SpriteMaterial({blending:T.AdditiveBlending})))
lights(lamps)
assert.equal(lamps.children.length,1)
assert.equal(lamps.children[0].geometry.index.count,48)
console.log('PASS preserved triangles, culling bounds, shadow flags and additive light batch')
import {farTerrain,terrainPatch} from '../src/terrain.mjs'
const cam=new T.PerspectiveCamera(72,1,.09,1120)
const distant=new T.Group(),terrain=farTerrain(distant,new T.MeshBasicMaterial(),cam)
const parts=[[-24,-170],[-24,150],[185,0],[-240,0]].map(([x,z])=>new T.Mesh(terrainPatch(x,z,8,[8,8,8,8],()=>0)))
terrain.rebuild(parts)
const merged=distant.children[0].geometry
for(const wide of [false,true,false])for(const angle of [0,1.5,3.1,4.71]){
 cam.rotation.y=angle;cam.updateMatrixWorld()
 terrain.cull(wide)
 const f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 const expected=parts.flatMap(m=>wide||f.intersectsObject(m)?Array.from(m.geometry.index.array,i=>m.geometry.attributes.position.getX(i)):[])
 assert.deepEqual(Array.from(merged.index.array.slice(0,merged.drawRange.count),i=>merged.attributes.position.getX(i)),expected)
}
console.log('PASS distant terrain retains full geometry in camera turns and panoramas')
