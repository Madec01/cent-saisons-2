import {Campaign} from './chapter.js'
import {landscapes} from './travellers.js'
import {FreeBoard} from './free-island.js'

// Aucun stockage dans ce diorama, y compris au retour d'une promenade de la Maison.
export function titleIsland(data,random=Math.random){
 const demo=new Campaign({getItem(){return null},setItem(){}})
 // Les anciennes sauvegardes connaissent le dernier port, pas la date des escales.
 const ids=Object.keys(data.memories).map(Number)
 const last=[data.lastRestored,data.port,ids.at(-1)].find(id=>data.memories[id])
 if(last){
  demo.data=structuredClone(data)
  demo.open(last,{memory:true})
 }else{
  // Un vallon ouvert sur la mer. La rivière prend sa source entre les deux
  // sommets et sépare le village des vergers de la rive opposée.
  const layout=[
   [0,0,'hamlet'],[1,0,'field'],[0,1,'meadow'],[-1,1,'water'],[-1,0,'water'],
   [0,-1,'water'],[1,-1,'orchard'],[1,-2,'rock'],[0,-2,'rock'],[-1,-1,'forest'],
   [-2,0,'forest'],[-2,1,'meadow'],[-3,1,'forest'],[-3,2,'sand'],[-2,2,'orchard'],
   [2,-2,'forest'],[2,-1,'hill'],[2,0,'meadow'],[1,1,'sand'],[-1,2,'sand']
  ]
  const board=new FreeBoard(layout.length)
  for(const [q,r,family] of layout)board.place(q,r,{family,variant:1})
  demo.id=1;demo.memory=true;demo.game={board};demo.run={moves:[]}
 }
 const walk=demo.id===1&&!!demo.run.house&&random()<.3
 const sites=last?landscapes(demo):[]
 return {demo,season:last?Math.floor(random()*4):0,hour:walk?20.5:last?8.6+random()*7.8:9.6,walk,
  scenery:sites.length?{visible:()=>sites,points:[]}:null}
}

// Une côte connue des deux enfants. Les mêmes maisons restent dans le cadre
// aux quatre saisons. Aucune lecture des parties enregistrées pour ce décor.
export function rememberedIsland(){
 const demo=new Campaign({getItem(){return null},setItem(){}})
 const tiles=[
  [0,0,'hamlet'],[0,1,'hamlet'],[-1,1,'orchard'],[1,0,'field'],
  [1,-1,'meadow'],[0,-1,'forest'],[-1,0,'water'],[-2,1,'water'],
  [-1,-1,'rock'],[-2,0,'forest'],[1,-2,'rock'],[2,-2,'hill'],
  [2,-1,'orchard'],[2,0,'forest'],[-2,2,'sand'],[0,2,'sand'],[1,1,'meadow']
 ]
 const board=new FreeBoard(tiles.length)
 for(const [q,r,family] of tiles)board.place(q,r,{family,variant:family==='meadow'?3:1})
 demo.id=1;demo.memory=true;demo.game={board};demo.run={moves:[]}
 return {demo,season:0,hour:6.65,story:true}
}
