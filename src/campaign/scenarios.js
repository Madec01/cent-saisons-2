import {gorgePaths} from './gorge-paths.js'
import {windPaths} from './wind-paths.js'
import {locks,nextKey,solved} from './locks.js'
import {Campaign} from './chapter.js'
import {homeSea} from './regions.js'
import {volumes} from './volumes.js'

// Les parcours reproduisent des parties valides, une pose à la fois.
export const moves=[
 [1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[1,-2],[-2,2],[0,-1],
 [2,-2],[-1,2],[-1,-1],[-2,0],[-2,1],[0,-2],[-1,-2],[-2,-1],[3,-1],
 [3,-2],[-2,3],[-1,3],[2,-3],[1,-3],[0,2],[3,-3],[0,-3]
]
export const paths={
 water:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[0,2],[-2,0],[-1,3],[-2,2],[3,-2],[0,-1],[3,-3],[-2,-1],[1,-2],[-1,-2],[-1,2],[-1,-1],[0,-3],[-2,3],[3,-1],[2,-3],[1,-3],[2,-2],[0,-2],[2,1]],
 wood:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[1,-2],[3,-2],[3,-1],[0,2],[-1,-1],[-2,2],[-2,3],[-1,3],[-2,0],[-2,-1],[2,1],[0,-1],[3,-3],[-2,1],[0,-2],[2,-3],[-1,-2],[1,-3],[2,-2],[0,-3]],
 village:[[1,0],[2,0],[-1,0],[-1,1],[1,-1],[0,1],[1,1],[2,-2],[-1,-1],[3,-3],[0,-2],[-2,-1],[1,-2],[3,-1],[2,-3],[-2,0],[0,2],[-2,1],[2,1],[-1,2],[0,-3],[-2,3],[-1,3],[3,-2],[-2,2],[1,-3],[0,-1]],
}
export const gueRoute=[
 [-1,1],[1,0],[1,-1],[1,1],[2,-1],[2,0],[-1,2],[1,-2],[0,2],[-2,2],
 [0,-2],[-1,-1],[0,-1],[-2,0],[2,-2],[3,-2],[3,-1],[1,-3],[0,1],[2,-3],
 [3,-3],[-3,1],[-1,-2],[0,-3],[-1,3],[-2,3],[0,3],[1,2],[3,0],[-3,2],[-1,0]
]
export function sandbox(raw=null,free=false){
 // L’objet renvoyé ne détient aucune référence à la sauvegarde de la campagne.
 const c=new Campaign({getItem:()=>raw,setItem:(_,s)=>{raw=s}},free)
 if(c.blocked)throw Error('Copie de la partie indisponible.')
 c.developer=true
 return c
}

const holes={water:7,village:8,rock:22,meadow:20}
function routeFor(id,path,garden){
 if(id===2)return gueRoute
 if(id===3)return []
 if(path in paths)return paths[path]
 const route=moves.slice()
 if(garden in holes)route[holes[garden]]=[2,1]
 if(garden==='meadow')[route[8],route[13]]=[moves[13],moves[8]]
 return route
}

// Parcours du Nord sur la côte libre. Chaque parcours permet aussi
// les trois découvertes et les trois vœux, sans modifier la file.
export const northPaths={
 2:{
  water:[[-1,1],[0,-1],[0,1],[1,0],[1,-1],[-2,1],[-1,2],[2,-2],[-1,-1],[1,-2],[-2,2],[2,-1],[-2,0],[1,1],[-3,1],[0,2],[-2,-1],[-2,3],[2,0],[0,-2],[-1,-2],[2,1],[-1,3],[0,-3],[1,-3],[-3,2],[-3,3],[-4,3],[2,-3],[3,-3],[3,-2]],
  forest:[[-1,1],[0,-1],[1,-1],[1,0],[0,1],[-2,1],[-1,2],[2,-2],[1,1],[2,-1],[2,0],[3,-2],[1,-2],[-2,2],[0,-2],[3,-1],[4,-2],[4,-3],[-1,-1],[0,2],[-3,2],[3,-3],[-2,0],[4,-1],[1,-3],[2,-3],[-3,1],[-2,-1],[-1,-2],[3,0],[1,2]],
  meadow:[[-1,1],[0,-1],[1,-1],[-1,-1],[1,0],[0,-2],[1,-2],[1,-3],[-1,-2],[0,1],[1,1],[2,-1],[2,-2],[-1,2],[2,-3],[-2,1],[0,-3],[-2,-1],[-2,0],[0,2],[2,0],[2,1],[-3,1],[-1,3],[1,-4],[3,-1],[-3,2],[-3,0],[-2,2],[-3,3],[1,2]],
 },
 3:{
  forest:[[1,0],[2,-1],[0,-1],[0,1],[-1,1],[2,0],[1,1],[2,1],[-1,0],[-2,1],[-1,2],[0,2],[1,-2],[3,-1],[2,-2],[3,0],[3,-2],[-2,2],[0,-2],[-1,-1],[1,2],[-2,0],[-3,2],[4,-1],[-3,1],[1,-3],[2,-3],[-1,3],[0,-3],[4,-2],[3,1],[-2,3],[-1,-2],[-2,-1],[4,0],[-3,0],[5,-2],[3,-3],[0,3],[-3,3],[5,-1],[-2,4]],
  rock:[[1,0],[1,-2],[0,-1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-2],[2,-1],[-1,2],[-2,1],[2,-2],[1,1],[0,2],[2,0],[-2,2],[-2,0],[-1,-2],[-2,-1],[1,-3],[2,-3],[0,-3],[2,1],[-3,1],[1,2],[-3,2],[-1,-3],[-2,-2],[-2,-3],[3,-2],[0,-4],[-2,3],[0,3],[3,-1],[3,0],[-1,3],[2,-4],[-3,3],[-3,0],[3,-3],[-3,-1],[1,-4]],
  hamlet:[[1,0],[0,-1],[-1,0],[-1,1],[0,1],[1,-2],[0,-2],[-1,-1],[2,-1],[2,-2],[3,-2],[-2,1],[3,-3],[3,-1],[2,0],[-2,2],[2,-3],[-1,2],[1,1],[0,2],[-2,0],[-3,1],[-2,-1],[-3,0],[1,-3],[-1,-2],[1,2],[3,0],[3,-4],[2,1],[-2,-2],[-2,3],[2,-4],[-3,2],[-1,3],[0,-3],[1,-4],[0,3],[-3,3],[-2,4],[-1,-3],[4,-3]],
 },
}

export const opalPaths={
 water:[[0,-1],[1,0],[2,-1],[-1,1],[0,1],[-2,1],[1,1],[2,-2],[0,2],[-1,2],[-2,2],[-3,2],[1,2],[-3,1],[1,-2],[2,0],[2,1],[3,-2],[-3,3],[3,-1],[3,-3],[4,-2],[-4,2],[3,1],[2,-3],[-4,3],[-2,3],[3,0],[2,2],[1,3],[-2,0],[-1,3],[0,3],[-3,0],[-2,-1],[-1,-1],[-3,-1],[-1,-2],[0,-2],[3,2],[-2,-2],[-4,1],[4,-3],[2,3]],
 rock:[[0,-1],[1,0],[-1,-1],[-1,1],[0,1],[-2,1],[1,1],[2,-1],[0,2],[-2,0],[-1,2],[-2,2],[1,2],[0,-2],[-1,-2],[2,0],[2,1],[-2,-1],[1,-2],[-2,-2],[-3,0],[-3,-1],[-1,3],[0,3],[-3,1],[1,-3],[-2,3],[-3,3],[2,-2],[1,3],[-3,2],[-4,3],[-1,-3],[0,-3],[-4,2],[-4,1],[-5,3],[-4,0],[2,-3],[2,2],[-5,2],[1,-4],[0,-4],[-1,4]],
 hamlet:[[0,-1],[1,0],[2,-1],[-1,1],[0,1],[-2,1],[1,1],[2,-2],[0,2],[-1,2],[-2,2],[-3,2],[1,2],[2,0],[1,-2],[2,1],[2,2],[-2,0],[-1,-1],[3,-2],[3,-3],[-2,-1],[0,3],[1,3],[2,-3],[0,-2],[-1,3],[3,1],[3,-1],[3,0],[-3,1],[-2,3],[-3,3],[-1,-2],[-3,0],[-2,4],[-3,4],[-1,4],[0,-3],[3,2],[1,-3],[-1,-3],[-2,-2],[0,4]],
}

const islandPaths={...gorgePaths,...windPaths,...northPaths,4:opalPaths,
 5:{
  marsh:[[-1,1],[1,-1],[0,1],[-2,1],[1,0],[-1,2],[-2,2],[1,-2],[2,-1],[2,-2],[-2,0],[-1,-1],[0,-2],[1,1],[2,0],[0,2],[-2,3],[3,-2],[2,-3],[-1,3],[-3,2],[1,-3],[-3,1],[-3,3],[-2,-1],[-1,-2],[-3,0],[3,-1],[-3,-1],[3,-3],[-2,-2],[0,-3],[-1,-3],[1,2],[-4,1],[0,3],[-4,2],[-4,0],[2,1],[-2,4],[3,0],[-3,-2],[-4,-1],[-3,4],[-2,-3],[2,-4]],
  orchard:[[-1,1],[1,-1],[0,1],[-1,2],[1,0],[-2,1],[-2,2],[1,-2],[2,-1],[2,-2],[1,1],[0,2],[2,0],[-1,-1],[-2,3],[0,-2],[-2,0],[-1,3],[2,-3],[3,-2],[3,-1],[1,-3],[3,-3],[1,2],[0,3],[2,1],[3,0],[-3,2],[-3,1],[-3,3],[-1,-2],[-2,-1],[0,-3],[4,-2],[4,-3],[-3,0],[4,-1],[-2,4],[-3,4],[-1,4],[2,-4],[3,-4],[1,-4],[2,2],[1,3],[4,0]],
  water:[[-1,1],[1,-1],[0,1],[-1,2],[1,0],[1,-2],[-1,-1],[0,-2],[2,-1],[2,-2],[1,1],[-2,1],[-2,2],[0,2],[2,-3],[-2,0],[2,0],[3,-2],[1,-3],[3,-3],[0,-3],[-1,-2],[-2,-1],[-2,3],[3,-1],[-1,3],[-3,2],[-3,1],[-3,0],[-3,3],[0,3],[1,2],[2,1],[3,0],[2,-4],[1,-4],[4,-2],[4,-3],[3,-4],[-1,-3],[-2,-2],[0,-4],[-2,4],[-3,4],[2,-5],[-1,4]]
 },
 7:{
  sand:[[-1,-1],[0,-2],[1,-1],[1,-2],[-1,1],[0,1],[1,0],[1,-3],[-1,2],[-2,1],[-2,2],[2,-1],[2,-2],[-2,0],[2,-3],[1,1],[0,2],[2,0],[-2,3],[-1,3],[-3,2],[-3,1],[-3,3],[-1,-2],[-2,-1],[0,-3],[-3,0],[3,-2],[3,-1],[3,-3],[1,2],[2,1],[0,3],[-4,1],[3,0],[-4,2],[-4,3],[2,-4],[-2,4],[-2,-2],[4,-3],[4,-2],[1,-4],[3,-4],[-3,4],[-4,4],[-1,4],[-1,-3],[-3,-1],[4,-1]],
  forest:[[-1,-1],[0,-2],[1,-1],[-1,1],[0,1],[1,0],[1,-2],[1,-3],[-1,2],[-2,1],[-2,2],[-2,0],[2,-1],[-1,-2],[2,-2],[2,-3],[-2,-1],[0,-3],[-3,1],[-3,2],[-3,0],[2,0],[1,1],[0,2],[-2,3],[-1,3],[-3,3],[3,-2],[3,-1],[3,-3],[1,2],[2,1],[0,3],[-1,4],[3,0],[-2,4],[-3,4],[2,-4],[-2,-2],[-4,2],[4,-3],[4,-2],[1,-4],[-4,1],[3,-4],[1,3],[2,2],[-4,0],[-3,-1],[-1,-3]],
  hamlet:[[-1,-1],[1,-1],[-1,1],[0,1],[1,0],[1,-2],[0,-2],[2,-1],[2,-2],[-1,2],[-2,1],[-2,2],[-2,0],[0,2],[1,1],[2,0],[2,-3],[1,-3],[-1,3],[-2,3],[3,-2],[-1,-2],[-2,-1],[3,-1],[3,-3],[0,-3],[-3,2],[-3,1],[4,-2],[-3,3],[-3,0],[4,-3],[1,2],[-4,2],[2,1],[0,3],[3,0],[4,-1],[4,-4],[3,-4],[2,-4],[1,-4],[-4,3],[-4,1],[-2,4],[4,0],[-1,4],[-3,4],[3,1],[2,2]]
 },
 6:{
  rock:[[1,-1],[-1,1],[-1,-1],[-2,1],[-2,0],[0,1],[1,0],[-1,2],[-2,2],[2,-1],[1,1],[0,2],[0,-2],[1,-2],[2,-2],[-2,3],[2,0],[-1,3],[-1,-2],[-2,-1],[1,-3],[2,-3],[0,-3],[-3,2],[-3,1],[-3,3],[-3,0],[-2,-2],[-1,-3],[-3,-1],[0,-4],[-2,-3],[1,-4],[2,-4],[-3,-2],[3,-2],[2,-5],[3,-1],[3,-3],[3,-4],[3,-5],[1,2],[0,3],[0,-5],[1,-5],[-1,-4],[-2,-4],[2,1]],
  forest:[[1,-1],[-1,1],[0,1],[1,0],[1,-2],[-1,2],[-1,-1],[-2,2],[-2,1],[0,-2],[-2,0],[2,-1],[2,-2],[1,1],[0,2],[2,-3],[2,0],[1,-3],[-1,3],[-1,-2],[-2,3],[-2,-1],[0,-3],[-3,2],[-3,1],[-3,3],[3,-2],[3,-1],[-3,0],[3,-3],[1,2],[-1,-3],[2,-4],[2,1],[0,3],[3,0],[-2,-2],[3,-4],[1,-4],[-3,-1],[0,-4],[-2,4],[-1,4],[4,-2],[4,-1],[-3,4],[4,-3],[4,-4]],
  meadow:[[1,-1],[-1,1],[0,1],[1,0],[-1,2],[1,-2],[-1,-1],[-2,2],[-2,1],[-2,0],[2,-1],[0,-2],[2,-2],[1,1],[0,2],[2,-3],[2,0],[1,-3],[-1,3],[-1,-2],[-2,3],[-2,-1],[0,-3],[-3,2],[-3,1],[-3,3],[3,-2],[3,-1],[-3,0],[3,-3],[1,2],[2,1],[2,-4],[0,3],[3,0],[3,-4],[-2,4],[1,-4],[-1,4],[-3,4],[-2,-2],[-1,-3],[4,-2],[-3,-1],[4,-1],[4,-3],[0,-4],[4,-4]]
 }
}
// Les escales déjà simulées restent des instantanés privés. Chaque essai
// reçoit une copie et ne rejoue que les îles manquantes, sans stockage réel.
const ports=new Map()
function restoredThrough(id){
 const copy=sandbox(null,true)
 if(id){
  if(!ports.has(id))ports.set(id,prepare({id,scene:'result'}).data)
  copy.data=structuredClone(ports.get(id))
 }
 return copy
}
function islandScene(id,scene,path,turn){
 const c=restoredThrough(id-1)
 c.free=true;c.open(id)
 const paths=islandPaths[id]
 const route=paths[path]||paths[({2:'meadow',3:'forest',4:'water',5:'marsh',6:'rock',7:'sand'})[id]]||Object.values(paths)[0]
 const target=c.volume.objects.some(o=>o.id===scene)
 const ready=scene==='monument'||scene==='built'
 for(const [q,r] of route){
  if(scene==='turn'&&c.game.placements===turn)return c
  if(scene==='final'&&c.game.queue.remaining===1)break
  if(!c.place(q,r))throw Error('Pose de test impossible.')
  if(locks[id]){
   if(target&&c.book.items.includes(scene))return c
   if(c.book.items.length===3){
    if(scene==='chests'||scene.startsWith('casket'))return c
    if((ready||scene==='result'||scene==='flight'||scene==='lastShard')&&c.puzzleReady){
     if(locks[id].loom||locks[id].echo){
      for(const key of locks[id].solution)c.movePiece(id,key)
     }else{
      for(const [slot,cfg] of locks[id].chests.entries()){
       if(!c.takeChest(id,slot))throw Error('Coffre absent.')
       while(!solved(id,c.book.lock,slot)){
        const key=nextKey(cfg,c.book.lock.pieces[slot])
        if(!c.movePiece(id,key,1,slot))throw Error('Coffre de test fermé.')
       }
       if(scene==='lastShard'&&slot===1)return c
      }
     }
     if(!c.canBuildHouse)throw Error('Tuile de test indisponible.')
    }
   }
  }
  for(const item of c.waitingItems){
   if(item.id===scene)return c
   c.collect(item.id)
  }
  if(ready&&c.canBuildHouse){
   if(scene==='monument')return c
   const plot=c.game.board.legalCells().find(p=>!route.some(([q,r])=>q===p.q&&r===p.r))
   if(!plot)continue
   if(!c.placeHouse(plot.q,plot.r))throw Error('Monument indisponible.')
  }
 }
 if(target||scene.startsWith('casket')||scene==='chests'||scene==='lastShard')throw Error('Découverte indisponible.')
 if(c.pending)c.finish()
 return c
}

// Les ports précédents sont de vrais souvenirs rejouables, stockés en mémoire.
export const atlasScenes={
 prologue:['Prologue · Ce dont la mer se souvient','Dix années de traversée, la rencontre du Grand Arbre et le don des dernières graines.'],
 chart:['Atlas · Tracé et récit','La plume dessine l’île, puis le cartographe raconte son chapitre.'],
 region:['Région · Nouvelle escale','Les ports précédents sont restaurés. L’île choisie reste à découvrir.'],
 ports:['Région · Ports restaurés','Toutes les îles de cette région sont restaurées. Le voilier est à quai sur l’île choisie.'],
 crossing:['Traversée vers l’île','Le bateau part vers cette île encore inconnue. Tu peux passer le voyage à tout moment.']
}
function atlasTrial(id,scene){
 const last=scene==='ports'?homeSea(id).islands.at(-1):scene==='chart'?id:id-1
 const c=restoredThrough(last)
 c.atlasTrial=true
 if(last){
  c.data.ink={...c.data.plays}
  if(scene==='chart')delete c.data.ink[id]
  c.data.port=scene==='ports'?id:last
 }
 return c
}

export function prepare({id,scene,turn=0,path='standard',garden='wood'}){
 if(scene==='nature')return prepare({id,scene:'result',path})
 if(scene==='seeds'){
  const c=restoredThrough(18)
  c.data.ink={...c.data.plays}
  if(!c.open(id,{memory:true}))throw Error('Souvenir indisponible.')
  return c
 }
 if(scene==='play'){
  // Même départ qu’après une traversée, sans guide ni pose simulée sur cette île.
  const c=atlasTrial(id,'region')
  if(!c.open(id))throw Error('Île indisponible.')
  c.data.port=id
  if(c.run.guide)c.skip()
  return c
 }
 if(Object.hasOwn(atlasScenes,scene))return atlasTrial(id,scene)
 if(islandPaths[id]&&(scene==='monument'||scene==='built'||Object.hasOwn(islandPaths[id],path)||
   volumes[id].objects.some(o=>o.id===scene)||id>=4&&scene!=='takeoff'))return islandScene(id,scene,path,turn)
 if(scene==='takeoff'){
  const c=sandbox(null,true)
  for(let n=1;n<=id;n++){
   c.open(n);c.skip()
   while(c.game.queue.remaining>(n===id?1:0)){
    const {q,r}=c.game.board.legalCells()[3]
    if(!c.place(q,r))throw Error('Dernière vague indisponible.')
   }
   if(c.pending)c.finish()
  }
  return c
 }
 if(scene==='free'){
  const c=sandbox(null,true)
  c.open(1);c.skip()
  return c
 }
 const c=sandbox()
 for(let n=1;n<=id;n++){
  if(!c.open(n))throw Error('Île indisponible.')
  const last=n===id
  const sceneHere=last?scene:'result'
  const house=['house','garden','nightWalk'].includes(sceneHere)
  const route=routeFor(n,last&&!house?path:'standard',sceneHere==='garden'?garden:'wood')
  const count=c.game.queue.remaining
  const limit=({turn,final:count-1,key:4,shutter:7,seed:18,house:18,nightWalk:18})[sceneHere]??count
  for(let i=0;i<limit;i++){
   const [q,r]=route[i]||firstCell(c.game)
   if(!c.place(q,r))throw Error('Pose de test impossible.')
   if(['shutter','seed'].includes(sceneHere)&&i===3)c.collect('key')
   if(sceneHere==='seed'&&i===6)c.collect('shutter')
  }
  if(house){
   for(const o of c.waitingItems)c.collect(o.id)
   if(sceneHere==='nightWalk'&&!c.placeHouse(2,-3))throw Error('Maison indisponible.')
   if(sceneHere==='garden'&&!c.placeHouse(...(moves[holes[garden]]||[2,1])))throw Error('Jardin indisponible.')
  }
  if(c.pending&&sceneHere!=='turn')c.finish()
 }
 return c
}
function firstCell(game){
 const {q,r}=game.board.legalCells(game.current)[0]
 return [q,r]
}
