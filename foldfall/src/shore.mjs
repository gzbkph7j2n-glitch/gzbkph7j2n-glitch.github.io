// A wind-swept bay on the south side of the range. All distances are world metres.
const {sin,cos,max,min}=Math
function ease(a,b,x){const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
export const shoreLine=x=>275+7*sin((x-365)*.032)+3*cos((x-365)*.083)+1.4*sin(x*.152)
export const bay=(x,z)=>ease(193,286,x)*ease(145,211,z)
export const freeze=(x,z)=>bay(x,z)*ease(-.6,3.8,z-shoreLine(x))
export const seaLevel=48
export function coastHeight(x,z,h){
 const b=bay(x,z)
 if(!b)return h
 const d=z-shoreLine(x)
 const surf=1-ease(-22,1,d)
 const dune=.42*sin(.19*x+.27*z)+.23*cos(.24*x-.41*z)
 const rise=2.1*surf+dune*surf*(1-surf)*3
 const bluff=ease(-28,-84,d)*ease(534,623,x)*(23+6*sin(x*.11))
 return h*(1-b)+b*(seaLevel+rise+bluff)
}
export const stacks=[[476,377,7,22],[488,387,4,16],[494,392,3,11],[356,423,8,28],[341,422,3,12],[597,356,11,33],[606,369,6,16]]
export const quayBlocks=stacks.map(([x,z,r])=>[x,z,r*1.18])
export const getaways=[
 ['玄武岩黑沙滩',365,261,.27],['蓝冰海面',376,311,.23],['海岬观景台',621,219,2.52],
 ['星灯冰河',-206,225,0],['灯节广场',-152,244,1.57],['沿河街市',-102,209,2.89]]
