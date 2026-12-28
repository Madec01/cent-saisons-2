import assert from 'node:assert/strict'
import {FreeBoard} from '../src/campaign/free-island.js'
import {landscapes,previewLandscapes} from '../src/campaign/landscapes.js'
import {planLandscapes} from '../src/campaign/scenic-art.js'
import {key} from '../src/game/hex.js'

const game=(cells,def={})=>{
 const board=new FreeBoard(30)
 for(const [q,r,family,variant=1] of cells)board.place(q,r,{family,variant})
 return {board,def}
}
const recipes={
 honey:[[0,0,'hamlet'],[1,0,'forest'],[1,-1,'meadow']],
 harvest:[[0,0,'hamlet'],[1,0,'field'],[1,-1,'field']],
 valley:[[-1,0,'rock'],[0,0,'water'],[1,0,'water'],[1,-1,'forest']],
 sanctuary:[[0,0,'rock'],[0,1,'forest'],[1,0,'forest'],[1,-1,'forest']],
 port:[[0,0,'hamlet'],[1,0,'water'],[1,-1,'sand']]
}
function verify(id,recipe,def){
 const all=landscapes(game(recipe,def))
 assert.equal(all.filter(s=>s.id===id).length,1,id)
 assert.deepEqual(landscapes(game([...recipe].reverse(),def)),all)
 for(const last of recipe){
  const [q,r,family]=last,g=game(recipe.filter(c=>c!==last),def)
  assert(!landscapes(g).some(s=>s.id===id))
  if(!g.board.canPlace(q,r))continue
  const {tiles,mask,version}=g.board
  for(let i=0;i<2;i++){
   const found=previewLandscapes(g,{q,r},{family,variant:1})
   assert.equal(found.filter(s=>s.id===id).length,1,id)
   assert.equal(g.board.tiles.size,recipe.length-1)
   assert.equal(g.board.tiles,tiles)
   assert.equal(g.board.mask,mask)
   assert.equal(g.board.version,version)
  }
  g.board.place(q,r,{family,variant:1})
  assert.deepEqual(landscapes(g),all)
  assert.deepEqual(previewLandscapes(g,{q,r},{family}),[])
 }
}
for(const [id,recipe] of Object.entries(recipes))verify(id,recipe)
assert.deepEqual(landscapes(game([[0,0,'hamlet'],[1,0,'forest'],[1,-1,'meadow',3]])),[])
assert.deepEqual(landscapes(game([[0,0,'rock'],[1,0,'forest'],[0,-1,'forest'],[-1,1,'forest']])),[])
assert.deepEqual(landscapes(game([...recipes.port,[0,-1,'hill'],[-1,0,'field'],[-1,1,'forest'],[0,1,'hill']])),[])
// Deux villages utilisant un même champ, une seule animation et un moulin.
const g=game([...recipes.harvest,[2,-1,'hamlet']])
const map=new Map([...g.board.tiles.values()].map(t=>[key(t.q,t.r),{...t,zone:t.family}]))
planLandscapes(g,map)
assert.equal([...map.values()].filter(t=>t.mill).length,1)
assert.ok([...g.board.tiles.values()].every(t=>!t.mill))
assert.deepEqual(previewLandscapes(g,{q:2,r:0},{family:'field'}),[])
console.log('Paysages, géographie, ordre de pose, aperçus et moulin partagé OK')
