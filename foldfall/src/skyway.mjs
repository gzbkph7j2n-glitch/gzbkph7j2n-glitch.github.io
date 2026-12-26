// A single parametric path for the bridge, its two ramps and its skating surface.
// Stored in world space so a skater can cross under the bridge independently.
const {PI,sin,cos,min,max,abs}=Math
export const east=-255,west=-495,rail=3.65
export const walkZ=x=>225-19*cos(PI*(x-east)/120)
export const walkY=x=>{
 const t=min(1,max(0,min(east-x,x-west)/66))
 return 58.48+22*sin(t*PI/2)**2+2.6*sin(PI*(east-x)/240)**4
}
export const insideWalk=(x,z)=>x<=east&&x>=west&&abs(z-walkZ(x))<rail
export const trees=[
 // x, z, height, canopy radius, colour
 [-315,204,34,16,0],[-336,252,43,20,1],[-363,208,53,23,2],
 [-389,260,36,16,0],[-413,205,40,19,1],[-445,248,48,21,2],
 [-464,192,29,14,0],[-304,263,27,12,2],[-345,180,30,14,1],
 [-423,280,30,14,1],[-383,172,37,17,0],[-482,266,27,13,0],
 [-292,191,24,12,1],[-368,280,29,14,2]]
// During a crossing the rails guide forward momentum around each bend.
// Access is only from the two ends. Dips below the span stay on the river.
export function crossWalk(s,x,z){
 if(!s.skyway){
  if(x>east||x<west||min(east-x,x-west)>2.2||s.y<57.8){
   // Solid sides of the low ramp leave the higher spans open as underpasses.
   if(x>=west&&x<=east&&walkY(x)<62&&insideWalk(x,z)){
    s.vz=0
    return walkZ(x)+Math.sign(s.z-walkZ(s.x)||1)*(rail+.16)
   }
   return z
  }
  if(!insideWalk(x,z))return z
  s.skyway=true
 }
 if(x>east||x<west){s.skyway=false;return z}
 const mid=walkZ(x),limit=rail-.43
 const offset=max(-limit,min(limit,z-walkZ(s.x)))
 if(abs(offset)>=limit)s.vz=0
 return mid+offset
}
