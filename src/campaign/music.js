// Les identifiants sont aussi les noms de fichier dans audio/soundtrack.
export const albums=[
 {P1:'Le jardin s’éveille',P2:'Les pousses vagabondes',P3:'Gouttes sur la mousse',P4:'Peaceful Theme',spring:'Morning'},
 {E1:'À l’ombre du figuier',E2:'La barque bleue',E3:'Le bal des lucioles',summer:'Kalimba Relaxation Music'},
 {A1:'La dernière feuille',A2:'Le chemin des pommes',A3:'La lampe au grenier',A4:'Sunset Plains',autumn:'Evening'},
 {H1:'Pas dans la neige',H2:'Sous la glace',H3:'La veillée',winter:'Gymnopédie n° 1'}
]

export const windAlbums=[
 {V1:'Le courrier des fleurs',V2:'Papiers de soie',V3:'Le retour des grues'},
 {V4:'Les terrasses d’eau',V5:'Le grand cerf-volant',V6:'La sieste du passeur'},
 {V7:'La récolte des lanternes',V8:'Deux rives',V9:'Sur le pont de cuivre'},
 {VA:'Neige sur les marches',VB:'La chambre du veilleur',VC:'Le dégel des cloches'}
]
export const gorgeAlbums=[
 {G1:'Les amandiers',P2:albums[0].P2,P3:albums[0].P3},
 {G2:'Sur les terrasses de safran',E1:albums[1].E1,E2:albums[1].E2},
 {G3:'Le vent des corniches',A2:albums[2].A2,A3:albums[2].A3},
 {G4:'Sous la pierre endormie',H1:albums[3].H1,H3:albums[3].H3}
]
const playlists=[...albums,...windAlbums,...gorgeAlbums]

// On ne retire un titre de la réserve qu’au démarrage réel de la lecture.
export function rotation(saved,save,random=Math.random){
 const bags=playlists.map((album,i)=>{
  const old=saved?.[i],ids=Object.keys(album)
  if(!ids.includes(old?.last)||!Array.isArray(old.left)||old.left.includes(old.last)||
   new Set(old.left).size!==old.left.length||old.left.some(id=>!ids.includes(id)))return {last:null,left:[]}
  return {last:old.last,left:[...old.left]}
 })
 function pick(i,unavailable){
  const bag=bags[i],ids=Object.keys(playlists[i])
  if(!bag.left.length)bag.left=ids
  if(i>=8&&!bag.last&&!unavailable.has(ids[0]))return ids[0]
  let choices=bag.left.filter(id=>!unavailable.has(id))
  if(!choices.length)choices=ids.filter(id=>!unavailable.has(id)&&id!==bag.last)
  if(choices.length>1)choices=choices.filter(id=>id!==bag.last)
  return choices[Math.floor(random()*choices.length)]
 }
 function played(i,id){
  const bag=bags[i]
  bag.last=id
  bag.left=bag.left.filter(key=>key!==id)
  save(bags)
 }
 return {pick,played}
}

// Les rampes suivent le temps audio, même si le rendu est en pause.
// Un seul décodeur, sans conserver les pistes de toutes les saisons en RAM.
export function seasonalMusic(ctx,output,{url,order,display,random=Math.random}){
 const bus=ctx.createGain(),failed=new Set()
 bus.gain.value=0
 bus.connect(output)
 let target=-1,decoder,current,outgoing,pending,ready,season=0,volume=-1,hidden=false
 let wake,restUntil=0,fadeUntil=0,pausedAt=0,skip=false,preferLocal=false
 const now=()=>ctx.currentTime
 const enabled=()=>!hidden&&volume>0
 function label(){
  display(!volume?'Musique coupée':restUntil?'Pause musicale':current?playlists[current.album][current.id]:
   failed.size&&!pending?'Reprise dans un instant…':'Chargement…',(current?.season??season)%4,!!volume&&!outgoing&&(!pending||!!restUntil))
 }
 function release(track){
  if(!track?.node)return
  track.node.onended=null
  track.node.stop()
  track.node.disconnect()
  track.gain.disconnect()
  track.node=null
 }
 function play(track,duration){
  const node=ctx.createBufferSource(),gain=ctx.createGain(),t=now()
  node.buffer=track.buffer
  // Les quatre enregistrements historiques sont environ 3 dB plus forts.
  const level=track.id.length===2?1:.71
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(level,t+duration)
  node.connect(gain);gain.connect(bus)
  Object.assign(track,{node,gain,started:t})
  node.onended=()=>{
   if(track!==current||node!==track.node)return
   release(track)
   current=null
   // Préparer le prochain air pendant la respiration, sans retarder
   // un changement de saison ou un passage demandé par le joueur.
   if(!skip&&!pending&&season===track.season)restUntil=now()+4+4*random()
   tick()
  }
  node.start(t,track.offset)
 }
 function switchTo(track){
  const t=now(),duration=5+3*random()
  if(current){
   outgoing=current
   const gain=current.gain.gain,value=gain.value
   gain.cancelScheduledValues(t)
   gain.setValueAtTime(value,t)
   gain.linearRampToValueAtTime(0,t+duration)
   fadeUntil=t+duration
  }
  current=track
  play(track,outgoing?duration:1.6)
  order.played(track.album,track.id)
  skip=false
 }
 // Le réseau et le décodeur peuvent rester en attente, même après
 // abort(). Seule la demande courante peut choisir le prochain titre.
 function cancel(){
  if(!pending)return
  const job=pending
  pending=null
  clearTimeout(job.timeout)
  job.controller.abort()
 }
 function unavailable(job){
  if(pending!==job)return
  cancel()
  failed.add(job.id)
  console.warn('Musique indisponible',job.id)
  tick()
 }
 async function load(job){
  job.timeout=setTimeout(()=>{
   if(pending!==job)return
   if(job.album>=4)preferLocal=true
   if(job.decoding)decoder=null
   unavailable(job)
  },9000)
  try{
   const r=await fetch(url(job.id),{signal:job.controller.signal})
   if(!r.ok)throw Error(r.status)
   const bytes=await r.arrayBuffer()
   if(pending!==job)return
   decoder??=new OfflineAudioContext(2,1,32000)
   job.decoding=true
   const buffer=await decoder.decodeAudioData(bytes)
   if(pending!==job)return
   clearTimeout(job.timeout)
   pending=null
   ready={id:job.id,season:job.season,album:job.album,buffer,offset:0}
   tick()
  }catch{unavailable(job)}
 }
 function tick(){
  clearTimeout(wake)
  if(!enabled())return
  const t=now()
  if(outgoing&&t>=fadeUntil){
   release(outgoing);outgoing=null
  }
  if(restUntil&&t>=restUntil)restUntil=0
  if(!pending&&!outgoing&&(!current||current.season!==season||skip)){
   if(!ready){
    let album=season,id=preferLocal?null:order.pick(album,failed)
    // Si les pistes régionales ne sont pas en cache hors connexion,
    // les quatre saisons de base sont installées avec le jeu.
    if(!id&&season>=4){
     album=season%4
     id=order.pick(album,failed)
    }
    if(id){
     pending={id,season,album,controller:new AbortController()}
     load(pending)
    }else{
     failed.clear();preferLocal=false
     restUntil=t+12
    }
   }else if(!restUntil){
    const track=ready
    ready=null
    failed.clear();preferLocal=false
    switchTo(track)
   }
  }
  label()
  if(outgoing||restUntil){
   const next=outgoing?fadeUntil:restUntil
   wake=setTimeout(tick,Math.max(50,(next-now())*1000))
  }
 }
 function update(nextSeason,level,away=false){
  // Certains navigateurs retardent les minuteries après la mise en
  // veille. Le mixage peut lui aussi constater la fin du délai.
  const due=enabled()&&((restUntil&&now()>=restUntil)||(outgoing&&now()>=fadeUntil))
  if(nextSeason===season&&level===volume&&away===hidden&&!due)return
  const was=enabled(),t=now(),changed=nextSeason!==season
  if(changed){
   cancel();ready=null;restUntil=0;failed.clear();preferLocal=false
  }
  season=nextSeason;hidden=away
  if(Math.abs(target-level)>.0005||!level||!target){
   target=level
   bus.gain.setTargetAtTime(level,t,.29)
  }
  volume=level
  if(was===enabled()&&!changed&&!due)return
  if(was&&!enabled()){
   pausedAt=t
   cancel()
   release(outgoing);outgoing=null
   if(current){
    current.offset+=t-current.started
    release(current)
    if(current.offset>=current.buffer.duration)current=null
   }
  }else if(!was&&enabled()){
   if(restUntil)restUntil+=t-pausedAt
   if(current&&current.season===season)play(current,.65)
   else current=null
  }
  if(!enabled())label()
  tick()
 }
 function next(){
  if(!enabled()||outgoing||pending&&!restUntil)return
  restUntil=0
  skip=true
  tick()
 }
 return {update,next}
}

// Un seul mouvement pour les quatre plans. L’horloge de la caméra permet de
// reprendre au bon endroit, même en cas de chargement tardif ou de veille.
export function flightMusic(ctx,output,url){
 const seasons=ctx.createGain()
 seasons.connect(output)
 let buffer,loading,node,flight,finished,level,cue,source=url
 function prepare(next=source){
  if(source!==next){
   stop(false)
   source=next;buffer=loading=finished=null
  }
  if(!loading)loading=fetch(next).then(r=>{
   if(!r.ok)throw Error(r.status)
   return r.arrayBuffer()
  }).then(bytes=>ctx.decodeAudioData(bytes)).then(decoded=>{if(source===next)buffer=decoded})
   .catch(()=>{console.warn('Musique du survol indisponible')})
 }
 function stop(immediate){
  if(!node)return
  const t=ctx.currentTime
  cue.gain.setTargetAtTime(0,t,.14)
  node.stop(immediate?t:t+.76)
  node=null
  seasons.gain.setTargetAtTime(1,t,immediate ? .06 : 1.04)
 }
 function update(trip,volume){
  if(trip!==flight)finished=null
  if(trip!==flight||!volume)stop(!volume)
  flight=trip
  if(!trip||!volume||trip===finished)return
  prepare()
  if(!buffer||trip.elapsed>=buffer.duration)return
  if(!node){
   const t=ctx.currentTime
   cue=ctx.createGain()
   cue.connect(output)
   node=ctx.createBufferSource()
   const gain=cue,playing=node
   node.onended=()=>{
    gain.disconnect()
    if(node!==playing)return
    finished=trip
    node=null
    seasons.gain.setTargetAtTime(1,ctx.currentTime,1.04)
   }
   node.buffer=buffer
   node.connect(cue)
   seasons.gain.setTargetAtTime(0,t,.39)
   cue.gain.setValueAtTime(0,t)
   level=-1
   node.start(t,trip.elapsed)
  }
  if(level!==volume){
   level=volume
   cue.gain.setTargetAtTime(level,ctx.currentTime,.32)
  }
 }
 return {seasons,prepare,update}
}

// Un thème par entrée dans la région. La traversée suspend la lecture et
// le débarquement reprend la phrase en cours. Les saisons restent indépendantes.
export function regionalMusic(ctx,output,url,display){
 const seasons=ctx.createGain()
 seasons.connect(output)
 let current,lastArea,volume=0,crossing=false
 function release(track,instant=false){
  if(!track?.node)return
  const t=ctx.currentTime,node=track.node,gain=track.gain
  track.offset+=t-track.started
  track.node=null
  gain.gain.setTargetAtTime(0,t,.15)
  node.stop(instant?t:t+.85)
 }
 function stop(instant=false){
  if(!current)return
  current.controller.abort()
  release(current,instant)
  current=null
  seasons.gain.setTargetAtTime(1,ctx.currentTime,instant ? .03 : .59)
  display(null)
 }
 function play(){
  const track=current
  if(!track?.buffer||track.node||crossing)return
  if(track.offset>=track.buffer.duration)return stop()
  const t=ctx.currentTime,node=ctx.createBufferSource(),gain=ctx.createGain()
  node.buffer=track.buffer
  node.connect(gain);gain.connect(output)
  gain.gain.setValueAtTime(0,t)
  gain.gain.setTargetAtTime(volume,t,.37)
  seasons.gain.setTargetAtTime(0,t,.21)
  Object.assign(track,{node,gain,started:t})
  node.onended=()=>{
   node.disconnect();gain.disconnect()
   if(current===track&&track.node===node){track.node=null;stop()}
  }
  node.start(t,track.offset)
 }
 async function start(area,preview){
  stop()
  if(!volume)return
  const controller=new AbortController(),track={area,preview,controller,offset:0}
  current=track
  display(track)
  try{
   const r=await fetch(url(area),{signal:controller.signal})
   if(!r.ok)throw Error(r.status)
   const bytes=await r.arrayBuffer()
   if(current!==track)return
   track.buffer=await ctx.decodeAudioData(bytes)
   if(current===track)play()
  }catch{
   if(current===track){stop();console.warn('Thème régional indisponible',area)}
  }
 }
 function update(area,level,sailing,enabled){
  const entered=area&&area!==lastArea
  lastArea=area
  if(!level||current&&!current.preview&&(!enabled||area===null))stop(!level)
  if(level!==volume&&current?.node)current.gain.gain.setTargetAtTime(level,ctx.currentTime,.25)
  volume=level
  if(crossing!==sailing){
   crossing=sailing
   if(crossing)release(current)
   else play()
  }
  if(entered&&enabled&&!current?.preview)start(area,false)
 }
 return {seasons,update,stop,preview(area){
  if(current?.preview&&current.area===area)stop()
  else start(area,true)
 },endPreview(){if(current?.preview)stop()}}
}
