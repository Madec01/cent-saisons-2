import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import * as T from '../vendor/three.module.min.js'
import {impressions,press} from '../src/campaign/seals.js'
import {heart,shelter,festivities} from '../src/campaign/shorelight.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {Board} from '../src/game/board.js'

const c=prepare({id:3,scene:'result'})
const initial=structuredClone(c.data)
assert.deepEqual(initial.impressions[3],['peak','marsh','north'])
assert.ok(initial.memories[3].stampedAt)
const copy=sandbox(c.export()).data
assert.deepEqual(copy.impressions,initial.impressions)
assert.equal(copy.memories[3].stampedAt,initial.memories[3].stampedAt)
delete copy.impressions
for(const run of Object.values(copy.memories))delete run.stampedAt
const migrated=sandbox(JSON.stringify(copy)).data
assert.deepEqual(migrated.impressions,initial.impressions)
assert.equal(migrated.memories[3].stampedAt,undefined)
assert.deepEqual(migrated.best,initial.best)
const board=new Board([])
board.place(0,0,{family:'hamlet'})
board.place(0,1,{family:'forest'})
board.place(0,2,{family:'forest'})
board.place(1,0,{family:'meadow'})
const game={board,def:{id:3}}
assert.deepEqual(impressions(game,false),['wild','honey'])
for(let i=0;i<2;i++)press(migrated,{branch:{}},game,12345)
assert.deepEqual(migrated.impressions[3],['peak','marsh','north','wild','honey'])
assert.deepEqual(sandbox(JSON.stringify(migrated)).data.impressions,migrated.impressions)
for(const name of ['village','lake','wild','peak','harvests','shore','honey','harvest','port','sanctuary','valley','ocean','north','opal','wind','gorges','marsh','fox'])
 assert.ok(existsSync('assets/seals/'+name+'.webp'))
const cells=[{q:0,r:0},{q:1,r:0},{q:-1,r:0}]
const groups=[{family:'water',cells}],breeze=shelter(T)
breeze.frame(groups,1.56,1,false)
assert.equal(breeze.uniforms.lakeRipple.value.w,1)
assert.ok(breeze.air(0,0)>.6&&breeze.air(20,0)===0)
breeze.frame([{family:'forest',cells}],1.56,1,false)
assert.equal(breeze.uniforms.lakeRipple.value.w,0)
breeze.frame([],0,1,false)
assert.equal(breeze.active,false)
const scene=new T.Scene(),sparks=festivities(T,scene)
const batch=scene.children[0],g=batch.geometry,glow=sparks.uniforms.festivalGlow.value
const center=heart(cells)
function peak(finale,lean){
 let largest=0
 for(let j=0;j<=400;j+=2){
  const t=j/100
  sparks(center,t,1,finale,{lean,aspect:lean?1.9:.56,yaw:1.3})
  const count=g.instanceCount
  assert.ok(count<g.attributes.strength.count)
  assert.equal(batch.visible,count>0)
  assert.ok(Number.isFinite(glow.length()))
  if(t>=(finale?4:2.1))assert.equal(count,0)
  largest=Math.max(largest,count)
  for(const name of ['fromFire','toFire','hue','strength']){
   const a=g.attributes[name]
   for(let i=0;i<count*a.itemSize;i++)assert.ok(Number.isFinite(a.array[i]))
  }
 }
 return largest
}
for(const finale of [false,true]){
 const full=peak(finale,false),lean=peak(finale,true)
 assert.ok(full>800&&lean>200&&lean<full*.5)
}
assert.equal(scene.children.length,1)
sparks(center,2.44,1,true)
assert.ok(batch.visible&&g.instanceCount>1000)
const brightness=glow.length()
assert.ok(brightness>0)
sparks(center,2.44,1,true,{soft:true})
assert.ok(glow.length()<brightness*.25)
sparks(center,2.44,0,true)
assert.equal(glow.length(),0)
assert.ok(!batch.visible)
sparks(center,.83,1,false)
assert.ok(batch.visible)
sparks(null,.85,1,false)
assert.equal(glow.length(),0)
assert.ok(!batch.visible)
console.log('18 empreintes, cumul, relecture, anciennes sauvegardes, eau, vent, feux du village et du survol OK')

// Seule l’harmonie enregistrée à la fin décide du bouquet, jamais son pic.
import {finaleFor} from '../src/campaign/fireworks.js'
assert.equal(finaleFor().shells.length,12)
assert.equal(finaleFor({percent:0,peak:100}).shells.length,6)
assert.deepEqual(finaleFor(copy.memories[3].harmony),finaleFor(initial.memories[3].harmony))
const starts=[0,20,40,60,75,90]
let previous=[]
for(let percent=0;percent<=100;percent++){
 const rank=starts.findLastIndex(t=>t<=percent)
 const show=finaleFor({percent,peak:100})
 assert.equal(show.shells.length,6+2*rank)
 assert.ok(previous.every(i=>show.shells.includes(i)))
 assert.equal(show.blossom,percent>=90)
 if(percent)assert.ok(show.spread>finaleFor({percent:percent-1}).spread)
 previous=show.shells
}
for(const lean of [false,true]){
 let volume=0
 for(const percent of starts){
  const show=finaleFor({percent})
  const party={...center,show}
  let total=0
  for(let i=0;i<=400;i++){
   sparks(party,i/100,1,true,{lean})
   assert.ok(g.instanceCount<g.attributes.strength.count)
   total+=g.instanceCount
  }
  assert.ok(total>volume)
  assert.equal(g.instanceCount,0)
  assert.equal(glow.length(),0)
  volume=total
  sparks(center,.85,1,false,{lean})
  const village=g.instanceCount,width=batch.scale.x
  sparks(party,.85,1,false,{lean})
  assert.equal(g.instanceCount,village)
  assert.equal(batch.scale.x,width)
 }
}
console.log('Six paliers, souvenir, capacité des feux et clôtures indépendantes OK')
