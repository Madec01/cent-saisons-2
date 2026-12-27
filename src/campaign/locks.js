// Un sceau d’Opale correspond à son propre coffre. Le rang suit l’ordre des
// objets du récit, même si on découvre les trois agencements dans le désordre.
import {echoes,echoTurn} from './gorge-echo.js'
import {looms,moveThreads} from './looms.js'
export const matches=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
export const awakened=b=>!b.lock||b.lock.open
const axes=['Gauche','Milieu','Droite']
function rings(name,start,goal,side){
 return {kind:'rings',name,start,goal,keys:['Grand','Médian','Petit'],
  task:'Conduis l’eau de la perle '+side+' au cœur du coquillage.',
  guide:'Tourne les anneaux. Un sillon se remplit quand il rejoint la source.'}
}
function tide(name,start,goal){
 return {kind:'tide',name,start,goal,keys:['Gauche → milieu','Milieu → droite','Droite → gauche'],
  task:'Répartis les six gouttes entre les bassins, jusqu’aux traits d’or.',
  guide:'Touche une écluse pour offrir une goutte au bassin suivant. Le dernier alimente le premier.'}
}
function gears(name,start,goal,sign){
 return {kind:'gears',name,start,goal,keys:axes,sign,
  task:'Oriente chaque aiguille vers son étoile dorée.',
  guide:sign<0?'La roue gauche entraîne le milieu en sens inverse. Le milieu agit sur la droite. La droite est libre.':'Chaque roue entraîne la suivante. Celle de droite entraîne la gauche.'}
}
function compass(name,start,goal){
 return {kind:'compass',name,start,goal,keys:['Ponant','Pôle','Levant'],
  task:'Ajuste les trois étoiles blanches sur la route dorée.',
  guide:'Glisse les étoiles sur les rails de la boussole. Une touche fait monter d’un cran.'}
}
function bells(name,sequence){
 return {kind:'bells',name,start:[0],goal:[sequence.length],keys:['Grave','Claire','Aiguë'],sequence,
  task:'Rejoue l’appel des marins sur les cloches de bronze.',
  guide:'Suis les perles de gauche à droite. Les points indiquent quelle cloche frapper. Une fausse note relance la phrase.'}
}
function mosaic(name,steps){
 const goal=[1,2,3,4,5,0]
 const cfg={kind:'mosaic',name,goal,keys:['I','II','III','IV','V'],
  task:'Recompose la coquille de nacre, du premier au cinquième éclat.',
  guide:'Glisse une plaque dans la case vide. Compte les points. En haut 1, 2, 3 et en bas 4, 5 à gauche.'}
 cfg.start=steps.reduce((p,n)=>turn(cfg,p,n-1),goal)
 return cfg
}
export const locks={
 ...looms,...echoes,
 4:{
  name:'Le cœur des marées',color:'#61e4e6',seals:['La source','Le chenal','La cloche'],
  tale:'Le fondeur avait caché dans trois coffres le plan du carillon. Chaque apprenti ne connaissait qu’une partie du secret.',
  result:'La cloche du petit mousse répond à la mer.',
  chests:[
   rings('La source du fondeur',[1,3,2],[0,0,0],'du haut'),
   mosaic('La coquille brisée',[5,2,1,4,2,5,3,1]),
   bells('Le quart de brume',[0,2,1,0])
  ]
 },
 5:{
  name:'Le crabe des salines',color:'#ffad72',seals:['La grève','Le verger','La rigole'],
  tale:'Pour mettre sa girouette à l’abri des voleurs, Monsieur Pince l’avait divisée en trois. Il était le seul à avoir oublié les cachettes.',
  result:'Monsieur Pince referme sa pince sur la toute dernière goutte.',
  chests:[
   tide('Les bassins du crabe',[6,0,0],[1,3,2]),
   gears('Les pinces jumelles',[3,0,3],[1,3,2],-1),
   rings('La vanne du verger',[2,3,0],[1,1,1],'de droite')
  ]
 },
 6:{
  name:'L’oiseau des quatre vents',color:'#b8e4ae',seals:['La plume','Le courant','La voile'],
  tale:'« Les oiseaux se relaient en tête du vol », disait Yuna. Chaque messager avait porté un morceau du sémaphore dans un coffre de cuivre.',
  result:'L’oiseau déploie ses ailes. Les voiles du ciel se gonflent.',
  chests:[
   gears('Les ailes du vent',[1,2,1],[0,0,0],1),
   compass('La route du levant',[0,2,1],[2,4,0]),
   bells('Le salut de la vigie',[2,1,0,1,2,0])
  ]
 },
 7:{
  name:'La baleine cartographe',color:'#c6baff',seals:['La vague','La lettre','Le miroir'],
  tale:'Au verso de la carte, Iris trouva trois cachets. Une même étoile fendue en trois. De chaque morceau sortait un filet d’encre.',
  result:'La baleine souffle une traînée d’étoiles sur la prochaine carte.',
  chests:[
   compass('La baleine cartographe',[0,1,3],[3,2,4]),
   mosaic('Le miroir de nacre',[3,2,5,4,1,5,2,3,4,2,5,1]),
   tide('L’encre des marées',[0,5,1],[3,1,2])
  ]
 }
}

export function turn(cfg,pos,key,step=1){
 const next=pos.slice()
 if(!Number.isInteger(key)||key<0||key>=cfg.keys.length||![1,-1].includes(step))return next
 if(cfg.echo)return echoTurn(cfg,pos,key)
 if(cfg.loom)return moveThreads(cfg,pos,key,step)
 const other=(key+1)%3
 if(cfg.kind==='tide'){
  if(next[key]){next[key]--;next[other]++}
 }else if(cfg.kind==='bells'){
  next[0]=cfg.sequence[pos[0]]===key?pos[0]+1:0
 }else if(cfg.kind==='mosaic'){
  const i=pos.indexOf(key+1),empty=pos.indexOf(0)
  if(Math.abs(i%3-empty%3)+Math.abs(Math.floor(i/3)-Math.floor(empty/3))===1){
   next[i]=0;next[empty]=key+1
  }
 }else{
  const size=cfg.kind==='compass'?5:4
  next[key]=(next[key]+size+step)%size
  if(cfg.kind==='gears'&&(cfg.sign>0||key<2))next[other]=(next[other]+4+cfg.sign*step)%4
 }
 return next
}

// Entrées atteignables avec le seul bouton de chaque pièce. On mémorise le
// premier coup de chaque chemin vers la solution pour l’indice facultatif.
const paths=new WeakMap()
function routes(cfg){
 if(paths.has(cfg))return paths.get(cfg)
 const queue=[cfg.goal],map=new Map([[String(cfg.goal),null]])
 for(const pos of queue){
  for(let key=0;key<cfg.keys.length;key++){
   let prev
   if(cfg.kind==='tide'){
    const other=(key+1)%3
    if(!pos[other])continue
    prev=pos.slice();prev[other]--;prev[key]++
   }else if(cfg.kind==='bells'){
    if(cfg.sequence[pos[0]-1]!==key)continue
    prev=[pos[0]-1]
   }else prev=turn(cfg,pos,key,-1)
   if(map.has(String(prev)))continue
   map.set(String(prev),key);queue.push(prev)
  }
 }
 paths.set(cfg,map)
 return map
}
export const nextKey=(cfg,pos)=>routes(cfg).get(String(pos))
export function solved(id,lock,slot){
 const pos=lock?.pieces?.[slot]
 return !!pos&&matches(pos,locks[id].chests[slot].goal)
}
export const fragmentCount=(id,lock)=>[0,1,2].filter(i=>solved(id,lock,i)).length
function valid(cfg,pos){
 return Array.isArray(pos)&&pos.length===cfg.start.length&&pos.every(Number.isInteger)&&
  (cfg.echo?pos[0]>=0&&pos[0]<=cfg.goal[0]:cfg.loom?pos.every(n=>n>=0&&n<=3):routes(cfg).has(String(pos)))
}
export function readLock(id,raw,n,known=[true,true,true]){
 const cfg=locks[id]
 const invalid=()=>{throw Error('Coffret invalide')}
 if(cfg.loom||cfg.echo){
  if(raw===undefined)return {pos:cfg.start.slice(),open:false}
  const {pos,open}=raw||{}
  if(!valid(cfg,pos)||open!==matches(pos,cfg.goal)||n<3&&!matches(pos,cfg.start))invalid()
  return {pos:pos.slice(),open}
 }
 const {chests}=cfg
 // null = pas encore ramassé. Une position conserve chaque geste et vaut
 // fragment dès que la serrure est résolue. Le journal conserve la découverte.
 if(raw?.pieces!==undefined){
  if(!Array.isArray(raw.pieces)||raw.pieces.length!==3)invalid()
  const pieces=raw.pieces.map((pos,i)=>{
   if(pos===null)return null
   if(!known[i]||!valid(chests[i],pos))invalid()
   return pos.slice()
  })
  const open=pieces.every((p,i)=>p&&matches(p,chests[i].goal))
  if(raw.open!==open||open&&n!==3)invalid()
  return {pieces,open}
 }
 // V4.18 à V4.29, le premier mécanisme était commun aux trois sceaux.
 // Un monument déjà acquis reste acquis, même avant la V4.18.
 const first=chests[0]
 if(raw!==undefined&&(!valid(first,raw?.pos)||raw.open!==matches(raw.pos,first.goal)||n<3&&!matches(raw.pos,first.start)))invalid()
 const open=n===3&&(raw===undefined||raw.open)
 const pieces=chests.map((c,i)=>open?c.goal.slice():i===0&&n===3&&!matches(raw.pos,first.start)?raw.pos.slice():null)
 return {pieces,open}
}
export const moveLock=(id,pos,key,step=1)=>turn(locks[id],pos,key,step)
