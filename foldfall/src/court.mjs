// The palace faces east. Local +z points down the approach, local +x right.
export const dial=[-552,225]
export const toRink=(x,z,r)=>[dial[0]+z,dial[1]-x,r]
export const towers=[],posts=[],lamps=[],wings=[]
export const signs=[
 [0,17,'天鹅',[[0,-3],[0,0],[-2,1],[-5,1.6],[-7,1],[ -5,1.6],[-2,1],[0,0],[2,1],[5,1.6],[7,1],[5,1.6],[2,1],[0,0],[0,2.7],[.75,4.3],[2.1,4.1]]],
 [-17,-5,'白鲸',[[-6,0],[-5,1.75],[-2,2.5],[1,2.1],[4,.25],[6,2],[6,3.8],[8,2.6],[9,3.3],[8,1.6],[6,1.3],[4,-1],[.8,-1.7],[-1,-3.8],[-.8,-1.8],[-3.7,-1.7],[-5.6,-1],[-6,0]]],
 [17,-5,'雪狐',[[-5,4],[-1,2],[1,2],[5,4],[4,.6],[5,-1.2],[2.5,-1.65],[0,-4],[-2.5,-1.65],[-5,-1.2],[-4,.6],[-5,4],[-1.8,-.55],[0,-4],[1.8,-.55],[5,4]]]
]
for(const d of [-1,1]){
 towers.push([d*42,-28,9,18],[d*48,9,6.5,14],[d*26,-49,5,31])
 // Open arcade with a clear central aisle all the way through the clock hall.
 for(const z of [-28,-40,-52,-64])posts.push([d*8,z,1.66])
 for(const z of [-23,-14,-5,4,13,22])posts.push([d*36,z,1.32])
 for(const x of [17,26,35])posts.push([d*x,-28,1.35])
 for(const z of [27,37,47])lamps.push([d*(z===27?22:z===37?16:12),z,.93])
 lamps.push([d*25,6,.95],[d*26,-14,.95])
 for(const z of [-34,-43,-52,-60])wings.push([d*15,z,5.85])
}
export const courtBlocks=[...towers.map(([x,z,r])=>toRink(x,z,r+.65)),...[...posts,...lamps,...wings].map(p=>toRink(...p))]
export function readStars(s){
 const x=dial[1]-s.z,z=s.x-dial[0]
 if(!s.ground||s.park)return
 signs.forEach(([X,Z,name],k)=>{
  if(Math.hypot(X-x,Z-z)>3.6||s.signs.has(k))return
  s.signs.add(k);s.emit('tone',2+k);s.flashAt=s.env
  s.emit('tip',name+'星座亮起　'+s.signs.size+' / 3')
  if(s.signs.size===3){
   s.starsUntil=s.env+40;s.emit('tip','星图完成 · 抬头看三座星座与流星雨')
  }
 })
}
