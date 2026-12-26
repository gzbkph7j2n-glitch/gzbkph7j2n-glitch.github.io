import {bounds,height,deepIce,caves,line,coast,beach,harbor} from './range.mjs'
let base
const [bx,bz]=bounds
function relief(){
 const c=document.createElement('canvas'),w=c.width=320,h=c.height=200
 const g=c.getContext('2d'),img=g.createImageData(w,h),buf=new Float32Array(w*h)
 for(let i=0;i<w*h;i++){
  const x=i%w*4.8-bx,z=Math.floor(i/w)*4.8-bz,y=buf[i]=height(x,z)
  const v=Math.tanh(((i%w?buf[i-1]:y)+(i>=w?buf[i-w]:y)-2*y)*.071)
  const ice=deepIce(x,z),b= Math.min(1,y/270)
  const l=59*v+(y%24<1.45?-15:0),sand=beach(x,z),town=harbor(x,z)
  img.data.set([Math.max(0,48+b*178+l-ice*39+town*70-sand*18),112+b*128+l+ice*57-sand*75,124+b*124+l+ice*88-sand*79,255].map(n=>Math.max(0,Math.min(255,n))),4*i)
 }
 g.putImageData(img,0,0)
 return c
}
export function atlas(el,s,rotated,finish){
 const ctx=el.getContext('2d'),w=el.width,h=el.height
 const X=x=>(x/bx+1)*w*.5,Z=z=>(z/bz+1)*h*.5
 base??=relief()
 ctx.drawImage(base,0,0,w,h)
 ctx.strokeStyle='#f5d9a2';ctx.lineWidth=6
 for(const c of caves){
  ctx.beginPath()
  for(let x=c.a;x<=c.b;x+=2)ctx.lineTo(X(x),Z(line(c,x)))
  ctx.stroke()
 }
 ctx.font='bold 26px sans-serif';ctx.lineWidth=5;ctx.lineJoin='round'
 ctx.strokeStyle='#173847';ctx.fillStyle='#fffaea';ctx.textAlign='center'
 for(const [text,x,z] of [['北风群峰',143,-331],['双峰峡谷',-37,380],['星河冰窟',-510,-225],['蓝鲸冰洞',318,77],['落星断崖',517,-82],['云海之巅',637,104],['镜光湖',17,-51],['回声崖',-309,126],['星灯港',-150,235],['空中花园',-361,264],['天文台',-572,233],['黑沙湾',371,292],['海岬',646,241],['冰浪',509,388]]){
  ctx.strokeText(text,X(x),Z(z));ctx.fillText(text,X(x),Z(z))
 }
 if(s.objective){
  ctx.fillStyle='#ffdb66';ctx.beginPath();ctx.arc(X(s.objective.x),Z(s.objective.z),10,0,Math.PI*2);ctx.stroke();ctx.fill()
 }
 ctx.translate(X(s.x),Z(s.z));ctx.rotate(s.yaw);ctx.strokeStyle='white';ctx.fillStyle='#e54e31';ctx.lineWidth=4
 ctx.beginPath();ctx.moveTo(21,0);ctx.lineTo(-13,-13);ctx.lineTo(-7,0);ctx.lineTo(-13,13);ctx.closePath();ctx.fill();ctx.stroke()
 el.onclick=e=>{
  const r=el.getBoundingClientRect()
  let x=(e.clientX-r.left)/r.width-.5,z=(e.clientY-r.top)/r.height-.5
  if(rotated())[x,z]=[z,-x]
  s.objective={x:2*x*bx,z:2*z*bz}
  finish()
 }
}

