// Le manifeste prend effet à l'installation. Les anciennes installations
// peuvent encore démarrer en mode autonome jusqu'à sa mise à jour par Android.
const fullscreen=matchMedia('(display-mode: fullscreen)')
const standalone=matchMedia('(display-mode: standalone)').matches||!!navigator.standalone
export const installed=standalone||fullscreen.matches
const toggle=document.getElementById('fullScreen')
const message=document.getElementById('screenMessage')
const root=document.documentElement
const nativeFull=()=>fullscreen.matches&&!document.fullscreenElement

function refresh(){
 // Le plein écran du système ne peut pas être quitté via exitFullscreen().
 toggle.hidden=!document.fullscreenEnabled||nativeFull()
 toggle.textContent=document.fullscreenElement?'Quitter le plein écran':'Plein écran'
}
async function switchScreen(){
 message.textContent=''
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await root.requestFullscreen({navigationUI:'hide'})
 }catch{
  message.textContent='Le navigateur ne permet pas de changer le plein écran pour le moment.'
 }
 refresh()
}
refresh()
document.addEventListener('fullscreenchange',refresh)
fullscreen.addEventListener('change',refresh)
toggle.addEventListener('click',switchScreen)

// Seule une demande explicite doit activer le mode immersif du navigateur.
// Android signale chaque entrée par un bandeau système.
const intro=document.getElementById('introFull')
if(intro){
 const home= intro.cloneNode(true)
 home.id='titleFull'
 document.getElementById('titleScreen').append(home)
 home.onclick=switchScreen
 const show=()=>{home.hidden=intro.hidden=!document.fullscreenEnabled||fullscreen.matches||!!document.fullscreenElement}
 intro.onclick=switchScreen
 document.addEventListener('fullscreenchange',show)
 fullscreen.addEventListener('change',show)
 show()
}

const keep=document.getElementById('keepAwake')
const info=document.getElementById('wakeMessage')
const key='cent-saisons-demo.lab.keepAwake'
let lock,pending=false,away=false
const wanted=()=>keep.checked&&!away&&document.visibilityState==='visible'
function release(){
 const previous=lock
 lock=null
 previous?.release().catch(()=>{})
}
async function sync(){
 if(!wanted()){
  info.textContent=''
  release()
  return
 }
 if(pending||lock&&!lock.released)return
 pending=true
 try{
  const next=await navigator.wakeLock.request('screen')
  if(!wanted()){await next.release();return}
  lock=next
  info.textContent=''
  next.addEventListener('release',()=>{
   if(lock!==next)return
   lock=null
   if(wanted())info.textContent='Le système a réactivé la mise en veille.'
  },{once:true})
 }catch{
  if(wanted())info.textContent='Le système refuse le maintien de l’écran allumé. Vérifie le mode économie d’énergie.'
 }finally{pending=false}
}

if(navigator.wakeLock?.request){
 try{keep.checked=localStorage.getItem(key)!=='false'}catch{}
 keep.onchange=()=>{
  try{localStorage.setItem(key,String(keep.checked))}catch{}
  sync()
 }
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('pagehide',()=>{away=true;sync()})
 window.addEventListener('pageshow',()=>{away=false;sync()})
 // Une autorisation refusée au chargement peut être accordée après un geste.
 document.addEventListener('click',sync,{once:true})
 sync()
}else{
 keep.disabled=true
 keep.checked=false
 info.textContent='Ce navigateur ne permet pas de garder l’écran allumé.'
}
