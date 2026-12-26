// Les paliers dépendent des poses, jamais des étoiles ni de la lecture du guide.
// Chaque partie garde son palier de départ pour rejouer exactement la même file.
export const stage={book:1,wishes:2,pocket:3,power:4,ripe:5,promises:6,build:7,harmony:8}
export function milestone(id,n){
 if(id===1)return n>=7?stage.wishes:n>=4?stage.book:0
 if(id===2)return n>=10?stage.ripe:n>=4?stage.power:n>=1?stage.pocket:stage.wishes
 if(id===3)return n>=18?stage.harmony:n>=12?stage.build:stage.promises
 return stage.harmony
}
export function learned(g){
 const start=g.cycle?.intro
 return start===undefined?stage.harmony:Math.max(start,milestone(g.def.id,g.placements))
}
export function knows(g,key){
 return learned(g)>=stage[key]
}
