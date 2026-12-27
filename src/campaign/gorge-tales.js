import {gorgeIslands} from '../data/gorge-islands.js'

const terrain={
 rock:[0,'Falaise','une falaise d’ocre','Aligne les falaises.'],
 forest:[1,'Cédraie','une cédraie','Rapproche les cédraies.'],
 hamlet:[2,'Village','un village de corniche','Relie les villages de corniche.'],
 meadow:[3,'Vallée','une vallée fleurie','Réunis les vallées fleuries.'],
 water:[4,'Torrent','un torrent','Relie les torrents.'],
 field:[5,'Safran','un champ de safran','Agrandis les champs de safran.'],
 marsh:[7,'Source','une source','Réunis les sources.'],
 sand:[9,'Grève','une grève de grès','Étire les grèves de grès.'],
 orchard:[10,'Abricotiers','des abricotiers','Étends les rangs d’abricotiers.']
}

function volume(id,hero,title,monument,short,effect,pages,stones,branches,secret){
 const {patterns,endings,seasonLength}=gorgeIslands[id]
 return {hero,title,monument,short,effect,action:'Poser '+short,cover:'gorge'+id,patterns,
  layouts:patterns.map(pair=>pair.map(f=>terrain[f][0])),
  places:stones.map(t=>t[1]),
  pages:pages.map(([name,...text],i)=>({at:i*seasonLength,name,text})),
  objects:stones.map(([name,hint,...text],i)=>({
   id:'stone'+(i+1),name,hint,text,
   rule:'Réunis '+patterns[i].map(f=>terrain[f][2]).join(' et ')+'.'
  })),
  endings:branches.map(([name,...text],i)=>{
   const family=endings[i],[,label,,hint]=terrain[family]
   return {id:family,family,label,hint,name,text}
  }),
  secret:{id:'secret',name:secret[0],text:secret.slice(1)}
 }
}
export const gorgeTales={
 13:volume(13,'Isa','La voix de demain','L’Orgue des falaises','l’orgue','Le vent s’engouffre entre les tuyaux de pierre.',[
  ['L’appel',
   '« Au secours ! » Le cri fit tomber la tartine d’Isa. Elle se reconnut au petit sifflement qui passait entre ses deux dents de devant.',
   'Les falaises de Rochebrune répétaient le lendemain ce qu’on leur confiait la veille. Or hier, à cette heure, Isa dormait.',
   'Elle descendit à la carrière. Le cri avait jailli **du torrent au pied de la falaise**.'],
  ['L’expérience',
   'Isa prit un caillou. « Je vais le lancer. » Avant qu’elle ouvre la main, la carrière répondit par un grand plouf.',
   'Elle empocha le caillou. Le silence qui suivit lui donna le vertige.',
   'Un pas craqua **dans la cédraie au bord de la vallée fleurie**. Sur le sentier, ses deux sabots attendaient, sagement rangés.'],
  ['Pieds nus',
   'C’étaient bien les siens. Il manquait un clou au talon gauche. Isa baissa les yeux sur ses pieds chaussés.',
   'D’en bas montait déjà le fracas d’un éboulement. Elle se déchaussa pour courir plus vite.',
   'Sur **la grève de grès sous le village**, son petit frère avait installé une rangée de chaises, face à la paroi.'],
  ['Première représentation',
   '« Tu arrives juste à temps ! » Son frère avait découvert une fente qui répétait les bruits du lendemain. On avait vendu toutes les places.',
   'Dans la paroi, un premier caillou roula. L’un des spectateurs en reçut la poussière sur le nez. Il applaudit.',
   'Isa ramassa une poignée de gravier et la jeta contre les chaises. Tout le monde se leva pour protester.'],
  ['Le bon moment',
   '« Au secours ! » cria Isa, et cette fois, elle sentit l’air siffler entre ses dents. Le public détala.',
   'Derrière les dernières chaises, la falaise s’écroula. Pas un blessé. On retrouva même la caisse de la recette.',
   'Le lendemain, son frère vint la chercher. Il voulait savoir ce qu’on allait faire de tout ce silence.']
 ],[
  ['La pierre du plongeon','Dans le torrent sous la falaise','Une poche d’air reste prise dans le grès. Quand Isa souffle dessus, elle entend le caillou qu’elle n’a jamais lancé.'],
  ['La pierre aux deux pas','Entre cèdres et vallée','Au revers, deux petits creux épousent exactement les talons d’Isa. Il manque un clou à gauche.'],
  ['La pierre du parterre','Sur la grève du village','Il y a encore un ticket coincé dans la fente. Fauteuil 3, première rangée, spectacle de demain.']
 ],[
  ['Le facteur d’orgues','Isa choisit trois pans de falaise restés debout. Elle y creusa des tuyaux de longueur différente. Son frère se chargea des billets.','Les soirs de concert, on entendait les applaudissements de la veille. Ça donnait du courage aux débutants.'],
  ['À contre-courant','Ils mirent à l’eau de petites roues de moulin. La première jouait une note, la suivante la reprenait un peu plus bas.','Une nuit, le torrent remonta toute la chanson. Au matin, Isa avait retrouvé la voix de leur mère.'],
  ['La tournée des cuisines','Ils frappèrent aux portes pour recueillir les bruits qui manquaient. Une louche contre le cuivre, un couteau sur le pain, le rire gras du pâtissier.','Le frère d’Isa vendit les places. À l’entracte, les musiciens servirent le dîner.']
 ],['Deux places à part','Sous le banc de l’orgue, Isa rangea ses sabots. Le lendemain, ils étaient quatre. Cette fois elle garda les deux paires.']),
 14:volume(14,'Berthe','La confiture de vent','Le Moulin des vents','le moulin','Les ailes tournent au-dessus des terrasses d’abricotiers.',[
  ['La récolte',
   'Le vent avait encore secoué les abricotiers avant l’heure. Berthe, qui comptait bien gagner le concours de confiture, ouvrit vingt-quatre bocaux et attendit la prochaine rafale.',
   'Clac, clac, clac. Elle avait de bons poignets.',
   'Elle cacha les bocaux pleins **sous les abricotiers contre le village**. Le dernier rotait un peu.'],
  ['Une farine bien grossière',
   'Le meunier lui apporta son sac. « Je vous préviens, je n’ai pas pu faire plus fin. » À l’intérieur, il y avait des épis entiers.',
   'Berthe déboucha le plus petit pot. La brise en sortit pliée en quatre et se glissa aussitôt sous sa jupe.',
   'On la rattrapa **dans la cédraie au bord du champ de safran**. Elle tremblait de froid.'],
  ['La réclamation',
   '« Trois nuits dans le noir, sans une seule feuille à faire danser ! » La brise réclamait des dommages et intérêts pour ses vingt-trois frères.',
   '« Que voulez-vous ? — Des vacances. » Berthe n’avait jamais imaginé qu’un vent puisse avoir les reins cassés.',
   'Elle installa vingt-quatre hamacs **entre le torrent et la falaise**.'],
  ['Le concours',
   'Le jury arriva à pied, faute de vent dans les voiles. Il faisait chaud. En voyant les hamacs, la présidente ôta ses chaussures.',
   'Berthe servit les abricots tels quels. Du jus coula le long de vingt-quatre mentons invisibles.',
   'Au fond du dernier hamac, un noyau siffla. Le meunier releva la tête.'],
  ['Le contrat',
   'La brise avait retrouvé assez de forces pour cracher son noyau jusqu’au moulin. Une aile fit un quart de tour.',
   '« On pourrait travailler à tour de rôle », dit-elle. Les vingt-trois autres firent semblant de dormir.',
   'Il restait à trouver une façon de réveiller chacun à son heure.']
 ],[
  ['La pierre à bouchon','Aux abricotiers du village','La marque ronde du couvercle est encore tiède. On sent contre sa joue une toute petite haleine sucrée.'],
  ['La pierre à franges','Entre cédraie et safran','Un fil rouge s’est pris au bord. Il indique toujours le côté où se trouve Berthe.'],
  ['La pierre du hamac','Sous la falaise près du torrent','Un nœud de marin y retient un fil d’air. Le meunier y a suspendu sa casquette.']
 ],[
  ['Le réveil à noyaux','Berthe perça les noyaux pour en faire vingt-quatre sifflets. À chaque heure, une aile du moulin soufflait dans le suivant.','La première farine servit à une tarte. Berthe reçut le prix de la meilleure confiture à mâcher.'],
  ['Le grand peigne','Les cèdres peignèrent les courants d’air. Chaque fois qu’une branche rencontrait un épi rebelle, un dormeur se réveillait en sursaut.','Pendant des années les vents de Sureauvent portèrent la raie sur le côté.'],
  ['L’horloge des fleurs','Berthe observa les fleurs des vallées. Aucune n’ouvrait ses pétales à la même heure. Elle installa un dormeur sous chaque bouquet.','Le service du matin revenait au vent qui éternuait le plus fort. Il était très ponctuel.']
 ],['Le dernier pot','Dans le dernier bocal, le meunier trouva un mot. « Pour les jours où je n’aurai pas le courage. » Il y mit un peu de farine et le rapporta à Berthe.']),
 15:volume(15,'Nour','La fille qui courait vers la mer','Le Sablier des dunes','le sablier','Le sable glisse entre deux coupes de verre ambré.',[
  ['Les traces',
   'Les pas de Nour avaient douze ans. Tous les soirs à marée basse, ils coupaient la plage en courant vers la dernière barque. À côté, des pas plus petits s’arrêtaient net.',
   'Nour avait essayé le balai, la pelle et même un troupeau de chèvres.',
   'Ce matin elle attendait **sur la grève où débouche le torrent**. L’eau viendrait bien à bout du sable.'],
  ['Deux par deux',
   'Le courant lava toute la grève. Les petites empreintes restèrent, deux par deux. Sa sœur avait donc sauté à pieds joints. Nour se souvenait pourtant de l’avoir entendue pleurer.',
   'Elle enleva ses sandales. Une poignée de noyaux roula sur le grès.',
   'Sa sœur en avait toujours plein les poches. Elle les ramassait **sous les abricotiers du village**.'],
  ['Le jeu',
   'Nour posa un noyau dans chaque creux. Deux cases pour les pieds, une pour la pierre, puis deux. Au bout, elle dessina un grand rond.',
   '« Le ciel, c’est de l’autre côté. » Une femme aux cheveux gris venait de poser son panier.',
   'Elle montra **la source au pied de la falaise**. « Tu trichais déjà à l’époque. »'],
  ['La seconde barque',
   'Nour connaissait ce petit pli à gauche de la bouche. Elle avait passé sa vie à le chercher sur les quais.',
   '« Tu n’es pas montée. — Le bateau prenait l’eau. Tu es partie chercher de l’aide. Tu m’avais dit de faire une marelle en attendant. »',
   'Une autre barque était venue par le nord. Elles avaient vécu sur deux rues flottantes à trois jours de voile.'],
  ['À toi',
   'Nour parlait encore quand sa sœur lui mit un noyau dans la main. « Je t’ai attendue jusqu’au ciel. Maintenant c’est ton tour. »',
   'Elles n’avaient plus les genoux de leurs dix ans. La mer montait déjà.',
   'Nour choisit l’endroit où tracer la première case.']
 ],[
  ['La pierre du départ','À la grève du torrent','L’eau a poli le côté qui dépassait de la poche de Nour. L’autre garde les angles de son enfance.'],
  ['La pierre à noyau','Sous les abricotiers du village','La marque d’une petite dent dans le noyau suffit à Nour pour reconnaître sa sœur.'],
  ['La pierre du ciel','À la source sous la falaise','Douze traits à la craie se superposent. On a refait la dernière case chaque matin.']
 ],[
  ['La grande marelle','Sur le sable, elles tracèrent des cases assez larges pour marcher côte à côte. Puis elles trichèrent toutes les deux.','Au matin, deux rangées de pas ridés traversaient la grève. Nour rangea le balai.'],
  ['Le raccourci','Nour posa son noyau au bord d’une source. D’un bond, son reflet passa sous terre et ressortit au milieu du ciel.','Sa sœur déclara le coup valable. Elle avait attendu assez longtemps.'],
  ['La partie du siècle','Elles entaillèrent les cases dans les écorces tombées des cèdres. Chacune en emporta la moitié chez elle.','Tous les dimanches, les deux rues flottantes venaient s’amarrer bord à bord pour la suite de la partie.']
 ],['Le sablier à l’envers','Les deux sœurs renversent le sablier quand la mer monte. Le temps d’un goûter, le sable remonte avec lui.']),
 16:volume(16,'Olan','Douze lanternes','Le Pont des lanternes','le pont','Des lanternes éclairent la traversée de la gorge.',[
  ['La rupture',
   'À la première secousse, Olan saisit la fiole. À la seconde, le pont de Hautefaille partit avec les deux mules et sa sacoche de médecin.',
   'Sur la rive d’en face, une des douze lanternes venait de s’éteindre. Une lumière par enfant malade. Une lumière en moins quand la fièvre les empêchait de parler.',
   'Olan courut **vers la cédraie accrochée à la falaise**. Il lui fallait une perche.'],
  ['La portée',
   'Trop court de six pas. Le torrent mordait déjà le pied des cèdres. Une deuxième lanterne s’éteignit, puis trois ensemble.',
   'Derrière Olan, un claquement de langue. La plus vieille des mules venait de remonter du ravin. Ses oreilles dépassaient à peine du chargement de cordes.',
   'Elle repartit aussitôt **vers la vallée fleurie sous le village**.'],
  ['Les apprentis',
   'Les apprentis cordiers avaient tiré une ligne jusqu’au précipice. Olan reconnut le premier ouvrage des petits malades, un câble gros comme sa cuisse, couvert de nœuds de travers.',
   'Il restait trois lumières. Personne n’était assez fort pour lancer le câble aussi loin.',
   'La mule se mit à braire. Quelque chose lui répondait **près de la source au bord du safran**.'],
  ['Les deux bouts',
   'Sur l’autre rive, la deuxième mule mâchait tranquillement le bout de sa longe. Olan souleva le licol de la première. Les deux bêtes étaient encore attachées l’une à l’autre.',
   'Il noua le câble à la longe. Les gens d’en face tirèrent. Dans le vide, le premier nœud se défit. Le deuxième tint bon.',
   'Une seule lanterne restait allumée.'],
  ['La traversée',
   'Olan boucla sa ceinture sur le câble. Au milieu, le cuir se fendit. Il parvint à lancer la fiole avant de lâcher prise.',
   'La dernière lumière disparut. Olan sentit le choc de l’eau, puis une traction à la taille.',
   'Quelqu’un, là-haut, avait gardé une corde de plus.']
 ],[
  ['La pierre à encoche','Entre falaise et cédraie','Une entaille à la hauteur d’une main indique la crue précédente. Olan l’a franchie à la nage.'],
  ['La pierre des apprentis','Dans la vallée du village','Les novices s’en servaient pour tenir les brins tendus. On peut encore compter les tours.'],
  ['La pierre des sonnailles','À la source du champ de safran','Deux clochettes en cuivre ont laissé leurs empreintes côte à côte.']
 ],[
  ['La chaîne','Tout le village tenait la corde, jusqu’au boulanger qui avait passé le bout autour de son four. Olan remonta dans un nuage de farine.','À l’aube, douze petites voix réclamèrent du pain.'],
  ['Les haubans','Le câble de secours passait dans la fourche de trois cèdres. En se redressant, les arbres déposèrent Olan sur le toit de l’infirmerie.','À l’intérieur, douze enfants riaient de voir son nez à travers les tuiles.'],
  ['En rappel','Un filin filait de piton en piton au flanc des falaises. Au dernier, une mule plantait ses quatre sabots dans la pierre.','Quand Olan atteignit le sommet, les douze lanternes brillèrent ensemble. Il dut encore partager sa pomme.']
 ],['Le treizième crochet','Au premier soir d’ouverture du pont, les apprentis suspendirent une lanterne de plus. On la laisse allumée pour le médecin de nuit.']),
 17:volume(17,'Solal','Chambre avec baignoire','La Fontaine des sources','la fontaine','L’eau retombe de vasque en vasque au pied des marches.',[
  ['Le locataire',
   'Le poisson posa deux pièces sur le comptoir. « Une chambre au sec, sans vue sur la mer. Et qu’on ne me passe aucun message. »',
   'Solal, dont l’auberge était vide depuis que les fontaines avaient tari, lui donna la chambre nuptiale.',
   'À minuit on frappa de nouveau. Une file de carpes s’étirait **jusqu’à la source du champ de safran**.'],
  ['L’inspection',
   '« Monsieur le ministre est ici ? » demanda la plus grosse, qui portait une serviette pleine de dossiers. Solal regarda les bulles qui passaient sous la porte nuptiale.',
   '« Le ministre de quoi ? — Des fuites. »',
   'On lui montra le dernier rapport. Une tache bleue s’étendait **du torrent aux abricotiers voisins**.'],
  ['La fuite',
   'Au verger, les fruits avaient la taille de citrouilles. Solal en piqua un avec sa clef. Trois litres d’eau et un têtard lui coulèrent dans la manche.',
   'Le ministre avait fait boucher toutes les fissures de l’île. L’eau cherchait une issue.',
   'On entendait le sol gargouiller jusque **dans la cédraie au bord de la grève**.'],
  ['La démission',
   '« Il y avait une petite fuite sous mon bureau, avoua le ministre. Puis j’ai vu toutes les autres. » Il déplia sa carte. Une croix rouge marquait chaque source.',
   'Solal posa son doigt sur la plus grosse. « Et ça ? — Le bouchon principal. »',
   'Au-dessus de leurs têtes, la baignoire nuptiale venait de décoller.'],
  ['Les grands travaux',
   'Solal attrapa la chaînette au vol. Le bouchon céda. Du fond du trou monta un tonnerre de vaisselle.',
   '« Vite, dit le ministre. Il va falloir lui indiquer une sortie ! »',
   'Solal ouvrit la fenêtre et considéra les pentes qui descendaient vers le port.']
 ],[
  ['La pierre du guichet','Au safran près de la source','Un tampon officiel couvre les deux faces. Il représente une goutte rayée d’un grand trait rouge.'],
  ['La pierre à pépins','Au torrent des abricotiers','En l’agitant, on entend le clapotis d’une petite mare et, parfois, un éternuement.'],
  ['La pierre percée','Entre cédraie et grève','Un bouchon parfaitement ajusté ferme le trou. Solal l’a retiré par principe.']
 ],[
  ['La descente','Solal ouvrit toutes les rigoles des torrents. La baignoire dévala la pente, les carpes à bord, le ministre à la barre.','On en fit une attraction. La chambre nuptiale se loue désormais avec deux places au premier rang.'],
  ['La récolte','Il traça une saignée entre les sillons du safran. Au passage de l’eau, une vague mauve remonta les terrasses.','Les carpes y prirent une jolie teinte jaune. Le ministre fut réélu à la couleur.'],
  ['Le règlement','Solal distribua une clef à chaque carpe. Elles rouvrirent les sources une à une. À chaque tour de serrure, une autre fontaine se mit à chanter.','Le ministre demanda à rester. Il est veilleur de nuit et change les joints le dimanche.']
 ],['Un petit déjeuner compris','Depuis ce jour, sur chaque plateau de l’auberge, on trouve un verre d’eau, un abricot et, au cas où, une épuisette.']),
 18:volume(18,'Anou','La paupière du monde','L’Observatoire de l’aube','l’observatoire','La lunette de cuivre veille sur le bord du ciel.',[
  ['L’atelier',
   'Cela faisait neuf ans qu’Anou remontait les réveils sans jamais les laisser sonner. À quoi bon réveiller une île sur laquelle le jour ne se levait plus ?',
   'Ce soir-là, une racine traversa son plancher. Un grand œil doré cligna au bout. Une larme roula sur les lattes.',
   'Par la fenêtre, Anou vit une autre lueur **sous les abricotiers au bord de la vallée**.'],
  ['Les choses endormies',
   'Une paupière s’ouvrit dans chaque abricot. Les fruits regardaient tous en direction du large. À l’horizon, le ciel restait noir.',
   '« Tu cherches quelqu’un ? » demanda Anou. Une racine se glissa dans sa main et tira doucement.',
   'Elle la suivit **jusqu’au torrent qui longeait la cédraie**. Là, la nuit faisait un bruit de pendule.'],
  ['La veille',
   'Sous les eaux, la racine de l’Arbre du Souvenir tenait un fil de lumière tendu vers le large. À chaque battement, le fil s’éclairait. À chaque silence, la racine serrait plus fort.',
   'Depuis combien de temps montait-elle la garde ? Anou posa la joue sur l’écorce brûlante.',
   'Une ombre gigantesque battit des paupières **sur la grève au pied de la falaise**.'],
  ['La relève',
   'La nuit d’Aubecreuse était la paupière de l’Arbre. Il avait fermé son grand œil pour écouter le cœur lointain du Grand Arbre. Il n’osait plus le rouvrir de peur de manquer un battement.',
   '« Dors un peu, dit Anou. Je te réveillerai s’il a besoin de toi. »',
   'Elle courut chercher ses réveils. Pour la première fois de sa vie, elle les mit tous à des heures différentes.'],
  ['Une minute chacun',
   '« Le premier qui sonne prend la garde. Le suivant le remplace. » Un à un, les voisins tendirent les mains.',
   'Au dernier réveil, la racine se desserra. Un trait mince comme une aiguille passa sous le ciel.',
   'Anou emporta sa chaise dehors. Où irait-elle voir le premier matin ?']
 ],[
  ['La pierre à paupière','Aux abricotiers de la vallée','Un mince éclat doré s’ouvre et se ferme entre deux couches de grès.'],
  ['La pierre du balancier','Au torrent des cèdres','Anou a réglé ses réveils sur son battement. Ils retardent tous d’une seconde quand l’Arbre soupire.'],
  ['La pierre du levant','Sur la grève sous la falaise','L’ombre de cette pierre tombe toujours à l’ouest. Anou s’en servait pour retrouver le chemin de son atelier.']
 ],[
  ['À hauteur d’abeille','Elle s’allongea dans les vallées fleuries. Le premier rayon traversa l’aile d’une abeille. La terre entière devint couleur de miel.','Sur son tablier, l’œil de la petite racine dormait enfin.'],
  ['Le bord du ciel','Elle grimpa jusqu’au sommet des falaises. À ses pieds, six îles rouges se tenaient par les racines. Plus loin, le fil de lumière montait et descendait doucement.','Anou posa sa chaise au bord du ciel. Elle resta jusqu’à la deuxième aube.'],
  ['Le café du matin','Anou alla s’asseoir sur le seuil. À la première fenêtre apparut une tasse. À la deuxième, un pot de lait. De porte en porte, le petit déjeuner gagna tous les villages.','Quand le soleil arriva, il y avait une chaise pour lui.']
 ],['La dernière vis','Dans la lunette de l’observatoire, Anou distingua un point vert sur le rocher du Grand Arbre. Elle régla la mise au point. Le point vert venait de se déplier.'])
}
