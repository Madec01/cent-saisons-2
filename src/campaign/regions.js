import {STORY} from '../data/story.js'

// Une île de plus à chaque région. Seules les régions publiées sont navigables.
export function regionIslands(rank){
 const previous=(rank-1)*(rank+4)/2
 return Array.from({length:rank+2},(_,i)=>previous+i+1)
}

export const regions=[
 {id:'north',name:STORY.archipelagos[1].name,islands:regionIslands(1)},
 {id:'opal',name:STORY.archipelagos[2].name,islands:regionIslands(2)},
 {id:'wind',button:'windSea',name:STORY.archipelagos[3].name,islands:regionIslands(3)},
 {id:'gorges',name:STORY.archipelagos[4].name,islands:regionIslands(4)}
]
export const homeSea=id=>regions.find(r=>r.islands.includes(id))||regions[0]
export const accessible=(sea,limit)=>sea.islands[0]<=limit
export const isOpal=id=>homeSea(id).id==='opal'
export const isWind=id=>homeSea(id).id==='wind'
