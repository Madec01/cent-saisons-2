import {key} from '../game/hex.js'

// L'arrivée de la graine reste commune. À la levée, l'eau et les herbes
// prennent la place du choc en bois. Un seul accent par étape.
const textures={
 rock:['tile_place_4',.29,'season_sweep'],
 forest:['tile_place_2',.23,'fauna_leave'],
 hamlet:['tile_place_3',.31,'tile_bounce'],
 meadow:['seed_leaf',.19,'seed_leaf'],
 water:['shoal',.21,'seed_drop'],
 field:['fauna_leave',.16,'seed_leaf'],
 hill:['tile_place_4',.19,'season_sweep'],
 marsh:['seed_drop',.17,'shoal'],
 heath:['seed_leaf',.17,'season_sweep'],
 sand:['shoal',.13,'rise'],
 orchard:['tile_place_2',.17,'seed_leaf'],
 pasture:['tile_bounce',.24,'fauna_leave']
}
function family(tile){
 return tile.family==='meadow'&&tile.variant===3?'pasture':tile.family
}
export function landing(id,season){
 const [name,gain]=textures[id]||textures.meadow
 const frost=season===3
 return [frost&&id==='water'?'tile_bounce':name,gain*(frost?.76:1)]
}
export function answer(id,season){
 if(season===3&&id!=='hamlet')return 'season_sweep'
 return (textures[id]||textures.meadow)[2]
}

// Si la poussée se propage à une ancienne terre, c’est elle qui répond.
// Ne pas rejouer le son de chaque case lors d'une cascade de changements.
export function growthAnswer(vitality,action,id,season){
 let rank=0
 for(const {q,r,to} of vitality?.changes||[]){
  if(q===action.q&&r===action.r||to<=rank)continue
  const cell=vitality.after.cells.get(key(q,r))
  if(cell){id=family(cell.tile);rank=to}
 }
 return answer(id,season)
}
export function closure(groups,season){
 if(groups.length>1)return 'rives'
 const group=groups[0]
 if(!group)return null
 const id=group.family==='meadow'&&group.cells.some(t=>t.variant===3)?'pasture':group.family
 return id==='hamlet'?'rives':answer(id,season)
}
