import assert from 'node:assert/strict'
import {Powder,spots,basaltStacks} from '../src/powder.mjs'
import {swell,surfHeight,period,lockTime,roofAt,elevation} from '../src/swell.mjs'
const s=new Powder()
for(let x=330;x<710;x+=5){
 const w=swell(x,8)
 assert.equal(w.freeze,1)
 assert.equal(w.base,surfHeight(x,w.z,14))
 assert.equal(surfHeight(x,w.z,period),0)
 assert.equal(surfHeight(x,311,8),0)
 assert.equal(swell(x,lockTime-.01).freeze,0)
 assert.equal(swell(x,lockTime+.14).freeze,1)
 for(const key of ['rx','ry','z','skin','angle','base','flow'])assert.equal(w[key],swell(x,17)[key])
 if(w.tube===1){
  assert.ok(w.angle>Math.PI)
  assert.ok(roofAt(w,0)-elevation(w,0)>12)
  // The curled lip has swung past vertical, with an open slot underneath it.
  const d=w.rx*Math.cos(w.angle)
  assert.ok(roofAt(w,d)-elevation(w,d)>3.4)
  assert.equal(roofAt(w,-w.rx-2),Infinity)
  assert.equal(roofAt(swell(x,1),0),Infinity)
 }
}
s.reset(29)
let inside=false,entries=0
for(let i=0;i<750;i++){
 s.tick(.016,0,-1)
 const roof=s.waveRoof(s.x,s.z)
 assert.ok(s.y+2<roof)
 if(!inside&&Number.isFinite(roof))entries++
 inside=Number.isFinite(roof)
}
assert.equal(entries,2)
assert.ok(s.x>689&&!inside)
s.reset(29)
s.tick(3.5,0,-1)
assert.ok(s.speed>29&&s.ground&&Number.isFinite(s.waveRoof(s.x,s.z)))
s.tick(1.55,-1,0)
assert.ok(s.z<350&&s.y===48)
s.reset(29)
s.tick(3,0,-1)
s.tick(.48,1,0)
s.press('jump')
for(let i=0;i<85;i++){
 s.tick(.016,1,0)
 const w=swell(s.x,s.env-s.surfEpoch)
 assert.ok(s.z<w.z+w.rx)
 assert.ok(s.y+2<=s.waveRoof(s.x,s.z))
}
s.reset(29)
s.tick(5.5,0,-1);s.press('jump')
let peak=0,passed=false
for(let j=0;j<110;j++){
 s.tick(.016,0,-1)
 peak=Math.max(peak,s.y)
 if(Math.abs(s.x-512)<2){
  passed=true
  assert.ok(!s.ground&&s.z>352&&s.z<398&&s.y+2<48+26)
 }
}
assert.ok(passed&&peak>58&&s.ground)
s.press('echo')
assert.equal(s.x,spots[29][1])
s.tick(4,0,-1);s.press('slam');s.tick(1)
assert.equal(s.speed,0)
for(let j=0;j<1400;j++){
 s.tick(.016)
 assert.ok(s.ground&&s.y===s.floorAt(s.x,s.z))
}
s.reset(16)
s.tick(3,-1,0)
assert.ok(basaltStacks.every(([x,z,r])=>Math.hypot(s.x-x,s.z-z)>=r-.01))
console.log('PASS two frozen barrels, open lip escape, wall and roof, arch jump, restart, thaw, coastal columns')
