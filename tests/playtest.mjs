// Un parcours reproductible par intention. Pas d’aide du développeur ni de
// pouvoirs. Les indices ne sont consultés que si la page est disponible.
import assert from 'node:assert/strict'
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {tale} from '../src/campaign/brindelune.js'
import {key} from '../src/game/hex.js'

function run(mode){
 let seed=97
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const c=new Campaign({getItem(){},setItem(){}},true,true)
 const earned=new Set()
 c.onWonders=ids=>{
  for(const id of ids){
   assert(!earned.has(id),'Cachet annoncé deux fois')
   earned.add(id)
  }
 }
 let stars=0,items=0,placed=0,wishes=0
 for(let id=1;id<=chapter.length;id++){
  assert.ok(c.open(id))
  const g=c.game,{board}=g
  while(!g.ended){
   const moves=board.legalCells(g.current).filter(p=>c.allowed(p.q,p.r))
   const page=c.knows('book')?Math.min(c.tale.count,3):0
   function value({q,r}){
    const pts=g.preview(q,r).total
    if(mode!=='récit'||!page)return pts
    return pts+100*board.simulate(()=>{
     board.place(q,r,g.current)
     try{return tale(g,false,c.volume).sites.slice(0,page).filter(Boolean).length}
     finally{board.tiles.delete(key(q,r))}
    })
   }
   const next=mode==='hasard'?moves[Math.floor(random()*moves.length)]:
    moves.map(p=>({...p,score:value(p)})).sort((a,b)=>b.score-a.score)[0]
   assert.ok(c.place(next.q,next.r))
   placed++
  }
  if(c.pending)assert.ok(c.finish())
  assert.ok(c.data.memories[id])
  stars+=g.result.stars
  items+=c.tale.items.length
  wishes+=c.wishes.filter(w=>w.done).length
 }
 assert.equal(chapter.length,18)
 assert.equal(placed,840)
 const replay=new Campaign({getItem(){},setItem(){}},true,true)
 replay.import(c.export())
 assert.deepEqual(replay.data.memories,c.data.memories)
 assert.deepEqual(replay.data.wonders,c.data.wonders)
 assert(earned.has(50))
 assert.equal(earned.size,Object.keys(c.data.wonders.stamps).length)
 console.log(mode,{placed,stars,items,wishes,cachets:earned.size})
}
for(const mode of ['hasard','points','récit'])run(mode)
