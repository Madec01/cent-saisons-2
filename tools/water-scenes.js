// Scènes de comparaison hors sauvegardes. Le moteur et les matériaux sont ceux du jeu.
function landscape415(i){
 paused=true;autoSun=false
 const large=i===5
 requested34=large?'lean':'normal';quality34(requested34)
 campaign.data.plays={1:1,2:1}
 openIsland(large?3:1,{restart:true})
 if(large){
  const g=campaign.game
  while(!g.ended){
   const t=g.board.legalCells()[0]
   campaign.place(t.q,t.r)
  }
  syncCampaign(false)
 }else{
  board=new Board(mask)
  const marsh=[[0,0,7],[1,0,4],[-1,0,3],[0,-1,0],[1,-1,11],[2,-1,3],[2,0,1],[1,1,1]]
  const tiles=[marsh,presets[35],presets[5],presets[42],presets[42]][i]
  for(const [q,r,f] of tiles)board.place(q,r,spec(f))
 }
 $('season').selectedIndex=0;clock=2;solar=i===4?20.36:11.2
 $('weather').value=i===3||large?'rain':i===4?'auto':'clear'
 shown=false;preparing=true;draw();preparing=false;light();climate(12)
 const square=monuments.find(v=>v.id==='Fontaine')
 const village=[square?.x||0,.25,square?.z||0,-.8,.61,6.6]
 ;[cx,cy,cz,yaw,angle,span]=[[.99,.1,0,.24,.89,7.25],[-2,.1,0,.16,.82,8.35],[-.26,.18,.38,-.16,.83,14.2],[1.25,.25,1.19,.34,.81,9.3],village,[0,.2,0,.13,.8,31]][i]
 grid.visible=false;follow=null;stamp=1000;paused=false
 if(i===4)startDawn415()
}
window.capture415=(i,n)=>{
 if(!n)landscape415(i)
 if(i!==4)yaw+=.006
 window.frame(1000+(n+1)*1000/12)
 return cv.toDataURL('image/jpeg',.965)
}
window.benchmark415=()=>{
 landscape415(5)
 const gl=ren.getContext(),pixel=new Uint8Array(4),costs=[]
 for(let i=1;i<=13;i++){
  const start=performance.now()
  window.frame(1000+40*i)
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
  if(i>3)costs.push(performance.now()-start)
 }
 costs.sort((a,b)=>a-b)
 const {calls,triangles,lines}=ren.info.render
 return {tiles:tileList.length,width:cv.width,height:cv.height,calls,triangles,lines,median:(costs[4]+costs[5])/2,costs}
}
