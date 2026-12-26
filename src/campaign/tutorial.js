import {courses,land,links,lesson,teaching,breakdown,tileName,signed} from './lessons.js'

const $=id=>document.getElementById(id)
let dismissed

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
  const chapter=add(list,'details','')
  add(chapter,'summary',course.name+' · '+course.theme)
  for(const [at,title,text] of course.lessons){
   const line=add(chapter,'div','')
   add(line,'b',title)
   add(line,'p',text)
   if(c.id===i+1&&c.game.placements===at)line.className='currentLesson'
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
 document.querySelector('.lessonFocus')?.classList.remove('lessonFocus')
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
 if(!step||dismissed?.game===g&&dismissed.at===g.placements&&dismissed.title===step.title)return
 const prior=!advice.hidden&&!c.target&&tip.textContent
 title.textContent=step.title
 title.hidden=false
 tip.textContent=step.text
 // Conserver l'alternative narrative si la graine convient aux deux fêtes.
 if(prior&&prior.startsWith('Alba'))tip.textContent+=' '+prior.split(' · ')[0]+' a un souhait pour cette graine.'
 advice.hidden=false
 advice.classList.add('teaching')
 if(step.focus)$(step.focus).classList.add('lessonFocus')
 $('branchTip').hidden=$('pocketTip').hidden=true
 if(!c.target){
  $('dismissLesson').hidden=false
  $('dismissLesson').onclick=()=>{
   dismissed={game:g,at:g.placements,title:step.title}
   $('dismissLesson').hidden=true
   advice.classList.remove('teaching')
   title.hidden=true
   document.querySelector('.lessonFocus')?.classList.remove('lessonFocus')
   if(prior)tip.textContent=prior
   else advice.hidden=true
  }
 }
}
