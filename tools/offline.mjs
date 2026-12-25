// Exécuter après une modification du jeu pour publier un cache cohérent.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const paths=['assets/audio/sfx/credits.json','mise-a-jour.html','index.html','manifest.webmanifest','campaign.css','loom.css','style.css','vendor/three.module.min.js']
for(const dir of ['assets','src'])for(const name of readdirSync(dir,{recursive:true})){
 if(/\.(js|ogg|mp3|mp4|png|webp|ttf)$|models\.json$/.test(name))paths.push(dir+'/'+name.replaceAll('\\','/'))
}
const worker=readFileSync('sw.js','utf8').split('// Runtime\n').at(-1)
const hash=createHash('sha256').update(worker)
const revisions={}
for(const name of paths.sort()){
 const data=readFileSync(name)
 revisions[name]=createHash('sha256').update(data).digest('hex')
 hash.update(name).update(data)
}
writeFileSync('sw.js',`// Liste générée par node tools/offline.mjs
const version='${hash.digest('hex').slice(0,16)}'
const revisions=${JSON.stringify(revisions,null,1)}
// Runtime
${worker}`)
