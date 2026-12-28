import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {courses,links,lesson,teaching,breakdown} from '../src/campaign/lessons.js'
import {unlockedUpTo} from '../src/data/campaign.js'

// Une seule visite terminée par île suffit, même sans étoile.
const calm={plays:{},stars:{}}
for(let id=1;id<=18;id++){
 assert.equal(unlockedUpTo(calm),id)
 calm.plays[id]=1
}

const empty={getItem(){},setItem(){}}
const c=new Campaign(empty)
let count=0,previews=0
assert.equal(courses.length,18)
const firstAnimal={id:1,game:{placements:11,cycle:{}},run:{cycle:[]},data:{}}
assert.match(lesson(firstAnimal).text,/Touche un animal.*deux secondes/)
firstAnimal.data.nature={seen:{kingfisher:[1]}}
assert.match(lesson(firstAnimal).text,/croquis/)
assert.equal(lesson(firstAnimal).focus,'fieldQuill')
const powers={5:'spring',9:'summer',10:'autumn',11:'winter'}
for(const [i,course] of courses.entries()){
 const text=JSON.stringify(course)
 if(i<2)assert.doesNotMatch(text,/réserve/i)
 if(i<3)assert.doesNotMatch(text,/coffre/i)
 if(i<7)assert.doesNotMatch(text,/tisser/i)
 if(i<4)assert.doesNotMatch(text,/éclosion|marée basse|abondance|grand gel|pouvoir/i)
 if(i<13)assert.doesNotMatch(text,/mûrir|mûri|maturation/i)
 assert.doesNotMatch(text,/promesse|don de l’arbre|fusion/i)
 if(i<3)assert.doesNotMatch(text,/harmonie|souffle de vie/i)
 if(i===3)assert.match(text,/Souffle de vie.*vitalToggle.*Garde le doigt.*harmonie/i)
}

for(const [i,course] of courses.entries()){
 assert(c.open(i+1))
 const g=c.game
 assert.equal(course.name,c.story.name)
 assert.equal(new Set(course.lessons.map(([n])=>n)).size,course.lessons.length)
 let seen=0
 while(!g.ended){
  const n=g.placements
  assert.ok(teaching(c))
  const before=c.export(),step=lesson(c)
  if(course.lessons.some(([at])=>at===n)){
   assert.ok(step?.text.length&&step.title.length)
   if(step.focus==='quickPower'){
    assert.equal(g.season,powers[c.id])
    assert.ok(c.knows('power'))
    delete powers[c.id]
   }
   if(step.focus==='pocket')assert.ok(c.knows('pocket'))
   seen++
  }
  const legal=g.board.legalCells().filter(t=>c.allowed(t.q,t.r))
  for(const {q,r} of legal){
   const p=g.preview(q,r),rows=breakdown(g,q,r,p)
   assert.equal(rows.reduce((sum,[,pts])=>sum+pts,0),p.total)
   assert(!rows.some(([text])=>!text||text.includes('undefined')))
   if(i===0&&n<7)assert.equal(p.total,[2,1,2,5,3,5,2][n])
   if(!i&&n===3)assert.deepEqual(rows.map(([,v])=>v).sort(),[1,2,2])
   previews++
  }
  assert.equal(c.export(),before)
  assert.ok(c.place(legal[0].q,legal[0].r))
 }
 if(c.pending)c.finish()
 assert.equal(teaching(c),false)
 assert.equal(seen,course.lessons.length)
 count+=seen
}
assert.deepEqual(powers,{})
assert.equal(links('hamlet',8).find(([label])=>label==='Pic de jade')[1],-1)
assert.equal(links('hamlet').find(([label])=>label==='Montagne')[1],-1)
assert.ok(c.open(1,{restart:true}))
assert.equal(teaching(c),false)
const first=new Campaign(empty)
first.open(1)
first.data.guideOff=true
first.skip()
const restored=new Campaign({getItem:()=>first.export(),setItem(){}})
restored.open(1)
assert.equal(teaching(restored),false)
restored.data.guideOff=false
assert.ok(!restored.act('keep'))
assert.match(lesson(restored).text,/point blanc/)
assert.equal(lesson(restored,{source:true}).title,'Grand gel')
assert.equal(teaching(restored),true)
console.log(count,'leçons et',previews,'aperçus sur les dix-huit îles, reprise et réserve OK')

// Passer le premier débarquement ne doit pas faire taire la campagne.
const reload=c=>new Campaign({getItem:()=>c.export(),setItem(){}})
const a=new Campaign(empty)
a.open(1)
a.place(...a.target)
a.setLessons(false)
assert.ok(!a.target&&!teaching(a))
const b=reload(a)
assert.ok(b.open(1)&&!b.target&&!teaching(b))
b.setLessons(true)
assert.deepEqual(b.target.slice(0,2),[2,0])
b.setLessons(false)
const free=b.game.board.legalCells().find(({q,r})=>q!==2&&r!==0)
assert.ok(b.place(free.q,free.r))
const points=b.game.score
b.setLessons(true)
assert.ok(teaching(b)&&!b.target)
const d=reload(b)
assert.ok(d.open(1)&&!d.target&&teaching(d))
assert.equal(d.game.score,points)
assert.deepEqual(d.run.moves,b.run.moves)
d.setLessons(false)
while(!d.game.ended){
 const {q,r}=d.game.board.legalCells()[0]
 assert.ok(d.place(q,r))
}
if(d.pending)d.finish()
assert.equal(d.data.memories[1].lessons,undefined)
for(const old of [{},{skipLanding:true},{guideOff:true}]){
 const e=new Campaign({getItem:()=>JSON.stringify({...d.data,...old}),setItem(){}})
 assert.ok(e.open(2)&&teaching(e))
 assert.equal(lesson(e).title,'À la source')
 e.setLessons(false)
 const f=reload(e)
 assert.ok(f.open(2)&&!teaching(f))
 assert.ok(f.open(1,{restart:true})&&!teaching(f))
 f.setLessons(true)
 assert.ok(teaching(f)&&!f.target)
 assert.ok(f.open(2)&&!teaching(f))
 assert.ok(f.open(2,{restart:true})&&teaching(f))
}
console.log('Guide par tentative, reprise du point doré, pose libre et anciennes sauvegardes OK')
