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
const status=r=>r.ready?'À observer':r.trail?'Trace repérée':r.found?'Observée':r.stage?'Sur sa piste':'À découvrir'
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
 const back=btn('‹',()=>showList(true),'natBack')
 back.setAttribute('aria-label','Retour aux espèces')
 top.append(back,title,close)
 book.append(top,body,foot)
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
 book.addEventListener('close',()=>{if(!book.open)clean()})
 function clear(detail){
  clean()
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
  return shown.sort((a,b)=>Number(b.pinned)-Number(a.pinned)||Number(b.ready)-Number(a.ready)||Number(b.trail)-Number(a.trail))
 }
 function showList(returning=false){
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
  if(!shown.length)album.append(el('p','natEmpty',mode==='seen'&&!seen.length?'Ton premier dessin apparaîtra ici après une observation.':'Aucune espèce pour ce choix.'))
  for(const r of shown){
   const b=btn(null,()=>{position=body.scrollTop;detail(r.sp.id)},'natEntry')
   b.dataset.species=r.sp.id
   const image=el('span','natThumb')
   illustrate(image,r)
   const lines=el('span')
   const state=el('span','natState',(r.pinned?'Épinglée · ':'')+status(r))
   if(r.ready||r.trail)state.classList.add('natHot')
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
  parent.append(img,link,forget)
 }
 function detail(id,refresh=false){
  const rows=api.list(),n=rows.findIndex(r=>r.sp.id===id)
  const r=rows[n]
  if(!r){showList();return}
  const keep=refresh&&current===id,scroll=keep?body.scrollTop:0
  const expanded=keep&&body.querySelector('.natNotes')?.open
  current=id
  clear(true)
  const {sp}=r,island=api.island(),local=island&&r.here
  const main=el('div','natPlate'),text=el('div','natText')
  const art=el('div','natArt')
  illustrate(art,r,true)
  if(r.found)main.classList.add('natObserved')
  main.append(el('div','natRubric','Planche '+pad(n+1)+' · Espèce '+sp.group),art,
   el('h3',null,r.found?sp.name:'Espèce à découvrir'))
  if(r.found)main.append(el('p','natBehavior',sp.behavior))
  else{
   const clues=el('div','natHints')
   const k=Math.min(2,r.stage||0)
   clues.append(el('div','natRubric','Indice '+roman[k]+' sur III'),el('p',null,clue(r)))
   if(k){
    const earlier=el('details')
    earlier.append(el('summary',null,'Indices précédents'))
    for(let i=0;i<k;i++)earlier.append(el('p',null,sp.hints[i]))
    clues.append(earlier)
   }
   main.append(clues)
  }
  const place=el('p','natPlace')
  const islands=r.found?r.seen:sp.islands
  const places=islands.map(i=>api.name(i)).filter(Boolean)
  const location=!r.found&&places.length>6&&local?api.name(island)+' et '+(places.length-1)+' autres îles':places.join(' · ')||'Une nouvelle région'
  place.append(el('b',null,r.found?'Observée sur ':'Présence possible · '),location)
  if(r.found)text.append(place)
  if(r.witness)text.append(el('blockquote','natQuote',sp.witness))
  const notes=el('details','natNotes')
  notes.open=!!expanded
  notes.append(el('summary',null,'Notes du naturaliste'))
  if(!local||!r.checks?.length)notes.append(el('p',null,sp.habitat),el('p',null,sp.period))
  if(!r.found)notes.append(place)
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
  text.append(notes)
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
   if(r.ready)foot.append(btn('Observer',()=>depart(()=>api.observe(id)),'natGo'))
   else if(r.trail)foot.append(btn('Suivre la trace',()=>depart(()=>api.trace(id)),'natGo'))
   else foot.append(el('span','natMessage',r.pinned?'Piste épinglée sur l’île':'À rechercher sur l’île'))
  }else foot.append(btn('Retour au carnet',()=>showList(true),'natLink'))
  body.scrollTop=scroll
  if(!keep)back.focus({preventScroll:true})
 }
 function open(id=null){
  position=0;group=0;mode=api.island()?'here':'all'
  if(!book.open)book.showModal()
  if(id)detail(id)
  else showList()
 }
 function refresh(){
  if(!book.open)return
  if(current)detail(current,true)
  else{position=body.scrollTop;showList(true)}
 }
 return {open,refresh}
}
