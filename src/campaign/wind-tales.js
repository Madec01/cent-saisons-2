import {highSails} from '../data/high-sails.js'

// L’ordre des trois fils et celui des fins suivent les règles de la partie.
// Libre au joueur de trouver un fil avant d’avoir ouvert le chapitre.
const tiles={
 rock:[0,'Pic','un pic de jade','Relie les pics en une chaîne.'],
 forest:[1,'Bambou','une bambouseraie','Étends la bambouseraie.'],
 hamlet:[2,'Maisons','un village suspendu','Relie les villages suspendus.'],
 meadow:[3,'Prairie','une prairie de hautes herbes','Réunis les prairies.'],
 water:[4,'Eau','un bassin de montagne','Relie les bassins de montagne.'],
 field:[5,'Riz','une rizière en terrasses','Rapproche les rizières.'],
 marsh:[7,'Lotus','un étang aux lotus','Réunis les étangs aux lotus.'],
 sand:[9,'Galets','une rive de galets'],
 orchard:[10,'Cerisiers','un bosquet de cerisiers','Rapproche les bosquets de cerisiers.']
}
function volume(id,{pages,threads,branches,secret,...meta}){
 const {patterns,endings,seasonLength}=highSails[id]
 return {...meta,patterns,
  layouts:patterns.map(pair=>pair.map(f=>tiles[f][0])),
  places:threads.map(t=>t[1]),
  pages:pages.map(([name,...text],i)=>({at:i*seasonLength,name,text})),
  objects:threads.map(([name,hint,...text],i)=>({
   id:'thread'+id+'abc'[i],name,hint,text,
   rule:'Réunis '+patterns[i].map(f=>tiles[f][2]).join(' et ')+'.'
  })),
  endings:branches.map(([name,...text],i)=>{
   const family=endings[i],[,label,,hint]=tiles[family]
   return {id:family,family,label,hint,name,text}
  }),
  secret:{id:'secret',name:secret[0],text:secret.slice(1)}
 }
}

export const windTales={
 8:volume(8,{
  hero:'Lin',title:'Poste restante, ciel du soir',cover:'letterTree',
  action:'Planter l’arbre',short:'l’arbre',monument:'L’Arbre aux mille lettres',
  effect:'Des lettres pliées s’envolent de branche en branche parmi les lanternes.',
  pages:[
   ['Quel numéro ?',
    'Tous les soirs, Lin écrivait une lettre au ciel. Elle la pliait en oiseau, ouvrait les mains et courait derrière en chemise de nuit, jusqu’à ce que sa grand-mère siffle.',
    'Un matin, elle trouva un oiseau bleu qui buvait dans sa tasse. Sous son aile gauche on lisait « Pourriez-vous préciser le numéro de votre île ? »',
    'Lin alla voir le facteur. Il retournait une à une les feuilles de la **bambouseraie contre le village suspendu**. C’était sa façon de trier le courrier.'],
   ['La tournée du haut',
    '« Dix-sept », dit le facteur. Il souffla sur le ventre de l’oiseau. Le dix disparut. Puis le sept. Il posa ses lunettes.',
    'Du passage de la mer il ne restait guère qu’une trace de sel sur les murs. Tout le monde avait cru que Séliane s’en était bien tirée. Là-haut, pourtant, on avait rayé son adresse.',
    '« Où vont les lettres quand on ne trouve plus le destinataire ? » Le facteur lui montra **le bassin au pied du pic de jade**. Une pluie d’enveloppes y tombait à l’envers.'],
   ['Les plis en souffrance',
    'Lin mit la tête sous l’eau. Des milliers de lettres flottaient au-dessus d’elle. Elle reconnut l’écriture pointue de sa grand-mère sur la plus vieille.',
    '« Cher ciel, voudrais-tu m’envoyer une petite sœur ? Je sais déjà lui faire des nattes. » Au dos, une grosse main avait écrit « J’ai mieux. Patiente un peu. »',
    'Lin remonta demander des explications. Sa grand-mère faisait la sieste **sous les cerisiers au bord de la prairie**. Deux nattes blanches lui descendaient jusqu’aux genoux.'],
   ['La bonne adresse',
    '« J’ai attendu soixante-deux ans, dit sa grand-mère. Et puis on m’a mis un tout petit paquet sur les genoux. Tu avais déjà assez de cheveux. »',
    'Lin déplia l’oiseau bleu. À la place du numéro elle dessina les deux mains de sa grand-mère en train de séparer trois mèches. L’oiseau partit si vite qu’il la décoiffa.',
    'Au dîner, un coup de bec résonna contre la fenêtre. Un deuxième. Puis il fit nuit en plein jour.'],
   ['À distribuer avant le gel',
    'Le ciel livrait tout son retard. Sur le toit, le facteur, accroché par les bretelles, criait les noms à mesure que les lettres lui passaient sous le nez.',
    '« Et pour moi ? » cria Lin. Une toute petite enveloppe remonta le courant et se logea dans sa manche.',
    '« Chère Lin, je voudrais moi aussi recevoir une visite. Quel chemin prendrais-tu pour venir jusqu’à moi ? »']
  ],
  threads:[
   ['Le fil de papier','Dans les bambous du village','Sous le pouce de Lin, la fibre prit un pli. Quelque part au-dessus des nuages, un petit bec s’ouvrit.'],
   ['Le fil de pluie','Dans le bassin sous le pic','Une goutte remontait le fil avec le petit bruit d’une bille dans un escalier.'],
   ['Le fil de soie','Entre cerisiers et prairie','La grand-mère de Lin en gardait un bout au poignet pour mesurer de combien la petite avait grandi.']
  ],
  branches:[
   ['L’escabeau',
    'Lin prit le grand escabeau de la cueillette. À chaque cerisier elle emprunta une branche fourchue. Le soir, le dernier barreau dépassait la lune.',
    'Le ciel était assis tout en haut, les jambes dans le vide. Il avait l’âge de Lin et les cheveux en bataille.',
    '« Tourne-toi », dit-elle. Elle sépara ses cheveux en trois.'],
   ['Le chemin creux',
    'Lin choisit la plus haute tige, en perça les cloisons et cria dans le tube qu’elle arrivait. « Prends un gilet ! » lui répondit-on.',
    'Une grande inspiration la souleva. Elle déboucha dans une cuisine bleue où séchaient des chaussettes de toutes les couleurs.',
    'Depuis, les jours de grand vent, on entend dans les bambous deux enfants qui soufflent dans leur chocolat.'],
   ['Le toit d’en face',
    'Les toits se touchaient presque. Lin sauta de l’un à l’autre jusqu’à trouver une cheminée d’où la fumée descendait.',
    'Elle passa la tête dedans. Un petit garçon assis au plafond lui fit de la place à sa table. Par sa fenêtre, en levant les yeux, on voyait Séliane.',
    '« C’est drôle, dit Lin. Chez moi, c’est toi qui es le ciel. »']
  ],
  secret:['Tarif de nuit',
   'À l’Arbre aux mille lettres, une lanterne s’allume chaque fois qu’une personne se souvient assez bien d’une autre pour dessiner ses mains.',
   'Au fond de ta poche, le papier était chaud. On y avait tracé tes deux poings d’enfant, serrés autour du même crayon. Au dos, la maîtresse du village flottant avait écrit « Tu dessinais déjà les courants de la soupe. »']
 }),
 9:volume(9,{
  hero:'Jori',title:'Le sommet qui fuyait',cover:'giantBridge',
  action:'Bâtir le pont',short:'le pont',monument:'Le Pont des géants',
  effect:'Des fanions de couleur se déploient le long du passage.',
  pages:[
   ['Les neuf coups',
    'Trois coups dans la paroi, un silence. Trois autres. Puis trois encore. Les neuf apprentis de Jori s’étaient réfugiés au col. Dans trois jours, le glacier passerait sur leur abri.',
    'Jori courut vers les premières marches. Neuf pas plus haut il se retourna. La maison du bas avait la taille d’un dé. Le col était toujours aussi loin.',
    'Il redescendit chercher toutes les cordes du pays. On les mettait à sécher **dans la prairie le long des rizières**.'],
   ['La montagne à cloche-pied',
    'Dix grimpeurs partirent, encordés. À midi la corde fut trop courte. On la rallongea de vingt brassées. À chaque pas elle se tendait davantage.',
    '« Tous sur un pied ! » cria Jori. La montagne cessa de grandir. Il posa le talon. Sous sa semelle quelque chose, à des lieues sous terre, lui rendit son coup.',
    'Au soir, Jori enfonça un crampon **dans le pic de jade qui surplombe la rizière**. Le crampon en ressortit tordu comme une épingle.'],
   ['La dixième voix',
    'Jori passa la nuit l’oreille au rocher. Aux neuf coups des enfants, une dixième voix répondait dans les graves. Au matin, il en avait le sens. « Je les tiens. Dépêchez-vous. »',
    'Les anciens parlaient d’un géant mort debout, portant le col sur ses épaules. Jori passa une main sur le granit tiède.',
    'Il courut **au bassin au pied du pic**. Deux yeux immenses le regardaient à travers la glace. Le géant se hissait sur la pointe des pieds pour soustraire les enfants au poids de chaque pas.'],
   ['L’ordre de retraite',
    'À l’aube du troisième jour, devant tout le village rassemblé, Jori donna l’ordre de reculer. Les porteurs reculèrent. Les chèvres aussi, avec un peu d’aide.',
    'Le sommet descendit. Les neuf enfants, tout là-haut, firent de même. Le géant plia un genou. Le glacier se fendit de part en part.',
    'Jori vint buter du talon contre le bord du précipice. De l’autre côté du vide il distinguait les taches de rousseur de son plus jeune élève.'],
   ['Une brassée trop court',
    'Le garçon lança sa corde. Elle passa à une brassée de la main de Jori. Derrière les enfants, une tour de glace bascula lentement vers le col.',
    'Ils n’auraient pas le temps de faire un nouveau lancer. Il fallait saisir la corde en plein vol.',
    'Jori entendit la montagne retenir son souffle. Il prit appui sur ce que l’île lui avait rendu.']
  ],
  threads:[
   ['Le fil de chanvre','Entre rizières et hautes herbes','Tous les neuf nœuds, une boucle assez large pour une petite main. Les apprentis avaient tressé leur première corde ensemble.'],
   ['Le fil de fer','Dans le pic au-dessus de la rizière','Dans la courbe du crampon tordu, Jori reconnut la forme d’un pouce.'],
   ['Le fil de givre','Au bassin sous le pic','Sur le cil du géant, une larme avait gelé. Jori la glissa dans son col. Il avait promis de le réveiller.']
  ],
  branches:[
   ['Le pas de côté',
    'Les sommets se tenaient épaule contre épaule. Jori sauta de côté. Le premier géant inclina la tête, le second le cueillit sur son oreille.',
    'Jori saisit la corde. Neuf enfants glissèrent le long d’une tresse de pierre, juste avant que la glace emporte le col.',
    'Ce soir-là, dix montagnes s’allongèrent dans la mer. Personne à Hautes-Ronces n’avait encore vu le soleil se coucher.'],
   ['À contre-courant',
    'Jori frappa du talon. Les bassins crevèrent en cascade. Le jet bondit au-dessus du vide, emporta la corde et vint la plaquer contre son torse.',
    'Les enfants dévalèrent le torrent assis sur leurs sacs. À l’arrivée, Jori compta dix têtes mouillées.',
    'Le géant cracha un petit poisson. « Tu sais depuis combien de temps je n’avais pas bu ? »'],
   ['L’arc vert',
    'Jori coupa le lien qui retenait les bambous courbés sous la neige. Cent arcs se détendirent ensemble. Projeté au-dessus du vide, il attrapa la corde à pleines dents.',
    'Quand la glace s’abattit, les neuf enfants et leur maître se balançaient déjà sous la falaise, suspendus au même nœud.',
    '« Très bien, dit le plus petit. Et maintenant, comment on descend ? » La montagne éclata de rire. Le sol remonta les chercher.']
  ],
  secret:['Le dixième fanion',
   'Sur le Pont des géants, un fanion flotte au nom de chaque enfant sauvé. Le dernier, grand comme la voile de ton bateau, a été cousu par neuf paires de mains.',
   'Il porte le nom du géant. Chaque fois que quelqu’un le prononce en traversant, le pont monte d’une coudée. Les enfants prennent de l’élan.']
 }),
 10:volume(10,{
  hero:'Mado',title:'Veuillez penser moins fort',cover:'whisper',
  action:'Poser le pavillon',short:'le pavillon',monument:'Le Pavillon des murmures',
  effect:'Les murmures dessinent des spirales entre les clochettes du pavillon.',
  pages:[
   ['Séance ouverte',
    'À neuf heures précises, Mado fut élue maire de Miralys. À neuf heures une, elle pensa « Je déteste ce village ». Sur la place, soixante-trois personnes lui rendirent la politesse.',
    'Le phénomène avait commencé le matin même. On entendait les pensées de tous les habitants, y compris celles du chien. Pour l’essentiel, « jambon ».',
    'Mado se réfugia **dans les bambous au bord du bassin**. « Son écharpe trempe », pensa quelqu’un. Elle la retira vivement.'],
   ['Arrêté municipal',
    'Article premier. De midi à deux heures, chacun est prié de penser à la même chose. Madame la maire propose une poire.',
    'À midi pile, soixante-trois poires apparurent dans la tête de Mado. Une verte, six blettes, une à moustache, cinquante-cinq en tarte. Et du jambon.',
    'Un fou rire partit **des cerisiers près du village**. Le seul habitant à qui Mado n’avait entendu penser aucune poire y était juché.'],
   ['Le suspect',
    '« Pourquoi tu ne penses rien, toi ? » L’enfant lui tendit une ardoise. « Parce que je vous écoute. »',
    'Mado essaya. Elle tint six secondes. À la septième elle se demandait déjà ce qu’elle ferait des soixante-trois tartes que la boulangère venait d’enfourner par précaution.',
    'Le petit la conduisit **entre la rive de galets et l’étang aux lotus**. Au milieu des grenouilles se dressait un cornet acoustique de la taille d’une grange.'],
   ['Bureau des réclamations',
    'Le cornet portait une plaque. « Pour qu’à Miralys chacun se sente entendu. » Signé Mado. C’était sa première promesse de campagne.',
    'Sous la plaque, une manivelle allait de « personne » à « tout le monde ». Le chien s’était pris la laisse dedans. Mado le libéra.',
    'Silence. Une vieille dame en profita pour dire tout haut qu’elle avait peur de rentrer seule le soir. Trois voix proposèrent de la raccompagner.'],
   ['La question de confiance',
    '« Moi aussi, j’ai quelque chose à dire », annonça Mado. Plus personne ne l’écoutait. Dans le soulagement général, on avait commencé à manger les tartes.',
    'L’enfant lui tendit l’ardoise. Elle écrivit « Je déteste ce village quand on y mange sans moi. C’était la fin de ma phrase de ce matin. »',
    'Il ne restait qu’une part. Le conseil se réunit en urgence pour décider à qui elle revenait.']
  ],
  threads:[
   ['Le fil de voix','Dans les bambous au bord de l’eau','Une fois tendu, il répéta le discours inaugural de Mado. Une fois détendu aussi, malheureusement.'],
   ['Le fil de rire','Entre le village et les cerisiers','Impossible de le mettre droit. Quiconque en tenait les deux bouts se pliait en deux.'],
   ['Le fil de silence','Entre les galets et les lotus','Mado s’en fit deux bouchons d’oreilles. Le temps d’entendre son propre cœur faire toc, toc, toc.']
  ],
  branches:[
   ['Le partage équitable',
    'Le conseil vota la division de la part en soixante-quatre morceaux. La boulangère prit une règle. Le géomètre apporta son compas.',
    'Mado reçut officiellement une miette de deux millimètres et demi. Sur le seuil de sa maison, chacun l’attendait avec la sienne.',
    'Elle mangea la tarte à la petite cuillère. Il y avait un poil de chien dedans.'],
   ['Le scrutin secret',
    'Chacun alla voter à l’abri des hautes herbes. Quand Mado ouvrit l’urne, elle trouva soixante-trois bulletins à son nom et une tranche de jambon.',
    'Le chien la regardait avec espoir. Mado coupa la part en deux. Le chien refusa poliment.',
    'Elle lui rendit son bulletin.'],
   ['Une voix par tête',
    'Une grenouille réclama la parole. Puis mille autres la réclamèrent aussi. Par mille voix contre soixante-quatre, la tarte revint aux habitants de l’étang.',
    'Les grenouilles mangèrent la mouche posée dessus. Le reste fut rendu à Mado.',
    'Le lendemain, l’étang présenta sa propre liste aux élections.']
  ],
  secret:['Permanence du jeudi',
   'Mado reçoit désormais sous le Pavillon des murmures. Le jeudi, c’est elle qui parle et l’enfant qui écoute.',
   'À la fin de la première séance, il lui montra son ardoise. « Moi aussi, le premier jour, j’avais peur que personne ne veuille s’asseoir à côté de moi. »',
   'Mado rapprocha les deux bancs.']
 }),
 11:volume(11,{
  hero:'Sana',title:'La maison à deux calendriers',cover:'reunion',
  action:'Planter le jardin',short:'le jardin',monument:'Le Jardin des retrouvailles',
  effect:'Les saisons passent sur les deux arbres dont les branches se rejoignent.',
  pages:[
   ['À qui appartient la tasse ?',
    'Au premier dégel, Sana retrouvait toujours la même tasse, tiède encore, du mauvais côté de l’évier. Noé était gaucher. Elle savait cela de lui depuis trente ans.',
    'Elle savait aussi qu’il chantait faux. Ses voisins le lui avaient dit. Eux traversaient les quatre saisons. Sana n’avait que le printemps, Noé que l’hiver.',
    'Cette année, un petit mot l’attendait. « Quand tu liras ceci, va voir **les cerisiers à la lisière des bambous**. J’ai enfin trouvé comment te prendre la main. »'],
   ['Le travail de l’été',
    'Sous les branches, Noé avait moulé sa main dans l’argile. Sana posa la sienne dans le creux. Les doigts étaient plus maigres qu’elle ne les avait imaginés.',
    'À son tour elle laissa son empreinte. Puis vint l’été. Les enfants prirent les deux moules pour des plats à gâteaux et les portèrent chez le potier.',
    'Le four brûlait jour et nuit **dans le village au bord des rizières**. Personne ne s’aperçut que les moules s’étaient emboîtés.'],
   ['Ceux qui restent entre les deux',
    'En automne, le potier apporta les mains jointes au facteur. « Laquelle des deux adresses ? » Le facteur retourna l’objet. « C’est la même. »',
    'Depuis trente ans, il portait leurs lettres d’une pièce à l’autre. Il aurait pu décrire les yeux de chacun à l’autre. Ils avaient tenu à s’en garder la surprise.',
    'Il posa les mains **dans la prairie au pied du pic de jade**, là où tombe la première neige et où pointe la première herbe.'],
   ['Un hiver de trop',
    'Noé eut du mal à descendre le sentier. Il s’assit près des mains de terre et leur dit ce qu’il n’avait jamais osé écrire. « J’ai peur de ne plus être là l’hiver prochain. »',
    'Sous la glace, quelque chose gratta. Il écarta la neige. Dans la main de Sana, une graine avait germé.',
    'Noé resta jusqu’au dernier jour de l’hiver. Au coucher du soleil, il entendit, de l’autre côté du silence, le bruit d’une tasse posée sur un évier.'],
   ['Une seconde',
    'Au premier matin du monde, l’hiver avait cédé sa dernière seconde au printemps. Depuis, cette seconde appartenait aux deux saisons.',
    'Noé la vit arriver. Sana aussi. Ils étaient assis côte à côte. Il lui restait exactement le temps de voir ses yeux.',
    'Sana avait passé trente printemps à préparer cette seconde. Sur ses genoux, elle tenait un cadeau fait de tout ce qui avait poussé sur l’île.']
  ],
  threads:[
   ['Le fil de bourgeons','Entre cerisiers et bambous','Un nœud par printemps. Sana pouvait retrouver à tâtons celui où Noé avait écrit pour la première fois « Je t’embrasse ».'],
   ['Le fil de braise','Dans le village des rizières','Les enfants l’avaient tiré du four avec des pincettes. Le soir, il dessinait deux mains rouges sur le plafond.'],
   ['Le fil de neige','Entre le pic et les hautes herbes','À une extrémité de ce fil, la neige fondait. À l’autre, elle commençait tout juste à tomber.']
  ],
  branches:[
   ['Trente printemps',
    'Elle ouvrit un livre de fleurs pressées. Il fallut à la seconde le temps de parcourir chaque page, chaque pétale, chaque nervure.',
    'Ils eurent le temps de se raconter leur vie et de se disputer sur l’endroit où ranger les tasses.',
    'Quand le printemps entra pour de bon dans la maison, Sana trouva deux crochets vissés de chaque côté de l’évier.'],
   ['Le repas',
    'Dans la boîte chaude, chaque grain de riz contenait un jour de printemps. Noé en prit un entre ses doigts. Le soleil se leva sur leur table.',
    'Ils partagèrent le premier bol en regardant tomber la neige. Il en restait assez pour toute une vie.',
    '« Tu chantes vraiment si mal ? » demanda Sana. Il lui montra.'],
   ['La seconde en voyage',
    'Sana posa un petit bateau sur l’eau. La seconde grimpa à bord et le courant la porta de bassin en bassin.',
    'Ils longèrent la rive à pas lents. À chaque écluse il l’aida à descendre. À la troisième, elle l’aida à remonter.',
    'Tout au bout, sur la mer immense, il leur restait à décider où aller ensemble.']
  ],
  secret:['L’adresse',
   'Dans le Jardin des retrouvailles, le facteur trouva enfin une lettre pour lui. Deux écritures s’y relayaient, une ligne sur deux.',
   '« Nous avons souvent pensé à vous, qui passiez l’été et l’automne à porter le poids de deux absences. Nous vous avons gardé une place à table. »',
   'Il mit sa belle veste. Pour une fois, il frappa à la porte.']
 }),
 12:volume(12,{
  hero:'Élio',title:'Le dernier emprunt',cover:'windTemple',
  action:'Bâtir le temple',short:'le temple',monument:'Le Temple des cent vents',
  effect:'Sous le toit tourne une roue de prière. Des grues de papier prennent leur envol.',
  pages:[
   ['Le poids d’un mot',
    'La bibliothèque de Célestève tenait au ciel par cent fils. Au bout de chaque fil, sur une île différente, quelqu’un devait se rappeler une histoire.',
    'Il restait un fil. Élio, le dernier gardien, te tendit les ciseaux. « Je vais oublier le dernier mot. Si on attend, elle tombera sur les maisons. »',
    'Tu lui demandas quel mot. « C’est le nom de la plante dont on fait les pages. Elle pousse **entre l’étang aux lotus et la rive de galets**. »'],
   ['Salle des cartes',
    '« Roseau ! » La bibliothèque remonta de trois marches. Vous entrâtes en courant. Dans la salle des cartes, un seul livre pesait si lourd que ses pieds de bronze avaient traversé le plancher.',
    'Sur toutes les pages, le même jour d’été. En marge, de la main du gardien, un vœu. « Que personne n’ait jamais à regretter cette journée. »',
    'Élio trempa son doigt dans une tache encore fraîche. « On préparait cette encre **au bord du bassin, dans les bambous**. Elle ne s’efface qu’à la première gelée. »'],
   ['La page qui ne tournait plus',
    'Sur la dernière image, une petite fille tendait une cerise à Élio, encore enfant. « Ma première lectrice, dit-il. Elle revenait tous les étés. »',
    'Partout où l’on avait ouvert le livre, le même soleil était revenu. Les enfants avaient cessé de grandir. Puis on avait oublié le nom des fruits d’automne, celui des vents d’hiver, celui des îles où ils soufflaient.',
    'Sur le dos de la couverture, la petite avait gravé un chemin. Il menait **aux cerisiers contre le pic de jade**.'],
   ['La fiche de prêt',
    'Au pied du premier arbre, une boîte contenait cent fiches de prêt. Sur chacune, une autre main avait demandé à garder le jour parfait un peu plus longtemps.',
    'La centième portait le nom d’Élio. Sous la boîte, sa première lectrice avait glissé une autre demande. « Je voudrais emprunter demain. » Au-dessous, le tampon du gardien. REFUSÉ. Élio passa la main sur les lettres rouges.',
    '« Je croyais que si les gens emportaient les livres, il ne resterait rien ici. » Au-dessus de vous, le dernier fil commença à se défaire.'],
   ['Date de retour',
    'Tu rouvris le livre à la page de la cerise. Dans la marge, tu dessinas le noyau. Puis un tout petit arbre, avec une feuille jaune. Sur le bronze une pellicule de gel apparut.',
    'La page se tourna enfin. Toutes les îles disparues avaient laissé dans le papier un creux de la forme de leurs côtes.',
    'Élio souleva les ciseaux. Tu lui montras le dos du livre. « Coupe ici. Une page pour chacun. » Il fallait encore trouver comment les distribuer avant la chute.']
  ],
  threads:[
   ['Le fil de roseau','Entre galets et lotus','Élio souffla dans une tige. À la première note, tous les signets de la bibliothèque se dressèrent comme des oreilles.'],
   ['Le fil d’encre','Dans les bambous près du bassin','Sous la manche du gardien, le fil continua d’écrire. Sa main se couvrit de noms qu’il croyait avoir oubliés.'],
   ['Le fil de mémoire','Entre le pic et les cerisiers','En le pinçant, tu entendis le bruit très précis d’un noyau de cerise qui tombe dans une assiette en fer.']
  ],
  branches:[
   ['Les liseuses',
    'Tu glissas chaque feuille entre deux bambous. Le vent se leva. La forêt lut à voix haute, et par toutes les fenêtres on se pencha pour entendre la suite.',
    'À mesure qu’une voix reprenait un récit, un fil neuf se tendait. Bientôt la bibliothèque flotta au-dessus des cimes, légère comme un cerf-volant.',
    'Élio descendit par l’échelle. Ce soir il voulait qu’on lui lise une histoire.'],
   ['La grande réplique',
    'Élio lut la première ligne face aux montagnes. Chaque pic la renvoya vers une autre vallée. Tu lus la deuxième. Une voix sur l’autre versant inventa la troisième.',
    'Quand le fil céda, les montagnes retentissaient de cent versions de la même aventure. La bibliothèque vint se poser en douceur sur leurs voix.',
    'À l’aube un écho revint de beaucoup plus loin que les autres. « Tu as dessiné le noyau ! » Élio reconnut le rire de sa première lectrice.'],
   ['La bibliothèque à domicile',
    'Chaque toit reçut une feuille. À la veillée, on alla chez le voisin réclamer la suite. Les soupes refroidirent dans les bols et les petits s’endormirent dans des lits inconnus.',
    'La bibliothèque vide descendit au milieu du village. Le matin, on y installa une grande table pour que tout le monde puisse y déjeuner ensemble.',
    'Élio emprunta la salière. Pour la première fois de sa vie, il oublia de préciser la date de retour.']
  ],
  secret:['La cent unième fiche',
   'Au Temple des cent vents, une grue de papier se posa sur ta manche. Dans ses plis, quatre lignes de la première lectrice.',
   '« Au printemps, je me rappelle où nous avions enterré le noyau. En été, je grimpe à l’arbre. En automne, j’apprends à une petite fille à en planter un autre. En hiver, je garde le sien au sec. »',
   'Élio retourna la fiche de prêt. À côté du mot « demain », il écrivit « Accordé ».']
 })
}
