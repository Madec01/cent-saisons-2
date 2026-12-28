# Sources et licences

Le code reprend le laboratoire Cent Saisons et les modules du jeu [Madec01/claude](https://github.com/Madec01/claude/tree/graphismes/canvas-saisons). Voir la [licence MIT](LICENSE) des contributeurs de Feux de Brume.

Le dépôt contient [Three.js](https://threejs.org/) r170 sous [licence MIT](vendor/LICENSE-three.txt). Le kit Blender et les modèles GLB du labo sont dans le dossier `kit`. Le moteur combine les géométries exportées avec les modèles procéduraux de la scène.

## Carnet du naturaliste

Les textures de la couverture et du feuillet cousu dans `assets/atlas/naturalist-*.webp` ont été générées avec OpenAI ImageGen. Les croquis animaliers de `assets/nature` ont été générés avec OpenAI ImageGen pour le jeu, dans un style de dessin à la plume et à l’aquarelle. Les noms utilisent la même écriture Italianno que la carte.

## Carte retrouvée

Les noms emploient [Italianno](https://github.com/googlefonts/italianno) sous [SIL Open Font License 1.1](assets/atlas/OFL.txt). Le fond de papier et les anciens relevés de la carte fictive ont été générés avec OpenAI ImageGen. Les côtes et les signes de terrain sont tracés par le jeu selon les sauvegardes. La région et le voyage sont rendus avec Three.js et les modèles du jeu.

## Ouverture

[MaDeC Games](assets/studio/aube.mp4) utilise le paysage du jeu et son [Arbre du Souvenir](src/campaign/memory-tree.js). Le [plan](tools/studio-shot.js) est [capturé](tools/studio-capture.py) localement avec Chromium et Playwright puis [interpolé et encodé](tools/studio-film.py) avec OpenCV et FFmpeg. Le lettrage est dessiné en SVG dans le jeu. [Studio.blend](kit/Studio.blend) conserve le modèle de la signature précédente.

## Ce dont la mer se souvient

Le jeu anime le voilier, le village flottant et le Grand Arbre avec Three.js. Le [Grand Arbre](kit/Grand-Arbre.blend) est une sculpture originale générée dans Blender avec [grand-arbre.py](tools/grand-arbre.py). Le bois, les cicatrices et le battement de la sève sont éclairés dans le moteur. Dans la vision, le visage du Grand Arbre, ses mains et les neuf graines sont dessinés en SVG et animés par [vision.js](src/campaign/vision.js). Les sous-titres utilisent Georgia ou la police à empattements du système.

Sound a généré la musique originale (*maree.mp3*). La piste d’ambiance (*greement.mp3*) associe les enregistrements de mât de Pfannkuchn, de plancher de TheBuilder15, de papier d’aunrea, d’arbre de Department64, et les pistes *sea*, *lake*, *harbour*, *wind* et *rain* créditées ci-dessous. Le mixage coupe les deux froissements de papier durant la vision. Le bruitage du don (*paume.mp3*) mêle des graines générées avec Sound à un froissement de feuilles issu de *seed_leaf* (source 637547, voir les crédits des bruitages). Le tonnerre et le don utilisent des pistes indépendantes. Les deux pistes principales sont dans [assets/studio](assets/studio/).

## Arbres du Souvenir

Le chêne, le saule argenté et le cerisier sont modélisés dans [Arbres.blend](kit/Arbres.blend) avec [arbres.py](kit/arbres.py). Le moteur anime les feuilles, les fleurs et les impulsions sur le relief.

## Les Hautes-Voiles

Les paysages et bâtiments sont modélisés dans [Hautes-Voiles.blend](kit/Hautes-Voiles.blend) avec [le générateur régional](kit/hautes-voiles.py). Le [métier et les monuments](kit/Metier.blend) sont produits avec [metier.py](kit/metier.py).

## Son

Les quatorze instrumentaux originaux des Hautes-Voiles sont générés avec OpenAI Sound, puis mixés pour le jeu et encodés en MP3 à 112 kbit/s.

| Moment | Titres |
| --- | --- |
| Atlas et voyage | Carte des cimes · Au vent des voiles |
| Printemps | Le courrier des fleurs · Papiers de soie · Le retour des grues |
| Été | Les terrasses d’eau · Le grand cerf-volant · La sieste du passeur |
| Automne | La récolte des lanternes · Deux rives · Sur le pont de cuivre |
| Hiver | Neige sur les marches · La chambre du veilleur · Le dégel des cloches |

La [signature de MaDeC Games](assets/studio/madec.mp3) et [Le premier matin](assets/studio/matin.mp3) ont été générés avec OpenAI Sound pour cette ouverture et encodés en MP3 avec FFmpeg. Le tempo de la signature a été ajusté avec le filtre Rubber Band de FFmpeg pour accompagner la croissance du chêne sans modifier la hauteur des notes. La version longue du Premier matin prolonge l’enregistrement original de 38 secondes en trois parties générées avec Sound. Les raccords et le niveau des passages orchestraux ont été ajustés au mixage.

[Le vent dans les haubans](assets/audio/soundtrack/nord.mp3) et [Par-delà les brumes](assets/audio/soundtrack/opale.mp3) sont les thèmes régionaux originaux de la V4.14.0. Génération avec OpenAI Sound, ajustement des niveaux, fondu de fin et encodage MP3 avec FFmpeg.

[Le grand large](assets/audio/soundtrack/large.mp3) est le thème instrumental original de la traversée, généré avec OpenAI Sound et encodé en MP3 avec FFmpeg.

Le [bruitage de la goutte](assets/studio/onde.mp3) réunit les prises de ProductionNow et de vibe_crc et le clapotis de TRP. La plume de l’atlas utilise un crayon sur papier enregistré par parkersenk.

Les cloches et les carillons sont des prises de son Freesound sous [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [tools/bells.py](tools/bells.py) découpe les aperçus MP3 haute qualité, filtre les graves et les aigus et ajuste les niveaux sans changer la vitesse. Les bruitages courts sont détaillés dans le tableau des effets sonores ci-dessous.

| Ambiance | Enregistrement | Auteur |
| --- | --- | --- |
| Carillon des brumes au vent | [Wind Chimes 02.wav](https://freesound.org/people/Adelantemos/sounds/222893/) | Adelantemos |
| Sonnailles du troupeau | [BreitenfeldCH120724_WA.wav](https://freesound.org/people/blaukreuz/sounds/162666/) | blaukreuz |
| Hameau, clocher | [Church Bell.wav](https://freesound.org/people/Kalomina/sounds/611469/) | Kalomina |
| Hameau, voix lointaines | [CROWD village square.wav](https://freesound.org/people/nicoproson/sounds/648483/) | nicoproson |
| Hameau, oiseaux | Forest quiet atmosphere with some birds (piste birds) | felix.blume |
| Lacs et étangs | [Gentle lapping lake water waves cottage 24 96 180721.wav](https://freesound.org/people/TRP/sounds/573163/) | TRP |

Le montage des prises de terrain est décrit dans [tools/foley.py](tools/foley.py). Les extraits sont coupés, filtrés, mis à niveau et parfois superposés. Les variantes successives sont lues à leur hauteur d’origine. Le clapotis reste préparé par [tools/field-recordings.py](tools/field-recordings.py).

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

Les autres pistes proviennent du dossier `assets/audio` du jeu initial. Le dépôt conserve les originaux OGG et les conversions MP3 des musiques et ambiances. Le montage vidéo utilise un extrait de *Morning* de [Kevin MacLeod](https://incompetech.com/) avec des extraits d’ambiances, un réglage des niveaux et des fondus.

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

### Livre des Merveilles

Les aquarelles du Livre des Merveilles et l’illustration du Grand porte-lune ont été générées pour Cent Saisons avec OpenAI. Les deux courts accords originaux *Bois* et *Rives* ont été créés avec OpenAI Sound.

### [Effets sonores](assets/audio/sfx/credits.json)

| Piste | Source | Auteur | Licence |
| --- | --- | --- | --- |
| tile_place_1 | [impactwood07.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) | Independent.nu | CC0 1.0 |
| tile_place_2 | [impactwood10.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) | Independent.nu | CC0 1.0 |
| tile_place_3 | [impactwood11.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) | Independent.nu | CC0 1.0 |
| tile_place_4 | [impactwood12.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) | Independent.nu | CC0 1.0 |
| tile_bounce | [impactwood13.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) | Independent.nu | CC0 1.0 |
| point_1 | [Bright Bell.WAV](https://freesound.org/people/gsparrysound/sounds/582517/) | gsparrysound | CC0 1.0 |
| point_2 | [CHIMES (KOSHI) - 1](https://freesound.org/people/SamuelGremaud/sounds/459402/) | SamuelGremaud | CC0 1.0 |
| point_3 | [Bell rings timidly.wav](https://freesound.org/people/Fenodyrie/sounds/583947/) | Fenodyrie | CC0 1.0 |
| point_4 | [CHIMES (KOSHI) - 1](https://freesound.org/people/SamuelGremaud/sounds/459402/) | SamuelGremaud | CC0 1.0 |
| point_5 | [6 Bell Ring.WAV](https://freesound.org/people/gsparrysound/sounds/582523/) | gsparrysound | CC0 1.0 |
| point_bad | [impactwood14.mp3.flac](https://opengameart.org/content/35-wooden-crackshitsdestructions) · [Autumn Leaves](https://freesound.org/people/GirlWithSoundRecorder/sounds/444213/) | Independent.nu · GirlWithSoundRecorder | CC0 1.0 |
| region_close | [CHIMES (KOSHI) - 2](https://freesound.org/people/SamuelGremaud/sounds/459403/) | SamuelGremaud | CC0 1.0 |
| region_big | [CHIMES (KOSHI) - 1](https://freesound.org/people/SamuelGremaud/sounds/459402/) | SamuelGremaud | CC0 1.0 |
| fauna_arrive | [Bell rings timidly.wav](https://freesound.org/people/Fenodyrie/sounds/583947/) | Fenodyrie | CC0 1.0 |
| season_sweep | wind.ogg | felix.blume | CC0 1.0 |
| fauna_leave | [Autumn Leaves](https://freesound.org/people/GirlWithSoundRecorder/sounds/444213/) | GirlWithSoundRecorder | CC0 1.0 |
| brinde_page | [Book Page Flip](https://freesound.org/people/aunrea/sounds/485954/) | aunrea | CC0 1.0 |
| brinde_key | [keys jingling.wav](https://freesound.org/people/Fenodyrie/sounds/565909/) · [bunny sneeze](https://freesound.org/people/lucyve/sounds/205576/) | Fenodyrie · lucyve | CC0 1.0 |
| brinde_shutter | [Footsteps with floor creak](https://freesound.org/people/TheBuilder15/sounds/367050/) · [Turdus_merula_19.wav](https://freesound.org/people/tinga/sounds/189549/) | TheBuilder15 · tinga | CC0 1.0 |
| brinde_seed | [CHIMES (KOSHI) - 2](https://freesound.org/people/SamuelGremaud/sounds/459403/) | SamuelGremaud | CC0 1.0 |
| brinde_find | Bois et goutte · apparition | MaDeC Games avec Sound | Création originale |
| brinde_reveal | Bois et goutte · ramassage | MaDeC Games avec Sound | Création originale |
| brinde_shelve | [Page turned](https://freesound.org/people/Beussa/sounds/749880/) | Beussa | CC0 1.0 |
| brinde_house | [CHIMES (KOSHI) - 1](https://freesound.org/people/SamuelGremaud/sounds/459402/) · [Footsteps on a wooden floor.wav](https://freesound.org/people/doctorphil/sounds/536770/) | SamuelGremaud · doctorphil | CC0 1.0 |
| plume | [Writing with Pencil on Paper](https://freesound.org/people/parkersenk/sounds/444479/) | parkersenk | CC0 1.0 |
| brinde_bell | [Ship Bell Single Ring](https://freesound.org/people/Sojan/sounds/353233/) | Sojan | CC0 1.0 |
| brinde_chime | [6 Bell Ring.WAV](https://freesound.org/people/gsparrysound/sounds/582523/) | gsparrysound | CC0 1.0 |
| shoal | [Drips.wav](https://freesound.org/people/ProductionNow/sounds/223049/) | ProductionNow | CC0 1.0 |
| seed_drop | [water_splash_10shots.wav](https://freesound.org/people/vibe_crc/sounds/50623/) | vibe_crc | CC0 1.0 |
| seed_leaf | [foliage leaves rustle brush movement.flac](https://freesound.org/people/kyles/sounds/637547/) | kyles | CC0 1.0 |
| sail | [Calm wind at a marina, rattling at masts and rigging of the yachts.](https://freesound.org/people/Pfannkuchn/sounds/360632/) · [water_splash_10shots.wav](https://freesound.org/people/vibe_crc/sounds/50623/) | Pfannkuchn · vibe_crc | CC0 1.0 |
| rise | [water_splash_10shots.wav](https://freesound.org/people/vibe_crc/sounds/50623/) · [foliage leaves rustle brush movement.flac](https://freesound.org/people/kyles/sounds/637547/) | vibe_crc · kyles | CC0 1.0 |
| brinde_bird | [Turdus_merula_19.wav](https://freesound.org/people/tinga/sounds/189549/) · [Turdus_merula_00.wav](https://freesound.org/people/tinga/sounds/189524/) | tinga | CC0 1.0 |
| brinde_sneeze | [bunny sneeze](https://freesound.org/people/lucyve/sounds/205576/) | lucyve | CC0 1.0 |
| brinde_chest | [Footsteps with floor creak](https://freesound.org/people/TheBuilder15/sounds/367050/) · [keys jingling.wav](https://freesound.org/people/Fenodyrie/sounds/565909/) | TheBuilder15 · Fenodyrie | CC0 1.0 |
| brinde_tone0 | [Handbell F3 - Rung.mp3](https://freesound.org/people/CUMCHB6652/sounds/557142/) | CUMCHB6652 | CC0 1.0 |
| brinde_tone1 | [Bell rings timidly.wav](https://freesound.org/people/Fenodyrie/sounds/583947/) | Fenodyrie | CC0 1.0 |
| brinde_tone2 | [2016.07.22 Bell Single 01.wav](https://freesound.org/people/RP1312/sounds/350616/) | RP1312 | CC0 1.0 |

## Enracinement

- **roots.ogg**, intégré au mixage du prologue, réunit [Tree Creaking](https://opengameart.org/content/tree-creaking) de [Department64](https://freesound.org/s/95262/), nettoyé par AntumDeluge, et [Footsteps with floor creak](https://freesound.org/people/TheBuilder15/sounds/367050/) de TheBuilder15. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Les poses gardent les racines silencieuses.
- **wood.ogg** provient de [35 wooden cracks/hits/destructions](https://opengameart.org/content/35-wooden-crackshitsdestructions) d’Independent.nu, archive déposée par qubodup sur OpenGameArt. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). C’est l’ancien choc du ponton, retiré de la lecture avec cette scène.

## L’orage


Six coups de tonnerre distincts issus de trois prises de son sur le terrain. Extraits raccourcis, convertis en mono, égalisés et légèrement compressés, avec fondus et normalisation pour le jeu.

- **near1.ogg** — [« Thunder, Very Close, Rain, 01.wav »](https://opengameart.org/content/thunder-very-close-rain-01) by InspectorJ ([www.jshaw.co.uk](https://www.jshaw.co.uk/)). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Extrait à 1,012 s.
- **mid1.ogg** — [Rain + Long Thunder](https://opengameart.org/content/rain-long-thunder) de WuxiaScrub. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Extrait à 21,33 s.
- **near2.ogg**, **mid2.ogg**, **far1.ogg** et **far2.ogg** — [Thunder / Lightning Ambience - Field Recording](https://opengameart.org/content/thunder-lightning-ambience-field-recording) de Gregor Quendel. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Quatre passages distincts débutant respectivement à 173,404 s, 135,02 s, 85,66 s et 73,02 s.

## Terres des Gorges

Les cinq instrumentaux de la région ont été générés avec OpenAI Sound pour Cent Saisons 2, puis normalisés et encodés en MP3 à 112 kbit/s. G0 accompagne la traversée (*Le chant du défilé*). G1 à G4 suivent les saisons (*Les amandiers*, *Sur les terrasses de safran*, *Le vent des corniches*, *Sous la pierre endormie*).

## Tampons des îles

Les gravures dans `assets/seals` ont été générées pour Cent Saisons 2 avec OpenAI Image. Le jeu simule la pression irrégulière de l’encre sur le papier.
