window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const results=[]
 check(onMap&&campaign.limit===1&&$('archipelago').querySelectorAll('button:disabled').length===2,'accueil')
 paused=true
 for(let id=1;id<=3;id++){
  document.querySelector('[data-island="'+id+'"]').click();$('begin').click()
  const g=campaign.game
  check(!onMap&&g.def.id===id&&g.board.cells===[30,36,48][id-1],'carte '+id)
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
    click(100)
    check(tileList===original&&world.children[0]===mesh&&ghost&&$('info').textContent.includes('Aperçu'),'aperçu sans reconstruction')
    $('fullPreview').click()
    check(fullPreview&&tileList.length===original.length+1&&read('preview41',false),'aperçu détaillé')
    $('fullPreview').click()
    check(!fullPreview&&tileList.length===original.length,'retour au voile')
    click(900)
    check(g.placements===0,'aucune pose tardive')
    click(1090)
    check(g.placements===1,'double clic')
   }else{
    ghost=t;ui();$('place').click()
   }
   check(ghost===null&&lastTurn&&lastTurn.result.total===previewed.total,'aperçu')
   check(score===prev+lastTurn.extra+previewed.total,'score')
   check(!campaign.failed&&season===SEASONS.indexOf(g.season),'saison')
   if(g.placements>45)throw Error('trop de poses')
  }
  check($('final').open&&campaign.data.plays[id]===1,'bilan')
  results.push([id,g.placements,g.score,g.result.stars])
  $('inspectIsland').click();$('home').click()
  check(campaign.limit===min(id+1,3),'déblocage')
 }
 check(document.querySelectorAll('[data-island]').length===3,'chapitre 1')
 document.querySelector('.memory').click()
 check(campaign.game.ended&&campaign.data.plays[1]===1&&!targets.length,'souvenir')
 return results
}
