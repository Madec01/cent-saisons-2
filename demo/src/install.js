import {installed} from './screen.js'
import {connect} from './update.js'
const button=document.getElementById('installGame')
const panel=document.getElementById('installInfo')
const statusText=document.getElementById('offlineStatus')
const promptButton=document.getElementById('confirmInstall')
const offer=document.getElementById('installOffer')
const install=document.getElementById('titleInstall')
const later=document.getElementById('laterInstall')
const key='cent-saisons-demo.installOffer'
const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
const android=/Android/.test(navigator.userAgent)
document.getElementById('installApple').hidden=!apple
document.getElementById('installAndroid').hidden=!android
document.getElementById('installDesktop').hidden=apple||android
let invitation,busy=false
function hideOffer(){
 offer.hidden=true
 try{localStorage.setItem(key,'hidden')}catch{}
}
function complete(){
 hideOffer()
 button.hidden=true
 invitation=null
 promptButton.hidden=true
 panel.close()
}
button.hidden=installed
if(!installed){
 offer.hidden=false
 try{offer.hidden=localStorage.getItem(key)==='hidden'}catch{}
}
later.onclick=hideOffer
button.onclick=()=>panel.showModal()
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 if(installed)return
 invitation=event
 promptButton.hidden=false
})
async function requestInstall(){
 if(busy)return
 if(!invitation){panel.showModal();return}
 const prompt=invitation
 invitation=null
 promptButton.hidden=true
 busy=install.disabled=true
 try{
  await prompt.prompt()
  if((await prompt.userChoice).outcome==='accepted')complete()
  else hideOffer()
 }catch{
  if(!button.hidden&&!panel.open)panel.showModal()
 }finally{busy=install.disabled=false}
}
install.onclick=promptButton.onclick=requestInstall
window.addEventListener('appinstalled',complete)
if('serviceWorker' in navigator&&isSecureContext){
 const failed=()=>statusText.textContent='Téléchargement incomplet. Rouvre le jeu en ligne pour réessayer.'
 connect().then(registration=>{
  if(registration.active?.state==='activated')return
  const worker=registration.installing||registration.waiting||registration.active
  if(!worker)throw Error('Installation interrompue')
  return new Promise((resolve,reject)=>{
   function track(){
    if(worker.state==='activated')resolve()
    else if(worker.state==='redundant')reject()
    else return
    worker.removeEventListener('statechange',track)
   }
   worker.addEventListener('statechange',track)
   track()
  })
 }).then(()=>{
  statusText.textContent='Prêt hors connexion. Pour emporter tous les albums, ouvre Son et image.'
 }).catch(failed)
}else statusText.textContent='Pour jouer hors connexion, ouvre le jeu en HTTPS dans un navigateur compatible.'

const albums=document.getElementById('allAlbums')
albums.onclick=async()=>{
 const state=document.getElementById('audioProgress')
 const worker=navigator.serviceWorker?.controller
 if(!worker){state.textContent='Rouvre le jeu après son installation.';return}
 albums.disabled=true
 state.textContent='Préparation des albums…'
 const channel=new MessageChannel()
 function done(text){
  clearTimeout(timer);channel.port1.close()
  albums.disabled=false;state.textContent=text
 }
 const timer=setTimeout(()=>done('Téléchargement en cours. Tu peux vérifier à nouveau.'),120000)
 channel.port1.onmessage=e=>done(e.data.failed?'Certaines pistes manquent encore. Réessaie en ligne.':'Tous les albums sont disponibles hors connexion.')
 worker.postMessage({type:'ALBUMS'},[channel.port2])
}
