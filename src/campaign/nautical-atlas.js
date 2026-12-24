import {cartographer} from './chart.js'
import {seaView,layout} from './atlas-sea.js'

const $=id=>document.getElementById(id)
const lock='<svg width="13" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const duration=6850

export function nauticalAtlas(renderer,c,chapter,present,open,sound,kit){
 const root=$('voyage'),chart=$('chart'),hud=$('mapHud'),mist=$('seaMist'),menu=$('atlasMenu')
 let trip=null,region,last=0,clock=0,zoom=null
 const sea=seaView(renderer,kit,c),paper=cartographer(c,chapter,kit.ink)
 let lastPlays={},pendingInk=0,nextIsland=0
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
  if(!w||!h)return
  region=layout(w,h)
  if(root.dataset.view==='world'&&!zoom)paper.redraw()
  for(const [i,row] of [...$('archipelago').children].entries()){
   const p=region.points[i]
   row.style.left=p.left+'px'
   row.style.setProperty('--shift',Math.max(85-p.left,Math.min(w-p.left-85,0))+'px')
   row.style.top=p.top+'px'
   row.style.setProperty('--diameter',p.size+'px')
  }
  draw()
 }
 function draw(){
  if(!region||root.hidden)return
  sea.draw(region,clock,trip?.id,(trip?.elapsed??0)/duration)
 }
 function view(name){
  const world=name==='world',sailing=name==='sailing'
  root.dataset.view=name
  hud.inert=sailing
  $('north').setAttribute('aria-label','Explorer l’Archipel du Nord')
  $('sailing').hidden=!sailing
  $('archipelago').inert=world
  $('mapHeading').textContent=world?'Carte retrouvée':'Archipel du Nord'
  $('mapScale').querySelector('span').textContent=world?'Région':'Monde'
  $('mapScale').setAttribute('aria-label',world?'Revenir à la région':'Carte du monde')
  $('mapHint').textContent=world?'Touche l’archipel':'Choisis une île'
 }
 function change(world){
  if(trip||root.hidden||world===(root.dataset.view==='world'))return
  zoom?.cancel()
  view(world?'world':'region')
  chart.hidden=false
  chart.inert=!world
  if(world){
   paper.reveal(reduce.matches?0:pendingInk,reduce.matches?0:800)
   pendingInk=0
  }else{paper.close();draw()}
  const finish=()=>{
   chart.hidden=!world;zoom=null
   if(!world&&nextIsland){
    const id=nextIsland;nextIsland=0
    present(id)
   }
  }
  if(reduce.matches){finish();return}
  zoom=chart.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.6)',opacity:.95,offset:.46},{transform:'scale(3.2)',opacity:0}],
   {duration:890,direction:world?'reverse':'normal',easing:'cubic-bezier(.39,0,.2,1)'})
  zoom.onfinish=finish
 }
 function refresh(){
  const {stars,plays,best,runs,memories}=c.data
  const finished=lastPlays.data===c.data&&c.memory&&!c.developer&&plays[c.id]>(lastPlays[c.id]||0)
  if(lastPlays.data!==c.data){pendingInk=0;nextIsland=0}
  if(finished)pendingInk=c.id
  else if(c.id&&c.data.runs[c.id]&&!lastPlays.visited?.includes(String(c.id)))pendingInk=c.id
  lastPlays={data:c.data,visited:[...Object.keys(runs),...Object.keys(memories)],...plays}
  $('total').textContent='★ '+Object.values(stars).reduce((a,b)=>a+b,0)+' / '+chapter.length*3
  const list=$('archipelago')
  list.replaceChildren()
  chapter.forEach(({def,name},k)=>{
   const id=def.id,locked=id>c.limit,hidden=id>c.limit+1
   const n=runs[id]?.moves.length||0,done=!!plays[id]
   const row=document.createElement('div'),b=document.createElement('button')
   row.className='escale '+(hidden?'unknown':locked?'locked':done?'complete':'ready')
   b.disabled=locked;b.className='island';b.dataset.island=id
   const state=hidden?'Dans la brume':locked?'Termine l’île 0'+k:n?'Reprendre · '+n+' pose'+(n>1?'s':''):done?'Rejouer · '+best[id]+' pts':'Commencer · '+c.setup(id).poses+' poses'
   const rank=done?'★'.repeat(stars[id]||0)+'☆'.repeat(3-(stars[id]||0)):''
   b.innerHTML='<span class="islandPlate"><b>'+(hidden?'Île inconnue':name)+'</b><span>'+state+'</span><i>'+(locked?lock:'›')+'</i></span>'
   if(done)b.insertAdjacentHTML('beforeend','<span class="islandStars">'+rank+'</span>')
   b.onclick=()=>present(id)
   row.append(b)
   if(memories[id]){
    const visit=document.createElement('button')
    visit.className='memory'
    visit.textContent='Revoir mon île'
    visit.setAttribute('aria-label','Revoir '+name+' · '+memories[id].score+' points')
    visit.onclick=()=>sail(id,{memory:true})
    row.append(visit)
   }
   list.append(row)
  })
  if(!root.hidden){
   if(region)resize()
   if(root.dataset.view==='world')paper.reveal(0)
   else if(finished&&!reduce.matches)change(true)
  }
 }
 function sail(id,options={}){
  if(trip||id>c.limit||root.hidden)return
  if(reduce.matches||c.developer){enter(id,options);return}
  zoom?.cancel();zoom=null;chart.hidden=true
  trip={id,options,elapsed:0}
  $('courseName').textContent=chapter[id-1].name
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
   trip.elapsed+=Math.min(dt,230)
   if(trip.elapsed>=duration){finish();return}
  }
  draw()
 }
 function hide(){
  nextIsland=0;paper.close();zoom?.cancel();zoom=null;chart.hidden=true;trip=null
  view('region')
 }
 $('mapScale').onclick=()=>change(root.dataset.view!=='world')
 $('north').onclick=()=>change(false)
 $('mapHint').onclick=()=>change(false)
 $('mapMenu').onclick=()=>menu.showModal()
 menu.addEventListener('click',e=>{
  if(e.target.closest('.mapOptions button'))menu.close()
 },true)
 $('skipPassage').onclick=finish
 document.addEventListener('keydown',e=>{
  if(root.hidden||document.querySelector('dialog[open]')||e.key!=='Escape')return
  if(trip)finish()
  else if(root.dataset.view==='world')change(false)
 })
 // Pincer à deux doigts change d’échelle. Aucun geste ne dirige le bateau.
 let start=0
 const span=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
 root.addEventListener('touchstart',e=>{start=e.touches.length===2?span(e):0},{passive:true})
 root.addEventListener('touchmove',e=>{
  if(!start||e.touches.length!==2)return
  const diff=span(e)-start
  if(Math.abs(diff)>36){start=0;change(diff<0)}
 },{passive:true})
 root.addEventListener('wheel',e=>{
  if(!zoom&&Math.abs(e.deltaY)>8)change(e.deltaY>0)
 },{passive:true})
 function onward(id){
  if(root.dataset.view==='world'){
   nextIsland=id
   $('mapHint').textContent='Continuer vers '+chapter[id-1].name+' ›'
   $('north').setAttribute('aria-label',$('mapHint').textContent)
  }else present(id)
 }
 return {resize,refresh,tick,hide,sail,onward,get travelling(){return !!trip}}
}
