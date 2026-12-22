// Exécuter après une modification du jeu pour publier un cache cohérent.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const paths=['index.html','manifest.webmanifest','campaign.css','style.css','vendor/three.module.min.js']
for(const dir of ['assets','src'])for(const name of readdirSync(dir,{recursive:true})){
 if(/\.(js|ogg|mp3|png)$|models\.json$/.test(name))paths.push(dir+'/'+name.replaceAll('\\','/'))
}
const worker=readFileSync('sw.js','utf8').split('// Runtime\n').at(-1)
const hash=createHash('sha256').update(worker)
for(const name of paths.sort())hash.update(name).update(readFileSync(name))
writeFileSync('sw.js',`// Liste générée par node tools/offline.mjs
const version='${hash.digest('hex').slice(0,16)}'
const paths=${JSON.stringify(paths,null,1)}
// Runtime
${worker}`)
