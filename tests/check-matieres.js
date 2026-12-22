window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 function preset(i,s,h=12){
  finishPose();finishSeason();paused=true;autoSun=false
  $('weather').value='clear';$('season').selectedIndex=s
  $('preset').selectedIndex=i;solar=h;start(true);light();tick33()
 }
 const instances39=name=>world.children.filter(m=>m.name.startsWith(name)).reduce((n,m)=>n+m.count,0)
 const stats={}
 preset(34,1)
 let cliffs=tileList.filter(t=>t.cliff37)
 check(cliffs.length&&instances39('Aiguille39')>0&&instances39('Pilier37')===0,'paroi et récifs')
 let sections=0
 for(const t of cliffs)for(const e of t.edges)for(const a of e.samples){
  const u=wall39(a)
  check(u.length>=4&&u.flat().every(Number.isFinite),'profil')
  check(u[0].every((v,i)=>v===a.land41[i])&&u.at(-1)[1]<0,'fondations des parois')
  sections++
 }
 const heights=cliffs.flatMap(t=>t.edges.flatMap(e=>e.samples.map(a=>a.land41[1])))
 check(min(...heights)<.01&&max(...heights)>.1,'alternance de criques et de caps '+[min(...heights),max(...heights)])
 stats.coupes=sections
 const top=cliffs[0].edges[0].samples[9]
 const signature=JSON.stringify(wall39(top))
 for(let i of [2,3,0]){
  $('season').selectedIndex=i;$('season').onchange();finishSeason()
  const t=tileList.find(t=>t.q===cliffs[0].q&&t.r===cliffs[0].r)
  check(signature===JSON.stringify(wall39(t.edges[0].samples[9])),'position de la falaise selon la saison')
 }
 preset(43,0)
 stats.touffes=instances39('Touffe39');stats.fleurs=instances39('Corolles39')
 check(stats.touffes&&stats.fleurs,'printemps')
 preset(43,3)
 check(!instances39('Touffe39')&&!instances39('Corolles39')&&!theatre.children.some(o=>o.material===motes39),'repos hivernal')
 preset(35,1,5.7)
 // À 5 h 42, la brume se forme encore. Son pic suit le lever d’été de 42 minutes.
 const dawn=haze.value
 solar=rises415[1]+.7;light()
 const peak=haze.value
 solar=13;light()
 check(dawn>haze.value+.2&&peak>dawn&&peak>haze.value+.22,'dissipation au soleil')
 solar=22;light();clock=4;tick33()
 const m=theatre.children.find(o=>o.material===motes39)
 check(m?.count>0&&m.instanceMatrix.array.every(Number.isFinite),'lucioles')
 const first=m.instanceMatrix.array.slice()
 clock+=.3;tick33()
 check(first.some((n,i)=>n!==m.instanceMatrix.array[i]),'mouvement des lucioles')
 stats.particules=m.count
 preset(42,0)
 const walls=world.children.filter(o=>o.isInstancedMesh&&o.geometry.attributes.uv?.getX(0)===1)
 check(walls.length,'matière du bâti')
 const [x,z]=[walls[0].instanceMatrix.array[12],walls[0].instanceMatrix.array[14]]
 const shade=ink.getImageData(768+x*48,768+z*48,1,1).data[0]
 check(shade<110,'contact des fondations')
 stats.empreinte=shade
 return stats
}
