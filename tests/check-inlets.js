window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 // Un lac en hiver, puis la dernière case qui l’ouvre sur la mer.
 mode=presets.length
 presets.push([[0,0,9],[1,0,4],[2,0,4],[1,-1,3],[1,1,3],[2,-1,3],[2,1,3],[3,-1,3]])
 history=[];paused=false;season=$('season').selectedIndex=3;replay()
 const water=()=>tileList.filter(t=>t.f===4)
 const lagoon=()=>tileList.find(t=>t.f===9)
 const surface=(t,limit)=>{
  const {start,end,geo}=t.bank
  if(!geo.attributes.uv)return false // Aucune surface d’eau douce dans ce lot.
  for(let i=start/3;i<end/3;i++)if(geo.attributes.uv.getX(i)<limit)return true
  return false
 }
 check(water().every(t=>!t.inlet&&surface(t,-.5)),'lac intérieur gelé')
 check(lagoon().lagoon37===water()[0]&&surface(lagoon(),-.5),'lagon intérieur gelé')
 choice=4;ghost={q:3,r:0}
 const pts=preview(board,3,0,spec(4),SEASONS[3]).total
 $('place').onclick()
 check(drop&&score===pts&&water().length===3,'pose et score')
 check(water().every(t=>t.inlet?.name==='Bras de mer'),'ouverture du lac')
 check(water().filter(t=>t.flood43&&surface(t,-2.5)).length===2,'fondu des deux cases du lac')
 check(lagoon().flood43&&surface(lagoon(),-2.5),'fondu de la glace sur la plage')
 const end=drop.tile
 for(const j of end.inlet.sides){
  const pt=end.border[5-j].samples[9]
  const x=pt.x+pt.dx,z=pt.z+pt.dz
  check(end.H(x,z)<-.07,'passe obstruée')
  const red=ctx.getImageData(floor(768+x*48),floor(768+z*48),1,1).data[0]
  check(red<160,'écume en travers de la passe')
 }
 const started=drop.start
 for(const time of [.4,.8,1.6,2.1]){
  clock=started+time;tickPose();moveBanks36()
 }
 finishPose();draw()
 check(water().every(t=>t.inlet&&!surface(t,-.5)),'mer sans glace ni surface superposée')
 check(!surface(lagoon(),-.5),'aucune nappe sombre sur le lagon marin')
 check(!lagoon().inlet&&lagoon().lagoon37.inlet,'la plage reste une plage')
 const mid=water()[0].x/2
 check(ctx.getImageData(floor(768+mid*48),768,1,1).data[0]<160,'aucune ligne d’écume en travers du lagon')
 $('undo').onclick()
 check(surface(lagoon(),-.5)&&!lagoon().flood43,'retour à l’eau douce sur la plage')
 check(score===0&&water().every(t=>!t.inlet&&surface(t,-.5)),'restauration du lac')
 // Le bras de mer entre par une passe intérieure, sans bord de pleine mer sur le marais.
 for(const [u,v] of DIRS){
  const cells=DIRS.map(([x,z])=>[x,z,x===u&&z===v?4:3])
  cells.push([0,0,7],[2*u,2*v,4],[3*u,3*v,4])
  if(u<0||!u&&v<0)cells.reverse()
  presets[mode]=cells
  paused=true;replay()
  const fen=tileList.find(t=>t.f===7)
  const green=k=>ctx.getImageData(floor(768+48*D*(u+v/2)*k),floor(768+48*3*v*k),1,1).data[1]
  check(!fen.edges.length&&surface(fen,-.5),'eau du marais conservée')
  check(green(.5)>245&&green(.4)>235,'reflets à la jointure')
  check(green(.26)>green(.12)&&green(.12)>green(0)&&green(0)<10,'marée atténuée dans les roseaux')
  presets[mode]=cells.filter(([x,z])=>x!==3*u||z!==3*v)
  replay()
  check(green(.5)===0,'aucune marée entre marais et lac fermé')
 }
 for(const family of ['rock','forest','hamlet','meadow','water','field','hill','pasture']){
  const piece=makeToken(family,lib)
  check(piece.isMesh&&!piece.children.length,'un seul maillage par aperçu')
  const {position,color}=piece.geometry.attributes
  check(position.count===color.count&&position.array.every(Number.isFinite),'modèle '+family)
  piece.geometry.dispose();piece.material.dispose()
 }
}
