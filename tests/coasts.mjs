import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {paths,moves,prepare} from '../src/campaign/scenarios.js'

// Reprise d’une ancienne île et coexistence avec une nouvelle sur le même appareil.
let raw=prepare({id:2,scene:'turn',turn:10}).export()
const storage={getItem:()=>raw,setItem:(_,s)=>raw=s}
let c=new Campaign(storage)
assert.ok(c.open(2))
assert.ok(!c.game.board.free)
assert.deepEqual(c.game.thresholds,[79,112,148])
const oldScore=c.game.score
assert.ok(c.open(1,{restart:true}))
assert.equal(c.game.board.placed,1)
assert.ok(c.place(1,0))
assert.ok(c.place(2,0))
c=new Campaign(storage)
assert.ok(c.open(1,{memory:true}))
assert.ok(!c.game.board.free)
assert.equal(c.game.score,136)
assert.ok(c.open(1))
assert.ok(c.game.board.free)
assert.equal(c.game.placements,2)
assert.ok(c.open(2))
assert.equal(c.game.score,oldScore)
assert.ok(c.open(2,{restart:true}))
assert.equal(c.game.board.placed,2)
assert.ok(c.wishPreview(-1,1).includes('simple'))
assert.ok(c.place(-1,1))
assert.ok(c.wishes[0].done)
const invalid=JSON.parse(raw)
invalid.runs[2].free='yes'
assert.throws(()=>c.import(JSON.stringify(invalid)))

// Les anciens chemins vers la forêt et l’eau empruntaient une montagne initiale.
const water=paths.water.slice(),wood=paths.wood.slice()
water[11]=[2,-1];water[13]=[3,0]
wood[8]=[3,-1];wood[9]=[2,-1];wood[19]=[4,-2]
raw=null
c=new Campaign(storage)
for(const [ending,route] of Object.entries({water,wood,village:paths.village})){
 assert.ok(c.open(1,{restart:true}))
 for(const [q,r] of route){
  assert.ok(c.place(q,r))
  for(const item of c.waitingItems)assert.ok(c.collect(item.id))
 }
 assert.ok(c.wishes.every(w=>w.done))
 assert.equal(c.tale.items.length,3)
 if(c.pending)c.finish()
 c=new Campaign(storage)
 assert.ok(c.open(1,{memory:true}))
 assert.equal(c.tale.ending.id,ending)
}
assert.equal(c.data.book.ends.length,3)
// Les fusions se découvrent à Plumepré, puis restent acquises en rejouant.
for(const id of [2,3]){
 assert.ok(c.open(id))
 while(!c.game.ended){
  const {q,r}=c.game.board.legalCells()[0]
  assert.ok(c.place(q,r))
 }
 if(c.pending)assert.ok(c.finish())
}
assert.ok(c.open(1,{restart:true}))
for(const [i,p] of moves.entries()){
 assert.ok(c.place(...p))
 if(i===9)assert.ok(c.fuse('observatory',0,0))
 if(i===14)assert.ok(c.fuse('castle',-1,1))
 if(i===24)assert.ok(c.fuse('cider',0,2))
}
assert.equal(c.game.score,139) // +2 au départ et cinq évolutions à +3
assert.ok(c.placeHouse(2,1))
assert.ok(c.finish())
c=new Campaign(storage)
assert.ok(c.open(1,{memory:true}))
assert.ok(c.legend.placed)
assert.equal(c.run.fusions.length,3)
assert.equal(c.game.score,139) // +2 au départ et cinq évolutions à +3
console.log('Campagne libre, anciennes îles, trois fins, objets, vœux, fusions et maison OK')

// Une simple ouverture avant mise à jour n’impose pas la forme historique.
raw=prepare({id:1,scene:'turn',turn:0}).export()
c=new Campaign(storage)
assert.ok(c.setup(1).free)
assert.ok(c.open(1))
assert.ok(c.game.board.free&&c.target)
assert.deepEqual(c.game.thresholds,[64,92,120])
for(let i=0;i<7;i++){
 assert.ok(c.target)
 assert.ok(c.place(...c.target))
 c=new Campaign(storage)
 assert.ok(c.open(1))
}
assert.equal(c.target,null)
assert.ok(c.game.board.legalCells().length>6)

// Les deux autres côtes peuvent aussi se prolonger très loin du hameau.
for(const [id,count] of [[2,31],[3,42]]){
 raw=prepare({id,scene:'turn',turn:1}).export()
 c=new Campaign(storage)
 assert.ok(c.open(id,{restart:true}))
 assert.ok(c.wishes.every(w=>w.possible))
 for(let i=1;i<=count;i++)assert.ok(c.place(i,0))
 if(c.pending)c.finish()
 c=new Campaign(storage)
 assert.ok(c.open(id,{memory:true}))
 assert.ok(c.game.board.get(count,0))
 assert.equal(c.game.placements,count)
}
console.log('Guide et reprise, péninsules de 31 et 42 tuiles OK')
