import assert from 'node:assert/strict'
import {Campaign,survey} from '../src/campaign/chapter.js'
import {prepare,moves} from '../src/campaign/scenarios.js'
import {remaining} from '../src/campaign/residents.js'
import {act,destination,evolution,movable,promiseAt,tideBridge,ripening} from '../src/campaign/cycle.js'

const start=()=>prepare({id:1,scene:'play'})
function reload(c){
 const raw=c.export(),copy=new Campaign({getItem:()=>raw,setItem(){}})
 assert.ok(!copy.blocked)
 assert.ok(copy.open(c.id,{memory:c.memory}))
 assert.equal(copy.data.sawSeason,c.data.sawSeason)
 assert.equal(copy.data.usedPocket,c.data.usedPocket)
 assert.deepEqual(copy.game.cycle,c.game.cycle)
 assert.deepEqual(copy.game.board.tiles,c.game.board.tiles)
 assert.deepEqual(copy.game.queue.list,c.game.queue.list)
 assert.deepEqual(copy.game.queue.held,c.game.queue.held)
 assert.deepEqual(copy.wishes,c.wishes)
 assert.equal(copy.game.score,c.game.score)
 return copy
}
function place(c,t=c.game.board.legalCells()[0]){
 const g=c.game,n=g.queue.remaining,score=g.score,before=g.preview(t.q,t.r)
 const result=c.place(t.q,t.r)
 assert.equal(g.queue.remaining,n-1)
 assert.equal(g.score,score+before.total+result.extra)
 assert.equal(result.seasonEvents.reduce((s,e)=>s+(e.pts||0),0),result.extra)
}
const first=new Campaign({getItem(){},setItem(){}})
first.open(1)
assert.ok(!first.act('keep'))
assert.equal(first.game.preview(1,0).total,2)
first.place(1,0)
const old=JSON.parse(first.export())
delete old.runs[1].cycle
old.runs[1].score=0
const prior=new Campaign({getItem:()=>JSON.stringify(old),setItem(){}})
assert.ok(prior.open(1))
assert.ok(!prior.game.cycle)
assert.equal(prior.game.score,0)
assert.ok(!prior.act('keep'))

let c=start()
const original=remaining(c.game).sort()
assert.ok(c.act('forest',-1,0))
assert.ok(!c.act('meadow',0,1))
assert.equal(survey(1,c.run).length,2)
place(c,{q:1,r:0})
assert.ok(c.act('keep'))
assert.ok(!c.act('release'))
assert.ok(c.data.usedPocket&&c.data.sawSeason)
assert.equal(c.game.queue.held.family,'forest')
for(let i=1;i<6;i++)place(c)
assert.equal(c.game.queue.held.memoryBloom,'ancient')
c=reload(c)
assert.ok(c.act('release'))
assert.ok(!c.act('keep'))
assert.ok(c.game.preview(2,0).base.some(e=>e.pts===4))
assert.ok(!c.act('tide',1,0))
const far=[3,0]
assert.ok(tideBridge(c.game.board,...far))
assert.ok(c.act('tide',...far))
place(c,{q:3,r:0})
assert.ok(c.game.cycle.events.find(e=>e.type==='ancient'&&e.reserve))
c=reload(c)
while(c.game.placements<12)place(c)
const second=c.game.queue.list[1].id
assert.ok(!c.act('pick',3))
assert.ok(c.act('pick',1))
assert.equal(c.game.current.id,second)
assert.ok(!c.act('pick',1))
while(c.game.placements<18)place(c)
const t=[...c.game.board.tiles.values()].find(t=>movable(c.game,t))
const target=c.game.board.legalCells().find(p=>destination(c.game,'move',p.q,p.r,t))
assert.ok(!c.act('move',target.q,target.r,0,0))
assert.ok(c.act('move',target.q,target.r,t.q,t.r))
assert.ok(c.act('keep'))
c=reload(c)
while(!c.game.ended)place(c)
if(c.pending)c.finish()
assert.equal(c.game.placements,27)
assert.deepEqual(c.turns.map(t=>t.tile.family).sort(),original)
assert.ok(!c.game.queue.held)
reload(c)
const invalid=JSON.parse(c.export())
invalid.memories[1].cycle[0][1]='pick'
assert.throws(()=>c.import(JSON.stringify(invalid)))

c=start()
for(let i=0;i<6;i++)assert.ok(c.place(...moves[i]))
assert.equal(c.game.cycle.gift,'nature')
assert.ok(c.act('nature',2,-1))
assert.ok(!c.act('nature',0,-1))
assert.ok(!c.game.cycle.used)
reload(c)
for(const [gift,recipe] of [['village',['field','hamlet','hamlet']],['source',['water','water','rock']]]){
 const z={recent:recipe.slice(0,2).map((family,q)=>({family,q,r:0})),recipes:[{gift,recipe}]}
 assert.equal(promiseAt(z,{q:4,r:0,family:recipe[2]}),undefined)
 assert.equal(promiseAt(z,{q:2,r:0,family:recipe[2]}),gift)
}
for(const [s,[family,type]] of Object.entries(ripening)){
 const c=start(),g=c.game
 g.season=s;g.inSeason=g.seasonLength-1
 g.queue.list[0].family=family
 assert.ok(c.act('keep'))
 place(c)
 assert.equal(g.queue.held.memoryBloom,type)
}
const g=start().game
const set=(q,r,family)=>g.board.place(q,r,{family})
const meadow=set(1,0,'meadow')
set(2,0,'forest');set(1,-1,'water')
assert.equal(evolution(g,meadow,'summer'),'flowers')
g.cycle.events.push({q:1,r:0,type:'flowers'})
assert.equal(evolution(g,meadow,'autumn'),'hives')
set(-1,0,'field');set(-1,1,'field');set(0,1,'orchard')
assert.equal(evolution(g,g.board.get(0,0),'autumn'),'market')
const rock=set(2,-1,'rock')
g.cycle.events.push({q:2,r:-1,type:'snow'})
assert.equal(evolution(g,rock,'spring'),'torrent')
assert.ok(!act(g,null,'source',2,-2))
console.log('Pouvoirs, file, réserve, dons, évolutions, sauvegardes et migration OK')
