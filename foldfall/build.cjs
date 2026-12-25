const esbuild = require('esbuild')
esbuild.buildSync({
 absWorkingDir:__dirname,entryPoints:['src/game.mjs'],bundle:true,
 format:'esm',target:['safari16','chrome100'],minify:true,outfile:'game.js'
})
