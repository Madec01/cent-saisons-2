# Sources et licences

Le code reprend le laboratoire Cent Saisons et les modules du jeu [Madec01/claude](https://github.com/Madec01/claude/tree/graphismes/canvas-saisons). Voir la [licence MIT](LICENSE) des contributeurs de Feux de Brume.

Le dépôt contient [Three.js](https://threejs.org/) r170 sous [licence MIT](vendor/LICENSE-three.txt). Le kit Blender et les modèles GLB du labo sont dans le dossier `kit`. Le moteur combine les géométries exportées avec les modèles procéduraux de la scène.

## Son

Les ambiances originales `village.mp3` (pas, bois frappé, cloche) et `herd.mp3` (clochettes du troupeau) sont synthétisées sans échantillons externes par [tools/village-sounds.py](tools/village-sounds.py). Pour les régénérer, utiliser Python 3, NumPy, SciPy et FFmpeg.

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
