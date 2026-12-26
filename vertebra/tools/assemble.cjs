const sharp=require('sharp'),fs=require('fs')
let frames=Array.from({length:57},(_,i)=>({input:fs.readFileSync('tiles/'+String(i).padStart(2,'0')+'.raw'),raw:{width:640,height:272,channels:1},left:i%6*640,top:Math.floor(i/6)*272}))
sharp({create:{width:3840,height:2720,channels:3,background:'#000'}}).composite(frames).webp({quality:93,effort:5}).toFile('x.webp').then(async s=>{console.log(s.size);await sharp('x.webp').extract({left:2560,top:1088,width:640,height:272}).negate().png().toFile('exam.png')})
