// Ces bâtiments personnalisent un hameau sans changer sa famille ni consommer
// ses voisins. Ils sont indépendants des anciennes recettes payées en souffles.
export const recipes=[
 {id:'cider',name:'Cidrerie',bonus:4,neighbors:['orchard','field']},
 {id:'observatory',name:'Observatoire',bonus:5,neighbors:['rock','water']},
 {id:'castle',name:'Château',bonus:6,neighbors:['rock','forest']}
]
const names={orchard:'verger',field:'champ',rock:'montagne',water:'eau',forest:'forêt'}

export function discoveries(board,fusions=[]){
 const hamlets=[]
 for(const {q,r,family,discovery} of board.tiles.values()){
  if(family!=='hamlet'||discovery)continue
  const near=board.landNeighbors(q,r).map(([a,b])=>board.get(a,b)?.family)
  hamlets.push({q,r,near})
 }
 return recipes.map(({id,name,bonus,neighbors})=>{
  const built=fusions.find(f=>f.id===id)||null
  const sites=built?[]:hamlets.map(({q,r,near})=>({
   q,r,missing:neighbors.filter(f=>!near.includes(f)).map(f=>names[f])
  })).sort((a,b)=>a.missing.length-b.missing.length)
  return {id,name,bonus,needs:neighbors.map(f=>names[f]),sites,built}
 })
}

export function build(game,fusions,id,q,r){
 const recipe=discoveries(game.board,fusions).find(d=>d.id===id)
 if(!recipe?.sites.some(s=>s.q===q&&s.r===r&&!s.missing.length))return false
 game.board.get(q,r).discovery=id
 game.board.touch()
 game.stats.fusions++
 game.addBonus(recipe.bonus,'fusions')
 fusions.push({id,q,r,at:game.placements})
 // La dernière pose a déjà clos la file. Seul le bilan chiffré change ici.
 if(game.ended)game.refreshResult()
 return true
}
