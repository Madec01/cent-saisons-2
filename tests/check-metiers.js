window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const scenes={},seen=new Set()
 const pick=s=>workers38.find(v=>v.title.startsWith(s))?.target
 function test(i,s=1,h=12){
  finishPose();finishSeason();paused=true;clock=0;farmRest=0;solar=h
  $('weather').value='clear';$('preset').selectedIndex=i;$('season').selectedIndex=s;start(true)
  paused=false
  scenes[i]=workers38.map(v=>v.title)
  for(const name of scenes[i])seen.add(name)
 }
 function advance(seconds){
  for(let i=0;i<Math.round(seconds*20);i++){
   const dt=.05;clock+=dt
   if(night.value>.7||weatherNow.rain>.7)farmRest+=dt
   moveLife(dt);for(let a of fauna)a.update(clock,dt);tick33()
  }
  for(const node of [theatre,live]){
   node.updateMatrixWorld()
   node.traverse(m=>check(m.matrixWorld.elements.every(Number.isFinite),'matrice '+m.name))
  }
 }
 test(41,2)
 const hand=hands33.find(h=>h.row.t.crop36==='vigne')
 check(hand&&hand.rig.fruit.length===12&&pick('Cueillette')&&pick('Inspection'),'automne')
 advance(1.05);let angle=hand.rig.arms[1].rotation.x
 advance(.55);check(abs(hand.rig.arms[1].rotation.x-angle)>.04,'prise')
 const pos=hand.root.position.clone()
 weatherNow.rain=.95;advance(2)
 check(!pick('Inspection').visible&&hand.root.scale.x<.05&&hand.root.position.distanceTo(pos)<.00001,'pluie')
 weatherNow.rain=0;advance(3)
 check(pick('Inspection').visible&&hand.root.position.distanceTo(pos)>.02,'reprise')
 clock+=hand.harvestTime*.55;tick33()
 const priorScore=score,priorBoard=board
 check(hand.rig.fruit.filter(m=>m.visible).length>=6,'hotte')
 clock+=hand.period+2;tick33();check(hand.finished,'fin vendanges');replayJob38(hand);check(board===priorBoard&&score===priorScore&&!hand.finished&&hand.rig.fruit.every(v=>!v.visible),'revoir sans réinitialiser')
 test(42)
 for(let s of ['Bouquets','Pêche','Jour de','Moisson','Trajet','Le chat','Le chien','Livraison','Coupe du bois'])check(pick(s),s)
 const cart=pick('Livraison'),trip=pick('Trajet'),home=trip.position.clone()
 advance(1);const p=cart.position.clone()
 advance(4);check(cart.position.distanceTo(p)>.35,'roulage')
 solar=sets415[season]-1;light();advance(.2);check(trip.position.distanceTo(home)>.43,'retour')
 solar=23;light();advance(.25)
 check(cart.scale.x<.01&&!pick('Pêche').visible&&!pick('Jour de marché').visible,'nuit')
 solar=11;light();advance(.25);check(cart.scale.x>.95,'matin')
 test(43,0)
 const herd=fauna.filter(a=>a.s==='sheep'),frog=fauna.find(a=>a.dive38)
 check(herd.length===10&&pick('Le berger')&&frog,'troupeau et mare')
 const deer=pick('Chevreuil')
 check(deer&&!deer.visible,'midi')
 const origin=herd.map(v=>v.body.position.clone())
 advance(2.7);check(frog.body.position.y>.083,'saut')
 advance(1.2);check(frog.body.position.y<0,'plongeon')
 advance(4);check(frog.body.position.y>0,'remontée')
 check(herd.filter((m,j)=>m.body.position.distanceTo(origin[j])>.14).length>5,'pâture')
 solar=19.4;light();advance(.2);check(deer.visible,'crépuscule')
 solar=23;light();advance(15)
 check(!deer.visible&&herd.every(a=>groundAt(a.x,a.z)?.f===11),'repos et enclos')
 for(let [m,s] of [[30,1],[31,2],[32,0],[35,0],[23,1],[26,1],[41,3],[42,0],[38,2],[27,1]]){
  test(m,s);advance(1.3)
 }
 test(32,2)
 check(seen.has('Au potager')&&seen.has('Plantation des légumes')&&seen.has('Récolte des légumes'),'autres travaux')
 return {subjects:[...seen],herd:herd.length}
}
