import {neighbors} from '../game/hex.js'
import {FreeBoard} from './free-island.js'
import {landscape} from './brindelune.js'
import {volumes} from './volumes.js'
import {remaining} from './residents.js'

export const seasons51=['Printemps','Été','Automne','Hiver']

// Une bifurcation ne garde que les gestes ayant précédé le premier tour
// de la saison. La réserve est reconstruite par les gestes du cycle. La
// dernière halte nocturne et le contenu du bilan appartiennent au futur.
export function branchRun(source,at){
 const run={guide:false,free:true,moves:source.moves.slice(0,at).map(p=>p.slice()),
  fusions:(source.fusions||[]).filter(f=>f.at<at).map(f=>({...f}))}
 if(source.house?.at<at){
  const {q,r,at:n}=source.house
  run.house={q,r,at:n}
 }
 if(source.cycle)run.cycle=source.cycle.filter(e=>e[0]<at).map(e=>structuredClone(e))
 if(source.breathAt!==undefined)run.breathAt=Math.min(source.breathAt,at)
 if(source.regional)run.regional=true
 if(source.intro!==undefined)run.intro=source.intro
 return run
}

// Conserver toutes les familles et au moins deux exemplaires de chacune
// lorsqu'ils existent. La nouvelle intention attire une ou deux graines
// excédentaires, sans toucher à la réserve ni changer le nombre de poses.
function accents(families,family){
 const counts=new Map()
 for(const f of families)counts.set(f,(counts.get(f)||0)+1)
 const changes=[]
 for(const start of families.length>=25?[1,Math.floor(families.length*.58)]:[1]){
  const i=families.findIndex((f,i)=>i>=start&&f!==family&&counts.get(f)>2&&!changes.includes(i))
  if(i<0)continue
  counts.set(families[i],counts.get(families[i])-1)
  changes.push(i)
 }
 return changes
}

export function accent(game,family){
 if(!family)return
 const q=game.queue
 const future=remaining(game)
 if(q.held)future.pop()
 const change=accents(future,family)
 // La main reste limitée à trois graines. Remplir uniquement la séquence
 // déterministe déjà gérée par takeTile, y compris les ouvertures imposées.
 for(const i of change){
  if(i<q.list.length)q.list[i]={...q.list[i],family,variant:1}
  else future[i]=family
 }
 if(change.some(i=>i>=q.list.length))game.pendingOpening=future.slice(q.list.length)
}

// Vérification constructive. Sur une copie locale du plateau, rapprocher
// les graines de l'intention et disperser les autres. Ne jamais annoncer
// une fin sur le seul comptage des graines (un groupe peut être enclavé).
export function witness(game,family){
 const board=new FreeBoard(game.board.total)
 for(const t of game.board.tiles.values())board.place(t.q,t.r,t)
 if(game.board.garden){
  const [q,r]=game.board.garden.split(',').map(Number)
  board.anchor({q,r})
 }
 const {endings}=volumes[game.def.id]
 const path=[]
 const order=remaining(game)
 const available=game.queue.held?order.slice(0,-1):order
 for(const i of accents(available,family))order[i]=family
 for(const f of order){
  const regions=new Map()
  for(const reg of board.regions(f))for(const t of reg.cells)regions.set(t,reg)
  let pick,high=-Infinity
  for(const cell of board.legalCells()){
   const {q,r}=cell,touch=neighbors(q,r).map(p=>board.get(...p))
   const groups=new Set(touch.map(t=>regions.get(t)).filter(Boolean))
   let n=0
   for(const g of groups)n+=g.size
   const near=touch.filter(t=>t?.family===family).length
   const rank=(f===family?n:-n)*100+(f===family?1:-1)*near-.03*(Math.abs(q)+Math.abs(r)+Math.abs(q+r))
   if(rank>high){high=rank;pick=cell}
  }
  if(!pick)return null
  board.place(pick.q,pick.r,{family:f})
  path.push([pick.q,pick.r])
 }
 return endings[landscape(board,endings).path].family===family?path:null
}
