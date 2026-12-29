// Les plus prudents rentrent les premiers. Une brève trouée ne fait pas
// ressortir tout le monde entre deux rafales d'un même grain.
export function patience(temper,previous=-Infinity){
 let until=previous
 return {
  get until(){return until},
  check(time,rain,snow,storm){
   if(rain>.44+.29*temper||snow>.61+.28*temper||storm>.05+.18*temper){
    until=time+2.7+temper*4.4
   }else if(time<until&&(rain>.29||snow>.46))until=Math.max(time+1.5,until)
   return time<until
  }
 }
}

// Les bateaux terminent le trajet déjà reconnu navigable à allure soutenue,
// puis attendent au mouillage. Le déchargement lit la même horloge.
export function crossing(period,start,old){
 let then=start,time=old??start%period
 return (sec,retreat)=>{
  const dt=Math.max(0,sec-then)
  then=sec
  if(!retreat)time=(time+dt)%period
  else if(time>1.6&&time<period-3.4)time=Math.min(period-3.4,time+dt*1.72)
  return time
 }
}
