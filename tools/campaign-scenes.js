// Plan de tournage uniquement injecté par Playwright, avec une sauvegarde vierge.
// Les coups sont joués par le moteur de campagne et les plans sont espacés dans la partie.
function filmMove(){
 const g=campaign.game
 const pick=g.board.legalCells().filter(p=>campaign.allowed(p.q,p.r)).map(p=>({...p,score:g.preview(p.q,p.r).total}))
 pick.sort((a,b)=>b.score-a.score)
 campaign.place(pick[0].q,pick[0].r)
}
window.direct=(plan,frame)=>{
 if(!frame){
  paused=true;autoSun=false
  if(plan===0){solar=10;light();paint()}
  if(plan===1){document.querySelector('[data-island="1"]').click()}
  if(plan===2){$('begin').click();ghost=targets[0].userData;draw()}
  if(plan===3){paused=false;submitCampaign()}
  if(plan===4){
   finishPose()
   while(campaign.game.placements<5)filmMove()
   syncCampaign(false);fit();ghost=targets[0].userData;draw()
  }
  if(plan===5){paused=false;submitCampaign()}
  if(plan===6||plan===8||plan===9){
   finishPose();finishSeason()
   if(plan>=8){
    if(!campaign.open(plan-6))throw Error('Île verrouillée')
    clearIsland();onMap=false;document.body.classList.remove('atlas')
    $('voyage').hidden=true;mode=-1;angle=.84;yaw=0
    ren.setSize(cv.clientWidth,cv.clientHeight,false)
   }
   while(!campaign.game.ended)filmMove()
   syncCampaign(false);fit()

  }
  if(plan===7){showMap()}
  if(plan===8||plan===9){
   // Le plan précédent a terminé l’île. L'île suivante est maintenant débloquée.
   if(campaign.id!==plan-6)throw Error('Progression du tournage')
  }
  paused=false;pause();stamp=1000
 }
 if(plan===9&&frame===9)chapterUI.end()
 if(plan>=6&&plan!==7){yaw=frame*.008;span*=.998}
 window.frame(1000+(frame+1)*1000/12)
}
