import {gorgeStars,gorgeGoals} from './gorge-rules.js'
import {key,neighbors} from '../game/hex.js'

// Chaque île est étalonnée sur sa file et ses rentes de saison.
// Les trois étoiles sont accessibles sans dépenser de pouvoir ni utiliser
// la réserve. Vérification sur les douze îles avec tests/harmony.mjs --balance.
const stars=[
 [70,105,135], [80,120,175], [120,180,275],
 [145,210,295], [180,250,375], [135,205,320], [165,240,345],
 // Hautes-Voiles
 [190,260,365], [170,245,355], [225,305,415], [195,280,400], [205,300,420],...gorgeStars
]
// Une partie commencée avant la V4.44 garde son barème, y compris au bilan.
const previous=[
 [64,92,120], [73,114,188], [110,174,285],
 [150,218,295], [152,232,375], [153,212,326], [164,232,350],
 // Hautes-Voiles
 [171,246,368], [176,254,355], [189,275,412], [195,283,400], [208,303,420],...gorgeStars
]
export function thresholds(game,regional=true,awakened){
 const id=typeof game==='number'?game:game.def.id
 const current=typeof game==='number'?regional:game.cycle?.regional
 const list=(current?stars:previous)[id-1]?.slice()
 // Un souvenir et une reprise commencés avant le Souffle gardent leur barème.
 const fresh=awakened??(typeof game==='number'?regional:game.breathAt===0)
 if(list&&id>=4&&fresh)list[2]=Math.round(list[2]*1.16/5)*5
 return list
}

// Le candidat s'ajoute à la vue locale uniquement. Pas de modification des
// tuiles, de la couronne de mer, des caches de rivières ou du journal.
function landscape(board,candidate){
 const cells=new Map(board.tiles)
 if(candidate){
  const {q,r,tile}=candidate
  cells.set(key(q,r),{...tile,q,r})
 }
 const adjacent=t=>neighbors(t.q,t.r).map(([q,r])=>cells.get(key(q,r))).filter(Boolean)
 const coast=t=>neighbors(t.q,t.r).some(([q,r])=>!cells.has(key(q,r))&&key(q,r)!==board.garden)
 const all=family=>Array.from(cells.values()).filter(t=>t.family===family)
 const count=(tiles,family)=>tiles.filter(t=>t.family===family).length
 const beside=(t,...families)=>{
  const near=adjacent(t)
  return families.every(f=>count(near,f)>0)
 }
 function groups(family){
  const unseen=new Set(all(family)),result=[]
  for(const start of unseen){
   const area=[start],rim=new Set()
   unseen.delete(start)
   for(const t of area)for(const n of adjacent(t)){
    if(n.family!==family)rim.add(n)
    else if(unseen.delete(n))area.push(n)
   }
   result.push({area,rim:[...rim]})
  }
  return result
 }
 return {all,groups,adjacent,coast,beside,count}
}

const best=(values,score)=>Math.max(0,...values.map(score))
const goals=[
 ['Les clairières de Nila','Crée 2 prairies ou pâturages qui touchent chacun une forêt et une tuile d’eau.',2,'Des prairies humides bordaient le premier hameau.',
  ({all,beside})=>all('meadow').filter(t=>beside(t,'forest','water')).length],
 ['Du mont au large','Relie 4 tuiles d’eau. L’ensemble doit toucher une montagne et la mer.',6,'Le bruit d’une source filtre encore à travers la roche. Les premières graines d’eau permettront de lui ouvrir un chemin.',
  ({groups,coast,count})=>best(groups('water'),({area,rim})=>
   Math.min(4,area.length)+Number(count(rim,'rock')>0)+Number(area.some(coast)))],
 ['Le passage des oies','Relie 4 forêts pour que le bois touche les ruines et une plage.',6,'Près des ruines, les oies cherchent où se poser. Le vent apporte des graines de forêt et du sable.',
  ({groups,count})=>best(groups('forest'),({area,rim})=>
   Math.min(4,area.length)+Number(count(rim,'ruins')>0)+Number(count(rim,'sand')>0))],
 ['Les ports jumeaux','Forme 2 groupes séparés de hameaux. Dans chacun, 2 hameaux doivent toucher la mer.',4,'La roche renvoie l’écho des vagues. Les premiers hameaux pourraient donner sur deux ports distincts.',
  ({groups,coast})=>groups('hamlet').map(({area})=>Math.min(2,area.filter(coast).length))
   .sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0)],
 ['Le sel des jardins','Place 2 marais qui touchent chacun une plage, de l’eau et un champ.',2,'Les embruns ont laissé du sel sur les berges. Les graines de marais abondent ici, entre plage et eau douce.',
  ({all,beside})=>all('marsh').filter(t=>beside(t,'sand','water','field')).length],
 ['Le rempart des pins','Relie 4 montagnes. Borde cette chaîne de 3 tuiles de forêt.',7,'Les graines de montagne sont nombreuses. Dans le creux des falaises, quelques pins suffiraient à protéger les prés du vent.',
  ({groups,count})=>best(groups('rock'),({area,rim})=>Math.min(4,area.length)+Math.min(3,count(rim,'forest')))],
 ['Les deux marges','Crée 2 groupes séparés de plages. Chacun doit toucher une forêt et de l’eau.',4,'Les premières vagues ont déposé une encre noire au pied des arbres, juste à la lisière du sable.',
  ({groups,count})=>groups('sand').map(({rim})=>Number(count(rim,'forest')>0)+Number(count(rim,'water')>0))
   .sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0)],
 ['La couronne des facteurs','Entoure un même village de 4 bosquets de cerisiers.',4,'Des pétales de cerisier dérivent au-dessus du bassin. Ils suivent les mêmes courants que les lettres des facteurs.',
  ({all,adjacent,count})=>best(all('hamlet'),t=>count(adjacent(t),'orchard'))],
 ['La traversée du col','Relie 5 pics de jade en une chaîne qui touche 2 villages.',7,'Au loin, une arête de jade perce la brume. Il faudra trouver un passage entre les sommets pour relier les villages.',
  ({groups,count})=>best(groups('rock'),({area,rim})=>Math.min(5,area.length)+Math.min(2,count(rim,'hamlet')))],
 ['Les terrasses du miroir','Relie 2 bassins. Le réseau doit toucher un pic et 3 rizières.',6,'Quand les lotus s’ouvrent, les rizières en terrasses se reflètent dans les bassins au pied des pics.',
  ({groups,count})=>best(groups('water'),({area,rim})=>
   Math.min(2,area.length)+Number(count(rim,'rock')>0)+Math.min(3,count(rim,'field')))],
 ['Le chemin des gâteaux','Bâtis 3 villages qui touchent chacun une rizière et des cerisiers.',3,'On dit qu’ici les pâtissiers cultivaient leur propre riz, à l’ombre des cerisiers.',
  ({all,beside})=>all('hamlet').filter(t=>beside(t,'field','orchard')).length],
 ['Les six messagers','Une même forêt de bambous doit toucher 2 pics, 2 bassins et 2 villages.',6,'L’eau ruisselle au pied des pics de jade. Quelle place laisseras-tu aux bambous entre les bassins et les villages ?',
  ({groups,count})=>best(groups('forest'),({rim})=>
   ['rock','water','hamlet'].reduce((sum,f)=>sum+Math.min(2,count(rim,f)),0))],
 ...gorgeGoals
]

// Une invitation par île. La version libre mesure uniquement les terrains.
// Le mode avancé reste le seul à demander une évolution et à célébrer la fête.
export function invitation(id){
 const [title,rule,target,approach]=goals[id-1]
 return {title,rule,target,approach}
}
export function landscapeGoal(game,candidate=null){
 const id=game.def.id
 const {title,rule,target}=invitation(id)
 const measure=goals[id-1][4]
 const progress=Math.min(target,measure(landscape(game.board,candidate)))
 return {title,rule,target,progress,done:progress===target}
}

export function harmony(game,candidate=null){
 const {title,rule,target:steps,progress:landscapeProgress}=landscapeGoal(game,candidate)
 // Les sommets enneigés automatiquement ne constituent pas une action
 // stratégique. Une roche mûrie en réserve ou un torrent au dégel, oui.
 const evolved=!!(candidate?.evolved||candidate?.tile.memoryBloom||
  game.cycle?.events?.some(e=>e.type!=='festival'&&(e.type!=='snow'||e.reserve)))
 const target=steps+1,progress=landscapeProgress+Number(evolved)
 const hint=rule+(evolved?' Évolution obtenue.':' Déclenche une évolution (hors neige naturelle).')
 return {title,hint,progress,target,done:progress===target,landscape:landscapeProgress,evolved}
}
