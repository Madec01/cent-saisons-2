import {floatingVillage} from './floating-village.js'
import {distant,strike,impact} from './breakwater.js'
import {duration,ease} from './remembrance.js'

const $=id=>document.getElementById(id)
const starts=[38,38.82,39.81,40.62,41.62,42.49,43.32,44.48,45.45,46.27]
const words=[
 [1.5,7.23,'Chez nous, les enfants','apprennent à marcher en mer.'],
 [7.45,12.58,'Les anciens disent qu’ici,','des îles flottaient autrefois.'],
 [12.8,17.58,'Un souvenir suffisait','à les garder à flot.'],
 [17.75,21.64,'De leurs forêts, il nous reste','un arbre. Un seul.'],
 [21.85,23.98,'La foudre a frappé le mât.'],
 [24.19,27.46,'En tombant, il a brisé','le ponton de notre arbre.'],
 [27.6,32.25,'Sous les débris, une racine','brillait dans l’eau noire.'],
 [32.42,37.66,'Entre deux racines,','j’ai trouvé une carte.'],
 [51.4,55.6,'Le monde englouti','respirait encore.'],
 [55.78,59.42,'Alors, j’ai pris la mer.']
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
  ['studio/maree.mp3',+$('music').value/100,0,[[0,1],[17.7,1],[21.5,.67],[strike-.12,.1],[impact+.92,.086],[27.64,.33],[31.9,1]]],
  ['studio/greement.mp3',+$('ambience').value/100,0,[[0,1],[17,1],[22,1.34],[24.4,1.21],[26.8,.57],[29,.74],[32.5,1]]],
  ['audio/storm/far1.ogg',thunder*.51,distant+1.47],
  ['audio/storm/near1.ogg',thunder*.93,strike+.09],
  ['audio/storm/wood.ogg',effects*1.14,impact-.15]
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
 let current=null,village
 const music=soundtrack(context())
 function render(t,force=false){
  const e=(a,b)=>ease(t,a,b)
  const entry=e(0,1.35),paper=e(58.1,62.6)
  const cabin=e(35.95,38.05)*(1-e(50.93,52.7))
  const line=words.find(([a,b])=>t>=a&&t<b)
  if(line!==current){
   current=line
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
  if(!force&&t-last<(reduced?.25:.016))return
  last=t
  village??=floatingVillage(renderer,ship)
  if(t<38.05)village.draw(t,reduced,$('softFlashes')?.checked)
  // Préparer le voilier sous la table opaque, hors du raccord avec la mer.
  else if(!primed||force||t>=50.85&&paper<1){
   primed=true
   village.draw(reduced?55.7:Math.max(51,t),reduced)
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
 music.prepared.then(()=>{if(!ended){loaded=true;sync()}})
 return {resize(){if(ready&&!ended)render(music.position(),true)}}
}
