import {duration,ease} from './remembrance.js'

const $=id=>document.getElementById(id)
const starts=[38,38.82,39.81,40.62,41.62,42.49,43.32,44.48,45.45,46.27]
const words=[
 [1.5,7.44,'Chez nous, les anciens disent','que des îles flottaient ici.'],
 [7.54,11.02,'Des villages à même la terre.'],
 [11.12,14.18,'Des arbres par milliers.'],
 [14.28,18.05,'À l’automne, les forêts','prenaient feu sans brûler.'],
 [18.15,21.94,'Et la neige tenait','sur les branches.'],
 [22.04,25.99,'De tout cela, il nous reste','un arbre sur une barque.'],
 [26.09,29.8,'On a oublié qui l’a planté.'],
 [29.9,32.85,'Hier, l’orage a fendu le pont.'],
 [32.95,37.75,'Sous les racines,','j’ai trouvé une carte.'],
 [54.1,58.4,'Alors, j’ai pris la mer.']
]

// Les deux pistes restent indépendantes des listes de lecture. En l’absence
// d’audio le texte et les plans continuent sur l’horloge du navigateur.
function soundtrack(ctx){
 const abort=new AbortController(),tracks=[]
 let running=false,closed=false,offset=0,start=0
 const position=()=>offset+(running?performance.now()/1000-start:0)
 function play(track,at){
  if(closed||!running||at>=track.buffer.duration)return
  const node=ctx.createBufferSource(),gain=ctx.createGain()
  node.buffer=track.buffer;node.connect(gain);gain.connect(ctx.destination)
  gain.gain.value=0;gain.gain.setTargetAtTime(track.level,ctx.currentTime,.04)
  node.onended=()=>{node.disconnect();gain.disconnect()}
  node.start(0,at)
  track.node=node;track.gain=gain
 }
 const levels={maree:+$('music').value/100,greement:+$('ambience').value/100}
 // Le délai ne concerne que le réseau. Laisser le décodeur terminer
 // avant de lancer les deux pistes au même instant, même sur mobile.
 const timeout=setTimeout(()=>abort.abort(),8000)
 const pending=[]
 if(ctx)for(const [id,level] of Object.entries(levels)){
  if(!level)continue
  pending.push(fetch('./assets/studio/'+id+'.mp3',{signal:abort.signal,priority:'high'})
   .then(r=>r.arrayBuffer()).then(raw=>closed?null:ctx.decodeAudioData(raw)).then(buffer=>{
    if(closed)return
    tracks.push({buffer,level})
   }).catch(()=>{})) // Une piste manquante ne doit pas retenir le joueur.
 }
 function set(active){
  if(active===running||closed)return
  offset=position();start=performance.now()/1000;running=active
  if(active)tracks.forEach(track=>play(track,offset))
  else for(const track of tracks)if(track.node){
   track.gain.gain.setTargetAtTime(0,ctx.currentTime,.03)
   track.node.stop(ctx.currentTime+.17);track.node=null
  }
 }
 const prepared=Promise.all(pending).finally(()=>clearTimeout(timeout))
 return {position,set,prepared,close(){set(false);closed=true;abort.abort();tracks.length=0}}
}

export function firstFilm({context,drawIsland,drawSea,chart,finish}){
 const film=$('memoryFilm'),hold=$('holdFilm'),skip=$('skipFilm')
 const find=key=>film.querySelector('.'+key)
 const letter=find('cabin'),desk=find('desk'),sub=find('journalLine'),title=find('chapterZero')
 const veil=find('tideVeil'),shade=find('vignetteFilm'),lines=[...desk.querySelectorAll('span')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let stopped=false,ended=false,primed=false,opened=false,frame=0,last=-1,ready=false,loaded=false
 let current=null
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
  veil.style.opacity=(.28*(1-e(4,8))+.44*e(29,35)*(1-cabin)+.23*e(51,53))*(1-paper)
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
  if(t<38.05)drawIsland(t)
  // Préparer le voilier sous la table opaque, hors du raccord avec la mer.
  else if(!primed||force||t>=50.85&&paper<1){
   primed=true
   drawSea(reduced?4.7:Math.max(0,t-51))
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
