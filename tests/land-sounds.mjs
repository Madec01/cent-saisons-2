import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {key} from '../src/game/hex.js'
import {landing,answer,growthAnswer,closure} from '../src/campaign/land-sounds.js'

const bank=JSON.parse(readFileSync(new URL('../assets/audio/sfx/credits.json',import.meta.url)))
const types='rock forest hamlet meadow water field hill marsh heath sand orchard pasture'.split(' ')
const signatures=new Set()
for(const family of types)for(let s=0;s<4;s++){
 const [name,gain]=landing(family,s)
 assert.ok(bank[name]&&gain>0&&gain<.32)
 const tone=answer(family,s)
 assert.ok(bank[tone]&&!tone.startsWith('point'))
 assert.ok(bank[closure([{family,cells:[]}],s)])
 if(!s)signatures.add([name,gain,tone].join('/'))
}
assert.equal(signatures.size,12)
const old={q:1,r:0,to:4},fresh={q:0,r:0,to:5}
const after={cells:new Map([[key(1,0),{tile:{family:'forest'}}],[key(0,0),{tile:{family:'rock'}}]])}
assert.equal(growthAnswer({changes:[fresh,old],after},fresh,'rock',0),'fauna_leave')
assert.equal(growthAnswer({changes:[fresh,old],after},fresh,'rock',3),'season_sweep')
assert.equal(growthAnswer(null,fresh,'water',0),'seed_drop')
assert.equal(closure([{family:'meadow',cells:[{variant:3}]}],0),'fauna_leave')
assert.equal(closure([{family:'forest'},{family:'water'}],0),'rives')
console.log('Douze signatures, quatre saisons, une seule réponse même pour deux clôtures')
