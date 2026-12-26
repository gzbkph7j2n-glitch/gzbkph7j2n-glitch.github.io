import assert from 'node:assert/strict'
import {frameAdvisor,lower} from '../src/pacing.mjs'

assert.deepEqual([3,2,4,1,0].map(i=>lower[i]),[2,4,1,0,null])
let time=0
const meter=frameAdvisor()
function run(ms,n,safe=true,index=2){
 for(let j=0;j<n;j++){
  const suggestion=meter.sample(time+=ms,index,safe)
  if(suggestion)return suggestion
 }
 return null
}
assert.equal(run(1000/30,400),null)
assert.equal(run(50,60),null)
assert.equal(run(1000/60,250),null)
assert.equal(run(50,66),null)
time+=5000
assert.equal(run(50,165),null)
meter.reset()
assert.equal(run(50,190),null)
assert.equal(run(50,125,false),null)
assert.deepEqual(run(50,1),{next:4,fps:20})
assert.equal(run(50,3500),null)
time+=20000
assert.equal(run(50,300,false),null)
assert.equal(run(16,250,false),null)
assert.equal(run(16,50),null)
assert.deepEqual(run(50,250,true,4),{next:1,fps:20})
meter.mute()
time+=600000
assert.equal(run(50,300),null)
meter.enable()
assert.equal(run(50,260,true,0),null)
assert.deepEqual(run(50,260,true,1),{next:0,fps:20})
console.log('PASS sustained frame drops, warmup, recovery, idle gating, snooze, mute, minimum tier')
