const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
const a=fs.readFileSync('seq/000.a'),c=createCanvas(480,480),g=c.getContext('2d'),m=g.createImageData(480,480)
for(let i=0;i<480;i++)for(let j=0;j<480;j++){let v=a[(i+1080)*1242+j+366]/255,k=(i*480+j)*4;m.data[k]=245-v*227;m.data[k+1]=243-v*197;m.data[k+2]=237-v*172;m.data[k+3]=255}
g.putImageData(m,0,0)
g.strokeStyle='#31475388';g.lineWidth=2;g.strokeRect(196,196,88,88);g.beginPath();g.arc(240,240,183,0,Math.PI*2);g.stroke()
let q=createCanvas(144,144);q.getContext('2d').drawImage(c,0,0,144,144);fs.writeFileSync('app-icon.png',q.toBuffer('image/png'))
