import assert from 'node:assert/strict'
import {sailboat} from '../src/campaign/expedition-boat.js'

// Le voyage et l'observation côtière peuvent coexister pendant un raccord.
const a=sailboat(),b=sailboat()
assert.equal(a.children[0].geometry,b.children[0].geometry)
const cloth=ship=>ship.getObjectByName('Voiles').geometry.attributes.position.array
const lamps=ship=>ship.getObjectByName('Fanaux et cabine').geometry.attributes.color.array
const sail=cloth(a).slice(),day=lamps(a).slice()
a.userData.wave(2.4,1,1)
assert.notDeepEqual(sail,cloth(a))
assert.deepEqual(sail,cloth(b))
assert.notDeepEqual(day,lamps(a))
assert.deepEqual(day,lamps(b))
a.userData.wave(0)
assert.deepEqual(sail,cloth(a))
assert.deepEqual(day,lamps(a))

let triangles=0
for(const mesh of a.children){
 const g=mesh.geometry
 for(const attr of Object.values(g.attributes))assert(attr.array.every(Number.isFinite))
 triangles+=(g.index?.count??g.attributes.position.count)/3
}
assert(a.children.length<=4&&triangles<5000)
console.log('Voilier, éclairage, vent et raccord OK',triangles,'triangles')
