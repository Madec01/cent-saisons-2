import {sapStart} from './roots.js'

export const takeoffTime=1.72
// Plan de caméra déterministe, indépendant du score et de la simulation.
const duration=23
const clamp=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,t)=>a+(b-a)*t
// Avant le survol, retrouver le vrai bosquet, même depuis un bord de l’île.
export const awakeningTime=5
export function awakeningFrame(t,old,tree,aspect,shot){
 const scale=Math.max(1,aspect*1.12)
 const distance=Math.hypot(old.cx-tree.x,old.cz-tree.z)
 const wide=Math.max(old.span,1.35*distance*scale)
 const approach=smooth(t/2.42),pan=smooth(t/1.94)
 // La sève et la caméra continuent sans palier pendant l’envol des hirondelles.
 // Interpoler la racine carrée de la largeur garde le pied de l’arbre lisible
 // au départ, puis dévoile les caps avant que la lumière ne s’éteigne.
 const lift=smooth((t-sapStart)/(awakeningTime+takeoffTime-sapStart))
 const width=old.span*(wide/old.span)**smooth(t/.94)
 const close=width*(2.84*scale/width)**approach
 const span=mix(Math.sqrt(close),Math.sqrt(shot.width),lift)**2
 const drift=lift*(Math.sqrt(close)+Math.sqrt(span))/(Math.sqrt(close)+Math.sqrt(shot.width))
 return {
  cx:mix(mix(old.cx,tree.x,pan),shot.x,drift),
  cz:mix(mix(old.cz,tree.z,pan),shot.z,drift),
  cy:mix(mix(old.cy,tree.y+.1,approach),.27,lift),
  angle:mix(mix(old.angle,.61,approach),shot.pitch,lift),
  yaw:shot.yaw-.27*smooth(t/2.12)*(1-smooth((t-2.12)/(awakeningTime-2.12))),
  span
 }
}
const loc=({q,r})=>({x:Math.sqrt(3)*(2*q+r),z:3*r})
function bounds(cells,title){
 const points=cells.map(loc)
 const xs=points.map(t=>t.x),zs=points.map(t=>t.z)
 const x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2
 const radius=Math.max(...points.map(t=>Math.hypot(t.x-x,t.z-z)))+2
 if(points.length===1&&title==='Les vergers')title='Le verger'
 return {x,z,radius,title,count:points.length}
}
export function voyage(board,water,title,startYaw){
 const all=bounds([...board.tiles.values()],title)
 const largest=(family,label)=>{
  const region=board.regions(family).sort((a,b)=>b.cells.length-a.cells.length)[0]
  return region&&bounds(region.cells,label)
 }
 const forest=largest('forest','La plus grande forêt')
 const village=largest('hamlet','Le plus grand village')
 const field=largest('field','Les terres cultivées')
 const river=water.bodies.filter(b=>b.kind==='river'&&!b.inlet43).sort((a,b)=>b.chain.length-a.chain.length)[0]
 const coast=water.bodies.filter(b=>b.inlet43).sort((a,b)=>b.cells.length-a.cells.length)[0]
 const waterView=river?bounds(river.cells,'La plus longue rivière'):coast?bounds(coast.cells,coast.inlet43):largest('water','Les eaux intérieures')
 const stops=[forest||largest('meadow','Les prairies'),waterView||largest('rock','Les sommets'),
  largest('orchard','Les vergers')||field,village].map(a=>a||all)
 const plan=[[0,all,.89,8.35],[3.1,stops[0],.65,10.6],[4.3,stops[0],.66,11.3],
  [7.6,stops[1],.78,13.4],[8.8,stops[1],.76,14.4],[12,stops[2],.62,16.3],
  [13.3,stops[2],.65,16.95],[16.4,stops[3],.56,18.55],[17.9,stops[3],.55,22.4],
  [19.9,all,.77,30.5],[21.5,all,.89,33.85],[duration,all,.89,33.85]]
 function frame(time,ratio,takeoff=false){
  const t=clamp(time/duration)*duration
  const at=j=>takeoff&&j===1?4.05:plan[j][0]
  const i=plan.findIndex((p,j)=>j>0&&at(j)>=t)
  const [,from,pitch,hour]=plan[i-1],[,to,nextPitch,nextHour]=plan[i]
  // Le premier plan accompagne la montée, puis rejoint la forêt avant l’été.
  const a=takeoff&&i===1?takeoffTime:at(i-1),b=at(i)
  const u=smooth((t-a)/(b-a)),arc=smooth(t/21.5)
  const season=t<4.5?0:t<9?1:t<13.45?2:3
  const stop=stops[season]
  const width=p=>p===all?(all.radius*2+2)*Math.max(1.06,ratio*1.24):
   Math.min(all.radius*2,Math.max(7.7,p.radius*1.86))*Math.max(1,ratio*1.05)
  const start=[takeoff?1.65:0,4.5,9,13.45][season],end=[4.5,9,13.45,18.4][season]
  return {x:mix(from.x,to.x,u),z:mix(from.z,to.z,u),pitch:mix(pitch,nextPitch,u),
   width:mix(width(from),width(to),u),yaw:startYaw+2*Math.PI*arc,
   solar:mix(hour,nextHour,u)%24,season,stop,start,
   summer:smooth((t-4.5)/2.45),fall:smooth((t-9)/2.55),frost:smooth((t-13.45)/2.35),
   opacity:smooth((t-start)/.94)*smooth((end-t)/.52),
   scoreProgress:smooth((t-19.85)/2.12),done:t>=duration}
 }
 return {frame,duration,stops,all}
}

// Impression d’une image du rendu WebGL, avec un cadre et une légende.
export function postcard(canvas,name,score,stars,{plates=[],date=""}={}){
 const card=document.createElement('canvas'),w=card.width=1200
 const h=card.height=1096,c=card.getContext('2d')
 c.fillStyle='#fff9e8';c.fillRect(0,0,w,h)
 const cut=Math.min(canvas.width,canvas.height*1.35)
 c.drawImage(canvas,(canvas.width-cut)/2,(canvas.height-cut/1.35)/2,cut,cut/1.35,40,40,1120,830)
 const step=plates.length>3?142:174,width=1060-plates.length*(step+1)
 c.fillStyle='#19463d';c.font='96px Italianno, cursive';c.fillText(name,58,979,width)
 c.fillStyle='#785733';c.font='27px Georgia'
 c.fillText('Cent Saisons    ·    '+score+' pts    ·    '+'★'.repeat(stars)+'☆'.repeat(3-stars)+(date?'    ·    '+date:''),60,1046,width)
 plates.forEach((plate,i)=>{
  c.save()
  c.translate(1061-step*(plates.length-i-1),983+(i%2?7:-5));c.rotate([-.15,.09,-.07,.08][i])
  if(plates.length>3)c.scale(.835,.835)
  c.drawImage(plate,-93,-93,186,186)
  c.restore()
 })
 const link=document.createElement('a')
 link.download='Cent-Saisons-'+name.replace(/[^\p{L}\d]+/gu,'-')+'.jpg'
 link.href=card.toDataURL('image/jpeg',.94)
 link.click()
 return card
}
