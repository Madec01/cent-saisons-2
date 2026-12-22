window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 let count=0,steps=0
 function matrices(){
  let records=[]
  for(let m of world.children)if(m.isInstancedMesh&&canopies.has(m.name))
   for(let j=0;j<m.count;j++)records.push(m.name+':'+m.instanceMatrix.array.slice(j*16,j*16+16).join(','))
  return records.sort()
 }
 for(let modeNo of [3,5,12,16,17,20,21,22]){
  $('season').selectedIndex=0;$('preset').selectedIndex=modeNo;start(true);paused=false
  let before=matrices();count+=before.length;check(before.length>0,'arbres absents')
  for(let s of [1,2,3,0]){
   const leaves=canopies.get('Sakura').attr.array,old=leaves.slice()
   $('season').selectedIndex=s;$('season').onchange()
   check(leaves.every((v,i)=>v===old[i]),'couleur initiale')
   for(let t of [0,.62,1.35,2.1,3.8]){
    clock=seasonFade.start+t;moveSeason()
    let after=matrices()
    check(after.join('|')===before.join('|'),[modeNo,s,t,before.length,after.length,before.find(x=>!after.includes(x))])
    steps++
    if(t===1.35)check(leaves.some((v,i)=>abs(v-old[i])>.001&&abs(v-canopies.get('Sakura').tones[s][i])>.001),'transition')
   }
   check(!seasonFade&&leaves.every((v,i)=>v===canopies.get('Sakura').tones[s][i]),'palette finale')
  }
 }
 $('preset').selectedIndex=21;start(true)
 check(rapids.children.length===1,'cascade')
 let path=rapids.children[0].geometry.attributes.flow
 for(let j=1;j<path.count;j++)check(path.getY(j)>=path.getY(j-1),'courant inversé')
 for(let s of [3,0,2]){
  $('season').selectedIndex=s;$('season').onchange()
  clock+=1.3;moveSeason()
 }
 let leaves=canopies.get('Sakura').attr.array,partial=leaves.slice()
 $('season').selectedIndex=1;$('season').onchange()
 check(leaves.every((v,i)=>v===partial[i]),'interruption')
 finishSeason()
 $('preset').selectedIndex=22;start(true)
 let horse=fauna.find(a=>a.s==='horse')
 check(horse,'cheval')
 let crossed=false
 for(let i=0;i<1900;i++){
  horse.update(clock+i*.08,.08)
  let t=groundAt(horse.x,horse.z)
  check(t&&[3,6].includes(t.f),'habitat incorrect')
  if(t.q!==horse.q||t.r!==horse.r)crossed=true
 }
 check(crossed,'changement de tuile')
 choice=6;ghost=board.legalCells()[0];$('place').onclick();finishPose()
 check(lastTurn.f===6&&lastTurn.result.total===score,'pose colline')
 $('undo').onclick()
 let levels=[]
 for(let kind of ['storm','snow','clear']){
  $('weather').value=kind
  for(let n=0;n<240;n++){light(.05);climate(.05)}
  levels.push(deposits.value.toArray().slice(0,2))
 }
 check(levels[0][0]>.82&&levels[1][1]>.61&&levels[2][1]<levels[1][1],'dépôts')
 return {steps,count,levels,crossed}
}
