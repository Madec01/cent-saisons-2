// Les trois premiers chapitres laissent chacun un indice dans le récit.
// Les objets complètent les scènes sans imposer leur ordre de découverte.
export const contes={
 2:{
  title:'La nuit où le pont prit la mer',
  pages:[
   {at:0,name:'Sept coques',text:[
    'À l’heure où le pain sortait du four, le grand pont de Rocambre passa devant la boulangerie.',
    'La crue avait arraché les chaînes qui retenaient ses sept bateaux d’une rive à l’autre. Sur le tablier, douze enfants en route pour l’école s’accrochaient au parapet. Un cartable rouge tournoyait dans le courant.',
    'Du haut de la tour à feu, Sève reconnut le cartable de son frère. Elle chercha le petit ciré jaune de Jo. La brume se referma sur le pont.',
    'Elle avait appris de son père à guider les bateaux par gros temps. Le feu pour les yeux, le cor pour les oreilles. Et quand tout le reste manquait, il fallait encore trouver quelque chose.',
    'Pour l’heure, il lui manquait le cor. Le flot l’avait décroché de son clou. Le laiton luisait en contrebas, **là où l’eau touche la montagne**.'
   ]},
   {at:7,name:'La corde la plus fine',text:[
    'Sève dévala l’escalier de la tour. Au débarcadère, les marins avaient préparé une aussière grosse comme sa cuisse. Aucun d’eux ne pouvait la lancer assez loin pour atteindre le pont.',
    '« Donnez-moi la plus petite corde de l’île », dit-elle.',
    'Elle prit un fil, y noua un galet et courut jusqu’au coude du fleuve. Les sept coques surgirent de la brume. Elle fit trois tours de bras. Le galet fila par-dessus le parapet.',
    'À l’autre bout du fil, deux petites mains tirèrent une ficelle. Au bout de la ficelle vint une corde. Au bout de la corde, l’aussière. Les enfants la passèrent autour du gros mât de la barque du milieu.',
    'Quand la corde se tendit, le vieux quai bascula tout entier dans le fleuve. Sève eut le temps de sauter sur la première coque. Sur la rive, la bobine de fil rouge roulait encore **à la lisière de la forêt, tout contre le hameau**.'
   ]},
   {at:14,name:'Le dessous du pont',text:[
    'Onze enfants. Sève les compta trois fois. Puis elle se mit à plat ventre et regarda entre deux planches.',
    '« Tu peux me passer un clou ? »',
    'À cheval sur une poutre, Jo retenait du pied un panneau de cale. À chaque vague, de l’eau giclait par le joint. Il avait déjà bouché deux trous avec son bonnet et la moitié de son goûter.',
    'Sève descendit le rejoindre. À eux deux, ils arrachèrent une latte du parapet, la coincèrent contre le panneau et remontèrent, trempés jusqu’aux os. La nuit tombait. La mer cognait déjà sur les récifs au bout de l’estuaire.',
    'Une flamme bleue, puis deux, puis dix. Jo serra la main de sa sœur. « Des bateaux ? » Sève secoua la tête. Une seule lanterne, dix reflets. Ils longeaient **le marais au bord de l’eau**.'
   ]},
   {at:21,name:'Le dernier feu',text:[
    'À Rocambre, une seule passe permettait de franchir les récifs. De nuit, il suffisait d’aligner la lumière de la tour et l’étoile du Nord. Le reste de la mer était plein de dents.',
    'Derrière eux, la charpente à claire-voie tenait bon sur ses pilotis. Une vague monta jusqu’au toit de cuivre. Quand elle retomba, le feu avait disparu.',
    '« Tu sais où elle est, toi, la passe ? » demanda Jo.',
    'Sève connaissait chaque rocher depuis le haut de la tour. D’ici, au ras des vagues, elle ne reconnaissait rien. Elle aurait voulu avoir son père auprès d’elle. Pour la première fois, elle se demanda combien de nuits, là-haut, il avait eu peur.',
    'Elle dit aux enfants qu’elle avait peur. Une petite fille aux tresses défaites lui prit le coude. « Bon. Alors on va regarder à treize. »'
   ]},
   {at:28,name:'À treize',text:[
    'Sept bateaux de front. La passe en laissait entrer deux. Sève sortit son couteau et montra aux enfants les nœuds qu’il faudrait couper.',
    '« Mais on va se perdre ! »',
    'Jo avait compris. Il courait déjà sur les planches, traînant derrière lui la longue aussière du quai. Il reliait l’arrière de chaque barque à l’avant de la suivante.',
    'Une à une, les planches tombèrent. Les coques pivotèrent dans un bruit de tonnerre. Là où le pont avait barré le fleuve avançait à présent une file de sept bateaux, dans le sillage de Sève.',
    'Devant eux, les brisants formaient un mur blanc. Treize paires d’yeux cherchèrent une ouverture. Ce fut la petite aux tresses qui la vit.'
   ]}
  ],
  objects:[
   {id:'horn',name:'Le cor des veilleurs',rule:'Place une tuile d’eau contre une montagne.',hint:'La roche fait écho au courant.',text:[
    'Le cordon du cor avait fait deux tours autour d’une racine. Sève y passa le poignet et souffla le signal des écoliers, trois coups brefs, un long.',
    'Dans la brume, douze voix lui répondirent en imitant le bruit du cor. La dernière, un peu en retard, muait depuis mardi.'
   ]},
   {id:'spool',name:'La bobine du cordier',rule:'Rapproche une forêt et un hameau pour qu’ils partagent un côté.',hint:'Le premier fil se tend des toits aux branches.',text:[
    'Le cordier teignait en rouge le premier fil de chaque câble. Même au cœur d’une aussière de cent brins, on le retrouvait en défaisant les torsades.',
    'Ce soir-là, au pied des arbres, il serra dans sa paume la bobine vide. Il ne lui restait à terre que le dernier nœud. Il le confia à la boulangère et partit en courant.'
   ]},
   {id:'lantern',name:'La lanterne des joncs',rule:'Pose un marais au contact d’une tuile d’eau, ou l’inverse.',hint:'Le verre bleu se reflète dans l’eau à côté des roseaux.',text:[
    'En passant, Jo attrapa l’anse avec le manche d’une épuisette. La mèche baignait dans l’huile, à l’abri de quatre vitres couleur de lagon.',
    'Sur le fond, quelqu’un avait gravé un minuscule plan de l’estuaire. La passe y figurait. Le graveur avait oublié de préciser de quel côté il tenait la lampe.'
   ]}
  ],
  endings:[
   {id:'water',family:'water',label:'Eau',hint:'Relie les eaux en un long courant.',name:'Le fleuve dans la mer',text:[
    '« Là, où ça file encore ! » Au milieu de l’écume, un long ruban brun portait des feuilles, une chaise et le cartable rouge de Jo.',
    'Toute l’eau que tu avais réunie sur Rocambre s’engouffrait dans la passe. Au-delà des rochers, le fleuve continuait son chemin dans la mer.',
    'Sève poussa sur la barre. Une lame leur arracha la première rame, la seconde se brisa sur un écueil. Jo, couché à l’avant, ne quitta pas des yeux son cartable.',
    'Au matin, les pêcheurs trouvèrent les sept barques dans l’anse voisine. Les enfants dormaient sous les cirés. Sève, assise à la proue, essayait de faire sécher douze cahiers de calcul.',
    'La maîtresse accepta onze excuses. Dans le cartable de Jo, parfaitement étanche, les divisions étaient restées en blanc.'
   ]},
   {id:'forest',family:'forest',label:'Forêt',hint:'Fais des forêts un seul grand bois.',name:'La forêt en marche',text:[
    'Une trouée verticale, tout en haut des arbres. Puis une autre, plus bas. Sur la falaise, quelqu’un avançait de cime en cime.',
    'Le cordier ! Il avait pris le chemin des bûcherons, ces passerelles suspendues qui traversaient désormais toute la forêt. Derrière lui, des dizaines de voisins portaient des torches.',
    'Les premiers descendirent jusqu’au bord de la passe. Les suivants restèrent sur la crête. En alignant les deux rangées de flammes, Sève retrouva le cap exact de la tour.',
    'Quand la septième coque sortit des récifs, un cri immense parcourut le bois. Du large, on aurait dit que la forêt entière se levait pour les saluer.',
    'Au printemps suivant, les enfants bâtirent une huitième passerelle, très basse, pour le cordier. Personne, avant cette nuit-là, ne savait qu’il avait le vertige.'
   ]},
   {id:'meadow',family:'meadow',label:'Prairie',hint:'Garde de vastes prairies côte à côte.',name:'Les chevaux de l’anse',text:[
    'Entre deux lames, la petite avait vu une crinière. Puis deux oreilles. Une jument grise nageait en plein travers du courant, le museau tendu vers la rive.',
    'Au-delà des prés que tu avais réunis, le troupeau regagnait son îlot de pâture à marée basse. Sève connaissait ce gué. Il coupait le fleuve juste avant les récifs.',
    '« Tous les seaux à l’eau ! » Les seaux au bout des cordes freinèrent le convoi. La première coque talonna le banc de sable. Sève sauta. Elle avait de l’eau jusqu’au menton, et sous ses bottes, du solide.',
    'Des cavaliers arrivèrent des prés. À la lueur des éclairs, ils halèrent les sept barques jusque dans l’herbe.',
    'Jo passa le reste de la nuit auprès de la jument. Il lui restait une moitié de goûter. Elle aimait les tartines au beurre salé.'
   ]}
  ],
  secret:{id:'secret',name:'Le treizième crochet',text:[
   'En relevant la tour à feu, Sève fit poser treize crochets sous le toit de cuivre. Douze à hauteur d’enfant, le dernier un peu plus haut.',
   'Le jour de l’inauguration, elle suspendit le cor au premier, la bobine au deuxième et la lanterne au troisième. Puis elle tendit le fil rouge entre les treize crochets.',
   '« À vous de raconter la traversée. Chacun en accroche un morceau. »',
   'Il y eut un galet, une page de calcul, un bouton de ciré. Jo apporta la latte qui avait tenu le panneau de cale. La petite aux tresses accrocha ses deux rubans.',
   'Au dernier crochet, Sève suspendit le clou qu’elle n’avait pas eu dans sa poche au moment où son frère le lui demandait.',
   'Depuis, sur chaque bateau qui quitte Rocambre, il y a une boîte à outils. La clef reste sur la boîte. Assez bas pour qu’un enfant puisse l’ouvrir.'
  ]}
 },
 3:{
  title:'Madame la Présidente',
  pages:[
   {at:0,name:'La succession',text:[
    'À la mort de sa grand-mère, Lison hérita du moulin de Plumepré, de trois cent douze moules à tarte et de la présidence du comité des fêtes.',
    'Du moins, c’est ce qu’elle crut jusqu’au jour où elle trouva une oie assise dans le fauteuil de la présidente.',
    '« Pardon, c’est ma place. » L’oie déplia une aile. Sous l’aile, il y avait le registre du comité. À la page des élections, juste après la signature de Mamie Rose, huit empreintes de pattes palmées entouraient un nom écrit en très gros. BERTHE.',
    'Lison appela le maire. Il vint avec son écharpe et confirma que le scrutin avait été tout à fait régulier. Puis il demanda à Berthe la permission de se retirer.',
    'Il fallait convoquer une assemblée. Mamie se servait pour cela d’un petit sifflet blanc. Lison l’avait vu pour la dernière fois **sous les arbres de la forêt, tout près des ruines**.'
   ]},
   {at:9,name:'Article premier',text:[
    'Huit oies, un maire et Lison s’installèrent autour de la grande table du moulin. On lut le règlement à voix haute. « Article premier. Pour la fête de la première farine, chaque famille apporte un plat qui lui rappelle quelqu’un. »',
    'Berthe posa sur la table une limace.',
    'Le maire ôta ses lunettes. « Nous pensons beaucoup à ton oncle Firmin, nous aussi. »',
    'Lison avait prévu de refaire la tourte de Mamie Rose. Elle ouvrit le cahier de recettes. À la page du soleil, il restait un rond de beurre, quelques miettes et une instruction. « Voir sous mon chapeau. »',
    'Lison connaissait la dernière aventure du chapeau. Un coup de vent, une poursuite en jupons et, le lendemain, des fleurs de tissu **sur le sable au bord de l’eau**.'
   ]},
   {at:18,name:'Le tour de tête',text:[
    'Mamie cousait ses secrets dans la doublure de ses chapeaux. Le numéro de sa chambre à la maternité. Les mesures d’une robe. Le jour exact où Lison avait su dire « encore ».',
    'Cette fois, le ruban portait huit prénoms de femmes brodés en vert. Huit voisines du moulin. Lison alla frapper à leurs portes.',
    'Chacune se rappelait un ingrédient. Des pommes, du miel, du beurre, du sel, un œuf, de la farine, un citron. La huitième, tante Luce, se souvenait seulement qu’on lui donnait la cuillère à lécher.',
    '« Et la quantité de pommes ? » Tante Luce arrondit les bras. « De quoi remplir la tourte. »',
    'Sur le chemin du retour, une odeur de pâte chaude arrêta Lison. Pas de doute, on cuisait déjà une tourte en forme de soleil **dans le verger qui touche le hameau**.'
   ]},
   {at:27,name:'La neuvième part',text:[
    'Lison passa la nuit à pétrir. Sa première tourte fendit à la cuisson. La deuxième resta collée au plafond du four. La troisième était belle comme un sou neuf.',
    'Elle coupa les huit parts en suivant les rayons du soleil. Quelque chose clochait. Quand elle était petite, on lui donnait toujours la neuvième.',
    'Elle s’assit par terre contre le pétrin. Depuis l’enterrement, elle avait réparé les ailes du moulin, répondu à trente lettres et lavé trois cent douze moules à tarte. Elle n’avait pas encore eu le temps de pleurer.',
    'Berthe entra sans bruit. Elle posa la tête sur le genou de Lison. Elles restèrent là jusqu’à ce que la farine sur les joues de la jeune fille se transforme en colle.',
    'Puis la présidente se leva, saisit la troisième tourte dans son bec et prit la fuite.'
   ]},
   {at:36,name:'Séance extraordinaire',text:[
    'Lison poursuivit Berthe jusque sous les ailes de toile du moulin. Les sept autres oies montaient la garde devant une petite porte à ras du sol.',
    'Derrière, Lison découvrit la salle des archives du comité. Des piles d’assiettes ébréchées, un drapeau brodé de groseilles et, sur une étagère, les portraits des anciennes présidentes. Mamie Rose était la seule à ne pas avoir de bec.',
    'Au dos de chaque portrait figurait une photographie de la fête. Huit voisines mangeaient à table. Mamie, debout, emportait toujours une assiette couverte d’un torchon.',
    'Sur la dernière photo, une toute petite Lison la suivait en tenant un coin du torchon. Elle avait oublié cette promenade.',
    'Berthe lui tendit le torchon à carreaux. Dehors, les voisins attendaient le début du banquet. Lison glissa la tourte sous le linge et ouvrit la porte. « Montre-moi où on allait. »'
   ]}
  ],
  objects:[
   {id:'whistle',name:'Le sifflet à plumes',rule:'Place une forêt contre les ruines de départ.',hint:'La mousse des vieilles pierres rejoint celle des sous-bois.',text:[
    'Un sifflet de porcelaine en forme d’oie dormait dans le creux d’une souche. Pour le faire chanter, il fallait lui verser trois gouttes d’eau dans le bec.',
    'À la première note, huit oies apparurent. À la deuxième, le maire surgit en chaussons. Lison s’abstint de jouer la troisième.'
   ]},
   {id:'bonnet',name:'La capeline de Rose',rule:'Un côté de la tuile de sable doit toucher une tuile d’eau.',hint:'À la limite du sable mouillé, cherche un coquelicot de soie.',text:[
    'Sous les fleurs, un crabe avait aménagé deux pièces et un balcon. Lison lui proposa un moule à tarte en échange de la capeline.',
    'En secouant le sable, elle retrouva l’odeur de lavande des cheveux de sa grand-mère. Elle remit le chapeau à l’abri du vent, tout contre son nez.'
   ]},
   {id:'pie',name:'La tourte du soleil',rule:'Place un verger et un hameau côte à côte.',hint:'Depuis les toits, on pourrait presque cueillir les fruits.',text:[
    'Dans le four du verger cuisait une tourte minuscule. Les enfants du hameau avaient découpé les rayons avec un dé à coudre. Ils voulaient faire une surprise à Lison.',
    'On lui fit jurer de ne rien dire à Berthe. Depuis sa prise de fonctions, la présidente prélevait sur chaque pâtisserie une taxe d’un bon coup de bec.'
   ]}
  ],
  endings:[
   {id:'forest',family:'forest',label:'Forêt',hint:'Fais courir un grand bois d’arbre en arbre.',name:'La table à rallonges',text:[
    'Le bois avait tellement grandi que les arbres touchaient presque le moulin. Berthe s’engagea sous les branches. Au bout d’un sentier, une table s’enfonçait dans la forêt aussi loin qu’on pouvait voir.',
    'À chaque naissance sur l’île, Mamie Rose ajoutait une planche à la grande table. Sur une planche de merisier, Lison retrouva son prénom taillé de travers et deux marques de dents. Les siennes, probablement.',
    '« Encore ! » cria un petit garçon au bout du chemin. Ses parents, arrivés au printemps, n’avaient pas osé venir au banquet. Le petit venait de mordre à pleines dents dans le bord de la table.',
    'Lison lui tendit une part et fit chercher des bancs. À la tombée du jour, tout Plumepré dînait dans le bois.',
    'Le lendemain, le comité vota l’achat de trois planches. Deux pour les parents. Une pour le petit garçon, en chêne massif par précaution.'
   ]},
   {id:'rock',family:'rock',label:'Montagne',hint:'Réunis les montagnes en une grande chaîne.',name:'Le goûter de l’écho',text:[
    'Le sentier remontait les crêtes que tu avais dressées derrière le moulin. Tout en haut, Berthe posa sa patte sur une pierre plate. « Encore ! » lança Lison pour essayer.',
    '« Encore… core… core… » répondit la montagne. Puis, beaucoup plus distinctement, une voix de femme réclama un peu de crème avec le goûter.',
    'De l’autre côté du col, une vieille bergère gardait les brebis. Les jours de fête, quand le troupeau la retenait là-haut, Rose lui portait la neuvième part. Lison s’assit auprès d’elle. Elles partagèrent une tranche en regardant passer l’ombre des nuages sur les toits.',
    '« Tu veux savoir comment elle chantait, ta grand-mère, avant de perdre sa voix ? » La bergère entonna une valse. L’écho prit le deuxième couplet.',
    'Au banquet, Lison apprit à toute l’île les paroles de la valse. Le maire demanda qu’on en retire son nom. Par huit voix contre une, le comité refusa.'
   ]},
   {id:'hamlet',family:'hamlet',label:'Hameau',hint:'Rapproche les toits pour former un grand village.',name:'La porte d’à côté',text:[
    'Berthe fit dix pas. Les hameaux s’étaient rejoints et la maison la plus proche donnait maintenant sur la cour du moulin. Lison aurait pu servir la tourte en tendant le bras par la fenêtre.',
    'À l’intérieur, un jeune père berçait une toute petite fille. Il avait mis sa chemise de fête. Sur son épaule, une jolie tache de lait avait déjà la forme de Plumepré.',
    'Lison se rappela enfin. Chaque année, Mamie cherchait qui manquait à table. Quelqu’un qui veillait un malade, qui gardait les petits ou qui n’avait tout simplement pas le cœur à la fête.',
    'Elle prit le bébé dans ses bras pour que le père puisse manger à deux mains. De maison en maison, les voisins se passèrent les plats par les fenêtres. La fête fit le tour du village.',
    'À la dernière fenêtre, Berthe reçut une assiette sous un torchon brodé. Dedans, sur un lit de salade, une très belle limace.'
   ]}
  ],
  secret:{id:'secret',name:'Le fond du moule',text:[
   'En fin de mandat, Berthe rendit les clefs, le registre et un moule à tarte qu’elle couvait depuis le printemps.',
   'Trois cent treize. Lison retourna le moule. Dans le fond, Mamie avait gravé le dessin d’une grande tourte à huit rayons. À côté, une main d’enfant découpait dans les chutes de pâte un petit soleil de travers.',
   'Tout lui revint. La neuvième part, c’était elle qui la fabriquait. Elle la façonnait debout sur un tabouret. Puis elle allait la partager avec la personne que Mamie avait choisie.',
   'Sous le dessin, il restait une ligne de la fine écriture de Rose. « Pour ma Lison, qui a toujours su faire une part de plus. »',
   'Le jour de l’élection suivante, Lison obtint neuf voix. Berthe demanda le recomptage, grimpa sur le bureau et déposa très soigneusement une dixième empreinte à côté du nom de Lison.'
  ]}
 },
 4:{
  title:'La voix du petit mousse',
  pages:[
   {at:0,name:'Le jour des retours',text:[
    'À Portécume, les bateaux rentraient deux fois. Une première fois avec la marée, une seconde avec le brouillard.',
    'Quand la brume se prenait aux ajoncs de la falaise, les familles montaient au vieux clocher. Dans le creux des pierres, on entendait les marins de jadis crier le nom de leur bateau, réclamer une amarre ou demander, de très loin, ce qu’on mangeait ce soir.',
    'Maëlle savait quelle marche choisir pour entendre son père. La troisième en partant du bas. Depuis sa mort, elle venait s’y asseoir avec deux tasses de café. Elle buvait les deux avant de redescendre.',
    'Ce matin-là, un gamin lui souffla à l’oreille. « Je m’appelle Malo. J’ai huit ans. Je voudrais descendre. »',
    'C’était la voix de son père. Le même petit sifflement entre les dents. Maëlle se pencha. Très loin sous ses pieds, quelque chose brillait **sur le sable au pied de la montagne**.'
   ]},
   {at:10,name:'Quatre-vingt-douze marches',text:[
    '« Descendre d’où, papa ? » Le mot lui échappa. Elle se sentit ridicule de le dire à un enfant.',
    '« Du mât, voyons ! » La brume lui apporta l’odeur du goudron chaud, le claquement d’une toile et la cacophonie de tout un équipage occupé à donner des conseils contradictoires.',
    'Son père lui avait raconté cent fois son premier jour en mer. À huit ans, il avait grimpé jusqu’à la pomme du grand mât pour y renouer le ruban de sa mère. En bas, tout le port applaudissait. Le récit finissait toujours là.',
    'Maëlle gravit les quatre-vingt-douze marches du clocher. Plus elle montait, plus la voix tremblait. Sous la charpente, une longue déchirure de ciel bleu lui montra le port tel qu’il était soixante ans plus tôt.',
    'Au bout du mât flottait encore un morceau de soie. L’autre moitié avait filé **dans l’eau qui borde le hameau**.'
   ]},
   {at:20,name:'La faute du fondeur',text:[
    'Enfant, Maëlle avait demandé au fondeur comment les cloches attrapaient les voix. Il avait soulevé sa casquette et lui avait montré ses deux oreilles. « Avec ça, comme toi. »',
    'Cette fois elle le trouva sous la charpente, occupé à dévisser le battant de la grande cloche. Il avait quatre-vingt-six ans. Pour atteindre le boulon, il se tenait debout sur un seau.',
    '« C’est moi qui lui ai dit de monter, murmura-t-il. J’avais neuf ans. Je lui avais parié ma part de galette qu’il n’oserait pas. »',
    'Tous les ans, à la première brume, le vieil homme faisait sonner le carillon pour couvrir les pleurs de son ami. Cette nuit, le battant s’était fendu. Il avait enfin entendu les mots.',
    '« Il y avait une petite cloche à bord. Celle-là, il l’entendrait sûrement. » Du doigt, il désigna les joncs, **là où deux marais se rejoignent**.'
   ]},
   {at:30,name:'Le pari',text:[
    'Maëlle posa sa bouche au creux du bronze. « Malo, il a dit que tu avais gagné la galette. »',
    'Un silence. « Même la croûte au sucre ? »',
    'Le fondeur se rassit sur son seau. Il pleurait et riait à la fois. C’était la première fois, depuis qu’il y avait une falaise et un clocher sur cette île, qu’une voix du brouillard répondait à une question.',
    'Maëlle voulut demander à son père où il avait rangé les papiers du bateau. S’il avait eu mal à la fin. S’il avait su, ce dernier soir, qu’elle était venue lui tenir la main.',
    'Là-haut, un petit garçon renifla. Il serrait le mât depuis si longtemps que ses bras commençaient à lui faire mal.'
   ]},
   {at:40,name:'Le chemin d’en bas',text:[
    'Sur le port d’autrefois, les grandes personnes criaient encore. « Ne regarde pas en bas ! » « Lâche une main ! » « Allons, du courage ! »',
    'Maëlle avait le vertige, elle aussi. Quand elle était petite, son père descendait toujours les escaliers devant elle, à reculons, pour qu’elle ne voie que son visage.',
    '« Malo, tu n’as qu’à me suivre. Je descends avec toi. »',
    'Elle posa le pied sur la première marche. Quelque part dans la brume, une petite botte chercha le premier échelon. Il y eut un grincement, un souffle. Puis la cloche fendue rendit un bruit sec et la voix s’éteignit.',
    'Maëlle se pencha par la fenêtre. La falaise lui renvoya son propre appel. Et plus loin, sur l’île que tu avais relevée, une autre voix reprit son nom.'
   ]}
  ],
  objects:[
   {id:'nacre',name:'La coquille d’oreille',rule:'Réunis une plage de sable et une montagne par un côté.',hint:'La nacre a roulé de la falaise sur la plage.',text:[
    'La coquille était toute rose à l’intérieur. En l’approchant de son oreille, Maëlle entendit la mer, puis quelqu’un qui mâchait très fort.',
    'Elle reconnut ce bruit. Son père mettait du sable dans ses poches pour faire croire à sa mère qu’il avait joué sur la plage. En réalité, il passait ses après-midi dans la réserve de biscuits des marins.'
   ]},
   {id:'ribbon',name:'Le ruban de quart',rule:'Fais se toucher une tuile d’eau et un hameau.',hint:'La soie flotte sous les fenêtres du port.',text:[
    'Les marins écrivaient leur nom sur un ruban qu’ils nouaient au mât pour leur premier quart. Sur celui-ci, quatre lettres bleues s’appliquaient à rester sur la même ligne.',
    'Maëlle avait appris à lire dans les carnets de bord de son père. Elle aurait reconnu entre mille ce O un peu pointu du bas, comme une barque vue du ciel.'
   ]},
   {id:'bell',name:'La clochette du bord',rule:'Place deux tuiles de marais côte à côte.',hint:'Deux roselières gardent un peu de bronze entre leurs tiges.',text:[
    'Dans les racines des roseaux, les mulots avaient tapissé de mousse le creux de la clochette. Maëlle attendit que le dernier petit ait quitté le nid pour la soulever.',
    'À la place du battant pendait une dent de lait, attachée avec du fil à voile. Un mousse avait dû demander à la petite souris de venir le chercher jusque sur l’eau.'
   ]}
  ],
  endings:[
   {id:'water',family:'water',label:'Eau',hint:'Donne aux voix un long chemin d’eau.',name:'À contre-courant',text:[
    'Le ruisseau qui dévalait la falaise venait de prononcer « Maëlle ». Plus bas, à la rencontre de deux bras d’eau, une petite voix comptait. « Un… deux… »',
    'Maëlle retira ses souliers. Chaque fois que son pied touchait l’eau, un cercle partait sur le courant. Au milieu, elle apercevait le bout d’une botte qui descendait d’un échelon.',
    'Elle suivit la rivière jusqu’au port. À la dernière marche du quai, deux bottes sautèrent ensemble dans une flaque. Une gerbe d’eau salée l’arrosa des pieds à la tête.',
    'Le petit éclat de rire qui remonta le courant prit de la force à chaque méandre. En haut de la falaise, c’était le rire immense de son père.',
    'Le lendemain, Maëlle descendit au port avec un seul café. Elle s’assit tout au bord, les pieds dans l’eau. La marée lui chatouilla les orteils.'
   ]},
   {id:'rock',family:'rock',label:'Montagne',hint:'Dresse de hauts remparts de pierre pour que l’écho voyage.',name:'De cap en cap',text:[
    'Sur le premier cap, une voix de garçon cria « Maëlle ! » Le cap suivant répéta son nom d’une voix plus grave, un peu cassée. Au troisième, un jeune homme riait.',
    'Elle courut le long des falaises. D’un rocher à l’autre, elle entendit Malo descendre les échelons et grandir. Il commandait sa première barque. Il appelait sa fiancée depuis le quai. Il cherchait le chat sous la pluie.',
    'À la dernière pointe, un vieux marin, tout près de son oreille, demanda « Alors, on descend ? »',
    'Maëlle ferma les yeux. Elle connaissait la suite. C’était ce qu’il lui disait chaque fois qu’ils arrivaient ensemble en haut d’un escalier. « Toi d’abord », répondit-elle.',
    'Deux paires de pas descendirent jusqu’à la plage. Sur le sable, il n’y avait que les empreintes de Maëlle. Elle prit tout son temps pour rentrer.'
   ]},
   {id:'hamlet',family:'hamlet',label:'Hameau',hint:'Rassemble les toits autour du port.',name:'Les fenêtres ouvertes',text:[
    '« Maëlle ! Chez moi, vite ! » La boulangère avait la tête à la fenêtre. Dans son four vide, on entendait un petit garçon qui demandait si quelqu’un pouvait lui tenir l’échelle.',
    'La voix passait de foyer en foyer. À chaque maison, quelqu’un guidait le mousse d’un échelon. On ouvrait les fenêtres pour prévenir les voisins. « Il arrive chez vous ! »',
    'Maëlle prit un raccourci par les jardins. Dans la dernière cuisine du port, le fondeur l’attendait devant deux parts de galette. Le carrelage grinça sous une paire de bottes invisibles.',
    '« Tu peux prendre la mienne aussi », souffla le vieil homme. Les assiettes restèrent pleines. Mais, de chaque côté de la table, on entendit deux enfants s’esclaffer, la bouche pleine de sucre.',
    'Depuis ce soir, le jour des retours, Maëlle apporte ses deux tasses chez le fondeur. Il prend son café au lait, comme les petits.'
   ]}
  ],
  secret:{id:'secret',name:'La face creuse',text:[
   'En nouant le ruban à l’anse de la clochette, Maëlle s’aperçut que la coquille venait s’y ajuster exactement. Elle porta la nacre à son oreille.',
   '« Je m’appelle Maëlle. J’ai huit ans. Je voudrais descendre. »',
   'Sa propre voix, le jour où elle était restée coincée tout en haut du clocher. Elle se rappelait les genoux écorchés de son père, qui avait grimpé quatre à quatre pour la rejoindre.',
   'Cette fois, elle entendit aussi ce qu’il avait murmuré en l’attendant sur la marche du dessous.',
   '« Il y a bien longtemps, une dame qui avait ta voix m’a montré comment on fait. »',
   'Quand le fondeur vint poser la dernière cloche du carillon des brumes, Maëlle lui demanda de laisser la petite à portée de main. À huit ans, on devait pouvoir la faire sonner du bout des doigts.'
  ]}
 }
}
