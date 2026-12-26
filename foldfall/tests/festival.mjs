import assert from 'node:assert/strict'
import {Powder,spots} from '../src/powder.mjs'
import {carousel,festivalTick,gates,dial,visits} from '../src/festival.mjs'
import {deepIce,height} from '../src/range.mjs'
const events=[],s=new Powder((...msg)=>events.push(msg))
assert.deepEqual(spots.slice(-visits.length),visits)
s.reset(24)
for(let j=0;j<9;j++)s.tick(1,0,-1)
assert.equal(s.rings.size,gates.length)
assert.equal(events.filter(([k])=>k==='tone').length,6)
assert.ok(s.starsUntil>s.env)
s.tick(4.8,0,-1)
assert.ok(!s.ground&&s.y>height(s.x,s.z)+5)
assert.equal(s.location,'星环天文台')
s.reset(24)
assert.equal(s.rings.size,0)
s.reset(23)
events.length=0
for(let i=0;i<128;i++){
 const a=-Math.PI+2*Math.PI*(i+.5)/128
 s.x=carousel[0]+11.5*Math.cos(a);s.z=carousel[1]+11.5*Math.sin(a);s.speed=6
 assert.ok(deepIce(s.x,s.z)>.9)
 festivalTick(s)
}
assert.equal(events.length,8)
assert.ok(s.musicUntil>s.env)
s.reset(25)
s.tick(3.2,0,-1)
assert.ok(!s.ground&&s.vy>0)
assert.ok(Math.abs(s.x-dial[0])<7)
s.reset(19);s.tick(4.8,0,-1)
assert.ok(s.x>-118&&s.ground)
console.log('PASS musical keys, six star gates, continuous crossing, meteor launch, free passage under clock tower')
// Both ramps can be approached from the ice. Crossings preserve the chosen layer.
s.reset(27)
assert.equal(s.location,'冰桥东坡')
assert.equal(s.skyway,false)
s.tick(6,0,-1)
assert.ok(s.skyway&&s.y>82&&s.ground)
s.press('slam');s.tick(1)
assert.equal(s.speed,0)
s.press('jump');s.tick(.31)
assert.ok(s.y>s.terrain.h+.5)
s.tick(1.5)
assert.equal(s.y,s.terrain.h)
s.tick(7,0,-1)
assert.ok(s.x< -495&&!s.skyway&&s.ground)
s.press('slam');s.yaw=0
s.tick(7,0,-1)
assert.ok(s.skyway&&s.y>78)
s.tick(8,0,-1)
assert.ok(!s.skyway&&s.x> -255)
s.reset(28)
s.tick(2,1,0)
assert.ok(s.skyway&&s.ground&&s.y>80)
s.reset(24)
s.tick(2.55,0,-1)
assert.ok(!s.skyway&&s.y<59)
console.log('PASS two-way skywalk, braking, jumps, guardrails, underpass')
