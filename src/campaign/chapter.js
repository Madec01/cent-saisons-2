// Le chapitre est la seule porte d'entrée publique. Les autres définitions
// sont conservées dans data pour pouvoir étendre la campagne sans la renuméroter.
import { Island } from '../game/island.js'
import { campaignIsland, islandOptions, unlockedUpTo, CHAPTER_LEN } from '../data/campaign.js'
import { STORY } from '../data/story.js'
import { computeLinks } from '../game/paths.js'
import { BALANCE } from '../data/balance.js'
import { SEASONS } from '../data/tiles.js'

export const SAVE_KEY = 'cent-saisons-2.campaign.v1'
export const chapter = Array.from({length:CHAPTER_LEN},(_,i)=>{
 const def=campaignIsland(i+1)
 return {def,...STORY.islands[def.story]}
})
const blank=()=>({version:1,plays:{},best:{},stars:{},runs:{},memories:{},seeds:0})
const steps=[
 [1,0,'Touche la case dorée pour voir la miniature, puis la même case pour poser, à ton rythme.'],
 [2,0,'Place la forêt entre la roche et la prairie pour profiter des deux voisinages.'],
 [-1,0,'Un champ près du hameau rapporte deux points.'],
 [-1,1,'Le nouveau hameau touche à la fois le champ et le village.'],
 [1,-1,'Place l’eau au pied de la montagne. Une deuxième tuile d’eau pourra prolonger la source en rivière.'],
 [0,1,'Ce champ termine le printemps. Les saisons changent toutes les six poses ici.'],
 [1,1,'En été, l’eau protège ta prairie. Le verger va fermer sa région et te donner une prime.']
]
function createRun(id){
 const def=chapter[id-1].def
 return new Island(def,islandOptions(def))
}
// Les coordonnées suffisent pour cette file déterministe. Une reprise reconstruit
// aussi la ventilation du score et les événements de la dernière saison.
function play(game,q,r){
 const tile=game.current
 if(!Number.isInteger(q)||!Number.isInteger(r)||!game.canPlace(q,r))throw Error('Pose invalide')
 const s=SEASONS.indexOf(game.season),before=game.score,previous=[...game.fauna.values()]
 game.lastEvents.length=0
 const result=game.place(q,r)
 const change=game.lastEvents.find(e=>e.type==='season')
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
function rebuild(id,moves){
 const game=createRun(id)
 const turns=moves.map(([q,r])=>play(game,q,r))
 return {game,turns}
}
function decode(raw){
 const value=JSON.parse(raw),out=blank()
 if(value?.version!==1||!Number.isSafeInteger(value.seeds)||value.seeds<0)throw Error('Sauvegarde incompatible')
 for(const k of ['plays','best','stars','runs','memories']){
  if(!value[k]||typeof value[k]!=='object'||Array.isArray(value[k])||
    Object.keys(value[k]).some(id=>!chapter.some(s=>String(s.def.id)===id)))throw Error('Chapitre incompatible')
 }
 out.seeds=value.seeds
 for(const {def:{id}} of chapter){
  const unlocked=id<=unlockedUpTo(out)
  for(const k of ['plays','best','stars']){
   const n=value[k][id]??0
   if(!Number.isSafeInteger(n)||n<0||k==='stars'&&n>3)throw Error('Résultat invalide')
   if(n)out[k][id]=n
  }
  for(const k of ['runs','memories']){
   const run=value[k][id]
   if(!run)continue
   if(!unlocked||!Array.isArray(run.moves)||run.moves.length>48||typeof run.guide!=='boolean')throw Error('Île invalide')
   if(run.guide&&(id!==1||run.moves.slice(0,steps.length).some(([q,r],i)=>steps[i][0]!==q||steps[i][1]!==r)))throw Error('Parcours invalide')
   const {game}=rebuild(id,run.moves)
   if(game.score!==run.score||game.ended!==(k==='memories'))throw Error('Partie incompatible')
   out[k][id]={moves:run.moves.map(([q,r])=>[q,r]),score:game.score,guide:!!run.guide}
   if(Number.isFinite(run.hour)&&run.hour>=0&&run.hour<24)out[k][id].hour=run.hour
  }
  if(Boolean(out.plays[id])!==Boolean(out.memories[id]))throw Error('Souvenir manquant')
  if((out.best[id]||out.stars[id])&&!out.plays[id])throw Error('Record isolé')
  if(out.memories[id]&&out.memories[id].score>(out.best[id]||0))throw Error('Record invalide')
 }
 return out
}
export class Campaign {
 constructor(storage){
  this.data=blank()
  try{
   this.storage=storage||window.localStorage
   const raw=this.storage.getItem(SAVE_KEY)
   if(raw)this.data=decode(raw)
  }catch{this.blocked=true}
 }
 get limit(){return Math.min(chapter.length,unlockedUpTo(this.data))}
 get target(){return this.run?.guide&&steps[this.game.placements]||null}
 get story(){return chapter[this.id-1]}
 get earned(){return this.game.thresholds.filter(n=>n<=this.game.score).length}
 open(id,{restart=false,memory=false}={}){
  if(!Number.isInteger(id)||id<1||id>this.limit)return false
  let run=this.data[memory?'memories':'runs'][id]
  if(memory&&!run)return false
  if(!run||restart)run={moves:[],score:0,guide:id===1&&!this.data.plays[1]}
  const current=rebuild(id,run.moves)
  Object.assign(this,{id,run,...current})
  if(!memory){this.data.runs[id]=run;this.save()}
  return true
 }
 skip(){this.run.guide=false;this.save()}
 allowed(q,r){
  const t=this.target
  return (!t||q===t[0]&&r===t[1])&&this.game.canPlace(q,r)
 }
 place(q,r){
  if(!this.allowed(q,r))return null
  const {game,run,id,data}=this,turn=play(game,q,r)
  this.turns.push(turn);run.moves.push([q,r]);run.score=game.score
  if(game.ended){
   data.plays[id]=(data.plays[id]||0)+1
   data.best[id]=Math.max(game.score,data.best[id]||0)
   data.stars[id]=Math.max(game.result.stars,data.stars[id]||0)
   data.seeds+=game.result.seeds
   data.memories[id]=run
   delete data.runs[id]
  }
  this.save()
  return turn
 }
 save(){
  if(this.blocked)return
  try{this.storage.setItem(SAVE_KEY,this.export());this.failed=false}catch{this.failed=true}
 }
 export(){return JSON.stringify(this.data)}
 import(raw){
  const data=decode(raw)
  this.storage.setItem(SAVE_KEY,JSON.stringify(data))
  this.blocked=this.failed=false;this.data=data
 }
}
