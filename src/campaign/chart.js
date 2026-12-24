import {survey} from './chapter.js'
import {complete} from './brindelune.js'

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
function cursive(g,text,x,y,size,angle=0,fraction=1){
 g.save();g.translate(x,y);g.rotate(angle)
 g.font=size+'px Italianno, cursive';g.textAlign='center';g.fillStyle=ink
 const w=g.measureText(text).width+44
 g.beginPath();g.rect(-w/2,-size,w*clamp(fraction),size*1.6);g.clip()
 g.fillText(text,0,0)
 g.restore()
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
function drawIsland(g,record,t){
 const {x,y,size,paths,name,visited,done,symbols,id}=record
 g.save();g.translate(x,y)
 const end=clamp(t*1.85)
 for(const line of paths){
  const points=line.slice(0,Math.ceil(line.length*end))
  if(!points.length)continue
  if(visited){
   for(let i=1;i<=3;i++)stroke(g,points.map(([a,b])=>[a*(1+i*.054),b*(1+i*.054)]),1.2,'rgba(91,70,44,'+(.54-i*.13)+')')
   for(let j=1;j<points.length;j+=4){
    const [a,b]=points[j],[u,v]=points[j-1]
    stroke(g,[[a,b],[a+(b-v)*1.6,b+(u-a)*1.6]],1,'#72573699')
   }
  }
  stroke(g,points,visited?2.8:1.75,visited?ink:'#5e5449a0')
  if(end===1&&visited){g.fillStyle='#95682815';g.fill()}
 }
 if(done)for(const [i,s] of symbols.entries())if(i/symbols.length<(t-.49)*4.7)vignette(g,...s)
 if(visited)cursive(g,name,0,size*.53+62,id===1?82:68,-.072,(t-.67)*3.1)
 else cursive(g,'?',0,20,73,-.08,end)
 g.restore()
}
export function cartographer(c,chapter,inkSound){
 const canvas=document.getElementById('survey'),g=canvas.getContext('2d')
 const leaves=document.getElementById('leaves'),button=document.getElementById('fragments')
 const replay=document.getElementById('redrawMap'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let records=[],frame=0,generation=0,delay,inkId=0,progress=1
 replay.onclick=()=>reveal(c.data.port||records.filter(r=>r.visited).at(-1)?.id)
 function prepare(){
  records=[]
  chapter.forEach(({name,def:{id}},i)=>{
   if(id>c.limit)return
   const [x,y,size]=spots[i],done=!!c.data.memories[id],run=c.data.memories[id]||c.data.runs[id]
   const tiles=run?survey(id,run):[]
   const shape=tiles.length?tiles:[[0,0],[1,0],[0,1],[-1,1],[-1,0],[1,-1],[0,-1],[1,1],[-2,1]].map(([q,r])=>({q,r}))
   records.push({id,x,y,size,name,visited:!!run,done,...coastline(shape,size)})
  })
  const count=Object.keys(c.data.memories).length
  replay.hidden=reduce.matches||!records.some(r=>r.visited)
  button.textContent='Feuillets · '+(count+1)+' / '+pages.length
  leaves.replaceChildren()
  pages.slice(0,1+count).forEach(([title,...lines])=>{
   const h=document.createElement('h3')
   h.textContent=title;leaves.append(h)
   for(const text of lines){
    const node=document.createElement('p');node.textContent=text;leaves.append(node)
   }
  })
  canvas.setAttribute('aria-label',records.filter(r=>r.visited).map(r=>r.name).join(', ')||'Carte incomplète du Nord')
 }
 button.onclick=()=>document.getElementById('logbook').showModal()
 function paint(id=0,t=1){
  inkId=id;progress=t
  g.clearRect(0,0,1000,1500)
  g.lineJoin=g.lineCap='round'
  cursive(g,'Archipel du Nord',560,193,93,-.068)
  stroke(g,[[321,225],[459,213],[794,189],[817,190]],1.5,'#72583b')
  // Anciens sondages, écueils et coups de sonde épars.
  for(const [x,y,n] of [[230,996,7],[865,685,4],[456,391,5],[297,317,3],[141,1120,4],[858,1108,5]]){
   for(let i=0;i<n;i++){
    const a=x+i*22,b=y+Math.sin(i*1.5)*35
    g.fillStyle='#5e4735a1';g.font='italic 21px Georgia';g.fillText(String(3+Math.round(9*Math.abs(Math.sin(i+x)))),a,b)
    for(let j=0;j<6;j++)g.fillRect(a+14*Math.sin(j+5*i),b-34+14*Math.sin(i+3*j),2,2)
   }
  }
  g.save();g.setLineDash([12,10])
  const course=[[177,1267],[251,1172],[291,1045],[403,933]]
  if(c.data.plays[1])course.push([406,832],[356,795])
  if(c.data.plays[2])course.push([168,762],[119,602],[207,466],[417,407],[567,377])
  stroke(g,course,2.4,'#894b32b0');g.restore()
  cursive(g,'Parages incertains',693,1205,53,-.075)
  const ratio=canvas.clientWidth*1.5/Math.max(1,canvas.clientHeight)
  for(const record of records){
   g.save()
   g.translate(0,record.y);g.scale(1,ratio);g.translate(0,-record.y)
   drawIsland(g,record,id===record.id?t:1)
   g.restore()
  }
  if(complete(c.data.book)){
   // La maison sur ses pattes, dans la marge du relevé de Nila.
   vignette(g,220,912,'house',3.3)
   for(let i=0;i<4;i++)stroke(g,[[198+16*i,936],[192+16*i,950],[203+16*i,953]],3)
   cursive(g,'Vue de nuit',225,990,43,-.1)
  }
 }
 function close(){generation++;clearTimeout(delay);cancelAnimationFrame(frame)}
 async function reveal(id,wait=0){
  close();prepare()
  const token=generation
  paint(id,id?0:1)
  await document.fonts.load('68px Italianno').catch(()=>{})
  if(token!==generation)return
  if(!id){paint();return}
  delay=setTimeout(()=>{if(generation===token)inkSound()},wait)
  const start=performance.now()+wait
  function tick(now){
   const t=clamp((now-start)/3110)
   if(t>0)paint(id,t)
   if(t<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 return {reveal,close,redraw:()=>paint(inkId,progress)}
}
