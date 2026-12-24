import {layout} from './atlas-sea.js'
import {paperZoom} from './paper-zoom.js'
import {survey} from './chapter.js'
import {complete} from './brindelune.js'
import {STORY} from '../data/story.js'
import {coastline} from './shoreline.js'

const pages=[
 ['Sur la garde','Carte repêchée dans les filets, pliée en huit. Le sel a mangé la date et presque toute la signature. Au dos, cette phrase d’une autre main…','« Si la côte te donne tort, corrige la carte. »'],
 ['Un coin de toile','Brindelune. La petite du quai m’a prêté son dé pour tracer le rond du puits. Le temps de le lui rendre, une des maisons avait changé de place. Je lui ai fait une croix au crayon.','Au matin la croix avait bougé.'],
 ['Le relevé des fonds','À Rocambre, le long du quai, j’ai compté sept bateaux amarrés bord à bord. Sur le dernier, un petit garçon en ciré jaune m’a tendu un fil rouge.','« Attache-le bien, cette fois. »'],
 ['Le troisième feuillet','À Plumepré, j’ai dû laisser ma carte à sécher près du moulin. Une oie a marché dessus. On retrouve ses pas jusque dans le grand large.','Lison m’a défendu d’y toucher. C’est le sceau de la présidente.']
]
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
 if(f==='mill'||f==='beacon'){
  line([[-9,9],[-6,-7],[6,-7],[9,9],[-9,9]])
  line([[-8,-7],[0,-14],[8,-7]])
  if(f==='mill'){line([[-12,-14],[12,8]]);line([[-12,8],[12,-14]])}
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
function fadedNames(g){
 for(const [id,x,y,size,angle] of [[2,345,867,68,-.092],[3,684,1196,63,-.09]]){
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
  for(let i=1;i<=3;i++)stroke(g,points.map(([a,b])=>[a*(1+i*.054),b*(1+i*.054)]),1.2,'rgba(91,70,44,'+(.54-i*.13)+')')
  for(let j=1;j<points.length;j+=4){
   const [a,b]=points[j],[u,v]=points[j-1]
   stroke(g,[[a,b],[a+(b-v)*1.6,b+(u-a)*1.6]],1,'#72573699')
  }
  stroke(g,points,2.8)
  if(end===1){g.fillStyle='#95682815';g.fill()}
 }
 for(const [i,s] of symbols.entries())if(i/symbols.length<(t-.62)/.38)vignette(g,s[0],s[1],s[2],Math.min(1.25,s[3]/10))
 g.restore()
}
export function finishedCharts(data,chapter,region=layout(390,844)){
 return chapter.flatMap(({def:{id}},i)=>{
  const run=data.memories[id]
  if(!run)return []
  const {left:x,top:y,size}=region.points[i]
  return [{id,x,y,size,revision:data.plays[id],...coastline(survey(id,run),240)}]
 })
}
// Une première escale suffit. Rejouer une île terminée ne la compte pas deux fois.
export function regionProgress({runs,memories},chapter,limit){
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
 replay.onclick=()=>{lens.reset(true);reveal(true)}
 function prepare(){
  projection=layout(innerWidth,innerHeight)
  records=finishedCharts(c.data,chapter,projection)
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
  const label=STORY.archipelagos[1].name
  const {found,restored,total,newRoute}=regionProgress(c.data,chapter,c.limit)
  const north=document.getElementById('north')
  const note=found+'/'+total+' découvertes   ·   '+restored+'/'+total+' restaurées'
  north.querySelector('#regionCounts').textContent=note
  north.classList.toggle('newRoute',newRoute)
  north.setAttribute('aria-label','Explorer l’'+label+(newRoute?' · Nouvelle escale':'')+
   ' · Îles découvertes '+found+' sur '+total+' · Îles restaurées '+restored+' sur '+total)
  canvas.setAttribute('aria-label',count?label+' · '+count+(count>1?' îles restaurées':' île restaurée'):label)
 }
 button.onclick=()=>document.getElementById('logbook').showModal()
 function paint(id=0,t=1){
  inkId=id;progress=t
  g.setTransform(canvas.width/1000,0,0,canvas.height/1500,0,0)
  g.clearRect(0,0,1000,1500)
  g.lineJoin=g.lineCap='round'
  fadedNames(g)
  ship(g,178,1210)
  // Anciens sondages, écueils et coups de sonde épars.
  for(const [x,y,n] of [[230,996,7],[865,685,4],[692,748,5],[179,375,3],[141,1120,4],[858,1108,5]]){
   for(let i=0;i<n;i++){
    const a=x+i*22,b=y+Math.sin(i*1.5)*35
    g.fillStyle='#5e4735a1';g.font='italic 21px Georgia';g.fillText(String(3+Math.round(9*Math.abs(Math.sin(i+x)))),a,b)
    for(let j=0;j<6;j++)g.fillRect(a+14*Math.sin(j+5*i),b-34+14*Math.sin(i+3*j),2,2)
   }
  }
  g.save();g.setLineDash([9,10])
  stroke(g,[[200,1146],[278,1007],[397,930],[366,724]],1.9,'#89533290');g.restore()
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const frame=northFrame(w,h,innerWidth/innerHeight)
  g.save()
  g.scale(1000/w,1500/h)
  g.translate(frame.x,frame.y)
  const k=frame.width/innerWidth
  g.scale(k,k)
  if(records.length){
   // La route s’arrête au large de chaque relevé.
   g.save();g.setLineDash([2/k,2/k])
   let a=.12*innerWidth,b=.82*innerHeight
   g.beginPath();g.moveTo(a,b)
   for(const {x,y,size} of records){
    const u=x-.73*size
    g.bezierCurveTo(a,b+(y-b)*.42,u-.48*size,y+.37*size,u,y)
    a=u;b=y
   }
   g.lineWidth=.48/k;g.strokeStyle='#894b3290';g.stroke();g.restore()
  }
  for(const record of records){
   if(pending.includes(record)&&record.id!==id)continue
   const size=record.size
   g.save();g.translate(record.x,record.y)
   const scale=size/240
   g.scale(scale,scale)
   drawIsland(g,{...record,x:0,y:0},id===record.id?t:1)
   g.restore()
  }
  if(c.data.memories[1]&&complete(c.data.book))vignette(g,.25*innerWidth,.61*innerHeight,'house',1.45)
  g.restore()
 }
 function close(){generation++;cancelAnimationFrame(frame)}
 async function reveal(replayOnly=false,wait=0){
  close();prepare()
  const token=generation,data=c.data
  const latest=records.find(r=>r.id===data.port)||records.at(-1)
  // Les anciennes visites et esquisses (-1 ou 0) ne sont pas des relevés.
  pending=replayOnly&&latest?[latest]:records.filter(r=>r.revision>(data.ink?.[r.id]??0))
  function remember(r){
   if(replayOnly||c.developer||data!==c.data)return
   data.ink??={};data.ink[r.id]=r.revision;c.save()
  }
  if(reduce.matches){pending.forEach(remember);pending=[]}
  if(!replayOnly)lens.reset(!!pending.length)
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
 function windowOnPaper(){
  const rect=canvas.getBoundingClientRect()
  const {x,y,width}=northFrame(canvas.clientWidth,canvas.clientHeight,innerWidth/innerHeight)
  const k=rect.width/canvas.clientWidth
  return {x:rect.left+x*k,y:rect.top+y*k,width:width*k,
   ids:records.filter(r=>!pending.includes(r)||r.id===inkId).map(r=>r.id)}
 }
 function redraw(){
  lens.resize()
  if(projection){
   projection=layout(innerWidth,innerHeight)
   for(const r of records){
    const p=projection.points[r.id-1]
    Object.assign(r,{x:p.left,y:p.top,size:p.size})
   }
  }
  paint(inkId,progress)
 }
 return {reveal,close,windowOnPaper,redraw}
}
