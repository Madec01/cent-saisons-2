import {strict as assert} from 'node:assert'
import {Campaign} from '../src/campaign/chapter.js'
import {moves} from './route.mjs'

function play(hole=-1){
 let save
 const c=new Campaign({getItem:()=>save,setItem:(_,raw)=>save=raw})
 assert(c.open(1))
 const route=moves.slice()
 if(hole>=0)route[hole]=[2,1]
 // Éloigner aussi la forêt de la pointe sud pour isoler le jardin fleuri.
 if(hole===20)[route[8],route[13]]=[moves[13],moves[8]]
 for(const m of route)assert(c.place(...m))
 return c
}
function reject(c,change){
 const before=c.export(),invalid=JSON.parse(before)
 change(invalid)
 assert.throws(()=>c.import(JSON.stringify(invalid)),/Maison/)
 assert.equal(c.export(),before)
}
const c=play()
assert(c.pending)
for(const obj of c.waitingItems)assert(c.collect(obj.id))
assert.equal(c.data.book.items.length,3)
assert.equal(c.legend,null)
assert.equal(c.placeHouse(),false)
reject(c,d=>d.runs[1].house=true)
assert(c.finish())

// Un souvenir de la version précédente reste jouable. L'ouverture ne le modifie pas.
const before=c.export()
const old=new Campaign(c.storage)
assert(old.open(1,{memory:true}))
assert.equal(old.legend.placed,false)
assert.equal(old.legend.q,2)
assert.equal(old.legend.r,1)
assert.equal(c.storage.getItem(),before)
const write=c.storage.setItem
c.storage.setItem=()=>{throw Error('Espace insuffisant')}
assert.equal(old.placeHouse(),false)
assert.equal(old.legend.placed,false)
c.storage.setItem=write
assert(old.placeHouse())
assert.equal(old.placeHouse(),false)
assert.equal(old.game.board.placed,29)
const expected=JSON.parse(before)
expected.memories[1].house=true
assert.deepEqual(old.data,expected)
reject(old,d=>d.memories[1].house=false)
const loaded=new Campaign(c.storage)
assert(loaded.open(1,{memory:true}))
assert.equal(loaded.legend.placed,true)
assert.equal(loaded.placeHouse(),false)
assert(loaded.open(2))
assert.equal(loaded.legend,null)
assert.equal(loaded.placeHouse(),false)
reject(loaded,d=>d.runs[2].house=true)
assert(loaded.open(1,{restart:true}))
assert.equal(loaded.legend,null)
assert(loaded.open(1,{memory:true}))
assert(loaded.legend.placed)

for(const [hole,garden] of [[-1,'wood'],[7,'water'],[8,'village'],[22,'rock'],[20,'meadow'],[9,undefined]]){
 const x=play(hole)
 if(x.pending)x.finish()
 assert.equal(x.legend?.garden,garden)
 if(!garden){
  assert.equal(x.data.book.items.length,2)
  assert.equal(x.placeHouse(),false)
  reject(x,d=>d.memories[1].house=true)
 }else{
  assert(x.placeHouse())
  x.import(x.export())
  assert(x.open(1,{memory:true}))
  assert.equal(x.legend.garden,garden)
  assert(x.legend.placed)
 }
}
console.log('Maison · déblocage, voisinage, refus, reprise et records OK')
