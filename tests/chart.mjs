import {strict as assert} from 'node:assert'
import {visibleShores} from '../src/campaign/archipelago.js'
import {outline,coastline,wildCoast,shoreDistance} from '../src/campaign/shoreline.js'
import {finishedCharts,regionProgress} from '../src/campaign/chart.js'
import {survey,chapter,Campaign} from '../src/campaign/chapter.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {route,anchor} from '../src/campaign/passage.js'
import {layout} from '../src/campaign/atlas-sea.js'
import {neighbors} from '../src/game/hex.js'

const coast=cells=>outline(cells.map(([q,r])=>({q,r}))).map(loop=>loop.length).sort((a,b)=>a-b)
assert.deepEqual(coast([[0,0],[1,0]]),[10])
assert.deepEqual(coast(neighbors(0,0)),[6,18])
assert.deepEqual(coast([[0,0],[3,1]]),[6,6])
const fresh=new Campaign({getItem(){},setItem(){}})
assert.deepEqual(visibleShores(fresh.data),['unseen','fog','fog'])
assert.deepEqual(visibleShores(fresh.data,1),['landfall','fog','fog'])
const progress=c=>regionProgress(c.data,chapter,c.limit)
assert.deepEqual(progress(fresh),{found:0,restored:0,total:3,newRoute:true})
const natural=wildCoast(173,1)
assert.deepEqual(natural,wildCoast(173,1))
assert.notDeepEqual(natural,wildCoast(741,1))
assert.notDeepEqual(natural,wildCoast(173,2))
assert(natural.paths[0].length>100)
const lagoon=shoreDistance(coastline(neighbors(0,0).map(([q,r])=>({q,r})),5).paths)
assert(lagoon(0,0)<0&&lagoon(1.6,0)>0&&lagoon(3,0)<0)
fresh.open(1)
assert.deepEqual(visibleShores(fresh.data),['wild','fog','fog'])
assert.deepEqual(progress(fresh),{found:1,restored:0,total:3,newRoute:false})
const replay=prepare({id:1,scene:'result'})
assert.deepEqual(progress(replay),{found:1,restored:1,total:3,newRoute:true})
assert.deepEqual(visibleShores(replay.data,0,replay.limit),['complete','unseen','fog'])
replay.open(1,{restart:true})
assert.deepEqual(progress(replay),{found:1,restored:1,total:3,newRoute:true})
replay.open(2)
assert.deepEqual(progress(replay),{found:2,restored:1,total:3,newRoute:false})
fresh.place(1,0)
assert.deepEqual(visibleShores(fresh.data),['partial','fog','fog'])
assert.deepEqual(finishedCharts(fresh.data,chapter),[])
assert.equal(coastline(survey(1,fresh.run),5).symbols.length,2)
for(const scene of ['takeoff','result']){
 const c=prepare({id:3,scene})
 const saved=c.export()
 const maps=finishedCharts(c.data,chapter)
 assert.equal(maps.length,scene==='result'?3:2)
 assert.deepEqual(progress(c),{found:3,restored:maps.length,total:3,newRoute:false})
 assert(maps.every(m=>!('name' in m)))
 assert.deepEqual(visibleShores(c.data),['complete','complete',scene==='result'?'complete':'partial'])
 for(let id=1;id<=3;id++){
  const run=c.data.memories[id]||c.data.runs[id]
  const tiles=survey(id,run)
  const drawing=coastline(tiles,242),model=coastline(tiles,5)
  for(const [j,path] of drawing.paths.entries())for(const [i,[x,y]] of path.entries()){
   const [u,v]=model.paths[j][i]
   assert(Math.hypot(u-x*5/242,v-y*5/242)<1e-10)
  }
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
