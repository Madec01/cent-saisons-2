import {villageFrame} from '../src/campaign/floating-village.js'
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
// Seule coupe caméra, sous la vision opaque de 33,32 à 50,65 s.
for(const aspect of [.39,.48,1,2.1])for(const reduced of [true,false]){
 const frame=t=>villageFrame(t,aspect,reduced)
 for(const [a,b] of [[0,33.32],[50.65,62.6]]){
  let last=frame(a)
  for(let i=1;i<=(b-a)*60;i++){
   const shot=frame(a+i/60)
   assert(shot.eye.distanceTo(shot.focus)>2)
   assert(shot.eye.distanceTo(last.eye)<.21)
   assert(shot.focus.distanceTo(last.focus)<.06)
   assert(shot.boat.z>=last.boat.z)
   if(reduced){
    assert.equal(shot.flash,0)
    if(a===0)assert(shot.eye.equals(last.eye))
   }
   last=shot
  }
 }
 assert(frame(24).rain>.9&&frame(31).rain===0)
 assert(frame(26).roots===0&&frame(35.6).roots>=1)
 assert(frame(52).dawn===1)
 if(!reduced){
  assert(frame(0).boat.z < -34)
  assert(frame(29).boat.z < -4 && frame(29).boat.z > -7)
  assert(frame(36).focus.z < -1)
 }
}
console.log('Prologue, ancienne sauvegarde, réinitialisation et continuité des plans OK')

const {distant,strike,impact,plank,tempest}=await import('../src/campaign/breakwater.js')
assert(distant+1.47<strike&&impact>strike)
const peak=strike+.045
assert(tempest(peak).bolt>.99)
assert(tempest(peak).flash>.85)
assert(tempest(peak,false,true).flash<.1)
assert.equal(tempest(peak,true).flash,0)
assert.equal(tempest(impact,true).shake,0)
assert(tempest(impact).fall>1.5)
assert.equal(plank(0,impact).y,.38)
assert(plank(0,impact+.15).y<plank(11,impact+.15).y)
assert(tempest(impact+.52).split>0)
for(let i=0;i<12;i++){
 let prev=plank(i,impact)
 for(let tick=1;tick<=360;tick++){
  const p=plank(i,impact+tick/60)
  assert(Object.values(p).every(Number.isFinite))
  assert(Math.hypot(p.x-prev.x,p.y-prev.y,p.z-prev.z)<.09)
  prev=p
 }
 assert(Math.abs(prev.x)>.9)
}
console.log('Éclair atténué, chute du mât, rupture successive des douze planches et dérive OK')

const {journey,offeringAt}=await import('../src/campaign/vision.js')
for(const reduced of [true,false]){
 const arrivals=new Set()
 for(let i=0;i<9;i++){
  const initial=journey(38,i,reduced),final=journey(45,i,reduced)
  assert.deepEqual(initial,journey(offeringAt,i,reduced))
  assert(initial.y<330&&final.landed&&final.y>=430&&final.y<471)
  assert.deepEqual(final,journey(50,i,reduced))
  let last=initial
  for(let n=0;n<120;n++){
   const p=journey(offeringAt+n/60,i,reduced)
   assert(p.y>=last.y&&Math.hypot(p.x-last.x,p.y-last.y)<7)
   if(p.landed&&!last.landed)arrivals.add(n)
   last=p
  }
 }
 assert.equal(arrivals.size,9)
}
console.log('Neuf trajectoires continues depuis la feuille vers les deux paumes OK')
