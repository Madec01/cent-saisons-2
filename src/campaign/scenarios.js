import {Campaign} from './chapter.js'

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

export function prepare({id,scene,turn=0,path='standard',garden='wood'}){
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
