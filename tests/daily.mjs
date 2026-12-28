import assert from 'node:assert/strict'
import {activity,watch,harbourPeriod} from '../src/campaign/daily.js'
for(let s=0;s<4;s++){
 for(let hour=0;hour<24;hour+=.25)for(let rank=0;rank<=6;rank++){
  for(const n of Object.values(activity(hour,6,19,0,.3,s,rank)))assert(n>=0&&n<=1)
 }
 assert.equal(activity(12,6,19,1,1,s).port,0)
 assert.equal(activity(23,6,19,0,0,s).market,0)
}
for(const r of ['north','wind','opal','gorges']){
 const period=harbourPeriod(r,false)
 assert(watch(period-.8,period).load>.96)
 assert.equal(watch(period,period).load,0)
}
