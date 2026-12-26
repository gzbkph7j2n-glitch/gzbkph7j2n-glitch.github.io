import assert from 'node:assert/strict'
import {Expedition} from '../src/expedition.mjs'
import {control} from '../src/charts.mjs'
const guide=(s,keys)=>{
 for(const k of keys){
  assert.equal(s.lakeStep||s.gardenStep,k,s.hint)
  assert.ok(s.press(k))
  s.tick(k==='freeze'?80:1.35)
 }
}
const garden=new Expedition(2)
guide(garden,['echo','e','shift','echo','e','shift','echo','e','e'])
assert.equal(garden.rail.i,0)
garden.tick(2);assert.equal(garden.rail.next,1)
garden.press('shift');garden.tick(4)
assert.equal(garden.i,1)
const lake=new Expedition(2,{i:2,flags:[true,true]})
guide(lake,['echo','echo','echo','shift','e'])
assert.equal(control(lake,'freeze','定时'),'锁影')
const reloaded=new Expedition(2,lake.save())
guide(reloaded,['echo','freeze'])
assert.equal(reloaded.freeze,0)
assert.ok(reloaded.locked)
guide(reloaded,['echo','shift','e','e'])
assert.equal(reloaded.rail.i,2)
assert.ok(reloaded.flags[2])
console.log('PASS Moon Garden and Mirror Lake guidance, resuming an old save, 80-second wait without losing the reflection, high platform departure')
