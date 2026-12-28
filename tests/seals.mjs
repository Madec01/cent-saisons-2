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
sparks(heart(cells),.83,1,true)
assert.ok(scene.children[0].visible&&scene.children[0].count>50)
sparks(heart(cells),.83,0,true)
assert.ok(!scene.children[0].visible)
sparks(heart(cells),2.14,1,true)
assert.ok(!scene.children[0].visible)
console.log('18 empreintes, cumul, relecture, anciennes sauvegardes, eau, vent et fête OK')
