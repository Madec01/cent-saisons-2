import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
let raw
const storage={getItem:()=>raw,setItem:(k,v)=>{raw=v}}
const c=new Campaign(storage)
c.open(1);c.skip()
let count=0
while(!c.game.ended){
 const p=c.game.board.legalCells()[0],before=c.game.score,n=c.game.placements
 assert(c.place(p.q,p.r))
 if(c.mayUndo){
  count++
  assert(c.undoSeed())
  assert.equal(c.game.score,before)
  assert.equal(c.game.placements,n)
  assert.equal(new Campaign(storage).open(1),true)
  assert(!c.undoSeed())
  c.place(p.q,p.r)
 }
 if(!c.game.inSeason)assert(!c.mayUndo)
}
assert(!c.mayUndo&&count>=10)
console.log(count,'retours, score reconstruit, saisons et bilan protégés')
