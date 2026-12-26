import assert from 'node:assert/strict'
import {pages,sheets,messages,sketch} from '../src/campaign/journal.js'
import {chapter} from '../src/campaign/chapter.js'
import {volumes} from '../src/campaign/volumes.js'
assert.equal(pages.length,chapter.length+1)
assert.equal(messages.length,pages.length)
assert.deepEqual(sheets({}),[0])
assert.match(pages[0].join(' '),/Sylvènes.*dix ans.*dernières graines/)
assert.doesNotMatch(pages.flat().join(' '),/enfant de ma sève/i)
assert.deepEqual(sheets({1:{},3:{}}),[0,1,3])
assert(!JSON.stringify([volumes,pages,chapter]).includes('Jeanne'))
const memories={}
for(let i=1;i<pages.length;i++){
 memories[i]={}
 const ids=sheets(memories)
 assert.equal(ids.length,i+1)
 assert.equal(ids.at(-1),i)
 assert(sketch(i).includes('<path'))
 assert(pages[i].join(' ').split(' ').length<=76)
 assert.equal(sheets({...memories,[i]:{}}).length,ids.length)
 assert.equal(pages[i].length,4)
 if(i===1)assert(!/Grand Arbre/.test(pages[i].join(' ')))
}
assert.match(pages[2].join(' '),/Grand Arbre/)
assert.match(pages[3].join(' '),/Cent saisons/)
assert.match(pages[12].join(' '),/bat encore/)
console.log('12 fragments illustrés, ordre, relectures et anciennes sauvegardes OK')
