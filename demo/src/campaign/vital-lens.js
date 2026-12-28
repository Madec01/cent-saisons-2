// Les liens sont projetés sur le paysage et n'interceptent aucun geste.
// L'analyse de l'île se fait lors de la mise à jour du HUD, jamais par image.
import {Vector3,Raycaster} from '../../vendor/three.module.min.js'
import {key} from '../game/hex.js'
import {links,tileName} from './lessons.js'
import {vitality,tiers} from './vitality.js'

const rare=['','','','','Terre remarquable','Terre rare','Terre exceptionnelle']
export const savedCredit=n=>n?' · '+(n/100).toFixed(2).replace('.',',')+' pt reporté':''
const factor=n=>'×'+n.toFixed(2).replace('.',',')
const stages=['Naissance','Enracinement','Croissance','Épanouissement','Prospérité','Abondance','Harmonie parfaite']
const $=id=>document.getElementById(id)
const id=t=>key(t.q,t.r)
const count=n=>n===1?'1 terre évolue':n+' terres évoluent'
const mint='#aff6bb',amber='#ffca84'
function add(parent,tag,text){
 const node=document.createElement(tag)
 node.textContent=text
 parent.append(node)
 return node
}

const mark=pts=>pts>1?'++':pts>0?'+':pts<0?'−':'•'
const quality=pts=>pts>1?'excellent':pts>0?'bon':pts<0?'défavorable':'neutre'

// Les affinités des deux terres restent les mêmes en hiver, même quand
// leurs points de saison changent. La tendance globale peut, elle, diverger.
export function matchSummary(links){
 if(!links.length)return 'Aucun lien'
 const good=links.filter(l=>l.pts>0).length
 const bad=links.filter(l=>l.pts<0).length
 if(links.length===1)return links[0].pts===1?'Bon lien':'Lien '+quality(links[0].pts)
 if(!good&&!bad)return 'Liens neutres'
 if(good&&bad)return good+(good>1?' bons liens':' bon lien')+' · '+bad+(bad>1?' désaccords':' désaccord')
 if(bad)return bad===1?'1 désaccord':bad+' désaccords'
 if(links.every(l=>l.pts>1))return good+' excellents liens'
 return good===1?'1 bon lien':good+' bons liens'
}
export function previewLinks(box,v,candidate,island){
 if(!v)return
 const {before,after,changes,base,bonus}=v
 const local=after.cells.get(id(candidate))
 const line=add(box,'p','Harmonie de l’île · '+before.percent+' % → '+after.percent+' %')
 line.className='lensCalculation'
 for(const {tile,pts} of local?.links||[]){
  add(line,'span',mark(pts)+'  '+tileName(candidate.tile,island)+' et '+tileName(tile,island)+' · lien '+quality(pts))
 }
 if(changes.length){
  const best=changes.reduce((a,b)=>a.to>b.to?a:b)
  const place=after.cells.get(id(best))?.tile
  add(line,'span',count(changes.length)+(rare[best.to]&&place?' · '+rare[best.to]+' ('+tileName(place,island)+')':''))
 }
 if(local?.good&&after.percent<=before.percent)
  add(line,'span','Un bon voisin fait grandir sa terre. Le pourcentage tient compte de tous les liens de l’île et de leur diversité.')
 if(base>0&&v.factor>1){
  add(line,'span',base+' pts '+factor(v.factor)+' · '+(bonus?'+'+bonus+' pt'+(bonus>1?'s':''):'aucun point entier en plus')+savedCredit(v.credit)+'. Les fractions se cumulent.')
 }
 if(before.factor!==after.factor)add(line,'span','Dès la prochaine pose · '+factor(after.factor))
}

export function vitalityLens(cv,camera,groundAt,request){
 const toggle=$('vitalToggle'),layer=$('vitalLens'),note=$('vitalNote')
 const canvas=layer.querySelector('canvas'),ctx=canvas.getContext('2d')
 const point=new Vector3(),ray=new Raycaster()
 let active=false,held=null,pending,now,preview,local,island,menu=false
 let width,height,stamp='',dirty=true
 function updating(){
  dirty=true
  toggle.setAttribute('aria-pressed',String(active))
  if(now)toggle.setAttribute('aria-label',(active?'Masquer':'Afficher')+' les liens d’harmonie · '+now.percent+' % · '+factor(now.factor))
  if(!active&&!held)layer.hidden=true
 }
 function cancel(){
  clearTimeout(pending)
  pending=null
  if(!held)return false
  held=null;note.hidden=true;updating();request()
  return true
 }
 function reset(){
  cancel()
  now=preview=local=null;menu=active=false
  toggle.hidden=true
  updating()
 }
 function switchLens(){
  if(!now||!menu)return
  active=!active
  updating();forecast()
  request()
 }
 toggle.onclick=switchLens
 window.addEventListener('blur',cancel)
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active&&!document.querySelector('dialog[open]'))switchLens()
 })
 function update(c,estimate,enabled,candidate){
  now=vitality(c.game)
  island=c.id
  menu=enabled&&!!now
  toggle.hidden=!menu
  preview=estimate?.vitality
  local=menu&&candidate&&preview?.after.cells.get(id(candidate))
  if(!menu){active=false;cancel()}
  updating()
  if(!menu)return
  toggle.querySelector('span').textContent=now.percent+' %'
  toggle.querySelector('small').textContent=factor(now.factor)
  const tier=tiers.findLastIndex(([min])=>now.percent>=min)
  toggle.querySelectorAll('svg .bud').forEach((el,i)=>el.style.opacity=i<tier?'1':'.21')
 }
 function forecast(){
  const detail=$('explainPose')
  detail.querySelector('.lensDelta')?.remove()
  if(local&&!detail.hidden){
   const {before,after}=preview
   const change=before.percent===after.percent?before.percent+' % stable':before.percent+' → '+after.percent+' %'
   const rise=preview.changes.filter(c=>c.from>0&&c.to>=3).length
   const line=add(detail,'span','Harmonie '+change+' · '+matchSummary(local.links)+
    (rise?' · '+count(rise):preview.credit?savedCredit(preview.credit):''))
   line.className='lensDelta'
   line.dataset.trend=Math.sign(after.percent-before.percent)
  }
 }
 function report(box,line){
  if(!now)return
  line('Harmonie · '+now.name,now.percent+' %',true)
  line('Points de pose',factor(now.factor))
  line('Bons liens',now.good)
  line('Excellents liens',now.excellent)
  line('Liens défavorables',now.bad)
  line('Liens neutres',now.neutral)
  line('Régions closes',now.closed)
  if(now.landmarks)line('Paysages remarquables',now.landmarks)
  const next=tiers.find(([n])=>n===now.next)
  const info=add(box,'p',next?'À '+now.next+' % · '+next[2]+' '+factor(next[1]/100):'Dernier palier atteint.')
  info.className='lensCalculation'
  add(info,'span','Le bonus porte sur les poses positives. Les fractions se cumulent d’une pose à l’autre.')
  if(menu){
   const control=add(box,'button',active?'Masquer les liens':'Afficher les liens')
   control.type='button'
   control.onclick=()=>{$('account').close();switchLens()}
   add(box,'p','Une feuille pour un bon lien, deux pour un excellent. Une branche sèche marque une incompatibilité. Maintiens le doigt sur une terre pour l’inspecter.')
  }
 }
 function press(e,valid){
  cancel()
  if(!menu||e.button!==0)return
  const rect=cv.getBoundingClientRect()
  const x=e.clientX-rect.left,y=e.clientY-rect.top
  pending=setTimeout(()=>{
   if(!menu||!valid()||document.querySelector('dialog[open]'))return
   // Descendre le long du rayon pour reconnaître aussi une montagne inclinée.
   ray.setFromCamera({x:x/rect.width*2-1,y:1-y/rect.height*2},camera)
   let found
   for(let h=3.45;h>=-.07;h-=.05){
    const p=ray.ray.at((h-ray.ray.origin.y)/ray.ray.direction.y,point)
    const t=groundAt(p.x,p.z)
    if(t&&Math.max(.01,t.H?.(p.x,p.z)||0)>=h){found=t;break}
   }
   const cell=found&&now.cells.get(id(found))
   if(!cell)return
   held=cell;updating()
   note.replaceChildren()
   add(note,'strong',tileName(cell.tile,island)+' · '+stages[cell.level])
   const petals=add(note,'span','')
   petals.className='vitalPetals'
   petals.setAttribute('aria-label',cell.level+' sur 6')
   for(let i=0;i<6;i++)add(petals,'i','').className=i<cell.level?'green':''
   const details=cell.links.map(l=>mark(l.pts)+' '+tileName(l.tile,island)+' ('+quality(l.pts)+')')
   if(cell.coastal)details.push('Lien naturel +1')
   if(rare[cell.level])details.push(rare[cell.level])
   if(2*cell.bad>Math.max(0,cell.good-2))details.push('Floraison freinée')
   add(note,'span',details.join(' · ')||'Aucune affinité pour le moment')
   const advice=links(cell.tile.family,island).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1])
   if(advice.length&&cell.level<6&&cell.links.length<6)
    add(note,'em','Voisins favorables · '+advice.slice(0,3).map(a=>a[0]).join(', '))
   note.hidden=false
   note.style.left=Math.max(8,Math.min(innerWidth-note.offsetWidth-8,e.clientX-note.offsetWidth/2))+'px'
   const top=e.clientY-note.offsetHeight-44
   note.style.top=Math.max(8,Math.min(innerHeight-note.offsetHeight-8,top>8?top:e.clientY+44))+'px'
   request()
  },480)
 }
 function leaf(x,y,angle,size,color=mint){
  ctx.save()
  ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size)
  ctx.beginPath();ctx.moveTo(-.93,0);ctx.bezierCurveTo(-.5,-.88,.5,-.54,1,0)
  ctx.bezierCurveTo(.56,.36,-.24,.81,-.93,0)
  ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#163a33';ctx.lineWidth=.14;ctx.stroke()
  ctx.beginPath();ctx.moveTo(-.82,0);ctx.lineTo(.38,0)
  ctx.lineWidth=.1;ctx.stroke();ctx.restore()
 }
 function pixel(t,y=.13){
  point.set(Math.sqrt(12)*(t.q+t.r/2),y,t.r*3).project(camera)
  return [(1+point.x)*width/2,(1-point.y)*height/2]
 }
 function drawLink({a,b,pts},size){
  if(!pts||held&&id(a)!==id(held.tile)&&id(b)!==id(held.tile))return
  const [x,y]=pixel(a),[u,v]=pixel(b)
  const mx=(x+u)/2,my=(y+v)/2
  if(mx< -20||mx>width+20||my< -20||my>height+20)return
  const angle=Math.atan2(v-y,u-x)
  const strong=pts>1,bad=pts<0,s=Math.min(size,Math.hypot(u-x,v-y)*.22)
  ctx.save()
  ctx.translate(mx,my);ctx.rotate(angle);ctx.scale(s,s)
  ctx.beginPath();ctx.moveTo(-1.6,.24);ctx.quadraticCurveTo(-.43,-.45,1.58,.08)
  if(bad){ctx.moveTo(-.5,-.08);ctx.lineTo(-.92,-.73);ctx.moveTo(.28,-.04);ctx.lineTo(.86,.64)}
  ctx.lineCap='round';ctx.lineWidth=.57;ctx.strokeStyle='#0c332fce';ctx.stroke()
  ctx.lineWidth=.27;ctx.strokeStyle=bad?'#ff9b70':'#fff4c4';ctx.stroke()
  if(!bad){
   leaf(strong?.38:.23,-.35,-.56,.84,strong?'#60e3a8':mint)
   if(strong)leaf(-.27,.26,2.52,.83)
  }
  ctx.restore()
 }
 // Sur l’aperçu seul, pas de voile sombre et pas de décor sur les autres terres.
 function markNeighbors(cell){
  const [x,y]=pixel(cell.tile)
  const span=width*3.46/(camera.right-camera.left)
  const size=Math.max(9,Math.min(15,span*.26))
  ctx.save()
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold '+size+'px system-ui'
  for(const {tile,pts} of cell.links){
   const [u,v]=pixel(tile)
   const a=(x+u)/2,b=(y+v)/2
   const r=size*(pts>1?.86:.61)
   ctx.fillStyle='#07313cde'
   ctx.beginPath();ctx.ellipse(a,b,r,size*.62,0,0,2*Math.PI);ctx.fill()
   ctx.fillStyle=pts>0?'#c2ffb6':pts<0?'#ffb49a':'#fff3db'
   ctx.fillText(mark(pts),a,b-size*.045)
  }
  ctx.restore()
 }
 function frame(allowed){
  if(!allowed||!now||!active&&!held&&!local){
   if(!layer.hidden){layer.hidden=true;dirty=true}
   return
  }
  const state=[cv.clientWidth,cv.clientHeight,camera.right,...camera.matrixWorld.elements].join(',')
  if(!dirty&&stamp===state)return
  dirty=false;stamp=state
  width=cv.clientWidth;height=cv.clientHeight
  const scale=Math.min(2,devicePixelRatio)
  if(canvas.width!==Math.round(width*scale)||canvas.height!==Math.round(height*scale)){
   canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale)
   ctx.setTransform(scale,0,0,scale,0,0)
  }
  layer.hidden=false
  ctx.clearRect(0,0,width,height)
  if(!active&&!held){markNeighbors(local);return}
  ctx.fillStyle='rgba(6,34,41,.24)';ctx.fillRect(0,0,width,height)
  const size=Math.max(3,Math.min(11,width*3.46/(camera.right-camera.left)*.16))
  const stateNow=held?now:preview?.after||now
  for(const link of stateNow.links){
   if(!held&&local&&(link.a===local.tile||link.b===local.tile))continue
   drawLink(link,size)
  }
  for(const cell of stateNow.cells.values()){
   if(held&&id(cell.tile)!==id(held.tile))continue
   if(cell.level!==6)continue
   const [x,y]=pixel(cell.tile)
   for(let j=0;j<5;j++){
    const a=2*Math.PI*j/5
    leaf(x+size*.66*Math.cos(a),y+size*.66*Math.sin(a),a,.6,'#ffe7ab')
   }
  }
  const changes=held?[held.tile]:preview?.changes||[]
  for(const t of changes){
   const [x,y]=pixel(t)
   ctx.beginPath();ctx.arc(x,y,size*1.65,.18,Math.PI*1.91)
   ctx.strokeStyle='#0b3138';ctx.lineWidth=3.7;ctx.stroke()
   ctx.strokeStyle=held?'#fff5cf':t.to<t.from?amber:mint;ctx.lineWidth=1.8;ctx.stroke()
  }
  if(local&&!held)markNeighbors(local)
 }
 return {update,frame,reset,report,press,cancel,forecast,get active(){return active}}
}
