// Les horaires se lisent sur le soleil local, sans minuteur ni état de partie.
// Les pêcheurs achèvent leur boucle quand le temps se couvre.
const {min,max,sin,PI}=Math
function ease(t){
 const u=max(0,min(1,t))
 return u*u*(3-2*u)
}
export function activity(hour,rise,set,storm,rain,season,rank=0){
 const day=ease((hour-rise+.4)/1.1)*ease((set-hour+.52)/1.15)
 const shelter=ease((storm-.06)/.44)
 const midday=ease((hour-11.9)/.75)*ease((14.35-hour)/1.05)
 const evening=ease((hour-set+1.3)/.93)*ease((set+1.24-hour)/.99)
 const fair=day*(1-shelter)*(1-.67*rain)
 return {
  port:fair*(.76+.04*rank),
  market:fair*(1-midday*(season===1?.59:.21)),
  dusk:evening*(1-shelter)*(1-rain),
  harvest:fair*(season===2?1:season===3?0:.61)*(1-midday*.44)
 }
}
export function watch(time,period){
 const u=(time%period+period)%period
 // Un geste de salut au départ, un second pour recevoir le panier au retour.
 return {depart:1-ease((u-1.6)/2.3),dock:ease((u-period+6.6)/2.9),
  load:ease((u-period+3.1)/1.05),wave:sin(6*u)*ease(u/.47)*(1-ease((u-2.2)/1.5))}
}
export function harbourPeriod(region,second){
 return (second?29:23)+({north:0,opal:-2,wind:2,gorges:4}[region]||0)
}

// Les salutations sont décalées. En fin de conversation, le premier
// salue de la tête pendant que l’autre répond.
export function greeting(time,reply,chat){
 const u=time-(reply?(chat?.97:.42):.12)
 const wave=sin(PI*max(0,min(1,u/(chat?1.06:.84))))
 const nod=sin(PI*max(0,min(1,(time-(reply?.28:chat?1.44:.94))/.48)))
 return {arm:wave*(1.46+.33*sin(15*u)),nod:.29*nod-.064*wave}
}

// Une réaction par passage, avec un retard propre à chacun.
export function glance(event,delay){
 if(!event||event.opacity<=0||event.name==='calf')return 0
 const brief=event.name==='meteor'
 const t=event.age-(brief?.42:2.35)*delay
 return event.opacity*ease(t/.58)*(1-ease((t-(brief?1.69:3.76))/1.28))
}

// Les petits suivent le sillage réellement parcouru. Une courbe dans le
// courant ne doit pas les transporter sur la berge lors d’un demi-tour.
export function wakePath(){
 const points=[]
 return (pos,yaw)=>{
  const head=points[0]
  if(head&&Math.hypot(pos.x-head.x,pos.z-head.z)>.46)points.length=0
  if(!points.length||Math.hypot(pos.x-head.x,pos.z-head.z)>.024){
   points.unshift({x:pos.x,z:pos.z,yaw})
   if(points.length>22)points.pop()
  }
  return points
 }
}
