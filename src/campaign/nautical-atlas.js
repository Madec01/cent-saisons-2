import {cartographer} from './chart.js'
import {seaView,layout} from './atlas-sea.js'

const $=id=>document.getElementById(id)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const duration=12000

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
  if(world)paper.reveal(false,reduce.matches?0:900)
  else{paper.close();resize()}
  const finish=()=>{chart.hidden=!world;zoom=null}
  if(reduce.matches){finish();return}
  if(fromTitle){
   zoom=chart.animate([{opacity:0},{opacity:1}],{duration:790,easing:'ease-out'})
   zoom.onfinish=finish
   return
  }
  // Le premier mouvement part du doigt. Les relevés suivent d’abord le
  // papier, puis chacun rejoint sa position dans la perspective marine.
  const length=world?890:1280
  const options={duration:length,direction:world?'reverse':'normal',easing:'cubic-bezier(.36,0,.28,1)',fill:'both'}
  const drawings=paper.lift()
  const animations=[]
  const origin=world?'50% 30%':x+'px '+y+'px'
  const layer=chart.animate([
   {transform:'scale(1)',opacity:1,transformOrigin:origin},
   {transform:'scale(1.21)',opacity:1,transformOrigin:origin,offset:.2},
   {transform:'scale(1.58)',opacity:.99,transformOrigin:origin,offset:.5},
   {transform:'scale(1.93)',opacity:0,transformOrigin:origin,offset:.9},
   {transform:'scale(2)',opacity:0,transformOrigin:origin}
  ],options)
  animations.push(layer,hud.animate([{opacity:0},{opacity:0,offset:.86},{opacity:1}],options))
  for(const node of [$('north'),$('paperTools')]){
   animations.push(node.animate([{opacity:1},{opacity:0,offset:.39},{opacity:0}],options))
  }
  for(const {sheet,id,x:a,y:b,diameter} of drawings){
   const dest=region.points[id-1],px=world?root.clientWidth*.5:x,py=world?root.clientHeight*.3:y
   const d=diameter*1.36
   sheet.style.width=sheet.style.height=d+'px'
   root.append(sheet)
   const start='translate('+(a-d/2)+'px,'+(b-d/2)+'px) scale(1)'
   const target='translate('+(dest.left-d/2)+'px,'+(dest.top-d/2)+'px) scale('+
    dest.size/diameter+','+dest.size*dest.foreshortening/diameter+')'
   animations.push(sheet.animate([
    {transform:start,opacity:1},
    {transform:'translate('+(a-d/2+(a-px)*.21)+'px,'+(b-d/2+(b-py)*.21)+'px) scale(1.21)',opacity:1,offset:.2},
    {transform:target,opacity:1,offset:.56},
    {transform:target,opacity:.83,offset:.67},
    {transform:target,opacity:0,offset:.96},
    {transform:target,opacity:0}
   ],options))
  }
  function clean(){
   layer.onfinish=null
   for(const a of animations)a.cancel()
   for(const {sheet} of drawings)sheet.remove()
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
  const first=!c.data.runs[id]&&!c.data.memories[id]
  trip={id,options,elapsed:0,cue:{elapsed:0},first}
  $('courseLabel').textContent=first?'Vers le large':'Cap sur'
  $('courseName').textContent=first?'':chapter[id-1].name
  view('sailing')
  $('skipPassage').focus({preventScroll:true})
  last=performance.now()
  sound()
 }
 function finish(){
  if(!trip||trip.arriving)return
  trip.arriving=true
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
  paper.close();zoom?.cancel();zoom=null;chart.hidden=true;trip=null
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
