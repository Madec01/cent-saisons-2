import {species,assess} from './nature-data.js'
import {fieldScene} from './nature-scene.js'
import {natureUI} from './nature-ui.js'
import {freshLog,record} from './nature-log.js'
import {portraitOf,detachPortrait} from './album.js'
import {regions} from './regions.js'

const $=id=>document.getElementById(id)
const quill='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 22 17 7M7 17C4 10 14 2 22 2L19 10 14 12 17 13Q13 19 7 17Z"/></svg>'

export function naturalist(c,scene,view){
 const field=fieldScene(scene),note=$('fieldNote'),back=$('fieldReturn'),legacy=$('animals').onclick
 const album=new Map()
 let data,log,rows=[],dirty=true,key='',timer,focus,asked=false
 const island=()=>view.playing()?c.id:0
 function journal(){
  if(data!==c.data){data=c.data;log=data.nature||freshLog();album.clear()}
  return log
 }
 function save(){
  if(c.blocked)return
  data.nature=log;c.save()
 }
 function hide(){clearTimeout(timer);note.hidden=true}
 function tell(id,text,keep=false){
  hide()
  note.innerHTML=quill
  note.append(document.createTextNode(text))
  note.hidden=false
  note.onclick=()=>{if(!focus)hide();open(id)}
  if(!keep)timer=setTimeout(hide,4800)
 }
 function updateRow(r){
  const id=r.sp.id
  r.seen=log.seen[id]||[]
  r.found=!!r.seen.length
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
  if(focus&&!dirty)return // Le visiteur attend la fin de l’observation.
  const {hour,season,tiles,old,sites,preview}=view.state()
  const redraw=dirty
  dirty=false;key=stamp
  const previous=rows
  const ctx={id:c.id,season,hour,board:c.game.board,sites:preview?[]:sites,ended:c.memory}
  const alive=c.game.placements>0||c.memory
  let change=false,arrival
  rows=[]
  for(const sp of species){
   if(!sp.islands.includes(c.id)||sp.seed&&c.limit<=12)continue
   const test=assess(sp,ctx)
   const {stage,tile}=test
   const ready=!!(alive&&test.ready&&tile)
   const trail=!!(alive&&!ready&&tile&&stage&&!sp.seed)
   const r=updateRow({...test,sp,here:true,ready,trail})
   rows.push(r)
   if(!alive||preview)continue
   if(stage>(log.clues[sp.id]||0)){log.clues[sp.id]=stage;change=true}
   if(ready&&!r.seen.includes(c.id)&&!previous.some(a=>a.sp===sp&&a.ready)&&
      (!arrival||r.pinned||sp.group==='emblématique'))arrival=r
  }
  if(alive&&!preview&&redraw&&c.knows('wishes')){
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
  const count=rows.filter(r=>r.ready).length
  $('animals').textContent=count?'Faune · '+count:'Faune'
  if(arrival&&!focus&&!preview&&view.hints()&&c.game.placements>=5&&!c.target&&!$('advice').classList.contains('teaching')&&
     (arrival.pinned||!asked||arrival.sp.group==='emblématique')){
   asked=true
   tell(arrival.sp.id,arrival.pinned?'Ta piste s’anime':'Une présence sur l’île')
  }
  hint()
 }
 function open(id){
  if(island())scan()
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
  document.body.classList.remove('inField')
  view.end(old.view,restore)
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
  const previous=view.start()
  focus={id,view:previous,start:performance.now(),done:false,trace:!row.ready}
  document.body.classList.add('inField')
  back.hidden=false
  if(row.ready)tell(id,row.found?row.sp.name:'Observation…',true)
  else{
   const next=Math.min(2,row.stage+1)
   if((log.clues[id]||0)<next){log.clues[id]=row.stage=next;save()}
   tell(id,row.sp.hints[next]+' ›',true)
   view.sound('trace')
  }
  view.refresh()
 }
 function complete(){
  if(!focus||focus.trace||focus.done)return
  const {id}=focus,r=field.find(id).row
  focus.done=true
  if(record(log,id,c.id)){
   save();updateRow(r)
   view.sound(r.sp.type)
  }
  tell(id,r.sp.name+' · Fiche ›',true)
 }
 function tick(t,near,visible){
  field.group.visible=visible
  if(!visible)return
  scan()
  field.update(t,near)
  if(!focus)return
  const a=field.find(focus.id)
  if(!a){stop();return}
  const age=performance.now()-focus.start
  view.track(focus.view,a.root.position,age,focus.trace?null:a.row.sp.type)
  if(age>=1900)complete()
 }
 const ui=natureUI({
  list,island,name:view.name,turn:view.turn,pin,observe:visit,trace:visit,legacy,
  photo:id=>c.developer?album.get(id):portraitOf(id),
  forget:id=>c.developer?album.delete(id):detachPortrait(id)
 })
 $('firstNature').onclick=$('natureCollection').onclick=$('animals').onclick=()=>open()
 back.onclick=()=>{stop();view.refresh()}
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&focus&&!document.querySelector('dialog[open]'))back.click()
 })
 return {open,tick,hint,stop,list,
  get watching(){return !!focus},
  get moving(){return focus&&!focus.done&&(!focus.trace||performance.now()-focus.start<950)},
  pick(...args){
   if(focus){back.click();return true}
   const r=field.pick(...args)
   if(!r)return false
   visit(r.sp.id);return true
  },
  photo(canvas){
   if(!focus||focus.trace)return
   complete()
   const id=focus.id
   if(c.developer){
    const current=data
    canvas.toBlob(blob=>{if(blob&&data===current)album.set(id,blob)},'image/jpeg',.84)
   }
   return id
  },
  invalidate(){
   stop();hide();field.clear();dirty=true
  },
  clear(){
   stop(false);field.clear();dirty=true;rows=[];asked=false;hide()
  }
 }
}
