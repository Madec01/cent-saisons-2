import {knows} from './learning.js'
import {key,neighbors,parse} from '../game/hex.js'
import {remaining} from './residents.js'
import {harmony} from './harmony.js'
import {tale} from './brindelune.js'
import {volumes} from './volumes.js'

export const ripening={spring:['forest','ancient'],summer:['field','harvest'],autumn:['orchard','century'],winter:['rock','snow']}
export const changes={flowers:'Prairie fleurie',wildlife:'Refuge',hives:'Ruches',market:'Marché',hall:'Maison commune',torrent:'Torrent',snow:'Sommet enneigé',ancient:'Forêt ancienne',harvest:'Grande récolte',irrigation:'Irrigation',century:'Verger centenaire',festival:'Fête de l’arbre'}
const recipes={
 nature:[['forest','forest','meadow'],['forest','meadow'],['forest','orchard'],['forest','forest']],
 village:[['hamlet','hamlet','field'],['hamlet','field'],['hamlet','orchard'],['hamlet','hamlet']],
 source:[['rock','water','water'],['rock','water'],['water','water'],['water','marsh']]
}
function promises(g){
 const c=g.cycle
 if(!knows(g,'promises')||g.queue.remaining<=g.seasonLength-g.inSeason){c.recipes=[];return}
 const available=c.recent.map(t=>t.family).concat(remaining(g).slice(0,g.seasonLength-g.inSeason))
 c.recipes=[]
 for(const [gift,options] of Object.entries(recipes)){
  const recipe=options.find(row=>{
   const bag=available.slice()
   return row.every(f=>{const i=bag.indexOf(f);if(i<0)return false;bag.splice(i,1);return true})
  })
  if(recipe)c.recipes.push({gift,recipe})
 }
}
export function startCycle(g,intro,regional){
 g.cycle={events:[],edits:[],recent:[],used:false,gift:null,next:null,stashAt:-1}
 if(regional)g.cycle.regional=true
 if(intro!==undefined)g.cycle.intro=intro
 promises(g)
}
const adjacent=(a,b)=>neighbors(a.q,a.r).some(([x,y])=>x===b.q&&y===b.r)
export function promiseAt(c,t){
 if(c.next)return
 // Une paire ou un trio d’un seul tenant, dans n’importe quel ordre.
 for(const {gift,recipe} of c.recipes){
  const bag=recipe.slice(),i=bag.indexOf(t.family)
  if(i<0)continue
  bag.splice(i,1)
  if(c.recent.some(a=>bag.includes(a.family)&&(bag.length===1?adjacent(t,a):
    c.recent.some(b=>a!==b&&b.family===bag[1-bag.indexOf(a.family)]&&
     Number(adjacent(t,a))+Number(adjacent(t,b))+Number(adjacent(a,b))>=2))))return gift
 }
}
const at=(t,u)=>t.q===u.q&&t.r===u.r
function mark(g,t,type){
 if(g.cycle.events.some(e=>at(e,t)&&e.type===type))return
 const e={q:t.q,r:t.r,type,at:g.placements}
 g.cycle.events.push(e)
 return e
}
export function evolution(g,t,season,candidate){
 const near=neighbors(t.q,t.r).map(([q,r])=>candidate&&at(candidate,{q,r})?candidate.family:g.board.get(q,r)?.family)
 const has=f=>near.includes(f)
 const seen=type=>g.cycle.events.some(e=>at(e,t)&&e.type===type)
 if(season==='summer'){
  if(t.family==='meadow'&&has('water')&&has('forest')&&!seen('flowers'))return 'flowers'
  if(t.family==='field'&&has('water')&&!seen('irrigation'))return 'irrigation'
  if(t.family==='meadow'&&near.filter(f=>f==='forest').length>=2&&!seen('wildlife'))return 'wildlife'
 }
 if(season==='autumn'){
  if(t.family==='meadow'&&seen('flowers')&&has('hamlet')&&!seen('hives'))return 'hives'
  if(t.family==='hamlet'&&near.filter(f=>f==='field').length>=2&&has('orchard')&&!seen('market'))return 'market'
 }
 if(t.family==='rock'){
  if(season==='winter'&&!seen('snow'))return 'snow'
  if(season==='spring'&&seen('snow')&&has('water')&&!seen('torrent'))return 'torrent'
 }
}
export function grow(g,q,r,tile,season,change){
 const c=g.cycle,t={q,r,family:tile.family}
 if(tile.memoryBloom)mark(g,t,tile.memoryBloom).reserve=true
 const bud=promiseAt(c,t)
 if(bud){c.next=bud;c.bud=g.placements}
 c.recent.push(t)
 if(change){
  const held=g.queue.held,[family,type]=ripening[season]
  if(knows(g,'ripe')&&held?.family===family)held.memoryBloom=type
  let paid=0
  for(const u of g.board.tiles.values()){
   const kind=evolution(g,u,g.season)
   if(!kind)continue
   const e=mark(g,u,kind)
   if(e&&paid++<2){
    g.score+=3;g.tally.seasons+=3
    change.events.push({...e,type:changes[kind],pts:3})
   }
  }
  c.used=false;c.gift=c.next;c.next=null;c.recent=[]
  promises(g)
 }
 if(!g.queue.next&&g.queue.held){g.queue.list.push(g.queue.held);delete g.queue.held}
 if(g.ended){
  if((!c.regional||knows(g,'harmony'))&&harmony(g).done)mark(g,g.def.start[0],'festival')
  g.refreshResult()
 }
}

const connected=cells=>{
 const seen=new Set([cells.keys().next().value])
 for(const k of seen)for(const p of neighbors(...parse(k)))if(cells.has(key(...p)))seen.add(key(...p))
 return cells.size===seen.size
}
// Un déplacement ne doit pas annuler une trouvaille ni détacher une rive.
export function movable(g,t,house){
 if(!t||t.start||t.discovery||t.rare||house?.rest&&at(house.rest,t))return false
 const k=key(t.q,t.r),b=g.board
 if(house?.rest?.visits?.some(([x,y])=>key(x,y)===k))return false
 const cells=new Map(b.tiles)
 cells.delete(k)
 if(b.garden)cells.set(b.garden,{})
 if(!connected(cells))return false
 const volume=volumes[g.def.id],items=tale(g,false,volume).items
 if(!items.length)return true
 const board=Object.create(b)
 board.tiles=new Map(b.tiles);board.tiles.delete(k);board.touch()
 const left=tale({board,placements:g.placements},false,volume).items
 return items.every(i=>left.some(o=>o.id===i.id))
}
export function tideBridge(b,q,r){
 if(b.has(q,r))return
 return neighbors(q,r).find(p=>b.canPlace(...p))
}
export function destination(g,kind,q,r,from){
 const b=g.board
 if(kind==='tide')return !!tideBridge(b,q,r)
 if(!b.canPlace(q,r))return false
 const near=neighbors(q,r)
 if(kind==='move')return near.some(p=>!at(from,{q:p[0],r:p[1]})&&(b.get(...p)||b.garden===key(...p)))
 const family={nature:'meadow',source:'water',village:'hamlet'}[kind]
 return !family||near.some(p=>{
  const neighbor=b.get(...p)?.family
  return neighbor===family||kind==='nature'&&neighbor==='forest'
 })
}
export const powers={spring:['forest','meadow'],summer:['tide'],autumn:['pick'],winter:['move']}
export function act(g,house,kind,...args){
 const c=g.cycle,b=g.board,Q=g.queue,n=g.placements
 if(!c||g.ended||!Q.next||typeof kind!=='string'||!args.every(Number.isSafeInteger))return false
 if(kind==='keep'||kind==='release'){
  if(!knows(g,'pocket')||args.length||c.stashAt===n)return false
  if(kind==='keep'){
   if(Q.held||Q.remaining<2)return false
   Q.held=g.takeTile()
  }else{
   if(!Q.held)return false
   Q.list.unshift(Q.held);delete Q.held
  }
  c.stashAt=n
  promises(g)
  return true
 }
 if(!knows(g,'power'))return false
 const gift=kind===c.gift&&!!kind
 if(!gift&&(c.used||!powers[g.season].includes(kind)))return false
 if(kind==='pick'){
  if(args.length!==1||args[0]>2||!Q.swap(args[0]))return false
  promises(g)
 }else{
  const [q,r,x,y]=args,from={q:x,r:y}
  if(args.length!==(kind==='move'?4:2)||!destination(g,kind,q,r,from))return false
  if(kind==='move'){
   const t=b.get(x,y)
   if(!movable(g,t,house))return false
   const k=key(x,y)
   b.tiles.delete(k)
   if(b.closedRegions.delete(t.family+':'+k))b.closedRegions.add(t.family+':'+key(q,r))
   Object.assign(t,{q,r});b.tiles.set(key(q,r),t)
   b.mask=new Set()
   for(const u of b.tiles.values())b.extend(u.q,u.r)
   if(b.garden)b.extend(...parse(b.garden))
   b.touch()
   for(const e of [...c.events,...c.recent])if(at(e,from))Object.assign(e,{q,r})
   c.edits.push({n,q,r,from:k,family:t.family})
  }else{
   const family={nature:'forest',source:'water',village:'hamlet',tide:'sand'}[kind]||kind
   const [a,d]=kind==='tide'?tideBridge(b,q,r):[q,r]
   const tile=b.place(a,d,{family,id:-1-c.edits.length,variant:1,rare:false})
   c.edits.push({n,q:a,r:d,family})
   if(kind==='village')mark(g,tile,'hall')
  }
  g.updateFauna()
 }
 if(gift)c.gift=null
 else c.used=true
 return true
}
