# Carnet de développement · Cent Saisons 2

## Publication des versions

À partir de la V4.5, publier chaque nouvelle version du jeu sur [GitHub Pages](https://madec01.github.io/cent-saisons-2/) après les contrôles, puis communiquer le lien à Martin pour ses essais sur téléphone. Vérifier la version affichée et le cache hors connexion sur le site public. Conserver cette procédure sauf consigne contraire de Martin.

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
