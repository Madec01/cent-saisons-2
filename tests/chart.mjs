import {strict as assert} from 'node:assert'
import {outline} from '../src/campaign/chart.js'
import {survey} from '../src/campaign/chapter.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {route,anchor} from '../src/campaign/passage.js'
import {layout} from '../src/campaign/atlas-sea.js'
import {neighbors} from '../src/game/hex.js'

const coast=cells=>outline(cells.map(([q,r])=>({q,r}))).map(loop=>loop.length).sort((a,b)=>a-b)
assert.deepEqual(coast([[0,0],[1,0]]),[10])
assert.deepEqual(coast(neighbors(0,0)),[6,18])
assert.deepEqual(coast([[0,0],[3,1]]),[6,6])
for(const scene of ['takeoff','result']){
 const c=prepare({id:3,scene})
 const saved=c.export()
 for(let id=1;id<=3;id++){
  const run=c.data.memories[id]||c.data.runs[id]
  const tiles=survey(id,run)
  assert(tiles.length>run.moves.length)
  assert(outline(tiles).some(loop=>loop.length>=20))
 }
 assert.equal(c.export(),saved)
 c.data.port=2
 const loaded=sandbox(c.export())
 assert.equal(loaded.data.port,2)
 loaded.data.ink={1:1,2:0,3:-1}
 assert.deepEqual(sandbox(loaded.export()).data.ink,loaded.data.ink)
 loaded.data.ink={1:99,2:-2,3:'3',4:0}
 assert.equal(sandbox(loaded.export()).data.ink,undefined)
 loaded.resetCampaign()
 assert(!loaded.data.ink)
 assert(!loaded.data.port)
 c.data.port=9
 assert(!sandbox(c.export()).data.port)
}
for(const [w,h] of [[320,740],[393,852],[412,915],[768,1024],[740,740],[740,360],[1280,790],[1920,1080]]){
 const area=layout(w,h)
 assert(area.points.every(p=>p.size<Math.min(w,h)*.26))
 assert(route(area,0,1).getLength()>9)
 for(let from=0;from<=3;from++)for(let to=1;to<=3;to++){
  const path=route(area,from,to)
  assert(path.getPointAt(0).distanceTo(anchor(area,from))<.001)
  assert(path.getPointAt(1).distanceTo(anchor(area,to))<.001)
  for(const v of path.getSpacedPoints(90))for(const p of [...area.points,...area.reefs]){
   assert(Math.hypot(p.x-v.x,p.z-v.z)>1.1*p.r)
  }
 }
}
console.log('Relevés, anses, sauvegardes et 96 traversées vérifiés')
