// Quatre planches inédites dessinées avec les outils du cartographe.
// Aucun plateau, pouvoir ni contenu jouable des régions suivantes.
import {engraving} from './engraving.js'

const pages=[
 ['Les Hautes-Voiles','Les fils du vent','Trois fils se cachent dans ces montagnes. Aligne leurs losanges pour tisser la lettre ailée.',6.4],
 ['Pouvoir de l’été','Marée basse','Sème au large. Quand la mer se retire, une plage relie ta graine à la rive.',5.7],
 ['Terres des Gorges','Le chant des pierres','Retiens l’ordre des trois échos. Rejoue leur chant et l’orgue du défilé s’élèvera sur la rive.',6.5],
 ['Graines voyageuses','Retour à Brindelune','Rapporte une graine des Gorges sur une île restaurée. Même une rivière familière peut changer de visage.',7]
]
const {sin,cos,PI}=Math
function plate(i,{age,pen,oval,fade,group,glow,star,ship,ground,birds,cottage,leaf,hatch,ease,ink,blue,green,paper,gold,rust,sun}){
 const u=(a,b)=>ease(age,a,b)
 const mist='#778979',ochre='#ce8854',clay='#a25132',pine='#24574c'
 function peak(x,y,s,c){
  group(x,y,s,0,()=>{
   const path='M-155 0 Q-89 -65 -78 -157 L-58 -149 Q-38 -256 -13 -264 L-4 -303 L11 -249 L38 -220 L58 -133 L81 -141 Q99 -56 161 0 Z'
   pen(path,2.4,ink,c,960)
   hatch(path,-155,-302,317,320,9,'#432f285e')
   pen([-3,-298,13,-245,38,-219,59,-132,78,-140,113,-52,161,0,11,0,29,-67,-1,-104,19,-158,-5,-209],1.2,ink,'#ead6a38c')
   for(let j=0;j<9;j++)pen([-11+j*4,-128+j*12,-36+j*3,-99+j*11,-66+j,-56+j*7],1.6,'#392b257d')
   pen([-36,-226,-15,-268,-4,-300,13,-247,33,-227,12,-232,-1,-215,-13,-237],2,ink,'#f9ebce')
  })
 }
 function pineTree(x,y,s){
  group(x,y,s,0,()=>{
   pen([0,2,0,-69],4,ink)
   for(let n=0;n<3;n++){
    const a=20-n*4,b=-13-n*17
    pen([-a,b,-4,b-25,0,b-38,5,b-21,a,b,0,b-5],1.8,ink,n===2?green:pine)
   }
  })
 }
 function seed(x,y,k){
  group(x,y,k,.32*sin(age*2),()=>{
   glow(0,0,74,'#ffb530',.84)
   leaf(0,-5,.65,.95,green);leaf(-2,-4,.51,-1.03,gold)
   oval(0,0,12,17,2,ink,sun,-.32)
   pen([-4,-11,0,2,8,11],2,rust)
  })
 }
 function shore(x,y,k){
  group(x,y,k,0,()=>{
   const p='M-136 1Q-110 -17 -71 -23L-41 -46L2 -37L23 -50L71 -31Q98 -28 131 2L83 11L46 8L24 15L-7 11L-42 17L-87 7Z'
   pen(p,3,ink,'#92a365');hatch(p,-140,-50,290,70,6)
   pen('M-151 6 Q-103 10 -41 22 T137 8 M-99 25H-45 M32 26H84',3,blue)
   for(let j=0;j<5;j++)pineTree(-64+j*29,-19-10*sin(j),.55+.45*sin(j*.8))
  })
 }
 function canyon(k){
  pen('M407 258 C663 306 247 351 492 413 Q552 436 518 500 L329 500 C435 420 203 381 405 326 Q548 287 391 258Z',2,blue,'#4d9191')
  for(let j=0;j<15;j++){
   const x=433+47*sin(j*.51),y=286+13*j
   pen([x,y,x+14+j,y-1],1.7,'#fff0c8b3')
  }
  for(const side of [-1,1]){
   group(460,0,1,0,()=>{
    const xs=[-397,-392,-339,-325,-244,-227,-155,-121,-56,-39,-106,-122,-216,-253,-310,-351]
    const ys=[393,176,168,109,91,157,154,204,215,289,314,343,374,404,446,453]
    const coords=xs.flatMap((v,n)=>[v*-side,ys[n]+(n>0&&n<9?(1-k)*(269-ys[n])+(side>0?34*k:0):0)])
    pen(coords,2.8,ink,side<0?ochre:'#b86e43')
    for(let n=1;n<9;n++){
     const x=coords[n*2],y=coords[n*2+1]
     const limit=269+Math.abs(x)*.31
     for(let j=0;j<4;j++)pen([x-side*j*3,y+3,x-side*(5+j*3),limit-7*j],1.5,'#633621a0')
    }
    for(let j=0;j<4;j++)pen([side*380,278-j*9*k,side*251,286-j*17*k,side*155,267-j*6*k,side*58,272-j*7*k],2.6,'#ffda9799')
    for(let j=0;j<5;j++)pineTree(side*(216+24*j),coords[9]+6+4*sin(j*4),.4+.23*cos(j))
    if(side===1)cottage(279,coords[9]+6,.86,true)
   })
  }
  pen('M87 410Q185 372 248 415T399 476L342 503L171 475Z',2,ink,'#758258')
 }
 if(i===0){
  ground(315,160,.5)
  peak(287,330,.89,mist);peak(651,330,.74,'#678678')
  shore(284,346,.92);shore(654,356,.91)
  ship(194+92*u(0,6),419+3*sin(age*2),.38)
  birds(475+age*7,87,4)
  // Les trois rubans coulissent avant que le motif ne prenne son envol.
  const vanish=u(4.5,5.25)
  fade(u(.3,1.1)*(1-vanish),()=>{
   for(const y of [83,370]){
    pen([330,y,590,y],17,ink);pen([330,y-2,590,y-2],7,ochre)
    for(const x of [335,585])oval(x,y,11,13,2,ink,gold)
   }
   for(let j=0;j<3;j++){
    const x=401+j*59,y=225+[77,-78,58][j]*(1-u(1.05+j*.77,2.1+j*.77))
    pen([x-27,90,x+27,90,x+27,363,x-27,363],2,ink,[rust,pine,'#a77136'][j])
    for(let k=-2;k<=2;k++)pen([x+k*10,93,x+k*10,362],1.3,'#fff4c654')
    for(const d of [38,22])pen([x,y-d,x+25*d/38,y,x,y+d,x-25*d/38,y],2.5,paper,d===38?gold:ink)
    star(x,y,11)
   }
  })
  fade(u(3.65,4.52),()=>{
   glow(460,224,142,'#ffd264',1-vanish)
   group(460+129*u(4.9,6.4),225-112*u(4.65,6.4),1.2,-.12,()=>{
    for(const side of [-1,1])for(let n=0;n<4;n++){
     const x=side*(121-n*13),y=-51+16*n+21*sin(age*5)
     pen([side*30,14,x,y,x-side*22,y+24,side*34,26],2,ink,'#fff0c8')
    }
    pen([-45,-28,45,-28,45,29,-45,29],3,ink,paper)
    pen([-44,-26,0,6,44,-26],3,ink);oval(0,5,10,10,2,ink,rust);star(0,5,7)
   })
  })
 }else if(i===1){
  ground(235,249,.7);birds(374+age*18,120,6)
  const k=u(1.85,4.25)
  const sand='M256 306 C392 276 449 406 588 335 Q647 297 692 317 L696 350 C561 375 505 446 374 379 Q306 337 228 351Z'
  fade(k,()=>{
   pen(sand,3,blue,'#ecc582');hatch(sand,225,279,480,160,11,'#8860356b')
   pen('M269 350 C398 335 407 471 601 383L706 357',4,'#fff5cd')
  })
  shore(239,316,1.23);cottage(205,289,1.03,true)
  const flight=u(.33,2.07)
  fade(1-u(2.07,2.54),()=>seed(236+455*flight,264-160*sin(PI*flight)+51*flight,1.3))
  const rise=u(2.14,4.38)
  for(let j=0;j<3;j++){
   const r=(age*.68+j/3)%1
   fade(1-r,()=>oval(690,327,35+132*r,8+32*r,3,blue))
  }
  if(rise>0)shore(690,336,rise)
  ship(439+22*age,463+4*sin(age*2),.32)
 }else if(i===2){
  canyon(1);birds(384+age*7,98,4)
  const order=[1,0,2]
  for(let j=0;j<3;j++){
   const x=317+143*j,y=410+(j%2)*18
   const at=order.indexOf(j)
   const flash=age-(.45+at*.55),reply=age-(2.43+at*.56)
   const lit=Math.max(0,1-Math.abs(flash-.18)*2.8,1-Math.abs(reply-.18)*2.8)
   group(x,y,1,0,()=>{
    oval(0,4,63,12,0,null,'#56371b66')
    pen([-51,1,-46,-62,-22,-99,20,-105,47,-75,53,-7,11,9],3,ink,[blue,rust,'#393957'][j])
    pen([-45,-58,-11,-87,23,-98,38,-80,17,-83,-15,-69],1,ink,'#fff1c978')
    if(lit)glow(0,-49,92,'#ffb13c',lit)
    if(j===0)pen('M-29 -44Q-15 -61 0 -45T28 -47M-26 -34Q-15 -51 0 -35T26 -37',4,sun)
    if(j===1)pen('M0 -72Q4 -54 19 -47Q25 -26 0 -22Q-24 -25 -19 -44Z',3,sun,gold)
    if(j===2)pen('M8 -72 A26 26 0 1 0 23 -30 Q-12 -37 8 -72Z',2,sun,sun)
    for(let n=0;n<=j;n++)oval(11*n-5.5*j,-10,3.3,3.3,1,gold,reply>=0?sun:ink)
    if(lit)oval(0,-45,88-35*lit,88-35*lit,3,gold)
   })
  }
  const up=u(4.02,5.63)
  if(up>0)group(461,293,up,0,()=>{
   glow(0,-85,118,'#f9ba3a',.81)
   for(let j=-4;j<=4;j++){
    const x=17*j,y=-194+Math.abs(j)*22
    pen([x,y,x,-12],16,ink);pen([x,y,x,-14],12,gold);pen([x-3,y,x-3,-14],2,sun)
    oval(x,y,7,4,2,gold,ink)
   }
   pen([-89,-20,89,-20,96,0,-94,0],3,ink,clay)
   star(0,-16,16)
  })
 }else{
  const k=u(2.4,5.85),flight=u(.35,2.52)
  canyon(k)
  birds(357+age*9,70,4)
  if(flight<1)seed(710-245*flight,135-59*sin(flight*PI)+171*flight,1.42)
  fade(u(2.1,2.64)*(1-u(4.3,6.6)),()=>{
   glow(464,294,99,'#ffcb5c',.84)
   for(let j=0;j<16;j++){
    const a=2*PI*j/16
    star(462+183*k*cos(a),277+95*k*sin(a),4+7*sin(PI*k))
   }
  })
  ship(424+23*sin(age),467-40*u(3,7),.26)
 }
}

const template=`
<style>
#beyond{position:fixed;inset:0;box-sizing:border-box;width:100%;height:100dvh;max-height:none;max-width:none;margin:0;padding:env(safe-area-inset-top) max(10px,env(safe-area-inset-right)) env(safe-area-inset-bottom) max(10px,env(safe-area-inset-left));border:0;border-radius:0;color:#432a18;background:radial-gradient(ellipse at 50% 46%,#fff5d6c9,#ffebbf7a 65%,#64360032),url('./assets/atlas/registre.webp') center/cover;text-align:center;overscroll-behavior:contain}
#beyond[open]{display:grid;grid-template-rows:auto 1fr auto;animation:openLeaf .72s both}
#beyond::backdrop{background:#102e36a8}
#beyond .horizonLine{display:flex;align-items:center;justify-content:space-between;margin:6px auto;width:min(100%,960px)}
#beyond button{background:none;color:#4e301a;font:italic 17px Georgia,serif;box-shadow:none;padding:6px 12px;border:0;min-height:44px}
#beyond .titleLine{font:italic 16px Georgia,serif;color:#67411e}
#beyond .plate{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:clamp(10px,3dvh,34px);padding-bottom:4dvh}
#beyond canvas{width:min(100%,83dvh,920px);height:auto;aspect-ratio:23/13;touch-action:auto}
#beyond .writing{width:min(95%,470px);text-wrap:balance}
#beyond h2{color:#184448;font:normal clamp(40px,11vw,66px)/1.08 Italianno,Georgia,serif;margin:9px 0}
#beyond small{font:600 clamp(11px,3vw,13px)/1.4 system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;color:#7a471f}
#beyond p{font:clamp(17px,4.8vw,22px)/1.4 Georgia,serif;margin:0 auto}
#beyond .trail{width:min(70%,490px);height:2px;background:#64380728;margin:0 auto max(18px,3dvh)}
#beyond i{display:block;width:100%;height:100%;transform-origin:left;background:#965626}
#final #beyondReplay{display:block;margin:6px auto;color:#ffe9ac;border-color:#ffc85177}
@keyframes openLeaf{from{opacity:0}to{opacity:1}}
@media(min-aspect-ratio:6/5){
 #beyond .plate{flex-direction:row;gap:1vw}
 #beyond canvas{width:min(53%,119dvh,920px)}
 #beyond .writing{width:min(45%,470px)}
 #beyond h2{font-size:clamp(32px,6.2vw,60px)}
 #beyond p{font-size:clamp(15px,2.4vw,21px)}
 #beyond small{font-size:11px}
}
@media(max-height:400px){#beyond .plate{padding:0}#beyond .horizonLine{margin:0 auto}#beyond .trail{margin-bottom:8px}#beyond h2{margin:5px 0}}
@media(prefers-reduced-motion:reduce){#beyond[open]{animation:none}}
</style>
<dialog id="beyond" aria-label="Au-delà d’Encremer">
 <div class="horizonLine"><button type="button">Pause</button><span class="titleLine">Au-delà d’Encremer</span><button type="button" autofocus>Passer</button></div>
 <div class="plate"><canvas width="920" height="520" aria-hidden="true"></canvas>
 <div class="writing" aria-live="polite" aria-atomic="true"><small></small><h2></h2><p></p></div></div>
 <div class="trail" aria-hidden="true"><i></i></div>
</dialog>`

let cancelPending=()=>{}
export function previewBeyond(c,first){
 cancelPending()
 if(c.id!==7||c.run.branch||c.archive)return
 if(!document.getElementById('beyond')){
  document.body.insertAdjacentHTML('beforeend',template)
  document.getElementById('demoExport').insertAdjacentHTML('beforebegin','<button id="beyondReplay" type="button">Voir la suite du voyage ›</button>')
 }
 const replay=document.getElementById('beyondReplay')
 replay.onclick=()=>{cancelPending();play()}
 if(first&&c.data.plays[7]===1){
  const game=c.game
  // Laisser le survol se poser. Une autre action sur le bilan a priorité.
  const final=document.getElementById('final')
  let waiting
  const controller=new AbortController()
  const stop=()=>{clearTimeout(waiting);controller.abort();cancelPending=()=>{}}
  cancelPending=stop
  for(const name of ['pointerdown','keydown','close'])final.addEventListener(name,stop,{signal:controller.signal})
  waiting=setTimeout(()=>{
   stop()
   if(c.game===game&&final.open&&!document.querySelector('dialog:modal'))play()
  },1350)
 }
}

function play(){
 const panel=document.getElementById('beyond')
 if(panel.open)return
 const canvas=panel.querySelector('canvas'),copy=panel.querySelector('.writing')
 const [pause,skip]=panel.querySelectorAll('button')
 const bar=panel.querySelector('i'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
 let page=-1,elapsed=0,art,frame=0,last=null,paused=false,closed=false
 const total=pages.reduce((n,p)=>n+p[3],0)
 function render(){
  let i=0,t=elapsed
  while(i<pages.length-1&&t>=pages[i][3])t-=pages[i++][3]
  const [region,title,line,duration]=pages[i]
  if(page!==i){
   art?.dispose()
   art=engraving(canvas,1,tools=>plate(i,tools))
   page=i
   copy.querySelector('small').textContent=region
   copy.querySelector('h2').textContent=title
   copy.querySelector('p').textContent=line
  }
  const alpha=still?1:Math.min(1,t/.42,(duration-t)/.52)
  canvas.style.opacity=copy.style.opacity=String(Math.max(0,alpha))
  bar.style.transform='scaleX('+elapsed/total+')'
  art.draw(still?duration-.45:t)
 }
 function update(now){
  if(closed||paused||document.hidden)return
  if(last!==null)elapsed+=Math.min(.15,(now-last)/1000)
  last=now
  if(elapsed>=total){close();return}
  try{render()}catch(error){console.error(error);close();return}
  frame=requestAnimationFrame(update)
 }
 function resume(){
  cancelAnimationFrame(frame);last=null
  if(!closed&&!paused&&!document.hidden)frame=requestAnimationFrame(update)
 }
 function close(){
  if(closed)return
  closed=true
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange',resume)
  art?.dispose()
  canvas.width=canvas.width
  panel.oncancel=panel.onclose=pause.onclick=skip.onclick=null
  if(panel.open)panel.close()
 }
 pause.onclick=()=>{
  paused=!paused
  pause.textContent=paused?'Reprendre':'Pause'
  resume()
 }
 skip.onclick=close
 pause.textContent='Pause'
 panel.oncancel=e=>{e.preventDefault();close()}
 panel.onclose=close
 panel.showModal()
 document.addEventListener('visibilitychange',resume)
 update(performance.now())
}
