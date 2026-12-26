import {watchViewport,measure} from '../src/viewport.mjs'
import assert from 'node:assert/strict'
const listeners={},classes=new Set(),props=new Map()
let ticks=0,allocations=0,settle
const listen=(event,fn)=>{listeners[event]=fn}
globalThis.document={addEventListener:listen,documentElement:{}}
globalThis.window={addEventListener:listen,innerWidth:375,innerHeight:812,visualViewport:{width:375,height:812,scale:1,addEventListener:(name,fn)=>listen('visual'+name,fn)}}
globalThis.setTimeout=fn=>{settle=fn;return 1}
const root={style:{setProperty:(key,val)=>props.set(key,val)},classList:{toggle:(key,on)=>on?classes.add(key):classes.delete(key)}}
const vp=watchViewport(root,resized=>{ticks++;if(resized)allocations++})
function check(w,h,turned){
 assert.equal(classes.has('turned'),turned)
 assert.equal(vp.turned(),turned)
 assert.equal(props.get('--stage-width'),w+'px')
 assert.equal(props.get('--stage-height'),h+'px')
 const screen=turned?{clientX:h-90,clientY:w-57}:{clientX:w-57,clientY:90}
 assert.deepEqual(vp.point(screen),[w-57,90])
}
check(812,375,true)
listeners.orientationchange()
window.innerWidth=812;window.innerHeight=375
settle();check(812,375,false)
window.innerHeight=0;listeners.resize();check(812,375,false)
window.innerWidth=375;window.innerHeight=812;listeners.visibilitychange();check(812,375,true)
window.visualViewport.height=724;listeners.visualresize();check(724,375,true)
listeners.focus();listeners.pageshow();assert.equal(ticks,4);assert.equal(allocations,2)
delete window.visualViewport
window.innerWidth=320;window.innerHeight=568
const legacy=watchViewport(root,()=>{})
assert.equal(legacy.turned(),true)
assert.deepEqual(legacy.point({clientX:240,clientY:50}),[50,80])
assert.equal(measure(0,375),null)
console.log('PASS portrait lock, delayed native rotation, zero-height transient, relock, visible area, touch mapping and legacy fallback')

