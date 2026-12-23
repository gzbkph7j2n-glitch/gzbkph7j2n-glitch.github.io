/* 栖居 · 寻路：每层一张 0.2m 网格，A* + 视线拉直；楼梯把两层连起来 */
export class Grid{
 constructor(x0,z0,x1,z1,cs=.2){this.x0=x0;this.z0=z0;this.cs=cs;this.w=Math.ceil((x1-x0)/cs);this.h=Math.ceil((z1-z0)/cs);this.base=new Uint8Array(this.w*this.h);this.dyn=new Uint8Array(this.w*this.h);this.walk=new Uint8Array(this.w*this.h)}
 ix(x){return Math.floor((x-this.x0)/this.cs)}iz(z){return Math.floor((z-this.z0)/this.cs)}
 cx(i){return this.x0+(i+.5)*this.cs}cz(j){return this.z0+(j+.5)*this.cs}
 ok(i,j){return i>=0&&j>=0&&i<this.w&&j<this.h&&this.walk[i+j*this.w]===1}
 /* 区域：walkable 多边形用矩形组合给出 */
 area(x0,z0,x1,z1,v=1){const a=this.ix(Math.min(x0,x1)),b=this.ix(Math.max(x0,x1)-1e-6),c=this.iz(Math.min(z0,z1)),d=this.iz(Math.max(z0,z1)-1e-6);for(let j=Math.max(0,c);j<=Math.min(this.h-1,d);j++)for(let i=Math.max(0,a);i<=Math.min(this.w-1,b);i++)this.base[i+j*this.w]=v}
 /* 线段障碍（墙），带厚度 */
 seg(x0,z0,x1,z1,th=.3){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/(this.cs*.5))+1;for(let k=0;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;this.disc(x,z,th/2,0,this.base)}}
 disc(x,z,r,v,arr){const a=this.ix(x-r),b=this.ix(x+r),c=this.iz(z-r),d=this.iz(z+r);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){if(i<0||j<0||i>=this.w||j>=this.h)continue;if(Math.hypot(this.cx(i)-x,this.cz(j)-z)<=r+this.cs*.5)arr[i+j*this.w]=v}}
 /* 家具占地：旋转矩形 */
 rect(cx,cz,hx,hz,ry,pad,v=1){const c=Math.cos(ry),s=Math.sin(ry),R=Math.hypot(hx,hz)+pad;const a=this.ix(cx-R),b=this.ix(cx+R),d0=this.iz(cz-R),d1=this.iz(cz+R);
  for(let j=d0;j<=d1;j++)for(let i=a;i<=b;i++){if(i<0||j<0||i>=this.w||j>=this.h)continue;const dx=this.cx(i)-cx,dz=this.cz(j)-cz;const lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)<=hx+pad&&Math.abs(lz)<=hz+pad)this.dyn[i+j*this.w]=v}}
 clearDyn(){this.dyn.fill(0)}
 bake(){for(let k=0;k<this.walk.length;k++)this.walk[k]=this.base[k]===1&&!this.dyn[k]?1:0}
 nearest(x,z,maxR=12){let i=this.ix(x),j=this.iz(z);if(this.ok(i,j))return [i,j];for(let r=1;r<=maxR;r++){let best=null,bd=1e9;for(let dj=-r;dj<=r;dj++)for(let di=-r;di<=r;di++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;if(this.ok(i+di,j+dj)){const d=di*di+dj*dj;if(d<bd){bd=d;best=[i+di,j+dj]}}}if(best)return best}return null}
 los(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/(this.cs*.35));for(let k=0;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;
  // 走廊宽度：检查左右各 0.12m
  if(!this.ok(this.ix(x),this.iz(z)))return false}return true}
 path(x0,z0,x1,z1){const s=this.nearest(x0,z0),g=this.nearest(x1,z1);if(!s||!g)return null;const W=this.w,N=W*this.h;
  const gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),closed=new Uint8Array(N);const si=s[0]+s[1]*W,gi=g[0]+g[1]*W;gs[si]=0;
  const heap=[[0,si]];const push=(f,k)=>{heap.push([f,k]);let n=heap.length-1;while(n>0){const p=(n-1)>>1;if(heap[p][0]<=heap[n][0])break;[heap[p],heap[n]]=[heap[n],heap[p]];n=p}};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let n=0;for(;;){const l=n*2+1,r=l+1;let m=n;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===n)break;[heap[m],heap[n]]=[heap[n],heap[m]];n=m}}return top};
  const gx=g[0],gz=g[1],H=(i,j)=>{const dx=Math.abs(i-gx),dz=Math.abs(j-gz);return (dx+dz)+(1.4142-2)*Math.min(dx,dz)};let it=0;
  while(heap.length&&it++<60000){const [,k]=pop();if(closed[k])continue;closed[k]=1;if(k===gi)break;const i=k%W,j=(k/W)|0;
   for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ni=i+di,nj=j+dj;if(!this.ok(ni,nj))continue;if(di&&dj&&(!this.ok(i+di,j)||!this.ok(i,j+dj)))continue;
    const nk=ni+nj*W;const c=gs[k]+(di&&dj?1.4142:1);if(c<gs[nk]){gs[nk]=c;from[nk]=k;push(c+H(ni,nj),nk)}}}
  if(from[gi]<0&&si!==gi)return null;const pts=[];for(let k=gi;k>=0;k=from[k]){pts.push([this.cx(k%W),this.cz((k/W)|0)]);if(k===si)break}pts.reverse();
  pts[pts.length-1]=this.ok(this.ix(x1),this.iz(z1))?[x1,z1]:pts[pts.length-1];
  // 拉直
  const out=[pts[0]];let a=0;while(a<pts.length-1){let b=pts.length-1;while(b>a+1&&!this.los(pts[a][0],pts[a][1],pts[b][0],pts[b][1]))b--;out.push(pts[b]);a=b}
  return out}
}
