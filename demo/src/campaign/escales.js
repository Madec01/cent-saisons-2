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

}
const seeds={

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
