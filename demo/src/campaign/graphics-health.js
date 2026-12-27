// Ne pas compter les retours de veille. Les longues images consécutives
// indiquent en revanche une surcharge, même au-delà d'une demi-seconde.
export function qualityWindow(){
 let last,elapsed=0,count=0,fast=0
 function reset(){last=undefined;elapsed=count=fast=0}
 function sample(now,tier,enabled){
  if(!enabled){reset();return}
  const dt=now-last
  last=now
  if(!(dt>0))return
  // Un incident isolé ne doit pas décider à lui seul d'une fenêtre.
  elapsed+=Math.min(600,dt)
  if(++count<5||elapsed<2900)return
  const mean=elapsed/count
  elapsed=count=0
  fast=mean<19?fast+1:0
  if(tier==='normal'&&mean>34)return 'lean'
  if(tier==='lean'&&fast>=3)return 'normal'
 }
 return {reset,sample}
}

// Three rétablit ses ressources avant notre écouteur. On conserve les objets
// de la partie, le zoom et la caméra, y compris si le stockage est saturé.
export function protectGraphics(canvas,{freeze,save,restore,backup}){
 const panel=document.createElement('dialog')
 panel.id='graphicsRecovery'
 panel.setAttribute('aria-labelledby','recoveryTitle')
 panel.innerHTML='<h2 id="recoveryTitle">Le paysage est en pause</h2><p role="status"></p><button hidden>Relancer le jeu</button><button hidden>Exporter la partie</button>'
 document.body.append(panel)
 const [restart,download]=panel.querySelectorAll('button'),status=panel.querySelector('p')
 let timer,safe=false
 panel.oncancel=e=>e.preventDefault()
 function checkpoint(){
  try{safe=save()}catch{safe=false}
  restart.textContent=safe?'Relancer le jeu':'Réessayer la sauvegarde'
  download.hidden=safe
 }
 function fallback(){
  if(!panel.open)return
  restart.hidden=false
  status.textContent=safe?'Le rendu tarde à revenir. Tu peux patienter ou relancer le jeu et reprendre ta partie depuis le menu.':
   'Ta progression est en mémoire. L’enregistrement sur cet appareil a échoué. Exporte ta partie avant de fermer le jeu.'
 }
 restart.onclick=()=>{
  checkpoint()
  if(safe)location.reload()
  else fallback()
 }
 download.onclick=()=>{
  const link=document.createElement('a')
  link.download='Cent-Saisons-secours.json'
  link.href=URL.createObjectURL(new Blob([backup()],{type:'application/json'}))
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault()
  freeze()
  checkpoint()
  status.textContent='Interruption graphique. Le jeu tente de rétablir l’image…'
  restart.hidden=true
  if(!panel.open)panel.showModal()
  clearTimeout(timer)
  timer=setTimeout(fallback,6500)
 })
 canvas.addEventListener('webglcontextrestored',()=>{
  clearTimeout(timer)
  try{restore();panel.close()}
  catch(error){console.error(error);freeze();fallback()}
 })
}
