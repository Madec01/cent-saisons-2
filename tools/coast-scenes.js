// Plan 0, montagne côtière après les deux premières poses guidées.
// Plan 1, angle opposé. Plan 2, banc d'essai de trois tuiles Montagne.
// Plans 3 et 4, quatrième tour de la première île, avant et après validation.
window.capture41=(i,n,total)=>{
 const u=n/(total-1)
 if(!n){
  paused=true;autoSun=false;requested34='normal';quality34('normal')
  solar=11.2;clock=1.87;$('weather').value='clear';light()
  if(i===4){
   paused=false;submitCampaign()
  }else{
   openIsland(1,{restart:true})
   for(let j=0;j<(i===3?3:2);j++)campaign.place(...campaign.target.slice(0,2))
   if(i===2){
    for(let [q,r,f] of [[1,-1,0],[1,-2,0],[0,-1,1],[0,1,3]])campaign.game.board.place(q,r,spec(f))
   }
   syncCampaign(false)
   if(i===3){
    ghost=targets[0].userData
    if(typeof refreshPreview==='function')refreshPreview()
    else draw()
   }
  }
  grid.visible=i===3;shown=i===3;follow=null;stamp=1000;paused=false
 }
 const a=[[5.18,.72,-3,.32,.71,6.1],[5.16,.68,-3,3.54,.48,6.4],[2.65,.85,-4.14,.42,.55,13.7],[-1.42,.19,2.52,.62,.75,7.53]][min(i,3)]
 ;[cx,cy,cz,yaw,angle,span]=a
 yaw+=(i===4?.22:u-.5)*(i===2?.76:i>=3?.29:.71)
 window.frame(1000+(n+1)*1000/12)
 return cv.toDataURL('image/jpeg',.965)
}
