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
