import {milestone,stage} from './learning.js'
import {travellers} from './travellers.js'
import {emblems} from './season-emblems.js'

// La transmission appartient à l'île qu'on quitte. La palette de la prochaine
// escale s'ouvre au même palier que le moteur, même si le guide a été passé.
const powers={
 pocket:['La réserve',22,'pocket','À gauche de tes graines',
  'Garde une graine pour plus tard et sème la suivante à sa place.',
  'Touche la cosse vide pour y glisser ta graine. Après au moins une pose, touche la graine en réserve pour la reprendre.'],
 spring:['Éclosion',22,'spring','Au printemps · Sous la branche',
  'Une fois au printemps, fais pousser une prairie ou une forêt sans dépenser de graine.',
  'Touche « Éclosion » et choisis le terrain. Touche un point doré pour voir la pousse, puis le même point pour la planter.'],
 // HORS DEMO
 summer:['Marée basse',24,'summer','En été · Sous la branche',
  'Sème plus loin en mer. Un banc de sable reliera ta nouvelle terre à la côte.',
  'Touche « Marée basse », puis un point doré au large. Regarde où la plage apparaît et retouche le point pour semer.'],
 autumn:['Abondance',2,'autumn','En automne · Sous la branche',
  'La graine qu’il te faut est déjà en vue ? Fais-la passer en tête sans perdre de tour.',
  'Touche « Abondance », puis choisis la deuxième ou la troisième graine. L’échange est immédiat.'],
 winter:['Grand gel',31,'winter','En hiver · Sous la branche',
  'Déplace une terre pour créer de nouveaux liens. Les terres indispensables à l’île restent à leur place.',
  'Touche « Grand gel », puis une terre dorée. Touche une rive pour essayer ce nouvel emplacement et retouche-la pour confirmer.'],
 ripe:['La maturation',9,'pocket','Dans ta réserve',
  'Certaines graines mûrissent au changement de saison. Elles rapportent alors 4 points de plus à la pose.',
  'Garde une cédraie en réserve du printemps à l’été pour obtenir une forêt ancienne. Touche la branche pour savoir quoi garder ensuite.'],
 // FIN HORS DEMO
}
const discoveries={
 1:[['Les chemins du souvenir',42,'home','Sur la carte régionale',
  'Repars au début d’une saison pour découvrir une autre fin. Ton île et ton record restent intacts.',
  'Touche Brindelune, puis « Rejouer » et « Les chemins du souvenir ». Choisis une saison et favorise un autre paysage.']],
 3:[['Le Souffle de vie',8,'vitalToggle','Le rameau près du score',
  'Un bon voisin peut faire fleurir une terre dix tours après sa pose. L’harmonie de l’île augmente aussi tes gains.',
  'À l’aperçu, cherche les signes + et ++. Touche le rameau pour voir les liens. Garde le doigt sur une terre pour les lire.'],
  ['Les coffres d’Opale',43,'storyButton','Dans les Brumes d’Opale',
  'Les trois coffres contiennent les fragments du monument légendaire de l’île.',
  'Rapproche les terrains indiqués en doré dans le Livre. Touche le coffre apparu sur l’île et résous son énigme pour gagner un fragment.']],
 // HORS DEMO
 7:[['Le métier à tisser',44,'storyButton','Dans les Hautes-Voiles',
  'Les trois fils du récit forment un motif. Une fois tissé, il révèle le monument de l’île.',
  'Suis les indices dorés du Livre pour réunir les fils. Touche « Tisser », puis fais glisser les fils pour aligner les losanges au centre.']],
 12:[['Les échos de pierre',45,'storyButton','Dans les Terres des Gorges',
  'Trois pierres gardent la mélodie qui réveille le monument de l’île.',
  'Rapproche les terres indiquées en doré dans le Livre. Touche « Éveiller », puis les pierres dans l’ordre gravé, de gauche à droite.']],
 // FIN HORS DEMO
}
const seeds={
 // HORS DEMO
 gorges:[47,'Sculpte les rives d’une ancienne île sans modifier son souvenir ni ses points. Près de la mer, l’eau devient un fjord.','sur l’eau'],
 giants:[9,'Fais pousser un saule au bord de l’eau ou un gardien des cimes au pied d’une montagne.','sur une forêt'],
 builders:[48,'Transforme un village et ses abords. Près de la mer, les maisons se dressent sur pilotis.','près d’un village'],
 // FIN HORS DEMO
}
export function escales(id,count){
 const list=[]
 if(id<count){
  list.push(...(discoveries[id]||[]))
  for(const [key,entry] of Object.entries(powers)){
   if(milestone(id,Infinity)<stage[key]&&milestone(id+1,0)>=stage[key])list.push(entry)
  }
 }
 for(const [key,[art,description,site]] of Object.entries(seeds)){
  const {name,at}=travellers[key]
  if(at===id)list.push(['Graine des '+name,art,'home','Carte · Île restaurée',description,
   'Choisis « Faire grandir », puis « Essayer » sous « '+name+' ». Touche un point clair '+site+' pour voir le résultat. Retouche-le pour le garder.'])
 }
 return list.map(([title,art,icon,label,why,how])=>({title,art,icon,label,why,how}))
}

export function departure(data,count){
 const id=data.lastRestored
 if(!data.memories[id]||data.plays[id]!==1||data.ink?.[id]>=1)return []
 return escales(id,count)
}

const $=id=>document.getElementById(id)
let current
export function readEscales(pages,source,review=false){
 const dialog=$('escale')
 if(dialog.open)return current
 const turn=$('escaleNext'),prev=$('escalePrev'),skip=$('escaleSkip')
 const last=pages.length-1
 let index=0
 function render(){
  const {title,art,icon,label,why,how}=pages[index]
  $('escaleOrigin').textContent=source+(last?'  ·  '+(index+1)+' / '+pages.length:'')
  $('escaleArt').src='./assets/wonders/'+String(art).padStart(2,'0')+'.webp'
  $('escaleTitle').textContent=title
  $('escaleWhy').textContent=why
  $('escaleHow').textContent=how
  const mark=$('escaleMark')
  if(emblems[icon])mark.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+emblems[icon]+'"/></svg>'
  else mark.replaceChildren($(icon).querySelector('svg').cloneNode(true))
  $('escaleLabel').textContent=label
  prev.hidden=!index
  skip.hidden=!last||index===last
  turn.textContent=index<last?'Suite  ›':review?'Retour au guide':'Vers la carte  ›'
  dialog.scrollTop=0
  if(dialog.open)$('escaleTitle').focus({preventScroll:true})
 }
 turn.onclick=()=>{if(index<last){index++;render()}else dialog.close()}
 prev.onclick=()=>{if(index){index--;render()}}
 skip.onclick=()=>dialog.close()
 render()
 current=new Promise(resolve=>dialog.addEventListener('close',()=>resolve(),{once:true}))
 dialog.showModal()
 return current
}
