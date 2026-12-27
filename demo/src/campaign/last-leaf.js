// La feuille de cuivre du film (tools/dawn-render.py) disparaît à l'approche
// de la mer. Reprendre sa trajectoire dans le repère du film, même en paysage.
export function lastLeaf(movie){
 const impact=8.81
 let layer,ctx,stamp,stopped=false
 const ease=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 function draw(time){
  if(stopped||!movie.isConnected||!movie.src||time<8.51)return
  if(!layer){
   layer=document.createElement('canvas')
   layer.setAttribute('aria-hidden','true')
   layer.style.cssText='position:absolute;inset:0;pointer-events:none'
   movie.after(layer)
   ctx=layer.getContext('2d')
   if(!ctx)return
  }
  if(!ctx)return
  // Une fois la lecture terminée, la mer poursuit son mouvement à travers
  // le fondu de l’emblème. Aucune autre horloge pendant la lecture du film.
  if(movie.ended)stamp??=performance.now()
  const t=time-impact+(stamp?(performance.now()-stamp)*.001:0)
  const {left,top,width,height}=movie.getBoundingClientRect()
  const w=layer.clientWidth,h=layer.clientHeight
  const k=Math.min(devicePixelRatio,900/Math.max(w,h))
  if(!width||!w||!h)return
  if(layer.width!==Math.round(w*k)||layer.height!==Math.round(h*k)){
   layer.width=Math.round(w*k);layer.height=Math.round(h*k)
  }
  ctx.resetTransform();ctx.clearRect(0,0,layer.width,layer.height)
  ctx.setTransform(k*width/720,0,0,k*height/1200,k*left,k*top)
  // Contact avec la mer. La teinte vient de l'eau du menu.
  ctx.translate(333,724)
  if(t>0){
   const r=740*t+340*t*t
   ctx.save()
   ctx.scale(1,.34+.63*ease(t/1.03))
   const mist=ctx.createRadialGradient(0,0,0,0,0,r)
   mist.addColorStop(0,'#0b5165')
   mist.addColorStop(.58,'#126377ed')
   mist.addColorStop(.86,'#1381959c')
   mist.addColorStop(1,'#44aaa700')
   ctx.globalAlpha=.91*ease(t/.72)
   ctx.fillStyle=mist
   ctx.fillRect(-r,-r,r*2,r*2)
   for(let i=0;i<3;i++){
    const a=t-.09*i
    if(a<=0)continue
    const radius=700*a+290*a*a
    ctx.globalAlpha=(1-.19*i)*ease(a/.05)*(1-ease(a/.83))
    const ring=ctx.createRadialGradient(0,0,.81*radius,0,0,radius)
    ring.addColorStop(0,'#5de9f700')
    ring.addColorStop(.64,'#65ecfe1f')
    ring.addColorStop(.79,i?'#c5fffa87':'#fff0bfab')
    ring.addColorStop(1,'#d7f9ff00')
    ctx.fillStyle=ring
    ctx.fillRect(-radius,-radius,2*radius,2*radius)
   }
   ctx.restore()
  }
  const m=Math.min(0,t),wet=ease(t/.18)
  ctx.globalAlpha=ease((t+.30)/.18)*(1-ease(t/.36))
  ctx.translate(410*m+310*m*m+7*wet,155*m-3*wet)
  ctx.rotate(-1.33-3.1*m+.88*wet)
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
  if(stamp&&t<1.17)requestAnimationFrame(()=>draw(time))
  else if(stamp)layer.remove()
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
