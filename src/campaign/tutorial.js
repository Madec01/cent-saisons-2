import {escales,readEscales} from './escales.js'
import {previewLinks} from './vital-lens.js'
import {promisedSite} from './landscapes.js'
import {promiseLabel} from './shorelight.js'
import {landscapeGoal} from './harmony.js'
import {cameraGestures,cameraWalk,fieldLinks,canTeach,guideHidden,courses,terrain,links,lesson,teaching,breakdown,tileName,signed} from './lessons.js'

const $=id=>document.getElementById(id)
let dismissed,highlighted,resumed

// Les repères restent attachés aux commandes pendant un zoom ou une rotation.
// Une seule cible à la fois, sans calque au-dessus de la zone tactile.
function clearHint(){
 if(!highlighted)return
 highlighted.node.classList.remove('lessonFocus')
 highlighted.node.removeAttribute('aria-describedby')
 highlighted=null
}
function highlight(id,next,description='tip'){
 const node=id==='branch'?$('seasonTitle').parentElement:
  id==='tray'?$('tray').querySelector('.current'):$(id)
 if(!node||node.hidden||node.disabled||node.getAttribute('aria-disabled')==='true')return
 highlighted={node,next}
 node.classList.add('lessonFocus')
 if(description)node.setAttribute('aria-describedby',description)
}

// La nuit peut tomber pendant la lecture du conseil.
export function nightHint(){
 if(highlighted?.next!=='night')return
 const button=$('dawn415')
 const id=button.hidden||document.body.classList.contains('trackingHouse')?'clock':'dawn415'
 if(highlighted.node.id===id)return
 clearHint()
 highlight(id,'night')
}

function muted(c,step){
 return dismissed?.game===c.game&&dismissed.at===c.game.placements&&dismissed.title===step?.title
}

// Prolonger la leçon à l’intérieur de la fenêtre ouverte par le joueur.
export function guidePanel(c,panel){
 panel.querySelectorAll('.lessonChoice').forEach(el=>el.classList.remove('lessonChoice'))
 if(!highlighted?.node.isConnected||!teaching(c))return
 const {node,next}=highlighted
 let selector
 if(panel.id==='cyclePanel'&&node.matches('.seasonLine,#quickPower')){
  if(c.target)return
  selector=next==='ripe'?'[data-guide=ripe]':'.choices button:enabled'
 }else if(panel.id==='settings'){
  if(next==='day')selector='#dayLength,#nightMode415'
  if(next==='night')selector='#nightMode415'
  if(selector)$('timeSettings').open=true
 }else if(panel.id==='islandMenu'){
  selector={fit:'#fit',life:'#life33'}[next]
 }
 if(!selector)return
 const choices=panel.querySelectorAll(selector)
 for(const node of choices)node.classList.add('lessonChoice')
 if(choices.length){
  const node=choices[0],scroller=node.closest('.adjust')||panel
  const box=node.getBoundingClientRect(),frame=scroller.getBoundingClientRect()
  if(scroller!==panel||box.bottom>frame.bottom-12)scroller.scrollTop+=box.top-frame.top-(scroller===panel?54:32)
 }
}

function add(parent,tag,text){
 const node=document.createElement(tag)
 node.textContent=text
 parent.append(node)
 return node
}

function openScore(c,rows,total,candidate,life,restartAdvice){
 const g=c.game
 const body=$('balance')
 body.replaceChildren()
 const row=(title,value)=>{
  const div=add(body,'div',title)
  add(div,'b',signed(value))
  div.dataset.sign=Math.sign(value)
  return div
 }
 add(body,'h3','Aperçu · '+tileName(g.current,g.def.id))
 for(const [text,pts] of rows)row(text,pts)
 row('Total de la pose',total).className='subtotal'
 previewLinks(body,life,candidate,c.id)
 const clue=$('cycleHint')
 if(candidate&&clue&&!clue.hidden&&clue.textContent)add(body,'p',clue.textContent)
 if(life&&c.id===4){
  add(body,'p','++ excellent, + bon, • neutre, − défavorable. Les liens font grandir les deux terres. Les points peuvent varier selon la saison.')
  if(guideHidden(c)&&!c.developer){
   const resume=add(body,'button','Réactiver les conseils du jeu')
   resume.type='button'
   resume.onclick=()=>{
    resumeGuide(c)
    $('account').close()
    restartAdvice()
   }
  }
 }
 add(body,'p','Chaque côté compte une fois. Les points du changement de saison sont calculés séparément. Rien n’est posé tant que tu ne retouches pas la case.')
 if(!c.knows('harmony')&&!c.target){
  const before=landscapeGoal(g),after=landscapeGoal(g,candidate)
  if(before.progress!==after.progress){
   add(body,'h3',after.title+' · '+before.progress+' → '+after.progress+' / '+after.target)
   add(body,'p','Défi facultatif · '+after.rule)
  }
 }
 $('account').showModal()
 $('account').scrollTop=0
}

export function resumeGuide(c){
 dismissed=null
 resumed={game:c.game,at:c.game.placements}
 if(c.id===4)delete c.data.harmonyExplained
 c.setLessons(true)
}

// Même contenu en partie et en relecture, y compris sur une île déjà terminée.
export function manual(c,refresh){
 const history=$('escaleLinks')
 history.replaceChildren()
 for(let id=courses.length;id>0;id--){
  if(!c.data.plays[id])continue
  for(const entry of escales(id,courses.length)){
   const link=add(history,'button',entry.title)
   link.setAttribute('aria-haspopup','dialog')
   link.onclick=()=>readEscales([entry],courses[id-1].name,true)
  }
 }
 $('escaleHistory').hidden=!history.childElementCount
 const list=$('lessonList'),select=$('linkTile')
 select.replaceChildren()
 for(const [id,title] of Object.entries(terrain(c.id))){
  if(id!=='ruins')select.add(new Option(title,id))
 }
 select.value=select.querySelector('[value="'+c.game.current?.family+'"]')?c.game.current.family:'meadow'
 select.onchange=()=>{
  const table=$('linkPairs')
  table.replaceChildren()
  for(const [name,value] of links(select.value,c.id).sort((a,b)=>b[1]-a[1])){
   const item=add(table,'div',name)
   item.dataset.sign=Math.sign(value)
   add(item,'b',signed(value))
  }
 }
 select.onchange()
 list.replaceChildren()
 if(c.game.cycle&&!c.knows('harmony')&&!c.target){
  const h=landscapeGoal(c.game)
  const note=add(list,'div','')
  add(note,'b',h.title+' · '+(h.done?'✓':h.progress+' / '+h.target))
  add(note,'p','Défi facultatif · '+h.rule+' Touche le score pour suivre ce paysage.')
 }
 if(c.data.vitality||c.id>=4){
  const breath=add(list,'details','')
  add(breath,'summary','Harmonie · Le Souffle de vie')
  add(breath,'p','Au premier toucher, lis chaque bord. ++ excellent, + bon, • neutre, − défavorable. Touche « Détail » pour retrouver chaque voisin. Essaie une autre case ou retouche la même pour planter.')
  add(breath,'p','Le pourcentage compare toute l’île avant et après. Il tient compte de la qualité et de la diversité des liens. Un bon lien peut donc faire baisser une moyenne déjà élevée. Les points, eux, dépendent aussi de la saison.')
  add(breath,'p','Touche le rameau près du score. Sur chaque terre, 100 % correspond à six rangs d’épanouissement. Touche une terre pour isoler sa région en or. Les liserés verts montrent les bons liens, les doubles les excellents, les tirets corail les désaccords. Maintiens le doigt pour lire chaque côté.')
  add(breath,'p','Un bon voisin fait grandir les deux terres. Dès le troisième rang, les prés fleurissent en massifs et les rues se garnissent de maisons. Revisite tes îles depuis la carte. Leur paysage peut s’enrichir sans changer leur score.')
  add(breath,'p','À la nuit tombée, les villageois célèbrent le retour de leur île. Plus son harmonie finale est haute, plus le feu d’artifice prend de l’ampleur.')
  add(breath,'p','L’harmonie multiplie progressivement les gains positifs de pose, jusqu’à ×1,50. Les étoiles restent facultatives. Touche le score pour connaître le prochain palier.')
  add(breath,'p','La clôture célèbre un groupe entouré. Sa vitalité influence la fête. Les prés se couvrent de fleurs, le vent traverse les bois et les lacs se rident.')
 }
 $('cameraGuide').textContent=cameraGestures+' '+cameraWalk+' Touche la graine en main pour retrouver les régions de sa famille. Les points teintés les prolongent. Un point qui bat deux fois relie plusieurs régions. Essaie la pose pour les voir réagir ensemble.'
 for(const [i,course] of courses.entries()){
  if(i>=c.limit||i+1!==c.id&&!c.data.plays[i+1])continue
  const current=c.id===i+1&&!c.data.plays[c.id]
  const lessons=course.lessons.filter(([at])=>!current||at<=c.game.placements)
  if(!lessons.length)continue
  const chapter=add(list,'details','')
  add(chapter,'summary',course.name+' · '+course.theme)
  for(const [at,title,text] of lessons){
   const line=add(chapter,'div','')
   add(line,'b',title)
   add(line,'p',text)
   if(i===0&&at===2)add(line,'p',fieldLinks)
   if(c.id===i+1&&c.game.placements===at)line.className='currentLesson'
  }
  if(!current)for(const [title,text] of course.extra||[]){
   const line=add(chapter,'div','')
   add(line,'b',title)
   add(line,'p',text)
  }
 }
 const nature=add(list,'details','')
 add(nature,'summary','Carnet du naturaliste')
 add(nature,'p','Touche la plume à droite pour ouvrir le carnet de l’île. Quand elle se colore, cherche une étoile dans le sommaire. L’emblème de l’île est en tête. Touche « Comment l’attirer ? » pour voir son habitat, sa saison et son heure.')
 add(nature,'p','Épingle une piste pour garder son indice à l’écran. Touche une fois un animal sur l’île ou choisis « Observer » dans sa fiche. Laisse la caméra le suivre deux secondes pour dessiner son portrait. Touche l’île pour revenir. Sur une île restaurée, choisis « Explorer ». Si le refuge est prêt, sa fiche te permet de rejoindre la bonne saison et la bonne heure.')
 const photos=add(list,'details','')
 add(photos,'summary','Album du voyageur')
 add(photos,'p','En construction, touche l’appareil pour prendre une photo. En promenade, touche-le une fois pour cadrer et une seconde pour photographier. Tu peux figer la scène, changer de format et activer la grille. Elle disparaît sur la photo.')
 add(photos,'p','Pour une vue dégagée, choisis Horizon. L’île se tourne légèrement si un relief masque la vue. Les trésors reviennent quand tu quittes la promenade.')
 add(photos,'p','L’album du Journal de bord garde tes 12 dernières photos et cartes postales sur cet appareil. Pendant une observation, la dernière photo de l’espèce remplace aussi son portrait dans le carnet. Il y reste même si le cliché quitte l’album.')
 if(c.data.plays[16]){
  const seeds=add(list,'details','')
  add(seeds,'summary','Graines voyageuses')
  add(seeds,'p','Dans une région, touche une île restaurée puis « Faire grandir ». Sur les points clairs, un toucher essaie le relief et un second le garde. Tu peux le retirer sans perdre ta graine.')
  if(c.data.plays[17])add(seeds,'p','Sème les Géants sur une forêt. L’eau attire un saule, le relief un gardien des cimes. Ailleurs pousse un chêne. Du printemps à l’automne, reviens au crépuscule pour observer ses visiteurs.')
  add(seeds,'p','Les Gorges transforment l’eau selon ses rives.'+(c.data.plays[18]?' Les Bâtisseurs s’installent sur un village ou sur une terre voisine.':''))
 }
 const toggle=$('lessonToggle')
 toggle.hidden=!canTeach(c)
 toggle.textContent=teaching(c)?'Masquer les conseils pour cette île':'Reprendre le guide'
 toggle.onclick=()=>{
  if(teaching(c)){clearGesture();c.setLessons(false)}
  else resumeGuide(c)
  $('guide').close()
  refresh()
 }
 $('lessonBook').open=true
}

export function preferThread(c){
 if(!teaching(c)||!c.run?.cycle)return
 if((c.book.thread||c.data.nature?.pin?.island===c.id)&&!c.target){
  const step=lesson(c)
  if(step)dismissed={game:c.game,at:c.game.placements,title:step.title}
 }
}

// Un aperçu, un passage en promenade ou une ouverture du livre ne valide rien.
const introduced=new WeakSet()
export function confirmHarmonyLesson(c){
 if(introduced.has(c.game)&&!c.developer)c.data.harmonyExplained=true
}
export function teach(c,ghost,shown,choosing,mode,preview,restartAdvice){
 const advice=$('advice'),title=$('lessonName'),tip=$('tip'),detail=$('explainPose')
 const g=c.game
 clearHint()
 title.hidden=detail.hidden=$('dismissLesson').hidden=true
 advice.classList.remove('teaching')
 if(!shown||choosing||c.memory||g.ended||!courses[c.id-1]||!g.cycle||c.failed||c.blocked)return
 const active=teaching(c)
 if(ghost&&!mode){
  const rows=breakdown(g,ghost.q,ghost.r,preview)
  const nonzero=rows.filter(([,v])=>v)
  detail.textContent='Aperçu  '+signed(preview.total)+' pts  ·  Détail ›'
  const site=promisedSite(g,ghost)
  if(preview.closes.length||site){
   const label=document.createElement('span')
   label.className='closePromise'
   label.textContent=preview.closes.length?promiseLabel(c.id,preview.closes)+' ':'✧ '+site.title+' '
   detail.prepend(label)
  }
  detail.onclick=()=>openScore(c,rows,preview.total,{q:ghost.q,r:ghost.r,tile:g.current},preview.vitality,restartAdvice)
  detail.hidden=false
  $('info').hidden=true
  const step=active&&lesson(c)
  if(step?.next==='detail'&&!muted(c,step)){
   highlight('explainPose',null,c.target?'tip':null)
  }
  if(active&&c.target){
   title.textContent=nonzero.length>1?nonzero.map(([,v],i)=>i?signed(v):v).join('  ')+'  =  '+preview.total:nonzero[0]?.[0]||'Aperçu'
   title.hidden=false
   if(!g.placements&&g.current.family==='meadow')tip.textContent='Chaque tuile est une graine du Souvenir. Retouche la même case pour y envoyer ta graine de prairie.'
   else if(c.id===1&&g.placements===2&&g.current.family==='field')
    tip.textContent='Le champ touche le hameau (+2). Vert pour un gain, rouge pour une perte. Retouche la case pour planter.'
   else if(!tip.textContent.includes('·'))tip.textContent='Retouche la même case pour planter cette graine.'
  }
  return
 }
 // Une ancienne partie de Portécume peut reprendre entre deux leçons,
 // y compris lors d'une nouvelle restauration ou dans le scénario de départ.
 const catchUp=c.id===4&&!mode&&!ghost&&!guideHidden(c)&&!c.data.harmonyExplained&&
  (!c.developer||c.tutorialTrial||!g.placements)&&g.breathAt!=null
 if(!active&&!catchUp)return
 const intro=courses[3].lessons[0]
 let step=active&&lesson(c,mode,ghost)
 if(catchUp&&!step&&!tip.querySelector('.threadNote')){
  const [,title,text,focus]=intro
  step={title,text,focus}
 }
 if(step?.title===intro[1]&&c.data.harmonyExplained&&!c.tutorialTrial)step=null
 if(!step&&active&&!mode&&resumed?.game===g&&resumed.at===g.placements&&!tip.querySelector('.threadNote')){
  const next=courses[c.id-1].lessons.some(([at])=>at>g.placements)
  step={title:'Guide réactivé',text:next?'Les prochains conseils apparaîtront au fil des poses.':'Tu peux relire les conseils dans ☰ → Guide et objectif.'}
 }
 if(!step||muted(c,step))return
 const prior=!advice.hidden&&!c.target&&Array.from(tip.childNodes)
 if(step.title===intro[1])introduced.add(g)
 title.textContent=step.title
 title.hidden=false
 tip.textContent=step.text
 advice.hidden=false
 clearGesture()
 advice.classList.add('teaching')
 if(step.focus){
  const legend=step.next==='legend'&&!$('playHouse').hidden
  const fallback=step.focus==='quickPower'&&$('quickPower').hidden
  highlight(legend?'playHouse':fallback?'branch':step.focus,step.next)
  nightHint()
 }
 $('branchTip').hidden=$('pocketTip').hidden=true
 if(!c.target){
  $('dismissLesson').hidden=false
  $('dismissLesson').onclick=()=>{
   dismissed={game:g,at:g.placements,title:step.title}
   if(step.title===intro[1]&&!c.developer){
    confirmHarmonyLesson(c)
    c.save()
   }
   $('dismissLesson').hidden=true
   advice.classList.remove('teaching')
   title.hidden=true
   clearHint()
   if(prior)tip.replaceChildren(...prior)
   else advice.hidden=true
   if(!$('dawn415').hidden)firstGesture(c,'night')
  }
 }
}

// Les premiers gestes ont leur propre rythme. Ces légendes ne remplacent
// jamais une leçon, une indication de pose ou une annonce du Livre.
let gesture,gestureTimer
const seen=new WeakMap()
export function clearGesture(kind){
 if(!gesture||kind&&gesture.dataset.hint!==kind)return
 clearTimeout(gestureTimer)
 gesture.remove()
 gesture=null
}
// Une empreinte seule ne suffit pas. Attendre une trouée entre deux leçons.
let nextLook=0
export function observationHint(c,nature,camera){
 if(c?.id!==1||!nature||gesture||highlighted||seen.get(c.data)?.has('animal'))return
 const now=performance.now()
 if(now<nextLook)return
 nextLook=now+500
 if(!teaching(c)||c.target||c.failed||c.blocked||!$('advice').hidden||
    Object.keys(c.data.nature?.seen||{}).length||document.body.matches('.sowing'))return
 if(nature.hasVisitor(camera))firstGesture(c,'animal')
}
export function firstGesture(c,kind){
 if(!c?.game||c.id!==1||!teaching(c)||gesture||!c.game.placements||highlighted||
    !$('advice').hidden||!$('info').hidden||!$('playHouse').hidden||
    document.body.matches('.previewing,.contemplating,.meetingTree,.departing,.atlas,.review,.inField,.trackingHouse,.quiet')||
    document.querySelector('dialog[open],#treeNotice:not([hidden]),#taleNews:not([hidden]),#wishNews:not([hidden])'))return
 let hints=seen.get(c.data)
 if(!hints)seen.set(c.data,hints=new Set())
 if(hints.has(kind))return
 hints.add(kind)
 gesture=document.createElement('span')
 gesture.id='gestureHint'
 gesture.setAttribute('role','status')
 gesture.dataset.hint=kind
 gesture.textContent=kind==='animal'?'Tu vois un animal ? Touche-le une fois, puis laisse la caméra le suivre deux secondes.':
  kind==='night'?'Maintiens « Jusqu’à l’aube » pour accélérer la nuit ×4. Touche l’heure pour les réglages.':'Pour revoir toute l’île, touche ☰ puis Recentrer.'
 $('advice').after(gesture)
 gestureTimer=setTimeout(()=>clearGesture(),6200)
}
