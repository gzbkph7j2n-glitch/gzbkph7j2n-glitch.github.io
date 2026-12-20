importScripts('botany.js')
const mesh=buildCanopy()
postMessage(mesh,[mesh.vertices.buffer,mesh.indices.buffer])
close()
