import {FreeBoard as HarbourBoard} from './campaign/free-island.js'

window.check=()=>{
 // Utiliser le plateau de démonstration du moteur sans ouvrir une partie.
 leaveTitle()
 foyer=titleIsland({memories:{}})
 campaign=foyer.demo
 onMap=true // Comme au menu, le plateau décoratif ne porte ni vœux ni objets.
 preparing=true
 function check(cond,msg){if(!cond)throw Error(msg)}
 const town=[[0,0,2],[1,0,2],[-1,0,3],[0,-1,1],[1,-1,5],[2,-1,1],[2,0,5]]
 const bay=[[0,1,4],[-1,1,4],[1,1,4]]
 function build(cells,s=0){
  mode=0;history=[];paused=true;season=$('season').selectedIndex=s
  board=new HarbourBoard(30);ghost=null;shown=false
  for(const [q,r,f] of cells)board.place(q,r,spec(f))
  campaign.game.board=board
  draw(false,true)
 }
 function harbour(){
  const [a,b]=tileList
  for(const id of ['Port','Phare','Chantier']){
   check(monuments.filter(m=>m.id===id).length===1,id+' manquant ou en double')
  }
  check(a.port&&a.beacon&&b.marketDock,'changement de hameau')
  for(const t of tileList)for(const p of t.berths||[]){
   const d=p.beacon?.55:.34
   check(t.H(p.x+p.nx*d,p.z+p.nz*d)<-.055,'cale à sec')
  }
  check(beaconSites.length===1&&beaconSites[0].y>.74,'phare submergé')
  return [a.port,a.beacon,b.marketDock].map(p=>[p.x.toFixed(3),p.z.toFixed(3)]).join('|')
 }
 build(town)
 const original=harbour()
 for(let n=1;n<=3;n++){
  build([...town,...bay.slice(0,n)])
  check(harbour()===original,'changement de rive après '+n+' poses')
 }
 for(const s of [1,2,3]){
  build([...town,...bay],s)
  check(harbour()===original,'déplacement en saison '+s)
 }
 build([...town,...bay.slice(0,1)])
 check(original===harbour(),'retour à la crique')
 build([...town,...bay.map(([q,r])=>[q,r,3])])
 check(!tileList.some(t=>t.port),'port sur la terre ferme')
 // La courbe de la rivière et le courant partagent leur tracé dans les virages.
 build([[-2,0,0],[-1,0,4],[0,0,4],[0,1,4],[1,1,4],[-1,1,1],[0,-1,3],[1,-1,5],[1,0,2],[0,2,3],[-1,2,1],[2,0,1]])
 const river=tileList.filter(t=>t.stream)
 check(river.length===4,'rivière attendue')
 for(const t of river){
  for(const a of t.stream.arms){
   for(const p of a.points)check(t.H(p.x,p.z)<-.06,'courant sur la rive')
   if(!a.to.stream)continue
   const other=a.to.stream.arms.find(b=>b.to===t)
   const p=a.points.at(-1),q=other.points.at(-1)
   check(hypot(p.x-q.x,p.z-q.z)<1e-6,'raccord du courant')
   for(const sign of [-1,1]){
    const x=p.x+sign*.37*a.nz,z=p.z-sign*.37*a.nx
    check(abs(t.water(x,z)-a.to.water(x,z))<.015,'raccord des berges')
   }
  }
 }
 build([[-2,0,0],[-1,0,4],[0,0,4],[1,0,4],[0,-1,2],[0,1,3]])
 check(monuments.some(m=>m.id==='Pont'),'pont sur la rivière')
 // Un chenal devient une rivière débouchant en mer au pied d’une montagne.
 const valley=[...town,[-2,1,0]]
 build(valley)
 const before=harbour()
 build([...valley,...bay])
 check(tileList.some(t=>t.outlet),'embouchure attendue '+tileList.map(t=>t.waterKind))
 const after=harbour()
 check(after===before,'port à l’embouchure '+before+' → '+after)
 // Raccorder la mer, la fermer, puis reprendre la pose en sens inverse.
 const strip=[[-2,0,0],[-1,0,4],[0,0,4],[1,0,4]]
 const flanks=[[-1,-1,3],[0,-1,3],[1,-1,3],[2,-1,3],[-2,1,3],[-1,1,3],[0,1,3],[1,1,3]]
 build([...strip,...flanks])
 const mid=()=>tileList.find(t=>!t.q&&!t.r)
 check(mid().stream&&springs.length===1,'source en amont')
 preparing=false;paused=false
 function morph(){
  draw(false,true)
  const bank=banks36.find(b=>b.t===mid())
  check(bank?.points.length,'transition des berges absente')
  const point=bank.points.find(p=>Math.abs(p.h-p.start)>.12)
  check(point,'aucune variation de profondeur')
  const at=()=>bank.to.position.array[point.idx+1]
  check(abs(at()-point.start)<.001,'saut initial')
  clock+=point.wait+.38;moveBanks36()
  check(abs(at()-(point.start+point.h)*.5)<.001,'interpolation du lit')
  clock+=2;moveBanks36()
  check(!banks36.length&&abs(at()-point.h)<.001,'lit final')
 }
 board.place(2,0,spec(3));morph()
 check(waterMap.bodies[0].kind==='mountainLake'&&!mid().stream&&springs.length===1,'lac sans chute')
 board.remove(2,0)
 morph()
 check(mid().stream&&waterMap.bodies[0].exit35,'réouverture en mer')
}
