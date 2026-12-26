const esbuild = require('esbuild')
esbuild.buildSync({
  absWorkingDir: __dirname,
  entryPoints: ['src/game.mjs'],
  bundle: true, format: 'esm', minify: true,
  target: ['safari15'], outfile: 'game.js'
})

