// Exécuter après une modification du jeu pour publier un cache cohérent.
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const paths=['assets/audio/sfx/credits.json','mise-a-jour.html','index.html','manifest.webmanifest','campaign.css','style.css','vendor/three.module.min.js']
if(existsSync('nature.css'))paths.push('nature.css')
if(existsSync('loom.css'))paths.push('loom.css')
for(const dir of ['assets','src'])for(const name of readdirSync(dir,{recursive:true})){
 // Les ambiances historiques subsistent comme sources. Le lecteur ne demande
 // que les MP3 du dossier soundtrack. Le dossier sfx contient des OGG et des MP3.
 if(dir==='assets'&&name==='studio/cabine.webp')continue // Ancien plan du prologue.
 if(dir==='assets'&&name.startsWith('audio/soundtrack/')&&name.endsWith('.ogg'))continue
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
