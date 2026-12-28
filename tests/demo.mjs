// Exécuter après tools/demo.py, avec le même dossier en argument.
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
import {Campaign as Complete,SAVE_KEY as original} from '../src/campaign/chapter.js'
import {prepare} from '../src/campaign/scenarios.js'
import {afterword as completeStory} from '../src/campaign/afterword.js'
const dir=process.argv[2]?resolve(process.argv[2]):mkdtempSync(resolve(tmpdir(),'sept-iles-'))
if(!process.argv[2]){
 process.on('exit',()=>rmSync(dir,{recursive:true,force:true}))
 execFileSync('python3',['tools/demo.py',dir])
}
const read=file=>readFileSync(resolve(dir,file),'utf8')
const moduleFor=name=>import(pathToFileURL(resolve(dir,'src/campaign/'+name+'.js')))
const {chapter,Campaign,SAVE_KEY}=await moduleFor('chapter')
const {regions}=await moduleFor('regions')
const {species}=await moduleFor('nature-data')
const {wonders}=await moduleFor('wonders')
assert.equal(wonders.length,41)
const illustrations=Object.keys(JSON.parse(read('sw.js').split('revisions=')[1].split('// Runtime')[0])).filter(p=>p.startsWith('assets/wonders/'))
assert.equal(illustrations.length,41)
for(const w of wonders){
 assert.ok(w.first<=7)
 assert.ok(illustrations.includes('assets/wonders/'+String(w.id).padStart(2,'0')+'.webp'))
}
assert.equal(species.length,33)
const {memoryNote}=await moduleFor('nature-memories')
assert.equal(species.filter(sp=>memoryNote(sp.id)).length,7)
assert.equal(memoryNote('goldcrane'),undefined)
assert.equal(memoryNote('ibex'),undefined)
assert.equal(Object.keys(JSON.parse(read('sw.js').split('revisions=')[1].split('// Runtime')[0])).filter(p=>p.startsWith('assets/nature/')).length,species.length)
for(const sp of species)assert(read('sw.js').includes('assets/nature/'+sp.id+'.webp'))
assert(species.every(s=>!s.seed&&s.islands.every(i=>i<=7)))
assert(read('sw.js').includes('nature.css'))
assert(read('sw.js').includes('src/campaign/epilogue.js'))
const {previewBeyond}=await moduleFor('epilogue')
assert.equal(typeof previewBeyond,'function')
for(let id=1;id<=6;id++)assert.equal(previewBeyond({id},true),undefined)
assert.equal(previewBeyond({id:7,run:{branch:1}},true),undefined)
assert.equal(previewBeyond({id:7,run:{},archive:true},true),undefined)
assert(read('src/main.js').includes('previewBeyond(campaign,first)'))
assert(read('src/campaign/epilogue.js').includes('Voir la suite du voyage'))
const {pages,sketch}=await moduleFor('journal')
const {afterword}=await moduleFor('afterword')
const {locks}=await moduleFor('locks')
await moduleFor('chart')
assert.notEqual(SAVE_KEY,original)
assert.equal(chapter.length,7)
assert.equal(chapter.at(-1).name,'Encremer')
assert.deepEqual(regions.map(r=>r.islands),[[1,2,3],[4,5,6,7]])
assert.equal(pages.length,8)
for(let i=0;i<8;i++)assert(!sketch(i).includes('undefined'))
assert.doesNotMatch(read('src/campaign/engraving.js'),/case (8|9|10|11|12):/)
assert.doesNotMatch(read('src/campaign/journal.js'),/Deux coups brefs\. Un long\.|La marche manquante|Séliane/)
assert.deepEqual(Object.keys(locks),['4','5','6','7'])
for(const island of Object.values(locks))assert.equal(island.chests.length,3)
assert.equal(afterword(7,7)[1],'À suivre…')
assert.equal(completeStory(7,12)[1],'')
assert.equal(completeStory(12,12).length,2)
assert.doesNotMatch(read('index.html'),/devPanel|devMap|devEnd|devMenu|windSea|Hautes-Voiles/)
assert.doesNotMatch(read('sw.js'),/wind-|high-sails|looms?(-|\.js)|developer\.js|scenarios\.js|soundtrack\/(V.|voiles|cimes)\.mp3/)
assert.equal(JSON.parse(read('manifest.webmanifest')).scope,'./')
const store={getItem(){},setItem(){}}
const demo=new Campaign(store),main=new Complete(store)
assert.equal(demo.limit,1)
const state=prepare({id:7,scene:'chart'}).data
for(let n=8;n<=18;n++)delete state.books[n]
state.nature={seen:{rabbit:[1,1,13],goldcrane:[8],tideray:[7]},pin:{id:'silverfox',island:1},clues:{rabbit:2}}
demo.import(JSON.stringify(state))
assert.deepEqual(demo.data.nature.seen,{rabbit:[1],tideray:[7]})
assert.equal(demo.limit,7)
assert.equal(demo.open(8),false)
assert.equal(demo.open(7,{memory:true}),true)
assert.equal(demo.open(1,{restart:true}),true)
main.import(demo.export())
assert.deepEqual(main.data.nature,demo.data.nature)
assert.equal(main.limit,8)
assert(main.open(8))
assert.throws(()=>demo.import(main.export()))
assert.equal(demo.limit,7)
console.log('Démo · sept îles, douze coffres, fin de campagne, reprise et transfert vers le jeu complet OK')

// Une campagne neuve de démo ne transmet pas les pouvoirs des îles absentes.
const novice=new Campaign(store,true,true)
for(let id=1;id<=7;id++){
 assert.ok(novice.open(id))
 novice.skip()
 assert.equal(novice.knows('pocket'),id>=3)
 while(!novice.game.ended){
  assert.equal(novice.knows('power'),id>=5&&novice.game.season==='spring')
  assert.ok(!novice.knows('promises'))
  if(id===5&&!novice.game.placements){
   const {q,r}=novice.game.board.legalCells()[0]
   assert.ok(novice.act('forest',q,r))
   assert.equal(novice.game.placements,0)
   assert.ok(!novice.act('meadow',q,r))
  }
  const {q,r}=novice.game.board.legalCells()[0]
  assert.ok(novice.place(q,r))
 }
 if(novice.pending)assert.ok(novice.finish())
 assert.equal(!!novice.run.bequest,id===2||id===4)
}
const transfer=new Complete(store,true,true)
transfer.import(novice.export())
assert.equal(novice.data.wonders.stamps[13].island,7)
assert.equal(transfer.data.wonders.stamps[13].when,novice.data.wonders.stamps[13].when)
assert.equal(transfer.data.wonders.stamps[50],undefined)
main.import(novice.export())
assert.ok(main.open(8))
assert.ok(main.knows('power')&&main.knows('pocket'))
assert.ok(!main.knows('summer')&&!main.knows('ripe'))
console.log('Démo · réserve à Plumepré, Éclosion à Selbrune et après transfert OK')
