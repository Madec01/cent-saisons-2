import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {Board} from '../src/game/board.js'
import {key} from '../src/game/hex.js'
import {impressions,press,roundSeal} from '../src/campaign/seals.js'
import {prepareWonders,readWonders} from '../src/campaign/wonders.js'

const game={board:new Board([]),def:{id:4}}
game.board.place(0,0,{family:'hamlet'})
game.board.place(0,1,{family:'forest'})
game.board.place(1,0,{family:'meadow'})
const run={moves:[[1,0]],harmony:{percent:90,peak:93,perfect:true}}
assert.deepEqual(impressions(game,false,run.harmony),['village','honey'])
const data={book:{items:[]},books:{4:{ends:[]}},memories:{4:run},stars:{},runs:{},plays:{4:1}}
const announcements=[]
const c={data,game,run,id:4,onWonders:ids=>announcements.push(...ids),turns:[]}
prepareWonders(c,7)?.(true)
assert.ok(!announcements.some(id=>id>=51))
run.breathAt=game.breathAt=0
for(const [percent,seal] of [[39,'honey'],[40,'flourish'],[60,'together'],[75,'balance'],[90,'blessing']]){
 run.harmony.percent=percent
 assert.equal(impressions(game,false,run.harmony).at(-1),seal)
 assert.ok(existsSync('assets/seals/'+seal+'.webp')&&roundSeal(seal))
 press(data,run,game,1000)
 press(data,run,game,1001)
}
assert.deepEqual(data.impressions[4],['village','honey','flourish','together','balance','blessing'])
const vitality={after:{cells:new Map([[key(1,0),{good:3}]])},changes:[{to:6}]}
c.turns.push({q:1,r:0,result:{base:[],closes:[],vitality},seasonEvents:[]})
// Dernière pose déjà faite avant la transmission sur une ancienne partie.
run.breathAt=game.breathAt=1
prepareWonders(c,7)?.(true)
assert.ok(!announcements.some(id=>id>=51))
run.breathAt=game.breathAt=0
prepareWonders(c,7)?.(false)
assert.ok(!announcements.some(id=>id>=51))
prepareWonders(c,7)?.(true)
prepareWonders(c,7)?.(true)
assert.deepEqual(announcements.filter(n=>n>=51).sort(),[51,52,53])
const copy=structuredClone(data)
delete copy.wonders
readWonders(data,copy,7)
assert.deepEqual(copy.wonders,data.wonders)
console.log('Souffle de vie, quatre empreintes et trois illustrations en démo, doublons et sauvegarde OK')
