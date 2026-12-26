import assert from 'node:assert/strict'
import {Powder,spots} from '../src/powder.mjs'
import {swell,surfHeight,period} from '../src/swell.mjs'
const s=new Powder()
for(let x=330;x<710;x+=5){
 const w=swell(x,8)
 assert.equal(w.freeze,1)
 assert.ok(w.h>6&&w.h<12)
 assert.equal(w.h,surfHeight(x,w.z,14))
 assert.equal(surfHeight(x,w.z,period),0)
 assert.equal(surfHeight(x,311,8),0)
}
s.reset(29)
s.tick(3.9,0,-1)
assert.ok(s.speed>29&&s.ground&&s.y>54)
s.tick(1.60,0,-1);s.press('jump')
let peak=0,passed=false
for(let j=0;j<110;j++){
 s.tick(.016,0,-1)
 peak=Math.max(peak,s.y)
 if(Math.abs(s.x-512)<2){
  passed=true
  assert.ok(!s.ground&&s.z>352&&s.z<398&&s.y+2<48+26)
 }
}
assert.ok(passed&&peak>59&&s.ground)
s.tick(1.7,1,0)
assert.ok(s.z>400&&s.y<49)
s.press('echo')
assert.equal(s.x,spots[29][1])
s.tick(4,0,-1);s.press('slam');s.tick(1)
assert.equal(s.speed,0)
for(let j=0;j<1400;j++){
 s.tick(.016)
 assert.ok(s.ground&&s.y===s.floorAt(s.x,s.z))
}
console.log('PASS rolling, frozen and thawing waves, surf boost, jump through arch, exit, restart, brake')
