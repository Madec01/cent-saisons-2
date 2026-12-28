import {landscapes} from './landscapes.js'
import {homeSea} from './regions.js'

const families={hamlet:'village',water:'lake',forest:'wild',marsh:'wild',heath:'wild',rock:'peak',hill:'peak',field:'harvests',orchard:'harvests',meadow:'harvests',sand:'shore'}
const kinds={village:'Île des hameaux',lake:'Île des eaux',wild:'Île sauvage',peak:'Île des hauteurs',harvests:'Île nourricière',shore:'Île du littoral'}
const scenes={
 ocean:['Du sommet à l’océan','De la montagne à la mer, une rivière traverse les terres.'],
 valley:['Vallée sauvage','Une forêt suit la rivière née dans la montagne.'],
 sanctuary:['Sanctuaire naturel','Trois forêts veillent au pied d’une montagne.'],
 port:['Escale maritime','Au bord de la mer, un hameau entre eau et plage.'],
 harvest:['Terres prospères','Deux champs nourrissent un même hameau.'],
 honey:['Terre des abeilles','Un hameau entre prairie fleurie et forêt.'],
 marsh:['La halte du héron','Deux marais se rejoignent.'],
 fox:['Le bois du renard','Une forêt s’étend sur trois terres ou plus.']
}
const harmonies={
 flourish:['Île florissante','L’île a terminé sa renaissance avec au moins 40 % d’harmonie.'],
 together:['Île prospère','Les premières hirondelles sont revenues. L’harmonie finale atteint 60 % ou plus.'],
 balance:['Île rayonnante','Les branches se couvrent de fruits ambrés dès 75 % d’harmonie finale.'],
 blessing:['Harmonie parfaite','À 90 % d’harmonie ou plus, un fruit du Souvenir mûrit sur l’Arbre.']
}
export const roundSeal=id=>Object.hasOwn(harmonies,id)||Object.hasOwn(kinds,id)||['honey','harvest','port'].includes(id)
export function sealTitle(id,sea){return harmonies[id]?.[0]||kinds[id]||scenes[id]?.[0]||sea.name}
export function explanation(id){
 return kinds[id]?'Le plus grand ensemble de terres reliées de cette île.':harmonies[id]?.[1]||scenes[id]?.[1]||'Toutes les îles de cette région ont retrouvé leur arbre.'
}
export function impressions(game,seaComplete,harmony){
 const groups=Object.keys(families).flatMap(f=>game.board.regions(f))
 groups.sort((a,b)=>b.cells.length-a.cells.length||b.size-a.size)
 const ids=[families[groups[0]?.family]||'wild']
 const sites=landscapes(game)
 const scene=Object.keys(scenes).find(id=>sites.some(s=>s.id===id))
 if(scene)ids.push(scene)
 else if(groups.some(g=>g.family==='marsh'&&g.cells.length>=2))ids.push('marsh')
 else if(groups.some(g=>g.family==='forest'&&g.cells.length>=3))ids.push('fox')
 if(seaComplete)ids.push(homeSea(game.def.id).id)
 // Ne jamais recalculer une empreinte sur un souvenir modifié par une graine voyageuse.
 if(game.breathAt!=null&&harmony?.percent>=40){
  const n=harmony.percent
  ids.push(n>=90?'blessing':n>=75?'balance':n>=60?'together':'flourish')
 }
 return ids
}
// Refaire les empreintes depuis le plateau vérifié. Seul le livre cumule
// les éditions précédentes, jamais les records ni le paysage du souvenir.
export function press(data,run,game,date,history=[]){
 const id=game.def.id,sea=homeSea(id)
 const closes=!run.branch&&id===sea.islands.at(-1)&&sea.islands.every(i=>data.plays[i])
 if(Number.isSafeInteger(date)&&date>0&&date<8640000000000000)run.stampedAt=date
 const ids=impressions(game,closes,run.harmony)
 const collection=data.impressions??={}
 const known=Array.isArray(history)?history.filter(k=>typeof k==='string'&&(Object.hasOwn(kinds,k)||Object.hasOwn(scenes,k)||Object.hasOwn(harmonies,k)||closes&&k===sea.id)):[]
 collection[id]=[...new Set([...(collection[id]||[]),...known,...ids])]
}
