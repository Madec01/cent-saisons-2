import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {prepare} from '../src/campaign/scenarios.js'
import {catalogue} from '../src/campaign/wonders.js'

const legacy=prepare({id:4,scene:'monument'}).export()
let saved=legacy
const store={getItem:()=>saved,setItem:(key,raw)=>{saved=raw}}
const c=new Campaign(store,true,true)
assert.ok(!c.blocked)
assert.deepEqual(c.data.wonders.stamps[1],{island:4,when:0})
assert.ok(c.recoveredWonders.includes(1))
c.save()
const reopened=new Campaign(store,true,true)
assert.deepEqual(reopened.recoveredWonders,[])
const seen=[]
reopened.onWonders=ids=>seen.push(...ids)
reopened.open(4)
const before=reopened.game.score
reopened.save()
assert.ok(!seen.includes(1))
delete reopened.data.wonders.stamps[1]
reopened.storage={setItem(){throw Error('quota')}}
reopened.save()
assert.equal(reopened.data.wonders.stamps[1],undefined)
assert.ok(!seen.includes(1))
reopened.storage=store
reopened.save()
reopened.save()
assert.equal(seen.filter(n=>n===1).length,1)
assert.ok(reopened.data.wonders.stamps[1].when)
assert.equal(reopened.game.score,before)
const other=new Campaign({getItem:()=>null,setItem(){}},true,true)
other.import(saved)
assert.deepEqual(other.data.wonders,reopened.data.wonders)
assert.ok(catalogue(7).every(w=>w.first<=7))
console.log('Cachets du voyage, reprise, stockage et importation OK')
