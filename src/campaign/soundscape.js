// Poids des sons au centre de la caméra. Un voisinage dense ne multiplie
// pas le volume d'une même piste. Les transitions suivent le geste de zoom.
const {max,min,hypot}=Math
function smooth(x){
 x=min(1,max(0,x))
 return x*x*(3-2*x)
}

export function closeMix({tiles,animals,springs,cx,cz,width,night,rain,wind,winter,thaw,offshore},level,targets){
 const focus=smooth((17-width)/14)
 if(!focus||!level)return 1
 const near=(p,start=1.05,end=2.65)=>1-smooth((hypot(p.x-cx,p.z-cz)-start)/(end-start))
 const day=1-night,clear=1-rain
 let birds=0,grass=0,peak=0,village=0,stream=0,coast=offshore?1:0,port=0,herd=0
 for(const t of tiles){
  const k=near(t)
  if(t.inlet)coast=max(coast,k)
  else if(t.f===4)stream=max(stream,k)
  else if(t.f===2)village=max(village,k)
  else if(t.f===0||t.f===6)peak=max(peak,k)
  else if(t.f===9)coast=max(coast,k)
  else{
   const wooded=t.f===1||t.f===10
   birds=max(birds,k*(wooded?1:.64))
   grass=max(grass,k*(wooded?.65:1))
   if(t.f===7)stream=max(stream,k*.47)
  }
  if(t.port)port=max(port,near(t.port,.55,2.1))
  if(t.marketDock)port=max(port,near(t.marketDock,.55,2.1))
  for(const edge of t.edges)coast=max(coast,near(edge.samples[9],.48,1.98))
 }
 for(const p of springs)stream=max(stream,near(p,.68,2.1))
 for(const a of animals){
  if(a.s==='cow'||a.s==='sheep')herd=max(herd,near(a.body.position,.63,2.2))
 }
 const local={
  village:village*.87*(1-.82*port)*day*(1-.8*rain),
  herd:herd*.67*(1-.74*night)*(1-.66*rain),
  birds:birds*1.14*day*clear*(winter?.16:1),
  crickets:max(grass,birds,village*.78)*night*clear*(winter?0:1),
  wind:max(peak*.52,grass*.28,village*.14)*wind*(winter?.35:1),
  winter_air:winter?.4:0,
  sea:coast*.69*(1-.77*port),
  harbour:port*.88*(1-.92*night)*clear,
  stream:stream*.8*thaw,
  rain:rain*.64
 }
 // Le niveau d'écoute tient compte du cumul des sources et du curseur
 // existant. La musique ne recule que si le lieu a un son à faire entendre.
 const power=hypot(...Object.values(local))
 const gain=level*3/(1+2*level)*focus/max(1,power/1.16)
 for(const [id,value] of Object.entries(local))targets[id]=(targets[id]||0)*(1-focus)+gain*value
 return 1-.56*smooth(gain*power/.36)
}

// Les ambiances passent par le contexte débloqué par le premier toucher.
// Un déplacement de caméra peut ainsi démarrer une boucle sans nouveau clic.
export function ambiencePlayer(ctx,output,url){
 const tracks=new Map()
 let decoder
 function start(id,slot){
  if(slot.node||!slot.buffer||!slot.level)return
  const node=ctx.createBufferSource()
  node.buffer=slot.buffer
  node.loop=true
  // Entrer sur une phrase audible et éviter les longues fins silencieuses.
  const birds=id==='birds'
  const offset=birds?[2.1,10.6,24.8,35.9][slot.starts%4]:id==='harbour'?4.1:0
  node.loopEnd=slot.end
  node.connect(slot.gain)
  slot.gain.gain.cancelScheduledValues(ctx.currentTime)
  slot.gain.gain.setValueAtTime(0,ctx.currentTime)
  slot.gain.gain.setTargetAtTime(slot.level,ctx.currentTime,.13)
  node.start(0,offset)
  slot.starts++
  slot.node=node
 }
 function stop(slot){
  clearTimeout(slot.timer)
  slot.node?.stop()
  slot.node?.disconnect()
  slot.node=null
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
   const end=Math.floor(slot.end*buffer.sampleRate),fade=Math.floor(.025*buffer.sampleRate)
   for(let ch=0;ch<buffer.numberOfChannels;ch++){
    const data=buffer.getChannelData(ch)
    for(let i=0;i<fade;i++){
     data[i]*=i/fade
     data[end-1-i]*=i/fade
    }
   }
   slot.buffer=buffer
   start(id,slot)
  }catch{
   slot.retry=ctx.currentTime+10
   console.warn('Ambiance indisponible',id)
  }finally{slot.loading=false}
 }
 function update(levels){
  for(const [id,level] of Object.entries(levels)){
   if(level<.006||tracks.has(id))continue
   const gain=ctx.createGain()
   gain.gain.value=0
   gain.connect(output)
   tracks.set(id,{gain,level:0,starts:0,retry:0})
  }
  for(const [id,slot] of tracks){
   const value=levels[id]||0
   const v=value<.006?0:value
   if(!v&&slot.buffer&&ctx.currentTime-slot.idleSince>45)slot.buffer=null
   if(v&&!slot.buffer&&!slot.loading&&ctx.currentTime>=slot.retry){
    slot.loading=true
    load(id,slot)
   }
   if(v===slot.level)continue
   slot.level=v
   clearTimeout(slot.timer)
   if(slot.node)slot.gain.gain.setTargetAtTime(v,ctx.currentTime,v?.16:.11)
   if(v)start(id,slot)
   else slot.timer=setTimeout(()=>stop(slot),770)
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
