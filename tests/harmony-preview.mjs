import assert from 'node:assert/strict'
import {matchSummary} from '../src/campaign/vital-lens.js'
import {lesson,teaching} from '../src/campaign/lessons.js'
import {Campaign} from '../src/campaign/chapter.js'
import {prepare} from '../src/campaign/scenarios.js'
import {key} from '../src/game/hex.js'

const summary=(...values)=>matchSummary(values.map(pts=>({pts})))
assert.equal(summary(),'Aucun lien')
assert.equal(summary(0),'Lien neutre')
assert.equal(summary(1),'Bon lien')
assert.equal(summary(2),'Lien excellent')
assert.equal(summary(-1),'Lien défavorable')
assert.equal(summary(2,2),'2 excellents liens')
assert.equal(summary(2,0,-1),'1 bon lien · 1 désaccord')

const sample=prepare({id:4,scene:'play'})
sample.data.skipLanding=true
let raw=sample.export()
const storage={getItem:()=>raw,setItem:(_,s)=>raw=s}
const c=new Campaign(storage,true)
assert.ok(c.open(4))
assert.ok(teaching(c))
assert.equal(lesson(c).focus,'vitalToggle')
const snapshot=c.export()
for(const {q,r} of c.game.board.legalCells()){
 const life=c.game.preview(q,r).vitality
 assert.ok(life.after.cells.get(key(q,r)).links.every(l=>l.pts===0))
}
assert.equal(c.export(),snapshot)
c.data.harmonyExplained=true
c.save()
const restored=new Campaign(storage,true)
assert.ok(restored.open(4))
assert.ok(restored.data.harmonyExplained)
assert.ok(restored.data.skipLanding)
assert.ok(teaching(restored))
restored.data.guideOff=true
assert.equal(teaching(restored),false)
console.log('Portécume, reprise du guide, liens neutres et mixtes OK')

import {savedCredit} from '../src/campaign/vital-lens.js'
assert.equal(savedCredit(0),'')
assert.equal(savedCredit(75),' · 0,75 pt reporté')
