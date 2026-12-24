import {volumes} from './volumes.js'
import {chapter} from './chapter.js'
import {sandbox,prepare} from './scenarios.js'

const $=id=>document.getElementById(id)
const scenes=[
 ['turn','Tour au choix'],['takeoff','Dernière vague · Île libre'],['final','Dernière tuile à poser'],['flight','Survol de fin'],['result','Bilan de l’île'],
 ['key','Découverte de la clé'],['shutter','Découverte du volet'],['seed','Découverte de la graine'],
 ['house','Maison à poser'],['garden','Maison déjà posée'],['nightWalk','Maison vagabonde · une nuit'],
 ['free','Île libre · Terres immergées']
]

export function developer(c,{launch,location,leave}){
 const panel=$('devPanel'),island=$('devIsland'),scene=$('devScene'),turn=$('devTurn')
 let mark,original
 chapter.forEach(({name},i)=>island.add(new Option(name,i+1)))
 for(const opt of $('weather').options)$('devWeather').add(opt.cloneNode(true))
 function options(){
  $('devFreeNote').hidden=scene.value!=='free'
  $('devTurnRow').hidden=scene.value!=='turn'
  const garden=scene.value==='garden'
  $('devGardenRow').hidden=!garden
  $('devHour').disabled=scene.value==='nightWalk'
  $('devEndRow').hidden=!['flight','result','final'].includes(scene.value)
  $('devCount').textContent=turn.value+' / '+turn.max
 }
 function refresh(){
  const id=+island.value,previous=scene.value
  scene.replaceChildren()
  for(const [key,name] of scenes.slice(0,id===1?scenes.length:5))scene.add(new Option(name,key))
  const volume=volumes[id]
  if(id>1){
   for(const o of volume.objects)scene.add(new Option('Découverte · '+o.name,o.id))
   scene.add(new Option(volume.action,'monument'))
   scene.add(new Option(volume.monument+' · Bilan','built'))
  }
  const ends=$('devPath')
  ends.replaceChildren(new Option(id===1||id===4?'Trois vœux et trois objets':'Parcours classique','standard'))
  for(const e of volume.endings)ends.add(new Option(e.label+' · '+e.name,e.id))
  if([...scene.options].some(o=>o.value===previous))scene.value=previous
  const test=sandbox()
  for(let n=1;n<id;n++)test.data.plays[n]=1
  test.open(id)
  turn.max=test.game.queue.remaining
  options()
 }
 island.onchange=refresh
 scene.onchange=turn.oninput=options
 function open(){
  const here=location()
  if(!c.developer){
   original={raw:c.export(),...here}
   island.value=here.id||1
   refresh()
   turn.value=here.id?here.turn:0
   scene.value='result'
   $('devWeather').value=here.weather
  }
  $('devClone').hidden=!original.id
  $('devExit').hidden=!c.developer
  $('devState').hidden=!c.developer
  $('devMark').disabled=!here.id
  $('devRestore').disabled=!mark
  $('devError').hidden=true
  options()
  panel.showModal()
  panel.scrollTop=0
 }
 $('devMap').onclick=$('devMenu').onclick=$('devEnd').onclick=open
 $('devExit').onclick=leave
 $('devMark').onclick=()=>{
  mark={raw:c.export(),...location()}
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
  launch(trial.campaign,trial.view)
 }
 function recall(point){
  const copy=sandbox(point.raw,point.free)
  if(!copy.open(point.id,{memory:point.memory}))throw Error('Reprise impossible.')
  return {campaign:copy,view:point}
 }
 $('devRestore').onclick=()=>start(()=>recall(mark))
 $('devClone').onclick=()=>start(()=>recall(original))
 $('devRun').onclick=()=>start(()=>{
  const view={id:+island.value,scene:scene.value,turn:+turn.value,
   path:$('devEndRow').hidden?'standard':$('devPath').value,
   garden:$('devGarden').value,hour:+$('devHour').value,weather:$('devWeather').value}
  return {campaign:prepare(view),view}
 })
}
