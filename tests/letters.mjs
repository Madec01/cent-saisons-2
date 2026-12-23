import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {complete,hasSecret} from '../src/campaign/brindelune.js'
import {letters} from '../src/campaign/letters.js'

const c=prepare({id:1,scene:'garden'})
const {book}=c.data,score=c.game.score,old=complete(book)
assert(hasSecret(book))
assert(!book.mail)
const {q,r}=c.run.house
const visits=[[q,r]]
const settle=()=>c.settleHouse({q,r,day:visits.length,visits:visits.slice()},9)
settle()
assert.deepEqual(book.mail,['post'])
const groups={water:['water','marsh'],wood:['forest','orchard'],bread:['field','hamlet'],echo:['rock','hill']}
const seen=new Set()
for(const t of c.game.board.tiles.values()){
 visits.push([t.q,t.r])
 seen.add(t.family)
 settle()
 for(const [id,types] of Object.entries(groups))assert.equal(book.mail.includes(id),types.some(f=>seen.has(f)))
 assert.equal(book.mail.includes('island'),visits.length===30)
}
assert(c.houseSecret('stitch'))
assert(!c.houseSecret('stitch'))
assert(c.houseSecret('bird'))
assert(!c.houseSecret('unknown'))
assert.deepEqual(new Set(book.mail),new Set(letters.map(l=>l.id)))
assert.equal(complete(book),old)
assert.equal(c.game.score,score)
const raw=c.export(),legacy=JSON.parse(raw)
delete legacy.book.mail
const migrated=sandbox(JSON.stringify(legacy))
assert.deepEqual(migrated.data.book.mail,book.mail.slice(0,-2))
const copy=sandbox(raw)
assert(copy.open(1,{restart:true}))
assert.deepEqual(copy.data.book.mail,book.mail)
assert(!copy.houseSecret('bird'))
for(const mail of [null,{},['bad'],['post','post']]){
 const bad=JSON.parse(raw)
 bad.book.mail=mail
 assert.throws(()=>copy.import(JSON.stringify(bad)),/Courrier/)
 assert.deepEqual(copy.data.book.mail,book.mail)
}
const partial=prepare({id:1,scene:'nightWalk'})
partial.settleHouse({q:2,r:-3,day:1,visits:[[2,-3],...[...partial.game.board.tiles.values()].map(t=>[t.q,t.r])]},9)
assert(!partial.data.book.mail.includes('island')&&!hasSecret(partial.data.book))
copy.resetCampaign()
assert(!copy.data.book.mail)
console.log('Huit lettres, arrivée par terrain, secrets, migration, relecture, reprise et remise à zéro OK')
