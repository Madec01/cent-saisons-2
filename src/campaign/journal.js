// Le numéro d’un feuillet est celui de l’île. La première page raconte la rencontre.
export const pages=[
 ['Les dernières graines','Nous autres Sylvènes vivons au rythme du Grand Arbre. Quand son cœur ralentit, le nôtre aussi. Voilà pourquoi, il y a dix ans, nous avons quitté le village flottant.','Sur ce qui reste de son île, il m’a confié ses dernières graines. Une pour un bois, une autre pour un champ… À moi de trouver où les semer pour que chaque arbre du Souvenir puisse à nouveau porter son île.'],
 ['Ce qui nous porte',
  'J’ai plongé sous Brindelune. Mon plomb de sonde a filé jusqu’au bout de la corde. Il n’a pas touché le fond.',
  'Au-dessus de moi, les racines du chêne serraient la terre entre leurs doigts.',
  'Chaque fois que les enfants criaient le nom de leur île, elles se resserraient un peu.'],
 ['Un seul cœur',
  'À Rocambre, j’ai posé l’oreille contre le tronc. Deux coups brefs, un long. Le même battement qu’à Brindelune.',
  'Sous l’écorce, un fil de lumière partait vers le large. Sur ma carte, tous les fils se rejoignent.',
  'J’ai reconnu le rocher où le Grand Arbre m’a confié ses graines. Sa lumière voyage jusque sous nos pieds.'],
 ['La centième saison',
  'À Plumepré, une broderie garde le compte. Cent saisons pour que le Grand Arbre refasse ses forces et porte un seul fruit, le fruit du Souvenir.',
  'L’automne confiait ses graines au vent. La neige les couvait. La pluie du printemps les ouvrait.',
  'L’été, la sève circulait de nouveau entre le Grand Arbre et les arbres des îles.'],
 ['La première planche',
  'À Portécume, un berceau a survécu au naufrage. Il sent encore le bois frais.',
  'Une inscription sous le matelas raconte sa naissance. On l’a taillé dans une branche du saule tombée un soir d’orage.',
  'Ce bois ne pourrissait jamais. Combien de marins aurait-il sauvés ? Je crois que j’aurais pris la hache, moi aussi.'],
 ['Le prix des fleurs',
  'À Selbrune, une feuille de saule calmait la fièvre. Une fleur rendait le sommeil. Au début, on ne cueillait que le nécessaire.',
  'Puis j’ai trouvé les carnets des marchands. Les feuilles se vendaient au poids, les fleurs par charretées.',
  'À la dernière page, on proposait le Grand Arbre à la découpe.'],
 ['Un hiver de trop',
  'Dans le registre d’Hautvent, la centième saison tient en trois mots. « Toujours aucun fruit. »',
  'Un jardinier avait recousu l’écorce du Grand Arbre avec du fil de voile. Il a attendu un printemps de plus, puis dix.',
  'Quand la dernière branche a séché, les fils de lumière se sont éteints sous la mer.'],
 ['La première île',
  'Depuis le phare d’Encremer, on voyait autrefois une petite île. Son gardien en a dessiné la chute.',
  'Le matin, les racines de son arbre se sont ouvertes. À midi, la mer est entrée dans les maisons.',
  'Le soir, il ne restait qu’une cloche. Le gardien a continué de la dessiner longtemps après.'],
 ['Les nuits sans rivages',
  'J’ai déroulé les appels de détresse conservés à Séliane. Le premier demande deux canots. Le suivant, tout ce qui flotte.',
  'Privés de la force du Grand Arbre, les arbres du Souvenir lâchaient prise, île après île.',
  'Au dos du dernier appel, une enfant avait dessiné sa maison. Avec des rames.'],
 ['La rue des amarres',
  'À Hautes-Ronces, j’ai reconnu le nom de ma rue. Chez nous, elle est faite de cordages, de ponts et de coques cousues ensemble.',
  'Les rescapés avaient amarré leurs barques dans l’ordre exact de leurs maisons.',
  'Même en pleine mer, on pouvait encore frapper à la porte de son voisin.'],
 ['La marche manquante',
  'Sur le quai de Miralys, une vieille femme m’a décrit les trois marches où sa mère lavait le linge. Je n’en voyais que deux.',
  '« Sur la troisième, attention, on glisse. » Sous son pied, la mer a verdi.',
  'Une racine venait de soulever une pierre. Je me suis assis dessus. La mousse était douce.'],
 ['La part de chacun',
  'J’ai demandé aux gens d’Oréane de me décrire le verger disparu. L’un se rappelait les prunes. Une autre, la balançoire.',
  'À chaque souvenir partagé, une racine prenait appui sur la précédente.',
  'J’ai enfin compris pourquoi les îles tiennent. Les arbres portent la terre. Et nos souvenirs donnent aux arbres la force de la porter.'],
 ['Deux coups brefs',
  'Cette nuit, à Célestève, le fil du cerisier s’est rallumé. La lumière courait vers le large. Pour la première fois, elle partait de nous.',
  'J’ai attendu, la main contre le tronc. À l’aube, quelque chose a répondu.',
  'Deux coups brefs. Un long. Quelque part, sous la mer, le cœur du Grand Arbre bat encore.']
]
export const messages=['Les dernières graines','Sous le chêne','Un seul cœur','Cent saisons','Le berceau','Les marchands','Sans fruit','La cloche','Les secours','Les amarres','Trois marches','Le verger','Un battement']
export function sheets(memories){
 return pages.flatMap((_,i)=>!i||memories[i]?[i]:[])
}
// Petites gravures à la plume, sur le papier et dans les marges du journal.
const drawings=[
 'M5 30Q25 37 44 29L36 38H13ZM24 30V4L8 25H24M27 8L40 25H27M6 41Q14 39 22 41T42 40',
 'M23 23L24 9M24 18L14 12M24 15L33 8M14 20Q0 18 10 10Q10 3 19 5Q25 -2 32 6Q42 3 40 14Q46 21 29 20M4 23Q22 21 44 23L37 29Q23 34 10 29ZM23 21Q19 37 7 36M24 23Q26 37 41 36M22 30L15 41M27 32L32 40',
 'M3 38Q19 35 20 27L17 4M44 38Q30 34 28 27L31 5M18 18L4 10M30 14L42 5M24 3V24L17 38M27 32L33 40M9 34L14 38',
 'M24 13Q7 7 11 25Q17 46 25 39Q34 41 39 23Q41 8 24 13ZM24 15L22 5M24 10Q25 2 38 3Q35 12 24 10M17 29L21 33',
 'M6 22Q20 9 42 21L37 31H12ZM17 14Q13 3 7 14L6 22M10 31Q21 39 39 32M6 34Q25 45 42 34M32 23L32 27M26 23L26 27',
 'M13 21H34L29 37H18ZM16 25L12 12M29 21L39 7Q41 3 44 7L35 25M12 12Q16 3 29 3Q27 14 12 12Q0 13 4 4Q11 4 12 12M14 39H34',
 'M8 36Q21 32 19 21L16 6M39 36Q30 34 29 24L33 4M19 19L6 12M31 13L44 5M27 27L22 24M22 19L27 22M22 13L27 16M14 39H38',
 'M7 31Q15 27 14 18Q14 7 24 7Q34 7 34 19Q32 26 41 31ZM20 32Q24 40 28 32M8 39Q15 37 25 39T43 38M22 7V3H26V7M14 24H34',
 'M5 38Q19 27 15 21Q8 15 6 22Q8 8 25 14Q32 16 34 28Q38 33 44 31M26 11L32 3L30 12L37 9L31 19M3 42Q22 38 42 41',
 'M2 28H23L18 36H7ZM6 28V18L13 12L20 18V28M25 25H46L40 33H30ZM30 25V17L36 11L42 17V25M19 20Q24 24 30 20M3 40Q14 38 24 40T44 39',
 'M5 35H20V28H33V21H43L30 14H20V20H10V26H4ZM4 26L20 28M10 20L33 21M20 14L33 21M8 39Q14 36 25 39T43 37',
 'M24 22C0 16 24 -8 25 18C36 -4 52 21 27 21C51 28 27 43 25 24C15 45 0 26 22 22C3 23 1 6 24 22ZM25 24Q30 31 19 42',
 'M8 5H40V37H8ZM12 3V41M18 3V41M30 3V41M36 3V41M5 10H43M5 33H43M24 32V13M16 23L24 12L33 23M14 28L24 18L35 28'
]
export function sketch(i){
 return '<svg viewBox="0 0 48 45" width="56" height="46" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="'+drawings[i]+'"/></svg>'
}
