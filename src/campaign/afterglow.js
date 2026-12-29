// De rares variations des scènes existantes. Aucune entrée dans le carnet,
// aucune récompense, aucun tirage enregistré dans la partie.
function ease(x){
 const t=Math.max(0,Math.min(1,x))
 return t*t*(3-2*t)
}
export function wonder(){
 const out={blossom:0,flies:0,plankton:0,halo:0,sap:0,cloud:0,spray:0}
 let owner,kind,start,next=0
 function tick(time,id,season,night,w,wet,land,blocked,event){
  if(kind)out[kind]=0
  if(owner!==id){
   owner=id
   kind=null
   next=time+27+(id*17)%31
  }
  if(blocked){
   kind=null
   next=Math.max(next,time+8)
   return out
  }
  const mild=1-ease((Math.max(w.storm,w.rain,w.snow)-.07)/.31)
  if(kind&&time-start>=19)kind=null
  if(!kind&&!event&&mild>.89&&time>=next){
   const choices=[]
   if(night>.71){
    if(land.roots)choices.push('sap')
    if(season===3&&w.cloud<.53)choices.push('halo')
    if(season===1&&land.flies)choices.push('flies')
    if(season!==3&&land.boats)choices.push('plankton')
   }else if(night<.27){
    if(season===0&&land.blossom)choices.push('blossom')
    if(season!==3&&land.springs&&w.cloud<.51&&wet>.07)choices.push('spray')
    if(land.valley&&w.haze>.12)choices.push('cloud')
   }
   const seed=id*73+season*97+Math.floor(time/11)*139
   kind=choices.length?choices[seed%choices.length]:null
   start=time
   next=time+(kind?86+seed%37:11)
  }
  if(kind){
   const age=time-start
   const dark=kind==='sap'||kind==='flies'||kind==='plankton'||kind==='halo'
   const light=dark?ease((night-.32)/.54):1-ease((night-.18)/.5)
   const visible=kind==='halo'||kind==='spray'?1-ease((w.cloud-.51)/.32):1
   out[kind]=ease(age/4)*ease((19-age)/5)*mild*light*visible*(1-(event?.opacity||0))
  }
  return out
 }
 return {out,tick}
}
