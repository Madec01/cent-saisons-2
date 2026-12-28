import {departure,readEscales} from './escales.js'
import {destination} from './atlas-guide.js'
import {chartTree} from './great-tree.js'
import {afterword,vignette as storyScene} from './afterword.js'
import {chronicle} from './chronicle.js'
import {pages,messages,sketch,sheets} from './journal.js'
import {engrave} from './portolan.js'
import {regions,homeSea,accessible} from './regions.js'
import {layout} from './atlas-sea.js'
import {paperZoom} from './paper-zoom.js'
import {survey} from './chapter.js'
import {complete} from './brindelune.js'
import {STORY} from '../data/story.js'
import {coastline} from './shoreline.js'

function frameFor(sea,w,h,aspect){
 const frame=northFrame(w,h,aspect)
 if(sea.id==='north')return frame
 if(sea.id==='gorges'){
  const width=Math.min(.38*w,.22*h*aspect),height=width/aspect
  return {x:w*.78-width*.5,y:h*.497-height*.46,width,height}
 }
 if(sea.id==='wind'){
  const width=Math.min(.46*w,.21*h*aspect),height=width/aspect
  return {x:w*.692-width*.5,y:h*.795-height*.41,width,height}
 }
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
 if(f==='letterTree'||f==='reunion'){
  line([[-6,10],[0,9],[0,-6],[-7,-1],[-12,-5],[-5,-12],[4,-15],[12,-5],[6,-1],[0,-6]])
  if(f==='reunion')line([[4,9],[10,7],[10,-5],[5,-9],[11,-13],[17,-7],[10,-5]])
  else line([[5,-2],[5,4],[9,4],[9,0],[5,0]])
 }else if(f==='giantBridge'){
  line([[-14,-8],[-14,9],[-8,4],[0,1],[8,4],[14,9],[14,-8]])
  line([[-17,-5],[-9,-1],[0,0],[9,-1],[17,-5]])
 }else if(f==='whisper'||f==='windTemple'){
  line([[-12,9],[-8,8],[-8,-2],[8,-2],[8,8],[12,9],[-12,9]])
  line([[-14,-4],[0,-10],[14,-4],[-14,-4]])
  if(f==='windTemple')line([[-10,-10],[0,-17],[10,-10],[-10,-10]])
 }else if(f==='orrery'){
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
function fadedNames(g,limit){
 for(const [id,x,y,size,angle] of [[2,345,867,68,-.092],[3,684,1196,63,-.09],[4,769,689,49,.028]]){
  if(!regions[id-1]||accessible(regions[id-1],limit))continue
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
export function cartographer(c,chapter,inkSound,context){
 const story=chronicle(context,chapter)
 // Ces traits très fins sont coûteux à tesseller sur les GPU mobiles.
 // Les deux calques restent à leur résolution de zoom sur le canevas 2D.
 const canvas=document.getElementById('survey'),g=canvas.getContext('2d',{willReadFrequently:true})
 const leaves=document.getElementById('leaves'),button=document.getElementById('fragments')
 const replay=document.getElementById('redrawMap'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const lens=paperZoom(document.getElementById('chart'),document.getElementById('chartPaper'))
 let projection,records=[],frame=0,generation=0,inkId=0,progress=1,pending=[]
 const bottle=document.getElementById('bottle')
 let scene,timer
 function clearStory(){clearTimeout(timer);scene?.remove();scene=null}
 function showStory(id){
  clearStory()
  scene=storyScene(id,chapter.length)
  if(!scene)return
  document.getElementById('chart').append(scene)
  timer=setTimeout(clearStory,7700)
 }
 const open=()=>accessible(regions[1],c.limit)
 function project(){
  return regions.map(sea=>layout(innerWidth,innerHeight,sea))
 }
 replay.onclick=()=>reveal(true)
 function prepare(){
  projection=project()
  records=projection.flatMap(area=>finishedCharts(c.data,chapter,area))
  populate()
 }
 function populate(){
  const ids=sheets(c.data.memories),count=ids.length-1,latest=ids.at(-1)
  replay.hidden=reduce.matches||!count
  button.textContent='Feuillets · '+ids.length+' / '+pages.length
  leaves.replaceChildren()
  for(const i of ids){
   const [title,...lines]=pages[i]
   const h=document.createElement('h3')
   h.textContent=i?chapter[i-1].name+' · '+title:title
   const drawing=document.createElement('div')
   drawing.className='marginSketch'
   drawing.innerHTML=sketch(i)
   leaves.append(h,drawing)
   for(const text of [...lines,...(afterword(i,chapter.length)||[]).filter(Boolean)]){
    const node=document.createElement('p');node.textContent=text;leaves.append(node)
   }
   if(i){
    const see=document.createElement('button')
    see.className='reread'
    see.textContent='▷  Revoir le récit'
    see.setAttribute('aria-label','Revoir le récit · '+title)
    see.onclick=()=>story.show(i)
    leaves.append(see)
   }
  }
  document.getElementById('scraps').textContent=count?
   count+(count===1?' souvenir retrouvé':' souvenirs retrouvés')+' · '+pages[latest][0]:
   'Chaque île restaurée confie un souvenir à ce journal.'
  bottle.innerHTML=sketch(latest)+'<span></span>'
  bottle.querySelector('span').textContent=messages[latest]
  bottle.setAttribute('aria-label','Lire · '+pages[latest][0])
  const target=destination(c.data,c.limit)
  for(const sea of regions){
   const el=document.getElementById(sea.button||sea.id)
   el.hidden=!accessible(sea,c.limit)
   const {found,restored,total,newRoute}=regionProgress(c.data,chapter,c.limit,sea)
   const note=total===1?(found?'1 découverte':'0 découverte')+'   ·   '+restored+' restaurée':
    found+'/'+total+' découvertes   ·   '+restored+'/'+total+' restaurées'
   el.querySelector('text:last-child').textContent=note
   el.classList.toggle('newRoute',newRoute)
   const recommended=sea.islands.includes(target)
   el.classList.toggle('charted',restored===total)
   const caption=c.data.runs[target]?'Reprendre':target===1?'Première escale':!found?'Nouvelle région':'Prochaine escale'
   if(recommended)el.dataset.seal=caption
   else delete el.dataset.seal
   el.setAttribute('aria-label',sea.name+(recommended?' · '+caption:'')+(newRoute?' · Nouvelle escale':'')+
    ' · Îles découvertes '+found+' sur '+total+' · Îles restaurées '+restored+' sur '+total)
  }
  const label=regions.filter(r=>accessible(r,c.limit)).map(r=>r.name).join(' · ')
  canvas.setAttribute('aria-label',count?label+' · '+count+(count>1?' îles restaurées':' île restaurée'):label)
  chartTree(count,regions,c.data.memories)
  bottle.hidden=false
 }
 function read(latest){
  const dialog=document.getElementById('logbook')
  dialog.showModal()
  dialog.scrollTop=latest&&leaves.children.length?Math.max(0,leaves.querySelector('h3:last-of-type').offsetTop-24):0
 }
 document.getElementById('readJournal').onclick=()=>{
  populate()
  replay.hidden=true
  read(false)
 }
 button.onclick=()=>{replay.hidden=reduce.matches||!records.length;read(false)}
 bottle.onclick=()=>{replay.hidden=reduce.matches||!records.length;read(true)}
 function paint(id=0,t=1){
  inkId=id;progress=t
  g.setTransform(canvas.width/1000,0,0,canvas.height/1500,0,0)
  g.clearRect(0,0,1000,1500)
  g.lineJoin=g.lineCap='round'
  fadedNames(g,c.limit)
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
  if(regions[3]&&accessible(regions[3],c.limit)){
   g.save();g.setLineDash([4,8]);g.lineWidth=2;g.strokeStyle='#6c3e2aa6'
   g.beginPath();g.moveTo(745,1160);g.bezierCurveTo(921,1045,780,931,805,837)
   g.stroke();g.restore()
  }
  if(accessible(regions[2],c.limit)){
   const reach=id===7?clamp((t-.58)/.42):pending.some(r=>r.id===7)?0:1
   g.save();g.setLineDash([5,9]);g.lineWidth=2.3;g.strokeStyle='#764128ad'
   g.beginPath();g.moveTo(386,1050)
   for(let j=1;j<=64;j++){
    const u=j*reach/64,v=1-u
    g.lineTo(386*v**3+3*336*v*v*u+3*404*v*u*u+581*u**3,
     1050*v**3+3*1198*v*v*u+3*1304*v*u*u+1215*u**3)
   }
   g.stroke();g.restore()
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
  // Dans le même repère que le tracé des îles, même après rotation et zoom.
  for(const r of local){
   if(pending.includes(r)&&r.id!==id)continue
   const phase=r.id===id?clamp((t-.53)/.47):1
   const x=r.x,y=r.y,dx=(.75*innerWidth-x)*.58,dy=(.95*innerHeight-y)*.57
   g.save()
   const point=u=>[x+dx*u+Math.sin(7*u+r.id)*u*13,y+dy*u+Math.sin(9*u)*u*9]
   const strand=Array.from({length:42},(_,i)=>point(i*phase/41))
   stroke(g,strand,2.4/k,'#df9f3045')
   stroke(g,strand,.92/k,'#aa6814bf')
   for(const a of [.33,.53,.74]){
    if(phase<=a)continue
    const [u,v]=point(a),length=Math.min(1,(phase-a)*5)*.045*innerWidth
    const d=a===.53?1:-1
    stroke(g,[[u,v],[u+d*length,v+length*.23],[u+d*length*1.35,v+length*.57]],.6/k,'#ae681082')
   }
   g.restore()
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
 function close(){story.close();clearStory();generation++;cancelAnimationFrame(frame)}
 async function reveal(replayOnly=false,wait=0){
  engrave(canvas.parentElement)
  close();prepare()
  const token=generation,data=c.data
  const latest=records.at(-1)
  // Les anciennes visites et esquisses (-1 ou 0) ne sont pas des relevés.
  pending=replayOnly&&latest?[latest]:records.filter(r=>r.revision>(data.ink?.[r.id]??0))
  bottle.classList.remove('inscribed')
  // L’encre déjà enregistrée protège aussi les anciennes parties. Si plusieurs
  // relevés arrivent ensemble, le journal garde tous les récits, un seul s’ouvre.
  const first=replayOnly?null:pending.filter(r=>r.revision===1).at(-1)
  function remember(r){
   if(r.revision===1||replayOnly)bottle.classList.add('inscribed')
   if(replayOnly||c.developer&&!c.atlasTrial||data!==c.data)return
   data.ink??={};data.ink[r.id]=r.revision;c.save()
  }
  function narrate(){
   if(token!==generation||data!==c.data)return
   if(!first){
    if(replayOnly&&latest)showStory(latest.id)
    return
   }
   if(document.hidden||document.querySelector('dialog[open]')){
    frame=requestAnimationFrame(narrate)
    return
   }
   const rect=windowOnPaper(homeSea(first.id))
   const k=rect.width/innerWidth
   const next=first.id+1
   const landing=next<=chapter.length&&next<=c.limit?()=>{
    const area=projection.find(area=>area.sea===homeSea(next))
    const port=area.points.find(p=>p.id===next)
    const target=windowOnPaper(area.sea)
    const scale=target.width/innerWidth
    return [target.x+port.left*scale,target.y+port.top*scale]
   }:null
   story.show(first.id,[rect.x+k*first.x,rect.y+k*first.y],landing)
  }
  lens.reset(pending.length===1&&homeSea(pending[0].id).islands.at(-1)!==pending[0].id,homeSea(pending[0]?.id).id)
  // L'encre de la première visite fait aussi foi après une fermeture du jeu.
  // Le tracé et le récit attendent le retour du lecteur, même sans animation.
  if(!replayOnly&&(!c.developer||c.atlasTrial)&&first&&first.id===data.lastRestored){
   const pages=departure(data,chapter.length)
   if(pages.length){
    paint(first.id,0)
    await readEscales(pages,chapter[first.id-1].name)
    if(token!==generation||data!==c.data)return
    wait=0
   }
  }
  if(reduce.matches){
   pending.forEach(remember);pending=[];paint()
   if(first)frame=requestAnimationFrame(narrate)
   return
  }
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
     if(!pending.length){narrate();return}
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
