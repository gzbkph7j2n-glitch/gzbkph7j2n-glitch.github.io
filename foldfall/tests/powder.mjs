import assert from 'node:assert/strict'
import {Powder,height,spots} from '../src/powder.mjs'
const s=new Powder()
for(let j=0;j<spots.length;j++){
 s.reset(j)
 assert.equal(s.y,s.floorAt(s.x,s.z));assert.ok(s.park)
 const x=s.x,z=s.z
 s.tick(2);assert.deepEqual([s.x,s.z],[x,z])
 // Brake before the take-off edge at the two narrow summits.
 s.tick(j>=14?.26:.52,0,-1)
 assert.ok(Math.hypot(s.x-x,s.z-z)>.8)
 s.press('slam');s.tick(.2);assert.equal(s.speed,0)
 s.press('jump');s.tick(.27);assert.ok(!s.ground);s.tick(1.5);assert.ok(s.ground)
}
s.reset(2);s.tick(.81,0,-1)
const v=s.speed;s.tick(.65);assert.ok(s.speed>v*.75)
s.press('shift');assert.ok(s.dusk)
s.press('e');assert.equal(s.x,spots[6][1])
s.reset(0);s.tick(12.5,0,-1);assert.ok(s.x>22,'can reach lake from summit in one run '+s.x)
s.reset(3);s.yaw=0
s.tick(.75,1,0);assert.ok(s.z>4);s.tick(2,-1,0);assert.ok(s.z<4)
s.press('dash');assert.ok(s.dash)
for(let i=0;i<700;i++){
 s.yaw+=.014;s.tick(.05,.35,-.85)
 assert.ok(Number.isFinite(s.y)&&Math.abs(s.z)<=480&&Math.abs(s.x)<=768)
}
s.reset()
s.tick(8.5,0,-1)
assert.ok(!s.ground&&s.y-height(s.x,s.z)>32,'clear the cliff')
s.tick(3,0,-1);assert.ok(s.ground&&s.x<470,'land on glacier')
s.tick(4,0,-1);assert.equal(s.inCave.name,'蓝鲸冰洞')
s.tick(5,0,-1);assert.ok(!s.inCave&&s.x<264)
s.tick(11,0,-1);assert.equal(s.location,'镜光湖')
s.tick(4,0,-1);assert.equal(s.location,'双桥冰河')
s.reset(11);s.tick(5,0,-1);assert.equal(s.inCave.name,'星河冰窟')
s.tick(5,0,-1);assert.ok(s.x>-456&&!s.inCave)
for(const [x,z,yaw,exit] of [[237,0,0,400],[-440,-158,Math.PI,-564]]){
 s.reset();Object.assign(s,{x,z,yaw,y:height(x,z)})
 s.tick(4,0,-1);assert.ok(s.inCave)
 s.tick(5,0,-1);assert.ok(!s.inCave&&(s.x-exit)*Math.cos(yaw)>0,'reverse crossing')
}
for(const [x,z,yaw] of [[767,0,0],[-767,0,Math.PI],[0,479,Math.PI/2],[0,-479,-Math.PI/2]]){
 s.reset();Object.assign(s,{x,z,yaw,y:height(x,z)})
 s.tick(1,0,-1)
 assert.ok(Math.abs(s.x)<=768&&Math.abs(s.z)<=480)
}
console.log('PASS 30 ski starts, turning, ice momentum, braking, jumping, daylight, cliff flight, both tunnels both ways, lake, town, four boundaries')

