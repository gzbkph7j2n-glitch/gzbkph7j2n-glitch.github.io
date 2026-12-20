/* Stratum Clausum | white flowering tree. Deterministic parametric mesh.
   Scene units are design pixels. +Y down, +Z towards the camera. */
(function(root){
function buildCanopy(){
 let seed=108361
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const {sin,cos,PI,pow,sqrt,abs,min,max}=Math, TAU=PI*2
 const rn=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
 const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s]
 const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s]
 const sub=(a,b)=>add(a,b,-1),len=a=>sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])
 const norm=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const basis=(N,up=[0,0,1])=>{let u=norm(cross(up,N));if(len(u)<.01)u=[1,0,0];return [u,norm(cross(N,u))]}
 const radial=(U,V,a)=>add(mul(U,cos(a)),V,sin(a))
 let buf=new Float32Array(16*280000),ind=new Uint32Array(1500000),cnt=0,ic=0
 // Pos, normal, material, u/v, phase, pivot, extension, occlusion, variation.
 function surface(rows,cols,mat,phase,sample,wrap=false,flip=false){
   const start=cnt,stride=cols+1
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
     let [p,u,v,o,w=0,k=1]=sample(i/rows,j/cols,i,j),q=cnt++*16
     buf.set([p[0],p[1],p[2],0,0,0,mat,u,v,phase,o[0],o[1],o[2],w,1,k],q)
     if(i&&j){const a=cnt-1,b=a-stride;ind.set([b-1,b,a,a,a-1,b-1],ic);ic+=6}
   }
   function diff(a,b){a*=16;b*=16;return [buf[a]-buf[b],buf[a+1]-buf[b+1],buf[a+2]-buf[b+2]]}
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
     let a=start+i*stride+j,du=diff(j<cols?a+1:wrap?a-cols+1:a,j?a-1:wrap?a+cols-1:a)
     let dv=diff(i<rows?a+stride:a,i?a-stride:a),n=norm(cross(du,dv))
     buf.set(flip?mul(n,-1):n,a*16+3)
   }
 }
 function spline(ps,t){
   let u=max(0,min(.999999,t))*(ps.length-1),i=Math.floor(u),x=u-i
   let a=ps[max(i-1,0)],b=ps[i],c=ps[i+1],d=ps[min(i+2,ps.length-1)]
   return b.map((v,j)=>v+.5*x*(c[j]-a[j]+x*(2*a[j]-5*v+4*c[j]-d[j]+x*(3*(v-c[j])+d[j]-a[j]))))
 }
 function limb(path,detail=1,mat=0){
   let radius=path[0][3],ph=rn(0,TAU),dist=0
   for(let i=1;i<path.length;i++)dist+=len(sub(path[i],path[i-1]))
   let cols=radius>=22?64:radius>10?32:radius>4?16:radius>1.4?9:5
   let rows=Math.max(path.length,Math.ceil(detail*dist/(radius>4?3:6)))
   let frame=[],U,arc=0
   for(let i=0;i<=rows;i++){
     const t=i/rows,p=spline(path,t),dir=norm(sub(spline(path,t+.001),spline(path,t-.001)))
     if(!U)U=basis(dir)[0]
     const V=norm(cross(dir,U));U=norm(cross(V,dir))
     if(i)arc+=len(sub(p,frame[i-1].p))
     frame.push({p,U,V,arc})
   }
   surface(rows,cols,mat,ph,(t,s,i)=>{
     let {p,U,V,arc}=frame[i],r=max(.05,p[3]),a=s*TAU,
     b=a+ph+.27*sin(arc*.027+ph)+.13*sin(arc*.063+a*2)+.38*t,
     ridge=.092*sin(5*b)+.075*cos(3*b+arc*.023)+.054*sin(10*b+.08*arc)+.058*sin(16*b+sin(b*3))+rn(-.018,.018)
     const R=r*(1+ridge*min(1,r*.26))
     return [add(p,radial(U,V,a),R),s*Math.max(1,Math.round(radius*.39)),arc/76,p,0,r]
   },true)
   return t=>spline(path,t)
 }
 const tree=limb([[-74,642,-12,72],[-32,567,-6,59],[2,530,2,50],[6,477,5,45],[30,425,0,43],[26,373,-7,38],[48,321,3,31],[50,265,9,25],[77,226,6,21],[90,184,1,18],[133,144,-3,13],[176,131,-9,9],[210,103,1,6.3],[267,84,6,4.1],[305,53,11,2],[358,36,0,.15]],1.25)
 const limbA=limb([[5,466,0,30],[-12,403,6,28],[1,351,16,23],[-12,298,8,16],[-3,223,5,11],[29,183,-8,8],[48,130,-7,5],[85,94,-18,3],[95,52,-24,.5]])
 const limbB=limb([[40,301,3,23],[76,260,16,18],[112,238,20,12],[149,201,23,7],[171,164,24,4],[212,150,32,.7]])
 const limbC=limb([[17,409,4,26],[51,376,25,19],[67,331,39,14],[97,312,47,10],[132,270,51,5],[183,251,46,.6]])
 const limbD=limb([[0,501,14,32],[45,470,23,21],[68,429,23,10],[100,397,24,5.5],[109,361,27,3],[145,341,36,.5]])
 const limbE=limb([[-32,561,18,21],[14,537,31,14],[51,527,41,6],[72,507,38,2],[87,504,39,.4]])
 const b1=limb([[87,189,-4,14],[75,162,-17,12],[90,124,-17,7],[133,88,-20,4],[140,55,-20,2],[164,19,-17,.2]])
 const b2=limb([[128,149,-4,10],[158,97,1,7],[181,73,8,5],[233,51,19,2.4],[270,13,10,.2]])
 const b3=limb([[48,258,0,18],[39,222,17,13],[53,172,21,7],[38,152,34,3],[27,102,47,.3]])
 const b4=limb([[24,378,-6,19],[71,360,-31,11],[114,326,-43,6],[139,311,-51,2],[165,285,-45,.2]])
 const b5=limb([[92,249,15,9],[131,237,27,5],[164,228,40,3],[189,187,47,1],[218,178,53,.1]])
 const b6=limb([[206,105,-1,6],[236,102,-4,5],[280,115,-8,2.2],[319,93,-8,.3]])
 // Fine roots winding around the trunk, with broken knots and weathered flutes.
 for(let j=0;j<17;j++){
   let start=rn(0,.29),end=rn(.4,.82),a=rn(-.6,3.8),w=rn(-3.8,3.8),size=rn(.055,.19)
   let ps=[]
   for(let i=0;i<=28;i++){
     let t=start+(end-start)*i/28,p=tree(t),r=p[3],N=norm(sub(tree(t+.001),tree(t-.001))),[U,V]=basis(N)
     let ang=a+w*t+.3*sin(19*t+j)+.1*sin(53*t+j)
     let q=add(p,radial(U,V,ang),r*(.915+.12*sin(38*t+j)))
     ps.push([...q,r*size*(.2+.8*pow(sin(i/28*PI),.47))])
   }
   limb(ps,.88)
 }
 function leaf(p,dir,L,w){
   const N=norm(dir),[U,V]=basis(N),ph=rn(0,TAU),tilt=rn(-1.12,1.12),bow=rn(-.35,.43)
   surface(L>22?10:6,4,2,ph,(t,s)=>{
     const a=tilt+.54*t,X=radial(U,V,a),Y=norm(cross(N,X)),v=2*s-1,span=pow(max(.001,sin(PI*t)),.84)
     let q=add(p,N,L*t)
     q=add(q,X,w*span*v+L*.044*sin(t*5))
     q=add(q,Y,L*(bow*t*t+.11*sin(PI*t))+w*.39*abs(v)*span)
     return [q,v,t,p,t,L]
   })
 }
 function flower(p,N,L,closed=false){
   N=norm(N)
   const [U,V]=basis(N),ph=rn(0,TAU),count=closed?4:pick([5,5,5,6])
   for(let j=0;j<count;j++){
     let a=j/count*TAU+ph+rn(-.12,.12),X=radial(U,V,a),Y=norm(cross(N,X)),l=L*rn(.81,1.12),curl=rn(-.18,.22),fold=closed?1.2:rn(.05,.4)
     surface(L>15?10:6,L>15?9:5,1,ph,(t,s)=>{
       let v=2*s-1,span=pow(max(.0001,sin(PI*pow(t,1.28))),.53)
       let r=t*(1-.055*pow(1-abs(v),4)*t)+.024*sin(v*7+a)*t*t
       let u=span*(.53*v+.085*t)
       let h=t*(.46+fold)+curl*t*t-.29*t*t*t+.12*span*v*v+.115*t*v+.035*span*sin(v*8+a+t)
       if(closed){r=span*.3+.1*t;h=t*1.2;u*=.58}
       let q=add(add(add(p,X,l*r),Y,l*u),N,l*h)
       return [q,v,t,p,t,closed?0:1]
     })
   }
   if(closed)return
   for(let j=0;j<(L>13?24:11);j++){
     let a=j*2.4,X=radial(U,V,a),h=L*rn(.28,.57),d=L*rn(.05,.3)
     let q=add(add(p,N,h),X,d),R=L*rn(.019,.042)
     limb([[...p.slice(0,3),R*.4],[...add(add(p,N,h*.6),X,d*.4),R*.24],[...q,R*.27]],.45,3)
     limb([[...add(q,N,-R*1.55),.05],[...q,R],[...add(q,N,R*1.4),.04]],.3,4)
   }
 }
 // Adult shoots and short flowering spurs. Each ramification tapers independently.
 function twig(p,d,L,r,level,density){
   let N=norm(d),pts=[],pt=p.slice(0,3),n=level?6:4
   for(let i=0;i<=n;i++){
     pts.push([...pt,r*pow(1-i/n,.89)+.08])
     N=norm(add(N,[rn(-.31,.31),rn(-.37,.26),rn(-.42,.42)]))
     pt=add(pt,N,L/n)
   }
   const f=limb(pts,.8)
   if(level){
     for(let i=0;i<3;i++){
       let t=rn(.28,.45)+.24*i,S=(i%2?1:-1)*rn(.4,1.4)
       twig(f(t),[N[0]-N[1]*S,N[1]+N[0]*S,N[2]+rn(-1,1)],L*rn(.28,.58),r*.48,level-1,density)
     }
   }
   if(rand()<density){
     for(let j=0;j<3;j++){
       let t=rn(.3,.96),a=(j%2?1:-1)*rn(.36,1.43),l=rn(8,28)
       leaf(f(t),[N[0]-N[1]*a,N[1]+N[0]*a,N[2]+rn(-1,1)],l,l*rn(.105,.24))
     }
     if(rand()<.46)flower(f(1),[N[0],N[1],rn(-.4,1)],rn(3.1,8),rand()<.67)
   }
 }
 for(let [f,n,l,lim,dens] of [[tree,23,75,.47,.45],[limbA,10,69,.38,.51],[b1,6,53,.25,.46],[b2,7,54,.3,.57],[b3,6,57,.38,.49],[b6,5,44,.34,.38],[limbB,6,47,.27,.47],[limbC,8,47,.3,.55],[limbD,6,39,.3,.45],[limbE,4,31,.34,.36],[b4,5,39,.31,.34],[b5,3,31,.38,.52]]){
   for(let j=0;j<n;j++){
     let t=lim+(1-lim)*(j+rand())/n,p=f(t),dir=norm(sub(f(t+.01),f(t-.01))),a=(j%2?1:-1)*rn(.45,1.52)
     let L=rn(.58,1.36)*l
     twig(p,[dir[0]*cos(a)-dir[1]*sin(a),dir[1]*cos(a)+dir[0]*sin(a),rn(-1,1)],L,L*rn(.024,.059),L>35?1:0,dens)
   }
 }
 // Larger flowers face the light, not the same view plane.
 for(let [f,t,L,x,y] of [[tree,.88,23,.33,-.41],[tree,.95,11,.51,.1],[b2,.61,14,-.2,-.6],[b6,.54,15,.2,.52],[b1,.55,17,-.6,-.3],[b3,.63,26,-.16,-.24],[limbB,.66,31,.32,-.29],[limbB,.88,14,.66,-.1],[b5,.61,13,.3,.77],[limbC,.64,21,.27,-.55],[limbC,.91,12,-.1,.39],[limbD,.37,27,.12,-.05],[limbD,.76,14,.57,.59],[limbE,.48,14,.35,.53],[limbA,.46,17,.5,-.65]]){
   let p=f(t),q=add(p,[x,y,1],p[3]+L*.45)
   limb([[...p.slice(0,3),2.5],[...q,1.2]])
   flower(q,[x,y,.83],L)
   for(let j=0;j<4;j++){
     let a=j*2.35+rn(-.4,.4),v=[cos(a),sin(a),rn(-.4,.5)]
     leaf(add(q,[0,0,-1],L*.39),[v[0],v[1],v[2]-.63],L*rn(.95,1.8),L*rn(.18,.35))
     if(j<2){let s=add(q,v,L*1.17);limb([[...q,1],[...s,.5]]);flower(s,[v[0],v[1],.48],L*rn(.35,.59),j===0)}
   }
 }
 // Detached, cupped petals rotated by the wind in the vertex program.
 for(let i=0;i<28;i++){
   let p=pick([tree(.91),b2(.68),limbB(.75),limbC(.61),limbD(.5),b1(.5)])
   let l=rn(7,19)
   surface(8,6,5,i,(t,s)=>{
     let v=s*2-1,span=sqrt(max(.0001,sin(PI*t)))
     return [[l*(t-.5),l*.36*span*v,l*(.22*span+.09*v*v)],v,t,p,t,l]
   })
 }
 return {vertices:buf.slice(0,cnt*16),indices:ind.slice(0,ic)}
}
if(typeof module!=='undefined')module.exports=buildCanopy
else root.buildCanopy=buildCanopy
})(globalThis)
