// Les premières poses couvrent les trois accords du métier, même sur une
// île neuve. Le reste de chaque file est tiré avec la graine de l’île.
export const highSails={
 8:{
  story:'seliane',seed:8110,seasonLength:13,
  start:['hamlet','meadow','water'],
  opening:['forest','hamlet','rock','water','orchard','field','sand','meadow','forest','hamlet','marsh','orchard','rock'],
  weights:{meadow:13,forest:17,field:9,hamlet:15,orchard:16,water:12,marsh:6,rock:7,sand:5},
  localBonus:{tile:'orchard',pair:['forest','hamlet'],label:'courrier',pts:3},
  intention:'Place un bosquet de cerisiers entre une bambouseraie et un village suspendu pour gagner 3 points de courrier.',
  pair:['orchard','hamlet'],crop:['forest','water','meadow'],
  patterns:[['forest','hamlet'],['water','rock'],['orchard','meadow']],
  endings:['orchard','forest','hamlet']
 },
 9:{
  story:'hautesronces',seed:9104,seasonLength:13,
  start:['hamlet','rock','meadow'],
  opening:['field','forest','water','rock','hamlet','marsh','sand','rock','meadow','forest','orchard','water','field'],
  weights:{meadow:10,forest:17,field:8,hamlet:11,orchard:6,water:18,marsh:5,rock:21,sand:4},
  localBonus:{tile:'rock',pair:['water','hamlet'],label:'ascension',pts:4},
  intention:'Place un pic de jade contre un village suspendu et un bassin de montagne pour gagner 4 points d’ascension.',
  pair:['forest','rock'],crop:['rock','forest','water'],
  patterns:[['field','meadow'],['rock','field'],['water','rock']],
  endings:['rock','water','forest']
 },
 10:{
  story:'miralys',seed:10117,seasonLength:14,
  start:['hamlet','water','field'],
  opening:['forest','sand','hamlet','orchard','field','marsh','water','meadow','rock','forest','hamlet','sand','meadow','orchard'],
  weights:{meadow:16,forest:14,field:9,hamlet:18,orchard:11,water:11,marsh:12,rock:4,sand:5},
  localBonus:{tile:'hamlet',pair:['marsh','forest'],label:'confidence',pts:4},
  intention:'Place un village suspendu entre un étang aux lotus et une bambouseraie pour gagner 4 points de confidence.',
  pair:['marsh','hamlet'],crop:['meadow','orchard','hamlet'],
  patterns:[['forest','water'],['orchard','hamlet'],['marsh','sand']],
  endings:['hamlet','meadow','marsh']
 },
 11:{
  story:'oreane',seed:11027,seasonLength:14,
  start:['hamlet','forest','water'],
  opening:['orchard','field','hamlet','meadow','rock','water','marsh','forest','rock','orchard','sand','water','meadow','hamlet'],
  weights:{meadow:12,forest:10,field:15,hamlet:12,orchard:17,water:16,marsh:6,rock:8,sand:4},
  localBonus:{tile:'water',pair:['field','orchard'],label:'retrouvailles',pts:4},
  intention:'Place un bassin de montagne entre une rizière et un bosquet de cerisiers pour gagner 4 points de retrouvailles.',
  pair:['field','water'],crop:['orchard','meadow','field'],
  patterns:[['orchard','forest'],['hamlet','field'],['rock','meadow']],
  endings:['orchard','field','water']
 },
 12:{
  story:'celesteve',seed:12046,seasonLength:15,
  start:['hamlet','rock','sand'],
  opening:['marsh','forest','water','hamlet','field','orchard','meadow','forest','rock','water','sand','hamlet','meadow','field','marsh'],
  weights:{meadow:11,forest:15,field:10,hamlet:15,orchard:8,water:13,marsh:8,rock:15,sand:5},
  localBonus:{tile:'forest',pair:['rock','water'],label:'mémoire',pts:4},
  intention:'Plante une bambouseraie entre un pic de jade et un bassin de montagne pour gagner 4 points de mémoire.',
  pair:['water','marsh'],crop:['marsh','forest','rock'],
  patterns:[['marsh','sand'],['water','forest'],['rock','orchard']],
  endings:['forest','rock','hamlet']
 }
}
