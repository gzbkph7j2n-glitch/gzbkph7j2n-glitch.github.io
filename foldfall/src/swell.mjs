// Both the skating surface and the crest mesh sample this moving cross-section.
// A long still interval turns the rolling breaker into a rigid bank of ice.
const {sin,cos,abs,min,max}=Math
export const surfStart=300,surfEnd=737,period=19
export const clamp01=x=>min(1,max(0,x))
function smooth(x){x=clamp01(x);return x*x*(3-2*x)}
export const inSurf=(x,z)=>x>surfStart&&x<surfEnd&&z>342&&z<424
export function swell(x,time){
 const phase=(time+period)%period
 const rise=smooth(phase/4.6),melt=smooth((phase-15.7)/3.3)
 const freeze=smooth((phase-3.2-(x-surfStart)*.006)/1.7)*(1-melt)
 const envelope=smooth((x-surfStart)/32)*smooth((surfEnd-x)/33)
 const flow=min(phase,4.6)
 const z=370+4.8*sin((x-327)*.037)+1.9*cos(x*.091)+18*(1-rise)-6*melt
 const h=(9.1+1.49*sin(x*.078)+.83*cos(x*.023)+.39*sin(x*.16+flow))*rise*(1-melt)*envelope
 return {z,h,freeze,phase}
}
export function elevation(w,d){
 return w.h*(1-smooth(abs(d)/(d<0?15:26)))
}
export function surfHeight(x,z,time){
 if(!inSurf(x,z))return 0
 const w=swell(x,time)
 return elevation(w,z-w.z)
}
export function ride(s,x,z,dt,dx,dz){
 const w=swell(x,s.env-s.surfEpoch),d=w.z-z
 if(abs(d)>13||abs(dx)<.52||abs(dz)>.43||w.h<.75)return
 // Match the lateral speed of the crest, but release as soon as the player steers.
 const ahead=swell(x+dt*s.vx,s.env-s.surfEpoch+dt)
 const vz=(ahead.z-w.z)/dt+max(-13,min(13,(d+1.8)*3.4))
 s.vz+=(vz-s.vz)*min(1,dt*11)
 s.vx+=dt*dx*(12+11*w.freeze)
}
export function waveHint(s){
 if(!inSurf(s.x,s.z))return ''
 const w=swell(s.x,s.env-s.surfEpoch)
 if(abs(w.z-s.z)>21)return '靠近蓝色浪脊，沿浪头滑行'
 if(w.phase>=15.7)return '冰浪消融 · 下一道浪即将升起'
 if(w.freeze<.86)return '浪头升起 · 向前滑，等海浪托起你'
 return '冰浪凝固　'+Math.ceil(15.7-w.phase)+' 秒　·　沿浪疾滑，跳跃腾空'
}
