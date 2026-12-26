// Cross section in the y/z plane. x follows the coast; negative z is the beach.
// The inside face runs up the back wall, across the rider and down towards the sea.
const {sin,cos,abs,min,max,sqrt,PI,acos}=Math
export const surfStart=300,surfEnd=737,period=21,lockTime=3.65,thawTime=17.9
export const clamp01=x=>min(1,max(0,x))
export function smooth(x){x=clamp01(x);return x*x*(3-2*x)}
export const inSurf=(x,z)=>x>surfStart-1&&x<surfEnd+1&&z>340&&z<425
export const phaseOf=t=>((t%period)+period)%period
function windowAt(x,l,r,width){return smooth((x-l)/width)*smooth((r-x)/width)}
export function swell(x,time){
 const phase=phaseOf(time),flow=min(phase,lockTime)
 const envelope=windowAt(x,surfStart,surfEnd,35)
 const melt=smooth((phase-thawTime)/(period-thawTime))
 const rise=smooth(flow/2.48)*(1-melt)*envelope
 const freeze=smooth((phase-lockTime)/.135)*(1-melt)
 const tube=max(windowAt(x,365,482,24),windowAt(x,526,689,30))
 const roll=smooth((flow-1.19-.23*sin(x*.05))/2.16)*(1-smooth((phase-thawTime)/1.72))
 const z=371.6+3.26*sin((x-327)*.037)+1.17*cos(x*.091)+6.8*(1-smooth(flow/2.45))-3*melt
 const base=(6.84-5.13*tube+.57*sin(.087*x)+.214*cos(.37*x+.96*flow))*rise
 const ry=(4.23+3.03*tube+.38*sin(x*.162)+.26*sin(.284*x+.7*flow))*rise
 const rx=9.45+.74*sin(x*.102)+.32*cos(x*.248)
 const angle=roll*envelope*(.76+tube*(2.64+.16*sin(x*.235)+.07*cos(x*.593+flow)))
 const skin=rise*(1.28+.196*cos(x*.36))
 return {x,z,base,ry,rx,angle,skin,phase,freeze,flow,tube,rise}
}
export function elevation(w,d){
 if(d<=0)return w.base*(1-smooth(-d/22))
 if(d<=w.rx)return w.base+w.ry*(1-sqrt(max(0,1-(d/w.rx)**2)))
 const f=clamp01((d-w.rx-w.skin)/18)
 return (w.base+w.ry)*(1-sqrt(f*(2-f)))
}
// Height of the actual underside, including the descending lip on the left.
export function roofAt(w,d){
 if(w.angle<.01||d>=w.rx||d<w.rx*cos(min(PI,w.angle)))return Infinity
 const a=acos(d/w.rx)
 return w.base+w.ry*(1+(w.angle>=2*PI-a?-1:1)*sin(a))
}
export function surfHeight(x,z,time){
 if(!inSurf(x,z))return 0
 const w=swell(x,time)
 return elevation(w,z-w.z)
}
export function waveCeiling(x,z,time){
 if(!inSurf(x,z))return Infinity
 const w=swell(x,time)
 return 48+roofAt(w,z-w.z)
}
// A banked turn on the inside wall; escape through the open lip or round the ends.
export function waveWall(s,x,z){
 if(!inSurf(x,z))return z
 const w=swell(x,s.env-s.surfEpoch)
 if(w.ry<1.65)return z
 const limit=w.z+w.rx
 if(z<limit-1.15||z>limit+w.skin+.58)return z
 const prev=swell(s.x,s.env-s.surfEpoch)
 if(s.z<prev.z+prev.rx+.5*prev.skin){
  s.vz=min(0,s.vz)
  return limit-1.15
 }
 s.vz=max(0,s.vz)
 return limit+w.skin+.58
}
export function ride(s,x,z,dt,dx,dz){
 const w=swell(x,s.env-s.surfEpoch),d=w.z-z
 if(d>12.5||d< -w.rx||abs(dx)<.52||abs(dz)>.43||w.rise<.12)return
 const ahead=swell(x+dt*s.vx,s.env-s.surfEpoch+dt)
 const vz=(ahead.z-w.z)/dt+max(-13,min(13,(d+1.9)*3.4))
 s.vz+=(vz-s.vz)*min(1,dt*11)
 s.vx+=dt*dx*(12+11*w.freeze)
}
export function waveHint(s){
 if(!inSurf(s.x,s.z))return ''
 const w=swell(s.x,s.env-s.surfEpoch)
 if(abs(w.z-s.z)>18)return '沿浪前进　·　点追浪回到入口'
 if(w.phase>=thawTime)return '冰浪消融 · 下一道浪即将升起'
 if(w.freeze<.9)return '向前滑进卷浪　·　浪尖翻卷后瞬间冻结'
 const inWave=Number.isFinite(roofAt(w,s.z-w.z))
 return (inWave?'冰浪内侧 · 向岸边可滑出':'沿浪向前 · 寻找卷浪入口')+'　'+Math.ceil(thawTime-w.phase)+' 秒'
}
