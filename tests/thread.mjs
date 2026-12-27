import assert from 'node:assert/strict'
import {sandbox,moves} from '../src/campaign/scenarios.js'
import {clue,forecast} from '../src/campaign/thread.js'
import {volumes} from '../src/campaign/volumes.js'
import {FreeBoard} from '../src/campaign/free-island.js'
import {readBook,emptyBook,tale} from '../src/campaign/brindelune.js'
import {classifyWater} from '../src/game/water.js'
import {evaluate} from '../src/game/fauna.js'

const c=sandbox(null,true)
c.open(1);c.skip()
for(const m of moves.slice(0,6))assert.ok(c.place(...m))
c.book.thread='clue1'
const restored=sandbox(c.export(),true)
restored.open(1)
assert.ok(clue(restored).ready)
assert.match(clue(restored).text,/verger/)
const board=c.game.board,water=classifyWater(board),version=board.version
const mask=board.mask,original=c.export()
assert.ok(forecast(c,{q:1,r:1},clue(c)).match)
assert.equal(forecast(c,{q:-2,r:0},clue(c))?.match,undefined)
assert.equal(c.export(),original)
assert.equal(board.mask,mask)
assert.equal(board.version,version)
assert.equal(classifyWater(board),water)
assert.ok(c.place(1,1))
assert.ok(clue(c).waiting)
assert.ok(c.collect('shutter'))
assert.equal(clue(c),undefined)
assert.equal(readBook({...emptyBook(),thread:'inconnu'}).thread,undefined)
for(const thread of ['simple','season','story'])assert.equal(readBook({...emptyBook(),thread}).thread,thread)

function situation(volume,seed,tiles){
 const b=new FreeBoard(30)
 for(const [q,r,family] of tiles)b.place(q,r,{family})
 const game={board:b,current:{family:seed},season:'spring',placements:55,fauna:evaluate(b,'spring')}
 return {game,volume,knows:()=>true,allowed:(q,r)=>b.canPlace(q,r),get tale(){return tale(game,false,volume)}}
}
const target={q:1,r:0}
for(const [id,v] of Object.entries(volumes)){
 const pairs=v.patterns||[['hamlet','hamlet'],['orchard','forest'],['water','rock','water']]
 for(const [i,[seed,other,third]] of pairs.entries()){
  const tiles=[[0,0,other]]
  if(third)tiles.push([2,0,third])
  const h=situation(v,seed,tiles)
  h.book={...emptyBook(),thread:'clue'+i}
  assert.ok(clue(h).ready,[id,i])
  assert.equal(forecast(h,target,clue(h)).match,true,[id,i])
  assert.ok(!h.game.board.get(1,0))
 }
}
const view=(f,...list)=>forecast(situation(volumes[1],f,list),target)
assert.match(view('water',[0,0,'rock']).text,/source/)
assert.match(view('field',[0,0,'water']).text,/irrigue/)
assert.match(view('water',[0,0,'water'],[-1,0,'rock']).text,/rivière prend/)
assert.match(view('water',[0,0,'water'],[-1,0,'water'],[-2,0,'rock']).text,/prolonge/)
assert.equal(view('meadow',[0,0,'meadow'],[-1,0,'meadow']).animal,'rabbit')
console.log('Fil du souvenir, 36 indices, sauvegarde, eau, habitat et aperçu réversible OK')
