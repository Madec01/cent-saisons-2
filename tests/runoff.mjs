import assert from 'node:assert/strict'
import {catchment} from '../src/campaign/runoff.js'
const basin=catchment(),board={}
let source=basin(board)('peak',1)
for(let i=1;i<=200;i++)source.tick(1+i*.05,1)
assert.ok(source.flow.value>.95&&source.flow.value<1)
const phase=source.advance.value
source=basin(board)('peak',11)
source.tick(11,0)
assert.equal(source.advance.value,phase)
source.tick(11.25,0)
assert.ok(source.advance.value>phase&&source.flow.value>.9)
for(let i=1;i<200;i++)source.tick(11.25+i*.25,0)
assert.ok(source.flow.value<.01)
source=basin({})('peak',80)
assert.equal(source.advance.value,0)
console.log('Crue, décrue, continuité et isolation du débit par île OK')
