import {illustration} from './relic-view.js'

const $=id=>document.getElementById(id)
const center=r=>[r.left+r.width/2,r.top+r.height/2]
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

// La position projetée dans le paysage est en pixels CSS, comme celle du livre.
// Pendant le vol, on tourne réellement les sommets du modèle Blender.
export function treasure(entry,origin,total,sound){
 const panel=$('treasure'),stage=panel.querySelector('.rewardArt')
 const canvas=illustration(entry.id,true),shelve=$('shelve')
 const book=$('storyButton')
 panel.dataset.object=entry.id
 $('rewardCount').textContent='Objet découvert  ·  '+total+' / 3'
 $('treasureTitle').textContent=entry.name
 $('treasureText').textContent=entry.text.join(' ')+(total===3?' Les trois objets sont réunis ! Tu peux poser la maison sur Brindelune, sans dépenser de tour.':'')
 stage.replaceChildren(canvas)
 for(let i=0;i<14;i++){
  const spark=document.createElement('i')
  spark.style.setProperty('--turn',i*137.5+'deg')
  spark.style.setProperty('--delay',i*.112+'s')
  stage.append(spark)
 }
 let frame,closing=false,lastAngle=0
 panel.classList.remove('stowing')
 panel.showModal()
 panel.scrollTop=0
 sound('reveal')
 const rect=canvas.getBoundingClientRect(),[x,y]=center(rect)
 const dx=origin.x-x,dy=origin.y-y,k=Math.min(1,origin.size/rect.width)
 function fly(progress){
  const u=Math.max(0,Math.min(1,(progress-.21)/.79))
  const approach=u*u*(3-2*u)
  const lift=Math.min(1,progress/.26)
  const h=Math.min(74,innerHeight*.09)*(1-(1-lift)**3)
  const angle=2*Math.PI*(1-(1-progress)**2)
  canvas.rotateBy(angle-lastAngle);lastAngle=angle
  canvas.style.transform='translate('+dx*(1-approach)+'px,'+((dy-h)*(1-approach)-14*Math.sin(Math.PI*approach))+'px) scale('+(k+(1-k)*approach)+')'
 }
 function arrive(){
  cancelAnimationFrame(frame)
  if(lastAngle<2*Math.PI)fly(1)
  canvas.style.transform=''
 }
 if(!reduced()){
  fly(0)
  const start=performance.now()
  function tick(now){
   const progress=Math.min(1,Math.max(0,(now-start)/1580))
   fly(progress)
   if(progress<1)frame=requestAnimationFrame(tick)
   else arrive()
  }
  frame=requestAnimationFrame(tick)
  canvas.addEventListener('pointerdown',arrive,{once:true})
 }
 function finish(){
  panel.close()
  stage.replaceChildren()
  if(!reduced())book.animate([{boxShadow:'0 0 0 2px #ffd980'},{boxShadow:'0 0 16px 9px #ffd98000'}],{duration:790})
 }
 function store(){
  if(closing)return
  closing=true
  sound('shelve')
  if(reduced()){finish();return}
  arrive()
  panel.classList.add('stowing')
  const [a,b]=center(canvas.getBoundingClientRect()),[tx,ty]=center(book.getBoundingClientRect())
  const path=[]
  for(let i=0;i<=16;i++){
   const u=i/16
   const xx=(tx-a)*u+Math.sin(Math.PI*u)*Math.min(innerWidth*.19,105)
   const yy=(ty-b)*u-28*Math.sin(Math.PI*u)
   path.push({transform:'translate('+xx+'px,'+yy+'px) scale('+(1-.94*u)+')'})
   if(i%2===0){
    const glow=document.createElement('i')
    glow.className='flightGlow'
    glow.style.cssText='left:'+(a+xx)+'px;top:'+(b+yy)+'px;animation-delay:'+u*.46+'s'
    stage.append(glow)
   }
  }
  const motion=canvas.animate(path,{duration:580,easing:'ease-in',fill:'forwards'})
  motion.onfinish=motion.oncancel=finish
 }
 panel.oncancel=e=>{e.preventDefault();store()}
 shelve.onclick=store
}
