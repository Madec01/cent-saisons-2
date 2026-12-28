import assert from 'node:assert/strict'
import {FreeBoard} from '../src/campaign/free-island.js'
import {vitality,previewVitality} from '../src/campaign/vitality.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {DIRS} from '../src/game/hex.js'
const g={breathAt:0,placements:0,board:new FreeBoard(50)}
g.board.place(0,0,{family:'forest'})
for(const [i,[q,r]] of DIRS.entries()){
 const tile={family:i%2?'forest':'rock'}
 const p=previewVitality(g,q,r,tile,{total:1,base:[],closes:[]})
 assert.equal(vitality(g).cells.get('0,0').level,i)
 g.board.place(q,r,tile)
 assert.equal(p.vitality.after.percent,vitality(g).percent)
 assert.equal(vitality(g).cells.get('0,0').level,i+1)
}
assert.equal(vitality(g).links.length,12)
assert.ok(vitality(g).factor>=1.4)
const old=vitality(g)
for(const t of g.board.tiles.values())t.frozen=true
g.board.touch()
assert.equal(vitality(g).percent,old.percent)
for(const t of g.board.tiles.values())t.family='hamlet'
g.board.touch()
assert.ok(vitality(g).percent<90)
const c=prepare({id:3,scene:'result'})
assert.ok(c.data.vitality)
assert.ok(c.open(1,{memory:true})&&vitality(c.game))
assert.ok(c.open(4))
let remainders=0,credited=0
for(let i=0;i<16;i++){
 const cell=c.game.board.legalCells().sort((a,b)=>c.game.preview(b.q,b.r).total-c.game.preview(a.q,a.r).total)[0]
 const {q,r}=cell,s=c.export()
 const p=c.game.preview(q,r)
 assert.equal(c.export(),s)
 const t=c.place(q,r),a=p.vitality
 assert.equal(t.result.total,p.total)
 assert.equal(a.after.percent,vitality(c.game).percent)
 remainders+=Math.max(0,a.base)*Math.round((a.factor-1)*100)
 credited+=a.bonus
 if(c.mayUndo&&i===7){assert.ok(c.undoSeed());assert.equal(c.place(q,r).result.total,p.total)}
}
assert.ok(credited>0)
assert.equal(credited,Math.floor(remainders/100))
const restored=sandbox(c.export(),true)
restored.open(4)
assert.equal(restored.game.score,c.game.score)
assert.equal(restored.game.breathCredit,c.game.breathCredit)
assert.equal(vitality(restored.game).peak,vitality(c.game).peak)
console.log('Souffle · six liens, hiver, spécialisation, crédit, reprise et annulation OK')
