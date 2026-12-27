import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {stage,learned,previous} from '../src/campaign/learning.js'
import {bequest} from '../src/campaign/bequest.js'
import {moves} from '../src/campaign/scenarios.js'
import {nearestPlot} from '../src/campaign/developer.js'

let raw
const storage={getItem:()=>raw,setItem:(_,s)=>raw=s}
let c=new Campaign(storage)
function resume(){
 const {id,game,memory}=c
 c=new Campaign(storage)
 assert.ok(!c.blocked)
 assert.ok(c.open(id,{memory}))
 assert.equal(c.game.score,game.score)
 assert.equal(c.game.placements,game.placements)
 assert.equal(learned(c.game),learned(game))
 assert.deepEqual(c.game.cycle,game.cycle)
}

assert.ok(c.open(1))
const untouched=JSON.parse(raw)
delete untouched.learned
delete untouched.regional
delete untouched.runs[1].intro
delete untouched.runs[1].regional
raw=JSON.stringify(untouched)
resume()
c.skip()
assert.equal(learned(c.game),0)
for(const [i,p] of moves.entries()){
 assert.equal(c.knows('book'),i>=4)
 assert.equal(c.knows('wishes'),i>=7)
 assert.deepEqual(c.game.cycle.recipes,[])
 assert.equal(c.act('keep'),false)
 assert.equal(c.act('forest',...p),false)
 assert.deepEqual(c.discoveries,[])
 if(i===7)assert.ok(c.wishes.some(w=>w.done))
 if(i===10)assert.equal(c.fuse('observatory',0,0),false)
 assert.ok(c.place(...p))
 if([4,7,10].includes(i))resume()
}
if(c.pending)assert.ok(c.finish())

const gifts={2:'La réserve',4:'Éclosion',8:'Marée basse',9:'Abondance',10:'Grand gel'}
for(let id=2;id<=12;id++){
 assert.ok(c.open(id))
 const g=c.game
 assert.equal(c.knows('pocket'),id>=3)
 assert.equal(c.act('keep'),id>=3)
 const seen=new Set()
 while(!g.ended){
  const n=g.placements
  assert.ok(!c.knows('ripe')&&!c.knows('promises')&&!c.knows('build')&&!c.knows('harmony'))
  assert.ok(!g.cycle.next&&!g.cycle.gift&&!g.queue.held?.memoryBloom)
  assert.deepEqual(g.cycle.recipes,[])
  const unlock={spring:5,summer:9,autumn:10,winter:11}[g.season]
  assert.equal(c.knows('power'),id>=unlock)
  if(g.season==='spring'&&!seen.has('spring')){
   const p=nearestPlot(c)
   assert.equal(c.act('forest',p.q,p.r),id>=5)
  }
  seen.add(g.season)
  if(n===g.seasonLength&&id>=3)assert.ok(c.act('release'))
  const {q,r}=nearestPlot(c)
  assert.ok(c.place(q,r))
 }
 assert.equal(seen.size,4)
 if(c.pending)assert.ok(c.finish())
 assert.equal(bequest(c)?.[0],gifts[id])
 assert.ok(!g.cycle.events.some(e=>e.type==='festival'))
 resume()
 assert.equal(bequest(c)?.[0],gifts[id])
 if(id===2||id===4||id===10){
  assert.ok(c.open(1,{restart:true}))
  assert.equal(c.act('keep'),true)
  assert.equal(c.act('forest',1,0),id>=4)
  assert.equal(c.knows('winter'),id>=10)
  resume()
 }
}
assert.equal(c.data.learned,stage.winter)
assert.equal(c.knows('ripe'),false)

// Les anciens arbres rejouent encore les dons des versions régionales.
{
 const old=JSON.parse(raw)
 for(const id of [2,4])delete old.memories[id].bequest
 old.memories[3].bequest=old.memories[7].bequest=true
 const earlier=new Campaign({getItem:()=>JSON.stringify(old),setItem(){}})
 for(const [id,title] of [[3,'La réserve'],[7,'Éclosion']]){
  assert.ok(earlier.open(id,{memory:true}))
  assert.equal(bequest(earlier)?.[0],title)
 }
}
// Tous les anciens paliers restent acquis, notamment les quatre pouvoirs
// qui partageaient le même palier en V4.43.
for(const [i,level] of previous.entries()){
 const before=new Campaign({getItem(){},setItem(){}})
 const data=before.data
 delete data.regional
 data.learned=i
 const old=new Campaign({getItem:()=>JSON.stringify(data),setItem(){}})
 assert.ok(old.open(1))
 assert.equal(learned(old.game),level)
 assert.equal(old.knows('winter'),i>=4)
 assert.equal(old.knows('harmony'),i===8)
}
// Partie de Rocambre V4.43 en cours avec une graine en réserve.
const v443=JSON.parse(raw)
delete v443.regional
v443.learned=4
for(const key of ['plays','stars','best','memories','runs']){
 for(const id in v443[key])if(id>1||key==='runs')delete v443[key][id]
}
v443.books={}
v443.runs[2]={free:true,guide:false,moves:[],score:0,fusions:[],cycle:[],intro:2}
raw=JSON.stringify(v443)
c=new Campaign(storage)
assert.ok(c.open(2))
for(let n=0;n<4;n++){
 const p=nearestPlot(c)
 assert.ok(c.place(p.q,p.r))
 if(n===0)assert.ok(c.act('keep'))
}
assert.ok(c.knows('winter'))
const spot=nearestPlot(c)
assert.ok(c.act('meadow',spot.q,spot.r))
resume()
assert.ok(c.act('release'))
console.log('Douze îles, quatre saisons, cinq transmissions, relecture et migration V4.43 OK')
