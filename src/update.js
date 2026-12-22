// Partagé par la carte des îles et la page accessible aux anciennes installations.
const button=document.getElementById('updateGame')
const status=document.getElementById('updateStatus')
const launcher=!!document.getElementById('updateLauncher')
const service=navigator.serviceWorker
const notice='cent-saisons-2.update'
let pending,stale=false,checking=false
let first=service?.controller

function report(text){
 status.textContent=text
}
function ready(){
 if(!checking&&!stale)report('Une nouvelle version est prête.')
}
function follow(worker){
 if(!worker)return
 worker.addEventListener('statechange',()=>{
  if(worker.state==='installed'&&service.controller)ready()
 })
}
export function connect(){
 if(!pending){
  pending=service.register('./sw.js',{updateViaCache:'none'}).then(registration=>{
   if(registration.waiting)ready()
   follow(registration.installing)
   registration.addEventListener('updatefound',()=>follow(registration.installing))
   return registration
  }).catch(error=>{pending=null;throw error})
 }
 return pending
}
function openGame(){
 try{sessionStorage.setItem(notice,'1')}catch{}
 if(launcher)location.replace('./')
 else location.reload()
}
function canRestart(){
 return launcher||(document.body.classList.contains('atlas')&&!document.querySelector('dialog[open]'))
}
function activate(worker){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>finish(false),90000)
  function finish(ok){
   clearTimeout(timer)
   worker.removeEventListener('statechange',track)
   if(ok)resolve()
   else reject(new Error('Installation interrompue'))
  }
  function track(){
   if(worker.state==='redundant')return finish(false)
   if(worker.state==='activated')return finish(true)
   if(worker.state==='installed'){
    report('Activation de la nouvelle version…')
    worker.postMessage({type:'ACTIVATE_UPDATE'})
   }
  }
  worker.addEventListener('statechange',track)
  track()
 })
}
async function check(){
 if(checking)return
 if(stale)return openGame()
 checking=true;button.disabled=true
 report('Recherche de mise à jour…')
 try{
  const reg=await connect()
  // Un téléchargement déjà lancé ou terminé peut être utilisé hors connexion.
  if(!reg.installing&&reg.active?.state==='activated'){
   if(navigator.onLine){
    try{await reg.update()}catch(error){if(!reg.waiting)throw error}
   }else if(!reg.waiting)throw new Error('Hors connexion')
  }
  const worker=reg.installing||reg.waiting||(reg.active?.state==='activating'?reg.active:null)
  if(worker){
   report('Téléchargement de la mise à jour…')
   await activate(worker)
  }else if(!reg.active)throw new Error('Version indisponible')
  if(launcher||worker||stale){
   if(canRestart())return openGame()
   stale=true
   button.textContent='Relancer le jeu'
   report('Mise à jour prête. Relance le jeu depuis ce menu.')
  }else report('Le jeu est à jour.')
 }catch{
  report(navigator.onLine?'Mise à jour impossible. Réessaie dans un instant.':'Hors connexion. Réessaie avec Internet.')
 }finally{
  checking=false;button.disabled=false
 }
}
if(!isSecureContext||!service){
 button.disabled=true
 report('Ouvre le jeu en HTTPS pour le mettre à jour.')
}else{
 button.onclick=check
 // Une autre fenêtre peut avoir activé la mise à jour en pleine partie.
 service.addEventListener('controllerchange',()=>{
  if(!first){first=service.controller;return}
  if(service.controller===first)return
  stale=true
  if(!checking){
   button.textContent='Relancer le jeu'
   report('Nouvelle version disponible.')
  }
 })
 if(!launcher){
  try{
   if(sessionStorage.getItem(notice)){
    sessionStorage.removeItem(notice)
    report('Le jeu est à jour.')
   }
  }catch{}
 }
}
