// Le fond d’une fenêtre modale reçoit ses événements sur le <dialog> lui-même.
// Attendre le clic évite de transmettre le relâchement à l’île ou au menu dessous.
function outside(panel,e){
 if(panel.id==='treasure')return e.target===panel||e.target.matches('.reward')
 if(e.target!==panel)return false
 if(panel.id==='lockPanel')return true // marges autour du mécanisme
 const r=panel.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom
}

export function dismissOnBackdrop(){
 for(const panel of document.querySelectorAll('dialog')){
  if(['final','memoryFilm','chronicle'].includes(panel.id))continue
  let start
  panel.addEventListener('pointerdown',e=>{
   start=e.isPrimary&&e.button===0&&outside(panel,e)?e:null
  },true)
  function check(e){
   if(start&&(start.pointerId!==e.pointerId||Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>10))start=null
  }
  panel.addEventListener('pointermove',check,true)
  panel.addEventListener('pointerup',e=>{
   check(e)
   if(start&&!outside(panel,e))start=null
  },true)
  panel.addEventListener('pointercancel',()=>{start=null},true)
  panel.addEventListener('close',()=>{start=null})
  panel.addEventListener('click',e=>{
   const dismiss=start&&e.button===0&&panel.open&&outside(panel,e)
   start=null
   if(!dismiss)return
   e.preventDefault()
   e.stopImmediatePropagation()
   // Les visites rendent la caméra et les objets regagnent leur livre.
   const button=panel.dataset.dismiss
   if(button)document.getElementById(button).click()
   else panel.close()
  },true)
 }
}
