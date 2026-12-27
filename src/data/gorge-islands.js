// Les premières graines permettent toujours d’éveiller les trois pierres.
// Les saisons gardent quatre temps, leur durée varie avec le relief de l’île.
export const gorgeTerrain={rock:'Falaise d’ocre',forest:'Cédraie',hamlet:'Village de corniche',meadow:'Vallée fleurie',water:'Torrent',field:'Champ de safran',marsh:'Source',sand:'Grève de grès',orchard:'Abricotiers'}
export const gorgeIslands={
 13:{
  story:'rochebrune',seed:13360,seasonLength:8,
  start:['hamlet','rock'],sites:[[0,0],[-1,0]],
  opening:['water','meadow','forest','hamlet','sand','rock','field','forest','orchard','marsh','water','meadow'],
  weights:{meadow:10,forest:12,field:9,hamlet:14,orchard:7,water:17,marsh:6,rock:19,sand:6},
  localBonus:{tile:'water',pair:['rock','hamlet'],label:'écho',pts:4},
  intention:'Place un torrent contre une falaise et un village pour gagner 4 points d’écho.',
  pair:['water','rock'],crop:['meadow','forest','hamlet'],
  patterns:[['water','rock'],['forest','meadow'],['sand','hamlet']],
  endings:['rock','water','hamlet']
 },
 14:{
  story:'sureauvent',seed:14029,seasonLength:13,
  start:['hamlet','meadow','field'],sites:[[0,0],[0,-1],[0,1]],
  opening:['forest','orchard','hamlet','water','rock','field','meadow','sand','marsh','forest','orchard','field','water'],
  weights:{meadow:14,forest:16,field:12,hamlet:11,orchard:21,water:9,marsh:4,rock:9,sand:4},
  localBonus:{tile:'orchard',pair:['forest','field'],label:'abri',pts:4},
  intention:'Plante des abricotiers entre une cédraie et du safran pour gagner 4 points d’abri.',
  pair:['orchard','forest'],crop:['field','water','orchard'],
  patterns:[['orchard','hamlet'],['forest','field'],['water','rock']],
  endings:['orchard','forest','meadow']
 },
 15:{
  story:'sablune',seed:15062,seasonLength:6,
  start:['hamlet','sand','marsh'],sites:[[0,0],[1,0],[1,-1]],
  opening:['water','sand','orchard','hamlet','marsh','rock','field','meadow','forest','sand','forest'],
  weights:{meadow:11,forest:11,field:8,hamlet:13,orchard:7,water:13,marsh:13,rock:7,sand:17},
  localBonus:{tile:'sand',pair:['marsh','rock'],label:'empreinte',pts:4},
  intention:'Étends une grève contre une source et une falaise pour gagner 4 points d’empreinte.',
  pair:['sand','water'],crop:['marsh','meadow','forest'],
  patterns:[['sand','water'],['orchard','hamlet'],['rock','marsh']],
  endings:['sand','marsh','forest']
 },
 16:{
  story:'hautefaille',seed:16024,seasonLength:14,
  start:['hamlet','rock','rock','water'],sites:[[0,0],[-1,1],[1,-1],[0,1]],
  opening:['forest','hamlet','rock','meadow','marsh','field','water','sand','orchard','forest','hamlet','water','rock','field'],
  weights:{meadow:9,forest:16,field:10,hamlet:16,orchard:6,water:15,marsh:6,rock:18,sand:4},
  localBonus:{tile:'forest',pair:['water','rock'],label:'passerelle',pts:4},
  intention:'Plante une cédraie au bord d’un torrent et d’une falaise pour gagner 4 points de passerelle.',
  pair:['forest','rock'],crop:['rock','hamlet','field'],
  patterns:[['forest','rock'],['meadow','hamlet'],['field','marsh']],
  endings:['hamlet','forest','rock']
 },
 17:{
  story:'sorgeline',seed:17014,seasonLength:13,
  start:['hamlet','marsh'],sites:[[0,0],[1,-1]],
  opening:['field','water','marsh','orchard','forest','hamlet','rock','sand','meadow','field','marsh','water','hamlet'],
  weights:{meadow:9,forest:10,field:13,hamlet:11,orchard:9,water:18,marsh:16,rock:9,sand:5},
  localBonus:{tile:'marsh',pair:['water','field'],label:'résurgence',pts:4},
  intention:'Place une source entre un torrent et un champ de safran pour gagner 4 points de résurgence.',
  pair:['field','marsh'],crop:['water','orchard','meadow'],
  patterns:[['field','marsh'],['water','orchard'],['forest','sand']],
  endings:['water','field','marsh']
 },
 18:{
  story:'aubecreuse',seed:18017,seasonLength:15,
  start:['hamlet','meadow','rock','forest'],sites:[[0,0],[1,0],[1,-1],[-1,1]],
  opening:['orchard','water','rock','hamlet','meadow','forest','field','sand','marsh','rock','water','hamlet','forest','meadow','orchard'],
  weights:{meadow:15,forest:10,field:8,hamlet:15,orchard:10,water:13,marsh:6,rock:17,sand:6},
  localBonus:{tile:'meadow',pair:['rock','hamlet'],label:'premier rayon',pts:4},
  intention:'Ouvre une vallée fleurie entre une falaise et un village pour gagner 4 points de premier rayon.',
  pair:['orchard','meadow'],crop:['forest','rock','water'],
  patterns:[['orchard','meadow'],['water','forest'],['rock','sand']],
  endings:['meadow','rock','hamlet']
 }
}
