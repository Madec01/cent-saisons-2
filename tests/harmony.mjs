import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {harmony,thresholds,landscapeGoal,invitation} from '../src/campaign/harmony.js'
import {stage} from '../src/campaign/learning.js'
import {moves as route} from '../src/campaign/scenarios.js'
import {computeLinks} from '../src/game/paths.js'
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
c.data.learned=stage.harmony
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
 const state=c.export(),goal=landscapeGoal(g)
 assert.ok(goal.done&&goal.progress===goal.target)
 assert.equal(goal.title,invitation(id).title)
 assert.ok(invitation(id).approach.length>32)
 assert.equal(c.export(),state)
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

// Une sauvegarde de la V4.43 garde ses seuils jusqu’au bout, y compris
// si elle est rechargée une seconde fois. Recommencer applique le nouveau barème.
{
 const old=campaign()
 old.open(1)
 assert.ok(old.place(...old.target))
 const data=JSON.parse(old.export())
 delete data.regional
 delete data.runs[1].regional
 let raw=JSON.stringify(data)
 const resume=()=>new Campaign({getItem:()=>raw,setItem:(_,s)=>raw=s})
 for(let i=0;i<2;i++){
  const restored=resume()
  assert.ok(restored.open(1))
  assert.deepEqual(restored.game.thresholds,[64,92,120])
  assert.deepEqual(thresholds(1,false),restored.game.thresholds)
  assert.ok(restored.place(...restored.target))
 }
 const play=c=>{
  for(const p of route.slice(c.game.placements))assert.ok(c.place(...p))
  if(c.pending)assert.ok(c.finish())
  assert.equal(c.game.score,124)
 }
 const restored=resume()
 assert.ok(restored.open(1))
 play(restored)
 const replay=resume()
 assert.ok(replay.open(1,{memory:true}))
 assert.equal(replay.game.result.stars,3)
 assert.ok(replay.open(1,{restart:true}))
 assert.deepEqual(replay.game.thresholds,[70,105,135])
 play(replay)
 assert.equal(replay.game.result.stars,2)
 assert.equal(replay.data.stars[1],3)
}

// Mesure facultative sur les vraies files de la campagne, avec les sept
// premières poses guidées. Aucune action hors tour, aucune fusion.
function predict(g,{q,r},paths){
 const {board}=g
 return board.simulate(()=>{
  board.place(q,r,g.current)
  try {
   const animals=evaluate(board,g.season,g.rule).size
   const links=paths?computeLinks(board).links.length:0
   return 2.4*animals+.9*links
  } finally {board.tiles.delete(key(q,r))}
 })
}
function balance(mode,trial){
 let seed=9+(trial??0)*100
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const c=campaign(),scores=[],stars=[]
 for(let id=1;id<=plans.length;id++){
  assert.ok(c.open(id))
  const g=c.game
  while(!g.ended){
   const moves=g.board.legalCells(g.current).filter(p=>c.allowed(p.q,p.r))
   const pick=()=>moves.splice(Math.floor(random()*moves.length),1)[0]
   const compare=mode==='random'?[pick()]:mode==='three'?Array.from({length:Math.min(moves.length,3)},pick):moves
   for(const p of compare){
    p.value=mode==='random'?0:g.preview(p.q,p.r).total
    if(mode==='habitats'||mode==='paths')p.value+=predict(g,p,mode==='paths')
    // En échantillonnage, départager aléatoirement les placements ex æquo.
    if(trial!==undefined&&mode!=='random'&&mode!=='three')p.value+=random()*.01
   }
   compare.sort((a,b)=>b.value-a.value)
   const {q,r}=compare[0]
   assert.ok(c.place(q,r))
  }
  if(c.pending)assert.ok(c.finish())
  scores.push(g.score)
  stars.push(g.result.stars)
 }
 const sum=stars.reduce((a,b)=>a+b)
 if(trial===undefined)console.log(mode,sum+'/36',scores.join(' '),stars.join(' '))
 return sum
}
if(process.argv.includes('--balance')){
 const random=balance('random'),three=balance('three'),greedy=balance('greedy')
 const habitats=balance('habitats'),paths=balance('paths')
 assert.ok(random<three&&three<greedy&&greedy<habitats)
 assert.equal(paths,36)
}
if(process.argv.includes('--sample')){
 // Échantillon de 60 campagnes V4.44. Le dernier parcours garde un départage fixe.
 for(const [mode,count] of Object.entries({random:20,three:20,greedy:10,habitats:5,paths:4})){
  const values=Array.from({length:count},(_,i)=>balance(mode,i)).sort((a,b)=>a-b)
  const median=(values[Math.floor(count/2)]+values[Math.floor((count-1)/2)])/2
  console.log(mode,count,'campagnes, médiane',median,'/36',values)
 }
 assert.equal(balance('paths'),36)
}
