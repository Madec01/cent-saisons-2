import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {coaster,smallCraft,waterline} from '../src/campaign/coasters.js'
for(const region of ['north','opal','wind','gorges']){
 for(let kind=0;kind<3;kind++){
  const low=coaster(kind,region,false),high=coaster(kind,region)
  assert.equal(high,coaster(kind,region))
  assert.equal(!!high.sail,kind!==0)
  assert.ok(low.hull.attributes.position.count<high.hull.attributes.position.count)
  for(const g of [high.hull,high.sail,low.hull,low.sail].filter(Boolean)){
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  }
  const group=new T.Group(),move=smallCraft(group,kind,region)
  move(15,1,1,true)
  assert.equal(group.children[0].geometry,high.hull)
  assert.ok(group.children[1].visible)
  move(16,.25,0,false)
  assert.equal(group.children[0].geometry,low.hull)
  assert.ok(!group.children[1].visible)
  const ripple=waterline(group)
  ripple(5,0,0)
  assert.ok(!group.children.at(-1).visible)
 }
}
console.log('Douze coques, gréement, mouillage, nuit et niveaux de détail OK')
