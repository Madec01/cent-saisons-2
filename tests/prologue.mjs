import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {rememberedIsland} from '../src/campaign/title-island.js'
import {memoryFrame,firstVoyage,duration} from '../src/campaign/remembrance.js'

let raw
const storage={getItem:()=>raw,setItem:(_,s)=>{raw=s}}
const c=new Campaign(storage)
assert(firstVoyage(c.data))
c.data.prologue=true;c.save()
assert(!firstVoyage(new Campaign(storage).data))
c.resetCampaign()
assert(firstVoyage(new Campaign(storage).data))
c.open(1)
assert(!firstVoyage(new Campaign(storage).data))
const saved=c.export(),{demo}=rememberedIsland()
assert.notEqual(demo.storage,c.storage)
assert.equal(demo.game.board.tiles.size,17)
assert.equal(saved,c.export())
assert.equal(duration,63)
for(const aspect of [.45,1,2.1])for(const reduced of [true,false]){
 let last=memoryFrame(0,aspect,reduced)
 const seasons=[last.season]
 for(let frame=1;frame<=2160;frame++){
  const shot=memoryFrame(frame/60,aspect,reduced)
  assert(Object.values(shot).every(Number.isFinite))
  if(shot.season!==last.season)seasons.push(shot.season)
  assert(shot.growth<=last.growth&&shot.life<=last.life)
  for(const key of ['cx','cz','pitch','yaw','span']){
   assert(Math.abs(shot[key]-last[key])<(reduced?.0001:.13))
  }
  last=shot
 }
 assert.deepEqual(seasons,[0,1,2,3,1])
 assert(last.growth<.01&&last.life===0)
}
console.log('Prologue, ancienne sauvegarde, réinitialisation et continuité des plans OK')
