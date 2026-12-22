window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 function test(i,s){paused=true;$('preset').selectedIndex=i;$('season').selectedIndex=s;start(true);paused=false}
 let types=new Set(),worked=new Set(),rows=0
 for(const m of [30,31,32]){
  for(let s=0;s<4;s++){
   test(m,s)
   for(let t of tileList)if(t.f===5){
    types.add(t.crop36)
    if(t.crop36==='maraichage'){
     check(t.channels422>4&&t.deck422,'rigoles et passerelle')
     check(world.children.some(m=>m.name==='Culture36bette'),'rangs de légumes')
    }
    const w=hands33.find(h=>h.row.t===t)
    check(Boolean(w)===(s===crops36[t.crop36][1]||t.crop36==='maraichage'&&s===0),'travail '+t.crop36+' '+s)
    if(!w)continue
    if(s===0)check(w.row.lanes.every(l=>l.plants.every(p=>p.attr.getX(p.index)<.1)),'plantation initiale')
    worked.add(t.crop36)
    for(let i=1;i<w.row.lanes.length;i++){
     rows++
     let before=w.row.lanes[i-1].b,now=w.row.lanes[i].a
     check(hypot(before.x-now.x,before.z-now.z)<.38,'virage '+t.crop36)
    }
   }
   for(const g of cropShapes36)check(g.g.attributes.position.array.every(Number.isFinite),'positions')
   clock+=99;tick33()
   for(let w of hands33)check(w.finished&&w.row.lanes.every(l=>l.plants.every(p=>s===0?p.attr.getX(p.index)>.98:p.attr.getX(p.index)<.21)),'récolte '+w.row.t.crop36)
  }
 }
 check(types.size===9&&worked.size===9,'cultures')
 test(33,1)
 for(const [f,type] of [[4,'maraichage'],[2,'jardin'],[6,'vigne'],[1,'mais'],[0,'foin']]){
  choice=f;ghost={q:1,r:0};draw()
  check(tileList[0].crop36===type,'affinité '+type)
 }
 ghost=null;draw();$('year36').checked=true
 for(const expected of [2,3,0,1]){
  clock+=61;nextSeason36();check(season===expected&&seasonFade,'année '+expected)
  const before=cropSnapshot36()
  clock+=1.3;moveSeason()
  check(cropShapes36[0].g.attributes.position.array.some((v,i)=>v!==before[0].p[i]),'transition')
  finishSeason()
 }
 test(4,0);check(!$('year36').checked&&$('year36').disabled,'défi')
 test(26,0)
 choice=3;ghost={q:2,r:0};draw()
 check(banks36.length>0,'lit mobile')
 let changes=banks36.flatMap(x=>x.points)
 check(changes.some(x=>x.start<x.h)&&changes.some(x=>x.start>x.h),'deux chenaux')
 clock+=.74;moveBanks36()
 check(banks36.some(({points,to})=>points.some(p=>{const h=to.position.array[p.idx+1];return abs(h-p.h)>.01&&abs(h-p.start)>.01})),'interpolation du lit')
 clock+=1.4;moveBanks36()
 check(!banks36.length,'lit stabilisé')
 return {types:[...types],travaux:[...worked],rows,bed:changes.length}
}
