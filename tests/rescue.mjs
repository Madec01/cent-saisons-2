import assert from 'node:assert/strict'
import {Campaign,SAVE_KEY} from '../src/campaign/chapter.js'
const files=new Map(),storage={
 getItem:k=>files.get(k)??null,
 setItem(k,v){
  if(k===SAVE_KEY&&(denied||limited&&files.size===2))throw Object.assign(Error('quota'),{name:'QuotaExceededError'})
  files.set(k,v)
 },
 removeItem:k=>files.delete(k)
}
let limited=false,denied=false
let c=new Campaign(storage)
assert.ok(c.open(1))
assert.ok(c.place(1,0))
const first=c.export()
assert.equal(first,storage.getItem(SAVE_KEY))
c=new Campaign(storage)
c.save()
c.open(1)
assert.ok(c.place(2,0))
const second=c.export()
assert.deepEqual(JSON.parse(c.rescue.read(storage)),JSON.parse(first))
c.save()
assert.deepEqual(JSON.parse(c.rescue.read(storage)),JSON.parse(first))
assert.throws(()=>c.import('malformé'))
assert.deepEqual(JSON.parse(storage.getItem(SAVE_KEY)),JSON.parse(second))
c.import(c.rescue.read(storage))
assert.deepEqual(JSON.parse(c.export()),JSON.parse(first))
assert.deepEqual(JSON.parse(c.rescue.read(storage)),JSON.parse(second))
storage.setItem(SAVE_KEY,'incomplet')
c=new Campaign(storage)
assert(c.blocked)
c.save()
assert.equal(storage.getItem(SAVE_KEY),'incomplet')
c.import(c.rescue.read(storage))
assert(!c.blocked)
assert.deepEqual(JSON.parse(c.export()),JSON.parse(second))
assert.deepEqual(JSON.parse(c.rescue.read(storage)),JSON.parse(second))
c.import(first)
denied=true
assert.throws(()=>c.resetCampaign())
assert.throws(()=>c.import(second))
assert.deepEqual(JSON.parse(c.rescue.read(storage)),JSON.parse(second))
assert.deepEqual(JSON.parse(storage.getItem(SAVE_KEY)),JSON.parse(first))
denied=false
limited=true
c.import(second)
assert.deepEqual(JSON.parse(storage.getItem(SAVE_KEY)),JSON.parse(second))
limited=false
c.resetCampaign()
assert.equal(c.rescue.read(storage),null)
assert.equal(new Campaign(storage).limit,1)
console.log('Reprise locale, import rejeté, campagne illisible, quota et effacement vérifiés')
