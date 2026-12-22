import {strict as assert} from 'node:assert'
import {Campaign, SAVE_KEY} from '../src/campaign/chapter.js'

const saves=new Map()
const store={getItem:k=>saves.get(k),setItem:(k,v)=>saves.set(k,v)}
let c=new Campaign(store)
assert.equal(c.open(2),false)
assert.equal(c.open(4),false)
for(let id=1;id<=3;id++){
 assert.equal(c.open(id),true)
 assert.equal(c.game.queue.remaining,[27,31,42][id-1])
 assert.equal(c.game.seasonLength,[6,7,9][id-1])
 assert.equal(c.place(0,0),null)
 while(!c.game.ended){
  const g=c.game
  const p=g.board.legalCells(g.current).find(p=>c.allowed(p.q,p.r))
  const old=g.score,preview=g.preview(p.q,p.r)
  const t=c.place(p.q,p.r)
  assert.equal(g.score,old+preview.total+t.extra)
  assert.equal(t.extra,t.seasonEvents.reduce((n,e)=>n+(e.pts||0),0))
  assert.ok(t.seasonEvents.every(e=>Number.isFinite(e.q+e.r)))
  if(!g.ended&&(g.placements===1||g.inSeason===0)){
   const state=g.serialize()
   c=new Campaign(store)
   assert.ok(c.open(id))
   assert.deepEqual(c.game.serialize(),state)
  }
 }
 if(c.pending)assert.ok(c.finish())
 assert.equal(c.data.plays[id],1)
 assert.equal(c.limit,Math.min(3,id+1))
 const copy=new Campaign(store)
 assert.ok(copy.open(id,{memory:true}))
 assert.equal(copy.game.ended,true)
 assert.equal(copy.game.score,c.data.best[id])
 assert.equal(copy.data.plays[id],1)
}
assert.equal(c.open(4),false)
const good=c.export()
assert.equal(saves.get(SAVE_KEY),good)
const bad=JSON.parse(good)
bad.memories[1].moves[0]=[0,0]
assert.throws(()=>c.import(JSON.stringify(bad)))
assert.equal(saves.get(SAVE_KEY),good)
const transfer=new Campaign(store)
transfer.import(good)
assert.deepEqual(transfer.data,c.data)
assert.ok(transfer.open(1,{restart:true}))
assert.equal(transfer.game.placements,0)
assert.equal(transfer.limit,3)
assert.equal(transfer.data.best[1],c.data.best[1])
assert.equal(transfer.target,null)
const denied=new Campaign({getItem(){throw Error()},setItem(){throw Error()}})
assert.ok(denied.blocked&&denied.open(1))
assert.ok(denied.place(1,0))
console.log('100 poses, reprise à chaque saison, trois souvenirs, sauvegarde et transfert OK')
