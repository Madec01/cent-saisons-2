// Les paysages décrivent la géographie visible. Seules les associations
// historiques du moteur de points peuvent attribuer une prime.
import {Board} from '../game/board.js'
import {key,neighbors,parse} from '../game/hex.js'
import {watershed} from './watershed.js'

const titles={
 valley:'Vallée sauvage',harvest:'Terres prospères',port:'Escale maritime',
 sanctuary:'Sanctuaire naturel',honey:'Terre des abeilles',ocean:'Du sommet à l’océan'
}
const regional={
 4:'Écho de Portécume',5:'Salines de Selbrune',6:'Brise-vent de Hautvent',7:'Encre des marées',
 8:'Courrier des cerisiers',9:'Sentier de l’ascension',10:'Jardin des confidences',
 11:'Bassin des retrouvailles',12:'Bambous de la mémoire',13:'Écho des falaises',
 14:'Abri des abricotiers',15:'Empreinte du grès',16:'Passerelle des cèdres',
 17:'Résurgence',18:'Premier rayon'
}
const loc=({q,r})=>({q,r})
const order=(a,b)=>a.q-b.q||a.r-b.r

// Comme dans populate(), un emplacement encore vide appartient à la mer
// et la terre d'une légende prolonge la côte. Le jardin reste neutre.
export function geography(board){
 const b=new Board(board.tiles.keys())
 b.tiles=new Map(board.tiles)
 if(board.garden){
  const [q,r]=parse(board.garden)
  b.mask.add(board.garden)
  b.place(q,r,{family:'garden'})
 }
 return watershed(b)
}

export function landscapes(game,water=geography(game.board)){
 const b=game.board,sites=[]
 // Les mêmes voisins que dans rules.js, dans tout ordre de pose. La
 // prime historique reste réservée à la pose de la terre centrale.
 const local=game.def?.echo?{tile:'water',pair:['rock','hamlet']}:game.def?.localBonus
 const title=regional[game.def?.id]
 const around=t=>neighbors(t.q,t.r).map(p=>b.get(...p))
 function add(id,t,others){
  sites.push({id,title:titles[id],...loc(t),cells:[t,...others].map(loc)})
 }
 for(const t of [...b.tiles.values()].sort(order)){
  if(title&&t.family===local?.tile){
   const near=around(t),pair=local.pair.map(f=>near.find(v=>v?.family===f))
   if(pair.every(Boolean))sites.push({id:'local-'+game.def.id,title,...loc(t),cells:[t,...pair].map(loc)})
  }
  if(t.family==='rock'){
   const near=around(t)
   for(let i=0;i<6;i++){
    const trees=[near[i],near[(i+1)%6],near[(i+2)%6]]
    if(trees.every(v=>v?.family==='forest')){add('sanctuary',t,trees);break}
   }
  }
  if(t.family!=='hamlet')continue
  const near=around(t).filter(Boolean)
  const fields=near.filter(v=>v.family==='field')
  if(fields.length>=2)add('harvest',t,fields.slice(0,2))
  const beach=near.find(v=>v.family==='sand'),inlet=near.find(v=>v.family==='water')
  if(beach&&inlet&&neighbors(t.q,t.r).some(p=>water.open.has(key(...p))))add('port',t,[beach,inlet])
  const meadow=near.find(v=>v.family==='meadow'&&v.variant!==3)
  const wood=near.find(v=>v.family==='forest')
  if(meadow&&wood)add('honey',t,[meadow,wood])
 }
 for(const body of water.bodies){
  if(body.kind!=='river'||body.size<2||water.coastal.has(body.spring))continue
  const peak=b.tiles.get(body.peak)
  if(peak?.family!=='rock')continue
  // Une partie du cours doit traverser l’intérieur des terres. Un simple
  // ruban d’eau posé parallèlement à la plage ne suffit pas.
  if(body.cells.some(t=>neighbors(t.q,t.r).every(p=>!water.open.has(key(...p)))))
   add('ocean',body.cells[0],[peak,...body.cells.slice(1)])
  for(const t of body.cells){
   const forest=around(t).find(v=>v?.family==='forest')
   if(forest){add('valley',t,[peak,forest,...body.cells.filter(c=>c!==t)]);break}
  }
 }
 return sites
}

// Simuler sans affecter l'ordre du plateau, les caches, la file ou le score.
// Un même type déjà présent ne provoque pas de nouvelle annonce.
export function previewLandscapes(game,{q,r},tile=game.current){
 const b=game.board
 if(!tile||!b.canPlace(q,r,tile))return []
 const seen=new Set(landscapes(game).map(s=>s.id))
 return b.simulate(()=>{
  b.place(q,r,tile)
  try{
   return landscapes(game).filter(s=>{
    if(seen.has(s.id))return false
    seen.add(s.id)
    return true
   })
  }finally{b.remove(q,r)}
 })
}

// Le HUD et le second toucher consultent la même prédiction. L’heure ou
// la rotation de la caméra ne changent pas le paysage.
const lastView=new WeakMap()
export function promisedSite(game,spot){
 const b=game.board,tile=game.current
 if(!spot||!tile)return
 const token=[b.version,b.garden,spot.q,spot.r,tile.family,tile.variant].join('/')
 const old=lastView.get(b)
 if(old?.token===token)return old.site
 const site=previewLandscapes(game,spot,tile)[0]
 lastView.set(b,{token,site})
 return site
}
