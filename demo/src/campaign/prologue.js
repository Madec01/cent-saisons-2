import {lastLeaf} from './last-leaf.js'
import {opening,islandSeconds,transition,titleProgress} from './opening.js'

const $=id=>document.getElementById(id)
const cover=$('prologue'),atlas=$('voyage'),main=document.querySelector('main')
const skip=$('skipLogo'),sound=$('introSound'),movie=$('dawn'),progress=$('bootBar')
const headphones=$('headphones')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let cleanLeaf,releaseMovie,animation,replaying=false
const tips=[
 'Là où la rivière rejoint la mer, une crique peut naître.',
 'À la nuit tombée, suis les lumières des maisons.',
 'Une plume colorée annonce un visiteur sur ton île.',
 'Entre deux hameaux, les premiers pas dessinent un chemin.'
]
try{
 const saves=JSON.parse(localStorage.getItem('cent-saisons-demo.campaign.v1'))
 const restored=Object.keys(saves?.memories||{}).length
 if(restored)tips.push('Le même paysage peut raconter trois fins différentes.')
 if(restored>=3)tips.push('Dans la brume, certains coffres attendent une main patiente.')
 if(saves?.plays?.[16])tips.push('Une rivière de tes premières îles pourrait cacher une gorge.')
}catch{}
const stages=['La terre émerge…','Les arbres prennent racine…','Les villages s’éveillent…','L’île reprend vie…']
const studioSeconds=9,headphoneSeconds=5
let ready=false,waiting=false,failed=false,started=false
let age=0,last=performance.now(),stage=-1,position=0,stalled=0
atlas.inert=main.inert=true
$('bootTip').textContent=tips[Math.floor(Math.random()*tips.length)]

function setting(key,fallback){
 try{return JSON.parse(localStorage.getItem('cent-saisons-demo.lab.'+key))??fallback}
 catch{return fallback}
}
// Les touches de l’ouverture déverrouillent les trois pistes sur mobile.
// Le thème garde sa position quand le menu apparaît.
const tracks=['madec','onde','matin'].map(name=>new Audio('./assets/studio/'+name+'.mp3'))
const levels=()=>[setting('vol31music',37),setting('vol33effectsVolume',27),setting('vol31music',37)]
const theme=tracks[2]
let leaving=false,preview=false,rest=false
function titleLabel(){
 if(leaving||preview||opening.phase==='studio')return
 $('trackTitle').textContent=!+$('music').value?'Musique coupée':rest?'Pause musicale':'Le premier matin'
 $('trackSeason').textContent='Menu'
 $('nextMusic').disabled=true
}
theme.onended=()=>{
 rest=true;titleLabel()
 setTimeout(()=>{
  rest=false;theme.currentTime=0
  titleLabel();play()
 },20000)
}
opening.preview=active=>{
 preview=active
 if(active)theme.pause()
 else if(!leaving){titleLabel();play()}
}
opening.titleLabel=titleLabel
function play(){
 if(leaving||preview||document.hidden)return
 const volumes=levels()
 if(!setting('audio3',true))volumes[1]=0
 tracks.forEach((track,i)=>{
  const logo=i!==2
  if(!logo&&(rest||replaying&&opening.phase==='studio'))return
  if(logo&&(opening.phase!=='studio'||(movie.src?movie.currentTime:age)>(i===0?8.2:6.5)))return
  track.volume=volumes[i]/100
  if(!volumes[i]){track.pause();return}
  if(!track.paused)return
  if(logo&&started)track.currentTime=movie.currentTime||age
  if((logo&&!started)||(!logo&&opening.phase==='studio')){
   if(navigator.userActivation?.isActive){
    track.volume=0
    track.play().then(()=>{if(started===false&&logo||!logo&&opening.phase==='studio'){track.pause();track.currentTime=0}}).catch(()=>{})
   }
   return
  }
  track.play().then(()=>{sound.hidden=true}).catch(e=>{
   if(e.name==='NotAllowedError'&&volumes[i])sound.hidden=false
  })
 })
}
const fades=new Map()
function fade(track){
 cancelAnimationFrame(fades.get(track))
 const from=track.volume,start=performance.now()
 function next(){
  const k=Math.max(0,1-(performance.now()-start)/580)
  track.volume=from*k
  if(k&&!track.paused){
   fades.set(track,requestAnimationFrame(next))
  }
  else track.pause()
 }
 next()
}
function visible(){
 last=performance.now()
 if(document.hidden){movie.pause();tracks.forEach(track=>track.pause())}
 else{
  if(opening.phase==='studio'&&movie.src&&!movie.ended)movie.play().catch(()=>{})
  play()
 }
}
for(const event of ['pointerdown','touchend','click','keydown'])document.addEventListener(event,play,true)
document.addEventListener('visibilitychange',visible)
document.addEventListener('input',e=>{
 if(e.target.id==='music'){titleLabel();play()}
})
// L’accueil peut être rouvert depuis l’atlas sans recharger le jeu.
const screenChange=new MutationObserver(()=>{
 const away=atlas.hidden||atlas.dataset.view!=='title'
 if(away===leaving)return
 leaving=away
 if(away)fade(theme)
 else{
  cancelAnimationFrame(fades.get(theme))
  titleLabel();play()
 }
})
screenChange.observe(atlas,{attributes:true,attributeFilter:['hidden','data-view']})

// Les modules et les modèles peuvent arriver pendant le film. Réserver la
// compilation WebGL et la création du monde à la fin du film ou à « Passer ».
let startEngine
opening.beforeGraphics=new Promise(resolve=>{startEngine=resolve})
function still(){
 cleanLeaf?.();cleanLeaf=null
 movie.pause();movie.removeAttribute('src');movie.poster='./assets/studio/aube.webp';movie.load()
 cover.classList.add('signed')
}
function begin(poster=false){
 if(started||opening.phase!=='studio')return
 started=true;last=performance.now();age=0
 if(poster)still()
 play()
 if(poster)startEngine()
}
function introduce(){
 headphones.style.opacity=''
 cover.classList.add('listening')
 cover.dataset.phase='studio'
 age=0;last=performance.now()
}
async function studio(){
 if(reduce)return begin(true)
 try{
  // Le film est encodé en faststart. Le cache accepte aussi les lectures partielles.
  cleanLeaf=lastLeaf(movie)
  movie.src='./assets/studio/aube.mp4'
  movie.onwaiting=()=>{
   if(opening.phase==='studio')tracks.slice(0,2).forEach(track=>track.pause())
  }
  movie.onplaying=()=>{
   if(!started)begin()
   else if(opening.phase==='studio'&&!movie.ended)play()
  }
  await movie.play()
 }catch{begin(true)}
}
function reveal(){
 cover.classList.add('ready')
 skip.textContent='Menu ›'
 progress.setAttribute('aria-label','Éveil du paysage')
 releaseMovie=setTimeout(release,1050)
}
function release(){
 clearTimeout(releaseMovie)
 cleanLeaf?.();cleanLeaf=null
 movie.onplaying=movie.onwaiting=null
 if(movie.src){movie.removeAttribute('src');movie.load()}
}
function crossing(){
 if(opening.phase!=='studio')return
 cover.classList.remove('listening')
 cover.dataset.phase='loading'
 document.dispatchEvent(new Event('studio-end'))
 startEngine()
 opening.phase='loading';age=0;last=performance.now()
 movie.pause()
 if(!movie.ended&&!ready)still()
 tracks.slice(0,2).forEach(fade)
 cover.classList.add('loading')
 titleLabel()
 if(ready)reveal()
 play()
}
function dismiss(){
 if(!cover.classList.contains('away')){
  atlas.classList.add('instantTitle')
  requestAnimationFrame(()=>requestAnimationFrame(()=>atlas.classList.remove('instantTitle')))
 }
 opening.age=islandSeconds+transition;opening.phase='menu'
 atlas.inert=main.inert=false
 cancelAnimationFrame(animation)
 release()
 cover.remove()
 if(replaying){replaying=false;$('titleOptions').focus({preventScroll:true})}
}
function tick(){
 if(failed||opening.phase==='menu')return
 // L'horodatage de la frame peut précéder la fin du premier rendu WebGL.
 const now=performance.now()
 const dt=document.hidden?0:Math.max(0,(now-last)/1000)
 last=now
 if(opening.phase==='studio'){
  age+=dt
  if(cover.classList.contains('listening')){
   if(!reduce&&age>headphoneSeconds-.45)headphones.style.opacity=Math.max(0,(headphoneSeconds-age)/.45)
   if(age>=headphoneSeconds){
    cover.classList.remove('listening')
    age=0
    studio()
   }
   return animation=requestAnimationFrame(tick)
  }
  if(!started){
   if(movie.currentTime>0)begin()
   else if(age>6)begin(true)
   return animation=requestAnimationFrame(tick)
  }
  if(movie.currentTime>=4.37&&!cover.classList.contains('signed'))cover.classList.add('signed')
  // Un décodeur en retard doit pouvoir finir le film. Ne déclencher le
  // secours que si la tête de lecture reste immobile ou signale une erreur.
  if(movie.src&&!movie.ended){
   stalled=movie.currentTime===position?stalled+dt:0
   position=movie.currentTime
   if(movie.error||stalled>=5){
    still()
    age=Math.min(age,studioSeconds-2)
   }
  }
  if(age>=studioSeconds&&(movie.ended||!movie.src))crossing()
 }else if(ready){
  // Même après un long blocage, ne jamais sauter plusieurs étapes d’un coup.
  age+=Math.min(dt,1);opening.age=Math.min(age,islandSeconds+transition)
  cover.dataset.age=String(age)
  const i=titleProgress(age).stage
  if(i!==stage){stage=i;$('bootStage').textContent=stages[i]}
  progress.value=Math.min(100,age*100/islandSeconds)
  progress.parentNode.style.setProperty('--tide',progress.value+'%')
  if(age>=islandSeconds&&!cover.classList.contains('away')){
   cover.classList.add('away')
   skip.disabled=true
  }
  if(age>=islandSeconds+transition)return dismiss()
 }
 animation=requestAnimationFrame(tick)
}
skip.onclick=()=>{
 if(failed){location.reload();return}
 if(opening.phase==='studio'){cover.dataset.age='menu';crossing()}
 if(ready)return dismiss()
 cover.dataset.age='menu'
 waiting=true;skip.disabled=true;skip.textContent='Ouverture…'
}
// Reprendre le même paysage, sans relancer le moteur ou la campagne.
$('replayStudio').onclick=()=>{
 if(!ready||opening.phase!=='menu'||leaving)return
 replaying=true
 started=waiting=false
 stage=-1
 opening.age=age=position=stalled=0
 last=performance.now()
 opening.phase='studio'
 atlas.inert=main.inert=true
 for(const track of tracks){
  cancelAnimationFrame(fades.get(track))
  track.pause()
  if(track!==theme)track.currentTime=0
 }
 movie.removeAttribute('poster')
 cover.className=''
 delete cover.dataset.age
 progress.value=0
 progress.parentNode.style.setProperty('--tide','0%')
 skip.disabled=false;skip.textContent='Passer ›'
 document.body.append(cover)
 $('bootStage').textContent=stages[0]
 introduce()
 animation=requestAnimationFrame(tick)
 skip.focus({preventScroll:true})
}
const resume=document.body.dataset.updateStep
if(resume!==undefined){
 // Une ancienne installation ne transmet que le drapeau de mise à jour.
 cover.classList.add('resuming')
 crossing()
 if(resume==='menu'){waiting=true;cover.dataset.age='menu'}
 else opening.age=age=Math.max(0,Math.min(islandSeconds,Number(resume)||0))
}else introduce()
animation=requestAnimationFrame(tick)
const milestone=e=>{$('bootStage').textContent=e.detail+'…'}
document.addEventListener('island-load',milestone)
import('../main.js').then(()=>{
 ready=true
 if(waiting)dismiss()
 else if(opening.phase==='loading'){reveal();last=performance.now()}
}).catch(error=>{
 console.error(error)
 crossing();failed=true
 cover.classList.add('failed')
 $('bootStage').textContent='Le paysage n’a pas pu être chargé.'
 $('bootTip').textContent='Vérifie ta connexion et la disponibilité de WebGL.'
 skip.disabled=false;skip.textContent='Réessayer'
}).finally(()=>document.removeEventListener('island-load',milestone))
