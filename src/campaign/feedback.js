// Le brouillon ne quitte pas cet écran. Seul le joueur peut copier son avis.
const $=id=>document.getElementById(id)
export function commentCard(c,chapter){
 const form=$('impressions'),open=$('giveFeedback'),place=$('feedbackIsland')
 const answer=$('letterText'),status=$('letterState')
 for(const entry of chapter)place.add(new Option(entry.name,entry.def.id))
 let initialized=false
 open.onclick=()=>{
  const limit=c.limit
  for(const opt of place.options)opt.hidden=opt.disabled=Number(opt.value)>limit
  if(!initialized||Number(place.value)>limit)place.value=String(Math.min(limit,c.id||c.data.port||1))
  initialized=true
  status.textContent=''
  form.showModal()
  form.scrollTop=0
 }
 const revise=()=>{answer.hidden=true;$('copyLetter').hidden=true;status.textContent=''}
 form.addEventListener('input',revise)
 $('prepareLetter').onclick=()=>{
  const lines=Array.from(form.querySelectorAll('textarea'),el=>[el.labels[0].textContent,el.value.trim()])
  if(!lines.some(([,v])=>v)){
   status.textContent='Quelques mots suffisent pour préparer ton avis.'
   form.querySelector('textarea').focus()
   return
  }
  answer.textContent=['Cent Saisons · '+document.querySelector('.release small').textContent,
   place.selectedOptions[0].textContent,...lines.filter(([,v])=>v).map(([q,v])=>q+'\n'+v)].join('\n\n')
  answer.hidden=$('copyLetter').hidden=false
  status.textContent='Rien n’a été envoyé. Tu peux copier ce texte et le transmettre à la personne qui t’a invité.'
  answer.scrollIntoView({block:'nearest'})
  $('copyLetter').focus()
 }
 $('copyLetter').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(answer.textContent)
   status.textContent='Texte copié. Colle-le dans le message de ton choix.'
  }catch{
   const range=document.createRange(),selection=window.getSelection()
   range.selectNodeContents(answer)
   selection.removeAllRanges()
   selection.addRange(range)
   status.textContent='Maintiens le texte sélectionné pour le copier.'
  }
 }
 $('clearLetter').onclick=()=>{
  form.querySelectorAll('textarea').forEach(el=>el.value='')
  answer.textContent=''
  revise()
  status.textContent='Brouillon effacé.'
 }
 return open.onclick
}
