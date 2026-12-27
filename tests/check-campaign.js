window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const results=[]
 check(onMap&&campaign.limit===1&&$('archipelago').querySelectorAll('button:disabled').length===2,'accueil')
 $('campaignStart').click()
 check($('voyage').dataset.view==='world','carte mondiale')
 $('north').click()
 paused=true
 for(let id=1;id<=3;id++){
  document.querySelector('[data-island="'+id+'"]').click();$('begin').click()
  const g=campaign.game
  check(!onMap&&g.def.id===id&&g.board.cells===[28,33,44][id-1],'carte '+id)
  check(id!==3||monuments.some(a=>a.id==='Ruines'),'ruines')
  while(!g.ended){
   const t=targets[0]?.userData
   check(!!t,'case introuvable '+id+' / '+g.placements)
   const prev=g.score,previewed=g.preview(t.q,t.r)
   if(id===1&&g.placements===0){
    const original=tileList,mesh=world.children[0]
    const rect=cv.getBoundingClientRect()
    const pt=new T.Vector3(t.x,-.029,t.z).project(camera)
    const x=rect.left+rect.width*(1+pt.x)/2,y=rect.top+rect.height*(1-pt.y)/2
    // Le test sans rendu doit mettre à jour les matrices de la grille avant chaque clic.
    const click=time=>{grid.updateMatrixWorld(true);tap(x,y,time)}
    check(autoSun&&dayLength===90&&solar===8,'horloge par défaut')
    click(100)
    check(tileList===original&&world.children[0]===mesh&&ghost&&$('info').textContent.includes('Aperçu'),'aperçu sans reconstruction')
    check(reflections.uniforms.visionCount496.value===1&&!$('islandMenu').open,'reflet sur l’eau')
    for(const seconds of [180,90,45]){
     $('dayLength').value=seconds;$('dayLength').dispatchEvent(new Event('change'))
     const initial=solar
     for(let i=0;i<600;i++)timeOfDay415(seconds/1200)
     check(abs((solar-initial+24)%24-12)<.00001,'cycle solaire')
    }
    paused=true
    click(60100)
    check(g.placements===1,'confirmation après 60 s')
   }else if(id===1&&g.placements===7){
    const select=target=>{
     grid.updateMatrixWorld(true)
     const rect=cv.getBoundingClientRect(),pt=new T.Vector3(target.x,-.029,target.z).project(camera)
     tap(rect.left+rect.width*(1+pt.x)/2,rect.top+rect.height*(1-pt.y)/2)
    }
    const b=targets[1].userData
    select(t);select(b)
    check(g.placements===7&&ghost.q===b.q&&ghost.r===b.r,'changement de case')
    select(t);check(g.placements===7&&ghost?.q===t.q&&ghost?.r===t.r,'retour à la première case '+JSON.stringify({t,b,ghost}))
    check(reflections.uniforms.visionCount496.value===1,'reflet avant confirmation')
    paused=false;select(t)
    check(g.placements===8,'confirmation de la pose '+JSON.stringify({t,b,ghost}))
    check(drop&&!drop.piece&&drop.tile.q===t.q&&drop.tile.r===t.r,'pose depuis le reflet')
    clock+=.5;tickPose()
    check(!reflections.uniforms.visionCount496.value,'fin du reflet en animation réduite')
    finishPose();paused=true
   }else if(season===3&&g.inSeason+1===g.seasonLength){
    paused=false
    ghost=t;ui();$('place').click()
    check(season===0&&seasonFade?.source.season===3,'retour au printemps')
    for(const n of tileList)if(hypot(n.x-drop.center.x,n.z-drop.center.z)<3.5)
     check(seasonFade.ground.some(v=>v.attr===n.bank.geo.attributes.color&&v.start===n.bank.start),'fondu de la rive voisine')
    const bank=drop.tile.bank
    const fresh=seasonFade.ground.find(v=>v.attr===bank.geo.attributes.color&&v.start===bank.start)
    check(fresh&&fresh.prior.some((v,i)=>Math.abs(v-fresh.target[i])>.15),'palette hivernale sur la dernière tuile '+id)
    const {prior,target,attr,start}=fresh
    for(const elapsed of [.42,1.3,3.54]){
     clock=drop.start+elapsed;tickPose();moveSeason()
     const current=attr.array.subarray(start,start+prior.length)
     if(elapsed===.42)check(current.every((v,i)=>Math.abs(v-prior[i])<.00001),'neige de départ')
     if(elapsed===1.3)check(current.some((v,i)=>Math.abs(v-prior[i])>.01&&Math.abs(v-target[i])>.01),'fondu progressif')
     if(elapsed===3.54)check(current.every((v,i)=>Math.abs(v-target[i])<.00001),'printemps complet')
    }
    finishPose();finishSeason();paused=true
   }else{
    ghost=t;ui();$('place').click()
   }
   check(ghost===null&&lastTurn&&lastTurn.result.total===previewed.total,'aperçu')
   check(score===prev+lastTurn.extra+previewed.total,'score')
   check(!campaign.failed&&season===SEASONS.indexOf(g.season),'saison')
   if(g.placements>45)throw Error('trop de poses')
  }
  if(campaign.pending){
   check(!$('notebook').open&&!$('final').open,'aucune ouverture imposée')
   $('place').click()
   check($('notebook').open,'dernier choix accessible')
   $('closeBook').click()
   check(!$('final').open&&campaign.pending,'aucune décision implicite')
   $('place').click()
   $('settle').click()
  }
  check($('final').open&&campaign.data.plays[id]===1,'bilan')
  const saved=campaign.export(),initialYaw=yaw,hour=solar,terrain=tileList,originalSeason=season
  $('replayFlight').click()
  check(tour44&&!$('flight').hidden&&!$('final').open,'début du survol')
  for(const [t,s] of [[3.7,0],[4.5,1],[8,1],[9.1,2],[13,2],[13.5,3],[17.4,3],[22.6,0]]){
   moveTour(t-tour44.elapsed);light(.03)
   check(season===s&&terrain===tileList,'saison sans reconstruction '+t)
   if(t===17.4)check(night.value>.8&&thaw.value===0,'nuit hivernale')
  }
  check(abs(yaw-initialYaw-2*PI)<.00001&&$('flyScore').textContent===g.score+' pts','rotation et décompte')
  moveTour(1)
  check($('final').open&&!tour44&&paused&&yaw===initialYaw&&solar===hour&&season===originalSeason,'retour au bilan')
  $('replayFlight').click();moveTour(10);$('leaveFlight').click()
  check($('final').open&&campaign.export()===saved&&travelTint.value.length()===0,'survol interrompu sans effet sur la sauvegarde')
  check($('objectSummary').hidden===(id!==1),'objets sur Brindelune uniquement')
  check($('wishSummary').querySelectorAll('button').length===campaign.wishes.filter(w=>w.done).length,'portraits des vœux')
  for(const s of [1,2,3,0]){
   $('viewSeason').click()
   check(season===s&&campaign.export()===saved&&!targets.length,'saison de visite '+s)
  }
  results.push([id,g.placements,g.score,g.result.stars])
  $('inspectIsland').click();$('home').click()
  check($('voyage').dataset.view==='world','retour à la carte')
  $('north').click()
  check(campaign.limit===min(id+1,3),'déblocage')
 }
 check(document.querySelectorAll('[data-island]').length===3,'chapitre 1')
 document.querySelector('.memory').click()
 $('visitOriginal').click()
 check(campaign.game.ended&&campaign.data.plays[1]===1&&!targets.length,'souvenir')
 $('place').click()
 check($('final').open,'bilan du souvenir')
 $('replayFlight').click()
 check(tour44&&campaign.data.plays[1]===1,'relecture du souvenir')
 $('leaveFlight').click()
 return results
}
