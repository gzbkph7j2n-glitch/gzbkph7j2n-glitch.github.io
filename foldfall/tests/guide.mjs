import assert from 'node:assert/strict'
import {watchViewport} from '../src/viewport.mjs'
import {Vector3,PerspectiveCamera} from '../src/vendor/three.module.min.js'
import {lookRight,azimuth} from '../src/look.mjs'
import {Journey} from '../src/valley.mjs'
import {lesson} from '../src/guide.mjs'
const noop=()=>{}
for(const turned of [true,false]){
 globalThis.document={addEventListener:noop}
 globalThis.window={innerWidth:turned?375:812,innerHeight:turned?812:375,addEventListener:noop}
 const {point}=watchViewport({style:{setProperty:noop},classList:{toggle:noop}},noop)
 const pos=x=>point(turned?{clientX:140,clientY:x}:{clientX:x,clientY:235})
 for(const sign of [-1,1])for(const peek of [false,true])for(const yaw of [0,1.3,-2,Math.PI]){
  const dx=pos(300+60*sign)[0]-pos(300)[0]
  function camera(delta){
   const a=azimuth(yaw+(peek?0:lookRight(delta)),peek?lookRight(delta,.009):0,0,0,0)
   const c=new PerspectiveCamera()
   c.position.set(Math.sin(a),.5,Math.cos(a));c.lookAt(0,0,0);c.updateMatrixWorld()
   return c
  }
  const right=new Vector3().setFromMatrixColumn(camera(0).matrixWorld,0)
  assert.equal(Math.sign(camera(dx).getWorldDirection(new Vector3()).dot(right)),sign)
 }
}
console.log('PASS left/right in portrait lock and native landscape, play and observation at 4 headings')
const s=new Journey({},k=>{if(k==='jump')g.jump()}),g=lesson(s)
const step=n=>assert.equal(g.prompt(true)?.step,n)
const run=(frames,x=0,y=0)=>{for(let i=0;i<frames;i++)s.tick(1/60,x,y)}
step(1);run(15,0,-1);step(2);g.turn(.4,0);step(3);s.press('jump');step(4)
run(100,0,-1);step(5);s.press('e');step(6);s.press('shift');run(45);step(7);run(95,1);run(50);assert.equal(g.prompt(true),null);assert.equal(s.i,1)
console.log('PASS seven lessons from spawn across the bridge')

