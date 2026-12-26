// Partagé par la carte des îles et la page accessible aux anciennes installations.
const button=document.getElementById('updateGame')
const status=document.getElementById('updateStatus')
const launcher=!!document.getElementById('updateLauncher')
const service=navigator.serviceWorker
const notice='cent-saisons-demo.update'
let pending,stale=false,checking=false
// Une application installée dans le dossier parent peut encore contrôler
// cette page lors de sa toute première visite.
const ownController=()=>service?.controller?.scriptURL===new URL('./sw.js',location.href).href?service.controller:null
let first=ownController()

function report(text){
 status.textContent=text
}
function ready(){
 if(!checking&&!stale)report('Une nouvelle version est prête.')
}
function follow(worker){
 if(!worker)return
 worker.addEventListener('statechange',()=>{
  if(worker.state==='installed'&&ownController())ready()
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
function openGame(automatic){
 try{
  sessionStorage.setItem(notice,automatic?'auto':'1')
  const cover=document.getElementById('prologue')
  sessionStorage.setItem(notice+'.step',cover&&!cover.classList.contains('away')?cover.dataset.age||'0':'menu')
 }catch{}
 if(launcher)location.replace('./')
 else location.reload()
}
function canRestart(automatic=false){
 return launcher||(document.body.classList.contains('atlas')&&!document.querySelector('#voyage[data-view=sailing],dialog[open]:not(#atlasMenu)')&&(!automatic||!document.querySelector('#atlasMenu[open]')))
}
function activate(worker,automatic){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>finish(false),90000)
  function finish(ok){
   clearTimeout(timer)
   worker.removeEventListener('statechange',track)
   if(ok)resolve(ok)
   else reject(new Error('Installation interrompue'))
  }
  function track(){
   if(worker.state==='redundant')return finish(false)
   if(worker.state==='activated')return finish(true)
   if(worker.state==='installed'){
    // Le joueur a pu ouvrir une île pendant le téléchargement.
    if(automatic&&!canAutoRestart())return finish('deferred')
    report('Activation de la nouvelle version…')
    worker.postMessage({type:'ACTIVATE_UPDATE'})
   }
  }
  worker.addEventListener('statechange',track)
  track()
 })
}
function canAutoRestart(){
 return !launcher&&!document.hidden&&canRestart(true)
}
function onOpen(){
 // Le premier chargement vient directement du réseau. Laisser le cache
 // initial se construire sans relancer le jeu ni attendre la connexion.
 if(ownController()&&canAutoRestart())check(true)
}
async function check(automatic=false){
 if(checking)return
 if(stale)return openGame(automatic)
 checking=true;button.disabled=true
 if(!automatic)report('Recherche de mise à jour…')
 try{
  const reg=await connect()
  // Un téléchargement déjà lancé ou terminé peut être utilisé hors connexion.
  if(!reg.installing&&!(automatic&&reg.waiting)&&reg.active?.state==='activated'){
   if(navigator.onLine){
    try{await reg.update()}catch(error){if(!reg.waiting)throw error}
   }else if(!reg.waiting)throw new Error('Hors connexion')
  }
  const worker=reg.installing||reg.waiting||(reg.active?.state==='activating'?reg.active:null)
  if(worker){
   if(!automatic||worker.state==='installing')report('Téléchargement de la mise à jour…')
   if(await activate(worker,automatic)==='deferred'){
    report('Une nouvelle version est prête.')
    return
   }
  }else if(!reg.active)throw new Error('Version indisponible')
  if(launcher||worker||stale){
   // Finir la signature en cours avant de changer de version.
   if(automatic&&document.getElementById('prologue')?.dataset.phase==='studio')
    await new Promise(resolve=>document.addEventListener('studio-end',resolve,{once:true}))
   if(automatic?canAutoRestart():canRestart())return openGame(automatic)
   stale=true
   button.textContent='Relancer le jeu'
   report('Mise à jour prête. Relance le jeu depuis ce menu.')
  }else if(!automatic)report('Le jeu est à jour.')
 }catch{
  if(automatic)report('')
  else report(navigator.onLine?'Mise à jour impossible. Réessaie dans un instant.':'Hors connexion. Réessaie avec Internet.')
 }finally{
  checking=false;button.disabled=false
 }
}
if(!isSecureContext||!service){
 button.disabled=true
 report('Ouvre le jeu en HTTPS pour le mettre à jour.')
}else{
 button.onclick=()=>check()
 // Une autre fenêtre peut avoir activé la mise à jour en pleine partie.
 service.addEventListener('controllerchange',()=>{
  if(!ownController())return
  if(!first){first=ownController();return}
  if(service.controller===first)return
  stale=true
  if(!checking){
   button.textContent='Relancer le jeu'
   report('Nouvelle version disponible.')
  }
 })
 if(!launcher){
  let restarted=false
  try{
   const reason=sessionStorage.getItem(notice)
   if(reason){
    if(reason==='auto')document.body.dataset.autoUpdated='1'
    document.body.dataset.updateStep=sessionStorage.getItem(notice+'.step')||'0'
    sessionStorage.removeItem(notice+'.step')
    restarted=true
    sessionStorage.removeItem(notice)
    report('Le jeu est à jour.')
   }
  }catch{}
  // Une application installée peut revenir au premier plan sans navigation.
  document.addEventListener('visibilitychange',onOpen)
  if(!restarted)onOpen()
 }
}
