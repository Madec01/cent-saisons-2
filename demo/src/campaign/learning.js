// Les paliers sont cumulatifs. Le rythme de l'île est indépendant du guide
// et des étoiles. Une nouvelle tentative garde les acquis de la campagne.
export const stage={book:1,wishes:2,pocket:3,spring:4,summer:5,autumn:6,winter:7,ripe:8,promises:9,build:10,harmony:11}
export function milestone(id,n){
 if(id===1)return n>=7?stage.wishes:n>=4?stage.book:0
 if(id<=2)return stage.wishes
 if(id<=4)return stage.pocket
 if(id<=8)return stage.spring
 if(id===9)return stage.summer
 if(id===10)return stage.autumn
 return id>=14?stage.ripe:stage.winter
}

// En V4.43 les quatre pouvoirs étaient transmis ensemble. Ne jamais
// interpréter un ancien 4 comme le seul pouvoir de printemps.
export const previous=[0,stage.book,stage.wishes,stage.pocket,stage.winter,stage.ripe,stage.promises,stage.build,stage.harmony]
function previousMilestone(id,n){
 if(id===1)return milestone(id,n)
 if(id===2)return n>=10?stage.ripe:n>=4?stage.winter:n>=1?stage.pocket:stage.wishes
 if(id===3)return n>=18?stage.harmony:n>=12?stage.build:stage.promises
 return stage.harmony
}
export function learned(g){
 const z=g.cycle
 if(z?.intro===undefined)return stage.harmony
 const id=g.def.id,n=g.placements
 return z.regional?Math.max(z.intro,milestone(id,n)):Math.max(previous[z.intro],previousMilestone(id,n))
}
export function knows(g,key){
 return learned(g)>=stage[key==='power'?g.season:key]
}
