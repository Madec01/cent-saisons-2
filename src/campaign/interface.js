import {gardens} from './house.js'
import {objects} from './brindelune.js'
import {illustration} from './relic-view.js'
import {storyBook} from './book.js'
import {wishPanel} from './wish-panel.js'
import { chapter } from './chapter.js'
import { islandThresholds } from '../data/campaign.js'
const $=id=>document.getElementById(id)
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
const label=n=>'Île 0'+n
const warn='Sauvegarde locale indisponible. Exporte ta progression avant de quitter.'
const advice=[
 'Au printemps, rapproche l’eau des montagnes et des champs.',
 'En été, une prairie sans eau, forêt ni marais voisin se dessèche.',
 'En automne, chaque verger rapporte des points pour ses hameaux voisins.',
 'En hiver, les hameaux au bord de la même eau gelée se retrouvent pour une veillée.'
]

export function campaignUI(c,{open,home,skip,icons,index,names,seasons,visit,sound,collect,frame,viewSeason,visitHouse}){
 const wishes=wishPanel(c,visit),tales=storyBook(c,{sound,collect,icons,names})
 const art=(i)=>'<svg viewBox="0 0 46 34" aria-hidden="true">'+icons[i]+'</svg>'
 const present=(id,restart=false)=>{
  if(id>c.limit)return
  const story=chapter[id-1],run=c.data.runs[id]
  if(c.developer&&c.free&&id===1){open(id,{restart});return}
  if((run?.moves.length||run?.house)&&!restart){open(id);return}
  const {def,free,poses}=c.setup(id,restart)
  $('startTitle').textContent=label(id)+'  ·  '+poses+' tuiles à poser'
  $('startName').textContent=story.name
  $('intro').textContent=story.intro.join(' ')
  $('mission').textContent=story.def.intention+(id===1?' Ouvre le Livre pour suivre Nila.':'')
  const goals=free?def.starFactors.map(x=>Math.round(x*def.cells)):islandThresholds(def)
  $('goals').innerHTML=goals.slice(0,3).map((value,i)=>'<span><b>'+stars(i+1)+'</b>'+value+' pts</span>').join('')
  $('begin').onclick=()=>{$('opening').close();open(id,{restart})}
  $('opening').showModal()
 }
 const cards=()=>{
  const {stars:won,plays,best,runs,memories}=c.data
  $('total').textContent='★ '+Object.values(won).reduce((a,b)=>a+b,0)+' / 9'
  $('archipelago').replaceChildren()
  chapter.forEach(({def,name},k)=>{
   const id=def.id,locked=id>c.limit,n=runs[id]?.moves.length||0
   const row=document.createElement('div'),b=document.createElement('button')
   b.disabled=locked;b.className='island';b.dataset.island=id
   const state=locked?'Termine l’île 0'+k:n?'Reprendre · '+n+' pose'+(n>1?'s':''):plays[id]?'Rejouer · '+best[id]+' pts':'Commencer · '+c.setup(id).poses+' poses'
   const lock='<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-label="Verrouillée"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'
   b.innerHTML='<span class="token">'+art([3,0,1][k])+'</span><span class="name"><b>'+name+'</b><span>'+state+'</span></span><span class="mark">'+(locked?lock:plays[id]?stars(won[id]||0):'›')+'</span>'
   b.onclick=()=>present(id)
   row.append(b)
   if(memories[id]){
    const visit=document.createElement('button');visit.className='memory'
    visit.textContent='Revoir mon île · '+memories[id].score+' pts'
    visit.onclick=()=>open(id,{memory:true})
    row.append(visit)
   }
   $('archipelago').append(row)
  })
  tales.cards()
  $('welcome').textContent=c.failed||c.blocked?warn:''
 }
 $('home').onclick=home
 $('cancelStart').onclick=()=>$('opening').close()
 $('skip').onclick=skip
 $('preferences').onclick=()=>$('settings').showModal()
 $('backup').onclick=()=>{$('saveResult').textContent=c.failed||c.blocked?warn:'Progression enregistrée sur cet appareil.';$('saves').showModal()}
 $('writefile').onclick=$('exportBeforeReset').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([c.export()],{type:'application/json'}))
  a.download='Cent-Saisons-campagne.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 $('readfile').onclick=()=>$('loadfile').click()
 $('loadfile').onchange=async e=>{
  const file=e.target.files[0];if(!file)return
  e.target.value=''
  if(!confirm('Remplacer la campagne de cet appareil par cette sauvegarde ?'))return
  try{
   if(file.size>500000)throw Error()
   c.import(await file.text());cards();$('saveResult').textContent='Progression restaurée.'
  }catch{$('saveResult').textContent='Import impossible. La progression actuelle est conservée.'}
 }
 $('back').onclick=()=>$('guide').close()
 const confirmation=$('confirmReset')
 $('cancelReset').onclick=()=>confirmation.close()
 function askReset(all){
  const island=c.id,poses=c.data.runs[island]?.moves.length||0
  $('resetScope').textContent=all?'Toute la campagne · Cet appareil':label(island)+' · '+c.story.name
  $('resetTitle').textContent=all?'Réinitialiser le jeu ?':'Recommencer l’île ?'
  $('resetDetail').textContent=all
   ?'Tu repartiras de Brindelune. Tu perdras toutes tes parties, tes records, tes étoiles, tes souvenirs et tes collections sur cet appareil. Les autres îles seront à débloquer de nouveau.'
   :poses?'Tu perdras ta partie en cours sur cette île ('+poses+(poses===1?' pose).':' poses).'):'Tu repartiras de la première tuile de cette île.'
  $('resetKeep').textContent=all
   ?'Tes réglages et le jeu hors connexion resteront disponibles. Seule une sauvegarde exportée permettra de retrouver ta progression.'
   :'Tu garderas tes autres parties, tes records, tes souvenirs et toutes tes découvertes.'
  $('exportBeforeReset').hidden=!all
  $('applyReset').textContent=all?'Tout effacer':'Recommencer'
  $('applyReset').classList.toggle('danger',all)
  $('resetError').hidden=true
  $('applyReset').onclick=()=>{
   if(all){
    try{c.resetCampaign()}catch{
     $('resetError').textContent='Impossible de réinitialiser la sauvegarde. Ta progression est conservée.'
     $('resetError').hidden=false
     return
    }
   }
   confirmation.close()
   for(const id of ['saves','guide','islandMenu'])if($(id).open)$(id).close()
   if(all){
    home()
    $('welcome').textContent='Jeu réinitialisé. Brindelune t’attend.'
   }else open(island,{restart:true})
  }
  confirmation.showModal()
  confirmation.scrollTop=0
 }
 $('reset').onclick=$('restartIsland').onclick=()=>askReset(false)
 $('resetGame').onclick=$('resetFromMenu').onclick=()=>askReset(true)
 const panel=$('final')
 let restore,origin
 function details(open){
  $('endDetails').hidden=!open
  $('moreEnd').setAttribute('aria-expanded',open)
  $('moreEnd').textContent=open?'Retour':'Détails'
  if(open)$('endDetails').scrollTop=0
 }
 $('moreEnd').onclick=()=>details($('endDetails').hidden)
 function back(){
  if(!restore)return
  $('houseVisit').hidden=true
  $('endVisit').hidden=true
  $('souvenirs').hidden=false
  restore();restore=null
  origin.focus({preventScroll:true})
 }
 function show(button,item,who,title,object=false){
  origin=button
  details(false)
  $('souvenirs').hidden=true
  $('endVisit').hidden=false
  $('visitWho').textContent=who
  $('visitWhat').textContent=title
  $('visitArt').replaceChildren(object?illustration(item.id):button.firstChild.cloneNode(true))
  $('visitStory').hidden=!object
  $('visitStory').onclick=()=>tales.object(item.id)
  $('visitBack').focus({preventScroll:true})
  restore=visit(item,object)
 }
 function legendButton(){
  const site=c.legend,b=$('legend')
  b.hidden=!site
  if(!site)return
  b.replaceChildren(illustration('house'),'Voir la maison')
 }
 function house(){
  const site=c.legend
  if(!site)return
  origin=$('legend')
  details(false)
  $('souvenirs').hidden=true
  $('houseVisit').hidden=false
  $('houseLine').textContent=gardens[site.garden].line
  $('houseBack').focus({preventScroll:true})
  restore=visitHouse(site)
 }
 $('legend').onclick=house
 $('houseBack').onclick=back
 $('visitBack').onclick=back
 function leave(){
  back()
  panel.close()
  document.body.classList.remove('review')
  frame()
 }
 $('inspectIsland').onclick=leave
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!panel.open||document.querySelector('dialog:modal'))return
  e.preventDefault()
  if(restore)back()
  else if(!$('endDetails').hidden)details(false)
  else leave()
 })
 $('next').onclick=()=>{
  leave();home()
  if(c.id<chapter.length)present(c.id+1)
 }
 function changeSeason(direction){
  if(!c.memory)return
  // La maison conserve son cadrage et sa prévisualisation pendant la vague.
  if(!$('endVisit').hidden)back()
  viewSeason(direction)
 }
 for(const id of ['viewSeason','exploreSeason']){
  const b=$(id)
  b.onclick=e=>{
   // Le chevron gauche revient aussi en arrière d’un simple appui.
   changeSeason(e.detail&&e.clientX-b.getBoundingClientRect().left<26?-1:1)
  }
  b.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    changeSeason(e.key==='ArrowRight'?1:-1)
   }
  }
  let touch
  b.onpointerdown=e=>{
   if(e.pointerType!=='touch')return
   touch=e
   b.setPointerCapture(e.pointerId)
  }
  b.onpointercancel=()=>{touch=null}
  b.onpointerup=e=>{
   if(!touch||e.pointerId!==touch.pointerId)return
   const dx=e.clientX-touch.clientX,dy=e.clientY-touch.clientY
   touch=null
   if(Math.abs(dx)<27||Math.abs(dx)<1.4*Math.abs(dy))return
   // La capture du doigt produit aussi un clic sur certains navigateurs.
   const suppress=ev=>{
    if(ev.pointerId!==undefined&&ev.pointerId!==e.pointerId)return
    ev.preventDefault();ev.stopImmediatePropagation()
   }
   b.addEventListener('click',suppress,{once:true,capture:true})
   setTimeout(()=>b.removeEventListener('click',suppress,true),350)
   changeSeason(dx<0?1:-1)
  }
 }
 function reframe(){
  const visiting=!$('houseVisit').hidden
  back()
  frame()
  if(visiting)house()
 }
 function seasonButtons(index){
  const name=Object.values(seasons)[index].name
  for(const id of ['viewSeason','exploreSeason']){
   const b=$(id)
   b.textContent=name
   b.setAttribute('aria-label',name+' · Glisse à gauche ou à droite pour changer de saison')
  }
 }
 function treasures(){
  const box=$('objectSummary')
  box.hidden=c.id!==1
  if(box.hidden)return
  const items=c.tale.items
  const found=c.run.found
  const discoveries=found?items.filter(o=>found.includes(o.id)):items
  box.innerHTML='<span>'+(found?'Objets trouvés':'Objets de l’île')+' · '+discoveries.length+' / 3</span>'
  for(const item of discoveries){
   const b=document.createElement('button')
   b.title=objects.find(o=>o.id===item.id).name
   b.setAttribute('aria-label',b.title)
   b.append(illustration(item.id))
   b.onclick=()=>show(b,item,'Brindelune',b.title,true)
   box.append(b)
  }
  if(!discoveries.length)box.append(c.data.book.items.length===3?'Collection complète':'Aucun nouvel objet')
 }
 function end(){
  details(false)
  wishes.summary(show);treasures();legendButton()
  const {game:g,id,story}=c
  $('endTitle').textContent=id===chapter.length?'Chapitre 1 terminé':label(id)+' terminée'
  $('endName').textContent=story.name
  $('medals').innerHTML=[...stars(g.result.stars)].map((s,i)=>'<i style="--step:'+i*.16+'s">'+s+'</i>').join('')+(g.result.gold?'  ·  Or':'')
  $('medals').setAttribute('aria-label',g.result.stars+' étoiles sur 3')
  $('summary').textContent=g.score+' pts'
  $('records').textContent='Record de '+c.data.best[id]+' pts  ·  '+g.stats.closed+' régions closes'
  $('memory').textContent=story.memory.join(' ')
  tales.end()
  $('next').textContent=id===chapter.length?'Les îles ›':'Île suivante ›'
  document.body.classList.add('review')
  if(!panel.open)panel.show()
  frame()
 }
 function hud(ghost,shown,choosing){
  const {game:g,story,id}=c,done=g.ended,s=seasons[g.season],t=c.target
  $('number').textContent=(c.developer?'DEV   /   ':'Chapitre 1   /   ')+label(id)
  $('islandTitle').textContent=$('storyTitle').textContent=story.name
  $('quote').textContent=story.intro.join(' ')
  const wet=g.board.free||!c.developer
  $('howToPlace').textContent=(g.board.free?'Chaque pose ouvre les cases voisines. ':'Les contours fins dessinent toute l’île. ')+
   (wet?'Touche un point blanc, ou le point doré pendant le guide, pour voir le terrain en reflet et les points. ':'Touche une case claire, ou la case dorée pendant le guide, pour voir la miniature et les points. ')+
   'Les côtés verts indiquent un bonus, les rouges une pénalité. Touche à nouveau la même case pour poser. Une autre case déplace l’aperçu. Touche le vide pour annuler. Une pose validée est définitive.'
  $('adventure').textContent=story.def.intention+' '+advice[s.index]
  $('exploreSeason').hidden=!c.memory
  $('seasonTitle').parentElement.hidden=c.memory
  $('seasonTitle').textContent=s.name
  $('pips').innerHTML=Array.from({length:g.seasonLength},(_,i)=>'<i'+(i<g.inSeason?' class="filled"':'')+'></i>').join('')
  $('pips').setAttribute('aria-label',g.inSeason+' poses sur '+g.seasonLength+' dans la saison')
  $('reserve').textContent=c.pending?'Dernier choix':done?'Île terminée':g.queue.remaining+' tuile'+(g.queue.remaining>1?'s':'')+' à poser'
  $('grid').textContent=shown?'Vue libre':'Cases'
  $('grid').hidden=done||choosing
  $('label').textContent=(g.board.tiles.size+Number(!!c.legend?.placed))+' / '+g.board.cells+' cases'
  if(g.board.free){
   $('label').textContent=done?(g.board.placed+Number(!!c.legend))+' cases':g.placements+' / '+(g.placements+g.queue.remaining)+' poses'
  }
  const offer=c.canBuildHouse&&!choosing&&!ghost
  $('playHouse').hidden=!offer
  $('advice').classList.toggle('freeCoast',wet)
  $('advice').hidden=done||!shown||choosing||offer
  $('tip').textContent=ghost?'Touche à nouveau la même case pour poser.':t?t[2]:id===1&&g.placements===7&&c.run.guide?'À toi de jouer. Chaque point blanc ouvre de nouvelles rives.':g.inSeason===0&&id>1&&!g.placements?story.def.intention:advice[s.index]
  if(g.board.free&&!t&&!ghost&&!g.placements&&id===1)$('tip').textContent='Touche un point blanc pour faire émerger la terre.'
  wishes.hud(ghost)
  tales.hud()
  if(ghost)tales.clear()
  $('skip').hidden=!t
  $('reset').hidden=done
  $('tray').replaceChildren()
  if(choosing)$('tray').textContent='✦ Tuile légendaire'
  else if(done)$('tray').textContent=story.name
  else for(const [i,tile] of g.queue.list.entries()){
   const el=document.createElement('div'),f=index(tile)
   el.className=i?'waiting':'current'
   el.innerHTML=art(f)+'<div><em>'+(i?'Puis':'À poser')+'</em>'+names[f]+'</div>'
   $('tray').append(el)
  }
  $('undo').hidden=done||!ghost
  $('place').classList.toggle('lastChoice',c.pending&&!choosing)
  $('place').disabled=!choosing&&!done&&!ghost&&shown
  $('place').textContent=choosing?'Annuler':c.pending?'Dernier choix ›':done?'Bilan':!shown?'Construire':'Poser'
  const next=g.thresholds.find(n=>n>g.score)
  let info=c.pending?'Choisis une fusion ou termine l’île.':done?'Île terminée · '+stars(g.result.stars):!shown?'Explore ton île':next?'Prochaine étoile à '+next+' pts':'Trois étoiles obtenues'
  if(ghost){
   const p=g.preview(ghost.q,ghost.r)
   const explain=[...p.edges,...p.base].filter(b=>b.pts).filter(b=>b.label).map(b=>(b.pts>0?'+':'')+b.pts+' '+b.label)
   if(p.closes.length)explain.unshift('Région close')
   info='Aperçu  '+(p.total>0?'+':'')+p.total+' pts'+(explain.length?'  ·  '+explain.slice(0,2).join(' · '):'')
  }
  if(choosing)info='Touche une case dorée pour voir la maison.'
  $('info').textContent=c.failed||c.blocked?warn:info
 }
 return {hud,end,reframe,changeSeason,leave,seasonButtons,cards,tales,progress:wishes.announce,clearNews(){wishes.clearNews();tales.clear()}}
}
