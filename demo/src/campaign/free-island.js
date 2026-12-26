import {Board} from '../game/board.js'
import {key,neighbors,parse} from '../game/hex.js'

// Le masque est la réunion des terres et de leur première couronne.
// Une case immergée reste de la mer jusqu’à ce qu’on la relève.
export class FreeBoard extends Board {
 constructor(cells){super([]);this.free=true;this.total=cells}
 get cells(){return this.total} // La couronne jouable ne compte pas pour les étoiles.
 isSea(q,r){return !this.get(q,r)&&this.garden!==key(q,r)}
 extend(q,r){
  this.mask.add(key(q,r))
  for(const p of neighbors(q,r))this.mask.add(key(...p))
 }
 place(q,r,tile){
  this.extend(q,r)
  return super.place(q,r,tile)
 }
 // La miniature peut modifier les régions provisoires, jamais la côte réelle.
 simulate(fn){
  const mask=this.mask
  this.mask=new Set(mask)
  try{return super.simulate(fn)}finally{this.mask=mask}
 }
 anchor({q,r}){
  this.garden=key(q,r)
  this.extend(q,r)
  this.touch()
 }
 // Le jardin ouvre des rivages sans devenir une tuile qui rapporte des points.
 canPlace(q,r){
  return this.isEmpty(q,r)&&this.garden!==key(q,r)
 }
 legalCells(){
  const out=[]
  for(const k of this.mask){
   const [q,r]=parse(k)
   if(this.canPlace(q,r))out.push({q,r})
  }
  return out
 }
}
