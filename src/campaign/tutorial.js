import {courses,land,links,lesson,teaching,breakdown,tileName,signed} from './lessons.js'

const $=id=>document.getElementById(id)
let dismissed,highlighted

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
 if(panel.id==='cyclePanel'&&node.matches('.seasonLine,#quickPower,#quickGift')){
  if(c.target)return
  if(next==='gift')selector='[data-do="'+c.game.cycle.gift+'"]:enabled'
  else if(next==='promise'||next==='harmony')selector='[data-guide="'+next+'"]'
  else if(next==='ripe')selector='[data-guide=ripe]'
  else if(next==='evolutions')selector='summary'
  else selector='.choices button:enabled'
 }else if(panel.id==='settings'){
  if(next==='day')selector='#dayLength,#nightMode415'
  if(next==='night')selector='#nightMode415'
 }else if(panel.id==='islandMenu'){
  selector={fit:'#fit',animals:'#animals',life:'#life33'}[next]
 }else if(panel.id==='notebook'&&node.id==='discover'){
  selector=next==='building'&&panel.querySelector('.ready button')?'.ready button':'[data-recipe="observatory"]'
 }
 if(!selector)return
 const choices=panel.querySelectorAll(selector)
 for(const node of choices)node.classList.add('lessonChoice')
 if(choices.length){
  const node=choices[0],box=node.getBoundingClientRect(),frame=panel.getBoundingClientRect()
  if(panel.id==='settings'||box.bottom>frame.bottom-12)panel.scrollTop+=box.top-frame.top-54
 }
}

function add(parent,tag,text){
 const node=document.createElement(tag)
 node.textContent=text
 parent.append(node)
 return node
}

function openScore(g,rows,total){
 const body=$('balance')
 body.replaceChildren()
 const row=(title,value)=>{
  const div=add(body,'div',title)
  add(div,'b',signed(value))
  div.dataset.sign=Math.sign(value)
  return div
 }
 add(body,'h3','Aperçu · '+tileName(g.current))
 for(const [text,pts] of rows)row(text,pts)
 row('Total de la pose',total).className='subtotal'
 add(body,'p','Chaque côté compte une fois. Les points du changement de saison sont calculés séparément. Rien n’est posé tant que tu ne retouches pas la case.')
 $('account').showModal()
 $('account').scrollTop=0
}

// Même contenu en partie et en relecture, même après avoir terminé le Nord.
export function manual(c,refresh){
 const list=$('lessonList'),select=$('linkTile')
 if(!select.options.length)for(const [id,title] of Object.entries(land)){
  if(id!=='ruins')select.add(new Option(title,id))
 }
 select.value=select.querySelector('[value="'+c.game.current?.family+'"]')?c.game.current.family:'meadow'
 select.onchange=()=>{
  const table=$('linkPairs')
  table.replaceChildren()
  for(const [name,value] of links(select.value).sort((a,b)=>b[1]-a[1])){
   const item=add(table,'div',name)
   item.dataset.sign=Math.sign(value)
   add(item,'b',signed(value))
  }
 }
 select.onchange()
 list.replaceChildren()
 for(const [i,course] of courses.entries()){
  if(i>=c.limit||i+1!==c.id&&!c.data.plays[i+1])continue
  const chapter=add(list,'details','')
  add(chapter,'summary',course.name+' · '+course.theme)
  const current=c.id===i+1&&!c.data.plays[c.id]&&c.run.intro!==undefined
  for(const [at,title,text] of course.lessons){
   if(current&&at>c.game.placements)continue
   const line=add(chapter,'div','')
   add(line,'b',title)
   add(line,'p',text)
   if(c.id===i+1&&c.game.placements===at)line.className='currentLesson'
  }
  if(!current)for(const [title,text] of course.extra){
   const line=add(chapter,'div','')
   add(line,'b',title)
   add(line,'p',text)
  }
 }
 const toggle=$('lessonToggle')
 toggle.hidden=!c.game.cycle||c.id>3||c.game.ended||!!c.data.plays[c.id]||c.developer&&!c.tutorialTrial
 toggle.textContent=c.data.guideOff?'Réactiver les conseils du Nord':'Masquer les conseils du Nord'
 toggle.onclick=()=>{
  dismissed=null
  c.data.guideOff=!c.data.guideOff
  if(c.data.guideOff&&c.target)c.skip()
  else{
   if(!c.data.guideOff&&c.id===1&&!c.game.placements&&!c.run.cycle.length)c.run.guide=true
   c.save()
  }
  $('guide').close()
  refresh()
 }
 $('lessonBook').open=true
}

export function teach(c,ghost,shown,choosing,mode,preview){
 const advice=$('advice'),title=$('lessonName'),tip=$('tip'),detail=$('explainPose')
 const g=c.game
 clearHint()
 title.hidden=detail.hidden=$('dismissLesson').hidden=true
 advice.classList.remove('teaching')
 if(!shown||choosing||c.memory||g.ended||c.id>3||!g.cycle||c.failed||c.blocked)return
 const active=teaching(c)
 if(ghost&&!mode){
  const rows=breakdown(g,ghost.q,ghost.r,preview)
  const nonzero=rows.filter(([,v])=>v)
  detail.textContent='Aperçu  '+signed(preview.total)+' pts  ·  Détail ›'
  detail.onclick=()=>openScore(g,rows,preview.total)
  detail.hidden=false
  $('info').hidden=true
  const step=active&&lesson(c)
  if(step?.next==='detail'&&!muted(c,step)){
   highlight('explainPose',null,c.target?'tip':null)
  }
  if(active&&c.target){
   title.textContent=nonzero.length>1?nonzero.map(([,v],i)=>i?signed(v):v).join('  ')+'  =  '+preview.total:nonzero[0]?.[0]||'Aperçu'
   title.hidden=false
   if(!g.placements&&g.current.family==='meadow')tip.textContent='Chaque tuile est une graine du Souvenir. Celle-ci fera renaître une prairie. Retouche la case pour la planter.'
   else if(!tip.textContent.includes('·'))tip.textContent='Retouche la même case pour planter cette graine.'
  }
  return
 }
 if(!active)return
 const step=lesson(c,mode,ghost)
 if(!step||muted(c,step))return
 const prior=!advice.hidden&&!c.target&&tip.textContent
 title.textContent=step.title
 title.hidden=false
 tip.textContent=step.text
 advice.hidden=false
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
   $('dismissLesson').hidden=true
   advice.classList.remove('teaching')
   title.hidden=true
   clearHint()
   if(prior)tip.textContent=prior
   else advice.hidden=true
  }
 }
}
