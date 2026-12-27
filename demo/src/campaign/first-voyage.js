import {distant,strike} from './breakwater.js'
import {duration,ease} from './remembrance.js'

const $=id=>document.getElementById(id)
const starts=[37.42,38.64,39.61,40.55,41.56,42.57,43.56,44.54,45.46,46.62]
const words=[
 [1.32,6.53,'Chez nous, les Sylvènes,','les villages naviguent.'],
 [6.68,11.91,'Nous avions pris la mer','pour retrouver le Grand Arbre.'],
 [12.08,17.33,'Dix ans à chercher son île.','Dix ans sans voir la terre.'],
 [17.51,22.72,'Puis la brume s’est ouverte.'],
 [23.06,27.67,'Il ne restait qu’un rocher…','et le Grand Arbre.'],
 [27.85,31.72,'Sous ma main, le bois battait.','Deux coups brefs. Un long.'],
 [31.9,36.69,'« Je t’ai entendu venir','de très loin. »'],
 [51.43,55.55,'Dans le creux de ma paume,','une prairie sentait déjà la pluie.'],
 [55.74,59.68,'Au nord, un chêne attendait.','Cap sur Brindelune.']
]

// Les pistes restent indépendantes des listes de lecture. En l’absence
// d’audio le texte et les plans continuent sur l’horloge du navigateur.
function soundtrack(ctx){
 const abort=new AbortController(),tracks=[]
 let running=false,closed=false,offset=0,start=0
 const position=()=>offset+(running?performance.now()/1000-start:0)
 function play(track,at){
  const from=Math.max(0,at-track.when)
  if(closed||!running||from>=track.buffer.duration)return
  const node=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime
  node.buffer=track.buffer;node.connect(gain);gain.connect(ctx.destination)
  const bus=gain.gain
  bus.value=0
  const line=track.envelope
  // Reprendre à la valeur de l’enveloppe correspondant au plan à l’écran.
  let volume=1
  for(let i=1;i<line.length;i++){
   const [start,a]=line[i-1],[end,b]=line[i]
   if(at>=end){volume=b;continue}
   volume=a+(b-a)*(at-start)/(end-start)
   break
  }
  bus.setValueAtTime(0,now)
  bus.linearRampToValueAtTime(track.level*volume,now+.035)
  for(const [t,value] of line)if(t>at+.035)bus.linearRampToValueAtTime(track.level*value,now+t-at)
  node.onended=()=>{node.disconnect();gain.disconnect()}
  node.start(now+Math.max(0,track.when-at),from)
  track.node=node;track.gain=gain
 }
 const effects=$('sound').checked?+$('effectsVolume').value/100:0
 const thunder=+($('thunderVolume')?.value??30)/100
 const cues=[
  ['studio/maree.mp3',+$('music').value/100,0,[[0,1],[17.7,1],[21.5,.67],[strike-.12,.35],[strike+1.5,.4],[27.64,.33],[31.9,1]]],
  ['studio/greement.mp3',+$('ambience').value/100,0,[[0,1],[17,1],[22,1.34],[24.4,1.21],[26.8,.57],[29,.74],[32.5,1]]],
  ['audio/storm/far1.ogg',thunder*.51,distant+1.47],
  ['audio/storm/near1.ogg',thunder*.93,strike+.09],
  ['audio/sfx/brinde_seed.mp3',effects*.45,32.15]
 ]
 const timeout=setTimeout(()=>abort.abort(),8000)
 const pending=[]
 if(ctx)for(const [file,level,when,envelope=[]] of cues){
  if(!level)continue
  pending.push(fetch('./assets/'+file,{signal:abort.signal,priority:'high'})
   .then(r=>r.ok?r.arrayBuffer():null).then(raw=>closed||!raw?null:ctx.decodeAudioData(raw)).then(buffer=>{
    if(closed||!buffer)return
    tracks.push({buffer,level,when,envelope})
   }).catch(()=>{})) // Une piste manquante ne doit pas retenir le joueur.
 }
 function set(active){
  if(active===running||closed)return
  offset=position();start=performance.now()/1000;running=active
  if(active)tracks.forEach(track=>play(track,offset))
  else for(const track of tracks)if(track.node){
   track.gain.gain.cancelScheduledValues(ctx.currentTime)
   track.gain.gain.setTargetAtTime(0,ctx.currentTime,.03)
   track.node.stop(ctx.currentTime+.17);track.node=null
  }
 }
 const prepared=Promise.all(pending).finally(()=>clearTimeout(timeout))
 return {position,set,prepared,close(){set(false);closed=true;abort.abort();tracks.length=0}}
}

export function firstFilm({context,renderer,ship,chart,finish}){
 const film=$('memoryFilm'),hold=$('holdFilm'),skip=$('skipFilm')
 const find=key=>film.querySelector('.'+key)
 const letter=find('cabin'),desk=find('desk'),sub=find('journalLine'),title=find('chapterZero')
 const veil=find('tideVeil'),shade=find('vignetteFilm'),lines=[...desk.querySelectorAll('span')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let stopped=false,ended=false,primed=false,opened=false,frame=0,last=-1,ready=false,loaded=false
 let current=null,village,floatingVillage
 const music=soundtrack(context())
 // L’arbre reste disponible hors ligne. Décoder sa géométrie seulement pour
 // le prologue, en parallèle de la préparation des pistes.
 const sceneReady=import('./floating-village.js').then(module=>{
  floatingVillage=module.floatingVillage
 })
 function render(t,force=false){
  const e=(a,b)=>ease(t,a,b)
  const entry=e(0,1.35),paper=e(58.1,62.6)
  const cabin=e(36.28,37.4)*(1-e(50.68,51.58))
  const line=words.find(([a,b])=>t>=a&&t<b)
  if(line!==current){
   current=line
   sub.classList.toggle('treeWords',!!line?.[2].startsWith('«'))
   sub.replaceChildren(...(line?.slice(2)||[]).map(text=>{
    const row=document.createElement('span')
    row.textContent=text+' '
    return row
   }))
  }
  if(line){
   const [start,end]=line
   sub.style.opacity=e(start,start+.26)*(1-e(end-.36,end))
   if(!reduced)for(let i=0;i<sub.children.length;i++){
    const at=start+i*.53
    sub.children[i].style.setProperty('--ink',(-20+120*e(at,at+.82))+'%')
   }
  }else sub.style.opacity=0
  title.style.opacity=1-e(4.44,6.6)
  film.style.backgroundColor='rgba(6,23,34,'+(1-entry)+')'
  shade.style.opacity=(1-paper)*(1-.66*cabin*e(42,44))
  veil.style.opacity=(.035*(1-e(4,8))+.11*e(29,35)*(1-cabin)+.23*e(51,53))*(1-paper)
  letter.style.opacity=cabin
  if(cabin>0){
   const zoom=reduced?1:1.04-.092*e(34,40)+.115*e(40,50.75)
   desk.style.transform='translateY(-3%) scale('+zoom+') rotate('+(reduced?0:1.1*Math.sin(t*.75)-2*e(34,49))+'deg)'
   desk.style.setProperty('--lamp',reduced?.14:.143+.023*Math.sin(5.3*t)+.014*Math.cos(t*9.44))
   lines.forEach((s,i)=>{
    const amount=e(starts[i],starts[i]+(i===9?1.31:.87))
    s.style.clipPath='inset(-50% '+(100-amount*107)+'% -50% -10%)'
   })
  }
  if(t>57.8){
   if(!opened){opened=true;chart.prepare()}
   chart.blend(paper,reduced)
  }
  if(t>=duration){end();return}
  if(!floatingVillage)return
  if(!force&&t-last<(reduced?.25:.016))return
  last=t
  village??=floatingVillage(renderer,ship)
  if(t<37.4)village.draw(t,reduced,$('softFlashes')?.checked)
  // Préparer le voilier sous la table opaque, hors du raccord avec la mer.
  else if(!primed||force||t>=50.65&&paper<1){
   primed=true
   village.draw(Math.max(50.65,t),reduced)
  }
 }
 function update(){
  if(ended||stopped||document.hidden)return
  try{
   render(music.position())
   if(!loaded)return
   if(!ready){ready=true;music.set(true)}
   if(!ended)frame=requestAnimationFrame(update)
  }catch(error){console.error(error);end()}
 }
 function sync(){
  cancelAnimationFrame(frame)
  music.set(ready&&!stopped&&!document.hidden)
  if(!stopped&&!document.hidden)frame=requestAnimationFrame(update)
 }
 function end(){
  if(ended)return
  ended=true;cancelAnimationFrame(frame);music.close()
  document.removeEventListener('visibilitychange',sync)
  skip.onclick=hold.onclick=film.oncancel=film.onkeydown=null
  village?.dispose()
  film.close()
  finish(opened)
 }
 function toggle(){
  stopped=!stopped
  film.classList.toggle('paused',stopped)
  hold.setAttribute('aria-label',stopped?'Reprendre':'Pause')
  hold.querySelector('path').setAttribute('d',stopped?'M5 2L18 10 5 18Z':'M5 3h3v14H5zM12 3h3v14h-3z')
  sync()
 }
 document.addEventListener('visibilitychange',sync)
 skip.onclick=end;hold.onclick=toggle
 film.oncancel=ev=>{ev.preventDefault();end()}
 film.onkeydown=ev=>{
  if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();end()}
 }
 film.classList.remove('paused')
 hold.setAttribute('aria-label','Pause')
 hold.querySelector('path').setAttribute('d','M5 3h3v14H5zM12 3h3v14h-3z')
 title.style.opacity=1
 for(const layer of [sub,letter,veil])layer.style.opacity=0
 film.style.backgroundColor='#061722'
 film.showModal();hold.focus({preventScroll:true})
 sync()
 Promise.all([music.prepared,sceneReady]).then(()=>{
  if(!ended){loaded=true;sync()}
 },()=>{if(!ended)end()})
 return {resize(){if(ready&&!ended)render(music.position(),true)}}
}
