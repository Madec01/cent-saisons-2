// Parcours historiques à forme fixe, conservés pour vérifier les sauvegardes antérieures.
import {strict as assert} from 'node:assert'
import {Campaign} from '../src/campaign/chapter.js'

import {moves} from './route.mjs'

let saved
const storage={getItem:()=>saved,setItem:(_,raw)=>{saved=raw}}
// Export de référence généré sur 6ac87e2f (V4.4.1).
const legacy={
 version:1,plays:{1:1},best:{1:136},stars:{1:3},seeds:6,
 runs:{2:{moves:[[0,1]],score:3,guide:false}},
 memories:{1:{moves,score:136,guide:true}}
}
saved=JSON.stringify(legacy)
let c=new Campaign(storage,false)
assert.ok(c.open(2))
assert.equal(saved,JSON.stringify(legacy))
c.import(JSON.stringify(legacy))
assert.ok(c.open(2))
assert.equal(c.game.score,3)
assert.ok(c.open(1,{memory:true}))
assert.equal(c.game.score,136)
assert.equal(c.pending,false)
assert.equal(c.fuse('cider',0,2),false)
assert.deepEqual(c.data.discovered,[])

// Même parcours avec trois décisions. Une construction ne consomme pas de tour.
assert.ok(c.open(1,{restart:true}))
for(const [q,r] of moves){
 assert.ok(c.place(q,r))
 switch(c.game.placements){
  case 9:
   assert.equal(c.fuse('observatory',0,0),false)
   break
  case 10:
   assert.ok(c.fuse('observatory',0,0))
   assert.equal(c.fuse('observatory',0,0),false)
   assert.equal(c.game.placements,10)
   c=new Campaign(storage,false)
   assert.ok(c.open(1))
   assert.equal(c.game.board.get(0,0).discovery,'observatory')
   break
  case 15:
   assert.ok(c.fuse('castle',-1,1))
   break
  case 25:
   assert.ok(c.fuse('cider',0,2))
   break
 }
}
assert.deepEqual(c.run.moves,moves)
assert.equal(c.game.score,136+15)
assert.equal(c.game.result.tally.fusions,15)
// Même sans fusion restante, la maison peut être posée avant le survol.
assert(c.pending&&c.canBuildHouse)
assert(c.finish())
assert.equal(c.data.plays[1],2)
assert.equal(c.pending,false)
const collection=['observatory','castle','cider']
assert.deepEqual(c.data.discovered,collection)
assert.ok(c.open(1,{restart:true}))
assert.deepEqual(c.data.discovered,collection)
assert.ok(c.place(1,0))
const exported=c.export()
c=new Campaign({getItem(){},setItem:storage.setItem},false)
c.import(exported)
assert.ok(c.open(1,{memory:true}))
assert.equal(c.game.score,151)
assert.equal(c.data.runs[1].moves.length,1)
assert.equal(c.data.plays[1],2)
assert.deepEqual(c.discoveries.map(d=>d.built.at),[25,10,15])
assert.equal(c.game.board.get(-1,1).discovery,'castle')
assert.equal(c.game.board.get(0,2).discovery,'cider')
assert.equal(c.finish(),false)
const unchanged=saved
assert.deepEqual(JSON.parse(saved),JSON.parse(exported))
for(const patch of [{at:9},{id:'invalid'},{q:1}]){
 const bad=JSON.parse(exported)
 Object.assign(bad.memories[1].fusions[0],patch)
 assert.throws(()=>c.import(JSON.stringify(bad)))
 assert.equal(saved,unchanged)
 assert.equal(c.export(),unchanged)
}

// Île 2 : seul le tout dernier verger permet la cidrerie de départ.
assert.ok(c.open(2,{restart:true}))
for(const p of [
 [1,0],[1,-1],[1,1],[2,-1],[2,0],[-1,1],[0,-1],[-1,2],[1,-2],[0,2],
 [-2,2],[0,-2],[-1,-1],[-2,0],[2,-2],[3,-2],[3,-1],[1,-3],[0,1],[2,-3],
 [3,-3],[-3,1],[-1,-2],[0,-3],[-1,3],[-2,3],[0,3],[1,2],[3,0],[-3,2]
])assert.ok(c.place(...p))
assert.equal(c.fuse('cider',0,0),false)
assert.ok(c.place(-1,0))
assert.equal(c.pending,true)
assert.equal(c.limit,2)
assert.equal(c.data.plays[2],undefined)
const pending=saved,seeds=c.data.seeds
c=new Campaign(storage,false)
assert.ok(c.open(2))
assert.equal(c.pending,true)
assert.ok(c.fuse('cider',0,0))
assert.equal(c.game.result.score,154)
assert.equal(c.game.result.stats.fusions,1)
assert.equal(c.fuse('cider',0,0),false)
assert.equal(c.data.seeds,seeds)
c=new Campaign(storage,false)
assert.ok(c.open(2))
assert.ok(c.pending)
assert.ok(c.finish())
assert.equal(c.finish(),false)
assert.equal(c.data.plays[2],1)
assert.equal(c.limit,3)
assert.equal(c.data.seeds,seeds+c.game.result.seeds)
assert.equal(c.data.best[2],154)
assert.deepEqual(c.data.discovered,collection)
// Le même dernier tour peut aussi être validé sans transformation.
c.import(pending)
assert.ok(c.open(2))
assert.ok(c.finish())
assert.equal(c.data.best[2],150)
assert.equal(c.fuse('cider',0,0),false)
console.log('Trois fusions, compatibilité V4.4.1, transfert, souvenirs et choix du dernier tour OK')
