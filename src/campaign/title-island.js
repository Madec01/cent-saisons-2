import {Campaign} from './chapter.js'
import {FreeBoard} from './free-island.js'

// Aucun stockage dans ce diorama, y compris au retour d'une promenade de la Maison.
export function titleIsland(data,random=Math.random){
 const demo=new Campaign({getItem(){return null},setItem(){}})
 const pick=list=>list[Math.floor(random()*list.length)]
 const ids=Object.keys(data.memories).map(Number)
 if(ids.length&&random()<.7){
  const id=pick(ids)
  demo.data=structuredClone(data)
  demo.open(id,{memory:true})
 }else{
  const count=11+Math.floor(random()*7),board=new FreeBoard(count)
  const families=['forest','meadow','water','rock','field','forest','orchard','hamlet','meadow','sand','hill','water','forest','field','rock','forest']
  board.place(0,0,{family:'hamlet',variant:1})
  for(let i=1;i<count;i++){
   const choices=board.legalCells().map(({q,r})=>({q,r,d:Math.hypot(q+r/2,r*.866)+random()*1.8}))
   const {q,r}=choices.sort((a,b)=>a.d-b.d)[0]
   const family=families.splice(Math.floor(random()*Math.min(6,families.length)),1)[0]
   board.place(q,r,{family,variant:family==='meadow'?3:1})
  }
  demo.id=1;demo.memory=true;demo.game={board};demo.run={moves:[]}
 }
 const walk=demo.id===1&&!!demo.run.house&&random()<.3
 return {demo,season:pick([0,1,2,3]),hour:walk?20.5:8.6+random()*7.8,walk}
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
