# Cent Saisons 2 · Contrôles de la V5.0

## Parcours comparés

Le jeu complet couvre quatre archipels et dix-huit îles. La démo s’arrête à Encremer, septième île. Aucun des deux parcours ne demande d’étoile pour continuer.

Sur la même suite de graines, le test `node tests/playtest.mjs` examine tous les emplacements pour les stratégies Points et Récit. Il en choisit un au hasard pour le témoin. Après 840 poses par parcours, le test exporte puis réimporte les souvenirs et les cachets. Les résultats restent identiques à ceux du commit 7a3b267.

| Parcours | Étoiles sur 54 | Objets sur 54 | Vœux sur 54 | Cachets |
| --- | ---: | ---: | ---: | ---: |
| Hasard | 13 | 48 | 45 | 26 |
| Points | 49 | 45 | 47 | 30 |
| Récit | 47 | 52 | 48 | 28 |

## Six intentions de jeu

Le second protocole utilise un choix limité. À chaque tour, il tire au sort deux emplacements légaux et garde le meilleur selon l’intention. Le témoin en choisit un seul. Le mode mixte pondère gain immédiat, vœux, indices et harmonie. Chaque ligne donne la moyenne de cent campagnes complètes, sans réserve ni pouvoirs, avec les suites pseudo-aléatoires 1 à 100. L’harmonie moyenne porte sur les îles 4 à 18. Les objets comptent les découvertes du conte, indépendamment de la résolution manuelle des coffres.

| Intention | Étoiles sur 54 | Objets sur 54 | Vœux sur 54 | Harmonie en % |
| --- | ---: | ---: | ---: | ---: |
| Hasard | 15,8 | 48,0 | 44,8 | 29,6 |
| Points | 27,3 | 48,8 | 46,0 | 44,9 |
| Harmonie | 25,7 | 48,0 | 45,2 | 48,2 |
| Récit | 27,1 | 51,7 | 46,7 | 44,5 |
| Vœux | 27,2 | 48,8 | 49,7 | 44,1 |
| Mixte | 27,1 | 51,4 | 49,6 | 46,2 |

La priorité aux indices donne le plus de découvertes. Chercher les points donne davantage d’étoiles que privilégier l’harmonie. Le tirage limité explique en partie l’écart avec le premier tableau. Ces chiffres décrivent le moteur et ces stratégies, sans prédire les choix d’un joueur humain.

Pour reproduire les 504 000 poses depuis la racine du dépôt, exécuter la boucle suivante. Le calcul peut prendre plusieurs dizaines de minutes.

```sh
for intention in hasard points harmonie récit vœux mixte
do
  node tools/voyages.mjs "$intention" 1 100
done
```

## Vérifications automatisées

Les 74 scripts JavaScript ont réussi au cours de cette consolidation, y compris les contrôles de la démo générée et de la copie de secours. Les essais du tutoriel couvrent 50 leçons et 17 274 aperçus. Les deux éditions ont été installées dans le même profil Chromium sur un serveur local. Après coupure du réseau, leurs pages, styles et modules de campagne et de photographie sont restés accessibles avec leurs deux clés de stockage distinctes.

## Expérience sur petit écran

Sur le même plateau de contrôle de 46 terres à Brindelune, la vue Horizon en 390 × 690 est prise au second rendu juste après le changement de lumière. Le nombre de triangles passe de 367 641 à 330 767 à 13 h et de 359 041 à 322 287 à 23 h. Les rendus qui recalculent les ombres sont plus coûteux et ne sont pas inclus.

- Sous Chromium avec rendu logiciel, les contrôles tactiles de promenade couvrent la reprise de la vue initiale, les gestes, la rotation de l’écran, la réduction des mouvements et Célestève terminée.
- Sur 320 × 568, les essais couvrent le format carré en PNG, la carte postale en JPEG, la pause, la fermeture du cadre et la restitution des marqueurs. Le refus puis l’acceptation d’une restauration locale ont été vérifiés indépendamment.
- Au large, le voilier allégé compte 724 triangles, contre 4 566 à proximité. Ce décompte concerne uniquement le modèle du voilier.
- Le diagnostic dans Journal de bord → Développeur utilise des copies temporaires. Relever les huit scènes avec le même téléphone et le même réglage de qualité. Comparer les intervalles pendant la pose, l’orage et le passage de saison, puis recommencer après un quart d’heure pour détecter la chauffe.
- Les essais logiciels ne permettent pas de garantir 30 images par seconde sur Galaxy, de chiffrer l’autonomie ou de juger la spatialisation au casque. Les contrôles des sols confirment la géométrie et les couleurs, sans amélioration mesurée du temps de pose.

## Sauvegarde et compatibilité

La clé principale et le format JSON de la campagne sont inchangés. Quand le stockage le permet, une seule copie locale conserve l’état validé à l’ouverture, dès la première écriture différente. Un import valide conserve à la place l’état précédent. Une partie illisible reste protégée contre les écritures automatiques. Si le quota est atteint, la sauvegarde principale a priorité. La copie locale peut alors être supprimée. Le jeu et la démo emploient des clés distinctes.

## Avant la cinquième région

Exécuter `node tools/check-region.mjs` et `node tools/check-region.mjs demo`. Les contrôles relient livres, îles, guides, faune, énigmes, journal et progression à zéro étoile. Les numéros 19 à 25 restent hors du jeu public.

1. Définir les sept îles et la règle légendaire, puis vérifier la correspondance entre les emplacements historiques de `src/data/campaign.js`, les livres et les identifiants de `regions.js`. Les données historiques du premier jeu ne suffisent pas à publier une région.
2. Prévoir la progression sans étoiles au-delà de la quatrième région dans `gateOpen`. Remplacer les hypothèses « à partir de 13 » par un test de région pour le vocabulaire, les reliefs et les matériaux des Gorges.
3. Vérifier les sept arrivées et les reprises depuis l’atlas, les trois fins de chaque livre, la règle de déblocage, le tutoriel, les observations et les scènes de développement. Étendre les contrôles des graines voyageuses sans changer les résultats des souvenirs.
4. Reconstruire la démo et vérifier qu’elle reste limitée à deux archipels, que ses fichiers hors ligne ne contiennent pas le nouvel archipel et que ses exportations ouvrent toujours le jeu complet.
