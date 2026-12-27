import {installed} from './screen.js'
import {connect} from './update.js'
const button=document.getElementById('installGame')
const panel=document.getElementById('installInfo')
const statusText=document.getElementById('offlineStatus')
const promptButton=document.getElementById('confirmInstall')
let invitation
button.hidden=installed
button.onclick=()=>panel.showModal()
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 invitation=event
 promptButton.hidden=false
})
promptButton.onclick=async()=>{
 if(!invitation)return
 const prompt=invitation
 invitation=null
 promptButton.hidden=true
 try{
  await prompt.prompt()
  if((await prompt.userChoice).outcome==='accepted')panel.close()
 }catch{ /* Le menu du navigateur reste accessible. */ }
}
window.addEventListener('appinstalled',()=>{
 button.hidden=true
 panel.close()
})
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
