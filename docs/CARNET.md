# Carnet de développement · Cent Saisons 2

## Publication des versions

À partir de la V4.5, publier chaque nouvelle version du jeu sur [GitHub Pages](https://madec01.github.io/cent-saisons-2/) après les contrôles, puis prévenir Martin quand le jeu installé sur son téléphone peut être mis à jour. Vérifier la version affichée et le cache hors connexion sur le site public. Conserver cette procédure sauf consigne contraire de Martin.

## Taille des régions

Chaque région comporte une île de plus que la précédente. Le Nord compte trois îles et les Brumes d’Opale quatre. Les Hautes-Voiles en comptent cinq (îles 8 à 12). Les Terres des Gorges en comptent six (13 à 18). Les quatre premières régions sont jouables. La numérotation de l’atlas est calculée dans `src/campaign/regions.js` et vérifiée contre les livres publiés.

## Déblocage des tuiles légendaires

Chaque région aura sa propre mécanique. Le Nord conserve la recherche d’objets. Les Brumes d’Opale utilisent des coffrets à mécanismes. Les Hautes-Voiles font tisser trois fils sur un métier. Les Terres des Gorges utilisent les Échos de pierre. Les régions suivantes auront chacune une nouvelle règle à définir avec le joueur.

## V5.17 et démo 1.98 · La mise au point

- En promenade, ouvre le cadre photo et touche « Focale ». L’image se fige, le sujet au centre reste net et les autres plans s’adoucissent selon leur distance. Touche de nouveau « Focale » pour retrouver le cadrage précédent.
- L’effet est réservé au mode photo et désactivé à sa fermeture. La définition du calcul de profondeur est plafonnée. Le relief des ombres de contact a été légèrement renforcé de près.
- Les averses et les flocons réutilisent leurs positions initiales. Le jeu ne transmet à la carte graphique que la partie utile de leurs données lors des mises à jour.

## V5.16 et démo 1.97 · Sept instants à guetter

- Au retour du calme, des pétales s’envolent, les lucioles s’allument en vague ou un sillage prend la couleur du plancton. Dans d’autres conditions, un halo d’hiver, un reflet sur les racines, une nappe de brume ou une cascade irisée peuvent se laisser surprendre.
- Un seul phénomène à la fois, sans notification ni récompense à manquer. Les mouvements réduits désactivent ces apparitions.

## V5.15 et démo 1.96 · Un abri pour le grain

- À l’approche d’une averse, les habitants rejoignent un abri à leur rythme. La vie du port évolue aussi au passage du grain.

## V5.14 et démo 1.95 · De la source au bassin

- Les couleurs des berges se reflètent dans l’eau. Les cascades réagissent progressivement au passage de la pluie.

## V5.13 et démo 1.94 · La brume des vallées

- La brume s’attarde dans les creux et laisse ressortir les hauteurs. Elle s’allège en vue large pour garder les rives lisibles.

## V5.12 et démo 1.93 · La lumière entre les nuages

- Les trouées laissent filtrer de doux rayons de jour. Leur éclat dépend de la couverture du ciel.

## V5.11 et démo 1.92 · De la neige au dégel

- Les flocons dérivent dans le vent. La neige se dépose différemment selon les endroits et les eaux retrouvent leur mouvement pendant le dégel.

## V5.10 et démo 1.91 · Après la pluie

- Le vent incline les filets de pluie. Les toits prennent un reflet, les pierres foncent et les creux gardent plus longtemps l’humidité.
- Le paysage sèche progressivement, plus lentement la nuit ou à l’ombre des nuages.

## V5.9 et démo 1.90 · Le vent dans les cimes

- Les rafales se déplacent en suivant les nuages. Elles traversent les cultures et font frémir la végétation à leur passage. Le rythme varie d’un archipel à l’autre.

## V5.8 et démo 1.89 · Une éclaircie au bout de l’île

- Les averses traversent le paysage. La lumière, les gouttes et les ronds sur les bassins suivent le même front. En se rapprochant, on entend la pluie du lieu que l’on regarde.
- Dans l’orage, la pluie reste plus soutenue. Le réglage de réduction des mouvements ralentit le passage du front.

## V5.7 et démo 1.88 · Trois façons d’écouter

- Dans Son, passe d’Équilibré à Immersion pour entendre le paysage de plus près, ou à Musical pour laisser la première place aux morceaux. « Mes réglages » rappelle les derniers volumes choisis à la main. Les pistes coupées restent muettes lors d’un changement de profil.
- La spatialisation au casque ne mobilise les sources d’ambiance qu’au cours de leur lecture. Les sons atténués derrière un relief continuent de suivre la caméra.

## V5.6 et démo 1.87 · La réponse des terres

- La levée d’une graine reprend la matière de son terrain. Quand une ancienne terre s’épanouit, elle peut répondre à la nouvelle venue.
- Les points ne font plus tinter de clochettes à chaque pose. Plusieurs clôtures simultanées partagent une seule réponse. La signature des six bons côtés reste réservée à cette réussite.

## V5.5 et démo 1.86 · La pluie sur les toits

- En se rapprochant, la pluie change de timbre entre pierres, toitures, arbres et bassins. Des gouttes ponctuent le passage sous les avant-toits et les feuilles humides.
- La neige étouffe les aigus et une réflexion courte et filtrée accompagne le son des gorges. Les morceaux restent indépendants.
- La mer de l’atlas reçoit la teinte régionale attendue par le shader partagé.

## V5.4 et démo 1.85 · Les voix des quatre archipels

- Les sous-bois et les bêtes du Nord, les ports d’Opale, les bambous et bassins des Hautes-Voiles et le vent des Gorges prennent chacun une couleur sonore distincte.
- Des passages courts et espacés apparaissent selon le lieu, l’heure et le temps. Deux ambiances de fond au maximum.

## V5.3 et démo 1.84 · La vie du quai et des chemins

- En gros plan, les pas, les entrées sous les porches, la ligne du pêcheur, les départs du port et le déchargement de la charrette s’entendent au rythme des gestes.
- Des extraits de prises existantes sont espacés dans le temps. Un seul geste s’entend au premier plan, réglable avec les ambiances.

## V5.2 et démo 1.83 · L’oreille du voyageur

- En se rapprochant, le village, les hirondelles, le troupeau et l’eau s’orientent selon la caméra. Le relief assourdit les sons masqués. Le vent reste diffus.
- Le tonnerre conserve la position de l’impact pendant son trajet. Spatialisation binaurale Web Audio avec repli stéréo.

## V5.1 et démo 1.82 · Le souffle continu de l’île

- La brise évolue sans la coupure périodique de la vue générale. La pluie reste audible pendant les pauses entre deux morceaux.
- Les ambiances naturelles se rejoignent en fondu sur près d’une demi-seconde. La pause du jeu et les curseurs muets restent prioritaires.

## V5.0.17 et démo 1.81 · Le bassin et la rive de galets

- À Miralys, la diagonale sombre qui traversait le bassin près de la rive de galets disparaît. À profondeur égale, les deux côtés du lagon ont désormais la même teinte.
- Le limon des étangs aux lotus colore progressivement les eaux voisines. Le mélange suit la distance aux roseaux, y compris au raccord des tuiles.
- Aucune modification des règles, des sauvegardes ni du son.

## V5.0.16 et démo 1.80 · La rivière rejoint la mer

- À Miralys et sur les autres îles, les hauts-fonds et l’écume suivent les deux rives de l’embouchure. Le courant rejoint la mer sans bande claire en travers du chenal.
- Au débouché, la rivière et la mer partagent la couleur de l’archipel. Le sable immergé s’estompe dans le courant et le limon se fond progressivement dans la berge.
- Ces retouches concernent le paysage. Les règles de pose, les scores et les sauvegardes restent inchangés.

## V5.0.15 et démo 1.79 · Les sources des pics de jade

- Sur les pics de jade, les cascades naissent à flanc de roche, sous les sommets et les pagodes. Le courant suit les replats jusqu’au bassin et s’arrête au premier col au lieu de franchir le vide entre deux pics. Au dégel, l’eau reprend le même lit lorsqu’elle rejoint le même bassin.
- Dans les gorges, la neige, la mousse et les nuances de la roche se rejoignent sur les parois. Les corniches restent saillantes.
- Un pincement juste avant le survol final pouvait agrandir toute la page sur téléphone. Le jeu garde désormais la main pendant la transition. Le zoom de l’île reste disponible au bilan et dans « Explorer ».

## V5.0.14 et démo 1.78 · La résonance des graines

- En construction, fais glisser deux doigts ensemble vers le haut ou le bas pour incliner la vue entre 40° et 80°. L’île garde son inclinaison d’une pose à l’autre. Dans le menu, « Recentrer » rétablit aussi l’angle initial.
- Quand une graine arrive en main, une éclaircie traverse les terres de sa famille pendant quelques secondes. Les cerisiers laissent voler des pétales, le vent passe dans les bois et les champs, les eaux se rident et une vague remonte les plages. Touche la graine en main pour retrouver ces repères. Tu peux toujours la faire glisser vers la réserve.
- Les points teintés prolongent une région. Quand un point bat deux fois, il permet de réunir des régions séparées. Au premier toucher, leur mouvement converge vers la future terre. Le second toucher confirme la pose. En mouvements réduits, la taille et la teinte des repères suffisent.
- Le guide de Brindelune explique ces gestes et le manuel permet de les retrouver. Les règles, les points et les sauvegardes restent inchangés.

## V5.0.13 et démo 1.77 · Des îles plus fluides, un calque plus léger

- Quand tu poses une graine, le jeu réutilise les sols restés identiques. Il vérifie les raccords du relief, les sillons, les rives et le tracé des gorges. Il recalcule les berges en mouvement, les terrains transformés et les transitions saisonnières qui en ont besoin. Les décors et les chemins continuent à évoluer.
- Sur grand plateau tactile, le mode Détaillé simplifie les modèles lointains en vue d’ensemble et restitue les détails au rapprochement et en photo. Le réglage Léger espace les calculs des ombres. Feuilles, lucioles et embruns hors champ demandent moins de calculs.
- Le rameau laisse davantage voir le paysage. La légende se fait plus compacte et les pourcentages évitent ses bandeaux. Un indice qui manquerait de place près de la graine reste accessible dans « Détail ».
- Sur les grandes îles, zoomer pendant un aperçu rapproche doucement la zone de pose. Les objets à chercher prennent moins de place en gros plan. La lumière de lune aide à lire le sol pendant la construction et le texte reste contrasté sur la neige.
- Dans les Terres des Gorges, le pied du grès descend plus progressivement vers la plaine et la neige des escarpements laisse transparaître la roche.

## V5.0.12 et démo 1.76 · Les nouveautés du voyage

- Après une première restauration, touche « Carte » au bilan. Si cette escale ouvre une nouvelle possibilité, un feuillet illustré explique son intérêt, montre la commande et décrit le geste à faire. La carte et le récit attendent la fin de la lecture.
- Quatorze fiches accompagnent le voyage. À la sortie de Plumepré, le Souffle de vie et les coffres d’Opale ont chacun leur page. Les quatre pouvoirs arrivent séparément, au fil des îles. La démo présente uniquement ses cinq fiches.
- Tu peux passer les fiches et les relire dans ☰ → Guide et objectif → Nouveautés du voyage, même avec les conseils désactivés ou sur une ancienne partie. Les visites, les variantes et les nouvelles tentatives ne relancent pas la présentation.

## V5.0.11 et démo 1.75 · Le torrent et les pics de jade

- Les sommets de jade et le Ravin boisé retrouvent leurs silhouettes libres. Les ponts des villages prolongent les chemins sur les deux berges. Aucun pont supplémentaire ne barre une gorge sauvage.
- Quand une rivière rejoint la mer entre deux versants, la vallée suit les méandres d’un bout à l’autre du massif. Une petite vasque s’ouvre sous la chute et le courant accélère dans les étranglements. Si la mer se referme, les eaux enclavées gardent leur lac. Le guide de Rocambre explique comment composer ce paysage.
- Les couches de roche, les corniches, les replats arborés et les ravins secs varient avec le relief et la région. Les plantations du Souffle de vie restent sur les corniches, les grues décoratives cherchent une rive calme et les indices en forme de rides suivent le cours d’eau.
- La Graine des Gorges réutilise le lit du torrent sur une rivière compatible, sans superposer un décor à l’eau. Les règles de pose, le score historique et les sauvegardes sont inchangés.
- Contrôles sur six orientations, raccord des sols, embouchures et sauvegardes. Rendus WebGL en portrait simulé dans les quatre archipels.

## V5.0.10 et démo 1.74 · Des arbres à l’échelle des montagnes

- Sur les quatre archipels, les arbres des massifs sont proportionnés à la hauteur du sommet et deviennent plus petits en altitude. La croissance du Souffle de vie et les bosquets de clôture suivent la même règle.
- Le pied du tronc prend appui sur la facette du sol affichée. Une fois les blocs rocheux en place, les pins peuvent tourner leur couronne vers la lumière. Si le tronc ou le feuillage manque de place, le jeu cherche un replat proche et laisse la paroi nue en dernier recours.
- Les chutes d’eau, les chemins et les belvédères gardent un passage. Les forêts de plaine, les points et les sauvegardes sont inchangés.
- Comparaison à cadrage identique avec la V5.0.9 sur une scène de montagne à forte harmonie dans les quatre régions, sous deux angles en WebGL mobile simulé. Tests de pente, d’ancrage, de taille, de stabilité, de roche et de cascade dans tests/alpine.mjs.

## V5.0.9 et démo 1.73 · L’aperçu du défi paysage

- Avec le rameau ouvert, le défi paysage rejoint le détail de la pose afin de dégager les pourcentages des terres voisines. Sans le calque, l’indication reste au-dessus de la rive.

## V5.0.8 et démo 1.72 · Le calque d’épanouissement

- Le rameau près du score ouvre la vue des terres. Les pourcentages sur l’île représentent les six rangs locaux d’épanouissement. Le chiffre du rameau et son multiplicateur restent ceux de l’île entière.
- Un toucher sur une terre isole sa région en or et colore ses voisines. Un liseré vert fin signale un bon lien, un double trait un excellent lien et des tirets corail un désaccord. Un second toucher dans cette région ramène à la vue d’ensemble.
- Avec le calque ouvert, un appui long affiche le bilan des côtés et leurs signes. Hors calque, la fiche détaillée est conservée. À grande distance les chiffres s’effacent pour ne pas se superposer. Le zoom les fait revenir.
- Guide et aide actualisés. Aucune modification du calcul de l’harmonie, des scores, des sauvegardes ou de la pose en deux temps. Vérifications tactiles et visuelles sur Portécume, en navigateur mobile simulé.

## V5.0.7 et démo 1.71 · La fleur du Souvenir

- Lors du survol de fin, la fête du plus grand village prend de l’ampleur avec l’harmonie finale de toute l’île. Les six paliers du Souffle de vie donnent 6, 8, 10, 12, 14 puis 16 tirs. La hauteur et la largeur du bouquet augmentent aussi entre les paliers.
- À 75 %, deux éventails d’ambre précèdent le saule d’or. À partir de 90 %, une fleur à six pétales s’ouvre autour d’un cœur de jade, entre deux couronnes qui accompagnent le recul de la caméra.
- La relecture reprend le pourcentage du souvenir, même si le meilleur niveau de la partie était supérieur. Sans harmonie enregistrée, le spectacle original de douze tirs reste intact. Le guide du Souffle précise le rôle de l’harmonie.
- Aucun changement des points, des sauvegardes, des fêtes de clôture, de la durée ou de la musique. Le rendu conserve un seul lot et respecte les réglages de confort. Contrôles sur les six paliers, en qualité normale et légère, et comparaison sur le même village en WebGL mobile simulé.

## V5.0.6 et démo 1.70 · Le ciel derrière les îles

- Correction d’un défaut intermittent des promenades « Balade de l’île » et « Paysages ». En vue Relief, le ciel pouvait recouvrir le terrain, les bâtiments et les embarcations d’un aplat rose ou bleu, en laissant les passants visibles.
- Le ciel reste au fond de la scène quelle que soit la distance de la caméra. Le cadrage, les mouvements, les couleurs du ciel et les sauvegardes sont inchangés.
- Défaut reproduit sur une scène portuaire de Portécume. Comparaisons avant/après sur neuf cadrages et éclairages en WebGL mobile simulé. Contrôle des pixels au centre de l’île avec et sans le ciel pendant le recul de la caméra.

## V5.0.5 et démo 1.69 · Des découvertes au rythme du voyage

- Sur Brindelune, Rocambre et Plumepré, les succès rejoignent le Livre des Merveilles sans interrompre la partie. Le bilan de chaque île regroupe ses cachets dans « Détails ». Touche une illustration pour relire son histoire.
- Dès Portécume, un seul parchemin au maximum par île et par session, avec au moins 90 secondes entre deux annonces. Les découvertes proches se regroupent. Le guide, le survol, la promenade et les gestes passent en premier. Les annonces périmées, interrompues ou issues d’un import ne reviennent pas.
- Les associations gardent leurs points et leurs décors. Leurs cachets distinguent davantage les grandes compositions, comme trois champs autour du hameau, une rivière de quatre terres ou une forêt close de trois terres. « Trois lumières » et « Trois voix » se construisent sur trois îles différentes. Les rencontres du ciel et de la mer se découvrent en promenade ou en explorant une île restaurée.
- Les cachets obtenus restent acquis. Sur le même parcours de construction privilégiant les points, le nombre de succès à Brindelune passe de neuf à trois. Les 18 îles et les sept îles de la démo gardent leurs conditions de progression.

## V5.0.4 et démo 1.68 · Retrouver le guide en cours de partie

- « Passer le guide » sur Brindelune et « Masquer les conseils pour cette île » s’appliquent à la tentative en cours. Les conseils reviennent sur la prochaine île inédite. Les anciennes sauvegardes qui coupaient tout le guide retrouvent les leçons au-delà de Brindelune.
- Dans le menu ☰, « Reprendre le guide » revient en tête quand les conseils sont coupés, y compris pendant une nouvelle tentative sur une île restaurée. Entre deux leçons, un court rappel confirme la reprise. « Guide et objectif » conserve les leçons à relire.
- Les points dorés de Brindelune reprennent si les premières poses suivent toujours le parcours. Sur un tracé différent, le guide explique les poses libres. Le plateau et les points restent en place.

## V5.0.3 et démo 1.67 · Les feux du Souvenir

- Pendant le survol nocturne, douze fusées partent du plus grand hameau. Les fleurs de jade et de corail s’ouvrent de part et d’autre d’une rosace. Un saule d’or laisse retomber ses braises pendant que la caméra s’éloigne. Les couleurs se reflètent sur la mer et éclairent brièvement les toits. Le survol garde sa durée et sa musique.
- À la clôture d’un village, la fête pyrotechnique tient en quatre tirs rapprochés. Les conditions de déclenchement et les fêtes de jour restent inchangées.
- Les traînées en volume sont dessinées en un seul appel. La qualité légère réduit les étincelles, les éclairs atténués adoucissent les lueurs et le réglage de réduction des animations coupe le spectacle. Les effets ne persistent pas au retour à la carte. Aucun changement de score ou de sauvegarde.

## V5.0.2 et démo 1.66 · Les chemins du soir et la fluidité des grandes îles

- Les Sylvènes se répondent en décalé, s’attardent parfois et regagnent les maisons reliées aux chemins à la tombée du jour. Des regards accompagnent brièvement les phénomènes du ciel. Les oies alternent vol battu et plané, avec un axe et un espacement propres à chaque région. Au printemps, les canetons suivent les virages de leur parent.
- Les sommets du terrain consultent un index des points côtiers proches. Chaque face calcule sa normale une seule fois. Le cache des intérieurs secs oublie les parcelles retirées et tient compte des entrées de grottes. Les positions, teintes et normales sont identiques au rendu de référence sur quatre compositions. Le paysage n’est pas encore entièrement mis à jour tuile par tuile.
- Dans le jeu complet, Journal de bord → Développeur → Grande île · 5 minutes de fluidité permet de comparer cinq périodes sur Célestève sans toucher à la campagne. Les FPS, pics et changements de qualité sont locaux. La chauffe et l’autonomie restent à mesurer sur téléphone.
- [Bilan étape par étape et protocole mobile](CONSOLIDATION-V5.md). La [fiche d’observation](ESSAI-DEMO.html) ouvre la démo autonome. Aucun changement de progression ou de sauvegarde.

## V5.0.1 et démo 1.65 · Un horizon dégagé à Portécume

- En passant à Horizon, la caméra tient aussi compte du volume des blocs rocheux. Sur le village de test de Portécume, un décalage d’environ 16° dégage le quai. La rotation manuelle reste libre.
- La lanterne du voilier se reflète dans quelques rides courtes, moins orangées. Dans les Gorges, le vent découvre davantage de grès en hiver, dans la couleur du terrain et dans le dépôt de neige.
- Contrôles sur une composition de 46 terres en WebGL, de nuit en mer et de jour sur l’île. Test de cadrage en portrait dans tests/promenade.mjs. Aucun changement de règle, d’interface ou de sauvegarde.

## V5.0 et démo 1.64 · Consolidation des quatre archipels

- Dans Journal de bord → Sauvegardes, une copie de secours permet de revenir à l’ouverture précédente ou à la partie qui précédait un import. Confirmation obligatoire, priorité à la sauvegarde principale si l’espace manque, suppression à la réinitialisation. La démo conserve sa propre copie.
- L’aide de l’album explique le cadrage, la grille et le retour des marqueurs. Guide et atlas vérifiés pour les 18 îles et les sept de la démo. Le contrôle `node tools/check-region.mjs` prépare la série 19 à 25 sans la rendre accessible.
- Trois parcours de référence donnent les mêmes résultats qu’en V4.99. Les résultats des 600 autres simulations, le protocole et les limites de mesure sont dans [le bilan V5.0](CONTROLES-V5.md).
- Sur un même paysage de 46 terres en vue Horizon, après la première image, le rendu passe de 367 641 à 330 767 triangles à 13 h et de 359 041 à 322 287 à 23 h. Mesures Chromium de cette seule scène. Fluidité, chauffe, autonomie et audio encore à apprécier sur appareil réel.

## V4.103 et démo 1.63 · L’horizon et les cartes postales

- En passant à Horizon, la caméra cherche un passage dégagé entre les reliefs puis laisse le joueur orienter la vue. Les marqueurs de voyage et les objets à trouver s’effacent pendant la promenade. Ciel voilé, profondeur atmosphérique et lune de nuit.
- L’œil permet de suivre le paysage ou les scènes de vie, de s’arrêter et de reprendre la main. Le son des ambiances tient compte de l’orientation. L’aide explique les gestes et le cadrage.
- Pendant la promenade, un premier toucher sur l’appareil ouvre le cadre. Le suivant prend le cliché. Format écran, carré, paysage, portrait ou carte postale, grille facultative, pause et rendu HD jusqu’à 2 048 px. La grille reste hors de l’image.
- Essais tactiles sous Chromium avec rendu logiciel, dont les téléchargements sur 320 × 568, les mouvements réduits et le retour au cadrage initial sur Célestève. La fluidité sur téléphone physique reste à mesurer.

## V4.102 et démo 1.62 · La vie des ports et les terrasses

- Même charpente pour le voilier proche et sa version allégée, de 4 566 à 724 triangles. Même courbe des deux voiles, mêmes fenêtres et mêmes hauteurs. Écume diffuse et irrégulière, retrait des deux files de gouttes du voilier.
- Les caboteurs ont des périodes propres à chaque région. Jusqu’à deux quais disposent d’un marin qui salue et d’un porteur qui reprend le poisson pour le village. Le travail au marché, les récoltes, la pêche et le rappel du troupeau tiennent compte de la lumière, de la pluie ou des saisons. Aucun nouveau collectible.
- Épaules plus longues autour des sommets du Nord. Dans les Gorges, les corniches se creusent et la neige de hauteur se dépose en poches discontinues. À Séliane, les quatre courbes de niveau sont moins hautes et les talus rejoignent le vrai sol sur les flancs et aux extrémités.
- Contrôles des douze embarcations régionales, géométries, quatre terrasses, scènes de vie et passage jour-nuit. Pas de modification des règles ou du format de partie.

## V4.101 et démo 1.61 · Le Souffle de vie, de la lisière à la canopée

- Les douze terrains réutilisent leurs propres espèces. Les massifs et les grands sujets gagnent progressivement en volume, particulièrement à partir du troisième rang. Ancêtres en forêt et floraison de bordure au pâturage. Les édifices conservent leur taille.
- Les désaccords limitent la floraison jusqu’à 28 %. Un nouveau lien peut la raviver. Le rang et le score restent intacts. Les mentions remarquable, rare et exceptionnelle correspondent aux rangs 4, 5 et 6, y compris sur les anciennes terres.
- L’aperçu indique les évolutions ou la fraction de point reportée. Le détail explicite le calcul. Le guide de Portécume et l’appui long expliquent la floraison freinée. La réponse sonore des liens reste brève et la signature complète réservée aux six côtés.
- Vérification des quatre saisons, quatre régions, scores, crédit, reprise et annulation. Le script tools/voyages.mjs compare six stratégies de construction sur les dix-huit îles.

## V4.100 et démo 1.60 · Diagnostic et coût de la promenade

- Dans les scénarios DEV, « Diagnostic automatique » enchaîne huit essais sur des copies temporaires, du premier rivage à l’horizon, avec orage, pose et saison. Les mesures se copient depuis le panneau. Le diagnostic reste hors de la démo.
- En perspective, les grands lots de végétation distinguent les modèles proches des silhouettes du fond. Les variations de zoom conservent une marge avant de changer de modèle. Les ombres continuent d’utiliser les originaux.
- Le cache des sols secs reprend des rangées entières. Contrôle sommet par sommet et teinte par teinte sur Brindelune, Selbrune et Célestève. Identité confirmée, sans gain de temps démontré dans le navigateur logiciel.
- Moins de fumée hors champ et en qualité légère. Mise au repos dans l’album et les panneaux de lecture supplémentaires. La mesure physique du débit, de la chauffe et de la batterie reste ouverte.

## V4.99 et démo 1.59 · Trois regards sur l’île

- Dans la promenade ouverte par l’œil, « Dessus », « Relief » et « Horizon » cadrent le même lieu. Le choix interrompt la balade. « Reprendre la balade » la relance depuis le point de vue choisi. L’œil restitue le cadrage de jeu.
- Glisser deux doigts ensemble vers le haut ou le bas incline la caméra. Pincer et tourner restent disponibles. La construction garde ses gestes et sa projection d’origine.
- La perspective s’ouvre progressivement avec l’inclinaison. Le ciel de la traversée rejoint la mer dans la brume. La caméra tient compte du relief entre le regard et le sujet. En mouvements réduits ou à l’arrêt, le changement d’angle est immédiat.
- Leçon de la huitième pose de Brindelune et aide de la caméra actualisées. Aucun changement de sauvegarde, de score ni de placement.
- Vérification sous Chromium tactile simulé en 320 × 568, 360 × 740 et 740 × 360, retour à la construction et à l’île terminée. Captures WebGL du même village de jour et de nuit. La charge graphique augmente quand l’horizon laisse voir davantage de terres. La fluidité reste à valider sur téléphone physique.

## V4.98 et démo 1.58 · Les îles en miniature

- Mer. Barques, pêcheurs et marchands partagent des coques et voilures adaptées aux quatre mers. Le navigateur tient la barre. Sillage, roulis et fanal varient avec la marche et la nuit.
- Relief. Arêtes, pieds de pente, fissures et mousses relient le rocher aux terres. Le vent et la pente dégagent des faces sous la neige. Les sources émergent entre des blocs humides.
- Villages. Rues, cours, quais et terrasses suivent les accès et le relief. Le Souffle enrichit les abords des maisons. Les sites de récit gardent leur parvis.
- Végétation. Des bouquets de cerisiers d’âges différents, des clairières et des herbes hautes alternent avec des zones dégagées.
- Cultures. Haies, murets, abreuvoirs en pierre ou en bois, enclos irréguliers et rizières en eau suivent le terrain. Les parcelles se rejoignent sur les côtés compatibles.
- Rives. Rives humides, vasques de marée, végétation par groupes, pontons et matériel de pêche. L’accès aux quais reste dégagé.
- Vie. Un habitant rejoint un bateau de retour, prend la pêche et la rapporte. Les passants se saluent et les bêtes se regroupent le soir.
- Lumière. Ombres de contact plus diffuses, variation du sol, voile dans les creux et reflets chauds des quais sur le clapot.
- Mêmes règles, sauvegardes, tutoriels et commandes. Variantes liées aux coordonnées, modèles partagés et détails de proximité. Contrôle du rendu sous Chromium tactile avec WebGL logiciel, aux quatre saisons à 13 h et 23 h sur deux scènes de 9 et 46 terres. La fluidité sur téléphone physique reste à mesurer.

## V4.97.2 et démo 1.57.2 · Lire l’harmonie à Portécume

- Le guide présente le rameau et les affinités dès l’arrivée à Portécume. Deux exemples suivent les premières poses. Sur une partie commencée, l’explication revient au premier moment libre. Seule sa fermeture ou une pose après lecture la valide.
- Passer l’initiation de Brindelune ne masque plus les leçons suivantes. Le réglage global des anciennes sauvegardes reste respecté. Sur Portécume, « Détail » permet de réactiver les conseils.
- Les signes ++, +, • et − indiquent les affinités sur les bords de la graine en aperçu. Le rameau donne le pourcentage et le multiplicateur. Le bandeau compare l’île avant et après, même sans ouvrir le calque. « Détail » distingue les voisins, les points et les fractions conservées.
- Le compteur du défi de paysage se distingue du taux de l’île. Aucun changement de score, de seuil ou de règle de progression.
- Contrôles sur nouvelle partie et reprise à douze poses, y compris les aperçus neutres et mixtes, la fermeture du guide, le maintien sur une terre et les petits écrans tactiles simulés.

## V4.97.1 et démo 1.57.1 · Le voilier du navigateur

- Le prologue, la mer de l’atlas et l’approche d’une île partagent une coque galbée à bordés de bois, un pont latté, une cabine vitrée, une barre à roue et deux fanaux. La rose des vents de la voile se retrouve sur le tableau arrière.
- Les voiles cousues se gonflent au vent et la flamme rouge se déploie en tête de mât. Les fenêtres prennent une teinte ambrée le soir. Le suivi du voilier au large utilise le même modèle en gros plan et conserve la silhouette légère à distance.
- Les quatre maillages du voilier détaillé rassemblent 4 458 triangles. Les deux scènes partagent la coque et la toile peinte, tout en gardant leurs propres animations et éclairages. Contrôle du vent, de la nuit et du retour à l’état initial dans tests/expedition-boat.mjs. Rendu vérifié sous Chromium avec WebGL logiciel, fluidité à confirmer sur téléphone.

## V4.97 et démo 1.57 · Des premiers bourgeons à la pleine floraison

- Les douze terrains du Souffle de vie gagnent en contraste entre l’enracinement et l’harmonie parfaite. Les jeunes arbres et les floraisons de départ sont plus modestes. Les forêts et vergers déploient leurs couronnes. Les hameaux complètent leurs rues aux rangs 2, 3, 5 et 6 selon la place libre.
- Dès le troisième rang, les prairies gagnent des massifs aux couleurs de la région. La neige y laisse quelques touffes givrées. Les pentes et les berges accueillent des bosquets. Cultures, rizières, bergeries, plages et landes se développent avec leurs voisins.
- Les éléments qui prennent de l’ampleur sur une ancienne terre repartent de leur taille précédente. Les massifs ont un modèle simplifié à distance. Le tutoriel du Souffle et le guide précisent la progression. Les règles des affinités, du score et des clôtures restent identiques.
- Comparaison des douze terrains aux rangs 0, 1, 3 et 6 sur une même scène de printemps dans les Brumes d’Opale. Contrôle du rendu sous Chromium avec WebGL logiciel. Fluidité à confirmer sur téléphone physique.
- Les 68 scripts JavaScript, démo comprise, passent. Les essais WebGL couvrent quatre îles et une pose à six bons côtés qui fait grandir trois anciennes terres. Les trois parcours de campagne terminent les 18 îles et restituent les souvenirs après export.

## V4.96 et démo 1.56 · Le fruit du Souvenir

- 53 merveilles illustrées dans la campagne et 44 en démo. Trois chemins récompense trois bons côtés dès la pose. Au cœur du paysage accepte une progression sur plusieurs tours. Le fruit du Souvenir demande 90 % d’harmonie finale.
- Quatre gravures à l’encre pour les paliers de 40, 60, 75 et 90 %. Seule la meilleure empreinte finale s’ajoute à chaque bilan. Le détail conserve le maximum atteint pendant la partie, la carte postale accueille quatre tampons.
- Tests de reprise depuis la V4.87, d’annulation et de lecture des souvenirs. À Portécume, vérification au douzième tour de six bons voisins, trois anciennes terres en croissance, une seule phrase musicale programmée et une pulsation de sève.
- Essais tactiles simulés en 320 × 568 et 568 × 320. Deux parcours automatiques sur 18 îles donnent 16 et 49 étoiles sur 54. Deux essais orientés harmonie à Portécume et Selbrune atteignent 90 %. Performances et mixage à confirmer sur téléphone physique.

## V4.95 et démo 1.55 · Les trois arbres du Nord

- Après Plumepré, les trois Arbres du Souvenir transmettent le Souffle de vie. Le feuillet reste consultable. À Portécume, les explications se répartissent sur les tours 0, 3, 6, 10, 16 et 23.
- La ramure répond à l’harmonie, avec floraison, hirondelle en saison puis fruits ambrés. Un fruit du Souvenir mûrit à la fin à partir de 90 %. Le survol et son mouvement unique sont conservés.
- L’hirondelle s’observe en gros plan. Le guide explique les liens, l’inspection, la prime et les clôtures.

## V4.94 et démo 1.54 · Les fêtes du paysage

- La vitalité moyenne du groupe module la brise. Les deux foyers les plus vivants au maximum prennent le relais, un seul en qualité légère. Aucun liseré ajouté.
- Courant sur le lit des rivières, onde et saut de poisson en eau libre, vols au-dessus des cimes et des cultures, pollinisateurs, pétales et graines portés par le vent. Le troupeau conserve ses petits bonds.
- Après transmission, les bourgs fêtent le jour par un lâcher de ballons, la nuit par le feu d’artifice. Le survol final reste indépendant. Les animations réduites évitent ces scènes.

## V4.93 et démo 1.53 · La réponse du paysage

- De un à six bons côtés réels, la brise gagne les terres proches, puis leurs voisines. Aux troisième et quatrième liens, pétales, feuilles ou neige suivent le vent. Au cinquième, l’Arbre répond.
- Au sixième, une pulsation parcourt ses véritables racines avec la phrase originale « Harmonie parfaite », validée après écoute. Un même tour ne cumule pas les signatures sonores. Revoir la pose ne la rejoue pas.
- Les mouvements réduits et le réglage de satisfaction restent prioritaires. Le bonus côtier ne compte jamais comme un sixième voisin.

## V4.92 et démo 1.52 · Du lit des rivières aux dunes

- Les rivières gagnent en courant et en vie sur les berges. Au bon relief, une cascade peut se former. Les marais se couvrent de joncs et de saules.
- Les passages suivent les collines, les landes se parsèment de fleurs et les plages laissent apparaître coquillages et vasques. Les visiteurs restent limités et se retirent la nuit ou par gros temps.
- Vérification des douze familles avec les modèles du moteur, les quatre régions et les variantes saisonnières.

## V4.91 et démo 1.51 · Les terres habitées

- Des habitations peuvent s’ajouter sur les places encore libres, puis des étals, une guirlande et une auberge selon le village et son architecture.
- Les pâturages voient grandir leur troupeau et leur bergerie. Les champs s’enrichissent autour des cultures, les vergers gagnent en ampleur et accueillent des ruches. Chemins et monuments gardent la priorité.

## V4.90 et démo 1.50 · La forêt, la prairie et le versant

- Chaque terre garde son emplacement et répond à ses voisines, même tard dans la partie. Les nouvelles pousses se déplient sur place, y compris après un don.
- Les versants accueillent lichens, arbres locaux et visiteurs. Les bois gagnent en hauteur, en fougères et en sous-bois. Les prairies fleurissent par petits groupes hors des chemins. Le repos hivernal est conservé.
- En paysage très étroit, le bandeau de monument se replie le temps de lire les liens, sauf pendant sa leçon.

## V4.89 et démo 1.49 · Le regard du jardinier

- Un rameau près des étoiles révèle les liens fertiles et les frictions. Le calque suit la caméra, laisse les gestes libres et s’efface à la sortie.
- Un appui de 480 ms sur une terre montre son état et ses voisinages. Un glissement annule l’inspection. Le score ouvre le détail de l’harmonie.
- Le premier toucher de pose annonce le multiplicateur, l’évolution de l’île et les terres qui changent. Contrôles tactiles en portrait et paysage.

## V4.88 et démo 1.48 · Les liens du Souvenir

- Le Souffle de vie s’éveille après Plumepré. Chaque contact est évalué une fois, indépendamment de la saison. Diversité, régions closes équilibrées et paysages remarquables favorisent l’harmonie. Le littoral et les sources apportent au plus un palier local, sous conditions.
- Le multiplicateur courant, de ×1 à ×1,50, concerne les poses positives. Les fractions sont conservées en centièmes. Le guide de score distingue le bonus. Aucun gain rétroactif ou exigence pour naviguer.
- Les nouveaux départs dès Portécume ajustent la troisième étoile de 16 % environ pour compenser les primes, les deux premières sont conservées. Les souvenirs et reprises antérieurs gardent leurs points et seuils. Annulation, variantes et import reconstruisent le même crédit.

## V4.87 et démo 1.47 · Les refuges des cimes

- Une montagne dont la région se ferme accueille des conifères du pays, des lichens et des fleurs sur les replats. Côté hameau, des marches montent vers un petit belvédère si le relief le permet. Du côté d’une source, une marche rocheuse partage la chute. Les versants des alpages offrent un abri aux chamois. Un seul nid au plus par massif.
- Le dégel emprunte la pente au printemps. Les mélèzes changent de couleur, les oiseaux partent en groupe en automne, la poudreuse glisse sur les pentes en hiver. Brume entre les sommets, passage du milan et envol de chocards ou de sternes. Les visiteurs peuvent être suivis au toucher et ne demandent aucune fiche supplémentaire.
- Les onze autres terrains ont leurs propres détails. Sous-bois et champignons, bancs et murets, prairies butinées, gerbes, ajoncs, bruyères, roseaux, nénuphars, bois flotté, ruches, cagettes et abreuvoirs dépendent de la saison et de la place disponible. Le décor pousse aussi sur les anciennes terres à la fermeture.
- Les passages s’espacent après la pose. Nuit, tempête, effets discrets et mouvements réduits sont pris en compte. Le souffle du massif utilise le vent du jeu. Aucun nouveau bonus, objectif, son à télécharger ou champ de sauvegarde. Les souvenirs retrouvent leurs détails depuis les régions déjà fermées.
- Contrôles dans tests/refuges.mjs et tests/refuges.py sur les douze terrains, les quatre saisons, la fermeture à Brindelune et les souvenirs des quatre archipels. Rendu mobile simulé sous Chromium, à contrôler sur téléphone pour la fluidité et le mixage.

## V4.86 et démo 1.46 · Les empreintes du voyage et les terres en fête

- Dix-huit gravures originales pour le bilan. L’encre verte désigne le plus grand ensemble contigu, la bleue un paysage remarquable et la rouge un archipel restauré sur sa dernière île. L’empreinte varie selon le papier et la pression. Toucher les tampons ouvre leurs explications. Le Livre conserve les motifs des différentes restaurations et la carte postale les imprime avec la date connue.
- Le premier toucher annonce toujours les points. Un souffle dans la végétation et des reflets remplacent les liserés dorés. Après la pose, une onde traverse l’eau libre, le vent agite les feuillages et les épis, des fleurs poussent dans les prairies closes aux beaux jours et les moutons bondissent en journée. Les fleurs reviennent avec la saison.
- Les hameaux fêtent leur fermeture au-dessus des toits. Au survol du soir, le plus grand village tire un bouquet avant l’arrivée des étoiles. Sans village, le ciel reste calme. Les effets suivent le réglage d’intensité et la réduction des animations.
- Les anciennes parties retrouvent leurs tampons depuis les paysages enregistrés, sans date inventée. Aucun changement de points ou de progression. Contrôles sur double fermeture, sauvegardes, animations et carte postale sur petit écran simulé.

## V4.85 et démo 1.45 · Les découvertes au rythme du voyage

- À partir de trois découvertes simultanées, le parchemin regroupe les nouveaux cachets. Une annonce recouverte dès son apparition attend le prochain moment libre. Les gestes de jeu restent prioritaires.
- Le carnet prépare une seule fois la liste des espèces de chaque île. Les grandes fermetures répartissent leurs effets sur douze terres au maximum, cinq en mode discret. La prévision du paysage reste en mémoire entre les deux touchers.
- Trois campagnes déterministes de 840 poses terminent les 18 îles. Le hasard obtient 13 étoiles et 24 cachets, la priorité aux points 43 étoiles et 28 cachets, la priorité au récit 42 étoiles et 26 cachets. Aucun doublon après réimport. Les seuils restent inchangés.
- Tests tactiles sur les secrets du livre, les annonces groupées, les fermetures et les trois Graines voyageuses. Transfert des cachets de la démo confirmé. Mesures sur téléphone physique à compléter.

## V4.84 et démo 1.44 · La Graine des Géants

- Sorgeline transmet la troisième Graine voyageuse, y compris si l’île était déjà restaurée. Sur une forêt, le voisinage choisit le Chêne des âges, le Gardien des cimes ou le Saule des sources. Le souvenir, le score, les vœux et le récit restent intacts.
- Les racines plus fines se perdent sous la terre et la neige. Au crépuscule du printemps à l’automne, le Grand porte-lune rejoint ces arbres. Le carnet réunit désormais 51 espèces et 487 rencontres possibles.
- Sur 320 × 568, une annonce interceptait la sélection d’une graine. Les annonces attendent désormais la sortie de cet outil. Les scénarios développeur ne déclenchent plus de cachets de campagne.
- Essais des trois graines, de la comparaison, du retrait et de la reprise. Vérification des géométries, de la transmission, de l’annulation des transformations et des saisons.

## V4.83 et démo 1.43 · Les signatures des îles

- Quinze agencements régionaux des Brumes d’Opale aux Terres des Gorges. Les détails discrets prennent place près des sentiers ou des berges, avec une seule halte par île. Les rapides suivent le cours des rivières traversantes.
- Le paysage et son cachet se reconnaissent dans tout ordre. Les points historiques restent liés à la pose de la terre centrale en dernier. Les leçons et l’aide expliquent la différence, la fermeture annoncée et les cachets facultatifs.
- Contrôles sur quinze recettes régionales, les bassins clos, les tutoriels, la galerie et les sauvegardes. Contrôle visuel de l’écho, de la saline, de l’embouchure et des haltes dans les deux autres régions.

## V4.82 et démo 1.42 · Les paysages qui prennent vie

- Vallée sauvage, Terres prospères, Escale maritime, Sanctuaire naturel et Terre des abeilles. Rochers et fougères au bord de l’eau, moulin, barque au mouillage, grands arbres et ruches suivent les lieux disponibles.
- Un premier toucher affiche le nom du nouveau paysage. Une fermeture reste prioritaire si les deux coïncident. Le second toucher confirme et le nom apparaît brièvement au-dessus du terrain. Le mode discret conserve l’aperçu.
- L’ordre des poses ne change pas la reconnaissance du paysage. Aucun deuxième barème de points. Vérification des cinq vues dans le moteur, du moulin partagé et de l’aperçu de la prairie de Brindelune.

## V4.81 et démo 1.41 · Cinquante cachets à retrouver

- Cinquante aquarelles originales à découvrir, réparties par thème dans Collections → Livre des Merveilles. Six secrets gardent leur nom et leur dessin cachés. La démo propose les 41 cachets de ses sept îles.
- Restitution des découvertes attestées par les souvenirs, contes et observations enregistrées. Les phénomènes fugaces sans trace dans les anciennes parties devront être revus. Une annulation ou une revisite ne redonne pas le cachet.
- Tests sur les quatre régions, annulation et réimport, vérification des 50 fichiers distincts. Sur 320 × 568, les 18 cachets du scénario de reprise tiennent en une annonce qui ouvre le registre.

## V4.80 et démo 1.40 · Le Livre des Merveilles

- Premier cachet illustré dans Collections, l’écho de Portécume. Le gain de la recette reste inchangé. Le feuillet garde l’île, la date si elle est connue et une courte évocation.
- Une annonce tactile ouvre le livre, sans interrompre une pose ni le survol. Regroupement des cachets retrouvés sur les anciennes sauvegardes. Une erreur de stockage ne déclenche pas de fausse annonce.
- Contrôles de reprise, d’import et de quota puis ouverture du feuillet depuis le cachet sur un écran simulé de 320 × 568. Le parchemin a été resserré pour dégager les commandes de droite.

## V4.79 et démo 1.39 · Les accords du bois et des rives

- Deux signatures sonores courtes accompagnent les associations et la fermeture. Une seule réponse des rives couronne une double fermeture. Les sons suivent le volume des effets et l’intensité choisie.
- Les points des voisins arrivent en cascade. Lors d’une clôture, la faune et la saison laissent de la place à l’accord final. Le calcul du score reste intact.
- Test tactile de double fermeture avec contrôle de l’ordre des sons, du nombre de cadences et du gain réel.

## V4.78 et démo 1.38 · Le souffle des régions

- Après la pose, un souffle traverse la végétation et les cultures. Les rives réagissent selon le terrain, la saison et le temps, avec des envols, des ondulations, du pollen, des pétales ou la lueur des foyers. Une impulsion rejoint l’Arbre du Souvenir.
- Trois intensités dans Son et image. Le mode discret conserve les indices et la réduction des animations supprime la célébration. Les gestes restent disponibles.
- Contrôle du double contour et des phases de la pose sur Brindelune en vue tactile simulée. La prime versée est celle annoncée.

## V4.77 et démo 1.37 · Les rives se dessinent

- Le premier toucher souligne le contour extérieur des groupes qui vont se fermer, ainsi que les bons voisinages. Le bouton Détail annonce la prime incluse dans le total, même pour plusieurs fermetures simultanées.
- La règle de calcul reste inchangée. Le test tactile de Brindelune vérifie la fermeture de deux groupes, cinq points de prime dans une pose à six points, sans écriture de l’aperçu dans la sauvegarde.

## V4.76.3 et démo 1.36.3 · Les terres offertes

- Éclosion et les dons Bois sauvage, Source vive et Maison commune utilisent la pousse de la terre choisie. Le score reste fixe et la saison ne progresse pas. Grand gel conserve son trajet.
- Avec Marée basse, la plage et la graine émergent ensemble depuis les anciennes rives. Une seule pose entre dans le décompte.
- Les points dorés restent sur les hauts-fonds. Le premier toucher fait émerger la terre légendaire et le monument pousse ensuite. **Autre rive** retire tout l’aperçu. **Poser ici** ancre la terre et ouvre ses rives, sans consommer de graine. Les anciens socles hexagonaux ont été retirés. Aide et tutoriel actualisés.
- Contrôles sous Chromium tactile simulé en 360 × 740. Hauteur du sol pendant la pousse, plage et graine, trois dons, aperçu, annulation et confirmation immédiate puis relecture de sauvegarde sur les îles 1, 4, 8 et 13. Rendu WebGL vérifié sur Brindelune et Portécume. Fluidité sur téléphone physique à vérifier.

## V4.76.2 et démo 1.36.2 · Le retour de la musique

- Signalement d’une coupure après une étoile filante. Sur Brindelune à 23 h dans Chromium mobile simulé, le même morceau reste audible pendant et après le phénomène, au même réglage de volume. La cause exacte sur le téléphone reste à confirmer.
- Entre deux morceaux saisonniers, le lecteur prépare la suite pendant 4 à 8 secondes de respiration, contre 15 à 35 auparavant. Une nouvelle saison ou **Suivant** écourte l’attente. Seul un titre réellement démarré est décompté de la rotation.
- Au bout de neuf secondes sans réponse du chargement ou du décodeur, le lecteur essaie un autre titre. Si un album régional manque, il cherche un morceau installé de la même saison. Une réponse tardive ne peut pas remplacer la piste déjà lancée.
- À la reprise de l’application ou après une suspension audio, le jeu tente de réveiller le son sans recommencer le morceau. Le survol et la traversée rendent la main aux saisons dès la fin de leur musique.
- Contrôles de la rotation, des fondus, de la veille, des chargements bloqués et des pistes régionales manquantes. Mesures de sortie Web Audio, lecture automatique, changement de volume et préécoutes régionales dans Chromium tactile simulé.

## V4.76.1 et démo 1.36.1 · Les heures des animaux

- Les animaux du paysage qui ont une fiche suivent désormais les mêmes heures et les mêmes saisons que le Carnet du naturaliste. Le hibou sort à 21 h et se retire à 5 h. Les traces restent des indices entre deux visites. Les moutons gardent leur vie au pâturage.
- Les ombres, les sillages, le souffle de la baleine, les commandes de suivi et les zones tactiles suivent les départs. Le baleineau accompagne sa mère le matin. Le scénario développeur correspondant démarre à 9 h.
- L’heure de l’île s’arrête pendant une observation qui permet un croquis. Les mouvements continuent et l’heure repart au retour. La leçon de Rocambre précise où lire les horaires. La simulation des habitats, les points et les sauvegardes ne changent pas.
- Contrôles sur les 50 calendriers, les limites de chaque plage horaire, minuit, les 469 rencontres possibles, le suivi à 11 h 59, les photos et leur restauration en format mobile simulé. Le rendu sur téléphone physique reste à confirmer.

## V4.76 et démo 1.36 · Des rivières jusqu’à la mer

- Le paysage suit l’eau du relief jusqu’à la mer. Le calcul part du large pour distinguer la côte des cases vides enfermées dans les terres. Sans débouché, l’eau forme un étang ou un lac que peut alimenter une cascade. Les bras sans issue s’élargissent en bassins. Les chenaux ouverts conservent leurs entrées maritimes.
- Lorsqu’une pose ferme ou ouvre une embouchure, les berges se déplacent progressivement. Les pontons, les roseaux, les canards, les poissons et les ambiances sonores suivent le type d’eau visible. Les règles des points et des vœux ainsi que les sauvegardes restent inchangées.
- En été, la teinte des prairies sèches se mélange aux terrains voisins, y compris au-delà du bord des hexagones. Le cache des sols suit aussi les changements de sécheresse des voisins.
- Contrôles sur les six orientations, les bras secondaires, les poches fermées et les ports. Vérification du début, du milieu et de la fin de la transition dans les deux sens, puis comparaison des sols avec et sans cache. Captures du moteur sur rivière, lac, glace et prairie sèche. Test sur téléphone physique à faire.

## V4.75.6 et démo 1.35.1 · Un objet à portée de main

- Un coup de bois suivi d’une goutte accompagne l’apparition d’un objet (0,49 s). À la collecte, la même paire plus grave et espacée (0,60 s) remplace le carillon de quatre secondes. Les deux bruitages ont été créés avec Sound. Le froissement du rangement est deux fois moins fort en gain.
- Un toucher dans les 300 premières millisecondes laisse finir le premier signal. Sur cette pose, les cloches de points, de territoire et d’arrivée d’un animal ainsi que le bruit de page du chapitre simultané laissent la place à l’objet. Les indications visuelles restent disponibles.
- Les coffrets, les fils et les pierres partagent le repère. Les notes des énigmes et le carillon légendaire conservent leurs sons.
- Contrôles sur Chrome avec écran tactile simulé de 360 × 740, décodage de la banque, apparition des trois objets de Brindelune, collecte immédiate et différée, absence de répétition sur la pose suivante. À écouter sur téléphone avec musique et ambiance.

## Démo 1.35 · Au-delà d’Encremer

- Quatre gravures animées sur le papier de l’atlas montrent le métier à tisser, la marée basse, les trois échos de pierre et le retour d’une Graine des Gorges à Brindelune. Durée totale de 25,6 secondes. L’ambiance du jeu continue.
- Après la première restauration d’Encremer, le survol et son atterrissage restent intacts. Une action dans le bilan laisse la priorité au joueur. Pause, passage et relecture depuis Détails. Images fixes avec la réduction des animations.
- Les sept îles, la sauvegarde, le transfert et la version complète restent inchangés. Les dessins sont produits localement et disponibles hors connexion. Le générateur de démo ajoute le module et ses raccords.
- Contrôles simulés du déroulement, du retour au bilan, de la relecture et des interruptions. Le rendu sur téléphone reste à vérifier.

## V4.75.5 · Toucher l’animal que l’on voit

- La cible est mémorisée au contact du doigt puis validée au relâchement. Le glissement, le pincement et l’annulation du geste ne lancent aucune observation.
- Chaque individu a sa cible, y compris les petits et les dauphins. La zone tactile s’adapte au zoom. Les animaux masqués sont écartés. Le point de pose et la confirmation de la graine gardent la priorité.
- On peut suivre les animaux du paysage même hors des conditions du Carnet. La première condition manquante est indiquée si une fiche existe sur cette île. Aucun croquis ni portrait de fiche n’est attribué dans ce cas.
- Démo 1.34.5 mise à jour. Simulations de toucher et de suivi vérifiées, rendu tactile sur appareil à confirmer.

## V4.75.4 · De l’arbre au rivage

- Le recul commence avec la sève et rejoint directement la vue de l’île. La largeur, l’inclinaison et le recentrage suivent une seule courbe qui traverse le départ des hirondelles.
- Même mouvement en relecture et dans la démo 1.34.4. La floraison, les racines, la musique et la suite du survol conservent leurs horaires.
- Contrôles dans `tests/takeoff.mjs` et `tests/departure.py` pour la continuité du mouvement et le raccord avec la vue d’ensemble.

## V4.75.3 · Le premier animal

- À Brindelune, un conseil discret explique le toucher direct dès qu’un animal se trouve dans la partie centrale de la vue, une fois les poses guidées terminées et le bandeau libre. Les empreintes seules ne le déclenchent pas.
- Le conseil s’efface à l’observation. Le joueur peut continuer à semer. La leçon de la plume explique le geste ou invite à retrouver les premiers croquis si une espèce a déjà été observée.
- Le guide rappelle comment observer et revenir au paysage. Même tutoriel dans la démo 1.34.3.

## V4.75.2 · Observer Brindelune

- Après deux poses, le guide explique comment déplacer la vue, zoomer, dézoomer, tourner et retrouver le cadrage d’ensemble. Le menu indique où toucher pour recentrer. Le champ explique son bonus lors de l’aperçu. La promenade avec l’œil arrive après huit poses au lieu de vingt-trois.
- Les gestes restent consultables dans **☰ → Aide et objectif → Observer et déplacer la vue**. Aucune manipulation de caméra n’est imposée pour avancer.
- Les rappels brefs sur la nuit et le zoom utilisent la place du bandeau quand elle est libre. Les leçons et indices ont priorité. Le centrage horizontal ne dépend plus de l’animation verticale.
- La démo 1.34.2 reprend ces changements. Double toucher, progression, sons et sauvegardes inchangés.

## V4.75.1 · Un écho au nord

- Le dernier plan du prologue reprend le battement du Grand Arbre. Le navigateur a une direction, mais il ignore encore quelle île il découvrira. Le nom de Brindelune se révèle pendant l’approche en bateau.
- Le texte de réinitialisation garde lui aussi la première destination secrète. Même correction dans la démo 1.34.1.
- Contrôle du dernier sous-titre, du raccord à la carte et de la première escale. Durée du prologue, plans, musique et parties sauvegardées inchangés.

## V4.75 · La neige et les pas

- Le sol enneigé utilise deux échelles irrégulières ancrées dans le paysage. Le vent accumule la neige à l’abri des reliefs et des arbres. Reflets au soleil et grain fin s’estompent avec le recul de la caméra. Quelques brins secs traversent la neige.
- La neige se tasse sur les chemins. Les pas des Sylvènes et les pistes d’animaux suivent leurs déplacements. Un lot de 384 empreintes au maximum par île s’efface en 24 secondes de jeu par temps calme, en quatre secondes sous une neige soutenue. Aucune trace dans les sauvegardes.
- Au retour du printemps en partie, les terres humides se découvrent par endroits avant les premières fleurs. Les hauteurs et les zones abritées conservent une couche de neige plus longtemps.
- Vérification sur une rivière de quatre cases et un hameau voisin de pâturages. Rendu uniquement, sans changement du tracé de l’eau, des règles, des découvertes ou des points. Également dans la démo 1.34.

## V4.74 · Rivières vivantes

- Le lit traverse les frontières des tuiles avec un décalage et une pente partagés. Les courbes se prolongent sur plusieurs cases. Deux échelles de relief font varier la largeur et creusent des bassins. Les ponts, la naissance de la cascade et le débouché restent ancrés.
- Des groupes de galets et quelques roselières ponctuent les rives. Là où le courant se resserre, il franchit de petits seuils rocheux en relief avec accélération et écume. Les seuils évitent les ponts, les quais, les jonctions de marais et la sortie en mer.
- En hiver, les berges gèlent autour de zones d’eau libre. La glace laisse voir la couleur de l’eau et porte du givre, des fissures et des plaques de neige. Le courant reste visible dans les rapides. Le lit s’évase progressivement vers les hauts-fonds de l’estuaire.
- Le calcul des scores, les règles de placement, la classification des eaux et les sauvegardes sont inchangés. Tests de raccord, de largeur et d’ancrage ajoutés. Scène de test des ports adaptée au moteur actuel. Contrôles sur quatre saisons, en modes Léger et Équilibré, et hors connexion. Même rendu dans la Démo 1.33.

## V4.73 · MaDeC et méandres

- La signature de neuf secondes est tournée sur une prairie du moteur avec la mer du jeu, sa lumière, son écume et le chêne du Souvenir. Une goutte soulève une onde, l’îlot émerge, le chêne traverse les quatre saisons, puis le printemps revient. Le lettrage crème et or reste vectoriel. La dernière feuille rejoint la mer devant la rive.
- Le film et l’affiche de réduction des animations sont précalculés. L’interpolation de 15 à 60 images par seconde se fait à la production. Le téléphone lit une vidéo H.264. Même son, même geste pour passer, même comportement à la relance et même animation de chargement.
- Les rivières serpentent aussi sur les alignements de graines. Demi-largeur de référence de 0,293 au lieu de 0,38, avec variations locales, raccord vers les lacs et ouverture à l’embouchure. Le courant, la lumière de pose et les plantes des rives suivent le nouveau lit. Les ponts gardent un passage centré. Seul le rendu change, les règles de l’eau et les sauvegardes restent identiques.
- Contrôles sur une rivière rectiligne de quatre cases au printemps et en hiver, tests des trois axes, des ponts, des régions et de l’accueil. Lecture en portrait et paysage, passage manuel, relecture après relance et lecture partielle du film hors connexion vérifiés dans Chromium. Édition de sept îles mise à jour en Démo 1.32.

## V4.72.1 · Expérience au casque

- Le conseil avant MaDeC devient « Pour une expérience plus immersive, joue avec un casque ou des écouteurs. » Durée inchangée de cinq secondes, toujours possible à passer. Même texte dans la démo 1.31.1.
- Contrôle du texte sur les deux orientations du format 320 × 568 et mise à jour des caches hors connexion. La musique proposée pour cet écran attend une écoute avant publication.

## V4.72 · Un cap dans l’atlas

- Au retour sur le parchemin, un seul cachet désigne l’escale conseillée. Un bouton donne le nom de la région à explorer. La coche à l’encre indique les régions entièrement restaurées et le Grand Arbre porte un lien souligné.
- En mer, un sillage pointillé relie le voilier à la prochaine escale lorsque le bateau n’y est pas déjà amarré. Le tracé reste fixe si les animations sont réduites. La brume et un cadenas gardent les îles fermées anonymes.
- Le bouton de voyage suit la campagne. Il propose de partir, de reprendre une restauration ou de changer de région. La progression se lit en îles restaurées, y compris à zéro étoile. Les étoiles restent au-dessus de chaque île terminée.
- Toucher le paysage restauré ou son nom ouvre les mêmes choix. Revoir son île préserve le souvenir, Faire grandir apparaît avec les Graines voyageuses et Rejouer retrouve les choix de départ. Le guide et les indications des graines suivent ce nouveau chemin.
- Le Livre rassemble les compteurs. Son bouton compact laisse Rochebrune accessible. Les mouillages et les étiquettes sont espacés pour le portrait et le paysage. Même navigation dans la démo 1.31, toujours limitée au Nord et aux Brumes d’Opale. Aucun changement de sauvegarde.

## V4.71.6 · Le don du Grand Arbre

- Le prologue conserve ses 63 secondes, le voyage en 3D, les trois battements, la musique et le raccord avec la carte. Après le dernier battement, l’aventurier ferme les yeux. Une vision illustrée remplace la lettre de la cabine. Les paroles restent sous-titrées sans voix off.
- Le visage du Grand Arbre se dessine dans le bois. Il tend une feuille portant neuf graines, puis la penche au-dessus des mains du voyageur. Les mêmes graines y restent visibles jusqu’au retour en mer. Le premier feuillet du Journal raconte la rencontre.
- Le carillon du prologue cède la place au son des graines et des feuilles. Les passages de papier sont coupés dans le mixage. Le réglage des bruitages s’applique au don. Les sons du jeu sur les îles restent inchangés.
- Même scène dans la démo 1.30.6. Aucun changement de sauvegarde. Pour la revoir, ouvrir le Journal de bord puis « Revoir le prologue ».

## V4.71.5 · Un casque avant le large

- Une pousse dorée entre les écouteurs accompagne un conseil d’écoute pendant cinq secondes avant MaDeC. Le temps passé en arrière-plan ne compte pas. La vidéo et la musique démarrent ensuite ensemble. « Passer » mène toujours au menu en un geste.
- Le conseil revient avec « Revoir l’ouverture ». La reprise après une mise à jour conserve l’étape atteinte. Avec les animations réduites, le conseil reste fixe.
- Sur l’accueil dans un navigateur, « Installer le jeu » ou « Installer la démo » ouvre la demande native quand le navigateur la propose. Sinon, le jeu explique la marche à suivre sur l’appareil. Fermer l’invitation ou refuser la demande la masque pour les visites suivantes. Le Journal de bord garde la commande Installer. L’application lancée depuis son icône ne propose pas de se réinstaller.
- Même ouverture dans la démo 1.30.5 de sept îles. Le choix de masquer l’invitation est indépendant entre la démo et le jeu complet. Aucune modification des sauvegardes.

## V4.71.4 · Les rides de MaDeC

- À la fin de la signature, la feuille de cuivre rejoint l’eau. Trois rides s’élargissent en perspective et s’effacent avant le rivage et le lettrage. Le disque bleu qui recouvrait l’île puis disparaissait brusquement est supprimé.
- Le film et l’effet partagent le même cadre en portrait et en paysage. La propagation se poursuit pendant le démarrage du moteur. Passer le film ou basculer sur l’image de secours efface immédiatement l’effet.
- Même correction dans la [démo 1.30.4](https://madec01.github.io/100-saisons-2-demo/). Vidéo, musique, durée de l’ouverture et sauvegardes inchangées.

## V4.71.3 · Une feuille par pose

- La branche affichait une feuille colorée supplémentaire dès que le panneau de saison était accessible. Elle est supprimée. Le bourgeon rond à cœur doré signale uniquement un pouvoir prêt et disparaît après utilisation.
- La dernière pose fait éclore la dernière feuille dans la couleur de la saison qui s’achève. La branche s’efface doucement en 620 ms. Une pose immédiate reprend la progression sans attendre. En mode animations réduites, le compteur passe directement à la saison suivante.
- Aucun changement des règles, des sauvegardes ni du nombre de poses. Démo 1.30.3.

## V4.71.2 · Les découvertes dans le Livre

- Les trois premiers chapitres de chaque île portent dans le sommaire le statut de leur propre indice. Les chapitres encore fermés gardent leur secret. Les deux derniers chapitres et les fins restent inchangés.
- Sous l’indice, une découverte acquise apparaît avec sa miniature et son nom. Revoir ouvre sa fiche en 3D et permet de revenir au passage. Un objet du Nord qui scintille peut être ramassé depuis son chapitre. Les coffres d’Opale distinguent la découverte, la résolution en cours et le fragment obtenu. Les fils et les pierres gardent les termes de leur région.
- Le Livre s’appuie sur les collections existantes, même pour les objets trouvés dans le désordre, à la fin de l’île ou lors d’une autre partie. Pas de nouveau format de sauvegarde. Démo 1.30.2.

## V4.71.1 · Le retour de MaDeC

- Correction du démarrage sur les appareils qui ont déjà vu l’ouverture. L’ancien indicateur `openingSeen` remplaçait le film par une image fixe et accélérait le paysage. Le jeu et la démo 1.30.1 l’ignorent désormais. La signature de neuf secondes retrouve son accompagnement, suivie des douze secondes de naissance de l’île et de rapprochement.
- Passer rejoint le menu en un toucher. Le retour depuis l’arrière-plan conserve l’écran en cours. La relance interne d’une mise à jour reprend à l’étape atteinte pour éviter de répéter MaDeC. La réduction des animations reste respectée.
- Test de régression avec l’ancien indicateur, un passage manuel, un nouveau lancement et deux relectures depuis le journal. Aucune réinitialisation de la campagne.

## V4.71.0 · Revoir l’éveil

- Depuis l’accueil, le Journal de bord distingue Revoir l’ouverture (MaDeC puis le paysage du menu) et Revoir le prologue (le récit du Grand Arbre). La carte conserve le seul raccourci vers le récit. Le retour au menu garde l’île affichée, la position du thème et la partie sauvegardée. La réduction des animations reste prioritaire.
- La relecture réutilise le moteur actif. Chaque passage libère le lecteur, la feuille et ses animations. Si le joueur passe l’ouverture, le démarrage suivant reste court.
- Le village flottant et le maillage du Grand Arbre sont importés à la demande du prologue. Le cache hors ligne garde les deux modules. Le décodage du bois utilise un tableau d’octets préalloué. Démo 1.30.0.
- Vérifications en navigateur tactile simulé en portrait et paysage, dont accueil 320 × 568, relectures successives, reprise du thème, récit, passage à la carte, réduction des animations et erreur de chargement. Import du modèle et lecture partielle du film hors ligne dans les deux éditions. La fluidité sur Galaxy reste à apprécier sur appareil.

## V4.70.0 · Le dernier battement

- La feuille cuivrée de la signature rejoint la mer. Trois cercles gagnent les bords de l’écran avant la levée de l’île. Les hautes lumières sont adoucies, le film reste à 60 images par seconde sur neuf secondes, en 720 × 1 200. Le fichier passe de 4 968 225 à 4 197 489 octets.
- Le Grand Arbre du prologue a désormais son propre modèle Blender, avec les racines qui étreignent la roche, les branches coupées et les dernières feuilles. Deux battements courts puis un long éclairent les fibres du bois, les racines et l’eau. Les graines quittent les branches. Les reflets nocturnes sont atténués.
- Narration en caractères à empattements, titre et lettre manuscrits. Durée de 63 secondes, musique, absence de voix et raccord à la carte conservés. Depuis le Journal de bord, Revoir le prologue permet de retrouver la scène. Démo 1.29.0.

## V4.69.0 · Au mouillage

- Un seul toucher sur Passer rejoint le menu dès que le moteur est prêt, y compris si une mise à jour prend le relais. Sans intervention, le film et la naissance du paysage suivent leur rythme. La ligne d’or accompagne l’éveil après la préparation réelle. Les conseils évoquent les découvertes de la campagne.
- Un vallon de vingt terres accueille le premier voyage. Ensuite, le dernier souvenir restauré revient avec ses décors des Graines voyageuses, sans commandes d’atelier. Un champ facultatif conserve cette escale à travers l’export. Les anciennes parties utilisent le dernier port restauré connu ou, à défaut, le souvenir le plus avancé.
- Continuer reprend la partie en cours ou présente la région de la prochaine île. Un relevé en attente reste prioritaire pour préserver le dessin et le récit. Collections donne un aperçu de son contenu avant sa première ouverture. Le plein écran reste proposé dans le menu si le navigateur le permet.
- Le journal regroupe Voyage, Appareil et Avancé. Son et image s’ouvre sur le volume. Les réglages de qualité et de temps ont chacun un volet. L’horloge et le guide ciblent directement Temps et écran. Démo 1.28.0.

## V4.68.1 · La plume à portée de main

- La plume « Naturaliste » reste à droite en construction et en exploration, même sans visiteur ou après lecture. Un toucher ouvre le sommaire de l’île. Sa couleur et une étoile signalent une rencontre inédite sur l’île. La fiche reste accessible en touchant l’animal.
- En portrait, la plume se place sous les vœux puis sous la sacoche une fois celle-ci débloquée. Elle s’efface pendant la pose, les plans d’observation et les cinématiques. Le menu et les Collections gardent leurs accès.
- Brindelune, Rocambre et Plumepré montrent le bouton directement. Le guide et l’aide expliquent la couleur de la plume. Même raccourci dans la démo 1.27.1.

## V4.68.0 · Sur les traces du vivant

- À Brindelune, le guide explique la plume après la onzième pose et montre le menu si aucun visiteur ne se présente. La plume ouvre une fiche sans imposer de lecture. Rocambre introduit les conditions, le feuilletage et le portrait. Plumepré relie les pistes aux habitats et à l’attente. L’aide reprend ces gestes.
- Sur l’île, le Carnet du naturaliste présente d’abord l’emblème, la piste épinglée et les nouvelles rencontres. Le statut distingue découverte, présence et première rencontre sur cette île. « Comment l’attirer ? » donne accès au schéma et aux conditions avant les témoignages.
- Dans Explorer, sur une île restaurée dont l’habitat convient, l’attente utilise la vague de saison et la lumière du jour. Le jeu respecte la pause, les animations réduites et les réglages de nuit. Il reste à observer soi-même le visiteur. Ni les poses ni le score du souvenir ne changent.
- La première observation affiche une plume aux couleurs de l’espèce avec un trait et le son du crayon. Les 18 emblèmes révèlent chacun une anecdote personnelle, y compris pour les découvertes déjà enregistrées. La démo 1.27.0 conserve ses 33 espèces et ses sept anecdotes.
- IndexedDB passe en version 2. Le carnet garde un portrait par espèce en dehors des 12 dernières vues. La migration reprend le dernier cliché encore lié. Un ancien cliché déjà évincé est irrécupérable par le jeu. Les photos restent locales, hors export JSON.

Contrôles du parcours sur écran tactile simulé de 320 × 568, avec test de changement de saison et d’heure pour le martin-pêcheur. Vérification des 469 rencontres sur 18 îles, de la reprise sans cycle de saison, de l’épinglage et de la migration des photos après douze nouveaux clichés. Les essais ne mesurent pas la fluidité sur téléphone réel.

## V4.67.2 · Le carnet de terrain

- Couverture en cuir vert à l’hirondelle dorée, papier vieilli et ruban de retour au sommaire. Le carnet s’ouvre seul à la première consultation de la session. Une fiche appelée depuis l’île s’ouvre directement.
- Une grande page sur téléphone et deux pages face à face dès 651 pixels de large. Le balayage horizontal et les flèches suivent la sélection du sommaire. Un léger bruit de papier accompagne le geste. Le mode animations réduites donne accès aux mêmes pages immédiatement.
- Le guide de Rocambre explique le geste. L’épinglage ne cherche plus la leçon en cours dans un scénario sans tutoriel. Les données des observations et des photos sont inchangées.
- La démo 1.26.2 conserve ses 33 espèces. La couverture et le papier font partie des deux caches hors connexion.

Contrôles sur écran tactile simulé. Le parcours de Rocambre couvre le ruban, la couverture et les flèches. Observation et épinglage dans les quatre régions, photo retrouvée après rechargement puis détachée sans perdre le dessin ni le cliché de l’album.

## V4.67.1 · À la plume

- Chaque espèce observée a son dessin au trait brun rehaussé d’aquarelle dans la liste et sur sa fiche. Le nom est calligraphié sous le croquis. Les silhouettes restent anonymes avant la rencontre.
- Le dessin apparaît à la première ouverture de la fiche pendant la session. Si les animations sont réduites, il est visible immédiatement. Les observations déjà enregistrées sont illustrées automatiquement et les photos restent distinctes.
- Les 50 illustrations sont disponibles hors connexion. La démo 1.26.1 embarque uniquement les 33 croquis de ses sept îles.

Contrôles sur écran tactile simulé. Les 50 fiches et les 33 fiches de la démo chargent leurs dessins. Une observation photographiée a été retrouvée après rechargement. Le retrait de la photo conserve le dessin et l’original de l’album.

## V4.67.0 · Le Carnet du naturaliste

Les étapes V4.62 à V4.67 partagent une livraison et un format de sauvegarde. Aucun score, vœu ou dénouement ne dépend des observations.

- **V4.62** • Collections et menu Faune. Les silhouettes deviennent des planches en couleurs après une observation. Indices en trois temps, croquis des voisinages et conditions détaillées à la demande. Les photos du téléphone restent dans l’album local, hors du fichier de transfert.
- **V4.63** • Les premiers visiteurs du Nord. Le renard argenté de Brindelune cherche deux forêts voisines au pied d’une montagne. À Rocambre, le guide explique les pistes après quatre poses et la photo après quatorze.
- **V4.64** • Les Brumes d’Opale accueillent le phoque marbré, la loutre blanche, le macareux d’Opale et la raie des marées. Les conditions distinguent les grèves maritimes et les rives d’eau douce.
- **V4.65** • Cinq emblèmes dans les Hautes-Voiles et six dans les Gorges. Les notes utilisent le vocabulaire local des terrains.
- **V4.66** • Des petits au printemps, des vols groupés à l’automne et quatre visiteurs merveilleux. L’Arbre réveillé et le monument ont chacun un hôte. Le Poisson-lune des racines et l’Hirondelle de cuivre recherchent les paysages transformés par les Graines voyageuses.
- **V4.67** • 50 espèces dont 18 emblématiques. 469 couples île et espèce vérifiés avec les files de graines de la campagne. Les observations et pistes accompagnent la sauvegarde. Les modèles proches et éloignés partagent leurs géométries. Démo 1.26.0 limitée aux sept premières îles, avec 33 espèces. Mode développeur → Îles vivantes → Carnet du naturaliste.

Contrôles effectués sur ordinateur. Les 56 scripts JavaScript sont passés. Dans Chromium tactile à 320 × 568, le parcours a couvert le guide de Rocambre et une observation par région, la restauration après rechargement, la photo locale et son retrait de la fiche. Les essais des deux Graines voyageuses ont distingué l’aperçu, le paysage confirmé et le souvenir d’origine. La démo a redémarré sans réseau. Les vues WebGL ont servi à corriger les empreintes en pente. Le débit réel sur téléphone reste à mesurer.

Pour tester sur téléphone, ouvrir une île terminée, épingler une espèce, suivre une trace, changer la saison et régler l’heure solaire. Observer puis photographier un animal. Revenir aux Collections après fermeture de l’application et vérifier la photo. Vérifier également la fluidité pendant une pose sur une grande île.

## V4.61.0 · Le chant du défilé

- Les cinq compositions validées pour les Gorges accompagnent la traversée et les quatre saisons. Priorité au nouvel air à la première écoute, puis trois titres par saison. Les albums restent téléchargeables hors connexion. La démo 1.20.0 exclut ces fichiers.
- Audit faune. Le moteur de points évalue les habitats indépendamment de la scène. Les animaux du plateau, les visiteurs marins et les passages du ciel ont leurs propres horloges. Le futur carnet enregistrera ses observations à part, sans changer les points ni le tirage des graines.

## V4.60.0 · Les Terres des Gorges

Les étapes V4.54 à V4.59 ont été réunies dans la V4.60 pour publier ensemble la nouvelle région et la sauvegarde des paysages.

- Les six escales après Célestève alternent 32, 52, 24, 56, 52 et 60 poses. Falaises de grès, cédraies, abricotiers, safran, cheminées et maisons de corniche. Dix-huit dénouements, dix-huit vœux et six défis facultatifs. Les étoiles restent facultatives.
- Les trois pierres de chaque île s’éveillent par voisinage. Le Livre conserve la progression. Le chant à reproduire au toucher dispose de repères visuels et d’un indice. Les six monuments et les trois pierres ont été modélisés avec Blender.
- Guide de Rochebrune au deuxième tour puis à l’été, adapté si le mécanisme est résolu. La maturation arrive à Sureauvent sur la première cédraie, avec un rappel au changement de saison. Les quatre autres îles présentent leur défi en situation. Les conseils restent désactivables et consultables dans Aide et objectif.
- Hautefaille confie la Graine des Gorges, Aubecreuse celle des Bâtisseurs. Les gains sont validés avant le survol. Dans l’atlas, Revoir mon île propose Souvenir ou Faire grandir. Aperçu, deuxième toucher, comparaison, retrait et collection des six formes. L’export conserve les transformations à part et une archive décorée par île. Une nouvelle restauration décorée remplacera cette archive, avec avertissement et possibilité d’export.
- Le dessin du Grand Arbre suit les souvenirs distincts. La carte et le Journal gagnent six feuillets illustrés. L’album du voyageur est local à chaque édition et conserve les douze dernières photos et cartes postales, hors export de campagne.
- Essais directs des deux graines, des pierres, des transmissions et du guide depuis Développeur. La démo 1.19.0 reste limitée aux sept premières îles avec sa sauvegarde propre. La bande-son publiée réutilise les morceaux déjà validés.
- Essais de reprise depuis V4.53 sur Célestève au départ, à la dernière graine et après restauration. L’identité d’un souvenir tient aux poses et aux décisions de la partie. Les nouvelles haltes de la Maison vagabonde ne périment pas les décors. Le cèdre des falaises reprend le tronc du chêne avec un feuillage étagé et des racines adaptées.
- Contrôles sur ordinateur et Chromium tactile simulé. Campagnes sans réserve ni pouvoirs de 840 poses chacune. Sur ces trois parcours, hasard 13 étoiles, priorité aux points 43, priorité au récit 42 sur 54. Fluidité, consommation et mixage à confirmer sur téléphone physique.

## V4.53.0 · Les gestes du voyageur

- Les vœux accomplis se replient quand d’autres attendent. Le détail du score indique l’écart jusqu’à l’étoile suivante. L’aide explique le rôle des collections déjà ouvertes.
- Le menu d’île permet de défaire une pose ordinaire en mémoire. Les poses guidées, transitions, chapitres, prises d’objet, pouvoirs et monuments protègent le résultat. Le moteur rejoue les choix avant de sauvegarder le plateau et les points.
- Les albums régionaux se chargent lors de l’arrivée et restent hors ligne. Son et image permet de les télécharger d’avance. Les anciens fichiers déjà disponibles sont conservés à la mise à jour. Démo 1.18.0.

## V4.52.0 · La démo entre les mains des joueurs

- Au terme des sept îles, le bilan de la démo remercie le joueur et donne accès à l’export dans Détails. Les cinq îles des Hautes-Voiles restent réservées au jeu complet.
- Dans le Journal de bord et le menu de l’île, « Donner mon avis » propose trois questions facultatives. Le texte reste dans la session. Le joueur choisit de le copier et de le transmettre. Aucun envoi automatique ni suivi des sessions.
- Démo 1.17.0. Fiche d’observation locale pour trois personnes dans docs/ESSAI-DEMO.html. Les essais humains restent à organiser. Le sélecteur des chemins masque le haut de la fiche de départ pour éviter les lignes coupées sur petit écran.
- Simulations reproductibles sur 564 poses par parcours, sans réserve ni pouvoirs. Hasard, points immédiats et indices donnent respectivement 7, 27 et 27 étoiles sur 36 et révèlent 32, 33 et 36 emplacements. Ces mesures ne comptent pas la résolution des énigmes. Les trois parcours terminent les douze îles, sans ajustement des seuils.
- Vérifications de la série 4.48 à 4.52. Les 49 scripts JavaScript sont passés. Dans Chromium tactile simulé en 320 × 568, contrôle du choix de saison, du brouillon, de la copie et de l’effacement, puis de l’export des sept souvenirs au bilan d’Encremer. Les essais sur téléphone physique restent à faire.

## V4.51.0 · Les chemins du souvenir

- Depuis l’atlas, une île terminée propose le libre choix ou trois intentions inspirées de ses vraies fins. L’intention favorise jusqu’à deux graines. Une piste grisée invite à remonter plus tôt si la recherche ne confirme aucun chemin.
- Le retour à une saison rejoue les choix précédents, y compris les gestes de réserve. Un ancien souvenir à côte fixe propose le printemps. La dernière variante est enregistrée séparément, hors classement. Les fins et trouvailles enrichissent le Livre.
- Démo 1.16.0. Contrôles sur douze îles, reprise, export et relecture, avec comparaison des records et des souvenirs avant et après une variante.

## V4.50.0 · Un défi par île

- La réserve se transmet à Rocambre et s’utilise à Plumepré. Les coffres arrivent à Portécume, Éclosion à Selbrune après 144 poses. Les anciens dons et les parties en cours sont conservés.
- Les douze défis de paysage se consultent dès le départ puis dans le guide, les points et le bilan. Chacun valorise une forme de paysage sans imposer de score ni de pouvoir. Les files de la première partie et les seuils restent identiques.
- Démo 1.15.0. Les sept îles incluent le pouvoir de printemps. Vérifications de la progression, des sauvegardes antérieures et du transfert vers la campagne complète.

## V4.49.0 · Le fil du souvenir

- Une plume dans le Livre et les vœux permet de suivre une seule piste par île. La sauvegarde en conserve le choix. La note se retire à la découverte ou à la réalisation du vœu.
- Le premier toucher signale les effets sur la piste, les cours d’eau et les habitants. Le second confirme toujours la pose. Les prochaines pages restent secrètes.
- Démo 1.14.0. Contrôles sur les 36 indices et sur petit écran tactile simulé, avec changement de piste, aperçu et retrait.

## V4.48.0 · Les premiers pas

- La mission de Brindelune reste lisible sur la fiche de départ. Le rapprochement de l’Arbre relie les racines, les graines et le retour de l’île. Les premiers points arrivent avec la prairie et les étoiles après leur présentation comme défi facultatif.
- Le Livre tient compte de la clé déjà ramassée. La branche, les vœux et les points gardent leurs repères et le double toucher reste inchangé. Une légende discrète accompagne la première nuit manuelle et le premier zoom, sans interrompre une pose.
- Zones de toucher agrandies, contrôle du guide en portrait et paysage. Démo 1.13.0.

## V4.47.0 · Les paysages des trois régions

- Au Nord, les cols dessinent une crête continue. Les Brumes d’Opale gardent des replats de granite et des eaux nacrées. Aux Hautes-Voiles, deux paliers relient les pics de jade. La nuance de mer diminue sur les hauts-fonds et au crépuscule.
- Les hameaux s’organisent d’abord autour de la place, puis le long des rues. Le puits, le marché et le parvis restent dégagés. La couleur des pavés et chemins varie avec la région.
- Chênes centenaires, grands pins ou érables ponctuent des bois plus espacés. Les prés se dégagent, les végétaux se regroupent sur les plages et le long des méandres. Les cultures suivent le relief, les ouvriers suivent les sillons.
- La brume laisse mieux lire les villages et les habitants en gros plan. La lumière nocturne relève légèrement les tons moyens de la terre. Les eaux profondes et les fonds immergés conservent leur niveau de nuit.
- En paysage, la cible du guide se dégage des commandes de sortie sur les petits écrans. Le contrôle tactile vérifie l’aperçu puis le compteur de chacune des sept poses.
- À 42 poses en Équilibré sur Célestève, 343 887 triangles dans Chromium en 360 × 740, contre 409 924 en V4.46 sur la même scène. En Léger, 265 499 triangles contre 576 417 en V4.44.3, malgré une vue légèrement plus proche. Mesure du rendu, sans estimation des FPS sur Galaxy. Démo 1.12.0, sept îles.

## V4.46.0 · À hauteur d’île

- Le cadre de construction s’ajuste à la côte et aux emplacements accessibles, à la rotation et à l’espace laissé par le guide. En paysage, la caméra s’incline davantage.
- L’œil lance une promenade de l’Arbre aux lieux réellement construits. « Rester ici » ou un geste interrompt le mouvement. L’œil restitue le cadre de départ. Le mode mouvements réduits garde une vue fixe.
- Les commandes secondaires s’effacent pendant l’aperçu. Le Livre garde les récits et le menu propose un accès direct à la Sacoche dès le déblocage du Livre. Branche et bourgeon conservés.
- Lumière lunaire relevée sur la terre, sans éclairer les hauts-fonds. Les prairies gardent des poches de vert en automne, avec des teintes distinctes pour le feuillage et des variations de sols sur les quatre saisons.
- Contrôles de cadrage sur quatre formats avec quatre orientations, gestes, retour au cadre et guide en paysage. Démo 1.11.0 limitée aux sept premières îles.

## V4.45.0 · Stabilité et fluidité

- Démo 1.10.0. En cas de perte du contexte WebGL principal, la scène et la partie restent en mémoire. La reprise automatique conserve la caméra. Si la panne se prolonge, une relance est proposée après vérification de l’écriture de la sauvegarde. En cas d’échec, exporter le fichier de secours.
- La qualité automatique tient compte des images à 600 ms. La lecture des livres et les menus de pause suspendent la boucle de l’île. Après la première ouverture terminée, la signature dure environ 2 s et la construction 4 s hors préparation du moteur.
- Les maillages éloignés des herbes, galets, fleurs, bois et petits décors changent par famille. Les ombres des plus petits détails se retirent à distance. Le cache des sols réemploie les triangles intérieurs des terres sèches inchangées. Les bords, sols complexes, cultures, eaux, habitants et décors restent recalculés.
- Célestève à 360 × 740 dans Chromium, à cadrage constant, au tour 42. Équilibré passe de 578 345 à 409 924 triangles et Léger de 576 417 à 296 352, pour 262 appels. Île finie en Équilibré, de 865 074 à 574 654. Mesures du moteur sur rendu logiciel.
- Sur téléphone, cocher « Mesurer la fluidité sur l’île » en mode développeur. Comparer les profils au tour 42 et tester l’orage et le changement de saison. Viser 30 FPS soutenus. Le temps de rendu affiché mesure le travail côté JavaScript jusqu’à la soumission graphique, la pose jusqu’à sa première image.

## V4.44.3 · Une graine plus discrète

- Jeu complet et démo 1.9.3. La graine et son pollen sont 20 % plus petits pendant le vol. La descente retrouve progressivement la taille de contact précédente. Le trajet, sa durée, le son et les effets dans l’eau restent identiques.

## V4.44.2 · De la main à la mer

- Jeu complet et démo 1.9.2. Le premier toucher montre le terrain sous l’eau. Au deuxième, la graine en relief quitte la tuile jouée. Son image s’efface pendant que la suivante arrive. Le prochain conseil attend la fin du trajet.
- La position de départ est relevée avant de renouveler la main. Le point d’arrivée suit le terrain pendant le zoom. Compter 0,83 s pour la première pose guidée de Brindelune et 0,54 s ensuite. L’onde, le germe, les racines et la levée de terre répondent au contact avec l’eau.
- Les règles, les sauvegardes et la réduction des animations restent inchangées. Vérifications tactiles sous Chromium sur l’aperçu, deux départs dont un décalé, le contact, la jonction des rives, la relecture et le passage au survol.

## V4.44.1 · Les sons de l’île

- Jeu et démo 1.9.1. Le moteur joue des prises enregistrées à vitesse normale. Suppression du bip de secours, de la goutte synthétique et du bruit filtré de la graine. Les variantes de papier, d’eau, de feuillage et de merle évitent de rejouer deux fois la même prise de suite.
- Nouveau montage de l’ouverture, du voyage et des gestes de pose. Les racines du Grand Arbre craquent dans le prologue. Celles des poses restent silencieuses. Les fenêtres du vent saisonnier et les volumes des ambiances de zoom sont conservés.
- Clé de Brindelune, merle, cheminée et coffre ont des réponses distinctes. Trois véritables cloches pour l’énigme des Brumes. Les 39 titres restent inchangés. Aucun changement de sauvegarde.
- [Relevé et sources](SONS.md). Pour régénérer les bruitages, exécuter `tools/foley.py` avec les prises du registre. Vérifier la banque avec `tests/foley.py`, les coffres avec `tests/coffrets.py` et la graine avec `tests/seeds.py`.

## V4.44.0 · Les graines du voyage

- À l’aperçu, une graine 3D propre au terrain flotte au-dessus de la mer. Au second toucher, elle rejoint les racines dans l’eau. La terre émergente et la vague de la pose restent en place. La caméra accompagne la première graine guidée de Brindelune. Bruitages discrets et mouvement réduit pris en compte.
- Deux nouveautés au plus par région, légende comprise. **Nord** pour apprendre le placement, les liens, les points, les vœux et les objets. **Brumes d’Opale** pour la réserve et les coffres. **Hautes-Voiles** pour les pouvoirs saisonniers et le tissage. Les légendes de chaque île restent intégralement jouables.
- **Plumepré** confie la réserve. **Encremer**, **Séliane**, **Hautes-Ronces** et **Miralys** transmettent successivement Éclosion, Marée basse, Abondance et Grand gel. Le signe se dessine pendant le réveil de l’arbre. Le survol reste facultatif. Détails et relecture permettent de retrouver les paroles de l’arbre.
- 30 conseils répartis sur douze îles. Les boutons suivent les acquis et la saison en cours. Les premières îles ne demandent ni pouvoir ni réserve. Développeur permet d’essayer le vrai tutoriel, la transmission ou toutes les mécaniques dès le départ.
- Suite envisagée pour les régions à venir, sans création d’île dans cette version. Répartir la maturation, les promesses et leurs dons, les fusions et l’harmonie en comptant chaque mécanique légendaire dans la limite de deux. Les acquis antérieurs restent accessibles, y compris les quatre pouvoirs obtenus ensemble avant cette version.
- Nouveaux seuils pour les douze îles, présentés dans le README. Les tentatives entamées gardent leurs règles et leur barème. Les records et les souvenirs sont préservés. Un parcours anticipant les habitats et les chemins atteint les 36 étoiles sans pouvoir, réserve ni fusion. La traversée reste libre de toute condition de score.
- **Démo 1.9.0** limitée aux sept premières îles. Les nouvelles parties s’y arrêtent à la réserve et aux coffres. Une sauvegarde de démo achevée ouvre le printemps de Séliane avec Éclosion dans le jeu complet.

## V4.43.0 · Une chose à la fois

- La campagne et la démo **1.8.0** dévoilent les commandes au fil des poses. Aucune étoile, lecture ou utilisation de pouvoir obligatoire. Passer le guide rend le placement libre en conservant ce rythme.
- **Brindelune** garde la branche, les liens et les points. Le Livre apparaît après quatre poses, les vœux après sept. Les premières poses comptent déjà. Les objets et la Maison restent accessibles.
- **Rocambre** ouvre la réserve après la première pose et Éclosion après la quatrième. La saison présente ensuite Marée basse, Abondance puis Grand gel. La maturation entre en jeu après la dixième pose.
- **Plumepré** introduit les promesses et leur don à la saison suivante. Bois sauvage accepte aussi la lisière d’une forêt pour rester utilisable après la rencontre de deux bois. Le Carnet et les fusions arrivent après douze poses, l’harmonie après dix-huit.
- Le guide passe de 54 à 36 conseils en jeu. L’aide approfondit chaque île terminée. Les annonces du Livre s’effacent pendant les explications, son marqueur reste visible.
- Une tentative conserve ses règles pour la reprise et le souvenir. Une nouvelle tentative reprend les acquis de la campagne. Les anciennes sauvegardes avec des poses gardent leurs commandes. Dans le jeu complet, **Développeur → Tutoriel · Tour au choix** permet de vérifier chaque palier sans effacer sa partie.
- Contrôles sur les paliers, le saut du guide, les reprises, les choix de saison, le premier don, les fusions en rejouant, les anciens fichiers, l’affichage tactile et les deux versions hors ligne.

## V4.42.3 · Fermer les fenêtres d’un toucher

- Un toucher ou un clic à côté d’une fenêtre ferme celle du premier plan. Si une confirmation recouvre le menu, elle s’annule et le menu reste ouvert. Un glissement ou un toucher dans la marge intérieure conserve la fenêtre.
- Les visites du Carnet et des vœux ainsi que la prévisualisation de la Maison rendent le cadrage précédent. Toucher le fond autour d’un objet le range dans le Livre. Le choix rapide sous la branche se replie sans consommer le pouvoir ni sélectionner de case.
- Au bilan, toucher le paysage referme les détails et les visites. Le survol, les récits plein écran, le changement de saison et les interactions avec la Maison conservent leurs gestes.
- Tests tactiles et souris dans `tests/dismiss.py` et `tests/cycle.py`. Même fonctionnement dans la démo 1.7.3.

## V4.42.2 · La nuit à ton rythme

- À Brindelune, après 13 poses, le guide pointe l’heure puis souligne « Cycle jour et nuit » et « Nuit » dans les réglages. Le joueur peut choisir la durée du jour et accélérer chaque nuit automatiquement.
- Après 15 poses, le guide explique « Jusqu’à l’aube ». Si le soleil se couche pendant la lecture, le repère passe de l’horloge au bouton.
- Un toucher lance ou arrête le défilement habituel. Après 300 ms de maintien, le temps solaire défile quatre fois plus vite que lors d’un toucher simple. Relâcher ou interrompre le geste rétablit le rythme précédent. Le matin met fin à l’accélération. La promenade de la Maison vagabonde garde sa propre horloge.
- Même fonctionnement dans la démo 1.7.2. Contrôles sur écran tactile simulé pour les deux conseils, le réglage de la durée, le maintien seul ou pendant un défilement, l’annulation du geste et l’arrivée à l’aube.

## V4.42.1 · Aurores d’hiver

- Les cases de pose transparentes pouvaient masquer le reflet du ciel et découper des hexagones noirs dans l’aurore. Elles ne modifient plus la profondeur de l’image. Elles gardent la même surface tactile.
- La mer reçoit directement la lumière. Les nappes turquoise et violettes dérivent à des vitesses différentes. Les plis suivent le clapot et s’estompent à l’approche des petits fonds. L’arc-en-ciel et l’étoile filante utilisent aussi ce rendu.
- Contrôle dans « Îles vivantes → Aurore d’hiver » à Brindelune, en vue large, rapprochée et après rotation. Le test de rendu compare les pixels d’une même scène avec et sans les surfaces tactiles invisibles. Le calendrier des rencontres et les sauvegardes restent inchangés. Démo 1.7.1.

## V4.42.0 · Le voyage du Grand gel

- Sous la branche, le nom du pouvoir disponible ouvre directement le placement en été et en hiver. Éclosion et Abondance déplient les deux choix sur place, avec une croix pour annuler. Le don marqué ✦ se joue indépendamment. La branche conserve les explications, les promesses, les évolutions et l’harmonie.
- Le guide désigne à présent ces commandes. Les raccourcis s’effacent pendant les sept premières poses guidées, les aperçus et les placements spéciaux. Une action utilisée libère sa place.
- Grand gel signale la terre choisie par un cercle de givre. Après confirmation, un fragment du relief et de son décor se soulève, traverse l’île puis se fond dans la nouvelle rive. L’arc et la durée dépendent de la distance. En cadrage automatique, la caméra se replace ensuite progressivement. En pause ou en animations réduites, le déplacement est immédiat.
- La sauvegarde enregistre le déplacement dès la confirmation. Le trajet reste visuel. Pas de changement de score, de coût, de conditions de déplacement ni de format de sauvegarde.
- Démo 1.7.0. Pour essayer dans le jeu complet, choisir Brindelune dans « Tutoriel · Tour au choix », avec 7 poses pour Marée basse et 18 pour Grand gel. Tests tactiles simulés des quatre pouvoirs, du don, de l’annulation, des deux orientations et des étapes du trajet.

## V4.41.1 · Les repères du guide

- À Brindelune, Rocambre et Plumepré, une petite flèche ornée d’une feuille et un trait doré désignent la commande de la leçon. Le repère entoure la saison et sa branche ensemble. Il reste visible après les trois mouvements de la flèche et se fige si les animations sont réduites.
- Dans les panneaux, le trait accompagne le joueur jusqu’aux pouvoirs, aux dons, aux promesses, aux évolutions, à l’harmonie, aux constructions ou aux commandes de la caméra et de la vie de l’île. Les repères ne captent aucun geste. Fermer un conseil ou masquer le guide les retire.
- Le guide est aussi inclus dans la démo 1.6.1. Pour le revoir sans modifier la campagne, sélectionner Brindelune dans le scénario de développement « Tutoriel · Tour au choix ». Après 3 poses, prévisualiser le hameau pour voir « Détail ». À 7 poses, ouvrir la branche pour Marée basse. À 10 poses, essayer la réserve.
- Contrôles sur écran tactile simulé en portrait et paysage, avec et sans animations réduites. Les tests couvrent les sept poses guidées, les menus et la désactivation du guide.

## V4.41.0 · Les dernières graines du Souvenir

- Première campagne et relecture depuis la carte. Le voilier quitte les Sylvènes du village flottant. Après dix ans de recherche, le Grand Arbre répond par deux battements brefs et un long. « Je t’ai entendu venir de très loin. » Ses graines rejoignent le cartographe. Le manuscrit annonce la recherche des arbres dans chaque région, puis le cap sur Brindelune.
- La rencontre dure 63 secondes, avec le thème existant et sans voix. Pause, passage, animations réduites et reprise restent disponibles. Le journal conserve la découverte du lien entre les arbres à Rocambre et le cycle des cent saisons à Plumepré.
- Sur les douze îles, les premiers terrains sont assoupis. Le cœur du hameau garde ses affinités dès la première pose. L’herbe et les fleurs reviennent, puis les maisons se reforment de la deuxième à la quatrième pose. Le compteur affiche les graines à semer. La progression se déduit des poses existantes, sans conversion des parties.
- Également dans la démo 1.6.0 pour les sept îles du Nord et des Brumes d’Opale. Contrôles dans `tests/prologue.py`, `tests/prologue.mjs`, `tests/journal.mjs` et `tests/lessons.py`.

## V4.40.2 · À ton rythme

- Brindelune accueille les joueurs après le gros plan sur l’arbre. Chacun peut contempler son île, viser les trois étoiles ou chercher à battre son record, sans choisir de mode. Le premier aperçu explique la graine du Souvenir.
- Le conseil sur les étoiles et le guide rappellent qu’aucun score minimum ne conditionne la suite. Les règles et les sauvegardes restent inchangées. Également dans la démo 1.5.2.

## V4.40.1 · Les trois îles du guide

- 52 leçons écrites réparties sur les trois premières îles, dans le jeu et la démo 1.5.1. Chaque leçon suit le nombre de graines posées. Les actions de réserve et les pouvoirs ont des indications adaptées à leur état. Les sept emplacements guidés de Brindelune restent facultatifs.
- Au premier accueil, la caméra approche du chêne pendant la présentation de l’Arbre du Souvenir puis reprend sa place. Un toucher interrompt le gros plan sans planter de graine. Le mouvement est désactivé si les animations sont réduites.
- Dans le Nord, **Détail** décompose l’aperçu en côtés positifs, négatifs ou neutres, primes et fermetures avec le calcul du moteur. Le bilan du score conserve les points de saison. Aucun changement de barème, de tirage ou de règle de progression.
- **Aide et objectif** contient une table des affinités et les trois chapitres à relire. Le choix de masquer les leçons est conservé dans la sauvegarde. Les souvenirs et les îles déjà terminées restent sans conseils automatiques.
- Essai temporaire **Tutoriel · Tour au choix** sur les trois îles du Nord. Sur Brindelune, les tours 3, 7, 10, 12, 18 et 24 montrent respectivement le cumul des points, la marée, la réserve, l’abondance, le gel et l’éclosion.
- Contrôles dans `tests/lessons.mjs` et `tests/lessons.py` sur les trois parcours. Le test des vœux ferme désormais le récit de campagne avant de retourner à la région. La nouvelle cinématique du Grand Arbre et la refonte des terrains de départ restent à part.

## V4.40.0 · Les îles vivantes

- Sur les douze îles, les hameaux reliés échangent des paniers en suivant les chemins. Les paysans rapportent une gerbe en fin de moisson. À la nuit tombée, un habitant ouvre un livre autour du feu ou près d’une lanterne au village.
- Les cultures, les liaisons, les vœux et la progression font apparaître jardinières, marquises et girouettes aux couleurs de la région. L’Arbre du Souvenir réagit à l’harmonie par son feuillage, ses fleurs et des perles de sève dorée. Son réveil de fin de partie reste en place.
- Hors hiver, la berge réelle détermine où une biche peut boire près d’une prairie, un héron pêcher près des arbres ou des roseaux, et un villageois lancer son filet. La lumière et la pluie limitent les sorties.
- Les oies migrent au printemps et à l’automne. Un baleineau accompagne parfois sa mère. Après la pluie, un arc-en-ciel peut se refléter sur la mer. Certaines nuits claires révèlent une étoile filante ou, en hiver, une aurore. Pas de notification ni de récompense. Les rencontres aléatoires respectent la réduction des animations.
- Six essais dans **Développeur → Îles vivantes**. Contrôles dans `tests/life.mjs` et `tests/life.py`, avec rendu facultatif par `RENDER=1`. À surveiller sur téléphone, la fluidité sur une grande île et la lisibilité des scènes de rive.
- Démo 1.5.0 limitée aux sept premières îles, sans outils développeur. Aucun changement de sauvegarde, de score, de branche des saisons ou de déblocage.

## V4.39.2 · Le bourgeon des saisons

- Le bourgeon au bout de la branche conserve son cœur doré. Sa couleur et son halo suivent la saison, du rose du printemps au turquoise d’été, puis au cuivre d’automne et au bleu de l’hiver.
- La feuille qui remplace le bourgeon après utilisation du pouvoir reste inchangée. Même rendu dans la démo 1.4.2. Vérification des quatre teintes avec et sans animation.

## V4.39.1 · La branche et la réserve

- La branche reste en haut, sous le score. Ses feuilles suivent les poses. Un bourgeon doré indique la disponibilité du pouvoir et devient une feuille après usage. Chaque saison a son dessin. Le nom et la branche ouvrent le même panneau.
- Après le guide, une place en pointillés apparaît à gauche de la main. Un toucher ou un glisser y range la tuile active. Un toucher sur la miniature la reprend après la pose suivante. La pousse et le +4 signalent sa maturation.
- Deux indications manuscrites espacées aident à découvrir ces gestes. Elles s’effacent après utilisation, y compris à la reprise de la campagne. Les annonces de jeu sont prioritaires. Les animations respectent le réglage de réduction des mouvements.
- Tests tactiles sur écran simulé, dont le dépôt hors cible, le verrouillage pendant un tour, l’annulation du choix d’un pouvoir et les quatre saisons. Mêmes commandes dans la démo 1.4.1. Règles des îles et progression inchangées.

## V4.39.0 · Le cycle du Souvenir

- Une publication commune aux douze îles et aux sept îles de la démo 1.4.0. Les îles déjà commencées avec l’ancien moteur de score conservent leurs règles. Les nouveaux choix sont enregistrés dans leur ordre d’exécution, y compris les tours avec fusion ou monument. Reprendre ou exporter la partie préserve la réserve, les dons, les terrains et les vœux.
- Première prairie guidée à +2, cadrage initial rapproché puis recul progressif, zoom manuel préservé. Une courte indication près du reflet signale un vœu, une promesse, un paysage en préparation ou un changement d’harmonie.
- Le nom de la saison ouvre Éclosion, Marée basse, Abondance ou Grand gel. Réserve d’une tuile, maturation et retour automatique à la dernière pose. Première promesse de la saison, bourgeon sur l’arbre puis don à utiliser pendant la saison suivante. Le gel préserve les connexions, les objets révélés, les bâtiments et les haltes de la Maison.
- Fleurs et papillons, ruches, lapins, roue d’irrigation, marché, sommet enneigé et torrent, arbres anciens, récolte, maison commune et fête de l’arbre. Les évolutions restent attachées aux terrains. Douze défis d’harmonie indépendants de la progression, avec une fleur dans l’atlas et au bilan.
- Première étoile et seuils d’initiation inchangés. Sur cinq campagnes de référence sans pouvoirs ni réserve, le hasard donne 10 étoiles, le meilleur de trois tirages 21, la meilleure pose immédiate 26, l’anticipation des habitats 33 et les habitats avec ateliers 36 sur 36. Mesures déterministes reproductibles avec `node tests/harmony.mjs --balance`. Les douze défis sont réalisables avec les files de base.
- En mode développeur, tour au choix sur les côtes libres et mesure locale facultative de fluidité. En WebGL logiciel à 360 × 740, les poses 13 à 18 de Brindelune passent de douze rendus synchrones à six. La fluidité réelle reste à vérifier sur téléphone.
- Contrôles de la file, des quatre pouvoirs et du retour de réserve dans `tests/cycle.mjs`, gestes tactiles dans `tests/cycle.py`, sauvegardes et accès séparés de la démo. Les Hautes-Voiles restent réservées au jeu complet. Prochaine étape après les retours sur le cycle, la quatrième région et ses six îles.
- Les 41 scripts JavaScript passent. Essais tactiles sous Chromium, guide sur trois formats, ouverture directe en hiver, reprise hors connexion de la démo et transfert vers le jeu complet vérifiés. Caches `312a3d7829e3261c` et `7f0c2b05607184cf`.

## V4.33.7 · Du chêne au large

- Pendant le survol, la lumière traversait le tronc, puis disparaissait sous le terrain avant de ressurgir dans l’eau. Les racines du littoral restaient sombres et le fondu commençait avant l’arrivée de la sève aux caps éloignés.
- La lumière suit maintenant le réseau de chaque île, avec un reflet doux sur le relief. Le bois à fleur d’eau et les pointes immergées partagent la même horloge. Chaque branche s’éteint après le passage de la sève. Caméra, envol, musique et durée du survol inchangés.
- Contrôles sur Brindelune en vue mobile WebGL, de la dernière pose à la relecture. Tests du réveil sur les douze îles, des racines du rivage et des orages.
- Campagne et démo 1.3.7.

## V4.33.6 · Le bois à fleur d’eau

- La racine de pose arrive sous la mer dans l’axe de l’Arbre du Souvenir. Les fourches se déploient à des instants différents. La terre recouvre le bois. Le craquement et son grondement ne sont plus joués ni décodés lors des poses et des relectures.
- Écorce veinée, mousse, ombre de contact, réfraction et bois mouillé. Les trois essences ont des teintes distinctes, atténuées la nuit.
- De la deuxième pose à la fin, jusqu’à cinq groupes 3D peuvent affleurer sur la côte. Les appuis se résorbent quand leur rive disparaît et évitent les accès aux ports. La scène **Enracinement · Pose animée** passe en gros plan. Le réveil de l’arbre, les orages et le survol conservent leurs effets.
- Vérifications de l’orientation sur les douze îles, de l’espacement, du retrait et du rendu mobile WebGL.
- Campagne et démo 1.3.6.

## V4.33.5 · Le chêne de Brindelune

- À la première arrivée à Brindelune, le chêne s’éclaire et le texte explique que chaque île possède un Arbre du Souvenir dont les racines la maintiennent à flot.
- Le guide reste jouable. L’annonce du premier chapitre attend que le texte s’efface. La sauvegarde mémorise la rencontre, même avant la première pose. Toucher le chêne permet de relire le message à ce stade.
- Contrôles sur trois formats mobiles, reprise de partie et rendu WebGL au format portrait.
- Campagne et démo 1.3.5.

## V4.33.4 · Les racines du large

- Une décharge en mer à moins de 7,8 unités des terres a 11 % de chances de révéler le réseau sous-marin. Les lueurs dans les nuages ne déclenchent rien. Sept départs aux caps réels, bifurcations stables et fondu dans les profondeurs. Aucun message, objectif ou changement de progression.
- Apparition de 1,15 seconde au plus, plus douce et étalée si les éclairs sont atténués. Géométrie créée à la demande et libérée au changement de terrain. Le scénario **Orage · Racines du large** provoque la révélation de nuit.
- Essais Chromium mobile simulé sur Brindelune, avec les sons et les effets en WebGL. Couverture des douze îles par simulation des poses et des quatre types de décharge. Vérifier la fluidité sur téléphone physique.
- Campagne et démo 1.3.4. Caches hors connexion `83e051994188b776` (229 fichiers) et `1cfcba60c9eec6eb` (199 fichiers).

## V4.33.3 · Le mât foudroyé

- Le vent monte sur le village flottant, les oiseaux quittent les mâts et les habitants s’abritent. Après une lueur lointaine, la foudre frappe à 23,18 s. Le mât pivote, percute le ponton une seconde plus tard et les planches cèdent successivement.
- La musique originale baisse au choc. Tonnerre, bois brisé et gréement suivent les images, y compris à la reprise. La racine, la carte et la lettre retrouvent le calme. Durée de 63 s, narration écrite et lecture facultative conservées.
- Contrôles de continuité, rotation, pause, relecture et synchronisation avec `tests/prologue.mjs` et `tests/prologue.py`.
- Campagne et démo 1.3.3.

## V4.33.2 · Tous à l’abri

- Les habitants suivent les chemins et les ponts pour rejoindre un porche. Les troupeaux cherchent un couvert dans leur enclos, les oiseaux quittent les quais. Retour progressif à la normale après l’averse.
- Les rafales agitent les arbres, les lanternes et les bateaux. Écume et embruns suivent les caps et récifs, avec un maximum de 26 zones actives.
- Contrôles dans Chromium avec `tests/run.py orage`, simulations de la vie, des métiers et des ambiances. Vérification du terrain régional avec `tests/wind-land.mjs`.
- Campagne et démo 1.3.2.

## V4.33.1 · L’orage en mer

- Éclairs lointains, proches, multiples et lueurs dans les nuages. Décharges ramifiées en 3D, reflets sur les vagues et éclairage du terrain, des maisons et de la pluie. Orages possibles en été et en automne, orage manuel en toute saison.
- Six coups issus de trois prises de terrain, délai acoustique selon la distance simulée. La musique baisse avec le grain. Le volume du tonnerre se règle séparément. Éclairs atténués sur demande ou si les animations système sont réduites.
- Scénario **Orage · Quatre éclairs**. Vérifications avec `tests/storm.mjs` et `tests/storm.py`.
- Campagne et démo 1.3.1.

## V4.33.0 · L’enracinement

- Deux bras de bois se glissent sous la nouvelle terre. Des ramifications suivent le relief et une lueur de sève les parcourt pendant la remontée. L’effet est indépendant du zoom, disparaît en moins de deux secondes et respecte la réduction des animations. Le réveil à l’envol reste en place.
- Craquements de bois CC0, résonance et grondement doux, synchronisés avec la pose et son replay. Le mode développeur propose **Enracinement · Pose animée** sur chaque île.
- Démo 1.3.0 et campagne. Vérification du dernier geste sous Chromium mobile avec `tests/anchoring.py`.

## V4.32.0 · Les racines du Souvenir

- En jeu, quelques racines 3D entièrement immergées se devinent seulement en gros plan. Fondu selon le petit côté du cadre, de 7,1 à 3,9 unités. Le menu et la vue d’ensemble en jeu gardent leur côte intacte. Le premier gros plan ou l’envol construit le maillage à la demande. Les tracés déjà présents se conservent au fil des poses. Aucune arche émergée.
- Une lueur de sève très brève au pied de l’arbre remplace les points vers le centre de la tuile. Au départ des hirondelles, de 4,45 s à 6,65 s, la sève révèle quelques ramifications sous la mer, des baies proches aux caps plus lointains. Elles s’effacent avant le titre du premier paysage. Le réveil de l’arbre, la floraison, les hirondelles, le thème musical et le survol de 23 secondes sont préservés.
- Sur l’atlas, le premier relevé fait apparaître un chapitre du cartographe. Douze gravures animées sur le parchemin, dont l’île et le fruit en volume projetés à l’encre. Trois passages par chapitre, environ 26 secondes de musique, sans voix. Chaque scène emploie un thème original déjà validé, en dehors de la rotation des saisons.
- **Passer** dès l’ouverture, toucher le papier pour tout lire, revenir à la carte à son rythme. La feuille dorée rejoint la prochaine île. En mouvement réduit, la gravure et le texte sont immédiats. La lecture se suspend en arrière-plan.
- Les relevés mémorisés évitent de redéclencher le récit après une restauration déjà dessinée. Plusieurs anciens tracés en attente ouvrent seulement le dernier nouveau chapitre. Relecture indépendante dans **La mémoire du monde**. Les récits locaux, les scores et les sauvegardes restent en place. Scénario **Atlas · Tracé et récit** pour chaque île.
- Contrôles de progression et de relecture avec `node tests/journal.mjs`, `node tests/memory-tree.mjs`, `node tests/takeoff.mjs`, `python tests/departure.py` et `python tests/chronicle.py`. Contrôle graphique sous Chromium mobile simulé. Fluidité à confirmer sur téléphone physique.
- Cache hors connexion `19a4091238da2fb2` de 217 fichiers.

## Démo 1.2 · Sept récits sur la carte

- Les sept premières gravures et leurs textes sont rejouables hors ligne. Le dernier récit s’achève sur **À suivre…**. Les Hautes-Voiles et les outils de développement restent exclus.
- Vérification avec `node tests/demo.mjs demo` et `python tests/demo.py`. Cache indépendant `867e8269970fb720` de 187 fichiers.

## V4.31.1 · Le réveil de l’Arbre du Souvenir

- Après la vague et les choix éventuels, la caméra rejoint le premier hameau de chacune des douze îles. Le cadre suit le chêne, le saule argenté ou le cerisier du joueur. La lumière traverse les racines et l’écorce, les fleurs s’ouvrent et le vent emporte des pétales.
- Cinq secondes avant l’envol des hirondelles. Le survol de 23 secondes, sa musique, les quatre saisons, les scores et le bilan conservent leur rythme. La relecture reprend au réveil, même sans dernière pose. Pause et réduction des animations conservent l’accès direct au bilan.
- Scénario **Réveil de l’arbre et survol** dans le mode développeur. Tests avec `node tests/memory-tree.mjs`, `node tests/takeoff.mjs` et `python tests/departure.py`. Ajouter `TREE_REGIONS=1` pour contrôler aussi les deux autres essences en WebGL.
- Cache hors connexion `dc319312db366622`.

## Démo 1.1 · Le réveil des sept arbres

- Même animation sur les sept îles jouables. Le bilan permet de revoir le chêne du Nord et le saule argenté des Brumes d’Opale. Les sauvegardes sont conservées.
- Cache hors connexion `9ce209ebcdd5fbf4`. Les Hautes-Voiles et le mode développeur restent exclus.

## Démo 1.0 · De Brindelune à Encremer

- [Installation de la démo](https://madec01.github.io/cent-saisons-2/demo/) dans le répertoire `demo/` de GitHub Pages. Le jeu complet reste public à son adresse habituelle. La démo limite le contenu distribué, sans contrôle d’accès sur le site principal.
- Sept îles, huit feuillets, deux essences et les douze mécanismes des Brumes. Après le relevé d’Encremer, une graine traverse la carte. Le joueur peut ensuite revisiter les sept îles et compléter sa collection.
- Les modèles, livres, musiques et missions des Hautes-Voiles ainsi que les scénarios de développement sont exclus. Manifeste, enregistrement du navigateur, cache et clés de stockage propres à la démo. L’export peut être repris dans le jeu complet après confirmation de remplacement.
- Contrôles de progression, de transfert et de réouverture hors ligne sous Chromium mobile simulé. Le rendu logiciel accéléré a dépassé le délai de capture de la carte. Tracé et texte vérifiés avec le canevas 2D logiciel. Le test WebGL a ensuite validé l’épilogue, les huit feuillets et la reprise hors connexion avec les deux installations sur le même domaine. Reproduire avec `python tests/demo.py`. Fluidité à confirmer sur téléphone physique.
- Cache `d89f1430c60d1074` de 184 fichiers, environ 57 Mo. Pour la prochaine démo, générer un dossier neuf avec `python tools/demo.py ../essai-demo`, adapter son numéro, lancer `node tests/demo.mjs ../essai-demo` et comparer les fichiers avant de remplacer la distribution. Les mises à jour du jeu complet ne changent pas la démo.

## V4.31.0 · Les dernières lignes de la carte

- Les fins de région dessinent les racines, le convoi et le fil d’or sur la carte. La navigation reste disponible et les phrases restent dans les feuillets. Le tracé se rejoue depuis la carte.
- Première installation ramenée de 81 à 69 Mo environ en retirant du cache les doublons OGG des musiques et ambiances. Le dossier des effets reste complet. Calques de la carte en rendu 2D et contrôles de mise à jour séparés pour chaque installation.
- Préparation de la démo autonome avec tools/demo.py et tests/demo.mjs. Contrôles de progression, mise à jour automatique et manuelle, reprise hors ligne, sauvegardes, illustration et correction du chevauchement avec les boutons en 360 × 740.
- Cache hors connexion `439c0f32f7452563`.

## V4.30.0 · Les douze coffres des Brumes

- Trois coffres indépendants sur chacune des quatre îles d’Opale. Chaque voisinage révèle sa propre énigme parmi six familles de mécanismes. Les cloches disposent aussi de repères visuels.
- Un coffre résolu quitte le terrain et son fragment rejoint le livre. Le troisième déclenche l’assemblage de la tuile légendaire. Reprise, indices, bilan et anciennes sauvegardes pris en charge.
- Scénarios de test pour chacun des coffres et le dernier fragment. Contrôles de résolution des douze énigmes, parcours tactile jusqu’à la pose du carillon à Portécume, vérification à 320 × 568, 360 × 740 et en paysage.
- Cache hors connexion `c587932a96bbd890`.

## V4.29.0 · Le village flottant

- Prologue de 63 secondes sans voix. Le village habité traverse la tempête, puis la racine guide le cartographe vers sa première traversée. Message des anciens, départ à l’aube et raccord sur Brindelune.
- La partition reste en place. Le gréement, l’eau, le papier et la pluie accompagnent les plans sur une piste séparée.
- En vue rapprochée, le toucher du tronc passe avant la sélection d’un haut-fond derrière lui.
- Contrôles de continuité, de croissance et de sauvegarde sous Node. Relecture tactile sous Chromium, vérification des plans WebGL au format téléphone.
- Cache hors connexion `d4e0d4025859b7a3`.

## V4.28.0 · Les Arbres du Souvenir

- Douze arbres sur les terres de départ. Le bosquet partage le premier hameau sans changer les règles, les emplacements jouables ni les scores. Chêne, saule argenté et cerisier ont été modélisés dans Blender.
- Les racines répondent aux poses, l’arbre change au fil des saisons et fleurit au réveil de l’île. Touche son tronc pour évoquer le paysage dominant. La scène de développement permet de choisir un tour.
- Contrôles sur les douze îles aux quatre saisons, diorama aléatoire, arrivée et raccord du survol.
- Cache hors connexion `c4eb6334507990b8`.

## V4.27.0 · La mémoire du monde

- Au départ du village flottant, le cartographe suit les racines du seul arbre qu’il connaisse. Le message des anciens remplace la lettre de Jeanne. Le nouveau village en 3D suivra en V4.29.
- Un feuillet illustré par première restauration, accessible depuis la marge de l’atlas ou le journal. Aucune lecture imposée. L’atlas trace des racines près de chaque île. Les souvenirs existants donnent directement accès aux bons feuillets.
- Réécriture des récits d’Encremer, de Séliane et de Célestève. La révélation du Grand Arbre attend le dixième feuillet. Les cinq chapitres locaux, indices, objets et trois fins restent indépendants.
- Contrôles de progression du journal, du prologue, des relevés, des traversées et des fins des deux régions avancées.
- Cache hors connexion `215517a31f142f5e`.

## V4.26.1 · Le récit manuscrit

- À la demande de Martin, retrait de la voix off du prologue, de son réglage et du fichier audio. Le thème original et les ambiances restent synchronisés sur les 63 secondes du film.
- Les phrases du cartographe se tracent dans l’écriture de l’atlas, au rythme des quatre saisons. Son dernier souvenir s’efface avant le premier mot de Jeanne. En mode de réduction des animations, les phrases apparaissent directement en fondu.
- Contrôles de lecture en portrait et paysage, de la pause et du retour à la carte. Le test tactile vérifie les deux pistes et l’absence de requête vocale. Migration du cache hors connexion de `010022eb635f88a6` vers `cebace8526281a61` avec quatre fichiers modifiés et une piste retirée.

## V4.26.0 · Ce dont la mer se souvient

- À la première ouverture de la campagne, un prologue de 63 secondes raconte ce que chaque saison faisait des souvenirs, puis l’été sans automne et la disparition de l’île. Le cartographe retrouve l’écriture de Jeanne douze ans plus tard. Le journal garde la suite de l’histoire.
- L’île de dix-sept tuiles vit dans le moteur du jeu, à l’écart de la sauvegarde. La lumière, les récoltes et la neige évoluent sur le même relief. Les ombres s’effacent avec les terres. La lettre se trace sur la table modélisée dans Blender. Au départ du bateau, la caméra s’élève jusqu’à la gravure de la carte jouable.
- Thème et voix fictive validés par Martin. Timbre clair et sous-titres en italique pour le souvenir des saisons, puis récit du cartographe adulte. Jeanne écrit sans voix off. Musique, ambiances et narration ont leurs propres volumes. Les trois pistes attendent le décodage avant de partir ensemble.
- Pause, passage direct à l’atlas et suspension en arrière-plan. Les campagnes en cours et les appareils qui réduisent les animations accèdent directement à la carte. Relecture depuis **Journal de bord → Revoir le prologue**, **La route de Jeanne** ou le scénario développeur **Prologue**.
- Contrôles avec `node tests/prologue.mjs` et `python tests/prologue.py` pour la continuité, les sauvegardes, les commandes tactiles, le son et la rotation. Vérification visuelle de plans WebGL en portrait et de la lettre en paysage. Migration hors connexion du cache `52304411df6a01d2` vers `010022eb635f88a6` avec quinze fichiers modifiés.

## V4.25.1 · Hauts-fonds de nuit

- Sur Miralys, la nuit, les terres immergées dessinaient un anneau turquoise autour du rivage. La couleur ajoutée après le calcul de l’éclairage donnait aux fonds une luminosité propre.
- Sur les douze îles, le sable et les herbiers modulent maintenant la lumière de la mer selon leur relief. L’éclaircissement diminue près du ressac. La case sélectionnée garde un reflet local plus doux la nuit. Les points de pose, les vagues et le rendu de jour gardent leurs réglages.
- Le test WebGL `python tests/run.py hauts-fonds` compare le jour, le crépuscule et la nuit à la pleine mer. Les tests de pose, de prévisualisation et de dernière vague couvrent les transitions. Migration hors connexion du cache `15b2c94534d9a806` vers `52304411df6a01d2`, avec trois ressources modifiées.

## V4.25.0 · Les Hautes-Voiles et la route de Jeanne

- Après Encremer, le tracé du troisième archipel apparaît. Séliane, Hautes-Ronces, Miralys, Oréane et Célestève ont chacune une mission, trois vœux, cinq chapitres, trois fins et un épilogue. Les scénarios du mode développeur permettent d’ouvrir directement une île ou son métier, sans toucher à la campagne.
- Les treize feuillets du cartographe se lisent depuis le journal de bord et la carte. Chaque restauration rend un souvenir. Le printemps rappelle, l’été donne vie, l’automne transmet et l’hiver préserve. Le récit de Célestève et le dernier feuillet éclairent le jour que l’on voulut garder.
- Pics de jade, rizières, bambous, galets, lotus, cerisiers, bassins, villages et hautes herbes remplacent les paysages habituels. Vingt-trois modèles régionaux issus de Blender. Les ponts ordinaires entre les pics sont décoratifs. Les grues ne modifient pas le score de faune.
- Trois voisinages révèlent des rubans. Le métier 3D accepte les glissements dans les deux sens et les touches simples. Un indice calcule le prochain geste. Les cinq motifs libèrent l’Arbre aux mille lettres, le Pont des géants, le Pavillon des murmures, le Jardin des retrouvailles et le Temple des cent vents. Les fils et la position des bandes sont conservés.
- Quatorze morceaux validés après écoute. Un thème de carte, douze airs saisonniers et une traversée de douze secondes. Le réglage des thèmes régionaux est conservé. Le survol garde *Le retour des hirondelles*.
- Plein écran demandé par le manifeste dès le démarrage. Suppression de la demande au premier geste qui provoquait le bandeau Android. Bouton de secours à l’ouverture et commande dans les réglages. La mise à jour reprend le chargement ou le menu sans rejouer la signature. Le contrôle automatique attend la fin de la signature si elle est en cours.
- Les relevés d’îles déjà reconstruits lors de la validation des sauvegardes sont réutilisés pour l’atlas. Les essais développeur repartent de copies des escales précédentes. Aucun nouveau format d’export.
- Essais sur Chromium en émulation mobile et sous Node. Reprise depuis une campagne à sept îles, quinze parcours de fin, cinq métiers de 64 états, commandes tactiles, atlas, reprise de mise à jour et lecture hors connexion. Migration du cache `299fcb7bcb0ceddd` vers `15b2c94534d9a806`. À vérifier sur téléphone physique, notamment le plein écran, la fluidité et l’équilibre des étoiles.

## V4.20.4 · Les bancs de brume

- En vue haute, les anciennes ombres nuageuses formaient des rangées et la brume dessinait un quadrillage. Trois couches irrégulières se déplacent désormais à des vitesses différentes au-dessus de la mer, du relief et des habitants. Elles utilisent la texture de détail déjà présente dans le jeu.
- Le clapot s’atténue progressivement quand les rides deviennent plus fines qu’un pixel. Les vagues et les reflets restent visibles en vue rapprochée. Les réglages de météo, le calendrier des saisons et les sauvegardes sont inchangés.
- Comparaison du rendu de l’eau avant et après correction par temps clair, sous les nuages, la pluie et dans la brume. Contrôles sur Chromium mobile émulé avec une île restaurée en automne dans le menu et une partie reprise à Brindelune sous la brume. Migration locale depuis la V4.20.3 et lecture hors connexion. Cache `299fcb7bcb0ceddd`.

## V4.20.3 · Un matin en couleurs

- Le film MaDeC Games passe de 24 à 60 images par seconde. La scène 3D est recalculée à chaque image. L’aube est corail, les eaux peu profondes sont turquoise et les saisons passent des fleurs roses aux feuillages verts et cuivrés avant la neige sous un ciel mauve. Les reflets s’adoucissent près de l’horizon.
- Pendant le film, le jeu télécharge les modules et les modèles. Il attend la fin de la signature ou le bouton **Passer** pour initialiser WebGL. L’image du chêne reste visible jusqu’au fondu vers l’île. Les pistes audio sont inchangées.
- La formation de l’île dure dix secondes. La terre émerge du centre vers les rives, les arbres prennent racine, puis les maisons se dressent et les habitants apparaissent. La caméra rejoint ensuite le menu en deux secondes. L’animation de chargement peut utiliser la cadence de l’écran jusqu’à 60 images par seconde selon le profil graphique. Le menu retrouve ensuite sa cadence habituelle.
- La vidéo va jusqu’à la dernière image même si le décodage prend du retard. En cas de blocage de cinq secondes, le chêne en été prend le relais. Une longue interruption du rendu ne fait plus sauter plusieurs étapes de la construction. Le jeu en arrière-plan reste en pause. Le bouton **Passer** fonctionne aussi pendant la préparation de la scène et la réduction des animations conserve une image fixe.
- Contrôles sur Chromium mobile émulé, ouverture automatique, double appui immédiat, passage en paysage, réduction des animations et erreur de chargement. Mise à jour locale depuis la V4.20.2 et lecture hors ligne. Film de 4,97 Mo, 540 images sans doublon consécutif. Cache `f965e8f007cd2618`.

## V4.20.2 · Le chêne des quatre saisons

- Une goutte dorée touche l’eau à l’aube. La caméra s’élève autour de l’îlot tandis que le chêne pousse, fleurit, verdit et roussit. La neige se dépose et une dernière feuille d’or s’envole. Un seul plan de neuf secondes.
- Le lettrage MaDeC Games apparaît au-dessus du reflet en portrait et à droite de l’arbre en paysage. Le film est rendu à l’avance à partir du modèle Blender. En mode de réduction des animations, on voit le chêne en été.
- La signature musicale accompagne la croissance de l’arbre. Le bruit de la goutte, le thème de 4 min 36 s du menu et les réglages séparés de musique et d’effets sont conservés.
- **Passer** reste disponible séparément pour le studio et le chargement. Le film et l’image fixe font partie de la mise à jour hors connexion.
- Contrôles sur Chromium mobile émulé en portrait et paysage, ouverture automatique, passage manuel, réduction des animations, erreur de chargement et continuité du thème. Mise à jour locale depuis la V4.20.1 et lecture du film hors ligne. Cache `88b5950746867abc`.

## V4.20.1 · Le premier matin, version longue

- Le thème d’accueil passe de 38 secondes à 4 min 36 s. La flûte et les cordes pincées de l’ouverture laissent peu à peu entrer les cordes frottées, les bois et le cor. Les passages les plus forts sont atténués pour préserver les sons de l’île.
- La musique continue du chargement au menu. Écouter un extrait régional, partir sur la carte ou quitter l’application suspend la lecture. Le retour au menu reprend la phrase, puis la fin naturelle laisse vingt secondes aux ambiances avant une nouvelle écoute.
- Le logo MaDeC Games et sa signature musicale restent ceux de la V4.20. La nouvelle version du morceau est incluse dans le cache hors connexion.

## V4.20 · Le premier matin

- Une goutte touche la mer, un îlot se soulève, un arbre pousse et des oiseaux s’envolent devant le soleil. Le plan du studio est rendu à l’avance en 3D. La signature de MaDeC Games et Le premier matin ont été écoutés et validés par Martin.
- Le logo dure sept secondes. Quand le moteur est prêt, le paysage se découvre pendant au moins huit secondes. Un rapprochement de deux secondes conduit au menu sur le même plan. Chaque séquence a son propre bouton Passer. Ni le cache chaud ni une mise à jour automatique ne raccourcissent la présentation. Le mode de réduction des animations conserve une image fixe.
- À chaque accueil, le jeu construit une petite île ou reprend une restauration terminée (70 % de chances si une restauration existe). Le tirage des saisons et le cycle météo restent indépendants de la sauvegarde. La Maison peut sortir de nuit. Les passages des animaux marins, les étoiles filantes et les arcs-en-ciel ponctuent la scène.
- Continuer l’aventure reprend directement une partie en cours. Campagne ouvre la carte. Collections retrouve le livre des îles, ses objets, ses coffrets et ses fins. Son et image et Journal de bord restent accessibles.
- Contrôles sous Chromium tactile et avec les scénarios des sept îles. Reprise, écran fixe, passage manuel, mise à jour automatique et mode hors connexion. Sur téléphone, le navigateur peut attendre un geste avant de lancer les sons.

## V4.19.5 · Plein écran et veille du téléphone

- Le manifeste demande le plein écran. Sur une ancienne installation autonome, le premier toucher demande au navigateur de masquer les barres système. Sur navigateur tactile, la demande accompagne le lancement de la campagne ou d’un essai. Une sortie volontaire est respectée.
- Dans Son et image, le bouton Plein écran est disponible si le navigateur permet de le contrôler. Garder l’écran allumé est activé par défaut et le choix est mémorisé. La demande de maintien de l’écran est libérée en arrière-plan et renouvelée au retour. Un message signale une restriction du système.

## V4.19.4 · Météo de saison par défaut

- À l’ouverture du jeu, le ciel suit la saison, l’heure et la région. Le bouton Réinitialiser et le lancement direct d’une île en mode développeur rétablissent aussi « Selon la saison ».
- Les choix manuels restent disponibles. Le survol final conserve sa mise en lumière et rend la main au réglage précédent à son terme.

## V4.19.3 · Les cloches de Portécume

- Le coffret de Portécume fait entendre la cloche du mousse. Une ancienne cloche de bord salue la pose du monument. Une fois la volée terminée, un carillon à vent prend le relais si la caméra reste près des cinq cloches. Le vent, les embruns et la brume renforcent légèrement sa présence. La nuit l’adoucit.
- La prévisualisation reste silencieuse. Les sonneries ponctuelles suivent le réglage des bruitages. Le carillon au vent, les sonnailles suisses du troupeau et le clocher du hameau suivent celui des ambiances. Le recul les efface.
- Les points, les régions, les apparitions d’animaux et les découvertes utilisent de courts extraits à vitesse naturelle. Une piste absente reste silencieuse. Les sources CC0 et les extraits conservés de Brindelune figurent dans CREDITS.md.
- Contrôle dans Chromium tactile avec les animations réduites. La fin de la volée réactive le mix même sans mouvement de caméra. Vérifier la couleur du bronze et l’équilibre avec la musique sur les haut-parleurs du téléphone.

## V4.19.2 · Pose au toucher et départ du voilier

- La coche et la croix flottantes ont été retirées. Un toucher montre le terrain, un second au même endroit confirme. Toucher une autre case déplace l’aperçu et toucher le vide l’annule. Le guide rappelle le geste. Les commandes de la tuile légendaire, de la vue libre et du bilan restent disponibles.
- Le passage de la carte au pont reconstruisait la partie en pleine descente, à 18,7 % du voyage. L’île est maintenant préparée une seule fois au mouillage. Une première vue 3D de faible taille prépare les modèles, les ombres et les textures avant le mouvement et le début du thème. Sur les gros souvenirs, un délai peut subsister avant le départ.
- La mer de la région et celle de l’île partagent les mêmes petites vagues au raccord. L’éclairage des voiles passe progressivement de celui du port à celui de la sauvegarde.
- Contrôles sur écran tactile simulé avec le guide, le déplacement de l’aperçu, l’annulation, la pose, la relecture et la reprise. Comparaison WebGL à Brindelune et sur une sauvegarde de Portécume après 20 poses. La première vue depuis le voilier réutilise les programmes et textures déjà chargés. La traversée hors connexion, le retour à l’atlas et les vœux sont vérifiés. Fluidité à confirmer sur le téléphone de Martin.

## V4.19.1 · Plages et dunes sans contour hexagonal

- Martin a repéré à Portécume, en automne, des hexagones de sable dans les terres et des angles nets du côté des prés sur une longue plage.
- Le sable et le relief des dunes suivent désormais une même forme irrégulière calculée à l’échelle de l’île. Les plages voisines se rejoignent et la lisière s’estompe dans les terrains alentour. Les coquillages, étoiles de mer et bois flottés restent sur le sable. Les passes et les lagons sont creusés après les dunes.
- Les deux régions utilisent ce rendu, y compris à la réouverture d’une île. Aucun changement de sauvegarde, de grille de pose ni de score.
- Contrôles de raccord dans `tests/beaches.mjs` aux bords, au point de rencontre de trois cases et avec un bruit défavorable. Comparaison WebGL à Portécume au 43ᵉ tour du scénario roche en automne et scènes de contrôle en hiver et au printemps.
- Les 28 suites Node passent. Le test tactile `CAPTURES=0 python tests/emergence.py` vérifie la pose, le raccord du rivage, la relecture et le passage de saison. Le test réveille les commandes après les captures lentes et choisit une case à l’écart des boutons flottants.

## V4.19.0 · Du pont du voilier à la vue de jeu

- L’atlas conserve ses miniatures régionales. Pendant le zoom derrière le bateau, le moteur prépare une seule fois le plateau de destination. C’est ce plateau qui apparaît dans la brume, avec les terrains initiaux pour une nouvelle partie, les constructions sauvegardées en reprise et le paysage restauré pour un souvenir.
- Le bateau suit une ligne droite. Le calcul du mouillage réserve de l’espace devant les rives, y compris sur une île très étirée. La caméra s’élève, retrouve progressivement la projection du plateau et laisse remonter les hauts-fonds. La traversée conserve son thème, le bouton **Passer** et le raccourci en mouvement réduit.
- L’île occupe tout l’écran. La boussole revient à la carte. Le nom manuscrit, les étoiles et la branche de saison se lisent sur la mer. Le Livre, les vœux et le Carnet restent accessibles. L’œil, la pause, la photo et la relecture restent en bas. **Vie** et **Faune** rejoignent le menu de l’île.
- Les trois tuiles sont rendues à partir des modèles du jeu, puis mises en cache par famille et région. Un trait doré entoure la prochaine. Sur la case choisie, la coche confirme et la croix annule. Le second toucher sur la case et le toucher dans le vide conservent leurs effets. Les conseils saisonniers sont disponibles dans l’aide.
- Pendant un geste, les commandes s’atténuent. Après 8,5 secondes sans interaction, la vue se dégage. Le premier toucher réveille les commandes sans jouer. Le guide, une prévisualisation ou un choix en cours restent visibles.
- Contrôles de projection sur les sept îles et quatre formats, parcours hors connexion, mode développeur, reprise de sauvegarde et gestes sur Chromium mobile émulé. À comparer sur téléphone réel, notamment le premier chargement d’une grande île restaurée. Aucun changement de format de sauvegarde. Le bouton **Revoir mon île** reste sous le doigt dans le port actuel en portrait. Cache `bd14c1f65dd8b150`.

## V4.18.0 · Les quatre coffrets des Brumes d’Opale

- Trois agencements de terrains éveillent les sceaux dans n’importe quel ordre. Le premier révèle un coffret sur l’île. Les deux autres complètent le même coffret. Le parchemin reste facultatif et le Livre réunit les indices, les notes et les relectures.
- À Portécume, les trois anneaux conduisent l’eau à la perle. À Selbrune, six gouttes circulent entre les bassins. À Hautvent, les roues du vent s’entraînent deux à deux. À Encremer, trois étoiles coulissent sur les rails de la carte.
- Coffret de chêne, ferrures, charnière et médaillons dans Blender. Les commandes du couvercle sont animées dans le jeu. On peut tourner le coffret, toucher les pièces ou utiliser les boutons. Le couvercle se soulève et la miniature du monument sort de son écrin. Les bruitages proviennent des découvertes existantes.
- La position des pièces reste en mémoire. Les anciens objets acquis deviennent des sceaux et les collections complètes conservent leurs monuments. Le dernier tour laisse le temps de résoudre et de poser. Après le bilan, la récompense sera disponible lors de la prochaine partie.
- Dans **Développeur**, choisir **Brumes d’Opale**, une île et **Coffret · Résoudre l’énigme**. Les essais utilisent une copie de la campagne.
- Les 26 suites JavaScript couvrent notamment les 249 positions accessibles, les sauvegardes, les anciennes collections et les sept îles. Contrôles tactiles simulés des quatre mécanismes, du Livre, de la dernière pose et du bilan. Cache `668e9524082278e9`.

## V4.17.0 · Encremer, quatrième île des Brumes d’Opale

- Encremer s’ouvre après Hautvent, même sur une sauvegarde antérieure sans étoile. Elle compte 50 poses, trois vœux et des ateliers d’imprimeurs aux toits bleus. Poser de l’eau contre une forêt et une plage rapporte trois points d’encre.
- Dans *La carte de demain*, Iris reçoit un plan sur lequel les maisons ont disparu. Cinq chapitres, trois objets, trois fins et un épilogue. La presse des marées se pose pendant la partie. Les quatre nouveaux modèles figurent dans `kit/Opale.blend`.
- Quatrième escale sur la mer et le papier, navigation des bateaux entre les îles restaurées, nouveau feuillet de Jeanne, livre et scénarios développeur. La reprise utilise le nombre de poses de chaque île au lieu d’un plafond de 48.
- À Portécume, l’écho ajoute trois points au score quand on pose de l’eau contre un hameau et une montagne déjà présents. Le bonus compte une seule fois par pose.
- Vérification des sept îles sur 288 poses avec reprise, transfert, relecture et sauvegarde de la V4.16.2. Contrôle de 56 approches et 256 trajets de caméra sur huit formats. Essais tactiles simulés de l’atlas, du livre, des découvertes et du bilan. Cache `4f1effb6efc28c2d`.

## V4.16.2 · Les passes du marais et la carte marine

- À Selbrune, la couleur de la mer s’arrêtait à l’entrée du marais. Les reflets et les petits fonds suivent maintenant chaque passe entre les roseaux. Le mélange s’atténue vers les mares et les sorties directes sur le large sont adoucies. Les lacs fermés gardent leur eau douce.
- Sur la carte du monde, le papier d’origine porte des côtes gravées en marge, des lignes de navigation, des bancs, des courants, des sondes en brasses et une échelle en lieues. Un seul calque fixe accompagne le papier au zoom. Les îles restaurées se dessinent encore à leur emplacement réel, avec un lavis plus marqué. En paysage large les commandes rejoignent la marge.
- Essais du marais dans les six directions, à la fermeture du bras de mer et sur Selbrune à midi, au crépuscule et en hiver. Contrôles de l’eau, des ports, des rives, du zoom tactile, de l’atlas hors connexion et du retour de traversée sous Chromium. Captures de la carte vierge et des six îles restaurées. Cache hors ligne `43b4fcc21b65fe73`.

## V4.16.1 · Le lagon de Selbrune

- Une plage reliée à un bras de mer affichait une seconde surface d’eau douce. Une diagonale sombre coupait les reflets au crépuscule et la moitié du lagon gelait en hiver.
- La plage prolonge désormais la mer et son écume jusqu’au fond du lagon. Quand une pose ouvre un lac sur la mer, le fondu gagne aussi les plages qui le bordent. Les lacs fermés gardent leur eau douce. Aucun changement de score ou de sauvegarde.
- Reproduction sur Selbrune en été à 20 h 28, à midi en inversant l’ordre de pose et en hiver. Capture témoin d’un lac fermé identique avant et après correction. Le test des bras de mer vérifie aussi le dégel du lagon, l’absence d’écume en travers de la passe et le retour à l’eau douce après annulation. Cache hors ligne `7aa9037b046ff342`.

## V4.16.0 · Les villages des Brumes d’Opale

- Portécume, Selbrune et Hautvent partagent un bâti de pierre et d’ardoise. Les maisons de pêcheurs, les longères, les auberges, le clocher à deux baies, les fermes, les bergeries, les moulins, le phare et le quai ont des modèles régionaux. Les équipements secondaires conservent leur silhouette avec la palette de la côte. Les maisons de paludiers ont des volets rouges, les maisons du cap des pignons hauts.
- Selbrune ouvre après Portécume. En 46 poses, Roz enquête sur le vol du sel dans *Le procès de la soupe*. Les salines se reconnaissent à leurs tas de sel. Hautvent ouvre ensuite. Yuna a 48 poses pour faire accoster un navire renversé dans *La quille du ciel*. Les agencements de saline et de brise-vent rapportent trois points.
- Chacune a trois vœux, cinq chapitres à lire librement, trois fins selon le paysage, un épilogue et trois objets à collectionner. La girouette de Monsieur Pince et le sémaphore des nuages s’animent sur l’île. Les six objets et les deux monuments sont dans le fichier Blender d’Opale.
- L’atlas affiche les trois escales et deux nouveaux feuillets. Le mode développeur propose le départ direct, chaque découverte, les monuments, les fins et les traversées. La reprise conserve les souvenirs de Portécume et les scores à zéro étoile.
- Contrôles sur écran tactile simulé en 360 × 740, de la découverte au bilan sur chaque nouvelle île. Essais de la carte, des ports, du départ direct et du retour à la sauvegarde. Les deux parcours guidés par le meilleur score de pose atteignent trois étoiles. Cache hors ligne `8f5e0b4884c3ffae`.

## V4.15.0 · Les terres d’Opale

- La région détermine les paysages de toutes ses îles. Le relief de Portécume suit les poses existantes, y compris dans les sauvegardes. Aucun changement de pioche, de règle de score ou de condition de découverte.
- Les montagnes forment de larges crêtes de granit rose. Les falaises s’abaissent vers les pins, les landes et les prés puis rejoignent le sable. Les blocs au pied des caps utilisent le système de récifs et d’écume.
- Les prés vallonnés ont des murets de pierre sèche ouverts sur les chemins et les prés voisins. Les pins maritimes penchent dans le vent. Arméries, salicornes et dunes de sable clair repèrent les différents milieux.
- Les aperçus de pose, les pictogrammes de montagne, de forêt et de hameau, ainsi que l’atlas régional suivent la direction artistique de l’île.
- Contrôles sur Portécume et Rocambre, avec comparaison des mêmes poses avant et après. Tests des raccords du relief, des quatre palettes, des ouvertures des murets et des essais temporaires sur Chromium tactile simulé. Cache hors connexion `062e09dd7cd7dfbf`.

## V4.14.2 · Jouer une île dès le début

- Un bouton **Jouer dès le début** sous le choix de l’île ouvre directement une partie temporaire au premier tour. Toutes les îles sont disponibles, même celles que la campagne n’a pas encore débloquées. Le guide de Brindelune est désactivé pour ce raccourci.
- Le bouton ignore les réglages de scène et de traversée. Les essais ciblés gardent leurs propres commandes plus bas. Les conditions de départ, le premier chapitre et la réserve de tuiles sont ceux d’une nouvelle île.
- Vérification des quatre départs et de la première pose. Sur Chromium tactile simulé, essai de Portécume avec la traversée sélectionnée, pose d’une tuile puis nouveau départ avec 44 tuiles. Cache hors connexion `1d86bc2758637c56`.

## V4.14.1 · Atlas en mode développeur

- **Journal de bord → Développeur**. La liste des régions vient de la campagne et filtre les îles. Le Nord et les Brumes d’Opale sont accessibles dès le départ pour les essais. Les ajouts futurs à l’Atlas alimenteront les deux sélecteurs.
- **Atlas et navigation**. Quatre essais pour chaque destination permettent de voir la plume tracer la côte, la prochaine escale encore inconnue, les ports restaurés ou la traversée jusqu’au débarquement. L’heure de départ permet notamment de voir les phares la nuit. Le repère DEV distingue la carte temporaire.
- Les essais reconstituent les ports précédents en mémoire. La progression, les relevés et le mouillage de la campagne restent intacts. Contrôles sur les quatre îles et en émulation tactile, avec changement de région, voyage vers Portécume depuis une partie à Brindelune et retour à la sauvegarde originale. Cache hors connexion `86fbad06e8b074d7`.

## V4.14.0 · Les Brumes d’Opale

- **La route de Jeanne**. Une lettre illustrée ouvre le journal si le joueur la touche. Chaque restauration du Nord rend un fragment à la carte. À la fin de Plumepré, la plume trace la route vers la deuxième région. Les parties antérieures récupèrent leurs feuillets sans rejouer. Les étoiles restent facultatives.
- **La mer après la restauration**. Une barque pêche autour du premier port, puis des navettes relient les quais. À la tombée du jour, les lanternes et les phares s’allument. Un habitant salue l’arrivée au ponton. Des mouettes, un dauphin et parfois une baleine accompagnent le voyage. Le passage entre régions dure seize secondes, dont douze sur *Le grand large*.
- **Portécume**. Une seule nouvelle île, au relief libre, avec 44 poses et des saisons de dix tours. Granit, ardoises, bruyères et menhirs. Météo côtière en mode **Selon la saison**. La pose d’eau contre une montagne et un hameau rapporte trois points d’écho. Trois vœux et leurs récompenses, seuils de 150, 216 et 268 points.
- **La voix du petit mousse**. Cinq chapitres aux poses 0, 10, 20, 30 et 40, trois fins selon le paysage, trois objets et un épilogue. Le carillon se pose gratuitement et ses cinq cloches s’animent avec le vent, la pluie et la brume. Modèles et source Blender dans `kit/Opale.blend` et `kit/opale.py`. Le livre, les souvenirs et les scénarios du mode développeur incluent la quatrième île.
- **Écoute facultative**. Deux nouveaux instrumentaux générés avec OpenAI Sound. *Le vent dans les haubans* pour le Nord et *Par-delà les brumes* pour la deuxième région. L’option reste désactivée par défaut pour permettre une première écoute dans **Son et image**. Le voyage garde la priorité, puis le thème reprend avant la rotation des saisons. *Le retour des hirondelles* reste au survol.
- **Contrôles**. 23 suites Node, dont les 144 poses de campagne avec reprises, les trois fins de Portécume et la migration d’une sauvegarde sans étoile. Chromium tactile simulé, Atlas et navigation hors connexion, déblocage, collecte, visite du carillon, bilan, lecture des deux thèmes et mise à jour depuis la V4.13.1. Cache de 166 fichiers `ad90c2837b3e3873`.

## V4.13.1 · Dans le sillage du voilier

- Au départ, la caméra reprend exactement sa position dans la région. Le voilier reste visible pendant toute la descente. Au port, il se dégage d’abord du ponton. La caméra rejoint la poupe, le sillage se forme et l’horizon entre dans le cadre. Le départ n’utilise plus de capture figée ni de fondu.
- La destination est préparée avant la descente. Le relief du large prend le relais quand la caméra est tournée vers la coque et l’eau. La mer, le voilier et la caméra continuent sur la même trajectoire. Les douze secondes du voyage, la traversée rectiligne, la musique, le bouton **Passer** et le raccord d’arrivée sont conservés.
- En paysage sur téléphone, le nom de l’escale passe à gauche pour dégager le bateau. Contrôle du cadrage et de la continuité sur huit formats, depuis le large et les trois mouillages vers chacune des trois îles. Cache hors connexion `031dfbdacd862a31`.

## V4.13.0 · Les trois livres du Nord

- Le papier entier grandit pendant 2,4 secondes. Chaque côte est dessinée directement dans la fenêtre de la région. La même transformation emporte les îles, les sondages et la route jusqu’au raccord avec le relief. Brindelune est remontée vers le tiers nord du papier. Le nom de la région garde son ovale à la plume. En mer, un trait en pointillés et l’italique distinguent une escale nouvelle. Le liseré doré est retiré.
- Le Gué des Roches devient **Rocambre**. Dans *La nuit où le pont prit la mer*, Sève suit douze écoliers emportés par une crue. Les cinq chapitres s’ouvrent aux poses 0, 7, 14, 21 et 28. Les eaux, les bois et les prairies orientent la fin. Le cor, la bobine et la lanterne déverrouillent la tour à feu, dont la lumière tourne la nuit.
- Les Trois Prés deviennent **Plumepré**. Dans *Madame la Présidente*, Lison hérite du moulin de Rose et affronte une oie aux élections. Chapitres aux poses 0, 9, 18, 27 et 36. Les bois, les montagnes et les hameaux orientent la fin. Le sifflet, la capeline et la tourte ouvrent le moulin des oies aux ailes mobiles.
- Les deux monuments sont fixes et gratuits. Ils ouvrent de nouveaux bords sur les îles libres. Les modèles du livre et du terrain partagent le fichier Blender du Nord. Les découvertes réemploient les sons de Brindelune. La Maison vagabonde et son courrier restent propres à la première île.
- Chaque livre conserve séparément les lectures, les découvertes et les fins. Une fin et trois objets ouvrent un épilogue. Les données de Brindelune restent à leur emplacement historique. Les anciennes poses de Rocambre et Plumepré restituent les chapitres et les souvenirs terminés restituent aussi leur fin et les objets correspondant au terrain.
- Le mode développeur propose chaque objet, la pose, le bilan du monument et chaque fin. Six parcours libres vérifient les trois vœux, les objets, les épilogues, la pose gratuite, les sauvegardes et les reprises. Vérifications tactiles sous Chromium avec rendu logiciel. Cache hors connexion `0952d3b97e8b49eb`.

## V4.12.4 · Ligne d’horizon

- La perspective du dessin évolue en douceur pendant le zoom. Avant le fondu, le trait d’encre rejoint la ligne d’eau du terrain. Le calcul coupe les triangles du relief au niveau de la mer et projette les segments avec la caméra régionale, y compris au fond des anses. Les arbres, les pontons et les bâtiments peuvent dépasser du trait.
- La carte conserve le dernier mouillage. Au départ, un fondu emmène le joueur au large, derrière le voilier. L’île se découvre dans la brume, face au bateau. Le cap reste fixe jusque dans les dernières secondes, quand la caméra prend de la hauteur. Même approche lors d’une revisite. Le thème *Le grand large*, les douze secondes et le bouton **Passer** sont conservés.
- Contrôles sur trois destinations et huit formats d’écran, avec vérification de la direction, de la distance restante et du point d’arrivée. Captures en portrait de la transition sur trois îles restaurées et du voyage vers Brindelune. Retour au papier et nouvel aller après zoom vérifiés. Cache hors connexion `7e4ecdda1fb206db`.

## V4.12.3 · Du papier à la mer

- Un appui sur le papier agrandit le détail touché. Un appui dans le Nord lance la transition depuis les coordonnées du doigt, y compris après un pincement ou un déplacement.
- Chaque relevé rejoint sa position dans la vue en perspective, puis l’encre laisse place au relief. La boussole ramène ces dessins sur le papier. Les tracés en attente gardent leur animation de fin d’île.
- Les silhouettes fermées restent visibles sous des bancs de brume, sans nom ni commande. Le voile est plus léger sur la prochaine destination dorée. La première visite révèle le nom pendant la traversée.
- Avant la première pose, les profils irréguliers sont tirés au hasard, avec une graine locale commune aux trois îles. Le relief prend ensuite la forme des poses. Les miniatures terminées et la plume partagent le même contour tiré du souvenir. Les bâtiments et les arbres restent des représentations simplifiées.
- Contrôles de géométrie sur les trois îles, les chenaux et 96 traversées. Vérification visuelle de l’aller et du retour avec trois tracés, du zoom et des silhouettes en portrait et paysage. Cache hors connexion `c5c20ba5ad442d55`.

## V4.12.2 · Les marques du navigateur

- Sur le papier, un ovale à la plume entoure le nom de la région accessible. Le liseré doré apparaît dès qu’une escale s’ouvre et s’efface au premier débarquement. Les deux autres régions gardent leur inscription délavée.
- Les annotations manuscrites « découvertes » et « restaurées » comptent les îles distinctes sur les trois du Nord. Elles se déduisent des parties en cours et des souvenirs. Rejouer une île conserve son relevé et ne la compte qu’une fois.
- En mer, le trait doré entoure « Terres inconnues ». Les escales connues portent un cercle clair. Les destinations fermées demeurent invisibles. Le joueur peut toucher le nom, le contour ou l’île, et le zoom sur le papier garde les annotations au même endroit.
- Vérifications de la progression, du premier voyage hors connexion et du retour de fin d’île, avec captures en portrait et paysage. Cache hors connexion `26773ee896bbbc9f`.

## V4.12.1 · Terres inconnues

- Le papier porte les noms des trois archipels. Le Nord se lit encore nettement, le Milieu et le Large s’effacent. Les régions restent ouvertes sur la mer, sans frontières.
- La carte attend la fin de chaque restauration pour dessiner les côtes et les signes de terrain à partir du souvenir du joueur. Les anciens croquis de visite restent compatibles avec les sauvegardes. Ils ne déclenchent plus de dessin.
- Les escales fermées laissent la mer libre. Seule la prochaine s’annonce par des oiseaux, des rides sur l’eau et la mention « Terres inconnues ». Le volet de départ garde les objectifs. La brume découvre le port et son nom au cours du voyage.
- Au retour dans la région, les placements déjà effectués forment une miniature de l’île en cours. Les îles terminées gardent leurs scènes de port animées et l’accès à « Revoir mon île ».
- La traversée conserve ses douze secondes et sa musique. Le survol final et sa notification de relevé sont inchangés.
- Contrôles sur écran tactile simulé en portrait et paysage, navigation hors connexion, apparition du nom à l’horizon, dessin interrompu puis repris, sauvegardes et mise à jour automatique. Les tests de géométrie couvrent 96 traversées. Cache hors connexion `51b59a24c8bedb37`.
- Vérification publique de la V4.12.1 sur GitHub Pages, 156 fichiers identiques. La reprise conserve les poses. Le test du mode développeur vérifie que seul le mouillage change après la première traversée réelle et que la copie de test laisse la sauvegarde intacte.

## V4.12.0 · Le grand large

- L’accueil montre le voilier au mouillage devant Brindelune. Campagne ouvre la carte du monde. Son et image et Journal de bord restent accessibles avant le départ.
- Le Nord occupe une partie du papier. Quelques bribes de noms et de côtes indiquent les régions futures. Pincement continu de 1 à 4, déplacement au doigt, molette et boutons. Un appui sur le Nord ouvre la mer animée.
- Vue régionale plus haute, distances accrues, trajet de douze secondes. Le bateau quitte le mouillage, la caméra descend derrière la voile et les reliefs sortent de la brume. La musique originale *Le grand large* s’efface si on passe la traversée. *Le retour des hirondelles* reste réservé au survol final.
- Retour depuis le jeu et le bilan sur le papier. Un contour se dessine dans le bouton Carte après le survol. Le champ facultatif `ink` mémorise par île la dernière esquisse, visite ou restauration dont le tracé a abouti. Une ancienne partie présente ses découvertes à la première ouverture de la carte. La relecture volontaire ne modifie pas la progression.
- Contrôles sur Chromium en émulation tactile, pincement, lecture hors ligne, voyage, campagne complète, bilan, deux tracés successifs, 96 itinéraires et 21 suites Node. Migration depuis la V4.11.0, mise à jour à l’ouverture et vérification de la reprise après interruption. Cache de 156 fichiers, version `410d5b83d53a0b6a`.

## V4.11.0 · La carte retrouvée

- Carte du monde sur papier usé, rose des vents, vestiges de côtes et sondages. Les destinations accessibles sont esquissées au crayon. La première visite ajoute le nom à l’encre. Au retour d’une restauration, la plume suit le littoral, ajoute les signes de terrain et écrit le nom. Le frottement discret de la plume suit le réglage des effets. Les animations réduites gardent le parcours direct.
- Le relevé part des poses sauvegardées et du jardin éventuel de la Maison. Les côtés partagés disparaissent, les boucles de côte restent distinctes. Les anciens plateaux sont relus selon leurs propres règles. Le dernier souvenir achevé reste prioritaire pendant une nouvelle tentative. Les symboles sont des conventions de cartographie. Les décors 3D régionaux restent propres à chaque destination.
- Un premier feuillet accompagne le papier. Chacune des trois restaurations ajoute une note du navigateur. Le Livre de Brindelune complété laisse un croquis de la Maison dans la marge. Lecture facultative et relecture du tracé depuis **Feuillets**. La piste des fragments à ramasser dans les futures régions reste ouverte.
- La mer de la région reprend le rendu de la partie. Les décors utilisent les modèles du village. Le voilier navigue automatiquement entre les récifs depuis la dernière escale, enregistrée dans le champ facultatif `port`. La caméra descend auprès de la coque puis remonte avant un fondu vers la grille de jeu. **Passer** et **Revoir mon île** restent accessibles. *Le retour des hirondelles* accompagne toujours le survol final.
- Vérifications de la campagne, des sauvegardes libres et classiques, des 96 trajets sur huit formats et des 21 suites Node. Essais Chromium en émulation tactile, en portrait et paysage. Cache hors connexion de 154 fichiers, version `487713a9e29bceb2`.

## V4.10.0 · L’atlas et la traversée

- L’accueil ouvre l’Archipel du Nord. Au dézoom, une carte marine ancienne situe l’archipel parmi les futures régions. Seul le Nord est jouable. Le pincement, la boussole et la molette changent d’échelle.
- La mer est animée dans le moteur du jeu. Les trois vignettes illustrées identifient les destinations. La prochaine île montre sa condition d’accès, la suivante reste dans la brume. La carte affiche les poses en cours, les étoiles et les souvenirs. Le Livre reste accessible au bas de l’archipel. Le journal de bord regroupe les commandes dans ☰.
- Après « Lever l’ancre », le voilier à voile dorée part automatiquement. La caméra descend dans son sillage vers la destination au lever du soleil. Durée prévue de 4,9 secondes, avec un bouton pour passer et une entrée directe en animation réduite. Les voyages utilisent le même modèle de coque que les bateaux du jeu.
- Martin confirme *Le retour des hirondelles* comme thème du survol de fin d’île. Les morceaux CC0 proposés en V4.9.9 restent hors du jeu.
- Contrôles sur Chromium en émulation mobile et sur grand écran, en portrait et paysage. Campagne complète sur les trois îles et relecture d’un souvenir, 20 suites Node, mise à jour automatique et manuelle depuis la V4.9.9, reprise des sauvegardes et fonctionnement hors connexion. Le cache inclut les trois illustrations WebP, soit 151 fichiers au total, version `49fe8d94fd6889e1`.

## V4.9.9 · Le port et les méandres

- Le village choisit ses emplacements d’après le contour des terres. Une pose d’eau ouverte sur la mer conserve le côté du phare, du ponton et du chantier naval. La berge se creuse sous les quais et laisse une avancée sèche au pied du phare. Les barques peuvent entrer dans les anses assez profondes. Un pont éventuel évite les accès aux cales.
- Le courant et le relief de la rivière suivent les mêmes courbes, avec une tangente commune entre cases. Le lit s’élargit vers l’embouchure. Les variations de largeur sont plus douces. Les points et les règles de classement de l’eau restent identiques.
- Trois extraits CC0 proposés pour le survol, en attente du choix de Martin. [Creed of Course](https://opengameart.org/content/creed-of-course-0) d’Eldritch Grim, [Fantasy – Grasslands](https://opengameart.org/content/fantasy-grasslands) de Doge et [Medieval – Victory Theme](https://opengameart.org/content/medieval-victory-theme) de RandomMind. Le thème actuel reste en place. L’atlas attend aussi son choix.
- Contrôles sur une même île en V4.9.8 et V4.9.9. Le village conserve ses trois constructions après une, deux et trois poses d’eau et aux quatre saisons. Vérification du courant à travers quatre cases, des raccords de rive, des embouchures, des bateaux et du retour à une crique. 20 suites Node. Mise à jour depuis la V4.9.8 avec reprise de la partie et mode hors connexion. Cache de 146 fichiers, version `fb23d4bb0c597ecf`.

## V4.9.8 · De la dernière vague à l’envol

- La dernière tuile garde la position et le zoom choisis. Le paysage passe en plein écran sous les commandes. Une crête lumineuse parcourt la mer depuis la dernière pose. Les hauts-fonds se retirent progressivement, puis les derniers points et le haut de l’écran s’effacent.
- Quatre hirondelles prennent leur envol. La caméra part du cadrage du joueur et la lumière rejoint celle du matin en 1,72 seconde. La musique *Le retour des hirondelles* et les 23 secondes du tour restent en place. La relecture conserve son entrée directe et les quatre changements de plan.
- Si une fusion ou la maison reste possible, la dernière vague attend la validation du carnet. La pause et la réduction des animations donnent accès au bilan directement.
- **Développeur → Dernière vague · Île libre** prépare les trois îles à une pose de la fin. Les anciens scénarios restent disponibles. Les repères et les essais utilisent une copie indépendante.
- **Contrôles**. Les 20 suites Node couvrent notamment les trois cadrages en portrait et paysage, la reprise des repères et la synchronisation du survol. Sur Chromium tactile simulé à 360 × 740, la position projetée de la dernière tuile, le zoom et la lumière restent identiques entre l’aperçu à 17 h 30 et la première image du survol. Contrôle du dernier choix, de la musique, du retour au printemps, de l’interruption et de l’exploration. Vérification du passage depuis la V4.9.7, de l’ouverture automatique et du mode hors ligne. Cache de 145 fichiers, version `2264aeacbad97b82`.

[Passage de la vague](vague-v498.png) · [Envol des hirondelles](envol-v498.png)

## V4.9.7 · Les trois îles prennent forme au fil des poses

- **Campagne**. Chaque nouvelle partie et chaque île recommencée adoptent la forme libre. Les terres immergées dessinent les emplacements voisins. Toucher un point révèle le terrain avec un reflet coloré, un son de goutte et des arcs de bonus ou de malus. À la confirmation, la côte rejoint la nouvelle terre, l’écume se propage et les fonds voisins remontent.
- **Départs**. Brindelune commence avec le seul hameau. Les sept premières poses conservent leur guide facultatif, avec un point doré. Le Gué des Roches conserve une montagne contre le village pour le premier vœu. Les Trois Prés gardent les ruines à côté du hameau. Les seuils suivent le nombre de terres à la fin de la file, sans compter la maison légendaire. La carte et l’introduction indiquent les poses disponibles.
- **Sauvegardes**. Chaque tentative et chaque souvenir enregistrent leur propre forme. Une ancienne partie avec au moins une pose ou une maison conserve sa géographie, sa file et ses points. Elle bénéficie des effets de la nouvelle campagne. Commencer ou recommencer une île crée une côte libre. Les scénarios historiques du laboratoire restent disponibles pour comparer les rendus.
- **Contrôles**. Les 19 suites Node couvrent les 100 poses, les anciennes sauvegardes, les trois fins, les objets, les vœux, les fusions, la maison et les péninsules de 31 et 42 tuiles. Les fonds couvrent désormais les coordonnées extrêmes des Trois Prés. Chromium tactile simulé a servi à vérifier le guide, les reflets, la reprise après rechargement, les rotations et le cadrage sur les trois îles. La mise à jour à l’ouverture depuis la V4.9.6f garde la partie et fonctionne hors connexion après installation. Cache de 145 fichiers, version `e02eb5b6853d2f57`.

| Île | Poses | Saison | Étoiles |
| --- | ---: | ---: | --- |
| Brindelune | 27 | 6 | 64 · 92 · 120 |
| Le Gué des Roches | 31 | 7 | 73 · 102 · 135 |
| Les Trois Prés | 42 | 9 | 110 · 158 · 202 |

| Point doré du guide | Après la première pose, guide passé |
| --- | --- |
| ![Le guide et le premier chapitre](guide-v497.png) | ![Huit points autour du hameau et de la prairie](libre-v497.png) |

## V4.9.6f · Les rives du lac

- Dans **Brindelune libre**, deux galets aplatis donnaient six côtés à l’aperçu de la tuile Eau. Une surface unique dessine maintenant de petites anses. Sa couleur passe du bleu au turquoise et les bords se fondent progressivement dans le sable.
- Le Marais utilisait les mêmes galets. Il reçoit des rives souples et une teinte plus verte sous les roseaux. La forme du terrain après la pose et les miniatures en bois de la campagne restent inchangées.
- Contrôles dans Chromium tactile simulé à 360 × 740 sur les aperçus Eau, Marais et Prairie ainsi que sur l’annulation. Les 18 suites Node passent, dont un contrôle du contour et de la transparence des berges. Mise à jour depuis la V4.9.6e et démarrage hors connexion vérifiés. Cache de 145 fichiers, version `371061e7a99ca248`.

| Eau | Marais |
| --- | --- |
| ![Lac et roseaux](eau-v496f.png) | ![Eau verte du marais](marais-v496f.png) |

## V4.9.6e · Les reflets des hauts-fonds

- Dans **Brindelune libre**, toucher un point blanc fait frémir l’eau. Le sable s’éclaircit, une petite goutte se fait entendre et les silhouettes du terrain apparaissent dans les reflets. Une ombre sous les fleurs les détache du sable. Les arcs vert menthe et corail indiquent les côtés qui rapportent ou coûtent des points. La campagne classique garde la miniature en bois.
- Changer de case ou annuler fait replonger le reflet depuis la hauteur atteinte, même après un toucher très bref. À la confirmation, l’aperçu se dissipe pendant la remontée de la terre. La côte continue sa transformation au rythme de la vague.
- Les douze aperçus réutilisent les modèles du jeu. Le moteur conserve au plus deux reflets en train de s’effacer en plus du choix actif. Un délai de 190 ms entre deux gouttes évite de superposer les sons quand on change vite de case. Avec les animations réduites, le choix et l’annulation sont immédiats.
- Contrôles sur écran tactile simulé de 360 × 740 dans Chromium. Sélection, changement rapide, annulation, son, confirmation, suivi des 19 points de raccord et relecture de la pose. Les 18 suites Node passent. La mise à jour à l’ouverture conserve la partie de la V4.9.6d. Démarrage hors connexion vérifié. Cache de 145 fichiers, version `659bdc2474a978f5`.

| Au toucher | Aperçu de prairie | Aperçu de forêt |
| --- | --- | --- |
| ![Onde à la surface](onde-v496e.png) | ![Fleurs dans les reflets](prairie-v496e.png) | ![Sapins dans les reflets](foret-v496e.png) |

## V4.9.6d · Le rivage accompagne la remontée

- En posant la prairie à droite du hameau dans **Brindelune libre**, la côte prenait sa forme finale à la validation. Le bord droit restait à découvert quand la miniature se retirait. Désormais, le relief garde sa forme pendant les 240 premières millisecondes, puis la rive se déplace avec la terre qui émerge. Le sable change de teinte, les rochers qui perdent leur place s’enfoncent et l’écume de l’ancienne côte se mêle à la vague.
- La pose conserve localement les triangles voisins et un extrait de la carte d’écume pour **Revoir la pose**. Les deux côtés du raccord partagent les mêmes positions à chaque image. À la fin ou en cas d’interruption, les sommets retrouvent leurs valeurs finales. Les règles de la campagne et les sauvegardes restent inchangées.
- Sur un écran de 360 × 740, le conseil sous l’île gagnait une ligne à la validation et décalait la vue de 8 px vers le haut. Deux lignes lui sont réservées sur les petits écrans dans cet essai. À caméra fixe, le centre projeté de la future prairie reste à la même hauteur avant sélection, pendant l’aperçu et à la validation.
- Contrôles dans Chromium tactile simulé sur les 19 points du bord est du hameau, la relecture, une pose entre deux côtes, l’interruption et le changement de saison. Les 17 suites Node passent. Mise à jour à l’ouverture, conservation de la partie et démarrage hors connexion vérifiés. Cache de 145 fichiers, version `dfc91e003e072150`.

| Après le retrait de la miniature, à 0,34 s | La terre rejoint le hameau, à 0,56 s |
| --- | --- |
| ![Le rivage conserve sa courbe](rive-v496d.png) | ![L’écume avance avec la terre](raccord-v496d.png) |

## V4.9.6c · Des hauts-fonds stables et une vague qui se dissipe

- Dans **Brindelune libre**, deux poses consécutives vers l’est suffisaient à faire disparaître les deux bancs de la pose précédente. Leur animation partageait encore le départ des suivants. Chaque fond et son point de pose conservent désormais leur progression, y compris si on sélectionne la prochaine tuile pendant la remontée. Les bancs déjà présents au chargement sont immédiatement visibles.
- Les nouveaux bancs remontent en partant du bord proche de la nouvelle terre. Le décalage apparent du sable sous les reflets et sa teinte bleu-vert varient avec la profondeur. Les points blancs suivent la remontée, sans bloquer le toucher.
- La vague franchit les nouveaux fonds et se dissipe au large sur un peu plus de trois secondes. Elle peut continuer après la fin de l’animation du terrain. Jusqu’à quatre vagues peuvent se croiser. La pause et le changement d’île les effacent. La campagne et les règles de pose sont inchangées.
- Contrôles de deux poses dans la même direction, d’une pose avant la fin de la remontée, de la relecture et de la fin de vague. Les 17 suites Node passent. Dans Chromium tactile simulé, vérification des 27 poses, de la grille classique, de la mise à jour automatique depuis la V4.9.6b et de la reprise hors ligne. Le cache hors connexion contient 145 fichiers, version `d7c279bca148c6cc`.

| Le sable remonte après la pose | La vague s’éloigne et perd de son intensité |
| --- | --- |
| ![Remontée des bancs proches de la prairie](remontee-v496c.png) | ![L’écume s’atténue au large](houle-v496c.png) |

## V4.9.6b · Le rivage se soulève

- Dans **Brindelune libre**, les hauts-fonds se rejoignent sous les reflets. Le sable, les galets et les herbiers continuent d’une case à l’autre. La profondeur varie sur le pourtour du banc. Les points blancs restent les repères de pose et apparaissent progressivement avec le fond. Le réglage pour masquer les fonds reste disponible.
- La miniature s’efface puis le relief sort de la mer sur environ 1,3 seconde. L’animation part des voisins déjà émergés, y compris dans une anse. L’écume suit le sol et deux rides se dissipent au large. Le décor apparaît à mesure que le sol se découvre. Le feu de camp attend la prairie. Les sons de pose et la vibration accompagnent la remontée.
- Les règles, le nombre de poses et la sauvegarde de campagne restent inchangés. Le mode pause et la préférence de réduction des animations conservent une pose simplifiée. Sur téléphone, tester la lisibilité des points, la durée de l’émergence et la sensation de continuité du banc.
- Vérification en Chromium tactile 360 × 740 avec et sans animation. Le test d’émergence suit les sommets au-dessus de la mer, interrompt une pose, rejoue la prairie, puis vérifie les raccords et le changement de saison. Les 16 suites Node et la grille des trois îles passent. Mise à jour automatique depuis la V4.9.6, reprise et démarrage hors ligne vérifiés. Cache hors connexion de 145 fichiers, version `ba7c228605012531`.

| Pendant la levée de terre | Le banc continu après trois poses |
| --- | --- |
| ![L’écume avance avec le sol](levee-v496b.png) | ![Une bande de sable immergée borde l’île](rivage-v496b.png) |

## V4.9.6 · Brindelune libre et ses hauts-fonds

- Variante C à essayer dans **Développeur → Brindelune → Scène → Île libre · Terres immergées → Lancer l’essai**. Un hameau, six voisins accessibles, puis 27 poses pour dessiner sa propre côte. Aucune silhouette prédéfinie. Le jardin de la Maison vagabonde ouvre lui aussi les cases voisines. Les seuils de 64, 92 et 120 points sont provisoires.
- Les cases accessibles restent sous la surface. Le sable, les herbiers et les galets se voient sous les reflets. Un point blanc indique où toucher. Une vaguelette accompagne la levée de terre et les nouveaux fonds apparaissent progressivement. Le cadrage automatique suit l’extension de l’île et laisse la main au joueur dès le zoom.
- **Menu de l’île → Masquer les fonds immergés** permet de comparer les deux rendus sur la même partie. **Vue libre** masque aussi les contours. En fin de partie, les repères disparaissent. La campagne et sa sauvegarde restent séparées de l’essai. Un repère de développeur conserve la forme et l’affichage jusqu’à la fermeture du test ou au rechargement.
- À décider après essai sur téléphone avec Martin, garder les fonds, les atténuer ou conserver seulement les repères. Vérifier la lisibilité en fin de partie et l’équilibre des vœux avant d’envisager une extension aux autres îles.
- Contrôles sur les six directions, les aperçus, les cases déjà occupées, la reprise avec le jardin, les trois plateaux classiques et le toucher dans Chromium en 360 × 740. Les 16 suites Node passent. Mise à jour depuis la V4.9.5, reprise et démarrage hors ligne vérifiés. Cache hors connexion de 145 fichiers, version `8782e14cf6e00127`.

| Avec les fonds | Avec les contours seuls |
| --- | --- |
| ![Prairie et hauts-fonds](hauts-fonds-v496.png) | ![Même prairie et contours](contours-v496.png) |

## V4.9.5 · Le courrier de Brindelune

- Huit lettres de Nila et de sa sœur prolongent « Le point de reprise ». Une première adresse après une nuit, quatre lettres liées aux paysages traversés, deux réponses aux gestes du joueur et « Chez nous » pour le tour complet de l’île terminée. Les voyages déjà consignés dans les sauvegardes alimentent le courrier à la reprise. La collection suit la campagne, y compris les exports, sans modifier les fins, les points ni le seuil « Conte complet ».
- Le facteur apporte un pli cacheté et le boulanger présente son pain. Ils empruntent à tour de rôle le chemin de Nila quand il est assez large, y compris sur les berges sèches. Toucher le merle pendant la marche ou Nila au matin lance une petite animation sonore et déclenche une lettre unique. Aucun dialogue ne s’ouvre automatiquement.
- Dans « Voir la maison », le nombre de lieux visités inclut les cases survolées. En fin de parcours, la maison se rapproche des secteurs oubliés et raccourcit sa pause lors des excursions d’été depuis le même seuil. Les jardins des lanternes et des cristaux restaient à 29/30 après 48 nuits courtes. Ils atteignent désormais 30/30 en 34 et 28 nuits respectivement.
- Sur les quatre durées de nuit et les cinq jardins terminés, 30/30 en 21 à 34 nuits. En cours de partie, 21/21 en 14 à 15 nuits. Aucun contact avec un obstacle fixe aux points échantillonnés dans ces 24 essais. Les itinéraires d’autres agencements peuvent varier.
- Les recherches de terrain utilisent un index local qui conserve l’ordre des tuiles. Sur une grille de 14 400 points du jardin des arbres, 19 920 tests d’appartenance à un hexagone contre 269 135 auparavant, pour les mêmes résultats. Les recherches de chemin impossibles restent en mémoire jusqu’à la reconstruction du décor. La marche utilise une recherche dichotomique et les plantes éloignées évitent les calculs de distance inutiles.
- Tests Node et Chromium tactile simulé, reprise du matin, navigation dans les lettres, mise à jour automatique depuis la V4.9.4d et démarrage hors connexion. Cache de 143 fichiers, version `fa3e1c9563005a08`. Les îles suivantes attendent la validation de Brindelune sur téléphone.

[Le boulanger au matin](brindelune-matin-v495.png) · [Le courrier dans l’épilogue](brindelune-courrier-v495.png)

## V4.9.4d · Le tour de Brindelune

- La maison privilégie les cases inconnues puis celles qu’elle n’a pas vues depuis longtemps. Elle évite les retours immédiats quand elle a le choix. La sauvegarde enregistre à l’aube la dernière halte et les visites, avec une seule entrée par case. Les parties antérieures reprennent depuis le jardin ou la halte connue.
- Elle cherche un chemin à pied vers les haltes proches. Les berges, les champs et les marais peuvent l’accueillir sur un replat sec. Des marches d’étoiles lui permettent de visiter aussi les secteurs sans place pour son perron et de franchir les cimes. Une case traversée ou survolée compte comme une visite.
- La longueur du chemin en trois dimensions règle la durée de la marche. La maison ralentit dans les virages, hésite et prend le temps de regarder autour d’elle. « Suivre une nuit » accélère les temps d’attente et adapte le cadrage en hauteur.
- Sur les quatre durées de nuit, le test sur le relief de Brindelune couvre 21 cases sur 21 en 14 à 16 nuits en cours de partie et 30 sur 30 en 21 à 23 nuits sur l’île terminée. Aucun obstacle fixe détecté aux points échantillonnés. Ces mesures concernent les deux agencements du mode développeur. Sur l’île terminée, cinq trajets se font entièrement au sol.
- Contrôles de l’allure, de la reprise au matin sur écran mobile simulé, de la migration depuis la V4.9.4c et de l’ouverture hors connexion. Cache de 142 fichiers, version `b0fd9bea0716a5cb`.

[La maison sur les marches d’étoiles](maison-marches-v494d.png)

## V4.9.4c · Clochettes et lucioles

- Sur Brindelune, six feux follets plus petits accompagnent la maison. La V4.9.4b en affichait vingt-huit. Au crépuscule, de petites lucioles dorées et vert pâle s’allument à des rythmes différents. Elles s’éteignent au lever du jour.
- Des clochettes roses et mauves à cœur doré et des fougères aux pointes turquoise poussent à proximité. Les tiges se balancent et restent ancrées au sol. Les plantes s’estompent avec la distance et disparaissent en deux secondes après le passage de la maison.
- Le rendu conserve trois lots pour ces effets. Seuls les éléments visibles sont dessinés. Contrôles de la floraison, du retour à la lumière du jour, du trajet de nuit sur écran mobile simulé et de la mise à jour depuis la V4.9.4b. Cache de 141 fichiers, version `5b38bb039a9e269c`.

[Les lucioles la nuit](maison-nuit-v494c.png) · [La flore au matin](maison-matin-v494c.png)

## V4.9.4b · Le chemin et les couleurs de la maison

- Sur Brindelune, la maison cherche un chemin entre les décors avec l’algorithme A*. Le calcul tient compte de la largeur du toit, des troncs, des branches, des bâtiments et des accessoires, y compris les feux de camp. Elle peut enjamber les petites pierres et passer sous une branche assez haute.
- Une halte inaccessible laisse la priorité à une autre. Le trajet privilégie la terre ferme. Un détour par le rivage reste possible. Si tous les passages sont bloqués, la maison reste en sécurité sur place. Les positions des habitants et animaux en mouvement ne font pas partie des obstacles fixes.
- Les reflets colorés suivent la maison sur le terrain et les feuillages. Les feux follets ont un cœur lumineux. Les sept effets de voisinage réagissent à la distance réelle et s’effacent en deux secondes après le départ. Les traces dans la neige durent 2,3 secondes. Les ornements permanents du jardin ne brillent plus quand la maison est loin.
- **Développeur → Brindelune → Maison vagabonde · une nuit** commence désormais sur la prairie du nord pour voir les couleurs et la marche près des rochers. Les parties existantes conservent leur jardin et leurs tuiles.
- Tests de détours et de hauteur libre, passage fermé, diminution puis extinction des effets, quatre saisons et reprise. Contrôle du rendu Chromium mobile et de la mise à jour depuis la V4.9.4a. Cache de 141 fichiers, version `13e4f701809d221a`.

[Promenade nocturne](maison-nuit-v494b.png) · [Au réveil](maison-matin-v494b.png)

## V4.9.4a · Mise à jour à l’ouverture

- À l’ouverture du jeu et au retour au premier plan sur la carte, le jeu recherche une nouvelle version. Il réutilise les musiques et fichiers identiques et vérifie chaque fichier avant l’activation. Le premier lancement reste consacré à la préparation du jeu hors connexion.
- L’activation automatique et le rechargement attendent si une partie ou un dialogue est ouvert. L’introduction ne se joue pas une seconde fois après une mise à jour automatique. Le bouton **Mettre à jour** reste disponible pour les anciennes installations et les vérifications manuelles.
- Une coupure de réseau laisse la version complète jouable. Une mise à jour déjà téléchargée et vérifiée peut s’activer hors connexion.
- Tests Chromium avec profil mobile et sauvegarde existante, depuis la V4.9.4. Ouverture automatique, retour au premier plan simulé, île ouverte en cours de téléchargement, dialogue affiché, installation incomplète, mode hors ligne et bouton manuel. Cache de 140 fichiers, version `3c8fcd7f7d29daeb`.

## V4.9.4 · La maison vagabonde

Sur Brindelune, la maison marche pendant que les habitants dorment. Ils découvrent son nouveau seuil le matin. Le conte et le Livre reprennent ce rythme. Les deux autres îles attendent la validation de Brindelune.

- Le modèle Blender garde son toit courbe et ses volets bleus. Il est désormais un peu plus grand qu’un chalet. Les quatre pattes se replient au repos, les volets se ferment au crépuscule et la neige suit le toit quand la maison bondit.
- La maison arrive du large pour rejoindre le jardin offert par le joueur. Celui-ci garde sa place. La nuit, elle cherche un terrain dégagé sur une tuile existante. Sans halte possible, elle change de coin dans le jardin. La pose des tuiles, le score, les vœux et la fin du conte restent indépendants de ses voyages.
- Certaines nuits, un merle suit la maison avec un bouton bleu. Nila vient la saluer à l’aube. Empreintes dans la neige, frisson sous la pluie, bond et étoiles au toucher, bruitages de pas et de volets accompagnent les rencontres.
- Autour de sa halte, la maison fait apparaître des fleurs étoilées dans la prairie, des champignons et des lucioles en forêt, des reflets sur l’eau et des poissons hors gel, des lanternes bleues au hameau, des cristaux sur les rochers, des épis et des papillons au champ et des pommes dorées au verger.
- En partie, **Maison** suit le trajet et **Toute l’île** rend la main. Au bilan, **Voir la maison** permet aussi de **Suivre une nuit**. Le cadrage reste fixe pendant la vague saisonnière. Avec la réduction des animations, on découvre directement la nouvelle halte à l’aube.
- La sauvegarde enregistre la halte au matin, y compris sur une île terminée. Les anciennes maisons démarrent dans leur jardin. Le mode **Développeur → Brindelune → Maison vagabonde · une nuit → Lancer l’essai** montre le voyage en 17 secondes, avec neuf poses restantes.
- Contrôles automatisés sur les quatre saisons, les sept influences, le jardin isolé, le modèle articulé et la reprise de partie. Essais Chromium en portrait et paysage, pose, toucher, suivi, retour de l’essai, bilan, mise à jour depuis la V4.9.3 et redémarrage hors ligne. Cache de 140 fichiers, version `b6b27fa982bda1ab`. Le rendu et le confort sur téléphone physique restent à valider.

[Le trajet de nuit](maison-nuit-v494.png) · [Le réveil](maison-matin-v494.png)

## V4.9.3 · Une adresse pour la maison de Nila

- Brindelune uniquement. Maison remodelée dans Blender avec une façade ronde, quatre pattes en racines, des volets bleus, une lucarne étoilée et un toit courbé en tuiles. Le toit se couvre de neige en hiver. Les fenêtres s’allument le soir. Le Livre montre la même maison.
- La clé, le volet et la graine dans le Livre débloquent **Poser la maison** pendant la partie, après le guide. Les objets des autres tentatives comptent. La première fin reste nécessaire pour lire l’épilogue.
- Choix d’une case dorée, aperçu en gros plan, **Autre case** ou **Poser ici**. La pose est définitive pour cette partie. Animation, son et petite histoire du jardin à la confirmation. Le jardin suit les voisins ajoutés ensuite.
- Les 27 tuiles ordinaires restent disponibles. La maison réserve sa case sans modifier les points, les régions, les vœux ni le dénouement. Dernière occasion avant de terminer l’île. Au bilan, **Voir la maison** sert uniquement à la visiter.
- La sauvegarde enregistre les coordonnées et le tour. À la lecture des anciens souvenirs, les maisons déjà posées conservent leur emplacement. Une écriture impossible annule la pose.
- **Développeur → Brindelune → Maison à poser** démarre avec les trois objets et neuf poses restantes. **Maison déjà posée** permet de comparer les cinq jardins. [Vue de jour](maison-v493.png) et [vue de nuit](maison-nuit-v493.png).
- Vérifications sur les 28 emplacements, les cinq jardins, le parcours de référence à 136 points, les sauvegardes et les fusions. Chromium tactile simulé en portrait et paysage, annulation, animation, son, reprise, balayage des saisons en gros plan et mise à jour depuis la V4.9.2. Cache hors ligne de 137 fichiers, version `50d79fd08d0113bb`.

## V4.9.2 · La vague des saisons

- Référence vérifiée dans le premier Cent Saisons, dépôt Madec01/claude, révision `24ce559`. Le rendu y superpose deux saisons, découpe le paysage au passage du front et ajoute des particules près des terres. Voir `src/game/render.js` et `src/game/finale.js`.
- Au bilan et en exploration, une vague traverse l’écran dans le sens du geste après le relâchement. Le balayage vers la gauche avance dans l’année, celui vers la droite recule. Les chevrons et les touches fléchées suivent la même logique. Le vent utilise le son existant `season_sweep` à faible volume.
- Le GPU conserve la dernière image visible. La saison entrante reste animée. Une ligne ondulée révèle le relief, les toits, l’eau et le feuillage en 1,28 s. Les pétales, lueurs, feuilles ou flocons sont placés à partir des tuiles projetées. La texture est libérée en fin de vague ou au changement de cadrage. La visite de la maison conserve sa caméra.
- Aucun changement des transitions entre deux poses ni du survol. En pause ou en réduction des animations, le changement de saison est immédiat.
- Contrôles sur écran tactile simulé dans Chromium avec WebGL, de gauche à droite et de droite à gauche, enchaînement dans la visite de la maison, exploration, rotation et absence de modification du souvenir. Migration depuis la V4.9.1. Cache `c84dca2500ef40fb`, 137 fichiers.

## V4.9.1 · Balayer les saisons et tester une scène

- *Le retour des hirondelles* garde sa mélodie, ses changements de plan et sa conclusion douce. Cordes pincées, réponses de flûte et de clarinette, remontée de harpe au lever du jour. Niveau intégré mesuré à −20 LUFS, contre −19,8 auparavant.
- Bilan et exploration des îles terminées. Balayage horizontal rapide vers la gauche pour avancer, vers la droite pour revenir. La vue rapprochée reste déplaçable. Les chevrons et le balayage sur le nom de la saison fonctionnent à tout zoom. Suppression du cadre tactile et du déplacement à l’appui, conservation du repère clavier.
- Météo accessible près de l’heure en partie et de la saison au bilan. Les sept choix pilotent le même moteur de lumière, de particules et de son que les réglages.
- Mode développeur depuis la carte ou le menu de l’île. Copie de la partie, tour précis, dernière pose, survol, bilan, découvertes de Nila, trois fins et cinq jardins. Le lancement fixe l’heure et la météo choisies. Un repère peut être restauré pendant la session. Le mode utilise une campagne en mémoire et protège les préférences enregistrées. Quitter ou recharger détruit les essais.
- Contrôles dans `tests/developer.mjs` et `tests/developer.py`. Gestes, météo, reprise, intégrité des sauvegardes et mise à jour depuis la V4.9 vérifiés. Cache `1ac470d78b0053ee`, 136 fichiers.
- La création des histoires et des objets des îles suivantes attend la validation de Brindelune.

## V4.9 · La maison aux volets bleus

- Brindelune uniquement. Le Livre doit contenir les trois objets et au moins un dénouement. Sur une île déjà terminée, **Revoir mon île → Bilan → Tuile légendaire** suffit. Un rappel dans l’inventaire indique le chemin.
- Après les deux tuiles initiales et les 27 poses, la maison survole la case libre. **Plus tard** quitte l’aperçu. **Poser la maison** fait descendre la maison sur ses pattes, avec un rebond, une gerbe d’étoiles et quatre pas de bois. Animation réduite si le système le demande. Le son suit le volume des effets.
- Modèle du Livre enrichi dans Blender. La nuit illumine les vitres, l’hiver couvre le toit de neige. **Voir la maison** permet de revoir le jardin au fil des saisons. Dans l’ordre de priorité, l’eau apporte des bulles, le hameau des lanternes, la forêt ou le verger des arbres, la roche des cristaux. Ailleurs, le jardin fleurit.
- La maison appartient au souvenir exportable. Le paysage passe à 30 cases sur 30. Les coups, les points, les records, les vœux et la fin restent ceux des 27 poses. Une nouvelle victoire sur Brindelune remplace le souvenir. Les objets restent dans le Livre.
- Contrôles de la maison dans `tests/house.mjs` et `tests/house.py`. Les tests couvrent les anciens souvenirs, les cinq jardins, la pose unique, le refus si le stockage est plein, l’animation, le son, les saisons et la reprise sur écran tactile simulé. Campagne, survol et migration depuis la V4.8.6 vérifiés. Cache hors connexion `65ac0cade367567e`, 133 fichiers.
- Attendre le retour de Martin sur Brindelune avant de développer les îles 2 et 3. La collection permanente et les variantes de l’épilogue restent à discuter après l’essai.

## V4.8.6 · Le retour des hirondelles

- À l’aube, la neige fond et la caméra rejoint doucement le cadrage du bilan. L’île reste vivante et tactile. Les commandes apparaissent au bord de l’eau, en bas en portrait et à droite en paysage. **Détails** remplace les médaillons à la demande.
- *Le retour des hirondelles* accompagne les 23 secondes du survol. La harpe et les cordes ouvrent le printemps, la flûte répond à la clarinette, puis le piano laisse les dernières notes s’éteindre au matin. Le volume suit le réglage de la musique. Fondu à la sortie, reprise synchronisée après mise en veille, retour aux airs de saison si la piste est indisponible.
- Le bouton de saison fonctionne dans le bilan, en exploration et dans les souvenirs des trois îles. Le changement reste local à la visite. La carte postale reprend la saison affichée. Une relecture du survol restitue la saison choisie.
- Touche un portrait pour visiter la réalisation du vœu. À Brindelune, touche une découverte pour retrouver son emplacement et accéder au récit. Le souvenir distingue désormais les trouvailles de la tentative, y compris les objets ramassés au bilan par Nila. Les anciennes sauvegardes ne consignaient pas cette information. La mention **Objets de l’île** y désigne les objets associés au paysage.
- Contrôles avec les suites Node, la campagne et les saisons des trois îles, le survol et les visites tactiles dans Chromium, la migration depuis la V4.8.5 et la reprise hors ligne. Cache `f1df93d5303938b9`, 131 fichiers. La V4.9 reste réservée à la tuile légendaire.

## V4.8.5 · Le volet dès la pose du verger

- Le guide réunit le verger et la forêt à la 7ᵉ pose. Le volet restait invisible cinq tours de plus. La graine pouvait aussi attendre la 18ᵉ pose alors que les eaux et la montagne se touchaient déjà.
- La disposition des tuiles suffit désormais pour faire apparaître chacun des trois objets encore absents de la collection. Le parchemin et l’inventaire permettent de le ramasser dès la pose qui complète l’agencement, dans les deux ordres. Les chapitres et leurs indices gardent leur rythme.
- À la reprise, les objets en attente sont disponibles sans rejouer la pose. Une ancienne partie de la V4.8 conserve uniquement les ramassages automatiques acquis à l’époque.
- Tests avec deux sauvegardes de la V4.8.4 arrêtées aux poses 7 et 13, reprise après collecte, ordre inversé, tuiles isolées, trois fins et nouvelle tentative. Parcours tactile dans Chromium, migration et reprise hors ligne. Cache `4b2b299f710509ca`, 130 fichiers.

## V4.8.4 · Les objets restent dans le Livre

- En recommençant Brindelune, les trois objets pouvaient revenir dès que les conditions étaient réunies. Le jeu consultait uniquement les ramassages de la tentative en cours. Le Livre fait désormais foi pour toute la campagne, y compris pour les objets que Nila a rangés au bilan. Les objets conservés restent consultables avec **Revoir**.
- Aucune apparition sans les tuiles requises n’a été reproduite sur le parcours guidé. Le guide réunit forêt et verger à la 7ᵉ pose et le volet arrive à la 12ᵉ. L’inventaire indique **Tuiles réunies** et la pose attendue dès que l’indice est disponible. Le parchemin précise où chercher.
- Les seuils restent à 4, 12 et 18 poses. La graine exige qu’une même case d’eau touche une autre case d’eau et une montagne. Une case de niveau deux ne peut plus compter à elle seule pour deux eaux.
- Tests des trois fins, collecte partielle, reprise, transfert, réinitialisation et agencements incomplets. Contrôle tactile dans Chromium avec relecture et nouvelle tentative sans objet, annonce ou son de collecte en double. Migration depuis la V4.8.3 et reprise hors ligne. Cache `eb03d528075854fb`, 130 fichiers.

## V4.8.3 · La clé au printemps

- Le guide forme une paire de hameaux à la quatrième pose. Le seuil de sept poses retardait la clé jusqu’en été. Elle apparaît désormais sur le hameau qui complète la paire dès sa pose. Le volet et la graine gardent leurs conditions.
- La sauvegarde accepte la collecte dès le chapitre I. La clé reste au même endroit à la reprise si elle attend encore sur le plateau. Deux hameaux éloignés ne suffisent pas.
- Le parchemin arrive en haut du paysage avec **Lire** ou **Ramasser**. Toute sa surface est tactile. Les messages des habitants passent en bas pendant l’annonce. Sur les petits écrans, les informations de paysage et l’horloge cèdent temporairement la place au parchemin.
- Contrôles sur le parcours guidé et sans guide, sauvegarde après la quatrième pose, toucher de la clé, actions du parchemin, trois fins et migration depuis la V4.8.2. Cache hors connexion `2c4fea64444a18fc`, 130 fichiers.

## V4.8.2 · Recommencer une île ou toute la campagne

- **Recommencer l’île** est accessible directement dans le menu ☰. La confirmation indique le nom de l’île et le nombre de poses de la tentative à remplacer. Les autres parties, les records, les souvenirs et les découvertes du Livre et du carnet sont conservés.
- **Réinitialiser le jeu** est disponible dans ce même menu et dans **Sauvegardes** sur la carte. La fenêtre propose d’exporter la campagne avant de confirmer avec **Tout effacer**. La remise à zéro concerne uniquement la progression locale de la campagne. Les réglages et le cache hors connexion restent intacts. En cas d’échec d’écriture, le jeu conserve aussi la partie en mémoire.
- **Annuler** reçoit le focus par défaut. Les essais utilisent un profil temporaire. `node tests/progression.mjs` vérifie la remise à zéro, la restauration et le refus d’écriture. `python3 tests/reset.py` vérifie les deux confirmations, l’annulation, le maintien d’une deuxième partie, l’export puis l’import après effacement, la conservation du volume et le retour du guide. Contrôles complémentaires avec `tests/run.py campaign` et `tests/update.py` depuis la V4.8.1.
- Cache hors connexion `ff3409d023f2c55a`, 130 fichiers. La suite prévue reste la tuile légendaire de Brindelune.

## V4.8.1 · Les secrets de Brindelune

Martin souhaite laisser le joueur choisir quand lire et faire de la découverte d’un objet un moment reconnaissable à l’œil et à l’oreille. Cette version concerne le conte de la première île. Les scores et les conditions des trois fins restent identiques.

- Un parchemin apparaît à l’arrivée puis après 6, 12, 18 et 24 poses pour les chapitres à lire. Il s’efface si on continue à construire. Une étoile dorée reste sur le Livre tant qu’il y a un chapitre disponible à lire. Le jeu conserve les pages ouvertes dans la sauvegarde. La partie suit son propre rythme et les archives de la carte gardent toutes les pages déjà gagnées. Les anciennes sauvegardes ne précisaient pas quelles pages avaient été lues.
- Les trois premiers chapitres glissent un indice à l’encre dorée avant les seuils de collecte de 7, 12 et 18 poses. L’inventaire reprend l’extrait, propose des illustrations de tuiles à la demande puis un schéma après une première fin. Le premier chapitre explique la recherche. Les indices ne bloquent aucune pose.
- La clé frémit au milieu des étincelles, le volet émerge parmi les feuilles et la graine fait scintiller l’eau. Touche un objet ou choisis **Ramasser** depuis le Livre. Sa position sur l’écran sert de départ à l’envol. Le même maillage Blender tourne, grandit, se prête à la rotation au doigt, puis revient en arc vers le Livre. Le paysage se fige pendant cette séquence pour ménager le téléphone. Les appareils qui demandent de réduire les animations accèdent directement à la fiche.
- La collecte est enregistrée dès le toucher. Les objets apparus et oubliés rejoignent l’inventaire au bilan. Une nouvelle tentative permet de les ramasser à nouveau sans doublons. Les découvertes V4.8 sont conservées. Au dernier tour, le bouton **Dernier choix** permet d’ouvrir le carnet de fusions quand on le souhaite, y compris à la reprise.
- Six sons originaux, environ 143 Ko au total. Papier et deux notes feutrées pour les chapitres, métal et éternuement pour la clé, bois et merle pour le volet, goutte et cristal pour la graine. Les trois objets partagent un motif d’envol et un son de rangement. Si deux annonces coïncident, la page se fait entendre 620 ms après la signature de l’objet. Les six effets suivent le volume des bruitages. Sources dans [tools/brindelune-sounds.py](../tools/brindelune-sounds.py).
- Cache hors connexion `bf172b42125cba40`, 130 fichiers.

### Contrôles et suite

Les suites Node couvrent les conditions, la reprise, la collecte manuelle et automatique, la migration, les trois fins et les autres règles de campagne. Les tests Chromium avec écran tactile simulé couvrent les chapitres, les indices, le vol et le rangement, la rotation du modèle, la lecture des sons et leur coupure, le carnet final, la reprise, le mode hors connexion et la mise à jour depuis la V4.8. Reste à juger le niveau des sons et la fluidité sur le téléphone de Martin.

**V4.9 envisagée** · Une seule tuile légendaire, la maison aux volets bleus, pour les trois objets réunis et Brindelune terminée. Étudier sa pose sur la dernière case, les réactions aux voisins et le cycle jour et nuit. Préserver les records. Réserver la collection permanente et l’adaptation de l’épilogue à la suite des essais.

## V4.8 · Le livre de Brindelune

*La maison qui ne voulait pas dormir* suit Nila et une maison tombée trop tôt de son arbre. Premier essai sur la seule île 1, renommée Brindelune. Les scores, les vœux, le guide, les fusions et les conditions d’accès aux deux autres îles restent identiques.

- Les cinq chapitres s’ouvrent au départ puis après 7, 12, 18 et 24 poses confirmées. Un bandeau permet de lire la suite sans interrompre automatiquement la partie.
- Trois scènes facultatives accompagnent les objets. Deux hameaux voisins donnent la clé qui éternue dès la pose 7, une forêt contre un verger donne le volet bleu miniature dès la pose 12, deux eaux reliées dont l’une touche une montagne donnent la graine d’étoile dès la pose 18. Le jeu vérifie ces conditions après chaque pose, même si le groupe existait avant le seuil.
- La file est fixe. Pour que le joueur puisse choisir sa voie, le plus grand groupe continu à la fin de la partie décide du dénouement. L’eau ouvre *Le train de dessous*, la forêt *L’escalier des branches* et les hameaux *Le treizième coup*. Cet ordre tranche les égalités. Sans paire, le village l’emporte. Le livre indique les tailles en cours et masque les titres encore inconnus.
- Une première fin et les trois objets débloquent *Le point de reprise*, même sur plusieurs parties. Le livre indique séparément le nombre de chapitres, d’objets et de fins. Le repère **Conte complet** demande les trois fins et tous les objets.
- Les objets rejoignent automatiquement l’inventaire. Les toucher ouvre leur histoire et leur modèle à tourner du doigt. Les trois objets et la maison de couverture ont été créés dans Blender 4.3.2. Le fichier [Brindelune.blend](../kit/Brindelune.blend) et [son script](../kit/brindelune.py) restent dans le dépôt. Le jeu charge uniquement les maillages exportés. Cache hors connexion `d6680f7a22ea3640`, 123 fichiers.
- La sauvegarde inclut le livre. Les anciennes parties récupèrent ce que permettent de reconstituer la tentative en cours et le dernier paysage terminé. Impossible de déduire les variantes des anciens paysages déjà remplacés.

### Vérifications et suite

- `node tests/brindelune.mjs` vérifie les seuils, les voisinages nécessaires, les égalités, la reprise après chacune des 27 poses, le dernier choix de fusion, le souvenir, les trois fins sans égalité avec le guide et tous les objets, le transfert et la migration. Les autres suites Node et la campagne des trois îles ont également été rejouées.
- `python3 tests/brindelune.py` teste la lecture, les fiches des objets, le toucher dans le paysage, la fin et l’épilogue dans Chromium tactile simulé. `tests/mobile.py` et `tests/update.py` contrôlent la navigation et la reprise hors connexion depuis la V4.7.
- À essayer sur téléphone réel avant de passer à une autre île. Observer quand on remarque le livre, si les indices suffisent et si les trois dénouements donnent envie de rejouer.

## V4.7 · Les airs de l’île

La sélection validée par Martin réunit les quatre musiques du premier jeu, les douze maquettes originales prolongées avec Sound et deux extraits CC0, P4 et A4. E4 et H4 restent écartées. Le printemps et l’automne ont cinq titres chacun, l’été et l’hiver quatre. Le répertoire dure 37 min 23 s hors respirations.

- Les douze pièces originales durent de 2 min 04 à 2 min 11. Raccords adoucis, fins en fondu et réverbération courte sur les prises les plus sèches. Les nouvelles pistes mesurent environ −19,5 LUFS. Les quatre anciennes baissent de 3 dB à la lecture. Les réglages de volume, le recul et les ambiances de la V4.6.5 sont conservés.
- Chaque saison a sa propre réserve de titres. La rotation reprend sur cet appareil après fermeture du jeu. Elle évite aussi de répéter le dernier titre en début de cycle. Seules les pistes démarrées sont comptées. Un fichier inaccessible laisse la place au suivant.
- La fin naturelle laisse 15 à 35 secondes aux sons du paysage. Un changement de saison en cours de morceau ou le bouton **Suivant** déclenche un fondu de 5 à 8 secondes. Le survol de fin de partie ne relance pas quatre morceaux en 23 secondes. La carte conserve la dernière saison jouée.
- **Son et image** affiche le titre, la saison et **Suivant** sous le curseur de musique. Le bouton permet aussi d’écourter un silence. La lecture se suspend quand on quitte l’application ou quand on coupe le volume. Elle reprend au même endroit à la réouverture de la fenêtre.
- Deux pistes musicales simultanées au maximum pendant un fondu, décodées à 32 kHz. Cache hors connexion `b898e43db60eb6ba`, 119 fichiers et environ 50 Mo au total, dont 26 Mo de nouvelles musiques. Les crédits et les sources sont dans [CREDITS.md](../CREDITS.md).

### Contrôles effectués

- Lecture et mesure des fichiers, contrôle des raccords et des fins. `node tests/music.mjs` couvre les 18 titres, 48 rotations avec redémarrages, le fondu, les changements rapides, le silence, la veille, une piste absente et l’annulation du chargement. `python3 tests/music.py` vérifie la lecture sur écran tactile simulé, le passage au titre suivant, la reprise et le délai réel après une fin de lecture provoquée.
- `node tests/sound.mjs`, `python3 tests/sound.py` et `python3 tests/run.py ambiance campaign paysage vie` vérifient les ambiances, le zoom et les trois îles.
- `python3 tests/mobile.py` vérifie le démarrage hors connexion, la lecture d’une musique, la pose, le retour au menu et la reprise. `python3 tests/update.py` avec une copie de la V4.6.5 vérifie le téléchargement des seuls fichiers audio modifiés, la conservation de la sauvegarde et le rejet d’une mise à jour incomplète. Il reste à apprécier le mixage sur les haut-parleurs du téléphone de Martin.

### Prochaine étape convenue · Brindelune seulement

Prototyper le premier conte avant toute généralisation. La petite maison aux volets bleus cherche à rejoindre les étoiles. Nila la suit. Dévoiler l’histoire en fragments au fil des poses et des découvertes. Proposer plusieurs dénouements selon la disposition du paysage, car la file de tuiles est déterministe. Donner des indices pour essayer d’autres configurations.

Modéliser dans Blender la clé qui éternue, le petit volet bleu et la graine d’étoile. Les objets apparaîtront sous conditions sur l’île. Conserver les découvertes entre les parties dans l’inventaire et permettre d’y revoir les objets et de relire les histoires. Distinguer visiblement les fragments trouvés, les variantes débloquées et l’achèvement complet du conte, sans révéler les fins manquantes.

Garder en réserve Les Brisants d’Argor (épopée) et Les Grandes Mitaines (comédie tendre). Chaque île aura son propre ressort narratif. Cette version musicale laisse les îles, leurs textes et leurs règles inchangés.

## V4.6.5 · De l’île au biome

Martin entendait encore le dernier biome longtemps après avoir dézoomé. En gros plan, les bruitages couvraient le reste du jeu.

- En vue large, calculer une ambiance commune à partir de la végétation de l’île, de la météo, de la saison et de l’heure. Garder la brise, les passages d’oiseaux ou de grillons et les moments calmes. Aucun village, troupeau, port ou cours d’eau ne suit le centre de la caméra en vue large.
- Resserrer la zone d’écoute autour de la tuile regardée. Entre 3 et 8,5 unités de largeur de référence, passer progressivement des détails au fond commun. Le seuil précédent était de 17. Recalculer le mixage dès le geste de zoom et arrêter une piste devenue inaudible après 320 ms de fondu.
- Supprimer l’amplification du curseur des ambiances. Avec le réglage de départ à 23 %, le gain en gros plan passe de 0,225 à 0,104 au hameau, de 0,227 à 0,115 au lac et de 0,388 à 0,097 en forêt. La musique suit le zoom et garde un niveau stable lorsqu’on passe d’un lieu à l’autre à distance constante. Les réglages enregistrés restent inchangés.
- Cache hors connexion `28ebd2ade68546fd`, 104 fichiers. Aucun ajout de piste.

### Contrôles effectués

- `node tests/sound.mjs` vérifie la décroissance des sons au recul, les douze terrains, les niveaux, les frontières entre milieux aquatiques et la limite de deux ambiances.
- `python3 tests/sound.py` contrôle les pistes Web Audio dans Chromium tactile simulé. Après un recul rapide depuis le hameau, son gain résiduel est inférieur à 2 % à 220 ms. La brise est audible dans le signal. L’équilibre à l’oreille sur les haut-parleurs du téléphone reste à apprécier.
- `python3 tests/run.py ambiance paysage vie` contrôle le fond commun lors des déplacements, les silences et les niveaux sur 600 instants de la vue générale.

## V4.6.4 · Lacs et village

Martin trouvait la V4.6.3 trop chargée. En gros plan, chaque case d’eau intérieure déclenchait le même courant, même au milieu d’un lac. Les pas et les coups de bois synthétiques du hameau sonnaient artificiels.

- Utiliser la classification de l’eau recalculée après les poses. Un étang, un lac ou un lac de montagne au centre de la caméra coupe le courant, le ressac et le port voisins. Un enregistrement de vaguelettes prend le relais au zoom. Le gel coupe le clapotis.
- Remplacer le village synthétique par un enregistrement de clocher lointain et d’oiseaux, avec deux passages de voix assourdies sur la place. Les trois sources CC0 figurent dans `CREDITS.md`.
- Retenir au plus deux ambiances à chaque calcul, avec des fondus lors des déplacements. Conserver les réglages existants et la montée du son au zoom.
- Cache hors connexion `51155962ea2e7dab`, 104 fichiers. Les deux pistes modifiées ajoutent environ 560 ko au total.

### Contrôles effectués

- `node tests/sound.mjs` vérifie les douze terrains, les jonctions entre lac et rivière, la proximité d’une source et le nombre de pistes pendant les déplacements.
- `python3 tests/sound.py` vérifie le signal Web Audio dans Chromium en mode tactile simulé. Après 5, 13 puis 18 poses, la même case passe d’étang à rivière puis à lac de montagne gelé. Les contrôles du zoom, de la pause et du volume passent également.
- Les scénarios `paysage` et `vie` de `tests/run.py` passent. Le naturel du rendu reste à apprécier sur les haut-parleurs du téléphone.

## V4.6.3 · Les sons en gros plan

Retour de Martin sur la V4.6.2 (`b7196a7`). Les bruitages étaient discrets et le zoom pouvait rester sans effet audible. Les ambiances jouaient uniquement pendant certaines fenêtres, avec une longue pause commune et un plafond de volume. Le hameau ne disposait pas d’une ambiance propre.

- Conserver les respirations en vue générale. À mesure que la caméra se rapproche, faire entendre les sources proches du centre, même pendant les anciens silences. Réduire la musique en fonction du son présent. Utiliser des fondus au déplacement et un compresseur pour les crêtes.
- Ajouter deux boucles originales. Le hameau mêle pas, travail du bois et cloche. Les clochettes suivent la position des vaches et des moutons. La côte, le port, les eaux intérieures, le relief et la végétation tiennent compte de la distance, du jour, du gel et de la météo.
- Déclencher les boucles par Web Audio après le premier geste. Décoder à la demande à 24 kHz, arrêter les pistes inaudibles et libérer les tampons inutilisés. Les animations réduites au démarrage permettent d’écouter un lieu. La pause manuelle coupe les ambiances.
- Rehausser aussi les effets de pose et de score. Les curseurs, les sauvegardes et le zéro de chaque réglage sont conservés. Le réglage **Ambiances des lieux** pilote les sons liés à la caméra.
- Cache hors connexion `251fbb541fa3a678`, 103 fichiers. Les deux nouvelles boucles ajoutent environ 505 ko.

### Contrôles effectués

- `node tests/sound.mjs` couvre les douze terrains, les transitions, le port, les troupeaux, le gel, la pluie et les niveaux.
- `python3 tests/sound.py` mesure le signal Web Audio après mixage dans Chromium tactile simulé, musique coupée et animations réduites. Signaux vérifiés au village, dans la forêt de jour et de nuit, sur l’eau douce, en montagne et en mer. Retour au silence vérifié en reculant pendant une fenêtre calme, en coupant le curseur et en mettant le jeu en pause.
- Les scénarios `ambiance`, `paysage` et `vie` de `tests/run.py` passent. La respiration sonore est contrôlée en vue générale et la continuité de la rivière en gros plan.

### À écouter sur téléphone

Comparer le hameau et la forêt en journée, puis la forêt à la nuit tombée. Reculer jusqu’à retrouver la grille complète. Contrôler le confort au haut-parleur et au casque, en particulier le premier plan sonore quand la musique est forte.

## V4.6.2 · Grille plus discrète

Le plan complet de la V4.6.1 (`b8eb65e`) reste visible. Les trois marquages laissent davantage transparaître la mer. La taille des zones tactiles et les règles de pose sont conservées.

| Repère | Opacité du fond en V4.6.1 | Opacité en V4.6.2 | Autre ajustement |
| --- | ---: | ---: | --- |
| Case future | 15 % | 6 % | Contour plus fin et moins lumineux |
| Case jouable | 36 % | 16 % | Liseré aminci et point blanc plus petit |
| Case du guide | 84 % | 63 % | Cercle et contour doré adoucis |

Le test tactile `tests/grid.py` passe sur les trois îles sous Chromium, y compris les rotations, la sélection et la vue libre. Les captures WebGL à 360 × 740 permettent de comparer le résultat à la V4.6.1 ci-dessous. Cache hors ligne `6aa3e584f2f87b42`.

| Avec guide | Après la première pose, guide quitté |
| --- | --- |
| ![Case dorée](grille-guide.png) | ![Cases jouables](grille-libre.png) |

## V4.6.1 · Voir toute l’île dès le départ

À partir de la V4.6 (`a1fcedd`), Martin souhaite retrouver le plan du premier jeu pour anticiper ses placements.

- Le cadrage de construction utilise toutes les cases de l’île, y compris pendant les sept poses du guide. Il tient compte de la rotation et de la barre d’outils.
- Les cases encore fermées ont un contour fin et un fond bleuté. Celles où la tuile peut être posée sont claires, avec un bord renforcé et un point blanc. L’unique cible du guide reste dorée.
- Les repères sont regroupés pour limiter le travail graphique sur téléphone. Seules les cases autorisées et la miniature répondent au toucher. **Vue libre**, les photos et le bilan conservent le paysage sans grille.
- La file, les règles et les sauvegardes restent inchangées. Sur 30, 36 et 48 cases, les joueurs en occupent respectivement 29, 34 et 46 en fin de partie, tuiles initiales comprises.

### Contrôles effectués

`tests/grid.py` vérifie les cibles au toucher, le passage du guide au jeu libre, l’annulation de la miniature, le masquage de la grille, la rotation et le cadrage. Essais sous Chromium en format tactile à 360 × 740, 320 × 568, 812 × 393 et 393 × 852. Les deux captures WebGL ci-dessous montrent le début de la première île. Le cache hors ligne porte la révision `eb67125d9a73c851`.

| Première pose guidée | Après la première pose, guide quitté |
| --- | --- |
| ![Plan pendant le guide](plan-guide.png) | ![Cases disponibles](plan-libre.png) |

## V4.6 · Les vœux des habitants

Départ sur la V4.5 publiée (`50e1c0f`). Garder les trois îles du chapitre, les recettes, la file, les points et les seuils. Les vœux sont facultatifs. Les récompenses décorent les villages jusque dans les souvenirs. Les tours déjà enregistrés suffisent pour reconstruire les étapes et le dénouement des parties anciennes.

| Île | Lison · simple | Basile · évolutif |
| --- | --- | --- |
| L’Anse aux Lapins | Champ contre hameau | Champ, verger contre un champ, prairie |
| Le Gué des Roches | Eau contre montagne | Prairie, champ contre une prairie, verger |
| Les Trois Prés | Forêt contre hameau | Forêt, verger contre une forêt, champ |

Une étape de Basile par saison au maximum. Un pâturage compte comme une prairie. Une étape peut attendre plusieurs saisons. Lison offre une jardinière, Basile apporte sa charrette.

Alba prépare la fête après la pose du deuxième hameau. Dès la huitième pose, le premier voisin admissible posé contre un hameau décide de la fête. Prairie ou verger donnent des guirlandes de fleurs. Forêt ou montagne donnent des lampions. On peut laisser passer une occasion en posant ailleurs. La fête reste au hameau choisi et cohabite avec les fusions.

### Fonctionnement

- Le bouton **Vœux** ouvre les portraits et les étapes. Il s’éclaire quand la miniature valide une étape. Le nom de l’habitant et le dénouement éventuel sont affichés avant confirmation. Une bulle signale les progrès après la pose.
- La faisabilité est évaluée pour chaque vœu avec les saisons, les voisinages libres, les poses enregistrées et une copie de la file restante. Les choix futurs du joueur peuvent encore fermer une possibilité. Un vœu manqué ne bloque jamais l’île.
- **Voir** cadre le décor réel, puis rend la main sans déplacer la miniature. Le bilan rappelle les vœux exaucés et la fête. Les portraits sont des dessins SVG locaux. Les décors utilisent les formes et les animations du village existant.
- Le stockage de campagne reste à la version 1. Les anciens souvenirs peuvent déjà montrer une fête. Une nouvelle tentative permet de découvrir un autre dénouement.

### Contrôles effectués

- Node · Les six suites de règles, progression, fusions, mer, criques et chemins passent. Le scénario des vœux vérifie les 100 poses et leurs aperçus sur les trois îles. La première réunit les trois récompenses à la pose 14. La deuxième fête les fleurs sur la dernière tuile. Sur la troisième, un verger mal placé à la pose 17 rend la récolte impossible avant le dernier champ.
- Compatibilité · Reprise pendant le guide, import d’une ancienne partie, fusion d’un château sur la place de la fête, choix du dernier tour, transfert et relecture des souvenirs. Le score de référence de la première île reste à 136 sans fusion.
- Chromium tactile simulé · Contrôle des dimensions à 320, 360, 390, 393 et 768 px de large. Ouverture des portraits, progression simultanée, changement de dénouement en rejouant, retour à la miniature, bilan et souvenir. Les quatre gros plans ont été rendus avec WebGL. Le dessin final est désactivé entre les captures pour accélérer le test.
- Installation · Migration depuis la V4.5, réutilisation des sons, mise à jour par le bouton du menu, installation neuve, redémarrage hors connexion et refus d’une mise à jour incomplète. Les essais ont été relancés avec un délai plus long sur le serveur de test. Cache reconstruit avec 100 fichiers, révision `99b3a0a29f51cd57`.

### Vues dans le jeu

| Jardinière | Charrette | Fleurs | Lampions |
| --- | --- | --- | --- |
| ![Lison](village-simple.png) | ![Basile](village-cart.png) | ![Alba et les fleurs](village-fleurs.png) | ![Alba et les lampions](village-story.png) |

### À vérifier sur téléphone

Essayer les deux fêtes sur L’Anse aux Lapins. Après le guide, poser la prairie contre un hameau pour les fleurs. Pour les lampions, poser cette prairie ailleurs, puis la forêt contre le hameau. Vérifier la lisibilité des étapes, les gros plans et la fluidité sur Les Trois Prés. La prochaine piste est la liberté de choix dans la file. Les super-fusions et la refonte 3D restent reportées.

## V4.5 · Mer vivante et découvertes

Départ sur la V4.4.1 (`6ac87e2f`). Le dépôt contient les trois îles du chapitre 1, le guide, les souvenirs, la carte postale et le survol. Les essais de V4.5 décrits dans la note de reprise n’étaient pas dans le dépôt. Les nouveautés sont donc recréées ici.

### Décisions
- Conserver les trois îles, le rendu et les gestes actuels. Utiliser Blender pour les nouveaux éléments sans refonte graphique.
- Garder les associations automatiques. Proposer trois fusions volontaires par le carnet, sans monnaie. Une seule par hameau et par recette sur l’île. Les voisins restent en place.
- Recettes et gains d’essai, à équilibrer après quelques parties.

| Place du hameau | Deux voisins nécessaires | Gain |
| --- | --- | --- |
| Cidrerie | Verger et champ | +4 |
| Observatoire | Montagne et eau | +5 |
| Château | Montagne et forêt | +6 |

La dernière pose peut encore ouvrir un choix. Conserver alors la partie jusqu’à la validation du bilan. Revoir une île reste une consultation.

### Après cette version
Recueillir les retours sur la mer, les choix et la fluidité sur téléphone. Puis approfondir les vœux et tester davantage de liberté dans la file. Les super-fusions, dont la forêt ancestrale, sont reportées. L’histoire, l’atlas navigable et l’extension de la campagne attendront. La refonte 3D est mise de côté.

### Mise en œuvre

Le bouton **Faune** suit la baleine, trois dauphins et le voilier. Le circuit tient compte des tuiles, des cases jouables et des récifs. Le changement de paysage recalcule le circuit. Les barques, le voilier du chargement et le futur bateau pilotable restent distincts.

Le carnet présente les voisins manquants et le gain, puis cadre le hameau sélectionné. Les flèches comparent les sites. La collection reste acquise lors des nouvelles tentatives. Chaque décision est enregistrée avec le numéro de pose, la recette et les coordonnées. L’import rejoue et valide les choix avant de remplacer la partie locale.

Les six modèles sont générés avec Blender 4.3.2 par `kit/landmarks.py` et `tools/marine.py`. Le jeu charge directement les deux modules générés. Les bâtiments utilisent le rendu groupé des villages et les effets marins partagent un même lot de particules.

![Modèles Blender de la cidrerie, de l’observatoire et du château](batiments-v45.png)

### Parcours de référence

Sur L’Anse aux Lapins, utiliser les coordonnées de [tests/route.mjs](../tests/route.mjs). Le guide reste actif. Au tour 10, choisir l’observatoire en (0, 0). Au tour 15, choisir le château en (−1, 1). Au tour 25, choisir la cidrerie en (0, 2). Après 27 poses, ce parcours donne 136 points sans fusion ou 151 avec les trois. Sur Le Gué des Roches, le deuxième scénario de [tests/fusions.mjs](../tests/fusions.mjs) ouvre la cidrerie à la toute dernière pose.

### Vérifications

- Node.js 24 · Les cinq scripts de progression, fusions, sentiers, bras de mer et navigation passent. Cela couvre les 100 poses, les trois souvenirs, l’import V4.4.1, le refus d’un fichier altéré, les doublons, les choix du dernier tour et les trajectoires avec récifs simulés.
- Chromium et WebGL logiciel · Sur écran simulé de 390 × 740, les trois suivis de Faune sont vérifiés de jour et de nuit, avec glissement pour rendre la main et modification de la côte entre deux observations. Les captures WebGL sont prises de jour.
- Carnet · À 360 × 740, les trois confirmations tactiles sont vérifiées avec rendu WebGL, puis rechargement, bilan à 151 points et consultation du château dans le souvenir sans possibilité de le reconstruire.
- Ouverture · Déroulement normal, passage rapide, mouvements réduits et message d’erreur vérifiés.
- Reprise · Le test de mise à jour a mis en évidence une réécriture du JSON V4.4.1 à l’ouverture. Corrigé pour différer cette écriture au premier changement.

- Mise à jour locale depuis V4.4.1 · Réutilisation des sons, première installation, boutons, détection de version identique, refus de contenu incomplet et reprise hors ligne avec le fichier initial intact vérifiés après correction.
- Campagne · Le scénario des trois îles a détecté un appui ignoré au centre exact d’un hexagone. Après ajout d’un test de position sur le plan de la grille, le parcours passe avec les transitions, le bilan et le survol.
- Écrans simulés · Gestes tactiles, aperçu, pose, audio hors ligne et heure de reprise vérifiés. Contrôles de dimensions à 360 × 740, 393 × 852, 812 × 393 et 1280 × 790.
- Laboratoire · Le test d’ambiance a relevé un décalage entre l’heure réinitialisée et la valeur du curseur, déjà présent sur V4.4.1. Le réglage reprend désormais l’heure par défaut de chaque page (8 h en campagne, 9 h au laboratoire). Le test ciblé passe après correction.

- Brume estivale · Le contrôle de 5 h 42 attendait une intensité supérieure à celle prévue à cette heure. Le test vérifie maintenant un écart avec 13 h supérieur à 0,20 à 5 h 42 et à 0,22 au pic de 6 h 12. Le calcul du jeu est inchangé.
- Suite navigateur · 15 scénarios sur 17 sont passés lors de l’exécution groupée. Les deux autres, ambiance et matières, sont passés en relance ciblée après correction. Le survol du chapitre est testé sans rendu dans le scénario de campagne. Le rendu WebGL est testé séparément.

### Essais sur téléphone après publication

Sur un téléphone physique, mesurer la fluidité sur Les Trois Prés sous la pluie, tester le carnet en cours de partie et pendant la dernière pose, puis contrôler le survol et la carte postale avec les bâtiments. Vérifier la lisibilité des trajets en vue générale et l’équilibre des points.

### Captures du jeu

| Carnet | Cidrerie | Observatoire | Château |
| --- | --- | --- | --- |
| ![Carnet](carnet.png) | ![Cidrerie](cider.png) | ![Observatoire](observatory.png) | ![Château](castle.png) |

| Baleine | Dauphins | Voilier |
| --- | --- | --- |
| ![Souffle de la baleine](Baleine.png) | ![Groupe de dauphins](Dauphins.png) | ![Voilier](Voilier.png) |
