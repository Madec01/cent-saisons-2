// La feuille de cuivre du film (tools/dawn-render.py) disparaît à l'approche
// de la mer. Reprendre sa trajectoire dans le repère du film, même en paysage.
export function lastLeaf(movie){
 const impact=8.81
 let layer,leaf,ctx,stopped=false,splashed=false
 const ease=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 // La perspective de la mer reste fixe. Le compositeur peut terminer les
 // rides même pendant la création du premier paysage WebGL.
 function splash(t){
  splashed=true
  const water=document.createElement('div')
  layer.prepend(water)
  for(let i=0;i<3;i++){
   const ring=document.createElement('span')
   water.append(ring)
   const strength=.9-.21*i
   ring.animate([
    {transform:'scale(.025)',opacity:0},
    {transform:'scale(.19)',opacity:strength,offset:.10},
    {transform:'scale(.60)',opacity:strength*.55,offset:.43},
    {transform:'scale(1)',opacity:0}
   ],{duration:1060,delay:135*i-t*1000,fill:'both'})
  }
  leaf.animate([{opacity:1},{opacity:0}],{duration:340,delay:-t*1000,fill:'both'})
 }
 function draw(time){
  if(stopped||!movie.isConnected||!movie.src||time<8.51)return
  if(!layer){
   layer=document.createElement('div')
   layer.className='studioWater'
   layer.setAttribute('aria-hidden','true')
   leaf=document.createElement('canvas')
   leaf.width=leaf.height=288
   layer.append(leaf)
   movie.after(layer)
   ctx=leaf.getContext('2d')
  }
  const t=time-impact
  if(t>=0&&!splashed)splash(t)
  if(!ctx)return
  ctx.resetTransform();ctx.clearRect(0,0,288,288)
  ctx.translate(144,144)
  const m=Math.min(0,t),wet=ease(t/.18)
  ctx.globalAlpha=ease((t+.30)/.26)
  ctx.translate(410*m+310*m*m+7*wet,155*m-3*wet)
  ctx.rotate(-2.04-3*m-1.10*wet)
  ctx.scale(1,.91-wet*.5)
  const halo=ctx.createRadialGradient(0,0,0,0,0,52)
  halo.addColorStop(0,'#fff2a1c9')
  halo.addColorStop(1,'#ffb33a00')
  ctx.fillStyle=halo;ctx.fillRect(-52,-52,104,104)
  for(const s of [-1,1]){
   ctx.beginPath();ctx.moveTo(-21,0);ctx.quadraticCurveTo(-4,s*22,22,0)
   ctx.fillStyle=s===1?'#e98d15':'#ffe66e';ctx.fill()
   ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(22,0)
   ctx.strokeStyle='#fff5b4';ctx.lineWidth=1.5;ctx.stroke()
  }
 }
 // Activation à l'approche de l'hiver uniquement.
 function watch(){
  if(movie.currentTime<7.9)return
  movie.removeEventListener('timeupdate',watch)
  // Aux faibles cadences la tête de lecture peut devancer de plusieurs
  // images la feuille réellement affichée. Suivre la frame décodée.
  function frame(_,info){
   if(stopped||!movie.isConnected||!movie.src||movie.ended)return
   draw(info?.mediaTime??movie.currentTime)
   schedule(frame)
  }
  const schedule=movie.requestVideoFrameCallback?.bind(movie)||requestAnimationFrame
  movie.addEventListener('ended',finish,{once:true})
  schedule(frame)
 }
 function finish(){draw(movie.currentTime)}
 movie.addEventListener('timeupdate',watch)
 return ()=>{
  stopped=true
  movie.removeEventListener('timeupdate',watch)
  movie.removeEventListener('ended',finish)
  layer?.remove()
 }
}
