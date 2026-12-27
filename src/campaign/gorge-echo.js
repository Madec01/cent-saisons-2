// Les trois pierres résonnent dans l’ordre des silhouettes gravées.
// Un retour à la première pierre garde l’amorce de la phrase suivante.
export const echoes={}
const paths=[[0,1,2],[1,2,0,1],[2,0,2,1],[1,0,2,2,1],[2,1,2,0,1],[0,2,1,0,1,2]]
const names=['Le souffle du défilé','La ronde du vent','Le pas des dunes','Le relais des lanternes','La source cachée','Le premier rayon']
for(const [i,sequence] of paths.entries()){
 echoes[i+13]={
  echo:true,name:names[i],color:'#ffc77f',keys:['Onde','Feu','Nuit'],seals:['La pierre de l’onde','La pierre du feu','La pierre de nuit'],
  solution:sequence,sequence,start:[0],goal:[sequence.length],
  task:'Touche les pierres dans l’ordre gravé, de gauche à droite. Un, deux ou trois points distinguent les pierres.',
  guide:'Un point pour Onde, deux pour Feu, trois pour Nuit. Une erreur permet de reprendre la phrase.',
  tale:'Le relief garde les sons. Réveille les trois pierres, puis retrouve leurs échos dans le Livre.',
  result:['Le vent retrouve ses tuyaux et la vallée respire.','Les ailes retrouvent le vent du large.','Un premier grain tombe. Les pas reparaissent.','Une lumière répond enfin depuis l’autre rive.','Quelque chose remue sous la roche. L’eau remonte.','Le cercle de cuivre attrape le premier rayon.'][i]
 }
}
export function echoTurn(cfg,pos,key){
 const n=pos[0]
 if(n===cfg.goal[0])return pos
 return [cfg.sequence[n]===key?n+1:Number(cfg.sequence[0]===key)]
}
