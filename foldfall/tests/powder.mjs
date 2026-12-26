import assert from 'node:assert/strict'
import {Powder,height,spots} from '../src/powder.mjs'
const s=new Powder()
for(let j=0;j<spots.length;j++){
 s.reset(j)
 assert.equal(s.y,height(s.x,s.z));assert.ok(s.park)
 const x=s.x,z=s.z
 s.tick(2);assert.deepEqual([s.x,s.z],[x,z])
 s.tick(.52,0,-1)
 assert.ok(Math.hypot(s.x-x,s.z-z)>.8)
 s.press('slam');s.tick(.2);assert.equal(s.speed,0)
 s.press('jump');s.tick(.27);assert.ok(!s.ground);s.tick(1.5);assert.ok(s.ground)
}
s.reset(2);s.tick(.81,0,-1)
const v=s.speed;s.tick(.65);assert.ok(s.speed>v*.75)
s.press('shift');assert.ok(s.dusk)
s.press('e');assert.equal(s.x,spots[0][1])
s.tick(12.5,0,-1);assert.ok(s.x>22,'can reach lake from summit in one run '+s.x)
s.reset(3);s.yaw=0
s.tick(.75,1,0);assert.ok(s.z>4);s.tick(2,-1,0);assert.ok(s.z<4)
s.press('dash');assert.ok(s.dash)
for(let i=0;i<700;i++){
 s.yaw+=.014;s.tick(.05,.35,-.85)
 assert.ok(Number.isFinite(s.y)&&Math.abs(s.z)<57&&s.x<99&&s.x>-106)
}
console.log('PASS free skiing, six starting points, steering, ice momentum, braking, jumping, daylight, continuous summit to lake and boundaries')
