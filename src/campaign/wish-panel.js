import {gorgeCast,gorgeRewards,gorgeQuote,gorgeSteps} from './gorge-wishes.js'
import {pin,clue,plume} from './thread.js'
import {windCast,windRewards,windQuote,windSteps} from './wind-wishes.js'
import {portrait as drawPortrait} from './portraits.js'

const $=id=>document.getElementById(id)
const who={simple:'Lison',season:'Basile',story:'Alba'}
const kind={simple:'Simple',season:'Évolutif',story:'Narratif'}
const titles={simple:'La jardinière de Lison',season:'La charrette de Basile',flowers:'La fête des fleurs',lights:'La veillée des lampions'}
const party={flowers:'Fête des fleurs',lights:'Veillée des lampions'}
const introductions=[
 'J’aimerais un champ tout près de nos maisons.',
 'Une source au pied de la montagne ferait du bien à mes fleurs.',
 'Les jeunes plants ont besoin d’ombre près de nos maisons.',
 'Les iris des marais me manquent. Il leur faudrait de l’eau juste à côté.',
 'Une grève de sable au bord du marais abriterait mes petits œillets de mer.',
 'Je voudrais une prairie à la lisière des pins, à l’abri du vent.',
 'Il me faudrait de l’eau sous les pins pour faire tremper mes fleurs à encre.'
]
const pairs=['Un champ contre un hameau','De l’eau contre une montagne','Une forêt contre un hameau','Un marais contre une tuile d’eau','Du sable contre un marais','Une prairie contre une forêt','De l’eau contre une forêt']
const crops=[
 ['Un champ','Un verger contre un champ','Une prairie'],
 ['Une prairie','Un champ contre une prairie','Un verger'],
 ['Une forêt','Un verger contre une forêt','Un champ'],
 ['Du sable','Une tuile d’eau contre du sable','Un verger'],
 ['Un verger','Un champ contre un verger','Une tuile d’eau'],
 ['Une montagne','Une forêt contre une montagne','Un hameau'],
 ['Une tuile d’eau','Du sable contre l’eau','Un verger']
]
function quote(w,i){
 if(i>=12)return gorgeQuote(i+1,w)
 if(i>=7)return windQuote(i+1,w)
 if(i===6&&w.id==='season')return [
  'Pour faire du papier, il faut d’abord de l’eau claire.',
  'La saison prochaine, étalons nos feuilles sur le sable au bord de l’eau.',
  'Il nous reste à planter les pommiers. Leur bois fera de belles gravures.',
  'Ta première carte sèche déjà sur le fil !'
 ][w.progress]
 if(i===6&&w.id==='story'&&!w.done)return w.progress?
  'Des fleurs à presser ou des lampions pour imprimer toute la nuit ?':
  'Les graveurs cherchent un toit. Construisons un deuxième hameau.'
 if(i>=4&&w.id==='season')return (i===4?[
  'Du cidre dans la soupe ? Il va falloir des pommes.',
  'La saison prochaine, je sèmerai les oignons au bord du verger.',
  'Un peu d’eau claire pour rincer cette terre, et en route !',
  'Le crabe a relu la recette. Il a rayé le mot « crustacés ».'
 ]:[
  'Je cherche un promontoire pour guetter la coque entre les nuages.',
  'À la saison suivante, nous planterons des pins au pied de la montagne.',
  'Encore un hameau pour loger les gens du ciel !',
  'Chacun a un lit pour ce soir. Le capitaine a choisi le hamac.'
 ])[w.progress]
 if(i>=4&&w.id==='story'&&!w.done)return i===4?
  (w.progress?'Pour le banquet, des fleurs ou des lampions ?':'Où loger le jury du concours ? Bâtissons un deuxième hameau.') :
  (w.progress?'Comment saluer l’équipage ? Des fleurs ou des lampions ?':'Il nous faut des renforts pour tirer les cordages. Un autre hameau nous aiderait.')
 if(i===3&&w.id==='season')return [
  'Pour le retour des pêcheurs, j’aimerais installer ma charrette sur la plage.',
  'La cale est prête. À la prochaine marée, les barques pourront approcher.',
  'Il reste à cueillir des pommes pour ceux qui ont passé tout l’été en mer.',
  'Les marins ont reconnu de loin la bonne odeur de nos pommes !'
 ][w.progress]
 if(i===3&&w.id==='story'){
  if(!w.progress)return 'Il faudrait un deuxième hameau pour loger les gens de quart.'
  if(!w.done)return 'Quand le brouillard se lèvera, on les accueillera avec des fleurs ou des lampions ?'
  return w.outcome==='flowers'?'Chaque marin a son bouquet. Même le chat du bord !':
   'Les familles ont suspendu les lampions du quai jusqu’aux portes des maisons.'
 }
 if(w.id==='simple')return w.done?'J’ai mis mes plus belles fleurs dans la jardinière !':introductions[i]
 if(w.id==='season')return [
  'Aide-moi à remplir ma charrette au fil des saisons.',
  'La terre a bien pris. Continuons à cultiver ces terres.',
  'Il me manque bien peu de choses pour partir au marché !',
  'La charrette est pleine. Au marché, les amis !'
 ][w.progress]
 if(!w.progress)return 'Si d’autres familles s’installent ici, je réunirai les deux hameaux.'
 if(!w.done)return 'Tout le monde est là. On tresse des fleurs ou on allume les lampions ?'
 return w.outcome==='flowers'?'Les enfants ont tressé des guirlandes. On dansera sous les fleurs !':
  'Les anciens ont rallumé les lampions. Ce soir, je raconterai la première traversée.'
}
function steps(w,items){
 return '<ol>'+items.map((s,i)=>'<li class="'+(i<w.progress?'checked':i===w.progress?'active':'')+'"><i>'+
  (i<w.progress?'✓':i+1)+'</i>'+s+'</li>').join('')+'</ol>'
}
function instructions(w,i){
 if(w.id==='simple')return steps(w,i>=12?gorgeSteps(i+1,w.id):i>=7?windSteps(i+1,w.id):[pairs[i]])
 if(w.id==='season')return steps(w,i>=12?gorgeSteps(i+1,w.id):i>=7?windSteps(i+1,w.id):crops[i])+'<small>Une étape par saison. Les pâturages comptent comme '+(i>=12?'vallées':'prairies')+'.</small>'
 const village=i>=12?'village de corniche':i>=7?'village suspendu':'hameau'
 return steps(w,['Pose un deuxième '+village,w.done?party[w.outcome]:'Dès la 8ᵉ pose, contre un '+village])+
  (w.done?'':'<div class="choices">'+[
    ['flowers',i>=12?'Vallée, pâturage ou abricotiers → fleurs':i>=7?'Prairie, pâturage ou cerisiers → fleurs':'Prairie, pâturage ou verger → fleurs'],
    ['lights',i>=12?'Cédraie ou falaise → lampions':i>=7?'Bambouseraie ou pic de jade → lampions':'Forêt ou montagne → lampions']
   ].map(([k,s])=>w.options.includes(k)?s:'<s>'+s+'</s>').join('<br>')+'</div>')
}
export function wishPanel(c,visit,refreshThread){
 const person=id=>c.id>=13?gorgeCast[id]:c.id>=8?windCast[id]:who[id]
 const reward=id=>(c.id>=13?gorgeRewards[id]:c.id>=8&&windRewards[id])||titles[id]
 const portrait=id=>drawPortrait(id,c.id)
 function progress(w){
  return person(w.id)+' · '+(w.outcome?party[w.outcome]:w.done?'Vœu exaucé':w.progress+'/'+w.total)
 }
 const dialog=$('residents'),news=$('wishNews'),button=$('wishes')
 let restore,timer
 function clearNews(){clearTimeout(timer);news.hidden=true}
 function leave(){
  restore?.()
  restore=null
  dialog.classList.remove('visiting')
  $('wishesList').hidden=false
  $('wishVisit').hidden=true
 }
 function close(){leave();dialog.close()}
 function inspect(w){
  $('wishesList').hidden=true
  $('wishVisit').hidden=false
  $('wishPlace').textContent=reward(w.outcome||w.id)
  dialog.classList.add('visiting')
  restore=visit(w)
  $('backWishes').focus()
 }
 function list(){
  clearNews()
  leave()
  const i=c.id-1
  $('wishIsland').textContent=c.story.name
  $('wishCards').replaceChildren()
  const wishes=c.wishes,completed=wishes.filter(w=>w.done)
  const fold=document.createElement('details')
  if(completed.length&&completed.length<wishes.length){
   fold.innerHTML='<summary>Vœux exaucés · '+completed.length+'  ›</summary>'
  }
  for(const w of wishes){
   const el=document.createElement('article')
   el.className='wish'+(w.done?' fulfilled':'')
   const note=!w.possible?(c.game.ended?'Vœu inachevé':'Impossible avec les tuiles et les cases restantes.'):
    w.waiting?'Suite à la prochaine saison':''
   el.innerHTML='<div class="row">'+portrait(w.id)+'<div><strong>'+person(w.id)+'</strong><small>'+kind[w.id]+'</small></div>'+
    '<b>'+(w.done?'✓ Exaucé':w.progress+' / '+w.total)+'</b></div><p>« '+quote(w,i)+' »</p>'+
    instructions(w,i)+(note?'<div class="wishNote">'+note+'</div>':'')
   if(w.done){
    const show=document.createElement('button')
    show.dataset.reward=w.id
    show.textContent='Voir '+reward(w.outcome||w.id).replace(/^La /,'la ')+' ›'
    show.onclick=()=>inspect(w)
    el.append(show)
   }
   if(!w.done&&(w.possible||c.book.thread===w.id))pin(c,el,w.id,refreshThread)
   const parent=w.done&&fold.firstChild?fold:$('wishCards')
   parent.append(el)
  }
  if(fold.firstChild)$('wishCards').append(fold)
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  $('leaveWishes').focus({preventScroll:true})
 }
 button.onclick=list
 $('closeWishes').onclick=$('leaveWishes').onclick=$('leaveVisit').onclick=close
 $('backWishes').onclick=list
 dialog.oncancel=e=>{e.preventDefault();if(restore)list();else close()}
 function hud(ghost){
  button.hidden=!c.knows('wishes')
  const tracked=c.game.ended?null:clue(c)
  $('storyButton').classList.toggle('threaded',!!tracked)
  $('storyButton').classList.toggle('stirred',!!tracked?.ready)
  button.classList.remove('threaded')
  if(button.hidden){
   clearNews()
   if(!tracked||c.target||ghost)return false
   $('tip').innerHTML=plume(tracked.text,tracked.ready)
   return true
  }
  const wishes=c.wishes,done=wishes.filter(w=>w.done).length
  button.querySelector('b').textContent=done+'/3'
  const advances=ghost?c.previewResidents(ghost.q,ghost.r):[]
  button.classList.toggle('promising',!!advances.length)
  if(ghost)clearNews()
  const {offer,options}=wishes.find(w=>w.id==='story')
  const village=c.id>=13?'village de corniche':c.id>=8?'village suspendu':'hameau'
  if(!ghost&&offer)$('tip').textContent=options.length===1?
   person('story')+' · '+party[offer]+' si tu poses cette tuile contre un '+village+'.':offer==='flowers'?
   person('story')+' · Pose contre un '+village+' pour la fête des fleurs, ou ailleurs pour attendre les lampions.':
   person('story')+' · Pose contre un '+village+' pour la veillée des lampions, ou ailleurs pour attendre les fleurs.'
  const w=wishes.find(v=>v.id===c.book.thread&&!v.done)
  button.classList.toggle('threaded',!!w&&!c.game.ended)
  if(ghost){
   if(!advances.length||tracked?.ready)return false
   const first=advances.find(a=>a.id===w?.id)
   const visible=first?[first]:advances
   $('tip').innerHTML=portrait(visible[0].id)+visible.map(progress).join('  ·  ')
   return true
  }
  if(c.target||c.game.ended)return !!offer
  if(tracked){
   $('tip').innerHTML=plume(tracked.text,tracked.ready)
   return true
  }
  if(!w)return !!offer
  const i=c.id-1
  const target=w.id==='story'?(!w.progress?'Un deuxième '+village:offer?party[offer]+' près du '+village:'Fleurs ou lampions près du '+village+' dès la 8ᵉ pose'):
   i>=12?gorgeSteps(c.id,w.id)[w.progress]:i>=7?windSteps(c.id,w.id)[w.progress]:w.id==='simple'?pairs[i]:crops[i][w.progress]
  const line=!w.possible?'Plus de combinaison possible':w.waiting?'Prochaine saison · '+target:target
  $('tip').innerHTML=plume(person(w.id)+' · '+line,!!offer&&w.id==='story')
  return true
 }
 function announce(){
  clearNews()
  if(button.hidden||$('advice').classList.contains('teaching'))return
  const advanced=c.wishes.filter(w=>w.turns.at(-1)===c.game.placements)
  if(!advanced.length)return
  news.innerHTML=advanced.map(w=>'<div>'+portrait(w.id)+progress(w)+'</div>').join('')
  news.hidden=false
  timer=setTimeout(clearNews,4000)
 }
 function summary(show){
  const done=c.wishes.filter(w=>w.done),box=$('wishSummary')
  box.innerHTML='<span>Vœux exaucés · '+done.length+' / 3</span>'
  for(const w of done){
   const b=document.createElement('button'),title=reward(w.outcome||w.id)
   b.innerHTML=portrait(w.id)
   b.title=person(w.id)+' · '+title
   b.setAttribute('aria-label',b.title)
   b.onclick=()=>show(b,w,person(w.id),title)
   box.append(b)
  }
  if(!done.length)box.append('Une autre fois')
 }
 return {hud,announce,clearNews,summary}
}
