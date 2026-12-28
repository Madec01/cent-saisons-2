import {travellers,unlockedSeeds,visiting,savedSites,landscapes,seedSite,changeSite} from './travellers.js'
const $=id=>document.getElementById(id)
const at=(a,b)=>a&&b&&a.q===b.q&&a.r===b.r
const form=a=>travellers[a.seed].forms[a.variant]
const instructions='Choisis une graine, puis touche un point clair pour essayer un paysage. Touche le même point une deuxième fois pour le garder. Laisse au moins une case entre deux graines. Tu peux les réutiliser et les retirer sans changer le score ni le récit.'
const mark='<svg viewBox="0 0 42 38" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 31Q6 16 24 11L31 7Q33 22 22 29Q15 34 5 31ZM5 31Q18 20 24 16M14 24L15 18M12 26L21 25"/><path d="M26 30Q33 28 37 19M9 10V4M6 7H12"/></svg>'

export function travellerUI(c,{draw,open,sound,markers=draw}){
 const sheet=$('travellerSheet'),entry=$('travellerEntry'),bar=$('travellerBar')
 const line=$('travellerLine'),compare=$('travellerCompare'),list=$('travellerList')
 let tool=null,preview=null,original=false,points=[]
 function reset(){
  tool=preview=null;original=false;points=[]
  entry.hidden=bar.hidden=true
  document.body.classList.remove('travellingSeeds')
  if(sheet.open)sheet.close()
 }
 function hud(){
  entry.hidden=!(c.archive||visiting(c))||!!tool
  if(!entry.hidden)entry.textContent=c.archive?'Archive · Revenir à mon île':'☙ Graines voyageuses'
  bar.hidden=!tool
  document.body.classList.toggle('travellingSeeds',!!tool)
  if(!tool)return
  compare.hidden=!original&&!savedSites(c).length&&!preview
  compare.textContent=original?'Voir mes graines':'Voir l’original'
  compare.setAttribute('aria-pressed',String(original))
  $('travellerChoose').textContent=tool==='remove'?'Retrait':tool==='look'?'Graines':travellers[tool].name
 }
 function hint(text){
  line.textContent=text||(original?'Souvenir d’origine · sans les graines':preview?
   form(preview)+(tool==='remove'?' · Touche à nouveau pour retirer':' · Touche à nouveau pour garder'):
   tool==='look'?'Paysage avec tes graines':!points.length?'Pas de place ici. Essaie une autre graine ou une autre île.':
   tool==='remove'?'Choisis une graine à retirer.':tool==='gorges'?'Touche un point sur l’eau.':tool==='giants'?'Touche une forêt marquée.':'Touche un village ou l’une des terres voisines marquées.')
 }
 function redraw(text,onlyMarkers=false){
  points=tool==='remove'?landscapes(c):!travellers[tool]?[]:
   Array.from(c.game.board.tiles.values(),({q,r})=>seedSite(c.game.board,{q,r,seed:tool},savedSites(c))).filter(Boolean)
  hint(text)
  if(onlyMarkers){hud();markers()}
  else draw()
 }
 function choose(seed){
  const onlyMarkers=!preview&&!original&&seed!=='look'
  tool=seed;preview=null;original=seed==='look'
  sheet.close()
  redraw(null,onlyMarkers)
 }
 function button(title,fn){
  const b=document.createElement('button')
  b.type='button';b.textContent=title;b.onclick=fn
  list.append(b)
  return b
 }
 function show(library=false){
  const editing=!library&&visiting(c)
  list.replaceChildren()
  const unlocked=unlockedSeeds(c.data)
  const tools=['les Gorges sur l’eau']
  if(unlocked.includes('giants'))tools.push('les Géants en forêt')
  if(unlocked.includes('builders'))tools.push('les Bâtisseurs près des villages')
  $('travellerProse').textContent=editing?'Essaie '+tools.join(', ')+'. Ton souvenir d’origine est conservé.':
   'Sur la carte régionale, touche une île restaurée, puis « Faire grandir ». Chaque île restaurée peut accueillir tes graines.'
  $('travellerHelp').open=editing&&!c.data.travellers?.found.length
  $('travellerHelp').lastElementChild.textContent=instructions
  const found=c.data.travellers?.found||[]
  for(const key of unlocked){
   const info=travellers[key]
   const panel=document.createElement('div')
   panel.className='seedForms'
   const variants=info.forms.map((name,i)=>found.includes(key+':'+i)?'<li class="known">✦ '+name+'</li>':'<li>◇ '+info.hints[i]+'</li>')
   const count=variants.filter(x=>x.includes('known')).length
   panel.innerHTML='<h3>'+mark+info.name+'<small>'+count+' / 3</small></h3><ul>'+variants.join('')+'</ul>'
   list.append(panel)
   if(editing){
    const count=Array.from(c.game.board.tiles.values()).filter(({q,r})=>seedSite(c.game.board,{q,r,seed:key},savedSites(c))).length
    const action=button(count?'Essayer · '+count+' site'+(count===1?'':'s'):'Aucun site libre',()=>choose(key))
    action.className='primary'
    action.disabled=!count
    panel.append(action)
   }
  }
  if(editing&&savedSites(c).length){
   button('Comparer avec l’original',()=>choose('look'))
   button('Retirer une graine',()=>choose('remove'))
  }
  if(editing&&c.data.heritage?.[c.id]){
   button('Revoir mon ancien paysage',()=>{
    sheet.close()
    open(c.id,{archive:true})
   })
  }
  sheet.showModal()
  $('travellerTitle').focus({preventScroll:true})
  sheet.scrollTop=0
 }
 function tap(p){
  if(!tool)return false
  if(original){hint('Reviens à tes graines avant de modifier le souvenir.');return true}
  if(!p){
   if(preview){preview=null;redraw()}
   else hint(points.length?'Touche un point clair.':null)
   return true
  }
  if(!at(preview,p)){preview=p;redraw();return true}
  const remove=tool==='remove'
  if(!changeSite(c,p,remove)){
   hint('Enregistrement impossible. Ton île reste intacte.')
   return true
  }
  sound()
  preview=null
  redraw(form(p)+(remove?' · Graine retirée':p.seed==='giants'?' · Reviens au crépuscule, du printemps à l’automne.':' · Souvenir enregistré'),remove)
  return true
 }
 $('travellerClose').onclick=()=>sheet.close()
 entry.onclick=()=>c.archive?open(c.id,{memory:true}):show()
 $('travellerChoose').onclick=()=>show()
 $('travellerDone').onclick=()=>{
  const onlyMarkers=!preview&&!original
  reset()
  if(onlyMarkers){hud();markers()}
  else draw()
 }
 compare.onclick=()=>{original=!original;hint();draw()}
 $('seedCollection').onclick=()=>show(true)
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&tool&&!document.querySelector('dialog[open]'))$('travellerDone').click()
 })
 return {
  reset,hud,tap,show,
  visit(originalView){
   original=originalView
   if(original){tool='look';hint()}
  },
  get active(){return !!tool},
  get points(){return original?[]:points},
  get preview(){return preview},
  visible(){
   if(original||!c.memory)return []
   const saved=landscapes(c)
   if(!preview)return saved
   if(tool==='remove')return saved.filter(s=>!at(s,preview))
   return [...saved,{...preview,preview:true}]
  }
 }
}
