// Les dernières phrases des trois premiers chapitres sont aussi les indices du livre.
export const coastal={
 5:{
  title:'Le procès de la soupe',
  pages:[
   {at:0,name:'Du poivre, à la rigueur',text:[
    'À Selbrune, on pouvait rater son mariage, oublier le nom du maire ou perdre une barque aux cartes. Rater sa soupe le jour du concours entraînait des conséquences.',
    'Roz, neuf fois championne, goûta le contenu de sa marmite. De l’eau de vaisselle. Elle plongea la main dans le pot de sel. Vide. Du bout de la rue lui parvint un cri de désespoir, puis un deuxième, puis toute une gamme de gros mots.',
    'Il ne restait dans les salines qu’un crabe à moustaches, assis sur un petit tas blanc. « Je tiens à préciser que je suis le témoin. J’exige un avocat. »',
    'Roz lui apporta le dernier de la corbeille de fruits. Il en mangea la moitié avant de lui indiquer une piste de cristaux **sur la plage, au bord du marais**.'
   ]},
   {at:11,name:'Une affaire de taille',text:[
    'Le maire installa le tribunal sur le quai. Pour que Monsieur Pince puisse voir par-dessus la table, on l’assit sur le grand livre des lois. Il fallut donc juger de mémoire.',
    '« À quelle heure avez-vous vu le coupable ? » Le crabe écarta les pinces. « Cette taille-là. » On recommença. Même réponse. Roz s’aperçut que chacune de ses pattes dessinait un petit rond dans la farine du quai.',
    'Huit ronds. Le nombre exact de marmites inscrites cette année. La sienne, pour la première fois, avait un couvercle neuf. D’ailleurs, où était-il passé ?',
    'Un gamin affirma l’avoir vu courir **dans le verger contre les maisons du hameau**.'
   ]},
   {at:22,name:'Les cuisines désertent',text:[
    'Un pommier éternua. À ses pieds, la soupière du maire, pleine de poivre, se glissa sous la haie. Derrière elle, sept marmites avançaient sur leurs trois petits pieds de fonte, chacune coiffée de son couvercle. Elles emportaient tout le sel.',
    '« Du calme », cria le maire. Les marmites s’arrêtèrent. Il fit un pas. Elles reculèrent de trois. Il ôta son écharpe officielle. Elles applaudirent des couvercles.',
    'Monsieur Pince traduisit. Depuis quatre-vingts ans, on récompensait la meilleure cuisinière. Personne n’avait jamais pensé à féliciter la marmite.',
    'Une louche leva timidement son manche **dans un champ qui touche l’eau**.'
   ]},
   {at:33,name:'La neuvième candidate',text:[
    'Au fond de la louche reposait une petite casserole toute cabossée. Roz la reconnut. Elle y avait appris à faire chauffer du lait. La bosse de gauche datait du jour où le lait était monté plus vite qu’elle.',
    '« C’est toi qui leur as donné cette idée ? » La casserole se mit à bouillir de fierté. Elle voulait concourir. Avec les huit autres. Et choisir sa cuisinière.',
    'Le choix tomba sur le maire. Il pâlit. « Je ne sais même pas couper un poireau. » « Parfait, dit Roz. Vous allez apprendre à écouter. »'
   ]},
   {at:44,name:'À feu doux',text:[
    'Toute l’île se tut. Le maire prêta l’oreille. Un petit toc pour les oignons. Deux pour le beurre. Un long roulement de couvercle quand il voulut y mettre son écharpe en guise de bouquet garni.',
    'À midi, neuf soupes fumaient sur le quai. Il ne manquait que le sel. Les marmites avaient bien rapporté leurs sacs, mais ils étaient percés.',
    'Du haut de sa pile de lois, Monsieur Pince étendit les deux pinces. Sur les terres que tu avais relevées, une piste blanche s’allongeait à perte de vue.'
   ]}
  ],
  objects:[
   {id:'saltCup',name:'La salière à pattes',rule:'Réunis une plage et un marais.',hint:'La dernière pincée dort sur la grève des salines.',text:[
    'La salière avait deux pieds de plus que la table. De là, selon Roz, cette mauvaise habitude de toujours arriver la première au déjeuner.',
    'Sous le bouchon était gravé un minuscule plan du tribunal, avec une croix à la place du juge.'
   ]},
   {id:'lid',name:'Le couvercle en cavale',rule:'Réunis un verger et un hameau.',hint:'Quelque chose de cuivré roule sous les pommiers des maisons.',text:[
    'À l’intérieur, huit signatures et une empreinte de pince au bas d’une pétition. Roz lut la seule ligne que la vapeur avait épargnée.',
    '« Et nous demandons enfin le droit de refroidir avant la vaisselle. »'
   ]},
   {id:'ladle',name:'La louche à goûter',rule:'Réunis un champ et une tuile d’eau.',hint:'Un manche dépasse des cultures sur la berge.',text:[
    'Trois encoches indiquaient les doses pour une personne, pour une famille et pour le retour des pêcheurs.',
    'Une quatrième, bien au-dessus du bord, portait le nom de Roz.'
   ]}
  ],
  endings:[
   {id:'marsh',family:'marsh',label:'Marais',hint:'Étends les salines en reliant les marais.',name:'La fleur du tribunal',text:[
    'Les cristaux avaient regagné les marais. Il suffisait de tirer le râteau à soi pour cueillir une fine peau de sel. Le maire voulut essayer et tomba dedans.',
    'Sa moustache, délicatement givrée, assaisonna la petite casserole chaque fois qu’il se pencha pour la humer. La soupe remporta le concours à l’unanimité.',
    'Sur la photo officielle, on distingue très bien la gagnante. De son cuisinier, il ne reste que le bout du nez.'
   ]},
   {id:'orchard',family:'orchard',label:'Verger',hint:'Réunis les vergers pour que leurs branches se touchent.',name:'Des pommes à point',text:[
    'Dans le grand verger, chaque pomme portait un petit chapeau de sel. Roz en croqua une, se brûla les lèvres et partit en courant chercher du beurre.',
    'On servit neuf desserts ce midi-là. La petite casserole reçut le premier prix pour son caramel, ainsi qu’une lettre de protestation des huit autres candidates.',
    'Roz en fit encadrer la dernière phrase. « Avec un maire pareil, c’était du tout cuit. »'
   ]},
   {id:'water',family:'water',label:'Eau',hint:'Donne aux eaux de l’île le plus grand réseau.',name:'Le service à domicile',text:[
    'La piste s’arrêtait à la rivière. En aval, les anguilles passaient la tête hors de l’eau pour réclamer des croûtons. Le maire eut une idée.',
    'On vida les marmites dans neuf barques et on remonta le courant. Chaque famille apporta son bol. Une cuillerée d’eau salée, un peu de soupe, une seconde de réflexion. « Repassez donc pour que je sois sûr. »',
    'À la nuit, les barques étaient vides. Les neuf candidates reçurent le prix du public. On retrouva le juge endormi dans un quignon.'
   ]}
  ],
  secret:{id:'secret',name:'Les honoraires',text:[
   'En rangeant la louche, le couvercle et la salière, Roz découvrit la facture de Monsieur Pince. Conseil juridique, deux miettes. Interprétation simultanée, un quartier de pomme. Organisation d’une grève générale, un demi-avocat.',
   'Au dos, une lettre de la petite casserole. « Tu peux lui donner l’autre moitié. J’ai retrouvé ma cuisinière. »',
   'Le lendemain, le lait déborda. Roz en rit si fort que la casserole en gagna une bosse à droite.'
  ]}
 },
 6:{
  title:'La quille du ciel',
  pages:[
   {at:0,name:'Le sillage à l’envers',text:[
    'La première chose qui tomba du ciel fut une chaise. Puis le vieux chien du capitaine, qui atterrit dans la brouette de Yuna et refusa d’en descendre.',
    'Au-dessus de Hautvent, un trois-mâts glissait sous les nuages, les voiles pendantes vers la terre. Une tempête l’avait emporté de l’autre côté du ciel. Depuis, à chaque printemps, il repassait un peu plus bas.',
    'Cette année, la pointe de son mât raya les ardoises du sémaphore. Yuna, l’apprentie de quart, eut le temps de lire la phrase peinte sur le pont. « Au prochain tour nous heurterons le cap. »',
    'Le chien bondit hors de la brouette. Il avait entendu tinter du laiton **dans la prairie qui longe la forêt**.'
   ]},
   {at:11,name:'La langue des bras',text:[
    'Le sémaphore avait perdu ses deux bras de bois. Yuna grimpa sur le toit, un tablier rouge dans chaque main. Elle épela lentement « COMBIEN ». À bord, une silhouette se pencha et déplia ses manches jaunes.',
    '« VINGT-NEUF. » Yuna regarda les huit maisons du hameau. Il allait falloir beaucoup de bras pour retenir un navire pareil.',
    '« TRENTE », corrigea le marin. Le chien aboya. « VINGT-NEUF », rectifia le marin après avoir recompté.',
    'De la cale tomba une ancre minuscule, qui fit trois ricochets **dans l’eau au pied de la montagne**.'
   ]},
   {at:22,name:'Le poids des choses',text:[
    'Yuna attacha l’ancre à une ficelle. Sitôt lâchée, elle s’envola. Le chien attrapa la ficelle au vol. Ils traversèrent le village au galop, accrochés l’un à l’autre, et finirent dans le tas de goémon du grand-père.',
    '« Là-haut, dit le vieil homme en lui retirant une algue du nez, c’est nous qui sommes à l’envers. »',
    'Il leur fallait un câble assez long pour relier les deux mondes. Toutes les familles apportèrent leurs cordages. À la fin du jour, on manquait encore de cent brasses.',
    'La voilière alla chercher son aiguille **sur la plage qui borde le hameau**.'
   ]},
   {at:33,name:'Les draps de Hautvent',text:[
    'Au matin il n’y avait plus un seul drap dans les lits de Hautvent. Les femmes avaient taillé la toile en longues bandes, les hommes les avaient tressées et les enfants avaient fourni les lacets.',
    'Yuna lança la petite ancre. Elle grimpa droit dans le ciel, remorquant des années de lessive. Sur le pont, vingt-neuf paires de mains la saisirent.',
    'La première rafale de la tempête arracha la cheminée de la voilière. La corde se tendit. Tout le village glissa d’un pas vers le bord du cap.'
   ]},
   {at:44,name:'Le dernier nœud',text:[
    '« Lâchez ! » cria le capitaine. Yuna le vit sortir son couteau. S’il coupait le câble, le navire irait se briser tout seul sur les rochers.',
    'Elle planta les talons dans la terre. Le chien serra les dents. À côté d’elle, le grand-père tendit les bras, les poings à hauteur des épaules. Le vieux signe marin qui voulait dire « Fais-moi confiance ». Là-haut, le capitaine rengaina sa lame.',
    'Yuna regarda derrière elle. Il fallait faire un dernier nœud. Et toute l’île que tu avais bâtie était là pour le tenir.'
   ]}
  ],
  objects:[
   {id:'skyCompass',name:'La boussole couchée',rule:'Réunis une prairie ou un pâturage et une forêt.',hint:'Le chien a flairé du laiton dans l’herbe à la lisière des bois.',text:[
    'L’aiguille s’obstinait à piquer vers le sol. En retournant le boîtier, Yuna découvrit une seconde rose des vents, où les noms des ports étaient ceux des constellations.'
   ]},
   {id:'skyAnchor',name:'L’ancre de nuage',rule:'Réunis une tuile d’eau et une montagne.',hint:'Un fer flotte dans le courant sous la falaise.',text:[
    'Sous l’anneau, quelqu’un avait gravé « Pour amarrer les canots par temps clair ». Les jours de brume, apprit Yuna, les marins laissaient simplement dépasser une rame et rentraient à pied.'
   ]},
   {id:'needle',name:'La navette de la voilière',rule:'Réunis une plage et un hameau.',hint:'Le fil de la voilière traîne dans le sable près des maisons.',text:[
    'La navette contenait un bout de fil rouge. En tirant dessus, Yuna vit bouger l’ourlet de son tablier, puis la manche de son grand-père. La voilière avait habillé toute l’île sans jamais couper le fil.'
   ]}
  ],
  endings:[
   {id:'rock',family:'rock',label:'Montagne',hint:'Relie les montagnes en une longue crête.',name:'Le chas de granit',text:[
    'Yuna passa la corde dans l’œil de la plus haute arche de granit. La tempête tira si fort que l’île entière pivota d’un quart de tour.',
    'Le navire vira avec elle. Pendant une seconde, la mer et le ciel se dressèrent côte à côte comme les deux pages d’un livre. Le trois-mâts passa de l’une à l’autre.',
    'Il mouilla dans la baie au petit matin. Depuis ce jour, à Hautvent, on voit le soleil se lever à l’endroit où l’on guettait son coucher.'
   ]},
   {id:'forest',family:'forest',label:'Forêt',hint:'Fais pousser une vaste pinède d’un seul tenant.',name:'Les mille arcs',text:[
    'On enroula la corde autour des pins. L’un après l’autre, les arbres se courbèrent jusqu’à toucher terre. « Maintenant ! » cria Yuna.',
    'Les marins lâchèrent les voiles. Mille pins se redressèrent d’un coup. Le trois-mâts fit la plus belle cabriole de l’histoire de la marine et retomba sur sa quille dans un immense fracas d’eau verte.',
    'À chaque printemps, des pommes de pin dégringolent encore de ses voiles. L’équipage en a planté une dans chacun des ports du monde.'
   ]},
   {id:'meadow',family:'meadow',label:'Prairie',hint:'Réunis les prairies et les pâturages en un seul pré.',name:'La grande voile verte',text:[
    'Yuna noua le câble aux racines serrées de l’herbe. La tempête souleva le pré comme un drap. Un carré de terre, six moutons et un chien montèrent à la rencontre du navire.',
    'Les marins sautèrent dans l’herbe. Ils affalèrent ensemble la grande voile verte, qui les ramena doucement sur la plage. La coque vide continua sa route, toutes lanternes allumées.',
    'Les nuits sans lune, les enfants la cherchent dans les étoiles. Le chien, lui, suit du regard un point bien plus petit. Sa chaise.'
   ]}
  ],
  secret:{id:'secret',name:'Le trentième',text:[
   'La voilière suspendit l’ancre au bout du fil rouge, juste au-dessus de la boussole. Le fil se tendit vers la petite porte du sémaphore.',
   'Derrière, le chien dormait dans sa brouette. Sous son collier, Yuna trouva un brevet de capitaine signé de vingt-neuf mains.',
   'À l’aube, elle hissa le pavillon de commandement à sa hauteur. Il en fit le tour, renifla longuement la hampe et, avec une dignité parfaite, leva la patte.'
  ]}
 }
}
