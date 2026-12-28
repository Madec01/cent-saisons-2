import {shelf as stampShelf} from './impressions.js'
import {pin} from './thread.js'
import {bequest} from './bequest.js'
import {locks,fragmentCount,solved} from './locks.js'
import {letter,letters} from './letters.js'
import {volumes} from './volumes.js'
import {chapter} from './chapter.js'
import {hasSecret,complete} from './brindelune.js'
import {illustration} from './relic-view.js'
const $=id=>document.getElementById(id)
const num=i=>String(i+1).padStart(2,'0')
const progress=(b,id)=>complete(b)?'Conte complet ✓':b.count+'/5 chapitres · '+(locks[id]?.chests?fragmentCount(id,b.lock)+'/3 fragments · ':b.items.length+(locks[id]?.echo?'/3 pierres · ':locks[id]?.loom?'/3 fils · ':'/3 objets · '))+b.ends.length+'/3 fins'
const roman=['I','II','III','IV','V']
export function storyBook(c,{refreshThread,sound,icons,names,bookNames,collect,coffer}){
 const dialog=$('tale'),content=$('taleBody'),button=$('storyButton'),news=$('taleNews')
 const art=new Map()
 let timer,tab=0,local=false,returnPage=null
 let island=1
 const book=()=>c.bookFor(island)
 const name=()=>chapter[island-1].name
 const limit=()=>local?c.tale.count:book().count
 const unread=(b,count=b.count)=>b.read.filter(i=>i<count).length<count
 const library=()=>chapter.map(t=>t.def.id).filter(id=>c.bookFor(id).count)
 function clear(){clearTimeout(timer);news.hidden=true}
 function announce(found=[],first=false){
  clear()
  if(!c.knows('book')||c.game.ended||document.querySelector('dialog[open]'))return
  const {pages,places,objects}=c.volume
  const i=pages.findIndex(p=>p.at===c.game.placements)
  const fresh=i>=0&&!c.book.read.includes(i)
  if(!fresh&&!found.length)return
  // Le Livre garde son repère de lecture pendant les explications du guide.
  if(c.run.intro!==undefined&&$('advice').classList.contains('teaching')){
   if(fresh&&!found.length)sound('page',.5)
   return
  }
  news.classList.toggle('introPage',first)
  // Réinitialiser le parchemin même entre deux poses rapprochées.
  void news.offsetWidth
  if(locks[c.id]&&found.length){
   const ready=c.puzzleReady
   const cfg=locks[c.id]
   const slot=objects.findIndex(o=>o.id===found[0].id)
   const label=cfg.echo?'Pierre éveillée · '+c.book.items.length+' / 3':locks[c.id].loom?(ready?'Le métier est prêt':'Fil retrouvé · '+c.book.items.length+' / 3'):'Coffre découvert · '+c.book.items.length+' / 3'
   news.innerHTML='<span><small>'+label+'</small><strong>'+(fresh?pages[i].name:cfg.echo||cfg.loom?cfg.name:cfg.chests[slot].name)+'</strong></span><b>'+(fresh?'Lire':ready?(cfg.echo?'Éveiller':locks[c.id].loom?'Tisser':'Ouvrir'):'Voir')+' ›</b>'
   news.onclick=()=>{clear();if(fresh)open(true,pages[i]);else collect(cfg.echo||cfg.loom?'casket':found[0].id)}
   news.hidden=false
   timer=setTimeout(clear,5200)
   return
  }
  const heading=fresh?'Nouveau chapitre · '+roman[i]:'Objet à découvrir'
  const place=found.length?places[objects.findIndex(o=>o.id===found[0].id)]:''
  const title=fresh?pages[i].name:place
  const extra=fresh&&place?'<small>✦ '+place+' · Un objet scintille</small>':''
  news.innerHTML='<span><small>'+heading+'</small><strong>'+title+'</strong>'+extra+'</span><b>'+(fresh?'Lire':'Ramasser')+' ›</b>'
  news.onclick=()=>{
   if(fresh)open(true,pages[i])
   else{clear();collect(found[0].id)}
  }
  news.hidden=false
  if(fresh&&!found.length)sound('page')
  timer=setTimeout(clear,first?5100:4200)
 }
 function hud(){
  button.hidden=!c.knows('book')
  $('satchel').hidden=button.hidden
  if(button.hidden){clear();return}
  const count=c.tale.count,pending=unread(c.book,count)
  $('storyCount').textContent=count+'/5'
  button.classList.toggle('hasPage',pending)
  button.setAttribute('aria-label','Livre de '+c.story.name+' · '+count+' chapitres'+(pending?' · Nouvelle page':''))
 }
 function cards(){
  const ids=library(),button=$('mapBook')
  button.hidden=!ids.length
  if(!ids.length)return
  button.classList.toggle('hasPage',ids.some(id=>unread(c.bookFor(id))))
  button.setAttribute('aria-label',ids.length===1?'Livre de '+chapter[ids[0]-1].name:'Livres des îles')
  $('mapProgress').textContent=ids.length===1?progress(c.bookFor(ids[0]),ids[0]):
   ids.length+' récits · '+ids.filter(id=>!locks[id]).reduce((n,id)=>n+c.bookFor(id).items.length,0)+'/9 objets'+
    (ids.some(id=>locks[id])?' · '+ids.reduce((n,id)=>n+fragmentCount(id,c.bookFor(id).lock),0)+'/12 coffres':'')+
    (ids.some(id=>locks[id]?.loom)?' · '+ids.filter(id=>locks[id]?.loom&&c.bookFor(id).lock?.open).length+'/5 motifs':'')+
    (ids.some(id=>locks[id]?.echo)?' · '+ids.filter(id=>locks[id]?.echo&&c.bookFor(id).lock?.open).length+'/6 échos':'')
 }
 function end(){
  $('readEnding').hidden=false
  const gift=bequest(c)
  $('memory').textContent=(gift?gift[0]+' · « '+gift[1]+' » ' : '')+'Une fin t’attend dans le Livre.'+(hasSecret(c.book)?' ✦ Épilogue disponible.':'')
  $('readEnding').textContent='Lire la fin · '+c.book.ends.length+'/3'
 }
 function open(active,entry=null,id=c.id){
  clear();local=active;island=id
  $('mapProgress').hidden=active
  $('natureCollection').hidden=active
  $('wonderCollection').hidden=active
  $('seedCollection').hidden=active||!c.data.plays[16]
  dialog.setAttribute('aria-label','Livre de '+name())
  dialog.dataset.island=id
  const {objects,endings,secret}=volumes[id]
  tab=objects.includes(entry)?1:endings.includes(entry)||entry===secret?2:0
  if(!dialog.open)dialog.showModal()
  if(entry)read(entry)
  else list()
 }
 function machine(id){
  open(true,null,id)
  tab=1;list()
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
 function follow(el,i){
  if(local&&i>=0&&i<3&&i<limit()&&!book().items.includes(c.volume.objects[i].id))
   pin(c,el,'clue'+i,refreshThread)
 }
 // Les trois indices suivent l’ordre des pages, jamais celui de la collecte.
 // La collection est permanente. Seule la partie en cours peut encore scintiller.
 function discovery(i,waiting){
  const object=volumes[island].objects[i]
  if(!object)return
  const b=book(),lock=locks[island]
  if(!b.items.includes(object.id)){
   if(waiting.some(o=>o.id===object.id))return {status:'Objet à ramasser',title:volumes[island].places[i],
    action:'Ramasser',open:()=>{dialog.close();collect(object.id)}}
   const status=lock?.echo?'Pierre à éveiller':lock?.loom?'Fil à retrouver':lock?'Coffre à trouver':'Objet à trouver'
   return {status}
  }
  if(lock?.chests&&!solved(island,b.lock,i)){
   const held=b.lock.pieces[i]
   return {status:held?'Coffre en cours':'Coffre découvert',model:'casket',title:lock.chests[i].name,
    action:held?'Reprendre':'Ouvrir',open:()=>coffer(island,()=>{
     read(volumes[island].pages[i])
     if(!local)cards();else if(c.memory)end()
     focusDiscovery()
    },i)}
  }
  const status=lock?.echo?'Pierre éveillée':lock?.loom?'Fil retrouvé':lock?'Fragment retrouvé':'Objet trouvé'
  return {status,done:true,title:object.name,model:object.id,action:'Revoir',open:()=>read(object,i)}
 }
 function focusDiscovery(){
  const link=content.querySelector('.chapterFind')
  link?.focus({preventScroll:true})
  link?.scrollIntoView({block:'center'})
 }
 function chapterFind(page,i){
  const find=discovery(i,local?c.waitingItems:[])
  if(!find)return
  const el=document.createElement(find.open?'button':'div')
  el.className='chapterFind'+(find.done?' found':find.open?' available':'')
  if(find.open){
   el.onclick=find.open
   const icon=document.createElement('span')
   icon.className='relicIcon'
   if(find.model){
    if(!art.has(find.model))art.set(find.model,illustration(find.model))
    icon.append(art.get(find.model))
   }else icon.textContent='✦'
   el.append(icon)
  }
  const label=document.createElement('span')
  label.textContent=(find.done?'✓ ':'')+find.status
  if(find.title){
   const title=document.createElement('strong')
   title.textContent=find.title
   label.append(title)
  }
  el.append(label)
  if(find.action){
   const action=document.createElement('i')
   action.textContent=find.action+' ›'
   el.append(action)
  }
  page.append(el)
  if(!find.open)follow(page,i)
 }
 function list(){
  returnPage=null
  const b=book(),run=local?c.tale:null
  const {title,pages,objects,endings,secret,layouts,places,hero,cover,action,effect}=volumes[island]
  const labels=pages.map(p=>p.at?p.at+' poses':'Au départ')
  const clues=pages.slice(0,3).map(p=>p.text.at(-1).split('**')[1])
  const lock=locks[island]
  const categories=['Chapitres',lock?.echo?'Échos':lock?.loom?'Métier':lock?'Coffres':'Inventaire','Fins'],counts=[limit(),lock?.chests?fragmentCount(island,b.lock):b.items.length,b.ends.length]
  content.innerHTML='<div class="taleCover"><div><div class="folio">'+name()+'</div><h2>'+title+'</h2></div></div>'+
   '<div class="taleTabs">'+categories.map((s,i)=>'<button aria-pressed="'+(i===tab)+'">'+(i===1?'<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true"><path d="M8 5V3Q8 1 10 1h4q2 0 2 2v2M3 5h18l1 11q0 3-3 3H5q-3 0-3-3ZM3 8q9 7 18 0"/><rect x="10" y="10" width="4" height="4" rx="1"/></svg>':'')+s+'<b>'+counts[i]+' / '+(i===0?5:3)+'</b></button>').join('')+'</div>'
  if(!art.has(cover))art.set(cover,illustration(cover))
  const front=content.querySelector('.taleCover')
  front.append(art.get(cover))
  if(!local&&library().length>1){
   const shelf=document.createElement('div')
   shelf.className='shelf'
   for(const id of library()){
    const pick=document.createElement('button')
    pick.textContent=chapter[id-1].name+(unread(c.bookFor(id))?' •':'')
    pick.setAttribute('aria-pressed',id===island)
    pick.onclick=()=>open(false,null,id)
    shelf.append(pick)
   }
   front.after(shelf)
  }
  stampShelf(content,c,island)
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
   if(run)note((c.memory?'Souvenir':'Cette partie')+' · '+c.game.placements+' / '+c.setup(island).poses+' poses. Retrouve toutes tes lectures depuis la carte des îles.')
   const waiting=local?c.waitingItems:[]
   pages.forEach((p,i)=>{
    const unlocked=i<limit(),fresh=unlocked&&!b.read.includes(i)
    const line=row(p,unlocked?p.name:'Chapitre '+(i+1),labels[i]+(fresh?' · À lire':''),num(i),unlocked)
    line.classList.toggle('unread',fresh)
    const find=unlocked&&discovery(i,waiting)
    if(find){
     const mark=document.createElement('span')
     mark.className='chapterMark'+(find.done?' found':find.open?' available':'')
     mark.textContent=(find.done?'✓ ':find.open?'✦ ':'')+find.status
     line.children[1].append(mark)
    }
   })
   if(run?.ending)row(run.ending,run.ending.name,'Fin de cette île','✦',true)
  }else if(tab===1&&lock){
   note(lock.tale)
   if(lock.loom||lock.echo){
    const ready=b.items.length===3
    const inspect=document.createElement('button')
    inspect.className='openCoffer'
    inspect.textContent=lock.echo?(b.lock.open?'Rejouer':ready?'Éveiller':'Observer')+' · '+lock.name:b.lock.open?'Retisser · '+lock.name:ready?'Tisser · '+lock.name:'Examiner · '+lock.name
    inspect.onclick=()=>coffer(island,()=>{list();if(!local)cards();else if(c.memory)end()})
    content.append(inspect)
   }
   if(b.lock.open)note('✦ '+volumes[island].monument+' · '+effect)
   else if(lock.echo)note(b.items.length===3?'Les trois pierres sont prêtes. Touche « Éveiller » pour rejouer leur chant.':'Les pierres s’éveillent dès que les bonnes terres se touchent. Tu les gardes d’une partie à l’autre.')
   else if(lock.loom)note(b.items.length===3?'Les trois fils attendent sur le métier. Tisse le motif pour libérer la tuile légendaire.':'Les terrains suggérés par le récit font apparaître les fils. Ils restent sur ton métier d’une partie à l’autre.')
   else note(fragmentCount(island,b.lock)+' / 3 fragments · Résous chaque mécanisme pour obtenir '+volumes[island].short+'. Tu peux reprendre les coffres ici à tout moment.')
   objects.forEach((o,i)=>{
    const known=b.items.includes(o.id),shown=i<limit()||known
    const done=!lock.echo&&!lock.loom&&solved(island,b.lock,i)
    const caption=known?(lock.echo?'Pierre éveillée':lock.loom?'Fil retrouvé':done?'Fragment retrouvé':'Coffre découvert')+' · Lire la note de '+hero:shown?'« '+clues[i]+' »':'Indice au chapitre '+roman[i]
    row(o,lock.seals[i],caption,known?'✦':num(i),known,lock.echo||lock.loom||done?o.id:null)
    if(known&&!lock.loom&&!lock.echo){
     const inspect=document.createElement('button')
     inspect.className='openCoffer'
     inspect.textContent=(done?'Rejouer':b.lock.pieces[i]?'Reprendre':'Ouvrir')+' · '+lock.chests[i].name
     inspect.onclick=()=>coffer(island,()=>{list();if(!local)cards();else if(c.memory)end()},i)
     content.append(inspect)
    }
    if(!known&&shown){
     follow(content,i)
     const d=document.createElement('details')
     d.innerHTML='<summary>Voir les terrains à rapprocher</summary><div class="tileClue">'+layouts[i].map(t=>'<span><svg viewBox="0 0 46 34" aria-hidden="true">'+icons[t]+'</svg>'+(bookNames?.(island)[t]??names[t])+'</span>').join('')+'</div>'+o.rule
     content.append(d)
    }
   })
  }else if(tab===1){
   note(b.items.length===objects.length?'Collection complète. Touche un objet pour le revoir et relire son histoire.':'Chaque objet se trouve une seule fois. À la fin de la partie, '+hero+' range ceux qui scintillent encore sur l’île.')
   const waiting=run?c.waitingItems:[]
   objects.forEach((o,i)=>{
    const known=b.items.includes(o.id),here=waiting.some(t=>t.id===o.id)
    const unlocked=i<limit()
    const caption=known?'Dans ta collection · Revoir':here?places[i]+' · Ramasser':
     !unlocked?'Indice au chapitre '+roman[i]:'« '+clues[i]+' »'
    const entry=row(o,known?o.name:'Objet '+num(i),caption,'?',known||here,known?o.id:null)
    if(here)entry.onclick=()=>{dialog.close();collect(o.id)}
    if(!known&&!here){
     if(!art.has(o.id))art.set(o.id,illustration(o.id))
     entry.firstChild.replaceChildren(art.get(o.id))
     entry.firstChild.classList.add('shadowItem')
    }
    if(unlocked&&!here&&!known){
     follow(content,i)
     const d=document.createElement('details')
     d.innerHTML='<summary>Voir les tuiles de l’indice</summary><div class="tileClue">'+[...new Set(layouts[i])].map(t=>'<span><svg viewBox="0 0 46 34" aria-hidden="true">'+icons[t]+'</svg>'+(bookNames?.(island)[t]??names[t])+'</span>').join('')+'</div>'+clues[i]+'.'
     content.append(d)
     if(b.ends.length){
      const exact=document.createElement('details')
      exact.innerHTML='<summary>Voir un agencement possible</summary><div class="tilePlan" aria-hidden="true">'+layouts[i].map(t=>'<svg viewBox="0 0 54 62"><path d="M27 1L53 16V46L27 61L1 46V16Z" fill="#efe2bc" stroke="#ba985f"/><g transform="translate(4 13)">'+icons[t]+'</g></svg>').join('')+'</div>'+o.rule
      content.append(exact)
     }
    }
   })
   if(b.items.length===objects.length){
    if(!local)note('✦ '+volumes[island].monument+' · '+(effect||'Elle change de jardin pendant la nuit.'))
    else if(island!==1)note('✦ '+(local&&c.run.house?'':'En partie, touche « '+action+' » pour une pose offerte. ')+effect)
    else note(local&&c.run.house?'✦ La nuit, la maison quitte son jardin. Où Nila la retrouvera-t-elle au matin ? Touche « Maison » pour la suivre, puis sa cheminée pour la faire éternuer. Le merle et Nila aussi répondent aux gestes.':'✦ Pendant une partie sur Brindelune, touche « Poser la maison » pour choisir sa case. Cette pose est offerte.')
   }else note('✦ Réunis les trois objets pour poser la tuile légendaire pendant la partie.')
  }else{
   note('La plus grande chaîne de tuiles de même type décide de la fin. Les côtés doivent se toucher. En cas d’égalité, le premier des chemins à égalité l’emporte. Sans paire, le dernier chemin est choisi.')
   if(b.ends.length&&b.ends.length<3&&c.data.memories[island])note('Sur la carte, retrouve « Les chemins du souvenir » au départ de cette île pour explorer une autre fin.')
   if(run)note((run.ending?'Sur cette île':'Pour le moment')+' · '+endings.map((e,i)=>e.label+' '+run.sizes[i]).join(' · '))
   endings.forEach((e,i)=>{
    const known=b.ends.includes(e.id)
    row(e,known?e.name:'Chemin '+num(i),run&&run.path===i?(run.ending?'Fin de cette île':'En tête')+' · '+e.label:e.hint,['≈','♠','⌂'][i],known)
   })
   const known=hasSecret(b)
   const mail=b.mail?.length?' · Courrier '+b.mail.length+' / '+letters.length:''
   row(secret,known?secret.name:'Épilogue secret',known?'Lire l’épilogue'+mail:(lock?.echo?'Réveille les échos et termine ':lock?.loom?'Tisse le motif et termine ':lock?'Réunis les trois fragments et termine ':'Trouve les trois objets et termine ')+name()+'. Tu peux le faire en plusieurs parties.','✦',known)
   if(known&&b.mail?.length&&!b.mail.includes('island'))note('« Pour ta dernière lettre, petite sœur, il me faut un drap aussi grand que ton île. As-tu laissé la maison en parcourir chaque recoin ? »')
  }
  top()
 }
 function read(entry,fromChapter=null){
  const {pages,objects,endings,secret}=volumes[island]
  const b=book(),i=pages.indexOf(entry),item=objects.includes(entry)
  if(i>=0){c.markRead(i,island);if(local)hud();else cards()}
  const heading=i>=0?'Chapitre '+num(i):item?(locks[island]?.echo?'Pierre des échos':locks[island]?.loom?'Fil du métier':locks[island]?'Note du coffret':'Inventaire'):entry===secret?'Épilogue secret':'Dénouement'
  content.innerHTML='<div class="reading"><button id="contents">‹ Sommaire</button><div class="folio">'+heading+'</div><h2>'+entry.name+'</h2></div>'
  const page=content.firstChild
  function backToChapter(){
   read(pages[fromChapter])
   focusDiscovery()
  }
  returnPage=fromChapter===null?list:backToChapter
  $('contents').onclick=returnPage
  if(fromChapter!==null)$('contents').textContent='‹ Chapitre '+num(fromChapter)
  if(item&&(!locks[island]||locks[island].echo||locks[island].loom||solved(island,b.lock,objects.indexOf(entry)))){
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
  if(i>=0&&i<objects.length)chapterFind(page,i)
  if(entry===secret&&b.mail?.length)correspondence(page,b.mail)
  if(locks[island]&&i===0){
   const clue=document.createElement('div')
   clue.className='condition'
   clue.textContent='✦ Les mots dorés indiquent les terrains à rapprocher. '+(locks[island].echo?'':locks[island].loom?'Trois fils permettent de tisser le motif. ':'Touche chaque coffre pour gagner un fragment de la tuile légendaire en résolvant son énigme. ')+locks[island].tale
   page.append(clue)
  }
  if(!locks[island]&&i===0&&!b.ends.length)page.insertAdjacentHTML('beforeend','<div class="condition"><b>✦ Les secrets de l’île</b><br>Les mots dorés suggèrent quelles tuiles rapprocher. Quand un objet scintille, touche-le pour le ramasser. Une coche dans le sommaire marque chaque objet trouvé.</div>')
  if(item)page.insertAdjacentHTML('beforeend','<div class="condition">'+entry.rule+'</div>')
  if(i>=0&&i===limit()-1){
   const hint=pages[i+1]?'La suite se dévoile après '+pages[i+1].at+' poses.':'Termine les '+c.setup(island).poses+' poses de '+name()+' pour découvrir la fin de cette île.'
   if(i<4||local&&!c.memory||!b.ends.length)page.insertAdjacentHTML('beforeend','<div class="condition">'+hint+'</div>')
  }
  const next=document.createElement('button')
  next.className='primary'
  const ending=local&&c.tale.ending
  const after=i>=0&&i<limit()-1?pages[i+1]:i===4&&ending?ending:endings.includes(entry)&&hasSecret(b)?secret:null
  next.textContent=after?(after===secret?'Lire l’épilogue':after===ending?'Lire la fin':'Chapitre suivant')+' ›':i===4?'Explorer les fins':'Retour au sommaire'
  if(fromChapter!==null)next.textContent='Retour au chapitre '+num(fromChapter)
  next.onclick=()=>{
   if(fromChapter!==null)return backToChapter()
   if(after){tab=pages.includes(after)?0:2;read(after)}
   else{if(i===4)tab=2;list()}
  }
  page.append(next);top()
 }
 button.onclick=()=>open(true)
 $('mapBook').onclick=()=>{
  const ids=library()
  open(false,null,ids.includes(c.data.port)?c.data.port:ids.at(-1))
 }
 $('readEnding').onclick=()=>open(true,c.tale.ending)
 $('taleClose').onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(returnPage){e.preventDefault();returnPage()}}
 return {cards,end,hud,announce,clear,machine,object:id=>open(true,c.volume.objects.find(o=>o.id===id))}
}
