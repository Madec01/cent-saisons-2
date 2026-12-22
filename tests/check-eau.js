window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const tally=[]
 paused=true
 for(const i of [35,43,5,40]){
  $('season').selectedIndex=0;$('preset').selectedIndex=i;start(true)
  for(const t of tileList.filter(t=>t.f===7||t.f===4)){
   const b=t.bank,uv=b.geo.attributes.uv
   let count=0
   for(let j=b.start/3;j<b.end/3;j++){
    if(uv.getX(j)>-.5)continue
    count++
    check(uv.getX(j)>=-2&&uv.getX(j)<=-1&&uv.getY(j)>=0&&uv.getY(j)<=1,'profondeur')
   }
   check(count>0,'surface '+i)
   if(t.f!==7)continue
   let n=0,wet=0
   for(let a=-40;a<=40;a++)for(let d=-40;d<=40;d++){
    const x=a/20,z=d/20
    if(margin(x,z)<.06)continue
    n++
    if(t.H(t.x+x,t.z+z)<-.008&&t.water(t.x+x,t.z+z)<0)wet++
   }
   tally.push(wet/n)
   for(const v of t.channels415){
    const x=(t.x+v.x)/2,z=(t.z+v.z)/2
    check(abs(reeds415(t,x,z)-reeds415(v,x,z))<.001,'raccord')
   }
  }
 }
 const mean=tally.reduce((a,b)=>a+b)/tally.length
 check(mean>.1&&mean<.37,'surface en eau '+tally)
 const original=score,at=clock
 paused=false
 for(season=0;season<4;season++){
  $('weather').value='clear';autoSun=false
  solar=sets415[season]-.05;light()
  check(!canDawn415(),'fin du jour')
  solar=sets415[season]+.35;light();startDawn415()
  let maxDelta=0,n=0,nightSeen=false
  while(dawn415&&n++<260){
   const before=night.value,hour=solar
   timeOfDay415(1/30);light(1/30)
   check((solar-hour+24)%24<.13,'saut de l’heure')
   maxDelta=max(abs(night.value-before),maxDelta)
   if(night.value>.99)nightSeen=true
  }
  check(nightSeen&&maxDelta<.075&&abs(solar-rises415[season]-.42)<.001&&n>=239&&n<=242,'transition '+[n,maxDelta,season])
  solar=rises415[season]-.26;startDawn415()
  for(let i=0;i<60;i++)timeOfDay415(1/30)
  check(!dawn415&&solar>rises415[season]&&solar<rises415[season]+1,'fin de nuit')
 }
 season=0;solar=22;nightMode415='auto';autoSun=true;timeOfDay415(.03)
 check(dawn415,'mode automatique')
 cancelDawn415();nightMode415='normal';timeOfDay415(.03)
 check(!dawn415&&clock===at&&score===original,'horloges indépendantes')
 return {tally}
}
