import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {harmony,thresholds} from '../src/campaign/harmony.js'
import {evaluate} from '../src/game/fauna.js'
import {key} from '../src/game/hex.js'
import {FreeBoard} from '../src/campaign/free-island.js'

// Un hameau intermédiaire soude les ports et fait perdre l'équilibre.
{
 const board=new FreeBoard(12)
 const g={def:{id:4},board,cycle:{events:[{type:'irrigation'}]}}
 for(const q of [-1,0,2,3])board.place(q,0,{family:'hamlet'})
 assert.ok(harmony(g).done)
 assert.equal(harmony(g,{q:1,r:0,tile:{family:'hamlet'}}).done,false)
 assert.ok(harmony(g).done)
}
// Un même bois en contact avec deux pics ne compte qu'une fois.
{
 const board=new FreeBoard(12)
 const g={def:{id:6},board,cycle:{events:[]}}
 for(const q of [0,1,2,3])board.place(q,0,{family:'rock'})
 for(const q of [0,1])board.place(q,1,{family:'forest'})
 assert.equal(harmony(g).landscape,6)
 const pose={q:2,r:1,tile:{family:'forest'}}
 assert.equal(harmony(g,pose).done,false)
 assert.ok(harmony(g,{...pose,evolved:true}).done)
 assert.ok(harmony(g,{...pose,tile:{family:'forest',memoryBloom:'ancient'}}).done)
}

// Une solution par île, avec les vraies files de tuiles. « mer » réserve
// une côte ouverte. Les poses non mentionnées restent libres.
const plans=[
 {meadow:[[2,-1]]},
 {water:[[-1,1],[-1,2],[-1,3],[-1,4]],mer:[[-1,5]]},
 {forest:[[1,0],[2,0],[3,0],[4,0]],sand:[[2,-1]]},
 {hamlet:[[-1,1],[2,0],[3,0]],sand:[[1,0]],mer:[[0,1],[2,1],[1,1],[2,-1]]},
 {marsh:[[-1,-1]],sand:[[-2,0]],field:[[-2,1],[-1,-2]]},
 {rock:[[-2,0],[-3,0],[-4,0]],forest:[[-1,-1],[-2,-1]]},
 {sand:[[-1,1]],field:[[2,-1]],forest:[[-1,-1]],water:[[1,-1],[-1,2]],mer:[[0,1]]},
 {orchard:[[1,0],[1,-1],[-1,1],[0,1]]},
 {rock:[[-2,0],[-3,0],[-4,0],[-5,0]],hamlet:[[-2,1]]},
 {water:[[-2,0]],rock:[[-3,0]],field:[[-2,1],[-1,-1]]},
 {field:[[0,1],[2,1]],orchard:[[1,-1],[2,-1]],hamlet:[[1,0],[2,0]]},
 {forest:[[-1,1],[-2,1]],hamlet:[[-1,2]],water:[[0,1],[-2,2]],rock:[[-3,1]]}
]
const campaign=()=>new Campaign({getItem(){},setItem(){}})
const c=campaign()
for(const [i,plan] of plans.entries()){
 const id=i+1
 assert.ok(c.open(id))
 const g=c.game
 const [first,second,third]=thresholds(id)
 assert.ok(first>0&&first<second&&second<third)
 assert.deepEqual(g.thresholds,thresholds(id))
 const reserved=new Set(Object.values(plan).flat().map(x=>key(...x)))
 while(!g.ended){
  const tile=g.current
  const p=plan[tile.family]?.find(([q,r])=>c.allowed(q,r))
  const {q,r}=p?{q:p[0],r:p[1]}:g.board.legalCells(tile).find(t=>c.allowed(t.q,t.r)&&!reserved.has(key(t.q,t.r)))
  const version=g.board.version,size=g.board.mask.size
  const preview=harmony(g,{q,r,tile})
  assert.equal(g.board.version,version)
  assert.equal(g.board.mask.size,size)
  assert.ok(c.place(q,r))
  assert.equal(harmony(g).landscape,preview.landscape)
 }
 if(c.pending)c.finish()
 const result=harmony(g)
 assert.ok(result.done,result.title)
 assert.equal(g.cycle.events.filter(e=>e.type==='festival').length,1)
 assert.equal(c.data.harmonies[id],true)
 // Ni la fête elle-même ni la neige naturelle ne valident le défi.
 const cycle={events:[{type:'snow'},{type:'festival'}]}
 const view={def:g.def,board:g.board,cycle}
 assert.equal(harmony(view).done,false)
 cycle.events[0].reserve=true
 assert.equal(harmony(view).done,true)
}
console.log('12 harmonies sur les files de campagne, sans pouvoirs ni réserve.')

// Mesure facultative, sans réserve ni pouvoirs. « habitats » évalue la faune
// du plateau pour anticiper sa rente de saison. « ateliers » ajoute les
// bâtiments accessibles en fin de partie sur les mêmes placements.
function predict(g,p){
 const {board}=g
 return board.simulate(()=>{
  const {q,r}=p
  board.place(q,r,g.current)
  try {
   return evaluate(board,g.season,g.rule).size
  } finally {board.tiles.delete(key(q,r))}
 })
}
function balance(mode){
 let seed=9
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const c=campaign(),scores=[],stars=[]
 for(let id=1;id<=plans.length;id++){
  assert.ok(c.open(id))
  const g=c.game
  while(!g.ended){
   const moves=g.board.legalCells(g.current).filter(p=>c.allowed(p.q,p.r))
   const pick=()=>moves[Math.floor(random()*moves.length)]
   const compare=mode==='random'?[pick()]:mode==='three'?[pick(),pick(),pick()]:moves
   for(const p of compare)p.value=g.preview(p.q,p.r).total
   compare.sort((a,b)=>b.value-a.value)
   if(mode==='habitats'||mode==='ateliers'){
    for(const p of compare)p.value+=2.4*predict(g,p)
    compare.sort((a,b)=>b.value-a.value)
   }
   const {q,r}=compare[0]
   c.place(q,r)
  }
  if(mode==='ateliers'&&c.pending)for(const {id:recipe} of c.discoveries){
   const site=c.discoveries.find(d=>d.id===recipe).sites.find(s=>!s.missing.length)
   if(site)assert.ok(c.fuse(recipe,site.q,site.r))
  }
  if(c.pending)c.finish()
  scores.push(g.score)
  stars.push(g.result.stars)
 }
 const sum=stars.reduce((a,b)=>a+b)
 console.log(mode,sum+'/36',scores.join(' '),stars.join(' '))
 return sum
}
if(process.argv.includes('--balance')){
 const random=balance('random'),three=balance('three'),greedy=balance('greedy')
 const habitats=balance('habitats'),ateliers=balance('ateliers')
 assert.ok(random<three&&three<greedy&&greedy<habitats)
 assert.equal(ateliers,36)
}
