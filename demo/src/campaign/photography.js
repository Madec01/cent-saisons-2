// Le cadre est défini en pixels CSS et réappliqué au tampon WebGL. Aucun
// élément du HUD ne participe à la photo ou à l’album.
export function crop(width,height,format){
 const ratio={square:1,landscape:16/9,portrait:4/5,card:1.35}[format]||width/height
 const w=Math.min(width,height*ratio),h=Math.min(height,width/ratio)
 return {x:(width-w)*.5,y:(height-h)*.5,w,h}
}
export function darkroom(shoot,freeze,stop,focus){
 const controls=document.createElement('div')
 controls.id='photoBar'
 controls.hidden=true
 controls.innerHTML=`
 <select aria-label="Format du cliché">
  <option value="full">Écran</option><option value="square">Carré</option>
  <option value="landscape">16/9</option><option value="portrait">4/5</option><option value="card">Carte postale</option>
 </select>
 <button aria-pressed="false">Grille</button>
 <button aria-pressed="false">Figer</button>
 <button aria-pressed="false" title="Rendu jusqu’à 2 048 pixels">HD</button>
 <button aria-pressed="false" aria-label="Mise au point au centre et arrêt sur image" title="Mise au point au centre et arrêt sur image">Focale</button>
 <button aria-label="Fermer le cadrage">×</button>`
 const guide=document.createElement('div')
 guide.id='photoFrame';guide.hidden=true
 guide.setAttribute('aria-hidden','true')
 document.body.append(guide,controls)
 const [grid,pause,hd,portrait,exit]=controls.querySelectorAll('button')
 const format=controls.querySelector('select')
 const checked=b=>b.getAttribute('aria-pressed')==='true'
 const toggle=b=>{b.setAttribute('aria-pressed',String(!checked(b)));return checked(b)}
 function mark(){
  const {x,y,w,h}=crop(innerWidth,innerHeight,format.value)
  Object.assign(guide.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 }
 format.onchange=mark
 grid.onclick=()=>guide.classList.toggle('thirds',toggle(grid))
 let held=false
 function changeLens(){
  const enabled=toggle(portrait)
  if(enabled){
   stop()
   held=checked(pause)
   if(!held)freeze(toggle(pause))
  }else if(!held&&checked(pause))freeze(toggle(pause))
  focus(enabled)
 }
 portrait.onclick=changeLens
 pause.onclick=()=>{
  stop()
  if(checked(portrait)){held=true;changeLens()}
  freeze(toggle(pause))
 }
 hd.onclick=()=>toggle(hd)
 function close(){
  if(controls.hidden)return false
  if(checked(portrait))changeLens()
  controls.hidden=guide.hidden=true
  if(checked(pause)){toggle(pause);freeze(false)}
  window.removeEventListener('resize',mark)
  document.body.classList.remove('framing')
  return true
 }
 exit.onclick=close
 function open(){
  stop();controls.hidden=guide.hidden=false
  window.addEventListener('resize',mark)
  document.body.classList.add('framing')
  mark()
 }
 function capture(){
  if(controls.hidden)open()
  else shoot(format.value,checked(hd))
 }
 return {capture,close,get active(){return !controls.hidden}}
}
