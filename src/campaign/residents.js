import {gorgeIslands} from '../data/gorge-islands.js'
import {highSails} from '../data/high-sails.js'
import {key,neighbors} from '../game/hex.js'
import {TileQueue} from '../game/queue.js'

// Une association, puis les trois étapes de la récolte. L'étape centrale
// doit toucher la famille de la première étape, sur n'importe quelle case.
const islands=[
 {pair:['field','hamlet'],crop:['field','orchard','meadow']},
 {pair:['water','rock'],crop:['meadow','field','orchard']},
 {pair:['forest','hamlet'],crop:['forest','orchard','field']},
 {pair:['marsh','water'],crop:['sand','water','orchard']},
 {pair:['sand','marsh'],crop:['orchard','field','water']},
 {pair:['meadow','forest'],crop:['rock','forest','hamlet']},
 {pair:['water','forest'],crop:['water','sand','orchard']},
 ...Object.values(highSails),
 ...Object.values(gorgeIslands)
]
const parties={meadow:'flowers',orchard:'flowers',forest:'lights',rock:'lights'}

export function remaining({queue:q,pendingOpening}){
 // Inclure les tuiles d'ouverture encore cachées. Le tirage du joueur,
 // son générateur et les compteurs des promesses restent intacts.
 const copy=new TileQueue(1,q.weights,0,q.visible),families=[]
 copy.restore(q.snapshot())
 copy.promettre(q.promesses)
 let i=0
 while(!copy.empty){
  const n=copy.list.length
  families.push(copy.take().family)
  if(n<=copy.visible&&i<pendingOpening.length&&copy.next)copy.remplacer(copy.list.length-1,pendingOpening[i++])
 }
 if(q.held)families.push(q.held.family)
 return families
}
function wish(id,total){
 return {id,total,progress:0,turns:[],done:false,outcome:null,site:null,possible:true}
}
function advance(w,n,site,outcome=null){
 w.turns.push(n)
 w.done=++w.progress===w.total
 if(w.done){w.site={q:site.q,r:site.r};w.outcome=outcome}
}

export function residents(c,candidate){
 const {game,turns,story:{def}}=c
 const {pair,crop}=islands[c.id-1],village=def.start.find(t=>t.family==='hamlet')
 const simple=wish('simple',1),season=wish('season',3),story=wish('story',2)
 const seasonOf=n=>Math.floor((n-1)/game.seasonLength)
 const map=new Map(def.start.map(t=>[key(t.q,t.r),t]))
 function record({q,r,tile:{family}},i){
  const n=i+1
  const adjacent=neighbors(q,r).map(p=>map.get(key(...p)))
  const beside=f=>adjacent.find(t=>t?.family===f)
  if(!simple.done&&family===pair[0]&&beside(pair[1]))
   advance(simple,n,beside('hamlet')||village)
  if(family===crop[season.progress]&&(!season.progress||seasonOf(n)>seasonOf(season.turns.at(-1)))
     &&(season.progress!==1||beside(crop[0])))advance(season,n,village)
  if(!story.progress&&family==='hamlet')advance(story,n)
  else if(story.progress===1&&n>=8&&parties[family]&&beside('hamlet'))
   advance(story,n,beside('hamlet'),parties[family])
  map.set(key(q,r),{q,r,family})
 }
 let edited=0
 function changes(n){
  const edits=game.cycle?.edits
  while(edits?.[edited]?.n===n){
   const t=edits[edited++]
   if(t.from)map.delete(t.from)
   map.set(key(t.q,t.r),t)
  }
 }
 changes(0)
 turns.forEach((t,i)=>{record(t,i);changes(i+1)})
 season.waiting=false
 story.options=[]
 story.offer=null
 const all=[simple,season,story]
 if(candidate){
  record(candidate,turns.length)
  return all.filter(w=>w.turns.at(-1)===turns.length+1)
 }
 if(all.every(w=>w.done))return all

 // Faisabilité individuelle à partir de la file réelle et des voisinages
 // encore ouverts. Un nouveau voisin peut aussi arriver avant la tuile visée.
 const future=remaining(game)
 const open=new Set()
 let pairFree=false
 for(const {q,r,family} of map.values()){
  for(const [x,y] of game.board.landNeighbors(q,r)){
   if(!game.board.isEmpty(x,y))continue
   open.add(family)
   if(!pairFree)pairFree=game.board.landNeighbors(x,y).some(p=>game.board.isEmpty(...p))
  }
 }
 const canTouch=(family,i)=>open.has(family)||pairFree&&future.slice(0,i).includes(family)
 simple.possible=simple.done||future.some((f,i)=>f===pair[0]&&canTouch(pair[1],i))
 let stage=season.progress,last=season.turns.at(-1)||0
 season.waiting=!!last&&!season.done&&seasonOf(last)===seasonOf(turns.length+1)
 for(const [i,f] of future.entries()){
  const n=turns.length+i+1
  if(f===crop[stage]&&seasonOf(n)>seasonOf(last)&&(stage!==1||canTouch(crop[0],i))){
   stage++;last=n
  }
 }
 season.possible=stage===season.total
 const second=story.progress?-1:future.indexOf('hamlet')
 if(!story.done&&(story.progress||second>=0)){
  for(const [i,f] of future.entries()){
   if(i>second&&turns.length+i+1>=8&&parties[f]&&canTouch('hamlet',i)&&!story.options.includes(parties[f]))
    story.options.push(parties[f])
   if(!i&&story.options.length)story.offer=parties[f]
  }
 }
 story.possible=story.done||!!story.options.length
 return all
}
