// Un débit par source, conservé d'une pose à la suivante. Intégrer la vitesse
// (et non multiplier le temps courant) évite les sauts de phase sous l'averse.
export function catchment(){
 let board,previous=new Map()
 return current=>{
  const prior=board===current?previous:null
  board=current
  previous=new Map()
  return (key,now)=>{
   const state=prior?.get(key)||{last:now,offset:0,volume:0}
   previous.set(key,state)
   const flow={value:state.volume},advance={value:state.offset}
   function tick(time,rain){
    const dt=Math.max(0,Math.min(.5,time-state.last))
    state.last=time
    state.volume+=(rain-state.volume)*(1-Math.exp(-dt/(rain>state.volume?2.9:8.6)))
    flow.value=state.volume
    state.offset+=dt*.64*state.volume
    advance.value=state.offset
   }
   return {flow,advance,tick}
  }
 }
}
