import {engrave} from './portolan.js'
import {regions,homeSea,accessible} from './regions.js'
import {layout} from './atlas-sea.js'
import {paperZoom} from './paper-zoom.js'
import {survey} from './chapter.js'
import {complete} from './brindelune.js'
import {STORY} from '../data/story.js'
import {coastline} from './shoreline.js'

const pages=[
 ['La carte de ma sœur','La dernière fois que j’ai vu Jeanne, elle m’a emprunté mon couteau pour tailler un crayon. Douze ans plus tard, un pêcheur me l’a rapporté, enroulé dans une carte prise dans ses filets.','Toutes les côtes avaient disparu. Sous le manche, une phrase de sa main.','« La grande marée n’a laissé qu’un bout de terre par île. Rapproche les morceaux comme on faisait, petits, avec les carreaux de la cuisine. Quand les gens pourront rentrer chez eux, la carte te dira où je suis. »','Ce matin j’ai vendu la maison. Il a fallu attendre midi pour que le vent se lève.'],
 ['Le dé de Nila','À Brindelune, la petite du quai m’a prêté son dé pour tracer le rond du puits. En le lui rendant, j’ai remarqué un bout de papier coincé au fond. Les déchirures épousent celles de ma carte.','Fragment I   ·   « Je suis passée… »'],
 ['Le fil rouge','À Rocambre, sept coques amarrées bord à bord. Sur la dernière, un petit garçon en ciré jaune m’a tendu un fil rouge. Au bout pendait un morceau de carte de la taille d’un timbre.','Fragment II   ·   « …de l’autre côté… »'],
 ['Les pattes de Berthe','À Plumepré, une oie a marché sur ma carte. En séchant, les empreintes ont révélé un troisième fragment collé sous une reprise de la toile.','Fragment III   ·   « …du papier. »','J’ai retourné la carte contre la vitre. Une route traversait le papier par transparence, jusqu’aux Brumes d’Opale. Au départ du trait, un minuscule bateau. Le mien. Jeanne était donc là quand j’ai mis à la voile.'],
 ['La voix de l’autre rive','À Portécume, Maëlle m’a laissé le clocher pour la nuit. J’avais préparé cent questions. Quand j’ai entendu ma sœur, je lui ai simplement demandé si elle allait bien.','« Tu écris trop fort, m’a-t-elle répondu. Ça traverse. »','Ce matin, deux tasses dessinées au dos de la carte. Sous la mienne, un cercle encore humide. J’ai posé le doigt dessus. De l’autre côté, quelqu’un a tapé deux fois.'],
 ['Le buvard','À Selbrune, Roz a frotté le papier de sel fin pour le sécher. Sous les grains, des creux de plume. J’ai ombré la feuille au crayon comme on faisait, petits, avec les pièces de monnaie.','Un mot de Jeanne. « Retourne-toi. » Derrière moi, par la fenêtre de la cuisine, un bateau filait au-dessus des pins.'],
 ['La couture','Du sémaphore de Hautvent, on voit la couture de la mer et du ciel. J’ai glissé mon couteau sous le premier point. Une main m’a pris la lame, l’a tournée du bon côté et me l’a rendue.','Jeanne a toujours eu peur que je me coupe. Nous avons défait trois points ensemble avant la nuit. Par la fente, je vois ses étoiles.'],
 ['Le bon côté du papier','À Encremer, Iris m’a appris à écrire à l’envers. J’ai couvert une page de questions pour Jeanne. En la retournant, j’ai trouvé sa réponse sur chaque ligne.','« Suis les baleines. »','La dernière avait traversé la marge. Sur le bois de la table, un petit jet d’encre est retombé en pluie.']
]
function frameFor(sea,w,h,aspect){
 const frame=northFrame(w,h,aspect)
 if(sea.id==='north')return frame
 const width=Math.min(.48*w,.27*h*aspect),height=width/aspect
 return {x:w*.345-width*.57,y:h*.665-height*.39,width,height}
}
// Une seule fenêtre du papier pour toutes les îles. Le relief et la
// plume utilisent les mêmes positions dans cette fenêtre, même en paysage.
export function northFrame(w,h,aspect){
 const width=Math.min(.57*w,.34*h*aspect),height=width/aspect
 return {x:w*.51-width*.5,y:h*.29-height*.39,width,height}
}
const ink='#473529'
const clamp=x=>Math.max(0,Math.min(x,1))
function stroke(g,points,width=2,color=ink){
 g.beginPath()
 for(const [x,y] of points)g.lineTo(x,y)
 g.lineWidth=width;g.strokeStyle=color;g.stroke()
}
function vignette(g,x,y,f,k){
 g.save();g.translate(x,y);g.scale(k,k)
 const line=p=>stroke(g,p,1.9)
 if(f==='orrery'){
  line([[-10,9],[-10,-4],[10,-4],[10,9],[-10,9]])
  line([[-5,-4],[0,-14],[5,-4]])
  line([[-6,2],[6,2]])
 }else if(f==='signal'||f==='crabTower'){
  line([[-7,10],[-5,-4],[5,-4],[7,10],[-7,10]])
  line([[0,-4],[0,-17]])
  if(f==='signal')line([[-12,-5],[0,-13],[11,-19]])
  else line([[-9,-16],[-6,-10],[6,-10],[9,-16]])
 }else if(f==='mill'||f==='beacon'||f==='chime'){
  line([[-9,9],[-6,-7],[6,-7],[9,9],[-9,9]])
  line([[-8,-7],[0,-14],[8,-7]])
  if(f==='mill'){line([[-12,-14],[12,8]]);line([[-12,8],[12,-14]])}
  else if(f==='chime')line([[-5,3],[0,-6],[5,3],[-5,3]])
  else{line([[-14,-3],[-24,-8]]);line([[14,-3],[24,-8]])}
 }else if(f==='hamlet'||f==='house'||f==='ruins'){
  line([[-10,7],[-10,-4],[-3,-11],[7,-10],[12,-3],[12,7],[-10,7]])
  line([[-3,-11],[2,-3],[2,7]]);line([[-6,6],[-6,1],[-3,1],[-3,6]])
  for(let i=0;i<5;i++)line([[-2+i*2,-10],[3+i*2,-3]])
 }else if(f==='rock'||f==='hill'){
  line([[-16,9],[-8,-5],[-5,-3],[1,-14],[12,7],[17,9]])
  for(let i=0;i<5;i++)line([[1+i*2,-12+4*i],[-5+i*2,4+1*i]])
 }else if(f==='water'||f==='marsh'){
  for(let i=0;i<3;i++)stroke(g,[[-10,i*5-5],[-5,i*5-7],[1,i*5-5],[9,i*5-7]],1.8,'#385860')
 }else if(f==='field'){
  for(let j=0;j<5;j++)line([[-9+j*4,7],[-5+j*4,-6]])
 }else if(f==='forest'||f==='orchard'){
  for(const [u,v] of [[-7,4],[5,7],[0,-4]]){
   line([[u,v-14],[u,v+4]])
   for(let i=0;i<3;i++)line([[u-5,v-5+i*3],[u,v-12+i*3],[u+5,v-5+i*3]])
  }
 }
 g.restore()
}
// Le sel a délavé les noms des régions lointaines. Seule l’écriture
// situe une région, aucune ligne ne délimite son étendue.
function fadedNames(g,open){
 for(const [id,x,y,size,angle] of [[2,345,867,68,-.092],[3,684,1196,63,-.09]]){
  if(open&&id===2)continue
  g.save();g.translate(x,y);g.rotate(angle)
  const wash=g.createLinearGradient(-230,0,230,0)
  for(const [k,a] of [[0,.09],[.19,.47],[.35,.27],[.47,.07],[.54,.20],[.81,.50],[1,.12]])
   wash.addColorStop(k,'rgba(79,57,38,'+a+')')
  g.fillStyle=wash;g.textAlign='center';g.font=size+'px Italianno, cursive'
  g.fillText(STORY.archipelagos[id].name,0,0)
  g.restore()
 }
}
// Le voilier du navigateur, gravé au départ de la route de sondage.
function ship(g,x,y){
 g.save();g.translate(x,y);g.rotate(-.08);g.globalAlpha=.72
 const pen=pts=>stroke(g,pts,1.9,'#694631')
 pen([[-58,0],[-13,4],[49,0],[34,15],[-34,15],[-51,4]])
 pen([[-46,6],[1,10],[40,6]]);pen([[-6,3],[-6,-90]])
 pen([[-6,-90],[-32,-84],[-6,-81]])
 pen([[-11,-74],[-24,-41],[-47,-10],[-11,-5],[-11,-74]])
 pen([[-1,-63],[16,-26],[44,-7],[0,-4],[-1,-63]])
 for(let j=0;j<6;j++){
  const d=j*3
  pen([[-43+d,-11],[-32+d,-23]])
  pen([[13+d,-7],[4+d,-19]])
  pen([[-36+d*4,9],[-30+d*4,15]])
 }
 for(const [a,b,k] of [[-65,23,21],[-31,27,45],[8,21,47],[24,32,14],[-25,36,23]])
  pen([[a,b],[a+k*.4,b-2],[a+k*.7,b+1],[a+k,b]])
 g.restore()
}
function drawIsland(g,record,t){
 const {x,y,paths,symbols}=record
 g.save();g.translate(x,y)
 const end=clamp(t*1.52)
 for(const line of paths){
  const points=line.slice(0,Math.ceil(line.length*end))
  if(!points.length)continue
  for(let i=1;i<=3;i++)stroke(g,points.map(([a,b])=>[a*(1+i*.054),b*(1+i*.054)]),2.2,'rgba(47,83,74,'+(.7-i*.14)+')')
  for(let j=1;j<points.length;j+=4){
   const [a,b]=points[j],[u,v]=points[j-1]
   stroke(g,[[a,b],[a+(b-v)*1.6,b+(u-a)*1.6]],1,'#72573699')
  }
  stroke(g,points,3.8)
  if(end===1){g.fillStyle='#99733840';g.fill()}
 }
 for(const [i,s] of symbols.entries())if(i/symbols.length<(t-.62)/.38)vignette(g,s[0],s[1],s[2],Math.min(1.25,s[3]/10))
 g.restore()
}
export function finishedCharts(data,chapter,region=layout(390,844)){
 return chapter.flatMap(({def:{id}},i)=>{
  const run=data.memories[id]
  if(!run)return []
  const spot=region.points.find(p=>p.id===id)
  if(!spot)return []
  const {left:x,top:y,size}=spot
  return [{id,x,y,size,revision:data.plays[id],...coastline(survey(id,run),240)}]
 })
}
// Une première escale suffit. Rejouer une île terminée ne la compte pas deux fois.
export function regionProgress({runs,memories},chapter,limit,sea=regions[0]){
 chapter=chapter.filter(({def})=>sea.islands.includes(def.id))
 let found=0,restored=0,newRoute=false
 for(const {def:{id}} of chapter){
  if(memories[id])restored++
  if(runs[id]||memories[id])found++
  else if(id<=limit)newRoute=true
 }
 return {found,restored,newRoute,total:chapter.length}
}
export function cartographer(c,chapter,inkSound){
 const canvas=document.getElementById('survey'),g=canvas.getContext('2d')
 const leaves=document.getElementById('leaves'),button=document.getElementById('fragments')
 const replay=document.getElementById('redrawMap'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const lens=paperZoom(document.getElementById('chart'),document.getElementById('chartPaper'))
 let projection,records=[],frame=0,generation=0,inkId=0,progress=1,pending=[]
 const bottle=document.getElementById('bottle')
 const open=()=>accessible(regions[1],c.limit)
 function project(){
  return regions.map(sea=>layout(innerWidth,innerHeight,sea))
 }
 replay.onclick=()=>reveal(true)
 function prepare(){
  projection=project()
  records=projection.flatMap(area=>finishedCharts(c.data,chapter,area))
  const count=records.length
  replay.hidden=reduce.matches||!count
  button.textContent='Feuillets · '+(count+1)+' / '+pages.length
  leaves.replaceChildren()
  pages.slice(0,1+count).forEach(([title,...lines])=>{
   const h=document.createElement('h3')
   h.textContent=title;leaves.append(h)
   for(const text of lines){
    const node=document.createElement('p');node.textContent=text;leaves.append(node)
   }
  })
  document.getElementById('scraps').textContent=count>=3?'Route des Brumes d’Opale retrouvée · 3 fragments réunis':count+' / 3 fragments · Restaure les îles du Nord pour retrouver la route.'
  for(const sea of regions){
   const el=document.getElementById(sea.id)
   el.hidden=!accessible(sea,c.limit)
   const {found,restored,total,newRoute}=regionProgress(c.data,chapter,c.limit,sea)
   const note=total===1?(found?'1 découverte':'0 découverte')+'   ·   '+restored+' restaurée':
    found+'/'+total+' découvertes   ·   '+restored+'/'+total+' restaurées'
   el.querySelector('text:last-child').textContent=note
   el.classList.toggle('newRoute',newRoute)
   el.setAttribute('aria-label',sea.name+(newRoute?' · Nouvelle escale':'')+
    ' · Îles découvertes '+found+' sur '+total+' · Îles restaurées '+restored+' sur '+total)
  }
  const label=regions[0].name+(open()?' · Brumes d’Opale':'')
  canvas.setAttribute('aria-label',count?label+' · '+count+(count>1?' îles restaurées':' île restaurée'):label)
  bottle.querySelector('span').textContent=['Une lettre de Jeanne','Premier fragment','Deuxième fragment','Une route retrouvée','Une réponse','Le buvard','La couture','Un nouveau cap'][count]
  bottle.hidden=false
 }
 function read(latest){
  const dialog=document.getElementById('logbook')
  dialog.showModal()
  dialog.scrollTop=latest&&records.length?Math.max(0,leaves.querySelector('h3:last-of-type').offsetTop-24):0
 }
 button.onclick=()=>read(false)
 bottle.onclick=()=>read(true)
 function paint(id=0,t=1){
  inkId=id;progress=t
  g.setTransform(canvas.width/1000,0,0,canvas.height/1500,0,0)
  g.clearRect(0,0,1000,1500)
  g.lineJoin=g.lineCap='round'
  fadedNames(g,open())
  ship(g,178,1210)
  g.save();g.setLineDash([9,10])
  g.beginPath();g.moveTo(200,1146);g.bezierCurveTo(430,1215,736,943,758,840)
  g.bezierCurveTo(805,627,570,689,501,592)
  g.lineWidth=2.3;g.strokeStyle='#8c402eb8';g.stroke();g.restore()
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(open()){
   g.save();g.setLineDash([6,9]);g.lineWidth=2.2;g.strokeStyle='#764128ad'
   // La plume rejoint les Brumes juste après avoir dessiné Plumepré.
   const route=id===3?clamp((t-.58)/.42):pending.some(r=>r.id===3)?0:1
   g.beginPath();g.moveTo(575,520)
   for(let j=1;j<=72;j++){
    const u=j*route/72,v=1-u
    g.lineTo(575*v**3+3*815*v*v*u+3*729*v*u*u+439*u**3,
     520*v**3+3*658*v*v*u+3*929*v*u*u+1016*u**3)
   }
   g.stroke()
   g.restore()
  }
  for(const sea of regions){
  const local=records.filter(r=>homeSea(r.id)===sea)
  const frame=frameFor(sea,w,h,innerWidth/innerHeight)
  g.save()
  g.scale(1000/w,1500/h)
  g.translate(frame.x,frame.y)
  const k=frame.width/innerWidth
  g.scale(k,k)
  if(local.length){
   // La route s’arrête au large de chaque relevé.
   g.save();g.setLineDash([2/k,2/k])
   let a=.12*innerWidth,b=.82*innerHeight
   g.beginPath();g.moveTo(a,b)
   for(const {x,y,size} of local){
    const u=x-.73*size
    g.bezierCurveTo(a,b+(y-b)*.42,u-.48*size,y+.37*size,u,y)
    a=u;b=y
   }
   g.lineWidth=.48/k;g.strokeStyle='#894b3290';g.stroke();g.restore()
  }
  for(const record of local){
   if(pending.includes(record)&&record.id!==id)continue
   const size=record.size
   g.save();g.translate(record.x,record.y)
   const scale=size/240
   g.scale(scale,scale)
   drawIsland(g,{...record,x:0,y:0},id===record.id?t:1)
   g.restore()
  }
  if(sea.id==='north'&&c.data.memories[1]&&complete(c.data.book))vignette(g,.25*innerWidth,.61*innerHeight,'house',1.45)
  g.restore()
  }
 }
 function close(){generation++;cancelAnimationFrame(frame)}
 async function reveal(replayOnly=false,wait=0){
  engrave(canvas.parentElement)
  close();prepare()
  const token=generation,data=c.data
  const latest=records.find(r=>r.id===data.port)||records.at(-1)
  // Les anciennes visites et esquisses (-1 ou 0) ne sont pas des relevés.
  pending=replayOnly&&latest?[latest]:records.filter(r=>r.revision>(data.ink?.[r.id]??0))
  function remember(r){
   if(replayOnly||c.developer&&!c.atlasTrial||data!==c.data)return
   data.ink??={};data.ink[r.id]=r.revision;c.save()
  }
  if(reduce.matches){pending.forEach(remember);pending=[]}
  lens.reset(pending.length===1&&pending[0].id!==3,homeSea(pending[0]?.id).id==='opal')
  paint(pending[0]?.id,0)
  await document.fonts.load('68px Italianno').catch(()=>{})
  if(token!==generation)return
  if(!pending.length){paint();return}
  let start=performance.now()+wait,sounded=false,paused=0
  function tick(now){
   if(token!==generation)return
   if(document.hidden||document.querySelector('dialog[open]')){
    paused||=now
   }else if(paused){start+=now-paused;paused=0}
   else if(now>=start){
    const r=pending[0]
    if(!sounded){inkSound();sounded=true}
    const t=clamp((now-start)/2870)
    paint(r.id,t)
    if(t===1){
     remember(pending.shift())
     if(!pending.length)return
     start=now+210;sounded=false
    }
   }
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function windowOnPaper(sea){
  const rect=canvas.getBoundingClientRect()
  const {x,y,width}=frameFor(sea,canvas.clientWidth,canvas.clientHeight,innerWidth/innerHeight)
  const k=rect.width/canvas.clientWidth
  return {x:rect.left+x*k,y:rect.top+y*k,width:width*k,
   ids:records.filter(r=>homeSea(r.id)===sea&&(!pending.includes(r)||r.id===inkId)).map(r=>r.id)}
 }
 function redraw(){
  lens.resize()
  if(projection){
   projection=project()
   for(const r of records){
    const p=projection.find(p=>p.sea===homeSea(r.id)).points.find(p=>p.id===r.id)
    Object.assign(r,{x:p.left,y:p.top,size:p.size})
   }
  }
  paint(inkId,progress)
 }
 return {reveal,close,windowOnPaper,redraw}
}
