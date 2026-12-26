// Les illustrations sont indépendantes de WebGL. Le bouton « Voir » utilise
// le vrai paysage pour que le joueur choisisse entre plusieurs hameaux.
import {guidePanel} from './tutorial.js'
const art={
 cider:'<path fill="#f3cf92" d="M7 25 22 10 39 25V41H7Z"/><path fill="#ad4831" d="M2 26 22 6 43 26H36L22 13 9 26Z"/><path fill="#774535" d="M16 41V29Q22 23 28 29V41"/><path fill="#42834e" d="M39 29Q30 28 31 21Q39 21 39 29"/><path fill="#cd4b32" d="M39 30C27 24 30 47 39 43C48 47 51 24 39 30"/>',
 observatory:'<path fill="#e1af65" d="M9 25H39V42H9Z"/><path fill="#28736e" d="M6 26A18 18 0 0 1 42 26Z"/><path fill="#174d50" d="M6 25H42V29H6ZM20 42V35Q24 31 28 35V42"/><path stroke="#b97632" stroke-width="6" d="M23 20 41 6"/><path stroke="#3b4959" stroke-width="4" d="M37 3 45 12"/><path fill="#fdc34e" d="M9 2 11 8 17 10 11 12 9 18 7 12 1 10 7 8Z"/>',
 castle:'<path fill="#e6b974" d="M5 20H43V42H5Z"/><path fill="#bc784b" d="M16 42V21H32V42Z"/><path fill="#f6d69d" d="M16 13H32V27H16Z"/><path fill="#405575" d="M1 22 10 7 19 22M29 22 38 7 47 22M13 14 24 0 35 14"/><path fill="#473f46" d="M19 42V34Q24 28 29 34V42M9 26H12V31H9ZM36 26H39V31H36ZM23 17H25V22H23Z"/>'
}
const $=id=>document.getElementById(id)
const ready=site=>!site.missing.length
export function notebook(c,{focus,build,settle,coffers}){
 const book=$('notebook'),badge=$('discover').querySelector('b')
 let restore
 function leaveSite(){
  restore?.()
  restore=null
  $('bookSite').hidden=true
  $('bookList').hidden=false
  book.classList.remove('visiting')
 }
 function close(){leaveSite();book.close()}
 function inspect(recipe,sites,i=0){
  const site=sites[i],built=!!recipe.built,canBuild=!built&&ready(site)
  $('bookList').hidden=true
  $('bookSite').hidden=false
  book.classList.add('visiting')
  $('siteTitle').textContent=recipe.name+(sites.length>1?' · '+(i+1)+' / '+sites.length:'')
  $('siteInfo').textContent=built?'Sur cette île · +'+recipe.bonus+' pts':
   canBuild?'Cette place sera transformée définitivement.':'Il manque '+site.missing.join(' et ')+'.'
  $('prevSite').hidden=$('nextSite').hidden=sites.length<2
  $('prevSite').onclick=()=>inspect(recipe,sites,(i+sites.length-1)%sites.length)
  $('nextSite').onclick=()=>inspect(recipe,sites,(i+1)%sites.length)
  const button=$('confirmSite')
  button.textContent=canBuild?'Fusionner · +'+recipe.bonus+' pts':'Retour à l’île'
  button.onclick=()=>{
   if(!canBuild){close();return}
   if(c.fuse(recipe.id,site.q,site.r)){
    build()
    inspect(c.discoveries.find(r=>r.id===recipe.id),[site])
   }
  }
  restore?.(false)
  restore=focus(site,built)
  book.scrollTop=0
  $('backBook').focus({preventScroll:true})
 }
 function list(){
  leaveSite()
  const building=c.knows('build')
  $('bookTitle').textContent=building?'Carnet des découvertes':'Dernière graine'
  $('collection').textContent=building?'Collection · '+c.data.discovered.length+' / 3':c.story.name
  const recipes=c.discoveries
  const pendingText=recipes.some(r=>r.sites.some(ready))
   ?'Dernière pose ! Tu peux encore fusionner. Terminer l’île ferme les choix restants.'
   :'Tes choix sont enregistrés. Termine l’île pour découvrir ton bilan.'
  $('bookIntro').textContent=!building?'Ton île est prête. Tu peux encore chercher les objets du Livre et poser '+c.volume.short+' avant le survol.':c.pending?pendingText:
   c.memory?'Souvenir de ton île. Tu peux revoir tes bâtiments.':
   'Réunis deux voisins autour d’un hameau. Choisis un seul bâtiment par place, une fois par île. Les voisins restent en place.'
  $('recipes').replaceChildren()
  for(const recipe of recipes){
   const {id,built,bonus,name,needs,sites}=recipe
   const candidates=sites.filter(ready)
   const available=!built&&candidates.length>0&&!c.memory
   const row=document.createElement('div')
   row.className='recipe'+(available?' ready':'')
   const status=built?'Sur cette île':c.memory?'Absent de cette île':available?'Disponible':
    !sites.length?'Il faut un hameau libre':'Il manque '+sites[0].missing.join(' et ')
   row.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+art[id]+'</svg><div><strong>'+name+'</strong> <b>+'+bonus+' pts</b><div>'+needs.join(' + ')+'</div><span>'+status+'</span></div>'
   if(c.data.discovered.includes(id))row.querySelector('strong').insertAdjacentHTML('beforeend',' <i aria-label="Déjà découvert" title="Déjà découvert">✓</i>')
   if(built||!c.memory&&sites.length){
    const button=document.createElement('button')
    button.textContent=available?'Choisir':'Voir'
    button.setAttribute('aria-label',button.textContent+' · '+name)
    button.dataset.recipe=id
    button.onclick=()=>inspect(recipe,built?[built]:available?candidates:sites)
    row.append(button)
   }
   $('recipes').append(row)
  }
  const showChests=!!c.book.lock?.pieces
  let button=$('bookCoffers')
  if(!button){
   button=document.createElement('button')
   button.id='bookCoffers'
   button.onclick=()=>{close();coffers()}
   $('bookHouse').before(button)
  }
  button.hidden=!showChests
  if(showChests)button.textContent='Coffres et fragments · '+c.book.items.length+' / 3 coffres'
  $('bookHouse').textContent='✦ '+(c.puzzleReady?'Ouvrir le mécanisme':c.volume.action)+' avant de terminer'
  $('bookHouse').hidden=!(c.pending&&(c.canBuildHouse||c.puzzleReady))
  $('settle').hidden=!c.pending
  if(!book.open)book.showModal()
  else $('closeBook').focus({preventScroll:true})
  book.scrollTop=0
  guidePanel(c,book)
 }
 $('discover').onclick=list
 $('closeBook').onclick=close
 $('backBook').onclick=list
 book.oncancel=e=>{e.preventDefault();if(restore)list();else close()}
 $('bookHouse').onclick=()=>{close();$('playHouse').click()}
 $('settle').onclick=()=>{if(c.finish()){close();settle()}}
 function refresh(){
  $('discover').hidden=!c.knows('build')
  const n=c.memory?0:c.discoveries.filter(r=>!r.built&&r.sites.some(ready)).length
  badge.hidden=!n
  badge.textContent=n
  $('discover').setAttribute('aria-label',n?'Carnet · '+n+' choix disponibles':'Carnet des découvertes')
 }
 return {list,refresh}
}
