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
  pages.append(node('p','wonderIntro','Les souvenirs de tes découvertes. Chaque cachet est facultatif.'))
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

 // File indépendante de l’horloge 3D. Ne jamais interrompre le survol,
 // un choix de tuile, un chapitre ou l’observation d’un animal.
 const queue=[]
 let timer,displayed
 function hide(){
  displayed=null;notice.hidden=true
 }
 function next(){
  clearTimeout(timer)
  while(queue.length&&queue[0].data!==c.data)queue.shift()
  if(displayed&&displayed.data!==c.data)hide()
  if(!displayed&&!queue.length)return
  if(displayed){
   if(!ready()||performance.now()>=displayed.until){
    // Un geste peut recouvrir l'annonce presque aussitôt. Laisser une
    // seconde chance après ce geste, sans répéter un cachet déjà lu.
    if(performance.now()<displayed.until-2300&&!displayed.retried)
     queue.unshift({...displayed,retried:true})
    hide()
   }
   timer=setTimeout(next,displayed?220:600)
   return
  }
  if(!ready()){timer=setTimeout(next,420);return}
  // Plusieurs découvertes à la fin d'une île : un seul parchemin.
  if(queue.length>2&&!queue[0].total){
   const batch=queue.splice(0)
   queue.push({...batch[0],total:batch.length,grouped:true})
  }
  const job=queue.shift(),w=job.w
  const copy=node('span')
  copy.append(node('small',null,job.total?'Livre des Merveilles':'Merveille découverte'),
   node('strong',null,job.grouped?job.total+' nouvelles merveilles':job.total?job.total+(job.total===1?' cachet retrouvé':' cachets retrouvés'):w.title))
  notice.replaceChildren(vignette(w),copy)
  notice.onclick=()=>open(job.total?null:w)
  notice.hidden=false
  displayed={...job,until:performance.now()+3400}
  timer=setTimeout(next,220)
 }
 c.onWonders=(ids,retro)=>{
  if(!ids.length)return
  for(const id of retro?ids.slice(0,1):ids){
   const w=list.find(row=>row.id===id)
   if(w)queue.push({data:c.data,w,total:retro?ids.length:0})
  }
  if(!displayed){clearTimeout(timer);timer=setTimeout(next,retro?1000:1300)}
 }
 if(c.recoveredWonders.length){
  // Conserver les anciens cachets une seule fois avant de les annoncer.
  c.save()
  if(!c.failed)c.onWonders(c.recoveredWonders,true)
 }
}
