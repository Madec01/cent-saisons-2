import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {chapter,survey} from '../src/campaign/chapter.js'
import {shape} from '../src/campaign/relic-view.js'
import {volumes} from '../src/campaign/volumes.js'
import {homeSea} from '../src/campaign/regions.js'
import {layout} from '../src/campaign/atlas-sea.js'
import {finishedCharts,regionProgress} from '../src/campaign/chart.js'
import {monument} from '../src/campaign/monuments.js'
import {FreeBoard} from '../src/campaign/free-island.js'
import {preview} from '../src/game/rules.js'

const previous=prepare({id:4,scene:'result'})
const old=JSON.parse(previous.export())
delete old.books[5];delete old.books[6];delete old.books[7]
const migrated=sandbox(JSON.stringify(old),true)
assert.equal(migrated.limit,5)
assert.equal(migrated.open(6),false)
assert.deepEqual(migrated.data.memories[4],old.memories[4])
// Une sauvegarde de la V4.16.2 s’ouvre sur le septième départ, même sans étoile.
const six=JSON.parse(prepare({id:6,scene:'result'}).export())
delete six.books[7]
six.stars={}
const resume=sandbox(JSON.stringify(six),true)
assert.equal(resume.limit,7)
assert.deepEqual(resume.data.memories,six.memories)
assert(resume.open(7))
assert.equal(resume.game.queue.remaining,50)
assert.equal(resume.game.preview(-1,-1).base.filter(b=>b.label==='encre').length,1)
for(const id of [5,6,7]){
 const v=volumes[id]
 assert.deepEqual(v.pages.map(p=>p.at),id===7?[0,12,24,36,48]:[0,11,22,33,44])
 assert(v.pages.slice(0,3).every(p=>p.text.at(-1).split('**').length===3))
 const b=new FreeBoard(51)
 const first=prepare({id,scene:'play'})
 const mods=first.game.mods,{tile,pair,label}=mods.localBonus
 const bonus=()=>preview(b,0,0,{family:tile},'spring',mods).base.filter(v=>v.label===label)
 b.place(-1,0,{family:pair[0]})
 assert.deepEqual(bonus(),[])
 b.place(1,0,{family:pair[1]})
 b.place(0,1,{family:pair[1]})
 assert.deepEqual(bonus(),[{pts:3,label}])
 for(const obj of v.objects){
  const c=prepare({id,scene:obj.id})
  assert.deepEqual(c.waitingItems,[])
  assert(c.book.items.includes(obj.id))
  assert.equal(c.markers[0].id,'casket')
  assert.equal(c.markers[0].stage,c.book.items.length)
  assert(!c.collect(obj.id))
  assert(shape(obj.id).attributes.position.array.every(Number.isFinite))
 }
 for(const e of v.endings){
  const c=prepare({id,path:e.id,scene:'built'})
  assert.equal(c.tale.ending.id,e.id)
  assert(c.wishes.every(w=>w.done))
  assert.equal(c.book.items.length,3)
  assert(c.legend.placed)
  assert.equal(survey(id,c.run).at(-1).family,v.cover)
  const copy=sandbox(c.export(),true)
  assert(copy.open(id,{memory:true}))
  assert.equal(copy.tale.ending.id,e.id)
  assert(copy.legend.placed)
  assert.equal(copy.limit,Math.min(12,id+1))
 }
 const anim=monument({kind:v.cover,tile:{x:0,z:0,H:()=>.1},night:{value:1},lamps:{value:1},rain:()=>1})
 for(const time of [0,.5,4,125]){
  anim.move(time);anim.root.updateMatrixWorld()
  anim.root.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
 }
 anim.dispose()
 console.log(chapter[id-1].name,'· trois fins, trois vœux, trois sceaux et monument OK')
}
const region=homeSea(7),full=prepare({id:7,scene:'ports'})
assert.deepEqual(regionProgress(full.data,chapter,7,region),{found:4,restored:4,total:4,newRoute:false})
for(const [w,h] of [[360,740],[800,390]]){
 const area=layout(w,h,region)
 assert.deepEqual(finishedCharts(full.data,chapter,area).map(r=>r.id),[4,5,6,7])
 for(const p of area.points)for(const q of area.points)if(q!==p)
  assert(Math.hypot(q.x-p.x,q.z-p.z)>q.r+p.r)
}
