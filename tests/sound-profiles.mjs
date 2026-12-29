import assert from 'node:assert/strict'
import {presets,volumes,identify} from '../src/campaign/sound-profiles.js'
assert.equal(identify(presets.balanced),'balanced')
const custom=[0,12,24,0]
const alt=volumes('immersive',custom,custom)
assert.deepEqual(alt,[0,42,29,0])
assert.equal(identify(custom),'custom')
assert.equal(identify(alt,'immersive'),'immersive')
assert.deepEqual(volumes('custom',alt,custom),custom)
assert.deepEqual(volumes('custom',alt,[-1,null]),alt)
assert.deepEqual(volumes('musical',alt,custom),[0,14,18,0])
console.log('Profils, volumes personnels et pistes muettes OK')
