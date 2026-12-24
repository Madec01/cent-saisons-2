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
 const root=$('voyage'),chart=$('chart'),hud=$('mapHud'),mist=$('seaMist'),menu=$('atlasMenu')
 let trip=null,region,last=0,clock=0,zoom=null
 const sea=seaView(renderer,kit,c),paper=cartographer(c,chapter,kit.ink)

 function enter(id,options){
  open(id,options)
  if(root.hidden&&!c.developer&&c.id===id&&c.data.port!==id){
   c.data.port=id
   c.save()
  }
 }
 function resize(){
  if(root.hidden)return
  const w=root.clientWidth,h=root.clientHeight
  if(zoom&&region&&region.aspect!==w/h){
   zoom.cancel();zoom=null;chart.hidden=root.dataset.view!=='world'
  }
  if(!w||!h)return
  region=layout(w,h)
  if(root.dataset.view==='world'&&!zoom){paper.redraw();return}
  for(const [i,row] of [...$('archipelago').children].entries()){
   const p=region.points[i]
   row.style.left=p.left+'px'
   row.style.setProperty('--shift',Math.max(100-p.left,Math.min(w-p.left-100,0))+'px')
   row.style.top=p.top+'px'
   row.style.setProperty('--diameter',Math.max(46,p.size)+'px')
  }
  draw()
 }
 function draw(){
  if(!region||root.hidden||root.dataset.view==='world')return
  sea.draw(region,clock,trip?.id,(trip?.elapsed??0)/duration,root.dataset.view==='title')
 }
 function view(name){
  const world=name==='world',sailing=name==='sailing'
  $('chartPaper').classList.toggle('unfold',world&&root.dataset.view!=='region')
  root.dataset.view=name
  const title=name==='title'
  $('titleScreen').hidden=!title
  hud.inert=sailing||title
  hud.hidden=title
  $('sailing').hidden=!sailing
  $('archipelago').inert=world
  $('mapHeading').textContent=world?'Carte retrouvée':'Archipel du Nord'
  $('mapScale').querySelector('span').textContent=world?'Accueil':'Monde'
  $('mapScale').setAttribute('aria-label',world?'Menu principal':'Carte du monde')
  $('mapHint').textContent=world?'Pince pour zoomer · Touche le nom entouré':'Choisis ton escale'
 }
 function home(title){
  zoom?.cancel();zoom=null;paper.close()
  view(title?'title':'world')
  chart.hidden=chart.inert=title
 }
 function change(world,event){
  if(trip||root.hidden||world===(root.dataset.view==='world'))return
  zoom?.cancel();zoom=null
  const fromTitle=root.dataset.view==='title'
  const box=$('north').getBoundingClientRect()
  const x=event?.detail?event.clientX:box.left+box.width*.5
  const y=event?.detail?event.clientY:box.top+box.height*.22
  view(world?'world':'region')
  chart.hidden=false
  chart.inert=!world
  const length=world?1200:1800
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
  const drawings=paper.lift(),overlays=[]
  const magnify=t=>1+ease(t,0,.95)
  // Les côtes se calent sur le relief avant que le papier devienne translucide.
  const layer=chart.animate(frames(t=>({
   transform:'scale('+magnify(t)+')',transformOrigin:origin,opacity:1-ease(t,.55,.95)
  })),options)
  const animations=[layer,hud.animate(frames(t=>({opacity:ease(t,.78,1)})),options)]
  for(const node of [$('north'),$('paperTools')]){
   animations.push(node.animate(frames(t=>({opacity:1-ease(t,0,.32)})),options))
  }
  for(const {sheet,id,x:a,y:b,diameter} of drawings){
   const dest=region.points[id-1],d=diameter*1.36
   const target=dest.size/diameter,ratio=dest.foreshortening
   // Calque de la côte réelle, exprimé dans le repère du dessin détaché.
   const coast=sheet.cloneNode(),g=coast.getContext('2d')
   const scale=coast.width/(d*target)
   g.translate(coast.width/2,coast.height/2)
   g.scale(scale,scale/ratio);g.translate(-dest.left,-dest.top)
   g.strokeStyle='#473529';g.lineCap='round';g.lineWidth=1.15
   g.stroke(sea.waterline(id))
   for(const node of [sheet,coast]){
    node.style.width=node.style.height=d+'px'
    overlays.push(node);root.append(node)
    animations.push(node.animate(frames(t=>{
     const z=magnify(t),move=ease(t,.04,.57)
     const left=mix(px+(a-px)*z,dest.left,move)-d/2
     const top=mix(py+(b-py)*z,dest.top,move)-d/2
     const sx=mix(z,target,move),sy=mix(z,target*ratio,move)
     const ink=ease(t,.36,.63)
     return {transform:'translate('+left+'px,'+top+'px) scale('+sx+','+sy+')',
      opacity:node===sheet?1-ink:ink*(1-ease(t,.68,.95))}
    }),options))
   }
  }
  function clean(){
   layer.onfinish=null
   for(const a of animations)a.cancel()
   for(const node of overlays)node.remove()
   if(world)paper.redraw()
  }
  zoom={cancel:clean}
  layer.onfinish=()=>{clean();finish()}
 }
 function refresh(){
  const {stars,plays,best,runs,memories}=c.data
  $('total').textContent='★ '+Object.values(stars).reduce((a,b)=>a+b,0)+' / '+chapter.length*3
  const list=$('archipelago')
  // Une reprise ou un import peut remplacer le terrain à nombre de poses égal.
  sea.invalidate()
  list.replaceChildren()
  chapter.forEach(({def,name})=>{
   const id=def.id,locked=id>c.limit
   const n=runs[id]?.moves.length||0,done=!!plays[id]
   const row=document.createElement('div'),b=document.createElement('button')
   row.className='escale'
   b.disabled=locked;b.className='island';b.dataset.island=id
   row.append(b);list.append(row)
   // Garder les indices de placement stables sans laisser de cible ni de
   // nom accessible pour les escales qui ne sont pas encore ouvertes.
   if(locked){row.hidden=true;return}
   const known=done||!!runs[id]
   row.classList.add(done?'complete':known?'underway':'uncharted')
   const state=n?'Reprendre · '+n+' pose'+(n>1?'s':''):done?'Rejouer · '+best[id]+' pts':'Commencer · '+c.setup(id).poses+' poses'
   const rank=done?'★'.repeat(stars[id]||0)+'☆'.repeat(3-(stars[id]||0)):''
   b.innerHTML='<span class="islandPlate"><b>'+(known?name:'Terres inconnues')+'</b><span>'+state+'</span></span>'
   b.querySelector('.islandPlate').insertAdjacentHTML('afterbegin',
    '<svg class="portRing" aria-hidden="true" viewBox="0 0 162 36" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M133 5 C92 -1 13 3 4 17 S62 38 122 31 C180 24 164 1 77 3 M8 24 Q22 34 74 34"/></svg>')
   if(done)b.insertAdjacentHTML('beforeend','<span class="islandStars">'+rank+'</span>')
   b.onclick=()=>present(id)
   if(memories[id]){
    const visit=document.createElement('button')
    visit.className='memory'
    visit.textContent='Revoir mon île'
    visit.setAttribute('aria-label','Revoir '+name+' · '+memories[id].score+' points')
    visit.onclick=()=>sail(id,{memory:true})
    row.append(visit)
   }
  })
  if(!root.hidden){
   if(region)resize()
   if(root.dataset.view==='world')paper.reveal(false,reduce.matches?0:910)
  }
 }
 function sail(id,options={}){
  if(trip||id>c.limit||root.hidden)return
  if(reduce.matches||c.developer){enter(id,options);return}
  zoom?.cancel();zoom=null;chart.hidden=true
  // Passer du mouillage à la pleine mer avec un fondu sur la région.
  const source=renderer.domElement,departure=document.createElement('canvas')
  departure.width=source.width;departure.height=source.height
  departure.getContext('2d').drawImage(source,0,0)
  departure.className='departureView';departure.setAttribute('aria-hidden','true')
  root.prepend(departure)
  const first=!c.data.runs[id]&&!c.data.memories[id]
  trip={id,options,elapsed:0,cue:{elapsed:0},first,departure}
  $('courseLabel').textContent=first?'Vers le large':'Cap sur'
  $('courseName').textContent=first?'':chapter[id-1].name
  view('sailing')
  draw()
  const fade=departure.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.1)'}],
   {duration:890,easing:'ease-in-out',fill:'both'})
  fade.onfinish=()=>departure.remove()
  $('skipPassage').focus({preventScroll:true})
  last=performance.now()
  sound()
 }
 function finish(){
  if(!trip||trip.arriving)return
  trip.arriving=true;trip.departure.remove()
  const {id,options}=trip
  // Fondu depuis la dernière image réelle de la traversée. Le moteur a
  // déjà peint la grille avant que le premier pixel de l’île apparaisse.
  const source=renderer.domElement
  mist.width=source.width;mist.height=source.height
  mist.getContext('2d').drawImage(source,0,0)
  mist.hidden=false
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   try{enter(id,options)}
   finally{
    trip=null
    if(!root.hidden)view('region')
    const fade=mist.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.13)'}],{duration:760,easing:'ease-in-out'})
    fade.onfinish=()=>{mist.hidden=true;mist.width=mist.height=1}
   }
  }))
 }
 function tick(now){
  if(root.hidden||trip?.arriving||root.dataset.view==='world'&&!zoom||reduce.matches&&!trip)return
  const dt=now-last
  if(dt<(trip?16:32))return
  if(!trip&&document.querySelector('dialog[open]'))return
  last=now;clock+=Math.min(.1,dt/1000)
  if(trip){
   trip.elapsed+=Math.min(dt,500)
   trip.cue.elapsed=trip.elapsed/1000
   if(trip.first&&trip.elapsed>=duration*.455){
    trip.first=false
    $('courseLabel').textContent='Terre en vue'
    $('courseName').textContent=chapter[trip.id-1].name
    $('courseName').parentNode.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:940,easing:'ease-out'})
   }
   if(trip.elapsed>=duration){finish();return}
  }
  draw()
 }
 function hide(){
  trip?.departure.remove();paper.close();zoom?.cancel();zoom=null;chart.hidden=true;trip=null
  view('region')
 }
 function back(){
  if(trip)finish()
  else if(root.dataset.view==='world'){home(true);resize()}
  else if(root.dataset.view==='region')change(true)
 }
 $('campaignStart').onclick=()=>change(true)
 $('titleSettings').onclick=()=>$('settings').showModal()
 $('titleOptions').onclick=()=>menu.showModal()
 $('mapScale').onclick=back
 $('north').onclick=e=>change(false,e)
 $('mapMenu').onclick=()=>menu.showModal()
 menu.addEventListener('click',e=>{
  if(e.target.closest('.mapOptions button'))menu.close()
 },true)
 $('skipPassage').onclick=finish
 document.addEventListener('keydown',e=>{
  if(root.hidden||document.querySelector('dialog[open]')||e.key!=='Escape')return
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
 return {resize,refresh,tick,hide,home,sail,get travelling(){return !!trip},get crossing(){return trip?.cue}}
}
