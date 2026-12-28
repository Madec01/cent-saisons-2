import {milestone} from './learning.js'
import {diagnostics,benchmark} from './performance.js'
import {locks} from './locks.js'
import {volumes} from './volumes.js'
import {chapter} from './chapter.js'
import {regions,homeSea} from './regions.js'
import {sandbox,prepare,atlasScenes} from './scenarios.js'

const $=id=>document.getElementById(id)
// Saison, heure et ciel fixes pour observer les rencontres sans attendre le tirage.
const observations={
 evening:['Veillée des histoires',1,22.9],
 migration:['Vol migratoire',2,14],
 rainbow:['Arc-en-ciel sur la mer',1,14],
 meteor:['Étoile filante',1,23],
 aurora:['Aurore d’hiver',3,23],
 calf:['Baleine et baleineau',1,9]
}
const scenes=[
 ['turn','Tour au choix'],['takeoff','Dernière vague · Île libre'],['final','Dernière tuile à poser'],['flight','Réveil de l’arbre et survol'],['result','Bilan de l’île'],
 ['key','Découverte de la clé'],['shutter','Découverte du volet'],['seed','Découverte de la graine'],
 ['house','Maison à poser'],['garden','Maison déjà posée'],['nightWalk','Maison vagabonde · une nuit'],
 ['free','Île libre · Terres immergées']
]

// Garder la première case à égalité, sans trier toute la côte à chaque pose.
export function nearestPlot(c){
 let cell,min=Infinity
 for(const v of c.game.board.legalCells()){
  const {q,r}=v,d=q*q+r*r+q*r
  if(d<min&&c.allowed(q,r)){min=d;cell=v}
 }
 return cell
}

export function developer(c,{launch,location,leave,measure}){
 const startMeter=measure&&diagnostics(c,measure)
 const panel=$('devPanel'),island=$('devIsland'),scene=$('devScene'),turn=$('devTurn')
 const region=$('devRegion')
 let mark,original
 for(const sea of regions)region.add(new Option(sea.name,sea.id))
 function chooseRegion(sea,id){
  region.value=sea.id
  island.replaceChildren(...sea.islands.map(n=>new Option(chapter[n-1].name,n)))
  island.value=sea.islands.includes(id)?id:sea.islands[0]
  refresh()
 }
 region.onchange=()=>chooseRegion(regions.find(sea=>sea.id===region.value))
 for(const opt of $('weather').options)$('devWeather').add(opt.cloneNode(true))
 function options(){
  const entry=atlasScenes[scene.value]
  $('devSeaNote').hidden=!entry
  $('devSeaNote').textContent=entry?.[1]||''
  $('devLight').hidden=!!observations[scene.value]||scene.value==='chart'||scene.value==='prologue'
  $('devWeatherRow').hidden=!!entry||['tide','storm'].includes(scene.value)
  $('devRun').textContent=({prologue:'Voir le prologue',chart:'Voir le tracé',region:'Ouvrir la région',ports:'Voir les ports',crossing:'Lever l’ancre'})[scene.value]||'Lancer l’essai'
  $('devFreeNote').hidden=scene.value!=='free'
  $('devTurnRow').hidden=!['turn','tree','cycle','tutorial'].includes(scene.value)
  const garden=scene.value==='garden'
  $('devGardenRow').hidden=!garden
  $('devHour').disabled=scene.value==='nightWalk'||scene.value==='tide'
  if(scene.value==='tide')$('devHour').value='23'
  $('devEndRow').hidden=!['flight','result','final'].includes(scene.value)
  $('devCount').textContent=turn.value+' / '+turn.max
 }
 function refresh(){
  const id=+island.value,previous=scene.value
  scene.replaceChildren()
  const atlas=document.createElement('optgroup')
  atlas.label='Atlas et navigation'
  for(const [value,[name]] of Object.entries(atlasScenes))atlas.append(new Option(name,value))
  const land=document.createElement('optgroup')
  land.label=chapter[id-1].name
  scene.append(land,atlas)
  for(const [key,name] of scenes.slice(0,id===1?scenes.length:5))land.append(new Option(name,key))
  land.append(new Option('Graines voyageuses · Trois graines','seeds'))
  land.append(new Option('Tutoriel · Tour au choix','tutorial'))
  land.append(new Option('Tout débloqué · Tour au choix','cycle'))
  if(id===16||id===17||id===18||milestone(id+1,0)>milestone(id,99))land.append(new Option('Transmission de l’arbre · Survol','bequest'))
  land.append(new Option('Arbre du Souvenir · Tour au choix','tree'))
  land.append(new Option('Enracinement · Pose animée','rooting'))
  land.append(new Option('Orage · Quatre éclairs','storm'))
  land.append(new Option('Orage · Racines du large','tide'))
  const life=document.createElement('optgroup')
  life.label='Îles vivantes'
  for(const [key,[name]] of Object.entries(observations))life.append(new Option(name,key))
  life.append(new Option('Carnet du naturaliste · île restaurée','nature'))
  scene.insertBefore(life,atlas)
  const volume=volumes[id]
  if(id>1){
   if(locks[id]){
    if(locks[id].echo)land.append(new Option('Trois pierres · Échos','casket'))
    else if(locks[id].loom)land.append(new Option('Métier · Tisser les fils','casket'))
    else{
     land.append(new Option('Trois coffres sur l’île','chests'))
     locks[id].chests.forEach((v,i)=>land.append(new Option('Énigme '+(i+1)+' · '+v.name,i?'casket'+i:'casket')))
     land.append(new Option('Dernier fragment · Assemblage','lastShard'))
    }
    locks[id].seals.forEach((s,i)=>land.append(new Option((locks[id].echo?'Écho · ':locks[id].loom?'Fil · ':'Coffre · ')+s,volume.objects[i].id)))
   }else for(const o of volume.objects)land.append(new Option('Découverte · '+o.name,o.id))
   land.append(new Option(volume.action,'monument'))
   land.append(new Option(volume.monument+' · Bilan','built'))
  }
  const ends=$('devPath')
  ends.replaceChildren(new Option(locks[id]?.echo?'Échos de pierre':locks[id]?.loom?'Trois vœux et motif tissé':locks[id]?'Trois vœux et trois fragments':id===1?'Trois vœux et trois objets':'Parcours classique','standard'))
  for(const e of volume.endings)ends.add(new Option(e.label+' · '+e.name,e.id))
  if([...scene.options].some(o=>o.value===previous))scene.value=previous
  turn.max=c.setup(id,true).poses
  options()
 }
 island.onchange=refresh
 scene.onchange=turn.oninput=options
 function open(){
  const here=location()
  if(!c.developer){
   original={raw:c.export(),...here}
   const sea=regions.find(s=>s.id===here.region)||homeSea(here.id||c.data.port)
   chooseRegion(sea,here.id||c.data.port)
   turn.value=here.id?here.turn:0
   scene.value=here.region?'region':'result'
   $('devWeather').value=here.weather
  }
  if(c.developer&&here.id&&here.id!==+island.value)chooseRegion(homeSea(here.id),here.id)
  $('devClone').hidden=!original.id
  $('devExit').hidden=!c.developer
  $('devState').hidden=!c.developer||(!here.id&&!mark)
  $('devMark').disabled=!here.id
  $('devRestore').disabled=!mark
  $('devError').hidden=true
  options()
  panel.showModal()
  panel.scrollTop=0
 }
 if(measure)benchmark(panel,(view,meter)=>{
  // Le banc mesure la scène, sans restaurer les dix-sept îles précédentes.
  const trial=sandbox(null,true)
  for(let i=1;i<view.id;i++)trial.data.plays[i]=1
  trial.data.guideOff=trial.data.skipLanding=true
  if(!trial.open(view.id))throw Error('Île indisponible')
  for(let i=0;i<Math.min(view.turn,trial.setup(view.id,true).poses-2);i++){
   const target=nearestPlot(trial)
   if(!target||!trial.place(target.q,target.r))throw Error('Pose de diagnostic impossible')
  }
  panel.close();$('islandMenu').close()
  measure(meter)
  launch(trial,view)
 },()=>{startMeter();if(!panel.open)open();panel.scrollTop=0})
 $('devMap').onclick=$('devMenu').onclick=$('devEnd').onclick=open
 $('devExit').onclick=leave
 $('devMark').onclick=()=>{
  mark={raw:c.export(),tutorialTrial:c.tutorialTrial,...location()}
  $('devRestore').disabled=false
  $('devMarkName').textContent='Repère · '+c.story.name+' · '+mark.turn+' poses'
 }
 function start(create){
  let trial
  try{trial=create()}catch(e){
   $('devError').textContent=e.message
   $('devError').hidden=false
   return
  }
  panel.close()
  $('islandMenu').close()
  startMeter?.()
  launch(trial.campaign,trial.view)
 }
 function recall(point){
  const copy=sandbox(point.raw,point.free)
  copy.tutorialTrial=point.tutorialTrial
  if(!copy.open(point.id,{memory:point.memory}))throw Error('Reprise impossible.')
  return {campaign:copy,view:point}
 }
 $('devRestore').onclick=()=>start(()=>recall(mark))
 $('devClone').onclick=()=>start(()=>recall(original))
 $('devPlay').onclick=()=>start(()=>{
  const view={id:+island.value,scene:'play',hour:8,weather:'auto'}
  return {campaign:prepare(view),view}
 })
 $('devRun').onclick=()=>start(()=>{
  const view={id:+island.value,scene:scene.value,turn:+turn.value,
   path:$('devEndRow').hidden?'standard':$('devPath').value,
   garden:$('devGarden').value,hour:+$('devHour').value,weather:$('devWeather').value}
  if(observations[view.scene]){
   const [,season,hour]=observations[view.scene]
   view.hour=hour
   view.weather='clear'
   if(view.scene!=='evening')view.passage=view.scene
   const c=prepare({...view,scene:'play'})
   const length=c.game.seasonLength
   const count=(season+1)*length-1
   while(c.game.placements<count){
    const t=nearestPlot(c)
    if(!t||!c.place(t.q,t.r))throw Error('Pose de test indisponible.')
   }
   return {campaign:c,view}
  }
  if(view.scene==='bequest'){
   view.scene='flight'
   const c=prepare(view)
   c.run.bequest=true
   return {campaign:c,view}
  }
  if(view.scene==='tutorial'||view.scene==='cycle'){
   const c=prepare({...view,scene:'play'})
   if(view.scene==='tutorial'){
    // La simulation repart avec les seuls acquis des îles précédentes.
    c.data.learned=c.run.intro=milestone(c.id,0)
    c.open(c.id)
    c.tutorialTrial=true
    c.run.guide=c.id===1
    delete c.data.guideOff
    delete c.data.skipLanding
    delete c.data.treeMet
   }
   for(let i=0;i<view.turn;i++){
    const cell=nearestPlot(c)
    if(!cell||!c.place(cell.q,cell.r))throw Error('Pose de test indisponible.')
   }
   if(c.pending)c.finish()
   return {campaign:c,view}
  }
  if(['storm','tide','rooting'].includes(view.scene)){
   const rain=view.scene!=='rooting'
   if(rain)view.weather='storm'
   if(view.scene==='tide')view.hour=23
   const c=prepare({...view,scene:'play'})
   for(let i=0;i<(rain?17:5);i++){
    const cell=nearestPlot(c)
    if(!cell||!c.place(cell.q,cell.r))throw Error('Pose de test indisponible.')
   }
   return {campaign:c,view}
  }
  if(view.scene==='tree')return {campaign:prepare({...view,scene:view.turn?'turn':'play'}),view}
  if(atlasScenes[view.scene])view.weather='auto'
  return {campaign:prepare(view),view}
 })
}
