import assert from 'node:assert/strict'
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {bequest} from '../src/campaign/bequest.js'
import {titleIsland} from '../src/campaign/title-island.js'
import {Board} from '../src/game/board.js'
import {neighbors} from '../src/game/hex.js'
import {seedSite,unlockedSeeds,changeSite,visiting,landscapes,savedSites} from '../src/campaign/travellers.js'

for(const seed of ['gorges','builders'])for(let i=0;i<3;i++){
 const tile={q:1,r:0,seed}
 const b=new Board([])
 b.place(1,0,{family:seed==='gorges'?'water':i===1?'hill':'field'})
 if(i!==2)for(const [q,r] of neighbors(1,0))b.place(q,r,{family:i===1?'rock':'forest'})
 if(seed==='builders'){
  assert(!seedSite(b,tile))
  b.tiles.delete('0,0')
  b.place(0,0,{family:'hamlet'})
 }
 assert.equal(seedSite(b,tile).variant,i)
 assert.equal(seedSite(b,tile,[{q:2,r:0}]),undefined)
 assert(seedSite(b,tile,[{q:3,r:0}]))
 assert(!seedSite(b,{...tile,seed:seed==='builders'?'gorges':'builders'}))
}

for(const [family,variant] of [['meadow',0],['rock',1],['hill',1],['water',2],['marsh',2]]){
 const b=new Board([]),tile={q:1,r:0,seed:'giants'}
 b.place(1,0,{family:'forest'})
 b.place(2,0,{family})
 if(variant===2)b.place(1,1,{family:'rock'})
 assert.equal(seedSite(b,tile).variant,variant)
 assert(!seedSite(b,tile,[{q:2,r:0}]))
 assert(!seedSite(b,{...tile,q:2}))
}

let fail=false
const store={getItem(){},setItem(){if(fail)throw Error('plein')}}
const c=new Campaign(store)
const restore=raw=>new Campaign({...store,getItem:()=>raw})
function restoreIsland(id){
 assert(c.open(id))
 if(c.run.guide)c.skip()
 while(!c.game.ended){
  const cell=c.game.board.legalCells()[0]
  assert(c.place(cell.q,cell.r))
 }
 if(c.pending)assert(c.finish())
}
for(let id=1;id<=chapter.length;id++){
 restoreIsland(id)
 const seeds=id>=18?['gorges','giants','builders']:id>=17?['gorges','giants']:id>=16?['gorges']:[]
 assert.deepEqual(unlockedSeeds(c.data),seeds)
 assert.equal(visiting(c),!!seeds.length)
 if(id===17)assert.equal(bequest(c)[0],'Graine des Géants')
 if([7,12,16,17,18].includes(id)){
  const imported=new Campaign(store)
  imported.import(c.export())
  assert.equal(imported.data.plays[id],1)
  assert.deepEqual(unlockedSeeds(imported.data),seeds)
  assert.equal(imported.data.travellers,undefined)
 }
 if(id===16)assert(!changeSite(c,{seed:'builders',q:1,r:0}))
}
assert(chapter.length>=18)
assert(c.open(1,{memory:true}))
// Sauvegarde antérieure à la transmission : Sorgeline déjà restaurée.
{
 const legacy=JSON.parse(c.export())
 delete legacy.memories[17].bequest
 const old=restore(JSON.stringify(legacy))
 assert(old.open(1,{memory:true}))
 const giant=[...old.game.board.tiles.values()].map(({q,r})=>seedSite(old.game.board,{q,r,seed:'giants'})).find(Boolean)
 assert(giant&&changeSite(old,giant))
 assert(!changeSite(old,giant))
 const saved=restore(old.export())
 assert(saved.open(1,{memory:true}))
 assert.deepEqual(landscapes(saved),[giant])
 assert.deepEqual(saved.run,c.run)
 assert(changeSite(saved,giant,true))
 assert.deepEqual(landscapes(saved),[])
 assert.deepEqual(saved.data.travellers.found,['giants:'+giant.variant])
}
const snapshot=c.export()
const original=structuredClone(c.run)
const board=c.game.board
const sites=[]
for(const seed of ['gorges','builders']){
 const site=[...board.tiles.values()].map(({q,r})=>seedSite(board,{q,r,seed},sites)).find(Boolean)
 assert(site)
 assert(changeSite(c,site))
 assert(!changeSite(c,site))
 sites.push(site)
}
assert.deepEqual(landscapes(c),sites)
const welcome=titleIsland({...c.data,lastRestored:1},()=>0)
assert.deepEqual(welcome.scenery.visible(),sites)
assert.deepEqual(welcome.scenery.points,[])
assert.equal(restore(c.export()).data.lastRestored,18)
assert.deepEqual(c.data.memories[1],original)
assert.equal(c.data.travellers.found.length,2)
assert.deepEqual({...c.data,travellers:undefined},{...JSON.parse(snapshot),travellers:undefined})
const decorated=c.export()
fail=true
assert(!changeSite(c,sites[0],true))
assert.equal(c.export(),decorated)
fail=false
assert(changeSite(c,sites[0],true))
assert.equal(c.data.travellers.found.length,2)
assert.equal(savedSites(c).length,1)
assert(changeSite(c,sites[0]))
assert.equal(c.data.travellers.found.length,2)
assert(c.open(1,{branch:{season:0,family:null}}))
assert(!visiting(c))
restoreIsland(1)
assert(!visiting(c)&&!landscapes(c).length)
assert(!c.data.heritage)
restoreIsland(1)
assert.deepEqual(c.data.heritage[1],original)
assert(!savedSites(c).length)
const after=restore(c.export())
assert(!after.blocked)
assert(after.open(1,{archive:true})&&!visiting(after))
assert.deepEqual(landscapes(after),[sites[1],sites[0]])
assert.deepEqual(after.run,original)
assert(!changeSite(after,sites[0],true))
assert(after.open(1,{memory:true}))
assert.equal(landscapes(after).length,0)
const saved=after.export()
for(const corrupt of [
 obj=>{obj.travellers.sites[1][0].edition='ancien paysage'},
 obj=>{obj.travellers.sites[1][0].q=1e7},
 obj=>{obj.travellers.sites[1][0].seed='ocean'},
 obj=>{obj.travellers.found=[]},
 obj=>{obj.travellers.sites[1].push(obj.travellers.sites[1][0])}
]){
 const obj=JSON.parse(decorated)
 corrupt(obj)
 assert.throws(()=>after.import(JSON.stringify(obj)))
 assert.equal(after.export(),saved)
}
console.log('Trois graines, neuf formes, distances, attribution, retrait, sauvegarde et archive validés.')

// Export réel de l'édition sept îles (dossier publié), puis reprise sans
// débloquer de graine avant d’avoir terminé les îles correspondantes.
const {Campaign:Demo}=await import('../demo/src/campaign/chapter.js')
const demo=new Demo(store)
for(let id=1;id<=7;id++){
 assert(demo.open(id))
 if(demo.run.guide)demo.skip()
 while(!demo.game.ended){
  const cell=demo.game.board.legalCells()[0]
  assert(demo.place(cell.q,cell.r))
 }
 if(demo.pending)demo.finish()
}
const migrated=new Campaign(store)
migrated.import(demo.export())
assert.deepEqual(unlockedSeeds(migrated.data),[])
assert.equal(migrated.limit,8)
assert(migrated.open(1,{memory:true})&&!visiting(migrated))
assert(!changeSite(migrated,sites[0]))
assert.throws(()=>demo.import(decorated))
console.log('Transfert de la démo confirmé, sans déblocage prématuré.')

// Une halte nocturne déplace la maison, sans changer l’identité du souvenir.
const {prepare}=await import('../src/campaign/scenarios.js')
const mobile=prepare({id:1,scene:'nightWalk'})
while(!mobile.game.ended){
 const p=mobile.game.board.legalCells().find(({q,r})=>mobile.allowed(q,r))
 assert(mobile.place(p.q,p.r))
}
if(mobile.pending)mobile.finish()
const trip=restore(c.export())
trip.data.memories[1]=mobile.run
trip.data.book=mobile.book
trip.data.best[1]=Math.max(trip.data.best[1],mobile.run.score)
assert(trip.open(1,{memory:true}))
const site=[...trip.game.board.tiles.values()].map(({q,r})=>seedSite(trip.game.board,{q,r,seed:'gorges'})).find(Boolean)
assert(site&&changeSite(trip,site))
const {q,r}=trip.run.house
trip.settleHouse({q,r,day:3},7)
const returned=restore(trip.export())
assert(!returned.blocked&&returned.open(1,{memory:true}))
assert.deepEqual(landscapes(returned),[site])
console.log('Maison vagabonde et Graine voyageuse après un changement de halte OK')
