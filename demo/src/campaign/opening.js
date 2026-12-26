// Temps visible partagé par le rideau et l’île d’accueil, en secondes.
export const opening={phase:'studio',age:0}
export const islandSeconds=10,transition=2
const clamp=t=>Math.max(0,Math.min(1,t))
export function titleProgress(age){
 return {
  // Le shader échelonne la levée du centre jusqu'aux plages, puis par type de décor.
  growth:clamp((age-.35)/9),
  life:clamp((age-7.15)/2.1),
  approach:clamp((age-islandSeconds)/transition),
  stage:age<2.8?0:age<5.4?1:age<7.7?2:3
 }
}
