import {paperZoom} from './paper-zoom.js'
import {survey} from './chapter.js'
import {complete} from './brindelune.js'
import {STORY} from '../data/story.js'

// Une arête partagée appartient à l’intérieur des terres. Les sommets sont
// entiers sur cette grille, même pour les anses, chenaux et lacs fermés.
export function outline(tiles){
 const shores=new Map()
 const corners=[[1,-1],[1,1],[0,2],[-1,1],[-1,-1],[0,-2]]
 for(const {q,r} of tiles){
  const ring=corners.map(([x,y])=>[x+2*q+r,y+3*r])
  ring.forEach((a,i)=>{
   const b=ring[(i+1)%6]
   if(!shores.delete([b,a].join()))shores.set([a,b].join(),[a,b])
  })
 }
 const edges=new Map([...shores.values()].map(([a,b])=>[a.join(),b]))
 const loops=[]
 while(edges.size){
  let a=edges.keys().next().value
  const loop=[]
  while(edges.has(a)){
   const b=edges.get(a)
   edges.delete(a)
   loop.push([b[0]*Math.sqrt(3),b[1]])
   a=b.join()
  }
  loops.push(loop)
 }
 return loops
}

const pages=[
 ['Sur la garde','Carte repêchée dans les filets, pliée en huit. Le sel a mangé la date et presque toute la signature. Au dos, cette phrase d’une autre main…','« Si la côte te donne tort, corrige la carte. »'],
 ['Un coin de toile','Brindelune. La petite du quai m’a prêté son dé pour tracer le rond du puits. Le temps de le lui rendre, une des maisons avait changé de place. Je lui ai fait une croix au crayon.','Au matin la croix avait bougé.'],
 ['Le relevé des fonds','Au gué, j’ai laissé filer trente brasses de ligne. Quand je l’ai remontée, le plomb avait disparu. À sa place, une clef en cuivre et une étiquette à mon nom.','Je n’avais encore dit mon nom à personne.'],
 ['Le troisième feuillet','J’ai reconnu dans les prés les trois plis du papier. Jusque dans la manière dont le sentier se casse au bord de la déchirure.','J’ai refermé ma carte. Au loin, toutes les fenêtres se sont éteintes.']
]
const spots=[[610,881,268],[297,644,242],[702,393,202]]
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
 if(f==='hamlet'||f==='house'||f==='ruins'){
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
// Les côtes sont adoucies à l’échelle de la plume, sans effacer les criques.
function coastline(tiles,size){
 const loops=outline(tiles),all=loops.flat()
 const axis=i=>{
  const v=all.map(p=>p[i]),a=Math.min(...v),b=Math.max(...v)
  return [(a+b)/2,b-a]
 }
 const [cx,w]=axis(0),[cy,h]=axis(1),k=size/Math.max(w,h)
 const at=(x,y)=>[(x-cx)*k,(y-cy)*k]
 const paths=loops.map(loop=>{
  const p=[]
  loop.forEach(([x,y],i)=>{
   const [u,v]=loop[(i+1)%loop.length],[a,b]=loop[(i+loop.length-1)%loop.length]
   for(let j=0;j<9;j++){
    const t=j/9,m=(1-t)**2/2,n=t*t/2
    const [xx,yy]=at(x+(a-x)*m+(u-x)*n,y+(b-y)*m+(v-y)*n)
    p.push([xx+1.9*Math.sin(yy*.25+xx*.11),yy+1.45*Math.cos(xx*.39-yy*.13)])
   }
  })
  return [...p,p[0]]
 })
 return {paths,symbols:tiles.map(({q,r,family})=>[...at((q*2+r)*Math.sqrt(3),3*r),family,Math.min(1.25,k/10)])}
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
 for(const [i,s] of symbols.entries())if(i/symbols.length<(t-.62)/.38)vignette(g,...s)
 g.restore()
}
export function finishedCharts(data,chapter){
 return chapter.flatMap(({def:{id}},i)=>{
  const run=data.memories[id]
  if(!run)return []
  const [x,y,size]=spots[i]
  return [{id,x,y,revision:data.plays[id],...coastline(survey(id,run),size)}]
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
 let records=[],frame=0,generation=0,inkId=0,progress=1,pending=[]
 replay.onclick=()=>{lens.reset(true);reveal(true)}
 function prepare(){
  records=finishedCharts(c.data,chapter)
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
  g.save();g.translate(266,227);g.scale(.43,.43)
  g.save();g.setLineDash([12,10])
  const course=[[232,1156],[261,1075],[311,1002],[403,933]]
  if(c.data.plays[2])course.push([406,832],[356,795])
  if(c.data.plays[3])course.push([168,762],[119,602],[207,466],[417,407],[567,377])
  if(records.length)stroke(g,course,2.4,'#894b32b0');g.restore()

  const ratio=canvas.clientWidth*1.5/Math.max(1,canvas.clientHeight)
  for(const record of records){
   if(pending.includes(record)&&record.id!==id)continue
   g.save()
   g.translate(0,record.y);g.scale(1,ratio);g.translate(0,-record.y)
   drawIsland(g,record,id===record.id?t:1)
   g.restore()
  }
  if(c.data.memories[1]&&complete(c.data.book)){
   // La maison sur ses pattes, dans la marge du relevé de Nila.
   vignette(g,220,912,'house',3.3)
   for(let i=0;i<4;i++)stroke(g,[[198+16*i,936],[192+16*i,950],[203+16*i,953]],3)
  }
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
 return {reveal,close,redraw(){lens.resize();paint(inkId,progress)}}
}
