import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const out=await build({entryPoints:['scene.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2020'})
mkdirSync('dist',{recursive:true})
const html=readFileSync('shell.html','utf8').replace('/*bundle*/',()=>out.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
writeFileSync('dist/index.html',html+'\n<!--\n'+readFileSync('node_modules/three/LICENSE','utf8')+'\n-->')
