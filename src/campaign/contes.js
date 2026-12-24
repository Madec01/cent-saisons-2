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
 }
}
