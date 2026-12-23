// Ce petit théâtre vectoriel démarre avant le chargement de Three.js.
const byId=id=>document.getElementById(id)
const cover=byId('prologue'),atlas=byId('voyage'),skip=byId('skipLogo')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const tips=[
 'Touche à nouveau la même case pour poser, à ton rythme.',
 'Au bord de l’île, une tuile d’eau peut ouvrir une crique.',
 'Les chemins se dessinent entre les villages au fil des poses.',
 'Une prairie près d’une forêt résiste à la sécheresse de l’été.'
]
function illustration(){
 const tree=byId('canopy'),stars=byId('sparks')
 const leaves=[[128,139,27],[186,92,28],[232,133,29],[145,106,32],[215,104,30],[174,126,37],[203,148,23],[161,74,24],[196,61,19],[121,116,18],[244,111,15],[151,144,17],[180,91,23],[214,82,17],[151,95,16]]
 tree.innerHTML=leaves.map(([x,y,r],i)=>{
  const points=Array.from({length:9},(_,j)=>{
   const a=j*2*Math.PI/9+i,b=r*(1+.11*Math.sin(13*i+j*4))
   return (x+b*Math.cos(a)).toFixed(1)+','+(y+b*Math.sin(a)).toFixed(1)
  })
  return '<g style="--wait:'+(1.46+i*.056)+'s;--tone:'+(.73+(i%5)*.084)+'"><polygon points="'+points.join(' ')+'"/><path fill="#fff2b0" opacity=".21" d="M'+[points[4],points[5],points[6],points[7],points[8],x+' '+y].join(' ')+'Z"/><circle fill="#fff2d6" r="3" cx="'+(x-5)+'" cy="'+(y-3)+'"/><circle fill="#fff3cf" r="2" cx="'+(x+3)+'" cy="'+(y-9)+'"/></g>'
 }).join('')
 stars.innerHTML=Array.from({length:36},(_,i)=>{
  const x=180+Math.sin(2.4*i)*(105+44*Math.sin(i*17)),y=126+100*Math.cos(i*2.4)
  return '<circle r="'+(i%4===0?1.8:.94)+'" cx="'+x+'" cy="'+y+'" style="animation-delay:-'+i*.27+'s"/>'
 }).join('')
}
illustration()
const main=document.querySelector('main')
atlas.inert=main.inert=true
byId('bootTip').textContent=tips[Math.floor(Math.random()*tips.length)]
const progress=byId('bootBar')
let loading=false,ready=false,failed=false,fast=reduce||document.body.dataset.autoUpdated==='1',closing=false
let firstPaint=0,hold
function dismiss(){
 if(!ready||failed||closing)return
 clearTimeout(hold)
 const rest=fast?0:Math.max(0,3200-(performance.now()-firstPaint))
 if(rest>0){hold=setTimeout(dismiss,rest+10);return}
 closing=true
 cover.classList.add('away')
 atlas.inert=main.inert=false
 if(fast)cover.remove()
 else setTimeout(()=>cover.remove(),550)
}
function stage(label){
 progress.value=Math.min(progress.max,progress.value+1)
 byId('bootStage').textContent=label
}
function painted(){
 // Deux images laissent le navigateur afficher le voilier avant la création
 // du contexte WebGL. La temporisation couvre aussi un onglet en arrière-plan.
 return new Promise(resolve=>{
  const fallback=setTimeout(resolve,240)
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   clearTimeout(fallback)
   resolve()
  }))
 })
}
async function showLoad(){
 if(loading)return
 loading=true
 clearTimeout(logo)
 cover.classList.add('loading')
 cover.classList.toggle('paced',!fast)
 skip.hidden=true
 stage('Ouverture de l’atlas')
 await painted()
 firstPaint=performance.now()
 if(!fast)await new Promise(resolve=>setTimeout(resolve,460))
 const milestone=e=>stage(e.detail)
 document.addEventListener('island-load',milestone)
 try{
  await import('../main.js')
  stage('Les îles sont prêtes')
  ready=true
  skip.textContent='Entrer'
  skip.hidden=false
  // Garder le résultat visible après un premier rendu coûteux.
  if(!fast)await new Promise(resolve=>setTimeout(resolve,560))
  dismiss()
 }catch(error){
  console.error(error)
  failed=true
  cover.classList.add('failed')
  byId('bootStage').textContent='Le paysage n’a pas pu être chargé.'
  byId('bootTip').textContent='Vérifie ta connexion et la disponibilité de WebGL.'
  skip.hidden=false;skip.textContent='Réessayer'
 }finally{
  document.removeEventListener('island-load',milestone)
 }
}
const logo=setTimeout(showLoad,8200)
cover.querySelector('.wordmark').addEventListener('animationend',showLoad,{once:true})
skip.onclick=()=>{
 if(failed){location.reload();return}
 fast=true
 if(ready)dismiss()
 else showLoad()
}
if(fast)showLoad()
