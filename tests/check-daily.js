window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const labels=['La lessive','Sur le banc','À la terrasse','Jeu de ballon','Dans la basse-cour','Livraison au marché','Les volets']
 const find=title=>views.find(v=>v.title===title)?.target
 const visible=title=>find(title)?.visible&&find(title).scale.x>.05
 paused=false;autoSun=false;finishPose();finishSeason()
 clock=0;night.value=weatherNow.rain=0;tick33()
 for(const label of labels){
  check(visible(label),label)
  $('life33').onclick();$('activity38').onclick()
  const b=[...$('discover33').children].find(b=>b.textContent===label)
  check(b,'Accès à '+label);b.click();tick33()
  check(follow.title===label&&Number.isFinite(cx+cy+cz+yaw),'suivi '+label)
 }
 const leaves=theatre.getObjectByName('Volets')
 check(leaves.count===homes.length*4&&leaves.instanceColor.array.every(Number.isFinite),'battants')
 const open=leaves.instanceMatrix.array.slice()
 let cloth
 theatre.traverse(m=>{if(m.userData.fabric311)cloth=m})
 const before=cloth.geometry.attributes.position.array.slice()
 const courier=find(labels[5]),start=courier.position.clone()
 clock+=.62;tick33()
 check(courier.position.distanceTo(start)>.01,'marche')
 check(before.some((u,i)=>u!==cloth.geometry.attributes.position.array[i]),'vent')
 weatherNow.rain=1;tick33()
 check(!cloth.parent.visible&&!visible(labels[4]),'averse')
 weatherNow.rain=0;night.value=.37;tick33()
 const different=()=>leaves.instanceMatrix.array.reduce((n,x,i)=>n+(i%64===0&&Math.abs(open[i]-x)>.00001),0)
 const halfway=different()
 night.value=1;tick33()
 check(halfway>0&&halfway<different(),'fermeture échelonnée')
 check(visible(labels[6])&&!labels.slice(0,6).some(visible),'nuit')
 night.value=0;tick33()
 check(!different()&&cloth.parent.visible,'matin')
 let disposed=false
 cloth.geometry.addEventListener('dispose',()=>disposed=true)
 $('season').selectedIndex=3;$('season').onchange()
 clock+=2;moveSeason();finishSeason();tick33()
 check(disposed&&!find(labels[0]),'hiver')
 return {activities:labels.length}
}
