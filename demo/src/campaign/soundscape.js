// Poids des sons au centre de la caméra. Un voisinage dense ne multiplie
// pas le volume d'une même piste. Les transitions suivent le geste de zoom.
const {max,min,hypot}=Math
function smooth(x){
 x=min(1,max(0,x))
 return x*x*(3-2*x)
}

// Deux pistes au maximum. Le second plan s’efface si la première domine.
// Au croisement de deux lieux, les deux niveaux se rejoignent sans saut.
function simplify(levels){
 const order=Object.keys(levels).filter(id=>levels[id]>0).sort((a,b)=>levels[b]-levels[a])
 if(order.length<2)return
 const [first,second,...rest]=order
 for(const id of rest)levels[id]=0
 const blend=smooth((levels[second]/levels[first]-.24)/.76)
 levels[first]*=1-.32*blend
 levels[second]*=.68*blend
}

export function closeMix({tiles,animals,springs,cx,cz,width,night,rain,wind,mist=0,ringing=false,winter,thaw,center},level,targets){
 // Une case mesure environ 3,46 unités de large. Dès que la vue
 // dépasse deux cases et demie, seul le fond de l’île subsiste.
 const focus=smooth((8.5-width)/5.5)
 // Un courant voisin reste inaudible quand on regarde un plan d’eau calme,
 // même en vue large ou près de la jonction d’une rivière et d’un lac.
 const fresh=center?.f===4&&!center.inlet
 const still=fresh&&center.waterKind!=='river'
 const blockFlow=still||center?.f===7||center?.inlet
 if(blockFlow)targets.stream=0
 if(still)targets.sea=targets.harbour=0
 if(!focus||!level){simplify(targets);return 1}
 const near=(p,start=1.26,end=2.22)=>1-smooth((hypot(p.x-cx,p.z-cz)-start)/(end-start))
 const day=1-night,clear=1-rain
 let birds=0,grass=0,peak=0,village=0,stream=0,lake=0,coast=center?0:1,port=0,herd=0,carillon=0
 for(const t of tiles){
  const k=near(t)
  // Laisser finir la volée de la pose avant de faire entrer le vent.
  if(t.chime){if(!ringing)carillon=max(carillon,k)}
  else if(t.inlet)coast=max(coast,k)
  else if(t.f===4){
   if(t.waterKind==='river')stream=max(stream,k)
   else lake=max(lake,k)
  }
  else if(t.dormant)coast=max(coast,.47*k)
  else if(t.f===2)village=max(village,k)
  else if(t.f===0||t.f===6)peak=max(peak,k)
  else if(t.f===9)coast=max(coast,k)
  else{
   const wooded=t.f===1||t.f===10
   birds=max(birds,k*(wooded?1:.64))
   grass=max(grass,k*(wooded?.65:1))
   if(t.f===7)lake=max(lake,k*.45)
  }
  if(t.port)port=max(port,near(t.port,.55,2.1))
  if(t.marketDock)port=max(port,near(t.marketDock,.55,2.1))
  for(const edge of t.edges)coast=max(coast,near(edge.samples[9],.48,1.98))
 }
 for(const p of springs)stream=max(stream,near(p,.68,2.1))
 for(const a of animals){
  if(a.body.visible===false)continue
  if(a.s==='cow'||a.s==='sheep')herd=max(herd,near(a.body.position,.63,2.2))
 }
 const local={
  village:village*.51*(1-.82*port)*day*(1-.8*rain),
  carillon:carillon*(.40+.05*wind+.06*rain+.04*mist)*(1-.35*night),
  herd:herd*.25*(1-.74*night)*(1-.66*rain),
  birds:birds*.42*day*clear*(winter?.16:1),
  crickets:max(grass,birds,village*.78)*.56*night*clear*(winter?0:1),
  wind:max(peak*.43,grass*.09)*wind*(winter?.35:1),
  winter_air:winter?.29:0,
  sea:still?0:coast*.52*(1-.77*port),
  harbour:still?0:port*.43*(1-.92*night)*clear,
  stream:blockFlow?0:stream*.47*thaw,
  lake:(fresh&&!still)||center?.inlet?0:lake*.50*thaw,
  rain:rain*.48
 }
 // Même sur une place vide à minuit, conserver le souffle du paysage.
 if(targets.wind!==undefined&&!winter)local.wind=max(local.wind,.047*(1-.78*rain))
 // Les coefficients compensent les différences de niveau des prises de son.
 // Le zoom croise les deux plans sans amplifier le réglage de l’utilisateur.
 for(const [id,value] of Object.entries(local))targets[id]=(targets[id]||0)*(1-focus)+level*focus*value
 simplify(targets)
 // À zoom constant, la musique reste stable quand on traverse les biomes.
 return 1-.44*focus*smooth(level/.20)
}

// Les ambiances passent par le contexte débloqué par le premier toucher.
// Un déplacement de caméra peut ainsi démarrer une boucle sans nouveau clic.
export function loopJoin(buffer,duration){
 const end=Math.min(buffer.length,Math.floor(duration*buffer.sampleRate))
 const n=Math.min(Math.floor(.48*buffer.sampleRate),Math.floor(end/6))
 for(let ch=0;ch<buffer.numberOfChannels;ch++){
  const data=buffer.getChannelData(ch)
  for(let i=0;i<n;i++){
   const a=(i+.5)*Math.PI/(2*n)
   data[end-n+i]=data[end-n+i]*Math.cos(a)+data[i]*Math.sin(a)
  }
 }
 return n/buffer.sampleRate
}

export function ambiencePlayer(ctx,output,url){
 const tracks=new Map()
 let decoder
 function start(id,slot){
  if(slot.node||!slot.buffer||!slot.level)return
  if(!slot.space){
   slot.space=['village','harbour','stream','birds','herd','lake'].includes(id)?
    locate(ctx,output):{input:output,aim(){}}
   slot.filter.connect(slot.space.input)
   slot.space.aim(slot.x??0,slot.z??-1)
  }
  const node=ctx.createBufferSource()
  node.buffer=slot.buffer
  node.loop=true
  // Entrer sur une phrase audible et éviter les longues fins silencieuses.
  const birds=id==='birds'
  const offset=birds?[2.1,10.6,24.8,35.9][slot.starts%4]:id==='harbour'?4.1:0
  node.loopStart=slot.begin
  node.loopEnd=slot.end
  node.connect(slot.gain)
  slot.gain.gain.cancelScheduledValues(ctx.currentTime)
  slot.gain.gain.setValueAtTime(0,ctx.currentTime)
  slot.gain.gain.setTargetAtTime(slot.level,ctx.currentTime,.18)
  node.start(0,max(offset,slot.begin))
  slot.starts++
  slot.node=node
 }
 function stop(slot){
  clearTimeout(slot.timer)
  slot.node?.stop()
  slot.node?.disconnect()
  slot.node=null
  slot.filter.disconnect()
  slot.space?.release?.()
  slot.space=null
  slot.idleSince=ctx.currentTime
 }
 async function load(id,slot){
  try{
   const r=await fetch(url(id))
   if(!r.ok)throw Error(r.status)
   // MP3 mono, décodage à 24 kHz. Limiter la mémoire sur téléphone.
   decoder??=new OfflineAudioContext(1,1,24000)
   const buffer=await decoder.decodeAudioData(await r.arrayBuffer())
   // Adoucir la jonction de la boucle, même sur une coupe au milieu du MP3.
   slot.end=min(buffer.duration,id==='birds'?39:id==='harbour'?33:buffer.duration)
   slot.begin=loopJoin(buffer,slot.end)
   slot.buffer=buffer
   start(id,slot)
  }catch{
   slot.retry=ctx.currentTime+10
   console.warn('Ambiance indisponible',id)
  }finally{slot.loading=false}
 }
 function update(levels,pan={}){
  for(const [id,level] of Object.entries(levels)){
   if(level<.006||tracks.has(id))continue
   const gain=ctx.createGain()
   gain.gain.value=0
   const filter=ctx.createBiquadFilter()
   filter.type='lowpass';filter.frequency.value=17000;filter.Q.value=-3
   gain.connect(filter)
   tracks.set(id,{filter,gain,level:0,starts:0,retry:0})
  }
  for(const [id,slot] of tracks){
   const pos=pan[id],shade=pos?.shade||0
   const value=(levels[id]||0)*(1-.48*shade)
   const v=value<.006?0:value
   if(!v&&slot.buffer&&ctx.currentTime-slot.idleSince>45)slot.buffer=null
   if(v&&!slot.buffer&&!slot.loading&&ctx.currentTime>=slot.retry){
    slot.loading=true
    load(id,slot)
   }
   const x=pos?.x??pos??0,z=pos?.z??-1
   if(x!==slot.x||z!==slot.z){
    slot.x=x;slot.z=z;slot.space?.aim(x,z)
   }
   if(slot.shade!==shade){
    slot.shade=shade
    slot.filter.frequency.setTargetAtTime(17000-15100*shade,ctx.currentTime,.15)
   }
   if(v===slot.level)continue
   // Suivre rapidement le recul, y compris pendant les pas intermédiaires.
   const fade=v<slot.level?.055:.16
   slot.level=v
   clearTimeout(slot.timer)
   if(slot.node)slot.gain.gain.setTargetAtTime(v,ctx.currentTime,fade)
   if(v)start(id,slot)
   else slot.timer=setTimeout(()=>stop(slot),320)
  }
 }
 function pause(){
  for(const slot of tracks.values()){
   slot.level=0
   stop(slot)
  }
 }
 return {update,pause}
}

// Décaler très légèrement le son dominant vers sa source quand l’œil se
// rapproche. Le panoramique reste nul en construction et pour le vent.
export function bearings(tiles,animals,springs,cx,cz,width,yaw){
 const focus=smooth((8.5-width)/5.5)
 const pan={},nearest={}
 if(!focus)return pan
 const c=Math.cos(yaw),s=Math.sin(yaw)
 function source(id,p){
  const u=p.x-cx,v=p.z-cz,d=u*u+v*v
  if(!Number.isFinite(d)||d>7||d>=(nearest[id]??Infinity))return
  nearest[id]=d
  pan[id]=focus*.46*Math.tanh((u*c-v*s)*2.8/width)
 }
 for(const t of tiles){
  if(t.f===2)source('village',t)
  if(t.port)source('harbour',t.port)
  if(t.f===4&&!t.inlet)source(t.waterKind==='river'?'stream':'lake',t)
  if(t.f===1||t.f===10)source('birds',t)
 }
 for(const a of animals)if(a.body.visible&&['cow','sheep'].includes(a.s))source('herd',a.body.position)
 for(const p of springs)source('stream',p)
 return pan
}

// Repère de l'écran. Garder l'auditeur Web Audio à son origine pour
// que chaque source puisse s'orienter sans déplacer les autres bus.
export function locate(ctx,output){
 const node=ctx.createPanner?.()
 if(!node?.positionX){
  const pan=ctx.createStereoPanner?.()
  if(pan)pan.connect(output)
  return {input:pan||output,aim:x=>pan?.pan.setTargetAtTime(x,ctx.currentTime,.12),release:()=>pan?.disconnect()}
 }
 node.panningModel='HRTF'
 node.rolloffFactor=0
 node.connect(output)
 return {input:node,aim(x,depth=-1){
  const now=ctx.currentTime
  node.positionX.setTargetAtTime(x,now,.14)
  node.positionZ.setTargetAtTime(Math.min(-.28,depth),now,.14)
 },release:()=>node.disconnect()}
}

export function reliefMix(tiles,animals,springs,cx,cz,width,yaw,ground,birds=[]){
 const pan={}
 if(width>=8.5)return pan
 const focus=smooth((8.5-width)/5.5)
 const sources={},dist={}
 function seek(id,p){
  const dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz)
  if(!Number.isFinite(d)||d>2.65||d>=(dist[id]??Infinity))return
  sources[id]=p;dist[id]=d
 }
 for(const t of tiles){
  if(t.f===2)seek('village',t)
  if(t.port||t.marketDock)seek('harbour',t.port||t.marketDock)
  if(t.f===4&&!t.inlet)seek(t.waterKind==='river'?'stream':'lake',t)
  if(t.f===1||t.f===10)seek('birds',t)
 }
 for(const a of animals)if(a.body.visible&&['cow','sheep'].includes(a.s))seek('herd',a.body.position)
 for(const p of springs)seek('stream',p)
 for(const b of birds)if(b.root.visible)seek('birds',b.root.position)
 for(const [id,p] of Object.entries(sources)){
  const dx=p.x-cx,dz=p.z-cz
  const side=dx*Math.cos(yaw)-dz*Math.sin(yaw)
  const front=dx*Math.sin(yaw)+dz*Math.cos(yaw)
  let shade=0
  if(dist[id]>.8)for(let i=1;i<5;i++){
   const k=i/5,x=cx+dx*k,z=cz+dz*k
   const t=ground(x,z)
   if(t?.f===0||t?.f===6)shade=Math.max(shade,smooth((t.H(x,z)-.48-k*(p.y||0))/.84))
  }
  pan[id]={x:focus*.92*Math.tanh(side*2.8/width),z:-1+focus*.36*Math.tanh(front),shade:focus*shade}
 }
 return pan
}
