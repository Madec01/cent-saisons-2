import assert from 'node:assert/strict'
import {roaming} from '../src/campaign/roaming.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {blueHouse} from '../src/campaign/house.js'
import {enchantment} from '../src/campaign/enchantment.js'

const c=prepare({id:1,scene:'nightWalk'})
assert.equal(c.game.placements,18)
assert(c.run.house)
const history=JSON.stringify(c.run.moves),score=c.game.score
const tiles=[...c.game.board.tiles.values(),{...c.legend,legend:true}].map(t=>({
 ...t,x:Math.sqrt(3)*(2*t.q+t.r),z:3*t.r,H:()=>.175,trunks:[],water:()=>-1
}))
const home=tiles.at(-1),night={value:1},lamps={value:.6}
let commits=0
function create(rise,set,time,hour,arrival=false,land=tiles){
 const groundAt=(x,z)=>land.find(t=>Math.hypot(t.x-x,t.z-z)<1.76)
 return roaming({house:c.run.house,tiles:land,groundAt,rise,set,hour,time,arrival,
  settle(record,h){commits++;c.run.house.rest=record;c.run.hour=h;c.save()}})
}
for(const [season,[rise,set]] of [[6.5,20],[5.5,21.5],[7,18.5],[8,17]].entries()){
 const house=create(rise,set,0,12,season===0)
 const model=blueHouse({site:c.legend,tile:home,night,lamps,season,pose:house.pose})
 const start=house.address
 const step=(h,t)=>{
  house.advance(h,t);house.update(t,h,.7);model.move(t);model.root.updateMatrixWorld(true)
  for(const key of ['x','y','z','walk','steps','awake','heading'])assert(Number.isFinite(house.pose[key]))
  const skin=model.mobile.children[0]
  skin.skeleton.update()
  assert(skin.skeleton.boneMatrices.every(Number.isFinite))
  assert.equal(skin.skeleton.boneMatrices[13],0)
  assert(model.chimney.toArray().every(Number.isFinite))
 }
 step(12,0)
 if(!season)assert(house.pose.arrival&&!house.pose.ground(house.pose.x,house.pose.z))
 step(14,8)
 assert.equal(house.pose.stationary,true)
 assert.equal(house.pose.x,start.x)
 step(set,11)
 let resumed=false
 for(let i=1;i<96;i++){
  const h=(set+i*(24-set+rise)/96)%24
  step(h,11+i*.25)
  if(!resumed&&house.pose.walk>.5){
   resumed=true
   const resume=create(rise,set,40,h)
   resume.update(40,h,0)
   assert.equal(house.pose.x,resume.pose.x)
   assert.equal(house.pose.z,resume.pose.z)
  }
  assert.equal(commits,season)
 }
 assert(resumed)
 step(rise,35)
 assert.equal(house.pose.stationary,true)
 assert.notEqual(house.address,start)
 assert.equal(house.pose.day,season+1)
 assert.equal(commits,season+1)
 const {x,z}=house.pose
 step(12,47)
 assert.equal(house.pose.x,x);assert.equal(house.pose.z,z)
 assert.equal(commits,season+1)
 const loaded=sandbox(c.storage.getItem())
 assert(loaded.open(1))
 assert.deepEqual(loaded.run.house,c.run.house)
 assert(c.run.house.rest.visits.length>=2)
 assert.equal(loaded.game.score,score)
 assert.equal(JSON.stringify(loaded.run.moves),history)
 assert.equal(loaded.allowed(home.q,home.r),false)
 model.dispose()
}
const saved=c.export()
for(const rest of [{...c.run.house.rest,visits:[[90,1]]},{...c.run.house.rest,visits:[[0,0],[0,0]]},true,{q:0,r:0,day:1},{q:90,r:2,day:3},{q:2,r:1,day:-1},{q:2,r:1,day:2,side:4}]){
 const bad=JSON.parse(saved)
 bad.runs[1].house.rest=rest
 assert.throws(()=>c.import(JSON.stringify(bad)),/Halte/)
 assert.equal(c.export(),saved)
}
// Si seule la tuile du jardin est habitable, deux haltes alternent.
delete c.run.house.rest
const single=create(8,17,1,16,false,[home])
for(let n=0;n<3;n++){
 single.advance(23,40*n);single.update(40*n,23,0,true)
 assert(single.pose.stationary)
 single.advance(8,40*n+10);single.update(40*n+10,8,0,true)
 assert.equal(c.run.house.rest.side,n%2?-1:1)
}
for(const family of ['forest','meadow','water','orchard','rock','field','hamlet']){
 const neighbor={...tiles[0],family,orchard38:[{x:0,z:0,k:.91,r:.3,id:'Pommier'}]}
 const effect=enchantment({tiles:[neighbor],night,season:0,pose:single.pose})
 effect.move(1)
 assert(effect.root.children.length>0&&effect.root.children.length<=3,family)
 for(const m of effect.root.children)assert(m.instanceMatrix.array.every(Number.isFinite),family)
 effect.dispose()
}
console.log('Maison vagabonde · arrivée, 4 nuits, sauvegarde, jardin isolé, squelette et sept influences OK')
