import {catalogue} from './wonders.js'
const $=id=>document.getElementById(id)
const num=id=>String(id).padStart(2,'0')
function node(tag,cls,text){
 const el=document.createElement(tag)
 if(cls)el.className=cls
 if(text)el.textContent=text
 return el
}
function vignette(w,locked=false){
 const frame=node('span','wonderArt')
 if(locked){
  frame.classList.add('unseen')
  frame.textContent='✧'
 }else{
  const image=node('img')
  image.alt=''
  image.loading='lazy'
  image.src='./assets/wonders/'+num(w.id)+'.webp'
  frame.append(image,node('span','wax','✦'))
 }
 return frame
}
export function wonderBook(c,chapter,ready){
 const list=catalogue(chapter.length)
 const panel=$('wonderBook'),back=$('wonderBack'),pages=$('wonderPages'),notice=$('wonderNotice')
 const stamp=w=>c.data.wonders?.stamps[w.id]
 const name=id=>chapter[id-1].name
 let offset=0,focused=null,group=''
 function index(){
  back.hidden=true
  $('wonderFolio').textContent=list.filter(stamp).length+' / '+list.length+' cachets'
  $('wonderTitle').textContent='Livre des Merveilles'
  pages.replaceChildren()
  pages.append(node('p','wonderIntro','Chaque cachet est facultatif. Pour observer le ciel et la mer, touche l’œil ou explore une île restaurée.'))
  const groups=[...new Set(list.map(w=>w.group))]
  if(groups.length>1){
   const select=node('select')
   select.setAttribute('aria-label','Afficher une collection')
   select.add(new Option('Toutes les merveilles',''))
   for(const g of groups)select.add(new Option(g,g))
   select.value=group
   select.onchange=()=>{group=select.value;offset=0;focused=null;index();pages.querySelector('select').focus()}
   pages.append(select)
  }
  for(const g of groups){
   if(group&&group!==g)continue
   const rows=list.filter(w=>w.group===g)
   const head=node('h3',null,g)
   head.append(node('i',null,rows.filter(stamp).length+' / '+rows.length))
   pages.append(head)
   const grid=node('div','wonderGrid')
   for(const w of rows){
    const unknown=!stamp(w)
    const b=node('button',unknown?'pending':'inked')
    b.dataset.wonder=w.id
    b.append(vignette(w,unknown),node('span',null,unknown&&g==='Secrets'?'Mystère '+num(w.id):w.title))
    b.onclick=()=>{offset=pages.scrollTop;focused=b.dataset.wonder;detail(w)}
    grid.append(b)
   }
   pages.append(grid)
  }
  pages.scrollTop=offset
  if(focused)pages.querySelector('[data-wonder="'+focused+'"]')?.focus({preventScroll:true})
 }
 function detail(w){
  const found=stamp(w),secret=!found&&w.group==='Secrets'
  $('wonderFolio').textContent=w.group+' · '+num(w.id)
  $('wonderTitle').textContent=secret?'Merveille secrète':w.title
  back.hidden=false
  const entry=node('article','wonderLeaf')
  const text=node('div')
  entry.append(vignette(w,!found),text)
  text.append(node('b',null,found?'Cachet obtenu':'À découvrir'))
  if(found){
   const date=found.when?new Date(found.when).toLocaleDateString('fr-FR',{year:'numeric',month:'long',day:'numeric'}):'Dans tes souvenirs'
   text.append(node('p','wonderDate',name(found.island)+' · '+date),node('blockquote',null,w.story))
  }
  if(!found&&(w.id===17||w.id===41)){
   const progress=w.id===17?Object.values(c.data.stars).filter(s=>s>=3).length:c.data.wonders?.wishes?.length||0
   text.append(node('p','wonderDate',progress+' / 3 îles'))
  }
  text.append(node('p',null,secret?'Certaines rencontres se dévoilent en prenant le temps de regarder.':w.rule))
  pages.replaceChildren(entry)
  pages.scrollTop=0
  back.focus({preventScroll:true})
 }
 function open(w){
  focused=null;offset=0;group=''
  hide()
  if(!panel.open)panel.showModal()
  if(w)detail(w)
  else index()
 }
 $('wonderCollection').onclick=$('firstWonders').onclick=()=>open()
 $('wonderClose').onclick=()=>panel.close()
 back.onclick=index
 panel.oncancel=e=>{if(!back.hidden){e.preventDefault();index()}}

 // Le Nord se découvre sans parchemin. Ensuite une seule annonce par
 // restauration, à distance des autres. Une annonce interrompue ou trop
 // ancienne reste dans le livre et ne revient pas à la prochaine accalmie.
 let timer,job,last=-Infinity
 // L’annulation d’une pose reconstruit la tentative. Son île reste la même.
 const announced=new WeakMap()
 function hide(){
  clearTimeout(timer)
  job=null
  notice.hidden=true
  notice.onclick=null
 }
 function next(){
  const now=performance.now()
  if(job.data!==c.data||job.run!==c.run||!c.game||c.game.ended||c.developer||now>=job.until)return hide()
  if(!notice.hidden){
   if(!ready())return hide()
   timer=setTimeout(next,180)
   return
  }
  if(!ready()){timer=setTimeout(next,400);return}
  const [w]=job.rows,total=job.rows.length
  const copy=node('span')
  copy.append(node('small',null,'Livre des Merveilles'),
   node('strong',null,total>1?total+' nouvelles merveilles':w.title))
  notice.replaceChildren(vignette(w),copy)
  notice.onclick=()=>open(total>1?null:w)
  notice.hidden=false
  if(!announced.has(c.data))announced.set(c.data,new Set())
  announced.get(c.data).add(c.id)
  last=now
  job.until=now+2400
  timer=setTimeout(next,180)
 }
 c.onWonders=(ids,retro)=>{
  if(retro){hide();return}
  if(!ids.length||!c.game||c.developer)return
  if(job&&(job.run!==c.run||job.data!==c.data||c.game.ended))hide()
  const now=performance.now()
  if(c.id<=3||c.memory||c.game.ended||!c.game.placements||announced.get(c.data)?.has(c.id)||now-last<90000)return
  const rows=list.filter(w=>ids.includes(w.id))
  if(!rows.length)return
  if(job){job.rows.push(...rows);return}
  job={data:c.data,run:c.run,rows,until:now+8500}
  timer=setTimeout(next,1600)
 }
 // Accès volontaire depuis le bilan, y compris après un rechargement.
 // La liste suit l’île d’origine du cachet, sans le présenter comme nouveau.
 function recap(){
  hide()
  const shelf=$('islandWonders')
  const rows=c.developer||c.archive?[]:list.filter(w=>stamp(w)?.island===c.id)
  shelf.replaceChildren()
  shelf.hidden=!rows.length
  if(!rows.length)return
  shelf.append(node('strong',null,name(c.id)+' · '+rows.length+(rows.length>1?' merveilles':' merveille')))
  const items=node('div')
  for(const w of rows){
   const b=node('button')
   b.setAttribute('aria-label',w.title)
   b.setAttribute('aria-haspopup','dialog')
   b.append(vignette(w))
   b.onclick=()=>open(w)
   items.append(b)
  }
  shelf.append(items)
 }
 if(c.recoveredWonders.length){
  // Les retrouvailles après import restent silencieuses.
  c.save()
 }
 return recap
}
