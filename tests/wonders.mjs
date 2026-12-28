import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {prepare} from '../src/campaign/scenarios.js'
import {catalogue} from '../src/campaign/wonders.js'

const legacy=prepare({id:4,scene:'monument'}).export()
let saved=legacy
const store={getItem:()=>saved,setItem:(key,raw)=>{saved=raw}}
const c=new Campaign(store,true,true)
assert.ok(!c.blocked)
assert.deepEqual(c.data.wonders.stamps[1],{island:4,when:0})
assert.ok(c.recoveredWonders.includes(1))
c.save()
const reopened=new Campaign(store,true,true)
assert.deepEqual(reopened.recoveredWonders,[])
const seen=[]
reopened.onWonders=ids=>seen.push(...ids)
reopened.open(4)
const before=reopened.game.score
reopened.save()
assert.ok(!seen.includes(1))
delete reopened.data.wonders.stamps[1]
reopened.storage={setItem(){throw Error('quota')}}
reopened.save()
assert.equal(reopened.data.wonders.stamps[1],undefined)
assert.ok(!seen.includes(1))
reopened.storage=store
reopened.save()
reopened.save()
assert.equal(seen.filter(n=>n===1).length,1)
assert.ok(reopened.data.wonders.stamps[1].when)
assert.equal(reopened.game.score,before)
const other=new Campaign({getItem:()=>null,setItem(){}},true,true)
other.import(saved)
assert.deepEqual(other.data.wonders,reopened.data.wonders)
assert.ok(catalogue(7).every(w=>w.first<=7))
console.log('Cachets du voyage, reprise, stockage et importation OK')

import {observeSky,wonders} from '../src/campaign/wonders.js'
import {species} from '../src/campaign/nature-data.js'
assert.deepEqual(wonders.map(w=>w.id),Array.from({length:53},(_,i)=>i+1))
assert.equal(new Set(wonders.map(w=>w.title)).size,53)
assert.equal(catalogue(7).length,44)
const visits=[]
let export1
const one={getItem:()=>export1,setItem:(k,v)=>{export1=v}}
const island=new Campaign(one,true,true)
island.onWonders=ids=>visits.push(...ids)
island.open(1)
island.skip()
let rewound=0
while(!island.game.ended){
 const p=island.game.board.legalCells()[0],before=island.game.score
 island.place(p.q,p.r)
 if(island.mayUndo){
  const acquired=visits.length
  assert.ok(island.undoSeed())
  assert.equal(island.game.score,before)
  island.place(p.q,p.r)
  assert.equal(visits.length,acquired)
  rewound++
 }
}
if(island.pending)island.finish()
assert.ok(rewound>0&&visits.includes(2))
for(let season=0;season<4;season++){
 const event={name:['calf','meteor','migration','aurora'][season],opacity:1}
 observeSky(island,season,11,event,{},null,false)
 assert.ok(!visits.includes([6,32,35,7][season]))
 observeSky(island,season,11,event,{},null,true)
 observeSky(island,season,11,event,{},null,true)
}
for(const id of [6,7,8,32,35])assert.ok(visits.includes(id))
island.data.nature={seen:Object.fromEntries(species.filter(s=>s.group!=='merveilleuse'&&s.islands.includes(1)).map(s=>[s.id,[1]]))}
island.save()
for(const id of [4,36,37,39])assert.ok(visits.includes(id))
assert.equal(new Set(visits).size,visits.length)
const return1=new Campaign(one,true,true)
assert.deepEqual(return1.data.wonders,island.data.wonders)
const old=JSON.parse(export1)
old.wonders={edition:1,stamps:{1:{island:4},100:{island:1}}}
const migrated=new Campaign({getItem:()=>JSON.stringify(old)},true,true)
assert.equal(migrated.data.wonders.stamps[1],undefined)
assert.equal(migrated.data.wonders.stamps[100],undefined)
assert.ok(migrated.recoveredWonders.includes(2))
assert.ok(migrated.recoveredWonders.includes(36))
assert.ok(!migrated.recoveredWonders.includes(7))
console.log('53 merveilles, démo, annulation, observations, migration et saisons OK')

import {readFileSync} from 'node:fs'
const images=wonders.map(w=>readFileSync(new URL('../assets/wonders/'+String(w.id).padStart(2,'0')+'.webp',import.meta.url)))
assert.ok(images.every(b=>b.toString('ascii',8,12)==='WEBP'))
assert.equal(new Set(images.map(b=>b.toString('base64'))).size,53)
for(const id of [1,4,5,6,7,8,12,13,17,18]){
 const snapshot=prepare({id,scene:'monument'}).export()
 const rebuilt=new Campaign({getItem:()=>snapshot,setItem(){}},true,true)
 assert.equal(rebuilt.blocked,undefined,'migration île '+id)
 assert.deepEqual(rebuilt.data.best,JSON.parse(snapshot).best)
}
console.log('53 illustrations distinctes et reprise sur les quatre régions OK')

// Le guide crée le moulin de Brindelune, mais le cachet agricole
// demande désormais un troisième champ. Les anciens cachets sont acquis.
import {recordBoard} from '../src/campaign/wonders.js'
import {FreeBoard} from '../src/campaign/free-island.js'
const fresh=new Campaign({getItem(){},setItem(){}},true,true)
fresh.open(1)
while(fresh.target)fresh.place(...fresh.target)
assert.deepEqual(Object.keys(fresh.data.wonders?.stamps||{}),[])
const prior=JSON.parse(fresh.export())
prior.wonders={edition:4,stamps:{10:{island:1,when:100}}}
const veteran=new Campaign({getItem:()=>JSON.stringify(prior)},true,true)
assert.deepEqual(veteran.data.wonders.stamps[10],{island:1,when:100})
assert.deepEqual(veteran.recoveredWonders,[])
function awarded(cells){
 const board=new FreeBoard(40)
 for(const [q,r,family] of cells)board.place(q,r,{family})
 const ids=new Set()
 recordBoard({def:{id:1},board},[],id=>ids.add(id))
 return ids
}
const harvest=[[0,0,'hamlet'],[1,0,'field'],[0,1,'field']]
assert.ok(!awarded(harvest).has(10))
assert.ok(awarded([...harvest,[0,-1,'field']]).has(10))
const river=[[-1,0,'rock'],[0,0,'water'],[1,0,'water'],[2,0,'water'],[1,-1,'forest'],[0,-1,'sand'],[-1,1,'sand'],[0,1,'sand']]
assert.ok(!awarded(river).has(3)&&!awarded(river).has(20))
const long=awarded([...river,[3,0,'water'],[1,1,'forest']])
assert.ok(long.has(3)&&long.has(20))
console.log('Tutoriel sans succès automatique, ancien cachet préservé et nouveaux paysages OK')
