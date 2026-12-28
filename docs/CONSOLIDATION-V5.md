# Cent Saisons 2 · Bilan de consolidation

Les numéros du tableau servent à suivre les travaux prévus. Les publications ont regroupé ces étapes en V4.100, V4.101, V4.102, V4.103 et V5.0. Les deux correctifs suivants complètent ces lots. Les notes de chaque publication figurent dans [le carnet](CARNET.md).

| Étape | Ce que le joueur peut constater | Contrôle ou limite |
| --- | --- | --- |
| 4.100.0 | Huit scènes de diagnostic dans le mode développeur. La V5.0.2 ajoute un essai continu sur Célestève à 54 poses. | Rapport local, copie et arrêt anticipé. |
| 4.100.1 | Détail des arbres ajusté selon la distance en perspective, voilier allégé de même silhouette. | Triangles sur scène témoin dans le bilan V5.0. |
| 4.100.2 | Réemploi des sols secs, index côtier, calcul des normales par face, invalidation des portails et suppression des parcelles retirées. | Le réemploi des données reste partiel. L’eau, les chemins, les raccords et le regroupement des modèles demandent encore du travail à chaque pose. |
| 4.100.3 | Qualité automatique, mise au repos en lecture, fumée hors champ réduite. | Les longues images comptent. Autonomie et chauffe à mesurer sur téléphone. |
| 4.101.0 | Six rangs du Souffle de vie, distinction des quatre, cinq et six bons côtés. | Rang indépendant de l’ordre des bonnes associations. |
| 4.101.1 | Les douze terrains réagissent aussi quand le joueur complète leur voisinage plus tard. | Le volume et la floraison évoluent sans agrandir les maisons. |
| 4.101.2 | Les mauvais liens freinent la floraison de façon réversible. | Le niveau acquis est préservé. |
| 4.101.3 | Explications à Portécume, appui long, aperçu et fractions reportées. | La signature musicale reste réservée aux six côtés. |
| 4.101.4 | Six stratégies, cent campagnes par stratégie. | Voir [les mesures de la V5.0](CONTROLES-V5.md). Ces simulations précèdent les deux correctifs visuels. |
| 4.102.0 | Les passants saluent, font une pause ou regagnent un porche disponible à la nuit et sous l’orage. | Les marcheurs utilisent les allées reliées aux maisons. |
| 4.102.1 | Récoltes, pauses du marché et rassemblement des troupeaux. | Le temps et la saison modulent les activités. |
| 4.102.2 | Départs et retours des pêcheurs au rythme de l’archipel, reprise des paniers. | Jusqu’à deux quais animés. |
| 4.102.3 | Salutations décalées, parfois plus longues, et veillées. | Les gestes rapprochés sont limités avec les mouvements réduits et la qualité légère. |
| 4.102.4 | Au printemps, une famille de colverts peut suivre une courbe, avec un deuxième petit en gros plan. | Les petits reprennent les positions du parent. Ils ne créent aucune fiche supplémentaire. |
| 4.102.5 | Planés des oies, largeur et cap du vol selon l’archipel, regards au passage d’un phénomène céleste. | Les cinq phénomènes existants gardent leurs conditions. |
| 4.103.0 | Dessus, Relief et Horizon. Les blocs rocheux comptent dans le choix de l’angle initial. | La rotation manuelle reste libre, y compris derrière un rocher. |
| 4.103.1 | Promenade paysage, scènes de vie et retour au mouvement libre. | Les marqueurs de récolte s’effacent pendant la promenade. |
| 4.103.2 | Photo, grille, pause, formats, carte postale et haute définition. | Le coût de l’export dépend de l’appareil. |
| 4.103.3 | Voile du ciel, lune et profondeur de la ligne de mer. | Neige des Gorges et reflet du fanal affinés en V5.0.1. |
| 4.103.4 | Ambiances gauche et droite selon la caméra. | Rendu au casque à écouter sur le téléphone. |
| 4.103.5 | Aide photo, reprise du cadrage et restitution des contrôles. | Essais tactiles simulés, dont 320 × 568. |
| 5.0 | Copie de secours locale, vérification des 18 îles et des 7 îles de la démo. | La région suivante reste hors campagne. |

## Contrôles de la V5.0.2

- `node tests/shore-index.mjs` compare 9 409 recherches sur un rivage artificiel de 108 points. Les mêmes points utiles sont retrouvés dans le même ordre. Le nombre de candidats à examiner passe de 1 016 172 à 246 561. Ce chiffre ne représente pas un gain de FPS. Le même test compare 10 000 triangles avec Three.js.
- `python tests/ground-cache.py` compare les positions, les couleurs et les normales à chaque sommet sur Brindelune, Selbrune, Célestève et Rochebrune, à 19, 30, 42 et 31 poses. Le second rendu de référence désactive le réemploi, l’index côtier et le calcul spécialisé. Les quatre comparaisons sont identiques.
- `node tests/daily.mjs` contrôle les réponses des habitants, les regards, les deux canetons sur un virage et les quatre couloirs de vol. `python tests/life.py` passe les cinq phénomènes et les veillées des douze premières îles. Le test vérifie les états, la validité des matrices et les surfaces invisibles de l’aurore.
- Pour les essais Python, définir `CHROMIUM_PATH` avec le chemin du navigateur. Les rendus logiciels servent à vérifier le fonctionnement. Ils ne prédisent ni les FPS ni la température d’un Galaxy.

## Mesurer sur le téléphone

Dans le jeu complet, ouvrir **Journal de bord → Développeur**. Relever le modèle, la version du jeu, la qualité, l’orientation et le niveau de batterie. Garder la luminosité identique pour les deux essais.

1. Lancer **Diagnostic automatique · 8 scènes** et copier les mesures.
2. Lancer **Grande île · 5 minutes de fluidité**. Laisser le jeu au premier plan, sans déplacer la caméra. L’action **Arrêter** reste disponible. Comparer les minutes 1 et 5, en tenant compte des changements de qualité. Une baisse de fluidité peut avoir plusieurs causes.
3. Après quinze minutes de jeu ordinaire, refaire les huit scènes. Noter les saccades visibles, la chaleur ressentie et le niveau de batterie. Aucune température matérielle n’est accessible depuis le jeu.

Pour les retours de découverte, utiliser [Trois regards sur Brindelune](ESSAI-DEMO.html) sans expliquer les commandes au préalable.

## Résultats avant publication

Les 75 scripts JavaScript sont passés, dont le contrôle de la démo générée. Les trois parcours de 840 poses reproduisent les totaux de la V5.0. Les deux éditions ont chargé leurs modules hors connexion avec leurs clés de sauvegarde respectives.

Le diagnostic continu sous Chromium avec rendu logiciel a rempli les cinq lignes, basculé d’Équilibré à Léger et laissé la sauvegarde intacte. La machine de test exécutait aussi les contrôles de campagne. Elle a produit des intervalles de plusieurs secondes. Après ce premier essai, le rapport a été corrigé pour indiquer « moins de 1 » au lieu de zéro et compter le temps des images très longues au premier plan. Le scénario de 68 540 ms est couvert par le test automatisé. Ces données ne constituent pas une mesure de la chauffe ou de la vitesse sur mobile.
