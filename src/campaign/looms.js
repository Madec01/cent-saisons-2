// Un cran de navette entraîne les trois fils selon la ligne correspondante.
// Les matrices sont inversibles modulo quatre. Une erreur se défait d’un geste.
const high=[1,0,0],mid=[0,1,0],low=[0,0,1]
export const looms={
 8:{
  solution:[0,0,0,1,2,2],
  name:'La lettre ailée',color:'#ffd8ac',dyes:['#ed7477','#60c7dc','#ffc878'],
  start:[1,3,2],weave:[high,mid,low],
  seals:['Le papier','La pluie','La soie'],keys:['Papier','Pluie','Soie'],
  task:'Glisse les trois fils pour réunir les losanges au centre et déployer les ailes de la lettre.',
  guide:'Chaque fil glisse librement. Touche un fil pour avancer d’un cran ou tire-le vers la gauche pour revenir.',
  tale:'Lin avait plié sa lettre en oiseau. Le vent n’a laissé sur le métier que les marques des plis. Rapproche-les pour lui rendre ses ailes.',
  result:'Lin n’avait pas mis d’adresse. Au matin, chaque branche portait pourtant une réponse.'
 },
 9:{
  solution:[0,0,0,1,1,2,2,2],
  name:'Le passage des géants',color:'#ffd195',dyes:['#d7904c','#84bbc0','#e0efe8'],
  start:[3,2,1],weave:[high,[1,1,0],low],
  seals:['Le chanvre','Le fer','Le givre'],keys:['Chanvre','Fer','Givre'],
  task:'Aligne les losanges au centre pour lancer un pont entre les sommets.',
  guide:'Tire le fer du milieu. Il emporte aussi le chanvre du haut. Le givre reste libre.',
  tale:'Jori noua les brins de chanvre aux maillons de fer. À chaque pas, il entendait un autre pas, beaucoup plus lourd, au-dessus du sien.',
  result:'La dernière planche en place, Jori regarda sous le pont. Deux mains gigantesques le soutenaient encore.'
 },
 10:{
  solution:[0,0,1,1,1,2,2],
  name:'L’écho de Miralys',color:'#c7edfa',dyes:['#b799f5','#ff8b89','#6bcbbb'],
  start:[2,3,1],weave:[[1,-1,0],[0,1,-1],low],
  seals:['La voix','Le rire','Le silence'],keys:['Voix','Rire','Silence'],
  task:'Ramène les losanges au centre. Les ondes du murmure se rejoindront.',
  guide:'Chaque fil entraîne celui du dessous à contresens. Le dernier est silencieux.',
  tale:'« Je t’écoute », dit Mado. La réponse partit dans l’autre sens, gagna le rire, puis se perdit dans le silence.',
  result:'Au pavillon, Mado entendit enfin une voix qu’elle avait oubliée. La sienne.'
 },
 11:{
  solution:[0,1,1,2,2],
  name:'Le rendez-vous des branches',color:'#ffc0b7',dyes:['#9ccf85','#ff8660','#b9dfff'],
  start:[1,2,1],weave:[[1,0,-1],[1,1,1],low],
  seals:['Les bourgeons','La braise','La neige'],keys:['Bourgeons','Braise','Neige'],
  task:'Réunis les losanges au centre pour que les deux branches fleurissent ensemble.',
  guide:'La braise entraîne tout le tissu. Les bourgeons repoussent la neige. Seule la neige est libre.',
  tale:'Sana cousit un bourgeon à la neige. Chaque fois que l’un avançait, l’autre reculait. Il leur manquait la chaleur d’une même maison.',
  result:'Ce soir-là, les fleurs tombèrent en même temps que les premiers flocons. Deux traces de pas se rejoignirent.'
 },
 12:{
  solution:[0,1,1,1,2,2,2],
  name:'La rose des cent vents',color:'#ffdd97',dyes:['#71c6a9','#8392e5','#f79259'],
  start:[2,1,2],weave:[[1,1,0],[-1,1,1],[0,1,1]],
  seals:['Le roseau','L’encre','La mémoire'],keys:['Roseau','Encre','Mémoire'],
  task:'Fais coïncider les trois losanges au centre pour retrouver la rose des vents du gardien.',
  guide:'Les fils extérieurs entraînent l’encre. L’encre entraîne la mémoire et repousse le roseau.',
  tale:'Élio déplia la carte. Le roseau obéissait à l’encre, l’encre à la mémoire. Sous la page, il sentit battre le vent de toutes les îles.',
  result:'Dans le temple, le premier livre s’ouvrit à la page d’aujourd’hui. Une main invisible y dessinait ton île.'
 }
}
for(const cfg of Object.values(looms)){
 cfg.loom=true
 cfg.goal=[0,0,0]
}
export const moveThreads=(cfg,pos,key,step)=>pos.map((v,i)=>(v+4+cfg.weave[key][i]*step)%4)

// Une aide facultative d’un seul geste, recalculée après chaque mouvement.
export function threadHint(cfg,pos){
 const queue=[{pos}],seen=new Set([String(pos)])
 for(const current of queue){
  for(const key of [0,1,2])for(const step of [1,-1]){
   const next=moveThreads(cfg,current.pos,key,step)
   if(seen.has(String(next)))continue
   const first=current.first||{key,step}
   if(next.every(v=>v===0))return 'Tire le fil du '+['haut','milieu','bas'][first.key]+' d’un cran vers la '+(first.step>0?'droite.':'gauche.')
   seen.add(String(next));queue.push({pos:next,first})
  }
 }
}
