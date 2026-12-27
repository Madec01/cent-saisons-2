import {plate,diagram} from './nature-ink.js'

const groups=['Toutes','commune','régionale','emblématique','merveilleuse']
const groupNames=['Toutes','Communes','Régionales','Emblématiques','Merveilleuses']
const el=(tag,cls,label)=>{
 const node=document.createElement(tag)
 if(cls)node.className=cls
 if(label!=null)node.textContent=label
 return node
}
const btn=(label,fn,cls)=>{
 const b=el('button',cls,label)
 b.type='button';b.onclick=fn
 return b
}
// La découverte vaut pour tout le voyage. La présence et l’habitat
// décrivent seulement ce que l’on peut observer ici, à cet instant.
const emblem=r=>r.here&&r.sp.group==='emblématique'
function rank(r,island){
 if(emblem(r))return 0
 if(r.pinned)return 1
 if(r.ready&&!r.seen.includes(island))return 2
 if(r.ready)return 3
 if(r.here&&r.checks?.[0]?.ok)return 4
 return r.trail?5:6
}
function status(r,island){
 const labels=[]
 if(r.pinned)labels.push('Épinglée')
 if(r.found)labels.push('Déjà découverte')
 if(r.ready)labels.push('Présente actuellement')
 else if(r.here&&r.checks?.[0]?.ok)labels.push('Habitat prêt')
 else if(r.trail)labels.push('Trace repérée')
 if(r.here&&r.found&&!r.seen.includes(island))labels.push('Jamais observée ici')
 return labels.join(' · ')||(r.stage?'Sur sa piste':'À découvrir')
}
const heading=r=>r.found?r.sp.name:'Silhouette '+r.sp.group
const pad=i=>String(i).padStart(2,'0')
const clue=r=>r.sp.hints[Math.min(2,r.stage||0)]
const roman=['I','II','III']

export function natureUI(api){
 const revealed=new Set()
 // Pas de lien vers les planches tant que la rencontre n’a pas eu lieu.
 // Conserver le lavis vectoriel en secours si l’image n’est pas disponible.
 function illustrate(container,row,full=false){
  const {sp,found}=row
  if(!found){container.innerHTML=plate(sp,false,full);return}
  const img=new Image()
  img.alt=full?'Croquis à la plume · '+sp.name:''
  img.className='natSketch'
  img.draggable=false
  img.onerror=()=>{container.innerHTML=plate(sp,true,full)}
  img.onload=()=>{
   if(!full||revealed.has(sp.id)||!container.isConnected||!book.open)return
   revealed.add(sp.id)
   container.classList.add('natDraw')
  }
  img.src='./assets/nature/'+sp.id+'.webp'
  container.append(img)
 }
 const book=el('dialog')
 book.id='naturalist'
 book.setAttribute('aria-labelledby','naturalistTitle')
 const top=el('div','natTop'),body=el('div','natBody'),foot=el('div','natFoot')
 const title=el('h2',null,'Carnet du naturaliste')
 title.id='naturalistTitle'
 const close=btn('×',()=>book.close(),'natClose')
 close.setAttribute('aria-label','Fermer le carnet')
 const back=btn('☷',()=>showList(true),'natBack')
 const cover=btn('☙',()=>bind(false),'natBack natBinding')
 cover.setAttribute('aria-label','Voir la couverture')
 const pages=el('div','natPages')
 const folio=el('span')
 folio.setAttribute('aria-live','polite')
 const prev=btn('‹',()=>turn(-1)),next=btn('›',()=>turn(1))
 prev.setAttribute('aria-label','Page précédente')
 next.setAttribute('aria-label','Page suivante')
 pages.append(prev,folio,next)
 const spread=el('div','natSpread')
 const front=btn(null,()=>uncover(true),'natCover')
 front.setAttribute('aria-label','Ouvrir le carnet du naturaliste')
 front.append(el('span',null,'Cent Saisons'),el('strong',null,'Carnet du\nnaturaliste'),el('em',null,'Ouvrir le carnet  ›'))
 front.hidden=true
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const wide=matchMedia('(min-width: 651px)')
 let first=true,timer,order=[],leaf,swipe,ignoreClick=false
 function bind(auto){
  uncover(false)
  book.classList.add('natClosed')
  front.hidden=false
  spread.inert=true
  front.focus({preventScroll:true})
  if(auto)timer=setTimeout(()=>uncover(true),1150)
 }
 function uncover(animate){
  clearTimeout(timer)
  front.inert=false
  front.getAnimations().forEach(a=>a.cancel())
  book.classList.remove('natClosed')
  spread.inert=false
  front.hidden=true
  if(!animate)return
  cover.focus({preventScroll:true})
  api.turn?.()
  if(reduced.matches)return
  front.hidden=false
  front.inert=true
  const a=front.animate([{transform:'perspective(1200px) rotateY(0)'},{transform:'perspective(1200px) rotateY(-100deg)'}],{duration:480,easing:'ease-in'})
  a.onfinish=()=>{front.hidden=true;front.inert=false}
 }
 // Tourner une copie de la page visible. Les fiches et les photos restent
 // gérées par un seul carnet, même si on feuillette très vite.
 function turn(step){
  const i=order.indexOf(current)
  if(i<0||!order[i+step])return
  leaf?.remove()
  if(!reduced.matches){
   const paper=el('div','natLeaf'),copy=body.cloneNode(true)
   leaf=paper
   paper.inert=true
   if(step<0)paper.classList.add('reverse')
   paper.setAttribute('aria-hidden','true')
   copy.querySelectorAll('.natDraw').forEach(node=>node.classList.remove('natDraw'))
   copy.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'))
   paper.append(copy)
   spread.append(paper)
   copy.scrollTop=body.scrollTop
   const frames=[{transform:'perspective(1200px) rotateY(0)',filter:'brightness(1)'},
    {transform:'perspective(1200px) rotateY(-94deg)',filter:'brightness(.7)'}]
   if(step<0)frames[1].transform='perspective(1200px) rotateY(94deg)'
   const a=paper.animate(frames,{duration:360,easing:'ease-in-out'})
   a.onfinish=()=>{paper.remove();if(leaf===paper)leaf=null}
  }
  api.turn?.()
  detail(order[i+step])
  const arrow=step>0?next:prev
  if(!arrow.disabled)arrow.focus({preventScroll:true})
 }
 book.addEventListener('keydown',e=>{
  if(!current||e.altKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  turn(e.key==='ArrowRight'?1:-1)
 })
 body.addEventListener('pointerdown',e=>{
  ignoreClick=false
  swipe=current&&e.isPrimary&&e.button===0&&!e.target.closest('button,a,select,summary')?e:null
 })
 // Un balayage rapide ne doit pas lancer l’inertie de défilement du
 // navigateur, qui absorberait le prochain appui sur le ruban.
 body.addEventListener('touchmove',e=>{
  if(!swipe||!e.cancelable||e.touches.length!==1)return
  const p=e.touches[0]
  if(Math.abs(p.clientX-swipe.clientX)>Math.max(6,1.6*Math.abs(p.clientY-swipe.clientY)))e.preventDefault()
 },{passive:false})
 body.addEventListener('pointercancel',()=>{swipe=null})
 body.addEventListener('pointerup',e=>{
  if(swipe?.pointerId!==e.pointerId)return
  const x=e.clientX-swipe.clientX,y=e.clientY-swipe.clientY
  swipe=null
  if(Math.abs(x)<Math.max(42,Math.abs(y)*1.6))return
  ignoreClick=true
  // Laisser le navigateur terminer le toucher avant de retirer sa cible.
  const id=current
  requestAnimationFrame(()=>{if(book.open&&current===id)turn(x<0?1:-1)})
 })
 body.addEventListener('click',e=>{
  if(ignoreClick&&e.detail){e.preventDefault();e.stopPropagation()}
  ignoreClick=false
 },true)
 back.setAttribute('aria-label','Retour aux espèces')
 top.append(back,cover,title,pages,close)
 spread.append(top,body,foot)
 book.append(spread,front)
 document.body.append(book)
 let current=null,mode,group=0,position=0,url=null,picture=0
 let touch
 book.addEventListener('pointerdown',e=>{touch=e.target===book?e:null})
 book.addEventListener('click',e=>{
  if(!touch||e.target!==book||Math.hypot(e.clientX-touch.clientX,e.clientY-touch.clientY)>8)return
  const r=book.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)book.close()
 })
 book.addEventListener('cancel',e=>{if(current){e.preventDefault();showList(true)}})
 function clean(){
  picture++
  if(url)URL.revokeObjectURL(url)
  url=null
 }
 book.addEventListener('close',()=>{if(!book.open){clean();uncover(false);leaf?.remove()}})
 function clear(detail){
  clean()
  cover.hidden=detail
  pages.hidden=!detail
  back.hidden=!detail
  body.replaceChildren()
  foot.replaceChildren()
  book.classList.toggle('natDetail',detail)
 }
 function depart(fn){
  book.close()
  fn()
 }
 function filtered(rows){
  const subset=rows.filter(r=>mode==='here'?r.here:mode==='seen'?r.found:true)
  const shown=group?subset.filter(r=>r.sp.group===groups[group]):subset
  const island=api.island()
  return shown.sort((a,b)=>rank(a,island)-rank(b,island))
 }
 function showList(returning=false){
  leaf?.remove()
  const previous=current
  current=null
  clear(false)
  const rows=api.list(),island=api.island()
  if(!island&&mode==='here')mode='all'
  const album=el('div','natAlbum')
  const filters=el('div','natFilters')
  const here=rows.filter(r=>r.here)
  const seen=rows.filter(r=>r.found)
  const actions=el('div','natModes')
  for(const [id,label] of [['here','Sur l’île'],['all','Toutes'],['seen','Observées']]){
   if(id==='here'&&!island)continue
   const b=btn(label,()=>{mode=id;group=0;showList()})
   b.setAttribute('aria-pressed',mode===id)
   actions.append(b)
  }
  const select=el('select')
  select.setAttribute('aria-label','Catégorie d’espèces')
  groupNames.forEach((s,i)=>select.append(new Option(i?s:'Toutes catégories',i,false,i===group)))
  select.onchange=()=>{group=Number(select.value);showList()}
  const context=el('div','natContext',mode==='here'?api.name(island):'Toutes les îles')
  const info=mode==='here'?here:rows
  const count=el('span',null,(mode==='here'?here.filter(r=>r.seen.includes(island)).length:seen.length)+' / '+info.length+' observées')
  context.append(count)
  filters.append(context,actions,select)
  body.append(filters,album)
  const shown=filtered(rows)
  order=shown.map(r=>r.sp.id)
  if(!shown.length)album.append(el('p','natEmpty',mode==='seen'&&!seen.length?'Ton premier dessin apparaîtra ici après une observation.':'Aucune espèce pour ce choix.'))
  for(const r of shown){
   const b=btn(null,()=>{position=body.scrollTop;detail(r.sp.id)},'natEntry')
   b.dataset.species=r.sp.id
   const image=el('span','natThumb')
   illustrate(image,r)
   const lines=el('span')
   if(emblem(r))image.append(el('span','natEmblem','Emblème'))
   const state=el('span','natState',status(r,island))
   if(r.ready)state.classList.add('natHot')
   lines.append(state,el('strong',null,heading(r)),el('span','natClue',r.found?r.sp.habitat:clue(r)))
   const arrow=el('span','natArrow','›')
   arrow.setAttribute('aria-hidden','true')
   b.append(image,lines,arrow)
   album.append(b)
  }
  if(island)foot.append(btn('Autres animaux et voilier',()=>depart(api.legacy),'natLink'))
  foot.append(el('span','natNumber',shown.length+' espèce'+(shown.length>1?'s':'')))
  body.scrollTop=returning?position:0
  if(returning){
   const selected=[...album.children].find(b=>b.dataset.species===previous)
   selected?.scrollIntoView({block:'nearest'})
   selected?.focus({preventScroll:true})
   if(!selected)close.focus({preventScroll:true})
  }
 }
 async function photo(parent,row){
  const serial=picture,id=row.sp.id
  let blob
  try{blob=await api.photo(id)}catch{}
  if(picture!==serial||!parent.isConnected)return
  if(!blob){parent.textContent='Photo indisponible sur cet appareil.';return}
  url=URL.createObjectURL(blob)
  const img=el('img')
  img.src=url;img.alt='Observation de '+row.sp.name
  const link=el('a',null,'Télécharger')
  link.download=id+'.'+(blob.type==='image/png'?'png':blob.type==='image/webp'?'webp':'jpg')
  link.href=url
  const forget=btn('Délier la photo',async()=>{
   if(!confirm('Retirer cette photo de la fiche ? Ton observation restera dans le carnet.'))return
   forget.disabled=true
   try{
    await api.forget(id)
    if(picture===serial){clean();parent.textContent='Photo déliée.'}
   }catch{forget.textContent='Réessayer';forget.disabled=false}
  })
  parent.append(img,link,forget,el('p',null,'Une nouvelle photo de cette espèce remplacera ce portrait dans le carnet.'))
 }
 function detail(id,refresh=false){
  const rows=api.list(),n=rows.findIndex(r=>r.sp.id===id)
  const r=rows[n]
  if(!r){showList();return}
  const keep=refresh&&current===id,scroll=keep?body.scrollTop:0
  const expanded=keep&&body.querySelector('.natNotes')?.open
  current=id
  if(r.ready)api.consultedPage?.(id)
  clear(true)
  const index=order.indexOf(id)
  folio.textContent=pad(index+1)+' / '+pad(order.length)
  prev.disabled=index<1
  next.disabled=index>=order.length-1
  const {sp}=r,island=api.island(),local=island&&r.here
  const main=el('div','natPlate'),text=el('div','natText')
  const art=el('div','natArt')
  illustrate(art,r,true)
  if(r.found)main.classList.add('natObserved')
  main.append(el('div','natRubric','Planche '+pad(n+1)+' · Espèce '+sp.group),art,
   el('h3',null,r.found?sp.name:'Espèce à découvrir'))
  const timing=local&&(r.timing||r.wait?.message)
  const behavior=r.found&&el('p','natBehavior',sp.behavior)
  let earlier
  if(r.found){
   const state=el('div','natState',status(r,island))
   if(r.ready)state.classList.add('natHot')
   main.append(state)
   if(wide.matches&&!timing)main.append(behavior)
  }else{
   const clues=el('div','natHints')
   const k=Math.min(2,r.stage||0)
   clues.append(el('div','natRubric','Indice '+roman[k]+' sur III'),el('p',null,clue(r)))
   if(k){
    earlier=el('details','natHints')
    earlier.append(el('summary',null,'Indices précédents'))
    for(let i=0;i<k;i++)earlier.append(el('p',null,sp.hints[i]))
   }
   if(timing)text.append(clues)
   else main.append(clues)
  }
  if(timing){
   main.append(el('p','natWhen',timing))
   if(r.wait)main.append(btn(r.wait.label,()=>depart(()=>api.wait(id)),'natWait'))
  }
  const place=el('p','natPlace')
  const islands=r.found?r.seen:sp.islands
  const places=islands.map(i=>api.name(i)).filter(Boolean)
  const location=!r.found&&places.length>6&&local?api.name(island)+' et '+(places.length-1)+' autres îles':places.join(' · ')||'Une nouvelle région'
  place.append(el('b',null,r.found?'Observée sur ':'Présence possible · '),location)
  const notes=el('details','natNotes')
  // Même en double page, le premier indice reste libre de toute solution.
  notes.open=keep?!!expanded:wide.matches&&r.found
  const reveal=el('summary',null,'Comment l’attirer ?')
  reveal.onclick=()=>requestAnimationFrame(()=>{
   if(notes.open&&notes.isConnected)notes.scrollIntoView({block:notes.offsetHeight>body.clientHeight?'start':'nearest',behavior:reduced.matches?'instant':'smooth'})
  })
  notes.append(reveal)
  if(!local||!r.checks?.length)notes.append(el('p',null,sp.habitat),el('p',null,sp.period))
  if(sp.pattern.length)notes.insertAdjacentHTML('beforeend',diagram(sp.pattern,local?island:sp.islands[0],sp.cluster))
  if(local&&r.checks?.length){
   const checks=el('ul','natChecks')
   for(const test of r.checks){
    const li=el('li',test.ok?'met':'')
    const icon=el('span',null,test.ok?'✓':'○')
    icon.setAttribute('aria-label',test.ok?'Rempli':'À préparer')
    li.append(icon,test.text);checks.append(li)
   }
   notes.append(checks)
  }
  if(!r.found)notes.append(place)
  text.prepend(notes)
  if(earlier)text.append(earlier)
  if(r.found){
   if(!wide.matches||timing)text.append(behavior)
   text.append(place)
   if(r.memoryNote)text.append(el('blockquote','natQuote natMemory',r.memoryNote))
  }
  if(r.witness)text.append(el('blockquote','natQuote',sp.witness))
  if(r.found){
   const frame=el('div','natPhoto')
   text.append(frame)
   if(r.photo)photo(frame,r)
   else frame.append(el('p',null,'Pendant une observation, utilise l’appareil photo pour illustrer cette page.'))
  }
  body.append(main,text)
  if(local){
   const pin=btn(r.pinned?'Détacher':'Épingler',()=>{api.pin(id);detail(id,true)},'natPin')
   pin.setAttribute('aria-pressed',r.pinned)
   foot.append(pin)
   if(r.ready)foot.append(btn(r.seen.includes(island)?'Revoir':'Observer',()=>depart(()=>api.observe(id)),'natGo'))
   else if(r.trail)foot.append(btn('Suivre la trace',()=>depart(()=>api.trace(id)),'natGo'))
   else foot.append(el('span','natMessage',r.pinned?'Piste épinglée sur l’île':'À rechercher sur l’île'))
  }else foot.append(btn('Retour au carnet',()=>showList(true),'natLink'))
  body.scrollTop=scroll
  if(!keep)back.focus({preventScroll:true})
 }
 function open(id=null){
  position=0;group=0;mode=api.island()?'here':'all'
  if(!book.open)book.showModal()
  uncover(false)
  leaf?.remove()
  if(id){
   const rows=api.list()
   if(!rows.some(r=>r.here&&r.sp.id===id))mode='all'
   order=filtered(rows).map(r=>r.sp.id)
   detail(id)
  }else{
   showList()
   if(first&&!reduced.matches)bind(true)
   first=false
  }
 }
 function refresh(){
  if(!book.open)return
  if(current)detail(current,true)
  else{position=body.scrollTop;showList(true)}
 }
 return {open,refresh}
}
