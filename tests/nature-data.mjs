import assert from 'node:assert/strict'
import {species,assess,inSeasonAndTime} from '../src/campaign/nature-data.js'
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {rendezvous} from '../src/campaign/nature-time.js'
import {memoryNote} from '../src/campaign/nature-memories.js'
import {preferThread} from '../src/campaign/tutorial.js'
import {FreeBoard} from '../src/campaign/free-island.js'
import {neighbors,hexDist} from '../src/game/hex.js'
import {seedSite} from '../src/campaign/travellers.js'

const get=id=>species.find(s=>s.id===id)
assert.equal(species.length,50)
for(const field of ['id','name','witness','behavior'])assert.equal(new Set(species.map(s=>s[field])).size,species.length)
for(const [group,count] of Object.entries({commune:20,régionale:8,emblématique:18,merveilleuse:4}))
 assert.equal(species.filter(s=>s.group===group).length,count)
for(const sp of species){
 assert.equal(!!memoryNote(sp.id),sp.group==='emblématique')
 assert.notEqual(memoryNote(sp.id),sp.witness)
 assert.match(sp.color,/^#[a-f0-9]{6}$/i)
 assert.ok(sp.islands.length&&sp.islands.every(id=>id>=1&&id<=chapter.length))
 assert.ok(sp.pattern.length<=3)
 assert.equal(sp.hints.length,3)
 assert.ok(sp.hints.every(h=>h.length>=25))
 assert.match(sp.witness,/^« .+ » — .+/)
 assert.ok(sp.behavior.split('. ').length>=2)
 // Chaque fenêtre est semi-ouverte, y compris au passage de minuit.
 for(let season=0;season<4;season++){
  for(const hour of [sp.start-1/60,sp.start,sp.end-1/60,sp.end,0,24]){
   const elapsed=(hour-sp.start+24)%24
   const awake=elapsed<(sp.end-sp.start+24)%24
   assert.equal(inSeasonAndTime(sp,season,hour),awake&&sp.times.includes(season),sp.id)
   assert.equal(assess(sp,{id:sp.islands[0],season,hour}).checks.at(-1).ok,awake,sp.id)
  }
 }
 const empty=assess(sp,{id:sp.islands[0]})
 assert.equal(empty.stage,0)
 assert.equal(empty.tile,null)
 assert.equal(empty.ready,false)
 assert.ok(empty.checks.length>=2&&empty.checks.length<=3)
}

const board=new FreeBoard(30)
const ctx={board,id:1,hour:18,season:2}
const check=(id,change)=>assess(get(id),{...ctx,...change})
board.place(0,0,{family:'forest'})
assert.equal(check('silverfox').stage,1)
board.place(0,1,{family:'rock'})
board.place(0,2,{family:'forest'})
assert.equal(check('silverfox').ready,false)
board.place(-1,1,{family:'forest'})
assert.equal(check('silverfox').ready,true)
assert.equal(rendezvous(get('silverfox'),check('silverfox'),ctx).wait,undefined)
assert.equal(rendezvous(get('silverfox'),check('silverfox',{season:0}),{...ctx,season:0}).wait,undefined)
assert.equal(check('silverfox',{id:2}).ready,false)
assert.equal(check('silverfox',{season:3,hour:19}).ready,true)
assert.equal(check('silverfox',{season:1}).stage,2)
assert.equal(check('silverfox',{season:1}).ready,false)
assert.equal(check('silverfox',{hour:21}).ready,false)
board.place(3,0,{family:'field'})
board.place(3,1,{family:'water'})
assert.equal(check('goldcrane',{id:8,hour:10}).ready,true)
assert.equal(check('goldcrane',{id:8,hour:10,season:0}).ready,false)
board.place(4,1,{family:'forest'})
assert.equal(check('kingfisher',{season:0,hour:9}).ready,true)
for(const h of [21,23,0,1,4.99])assert(check('bat',{hour:h,season:0}).ready)
for(const h of [5,14,20.999])assert(!check('bat',{hour:h,season:0}).ready)
assert(!check('glasswing').ready)
assert(check('glasswing',{ended:true}).ready)
assert(!check('starowl',{hour:22}).ready)
board.anchor({q:1,r:-1})
assert(check('starowl',{hour:22}).ready)

// Les familles sortent de la vraie file de campagne dans leur ordre d’origine.
// Les agencements varient, mais seuls les rivages légaux peuvent accueillir
// une nouvelle graine. Les graines voyageuses passent par le validateur du jeu.
const c=new Campaign({getItem(){},setItem(){}})
let state=913
const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
let total=0
for(const {def:{id},name} of chapter){
 assert(c.open(id))
 c.skip()
 const g=c.game,init=Array.from(g.board.tiles.values()),tiles=[]
 while(!g.ended){
  tiles.push(g.current)
  const {q,r}=g.board.legalCells()[0]
  assert(c.place(q,r))
 }
 if(c.pending)assert(c.finish())
 const local=species.filter(s=>s.islands.includes(id))
 assert.equal(local.filter(sp=>sp.group==='emblématique').length,1)
 const missing=new Set(local)
 for(let trial=0;trial<80&&missing.size;trial++){
  state=913+id+trial*7
  const b=new FreeBoard(g.board.total)
  for(const t of init)b.place(t.q,t.r,t)
  const focus=['water','forest','meadow','field',null][trial%5]
  for(const tile of tiles){
   const cells=b.legalCells()
   let best=Infinity,plot
   for(const a of cells){
    const {q,r}=a
    const radius=hexDist(q,r,0,0)
    const adj=neighbors(q,r).map(p=>b.get(...p)?.family)
    const near=adj.filter(f=>f===focus).length
    // Les grands massifs et lacs intérieurs exigent un peu de prévoyance.
    // Réserver les cases à l'est du village, puis refermer leur rive.
    const lagoon=(q,r)=>q>=1&&q<=2&&r>=(id===18?1:0)&&r<=(id===18?2:1)
    const reserved=lagoon(q,r)
    const bank=neighbors(q,r).some(p=>lagoon(...p))
    const align=focus==='water'?(reserved?(tile.family===focus?-120:120):
     bank?(tile.family===focus?35:-35):0):0
    const score=radius+random()*(trial%4+1)+align-(focus&&tile.family===focus?near*6:0)
     -(focus==='forest'&&tile.family==='rock'?near*4:0)
     -(focus==='field'&&tile.family==='field'&&adj.includes('hamlet')?24:0)
    if(score<best){plot=a;best=score}
   }
   assert(b.canPlace(plot.q,plot.r))
   b.place(plot.q,plot.r,tile)
  }
  const bank=Array.from(b.tiles.values())
  const version=b.version
  for(const sp of missing){
   if(sp.landmark==='garden')continue
   const sites=[]
   if(sp.seed){
    const site=bank.map(t=>seedSite(b,{...t,seed:sp.seed})).find(Boolean)
    if(!site)continue
    sites.push(site)
   }
   const opts={id,board:b,ended:true,sites,hour:sp.start+.25,season:sp.times[0]}
   const result=assess(sp,opts)
   if(!result.ready)continue
   // Heure de fin exclue, même lorsqu’une fenêtre enjambe minuit.
   const late={...opts,season:(sp.times[0]+1)%4,hour:sp.end}
   const {wait}=rendezvous(sp,assess(sp,late),late)
   assert(wait?.label&&wait.message&&!wait.message.includes('undefined'))
   assert(assess(sp,{...late,...wait}).ready,sp.id)
   assert.equal(result.stage,2)
   assert(result.tile&&b.get(result.tile.q,result.tile.r))
   assert(result.checks.every(c=>c.ok))
   assert(!assess(sp,{...opts,hour:sp.end}).ready)
   if(sp.seed)assert(!assess(sp,{...opts,sites:[]}).ready)
   missing.delete(sp)
  }
  assert.equal(version,b.version)
  const {q,r}=b.legalCells()[0]
  b.anchor({q,r})
  const owl=get('starowl')
  assert(assess(owl,{id,board:b,ended:true,hour:21,season:0}).ready)
  missing.delete(owl)
 }
 if(missing.size)console.log(name,Array.from(missing,s=>s.id))
 total+=local.length-missing.size
}
assert.equal(total,species.reduce((n,s)=>n+s.islands.length,0))
console.log('Naturaliste · 50 espèces et '+total+' rencontres possibles sur les 18 îles avec les files du jeu.')

// Reprise d’une ancienne partie sans cycle puis épinglage dans le souvenir.
const initial=new Campaign({getItem(){},setItem(){}})
initial.open(1)
initial.place(1,0)
const old=JSON.parse(initial.export())
delete old.runs[1].cycle
old.runs[1].score=0
const prior=new Campaign({getItem:()=>JSON.stringify(old),setItem(){}})
assert(prior.open(1))
function tryPin(c){
 c.data.nature={seen:{},clues:{},witnesses:{},pin:{id:'rabbit',island:1}}
 const before=c.export()
 assert(!c.run.cycle)
 preferThread(c)
 assert.equal(c.export(),before)
}
tryPin(prior)
while(!prior.game.ended){
 const p=prior.game.board.legalCells().find(t=>prior.allowed(t.q,t.r))
 assert(prior.place(p.q,p.r))
}
if(prior.pending)prior.finish()
const restored=new Campaign({getItem(){},setItem(){}})
restored.import(prior.export())
assert(restored.open(1,{memory:true}))
tryPin(restored)
