import {impressions,roundSeal,explanation,sealTitle} from './seals.js'
import {homeSea} from './regions.js'

const $=id=>document.getElementById(id)
const cache=new Map()
function load(id){
 if(!cache.has(id)){
  const img=new Image()
  img.src='./assets/seals/'+id+'.webp'
  cache.set(id,img)
 }
 return cache.get(id)
}
// Une empreinte stable par motif et par île. La pression baisse par nappes,
// les fibres du papier interrompent aussi quelques traits à plus petite échelle.
function print(id,island){
 const plate=document.createElement('canvas'),n=plate.width=plate.height=350
 const c=plate.getContext('2d',{willReadFrequently:true})
 plate.className='imprint'+(roundSeal(id)?' circular':' faceted')
 plate.setAttribute('aria-hidden','true')
 const img=load(id)
 const render=()=>{
  c.drawImage(img,0,0,n,n)
  let seed=island*271+id.charCodeAt(0)*151+id.length
  function rand(){seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296}
  const angle=rand()*6.28,dx=Math.sin(angle),dy=Math.cos(angle)
  const paper=c.getImageData(0,0,n,n),a=paper.data
  const grain=Float32Array.from({length:128*128},rand)
  const mix=(l,r,t)=>l+(r-l)*t
  function noise(x,y){
   const i=Math.floor(x)+128*Math.floor(y)
   return mix(mix(grain[i],grain[i+1],x%1),mix(grain[i+128],grain[i+129],x%1),y%1)
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const k=(y*n+x)*4+3
   if(!a[k])continue
   const weak=Math.max(0,((x-175)*dx+(y-175)*dy)/175)
   const ink=.67+.64*noise(x/54,y/54)+.48*noise(x/10,y/10)-.48*weak
   const patch=noise((x+y*.22)/4,y/3)
   const dry=noise((x+y*.22)/17,y/9)
   const pressure=ink+.8*patch+.4*rand()-.71
   a[k]*=Math.min(1,Math.max(0,pressure))*Math.min(1,Math.max(.05,(dry-.10)*3.65))
  }
  c.putImageData(paper,0,0)
 }
 if(img.naturalWidth)render()
 else img.addEventListener('load',render,{once:true})
 return plate
}
function catalog(ids,island){
 const group=document.createElement('div')
 group.className='inkBook'
 for(const id of ids){
  const row=document.createElement('div'),line=document.createElement('span'),title=document.createElement('b')
  title.textContent=sealTitle(id,homeSea(island))
  line.append(title,explanation(id))
  row.append(print(id,island),line);group.append(row)
 }
 return group
}
export function shelf(parent,c,island){
 const ids=c.data.impressions?.[island]
 if(!ids?.length)return
 const fold=document.createElement('details'),label=document.createElement('summary')
 fold.className='stampShelf'
 label.textContent='Tampons de l’île · '+ids.length
 fold.append(label);parent.append(fold)
 fold.ontoggle=()=>{if(fold.open&&!fold.querySelector('.inkBook'))fold.append(catalog(ids,island))}
}
let edition
const struck=new WeakSet()
export function stampResult(c,sound){
 const {id,run,game}=c,sea=homeSea(id)
 const ids=impressions(game,!run.branch&&id===sea.islands.at(-1)&&sea.islands.every(i=>c.data.plays[i]),run.harmony)
 const marks=$('islandInk'),details=$('sealDetails')
 marks.replaceChildren()
 marks.setAttribute('aria-label','Voir les tampons · '+ids.map(k=>sealTitle(k,sea)).join(', '))
 marks.onclick=()=>{
  $('moreEnd').click()
  const panel=$('endDetails')
  panel.scrollTop+=details.getBoundingClientRect().top-panel.getBoundingClientRect().top-10
 }
 const date=run.stampedAt?new Date(run.stampedAt).toLocaleDateString('fr-FR',{year:'numeric',month:'long',day:'numeric'}):''
 const heading=document.createElement('strong')
 heading.textContent='Tampons de l’île'+(date?' · '+date:'')
 details.replaceChildren(heading)
 if(run.harmony&&game.breathAt!=null){
  const line=document.createElement('p')
  line.textContent='Harmonie finale '+run.harmony.percent+' % · Meilleure harmonie '+run.harmony.peak+' %'
  details.append(line)
 }
 details.append(catalog(ids,id))
 const plates=ids.map(k=>print(k,id))
 edition={plates,date}
 marks.append(...plates)
 if(!struck.has(run)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  struck.add(run)
  plates.forEach((plate,i)=>{
   const tilt=[-10,7,-4,4][i]
   const anim=plate.animate([
    {opacity:0,transform:'translateY(-13px) rotate('+tilt+'deg) scale(1.46)'},
    {opacity:1,transform:'rotate('+tilt+'deg) scale(.93)',offset:.66},
    {opacity:1,transform:'rotate('+tilt+'deg) scale(1)'}
   ],{duration:285,delay:920+i*405,fill:'backwards',easing:'ease-in'})
   anim.onfinish=()=>{if(plate.getClientRects().length&&$('final').open)sound('tile_place_2',.16)}
  })
 }
 $('saveCard').disabled=true
 const current=edition
 Promise.allSettled(ids.map(k=>load(k).decode())).then(()=>{
  if(edition===current)$('saveCard').disabled=false
 })
}
export function cardEdition(){return edition}
