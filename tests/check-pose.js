window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 let results=[]
 paused=false
 function advance(sec) {
  clock+=sec
  if(drop)tickPose()
  paint()
  check(Number.isFinite(score),'points')
 }
 for(let i=0;i<presets.length;i++){
  $('preset').selectedIndex=i;start(true)
  let count=board.tiles.size,prev=score
  if(!ghost)ghost=board.legalCells()[0]
  let res=preview(board,ghost.q,ghost.r,spec(choice),SEASONS[season])
  $('place').onclick()
  check(drop&&count+1===board.tiles.size&&score===prev+res.total,'pose '+i)
  let current=score
  if(i===15)check(res.river.mouthPts===BALANCE.points.mouth&&res.base.filter(e=>e.label==="embouchure").length===1,"prime embouchure")
  results.push([i,score,res.closes.length,drop.wave.length,drop.spawned.length,drop.growing.length])
  advance(.27);advance(.39);advance(.4);advance(1);advance(.4)
  advance(7)
  check(!drop&&$('stats').textContent.startsWith(score+' pts'),'fin '+i)
  $('again').onclick();advance(.3);check(drop&&score===current,'revoir')
  $('undo').onclick()
  check(!drop&&score===prev&&board.tiles.size===count,'annuler')
  $('stats').onclick();$('account').close()
 }
 $('preset').selectedIndex=4;start(true)
 let totals=[]
 for(let i=0;i<36;i++){
  ghost=board.legalCells()[0]
  let before=score
  $('place').onclick()
  let delta=score-before
  check(drop.flights.reduce((v,p)=>v+p.pts,0)===delta,'vol '+i)
  if(lastTurn.to!==null)totals.push([lastTurn.to,lastTurn.extra,lastTurn.seasonEvents.map(e=>e.type)])
  advance(.38);advance(.57);advance(1)
  check(drop.display===before+drop.flights.filter(a=>a.paid).reduce((v,p)=>v+p.pts,0),'décompte')
  advance(6)
 }
 let end=[score,board.tiles.size]
 check(totals.length===3&&end[1]===37,'défi')
 let finalscore=score;replay();check(score===finalscore,'recalcul')
 $('undo').onclick()
 paused=true;pause()
 ghost=board.legalCells()[0];$('place').onclick()
 check(!drop&&score===finalscore,'réduction du mouvement')
 return {results,totals,end}
}
