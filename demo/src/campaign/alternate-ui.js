import {seasons51} from './alternate.js'
import {volumes} from './volumes.js'
const $=id=>document.getElementById(id)
const titles={
 Falaise:'Sous les falaises',Cédraie:'À l’ombre des cèdres',Village:'Le feu des corniches',
 Vallée:'La route fleurie',Torrent:'Au fil des rapides',Safran:'Les terrasses mauves',
 Source:'Les sources enfouies',Grève:'L’empreinte des vagues',Abricotiers:'Le temps des abricots',
 Eau:'L’appel des sources',Forêt:'Le murmure des bois',Hameau:'Les lumières du village',
 Montagne:'Le silence des hauteurs',Prairie:'Le vent dans les herbes',Marais:'Le miroir des roseaux',
 Verger:'Le parfum des fruits',Plage:'La grève sans fin',Cerisiers:'La pluie de pétales',
 Bambou:'Le chant des tiges',Maisons:'Les lanternes du soir',Pic:'La cime des nuages',
 Lotus:'Le réveil des lotus',Riz:'Les marches de l’eau'
}
export function branchLabel(id,branch){
 return volumes[id].endings.find(e=>e.family===branch.family)?.label||'Libre'
}
function button(parent,label,choose){
 const b=document.createElement('button')
 b.type='button'
 b.textContent=label
 b.onclick=choose
 parent.append(b)
 return b
}

export function alternateUI(c,id,sail){
 const modal=$('opening'),begin=$('begin')
 let panel=$('paths51')
 if(!panel){
  panel=document.createElement('div')
  panel.id='paths51'
  modal.querySelector('.actions').before(panel)
 }
 panel.replaceChildren()
 modal.scrollTop=0
 const ordinary=begin.onclick
 begin.textContent='Lever l’ancre';begin.disabled=false
 panel.hidden=!c.data.memories[id]||!!c.data.runs[id]
 if(panel.hidden)return
 function depart(options){
  modal.close()
  sail(id,options)
 }
 function reset(){
  panel.replaceChildren()
  begin.textContent='Lever l’ancre';begin.disabled=false
  begin.onclick=ordinary
  button(panel,'Les chemins du souvenir  ›',choose).className='pathLink'
  const previous=c.data.alternates?.[id]?.branch
  if(previous)button(panel,'Revoir ma variante · '+branchLabel(id,previous),()=>depart({alternate:true}))
 }
 function choose(){
  $('departureInfo').open=false
  const ends=volumes[id].endings,known=c.bookFor(id).ends
  panel.innerHTML='<h3>Les chemins du souvenir</h3><p>Et si tu avais semé autrement ? Ton île et tes records resteront intacts. Le Livre gardera tes découvertes.</p><div class="from51"></div><div class="pick51"></div><p class="note51" role="status">L’Arbre retrouve les saisons…</p>'
  const from=panel.querySelector('.from51'),pick=panel.querySelector('.pick51'),note=panel.querySelector('.note51')
   button(panel,'Revenir à la partie classique',reset)
  begin.disabled=true
  begin.textContent='Explorer'
  // La reconstruction est différée au premier dépliage des chemins.
  requestAnimationFrame(()=>setTimeout(()=>{
   if(!from.isConnected||!modal.open)return
   const rows=c.branches(id)
   function season(row){
    const select=(family,b)=>{
     for(const el of pick.children)el.setAttribute('aria-pressed',el===b)
     const end=ends.find(e=>e.family===family)
     const fresh=row.families.some(f=>!known.includes(ends.find(e=>e.family===f).id))
     note.textContent=row.seeds+' graines · '+(end?end.hint:
      !fresh&&known.length<3?'Reviens plus tôt pour explorer d’autres pistes.':'Laisse les graines te surprendre.')
     begin.onclick=()=>depart({branch:{season:row.season,family}})
    }
    for(const el of from.children)el.setAttribute('aria-pressed',el===from.children[row.season])
    pick.replaceChildren()
    const free=button(pick,'Au gré des graines',()=>select(null,free))
    for(const e of ends){
     const b=button(pick,titles[e.label]||e.label,()=>select(e.family,b))
     b.disabled=!row.families.includes(e.family)
     const sub=document.createElement('small')
     sub.textContent=b.disabled?'Plus tôt':known.includes(e.id)?'Fin trouvée':'À découvrir'
     b.append(sub)
    }
    select(null,free)
   }
   for(const row of rows)button(from,seasons51[row.season],()=>season(row))
   if(rows.length===1)from.children[0].textContent='Nouvelle côte · Printemps'
   begin.disabled=false
   season(rows[0])
   modal.scrollTop=modal.scrollHeight
  },0))
 }
 reset()
}
