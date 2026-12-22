const button=document.getElementById('installGame')
const panel=document.getElementById('installInfo')
const statusText=document.getElementById('offlineStatus')
const promptButton=document.getElementById('confirmInstall')
let invitation
button.hidden=matchMedia('(display-mode: standalone)').matches || !!navigator.standalone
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
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>{
  const worker=registration.installing
  worker?.addEventListener('statechange',()=>{
   if(worker.state==='redundant'&&!registration.active)failed()
  })
  return navigator.serviceWorker.ready
 }).then(()=>{
  statusText.textContent='Prêt hors connexion, musiques et sons compris.'
 }).catch(failed)
}else statusText.textContent='Pour jouer hors connexion, ouvre le jeu en HTTPS dans un navigateur compatible.'
