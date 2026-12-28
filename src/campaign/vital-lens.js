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
const percent=cell=>Math.round(100*cell.level/6)+' %'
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
 let width,height,stamp='',dirty=true,board,selected=null,slope
 const caption=add(layer,'div',''),title=add(caption,'strong',''),subtitle=add(caption,'span','')
 caption.className='lensCaption'
 caption.setAttribute('role','status')
 const keyBar=add(layer,'div','')
 keyBar.className='lensKey'
 for(const [text,kind] of [['Bon','good'],['Excellent','best'],['Désaccord','bad']]){
  add(keyBar,'span',text).className=kind
 }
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
  now=preview=local=board=selected=null;menu=active=false
  toggle.hidden=true
  updating()
 }
 let consulted=false,occupied=[]
 function switchLens(){
  if(!now||!menu)return
  active=!active;selected=null
  if(active){
   layer.classList.toggle('compact',consulted)
   consulted=true
  }
  updating();forecast()
  request()
 }
 toggle.onclick=switchLens
 window.addEventListener('blur',cancel)
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active&&!document.querySelector('dialog[open]'))switchLens()
 })
 function update(c,estimate,enabled,candidate){
  if(board!==c.game.board||candidate||!enabled)selected=null
  board=c.game.board
  now=vitality(c.game)
  if(selected&&!now?.cells.has(id(selected)))selected=null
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
  detail.querySelector('.lensChallenge')?.remove()
  if(local&&!detail.hidden){
   const tip=$('cycleHint')
   if(active&&!tip.hidden&&tip.textContent.startsWith('✿ Défi paysage'))
    add(detail,'span',' · '+tip.textContent).className='lensChallenge'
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
   add(box,'p','Le pourcentage sur une terre indique son épanouissement sur six rangs. Touche une terre pour isoler sa région. Maintiens le doigt pour lire chaque côté.')
  }
 }
 function underFinger(x,y){
  const rect=cv.getBoundingClientRect()
  ray.setFromCamera({x:(x-rect.left)/rect.width*2-1,y:1-(y-rect.top)/rect.height*2},camera)
  for(let h=3.45;h>=-.07;h-=.05){
   const p=ray.ray.at((h-ray.ray.origin.y)/ray.ray.direction.y,point)
   const t=groundAt(p.x,p.z)
   if(t&&Math.max(.01,t.H?.(p.x,p.z)||0)>=h)return now.cells.get(id(t))
  }
 }
 function select(x,y){
  if(!active||!menu||local)return false
  const cell=underFinger(x,y)
  if(!cell&&!selected)return false
  selected=cell&&(!selected||!board.region(selected.q,selected.r)?.keys.has(id(cell.tile)))?cell.tile:null
  updating();request()
  return true
 }
 function press(e,valid){
  cancel()
  if(!menu||e.button!==0)return
  pending=setTimeout(()=>{
   if(!menu||!valid()||document.querySelector('dialog[open]'))return
   const cell=underFinger(e.clientX,e.clientY)
   if(!cell)return
   held=cell;updating()
   if(active){request();return}
   note.replaceChildren()
   add(note,'strong',tileName(cell.tile,island)+' · '+percent(cell)+' · '+stages[cell.level])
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
 // L’empreinte est calculée une seule fois par couleur. La projection de
 // la grille la fait tourner avec l’île, y compris au pincement à deux doigts.
 const washes=new Map()
 function wash(color){
  if(washes.has(color))return washes.get(color)
  const patch=document.createElement('canvas')
  patch.width=patch.height=128
  const p=patch.getContext('2d')
  const ink=p.createRadialGradient(64,64,0,64,64,64)
  for(const [at,a] of [[0,'36'],[.46,'52'],[.62,'55'],[.83,'29'],[1,'00']])ink.addColorStop(at,color+a)
  p.fillStyle=ink
  p.beginPath()
  for(let i=0;i<96;i++){
   const a=2*Math.PI*i/96,r=60+2*Math.cos(a*7)+1.4*Math.sin(a*13)
   p.lineTo(64+r*Math.cos(a),64+r*Math.sin(a))
  }
  p.closePath();p.fill()
  washes.set(color,patch)
  return patch
 }
 function pixel(t,y=.13){
  point.set(Math.sqrt(12)*(t.q+t.r/2),y,t.r*3).project(camera)
  return [(1+point.x)*width/2,(1-point.y)*height/2]
 }
 function drawEdge({a,b,pts},symbols){
  if(!pts&&!symbols)return
  const [x,y]=pixel(a),[u,v]=pixel(b)
  const mx=(x+u)/2,my=(y+v)/2
  if(mx< -30||mx>width+30||my< -30||my>height+30)return
  const dx=u-x,dy=v-y
  // La tangente est perpendiculaire au lien dans le plan de l’île,
  // avant la compression verticale de la caméra.
  const length=Math.hypot(dx,dy/slope)
  const half=Math.min(pts>1?21:pts?18:13,length*.216)
  const sw=Math.min(1,length/57)*(pts>1?2.45:pts?1.55:1)
  ctx.save()
  ctx.translate(mx,my);ctx.scale(1,slope);ctx.rotate(Math.atan2(dy/slope,dx))
  ctx.lineCap='round'
  ctx.beginPath()
  ctx.moveTo(-.06*half,-half)
  ctx.bezierCurveTo(.22*half,-.44*half,-.22*half,.57*half,.07*half,half)
  if(pts<0)ctx.setLineDash([half*.42,half*.32])
  if(!pts)ctx.setLineDash([1,4])
  ctx.lineWidth=sw+1;ctx.strokeStyle=pts===1?'#165343':'#fff0c4';ctx.stroke()
  ctx.lineWidth=sw;ctx.strokeStyle=pts>1?'#105a44':pts>0?'#92ffcc':pts<0?'#aa3926':'#fff4c9';ctx.stroke()
  if(pts>1){ctx.lineWidth=.65;ctx.strokeStyle='#c7ffbd';ctx.stroke()}
  ctx.restore()
  if(symbols&&length>36){
   const size=Math.max(9,Math.min(13,length*.16))
   const bg=pts>1?'#0c533c':pts>0?'#a4f6ce':pts<0?'#9d3626':'#314844'
   badge(mx,my,mark(pts),size,bg,pts===1?'#103c32':'#fff8df',false)
  }
 }
 function badge(x,y,text,size,bg,fg,isRate){
  ctx.save()
  ctx.font='bold '+size+'px '+(isRate?'Georgia,serif':'system-ui')
  const w=Math.ceil(ctx.measureText(text).width)+(isRate&&size>11?12:7),h=Math.ceil(size*(isRate?1.55:1.24))
  if(x<w/2||x>width-w/2||y<h/2||y>height-h/2||
     occupied.some(r=>x+w/2>r.left&&x-w/2<r.right&&y+h/2>r.top&&y-h/2<r.bottom)){ctx.restore();return}
  ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2)
  ctx.fillStyle=bg;ctx.fill()
  ctx.strokeStyle=isRate?'#ffe5a6':'#fff3ccbc';ctx.lineWidth=.9;ctx.stroke()
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle=fg;ctx.fillText(text,x,y+size*(isRate?.03:-.06))
  ctx.restore()
 }
 function paintMap(state){
  const group=held?new Set([id(held.tile)]):selected&&board.region(selected.q,selected.r)?.keys
  const single=group?.size===1
  layer.dataset.view=held?'tile':local?'preview':group?'region':'island'
  const spacing=width*Math.sqrt(12)/(camera.right-camera.left)
  slope=Math.max(.15,Math.hypot(camera.matrixWorld.elements[4],camera.matrixWorld.elements[6]))
  const readable=spacing>=39&&spacing*slope>=26
  caption.hidden=keyBar.hidden=!!local
  if(!caption.hidden){
   const c=held||(selected&&now.cells.get(id(selected)))
   const name=group?tileName(c.tile,island)+(single?'':' · '+group.size+' terres reliées'):'Épanouissement des terres'
   let hint=group?'Épanouissement de chaque terre':'Touche une terre pour isoler sa région'
   if(!readable)hint='Zoome pour lire les pourcentages'
   if(single){
    const neutre=c.links.length-c.good-c.bad
    hint=[c.good+(c.good===1?' bon côté':' bons côtés'),neutre&&(neutre===1?'1 neutre':neutre+' neutres'),
     c.bad&&(c.bad===1?'1 désaccord':c.bad+' désaccords'),c.coastal&&'Lien naturel +1'].filter(Boolean).join(' · ')
   }
   if(title.textContent!==name)title.textContent=name
   if(subtitle.textContent!==hint)subtitle.textContent=hint
  }
  // Les légendes sont dans le même repère que le canevas, même avec encoche.
  const base=layer.getBoundingClientRect()
  if(!caption.hidden){
   const gifts=$('giftsBar')?.getBoundingClientRect()
   const tray=$('tray')?.getBoundingClientRect()
   const inset=(key,px)=>{
    const value=Math.ceil(px)+'px'
    if(layer.style.getPropertyValue(key)!==value)layer.style.setProperty(key,value)
   }
   inset('--belowGifts',gifts?.height?gifts.bottom-base.top+4:0)
   inset('--aboveTray',tray?.height?base.bottom-tray.top+5:0)
  }
  occupied=[caption,keyBar].map(el=>el.getBoundingClientRect()).filter(r=>r.width).map(r=>({
   left:r.left-base.left-3,right:r.right-base.left+3,top:r.top-base.top-3,bottom:r.bottom-base.top+3
  }))
  const colors=new Map(),edges=[]
  for(const {a,b,pts} of state.links){
   if(group){
    const first=group.has(id(a)),second=group.has(id(b))
    if(!first&&!second)continue
    if(first!==second){
     const k=id(first?b:a)
     if(!colors.has(k)||Math.abs(pts)>Math.abs(colors.get(k)))colors.set(k,pts)
    }
   }
   edges.push({a,b,pts})
  }
  const visible=[]
  for(const [k,c] of state.cells){
   const chosen=group?.has(k)
   if(group&&!chosen&&!colors.has(k))continue
   const [x,y]=pixel(c.tile)
   if(x< -spacing||x>width+spacing||y< -spacing||y>height+spacing)continue
   const pts=group?colors.get(k):c.good-c.bad
   const tone=chosen?'#ffd15e':pts<0?'#f6593d':pts>0?'#34de9f':c.bad&&!group?'#eeb780':'#eee6bd'
   ctx.save()
   ctx.translate(x,y);ctx.scale(1,slope)
   ctx.rotate(Math.atan2(camera.matrixWorld.elements[2],camera.matrixWorld.elements[0])+c.tile.q*4+c.tile.r*7)
   const r=spacing*.66
   ctx.drawImage(wash(tone),-r,-r,2*r,2*r)
   ctx.restore()
   if(!group||chosen)visible.push([c,x,y])
  }
  for(const edge of edges){
   if(local&&!held&&(edge.a===local.tile||edge.b===local.tile))continue
   drawEdge(edge,single)
  }
  // Éviter les chevauchements sur les très grandes îles. L’inspection
  // conserve le chiffre même à distance.
  const size=Math.max(10,Math.min(17,spacing*.18,spacing*slope*.31))
  for(const [c,x,y] of visible){
   if(!readable&&!single&&c.tile!==selected)continue
   const changed=!held&&preview&&now.cells.get(id(c.tile))?.level!==c.level
   if(local&&!changed)continue
   badge(x,y,percent(c),single?Math.max(size,13):size,
    changed?'#165d47ef':'#103433e0','#ffebae',true)
  }
  if(local&&!held)markNeighbors(local)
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
  if(!active&&!held){
   caption.hidden=keyBar.hidden=true
   layer.dataset.view='preview'
   markNeighbors(local);return
  }
  paintMap(held?now:preview?.after||now)
 }
 return {update,frame,reset,report,press,select,cancel,forecast,get active(){return active}}
}
