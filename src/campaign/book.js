import {letter,letters} from './letters.js'
import {title,pages,objects,endings,secret,hasSecret,complete} from './brindelune.js'
import {illustration} from './relic-view.js'
const $=id=>document.getElementById(id)
const num=i=>String(i+1).padStart(2,'0')
const progress=b=>complete(b)?'Conte complet ✓':b.count+'/5 chapitres · '+b.items.length+'/3 objets · '+b.ends.length+'/3 fins'
const labels=pages.map(p=>p.at?p.at+' poses':'Au départ')
const clues=pages.slice(0,3).map(p=>p.text.at(-1).split('**')[1])
const layouts=[[2,2],[1,10],[0,4,4]]
const places={key:'Entre deux hameaux',shutter:'Entre forêt et verger',seed:'Dans l’eau au pied du mont'}
const roman=['I','II','III','IV','V']
export function storyBook(c,{sound,icons,names,collect}){
 const dialog=$('tale'),content=$('taleBody'),button=$('storyButton'),news=$('taleNews')
 const art=new Map()
 let timer,tab=0,local=false,detail=false
 const limit=()=>local?c.tale.count:c.data.book.count
 const unread=count=>pages.some((p,i)=>i<count&&!c.data.book.read.includes(i))
 function clear(){clearTimeout(timer);news.hidden=true}
 function announce(found=[],first=false){
  clear()
  if(c.id!==1||c.game.ended||document.querySelector('dialog[open]'))return
  const i=pages.findIndex(p=>p.at===c.game.placements)
  const fresh=i>=0&&!c.data.book.read.includes(i)
  if(!fresh&&!found.length)return
  news.classList.toggle('introPage',first)
  // Réinitialiser le parchemin même entre deux poses rapprochées.
  void news.offsetWidth
  const heading=fresh?'Nouveau chapitre · '+roman[i]:'Objet à découvrir'
  const place=found.length?places[found[0].id]:''
  const title=fresh?pages[i].name:place
  const extra=fresh&&place?'<small>✦ '+place+' · Un objet scintille</small>':''
  news.innerHTML='<span><small>'+heading+'</small><strong>'+title+'</strong>'+extra+'</span><b>'+(fresh?'Lire':'Ramasser')+' ›</b>'
  news.onclick=()=>{
   if(fresh)open(true,pages[i])
   else{clear();collect(found[0].id)}
  }
  news.hidden=false
  if(fresh)sound('page',found.length ? .62 : 0)
  timer=setTimeout(clear,first?5100:4200)
 }
 function hud(){
  button.hidden=c.id!==1
  if(button.hidden)return
  const count=c.tale.count,pending=unread(count)
  $('storyCount').textContent=count+'/5'
  button.classList.toggle('hasPage',pending)
  button.setAttribute('aria-label','Livre de Brindelune · '+count+' chapitres'+(pending?' · Nouvelle page':''))
 }
 function cards(){
  $('mapBook').hidden=!c.data.book.count
  $('mapBook').classList.toggle('hasPage',unread(c.data.book.count))
  $('mapProgress').textContent=progress(c.data.book)
 }
 function end(){
  $('readEnding').hidden=c.id!==1
  if(c.id!==1)return
  $('memory').textContent='Une fin t’attend dans le Livre.'+(hasSecret(c.data.book)?' ✦ Épilogue disponible.':'')
  $('readEnding').textContent='Lire la fin · '+c.data.book.ends.length+'/3'
 }
 function open(active,entry=null){
  clear();local=active
  tab=objects.includes(entry)?1:endings.includes(entry)||entry===secret?2:0
  if(!dialog.open)dialog.showModal()
  if(entry)read(entry)
  else list()
 }
 function top(){
  dialog.scrollTop=0
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   content.animate([{opacity:.42,transform:'perspective(950px) rotateY(-12deg)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'})
  $('taleClose').focus({preventScroll:true})
 }
 function correspondence(page,mail){
  const group=document.createElement('div')
  group.className='correspondence'
  group.innerHTML='<small>✦ Courrier de Brindelune ✦</small><div><button aria-label="Lettre précédente">‹</button><span></span><button aria-label="Lettre suivante">›</button></div><article aria-live="polite"></article>'
  const article=group.lastChild,nav=group.querySelector('div')
  function turn(i){
   const story=letter(mail[i])
   article.innerHTML='<h3>'+story.name+'</h3>'
   for(const line of story.lines){
    const p=document.createElement('p')
    p.textContent=line
    article.append(p)
   }
   nav.querySelector('span').textContent=(i+1)+' / '+mail.length
   nav.firstChild.onclick=()=>turn((i+mail.length-1)%mail.length)
   nav.lastChild.onclick=()=>turn((i+1)%mail.length)
  }
  nav.hidden=mail.length===1
  turn(mail.length-1)
  page.append(group)
 }
 function list(){
  detail=false
  const b=c.data.book,run=local?c.tale:null
  const categories=['Chapitres','Inventaire','Fins'],counts=[limit(),b.items.length,b.ends.length]
  content.innerHTML='<div class="taleCover"><div><div class="folio">Brindelune</div><h2>'+title+'</h2></div></div>'+
   '<div class="taleTabs">'+categories.map((s,i)=>'<button aria-pressed="'+(i===tab)+'">'+s+'<b>'+counts[i]+' / '+(i===0?5:3)+'</b></button>').join('')+'</div>'
  if(!art.has('house'))art.set('house',illustration('house'))
  content.querySelector('.taleCover').append(art.get('house'))
  content.querySelectorAll('.taleTabs button').forEach((el,i)=>el.onclick=()=>{tab=i;list()})
  function note(text){
   const p=document.createElement('p');p.className='taleNote';p.textContent=text;content.append(p)
  }
  function row(entry,name,caption,icon,unlocked,id){
   const el=document.createElement(unlocked?'button':'div')
   el.className='taleRow'+(unlocked?'':' sealed')
   el.innerHTML='<span class="relicIcon"></span><span><strong>'+name+'</strong><span>'+caption+'</span></span>'+(unlocked?'<i>›</i>':'')
   if(id&&unlocked){
    if(!art.has(id))art.set(id,illustration(id))
    el.firstChild.append(art.get(id))
   }else el.firstChild.textContent=icon
   if(unlocked)el.onclick=()=>read(entry)
   content.append(el)
   return el
  }
  if(complete(b)&&limit()===pages.length)note('✦ Conte complet · Toutes les pages, les trois fins et le secret sont à toi.')
  if(tab===0){
   if(run)note((c.memory?'Souvenir':'Cette partie')+' · '+c.game.placements+' / 27 poses. Retrouve toutes tes lectures depuis la carte des îles.')
   pages.forEach((p,i)=>{
    const unlocked=i<limit(),fresh=unlocked&&!b.read.includes(i)
    row(p,unlocked?p.name:'Chapitre '+(i+1),labels[i]+(fresh?' · À lire':''),num(i),unlocked).classList.toggle('unread',fresh)
   })
   if(run?.ending)row(run.ending,run.ending.name,'Fin de cette île','✦',true)
  }else if(tab===1){
   note(b.items.length===objects.length?'Collection complète. Touche un objet pour le revoir et relire son histoire.':'Chaque objet se trouve une seule fois. À la fin de la partie, Nila range ceux qui scintillent encore sur l’île.')
   const waiting=run?c.waitingItems:[]
   objects.forEach((o,i)=>{
    const known=b.items.includes(o.id),here=waiting.some(t=>t.id===o.id)
    const unlocked=i<limit()
    const caption=known?'Dans ta collection · Revoir':here?places[o.id]+' · Ramasser':
     !unlocked?'Indice au chapitre '+roman[i]:'« '+clues[i]+' »'
    const entry=row(o,known?o.name:'Objet '+num(i),caption,'?',known||here,known?o.id:null)
    if(here)entry.onclick=()=>{dialog.close();collect(o.id)}
    if(!known&&!here){
     if(!art.has(o.id))art.set(o.id,illustration(o.id))
     entry.firstChild.replaceChildren(art.get(o.id))
     entry.firstChild.classList.add('shadowItem')
    }
    if(unlocked&&!here&&!known){
     const d=document.createElement('details')
     d.innerHTML='<summary>Voir les tuiles de l’indice</summary><div class="tileClue">'+[...new Set(layouts[i])].map(t=>'<span><svg viewBox="0 0 46 34" aria-hidden="true">'+icons[t]+'</svg>'+names[t]+'</span>').join('')+'</div>'+clues[i]+'.'
     content.append(d)
     if(b.ends.length){
      const exact=document.createElement('details')
      exact.innerHTML='<summary>Voir un agencement possible</summary><div class="tilePlan" aria-hidden="true">'+layouts[i].map(t=>'<svg viewBox="0 0 54 62"><path d="M27 1L53 16V46L27 61L1 46V16Z" fill="#efe2bc" stroke="#ba985f"/><g transform="translate(4 13)">'+icons[t]+'</g></svg>').join('')+'</div>'+o.rule
      content.append(exact)
     }
    }
   })
   if(b.items.length===objects.length){
    note(local&&c.run.house?'✦ La nuit, la maison quitte son jardin. Où Nila la retrouvera-t-elle au matin ? Touche « Maison » pour la suivre, puis sa cheminée pour la faire éternuer. Le merle et Nila aussi répondent aux gestes.':'✦ Pendant une partie sur Brindelune, touche « Poser la maison » pour choisir sa case. Cette pose est offerte.')
   }else note('✦ Réunis les trois objets pour poser la tuile légendaire pendant la partie.')
  }else{
   note('La plus grande chaîne de tuiles de même type décide de la fin. Les côtés doivent se toucher. À égalité, l’eau passe avant la forêt puis les hameaux. Sans paire, le village l’emporte.')
   if(run)note((run.ending?'Sur cette île':'Pour le moment')+' · '+endings.map((e,i)=>e.label+' '+run.sizes[i]).join(' · '))
   endings.forEach((e,i)=>{
    const known=b.ends.includes(e.id)
    row(e,known?e.name:'Chemin '+num(i),run&&run.path===i?(run.ending?'Fin de cette île':'En tête')+' · '+e.label:e.hint,['≈','♠','⌂'][i],known)
   })
   const known=hasSecret(b)
   const mail=b.mail?.length?' · Courrier '+b.mail.length+' / '+letters.length:''
   row(secret,known?secret.name:'Épilogue secret',known?'Lire l’épilogue'+mail:'Trouve les trois objets et termine Brindelune. Tu peux le faire en plusieurs parties.','✦',known)
   if(known&&b.mail?.length&&!b.mail.includes('island'))note('« Pour ta dernière lettre, petite sœur, il me faut un drap aussi grand que ton île. As-tu laissé la maison en parcourir chaque recoin ? »')
  }
  top()
 }
 function read(entry){
  detail=true
  const b=c.data.book,i=pages.indexOf(entry),item=objects.includes(entry)
  if(i>=0){c.markRead(i);if(local)hud();else cards()}
  const heading=i>=0?'Chapitre '+num(i):item?'Inventaire':entry===secret?'Épilogue secret':'Dénouement'
  content.innerHTML='<div class="reading"><button id="contents">‹ Sommaire</button><div class="folio">'+heading+'</div><h2>'+entry.name+'</h2></div>'
  const page=content.firstChild
  $('contents').onclick=list
  if(item){
   const stage=document.createElement('div')
   stage.className='objectStage'
   stage.append(illustration(entry.id,true))
   page.append(stage)
   page.insertAdjacentHTML('beforeend','<small>Fais glisser l’objet pour le tourner</small>')
  }
  for(const line of entry.text){
   const p=document.createElement('p')
   for(const [j,part] of line.split('**').entries()){
    const text=j%2?document.createElement('mark'):document.createTextNode('')
    text.textContent=part;p.append(text)
   }
   page.append(p)
  }
  if(entry===secret&&b.mail?.length)correspondence(page,b.mail)
  if(i===0&&!b.ends.length)page.insertAdjacentHTML('beforeend','<div class="condition"><b>✦ Les secrets de l’île</b><br>Les mots dorés suggèrent quelles tuiles rapprocher. Quand un objet scintille, touche-le pour le ramasser. Les indices restent dans l’inventaire.</div>')
  if(item)page.insertAdjacentHTML('beforeend','<div class="condition">'+entry.rule+'</div>')
  if(i>=0&&i===limit()-1){
   const hint=pages[i+1]?'La suite se dévoile après '+pages[i+1].at+' poses.':'Termine les 27 poses de Brindelune pour découvrir la fin de cette île.'
   if(i<4||local&&!c.memory||!b.ends.length)page.insertAdjacentHTML('beforeend','<div class="condition">'+hint+'</div>')
  }
  const next=document.createElement('button')
  next.className='primary'
  const ending=local&&c.tale.ending
  const after=i>=0&&i<limit()-1?pages[i+1]:i===4&&ending?ending:endings.includes(entry)&&hasSecret(b)?secret:null
  next.textContent=after?(after===secret?'Lire l’épilogue':after===ending?'Lire la fin':'Chapitre suivant')+' ›':i===4?'Explorer les fins':'Retour au sommaire'
  next.onclick=()=>{
   if(after){tab=pages.includes(after)?0:2;read(after)}
   else{if(i===4)tab=2;list()}
  }
  page.append(next);top()
 }
 button.onclick=()=>open(true)
 $('mapBook').onclick=()=>open(false)
 $('readEnding').onclick=()=>open(true,c.tale.ending)
 $('taleClose').onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(detail){e.preventDefault();list()}}
 return {cards,end,hud,announce,clear,object:id=>open(true,objects.find(o=>o.id===id))}
}
