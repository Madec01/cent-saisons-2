import {neighbors,hexDist} from '../game/hex.js'

// Un décor reste séparé des tuiles, même après l'export. Le terrain et ses
// voisins déterminent la silhouette, la saison affichée sa végétation.
export const travellers={
 gorges:{at:16,name:'Gorges',forms:['Ravin boisé','Canyon des arches','Fjord'],
  hints:['Eau bordée de verdure','Eau entre les rochers','Eau ouverte sur la mer']},
 giants:{at:17,name:'Géants',forms:['Chêne des âges','Gardien des cimes','Saule des sources'],
  hints:['Forêt loin des eaux et des reliefs','Forêt au pied d’une montagne ou d’une colline','Forêt au bord de l’eau ou d’un marais']},
 builders:{at:18,name:'Bâtisseurs',forms:['Bourg des vergers','Citadelle du col','Cité sur pilotis'],
  hints:['Terres fertiles','Sur les hauteurs','Rive ou littoral']}
}
const mineral=f=>f==='rock'||f==='hill'
const water=f=>f==='water'
const same=(a,b)=>a.q===b.q&&a.r===b.r
export const unlockedSeeds=data=>Object.keys(travellers).filter(s=>data.plays[travellers[s].at]>0)

export function seedSite(board,{q,r,seed},sites=[]){
 if(!Object.hasOwn(travellers,seed)||!Number.isInteger(q)||!Number.isInteger(r)||(!q&&!r))return
 const tile=board.get(q,r)
 if(!tile||tile.discovery||tile.family==='ruins'||tile.family==='marsh')return
 if(sites.some(a=>hexDist(q,r,a.q,a.r)<2))return
 const flow=seed==='gorges'
 if(flow!==water(tile.family))return
 const around=neighbors(q,r).map(([x,y])=>board.garden===x+','+y?'garden':board.get(x,y)?.family)
 if(seed==='giants'){
  if(tile.family!=='forest')return
  // Au bord d’une source, même au pied d’une montagne, le saule l’emporte.
  const source=around.findIndex(f=>water(f)||f==='marsh'),peak=around.findIndex(mineral)
  return {q,r,seed,angle:Math.max(0,source<0?peak:source)*Math.PI/3,variant:source>=0?2:peak>=0?1:0}
 }
 // Installer le nouveau bourg sur un hameau ou sur une terre voisine.
 if(!flow&&tile.family!=='hamlet'&&!around.includes('hamlet'))return
 const coast=around.findIndex(f=>!f),stream=around.findIndex(water)
 const facing=stream<0?coast:stream
 const angle=Math.max(0,facing)*Math.PI/3
 const variant=flow?coast>=0?2:around.some(mineral)?1:0:
  mineral(tile.family)?1:facing>=0?2:0
 return {q,r,seed,angle,variant}
}

// Les coordonnées seules ne suffisent pas si deux parties finissent sur une
// même case. Lier chaque décor au trajet complet, y compris les pouvoirs.
const edition=run=>JSON.stringify([run.moves,run.cycle??null,run.fusions,run.house?[run.house.q,run.house.r,run.house.at]:null,run.score],
 (_key,value)=>value&&typeof value==='object'&&!Array.isArray(value)?
  Object.fromEntries(Object.keys(value).sort().map(k=>[k,value[k]])):value)

export function readTravellers(value,data,boardFor){
 const raw=value.travellers
 const legacy=data.heritage||{}
 if(raw===undefined&&!Object.keys(legacy).length)return
 const seeds=unlockedSeeds(data)
 const bad=()=>{throw Error('Graines voyageuses invalides')}
 if(!seeds.length||!raw||!Array.isArray(raw.found)||raw.found.length>seeds.reduce((sum,key)=>sum+travellers[key].forms.length,0)||
    new Set(raw.found).size!==raw.found.length||
    raw.found.some(v=>!seeds.some(s=>travellers[s].forms.some((_,i)=>s+':'+i===v))))bad()
 const out={found:raw.found}
 for(const slot of ['sites','archives']){
  const runs=slot==='sites'?data.memories:legacy
  const list=raw[slot]
  if(!list||typeof list!=='object'||Array.isArray(list))bad()
  out[slot]={}
  for(const [id,items] of Object.entries(list)){
   if(!Object.hasOwn(runs,id)||!Array.isArray(items)||!items.length)bad()
   for(const site of items)if(site?.edition!==edition(runs[id]))bad()
   const board=boardFor(runs[id])
   if(items.length>board.tiles.size)bad()
   const sites=out[slot][id]=[]
   for(const a of items){
    if(!a||!seeds.includes(a.seed))bad()
    const site=seedSite(board,a,sites)
    if(!site||!out.found.includes(site.seed+':'+site.variant))bad()
    sites.push({seed:site.seed,q:site.q,r:site.r,edition:a.edition})
   }
  }
 }
 if(Object.keys(legacy).some(id=>!out.archives[id]||data.plays[id]<2))bad()
 data.travellers=out
}

export function archiveLandscape(data,id){
 const t=data.travellers
 if(!t?.sites[id])return
 ;(data.heritage??={})[id]=data.memories[id]
 t.archives[id]=t.sites[id]
 delete t.sites[id]
}

export function visiting(c){
 return c.memory&&!c.blocked&&!c.archive&&c.data.memories[c.id]===c.run&&unlockedSeeds(c.data).length>0
}
export function savedSites(c){
 if(!c.memory||c.run.branch)return []
 return c.data.travellers?.[c.archive?'archives':'sites'][c.id]||[]
}
export function landscapes(c){
 return savedSites(c).map(site=>seedSite(c.game.board,site))
}

export function changeSite(c,site,remove=false){
 if(!visiting(c)||!site)return false
 const {seed,q,r}=site
 const previous=c.data.travellers
 const next=previous?{...previous,sites:{...previous.sites}}:{sites:{},archives:{},found:[]}
 const sites=savedSites(c)
 if(remove){
  if(!sites.some(a=>same(site,a)&&seed===a.seed))return false
  const rest=sites.filter(a=>!same(site,a))
  if(rest.length)next.sites[c.id]=rest
  else delete next.sites[c.id]
 }else{
  if(!unlockedSeeds(c.data).includes(seed))return false
  const check=seedSite(c.game.board,site,sites)
  if(!check)return false
  next.sites[c.id]=[...sites,{seed,q,r,edition:edition(c.run)}]
  const key=seed+':'+check.variant
  if(!next.found.includes(key))next.found=[...next.found,key]
 }
 c.data.travellers=next
 c.save()
 if(!c.failed)return true
 if(previous)c.data.travellers=previous
 else delete c.data.travellers
 return false
}
