import {forecast,clue,plume,animalIcon} from './thread.js'
import {terrain} from './lessons.js'
import {neighbors,key,parse} from '../game/hex.js'
import {changes,destination,evolution,movable,promiseAt,ripening,tideBridge} from './cycle.js'
import {harmony} from './harmony.js'
import {guidePanel} from './tutorial.js'
import {isWind} from './regions.js'

const $=id=>document.getElementById(id)
const seasons={spring:'Printemps',summer:'Été',autumn:'Automne',winter:'Hiver'}
const power={spring:'Éclosion',summer:'Marée basse',autumn:'Abondance',winter:'Grand gel'}
const gifts={nature:'Bois sauvage',village:'Maison commune',source:'Source vive'}
const description={
 spring:'Fais pousser une terre supplémentaire sur une rive. Tu gardes ta graine et ton tour.',
 summer:'Pose plus loin en mer. Un banc de sable reliera ta tuile à la côte.',
 autumn:'Échange ta graine avec la deuxième ou la troisième. Le choix est immédiat.',
 winter:'Touche une terre dorée puis choisis son nouvel emplacement. Les liens indispensables à l’île et aux découvertes sont protégés.'
}
const names=terrain(1),wind=terrain(8)
const extra={nature:'forest',source:'water',village:'hamlet'}
const tileName=(f,n)=>f.family==='meadow'&&f.variant===3?'Pâturage':n[f.family]
const btn=(action,title,disabled=false)=>'<button data-do="'+action+'"'+(disabled?' disabled':'')+'>'+title+'</button>'
const panel=$('cyclePanel'),line=$('seasonTitle')?.parentElement
// Même liste d’actions dans le guide des saisons et sur le plateau.
function powers(c,n){
 const g=c.game
 switch(g.season){
  case 'spring':return [['meadow',n.meadow],['forest',n.forest]]
  case 'summer':return [['tide','Explorer les hauts-fonds']]
  case 'autumn':return g.queue.list.slice(1,3).map((t,i)=>['pick'+(i+1),(i+2)+'ᵉ · '+tileName(t,n)])
  case 'winter':{
   const legal=[...g.board.tiles.values()].some(t=>movable(g,t,c.run.house))
   return [['move',legal?'Choisir une terre':'Aucune terre déplaçable',!legal]]
  }
 }
}
const canGive=g=>g.board.legalCells().some(t=>destination(g,g.cycle.gift,t.q,t.r))
function shortcuts(c,show,choose){
 const bar=$('giftsBar'),powerKey=$('quickPower'),giftKey=$('quickGift'),options=$('powerOptions')
 const g=c.game,z=g.cycle,s=g.season
 options.hidden=powerKey.hidden=giftKey.hidden=bar.hidden=true
 options.replaceChildren()
 powerKey.onclick=giftKey.onclick=options.onclick=$('powerShade').onclick=null
 if(!show||c.target||c.memory||c.pending||c.blocked||c.failed)return
 const ready=line.classList.contains('powerReady')
 if(!ready&&!z.gift)return
 bar.hidden=false
 const normal=()=>{
  powerKey.hidden=!ready
  giftKey.hidden=!z.gift
  options.hidden=true
  powerKey.setAttribute('aria-expanded','false')
 }
 normal()
 if(ready){
  powerKey.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+emblems[s]+'"/></svg>'+power[s]
  powerKey.setAttribute('aria-label',power[s]+' · '+description[s])
  powerKey.onclick=()=>{
   const actions=powers(c,isWind(c.id)?wind:names)
   if(s==='summer'||s==='winter'){
    if(actions[0][2])open(c,choose)
    else choose(actions[0][0])
    return
   }
   // Abondance consomme le pouvoir dès le choix, même avec une seule alternative.
   options.innerHTML=actions.map(([id,text])=>btn(id,text)).join('')+'<button aria-label="Annuler le choix">×</button>'
   const cancel=()=>{normal();powerKey.focus({preventScroll:true})}
   $('powerShade').onclick=cancel
   options.onclick=e=>{
    const action=e.target.closest('button')
    if(!action)return
    if(action.dataset.do)choose(action.dataset.do)
    else cancel()
   }
   powerKey.hidden=giftKey.hidden=true
   powerKey.setAttribute('aria-expanded','true')
   options.hidden=false
   $('branchTip').hidden=true
   options.firstChild.focus({preventScroll:true})
  }
 }
 if(z.gift){
  giftKey.innerHTML='<span aria-hidden="true">✦</span>'+gifts[z.gift]
  giftKey.setAttribute('aria-label','Don de l’arbre · '+gifts[z.gift])
  giftKey.onclick=()=>canGive(g)?choose(z.gift):open(c,choose)
 }
}
function open(c,choose){
 if(c.knows('power')&&!c.target&&!c.data.sawSeason){
  c.data.sawSeason=true;c.save()
  $('branchTip').hidden=true
 }
 const g=c.game,s=g.season,Q=g.queue,z=g.cycle,n=isWind(c.id)?wind:names
 const held=Q.held,[family,type]=ripening[s],locked=!!c.target
 const source={nature:'Ajoute une forêt près d’une prairie ou d’une forêt.',source:'Prolonge un cours d’eau.',village:'Ajoute un hameau avec sa maison commune près d’un autre hameau.'}
 if(isWind(c.id))Object.assign(source,{nature:'Plante des bambous près des herbes ou des bambous.',source:'Prolonge un bassin.',village:'Ajoute un village avec sa maison commune près d’un autre village.'})
 const powerOpen=c.knows('power')&&!locked
 const left=g.seasonLength-g.inSeason
 const line=left>=Q.remaining?'Dernière saison de l’île':left+' pose'+(left>1?'s':'')+' avant la saison suivante'
 let html='<div class="kicker">'+(powerOpen?power[s]+' · '+(z.used?'utilisé':'1 fois par saison'):line)+'</div><h2 id="cycleTitle">'+seasons[s]+'</h2>'
 if(!powerOpen){
  const tip={spring:'Près d’une forêt, de l’eau ou d’un marais, les prairies résisteront à l’été.',summer:'En automne, chaque verger gagnera 2 points par hameau voisin.',autumn:'Quand l’eau gèle, les hameaux de la même rive partagent une veillée.',winter:'En hiver, le lien entre un champ et un hameau ne rapporte pas de point.'}
  html+='<p>Chaque graine plantée fait pousser une feuille sur la branche.</p><p>'+tip[s]+'</p>'
 }
 if(powerOpen&&!z.used){
  html+='<p>'+description[s]+'</p><div class="choices">'
  html+=powers(c,n).map(([id,title,disabled])=>btn(id,title,locked||disabled)).join('')||'Dernière tuile'
  html+='</div>'
 }
 if(z.gift){
  const legal=canGive(g)
  html+='<h3>Don de l’arbre · '+gifts[z.gift]+'</h3><p>'+source[z.gift]+'</p>'+btn(z.gift,legal?'Recevoir le don':'Aucune rive voisine',locked||!legal)
 }
 if(c.knows('pocket')&&!locked){
  html+='<h3>Réserve · '+(held?tileName(held,n):'une place')+'</h3>'
  const ready=held?.memoryBloom
  if(c.knows('ripe'))html+='<p data-guide="ripe">'+(ready?changes[ready]+' · +4 à la pose':n[family]+' en réserve à la fin de la saison → '+changes[type].toLowerCase()+' (+4).')+'</p>'
  html+='<p>Touche la réserve à gauche de ta main pour '+(held?'reprendre la tuile.':'garder la tuile active. Tu peux aussi la glisser dedans.')+' Un échange par tour.</p>'
 }
 if(c.knows('promises')&&Q.remaining>g.seasonLength-g.inSeason){
  html+='<h3 data-guide="promise">Promesse du Souvenir</h3>'
  if(z.next)html+='<p>✦ '+gifts[z.next]+' · '+seasons[g.saisonSuivante()]+'<br>'+source[z.next]+'</p>'
  else if(z.recipes.length){
   html+='<p>Relie ces terres pendant la saison. Le premier groupe formé offre un don à la saison suivante.</p>'
   for(const {gift,recipe} of z.recipes)html+='<p class="recipe">'+recipe.map(f=>n[f]).join(' + ')+'<br><b>'+gifts[gift]+'</b> · '+source[gift]+'</p>'
  }else html+='<p>La file ne propose aucun groupe cette saison.</p>'
 }
 if(c.knows('harmony')){
  const h=harmony(g)
  html+='<h3 data-guide="harmony">'+(h.done?'✿ ':'')+'Harmonie parfaite · '+h.progress+'/'+h.target+'</h3><p><b>'+h.title+'</b><br>'+h.hint+' Garde cet équilibre jusqu’à la fin pour célébrer l’île.</p>'
 }
 if(powerOpen){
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
 }
 $('cycleContent').innerHTML=html
 panel.onclick=e=>{
  const action=e.target.dataset.do
  if(action||e.target===$('cycleClose'))panel.close()
  if(action)choose(action)
 }
 panel.showModal()
 panel.scrollTop=0
 guidePanel(c,panel)
}

export function previewLine(c,t){
 const g=c.game,u={...t,family:g.current.family,tile:g.current}
 if(!g.placements&&c.id===1&&u.family==='meadow')return 'Premières racines +2'
 if(!c.knows('power'))return ''
 const next=g.saisonSuivante()
 const hint=promiseAt(g.cycle,u)
 const nearby=[u,...neighbors(u.q,u.r).map(p=>g.board.get(...p)).filter(Boolean)]
 const future=g.queue.remaining>=g.seasonLength-g.inSeason?
  nearby.map(a=>evolution(g,a,next,u)).find((k,i)=>k&&(!i||!evolution(g,nearby[i],next))):null
 u.evolved=g.inSeason+1===g.seasonLength&&!!future&&future!=='snow'
 if(g.inSeason+1===g.seasonLength&&next!=='winter'&&!u.evolved)
  u.evolved=[...g.board.tiles.values()].some(t=>evolution(g,t,next,u))
 const current=c.knows('harmony')?harmony(g):null,h=current?harmony(g,u):null
 if(current?.done&&!h.done)return 'Harmonie en danger'
 if(h?.done&&!current.done)return '✿ Harmonie parfaite'
 if(g.current.memoryBloom)return changes[g.current.memoryBloom]+' +4'
 if(hint&&g.queue.remaining>g.seasonLength-g.inSeason)return '✦ '+gifts[hint]+' · '+seasons[next]
 const w=c.previewResidents(u.q,u.r)[0]
 if(w)return w.done?'♡ Vœu exaucé':'♡ Vœu · '+w.progress+'/'+w.total
 if(future)return changes[future]+' · '+seasons[next]
 if(h&&h.progress>current.progress)return '✿ Harmonie · '+h.progress+'/'+h.target
 return ''
}

// Les pictogrammes complètent la branche dont les feuilles comptent les poses.
const emblems={
 spring:'M11 21C15 14 9 10 5 9M12 16C4 15 3 12 2 6C8 6 13 9 12 16ZM12 17C13 13 16 8 19 6M13 13C12 6 16 4 22 2C22 9 19 13 13 13Z',
 summer:'M2 16C6 16 7 11 9 8C12 3 20 4 21 9C16 6 13 10 16 14C17 16 20 16 22 15M2 20Q5 21 8 19T15 19T22 19M6 16Q10 15 11 11',
 autumn:'M12 22Q12 17 10 13M12 13Q6 10 11 2Q18 7 12 13ZM9 18Q2 18 2 10Q9 11 9 18ZM14 17Q14 10 22 8Q22 17 14 17ZM7 16L12 21L18 13',
 winter:'M12 1V23M2.5 6.5L21.5 17.5M2.5 17.5L21.5 6.5M9 4L12 7L15 4M9 20L12 17L15 20M3 10L7.5 9.5L6 5M18 19L16.5 14.5L21 14M3 14L7.5 14.5L6 19M18 5L16.5 9.5L21 10'
}
const pocket=$('pocket')
let lastGame,lastSeason,ripe,drag,tipGame,firstTurn,pocketTurn
function stopDrag(){
 drag?.image.remove()
 drag=null
 pocket.classList.remove('over')
}
function allowDrag(el){
 el.classList.add('canKeep')
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return
  el.setPointerCapture(e.pointerId)
  const img=el.querySelector('img'),rect=img.getBoundingClientRect()
  const image=img.cloneNode()
  image.id='dragTile'
  image.style.width=rect.width+'px'
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,image}
 }
 el.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  const {image,x,y}=drag
  if(!image.isConnected){
   if(Math.hypot(e.clientX-x,e.clientY-y)<7)return
   document.body.append(image)
  }
  image.style.left=e.clientX+'px'
  image.style.top=e.clientY+'px'
  pocket.classList.toggle('over',overPocket(e))
 }
 el.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const keep=drag.image.isConnected&&overPocket(e)
  stopDrag()
  if(keep)pocket.click()
 }
 el.onpointercancel=el.onlostpointercapture=stopDrag
}
function overPocket(e){
 const r=pocket.getBoundingClientRect()
 return e.clientX>=r.left-4&&e.clientX<=r.right+4&&e.clientY>=r.top-8&&e.clientY<=r.bottom+5
}

function hand(c,n,choose){
 const g=c.game,{held,remaining}=g.queue
 const wait=g.cycle.stashAt===g.placements
 pocket.hidden=remaining<2&&!held
 if(pocket.hidden)return
 const bloom=held?.memoryBloom
 const title=held?tileName(held,n):'Réserve'
 const label=held?'Reprendre '+title:'Réserver '+tileName(g.current,n)
 pocket.classList.toggle('full',!!held)
 pocket.classList.toggle('ripe',!!bloom)
 pocket.setAttribute('aria-label',label+(bloom?' · '+changes[bloom]+' +4':'')+(wait?' · après la prochaine pose':''))
 pocket.setAttribute('aria-disabled',String(wait))
 pocket.title=wait?'Après la prochaine pose':label
 $('pocketLabel').textContent=title
 if(bloom&&bloom!==ripe&&lastGame===g&&!reduced.matches)
  pocket.animate([{scale:1},{scale:1.13,filter:'drop-shadow(0 0 7px #ffe69c)'},{scale:1}],{duration:1150})
 ripe=bloom
 pocket.onclick=()=>{
  if(wait){
   const el=$('pocketTip')
   el.textContent='Pose une tuile pour continuer'
   el.hidden=false
   clearTimeout(waitTimer)
   waitTimer=setTimeout(()=>{el.hidden=true},1900)
  }else choose(held?'release':'keep')
 }
 if(!wait&&!held)allowDrag($('tray').querySelector('.current'))
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let waitTimer
function guidance(c){
 const g=c.game
 if(tipGame!==g){tipGame=g;firstTurn=g.placements;pocketTurn=null}
 const age=g.placements-firstTurn
 const powerHint=!c.data.sawSeason&&age<2&&!$('quickPower').hidden
 $('branchTip').hidden=!powerHint
 if(c.data.usedPocket||age<2||pocket.hidden||g.queue.held)return
 // Une promesse, un vœu ou une découverte peut déjà occuper le bas de l’écran.
 if(!$('advice').hidden||!$('info').hidden||!$('playHouse').hidden)return
 pocketTurn??=g.placements
 if(g.placements-pocketTurn<2){
  $('pocketTip').textContent='Touche ici pour garder ta tuile'
  $('pocketTip').hidden=false
 }
}
function branch(c,active){
 const g=c.game,s=g.season,z=g.cycle
 const available=active&&c.knows('power')&&!c.target&&!z.used&&(s!=='autumn'||g.queue.list.length>1)
 line.classList.toggle('powerReady',available)
 line.classList.toggle('hasGift',active&&!!(z.next||z.gift))
 if(!active)return
 const caption=$('seasonTitle')
 caption.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+emblems[s]+'"/></svg>')
 if(available&&lastGame===g&&lastSeason!==s&&!reduced.matches){
  caption.firstChild.animate([{transform:'scale(.3) rotate(-35deg)',opacity:0},{transform:'scale(1.2) rotate(5deg)',offset:.7},{transform:'none',opacity:1}],{duration:930})
 }
}

export function seasonHUD(c,ghost,mode,choose,disabled){
 const g=c.game,z=g.cycle,el=$('cycleHint')
 stopDrag()
 clearTimeout(waitTimer)
 $('branchTip').hidden=$('pocketTip').hidden=true
 el.hidden=true
 const active=!!z&&!g.ended&&!disabled&&!mode
 if(!active)pocket.hidden=true
 branch(c,active)
 shortcuts(c,active&&!ghost&&!pocket.hidden,choose)
 line.classList.toggle('hasCycle',active)
 line.onclick=active?()=>open(c,choose):null
 line.tabIndex=active?0:-1
 line.onkeydown=active?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();line.click()}}:null
 line.setAttribute('role',active?'button':'group')
 const label=active&&c.knows('power')&&!c.target?' · '+power[g.season]+(z.used?' utilisé':''):''
 line.setAttribute('aria-label',seasons[g.season]+label+(active?' · Voir la saison':''))
 $('cycleCancel').hidden=!mode
 if(!active&&!mode)return
 const n=isWind(c.id)?wind:names
 if(active&&!pocket.hidden){
  hand(c,n,choose)
 }
 lastGame=g;lastSeason=g.season
 if(mode){
  $('playHouse').hidden=$('advice').hidden=$('info').hidden=true
  $('tray').textContent=mode.source?'Choisis une terre dorée':(ghost?'Retouche pour ':'Touche un point pour ')+(mode.kind==='move'?'déplacer':mode.kind==='tide'?'accoster':'faire pousser')
  $('reserve').textContent=(gifts[mode.kind]||power[g.season])+(mode.tile?' · '+tileName(mode.tile,n):'')
  $('grid').hidden=$('again').hidden=true
 }else if(ghost){
  // Une seule conséquence au-dessus de la rive. Le conseil de pose et
  // le portrait du vœu ont déjà leur place dans le bandeau de jeu.
  const tracked=clue(c)
  const tip=$('tip')
  const news=tracked?.ready||$('advice').hidden?forecast(c,ghost,tracked):null
  if(news?.match){
   el.innerHTML=plume(news.text,true)
   $('advice').hidden=true
  }else if(!c.target&&tip.querySelector('.wish-portrait'))el.textContent=''
  else{
   const line=previewLine(c,ghost)
   if(tracked?.ready&&!c.target)el.innerHTML=plume(tracked.text,true)
   else if(line&&(!news||line.includes('Harmonie')||line.includes('+4')))el.textContent=line
   else if(news){
    el.textContent=news.text
    if(news.animal)el.insertAdjacentHTML('afterbegin',animalIcon(news.animal))
   }else el.textContent=''
  }
  el.hidden=!el.textContent
 }else if(!c.target&&$('advice').hidden&&$('playHouse').hidden&&
   z.bud===g.placements&&z.next){
  $('tip').textContent='✦ '+gifts[z.next]+' à la saison suivante'
  $('advice').hidden=false
 }
 if(active&&!ghost&&!pocket.hidden)guidance(c)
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
