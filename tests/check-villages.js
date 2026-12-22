window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const tally=name=>world.children.filter(m=>m.isInstancedMesh&&m.name.startsWith(name)).reduce((n,m)=>n+m.count,0)
 const layout=()=>JSON.stringify(homes.map(h=>[h.house,h.x,h.z,h.angle,h.size]))
 const findJets=()=>theatre.children.find(o=>o.material===dropsMat310)
 const nav=['Place du marché','Parvis de l’église','À l’auberge']
 function show(title){
  $('life33').onclick();$('land38').onclick()
  const b=[...$('discover33').children].find(v=>v.textContent===title)
  check(b, title)
  b.onclick();tick33()
  check(follow.title===title&&Number.isFinite(cx+cy+cz+yaw)&&span<4,'cadrage '+title)
 }
 check(mode===42&&!shown&&span<=5,'ouverture sur le bourg')
 $('tray').children[2].onclick();check(shown&&grid.visible&&span>6,'retour à la grille')
 const reference=layout(),count=homes.length
 for(let label of nav)show(label)
 const snapshot={}
 for(let seasonIndex of [0,1,2,3,0]){
  paused=false;clock+=2;finishPose();finishSeason()
  $('season').selectedIndex=seasonIndex;$('season').onchange()
  clock+=1.46;moveSeason();finishSeason();tick33()
  check(layout()===reference,'déplacement des bâtiments')
  check(tally('Muret310')&&tally('Banc310')&&tally('Halle310')&&tally('Etal'),'mobilier')
  check(tally('Guirlande310')===tally('Fontaine'),'nombre de places')
  check((tally('Balcon310')>0)===(seasonIndex!==3),'jardinières hiver')
  const jets=findJets()
  check(!!jets===(seasonIndex!==3),'fontaine hors gel')
  if(jets){
   const initial=jets.instanceMatrix.array.slice()
   clock+=.13;tick33()
   check(jets.instanceMatrix.array.every(Number.isFinite)&&initial.some((v,i)=>v!==jets.instanceMatrix.array[i]),'animation des jets')
  }
  let m=monuments.find(v=>v.id==='Fontaine')
  check(brush310.getImageData(768+m.x*48,768+m.z*48,1,1).data[1]>235,'pavés')
  snapshot[seasonIndex]=[tally('Muret310'),tally('Banc310'),tally('Balcon310'),jets?.count||0]
 }
 paused=false;fit()
 const pos=board.legalCells()[0],prev=score
 choice=2;ghost={q:pos.q,r:pos.r};draw()
 $('place').onclick();check(!!drop,'pose')
 clock+=2;finishPose();check(homes.length>count,'agrandissement')
 $('undo').onclick();finishPose();check(score===prev&&layout()===reference,'annulation')
 for(let m of world.children)if(m.isInstancedMesh){
  check(m.instanceMatrix.array.every(Number.isFinite),'instance '+m.name)
 }
 return {count,nav,snapshot}
}
