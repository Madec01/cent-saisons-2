// Le numéro d’un feuillet est celui de l’île. La première page appartient au village.
export const pages=[
 ['Le premier trait','Je dessine la mer depuis quinze ans. La semaine dernière, ma fille m’a demandé de lui dessiner une côte. Je lui ai fait celle d’un navire.','Cette nuit, l’orage a fendu le ponton de notre arbre. Une de ses racines brille sous l’eau. Elle pointe au nord. J’ai promis à la petite de lui rapporter un autre dessin.'],
 ['Les racines sous la mer','Ce matin j’ai plongé sous Brindelune. Les racines du chêne enserrent chaque roche comme les doigts d’une main. Elles portent le village, les prés, jusqu’au moulin.','J’ai lâché mon plomb de sonde. Il est tombé longtemps, longtemps. Sous les racines, il n’y a que la mer.'],
 ['La dernière marche','Une femme du convoi m’a décrit les trois marches où sa mère lavait le linge. À la troisième, une pierre a percé l’eau. « Attention, elle glisse ! »','Sous mon pied, la mousse était déjà là. Le souvenir avait nourri une racine, la racine avait soulevé la pierre.'],
 ['Le jardin des quatre temps','Au printemps, Berthe se rappelle où elle a caché ses haricots. En été, ses petits les mangent sur pied. En automne, elle leur apprend à choisir ceux qu’on gardera.','Et l’hiver ? Berthe a posé ma main sur la terre tiède. « À présent, c’est l’arbre qui s’en souvient pour nous. »'],
 ['La veilleuse','Nous avons remonté une lanterne dans le filet à crevettes. Cent ans sous l’eau et elle brûle encore. Ni mèche ni huile. Une larme de résine argentée, prise dans le verre.','À son bord, deux petites dents de lait. La veilleuse d’un enfant.'],
 ['Le remède de Selbrune','Dans les tiroirs de la pharmacie, des centaines de minuscules enveloppes. Une feuille de saule dans chacune. La plus ancienne porte la fièvre d’une petite fille, notée heure par heure.','La dernière ligne court de travers. « Elle a voulu tenir la plume elle-même. »'],
 ['Ce que garde le cuivre','En soulevant un loquet j’ai senti, très distinctement, la main de mon père sur ma nuque. Puis une odeur de pain chaud. Mon père était pêcheur.','Sous le couvercle, un artisan avait gravé ces mots. « Premier matin de mon fils au fournil. Pour lui, quand je serai vieux. »'],
 ['Le bois des immortels','Le quai de fer est tombé en poussière. Ses pieux de bois sont intacts. Dans la capitainerie, une gravure montre cent bateaux chargés de troncs argentés.','Derrière les bateaux, des collines nues. J’ai retourné la gravure. Au dos, les mêmes collines, autrefois. Il y avait une forêt.'],
 ['Des fils dans le ciel','Lin a noué un fil à la branche la plus basse du cerisier. Il s’est tendu tout seul vers le large. La nuit venue, mille fils semblables se sont allumés au-dessus des voiles.','J’ai reconnu dans leur dessin les routes de mon atlas.'],
 ['Les arbres frères','Jori m’a fait poser l’oreille contre un tronc. Deux coups brefs, un long. J’ai entendu ce battement sous le chêne de Brindelune.','Le temps de le dessiner, une feuille de saule a poussé sur le cerisier. Une seule. Comme une lettre arrivée chez un frère.'],
 ['La première racine','Dans un rouleau de soie, j’ai trouvé le portrait du Grand Arbre. Il m’a fallu dérouler toute la pièce sur le quai pour voir la première branche.','Un fil part de chacun de ses enfants. En remontant ces fils du doigt, on arrive toujours au même cœur.'],
 ['À la saison des graines','Sana m’a montré une fleur brodée de fil d’or. Sous un pli, un fruit. À l’intérieur, des graines si petites qu’une goutte de pluie peut en porter trois.','Le vent et l’eau les distribuaient aux îles. La dernière revenait au pied du Grand Arbre.'],
 ['Cent Saisons','J’ai compté les nœuds entre deux fleurs de la tapisserie. Cent. Vingt-cinq printemps, vingt-cinq étés, autant d’automnes et d’hivers.','À chaque centième saison, la dernière graine renouvelait le cœur du Grand Arbre. Après la dernière fleur, il y a cent nœuds de plus. Puis cent autres. Et toujours pas de fleur.']
]
export const messages=['Vers le nord','Sous le chêne…','Trois marches','L’hiver veille','Encore allumée','Une feuille suffit','La main du père','Où est la forêt ?','Un fil tendu','Le même cœur','À la source','Une seule fleur','Cent nœuds']
export function sheets(memories){
 return pages.flatMap((_,i)=>!i||memories[i]?[i]:[])
}
// Petites gravures à la plume, sur le papier et dans les marges du journal.
const drawings=[
 'M5 30Q25 37 44 29L36 38H13ZM24 30V4L8 25H24M27 8L40 25H27M6 41Q14 39 22 41T42 40',
 'M23 23L24 9M24 18L14 12M24 15L33 8M14 20Q0 18 10 10Q10 3 19 5Q25 -2 32 6Q42 3 40 14Q46 21 29 20M4 23Q22 21 44 23L37 29Q23 34 10 29ZM23 21Q19 37 7 36M24 23Q26 37 41 36M22 30L15 41M27 32L32 40',
 'M5 35H20V28H33V21H43L30 14H20V20H10V26H4ZM4 26L20 28M10 20L33 21M20 14L33 21M8 39Q14 36 25 39T43 37',
 'M22 35Q2 21 15 13L39 4Q40 30 22 35M11 42L34 11M22 30L19 19M25 25L34 22M29 19V12',
 'M17 11Q16 0 24 2Q32 0 31 11M11 15L17 10H31L37 15L34 33L38 38H10L14 33ZM11 15H37M14 33H34M25 19Q15 31 24 31T25 19M6 19L2 17M42 20L46 18',
 'M13 21H34L29 37H18ZM16 25L12 12M29 21L39 7Q41 3 44 7L35 25M12 12Q16 3 29 3Q27 14 12 12Q0 13 4 4Q11 4 12 12M14 39H34',
 'M6 22L5 10Q24 1 43 10V32L22 40L6 33ZM6 22L23 27L43 20M23 27V39M15 7Q21 5 23 14L23 27M5 10L23 14L43 10M29 25L33 24V31L29 32Z',
 'M6 30L42 28L35 36L12 37ZM24 25V3L9 19H24M26 6L39 18H26M12 23H36V27H12ZM2 41Q12 38 20 41T45 40',
 'M6 31L32 4L42 9L17 37ZM12 26L23 31M26 10L36 15M12 33C30 46 48 30 38 22S1 6 8 19',
 'M14 34V14M4 23L14 5L24 23ZM34 35V12M29 25Q14 20 26 10Q35 1 41 13Q49 22 37 25M4 38Q14 29 24 37Q35 30 44 38',
 'M3 38Q19 35 20 27L17 4M44 38Q30 34 28 27L31 5M18 18L4 10M30 14L42 5M24 3V24L17 38M27 32L33 40M9 34L14 38',
 'M24 22C0 16 24 -8 25 18C36 -4 52 21 27 21C51 28 27 43 25 24C15 45 0 26 22 22C3 23 1 6 24 22ZM25 24Q30 31 19 42',
 'M8 5H40V37H8ZM12 3V41M18 3V41M30 3V41M36 3V41M5 10H43M5 33H43M24 32V13M16 23L24 12L33 23M14 28L24 18L35 28'
]
export function sketch(i){
 return '<svg viewBox="0 0 48 45" width="56" height="46" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="'+drawings[i]+'"/></svg>'
}
