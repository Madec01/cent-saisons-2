# Cent Saisons 2

**Labo V3.11 · La vie du bourg**

![Deux habitants en terrasse entre le phare et le marché](docs/village.jpg)

Construis une île sur un plateau de 37 cases. L’atelier libre permet de choisir ses tuiles et de régler la saison, l’heure et la météo. Dans le défi, les saisons avancent au fil des poses.

## Visiter le bourg

Lors de la première visite, la caméra s’ouvre sur **Un jour au bourg**. Pour retrouver les sept activités, sélectionne ce scénario en été, par temps clair, en journée. Ouvre **Vie → Activités**, puis touche le nom d’une scène. Si **Animer** apparaît en bas de l’écran, touche ce bouton pour lancer le mouvement.

| Activité | Détail à observer |
| --- | --- |
| La lessive | Les ourlets ondulent sous le vent, les pinces restent fixes. |
| Jeu de ballon | Deux enfants alternent les passes et les frappes du pied. |
| Sur le banc | Un habitant se repose près du marché. |
| À la terrasse | Les clients discutent et lèvent leur verre. |
| Dans la basse-cour | Les poules avancent, se retournent et picorent à des rythmes différents. |
| Livraison au marché | Le livreur dépose une cagette à côté du comptoir et repart les mains vides. |
| Les volets | Règle l’heure de 20 h 30 à 22 h 30 en été pour voir les battants se fermer, maison après maison. |

La place disponible et les bâtiments déterminent les activités du village. Les scènes extérieures s’effacent la nuit et sous une forte pluie. Le jeu de ballon et le linge sont absents en hiver. La livraison est décorative et ne modifie ni le score ni les ressources.

Fais glisser la carte pour quitter le suivi. Utilise **⌖** pour recadrer l’île ou choisis une tuile pour reprendre la construction. **Vie → Décors et vues** propose aussi des plans sur la place, le parvis et les façades.

## Lancer le jeu

Le jeu utilise WebGL 2, des modules JavaScript et des ressources locales. Depuis la racine du dépôt, lance un serveur HTTP, par exemple avec Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvre [le jeu en local](http://127.0.0.1:8000/). Le double-clic sur la page HTML ne charge pas les modules. Le jeu fonctionne aussi depuis un hébergement statique à la racine ou dans un sous-dossier. Aucune compilation ni dépendance distante n’est requise pour jouer.

Le son démarre après une interaction. Les réglages, poses et records sont enregistrés dans le navigateur, sous le préfixe `cent-saisons-2.lab.`. Les sauvegardes des anciens labos restent séparées.

## Organisation

| Chemin | Contenu |
| --- | --- |
| `index.html`, `style.css` | Interface et mise en page tactile |
| `src/main.js` | Scène 3D, modèles procéduraux, interface, météo et son |
| `src/village/daily.js` | Placement et animation des sept scènes du bourg |
| `src/game/`, `src/data/`, `src/core/` | Plateau, règles, faune, saisons, chemins, rivières, données et calculs |
| `assets/models/`, `assets/audio/` | Géométries, musiques, ambiances et bruitages |
| `kit/` | Fichier de travail Blender et modèles GLB individuels |
| `vendor/` | Three.js et sa licence |
| `tests/`, `tools/` | Contrôles et capture vidéo du moteur |

## Vérifier et filmer

Les tests et les captures utilisent Python 3 et Chromium avec Playwright. FFmpeg avec les filtres drawtext et libx264 est requis pour assembler la vidéo.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/run.py daily villages
python3 tests/run.py
python3 tests/mobile.py
python3 tools/capture.py
python3 tools/compose.py
```

Les tests logiques désactivent le dessin final. Le test `rendu`, la simulation mobile et les captures conservent le rendu WebGL. Les scripts ouvrent un serveur local temporaire. La variable facultative `CHROMIUM_PATH` désigne un navigateur déjà installé. Les captures sont produites dans `captures/`, dossier ignoré par Git.

La V3.11 conserve les règles du labo. La campagne et les modes complets du premier jeu restent à intégrer. Voir les [crédits des ressources](CREDITS.md) et la [licence du code](LICENSE).
