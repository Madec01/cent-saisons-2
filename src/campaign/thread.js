// Un seul souhait ou indice par île. La référence est enregistrée avec le
// Livre, jamais les textes, les coordonnées ni la solution de l’énigme.
import {neighbors,key} from '../game/hex.js'
import {classifyWater} from '../game/water.js'
import {evaluate} from '../game/fauna.js'
import {STORY} from '../data/story.js'
import {tale} from './brindelune.js'

const feather='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M3 22 17 7 6 16C6 8 15 2 22 2q-1 6-4 10l-5 1 3 1q-3 4-9 4l-3 5Z"/></svg>'
export function pin(c,el,id,refresh){
 if(c.memory||c.game.ended||c.blocked||c.pending)return
 const btn=document.createElement('button')
 btn.className='threadPin'
 btn.dataset.thread=id
 const active=c.book.thread===id
 btn.setAttribute('aria-pressed',String(active))
 btn.innerHTML=feather+(active?'Ne plus suivre':id.startsWith('clue')?'Suivre cet indice':'Suivre ce vœu')
 btn.onclick=()=>{
  if(active)delete c.book.thread
  else {
   c.book.thread=id
   if(c.data.nature?.pin?.island===c.id)delete c.data.nature.pin
  }
  c.save()
  btn.closest('dialog').close()
  refresh()
 }
 el.append(btn)
}

const first=[['hamlet','hamlet'],['forest','orchard'],['water','water','rock']]
export function clue(c){
 const i=['clue0','clue1','clue2'].indexOf(c.book.thread)
 if(i<0||!c.knows('book')||i>=c.tale.count)return
 const {objects,pages,patterns=first}=c.volume
 if(c.book.items.includes(objects[i].id))return
 const waiting=c.tale.items.some(o=>o.id===objects[i].id)
 const text=waiting?'Un objet scintille sur l’île':'« '+pages[i].text.at(-1).split('**')[1]+' »'
 return {i,text,waiting,ready:!waiting&&patterns[i].includes(c.game.current?.family)}
}

export function plume(text,active){
 return '<span class="threadNote'+(active?' stirred':'')+'">'+feather+'<span>'+text+'</span></span>'
}

const paw='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><ellipse cx="4" cy="10" rx="2.1" ry="3"/><ellipse cx="9" cy="6" rx="2.2" ry="3.3"/><ellipse cx="15" cy="6" rx="2.2" ry="3.3"/><ellipse cx="20" cy="10" rx="2.1" ry="3"/><path d="M12 11c-4 0-11 11-5 10 5-1 5-1 10 0 6 1-1-10-5-10"/></svg>'
const duck='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M21 7 24 9 20 10Q18 11 20 14C20 22 4 22 1 12L8 13Q11 10 15 12L14 8A3.5 3.5 0 1 1 21 7Z"/></svg>'
export const animalIcon=id=>id==='duck'?duck:paw

// Toujours retirer la graine provisoire, même en cas d’exception. simulate
// restaure la couronne immergée, la version et les caches hydrologiques.
export function forecast(c,{q,r},tracked){
 const g=c.game,{board,current}=g
 if(!current||!c.allowed(q,r)||c.target)return
 const near=neighbors(q,r).map(p=>board.get(...p)).filter(Boolean)
 const fam=current.family
 const water=fam==='water'||near.some(t=>t.family==='water')&&['rock','hill'].includes(fam)
 const previous=water?classifyWater(board):null
 return board.simulate(()=>{
  const t=board.place(q,r,current)
  try{
   if(tracked?.ready&&tale(g,false,c.volume).sites[tracked.i])
    return {text:'L’indice prend vie',match:true}
   if(water){
    const map=classifyWater(board)
    for(const a of fam==='water'?[t]:near.filter(n=>n.family==='water')){
     const k=key(a.q,a.r),body=map.get(k)
     if(body?.kind==='river'&&previous.get(k)?.kind!=='river'){
      const extendsRiver=body.chain.some(p=>previous.get(p)?.kind==='river')
      return {text:extendsRiver?'La rivière se prolonge':'Une rivière prend vie'}
     }
     if(body?.kind==='pond'&&body.source&&!previous.get(k)?.source)return {text:'Une source jaillit'}
    }
   }
   if((fam==='water'&&near.some(t=>t.family==='field'))||(fam==='field'&&near.some(t=>t.family==='water')))
    return {text:c.id>=13?'Le torrent irrigue le safran':c.id>=8?'L’eau rejoint la rizière':'L’eau irrigue le champ'}
   const counts=new Map()
   for(const a of g.fauna.values())counts.set(a.species,(counts.get(a.species)||0)+1)
   for(const {species} of evaluate(board,g.season,g.rule).values()){
    if(!counts.get(species)&&STORY.fauna[species])
     return {text:'Habitat · '+STORY.fauna[species].name,animal:species}
    counts.set(species,counts.get(species)-1)
   }
  }finally{board.tiles.delete(key(q,r))}
 })
}
