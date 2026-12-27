import {strict as assert} from 'node:assert'
import {visibleShores} from '../src/campaign/archipelago.js'
import {outline,coastline,wildCoast,shoreDistance} from '../src/campaign/shoreline.js'
import {finishedCharts,regionProgress} from '../src/campaign/chart.js'
import {survey,chapter,Campaign} from '../src/campaign/chapter.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {Vector3,PerspectiveCamera} from '../vendor/three.module.min.js'
import {approach,anchor,passage,pitch,offshore} from '../src/campaign/passage.js'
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
import {chapterIslands} from '../src/data/campaign.js'
assert.deepEqual(regionIslands(3),[8,9,10,11,12])
assert.deepEqual(regionIslands(4),[13,14,15,16,17,18])
assert.deepEqual(regions.flatMap(s=>s.islands),chapter.map(s=>s.def.id))
regions.forEach((sea,i)=>assert.deepEqual(sea.islands,chapterIslands(i+1)))
for(const sea of regions)for(const [w,h] of [[320,740],[393,852],[412,915],[768,1024],[740,740],[740,360],[1280,790],[1920,1080]]){
 const area=layout(w,h,sea)
 assert(area.points.every(p=>p.size<Math.min(w,h)*.26))
 assert(anchor(area,0).equals(area.launch))
 for(const p of area.points){
  const start=approach(p,0),end=anchor(area,p.id)
  let distance=start.position.distanceTo(end)
  assert(distance>25*p.r)
  for(let i=0;i<=120;i++){
   const {position,direction}=approach(p,i/120)
   const left=end.clone().sub(position)
   assert(left.length()<=distance+1e-10)
   assert(left.dot(direction)>=-1e-10)
   assert(left.cross(direction).length()<1e-10)
   assert(direction.equals(start.direction))
   distance=position.distanceTo(end)
  }
  assert.equal(distance,0)
  for(const port of [0,...sea.islands]){
   const id=p.id,camera=new PerspectiveCamera(360/13,area.aspect,.04,190)
   const frame=t=>passage(area,port,id,t,12*t)
   const start=frame(0),origin=anchor(area,port)
   assert(start.position.distanceTo(origin)<1e-10)
   const eye=new Vector3(0,.047+area.distance*Math.sin(pitch),area.distance*Math.cos(pitch))
   assert(start.camera.distanceTo(eye)<1e-9)
   assert(Math.abs(start.yaw+Math.PI-2.59)<1e-10&&start.speed===0&&start.scale===1.94)
   assert(frame(1).position.distanceTo(end.clone().add(frame(1).offset))<1e-9)
   let prev
   for(let j=0;j<=360;j++){
    const t=j/360,f=frame(t)
    camera.position.copy(f.camera);camera.fov=f.fov
    camera.lookAt(f.centre);camera.updateProjectionMatrix();camera.updateMatrixWorld()
    const screen=f.position.clone().project(camera)
    assert(Math.abs(screen.x)<.8 && Math.abs(screen.y)<.8)
    if(prev)assert(screen.distanceTo(prev)<.035)
    prev=screen
    if(t>=.29&&t<=.62){
     const forward=f.position.clone().sub(f.camera).setY(0).normalize()
     assert(forward.dot(f.direction)>.999999)
     assert(f.camera.y>1&&f.camera.y<1.6)
    }
   }
   for(const t of [offshore,.14,.187,.27,.288,.63,.967]){
    const a=frame(t-1e-7),b=frame(t+1e-7)
    assert(a.camera.distanceTo(b.camera)<.0002)
    assert(a.position.distanceTo(b.position)<.0001)
   }
  }
 }
}
console.log('Relevés, anses, sauvegardes, 56 approches rectilignes et 256 descentes de caméra vérifiés')

import {regions,homeSea,accessible,regionIslands} from '../src/campaign/regions.js'
const opal=regions[1]
assert.equal(homeSea(4),opal)
assert(!accessible(opal,3)&&accessible(opal,4))
const restored=prepare({id:4,scene:'built'})
assert.deepEqual(regionProgress(restored.data,chapter,4,opal),{found:1,restored:1,total:4,newRoute:false})
for(const [w,h] of [[320,740],[393,852],[740,360],[1920,1080]]){
 const area=layout(w,h,opal)
 assert.deepEqual(finishedCharts(restored.data,chapter,area).map(record=>record.id),[4])
 assert.deepEqual(finishedCharts(restored.data,chapter,layout(w,h)).map(record=>record.id),[1,2,3])
 assert(passage(area,3,4,0,0).position.distanceTo(area.launch)<1e-10)
 const end=passage(area,3,4,1,16)
 assert(end.position.distanceTo(anchor(area,4).add(end.offset))<1e-9)
}

import {guide,destination,routePath} from '../src/campaign/atlas-guide.js'
const log={runs:{},plays:{},stars:{},port:0}
assert.equal(guide(log,1).action,'Explorer l’Archipel du Nord')
for(const sea of regions){
 for(const id of sea.islands){
  assert.equal(destination(log,id),id)
  assert.equal(guide(log,id,sea).id,id)
  for(const [w,h] of [[320,568],[568,320],[390,844],[844,390]]){
   const area=layout(w,h,sea)
   const d=routePath(area,w,h,log.port,id)
   assert(d.startsWith('M')&&!d.includes('NaN'),sea.id+' '+id+' '+w)
   assert.equal(routePath(area,w,h,id,id),'')
  }
  log.port=id
  log.plays[id]=1
  if(id===3)assert.equal(guide(log,4,sea).action,'Découvrir les Brumes d’Opale')
 }
}
assert.equal(destination(log,18),null)
assert.equal(guide(log,18,regions.at(-1)).action,'Retour à la carte')
log.runs[1]={moves:[]}
assert.equal(destination(log,18),1)
assert.equal(destination(log,18,opal),null)
console.log('Cap vers chaque escale, zéro étoile, reprise et fin de campagne vérifiés')
