// Le rendez-vous reprend les fenêtres de présence du bestiaire, y compris
// celles qui traversent minuit. Il ne fait jamais avancer la file de graines.
const seasons=['printemps','été','automne','hiver']
const moments={
 dawn:['l’aube','à l’aube'],am:['le matin','le matin'],day:['le jour','en journée'],
 sun:['midi','à midi'],pm:['l’après-midi','l’après-midi'],dusk:['le crépuscule','au crépuscule'],night:['la nuit','la nuit']
}
export function rendezvous(sp,test,{season,hour,ended}){
 if(test.ready||!test.checks[0].ok)return {}
 const [label,when]=moments[sp.when]
 const inSeason=sp.times.includes(season)
 const target=[0,1,2,3].map(d=>(season+d)%4).find(i=>sp.times.includes(i))
 const timeOK=test.checks.at(-1).ok
 const destination=seasons[target]
 const hours=sp.start+' h – '+sp.end+' h'
 const timing=inSeason?
  'Le refuge est prêt. '+(sp.when==='dusk'?'Il manque les dernières lueurs du jour':'Rendez-vous '+when)+' · '+hours+'.':
  'Le refuge est prêt. '+sp.range+', '+when+' · '+hours+'.'
 if(!ended)return {timing}
 const action=inSeason?'Attendre '+label:'Rejoindre '+(target?'l’':'le ')+destination
 // Rester dans la même lumière si seule la saison manque.
 const to=timeOK?hour:(sp.start+((sp.end-sp.start+24)%24)/2)%24
 return {timing,wait:{label:action,message:timing,season:target,hour:to}}
}
