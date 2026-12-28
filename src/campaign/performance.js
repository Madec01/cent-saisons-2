// Les poses mesurent le délai jusqu’au premier rendu, puis les intervalles
// entre rendus de l’animation. Aucun historique de géométries ni de scènes.
const fpsText=n=>n<1?'moins de 1':String(n)
export function performanceMeter(report,now=()=>performance.now()){
 let start,last,token,frames,peak,placing
 const stats={fps:null,peak:null,pose:null,worst:null,count:0}
 function interrupt(){
  start=last=token=placing=null
  frames=peak=0
 }
 interrupt()
 function pose(){placing={last:now(),peak:0}}
 function sample(t){
  if(!placing)return
  placing.peak=Math.max(placing.peak,t-placing.last)
  placing.last=t
 }
 function settled(){
  if(!placing)return
  sample(now())
  stats.pose=Math.round(placing.peak)
  stats.worst=Math.max(stats.worst,stats.pose)
  stats.count++
  placing=null
  report(stats)
 }
 function frame(info,profile,paused,tick=globalThis.document?.timeline?.currentTime,renderMs,auto){
  if(paused){interrupt();return}
  const t=now()
  // Plusieurs paint() dans une seule image ne gonflent pas les FPS.
  if(tick!=null&&token===tick)return
  token=tick
  if(renderMs!=null){
   stats.render=Math.round(renderMs*10)/10
   stats.auto=auto
   if(placing&&!placing.drawn){
    placing.drawn=true
    stats.first=Math.round(t-placing.last)
   }
  }
  sample(t)
  if(start===null){start=last=t;return}
  frames++
  peak=Math.max(peak,t-last)
  last=t
  if(t-start<1000)return
  const rate=1000*frames/(t-start)
  stats.fps=rate<1?rate:Math.round(rate)
  stats.peak=Math.round(peak)
  const {calls,triangles}=info.render,{geometries,textures}=info.memory
  const heap=performance.memory?.usedJSHeapSize
  Object.assign(stats,{profile,calls,triangles,geometries,textures,heap:heap?Math.round(heap/1048576):null})
  start=t
  frames=peak=0
  report(stats,true)
 }
 return {frame,interrupt,pose,animation(){if(!placing)pose()},settled}
}

export function diagnostics(c,measure){
 const strip=document.createElement('div'),controls=document.createElement('div')
 strip.id='devMeter'
 strip.setAttribute('aria-hidden','true')
 strip.hidden=true
 document.body.append(strip)
 controls.innerHTML=`
 <style>
 #devPanel #devMeterRow{display:flex;align-items:center;gap:9px;min-height:42px}
 #devPanel #devMeterToggle{width:20px;height:20px;min-height:0;margin:0;accent-color:#185a54}
 #devMeter{position:fixed;z-index:91;top:calc(var(--north,0px) + 211px);left:calc(var(--west,0px) + 8px);padding:4px 8px;border-radius:12px;background:#082f3bc9;color:#fff4d3;font:600 11px system-ui;font-variant-numeric:tabular-nums;pointer-events:none;white-space:pre-line}
 body.atlas #devMeter,body:not(.testing) #devMeter{display:none}
 @media(max-height:500px){#devMeter{top:auto;bottom:calc(var(--south,0px) + 6px);left:50%;transform:translateX(-50%);white-space:pre-line}}
 </style>
 <label id="devMeterRow"><input id="devMeterToggle" type="checkbox" autocomplete="off">Mesurer la fluidité sur l’île</label>
 <div hidden><p id="devMeterDetails"></p><button type="button">Remettre à zéro</button></div>`
 document.getElementById('devPlay').before(controls)
 const toggle=controls.querySelector('input'),details=controls.querySelector('p'),reset=controls.querySelector('button')
 const dialogs=['lockPanel','treasure','cyclePanel','devPanel'].map(id=>document.getElementById(id))
 let meter
 function report(s){
  const fps=s.fps===null?'…':fpsText(s.fps)+' FPS'
  strip.textContent=fps+(s.profile?' · '+(s.auto?'Auto · ':'')+s.profile:'')+
   (s.calls!=null?'\n'+Math.round(s.triangles/1000)+' k triangles · '+s.calls+' appels':'')+
   (s.render!=null?'\nRendu '+s.render+' ms'+(s.first!=null?' · pose '+s.first+' ms':''):'')
  details.textContent=[
   s.fps===null?'En attente de rendu':fps+' · pic '+s.peak+' ms · '+s.profile,
   s.render!=null?'Calcul du rendu '+s.render+' ms'+(s.first!=null?' · première image de pose '+s.first+' ms':''):'',
   s.count?'Pic pendant la pose '+s.pose+' ms · max. '+s.worst+' ms sur '+s.count:'Aucune pose mesurée',
   s.calls!=null?s.calls+' appels de dessin · '+s.triangles.toLocaleString('fr-FR')+' triangles':'',
   s.textures!=null?s.geometries+' géométries · '+s.textures+' textures':'',
   s.heap!=null?'Mémoire JS estimée '+s.heap+' Mio':''
  ].filter(Boolean).join('\n')
  details.style.whiteSpace='pre-line'
 }
 function suspend(){meter?.interrupt()}
 const observer=new MutationObserver(suspend)
 function enable(){
  observer.disconnect()
  document.removeEventListener('visibilitychange',suspend)
  strip.hidden=reset.hidden=!toggle.checked
  details.parentNode.hidden=!toggle.checked
  meter=null
  if(toggle.checked){
   report({fps:null})
   meter=performanceMeter(report)
   document.addEventListener('visibilitychange',suspend)
   for(const el of dialogs)observer.observe(el,{attributes:true,attributeFilter:['open']})
  }
  measure(meter)
 }
 toggle.onchange=()=>{
  if(c.developer)enable()
  else{
   details.parentNode.hidden=!toggle.checked
   reset.hidden=true
   details.textContent='Les mesures démarrent avec l’essai. Elles restent sur cet appareil.'
  }
 }
 reset.onclick=enable
 return enable
}

// Les huit essais utilisent chacun une campagne temporaire. Les préparations
// de plateau sont exclues des mesures, les premières images de pose sont incluses.
export const trials=[
 ['Premiers pas',1,2,9],['Rivages',4,22,14],['Cerisiers',8,30,17],
 ['Grande île',12,54,13],['Orage nocturne',18,46,22,'storm'],
 ['Enracinement',12,42,10,'rooting'],['Saison',12,44,16,'season'],
 ['Horizon',18,45,19,'horizon']
]
export function benchmark(panel,stage,restore){
 const button=document.createElement('button'),stop=document.createElement('button')
 button.id='devBench';button.type=stop.type='button'
 button.textContent='Diagnostic automatique · 8 scènes'
 const long=document.createElement('button')
 long.type='button';long.id='devEndurance'
 long.textContent='Grande île · 5 minutes de fluidité'
 document.getElementById('devPlay').before(button,long)
 Object.assign(stop.style,{position:'fixed',top:'42%',left:'6px',zIndex:200,background:'#103f43ee',color:'#fff3ce',borderRadius:'18px',padding:'10px'})
 const result=document.createElement('div')
 result.hidden=true
 result.innerHTML='<textarea readonly aria-label="Résultats du diagnostic" rows="8" style="width:100%;font-size:13px"></textarea><button type="button">Copier les mesures</button>'
 panel.prepend(result)
 const copy=result.lastChild
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(result.firstChild.value);copy.textContent='Mesures copiées'}
  catch{result.firstChild.select();copy.textContent='Sélection à copier'}
 }
 let cancel
 stop.onclick=()=>cancel?.()
 button.onclick=()=>run(false)
 long.onclick=()=>run(true)
 async function run(endurance){
  if(cancel)return
  const lines=[document.querySelector('.release small').textContent+' · '+innerWidth+' × '+innerHeight+' · '+devicePixelRatio+'×']
  if(endurance)lines.push('Grande île · même scène pendant cinq minutes. La température du téléphone n’est pas mesurée.')
  let done=false,previous,active
  const suspend=()=>{previous=performance.now();active?.interrupt()}
  document.addEventListener('visibilitychange',suspend)
  cancel=()=>{done=true}
  document.body.append(stop)
  try{
   for(const [name,id,n,hour,scene='turn'] of endurance?[trials[3]]:trials){
    let samples=[],first
    const meter=performanceMeter((s,fresh)=>{
     if(!endurance)first=s.first??first
     if(fresh)samples.push({...s})
    })
    stage({id,turn:n,hour,scene,weather:scene==='storm'?'storm':'clear'},meter)
    active=meter;previous=performance.now()
    const duration=endurance?60000:6500
    for(let i=1;i<=(endurance?5:1);i++){
     stop.textContent=(endurance?'Minute '+i+'/5':lines.length+'/8')+' · Arrêter'
     let elapsed=0
     while(!done&&elapsed<duration){
      await new Promise(resolve=>setTimeout(resolve,200))
      if(panel.open){done=true;break}
      const now=performance.now()
      if(!document.hidden)elapsed+=now-previous
      else meter.interrupt()
      previous=now
     }
     if(done){lines.push('Interrompu');break}
     lines.push(measurement(endurance?'Minute '+i:name,samples,first))
     samples=[];first=undefined
    }
    if(done)break
   }
  }catch(error){lines.push('Essai interrompu · '+error.message)}
  finally{
   document.removeEventListener('visibilitychange',suspend)
   stop.remove();cancel=null
   result.firstChild.value=lines.join('\n');result.hidden=false;copy.textContent='Copier les mesures'
   restore()
  }
 }
}

export function measurement(name,samples,first){
 const s=samples.at(-1)
 if(!s)return name+' · mesure indisponible'
 const fps=samples.map(v=>v.fps).sort((a,b)=>a-b)
 const profiles=samples.filter((v,i)=>!i||v.profile!==samples[i-1].profile).map(v=>v.profile)
 return name+' · '+profiles.join(' → ')+' · '+fpsText(fps[Math.floor(fps.length/2)])+' FPS médians, min '+fpsText(fps[0])+' · pic '+Math.max(...samples.map(v=>v.peak))+' ms'+
  (first!=null?' · pose '+first+' ms':'')+' · '+s.triangles+' triangles · '+s.calls+' appels · '+s.geometries+' géométries · '+s.textures+' textures'+(s.heap?' · JS '+s.heap+' Mio':'')
}
