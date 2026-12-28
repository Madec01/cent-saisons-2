import {campaignIsland} from '../src/data/campaign.js'
import {courses} from '../src/campaign/lessons.js'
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

for(let island=4;island<=18;island++){
 const def=campaignIsland(island)
 const {tile,pair}=def.localBonus||{tile:'water',pair:['rock','hamlet']}
 const group=[[0,0,tile],[1,0,pair[0]],[1,-1,pair[1]]]
 verify('local-'+island,group,def)
 assert.equal(landscapes(game(group)).find(s=>s.id.startsWith('local-')),undefined)
}
const strait=[[-1,0,'rock'],[0,0,'water'],[1,0,'water'],[2,0,'water']]
const river=[...strait,[1,-1,'sand'],[0,-1,'sand'],[-1,1,'sand'],[0,1,'sand']]
const ocean=cells=>landscapes(game(cells)).some(s=>s.id==='ocean')
assert(!ocean(strait))
assert(ocean(river))
assert(!ocean([...river,[2,-1,'hill'],[3,-1,'hill'],[3,0,'hill'],[2,1,'hill'],[1,1,'hill']]))
assert(!ocean(river.slice(1)))
assert(courses[0].lessons.some(([at,title])=>at>10&&title==='Les paysages'))
console.log('Océan, côte, bassin clos, tutoriel et 15 associations régionales OK')
