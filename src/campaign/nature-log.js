import {species} from './nature-data.js'

// Seuls les identifiants sont transférés. Une photo, une position ou un
// animal de la scène ne doivent jamais faire partie du rejeu de la campagne.
export const freshLog=()=>({seen:{},clues:{},witnesses:{}})
export function readNature(raw,data,limit){
 const log=freshLog()
 for(const {id,islands} of species){
  const valid=i=>Number.isInteger(i)&&i<=limit&&islands.includes(i)&&!!(data.runs[i]||data.memories[i])
  const seen=raw?.seen?.[id]
  if(Array.isArray(seen)){
   const places=islands.filter(i=>valid(i)&&seen.includes(i))
   if(places.length)log.seen[id]=places
  }
  const clue=raw?.clues?.[id]
  if(clue===1||clue===2)log.clues[id]=clue
  if(valid(raw?.witnesses?.[id]))log.witnesses[id]=raw.witnesses[id]
  if(raw?.pin?.id===id&&valid(raw.pin.island))log.pin={id,island:raw.pin.island}
 }
 return log
}
export function record(log,id,island){
 const seen=log.seen[id]??=[]
 if(seen.includes(island))return false
 seen.push(island)
 log.clues[id]=2
 if(log.pin?.id===id&&log.pin.island===island)delete log.pin
 return true
}
