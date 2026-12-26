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
 const overlook=ease(34,11,Math.hypot(x-621,z-219))
 const shelf=seaLevel+rise+bluff
 return h*(1-b)+b*(shelf+(83-shelf)*overlook)
}
export const stacks=[[476,430,8,26],[488,439,5,17],[494,444,3,11],[356,442,9,28],[341,438,4,12],[597,322,11,33],[606,333,6,16]]
export const quayBlocks=[...stacks.map(([x,z,r])=>[x,z,r*1.18]),[512,339,11],[512,409,11],[453,296,9],[493,296,9]]
export const getaways=[
 ['玄武岩黑沙滩',365,261,-.245],['蓝冰海面',376,311,.41],['海岬观景台',621,219,2.52],
 ['星灯冰河',-206,225,0],['灯节广场',-152,244,1.57],['沿河街市',-102,209,2.89]]
