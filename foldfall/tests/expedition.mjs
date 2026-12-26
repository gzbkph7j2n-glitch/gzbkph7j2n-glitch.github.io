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
import {stairs,dist} from '../src/expedition.mjs'
import {basin} from '../src/lagoon.mjs'
for(const n of [1,2]){
 let won=0,last=''
 const event=(k,v)=>{if(k==='final')won++;if(k==='tip')last=v}
 let s=new Expedition(n,{},event)
 const status=()=>JSON.stringify([n,s.i,s.x,s.y,s.z,s.ground,s.task,s.hint,last,s.wet&&basin(s)])
 const use=k=>assert.ok(s.press(k),k+status())
 const phase=v=>{if(v!==undefined&&s.phase!==v)use('shift')}
 const wait=f=>{for(let k=0;k<1400&&!f();k++)s.tick(.016);assert.ok(f(),status())}
 const walk=(p,jump=false)=>{
  let dx=p.x-s.x,dz=p.z-s.z,r=Math.hypot(dx,dz)
  if(jump)use('jump')
  phase(p.phase)
  const t=r/5.6,u=dz/r,v=-dx/r
  if(jump&&n===1){
   s.tick(.32,t<.32?dz/1.792:u,t<.32?-dx/1.792:v);use('jump')
   if(t>.32)s.tick(t-.32,u,v)
  }else if(t>.001)s.tick(t,u,v)
  if(!s.ground)wait(()=>s.ground)
  assert.ok(dist(s,p)<.6,status()+JSON.stringify(p))
 }
 const hop=p=>walk(p,true)
 const step=j=>stairs(n,s.i,s.env)[j]
 const act=()=>{let p=s.task;hop(p);use(p.act)}
 const slam=()=>{use('jump');s.tick(.25);use('slam');s.tick(.4)}
 function swim(x,y,z){
  for(let j=0;j<580;j++){
   const a=basin(s),dx=x-a.x,dz=z-a.z,dy=y-a.y
   if(Math.hypot(dx,dz)<.27&&Math.abs(dy)<.96)return
   if(Math.abs(dy)>1&&s.vy*Math.sign(dy)<.42)use(dy>0?'jump':'slam')
   const r=Math.max(1,Math.hypot(dx,dz))
   s.tick(.04,dz/r,-dx/r)
  }
  assert.fail(status())
 }
 function traverse(i){
  const dst=route(n,i,0)
  if(n===1&&i===0)walk({x:3,z:1})
  walk(dst);s.tick(.3)
  if(stepping(n,i)){
   for(let p of rocks(i))hop(p)
   hop(route(n,i,1))
  }else{
   use('e')
   for(let k=0;k<500&&s.rail;k++){
    let r=s.rail,g=r.checks[r.next]
    if(g?.type==='phase')phase(g.side)
    if(g?.type==='jump'&&g.t-r.t<.074&&!r.jump)use('jump')
    if(g?.type==='chain'&&g.t-r.t<.07){
     assert.equal(s.press('jump'),false);use('shift');use('jump')
    }
    s.tick(.032,g?.type==='lane'?g.side:0)
   }
  }
  assert.equal(s.i,i+1,status())
 }
 for(let i=0;i<5;i++){
  assert.equal(s.i,i);assert.equal(s.flags[i],false)
  if(n===1)switch(i){
   case 0:
    walk({x:0,z:-1});act();walk({x:0,z:-2});act();walk({x:-2,z:1});act();break
   case 1:
    act();hop(step(1));hop(s.task);wait(()=>s.sync);use('e');break
   case 2:
    hop(s.task);slam();assert.ok(s.wet,status())
    swim(-4,1,-4);use('e');assert.ok(s.found)
    swim(-1,2,-4);use('shift');use('e');assert.equal(s.cells[0],0)
    use('shift');use('e');swim(2,2,-4);use('e')
    assert.equal(s.cells[0],1,status())
    swim(-8,5,7);use('e');assert.ok(s.pearl)
    swim(5,6,4);use('e');swim(.4,6,4);use('e')
    assert.deepEqual(s.cells,[1,1],status());swim(9,8,0);use('e');assert.ok(!s.wet)
    break
   case 3:
    act();wait(()=>step(0).y-s.base.y<1.15)
    hop(step(0));wait(()=>s.y-s.base.y>3.47);hop(step(1));use('freeze');walk(s.task);use('e');break
   case 4:
    act();hop(step(0));hop(step(1));hop(step(2));act();hop(step(3));act()
  }
  else switch(i){
   case 0:act();act();act();break
   case 1:
    phase(0);hop(step(0));wait(()=>dist(s,s.task)<.5);use('freeze');use('e')
    phase(1);hop(step(1));use('e');break
   case 2:
    act();act();use('freeze');const echo=s.reflected
    act();assert.deepEqual(s.locked,echo);hop(step(2));hop(step(0));break
   case 3:
    hop(s.items[0]);slam();assert.equal(s.dials,1);hop(s.items[2]);slam();break
   case 4:
    act();hop(step(0));act();hop(step(1));act()
  }
  assert.ok(s.flags[i],status())
  book.save(n,s.save());const resumed=new Expedition(n,book.load(n))
  assert.deepEqual(resumed.save(),s.save())
  console.log('PASS',s.location)
  if(i<4)traverse(i)
 }
 assert.equal(won,1)
 assert.deepEqual(book.load(0),legacy)
 for(let i=0;i<5;i++)for(const [j,p] of motes(n,i).entries()){
  if(j===2&&i<4)continue
  const a=new Expedition(n,{i})
  Object.assign(a,p);a.tick(.2);assert.ok(a.collected.has(i*3+j))
 }
}
book.save(1,new Expedition(1).save())
assert.equal(campaign(storage).unlocked,2)
assert.ok(book.load(2).flags.every(Boolean))
import {diagram,control} from '../src/charts.mjs'
import {dive} from '../src/lagoon.mjs'
for(const n of [1,2])for(let i=0;i<5;i++){
 const s=new Expedition(n,{i,flags:[0,1,2,3,4].map(j=>j<i)})
 assert.ok(!diagram(s).includes('NaN'))
 s.y-=8;s.tick(.1);assert.equal(s.i,i);assert.ok(s.ground)
}
const sled=new Expedition(1,{flags:[true]})
Object.assign(sled,route(1,0,0));sled.press('e');sled.tick(1.8)
assert.ok(sled.hit>0&&sled.rail.next===0)
const back=new Expedition(1,{i:4,flags:[true,true,true,true,false]})
Object.assign(back,route(1,3,1));assert.ok(back.press('e'));back.tick(3)
assert.ok(back.hanging&&back.rail.next===0&&back.rail.checks[0].side===1)
for(let j=0;j<2;j++){
 assert.ok(back.press('shift'));assert.ok(back.press('jump'));back.tick(3)
}
assert.equal(back.i,3);assert.ok(!back.hanging)
const ice=new Expedition(1,{i:2,flags:[true,true],cells:[1,.5],found:true,pearl:true})
dive(ice);assert.equal(control(ice,'jump','跳跃'),'上浮')
assert.ok(diagram(ice).includes('浮冰灯'))
const load=new Expedition(1,JSON.parse(JSON.stringify(ice.save())))
assert.equal(load.wet,false);assert.ok(load.pearl&&load.found)
assert.deepEqual(load.cells,[1,.5])
console.log('PASS charts, fall recovery, obstacle setback, reverse chain, dive checkpoint')

// The clock corridor shares a single time axis with the comet hit test and the scenery.
{
 const s=new Expedition(2,{i:1,flags:[true]})
 const t=Math.PI/.82
 s.env=t+.6
 assert.ok(s.winding&&s.press('echo'))
 s.tick(.6)
 assert.ok(Math.abs(s.env-t)<.0001)
 assert.ok(s.press('freeze'))
 s.tick(.5)
 assert.ok(Math.abs(s.env-t)<.0001)
 const {x,y,z}=stairs(2,1)[0]
 Object.assign(s,{x,y,z})
 assert.ok(s.press('e')&&s.parts[1]===1)
 assert.ok(s.press('echo')&&!s.reverse&&!s.freeze)
 s.tick(.1)
 assert.ok(s.env>t)
 const old=new Expedition(2,s.save())
 assert.equal(old.parts[1],1)
 assert.ok(!old.reverse)
 const done=new Expedition(2,{i:1,flags:[true,true]})
 assert.equal(done.winding,false)
 console.log('PASS reverse, stop and restart time, comet contact, old progress')
}
