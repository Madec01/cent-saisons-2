window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 let rivers=0,est=0,plants=new Set(),views35=[]
 function start35(i){
  $('season').selectedIndex=0;$('preset').selectedIndex=i;start(true)
 }
 function verify(){
  for(const body of waterMap.bodies){
   if(body.kind!=='river')continue
   rivers++
   const e=body.exit35
   if(!e)continue
   est++
   const t=tileList.find(t=>t.outlet===e)
   check(!tileList.some(a=>a.q===e.q&&a.r===e.r),'terrain à la sortie')
   check(t.H(e.x,e.z)<-.06,'barrage')
   for(let j=0;j<=32;j++){
    const f=j/32,s=e.bend*sin(f*PI)
    const x=t.x+(e.x-t.x)*f-e.dz*s,z=t.z+(e.z-t.z)*f+e.dx*s
    check(t.H(x,z)<-.06,'lit obstrué')
   }
   let data=ctx.getImageData(floor(768+e.x*48),floor(768+e.z*48),1,1).data
   check(data[1]>235,'mélange absent')
  }
 }
 paused=true;start35(26)
 let out=()=>waterMap.get('1,0').exit35
 verify()
 check(out()?.q===2&&out()?.r===0,'ouverture sur terrain disponible')
 choice=3;ghost={q:2,r:0};draw();verify()
 check(out()?.q===1&&out()?.r===1,'déplacement sur le flanc')
 $('place').onclick();check(out()?.r===1,'confirmation')
 choice=3;ghost={q:1,r:1};draw();check(!out(),'cours encerclé')
 $('place').onclick();check(!out(),'fermeture confirmée')
 $('undo').onclick();check(out()?.r===1,'annulation')
 $('undo').onclick();check(out()?.q===2&&out()?.r===0,'restauration')
 for(let i of [5,8,12,14,15,20,21,26,27,28,29]){
  start35(i);verify()
  if(i===8)check(!waterMap.bodies.some(b=>b.exit35),'étang isolé')
  for(let m of world.children)if(m.name.startsWith('Bois35'))plants.add(m.name.slice(6))
  if(i>=26)views35.push([i,views.map(v=>v.title).slice(0,7)])
 }
 check(plants.size===12,'essences '+[...plants].join(','))
 check(larch35[0].size===1,'printemps')
 paused=false;$('season').selectedIndex=3;$('season').onchange()
 clock+=1.75;moveSeason();check(larch35[0].size>0&&larch35[0].size<1,'mélèze en transition')
 finishSeason();check(larch35[0].size===0,'mélèze en hiver')
 return {rivers,est,essences:[...plants],views35}
}
