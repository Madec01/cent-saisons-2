import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {Board} from '../src/game/board.js'
import {tale,pages,objects,complete,hasSecret,landscape} from '../src/campaign/brindelune.js'
import {moves} from './route.mjs'

const paths={
 water:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[0,2],[-2,0],[-1,3],[-2,2],[3,-2],[0,-1],[3,-3],[-2,-1],[1,-2],[-1,-2],[-1,2],[-1,-1],[0,-3],[-2,3],[3,-1],[2,-3],[1,-3],[2,-2],[0,-2],[2,1]],
 wood:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[1,-2],[3,-2],[3,-1],[0,2],[-1,-1],[-2,2],[-2,3],[-1,3],[-2,0],[-2,-1],[2,1],[0,-1],[3,-3],[-2,1],[0,-2],[2,-3],[-1,-2],[1,-3],[2,-2],[0,-3]],
 village:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[2,-2],[-1,-1],[3,-3],[0,-2],[-2,-1],[1,-2],[3,-1],[2,-3],[-2,0],[0,2],[-2,1],[2,1],[-1,2],[0,-3],[-2,3],[-1,3],[3,-2],[-2,2],[1,-3],[0,-1]],
}
// Sans le guide, un hameau éloigné à la quatrième pose ne donne pas la clé.
const separate=new Campaign({getItem(){},setItem(){}})
separate.open(1)
separate.skip()
for(const [q,r] of moves.slice(0,3))assert.ok(separate.place(q,r))
assert.ok(separate.place(3,-1))
assert.deepEqual(separate.waitingItems,[])
assert.ok(!separate.collect('key'))
let raw
const storage={getItem:()=>raw,setItem:(k,v)=>raw=v}
let c=new Campaign(storage)
assert.ok(c.open(1))
assert.deepEqual(c.data.book,{count:1,items:[],ends:[],read:[]})
assert.ok(!c.collect('key'))
c.markRead(4)
c.markRead(0)
c.markRead(0)
assert.deepEqual(c.data.book.read,[0])
for(const [i,[q,r]] of moves.entries()){
 const before=c.export()
 c.game.preview(q,r)
 assert.equal(c.export(),before)
 assert.ok(c.place(q,r))
 assert.equal(c.data.book.count,pages.filter(p=>p.at<=i+1).length)
 if(i<3)assert.deepEqual(c.waitingItems,[])
 if(i===3){
  assert.equal(c.game.season,'spring')
  assert.deepEqual(c.waitingItems,[{id:'key',q,r}])
  assert.equal(c.data.book.count,1)
  assert.deepEqual(c.data.book.items,[])
  assert.ok(c.collect('key'))
  assert.ok(!c.collect('key'))
 }
 assert.deepEqual(c.data.book.items,i>=3?['key']:[])
 assert.deepEqual(c.waitingItems.map(o=>o.id),i<6?[]:i<17?['shutter']:['shutter','seed'])
 if(i===17){
  const old=JSON.parse(raw)
  delete old.book.read
  delete old.runs[1].picked
  old.book.items=['key','shutter','seed']
  const restored=new Campaign({getItem:()=>JSON.stringify(old)})
  assert.ok(restored.open(1))
  assert.equal(restored.data.book.items.length,3)
  assert.deepEqual(restored.waitingItems,[])
  assert.ok(!restored.collect('seed'))
  for(const picked of [['unknown'],['key','key'],null]){
   old.runs[1].picked=picked
   assert.ok(new Campaign({getItem:()=>JSON.stringify(old)}).blocked)
  }
 }
 assert.equal(c.data.book.ends.length,0)
 const saved=JSON.parse(raw).book
 c=new Campaign(storage)
 assert.ok(c.open(1))
 assert.ok(!c.blocked)
 assert.deepEqual(c.data.book,saved)
}
assert.ok(c.pending)
assert.ok(!hasSecret(c.data.book))
assert.ok(c.finish())
assert.ok(hasSecret(c.data.book))
assert.deepEqual(c.waitingItems,[])
assert.equal(c.tale.ending.id,'water')
assert.deepEqual(c.run.found,['key','shutter','seed'])
const remembered=new Campaign(storage)
assert.ok(remembered.open(1,{memory:true}))
assert.deepEqual(remembered.run.found,c.run.found)
assert.equal(c.game.score,136)
assert.deepEqual(c.tale.sizes,[2,1,2])
const legacy=JSON.parse(c.export())
delete legacy.book
delete legacy.memories[1].found
c.import(JSON.stringify(legacy))
assert.ok(hasSecret(c.data.book))
for(const [end,route] of Object.entries(paths)){
 assert.ok(c.open(1,{restart:true}))
 assert.equal(c.tale.count,1)
 assert.equal(c.tale.items.length,0)
 assert.equal(c.data.book.items.length,3)
 for(const [q,r] of route){
  assert.ok(c.place(q,r))
  assert.deepEqual(c.waitingItems,[])
 }
 for(const o of objects)assert.ok(!c.collect(o.id))
 if(c.pending)assert.ok(c.finish())
 assert.equal(c.tale.ending.id,end)
 assert.equal(c.tale.items.length,3)
 assert.deepEqual(c.run.found,[])
 assert.equal(c.tale.sizes.filter(n=>n===Math.max(...c.tale.sizes)).length,1)
 assert.ok(c.open(1,{memory:true}))
 assert.equal(c.tale.ending.id,end)
}
assert.ok(complete(c.data.book))
assert.equal(c.data.book.ends.length,3)
const copy=new Campaign(storage)
copy.import(raw)
assert.deepEqual(copy.data.book,c.data.book)
const before=raw
for(const bad of [{read:[0,0]},{read:[6]},{items:['key','key']},{ends:['other']},{count:3},{count:8}, {items:['unknown']}]){
 const data=JSON.parse(raw)
 Object.assign(data.book,bad)
 assert.throws(()=>copy.import(JSON.stringify(data)))
 assert.equal(raw,before)
}
assert.ok(copy.open(2))
assert.equal(copy.tale,null)
assert.ok(copy.place(0,1))
assert.deepEqual(copy.data.book,c.data.book)
// Recommencer au milieu d’une partie conserve seulement les objets ramassés.
let save
const local={getItem:()=>save,setItem:(k,v)=>save=v}
let run=new Campaign(local)
run.open(1)
for(const [q,r] of moves.slice(0,7))assert.ok(run.place(q,r))
assert.equal(run.data.book.count,2)
assert.deepEqual(run.waitingItems.at(-1),{id:'shutter',q:1,r:1})
// Avant la V4.8.1, seule la clé était automatiquement acquise à cette pose.
const early=JSON.parse(save)
delete early.book.read
const migrated=new Campaign({getItem:()=>JSON.stringify(early)})
assert.ok(migrated.open(1))
assert.deepEqual(migrated.data.book.items,['key'])
assert.deepEqual(migrated.waitingItems.map(o=>o.id),['shutter'])
assert.ok(run.collect('shutter'))
run=new Campaign(local)
assert.ok(run.open(1))
assert.deepEqual(run.data.book.items,['shutter'])
assert.ok(!run.collect('shutter'))
// Laisser la case (1,-2) à la deuxième eau. La première touche déjà la montagne.
for(const [q,r] of [[-1,-1],...moves.slice(8,12)])assert.ok(run.place(q,r))
assert.ok(!run.collect('seed'))
assert.ok(run.place(1,-2))
assert.deepEqual(run.waitingItems.at(-1),{id:'seed',q:1,r:-1})
assert.equal(run.data.book.count,3)
assert.ok(run.collect('seed'))
run=new Campaign(local)
assert.ok(run.open(1))
assert.deepEqual(run.data.book.items,['shutter','seed'])
assert.deepEqual(run.waitingItems.map(o=>o.id),['key'])
run.resetCampaign()
run.open(1)
for(const [q,r] of moves.slice(0,7))assert.ok(run.place(q,r))
assert.ok(run.collect('shutter'))
assert.ok(run.open(1,{restart:true}))
for(const [q,r] of moves.slice(0,18))assert.ok(run.place(q,r))
assert.ok(!run.collect('shutter'))
assert.deepEqual(run.waitingItems.map(o=>o.id),['key','seed'])
const exported=run.export()
run=new Campaign(local)
assert.ok(run.open(1))
assert.deepEqual(run.waitingItems.map(o=>o.id),['key','seed'])
run.import(exported)
assert.ok(run.open(1))
assert.ok(!run.collect('shutter'))
assert.ok(run.collect('key'))
assert.ok(run.collect('seed'))
assert.deepEqual(run.waitingItems,[])
run.resetCampaign()
run.open(1)
for(const [q,r] of moves.slice(0,4))assert.ok(run.place(q,r))
assert.ok(run.collect('key'))
// La montagne touche une flaque isolée. La paire en aval ne doit pas suffire.
const board=new Board([])
for(const [q,r,family] of [[0,0,'rock'],[0,1,'water'],[0,3,'water'],[0,4,'water'],[4,0,'forest'],[6,0,'orchard'],[0,7,'hamlet'],[0,9,'hamlet']]){
 board.place(q,r,{family})
}
const found=()=>tale({placements:18,board},false).items.map(o=>o.id)
assert.deepEqual(found(),[])
// Un bonus de niveau sur une flaque ne remplace jamais une seconde tuile.
board.get(0,1).level=2
assert.deepEqual(found(),[])
delete board.get(0,1).level
board.place(0,2,{family:'water'})
assert.deepEqual(found(),['seed'])
board.place(5,0,{family:'forest'})
assert.deepEqual(found(),['shutter','seed'])
board.place(0,8,{family:'hamlet'})
assert.deepEqual(found(),['key','shutter','seed'])
// Seule la disposition compte, quel que soit le chapitre ou l’ordre de pose.
assert.deepEqual(tale({board,placements:7},false).items.map(o=>o.id),['key','shutter','seed'])
const reverse=new Board([])
reverse.place(0,0,{family:'orchard'})
reverse.place(1,0,{family:'forest'})
assert.deepEqual(tale({board:reverse,placements:2},false).items,[{id:'shutter',q:0,r:0}])
assert.equal(landscape(board).sites[0],board.get(0,8))
board.place(0,6,{family:'hamlet'})
assert.equal(landscape(board).sites[0],board.get(0,8))
board.remove(0,6)
board.remove(0,2)
assert.equal(landscape(board).path,2)
board.remove(0,9)
assert.equal(landscape(board).path,0)
board.remove(0,4)
assert.equal(landscape(board).path,1)
board.remove(0,8)
board.remove(5,0)
assert.equal(landscape(board).path,2)
console.log('Brindelune · 5 chapitres, 3 objets, 3 fins, épilogue, 27 reprises, souvenirs, transfert et migration OK')
