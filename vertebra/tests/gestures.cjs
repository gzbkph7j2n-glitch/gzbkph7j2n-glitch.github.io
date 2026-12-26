process.chdir(require('node:path').join(__dirname, '..'))
const fs=require('fs'),assert=require('assert/strict'),vm=require('vm')
const html=fs.readFileSync('index.html','utf8'),source=html.match(/<script type="application\/json" id="source">([\s\S]*?)<\/script>/)[1]
const o=JSON.parse(fs.readFileSync('data/nianxia.nuopreset.json'))
assert.deepStrictEqual(JSON.parse(source),o)
let test=html.split('<script>\n\'use strict\';')[1].split('const field=')[0]
const init=`
 class EL{
 constructor(){this.children=[];this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};this.dataset={};this.attrs={}}
 append(...a){this.children.push(...a)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attrs[k]=v}querySelectorAll(){return []}querySelector(){return new EL()}showModal(){this.open=true}close(){this.open=false}
 }
 const elements={},document={getElementById(id){return elements[id]??=new EL()},createElement:()=>new EL(),createElementNS:()=>new EL(),querySelectorAll:()=>[]},window={},matchMedia=()=>({matches:false}),performance={now:()=>100}
 document.getElementById("source").textContent=source
 let zoom=0,focal,panX,panY,targetZoom,fx,refreshFilm=()=>{},resize=()=>{}
`
const {createCanvas,loadImage}=require('@napi-rs/canvas');
(async()=>{
const atlasImage=await loadImage('assets/x.webp')
let code=init.split(' let zoom=')[0]+`
let ms=0,q=[]
performance.now=()=>ms
const requestAnimationFrame=fn=>q.push(fn),devicePixelRatio=1
EL.prototype.getBoundingClientRect=()=>({left:0,top:0,right:122,height:57})
EL.prototype.setPointerCapture=()=>{}
EL.prototype.addEventListener=function(k,f){this[k]=f}
document.addEventListener=window.addEventListener=()=>{}
document.createElement=t=>t==='canvas'?createCanvas(1,1):new EL()
elements.film=createCanvas(390,570);elements.field=new EL()
elements.field.clientWidth=390;elements.field.clientHeight=570
`+test+fs.readFileSync('src/draw.js','utf8').replace('const xx=(n%6)*640,yy=floor(n/6)*272','const xx=0,yy=0').split("new ResizeObserver")[0]+`
atlas.width=640;atlas.height=272;ac.drawImage(atlasImage,2560,1088,640,272,0,0,640,272);ready=true;mount(3)
function flush(){let n=0;while(q.length){assert(++n<100);ms+=30;q.shift()(ms)}return n}
assert.equal(flush(),1)
function evt(x,y){return {target:{closest(){return null}},isPrimary:true,pointerId:1,clientX:x,clientY:y}}
let anchor=evt(view[2].x,view[2].y)
field.pointerdown(anchor);ms+=950;field.onpointerup(anchor)
assert.equal(selected,null);assert.equal(flush(),0)
field.pointerdown(evt(150,300));field.pointermove(evt(260,300));field.onpointerup(evt(260,300));assert.equal(flush(),0);assert.equal(page,0)
field.pointerdown(anchor);field.onpointerup(anchor);assert(flush()>1);assert.equal(zoom,1)
clearFocus();flush()
flip(view[3].e);assert(flush()>1);assert.equal(flush(),0)
field.pointerdown(evt(194,375));field.onpointerup(evt(194,185));assert.equal(page,1);assert.equal(flush(),1)
console.log("PASS idle, long press, horizontal drag, lens, switch, page, idle")
`
vm.runInNewContext(code,{source,assert,console,createCanvas,atlasImage,setTimeout(){},clearTimeout(){}})
})()
