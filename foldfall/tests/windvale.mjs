import {Journey,rails,ridges,swings,curve,bridges,floor,lights,islands} from '../src/valley.mjs'
import assert from 'node:assert/strict'
let s
function at(x,z,y=0){
 s=new Journey({camp:{x,y,z}})
 assert.equal(s.x,x);assert.equal(s.y,y)
}
function show(){return JSON.stringify([s.x,s.y,s.z,s.i,s.hint,s.action?.kind])}
function use(k='e'){assert.ok(s.press(k),k+' '+show())}
function eq(x,z,y=0,r=.15){assert.ok(Math.hypot(s.x-x,s.z-z,s.y-y)<r,show()+' to '+[x,y,z])}
function walk(x,z){
 const a=s.yaw,dx=x-s.x,dz=z-s.z,r=Math.hypot(dx,dz)
 if(r>.0001)s.tick(r/5.6,(dz*Math.cos(a)-dx*Math.sin(a))/r,-(dz*Math.sin(a)+dx*Math.cos(a))/r)
}
for(let l of rails)for(let end of [0,1]){
 at(l[end],l[2],l[3+end]);use();s.tick(.8);assert.ok(s.rail);use('dash');s.tick(3)
 eq(l[1-end],l[2],l[4-end]);assert.ok(s.ground)
 use();s.tick(.5);use();s.tick(.6);eq(l[1-end],l[2],l[4-end])
}
console.log('PASS all rails, acceleration and reversal')
for(let l of swings)for(let end of [0,1]){
 at(l[end],l[2],l[3]);use();s.tick(1);assert.ok(s.swing&&s.y<l[3]);s.tick(1);eq(l[1-end],l[2],l[3])
}
console.log('PASS every swing in both directions')
for(let r of ridges){
 at(r.x,-14+14*r.sign);walk(r.x,-14+r.sign*5.35);use();s.tick(r.y/3.9+.002,0,-1)
 eq(r.x,-14+3.47*r.sign,r.y);use();s.tick(r.y/3.9+.002,0,1);eq(r.x,-14+5.12*r.sign,0)
}
console.log('PASS climb up and down all cliffs')
for(const line of bridges)for(let d of [1,-1]){
 let p=curve(line,d===1?0:1)
 at(p.x,p.z,floor(p.x,p.z).h)
 for(let k=1;k<=150;k++){p=curve(line,d>0?k/150:1-k/150);walk(p.x,p.z);eq(p.x,p.z,floor(p.x,p.z).h,.28)}
}
console.log('PASS every boardwalk both ways')
for(let j=0;j<4;j++)for(let d of [1,-1]){
 const i=d===1?j:j+1
 at(i*20+d*7,islands[i].z);s.flags.fill(true);use('shift');s.tick(.8);s.tick(.8,d);s.tick(1)
 assert.ok(s.ground&&!s.side&&!s.turn&&s.i===i+d,show())
}
console.log('PASS crossings and unfolding')
at(8,0);use();s.tick(1.45);use('jump');s.tick(3);assert.ok(s.ground&&!s.rail,show())
at(4.55,-14,6);use();s.tick(.85);use('jump');s.tick(2);assert.ok(s.ground&&!s.swing,show())
at(0,-9);use();s.tick(.7,0,-1);use('jump');s.tick(2);assert.ok(s.ground&&!s.climbing,show())
console.log('PASS release and recovery')
for(const [i,row] of lights.entries())for(const [x,z,h=0] of row){
 at(i*20+x,islands[i].z+z,h);s.tick(.1);assert.ok(s.collected.size===1,show())
}
console.log('PASS all fireflies')
let finished=false
s=new Journey({},event=>{if(event==='final')finished=true})
walk(4,0);use();assert.ok(s.flags[0]);use('shift');s.tick(.8);s.tick(1.34,1);s.tick(.8)
walk(17,-28);use('echo');walk(25,-28);use();assert.ok(s.flags[1]);use('shift');s.tick(.8);s.tick(1.2,1);s.tick(.8)
walk(42.6,0);use('slam');s.tick(.34);assert.ok(s.flags[2],show())
walk(46,0);s.tick(.6);use('shift');s.tick(.8);s.tick(1.06,1);s.tick(.8)
walk(55,-28);use();assert.ok(s.twin);walk(56.45,-28);use();s.tick(2);walk(67,-28);use();assert.ok(s.flags[3],show())
use('shift');s.tick(.8);s.tick(.83,1);s.tick(.9)
walk(85,0);use();assert.ok(s.flags.every(Boolean)&&finished,show())
let reload=new Journey(JSON.parse(JSON.stringify(s.save())))
assert.ok(reload.flags.every(Boolean)&&reload.ground)
console.log('PASS uninterrupted route from fresh save to finale and reload')

