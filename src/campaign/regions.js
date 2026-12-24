import {STORY} from '../data/story.js'

export const regions=[
 {id:'north',name:STORY.archipelagos[1].name,islands:[1,2,3]},
 {id:'opal',name:STORY.archipelagos[2].name,islands:[4,5,6]}
]
export const homeSea=id=>regions.find(r=>r.islands.includes(id))||regions[0]
export const accessible=(sea,limit)=>sea.islands[0]<=limit
export const isOpal=id=>homeSea(id).id==='opal'
