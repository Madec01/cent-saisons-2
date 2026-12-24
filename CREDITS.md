# Sources et licences

Le code reprend le laboratoire Cent Saisons et les modules du jeu [Madec01/claude](https://github.com/Madec01/claude/tree/graphismes/canvas-saisons). Voir la [licence MIT](LICENSE) des contributeurs de Feux de Brume.

Le dépôt contient [Three.js](https://threejs.org/) r170 sous [licence MIT](vendor/LICENSE-three.txt). Le kit Blender et les modèles GLB du labo sont dans le dossier `kit`. Le moteur combine les géométries exportées avec les modèles procéduraux de la scène.

## Carte retrouvée

Les noms emploient [Italianno](https://github.com/googlefonts/italianno) sous [SIL Open Font License 1.1](assets/atlas/OFL.txt). Le fond de papier et les anciens relevés de la carte fictive ont été générés avec OpenAI ImageGen. Les côtes et les signes de terrain sont tracés par le jeu selon les sauvegardes. La région et le voyage sont rendus avec Three.js et les modèles du jeu.

## Son

[Le vent dans les haubans](assets/audio/soundtrack/nord.mp3) et [Par-delà les brumes](assets/audio/soundtrack/opale.mp3) sont les thèmes régionaux originaux de la V4.14.0. Génération avec OpenAI Sound, ajustement des niveaux, fondu de fin et encodage MP3 avec FFmpeg.

[Le grand large](assets/audio/soundtrack/large.mp3) est le thème instrumental original de la traversée, généré avec OpenAI Sound et encodé en MP3 avec FFmpeg.

Le frottement de plume (`plume.ogg`) est un bruitage généré avec OpenAI Sound, ajusté en volume et encodé en mono avec FFmpeg.

Les sept effets de Brindelune (`brinde_*.mp3`) sont des créations originales synthétisées sans échantillons externes avec [tools/brindelune-sounds.py](tools/brindelune-sounds.py), sous la licence du dépôt. Le script utilise NumPy, SciPy et FFmpeg. Il recrée le bruit de page, les trois signatures des objets, la phrase musicale de collecte, le retour dans le Livre et les quatre pas de la maison suivis de la réponse des étoiles.

Les trois prises de son suivantes sont disponibles sur Freesound sous [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Les extraits ont été filtrés, ajustés en volume et montés en boucle avec [tools/field-recordings.py](tools/field-recordings.py), à partir des aperçus MP3 haute qualité.

| Ambiance | Enregistrement | Auteur |
| --- | --- | --- |
| Hameau, clocher et oiseaux | [faraway angelus with spring birds](https://freesound.org/people/bruno.auzet/sounds/720436/) | bruno.auzet |
| Hameau, voix lointaines | [CROWD village square.wav](https://freesound.org/people/nicoproson/sounds/648483/) | nicoproson |
| Lacs et étangs | [Gentle lapping lake water waves cottage 24 96 180721.wav](https://freesound.org/people/TRP/sounds/573163/) | TRP |

Les clochettes du troupeau (`herd.mp3`) sont synthétisées sans échantillons externes par [tools/village-sounds.py](tools/village-sounds.py). L’ancienne piste de village synthétique est conservée uniquement pour comparaison dans les captures du script. Les outils de préparation sonore utilisent Python 3, NumPy, SciPy et FFmpeg.

### Le retour des hirondelles · V4.8.6 et V4.9.1

[Le retour des hirondelles](assets/audio/soundtrack/survol.mp3) est une composition instrumentale originale pour le survol final. Harpe, piano droit, clarinette, flûte, cordes et glockenspiel proviennent des échantillons de [Versilian Studios Chamber Orchestra 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), sous [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). La V4.9.1 ajoute une pulsation de cordes pincées, des réponses entre les bois et une remontée de harpe à l’aube. Arrangement, spatialisation et réverbération réalisés avec Python, NumPy et SciPy. Encodage MP3 avec FFmpeg.

### Les airs de l’île · V4.7

Les douze nouvelles compositions instrumentales ont été générées et prolongées avec Sound (IA) pour Cent Saisons 2. Les prises ont été assemblées et équilibrées, avec une légère réverbération sur certains instruments. Les titres et durées figurent dans [le catalogue](assets/audio/soundtrack/credits.json).

| Saison | Compositions |
| --- | --- |
| Printemps | Le jardin s’éveille · Les pousses vagabondes · Gouttes sur la mousse |
| Été | À l’ombre du figuier · La barque bleue · Le bal des lucioles |
| Automne | La dernière feuille · Le chemin des pommes · La lampe au grenier |
| Hiver | Pas dans la neige · Sous la glace · La veillée |

Deux extraits d’OpenGameArt sont publiés sous [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Le niveau a été ajusté et un fondu ajouté en fin de morceau.

- P4 · [Peaceful Theme](https://opengameart.org/content/peaceful-theme) de pebonius, 2 min 19.
- A4 · [Sunset Plains](https://opengameart.org/content/sunset-plains) de Yoiyami, 2 min 42.

### Enregistrements historiques

Les autres pistes proviennent du dossier `assets/audio` du jeu initial. Le dépôt conserve les originaux OGG et les conversions MP3 des musiques et ambiances. Le montage vidéo utilise un extrait de *Morning* de [Kevin MacLeod](https://incompetech.com/) avec des extraits d’ambiances, un réglage des niveaux et des fondus. Les effets de points et de région utilisent des notes échantillonnées de FluidR3 de Frank Wen, assemblées et mixées pour le jeu.

Les licences applicables sont [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) et [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Les fichiers de crédits conservent les attributions et les noms des sources.

### [Musiques et ambiances](assets/audio/soundtrack/credits.json)

| Piste | Source | Auteur | Licence |
| --- | --- | --- | --- |
| spring | Morning | Kevin MacLeod | CC BY 4.0 |
| birds | Forest quiet atmosphere with some birds | felix.blume | CC0 1.0 |
| summer | Kalimba Relaxation Music | Kevin MacLeod | CC BY 4.0 |
| autumn | Evening | Kevin MacLeod | CC BY 4.0 |
| winter | Gymnopedie No 1 | Kevin MacLeod | CC BY 4.0 |
| stream | Relaxing River Sound | IceVFX | CC0 1.0 |
| sea | Crashing Waves - Pacific Ocean | SecureSubset | CC0 1.0 |
| wind | Wind on bushes with muffled gust of wind, twig branch, close to desert ground | felix.blume | CC0 1.0 |
| rain | Soft rain on a tile roof | richwise | CC0 1.0 |
| crickets | Crickets (close recording) | felix.blume | CC0 1.0 |
| harbour | Gulls on the harbor | Joseph Sardin (BigSoundBank) | CC0 1.0 |
| winter_air | Wind on bushes with muffled gust of wind, twig branch, close to desert ground | felix.blume | CC0 1.0 |

### [Effets sonores](assets/audio/sfx/credits.json)

| Piste | Source | Auteur | Licence |
| --- | --- | --- | --- |
| tile_place_1 | impactWood_medium_000.ogg | Kenney | CC0 1.0 |
| tile_place_2 | impactWood_medium_001.ogg | Kenney | CC0 1.0 |
| tile_place_3 | impactWood_medium_002.ogg + wooden_03.ogg | Kenney + rubberduck | CC0 1.0 |
| tile_place_4 | impactWood_medium_003.ogg + wooden_02.ogg | Kenney + rubberduck | CC0 1.0 |
| tile_bounce | impactWood_light_000.ogg + impactWood_light_003.ogg | Kenney | CC0 1.0 |
| point_1 | glockenspiel C5 + celesta C5 | Frank Wen | CC BY 3.0 |
| point_2 | glockenspiel D5 + celesta D5 | Frank Wen | CC BY 3.0 |
| point_3 | glockenspiel E5 + celesta E5 | Frank Wen | CC BY 3.0 |
| point_4 | glockenspiel G5 + celesta G5 | Frank Wen | CC BY 3.0 |
| point_5 | glockenspiel A5 + celesta A5 | Frank Wen | CC BY 3.0 |
| point_bad | marimba C3 + marimba G2 | Frank Wen | CC BY 3.0 |
| region_close | orchestral_harp C4/E4/G4 + glockenspiel C6 | Frank Wen | CC BY 3.0 |
| region_big | orchestral_harp C3/G3/E4/B4/D5 + tubular_bells C5 + glockenspiel E6 | Frank Wen | CC BY 3.0 |
| fauna_arrive | plop_02.ogg + glockenspiel A5/E6 | rubberduck + Frank Wen | CC0 1.0 + CC BY 3.0 |
| season_sweep | wind.ogg | felix.blume | CC0 1.0 |
| fauna_leave | plop_02.ogg + plop_01.ogg | rubberduck | CC0 1.0 |
