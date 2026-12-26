import assert from 'node:assert/strict'
import {Expedition,rocks,route,stepping,marks,motes} from '../src/expedition.mjs'
import {campaign} from '../src/campaign.mjs'
const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
let book=campaign(storage)
assert.equal(book.unlocked,0)
const legacy={i:4,flags:[true,true,true,true,true],collected:[0,4,14]}
store.set('sc.foldfall.wildwood.2',JSON.stringify(legacy))
book=campaign(storage)
assert.equal(book.next,1)
assert.equal(book.unlocked,1)
for(const n of [1,2]){
 let won=0
 const events=(k)=>{if(k==='final')won++}
 let s=new Expedition(n,{},events)
 const show=()=>JSON.stringify([s.i,s.x,s.y,s.z,s.task,s.hint,s.ground,s.terrain])
 function use(k){assert.ok(s.press(k),k+' '+show())}
 function move(p){
  const dx=p.x-s.x,dz=p.z-s.z,r=Math.hypot(dx,dz),a=s.yaw
  if(r>.01)s.tick(r/5.6,(dz*Math.cos(a)-dx*Math.sin(a))/r,-(dz*Math.sin(a)+dx*Math.cos(a))/r)
 }
 function hop(p){
  use('jump')
  if(p.phase!==undefined&&s.phase!==p.phase)use('shift')
  move(p);s.tick(2)
  assert.ok(s.near(p,.2)&&s.ground,show()+JSON.stringify(p))
 }
 for(let i=0;i<5;i++){
  assert.equal(s.i,i,show())
  assert.ok(!s.flags[i])
  while(s.task){
   const p=s.task
   if(p.act==='freeze')use('freeze')
   if(p.y>s.y+.01)hop(p)
   else {move(p);s.tick(.9)}
   assert.ok(s.near(p)&&s.ground,show())
   if(p.phase!==undefined&&s.phase!==p.phase)use('shift')
   if(p.act==='slam'){use('jump');s.tick(.3);use('slam');s.tick(.5)}
   else use(p.act==='freeze'?'e':p.act)
   assert.ok(s.parts[i]===p.j+1,show())
  }
  assert.ok(s.flags[i]);book.save(n,s.save())
  s=new Expedition(n,book.load(),events)
  assert.ok(s.flags[i])
  if(i===4)break
  move(route(n,i,0));s.tick(1)
  if(stepping(n,i)){
   for(let p of rocks(i))hop(p)
   hop(route(n,i,1))
  }else{
   use('e');s.tick(.9,i%2?-1:1);s.tick(3.15)
   assert.ok(s.collected.has(i*3+2))
  }
  assert.equal(s.i,i+1,show())
 }
 assert.equal(won,1)
 book=campaign(storage)
 assert.equal(book.next,2)
 assert.deepEqual(book.load(0),legacy)
 for(let i=0;i<5;i++)for(const [j,p] of motes(n,i).entries()){
  if(j===2&&i<4)continue
  const a=new Expedition(n,{i})
  Object.assign(a,p);a.tick(.2)
  assert.ok(a.collected.has(i*3+j))
 }
 console.log('PASS chapter',n,'all objectives, movement, landing, collection, finale, restart and old saves')
}
book.save(1,new Expedition(1).save())
assert.equal(campaign(storage).unlocked,2)
assert.ok(book.load(2).flags.every(Boolean))

