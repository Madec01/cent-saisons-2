import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {basins,valleyMist} from '../src/campaign/valley-mist.js'

const land=Array.from({length:25},(_,n)=>({x:4*n,z:0,f:4,near37:[]}))
const ravine={x:1,z:0,f:3,ravine:true,near37:[{f:0},{f:0}]}
assert.equal(basins([ravine])[0].x,1)
assert.equal(basins([{...ravine,near37:[{f:0}]}]).length,0)
assert.equal(basins([{...ravine,dormant:true}]).length,0)
land.push(ravine)
assert.equal(basins(land).length,14)
assert.equal(basins(land)[0].x,1)
assert.deepEqual(basins(land),basins(land.reverse()))
const group=new T.Group(),gather=valleyMist({},{},{})
assert.equal(gather([],group),null)
const update=gather(land,group),mesh=group.children[0]
update(2,0,0,'rich',false,false,true)
assert.equal(mesh.visible,false)
update(2,.8,0,'lean',false,false,true)
assert.equal(mesh.count,5)
update(2,.8,0,'rich',false,true,true)
assert.equal(mesh.count,42)
assert.equal(mesh.material.uniforms.clock.value,0)
update(2,.8,0,'rich',true,false,false)
assert.equal(mesh.visible,false)
console.log('Brumes localisées, déterministes, plafonnées et accessibles OK')
