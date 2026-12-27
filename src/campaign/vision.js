import {ease} from './remembrance.js'

// Les neuf graines ne quittent jamais le plan. Le creux de la feuille
// et les deux paumes sont exprimés dans le même repère que le visage.
const cradle=[[192,315],[205,322],[221,325],[237,324],[253,320],[269,315],[212,306],[229,309],[246,305]]
const palms=[[184,449],[198,461],[217,467],[245,464],[262,456],[280,445],[202,438],[221,447],[251,441]]
const order=[0,3,6,7,5,1,2,8,4]
export const offeringAt=42
export function journey(t,i,reduced=false){
 const [x,y]=cradle[i],[toX,toY]=palms[i]
 const n=order[i]
 const start=offeringAt+.12*n
 const u=Math.max(0,Math.min(1,(t-start)/.64))
 const arc=reduced?0:Math.sin(Math.PI*u)
 const v=u*u*(2-u)
 return {x:x+(toX-x)*u+arc*(i%2?7:-7),y:y+(toY-y)*v,
  angle:17*Math.sin(i*3.9)+(reduced?0:arc*29*(i%2?1:-1)),landed:u===1}
}

export function treeVision(root){
 const find=name=>root.querySelector('.vision'+name)
 const view=find('View'),arms=find('Arms'),hands=find('Hands')
 const body=find('Body'),boughs=find('Boughs'),heart=find('Heart'),sun=find('Moon'),motes=find('Motes')
 const gift=find('Gift'),leaves=find('Leaves')
 const add=(parent,name,attrs)=>{
  const el=document.createElementNS('http://www.w3.org/2000/svg',name)
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)
  parent.append(el)
  return el
 }
 // Le même décor revient lors des relectures.
 for(const layer of [gift,leaves,motes])layer.replaceChildren()
 const nuts=cradle.map(()=>add(gift,'use',{href:'#visionSeed'}))
 for(let i=0;i<140;i++){
  const a=i*2.39996,r=145+31*Math.sin(i*8.46)
  const x=230+r*Math.cos(a)*1.26,y=206+r*Math.sin(a)*.95
  if(y>216||Math.abs(x-230)<26)continue
  add(leaves,'use',{href:'#spiritLeaf',color:['#56817a','#b48a3c','#76aa7b','#f4c769','#486c56'][i%5],
   transform:'translate('+x+' '+y+') rotate('+(i*79)+') scale('+(.49+.33*Math.sin(i*2.7))+')'})
 }
 for(let i=0;i<75;i++){
  const x=230+Math.sin(i*7.7)*227
  if(Math.abs(x-230)<69)continue
  add(motes,'circle',{cx:x,cy:(i*137)%535,r:.5+i%4*.39,fill:'#ffe4a1',opacity:.25+i%6*.12})
 }
 return (t,reduced)=>{
  const e=(a,b)=>ease(t,a,b),move=reduced?0:1
  const close=e(38.6,43.9),retreat=e(44.1,47.3)
  const lift=move*(1-e(35.6,38.9))*39
  const reach=move*(1-e(38.5,41.66))*158
  const drop=move*retreat*56
  const settle=move*6*e(42.59,43.72)
  const tip=move*e(41.45,42)*(1-e(43.6,44.7))
  const zoom=1+move*(.15*(1-e(33,38))+.48*close)
  const focus=move*(34*(1-e(33,38))-79*close)
  view.setAttribute('transform','translate(230 '+(350+focus)+') scale('+zoom+') translate(-230 -350)')
  sun.style.opacity=e(30.8,34.4)
  boughs.style.opacity=e(31,33.2)
  body.style.opacity=e(31.62,34.5)*(1-.55*retreat)
  heart.style.opacity=reduced?.52:.53+.22*Math.sin(2.4*t)
  arms.style.opacity=e(35.6,37.5)*(1-retreat)
  arms.setAttribute('transform','translate(0 '+(lift-drop)+') translate(230 328) scale(1 '+(1-.39*tip)+') translate(-230 -328)')
  hands.style.opacity=e(38.5,40.5)
  hands.setAttribute('transform','translate(0 '+(reach+settle)+')')
  motes.setAttribute('transform','translate(0 '+(move*(38-t)*4)+')')
  for(const [i,nut] of nuts.entries()){
   const p=journey(t,i,reduced)
   nut.style.opacity=e(35.6,37.5)
   const source=1-e(offeringAt+.12*order[i],offeringAt+.12*order[i]+.5)
   const height=p.y+lift+(328-p.y)*.39*tip*source+settle*(1-source)
   nut.setAttribute('transform','translate('+p.x+' '+height+') rotate('+p.angle+')')
  }
 }
}
