// Exécuter depuis le jeu complet ou passer le chemin d'une édition générée.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const load=name=>import(pathToFileURL(resolve(process.argv[2]||'.','src/campaign',name+'.js')))
const [{regions,regionIslands,homeSea},{Campaign,chapter},{volumes},{courses},{species},{locks},{pages,messages}]=
 await Promise.all(['regions','chapter','volumes','lessons','nature-data','locks','journal'].map(load))
const ids=regions.flatMap(r=>r.islands)
assert.deepEqual(ids,chapter.map(c=>c.def.id))
assert.deepEqual(ids,Object.keys(volumes).map(Number))
assert.equal(new Set(regions.map(r=>r.id)).size,regions.length)
assert.equal(pages.length,ids.length+1)
assert.equal(messages.length,pages.length)
const c=new Campaign({getItem(){},setItem(){}})
for(const [i,sea] of regions.entries()){
 const rank=i+1
 assert.deepEqual(sea.islands,regionIslands(rank))
 for(const id of sea.islands){
  const {name,def}=chapter[id-1],book=volumes[id],guide=courses[id-1]
  assert.equal(homeSea(id),sea)
  assert.equal(def.chapter,rank,name)
  assert.equal(guide?.name,name)
  assert.ok(guide.lessons.length&&book.title&&book.monument&&book.pages.length,name)
  assert.equal(book.endings.length,3,name)
  assert.equal(book.objects.length,3,name)
  assert.ok(species.some(s=>s.islands.includes(id)),name)
  assert.equal(!!locks[id],rank>1,name)
  assert.equal(c.limit,id,'Progression à zéro étoile · '+name)
  assert.equal(c.open(id+1),false)
  c.data.plays[id]=1
 }
 console.log(sea.name,'·',sea.islands.length,'îles')
}
assert.equal(c.limit,ids.length)
const next=regionIslands(regions.length+1)
assert.equal(next[0],ids.length+1)
for(const n of next)assert.equal(c.open(n),false)
console.log('Prochaine série non publiée ·',next.join(', '))
