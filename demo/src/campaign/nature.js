import {species,assess} from './nature-data.js'
import {memoryNote} from './nature-memories.js'
import {rendezvous} from './nature-time.js'
import {fieldScene} from './nature-scene.js'
import {natureUI} from './nature-ui.js'
import {freshLog,record} from './nature-log.js'
import {portraitOf,detachPortrait} from './album.js'
import {regions} from './regions.js'

const $=id=>document.getElementById(id)
const quill='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 22 17 7M7 17C4 10 14 2 22 2L19 10 14 12 17 13Q13 19 7 17Z"/></svg>'

export function naturalist(c,scene,view){
 const field=fieldScene(scene,view.snowStep),note=$('fieldNote'),back=$('fieldReturn'),legacy=$('animals').onclick
 const album=new Map()
 const feather=$('fieldQuill'),consulted=new Set()
 let data,log,rows=[],dirty=true,key='',timer,focus,offered,waiting
 feather.insertAdjacentHTML('afterbegin',quill)
 // Un seul appel à la fois. Une fiche consultée ne sollicite plus le
 // joueur sur cette île, même si le visiteur revient la nuit suivante.
 function invite(){
  const choice=rows.filter(r=>r.ready&&!r.seen.includes(c.id)&&!consulted.has(r.sp.id))
  const row=choice.find(r=>r.pinned)||choice.find(r=>r.sp.group==='emblématique')||
   choice.find(r=>r.sp.id===offered)||choice.find(r=>!r.found)||choice[0]
  const id=row?.sp.id
  if(id!==offered){
   feather.setAttribute('aria-label',id?'Carnet du naturaliste · Nouvelle rencontre':'Carnet du naturaliste')
   if(!id){
    feather.style.removeProperty('--inkFeather')
    delete feather.dataset.speciesId
   }else{
    feather.style.setProperty('--inkFeather',row.sp.color)
    feather.dataset.speciesId=id
   }
  }
  offered=id
  updateQuill()
 }
 function updateQuill(){
  feather.hidden=note.classList.contains('fieldArrival')||!!focus||!!waiting||!view.hints()||!!c.target
 }
 function consultedPage(id){
  consulted.add(id)
  if(offered===id)invite()
 }
 const island=()=>view.playing()?c.id:0
 function journal(){
  if(data!==c.data){data=c.data;log=data.nature||freshLog();album.clear()}
  return log
 }
 function save(){
  if(c.blocked)return
  data.nature=log;c.save()
 }
 function hide(){
  clearTimeout(timer);note.hidden=true
  note.classList.remove('newSpecies','fieldArrival')
  note.style.removeProperty('--inkFeather')
 }
 function tell(id,text){
  hide()
  note.innerHTML=quill
  note.append(document.createTextNode(text))
  note.hidden=false
  note.onclick=()=>{if(!focus)hide();open(id)}
 }
 function updateRow(r){
  const id=r.sp.id
  r.seen=log.seen[id]||[]
  r.found=!!r.seen.length
  r.memoryNote=r.found?memoryNote(id):undefined
  r.pinned=!!log.pin&&log.pin.island===c.id&&log.pin.id===id
  r.witness=!!log.witnesses[id]
  r.photo=c.developer?album.has(id):!!portraitOf(id)
  r.stage=Math.max(r.stage,log.clues[id]||0)
  return r
 }
 function list(){
  journal()
  const limit=c.limit
  const last=regions.filter(r=>r.islands[0]<=limit).at(-1)?.islands.at(-1)||1
  const local=island()?rows:[]
  return species.filter(sp=>sp.islands.some(i=>i<=last)&&(!sp.seed||limit>12)).map(sp=>{
   const r=local.find(v=>v.sp===sp)
   return updateRow(r||{sp,stage:0,checks:[],here:false,ready:false,trail:false})
  })
 }
 function hint(){
  const r=log?.pin&&log.pin.island===c.id&&rows.find(a=>a.sp.id===log.pin.id),advice=$('advice')
  if(!r||!view.hints()||focus||advice.classList.contains('teaching')||c.failed||c.blocked||c.target)return
  const line=document.createElement('button')
  line.type='button';line.className='threadNote fieldPin'
  line.innerHTML=quill
  line.append(document.createTextNode(r.ready?'Un visiteur à observer ›':r.stage===2?
   (r.checks.find(t=>!t.ok)?.text||r.sp.hints[2])+' ›':r.sp.hints[r.stage]+' ›'))
  line.onclick=()=>open(r.sp.id)
  $('tip').replaceChildren(line)
  advice.hidden=false
 }
 function scan(){
  journal()
  if(!island())return
  const stamp=view.period()
  if(!dirty&&key===stamp)return
  // Changement manuel de lumière pendant le suivi.
  if(focus)stop()
  const {hour,season,tiles,old,sites,preview}=view.state()
  const redraw=dirty
  dirty=false;key=stamp
  const ctx={id:c.id,season,hour,board:c.game.board,sites:preview?[]:sites,ended:c.memory}
  const alive=c.game.placements>0||c.memory
  let change=false
  rows=[]
  for(const sp of species){
   if(!sp.islands.includes(c.id)||sp.seed&&c.limit<=12)continue
   const test=assess(sp,ctx)
   const {stage,tile}=test
   const ready=!!(alive&&test.ready&&tile)
   const trail=!!(alive&&!ready&&tile&&stage&&!sp.seed)
   const r=updateRow({...test,...rendezvous(sp,test,ctx),sp,here:true,ready,trail})
   rows.push(r)
   if(!alive||preview||waiting)continue
   if(stage>(log.clues[sp.id]||0)){log.clues[sp.id]=stage;change=true}
  }
  if(alive&&!preview&&!waiting&&redraw&&c.knows('wishes')){
   const wishes=c.wishes
   const reports=[...rows.filter(r=>r.sp.group==='emblématique'),...rows.filter(r=>r.sp.group==='régionale'),...rows.filter(r=>r.sp.group==='commune'||r.sp.group==='merveilleuse')]
   reports.forEach((r,i)=>{
    if(!r.witness&&(i<3?wishes[i]?.done:r.stage===2&&wishes.some(w=>w.done))){
     log.witnesses[r.sp.id]=c.id;r.witness=change=true
    }
   })
  }
  if(change)save()
  field.compose(rows,tiles,old,season,focus?.id)
  if(waiting)return
  if(!preview&&!note.classList.contains('fieldArrival'))invite()
  hint()
 }
 function wait(id){
  const r=rows.find(a=>a.sp.id===id)
  if(!r?.wait||!c.memory||!island())return
  stop()
  hide()
  waiting=id
  feather.hidden=true
  view.wait(r.wait)
 }
 // La commande avance la lumière sans collecter l’animal à la place du joueur.
 function arrived(){
  const id=waiting
  waiting=null
  if(!id||!island())return
  dirty=true
  scan()
  const r=rows.find(a=>a.sp.id===id)
  if(!r?.ready||focus){view.cancelWait();return}
  const {tiles,old,season}=view.state()
  field.compose(rows,tiles,old,season,id)
  feather.hidden=true
  tell(id,'Une présence · Observer ›')
  note.classList.add('fieldArrival')
  note.style.setProperty('--inkFeather',r.sp.color)
  note.onclick=()=>{hide();visit(id)}
  timer=setTimeout(()=>{view.cancelWait();invite()},12000)
 }
 function cancelWait(){
  waiting=null
  if(note.classList.contains('fieldArrival'))hide()
 }
 function open(id){
  if(island()){view.cancelWait();scan()}
  ui.open(id||null)
 }
 function pin(id){
  const r=rows.find(r=>r.sp.id===id)
  if(!r||c.blocked)return
  if(focus)stop()
  if(r.pinned)delete log.pin
  else{
   log.pin={id,island:c.id}
   delete c.book.thread
   view.prefer()
  }
  save()
  for(const a of rows)updateRow(a)
  const {tiles,old,season}=view.state()
  field.compose(rows,tiles,old,season)
  view.refresh()
 }
 function stop(restore=true){
  if(!focus)return
  const old=focus
  focus=null;back.hidden=true;hide()
  dirty=true
  document.body.classList.remove('inField')
  view.end(old.view,restore)
 }
 function observe(hit){
  if(!hit||!island()||focus||!field.group.visible||!field.contains(hit))return false
  const row=rows.find(r=>r.sp.id===hit.id)
  if(hit.trace){
   if(!row?.trail)return false
   visit(hit.id)
   return !!focus
  }
  // Un toucher commencé avant la fin du créneau peut arriver après.
  if(row&&!row.checks.at(-1).ok)return false
  if(row?.ready)consultedPage(hit.id)
  const previous=view.start()
  focus={id:hit.id,root:hit.root,view:previous,start:performance.now(),done:false,trace:false,free:!row?.ready}
  document.body.classList.add('inField')
  feather.hidden=true;back.hidden=false
  if(row?.ready)tell(hit.id,row.found?row.sp.name:'Observation…')
  else{
   const name=view.animalName(hit.id)||row?.sp.name||'En promenade'
   const missing=row?.checks.find(c=>!c.ok)
   tell(hit.id,missing?name+' · Croquis · '+missing.text:name)
   if(!row)note.onclick=()=>back.click()
  }
  view.refresh()
  return true
 }
 function visit(id){
  const row=rows.find(r=>r.sp.id===id)
  if(!row||!island()||!(row.ready||row.trail))return
  stop()
  const {tiles,old,season,preview}=view.state()
  if(preview)return
  field.compose(rows,tiles,old,season,id)
  const a=field.find(id)
  if(!a)return
  if(row.ready)consultedPage(id)
  feather.hidden=true
  const previous=view.start()
  focus={id,view:previous,start:performance.now(),done:false,trace:!row.ready}
  document.body.classList.add('inField')
  back.hidden=false
  if(row.ready)tell(id,row.found?row.sp.name:'Observation…')
  else{
   const next=Math.min(2,row.stage+1)
   if((log.clues[id]||0)<next){log.clues[id]=row.stage=next;save()}
   tell(id,row.sp.hints[next]+' ›')
   view.sound('trace')
  }
  view.refresh()
 }
 function complete(){
  if(!focus||focus.free||focus.trace||focus.done)return
  const {id}=focus,r=rows.find(row=>row.sp.id===id)
  if(!r?.ready)return
  focus.done=true
  const first=!r.found
  if(record(log,id,c.id)){
   save();updateRow(r)
   view.sound(r.sp.type)
  }
  tell(id,r.sp.name+' · Fiche ›')
  if(first){
   const line=document.createElement('span')
   line.textContent='Nouvelle espèce découverte !'
   note.prepend(line)
   note.classList.add('newSpecies')
   note.style.setProperty('--inkFeather',r.sp.color)
   timer=setTimeout(()=>{
    line.remove()
    note.classList.remove('newSpecies')
   },4500)
  }
 }
 function tick(t,near,visible){
  field.group.visible=visible
  if(!visible)return
  scan()
  field.update(t,near)
  if(!focus)return
  const a=field.find(focus.id)
  const root=focus.root||a?.root
  if(!root||focus.free&&!root.visible){stop();return}
  const age=performance.now()-focus.start
  view.track(focus.view,root.position,age,focus.trace?null:a?.row.sp.type||focus.id)
  if(focus.free){focus.done=age>=900;return}
  if(age>=1900)complete()
 }
 const ui=natureUI({
  list,island,wait,consultedPage,name:view.name,turn:view.turn,pin,observe:visit,trace:visit,legacy,
  photo:id=>c.developer?album.get(id):portraitOf(id),
  forget:id=>c.developer?album.delete(id):detachPortrait(id)
 })
 feather.onclick=$('firstNature').onclick=$('natureCollection').onclick=$('animals').onclick=()=>open()
 back.onclick=()=>{stop();view.refresh()}
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&focus&&!document.querySelector('dialog[open]'))back.click()
 })
 return {open,tick,updateQuill,hint,stop,list,arrived,cancelWait,
  hasVisitor:camera=>!focus&&!waiting&&note.hidden&&field.group.visible&&view.hints()&&field.hasVisitor(camera),
  get watching(){return !!focus},
  get observing(){return !!focus&&!focus.trace&&!focus.free},
  get moving(){return focus&&!focus.done&&(!focus.trace||performance.now()-focus.start<950)},
  pick:(...args)=>!focus&&island()?field.pick(...args):null,
  observe,
  photo(canvas){
   if(!focus||focus.trace||focus.free)return
   complete()
   const id=focus.id
   if(c.developer){
    const current=data
    canvas.toBlob(blob=>{if(blob&&data===current)album.set(id,blob)},'image/jpeg',.84)
   }
   return id
  },
  invalidate(){
   if(note.classList.contains('fieldArrival'))view.cancelWait()
   stop();hide();feather.hidden=true;field.clear();dirty=true
  },
  clear(){
   stop(false);field.clear();dirty=true;rows=[];hide()
   waiting=null;consulted.clear();invite();feather.hidden=true
  }
 }
}
