import assert from 'node:assert/strict'
import {Expedition,top} from '../src/expedition.mjs'
import {dive,launch,floor} from '../src/lagoon.mjs'
const s=new Expedition(1,{i:2,flags:[true,true,false]})
const c=s.base
function dock(){
 Object.assign(s,{x:c.x+7,y:c.y+top(1,2,7,-4.55),z:c.z-4.55,ground:true})
}
dock()
assert.equal(s.boarding,false)
dive(s)
Object.assign(s,{x:c.x+launch.x,y:c.y+floor+launch.y,z:c.z+launch.z,found:true,cells:[1,1]})
assert.ok(s.press('e'))
assert.ok(!s.wet && s.flags[2])
s.yaw=0
for(let i=0;i<74&&!s.boarding;i++)s.tick(1/90,-1,0)
assert.ok(s.boarding)
for(const early of [true,false]){
 assert.equal(s.action.kind,'wheel');assert.ok(s.press('e'))
 assert.equal(s.rail,null);assert.equal(s.ground,false)
 assert.equal(s.press('jump'),false)
 assert.equal(s.press('slam'),false)
 assert.equal(s.y,c.y+.77)
 const save=s.save()
 for(let k=0;k<450;k++){
   s.tick(1/60,1,-1)
   const a=(k+1)*Math.PI/450
   assert.ok(Math.abs(s.z-(c.z-4.55+5.4*Math.sin(a)))<1e-5)
   assert.ok(Math.abs(s.y-(c.y+.77+5.4*(1-Math.cos(a))))<1e-5)
 }
 assert.deepEqual(s.save(),save)
 if(early)assert.ok(s.press('e'))
 else s.tick(7.55)
 assert.equal(s.wheelTime,null);assert.ok(s.ground);assert.ok(s.boarding)
 assert.ok(Math.abs(s.terrain.h-s.y)<1e-5)
}
s.yaw=0
for(let i=0;i<73;i++)s.tick(1/90,1,0)
assert.equal(s.action.kind,'ride')
assert.ok(s.press('e'));assert.ok(s.rail)
console.log('PASS return from dive, dock access, ride, early exit, progress, sled')
