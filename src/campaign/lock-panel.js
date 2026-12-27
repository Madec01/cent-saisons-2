import {threadHint} from './looms.js'
import {locks,turn,matches,solved,nextKey,fragmentCount} from './locks.js'
import {lockView} from './lock-view.js'
import {volumes} from './volumes.js'

const $=id=>document.getElementById(id)
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
export function inspectLock(c,id,sound,refresh,slot,origin){
 const panel=$('lockPanel'),canvas=$('lockCanvas'),island=locks[id],volume=volumes[id],book=c.bookFor(id)
 if(!island||!book?.lock||panel.open)return
 const echo=island.echo,loom=island.loom||echo,ready=!loom||book.items.length===3
 const cfg=loom?island:island.chests[slot]
 if(!cfg||!loom&&!book.lock.pieces[slot])return
 const replaying=loom?book.lock.open:solved(id,book.lock,slot)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const stages=volume.objects.map((o,i)=>loom?book.items.includes(o.id):solved(id,book.lock,i))
 let pos=(replaying?cfg.start:loom?book.lock.pos:book.lock.pieces[slot]).slice()
 let won=false,dirty=true,yaw=0,pitch=loom?1.02:1.13,drag=null,frame,opening=0,last=0,started
 const status=$('lockStatus'),keys=$('lockKeys'),hint=$('lockHint'),reset=$('lockReset')
 const scene=lockView(canvas,id,volume.cover,stages,slot)
 panel.style.setProperty('--gem',island.color)
 panel.dataset.lock=id
 panel.dataset.dial=echo?'echo':cfg.kind||'loom'
 panel.classList.toggle('loom',!!loom)
 canvas.setAttribute('aria-label',(echo?'Pierres des échos':loom?'Métier à tisser':'Coffret')+' en trois dimensions')
 $('lockName').textContent=cfg.name
 if(echo){
  $('lockFolio').textContent='Les échos de pierre · '+book.items.length+' / 3'
  $('lockTask').textContent=ready?cfg.task:'Rapproche les terrains indiqués dans le Livre pour réveiller trois pierres.'
  $('lockGesture').textContent='Glisse pour observer les pierres'
 }else if(loom){
  $('lockFolio').textContent=replaying?'Retisser le motif':'Métier du vent  ·  '+book.items.length+' / 3 fils'
  $('lockTask').textContent=ready?cfg.task:'Éveille trois courants sur l’île pour compléter la chaîne du métier.'
  $('lockGesture').textContent='Glisse autour du métier pour le tourner'
 }else{
  $('lockFolio').textContent=(replaying?'Rejouer':'Coffre '+(slot+1))+'  ·  '+fragmentCount(id,book.lock)+' / 3 fragments'
  $('lockTask').textContent=cfg.task
  $('lockGesture').textContent='Touche les pièces ou glisse autour du coffre'
 }
 $('lockClose').textContent='Retour'
 keys.replaceChildren()
 keys.hidden=hint.hidden=reset.hidden=!ready
 hint.textContent='Un indice'
 hint.setAttribute('aria-expanded','false')
 const listen=document.createElement('button')
 const bell=cfg.kind==='bells'||echo&&ready
 const tones=echo?cfg.keys:['grave','claire','aiguë']
 const timers=new Set()
 let flashing
 function later(fn,ms){
  const timer=setTimeout(()=>{timers.delete(timer);fn()},ms)
  timers.add(timer)
  return timer
 }
 function clearNotes(){
  for(const t of timers)clearTimeout(t)
  timers.clear()
  if(bell){
   scene.flash(-1)
   for(const b of keys.children)b.classList.remove('strike')
   dirty=true
  }
 }
 function strike(key){
  sound('tone'+key)
  scene.flash(key)
  dirty=true
  for(const [i,b] of [...keys.children].entries())b.classList.toggle('strike',key===i)
  clearTimeout(flashing);timers.delete(flashing)
  flashing=later(()=>{
   scene.flash(-1);dirty=true
   keys.children[key].classList.remove('strike')
  },385)
 }
 if(bell){
  listen.textContent='Écouter'
  listen.id='lockListen'
  hint.after(listen)
  listen.onclick=()=>{
   clearNotes()
   cfg.sequence.forEach((v,i)=>later(()=>strike(v),i*640))
  }
 }
 function describe(){
  dirty=true
  if(!ready){
   const i=stages.indexOf(false)
   status.textContent=volume.objects[i].rule+' Les autres indices sont dans le Livre.'
  }else if(!won){
   const help=hint.getAttribute('aria-expanded')==='true'
   const assist=()=>echo?'Touche la pierre « '+cfg.keys[cfg.sequence[pos[0]]]+' ».':loom?threadHint(cfg,pos):'Touche « '+cfg.keys[nextKey(cfg,pos)]+' » une fois, puis suis le prochain indice.'
   status.textContent=help?assist():cfg.guide
   for(const [i,b] of [...keys.children].entries()){
    const n=echo?'•'.repeat(i+1):loom?['◆','2 / 4','3 / 4','4 / 4'][pos[i]]:
     bell?'•'.repeat(i+1):cfg.kind==='mosaic'?'•'.repeat(i+1):
     cfg.kind==='tide'?pos[i]+' / '+cfg.goal[i]:cfg.kind==='compass'?(pos[i]+1)+' / '+(cfg.goal[i]+1):
     ['↑','→','↓','←'][pos[i]]+(cfg.kind==='gears'?'  ☞  '+['↑','→','↓','←'][cfg.goal[i]]:'')
    b.lastChild.textContent=n
    b.classList.toggle('aligned',echo?false:cfg.kind==='rings'?pos.slice(0,i+1).every((v,k)=>v===cfg.goal[k]):!bell&&pos[i]===cfg.goal[i])
    b.classList.toggle('suggested',help&&(echo?i===cfg.sequence[pos[0]]:!loom&&i===nextKey(cfg,pos)))
   }
   if(bell){
    $('lockGesture').textContent=pos[0]+' / '+cfg.sequence.length+'  ·  '+cfg.sequence.map((v,i)=>i<pos[0]?'✓':tones[v]).join(' · ')
   }
  }
 }
 function update(key,step=1){
  if(won||!ready||key<0)return
  const next=turn(cfg,pos,key,step)
  if(bell){clearNotes();strike(key)}
  if(matches(next,pos)){
   if(hint.getAttribute('aria-expanded')==='true'){describe();return}
   status.textContent=echo?'Reprends avec la première pierre indiquée.':bell?'Écoute à nouveau l’appel ou suis les perles.':cfg.kind==='mosaic'?'Cette plaque est coincée. Touche une voisine de la case vide.':'Ce bassin est vide. Envoie une goutte depuis un autre bassin.'
   return
  }
  if(!replaying&&!c.movePiece(id,key,step,slot)){
   status.textContent='Enregistrement impossible. Libère de la place puis réessaie.';return
  }
  pos=next
  won=matches(pos,cfg.goal)
  if(!won){if(!bell)sound('shelve');describe();return}
  const complete=book.lock.open
  scene.assemble?.(complete)
  if(!replaying)refresh({solved:true})
  const reveal=()=>sound(complete&&volume.cover==='chime'?'bell':'reveal')
  if(bell)later(reveal,510)
  else reveal()
  opening=performance.now();dirty=true;yaw=0;pitch=1.02
  keys.hidden=hint.hidden=reset.hidden=listen.hidden=true
  $('lockFolio').textContent=replaying?'Relecture':complete?'Tuile légendaire  ·  Débloquée':'Fragment retrouvé  ·  '+fragmentCount(id,book.lock)+' / 3'
  $('lockName').textContent=complete?volume.monument:volume.objects[slot].name
  $('lockTask').textContent=complete?island.result:volume.objects[slot].text[0]
  $('lockGesture').textContent=complete?'Glisse pour admirer la tuile':'Glisse pour admirer le fragment'
  status.textContent=replaying?(echo?'La vallée garde ton écho.':loom?'Tu as retissé le motif. Ta collection reste intacte.':'Tu as rouvert le coffre. Ta collection reste intacte.'):
   !complete?'Le fragment rejoint le carnet. Réunis les trois pour obtenir '+volume.short+'.':
   c.id===id&&c.canBuildHouse?'De retour sur l’île, touche « '+volume.action+' ». Cette pose est offerte.':'Tu pourras poser cette tuile dans ta prochaine partie sur cette île.'
  $('lockClose').textContent='Continuer'
 }
 for(const [i,name] of cfg.keys.entries()){
  const b=document.createElement('button')
  b.innerHTML='<span>'+name+'</span><b></b>'
  if(loom&&!echo)b.style.setProperty('--thread',cfg.dyes[i])
  b.onclick=()=>update(i)
  keys.append(b)
 }
 hint.onclick=()=>{
  const on=hint.getAttribute('aria-expanded')!=='true'
  hint.setAttribute('aria-expanded',String(on))
  hint.textContent=on?'Masquer l’indice':'Un indice'
  describe()
 }
 reset.onclick=()=>{
  if(won)return
  if(!replaying&&!c.resetLock(id,slot)){status.textContent='Enregistrement impossible.';return}
  clearNotes()
  pos=cfg.start.slice();describe();yaw=0;pitch=loom?1.02:1.13
 }
 $('lockFront').onclick=()=>{yaw=0;pitch=loom?1.02:1.13;dirty=true}
 $('lockClose').onclick=()=>panel.close()
 function hit(e){
  const r=canvas.getBoundingClientRect()
  return scene.pick((e.clientX-r.left)/r.width*2-1,1-2*(e.clientY-r.top)/r.height)
 }
 canvas.onpointerdown=e=>{
  if(drag)return
  canvas.setPointerCapture(e.pointerId)
  const key=ready&&!won?hit(e):-1
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,key,turned:false}
 }
 canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)<8&&!drag.turned)return
  drag.turned=true
  if(drag.key>=0){
   if(loom){scene.tug(drag.key,clamp(dx*6/canvas.clientWidth,-1,1));dirty=true}
   return
  }
  yaw=drag.yaw+dx*.012;pitch=clamp(drag.pitch+dy*.01,-1.27,1.56);dirty=true
 }
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(loom){scene.tug(0,0);dirty=true}drag=null}
 canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const {key,x,y,turned}=drag;drag=null
  if(key<0)return
  if(loom){scene.tug(0,0);dirty=true}
  const dx=e.clientX-x,dy=e.clientY-y
  if(!turned||cfg.kind==='tide'||cfg.kind==='mosaic'||bell){update(key);return}
  if(cfg.kind==='compass'){update(key,dy>0?-1:1);return}
  const rect=canvas.getBoundingClientRect()
  const direction=cfg.kind==='rings'?(x-rect.left-rect.width*.5)*dy-(y-rect.top-rect.height*.5)*dx:dx
  update(key,direction<0?-1:1)
 }
 function tick(now){
  if(!panel.open)return
  frame=requestAnimationFrame(tick)
  if(document.hidden||(!dirty&&(reduced||now-last<31)))return
  const dt=clamp((now-last)/1000,0,.1);last=now
  dirty=false
  const open=won?(reduced?1:clamp((now-opening)/(loom?1780:2440),0,1)):0
  if(won&&open<1)yaw*=Math.max(0,1-dt*9)
  const enter=reduced?1:1-(1-clamp((now-started)/(origin?1250:740),0,1))**3
  scene.render(pos,reduced?0:now/1000,reduced?1:dt,yaw+(1-enter)*(origin?5.8:1.8),pitch,open,enter)
 }
 const resize=new ResizeObserver(()=>{dirty=true})
 resize.observe(canvas)
 function close(){
  resize.disconnect()
  cancelAnimationFrame(frame);clearNotes();listen.remove();scene.dispose()
  canvas.onpointerdown=canvas.onpointerup=canvas.onpointermove=canvas.onpointercancel=canvas.onlostpointercapture=null
  refresh({closed:true})
 }
 panel.addEventListener('close',close,{once:true})
 describe()
 panel.showModal()
 panel.scrollTop=0
 started=last=performance.now()
 if(origin&&!reduced){
  const r=canvas.getBoundingClientRect(),x=origin.x-r.left-r.width/2,y=origin.y-r.top-r.height/2
  const initial=clamp(origin.size/Math.max(1,r.width*.31),.09,.75)
  const move=(dx,dy,k)=>({transform:'translate('+dx+'px,'+dy+'px) scale('+k+')'})
  canvas.animate([move(x,y,initial),move(.6*x,.6*y-65,.75),move(0,0,1)],{duration:940,easing:'cubic-bezier(.27,.66,.28,1)'})
 }
 tick(started)
}
