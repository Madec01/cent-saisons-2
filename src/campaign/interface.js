import {commentCard} from './feedback.js'
import {locks,fragmentCount} from './locks.js'
import {isWind,isOpal,homeSea,regions} from './regions.js'
import {nauticalAtlas} from './nautical-atlas.js'
import {alternateUI,branchLabel} from './alternate-ui.js'
import {gardens} from './house.js'
import {volumes} from './volumes.js'
import {illustration} from './relic-view.js'
import {storyBook} from './book.js'
import {wishPanel} from './wish-panel.js'
import { chapter } from './chapter.js'
import {thresholds,harmony,invitation} from './harmony.js'
import { islandThresholds } from '../data/campaign.js'
const $=id=>document.getElementById(id)
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
const label=n=>'Île '+String(n).padStart(2,'0')
const windHand=['Pic de jade','Bambous','Village','Herbes','Bassin','Rizière','Colline','Lotus','Lande','Galets','Cerisiers','Pâturage']
const warn='Sauvegarde locale indisponible. Exporte ta progression avant de quitter.'
const advice=[
 'Au printemps, rapproche l’eau des montagnes et des champs.',
 'En été, une prairie sans eau, forêt ni marais voisin se dessèche.',
 'En automne, chaque verger rapporte des points pour ses hameaux voisins.',
 'En hiver, les hameaux au bord de la même eau gelée se retrouvent pour une veillée.'
]

export function campaignUI(c,{refreshThread,renderer,atlasKit,onSail,open,home,skip,icons,index,names,bookNames,seasons,visit,sound,collect,coffer,frame,viewSeason,visitHouse}){
 const wishes=wishPanel(c,visit,refreshThread),tales=storyBook(c,{refreshThread,sound,collect,coffer,icons,names,bookNames})
 const art=i=>'<img alt="" src="'+atlasKit.icon((isOpal(c.id)?'opal:':'')+(i===11?'pasture':atlasKit.keys[i]))+'">'
 const atlas=nauticalAtlas(renderer,c,chapter,(...args)=>present(...args),open,onSail,atlasKit)
 const present=(id,restart=false)=>{
  if(id>c.limit)return
  const story=chapter[id-1],run=c.data.runs[id]
  if(c.developer&&!c.atlasTrial&&c.free&&id===1){open(id,{restart});return}
  if((run?.moves.length||run?.house||run?.branch)&&!restart){atlas.sail(id);return}
  const {def,free,poses}=c.setup(id,restart)
  $('startTitle').textContent=label(id)+'  ·  '+poses+' graines à semer'
  $('firstPurpose').hidden=id!==1||!!c.data.plays[1]
  const welcome=invitation(id)
  $('landfall').hidden=id===1||!!c.data.plays[id]
  $('landfall').textContent=welcome.approach
  $('departureInfo').open=false
  const known=!!(run||c.data.memories[id])
  $('startName').textContent=known?story.name:'Terres inconnues'
  $('departureInfo').querySelector('summary').textContent=known?'Récit et objectifs':'Objectifs'
  if(c.data.plays[id])$('startTitle').textContent+=' · Record '+c.data.best[id]+' pts'
  $('intro').hidden=!known
  $('intro').textContent=known?story.intro.join(' '):''
  $('mission').textContent=story.def.intention+(known?' Ouvre le Livre pour suivre '+volumes[id].hero+'.':'')
  $('islandChallenge').hidden=!free
  $('islandChallenge').textContent='Défi facultatif · '+welcome.title+' — '+welcome.rule
  const goals=free&&(!run||restart||run.cycle)?thresholds(id,!run||restart||!!run.regional,!run||restart||run.breathAt===0||!run.moves.length):free?def.starFactors.map(x=>Math.round(x*def.cells)):islandThresholds(def)
  $('goals').innerHTML=goals.slice(0,3).map((value,i)=>'<span><b>'+stars(i+1)+'</b>'+value+' pts</span>').join('')
  const old=c.data.heritage?.[id]
  $('keepLandscape').hidden=!c.data.travellers?.sites[id]
  $('keepLandscape').textContent=old?'En terminant cette restauration, ton paysage décoré remplacera la précédente archive de cette île. Exporte ta partie pour conserver les deux.':'Ton paysage décoré restera consultable en archive quand tu auras terminé la nouvelle restauration.'
  $('begin').onclick=()=>{$('opening').close();atlas.sail(id,{restart})}
  alternateUI(c,id,atlas.sail)
  $('opening').showModal()
 }
 const cards=()=>{
  atlas.refresh()
  tales.cards()
  $('welcome').textContent=c.failed||c.blocked?warn:''
 }
 $('islandFeedback').onclick=$('demoFeedback').onclick=commentCard(c,chapter)
 $('demoExport').onclick=()=>$('writefile').click()
 $('home').onclick=home
 $('cancelStart').onclick=()=>$('opening').close()
 $('skip').onclick=skip
 $('preferences').onclick=()=>$('settings').showModal()
 function recovery(){
  const raw=c.rescue.read(c.storage)
  $('recoverLocal').hidden=!raw||(!c.blocked&&raw===c.export())
 }
 $('backup').onclick=()=>{
  recovery()
  $('saveResult').textContent=c.failed||c.blocked?warn:'Progression enregistrée sur cet appareil.'
  $('saves').showModal()
 }
 $('recoverLocal').onclick=()=>{
  const raw=c.rescue.read(c.storage)
  if(!raw||!confirm('Remplacer ta campagne par sa copie locale antérieure ? Tu peux d’abord exporter la partie actuelle.'))return
  try{c.import(raw)}catch{
   $('saveResult').textContent='Copie indisponible ou incompatible. La campagne actuelle est conservée.'
   return
  }
  cards();recovery()
  $('saveResult').textContent='Copie de secours restaurée.'
 }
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
   c.import(await file.text());cards();recovery();$('saveResult').textContent='Progression restaurée.'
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
   ?'Tu reprendras le voyage depuis le début. Tu perdras toutes tes parties, tes records, tes étoiles, tes souvenirs et tes collections sur cet appareil. Les autres îles seront à débloquer de nouveau.'
   :poses?'Tu perdras ta partie en cours sur cette île ('+poses+(poses===1?' pose).':' poses).'):'Tu repartiras de la première tuile de cette île.'
  $('resetKeep').textContent=all
   ?'Tes réglages, ton album photo et le jeu hors connexion resteront disponibles. Seule une sauvegarde exportée permettra de retrouver ta progression.'
   :'Tu garderas tes autres parties, tes records, tes souvenirs et toutes tes découvertes.'
  if(!all&&c.data.travellers?.sites[island])$('resetKeep').textContent+=' À la fin, ton paysage décoré prendra la place de la précédente archive de cette île.'
  $('exportBeforeReset').hidden=!all&&!c.data.travellers?.sites[island]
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
    $('welcome').textContent='Jeu réinitialisé. Le voyage peut recommencer.'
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
  b.replaceChildren(illustration(c.volume.cover),'Voir '+c.volume.short)
 }
 function house(){
  const site=c.legend
  if(!site)return
  origin=$('legend')
  details(false)
  $('souvenirs').hidden=true
  $('houseVisit').hidden=false
  $('houseVisit').querySelector('h3').textContent=c.volume.monument
  $('houseNight').hidden=c.id!==1
  $('houseProgress').textContent='✦ Tuile légendaire ✦'
  $('houseLine').textContent=c.volume.effect||gardens[site.garden].line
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
 // Le bilan laisse passer les gestes vers l’île. Fermer uniquement la fiche active.
 function dismissReview(x,y){
  const card=restore?($('houseVisit').hidden?$('endVisit'):$('houseVisit')):$('endDetails')
  if(card.hidden)return false
  const r=card.getBoundingClientRect()
  if(x<r.left||x>r.right||y<r.top||y>r.bottom){
   if(restore)back()
   else details(false)
  }
  return true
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
  box.hidden=false
  if(locks[c.id]){
   const b=document.createElement('button')
   const echo=locks[c.id].echo,loom=locks[c.id].loom||echo
   box.innerHTML='<span>'+(echo?'Pierres · '+c.book.items.length:loom?'Fils · '+c.book.items.length:'Fragments · '+fragmentCount(c.id,c.book.lock))+' / 3</span>'
   b.className='endCoffer'
   b.textContent=!loom?'Les coffres':c.book.lock.open?'✦ Rejouer':c.book.items.length===3?echo?'Éveiller':'Tisser':'Voir les indices'
   function endCoffer(){treasures();tales.end()}
   b.onclick=()=>{
    if(loom&&c.book.items.length===3)return coffer(c.id,endCoffer)
    if(!loom)$('tale').addEventListener('close',()=>{if(c.memory&&panel.open)treasures()},{once:true})
    tales.machine(c.id)
   }
   box.append(b)
   return
  }
  const items=c.tale.items
  const found=c.run.found
  const discoveries=found?items.filter(o=>found.includes(o.id)):items
  box.innerHTML='<span>'+(found?'Objets trouvés':'Objets de l’île')+' · '+discoveries.length+' / 3</span>'
  for(const item of discoveries){
   const b=document.createElement('button')
   b.title=c.volume.objects.find(o=>o.id===item.id).name
   b.setAttribute('aria-label',b.title)
   b.append(illustration(item.id))
   b.onclick=()=>show(b,item,c.story.name,b.title,true)
   box.append(b)
  }
  if(!discoveries.length)box.append(c.book.items.length===3?'Collection complète':'Aucun nouvel objet')
 }
 function end(){
  details(false)
  wishes.summary(show);treasures();legendButton()
  const {game:g,id,story}=c
  const sea=homeSea(id),next=regions[regions.indexOf(sea)+1]
  $('endTitle').textContent=id!==sea.islands.at(-1)?label(id)+' terminée':
   next?'Cap sur '+next.name.replace(/^Les /,'les '):sea.name
  const farewell=chapter.length===7&&id===7
  $('demoFarewell').hidden=!farewell
  if(farewell)$('endTitle').textContent='Fin de la démo · 7 îles'
  if(c.archive)$('endTitle').textContent='Archive · Paysage précédent'
  else if(c.run.bequest&&(id===16||id===17||id===18))$('endTitle').textContent='✦ Graine des '+(id===16?'Gorges':id===17?'Géants':'Bâtisseurs')+' · Explorer'
  $('endName').textContent=story.name
  $('medals').innerHTML=[...stars(g.result.stars)].map((s,i)=>'<i style="--step:'+i*.16+'s">'+s+'</i>').join('')+(g.result.gold?'  ·  Or':'')
  $('medals').setAttribute('aria-label',g.result.stars+' étoiles sur 3')
  $('summary').textContent=g.score+' pts'
  $('records').textContent='Record de '+c.data.best[id]+' pts  ·  '+g.stats.closed+' régions closes'
  if(g.cycle&&(c.knows('harmony')||g.cycle.events.some(e=>e.type==='festival'))){
   const h=harmony(g)
   if(h.done){
    $('medals').insertAdjacentHTML('beforeend','<i title="Harmonie parfaite" style="--step:.52s">✿</i>')
    $('medals').setAttribute('aria-label',g.result.stars+' étoiles sur 3 · Harmonie parfaite')
   }
   $('records').textContent+=' · '+(h.done?'✿ Harmonie parfaite':h.title+' '+h.progress+'/'+h.target)
  }
  if(c.run.branch){
   $('endTitle').textContent='Variante · '+branchLabel(id,c.run.branch)
   $('records').textContent='Hors classement · '+$('records').textContent
  }
  tales.end()
  const fresh=!c.run.branch&&(!c.developer||c.atlasTrial)&&c.data.plays[id]>(c.data.ink?.[id]||0)
  $('mapMark').toggleAttribute('hidden',!fresh)
  $('next').setAttribute('aria-label',fresh?'Carte mise à jour · Voir le tracé':'Retour à la carte')
  document.body.classList.add('review')
  if(!panel.open)panel.show()
  frame()
 }
 // Le moteur passe à zéro dès la pose qui termine la saison. Faire éclore
 // la dernière feuille dans la teinte précédente avant de rendre la branche nue.
 let leafGame,leafTurn
 function leaves(g,index){
  const twig=$('pips')
  if(leafGame===g&&leafTurn===g.placements)return
  const last=leafGame===g&&g.placements===leafTurn+1&&g.inSeason===0&&
   twig.children.length===g.seasonLength&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const color=last?getComputedStyle(twig).getPropertyValue('--leaf').trim():null
  leafGame=g;leafTurn=g.placements
  document.body.dataset.season=index
  twig.innerHTML=Array.from({length:g.seasonLength},(_,i)=>'<i'+(i<g.inSeason?' class="filled"':'')+'></i>').join('')
  twig.setAttribute('aria-label',g.inSeason+' poses sur '+g.seasonLength+' dans la saison')
  if(last){
   const full={backgroundColor:color,borderColor:color}
   for(const leaf of twig.children){
    const frames=[{...full,offset:.46},{}]
    if(leaf===twig.lastElementChild)frames.unshift({scale:1,offset:0},{...full,scale:1.28,offset:.22})
    else frames.unshift({...full,offset:0})
    leaf.animate(frames,{duration:620,easing:'ease-in-out'})
   }
  }
 }
 function hud(ghost,shown,choosing){
  const {game:g,story,id}=c,done=g.ended,s=seasons[g.season],t=c.target
  $('number').textContent=(c.developer?'DEV   /   ':'Chapitre '+story.def.chapter+'   /   ')+label(id)
  $('islandTitle').textContent=$('storyTitle').textContent=story.name
  $('quote').textContent=story.intro.join(' ')
  const wet=g.board.free||!c.developer
  $('howToPlace').textContent=(g.board.free?'Chaque pose ouvre les cases voisines. ':'Les contours fins dessinent toute l’île. ')+
   (wet?'Touche un point blanc, ou le point doré pendant le guide, pour voir le terrain en reflet et les points. ':'Touche une case claire, ou la case dorée pendant le guide, pour voir la miniature et les points. ')+
   'Les côtés verts indiquent un bonus, les rouges une pénalité. Touche à nouveau la même case pour poser. Une autre case déplace l’aperçu. Touche le vide pour annuler. Une pose validée est définitive.'
  $('howToPlace').textContent+=' La plume à droite ouvre le Carnet du naturaliste. Elle se colore quand un visiteur est à découvrir. Épingle une piste, suis une trace ou observe un visiteur.'
  if(c.knows('book'))$('howToPlace').textContent+=' Le Livre raconte cette île. La Sacoche contient ses trouvailles. Sur la carte, le Journal du cartographe raconte le monde.'
  if(c.knows('build'))$('howToPlace').textContent+=' Le Carnet réunit les découvertes de construction.'
  if(!c.target&&!c.memory)$('howToPlace').textContent+=' Dans ☰, tu peux annuler ta dernière pose ordinaire tant qu’aucune découverte, action spéciale ou nouvelle saison ne l’a suivie. Un monument en place fixe le paysage.'
  $('fusionHelp').hidden=!c.knows('build')
  if(g.cycle&&c.knows('pocket'))$('howToPlace').textContent+=' Glisse une graine en réserve. Dès la pose suivante, touche sa miniature pour la reprendre.'
  if(g.cycle&&c.knows('power'))$('howToPlace').textContent+=' Touche le nom du pouvoir sous la branche pour l’utiliser.'
  if(g.cycle&&c.knows('promises'))$('howToPlace').textContent+=' Consulte les promesses sur la branche. Les dons portent une étoile.'
  $('adventure').textContent=story.def.intention+' '+advice[s.index]
  $('exploreSeason').hidden=!c.memory
  $('seasonTitle').parentElement.hidden=c.memory
  document.body.classList.toggle('previewing',!!ghost)
  document.body.classList.toggle('freeView',!shown&&!done)
  leaves(g,s.index)
  $('seasonTitle').textContent=s.name
  $('reserve').textContent=c.pending?'Dernier choix':done?'Île terminée':g.queue.remaining+' graine'+(g.queue.remaining>1?'s':'')+' à semer'
  if(c.run.branch&&!done)$('reserve').textContent=branchLabel(id,c.run.branch)+' · '+$('reserve').textContent
  if(!document.body.classList.contains('contemplating')){
   $('grid').textContent=$('grid').title=shown||done?'Contempler l’île':'Reprendre la construction'
  }
  $('grid').hidden=c.pending||choosing
  $('label').textContent=(g.board.tiles.size+Number(!!c.legend?.placed))+' / '+g.board.cells+' cases'
  if(g.board.free){
   $('label').textContent=done?(g.board.placed+Number(!!c.legend))+' cases':g.placements+' / '+(g.placements+g.queue.remaining)+' poses'
  }
  const offer=(c.canBuildHouse||c.puzzleReady)&&!choosing&&!ghost
  $('playHouse').hidden=!offer
  if(offer){
   $('playHouse').firstChild.textContent='✦ '+(c.puzzleReady?(locks[c.id].echo?'Échos':locks[c.id].loom?'Tisser':c.book.lock.pieces[c.chestIndex()]?'Reprendre':'Ouvrir le coffre'):c.volume.action)+' '
   $('playHouse').lastElementChild.textContent=c.puzzleReady?(locks[c.id].echo?'3 pierres':locks[c.id].loom?'3 fils':fragmentCount(c.id,c.book.lock)+' / 3 fragments'):'Hors tour'
  }
  $('advice').classList.toggle('freeCoast',wet)
  $('tip').textContent=ghost?'Touche à nouveau la même case pour poser.':t?t[2]:id===1&&g.placements===7&&c.run.guide?'À toi de jouer. Chaque point blanc ouvre de nouvelles rives.':g.inSeason===0&&id>1&&!g.placements?story.def.intention:advice[s.index]
  if(g.board.free&&!t&&!ghost&&!g.placements&&id===1)$('tip').textContent='Touche un point blanc pour faire émerger la terre.'
  if(id===1&&!t&&!ghost&&!g.placements&&c.run.lessons===false)
   $('tip').textContent='Pose librement. Pour retrouver les conseils, touche ☰ puis « Reprendre le guide ».'
  const wishHint=wishes.hud(ghost)
  const hint=wishHint||!!t||!g.placements&&id===1
  $('advice').hidden=done||!shown||choosing||!hint||(offer&&!$('tip').querySelector('.threadNote'))
  $('info').hidden=!(ghost||choosing||c.pending||c.failed||c.blocked)
  tales.hud()
  if(ghost)tales.clear()
  $('skip').hidden=!t
  $('reset').hidden=done
  $('pocket').hidden=!g.cycle||!c.knows('pocket')||!!t||!shown||done||choosing
  const held=g.queue.held
  if(!$('pocket').hidden&&held)$('pocketTile').innerHTML=art(index(held))
  if(!held)$('pocketTile').replaceChildren()
  $('tray').replaceChildren()
  if(choosing)$('tray').textContent='✦ Tuile légendaire'
  else if(done)$('tray').textContent=story.name
  else for(const [i,tile] of g.queue.list.slice(0,3).entries()){
   const el=document.createElement('div'),f=index(tile)
   el.className=i?'waiting':'current'
   const label=isWind(c.id)?windHand[f]??names[f]:names[f]
   el.title=names[f]
   el.innerHTML=art(f)+'<div><em>'+(i?'Puis':'À poser')+'</em>'+label+'</div>'
   $('tray').append(el)
  }
  // Les actions hors pose restent accessibles dans le bandeau.
  $('place').hidden=!!ghost||(!choosing&&!done&&shown)
  $('place').classList.toggle('lastChoice',c.pending&&!choosing)
  $('place').textContent=choosing?'Annuler':c.pending?'Dernier choix ›':done?'Bilan':'Construire'
  const next=g.thresholds.find(n=>n>g.score)
  let info=c.pending?(c.knows('build')?'Choisis une fusion ou termine l’île.':'Dernier choix avant le survol.'):done?'Île terminée · '+stars(g.result.stars):!shown?'Explore ton île':next?'Prochaine étoile à '+next+' pts':'Trois étoiles obtenues'
  const p=ghost?g.preview(ghost.q,ghost.r):null
  if(p){
   const explain=[...p.edges,...p.base].filter(b=>b.pts).filter(b=>b.label).map(b=>(b.pts>0?'+':'')+b.pts+' '+b.label)
   if(p.closes.length)explain.unshift('Région close')
   info='Aperçu  '+(p.total>0?'+':'')+p.total+' pts'+(explain.length?'  ·  '+explain.slice(0,2).join(' · '):'')
  }
  if(choosing)info='Touche un point doré pour faire émerger une nouvelle terre.'
  $('info').textContent=c.failed||c.blocked?warn:info
  return p
 }
 return {atlas,hud,end,reframe,changeSeason,leave,dismissReview,seasonButtons,cards,tales,progress:wishes.announce,clearNews(){wishes.clearNews();tales.clear()}}
}
