// Parcours historiques à forme fixe, conservés pour vérifier les sauvegardes antérieures.
import {gueRoute} from '../src/campaign/scenarios.js'
import {strict as assert} from 'node:assert'
import {Campaign} from '../src/campaign/chapter.js'
import {moves} from './route.mjs'

let saved,writes=0
const storage={getItem:()=>saved,setItem:(_,raw)=>{saved=raw;writes++}}
const ids=['simple','season','story']
let c=new Campaign(storage,false)
const wish=id=>c.wishes.find(w=>w.id===id)

// L'aperçu ne doit consommer ni tuile ni hasard, modifier le plateau, inscrire
// des décisions dans les tours, ni déclencher la moindre sauvegarde.
function snapshot(){
 return JSON.stringify([c.game.serialize(),c.game.board.version,c.turns,c.wishes,c.export(),saved,writes])
}
function play(q,r){
 const label='Île '+c.id+' · pose '+(c.game.placements+1)
 assert.equal(c.game.queue.remaining,[27,31,42][c.id-1]-c.game.placements,label)
 const before=structuredClone(c.wishes),state=snapshot()
 assert.deepEqual(c.wishPreview(0,0),[],label+' · hameau occupé')
 assert.deepEqual(c.wishPreview(99,99),[],label+' · hors plateau')
 assert.deepEqual(c.wishPreview(String(q),r),[],label+' · coordonnée invalide')
 const preview=c.wishPreview(q,r)
 assert.deepEqual(c.wishPreview(q,r),preview)
 assert.equal(snapshot(),state,label+' · aperçu sans mutation')
 assert.ok(c.place(q,r),label)
 assert.deepEqual(c.wishes.map(w=>w.id).sort(),[...ids].sort())
 const advances=[]
 for(const w of c.wishes){
  const old=before.find(v=>v.id===w.id)
  assert.ok(Number.isInteger(w.progress)&&w.progress>=0&&w.progress<=w.total,label)
  assert.equal(w.done,w.progress===w.total,label)
  assert.equal(typeof w.possible,'boolean')
  if(w.progress>old.progress)advances.push(w.id)
  if(old.done){
   assert.deepEqual(w.site,old.site,label+' · lieu inchangé')
   assert.equal(w.outcome,old.outcome,label+' · fête inchangée')
  }
 }
 assert.deepEqual([...preview].sort(),advances.sort(),label+' · aperçu et pose')
}
function checkWishes(schedule){
 const n=c.game.placements
 for(const id of ids){
  const w=wish(id)
  assert.equal(w.total,{simple:1,season:3,story:2}[id])
  const expected=schedule[id].filter(t=>n>=t)
  const label='Île '+c.id+' · '+id+' · pose '+n
  assert.deepEqual(w.turns,expected,label)
  assert.equal(w.progress,expected.length,label)
  assert.equal(w.possible,!(id==='season'&&c.id===3&&n>=17),label+' · faisabilité')
  if(id!=='story'||!w.done)assert.equal(w.outcome,null)
 }
}
function checkStory(outcome){
 const {site,outcome:actual}=wish('story')
 assert.equal(actual,outcome)
 assert.equal(c.game.board.get(site.q,site.r).family,'hamlet')
 const {q,r}=c.turns.at(-1)
 assert.ok(c.game.board.landNeighbors(q,r).some(([a,b])=>site.q===a&&site.r===b))
}
function finish(score){
 assert.equal(c.game.ended,true)
 assert.equal(c.game.score,score)
 assert.deepEqual(c.wishPreview(0,0),[])
 const state=structuredClone(c.wishes)
 if(c.pending)assert.ok(c.finish())
 assert.equal(c.data.plays[c.id],1)
 assert.equal(c.data.best[c.id],score)
 assert.deepEqual(c.wishes,state)
 const keys=['fusions','guide','moves','score','stampedAt']
 assert.ok(Number.isSafeInteger(c.run.stampedAt))
 keys.unshift('found')
 if(c.id===3){keys.splice(3,0,'harmony');assert.ok(Number.isInteger(c.run.harmony.percent))}
 assert.deepEqual(Object.keys(c.run).sort(),keys)
}

// L'Anse aux Lapins. Le champ guidé fait avancer deux vœux. La prairie
// estivale ne peut pas valider la troisième étape dès la saison du verger.
const anse={simple:[3],season:[3,7,14],story:[4,9]}
assert.ok(c.open(1))
for(const [i,p] of moves.entries()){
 const n=i+1
 if(n<=7)assert.deepEqual(c.target.slice(0,2),p)
 if(n===3){
  assert.ok(c.game.canPlace(0,1))
  assert.deepEqual(c.wishPreview(0,1),[]) // hors guide
 }
 if(n===8){
  assert.deepEqual(wish('story').options,['flowers','lights'])
  assert.equal(wish('story').offer,'flowers')
  assert.deepEqual(c.wishPreview(0,-1),['story']) // autre issue possible
  const previous=structuredClone(c.wishes)
  c=new Campaign(storage,false)
  assert.ok(c.open(1))
  assert.deepEqual(c.wishes,previous)
 }
 play(...p)
 checkWishes(anse)
 if(n===8)assert.equal(wish('story').offer,'lights')
 if(n===9)checkStory('lights')
 if(n===10||n===15){
  const before=structuredClone(c.wishes)
  const [id,q,r]=n===10?['observatory',0,0]:['castle',-1,1]
  assert.ok(c.fuse(id,q,r))
  assert.deepEqual(c.wishes,before)
  assert.equal(c.game.board.get(q,r).discovery,id)
 }
}
const lights=structuredClone(c.wishes)
finish(136+5+6)

// Le Gué des Roches. Le joueur saute une saison entre chaque étape.
// Seul le dernier verger vient fêter le second hameau.
const gue={simple:[1],season:[2,19,29],story:[13,31]}
assert.ok(c.open(2))
for(const p of gueRoute){
 play(...p)
 checkWishes(gue)
 if(c.game.placements===30)assert.deepEqual(wish('story').options,['flowers'])
}
checkStory('flowers')
assert.ok(c.pending)
const flowers=structuredClone(c.wishes)
const backup=c.export()
c=new Campaign(storage,false)
c.import(backup)
assert.ok(c.open(2))
assert.deepEqual(c.wishes,flowers)
finish(160)
for(const [id,state] of [[1,lights],[2,flowers]]){
 assert.ok(c.open(id,{memory:true}))
 assert.deepEqual(c.wishes,state)
 assert.deepEqual(c.wishPreview(0,0),[])
 assert.equal(c.data.plays[id],1)
}

// Les Trois Prés. Le premier verger est trop loin des forêts. L'autre
// arrivera après l'unique champ. L'étape 2 reste accessible, la 3 non.
const pres={simple:[1],season:[1,34],story:[2,8]}
assert.ok(c.open(3))
while(!c.game.ended){
 const n=c.game.placements+1
 let {q,r}=c.game.board.legalCells()[0]
 if(n===17){
  assert.equal(wish('season').possible,true)
  assert.ok(c.wishPreview(-2,2).includes('season'))
  q=-1;r=3
 }
 play(q,r)
 checkWishes(pres)
 if(n===8)checkStory('lights')
}
finish(185)

// V4.4.1 : les mêmes poses sans les fusions ni aucune donnée de vœux doivent
// reconstruire la fête et les étapes, sans bonus rétroactif.
const legacy={version:1,plays:{1:1},best:{1:136},stars:{1:3},seeds:6,
 runs:{},memories:{1:{moves,score:136,guide:true}}}
c.import(JSON.stringify(legacy))
assert.ok(c.open(1,{memory:true}))
assert.deepEqual(c.wishes,lights)
assert.equal(c.game.score,136)
assert.equal(c.game.board.get(0,0).discovery,undefined)
console.log('Vœux des trois îles, 100 aperçus et poses, deux fêtes, file épuisée, reprises et souvenirs OK')
