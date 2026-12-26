// 开关回归：两份内置预设（年下版 / 年上版）分别核对嵌入数据、分组结构、逐条切换和默认值恢复。
process.chdir(require('node:path').join(__dirname, '..'))
const fs=require('fs'),assert=require('assert/strict'),vm=require('vm')
const html=fs.readFileSync('index.html','utf8')
const grab=id=>html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]
const source=grab('source'),sourceS=grab('source-s')
assert.deepStrictEqual(JSON.parse(source),JSON.parse(fs.readFileSync('data/nianxia.nuopreset.json')))
assert.deepStrictEqual(JSON.parse(sourceS),JSON.parse(fs.readFileSync('data/nianshang.nuopreset.json')))
let test=html.split('<script>\n\'use strict\';')[1].split('const field=')[0]
const init=`
 class EL{
 constructor(){this.children=[];this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};this.dataset={};this.attrs={}}
 append(...a){this.children.push(...a)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(){return []}querySelector(){return new EL()}showModal(){this.open=true}close(){this.open=false}
 }
 const elements={},document={getElementById(id){return elements[id]??=new EL()},createElement:()=>new EL(),createElementNS:()=>new EL(),querySelectorAll:()=>[]},window={},matchMedia=()=>({matches:false}),performance={now:()=>100}
 document.getElementById("source").textContent=source
 document.getElementById("source-s").textContent=sourceS
 let zoom=0,focal,panX,panY,targetZoom,fx,refreshFilm=()=>{},resize=()=>{}
`
const checks=`
const EXPECT={
 y:{name:'如果你懂得我2.0-年下版',entries:118,records:127,custom:97,vivid:['年下活人感',17],
    sizes:[23,5,8,17,14,4,2,3,4,17,21],
    cap:{0:'@来审查',6:'气泡多 · 软性',7:'气泡多 · 硬性',19:'默认 · 简短',20:'多气泡 · 简短',44:'发散思维',105:'真人对话',122:'软性气泡尾',123:'硬性气泡尾'}},
 s:{name:'如果你懂得我2.0-年上版',entries:108,records:117,custom:87,vivid:['年上活人感',6],
    sizes:[23,5,8,6,14,4,2,3,4,18,21],
    cap:{0:'@来审查',6:'气泡多 · 软性',7:'气泡多 · 硬性',19:'默认 · 简短',20:'多气泡 · 简短',28:'年上必开',45:'发散思维',65:'绝对气场',95:'真人对话',98:'字字珠玑',112:'软性气泡尾',113:'硬性气泡尾'}}
}
for(const p of PRESETS){
 build(p);const X=EXPECT[p.id]
 assert(original.name.startsWith(X.name),p.id+' name')
 assert.equal(entries.length,X.entries);assert.equal(records.size,X.records);assert.equal(groups.filter(g=>g.head).length,9)
 assert.equal(entries.filter(e=>e.b.type==='custom').length,X.custom)
 assert.deepEqual(groups.map(g=>g.items.length),X.sizes,p.id+' group sizes')
 assert.equal(groups[3].name,X.vivid[0]);assert.equal(groups[3].head.b.type,'group');assert(groups[3].head.name.includes(p.id==='y'?'年下':'年上'))
 // 分组标题与原文件分组一一对应（按原始顺序），系统占位项名称完整
 const heads=blocks.filter(b=>b.type==='group').map(b=>b.key)
 assert.deepEqual(groups.filter(g=>g.head).map(g=>g.head.key),heads)
 assert.deepEqual(groups[10].items.map(e=>e.name),mk)
 assert(groups[10].items.every(e=>e.b.type==='marker'))
 for(const [i,c] of Object.entries(X.cap))assert.equal(records.get(+i).caption,c,p.id+' caption '+i)
 for(const e of entries){assert(e.caption.length>0);assert(!/年下版|年上版-|[\\[\\]：]/.test(e.caption),p.id+' caption '+e.caption)}
 const all=new Set()
 for(let g of groups){
  for(let j=0;j<Math.ceil(g.items.length/6);j++){
  mount(g.g,j);for(let u of view){
  const e=u.e,before=state().flags
  assert(!all.has(e.i));all.add(e.i)
  const realSwitch=u.pin.children[1]
  realSwitch.onclick()
  const after=state().flags
  assert.equal(e.b.enabled,!e.def)
  assert.deepEqual(Object.keys(before).filter(k=>before[k]!==after[k]),[e.key])
  realSwitch.onclick();assert.equal(e.b.enabled,e.def)
  }}
  if(g.head){let states=g.items.map(e=>e.b.enabled);sw(g.head).onclick();assert(g.items.every(e=>!enabled(e)));sw(g.head).onclick();assert.deepEqual(states,g.items.map(e=>e.b.enabled))}
  console.log(' ',p.tag,g.name,counts(g))
 }
 assert.equal(all.size,X.entries)
 assert.equal(JSON.stringify(original),JSON.stringify(JSON.parse(p.id==='y'?source:sourceS)))
 console.log("OK",p.tag,all.size,entries.filter(e=>e.b.enabled).length)
}
// 两份预设各用独立存储键，切换后互不串改
assert.notEqual(PRESETS[0].K,PRESETS[1].K)
build(PRESETS[0]);const ky=new Set([...records.values()].map(e=>e.key))
build(PRESETS[1]);const ks=new Set([...records.values()].map(e=>e.key))
build(PRESETS[0]);records.get(3).b.enabled=true;build(PRESETS[1]);assert.equal(records.get(3).b.enabled,false);build(PRESETS[0]);assert.equal(records.get(3).b.enabled,false)
console.log("OK keys y",ky.size,"s",ks.size,"shared",[...ky].filter(k=>ks.has(k)).length)
`
vm.runInNewContext(init+test+checks,{source,sourceS,assert,console,setTimeout(){},clearTimeout(){}})
