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
   ghost=t;ui();$('place').click()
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
