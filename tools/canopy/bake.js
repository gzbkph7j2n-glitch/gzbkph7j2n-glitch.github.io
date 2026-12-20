// Run in this directory after modifying botany.js. Requires a C++17 compiler.
const fs=require("fs"),{execFileSync:run}=require("child_process")
const {vertices,indices}=require('../../assets/canopy/botany.js')()
const b=Buffer.concat([Buffer.from(new Uint32Array([vertices.length/16,indices.length]).buffer),Buffer.from(vertices.buffer),Buffer.from(indices.buffer)])
run("g++",["-O3","-std=c++17","-o","bake","bake.cpp"])
const ao=run("./bake",[],{input:b})
fs.writeFileSync('../../assets/canopy/occlusion.js','globalThis.canopyShade="'+ao.toString('base64')+'"\n')
fs.unlinkSync("bake")
