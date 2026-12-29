window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 function test(i){
  paused=true;solar=12;clock=1.5
  $('weather').value='clear';$('season').selectedIndex=1;$('preset').selectedIndex=i
  start(true);paused=false;tick33()
 }
 function squallAt(storm){
  weatherNow.storm=weatherNow.rain=storm
  tick33();atmosphere()
 }
 test(23)
 const boat=fleet[0].hull.children[0],roll=boat.rotation.z,gust=gustAt(1,1,clock)
 check(birds33.some(b=>b.root.visible)&&posts.length,'port habité')
 squallAt(.51)
 check(birds33.some(b=>b.root.visible),'envol progressif')
 squallAt(1)
 check(birds33.every(b=>!b.root.visible),'oiseaux abrités')
 check(boat.rotation.z!==roll&&gustAt(1,1,clock)>gust&&squall.value===1,'roulis et bourrasques')
 check(posts.some(p=>abs(p.userData.lamp.rotation.z)>.03),'lampes')
 check(tracks.length,'habitants')
 for(let j=0;j<175;j++){
  const before=tracks.map(f=>f())
  moveLife(.05)
  tracks.forEach((f,i)=>{
   const p=f(),q=before[i]
   check(hypot(p.x-q.x,p.z-q.z)<.061,'saut sur la route')
  })
 }
 check(tracks.some(f=>f().indoors),'aucun habitant à l’abri')
 const first=fleet[0]
 for(let j=0;j<90;j++){clock+=.2;moveLife(.2);tick33()}
 check(first.hull.position.distanceTo(new T.Vector3(first.berth.x,-.032,first.berth.z))<.001,'bateau rentré')
 squallAt(0);moveLife(.05)
 check(tracks.some(f=>f().indoors)&&birds33.every(b=>b.root.visible),'attente sous les porches')
 check(posts.every(p=>!p.userData.lamp.rotation.z),'fin du vent')
 for(let j=0;j<60;j++){clock+=.2;moveLife(.2);tick33()}
 check(!tracks.some(f=>f().indoors),'sortie après le grain')
 check(hypot(first.hull.position.x-first.berth.x,first.hull.position.z-first.berth.z)>.1,'nouveau départ')
 test(34)
 const spray=theatre.getObjectByName('Déferlantes')
 check(spray&&!spray.visible,'écume inactive')
 squallAt(1)
 let count=0
 for(let j=0;j<70;j++){
  clock+=.07;tick33()
  check(spray.visible&&spray.count<=26*21&&spray.instanceMatrix.array.every(Number.isFinite),'embruns')
  count+=spray.count
 }
 check(count>0,'crêtes sur les récifs')
 squallAt(0)
 check(!spray.visible,'mer calme')
 test(38)
 const herd=fauna.filter(a=>a.s==='sheep'&&tileList.find(t=>t.q===a.q&&t.r===a.r)?.shed37)
 check(herd.length,'bergerie absente')
 const distance=()=>herd.reduce((sum,a)=>{
  const t=tileList.find(t=>t.q===a.q&&t.r===a.r)
  return sum+hypot(a.x-t.x+.57,a.z-t.z+.59)
 },0)
 const before=distance()
 squallAt(1)
 for(let j=0;j<190;j++){
  clock+=.05
  for(const a of herd){
   a.update(clock,.05)
   check(groundAt(a.x,a.z)?.f===11,'hors clôture')
  }
 }
 check(distance()<before,'troupeau à la bergerie')
}
