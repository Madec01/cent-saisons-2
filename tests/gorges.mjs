import assert from 'node:assert/strict'
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {chapterIslands,unlockedUpTo} from '../src/data/campaign.js'
import {gorgeIslands} from '../src/data/gorge-islands.js'
import {gorgePaths} from '../src/campaign/gorge-paths.js'
import {gorgeSteps,gorgeQuote} from '../src/campaign/gorge-wishes.js'
import {lesson} from '../src/campaign/lessons.js'
import {bequest} from '../src/campaign/bequest.js'
import {landscapeGoal} from '../src/campaign/harmony.js'
import {key} from '../src/game/hex.js'

const ids=chapterIslands(4)
assert.deepEqual(ids,[13,14,15,16,17,18])
const storage={getItem(){},setItem(){}}
const c=new Campaign(storage)
for(let i=1;i<=12;i++){
 assert(c.open(i))
 c.skip()
 while(!c.game.ended){
  const {q,r}=c.game.board.legalCells()[0]
  assert(c.place(q,r))
 }
 if(c.pending)assert(c.finish())
}
const prior=structuredClone(c.data)
for(const id of ids){
 assert.equal(unlockedUpTo(c.data),id)
 const {seasonLength,endings,localBonus}=gorgeIslands[id]
 assert.equal(chapter[id-1].def.chapter,4)
 const variants=gorgePaths[id]
 assert.deepEqual(Object.keys(variants),endings)
 for(const [ending,moves] of Object.entries(variants)){
  assert(c.open(id,{restart:true}))
  assert.equal(c.knows('ripe'),id>=14||ending!==endings[0])
  assert(!c.knows('promises')&&!c.knows('build')&&!c.knows('harmony'))
  assert.equal(c.game.queue.remaining,4*seasonLength)
  assert.equal(c.tale.items.length,0)
  assert.equal(c.tale.count,1)
  assert(c.wishes.every(w=>w.possible))
  for(const w of c.wishes){
   if(w.id!=='story')assert.equal(gorgeSteps(id,w.id).length,w.total)
   for(let p=0;p<=w.total;p++)assert.ok(gorgeQuote(id,{...w,progress:p}))
  }
  for(const page of c.volume.pages.slice(0,3))assert.match(page.text.at(-1),/\*\*[^*]+\*\*/)
  let bonus=false,stones=0
  for(const [q,r] of moves){
   const turn=c.place(q,r)
   assert(turn)
   bonus||=turn.result.base.some(e=>e.label===localBonus.label)
   assert.equal(c.tale.count,Math.floor(c.game.placements/seasonLength)+1)
   if(c.tale.items.length===3&&!stones)stones=c.game.placements
  }
  if(c.pending)assert(c.finish())
  assert(stones&&stones<=15)
  assert(bonus)
  assert(c.wishes.every(w=>w.done))
  assert.equal(c.tale.ending.id,ending)
  if(id===13&&ending===endings[0])assert.equal(bequest(c)[0],'La maturation')
 }
 assert.equal(c.limit,Math.min(id+1,18))
}
const replay=new Campaign({...storage,getItem:()=>c.export()})
assert(!replay.blocked)
for(const id of ids){
 assert(replay.open(id,{memory:true}))
 assert.equal(replay.game.score,c.data.memories[id].score)
}
console.log('Gorges · 18 dénouements, 18 pierres, 18 vœux et 6 bonus locaux sur les vraies files de graines.')

// Les six paysages peuvent être composés sans aucun pouvoir ni réserve.
const plans={
 13:{water:[[0,-1],[-1,-1],[-2,-1],[-3,-1]],rock:[[-2,0],[-3,0]]},
 14:{forest:[[1,0],[2,0],[3,0],[4,0]],orchard:[[1,-1],[2,-1],[3,-1]]},
 15:{sand:[[1,-2],[2,-1]],sea:[[2,0],[2,-2]]},
 16:{hamlet:[[1,0],[-1,2],[-2,2]]},
 17:{field:[[1,0],[0,-1],[2,-1]],water:[[2,0],[1,-2]]},
 18:{rock:[[0,-1],[-1,0]],meadow:[[0,1]]}
}
const h=new Campaign(storage)
h.data=prior
for(const id of ids){
 assert(h.open(id))
 const g=h.game,plan=plans[id]
 const protectedCells=new Set(Object.values(plan).flat().map(x=>key(...x)))
 while(!g.ended){
  const pos=plan[g.current.family]?.find(([q,r])=>h.allowed(q,r))
  const {q,r}=pos?{q:pos[0],r:pos[1]}:g.board.legalCells().find(p=>!protectedCells.has(key(p.q,p.r)))
  assert(h.place(q,r))
 }
 if(h.pending)assert(h.finish())
 const goal=landscapeGoal(g)
 assert(goal.done,goal.title+' '+goal.progress+'/'+goal.target)
}
// La première graine de Sureauvent mûrit au passage en été.
assert(h.open(14,{restart:true}))
assert.equal(h.game.current.family,'forest')
assert.equal(lesson(h).focus,'pocket')
assert(h.act('keep'))
assert.match(lesson(h).text,/cosse/)
for(let i=0;i<h.game.seasonLength;i++){
 const {q,r}=h.game.board.legalCells()[0]
 assert(h.place(q,r))
}
assert.equal(h.game.queue.held.memoryBloom,'ancient')
assert.match(lesson(h).text,/mûri/)
assert(h.act('release'))
assert.equal(lesson(h).focus,'tray')
const {q,r}=h.game.board.legalCells()[0]
assert(h.place(q,r).result.base.some(b=>b.label==='réserve de saison'&&b.pts===4))
console.log('Gorges · six défis sans pouvoir et maturation à Sureauvent OK.')
