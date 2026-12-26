import {neighbors,key,parse} from '../game/hex.js'
import {changes,destination,evolution,movable,promiseAt,ripening,tideBridge} from './cycle.js'
import {harmony} from './harmony.js'
import {isWind} from './regions.js'

const $=id=>document.getElementById(id)
const seasons={spring:'Printemps',summer:'Été',autumn:'Automne',winter:'Hiver'}
const power={spring:'Éclosion',summer:'Marée basse',autumn:'Abondance',winter:'Grand gel'}
const gifts={nature:'Bois sauvage',village:'Maison commune',source:'Source vive'}
const description={
 spring:'Fais pousser une terre supplémentaire sur une rive.',
 summer:'Pose plus loin en mer. Un banc de sable reliera ta tuile à la côte.',
 autumn:'Fais passer une des deux prochaines tuiles en tête.',
 winter:'Déplace une terre sans couper l’île ni perdre de découverte.'
}
const names={meadow:'Prairie',forest:'Forêt',field:'Champ',hamlet:'Hameau',rock:'Montagne',water:'Eau',sand:'Plage',orchard:'Verger',marsh:'Marais',hill:'Colline',heath:'Lande'}
const wind={...names,rock:'Pic de jade',forest:'Bambous',hamlet:'Village',meadow:'Herbes',water:'Bassin',field:'Rizière',orchard:'Cerisiers',marsh:'Lotus',sand:'Galets'}
const extra={nature:'forest',source:'water',village:'hamlet'}
const tileName=(f,n)=>f.family==='meadow'&&f.variant===3?'Pâturage':n[f.family]
const btn=(action,title,disabled=false)=>'<button data-do="'+action+'"'+(disabled?' disabled':'')+'>'+title+'</button>'
const panel=$('cyclePanel'),line=$('seasonTitle')?.parentElement
function open(c,choose){
 const g=c.game,s=g.season,Q=g.queue,z=g.cycle,n=isWind(c.id)?wind:names
 const h=harmony(g),held=Q.held,[family,type]=ripening[s],locked=!!c.target
 const source={nature:'Ajoute une forêt au bord d’une prairie.',source:'Prolonge un cours d’eau.',village:'Ajoute un hameau avec sa maison commune près d’un autre hameau.'}
 if(isWind(c.id))Object.assign(source,{nature:'Plante des bambous près des herbes.',source:'Prolonge un bassin.',village:'Ajoute un village avec sa maison commune près d’un autre village.'})
 let html='<div class="kicker">'+power[s]+' · '+(z.used?'utilisé':'1 par saison')+'</div><h2 id="cycleTitle">'+seasons[s]+'</h2>'
 if(locked)html+='<p>Termine ou passe le guide pour agir sur les saisons.</p>'
 if(!z.used){
  html+='<p>'+description[s]+'</p><div class="choices">'
  if(s==='spring')html+=btn('meadow',n.meadow,locked)+btn('forest',n.forest,locked)
  if(s==='summer')html+=btn('tide','Explorer les hauts-fonds',locked)
  if(s==='autumn')html+=Q.list.slice(1,3).map((t,i)=>btn('pick'+(i+1),(i+2)+'ᵉ · '+tileName(t,n),locked)).join('')||'Dernière tuile'
  if(s==='winter'){
   const available=targetsFor(c,'move').spots.length>0
   html+=btn('move',available?'Choisir une terre':'Aucune terre déplaçable',locked||!available)
  }
  html+='</div>'
 }
 if(z.gift){
  const legal=g.board.legalCells().some(t=>destination(g,z.gift,t.q,t.r))
  html+='<h3>Don de l’arbre · '+gifts[z.gift]+'</h3><p>'+source[z.gift]+'</p>'+btn(z.gift,legal?'Recevoir le don':'Aucune rive voisine',locked||!legal)
 }
 html+='<h3>Réserve · '+(held?tileName(held,n):'une place')+'</h3>'
 const ready=held?.memoryBloom
 html+='<p>'+(ready?changes[ready]+' · +4 à la pose':n[family]+' en réserve à la fin de la saison → '+changes[type].toLowerCase()+' (+4).')+'</p>'
 const wait=z.stashAt===g.placements
 html+=btn(held?'release':'keep',wait?'Disponible après la pose':held?'Reprendre · '+tileName(held,n):'Garder · '+tileName(g.current,n),locked||wait||Q.remaining<2)
 if(Q.remaining>g.seasonLength-g.inSeason){
  html+='<h3>Promesse du Souvenir</h3>'
  if(z.next)html+='<p>✦ '+gifts[z.next]+' · '+seasons[g.saisonSuivante()]+'<br>'+source[z.next]+'</p>'
  else if(z.recipes.length){
   html+='<p>Relie ces terres pendant la saison. Le premier groupe formé donne un pouvoir à la saison suivante.</p>'
   for(const {gift,recipe} of z.recipes)html+='<p class="recipe">'+recipe.map(f=>n[f]).join(' + ')+'<br><b>'+gifts[gift]+'</b> · '+source[gift]+'</p>'
  }else html+='<p>La file ne propose aucun groupe cette saison.</p>'
 }
 html+='<h3>'+(h.done?'✿ ':'')+'Harmonie parfaite · '+h.progress+'/'+h.target+'</h3><p><b>'+h.title+'</b><br>'+h.hint+' Garde cet équilibre jusqu’à la fin pour célébrer l’île.</p>'
 html+='<details><summary>Évolutions · '+z.events.length+'</summary><p>Jusqu’à deux évolutions à +3 par changement de saison.</p>'
 for(const [when,rows] of [
  ['Été',[['flowers','meadow','water','forest'],['wildlife','meadow','forest','forest'],['irrigation','field','water']]],
  ['Automne',[['hives','flowers','hamlet'],['market','hamlet','field','field','orchard']]],
  ['Hiver',[['snow','rock']]],['Printemps',[['torrent','snow','water']]]
 ])html+='<p><b>'+when+'</b><br>'+rows.map(([k,...fs])=>fs.map(f=>n[f]||changes[f]).join(' + ')+' → '+changes[k]).join('<br>')+'</p>'
 if(z.events.length){
  const found=[...new Set(z.events.map(e=>e.type))]
  html+='<p><b>Sur cette île</b><br>'+found.map(type=>changes[type]+' × '+z.events.filter(e=>e.type===type).length).join(' · ')+'</p>'
 }
 html+='</details>'
 $('cycleContent').innerHTML=html
 panel.onclick=e=>{
  const action=e.target.dataset.do
  const box=panel.getBoundingClientRect()
  if(action||e.target===$('cycleClose')||e.target===panel&&
    (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))panel.close()
  if(action)choose(action)
 }
 panel.showModal()
 panel.scrollTop=0
}

export function previewLine(c,t){
 const g=c.game,u={...t,family:g.current.family,tile:g.current}
 const next=g.saisonSuivante()
 const hint=promiseAt(g.cycle,u)
 const nearby=[u,...neighbors(u.q,u.r).map(p=>g.board.get(...p)).filter(Boolean)]
 const future=g.queue.remaining>=g.seasonLength-g.inSeason?
  nearby.map(a=>evolution(g,a,next,u)).find((k,i)=>k&&(!i||!evolution(g,nearby[i],next))):null
 u.evolved=g.inSeason+1===g.seasonLength&&!!future&&future!=='snow'
 if(g.inSeason+1===g.seasonLength&&next!=='winter'&&!u.evolved)
  u.evolved=[...g.board.tiles.values()].some(t=>evolution(g,t,next,u))
 const h=harmony(g,u),current=harmony(g)
 if(current.done&&!h.done)return 'Harmonie en danger'
 if(h.done&&!current.done)return '✿ Harmonie parfaite'
 if(g.current.memoryBloom)return changes[g.current.memoryBloom]+' +4'
 if(!g.placements&&c.id===1&&u.family==='meadow'&&nearby.some(t=>t.start))return 'Premières racines +2'
 if(hint&&g.queue.remaining>g.seasonLength-g.inSeason)return '✦ '+gifts[hint]+' · '+seasons[next]
 const w=c.previewResidents(u.q,u.r)[0]
 if(w)return w.done?'♡ Vœu exaucé':'♡ Vœu · '+w.progress+'/'+w.total
 if(future)return changes[future]+' · '+seasons[next]
 if(h.progress>current.progress)return '✿ Harmonie · '+h.progress+'/'+h.target
 return ''
}

export function seasonHUD(c,ghost,mode,choose,disabled){
 const g=c.game,z=g.cycle,el=$('cycleHint')
 el.hidden=true
 const active=!!z&&!g.ended&&!disabled&&!mode
 line.classList.toggle('hasCycle',active)
 line.onclick=active?()=>open(c,choose):null
 line.tabIndex=active?0:-1
 line.onkeydown=active?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();line.click()}}:null
 line.setAttribute('role',active?'button':'group')
 line.setAttribute('aria-label',seasons[g.season]+(active?' · Pouvoir, réserve et harmonie':''))
 $('cycleCancel').hidden=!mode
 if(!active&&!mode)return
 const n=isWind(c.id)?wind:names,Q=g.queue
 line.classList.toggle('budding',!!(z.next||z.gift))
 if(Q.held)$('reserve').textContent+=' · '+tileName(Q.held,n)+(Q.held.memoryBloom?' ✦':' en réserve')
 if(mode){
  $('playHouse').hidden=$('advice').hidden=$('info').hidden=true
  $('tray').textContent=mode.source?'Choisis une terre dorée':(ghost?'Retouche pour ':'Touche un point pour ')+(mode.kind==='move'?'déplacer':mode.kind==='tide'?'accoster':'faire pousser')
  $('reserve').textContent=(gifts[mode.kind]||power[g.season])+(mode.tile?' · '+tileName(mode.tile,n):'')
  $('grid').hidden=$('again').hidden=true
 }else if(ghost){
  el.textContent=previewLine(c,ghost)
  el.hidden=!el.textContent
 }else if(!c.target&&$('advice').hidden&&$('playHouse').hidden&&
   (z.bud===g.placements||z.gift&&!g.inSeason||!c.run.cycle.length&&c.id===1&&g.placements===7)){
  $('tip').textContent=z.next?'✦ '+gifts[z.next]+' à la saison suivante':z.gift?'✦ '+gifts[z.gift]+' · Touche la saison':'Touche « '+seasons[g.season]+' » pour découvrir les pouvoirs et la réserve.'
  $('advice').hidden=false
 }
}

export function targetsFor(c,kind,from){
 const g=c.game,b=g.board,source=kind==='move'&&!from
 if(source)return {kind,source,spots:[...b.tiles.values()].filter(t=>movable(g,t,c.run.house))}
 const tile=from||(kind==='tide'?g.current:{family:extra[kind]||kind})
 let spots=b.legalCells()
 if(kind==='tide'){
  const outer=new Set()
  for(const t of spots)for(const p of neighbors(t.q,t.r))if(!b.has(...p))outer.add(key(...p))
  spots=Array.from(outer,k=>{const [q,r]=parse(k);return {q,r,bridge:tideBridge(b,q,r)}})
 }else spots=spots.filter(t=>destination(g,kind,t.q,t.r,from))
 return {kind,from,spots,tile}
}
