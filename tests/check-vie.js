window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const preset=(i,s=0)=>{
  $('season').selectedIndex=s;$('preset').selectedIndex=i;start(true);paused=false;clock=1.5;tick33()
 }
 preset(23,1)
 check(fleet.length>0&&birds33.length,'bateaux et oiseaux')
 for(let ship of fleet){
  for(let i=0;i<100;i++)check(ship.safe(ship.route(i/100)),'trajet')
  let a=ship.pathAt(0),b=ship.pathAt(ship.period),c=ship.pathAt(ship.period*.47)
  check(hypot(a.x-b.x,a.z-b.z)<.001&&hypot(a.x-c.x,a.z-c.z)>.5,'retour au port')
 }
 let bird=birds33[0]
 clock=.1;tick33()
 check(abs(bird.root.position.y-bird.a.y)<.001,'repos sur la cime')
 clock=.7+bird.duration*.5;tick33()
 check(abs(bird.root.scale.x-.60)<.01,'taille oiseau')
 check(bird.root.position.y>bird.a.y+.3,'survol')
 clock=.7+bird.duration;tick33()
 check(abs(bird.root.position.y-bird.b.y)<.001,'atterrissage')
 const ships=fleet.length
 preset(24,1);check(hands33.length>0,'moisson')
 let worker=hands33[0];clock=worker.row.t.farmStart+worker.duration*.61;tick33()
 const lanes=worker.row.lanes
 check(lanes.length>=3,'rangs multiples')
 let prev
 for(let k=0;k<lanes.length;k++){
  clock=worker.row.t.farmStart+worker.leg*k+worker.duration*.61;tick33()
  check(worker.lane===k,'virage')
  const pos=worker.root.position
  if(prev)check(hypot(pos.x-prev.x,pos.z-prev.z)>.17,'changement de rang')
  prev=pos.clone()
  for(let n=0;n<lanes.length;n++){
   const plants=lanes[n].plants
   check(plants.length>=3,'épis par rang')
   for(const p of plants){
    const value=p.attr.getX(p.index)
    if(n<k||n===k&&p.u<.3)check(value<.25,'coupe')
    if(n>k||n===k&&p.u>.85)check(value>.99,'zone intacte')
   }
  }
 }
 clock=worker.row.t.farmStart+worker.period+21;tick33()
 check(lanes.every(l=>l.plants.every(p=>p.attr.getX(p.index)<.25)),'coupe persistante')
 let workers=hands33.length
 preset(25)
 check(pollinators.length>=2,'pollinisateurs')
 let insects=pollinators.length
 $('life33').onclick()
 $('land38').onclick()
 let item=[...$('discover33').children].find(b=>b.textContent.includes('Papillons'))
 item.onclick();check(follow&&!shown,'suivi');fit();check(!follow,'fin suivi')
 preset(25,2)
 check(!pollinators.length&&views.some(v=>v.title.startsWith('Feuilles')),'automne')
 preset(21)
 check(springs.length===1,'source')
 const p=springs[0];cx=p.x;cz=p.z;span=3;solar=13;light();tick33()
 const near=mixLevels(2).stream
 cx+=14;check(near>0&&!mixLevels(2).stream,'distance')
 cx=p.x;solar=23;light();tick33()
 check(night.value>.95&&froth.color.b<.15&&rapids.children[0].material.uniforms.day.value>.95,'nuit')
 check(mixLevels(44).stream>.05&&mixLevels(44).stream<.12,'rivière audible en gros plan même entre les fenêtres')
 span=22
 const far=mixLevels(2)
 cx+=14
 const moved=mixLevels(2)
 for(const id of new Set([...Object.keys(far),...Object.keys(moved)])){
  check((far[id]||0)===(moved[id]||0),'fond stable au déplacement '+id)
 }
 cx=p.x
 let silence=0,peak=0
 for(let j=0;j<600;j++){
  const m=mixLevels(j/5)
  check(!m.stream&&!m.sea&&!m.harbour&&!m.lake&&!m.village&&!m.herd,'détail en vue générale')
  check(Object.entries(m).filter(([id,v])=>!themes.includes(id)&&v>0).length<=2,'superposition')
  let sound=Object.entries(m).reduce((s,[id,v])=>s+(themes.includes(id)?0:v),0)
  if(sound===0)silence++
  peak=max(peak,sound)
 }
 check(silence>60&&peak>.01&&peak<.06,'respiration sonore')
 paused=true;check(mixLevels(2).stream===0,'pause')
 $('ambience').value=0;paused=false;check(!mixLevels(2).stream,'ambiance coupée')
 let now=10000
 for(let i=0;i<80;i++)adapt34(now+=50)
 check(tier34==='lean','baisse automatique')
 for(let i=0;i<840;i++)adapt34(now+=16)
 check(tier34==='normal','retour équilibré')
 $('quality34').value='rich';$('quality34').onchange()
 for(let i=0;i<160;i++)adapt34(now+=55)
 check(tier34==='rich','priorité manuelle')
 return {ships,workers,rangs:lanes.length,duree:worker.duration,insects,silence,peak}
}
