// Les positions sont celles des pièces physiques, conservées dans le livre de chaque île.
import {looms,moveThreads} from './looms.js'
export const locks={
 ...looms,
 4:{
  name:'Le cœur des marées',color:'#61e4e6',start:[1,3,2],goal:[0,0,0],
  seals:['La source','Le chenal','La cloche'],
  keys:['Grand anneau','Anneau médian','Petit anneau'],
  task:'Conduis l’eau de la perle du haut jusqu’au cœur du coquillage.',
  guide:'Touche un anneau pour le tourner d’un quart de tour. Suis le filet d’eau.',
  hint:'Commence à l’extérieur. Quand un canal se remplit, passe à l’anneau suivant.',
  tale:'Le fondeur a gravé une source dans le couvercle. « Laisse la mer entrer par la perle. Quand elle touchera le centre, tu entendras la première cloche. »',
  result:'La cloche du petit mousse répond à la mer.'
 },
 5:{
  name:'Le crabe des salines',color:'#ffad72',start:[6,0,0],goal:[1,3,2],
  seals:['La grève','Le verger','La rigole'],keys:['Gauche → milieu','Milieu → droite','Droite → gauche'],
  task:'Répartis les six gouttes entre les bassins, sous les traits d’or.',
  guide:'Touche un bassin pour envoyer une goutte au suivant. Le dernier renvoie au premier.',
  hint:'Laisse une goutte à gauche, trois au milieu et deux à droite.',
  tale:'Le crabe a rayé trois traits sur le verre. « Ma part, une goutte. Pour la marmite, trois. Et les deux autres pour le cuisinier. Il a toujours soif. »',
  result:'Monsieur Pince referme sa pince sur la toute dernière goutte.'
 },
 6:{
  name:'L’oiseau des quatre vents',color:'#b8e4ae',start:[1,2,1],goal:[0,0,0],
  seals:['La plume','Le courant','La voile'],keys:['Aile gauche','Gouvernail','Aile droite'],
  task:'Oriente les trois flèches vers le haut, face au vent.',
  guide:'Chaque roue entraîne aussi sa voisine de droite. La dernière entraîne la première.',
  hint:'Depuis le départ, touche une fois la roue de gauche, une fois celle du milieu et deux fois celle de droite.',
  tale:'« Les oiseaux se relaient en tête du vol », dit Yuna. Sur le coffret, chaque aile entraînait la suivante. Trois becs contre le vent, et le navire repartirait.',
  result:'L’oiseau déploie ses ailes. Les voiles du ciel se gonflent.'
 },
 7:{
  name:'La baleine cartographe',color:'#c6baff',start:[0,1,3],goal:[3,2,4],
  seals:['La vague','La lettre','Le miroir'],keys:['Étoile du soir','Étoile polaire','Étoile de l’aube'],
  task:'Fais coïncider les trois étoiles blanches avec la route d’or.',
  guide:'Fais glisser chaque étoile vers le haut ou le bas. Une touche la fait monter d’un cran.',
  hint:'Compte les crans depuis le bas, départ compris. Vise le quatrième, le troisième puis le cinquième.',
  tale:'Iris retourna la plaque devant une lampe. Trois trous laissèrent passer le soleil. « Voilà la route. Fais glisser les étoiles dans la lumière. »',
  result:'La baleine souffle une traînée d’étoiles sur la prochaine carte.'
 }
}
export const matches=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
export const awakened=b=>!b.lock||b.lock.open
export function readLock(id,raw,n){
 const {start,goal}=locks[id]
 // Avant la V4.18, une collection complète donnait immédiatement droit au monument.
 if(raw===undefined){
  const legacy=n===3&&!locks[id].loom
  return {pos:[...(legacy?goal:start)],open:legacy}
 }
 const {pos,open}=raw||{}
 const max=id===5?6:id===7?4:3
 if(!Array.isArray(pos)||pos.length!==3||!pos.every(v=>Number.isInteger(v)&&v>=0&&v<=max)||
   id===5&&pos.reduce((a,b)=>a+b)!==6||open!==matches(pos,goal)||n<3&&!matches(pos,start))throw Error('Coffret invalide')
 return {pos:[...pos],open}
}
export function moveLock(id,pos,key,step=1){
 const next=pos.slice(),other=(key+1)%3
 if(![0,1,2].includes(key)||![1,-1].includes(step))return next
 if(looms[id])return moveThreads(looms[id],pos,key,step)
 if(id===5){
  if(next[key]){next[key]--;next[other]++}
 }else{
  const size=id===7?5:4
  next[key]=(next[key]+size+step)%size
  if(id===6)next[other]=(next[other]+4+step)%4
 }
 return next
}
