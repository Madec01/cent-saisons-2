// Diagnostic injecté dans le module du jeu par le lanceur de tests.
window.check=()=>{
 const expect=(pass,msg)=>{if(!pass)throw Error(msg)}
 let direction=()=>sun.position.clone().normalize()
 let values=()=>[...Object.values(weatherNow),sun.intensity,sky.intensity,night.value,blush.value,sunSide.value]
 let largest=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])))
 let report=[]
 paused=false
 $('weather').value='auto'
 for(season=0;season<4;season++){
  let maxAngle=0,maxStep=0,stops=0
  solar=0;light(0);light(10)
  let a=direction(),b=values()
  for(let f=1;f<=4800;f++){
   solar=f*.005%24;light(1/30)
   const d=a.distanceTo(direction())
   maxAngle=max(maxAngle,a.angleTo(direction())*180/PI)
   maxStep=max(maxStep,largest(b,values()))
   if(d<1e-10)stops++
   a=direction();b=values()
  }
  expect(maxAngle<.4&&maxStep<.04&&stops===0,'saut ou arrêt '+[season,maxAngle,maxStep,stops])
  report.push({season,maxAngle,maxStep,stops})
 }
 season=1;solar=13;light(10)
 function switchTo(value){
  const before=values()
  $('weather').value=value;light()
  expect(largest(before,values())<1e-8,'saut '+value)
 }
 switchTo('clear');light(6)
 switchTo('rain');light(1)
 expect(weatherNow.cloud>0&&weatherNow.rain===0,'précipitation prématurée')
 light(2)
 expect(weatherNow.rain>0&&weatherNow.rain<1,'début pluie')
 switchTo('snow');light(2);atmosphere()
 expect(snow.visible&&rain.visible,'croisement')
 switchTo('fog');light(2)
 switchTo('clear');light(5)
 expect(!front&&haze.value<.00001&&cloud.value<.00001,'retour au calme')
 switchTo('auto');light(9)
 expect(!front,'météo auto')
 paused=true
 $('weather').value='rain';light()
 expect(weatherNow.rain===1,'pause')
 $('direct').value=0;$('direct').oninput();expect(sun.intensity===0,'soleil')
 $('dark').click();$('lamps').value=0;$('lamps').oninput();expect(lampPower.value===0,'lanternes')
 $('natural').click();expect(lamps.value===.52&&direct.value===.78&&solar===9,'reset')
 return report
}
