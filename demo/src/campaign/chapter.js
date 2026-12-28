import {rescue} from './rescue.js'
import {attachVitality,recordVitality} from './vitality.js'
import {press} from './seals.js'
import {needsHistory,readWonders,recordBoard,prepareWonders} from './wonders.js'
import {readNature} from './nature-log.js'
import {readTravellers,archiveLandscape} from './travellers.js'
import {branchRun,accent,witness} from './alternate.js'
import {stage,learned,knows,previous,milestone} from './learning.js'
import {startCycle,grow,act} from './cycle.js'
import {locks,readLock,moveLock,matches,awakened,turn,solved} from './locks.js'
import {FreeBoard} from './free-island.js'
import {travelMail,deliver} from './letters.js'
import {volumes} from './volumes.js'
import {hasSecret,checkedPicks,emptyBook,readBook,remember,tale} from './brindelune.js'
// Le chapitre est la seule porte d'entrée publique. Les autres définitions
// sont conservées dans data pour pouvoir étendre la campagne sans la renuméroter.
import {residents} from './residents.js'
import { recipes, discoveries, build } from './discoveries.js'
import { Island } from '../game/island.js'
import { campaignIsland, islandOptions, unlockedUpTo } from '../data/campaign.js'
import { STORY } from '../data/story.js'
import { computeLinks } from '../game/paths.js'
import { BALANCE } from '../data/balance.js'
import { SEASONS } from '../data/tiles.js'

export const SAVE_KEY = 'cent-saisons-demo.campaign.v1'
export const chapter = Object.keys(volumes).map(id=>{
 const def=campaignIsland(Number(id))
 return {def,...STORY.islands[def.story]}
})
const blank=()=>({version:1,regional:true,learned:0,plays:{},best:{},stars:{},runs:{},memories:{},discovered:[],seeds:0,book:emptyBook(),books:Object.fromEntries(chapter.slice(1).map(({def})=>[def.id,emptyBook()]))})
const volume=(data,id)=>id===1?data.book:data.books[id]
const steps=[
 [1,0,'Touche le point doré pour voir le reflet, puis à nouveau pour poser.'],
 [2,0,'Place la forêt entre la roche et la prairie pour profiter des deux voisinages.'],
 [-1,0,'Un champ près du hameau rapporte deux points.'],
 [-1,1,'Le nouveau hameau touche à la fois le champ et le village.'],
 [1,-1,'Place l’eau au pied de la montagne. Une deuxième tuile d’eau pourra prolonger la source en rivière.'],
 [0,1,'Ce champ termine le printemps. Les saisons changent toutes les six poses ici.'],
 [1,1,'En été, l’eau protège ta prairie. Le verger va fermer sa région et te donner une prime.']
]
const freeTips={
 1:'La forêt protège la prairie pendant les étés secs.',
 4:'Place l’eau près du hameau. Une montagne pourra alimenter la source.',
 6:'Le verger touche la forêt. Regarde entre les branches pour y trouver un objet.'
}
const freeSteps=steps.map(([q,r,tip],i)=>[q,r,freeTips[i]||tip])
// Chaque partie porte sa règle de côte. Les anciennes sauvegardes n’ont pas
// ce champ et se rejouent avec leur masque, leurs terrains et leurs points.
function definition(id,free){
 const def=chapter[id-1].def
 if(!free||def.free)return def
 const poses=Math.round(def.cells*def.tilesRatio)-def.start.length
 const start=def.start.slice(0,1)
 // Rocambre doit offrir une source dès la première tuile d’eau.
 if(id===2)start.push({q:-1,r:0,family:'rock'})
 if(id===3)start.push({q:1,r:-1,family:'ruins'})
 return {...def,cells:poses+start.length,tilesRatio:1,ensure:[],start}
}
function createRun(id,free){
 const def=definition(id,free)
 const options=islandOptions(def)
 return new Island(def,free?{...options,board:new FreeBoard(def.cells)}:options)
}
// La file est déterministe. Les coordonnées reconstituent la pose, puis les
// décisions volontaires du même tour sont rejouées dans l'ordre du carnet.
function play(game,q,r){
 const tile=game.current
 if(!Number.isInteger(q)||!Number.isInteger(r)||!game.canPlace(q,r))throw Error('Pose invalide')
 const s=SEASONS.indexOf(game.season),before=game.score,previous=[...game.fauna.values()]
 game.lastEvents.length=0
 const result=game.place(q,r)
 const change=game.lastEvents.find(e=>e.type==='season')
 if(game.cycle)grow(game,q,r,tile,SEASONS[s],change)
 const seasonEvents=change?[...change.events]:[]
 const extra=game.score-before-result.total
 if(change){
  for(const path of computeLinks(game.board).links){
   const [q,r]=path.cells[Math.floor(path.cells.length/2)].split(',').map(Number)
   seasonEvents.push({q,r,type:'path',pts:BALANCE.points.pathSeason})
  }
  if(change.faunaBonus)seasonEvents.push({q,r,type:'fauna',pts:change.faunaBonus*BALANCE.points.faunaSeason})
  const diff=extra-seasonEvents.reduce((n,e)=>n+(e.pts||0),0)
  if(diff)seasonEvents.push({q,r,type:'Saison',pts:diff})
  for(const e of seasonEvents)if(!Number.isFinite(e.q+e.r))Object.assign(e,{q,r})
 }
 return {q,r,s,tile,previous,result,extra,seasonEvents,to:change?SEASONS.indexOf(game.season):null}
}
function rebuild(id,{breathAt,moves,fusions:choices=[],house,free,cycle,guide,intro,regional,branch},observe){
 if(branch!==undefined&&(!free||guide||!Number.isInteger(branch?.season)||branch.season<0||branch.season>3||
   branch.family!==null&&!volumes[id].endings.some(e=>e.family===branch.family)))throw Error('Chemin du souvenir invalide')
 if(!Array.isArray(choices)||choices.length>recipes.length)throw Error('Carnet invalide')
 const game=createRun(id,free),turns=[],fusions=[]
 if(breathAt!==undefined){
  if(!Number.isInteger(breathAt)||breathAt<0||breathAt>moves.length)throw Error('Éveil invalide')
  attachVitality(game,{breathAt})
 }
 const fork=branch&&branch.season*game.seasonLength
 if(fork>moves.length)throw Error('Saison du souvenir invalide')
 if(fork===0)accent(game,branch.family)
 let index=0
 if(cycle!==undefined){
  if(!free||!Array.isArray(cycle)||cycle.length>4*(moves.length+1))throw Error('Cycle invalide')
  if(intro!==undefined&&(!Number.isInteger(intro)||intro<0||intro>=(regional?stage.harmony:previous.length-1)))throw Error('Étape du guide invalide')
  startCycle(game,intro,regional)
 }
 // Une construction, un jardin et un pouvoir peuvent partager le même tour.
 function decisions(){
  while(cycle?.[index]?.[0]===game.placements){
   const [,kind,args,built,anchored]=cycle[index]
   if(built!==fusions.length||anchored!==!!game.board.garden)break
   if(guide&&game.placements<steps.length||typeof kind!=='string'||!Array.isArray(args)||args.length>4||
    !act(game,anchored?{q:house.q,r:house.r}:null,kind,...args))throw Error('Choix de saison invalide')
   if(game.breathAt!=null)recordVitality(game)
   index++
  }
 }
 function anchor(){
  if(!game.board.anchor||game.board.garden||house?.at!==game.placements)return
  // Si une fusion précède le pouvoir puis le jardin dans ce tour,
  // attendre sa résolution avant de réserver la case du monument.
  const next=cycle?.[index]
  if(next?.[0]===game.placements&&!next[4])return
  if(!game.board.canPlace(house.q,house.r))throw Error(id===1?'Maison de Brindelune invalide':'Monument invalide')
  game.board.anchor(house)
 }
 decisions();anchor();decisions()
 for(const [q,r] of moves){
  turns.push(play(game,q,r))
  if(game.placements===fork)accent(game,branch.family)
  if(observe&&!game.inSeason&&game.placements<=3*game.seasonLength)observe(game)
  decisions();anchor();decisions()
  while(choices[fusions.length]?.at===game.placements){
   const f=choices[fusions.length]
   if(!knows(game,'build')||!build(game,fusions,f.id,f.q,f.r))throw Error('Fusion impossible')
   decisions();anchor();decisions()
  }
 }
 if(cycle&&house&&!game.board.garden)throw Error('Jardin invalide')
 if(index!==(cycle?.length||0))throw Error('Tour de saison invalide')
 if(fusions.length!==choices.length)throw Error('Tour de fusion invalide')
 return {game,turns,fusions}
}
function available(game,fusions){
 return knows(game,'build')&&discoveries(game.board,fusions).some(d=>d.sites.some(s=>!s.missing.length))
}
function decode(raw,discover,recovered){
 const value=JSON.parse(raw),out=blank(),landscapes=new Map()
 const history=discover&&value&&needsHistory(value)?new Map():null
 if(value?.version!==1||!Number.isSafeInteger(value.seeds)||value.seeds<0)throw Error('Sauvegarde incompatible')
 if(value.alternates!==undefined){
  if(!value.alternates||typeof value.alternates!=='object'||Array.isArray(value.alternates)||
     Object.keys(value.alternates).some(id=>!Object.hasOwn(volumes,id)))throw Error('Variantes incompatibles')
  out.alternates={}
 }
 if(value.heritage!==undefined){
  if(!value.heritage||typeof value.heritage!=='object'||Array.isArray(value.heritage)||
    Object.keys(value.heritage).some(id=>!Object.hasOwn(volumes,id)))throw Error('Archives incompatibles')
  out.heritage={}
 }
 for(const k of ['plays','best','stars','runs','memories']){
  if(!value[k]||typeof value[k]!=='object'||Array.isArray(value[k])||
    Object.keys(value[k]).some(id=>!chapter.some(s=>String(s.def.id)===id)))throw Error('Chapitre incompatible')
 }
 // Une ancienne partie garde toutes ses commandes et son historique de décisions.
 if(value.learned===undefined){
  if(value.usedPocket||value.sawSeason||Object.keys(value.plays).length||
     Object.values(value.runs).some(r=>r?.moves?.length))out.learned=stage.harmony
 }else{
  if(!Number.isInteger(value.learned)||value.learned<0||value.learned>(value.regional?stage.harmony:previous.length-1))throw Error('Progression du guide invalide')
  out.learned=value.regional?value.learned:previous[value.learned]
 }
 out.book=readBook(value.book)
 if(value.books!==undefined&&(!value.books||typeof value.books!=='object'||Array.isArray(value.books)||
   Object.keys(value.books).some(id=>!Object.hasOwn(out.books,id))))throw Error('Bibliothèque invalide')
 out.seeds=value.seeds
 if(value.discovered!==undefined){
  const ids=value.discovered
  if(!Array.isArray(ids)||ids.length>recipes.length||new Set(ids).size!==ids.length||
     ids.some(id=>!recipes.some(r=>r.id===id)))throw Error('Découverte invalide')
  out.discovered=ids
 }
 for(const {def:{id}} of chapter){
  const unlocked=id<=unlockedUpTo(out)
  if(id>1){
   out.books[id]=readBook(value.books?.[id],volumes[id])
   const b=out.books[id]
   if(locks[id]&&b.count)b.lock=readLock(id,value.books[id].lock,b.items.length,volumes[id].objects.map(o=>b.items.includes(o.id)))
   else if(value.books?.[id]?.lock!==undefined)throw Error('Coffret inattendu')
   if(!unlocked&&out.books[id].count)throw Error('Livre indisponible')
  }
  const book=volume(out,id)
  for(const k of ['plays','best','stars']){
   const n=value[k][id]??0
   if(!Number.isSafeInteger(n)||n<0||k==='stars'&&n>3)throw Error('Résultat invalide')
   if(n||Object.hasOwn(value[k],id))out[k][id]=n
  }
  for(const k of ['runs','memories','alternates','heritage']){
   const run=value[k]?.[id]
   if(!run)continue
   if(run.free!==undefined&&run.free!==true||chapter[id-1].def.free&&!run.free)throw Error('Forme d’île invalide')
   const def=definition(id,!!run.free)
   if(!unlocked||!Array.isArray(run.moves)||run.moves.length>Math.round(def.cells*def.tilesRatio)-def.start.length||typeof run.guide!=='boolean')throw Error('Île invalide')
   if(run.guide&&(id!==1||run.moves.slice(0,steps.length).some(([q,r],i)=>steps[i][0]!==q||steps[i][1]!==r)))throw Error('Parcours invalide')
   if(run.branch!==undefined?(k==='memories'||k==='heritage'||!out.plays[id]):k==='alternates')throw Error('Variante sans souvenir')
   const {game,fusions,turns}=rebuild(id,run)
   // Un dernier choix en attente n'a encore rapporté aucune récompense.
   if(run.pending!==undefined&&(run.pending!==true||k!=='runs'||
      !(fusions.some(f=>f.at===game.placements)||available(game,fusions)||
        canCompleteCollection(book,game,id))))throw Error('Dernier tour invalide')
   if(game.score!==run.score||game.ended!==(k!=='runs'||!!run.pending))throw Error('Partie incompatible')
   out[k][id]={moves:run.moves.map(([q,r])=>[q,r]),score:game.score,guide:run.guide,fusions}
   if(k==='runs'&&typeof run.lessons==='boolean')out[k][id].lessons=run.lessons
   if(run.breathAt!==undefined)out[k][id].breathAt=run.breathAt
   if(k!=='runs'&&(game.breathAt!==undefined||id===3&&run.harmony)){
    game.breathView=true
    out[k][id].harmony=recordVitality(game)
   }
   if(run.branch)out[k][id].branch={season:run.branch.season,family:run.branch.family}
   if(run.cycle)out[k][id].cycle=run.cycle
   if(run.cycle&&run.regional===true)out[k][id].regional=true
   // Une ancienne transmission reste visible au survol de Plumepré et d’Encremer.
   if((k==='memories'||k==='heritage')&&run.bequest===true&&
      (id===3||id===7||id===16||id===17||id===18||id<chapter.length&&milestone(id+1,0)>milestone(id,game.placements)))out[k][id].bequest=true
   if(run.cycle&&run.intro!==undefined)out[k][id].intro=run.intro
   if(value.learned===undefined&&!out.learned&&id===1&&run.cycle&&!run.moves.length&&!run.cycle.length&&!run.house)Object.assign(out[k][id],{intro:0,regional:true})
   if(run.free)out[k][id].free=true
   {
    const state=tale(game,k!=='runs',volumes[id])
    const picked=checkedPicks(run.picked,state)
    // Seule la V4.8 rangeait automatiquement les objets en cours de partie.
    // Ne pas ramasser à la migration ceux que cette version n’avait pas encore révélés.
    const legacyAt={key:7,shutter:12,seed:18}
    const collected=id===1&&value.book?.read===undefined
     ?state.items.filter(o=>game.placements>=legacyAt[o.id]).map(o=>o.id):picked
    if(k!=='heritage')remember(book,state,locks[id]?state.items.map(o=>o.id):collected)
    if(locks[id])book.lock??=readLock(id,undefined,book.items.length)
    if(k==='runs'&&picked.length)out[k][id].picked=picked
    if(k!=='runs'&&run.found!==undefined)out[k][id].found=checkedPicks(run.found,state)
   }
   if(run.house!==undefined){
    // Avant la V4.9.3, seule la dernière case du souvenir était possible.
    const legacy=id===1&&run.house===true&&k==='memories'&&hasSecret(out.book)
    const {q,r,at}=(legacy?{...game.board.legalCells()[0],at:game.placements}:run.house)||{}
    if(!awakened(book)||book.items.length!==volumes[id].objects.length||![q,r,at].every(Number.isInteger)||
       at<0||at>game.placements||run.guide&&at<steps.length||
       !game.board.isEmpty(q,r)||!run.cycle&&!rebuild(id,{moves:run.moves.slice(0,at),free:run.free}).game.board.canPlace(q,r))
     throw Error(id===1?'Maison de Brindelune invalide':'Monument invalide')
    out[k][id].house={q,r,at}
    const stop=run.house.rest
    if(stop!==undefined){
     if(id!==1)throw Error('Halte inattendue')
     const {q:x,r:z,day,side}=stop||{}
     const home=x===q&&z===r
     if(![x,z,day].every(Number.isSafeInteger)||day<1||day>1e9||
        !home&&!['meadow','hill','forest','heath','sand','orchard','water','field','marsh'].includes(game.board.get(x,z)?.family)||
        side!==undefined&&(!home||![1,-1].includes(side)))throw Error('Halte de la maison invalide')
     const record=out[k][id].house.rest=side?{q:x,r:z,day,side}:{q:x,r:z,day}
     if(stop.visits!==undefined){
      const seen=new Set()
      if(!Array.isArray(stop.visits)||stop.visits.length>game.board.tiles.size+1)throw Error('Haltes invalides')
      record.visits=stop.visits.map(pair=>{
       if(!Array.isArray(pair)||pair.length!==2||!pair.every(Number.isSafeInteger)||
          !(pair[0]===q&&pair[1]===r)&&!game.board.get(...pair)||seen.has(pair.join()))throw Error('Halte invalide')
       seen.add(pair.join())
       return pair
      })
     }
     if(k!=='heritage')travelMail(out.book,game.board,out[k][id].house,k!=='runs')
    }
   }
   if(k==='heritage'&&game.score>(out.best[id]||0))throw Error('Archive invalide')
   if(run.pending)out[k][id].pending=true
   for(const {id} of fusions)if(!out.discovered.includes(id))out.discovered.push(id)
   if(Number.isFinite(run.hour)&&run.hour>=0&&run.hour<24)out[k][id].hour=run.hour
   if(k!=='runs')press(out,out[k][id],game,run.stampedAt,value.impressions?.[id])
   cacheSurvey(id,out[k][id],game)
   if(history)recordBoard(game,turns,(n,i)=>{if(!history.has(n))history.set(n,i)})
   if(k==='heritage'||k==='memories'&&value.travellers?.sites?.[id])landscapes.set(out[k][id],game.board)
  }
  if(out.plays[id]&&value.harmonies?.[id]===true)(out.harmonies??={})[id]=true
  if(Boolean(out.plays[id])!==Boolean(out.memories[id]))throw Error('Souvenir manquant')
  if((out.best[id]||out.stars[id])&&!out.plays[id])throw Error('Record isolé')
  if(out.memories[id]&&out.memories[id].score>(out.best[id]||0))throw Error('Record invalide')
 }
 if(out.plays[3])out.vitality=true
 readTravellers(value,out,run=>landscapes.get(run))
 // Une sauvegarde de la démo peut arriver juste après sa dernière île.
 out.learned=Math.max(out.learned,milestone(Math.min(chapter.length,unlockedUpTo(out)),0))
 // -1 pour le crayon, 0 pour une visite, puis le numéro de restauration.
 for(const {def:{id}} of chapter){
  const n=value.ink?.[id]
  if(Number.isSafeInteger(n)&&n>=-1&&n<=(out.plays[id]||0)&&
     (n===-1?id<=unlockedUpTo(out):out.runs[id]||out.memories[id])){
   out.ink??={};out.ink[id]=n
  }
 }
 if(value.prologue===true)out.prologue=true
 // Les anciens boutons « Passer » et « Masquer » écrivaient le même
 // drapeau global. Ne le reprendre que sur le premier débarquement en cours.
 if(value.guideOff===true&&out.runs[1]&&!out.plays[1])out.guideOff=true
 if(value.skipLanding===true)out.skipLanding=true
 if(value.harmonyExplained===true)out.harmonyExplained=true
 if(value.treeMet===true)out.treeMet=true
 if(value.sawSeason===true)out.sawSeason=true
 if(value.usedPocket===true)out.usedPocket=true
 if(Number.isInteger(value.lastRestored)&&out.memories[value.lastRestored])out.lastRestored=value.lastRestored
 if(Number.isInteger(value.port)&&(out.runs[value.port]||out.memories[value.port]))out.port=value.port
 if(value.nature)out.nature=readNature(value.nature,out,chapter.length)
 const stamps=readWonders(value,out,chapter.length,history)
 if(recovered)recovered.push(...stamps)
 return out
}
// La validation a déjà reconstruit chaque plateau. Réutiliser ses coordonnées
// pour le dessin et la miniature, sans conserver les moteurs ni modifier la sauvegarde.
const surveys=new WeakMap()
function cacheSurvey(id,run,game){
 const tiles=[...game.board.tiles.values()].map(({q,r,family})=>({q,r,family}))
 if(run.house)tiles.push({q:run.house.q,r:run.house.r,family:volumes[id].cover})
 surveys.set(run,{id,count:run.moves.length,house:run.house,tiles})
 return tiles
}
export function survey(id,run){
 const cached=surveys.get(run)
 if(cached?.id===id&&cached.count===run.moves.length&&cached.house===run.house)return cached.tiles
 return cacheSurvey(id,run,rebuild(id,run).game)
}
function canCompleteCollection(book,game,id){
 return new Set([...book.items,...tale(game,false,volumes[id]).items.map(o=>o.id)]).size===volumes[id].objects.length
}
// Le jardin évolue si la joueuse ou le joueur construit autour de la maison.
function siteAt(board,q,r,placed=false){
 if(!Number.isInteger(q)||!Number.isInteger(r)||(!placed&&!board.canPlace(q,r)))return null
 const families=board.landNeighbors(q,r).map(p=>board.get(...p)?.family)
 const garden=families.includes('water')?'water':families.includes('hamlet')?'village':
  families.some(f=>f==='forest'||f==='orchard')?'wood':families.includes('rock')?'rock':'meadow'
 return {q,r,garden}
}
export class Campaign {
 constructor(storage,free=true,discover=false){
  if(discover)this.discoverWonders=true
  this.recoveredWonders=[]
  this.free=free
  this.data=blank()
  let opening
  try{
   this.storage=storage||window.localStorage
   const raw=this.storage.getItem(SAVE_KEY)
   if(raw)this.data=decode(raw,discover,this.recoveredWonders)
   if(raw)opening=this.export()
  }catch{this.blocked=true}
  this.rescue=rescue(SAVE_KEY,opening)
 }
 bookFor(id){return volume(this.data,id)}
 get book(){return this.bookFor(this.id)}
 get volume(){return volumes[this.id]}
 get tale(){return this.game?tale(this.game,this.memory,this.volume):null}
 settleHouse(record,hour){
  if(this.archive)return
  this.run.house.rest=record
  this.run.hour=hour
  travelMail(this.data.book,this.game.board,this.run.house,this.memory)
  this.save()
 }
 houseSecret(id){
  if(this.archive||this.id!==1||!this.run?.house||!['bird','stitch'].includes(id)||!deliver(this.data.book,id))return false
  this.save()
  return true
 }
 get legend(){
  const h=this.run?.house
  return h?{...siteAt(this.game.board,h.q,h.r,true),placed:true}:null
 }
 get canBuildHouse(){
  return !!this.run&&!this.memory&&!this.blocked&&this.data.runs[this.id]===this.run&&
   !this.run.house&&!this.target&&awakened(this.book)&&this.book.items.length===this.volume.objects.length
 }
 houseSite(q,r){
  return this.canBuildHouse?siteAt(this.game.board,q,r):null
 }
 placeHouse(q,r){
  if(!this.houseSite(q,r))return false
  // Réserver la case sans altérer la file, les points ni les régions du plateau.
  this.run.house={q,r,at:this.game.placements}
  this.save()
  if(this.failed){delete this.run.house;return false}
  this.game.board.anchor?.(this.run.house)
  return true
 }
 // Les positions sont conservées au niveau du livre, y compris si l’on
 // recommence l’île ou si l’on ouvre un coffre depuis les collections.
 chestIndex(id=this.id){
  const b=this.bookFor(id)
  if(!b?.lock?.pieces)return -1
  const unfinished=volumes[id].objects.map((o,i)=>b.items.includes(o.id)&&!solved(id,b.lock,i))
  const held=unfinished.findIndex((available,i)=>available&&b.lock.pieces[i])
  return held<0?unfinished.indexOf(true):held
 }
 takeChest(id,slot){
  const b=this.bookFor(id),cfg=locks[id]?.chests?.[slot]
  if(this.blocked||!cfg||!Number.isInteger(slot)||!b?.lock?.pieces||!b.items.includes(volumes[id].objects[slot].id))return false
  if(b.lock.pieces[slot])return true
  return this.recordChest(id,slot,cfg.start.slice())
 }
 recordChest(id,slot,pos){
  const b=this.bookFor(id),old=b.lock
  const pieces=old.pieces.slice()
  pieces[slot]=pos
  b.lock={pieces,open:pieces.every((v,i)=>v&&matches(v,locks[id].chests[i].goal))}
  this.save()
  if(this.failed)b.lock=old
  return !this.failed
 }
 get puzzleReady(){
  if(locks[this.id]?.chests)return !!this.run&&!this.memory&&!this.blocked&&this.chestIndex()>=0
  return !!this.run&&!this.memory&&!this.blocked&&this.book.lock?.open===false&&this.book.items.length===3
 }
 resetLock(id,slot){
  const b=this.bookFor(id)
  if(locks[id]?.chests){
   if(this.blocked||!Number.isInteger(slot)||!b.lock?.pieces[slot]||solved(id,b.lock,slot))return false
   return this.recordChest(id,slot,locks[id].chests[slot].start.slice())
  }
  if(this.blocked||!locks[id]||b?.items.length!==3||b.lock?.open!==false)return false
  const old=b.lock
  b.lock={open:false,pos:locks[id].start.slice()}
  this.save()
  if(this.failed)b.lock=old
  return !this.failed
 }
 movePiece(id,key,step,slot){
  const b=this.bookFor(id)
  if(locks[id]?.chests){
   if(this.blocked||!Number.isInteger(slot)||!b.lock?.pieces[slot]||solved(id,b.lock,slot))return false
   const cfg=locks[id].chests[slot],pos=b.lock.pieces[slot],next=turn(cfg,pos,key,step)
   return !matches(next,pos)&&this.recordChest(id,slot,next)
  }
  if(this.blocked||!locks[id]||b?.items.length!==3||b.lock?.open!==false)return false
  const old=b.lock,pos=moveLock(id,old.pos,key,step)
  if(matches(pos,old.pos))return false
  b.lock={pos,open:matches(pos,locks[id].goal)}
  this.save()
  if(this.failed){b.lock=old;return false}
  return true
 }
 // Un coffre découvert mais non ramassé ne flotte que sur un site réel.
 get markers(){
  if(!locks[this.id])return this.waitingItems
  if(this.memory||this.book.lock?.open||!this.book.items.length)return []
  if(locks[this.id].loom||locks[this.id].echo)return this.tale.items.filter(o=>this.book.items.includes(o.id))
  return this.tale.items.flatMap(o=>{
   const slot=this.volume.objects.findIndex(v=>v.id===o.id)
   return this.book.lock.pieces[slot]?[]:[{...o,slot,stage:slot+1}]
  })
 }
 recordSeals(){
  const state=this.tale
  if(locks[this.id]){
   this.book.lock??=readLock(this.id,undefined,this.book.items.length)
   for(const o of state.items)if(!this.book.items.includes(o.id))(this.run.picked??=[]).push(o.id)
  }
  remember(this.book,state,this.run.picked)
 }
 get waitingItems(){
  // Le Livre couvre toutes les tentatives, y compris les objets rangés au bilan.
  if(!this.game||this.memory||locks[this.id])return []
  return this.tale.items.filter(o=>!this.book.items.includes(o.id))
 }
 collect(id){
  if(!this.waitingItems.some(o=>o.id===id))return false
  this.run.picked??=[]
  this.run.picked.push(id)
  remember(this.book,this.tale,this.run.picked)
  this.save()
  return true
 }
 markRead(i,id=this.id){
  const b=this.bookFor(id)
  if(!Number.isInteger(i)||i<0||i>=b.count||b.read.includes(i))return
  b.read.push(i);this.save()
 }
 get limit(){return Math.min(chapter.length,unlockedUpTo(this.data))}
 knows(key){return knows(this.game,key)}
 get target(){return this.run?.guide&&(this.run.free?freeSteps:steps)[this.game.placements]||null}
 get pending(){return !!this.run?.pending}
 get wishes(){return this.game?residents(this):[]}
 previewResidents(q,r){
  if(!this.game||!this.knows('wishes')||this.memory||!Number.isInteger(q)||!Number.isInteger(r)||!this.allowed(q,r))return []
  return residents(this,{q,r,tile:this.game.current})
 }
 wishPreview(q,r){return this.previewResidents(q,r).map(w=>w.id)}
 get discoveries(){return this.knows('build')?discoveries(this.game.board,this.run.fusions):[]}
 get story(){
  const story=chapter[this.id-1]
  return {...story,def:this.game.def}
 }
 resumable(id,restart){
  const run=this.data.runs[id]
  // Une introduction déjà ouverte sans pose ni jardin ne fixe pas la côte.
  if(restart||this.free&&run&&!run.cycle&&!run.moves.length&&!run.house)return
  return run
 }
 setup(id,restart=false){
  const run=this.resumable(id,restart)
  const free=run?!!run.free:this.free||!!chapter[id-1].def.free
  const def=definition(id,free)
  return {def,free,poses:Math.round(def.cells*def.tilesRatio)-def.start.length}
 }
 get earned(){return this.game.thresholds.filter(n=>n<=this.game.score).length}
 // Une seule reconstruction par consultation, au lieu de quatre parties.
 // La campagne d'origine ne change ni pendant le choix ni pendant l'essai.
 branches(id){
  const source=this.data.memories[id]
  if(!source||this.data.runs[id])return []
  const rows=[]
  const note=game=>rows.push({
   season:game.placements/game.seasonLength,
   seeds:game.queue.remaining,
   families:volumes[id].endings.filter(e=>witness(game,e.family)).map(e=>e.family)
  })
  const spring=createRun(id,true)
  note(spring)
  if(source.free)rebuild(id,branchRun(source,3*spring.seasonLength),note)
  return rows
 }
 open(id,{restart=false,memory=false,branch,alternate=false,archive=false}={}){
  if(!Number.isInteger(id)||id<1||id>this.limit)return false
  if(archive&&(alternate||branch||restart))return false
  if(alternate||archive)memory=true
  let run=memory?(alternate?this.data.alternates?.[id]:this.data.memories[id]):this.resumable(id,restart)
  if(archive)run=this.data.heritage?.[id]
  if(branch!==undefined){
   const source=this.data.memories[id]
   if(!source||run||memory||restart||this.blocked||!Number.isInteger(branch?.season)||
      branch.season<0||branch.season>3||branch.season&&!source.free||
      branch.family!==null&&!volumes[id].endings.some(e=>e.family===branch.family))return false
   const at=branch.season*chapter[id-1].def.seasonLength
   run=at?branchRun(source,at):{moves:[],fusions:[],cycle:[],free:true,guide:false,regional:true}
   if(!at&&this.data.learned<stage.harmony)run.intro=this.data.learned
   run.branch={season:branch.season,family:branch.family}
  }
  if(memory&&(!run||restart))return false
  if(!run||restart){
   if(id===1&&restart){
    delete this.data.skipLanding
    delete this.data.guideOff
   }
   run={moves:[],fusions:[],score:0,guide:id===1&&!this.data.plays[1]&&!this.data.guideOff&&!this.data.skipLanding}
   if(this.free||chapter[id-1].def.free){
    run.free=true;run.cycle=[];run.regional=true
    if((!this.developer||this.tutorialTrial)&&this.data.learned<stage.harmony)run.intro=this.data.learned
   }
  }
  const awake=!!this.data.plays[3]||id>=4
  // Sceller les points déjà attribués. Les anciennes parties ne profitent
  // du multiplicateur qu'à partir de la première nouvelle pose.
  if(awake&&!memory&&run.breathAt===undefined)run.breathAt=run.moves.length
  const {game,turns}=rebuild(id,run)
  if(awake)game.breathView=true
  if(branch)run.score=game.score
  Object.assign(this,{id,run,game,turns,memory,archive})
  if(!archive)this.recordSeals()
  // Ouvrir une sauvegarde antérieure ne doit pas la réécrire avant le premier changement.
  if(!memory&&this.data.runs[id]!==run){this.data.runs[id]=run;this.save()}
  return true
 }
 act(kind,...args){
  const {game,run}=this
  if(!run?.cycle||this.memory||this.target||this.blocked||this.data.runs[this.id]!==run)return false
  if(!act(game,run.house,kind,...args))return false
  recordVitality(game)
  run.cycle.push([game.placements,kind,args,run.fusions.length,!!run.house])
  if(kind==='keep'||kind==='release')this.data.usedPocket=true
  else this.data.sawSeason=true
  surveys.delete(run)
  this.recordSeals()
  this.save()
  return true
 }
 skip(){this.run.guide=false;this.save()}
 setLessons(enabled){
  const {run,data,id,game}=this
  if(!game?.cycle||this.memory||game.ended||this.blocked)return
  delete data.guideOff
  if(id===1)delete data.skipLanding
  run.lessons=enabled
  // Reprendre le point doré seulement si toutes les poses le permettent.
  // Une bifurcation ou un choix de saison doit rester libre et rechargeable.
  if(id===1&&game.placements<steps.length){
   run.guide=enabled&&!data.plays[1]&&!run.branch&&!run.house&&!run.cycle.length&&
    run.moves.every(([q,r],i)=>steps[i][0]===q&&steps[i][1]===r)
  }
  this.save()
 }
 allowed(q,r){
  const t=this.target,h=this.run.house
  return !(h&&h.q===q&&h.r===r)&&(!t||q===t[0]&&r===t[1])&&this.game.canPlace(q,r)
 }
 // Une seule reprise en mémoire. Les pouvoirs, trouvailles et étapes du récit
 // invalident le retour. Le plateau et les points sont reconstruits ensemble.
 get mayUndo(){
  const m=this.lastSeed
  return !!m&&m.game===this.game&&!this.game.ended&&!this.memory&&!this.blocked&&
   !this.run.house&&this.run===this.data.runs[this.id]&&this.undoGuard()===m.after
 }
 undoGuard(){
  const {hour,lessons,...rest}=this.run
  return JSON.stringify([rest,this.book.items,this.book.count,this.book.lock])
 }
 undoSeed(){
  if(!this.mayUndo)return false
  const run=this.lastSeed.before
  if(this.run.lessons!==undefined)run.lessons=this.run.lessons
  const {game,turns}=rebuild(this.id,run)
  this.lastSeed=null
  this.run=this.data.runs[this.id]=run
  Object.assign(this,{game,turns})
  this.save()
  return true
 }
 place(q,r){
  if(!this.allowed(q,r))return null
  const before=this.run.cycle&&!this.target&&!this.run.house&&this.game.inSeason+1<this.game.seasonLength?structuredClone(this.run):null
  this.lastSeed=null
  const oldCount=this.book.count
  const {game,run}=this,turn=play(game,q,r)
  this.turns.push(turn);run.moves.push([q,r]);run.score=game.score
  this.recordSeals()
  if(before&&!game.ended&&oldCount===this.book.count&&
    (before.picked?.length||0)===(run.picked?.length||0)){
   this.lastSeed={before,game,after:this.undoGuard()}
  }
  if(game.ended){
   run.pending=true
   if(!available(game,run.fusions)&&(run.house||!canCompleteCollection(this.book,game,this.id))){this.finish();return turn}
  }
  this.save()
  return turn
 }
 fuse(id,q,r){
  const {game,run,data}=this
  if(this.memory||data.runs[this.id]!==run||!game||!this.knows('build')||!build(game,run.fusions,id,q,r))return false
  run.score=game.score
  if(!data.discovered.includes(id))data.discovered.push(id)
  this.save()
  return true
 }
 finish(){
  const {game,run,id,data}=this
  if(!this.pending||data.runs[id]!==run||!game.ended)return false
  // Le don reste acquis même si le survol est passé ou si l'application
  // se ferme avant le retour sur la carte. Le souvenir garde son animation.
  const next=id<chapter.length?milestone(id+1,0):0
  if(!run.branch&&next>Math.max(data.learned,learned(game))){
   data.learned=next
   if(next>=stage.pocket)run.bequest=true
  }
  if(id===3&&!run.branch){data.vitality=true;game.breathView=true}
  const harmony=recordVitality(game)
  if(harmony)run.harmony=harmony
  delete run.pending
  delete run.lessons
  if(id===1){
   delete data.guideOff
   delete data.skipLanding
  }
  if(run.branch){
   // La trace, les records et les récompenses restent ceux des parties
   // complètes. Seul le Livre est commun aux différents chemins.
   data.alternates??={}
   data.alternates[id]=run
  }else{
   archiveLandscape(data,id)
   if(!data.plays[id]&&(id===16||id===17||id===18))run.bequest=true
   data.plays[id]=(data.plays[id]||0)+1
   data.best[id]=Math.max(game.score,data.best[id]||0)
   data.stars[id]=Math.max(game.result.stars,data.stars[id]||0)
   if(game.cycle?.events.some(e=>e.type==='festival'))(data.harmonies??={})[id]=true
   data.seeds+=game.result.seeds
   data.memories[id]=run
   data.lastRestored=id
  }
  press(data,run,game,Date.now())
  cacheSurvey(id,run,game)
  delete data.runs[id]
  this.memory=true
  // Les objets encore visibles sont recueillis à la fin de cette tentative.
  const state=this.tale
  run.found=[...(run.picked||[]),...state.items.filter(o=>!this.book.items.includes(o.id)).map(o=>o.id)]
  remember(this.book,state)
  if(id===1)travelMail(data.book,game.board,run.house,true)
  delete run.picked
  this.save({restored:true})
  return true
 }
 save(event){
  if(this.blocked)return
  if(this.game?.cycle?.intro!==undefined)this.data.learned=Math.max(this.data.learned,learned(this.game))
  const commit=this.discoverWonders&&prepareWonders(this,chapter.length,event)
  try{this.rescue.write(this.storage,this.export());this.failed=false}catch{this.failed=true}
  if(commit)commit(!this.failed)
 }
 resetCampaign(){
  // Ne modifier l’état en mémoire qu’après l’écriture. Les préférences ont leurs propres clés.
  const data=blank()
  this.rescue.write(this.storage,JSON.stringify(data),{reset:true})
  this.data=data
  this.blocked=this.failed=this.memory=this.archive=false
  this.id=this.run=this.game=undefined
  this.turns=[]
 }
 export(){return JSON.stringify(this.data)}
 import(raw){
  const found=[],data=decode(raw,this.discoverWonders,found)
  this.rescue.write(this.storage,JSON.stringify(data),{replace:!this.blocked})
  this.blocked=this.failed=false;this.data=data
  this.onWonders?.(found,true)
 }
}
