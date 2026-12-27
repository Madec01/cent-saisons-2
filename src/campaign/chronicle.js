import {engraving} from './engraving.js'
import {pages} from './journal.js'
import {afterword} from './afterword.js'
import {opening} from './opening.js'

const $=id=>document.getElementById(id)
const numerals='I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII'.split(' ')
// Les douze thèmes originaux de la bande-son, sans modifier la rotation en jeu.
const cues=['P3','E2','P1','E1','A2','H1','A1','H2','H3','P2','A3','E3']
function score(context,id){
 const volume=+$('music').value/100
 if(!volume)return
 const ctx=context?.()
 if(!ctx)return
 const abort=new AbortController()
 let buffer,node,gain,age=0
 function stop(){
  if(!node)return
  const t=ctx.currentTime
  gain.gain.cancelScheduledValues(t)
  gain.gain.setTargetAtTime(0,t,.14)
  node.stop(t+.8)
  node=null
 }
 function play(){
  if(node||!buffer||document.hidden||age>=26||age>=buffer.duration)return
  const n=ctx.createBufferSource(),bus=ctx.createGain(),t=ctx.currentTime
  node=n;gain=bus
  n.buffer=buffer;n.connect(bus);bus.connect(ctx.destination)
  bus.gain.setValueAtTime(0,t)
  bus.gain.setTargetAtTime(volume*.69,t,.57)
  bus.gain.setTargetAtTime(0,t+Math.max(0,22-age),1.25)
  n.onended=()=>{n.disconnect();bus.disconnect()}
  n.start(t,age,26-age)
 }
 fetch('./assets/audio/soundtrack/'+cues[(id-1)%cues.length]+'.mp3',{signal:abort.signal})
  .then(r=>r.ok?r.arrayBuffer():null)
  .then(bytes=>bytes&&!abort.signal.aborted?ctx.decodeAudioData(bytes):null)
  .then(audio=>{if(!abort.signal.aborted){buffer=audio;play()}})
  .catch(()=>{}) // L'encre avance même si le son est indisponible.
 return {sync(t){age=t;if(document.hidden)stop();else play()},close(){abort.abort();stop();buffer=null}}
}

// Le dessin de la carte reste exactement à sa place sous le récit. On rapproche
// le papier du point relevé, puis on rend la main au même niveau de zoom.
export function chronicle(context,chapter){
 const dialog=$('chronicle'),page=$('chapterPaper'),copy=$('chapterText')
 const skip=$('leaveChapter'),advance=$('advanceChapter'),art=$('chapterArt')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let dismiss
 function show(id,point,landing){
  if(!id||!pages[id]||dialog.open)return
  const [title,...lines]=pages[id]
  const end=afterword(id,chapter.length)
  const manual=!point
  const reduced=still.matches
  const paper=$('chartPaper')
  const [x,y]=point||[innerWidth/2,innerHeight/2]
  dialog.dataset.chapter=id
  $('chapterLabel').textContent='Chapitre '+numerals[id-1]+'   ·   '+chapter[id-1].name
  $('chapterTitle').textContent=title
  const ending=manual?'Retour au journal':'Retour à la carte'
  skip.textContent='Passer ›'
  const paragraphs=lines.map(text=>{
   const p=document.createElement('p');p.textContent=text;return p
  })
  if(end?.[1]){
   const more=document.createElement('em');more.textContent=end[1];paragraphs.push(more)
  }
  copy.replaceChildren(...paragraphs)
  skip.hidden=false
  dialog.showModal()
  page.scrollTop=0
  let age=0,frame,closed=false,previous=performance.now(),lastDraw=-1,shown=0
  const artBox=art.getBoundingClientRect()
  const tx=artBox.left+artBox.width*.5,ty=artBox.top+artBox.height*.56
  const animations=[]
  if(!manual&&!reduced){
   const dx=innerWidth*.5-x,dy=innerHeight*.5-y
   const from=getComputedStyle(paper).transform
   const to='translate('+dx*.58+'px,'+dy*.58+'px) scale(1.48) '+(from==='none'?'':from)
   animations.push(paper.animate([{transform:from},{transform:to}],{duration:1870,easing:'ease-in-out',fill:'forwards'}))
   const root=$('chapterRoot')
   const a=x+(tx-x)*.42,b=y+(ty-y)*.52
   root.setAttribute('d','M'+x+' '+y+' Q'+(a-55)+' '+y+' '+a+' '+b+' T'+tx+' '+ty+
    ' M'+a+' '+b+' q28 -4 50 14 m-50 -14 q-8 22 -32 37')
   animations.push(root.animate([{strokeDashoffset:1,opacity:0},{opacity:1,offset:.24},{strokeDashoffset:0,opacity:.75,offset:.74},{strokeDashoffset:0,opacity:0}],{duration:2400,fill:'both'}))
  }
  opening.preview?.(true)
  const music=score(context,id)
  const illustration=engraving(art,id)
  illustration.draw(0)
  const starts=[2,8.25,14.9,20.8]
  function reveal(n,instant=false){
   while(shown<n){
    const line=paragraphs[shown++]
    line.classList.toggle('immediate',instant)
    line.classList.add('legible')
   }
   const done=shown===paragraphs.length
   advance.textContent=done?ending+'  ›':'Tout lire'
   skip.hidden=done&&!reduced
  }
  function leaf(){
   if(!landing||manual||reduced)return
   const sprig=document.createElement('div')
   sprig.className='pageLeaf'
   sprig.innerHTML='<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true"><path d="M7 35 Q-3 15 26 3 Q34 32 7 35" fill="#d29830" stroke="#8f5720"/><path d="M4 41 Q12 24 24 8 M10 30 L9 23 M16 20 L24 16 M12 26 L21 23" stroke="#ffed92" fill="none"/></svg>'
   const box=art.getBoundingClientRect()
   const x=box.left+box.width*.52,y=box.top+box.height*.38
   const [u,v]=landing()
   $('chart').append(sprig)
   const pos=(x,y,a,k)=>'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+k+')'
   const flight=sprig.animate([
    {transform:pos(x,y,48,.66),opacity:0},
    {transform:pos(x-34,y-12,9,1),opacity:1,offset:.21},
    {transform:pos((x+u)*.5+27,(y+v)*.5,-42,.86),offset:.47},
    {transform:pos(u,v,35,.49),opacity:.95,offset:.78},
    {transform:pos(u,v,37,.42),opacity:0}
   ],{duration:2080,easing:'ease-in-out'})
   flight.oncancel=flight.onfinish=()=>sprig.remove()
  }
  function finish(now=false){
   if(closed)return
   closed=true
   document.removeEventListener('visibilitychange',visibility)
   cancelAnimationFrame(frame)
   music?.close();illustration.dispose()
   for(const a of animations)a.cancel()
   if(!now&&shown===paragraphs.length)leaf()
   function close(){
    dismiss=null
    dialog.oncancel=skip.onclick=advance.onclick=page.onclick=null
    dialog.close()
    opening.preview?.(false)
   }
   if(reduced||now)close()
   else dialog.animate([{opacity:1},{opacity:0}],{duration:430,easing:'ease-out'}).finished.then(close,close)
  }
  function readAll(){
   if(closed)return
   if(shown===paragraphs.length){finish();return}
   reveal(paragraphs.length,true)
   for(const el of [page,page.querySelector('.chapterHead'),...paragraphs]){
    for(const animation of el.getAnimations())animation.finish()
   }
  }
  function visibility(){
   if(reduced)age=Math.min(26,age+(performance.now()-previous)/1000*(document.hidden?1:0))
   previous=performance.now()
   music?.sync(age)
   if(!document.hidden&&age<26&&!reduced)frame=requestAnimationFrame(tick)
   else cancelAnimationFrame(frame)
  }
  function tick(now){
   if(closed||document.hidden)return
   age+=Math.max(0,(now-previous)/1000);previous=now
   if(age-lastDraw>=1/25){
    illustration.draw(Math.max(0,age-.75))
    lastDraw=age
   }
   while(shown<paragraphs.length&&age>=starts[shown])reveal(shown+1)
   if(age<26)frame=requestAnimationFrame(tick)
   else music?.sync(26)
  }
  dismiss=()=>finish(true)
  dialog.oncancel=e=>{e.preventDefault();finish()}
  skip.onclick=()=>finish()
  advance.onclick=readAll
  page.onclick=()=>{if(shown<paragraphs.length)readAll()}
  reveal(reduced?paragraphs.length:0,true)
  if(reduced)illustration.draw(22)
  else frame=requestAnimationFrame(tick)
  document.addEventListener('visibilitychange',visibility)
 }
 return {show,close(){dismiss?.()}}
}
