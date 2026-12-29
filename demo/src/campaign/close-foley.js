// Courtes prises de terrain, au tempo du geste et à la vitesse de la prise.
// Nom du fichier dans la banque, gain, délai entre deux gestes similaires.
const gestures={
 bamboo:['seed_leaf',.19,12],
 eaves:['shoal',.17,6],
 wetLeaf:['seed_leaf',.14,8],
 walk:['fauna_leave',.32,7],
 porch:['brinde_shutter',.33,9],
 line:['seed_drop',.31,5],
 moor:['sail',.26,12],
 basket:['tile_place_3',.21,6],
 axle:['brinde_chest',.20,7],
 load:['tile_place_2',.21,7]
}

export function hearing(x,z,view){
 const {cx,cz,width,yaw}=view
 const u=x-cx,v=z-cz,range=Math.hypot(u,v)
 const scale=Math.min(1,Math.max(0,(7-width)/4))
 const gain=scale*scale*Math.max(0,1-(range/Math.min(3,width*.64))**2)**2
 return {gain,pan:.61*Math.tanh((u*Math.cos(yaw)-v*Math.sin(yaw))*3/width)}
}

// Un seul geste au premier plan. Pas d’empilement sur une place très dense.
export function closeFoley(ctx,bus,bank,clips){
 let active=null,next=0,take=0
 const again=new Map()
 function stop(){
  if(active){active.stop();active=null}
 }
 function play(id,x,z,view){
  const time=ctx.currentTime
  if(!view.volume||time<next||time<(again.get(id)||0))return false
  const [name,level,gap]=gestures[id],buffer=bank[name]
  if(!buffer)return false
  const {gain,pan}=hearing(x,z,view)
  const amount=level*gain*view.volume
  if(amount<.005)return false
  const source=ctx.createBufferSource(),amp=ctx.createGain(),stereo=ctx.createStereoPanner?.()
  source.buffer=buffer
  source.connect(amp)
  amp.gain.value=amount
  if(stereo){stereo.pan.value=pan;amp.connect(stereo);stereo.connect(bus)}
  else amp.connect(bus)
  const length=buffer.duration/(clips[name].variants||1)
  const offset=(take++%(clips[name].variants||1))*length
  source.onended=()=>{
   source.disconnect();amp.disconnect();stereo?.disconnect()
   if(active===source)active=null
  }
  source.start(time,offset,length)
  active=source
  again.set(id,time+gap)
  next=time+length+1.35
  return true
 }
 return {play,stop}
}
