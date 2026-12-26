// Les plans sont repérés en secondes sur la même horloge que le son.
// Les changements de saison traversent une seule géométrie, même après une pause.
export const duration=63
const clamp=v=>Math.min(1,Math.max(0,v))
export function ease(t,a,b){
 const u=clamp((t-a)/(b-a))
 return u*u*(3-2*u)
}
export function memoryFrame(t,aspect,reduced){
 const summer=ease(t,10.6,13),fall=ease(t,14.4,17),ice=ease(t,18.3,21)
 const thaw=ease(t,22.4,25.3),tide=ease(t,26.8,34.4)
 const season=t<10.6?0:t<14.4?1:t<18.3?2:t<22.4?3:1
 const start=[0,t>=22.4?22.4:10.6,14.4,18.3][season]
 const day=ease(t,0,12),sunset=ease(t,13,21.5)
 const hour=6.49+6.6*day+4.96*sunset-4.1*thaw+6.9*tide
 const approach=ease(t,0,11.8),lift=ease(t,15,34)
 const pan=ease(t,5,20)
 const width=reduced?15:11.2-7.5*approach+14*lift
 return {season,start,hour,summer,fall,ice,thaw,tide,
  span:width*Math.max(1,aspect*1.52),
  cx:reduced?0:1.55*approach-1.42*pan,
  cz:reduced?0:4.7-1.87*approach-2.95*pan,
  yaw:reduced?.34:-.56+.83*approach+.72*pan+.53*lift,
  pitch:reduced?.73:.37+.116*approach+.665*lift,
  growth:1-.996*tide,life:1-ease(t,26.6,29.3)}
}
export function firstVoyage(data){
 return !data.prologue&&!Object.keys(data.runs).length&&!Object.keys(data.memories).length
}
