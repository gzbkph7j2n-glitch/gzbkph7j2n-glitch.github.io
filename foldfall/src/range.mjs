import {westBasin,westIce} from './festival.mjs'
import {bay,coastHeight,freeze,shoreLine} from './shore.mjs'
const {min,max,abs,sin,cos,hypot,exp,floor}=Math
export const bounds=[768,480]
export const clamp=(x,l,h)=>max(l,min(h,x))
export function step(a,b,x){let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const sq=x=>x*x
const gauss=(x,w)=>exp(-sq(x/w))
export const bend=x=>5*sin(.083*x)
export function iceDistance(x,z){
 if(x<-31||x>97||abs(z)>47)return 100
 return min(hypot(x-54,z*.95)-38,max(abs(z-bend(x))-8.5-1.58*sin(x*.21),-x-27,x-52))
}
export const caves=[
 {a:264,b:400,z:0,name:'蓝鲸冰洞',r:13,h:12,phase:0},
 {a:-564,b:-456,z:-158,name:'星河冰窟',r:11,h:16,phase:1.6}
]
export function line(c,x){return c.z+3.6*sin(.056*x+c.phase)+1.6*sin(x*.122)}
export function width(c,x){return c.r+1.25*cos(x*.158)+1.5*sin(x*.071)}
export function tunnel(x,z,margin=0){
 for(const c of caves)if(x>=c.a-margin&&x<=c.b+margin&&abs(z-line(c,x))<width(c,x)+margin)return c
}
export function canopy(c,x,z,top=false){
 const u=(z-line(c,x))/width(c,x),f=Math.sqrt(max(0,1-u*u))
 return height(x,z)+(top?6.5+4*sin(x*.09)+2.3*cos(.43*z)+3*gauss(x-c.a,8):0)+3.82+(c.h+2.1*cos(x*.129)+1.5*sin(x*.31))*f
}
// Two broad, seamlessly blended destinations away from the existing mountain routes.
export const coastCenter=[365,285],villageCenter=[-150,225]
export const coastLine=shoreLine
const ellipse=(x,z,c,rx,rz)=>hypot((x-c[0])/rx,(z-c[1])/rz)
export const coast=bay
export const harbor=(x,z)=>1-step(.72,1.15,ellipse(x,z,villageCenter,112,97))
export const seaIce=freeze
export const canalIce=(x,z)=>harbor(x,z)*max(1-step(9,14,abs(z-225-3*sin((x+150)*.03))),1-step(18,24,hypot(x+150,z-235)),1-step(14,19,hypot(x+150,z-267)))
export const beach=(x,z)=>coast(x,z)*(1-step(-5,5,z-coastLine(x)))
export function deepIce(x,z){
 return max(westIce(x,z),seaIce(x,z),canalIce(x,z),step(131,192,x)*step(628,529,x)*step(54,17,abs(z-8*sin(.039*x))),
 step(-284,-372,x)*step(-669,-590,x)*step(39,12,abs(z+158+7*sin(x*.05))))
}
export function oldTown(x,z){return 1-step(0,1,max((abs(x)-101)/48,(abs(z)-51)/49))}
function village(x,z){
 const d=iceDistance(x,z),mount=step(-17,-115,x),shelf=step(0,7,d)
 return max(0,mount*34+mount*(1.86*sin(.144*x+.12*z)+2.1*sin(.093*z)+1.47*cos(x*.26))+
 step(0,1.93,d)*.72+shelf*(1.2+.96*sin(.18*x+.11*z)*cos(.2*z)+.53*cos(.33*x-.13*z))+
 step(29,60,abs(z))*(14+4.5*cos(x*.13)+4*sin(z*.33))+step(87,111,x)*11+step(-101,-114,x)*9)
}
// Valley floor and both lower glacier beds are continuous with the old lake.
export function height(x,z){
 if(x>=286&&z>=211)return coastHeight(x,z,0)
 const town=oldTown(x,z)
 if(town>=1)return village(x,z)
 const az=abs(z),ax=abs(x),east=step(68,202,x),west=step(-210,-360,x)
 const rolling=8*sin(x*.043+z*.013)+5*cos(z*.082+x*.022)+2.6*sin(x*.135+z*.045)+1.82*cos(z*.145+x*.117)
 const shale=abs(sin(x*.053+.77*cos(z*.056))+.45*sin(z*.101+x*.07))*.6+.28*abs(sin(x*.16-z*.08))+.14*abs(sin(x*.27+z*.19))
 const canyon=step(546+3*sin(z*.115),541+3*sin(z*.115),x)
 const headwall=(1-canyon)*44*step(123,43,az)
 const shelf=step(-292,-295,x+7*sin(z*.075))*39*gauss(z-126,86)
 const passes=step(85,160,az)
 const ridge=gauss(az-207-36*sin(x*.023),57)*(.43+.57*sq(sin(x*.019+.57)))+
 .95*gauss(az-372-33*cos(x*.017),83)*(.51+.47*cos(.032*x+1.1))
 const basin=16+.15*max(0,ax-74)+.081*max(0,az-50)+rolling+shale*2.5+
   53*sq(sin(x*.014-z*.009))*passes+ridge*(95+53*shale)+shelf+
   31*step(14,16,abs(z-317-13*cos(x*.021)))*gauss(x+48,175)*gauss(z-316,91)
 const eastChannel=abs(z-line(caves[0],x))
 const westChannel=abs(z-line(caves[1],x))
 const notch=step(0,29,max(0,eastChannel-width(caves[0],x)+1.8))
 const cut=step(0,28,max(0,westChannel-width(caves[1],x)+1.8))
 const banks=step(238,273,x)*step(433,391,x)
 const blueBed=max(0,x-97)*.205+headwall+2.5*sin(.045*x)+1.46*cos(.024*x)+.5*cos(z*.32+x*.12)+
  (1-banks)*step(18,89,eastChannel)*(65+37*sin(.043*x)+32*shale)+banks*notch*(57+23*shale)+
  .024*sq(max(eastChannel-7,0))*step(35,16,eastChannel)
 const westBed=45+(-x-300)*.151+4*sin(.051*x)+.65*cos(z*.33)+cut*(51+32*shale)
 const e=east*step(164,65,az),w=west*step(99,32,westChannel)
 let h=basin*(1-e-w)+blueBed*e+westBed*w
 // A local lip above Echo Bluff. The skier can stop on the shelf before taking off.
 if(x> -336&&x< -275&&z>95&&z<157){
  const u=step(8,24,hypot(x+309,z-126))
  h=h*u+(1-u)*(160-.13*(x+309)-39*step(-295,-292,x+7*sin(z*.075)))
 }
 // High, broken cirques form navigable border ranges rather than a flat rim.
 h+=step(.86,1.095,max(ax/768,az/480))*(104+64*shale)
 // Gentle foothills frame the lanterns and leave room above the orrery.
 const western=1-step(75,181,hypot(x-clamp(x,-567,-141),z-225))
 if(western>0){
  const ledge=step(15,47,hypot(x+309,z-126))
  const blend=western*ledge*step(100,163,z)*step(-14,-65,x)
  h+=(min(h,60+.105*max(0,h-60)+2.4*cos(x*.11+z*.07))-h)*blend
 }
 // Leave the western sky open above the domes, tapering back into the mountains.
 if(x< -495&&z>44&&z<406){
  const fade=step(181,84,abs(z-225))*step(-495,-577,x)
  h-=max(0,h-62-2.8*cos(.089*z+.047*x))*.88*fade
 }
 const port=harbor(x,z)
 if(port)h=h*(1-port)+port*(58+.29*(1-canalIce(x,z)))
 const basinWest=westBasin(x,z)
 if(basinWest)h=h*(1-basinWest)+basinWest*(58+.48*(1-westIce(x,z)))
 return coastHeight(x,z,max(.05,h)*(1-town)+(town>0?village(x,z)*town:0))
}
// Each cave is a separate upper and lower skiing surface. Choose by the way the
// skier crossed its entrance, never by instantaneous velocity.
export function support(x,z,upper=false){
 const c=upper&&tunnel(x,z)
 return c?canopy(c,x,z,true):height(x,z)
}
export function zone(x,z,upper){
 if(coast(x,z)>.6)return z>=coastLine(x)+2?'黑沙湾 · 冻海':x>570?'海岬观景台':'黑沙湾 · 玄武岩海岸'
 if(hypot(x+150,z-267)<23)return '鲸歌八音盒'
 if(westBasin(x,z)>.48&&x< -251)return x< -473?'星环天文台':'霜华空中花园'
 if(harbor(x,z)>.7)return abs(z-225)<14?'星灯港 · 冰河街':'星灯港 · 北境小镇'
 const c=tunnel(x,z)
 if(c)return upper?'冰冠山脊':c.name
 if(x>536&&abs(z)<110)return x>614?'云海之巅':'落星断崖'
 if(x>128&&abs(z)<95)return '长昼冰川'
 if(z< -265)return '北风群峰'
 if(x< -298&&abs(z+158)<74)return '暮蓝冰原'
 if(x< -258&&z>28)return '回声崖'
 if(z>260)return '双峰峡谷'
 if(x< -108||abs(z)>70||x>101)return '白桦山口'
 return x< -68?'风铃山巅':x< -25?'银松雪坡':x<22?'双桥冰河':hypot(x-48,z+19)<9||hypot(x-58,z+10)<8||hypot(x-70,z+3)<7?'蓝晶拱廊':'镜光湖'
}

