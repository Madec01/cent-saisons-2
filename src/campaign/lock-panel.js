import {threadHint} from './looms.js'
import {locks,moveLock,matches} from './locks.js'
import {lockView} from './lock-view.js'
import {volumes} from './volumes.js'

const $=id=>document.getElementById(id)
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
export function inspectLock(c,id,sound,refresh){
 const panel=$('lockPanel'),canvas=$('lockCanvas'),cfg=locks[id],volume=volumes[id],book=c.bookFor(id)
 if(!cfg||!book?.lock||panel.open)return
 const ready=book.items.length===3,replaying=book.lock.open
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const stages=volume.objects.map(o=>book.items.includes(o.id))
 let pos=(replaying?cfg.start:book.lock.pos).slice(),won=false,dirty=true
 let yaw=0,pitch=1.02,drag=null,frame,opening=0,started=performance.now(),last=started
 const status=$('lockStatus'),keys=$('lockKeys'),hint=$('lockHint'),reset=$('lockReset')
 const scene=lockView(canvas,id,volume.cover,stages)
 panel.style.setProperty('--gem',cfg.color)
 panel.dataset.lock=id
 panel.classList.toggle('loom',!!cfg.loom)
 canvas.setAttribute('aria-label',(cfg.loom?'Métier à tisser':'Coffret')+' en trois dimensions')
 $('lockName').textContent=cfg.name
 $('lockFolio').textContent=replaying?'Rejouer le coffret':'Sceaux éveillés  ·  '+book.items.length+' / 3'
 $('lockTask').textContent=ready?cfg.task:'Le coffret attend encore '+(3-book.items.length)+' '+(book.items.length===2?'sceau.':'sceaux.')
 $('lockGesture').textContent='Glisse autour du coffret pour le tourner'
 if(cfg.loom){
  $('lockFolio').textContent=replaying?'Retisser le motif':'Métier du vent  ·  '+book.items.length+' / 3 fils'
  if(!ready)$('lockTask').textContent='Éveille trois courants sur l’île pour compléter la chaîne du métier.'
  $('lockGesture').textContent='Glisse autour du métier pour le tourner'
 }
 $('lockClose').textContent='Retour'
 keys.replaceChildren()
 keys.hidden=hint.hidden=reset.hidden=!ready
 hint.textContent='Un indice'
 hint.setAttribute('aria-expanded','false')
 function describe(){
  dirty=true
  if(!ready){
   const i=stages.indexOf(false)
   status.textContent=volume.objects[i].rule+' Les autres indices sont dans le Livre.'
  }else if(!won){
   status.textContent=hint.getAttribute('aria-expanded')==='true'?(cfg.loom?threadHint(cfg,pos):cfg.hint):cfg.guide
   for(const [i,b] of [...keys.children].entries()){
    const n=cfg.loom?['◆','2 / 4','3 / 4','4 / 4'][pos[i]]:id===5?pos[i]:id===7?pos[i]+1:['↑','→','↓','←'][pos[i]]
    b.lastChild.textContent=n
    b.classList.toggle('aligned',id===4?pos.slice(0,i+1).every(v=>v===0):pos[i]===cfg.goal[i])
   }
  }
 }
 function update(key,step=1){
  if(won||!ready||key<0)return
  const next=moveLock(id,pos,key,step)
  if(matches(next,pos)){status.textContent='Ce bassin est vide. Envoie une goutte depuis un autre bassin.';return}
  if(!replaying&&!c.movePiece(id,key,step)){
   status.textContent='Enregistrement impossible. Libère de la place puis réessaie.';return
  }
  pos=next
  won=matches(pos,cfg.goal)
  if(!won){sound('shelve');describe();return}
  if(!replaying)refresh({solved:true})
  sound(volume.cover==='chime'?'bell':'reveal')
  opening=performance.now();dirty=true;yaw=0;pitch=1.02
  keys.hidden=hint.hidden=reset.hidden=true
  $('lockFolio').textContent='Tuile légendaire  ·  '+(replaying?'Relecture':'Débloquée')
  $('lockName').textContent=volume.monument
  $('lockTask').textContent=cfg.result
  if(cfg.loom)$('lockGesture').textContent='Glisse pour admirer la tuile'
  status.textContent=replaying?(cfg.loom?'Tu as retissé le motif. Ta collection reste intacte.':'Tu as rouvert le coffret. Ta collection reste intacte.'):
   c.id===id&&c.canBuildHouse?'De retour sur l’île, touche « '+volume.action+' ». Cette pose est offerte.':'Tu pourras poser cette tuile dans ta prochaine partie sur cette île.'
  $('lockClose').textContent='Continuer'
 }
 for(const [i,name] of cfg.keys.entries()){
  const b=document.createElement('button')
  b.innerHTML='<span>'+name+'</span><b></b>'
  if(cfg.loom)b.style.setProperty('--thread',cfg.dyes[i])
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
  if(!replaying&&!c.resetLock(id)){status.textContent='Enregistrement impossible.';return}
  pos=cfg.start.slice();describe();yaw=0;pitch=1.02
 }
 $('lockFront').onclick=()=>{yaw=0;pitch=1.02;dirty=true}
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
   if(cfg.loom){scene.tug(drag.key,clamp(dx*6/canvas.clientWidth,-1,1));dirty=true}
   return
  }
  yaw=drag.yaw+dx*.012;pitch=clamp(drag.pitch+dy*.01,-1.27,1.56);dirty=true
 }
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(cfg.loom){scene.tug(0,0);dirty=true}drag=null}
 canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const {key,x,y,turned}=drag;drag=null
  if(key<0)return
  if(cfg.loom){scene.tug(0,0);dirty=true}
  const dx=e.clientX-x,dy=e.clientY-y
  if(!turned||id===5){update(key);return}
  if(id===7){update(key,dy>0?-1:1);return}
  const rect=canvas.getBoundingClientRect()
  const direction=id===4?(x-rect.left-rect.width*.5)*dy-(y-rect.top-rect.height*.5)*dx:dx
  update(key,direction<0?-1:1)
 }
 function tick(now){
  if(!panel.open)return
  frame=requestAnimationFrame(tick)
  if(document.hidden||(!dirty&&(reduced||now-last<31)))return
  const dt=clamp((now-last)/1000,0,.1);last=now
  dirty=false
  const open=won?(reduced?1:clamp((now-opening)/1780,0,1)):0
  if(won&&open<1)yaw*=Math.max(0,1-dt*9)
  const enter=reduced?1:1-(1-clamp((now-started)/740,0,1))**3
  scene.render(pos,reduced?0:now/1000,reduced?1:dt,yaw+(1-enter)*1.8,pitch,open,enter)
 }
 const resize=new ResizeObserver(()=>{dirty=true})
 resize.observe(canvas)
 function close(){
  resize.disconnect()
  cancelAnimationFrame(frame);scene.dispose()
  canvas.onpointerdown=canvas.onpointerup=canvas.onpointermove=canvas.onpointercancel=canvas.onlostpointercapture=null
  refresh({closed:true})
 }
 panel.addEventListener('close',close,{once:true})
 describe()
 panel.showModal()
 panel.scrollTop=0
 tick(performance.now())
}
