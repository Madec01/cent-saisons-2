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
  return '<g style="--wait:'+(.85+i*.035)+'s;--tone:'+(.73+(i%5)*.084)+'"><polygon points="'+points.join(' ')+'"/><path fill="#fff2b0" opacity=".21" d="M'+[points[4],points[5],points[6],points[7],points[8],x+' '+y].join(' ')+'Z"/><circle fill="#fff2d6" r="3" cx="'+(x-5)+'" cy="'+(y-3)+'"/><circle fill="#fff3cf" r="2" cx="'+(x+3)+'" cy="'+(y-9)+'"/></g>'
 }).join('')
 stars.innerHTML=Array.from({length:36},(_,i)=>{
  const x=180+Math.sin(2.4*i)*(105+44*Math.sin(i*17)),y=126+100*Math.cos(i*2.4)
  return '<circle r="'+(i%4===0?1.8:.94)+'" cx="'+x+'" cy="'+y+'" style="animation-delay:-'+i*.27+'s"/>'
 }).join('')
}
illustration()
atlas.inert=true
byId('bootTip').textContent=tips[Math.floor(Math.random()*tips.length)]
let ready=false,skipped=reduce,loading=reduce,failed=false,since=0,hold=0
function dismiss(){
 if(!ready||failed||!loading)return
 clearTimeout(hold)
 if(skipped){cover.remove();atlas.inert=false;return}
 const rest=950-(performance.now()-since)
 if(rest>0){hold=setTimeout(dismiss,rest+15);return}
 cover.classList.add('away')
 atlas.inert=false
 setTimeout(()=>cover.remove(),550)
}
function showLoad(){
 since=performance.now()
 loading=true
 cover.classList.add('loading')
 if(ready)dismiss()
}
const logo=setTimeout(()=>{
 showLoad()
},4200)
function bypass(){
 if(failed){location.reload();return}
 clearTimeout(logo)
 skipped=true
 showLoad()
 if(!ready){skip.hidden=true;byId('bootTip').textContent='Ouverture de la carte…'}
}
skip.onclick=bypass
if(reduce)bypass()
function stage(label){
 const progress=byId('bootBar')
 if(!progress)return
 progress.value=Math.min(progress.max,progress.value+1)
 byId('bootStage').textContent=label
}
document.addEventListener('island-load',e=>stage(e.detail))
stage('Ouverture de l’atlas')
import('../main.js').then(()=>{
 stage('Les îles sont prêtes')
 ready=true
 if(loading)dismiss()
}).catch(error=>{
 console.error(error)
 failed=true;clearTimeout(logo)
 cover.classList.add('loading','failed')
 byId('bootStage').textContent='Le paysage n’a pas pu être chargé.'
 byId('bootTip').textContent='Vérifie ta connexion et la disponibilité de WebGL.'
 skip.hidden=false;skip.textContent='Réessayer'
})
