const clamp=x=>Math.max(0,Math.min(1,x))
// Fréquences de présence des gouttes et petite part des premières réflexions.
// Les surfaces se croisent selon la position du regard, sans saut sur les bords.
const materials=[
 [1120,2.4], [5100,2.7], [1900,3.8], [3200,-1.4], [6800,2.6], [2850,1.4],
 [1250,1.1], [5500,2.1], [900,1.6], [4400,.7], [4700,2], [2900,-1.3]
]
export function acoustics(tiles,{x,z,width,season,snow=0,rain=0}){
 const focus=clamp((10-width)/6)
 let freq=0,gain=0,echo=0,sum=0
 if(focus>0)for(const t of tiles){
  const d=(t.x-x)**2+(t.z-z)**2
  if(d>=12)continue
  const w=(1-d/12)**3
  const [hz,db]=materials[t.f]||[3000,0]
  freq+=hz*w;gain+=db*w;sum+=w
  if(t.ravine||t.canyon?.length)echo+=w
  else if(t.f===0)echo+=w*.41
 }
 const blend=focus/Math.max(.18,sum)
 const winter=Math.max(snow,season===3?.69:0)
 return {
  cutoff:17300-11000*winter,
  tone:sum?freq/sum:3000,
  presence:rain*blend*gain,
  bounce:.165*echo*blend*(1-.63*winter)
 }
}

// Une seule réflexion filtrée à travers le défilé. Pas de convolution, ni
// boucle de rétroaction. Les morceaux et les commandes gardent leur netteté.
export function acousticSpace(ctx,output){
 const input=ctx.createBiquadFilter(),colour=ctx.createBiquadFilter()
 input.type='lowpass';input.Q.value=-3;input.frequency.value=17300
 colour.type='peaking';colour.Q.value=.79;colour.gain.value=0
 input.connect(colour);colour.connect(output)
 let rebound
 const scheduled=new Map()
 function update(profile){
  const t=ctx.currentTime
  const move=(v,value)=>{
   if(scheduled.get(v)===value)return
   scheduled.set(v,value)
   v.setTargetAtTime(value,t,.3)
  }
  move(input.frequency,profile.cutoff)
  move(colour.frequency,profile.tone)
  move(colour.gain,profile.presence)
  if(profile.bounce>.001&&!rebound){
   const back=ctx.createDelay(.18),stone=ctx.createBiquadFilter()
   back.delayTime.value=.117
   stone.type='lowpass';stone.frequency.value=2980;stone.Q.value=-3
   rebound=ctx.createGain();rebound.gain.value=0
   colour.connect(back);back.connect(stone);stone.connect(rebound);rebound.connect(output)
  }
  if(rebound)move(rebound.gain,profile.bounce)
 }
 return {input,update}
}
