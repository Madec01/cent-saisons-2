import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {chapterIslands,campaignIsland,islandThresholds} from '../src/data/campaign.js'
import {windPaths} from '../src/campaign/wind-paths.js'
import {windTales} from '../src/campaign/wind-tales.js'
import {locks} from '../src/campaign/locks.js'
import {complete,hasSecret} from '../src/campaign/brindelune.js'

assert.deepEqual(chapterIslands(3),[8,9,10,11,12])
assert.equal(chapterIslands(5)[0],13)
const previous=JSON.parse(prepare({id:7,scene:'result'}).export())
for(let i=8;i<=12;i++)delete previous.books[i]
let c=sandbox(JSON.stringify(previous),true)
assert.equal(c.limit,8)
for(const id of chapterIslands(3)){
 const vol=windTales[id],def=campaignIsland(id),thresholds=islandThresholds(def)
 assert.equal(new Set(thresholds).size,4)
 assert.deepEqual(vol.pages.map(p=>p.at),[0,1,2,3,4].map(n=>n*def.seasonLength))
 for(const page of vol.pages.slice(0,3))assert.match(page.text.at(-1),/\*\*[^*]+\*\*/)
 for(const [path,moves] of Object.entries(windPaths[id])){
  assert(c.open(id,{restart:true}))
  assert.equal(c.game.queue.remaining,moves.length)
  assert.equal(c.tale.count,1)
  assert.equal(c.tale.items.length,0)
  assert(c.wishes.every(w=>w.possible))
  let mission=false
  for(const [q,r] of moves){
   const turn=c.place(q,r)
   assert(turn)
   mission||=turn.result.base.some(b=>b.label===def.localBonus.label)
   assert.equal(c.tale.count,Math.floor(c.game.placements/def.seasonLength)+1)
   if(c.puzzleReady){
    assert(c.game.placements<=15)
    for(const k of locks[id].solution)assert(c.movePiece(id,k))
    assert(c.canBuildHouse)
   }
  }
  if(c.pending)c.finish()
  assert(mission)
  assert.equal(c.book.items.length,3)
  assert(c.wishes.every(w=>w.done))
  assert.equal(c.tale.ending.id,path)
  assert(hasSecret(c.book))
 }
 assert(complete(c.book))
 c=sandbox(c.export(),true)
 assert(c.open(id,{memory:true})&&complete(c.book))
 assert.equal(c.limit,Math.min(id+1,12))
}
console.log('Hautes-Voiles · 15 fins, fils, missions, vœux et sauvegardes validés.')
