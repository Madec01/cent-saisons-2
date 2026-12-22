window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const scenes={}
 function test(i,s=1){
  finishPose();finishSeason();paused=true;$('preset').selectedIndex=i;$('season').selectedIndex=s;start(true)
  scenes[i]=[views.map(v=>v.title).length,fauna.map(v=>v.s)]
 }
 function seen(...names){for(let name of names)check(views.some(v=>v.title===name),'sujet '+name)}
 function count(name){return world.children.filter(m=>m.name===name).reduce((n,m)=>n+m.count,0)}
 test(34);seen('Falaises calcaires','Récifs','Dunes');check(reefs37.length,'récifs')
 test(35,0);seen('Marais','Ponton du marais','Nénuphars');check(fauna.some(a=>a.s==='frog'),'grenouille')
 test(36,0);seen('Pierres levées','Lande en fleurs')
 test(37,2);seen('Verger','Rucher');check(count('Fruits37')>0,'pommes')
 test(38);seen('Bergerie','Pâturages')
 check(fauna.filter(a=>a.s==='sheep').length===10&&fauna.some(a=>a.s==='cow'),'élevage')
 check(count('Traverse37')>0&&count('Traverse37')<=60,'clôtures')
 for(const m of world.children.filter(m=>m.name==='Traverse37')){
  const matrix=new T.Matrix4()
  for(let i=0;i<m.count;i++){
   m.getMatrixAt(i,matrix)
   check(abs(matrix.elements[12]-D/2)>.68||abs(matrix.elements[14])>.58,'barrière centrale')
  }
 }
 test(39);seen('Entrée de la grotte')
 test(40);seen('Lagon')
 ghost=null;draw();check(!views.some(v=>v.title==='Lagon'),'lagon avant pose')
 choice=9;ghost={q:0,r:1};paused=false;$('place').onclick();finishPose();seen('Lagon')
 $('undo').onclick();check(!views.some(v=>v.title==='Lagon'),'lagon annulé')
 for(let f=7;f<=11;f++){
  test(0);const cell=board.legalCells()[0];const before=score
  $('tray').children[f].click()
  ghost=cell;draw()
  const res=preview(board,cell.q,cell.r,spec(f),SEASONS[season])
  $('place').onclick();finishPose()
  check(score===before+res.total,'points '+f)
  replay();check(tileList.find(t=>t.q===cell.q&&t.r===cell.r)?.f===f,'relecture '+f)
  $('undo').onclick();check(!board.get(cell.q,cell.r)&&score===before,'annulation '+f)
 }
 for(let s=0;s<4;s++){
  test(31,s)
  check(count('Pieu37')>0&&count('Culture36vigne')>0,'pieds de vigne')
  check(views.some(v=>v.title==='Grappes de raisin')===(s===1||s===2),'saison des grappes')
  let colors=lib.Culture36vigne.attributes.color,berry=false
  for(let i=0;i<colors.count;i++)if(colors.getZ(i)>colors.getX(i)&&colors.getZ(i)>colors.getY(i)){berry=true;break}
  check(berry===(s===2),'raisins violets')
 }
 return scenes
}
