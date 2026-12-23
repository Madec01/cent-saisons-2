import {title,pages,objects,endings,secret,hasSecret,complete} from './brindelune.js'
import {illustration} from './relic-view.js'
const $=id=>document.getElementById(id)
const num=i=>String(i+1).padStart(2,'0')
const progress=b=>complete(b)?'Conte complet ✓':b.count+'/5 chapitres · '+b.items.length+'/3 objets · '+b.ends.length+'/3 fins'
const labels=['Au départ','7 poses','12 poses','18 poses','24 poses']
export function storyBook(c){
 const dialog=$('tale'),content=$('taleBody'),button=$('storyButton'),news=$('taleNews')
 const art=new Map()
 let timer,tab=0,local=false,detail=false
 function clear(){clearTimeout(timer);news.hidden=true}
 function announce(){
  clear()
  if(c.id!==1)return
  const i=pages.findIndex(p=>p.at===c.game.placements)
  const found=c.tale.items.filter(o=>!prior.includes(o.id))
  prior=c.tale.items.map(o=>o.id)
  if(i<0&&!found.length)return
  const loot=found.map(o=>objects.find(obj=>obj.id===o.id))
  news.textContent=i>=0?'Chapitre '+(i+1)+' · '+pages[i].name:''
  for(const item of loot){
   const line=document.createElement('span')
   line.textContent='✦ '+item.name
   news.append(line)
  }
  news.onclick=()=>open(true,i>=0?pages[i]:loot[0])
  news.hidden=false;timer=setTimeout(clear,6500)
 }
 let prior=[]
 function reset(){clear();prior=c.tale?.items.map(o=>o.id)||[]}
 function hud(){
  button.hidden=c.id!==1
  if(button.hidden)return
  const state=c.tale
  $('storyCount').textContent=state.count+'/5'
  button.setAttribute('aria-label','Livre de Brindelune · '+progress(c.data.book))
 }
 function cards(){
  $('mapBook').hidden=!c.data.book.count
  $('mapProgress').textContent=progress(c.data.book)
 }
 function end(){
  $('readEnding').hidden=c.id!==1
  if(c.id!==1)return
  const e=c.tale.ending
  $('memory').textContent=e.name+' · '+e.text[0]+(hasSecret(c.data.book)?' ✦ Un épilogue t’attend après la fin.':'')
  $('readEnding').textContent='Lire la fin · '+c.data.book.ends.length+'/3'
 }
 function open(active,entry=null){
  clear();local=active
  tab=objects.includes(entry)?1:endings.includes(entry)||entry===secret?2:0
  if(!dialog.open)dialog.showModal()
  if(entry)read(entry)
  else list()
 }
 function top(){
  dialog.scrollTop=0
  $('taleClose').focus({preventScroll:true})
 }
 function list(){
  detail=false
  const b=c.data.book,run=local?c.tale:null
  const categories=['Chapitres','Inventaire','Fins'],counts=[b.count,b.items.length,b.ends.length]
  content.innerHTML='<div class="taleCover"><div><div class="folio">Brindelune</div><h2>'+title+'</h2></div></div>'+
   '<div class="taleTabs">'+categories.map((s,i)=>'<button aria-pressed="'+(i===tab)+'">'+s+'<b>'+counts[i]+' / '+(i===0?5:3)+'</b></button>').join('')+'</div>'
  if(!art.has('house'))art.set('house',illustration('house'))
  content.querySelector('.taleCover').append(art.get('house'))
  content.querySelectorAll('.taleTabs button').forEach((el,i)=>el.onclick=()=>{tab=i;list()})
  function note(text){
   const p=document.createElement('p');p.className='taleNote';p.textContent=text;content.append(p)
  }
  function row(entry,name,caption,icon,unlocked,id){
   const el=document.createElement(unlocked?'button':'div')
   el.className='taleRow'+(unlocked?'':' sealed')
   el.innerHTML='<span class="relicIcon"></span><span><strong>'+name+'</strong><span>'+caption+'</span></span>'+(unlocked?'<i>›</i>':'')
   if(id&&unlocked){
    if(!art.has(id))art.set(id,illustration(id))
    el.firstChild.append(art.get(id))
   }else el.firstChild.textContent=icon
   if(unlocked)el.onclick=()=>read(entry)
   content.append(el)
  }
  if(complete(b))note('✦ Conte complet · Toutes les pages, les trois fins et le secret sont à toi.')
  if(tab===0){
   if(run)note((c.memory?'Souvenir':'Cette partie')+' · '+c.game.placements+' / 27 poses. Les chapitres restent lisibles entre les parties.')
   pages.forEach((p,i)=>row(p,i<b.count?p.name:'Chapitre '+(i+1),labels[i],num(i),i<b.count))
   if(run?.ending)row(run.ending,run.ending.name,'Fin de cette île','✦',true)
  }else if(tab===1){
   note('Les objets rejoignent ta collection dès leur apparition. Touche-les sur l’île ou ouvre leur fiche ici.')
   objects.forEach((o,i)=>{
    const known=b.items.includes(o.id),here=run?.items.some(t=>t.id===o.id)
    row(o,known?o.name:'Objet '+num(i),here?'Sur cette île · Voir l’objet':known?'Dans ta collection':o.hint,'?',known,o.id)
    if(!known||run&&!here){
     const d=document.createElement('details')
     d.innerHTML='<summary>Voir la condition</summary>À partir de '+o.at+' poses · '+o.rule
     content.append(d)
    }
   })
  }else{
   note('La plus grande chaîne de tuiles de même type décide de la fin. Les côtés doivent se toucher. À égalité, l’eau passe avant la forêt puis les hameaux. Sans paire, le village l’emporte.')
   if(run)note((run.ending?'Sur cette île':'Pour le moment')+' · '+endings.map((e,i)=>e.label+' '+run.sizes[i]).join(' · '))
   endings.forEach((e,i)=>{
    const known=b.ends.includes(e.id)
    row(e,known?e.name:'Chemin '+num(i),run&&run.path===i?(run.ending?'Fin de cette île':'En tête')+' · '+e.label:e.hint,['≈','♠','⌂'][i],known)
   })
   const known=hasSecret(b)
   row(secret,known?secret.name:'Épilogue secret',known?'Lire l’épilogue':'Trouve les trois objets et termine Brindelune. Tu peux le faire en plusieurs parties.','✦',known)
  }
  top()
 }
 function read(entry){
  detail=true
  const b=c.data.book,i=pages.indexOf(entry),item=objects.includes(entry)
  const heading=i>=0?'Chapitre '+num(i):item?'Inventaire':entry===secret?'Épilogue secret':'Dénouement'
  content.innerHTML='<div class="reading"><button id="contents">‹ Sommaire</button><div class="folio">'+heading+'</div><h2>'+entry.name+'</h2></div>'
  const page=content.firstChild
  $('contents').onclick=list
  if(item){
   const stage=document.createElement('div')
   stage.className='objectStage'
   stage.append(illustration(entry.id,true))
   page.append(stage)
   page.insertAdjacentHTML('beforeend','<small>Fais glisser l’objet pour le tourner</small>')
  }
  for(const line of entry.text){
   const p=document.createElement('p');p.textContent=line;page.append(p)
  }
  if(item)page.insertAdjacentHTML('beforeend','<div class="condition">Dès la pose '+entry.at+' · '+entry.rule+'</div>')
  if(i>=0&&i===b.count-1){
   const hint=pages[i+1]?'La suite se dévoile après '+pages[i+1].at+' poses.':'Termine les 27 poses de Brindelune pour découvrir la fin de cette île.'
   if(i<4||!b.ends.length)page.insertAdjacentHTML('beforeend','<div class="condition">'+hint+'</div>')
  }
  const next=document.createElement('button')
  next.className='primary'
  const ending=local&&c.tale.ending
  const after=i>=0&&i<b.count-1?pages[i+1]:i===4&&ending?ending:endings.includes(entry)&&hasSecret(b)?secret:null
  next.textContent=after?(after===secret?'Lire l’épilogue':after===ending?'Lire la fin':'Chapitre suivant')+' ›':i===4?'Explorer les fins':'Retour au sommaire'
  next.onclick=()=>{
   if(after){tab=pages.includes(after)?0:2;read(after)}
   else{if(i===4)tab=2;list()}
  }
  page.append(next);top()
 }
 button.onclick=()=>open(true)
 $('mapBook').onclick=()=>open(false)
 $('readEnding').onclick=()=>open(true,c.tale.ending)
 $('taleClose').onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(detail){e.preventDefault();list()}}
 return {cards,end,hud,announce,clear,reset,showItem:id=>open(true,objects.find(o=>o.id===id))}
}
