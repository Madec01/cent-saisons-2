import assert from 'node:assert/strict'
import {Board} from '../src/game/board.js'
import {key} from '../src/game/hex.js'
import {seedRegions} from '../src/campaign/resonance.js'
import {tiltGesture} from '../src/campaign/camera.js'

const board=new Board([key(0,0)])
const seed={family:'orchard',variant:1}
const count=()=>seedRegions(board,'orchard').around.get(key(0,0))?.length||0
assert.equal(count(),0)
board.place(1,0,seed)
board.place(0,1,seed)
assert.equal(count(),1)
board.place(-1,0,seed)
assert.equal(count(),2)
board.place(-1,1,seed)
assert.equal(count(),1)
board.place(0,0,seed)
assert.equal(count(),0)
board.remove(0,0)
board.remove(-1,1)
assert.equal(count(),2)
assert.equal(seedRegions(board,'forest').groups.length,0)
board.place(-1,1,{family:'meadow',variant:3})
assert.equal(seedRegions(board,'meadow').around.get(key(0,0)).length,1)
const pair=(a,b,x=160)=>[{clientX:60,clientY:a},{clientX:x,clientY:b}]
for(const height of [320,740]){
 const gesture=()=>tiltGesture(pair(110,110),1,height,true)
 const pitch=gesture()
 assert.equal(pitch(pair(135,110)),undefined)
 assert.ok(pitch(pair(135,137))>1)
 assert.equal(pitch(pair(-400,-400)),2*Math.PI/9)
 assert.equal(pitch(pair(400,400)),4*Math.PI/9)
 for(const change of [pair(90,130),pair(110,110,190),pair(113,125,133)]){
  const move=gesture()
  assert.equal(move(change),undefined)
  assert.equal(move(pair(155,155)),undefined)
 }
}
console.log('Deux côtés ou deux régions, retour arrière, pincement, rotation et inclinaison OK')
