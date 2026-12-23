import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {obstacles,plan} from '../src/campaign/house-path.js'
import {pace,schedule,stride} from '../src/campaign/house-walk.js'
import {enchantment} from '../src/campaign/enchantment.js'

const ground={H:()=>.1},land=()=>ground
const from={x:-2,z:0},to={x:2,z:0}
function prop(name,x,y,z,w,h,d){
 const mesh=new T.InstancedMesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial(),1)
 mesh.setMatrixAt(0,new T.Matrix4().makeTranslation(x,y,z))
 mesh.name=name
 return mesh
}
const tree={trunks:[[0,0]]}
const wall=prop('Muret310',.9,.26,-.46,.33,.32,1.1)
const fire={x:-.64,z:.35,r:.18}
const blocked=obstacles([tree],[wall],[fire])
const route=plan(from,to,land,blocked)
assert(route.length>4)
for(const [i,p] of route.points.entries()){
 assert(Math.hypot(p.x,p.z)>.37)
 assert(!blocked(p.x,p.z,p.y))
 if(!i)continue
 const a=route.points[i-1]
 for(let j=0;j<=10;j++){
  const x=a.x+(p.x-a.x)*j/10,z=a.z+(p.z-a.z)*j/10
  assert(Math.hypot(x,z)>.37)
  assert(Math.hypot(x-fire.x,z-fire.z)>.49)
  assert(Math.abs(x-.9)>.45||Math.abs(z+.46)>.83)
 }
}
const branches=y=>obstacles([], [prop('Bois35Hetre',0,y,0,.7,.32,1)])
assert(Math.abs(plan(from,to,land,branches(1.2)).length-4)<1e-8)
assert(plan(from,to,land,branches(.87)).length>4.1)
const fence=obstacles([],[prop('Traverse37',0,.6,0,.05,1,16)])
assert.equal(plan(from,to,land,fence),null)
const lowWall=obstacles([],[prop('Muret310',0,.12,0,.2,.1,.2)])
assert(plan(from,to,land,lowWall).points.every(p=>Math.abs(p.x)>.4||Math.abs(p.z)>.4))
const pebble=obstacles([],[prop('Roc-01',0,.12,0,.2,.1,.2)])
const over=plan(from,to,land,pebble)
assert(over.points.every(p=>Math.abs(p.x)>.4||p.y>=.17))
assert(over.points.some(p=>p.y>.17))
console.log('Détour autour du tronc, du feu et du muret, branches hautes et basses, clôture, petit rocher OK')

// Lire la taille réelle des fleurs dans le lot du décor et non le halo mobile.
const pose={x:0,z:0,y:.1},tile={...ground,family:'meadow',x:0,z:0,q:0,r:0}
const effect=enchantment({tiles:[tile],pose,night:{value:1},season:0})
const stems=effect.root.children[0]
function petals(time){
 effect.move(time)
 let total=0
 // Les nouvelles tiges se balancent. Mesurer leur longueur dans les trois axes.
 const m=stems.instanceMatrix.array
 for(let i=0;i<stems.count;i++){
  const j=16*i+4
  total+=Math.hypot(m[j],m[j+1],m[j+2])
 }
 return total
}
const close=petals(0)
assert(close>0)
pose.x=2.6
const edge=petals(3)
assert(edge>0&&edge<close)
pose.x=15
const trail=petals(3.1)
assert(trail>0&&trail<edge)
assert.equal(petals(5.2),0)
pose.x=0
assert(Math.abs(petals(6)-close)<1e-6)
effect.dispose()
console.log('Floraison de proximité, atténuation, disparition puis retour OK')

// Hors de portée des plantes, il ne reste que les six feux follets de jour.
// Chaque luciole ajoute un point et un halo, sans nouveau lot de rendu.
const night={value:0}
const glow=enchantment({tiles:[],pose,night,season:3})
const [sparks,halos]=glow.root.children
glow.move(0)
assert.equal(halos.count,6)
assert.equal(sparks.count,18)
night.value=1
const counts=new Set()
for(let i=0;i<80;i++){
 glow.move(i*.1)
 const flies=halos.count-6
 assert(flies>=0&&flies<=10)
 assert.equal(sparks.count,18+flies)
 counts.add(flies)
}
assert(counts.size>2)
night.value=0
glow.move(9)
assert.equal(halos.count,6)
glow.dispose()
console.log('Six feux follets, scintillement décalé des lucioles et extinction diurne OK')

const winding=schedule(route,1)
assert(winding.points.some(p=>Math.abs(p.turn)>.3&&p.speed<pace))
function straight(length){
 const path=plan({x:0,z:0},{x:length,z:0},land,obstacles([],[]))
 const walk=schedule(path,1)
 const walker={heading:0}
 const stop=walk.stops[0]
 stride(walker,walk,(stop.arrive+stop.leave)/2)
 assert.equal(walker.walk,0)
 assert(Math.abs(walker.look)>.3)
 let peak=0,last=0
 for(let i=0;i<=Math.ceil(walk.hours*100);i++){
  stride(walker,walk,i/100)
  assert(walker.x>=last&&walker.x<=length+1e-8)
  peak=Math.max(peak,(walker.x-last)*100)
  last=walker.x
 }
 assert(Math.abs(peak-pace)<1e-6)
 assert(Math.abs(last-length)<1e-6&&walker.stationary)
 return walk.hours
}
assert(straight(6)>straight(2))
console.log('Même allure sur deux distances, regard à l’arrêt et ralentissement en virage OK')
