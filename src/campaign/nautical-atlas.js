import {islandDone} from '../data/campaign.js'
import {destination,guide,restored,routePath} from './atlas-guide.js'
import {unlockedSeeds} from './travellers.js'
import {firstFilm} from './first-voyage.js'
import {firstVoyage} from './remembrance.js'
import {opening} from './opening.js'
import {handover} from './arrival.js'
import {regions,homeSea,accessible} from './regions.js'
import {cartographer} from './chart.js'
import {seaView,layout} from './atlas-sea.js'

const $=id=>document.getElementById(id)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const duration=12000
const mix=(a,b,t)=>a+(b-a)*t
// Accélération et vitesse nulles aux raccords. Le navigateur interpole
// ces images clés sur sa propre horloge, même pendant le rendu WebGL.
function ease(t,a,b){
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*u*(10+u*(6*u-15))
}
const frames=sample=>Array.from({length:61},(_,i)=>sample(i/60))

export function nauticalAtlas(renderer,c,chapter,present,open,sound,kit){
 const root=$('voyage'),chart=$('chart'),hud=$('mapHud'),menu=$('atlasMenu')
 let selected=regions[0],film=null
 let trip=null,region,last=0,clock=0,zoom=null
 const sea=seaView(renderer,kit,c),paper=cartographer(c,chapter,kit.ink,kit.context)

 function enter(id,options){
  open(id,options)
  if(root.hidden&&(!c.developer||c.atlasTrial)&&c.id===id&&c.data.port!==id){
   c.data.port=id
   c.save()
  }
 }
 function resize(){
  if(root.hidden)return
  const w=root.clientWidth,h=root.clientHeight
  if(zoom&&region&&(region.aspect!==w/h||region.height!==h)){
   zoom.cancel();zoom=null;chart.hidden=root.dataset.view!=='world'
  }
  if(!w||!h)return
  region=layout(w,h,selected)
  region.height=h
  if(film){film.resize();return}
  if(root.dataset.view==='world'&&!zoom){paper.redraw();return}
  const path=routePath(region,w,h,c.data.port,destination(c.data,c.limit,selected))
  $('portCourse').setAttribute('d',path)
  for(const [i,row] of [...$('archipelago').children].entries()){
   const p=region.points[i]
   if(!p)continue
   row.style.left=p.left+'px'
   const margin=Math.min(w*.247,97)
   row.style.setProperty('--shift',Math.max(margin-p.left,Math.min(w-p.left-margin,0))+'px')
   row.style.top=p.top+'px'
   row.style.setProperty('--diameter',Math.max(46,p.size)+'px')
  }
  draw()
 }
 function draw(){
  if(film||!region||root.hidden||root.dataset.view==='world')return
  if(root.dataset.view==='title'){kit.title();return}
  const progress=trip?trip.elapsed/trip.duration:0
  if(trip&&progress>=handover){
   kit.approach(sea.deck,region,trip.port,trip.id,clock,progress)
   return
  }
  sea.draw(region,clock,trip?.id,progress)
 }
 function updateContinue(){
  const {port,runs}=c.data
  const id=runs[port]?port:Object.keys(runs).map(Number).filter(n=>n<=c.limit).at(-1)
  const button=$('continueGame')
  const next=chapter.find(({def})=>def.id<=c.limit&&!c.data.plays[def.id])?.def.id
  button.hidden=!id&&(!next||!Object.keys(c.data.memories).length)
  button.onclick=()=>{
   if(id){enter(id,{});return}
   // Les dessins et les feuillets en attente passent avant la prochaine escale.
   const untraced=Object.keys(c.data.memories).some(n=>(c.data.ink?.[n]??0)<c.data.plays[n])
   if(untraced){change(true);return}
   selected=homeSea(next)
   view('region');ports();resize()
   $('archipelago').querySelector('[data-island="'+next+'"]')?.focus({preventScroll:true})
  }
  try{$('collectionHint').hidden=localStorage.getItem('cent-saisons-2.lab.seenCollections')==='1'}catch{}
 }
 function view(name){
  if(name==='title')updateContinue()
  else if(root.dataset.view==='title')kit.leaveTitle()
  const world=name==='world',sailing=name==='sailing'
  $('chartPaper').classList.toggle('unfold',world&&root.dataset.view!=='region')
  root.dataset.view=name
  const title=name==='title'
  root.dataset.sea=selected.id
  $('titleScreen').hidden=!title
  hud.inert=sailing||title
  hud.hidden=title
  $('sailing').hidden=!sailing
  $('archipelago').inert=world
  $('mapHeading').textContent=world?'Carte retrouvée':selected.name
  $('mapScale').querySelector('span').textContent=world?'Accueil':'Monde'
  $('mapScale').setAttribute('aria-label',world?'Menu principal':'Carte du monde')
  if(world||name==='region')directions(world)
 }
 function home(title,trial){
  zoom?.cancel();zoom=null;paper.close()
  if(trial?.scene==='prologue'){selected=regions[0];playFilm();return}
  if(trial){
   selected=homeSea(trial.id)
   clock=({9:4,14:14,18:22,23:34})[trial.hour]??4
   last=performance.now()
   if(trial.scene!=='chart'){
    view('region')
    chart.hidden=chart.inert=true
    return
   }
  }
  if(title||!accessible(selected,c.limit))selected=regions[0]
  view(title?'title':'world')
  chart.hidden=chart.inert=title
 }
 function change(world,event,destination=selected){
  if(!world&&!accessible(destination,c.limit))return
  if(trip||root.hidden||world===(root.dataset.view==='world'))return
  zoom?.cancel();zoom=null
  const fromTitle=root.dataset.view==='title'
  if(!world){selected=destination;ports()}
  const box=$(selected.button||selected.id).getBoundingClientRect()
  const x=event?.detail?event.clientX:box.left+box.width*.5
  const y=event?.detail?event.clientY:box.top+box.height*.22
  view(world?'world':'region')
  chart.hidden=false
  chart.inert=!world
  const length=world?1560:2400
  if(world)paper.reveal(false,reduce.matches?0:fromTitle?900:length)
  else{paper.close();resize()}
  const finish=()=>{chart.hidden=!world;zoom=null}
  if(reduce.matches){finish();return}
  if(fromTitle){
   zoom=chart.animate([{opacity:0},{opacity:1}],{duration:790,easing:'ease-out'})
   zoom.onfinish=finish
   return
  }
  const options={duration:length,direction:world?'reverse':'normal',fill:'both'}
  const px=world?root.clientWidth*.5:x,py=world?root.clientHeight*.3:y
  const origin=px+'px '+py+'px'
  // Le papier entier reste sous une transformation commune. Le point
  // touché guide l’approche, puis la fenêtre nord occupe exactement l’écran.
  const frame=paper.windowOnPaper(selected),target=root.clientWidth/frame.width
  const dx=(target-1)*px-frame.x*target,dy=(target-1)*py-frame.y*target
  const layer=chart.animate(frames(t=>{
   const focus=ease(t,0,.68),pan=ease(t,.06,.68)
   return {transform:'translate('+dx*pan+'px,'+dy*pan+'px) scale('+mix(1,target,focus)+')',
    transformOrigin:origin,opacity:1-ease(t,.66,.95)}
  }),options)
  const animations=[layer,hud.animate(frames(t=>({opacity:ease(t,.84,1)})),options)]
  for(const node of [...regions.map(r=>$(r.button||r.id)),$('bottle'),$('paperTools')]){
   animations.push(node.animate(frames(t=>({opacity:1-ease(t,0,.28)})),options))
  }
  // Une seule empreinte immobile de la ligne d’eau sur le dernier cadre.
  const coast=document.createElement('canvas')
  if(frame.ids.length){
   coast.width=renderer.domElement.width;coast.height=renderer.domElement.height
   coast.className='coastTransfer';coast.setAttribute('aria-hidden','true')
   const g=coast.getContext('2d')
   g.scale(coast.width/root.clientWidth,coast.height/root.clientHeight)
   g.strokeStyle='#473529';g.lineCap='round';g.lineWidth=1.1
   for(const id of frame.ids)g.stroke(sea.waterline(id))
   root.append(coast)
   animations.push(coast.animate(frames(t=>({opacity:ease(t,.68,.81)*(1-ease(t,.81,.97))})),options))
  }
  function clean(){
   layer.onfinish=null
   for(const a of animations)a.cancel()
   coast.remove()
   if(world)paper.redraw()
  }
  zoom={cancel:clean}
  layer.onfinish=()=>{clean();finish()}
 }
 function choose(id){
  if(!c.data.memories[id]){c.data.runs[id]?sail(id):present(id);return}
  const sheet=$('visitMode'),run=c.data.runs[id]
  $('visitName').textContent=chapter[id-1].name
  $('visitOriginal').onclick=()=>{sheet.close();sail(id,{memory:true,original:true})}
  $('gardenChoice').hidden=c.blocked||!unlockedSeeds(c.data).length
  $('visitGarden').onclick=()=>{sheet.close();sail(id,{memory:true,grow:true})}
  $('visitPlay').textContent=run?'Reprendre ma partie':'Rejouer'
  $('visitPlay').onclick=()=>{sheet.close();run?sail(id):present(id)}
  sheet.showModal()
  sheet.scrollTop=0
 }
 function directions(world){
  const {area,id,action}=guide(c.data,c.limit,world?null:selected)
  const button=$('nextPort')
  const count=restored(c.data,selected)
  $('total').textContent=count+' / '+selected.islands.length+' îles restaurées'
  $('mapHint').textContent=world?'Pince pour zoomer':selected.name
  if(world){
   button.textContent=action+' ›'
   button.onclick=()=>change(false,null,area)
  }else if(id){
   button.textContent=(c.data.runs[id]?'Reprendre '+chapter[id-1].name:'Partir vers les terres inconnues')+' ›'
   button.onclick=()=>c.data.runs[id]?sail(id):present(id)
  }else{
   button.textContent=action+' ›'
   button.onclick=()=>{
    if(!area){change(true);return}
    selected=area
    view('region');ports();resize()
    if(!reduce.matches)root.animate([{opacity:.25},{opacity:1}],{duration:420,easing:'ease-out'})
   }
  }
 }
 function ports(){
  const {stars,runs,memories}=c.data
  const list=$('archipelago')
  const target=destination(c.data,c.limit,selected)
  list.replaceChildren()
  selected.islands.forEach(id=>{
   const {name}=chapter[id-1],locked=id>c.limit
   const row=document.createElement('div'),b=document.createElement('button')
   row.className=id===c.data.port?'escale docked':'escale'
   b.disabled=locked;b.className='island';b.dataset.island=id
   row.append(b);list.append(row)
   if(locked){
    b.hidden=true
    const lock=document.createElement('span')
    lock.className='mistLock'
    lock.setAttribute('role','img')
    lock.setAttribute('aria-label','Île verrouillée · Restaure les îles précédentes')
    lock.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>'
    row.append(lock)
    return
   }
   const done=islandDone(c.data,id),run=runs[id],known=done||!!run
   row.classList.add(run?'underway':done?'complete':'uncharted')
   row.classList.toggle('recommended',id===target)
   const state=run?'◐ En cours · Reprendre':done?'✓ Restaurée':'✧ Nouvelle escale'
   const rank=done?'★'.repeat(stars[id]||0)+'☆'.repeat(3-(stars[id]||0)):''
   if(memories[id]){
    b.classList.add('memory')
    b.setAttribute('aria-haspopup','dialog')
   }
   b.innerHTML='<span class="islandPlate"><b>'+(known?name:'Terres inconnues')+'</b><span>'+state+'</span></span>'
   if(id===target)b.querySelector('.islandPlate').insertAdjacentHTML('afterbegin',
    '<svg class="portRing" aria-hidden="true" viewBox="0 0 162 36" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M133 5 C92 -1 13 3 4 17 S62 38 122 31 C180 24 164 1 77 3 M8 24 Q22 34 74 34"/></svg>')
   if(done)b.insertAdjacentHTML('beforeend','<span class="islandStars">'+rank+(c.data.harmonies?.[id]?' ✿':'')+'</span>')
   b.onclick=()=>choose(id)
  })
  directions(root.dataset.view==='world')
 }
 function refresh(){
  updateContinue()
  sea.invalidate()
  if(!accessible(selected,c.limit)){
   selected=regions[0]
   if(root.dataset.view==='region')home(false)
  }
  ports()
  if(!root.hidden){
   if(region)resize()
   if(root.dataset.view==='world')paper.reveal(false,reduce.matches?0:910)
  }
 }
 function sail(id,options={}){
  if(trip||id>c.limit||root.hidden)return
  if(reduce.matches||c.developer&&!c.atlasTrial){enter(id,options);return}
  zoom?.cancel();zoom=null;chart.hidden=true
  const first=!c.data.runs[id]&&!c.data.memories[id]
  const ocean=c.data.port&&homeSea(c.data.port)!==selected
  trip={id,options,port:selected.islands.includes(c.data.port)?c.data.port:0,elapsed:0,duration:ocean?16000:duration,cue:{elapsed:0},first}
  $('courseName').parentNode.style.opacity=''
  $('courseLabel').textContent=first?({1:'Au bout de la racine',4:'Un écho sous la carte',8:'Sur la route des baleines',12:'Le vent tourne les pages',13:'Là où chante le grès',16:'Au-delà de la faille',18:'Une lueur à l’est'}[id]||'Vers le large'):'Cap sur'
  $('courseName').textContent=first?'':chapter[id-1].name
  view('sailing')
  draw()
  $('skipPassage').focus({preventScroll:true})
  last=performance.now()
  sound()
 }
 function finish(complete=false){
  if(!trip||trip.arriving)return
  trip.arriving=true
  const {id,options,prepared}=trip
  if(prepared){
   kit.release()
   sea.restore()
  }
  enter(id,{...options,prepared,arrival:complete})
 }
 function tick(now){
  if(film||root.hidden||trip?.arriving||root.dataset.view==='world'&&!zoom||reduce.matches&&!trip&&root.dataset.view!=='title')return
  const dt=now-last
  const growing=root.dataset.view==='title'&&opening.phase==='loading'
  if(dt<(trip?8:growing?15:32))return
  if(!trip&&document.querySelector('dialog[open]'))return
  last=now;clock+=Math.min(.1,dt/1000)
  if(trip){
   // Garder le bateau au mouillage pendant la construction de l'île.
   // Le premier rendu charge aussi les textures et les programmes WebGL.
   if(!trip.prepared){
    if(!kit.prepare(trip.id,trip.options)){trip=null;view('region');draw();return}
    trip.prepared=true
    try{kit.prime(sea.deck,region,trip.port,trip.id,clock)}
    finally{sea.restore()}
    draw()
    last=performance.now()
    return
   }
   trip.elapsed+=Math.min(dt,trip.elapsed<3500?80:500)
   trip.cue.elapsed=Math.max(0,trip.elapsed-(trip.duration-duration))/1000
   if(trip.first&&trip.elapsed>=trip.duration*.455){
    trip.first=false
    $('courseLabel').textContent=trip.id===1?'La terre a une odeur…':'Terre en vue'
    $('courseName').textContent=chapter[trip.id-1].name
    $('courseName').parentNode.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:940,easing:'ease-out'})
   }
   const t=trip.elapsed/trip.duration
   $('courseName').parentNode.style.opacity=String(1-ease(t,.68,.82))
   if(t>=1){finish(true);return}
  }
  draw()
 }
 function hide(){
  paper.close();zoom?.cancel();zoom=null;chart.hidden=true;trip=null
  view('region')
 }
 function back(){
  if(trip)finish()
  else if(root.dataset.view==='world'){home(true);resize()}
  else if(root.dataset.view==='region')change(true)
 }
 // Le voyage se termine sur le vrai papier manipulable. Amener la gravure
 // du voilier au centre du dernier plan avant de déplier la carte entière.
 function playFilm(){
  if(film||trip||root.hidden)return
  $('logbook').close()
  zoom?.cancel();zoom=null;paper.close()
  view('film')
  chart.hidden=chart.inert=hud.hidden=true
  region=layout(root.clientWidth,root.clientHeight,selected)
  const page=$('chartPaper')
  const chartScene={
   prepare(){
    chart.hidden=false
    chart.style.opacity='0'
    page.classList.remove('unfold')
    paper.reveal(false,4900)
   },
   blend(k,still){
    const x=chart.clientWidth*.5-page.offsetLeft-.178*page.clientWidth
    const y=chart.clientHeight*.5-page.offsetTop-.807*page.clientHeight
    const scale=still?1:1+1.6*(1-k)
    chart.style.opacity=String(Math.min(1,k*1.7))
    page.style.transformOrigin='17.8% 80.7%'
    page.style.transform='translate('+x*(still?0:1-k)+'px,'+y*(still?0:1-k)+'px) scale('+scale+')'
   }
  }
  film=firstFilm({
   context:kit.context,renderer,ship:sea.deck.boat,
   chart:chartScene,
   finish(opened){
    film=null
    kit.leaveTitle();sea.restore()
    if(firstVoyage(c.data)&&!c.developer&&!c.blocked){c.data.prologue=true;c.save()}
    view('world')
    chart.inert=chart.hidden=false
    chart.style.opacity=page.style.transform=page.style.transformOrigin=''
    if(opened)page.classList.remove('unfold')
    else paper.reveal(false,reduce.matches?0:920)
    if(!reduce.matches)for(const el of [hud,$('paperTools')])el.animate([{opacity:0},{opacity:1}],{duration:790})
    $('nextPort').focus({preventScroll:true})
   }
  })
 }
 function begin(){
  if(!c.developer&&firstVoyage(c.data)&&!reduce.matches)playFilm()
  else change(true)
 }
 $('campaignStart').onclick=begin
 $('readFilm').onclick=$('replayFilm').onclick=()=>playFilm()
 $('collections').onclick=()=>{
  $('collectionHint').hidden=true
  try{localStorage.setItem('cent-saisons-2.lab.seenCollections','1')}catch{}
  if(!$('mapBook').hidden)$('mapBook').click()
  else $('emptyCollection').showModal()
 }
 $('startCollection').onclick=()=>{$('emptyCollection').close();begin()}
 $('titleSettings').onclick=()=>$('settings').showModal()
 function openJournal(){
  $('replayStudio').hidden=root.dataset.view!=='title'
  menu.showModal()
 }
 $('titleOptions').onclick=openJournal
 $('mapScale').onclick=back
 for(const sea of regions)$(sea.button||sea.id).onclick=e=>change(false,e,sea)
 $('mapMenu').onclick=openJournal
 menu.addEventListener('click',e=>{
  if(e.target.closest('.mapOptions button'))menu.close()
 },true)
 $('skipPassage').onclick=()=>finish()
 document.addEventListener('keydown',e=>{
  if(root.hidden||root.inert||document.querySelector('dialog[open]')||e.key!=='Escape')return
  back()
 })
 // Seul le dézoom régional quitte la mer. Sur papier, le geste reste continu.
 let start=0
 const span=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
 root.addEventListener('touchstart',e=>{start=root.dataset.view==='region'&&e.touches.length===2?span(e):0},{passive:true})
 root.addEventListener('touchmove',e=>{
  if(start&&e.touches.length===2&&start-span(e)>36){start=0;change(true)}
 },{passive:true})
 root.addEventListener('wheel',e=>{
  if(!zoom&&root.dataset.view==='region'&&e.deltaY>8)change(true)
 },{passive:true})
 return {resize,refresh,tick,hide,home,sail,get travelling(){return !!trip},get crossing(){return trip?.prepared&&trip.elapsed>=trip.duration-duration?trip.cue:null},
  get region(){return root.dataset.view==='region'||trip?selected.id:null}}
}
