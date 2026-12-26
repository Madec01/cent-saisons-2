"""Montages à partir de prises CC0. Python 3, NumPy, SciPy, SoundFile, FFmpeg.
python tools/foley.py dossier
Dossier = aperçus Freesound HQ (numéro.mp3), tree_creak_0.ogg et fichiers
impactwoodNN.mp3.flac décompressés de l'archive Independent.nu. Voir CREDITS.md.
"""
from functools import lru_cache
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from scipy import signal
from scipy.ndimage import uniform_filter1d
import soundfile as sf

raw = Path(sys.argv[1])
assets = Path(__file__).resolve().parents[1]/'assets'
credits = assets/'audio/sfx/credits.json'
clips = json.loads(credits.read_text())
rate = 24000

# Le registre des prises est aussi utilisé pour les crédits des effets composés.
sources = {
    223049: ('ProductionNow', 'Drips.wav'),
    50623: ('vibe_crc', 'water_splash_10shots.wav'),
    637547: ('kyles', 'foliage leaves rustle brush movement.flac'),
    444213: ('GirlWithSoundRecorder', 'Autumn Leaves'),
    536770: ('doctorphil', 'Footsteps on a wooden floor.wav'),
    367050: ('TheBuilder15', 'Footsteps with floor creak'),
    360632: ('Pfannkuchn', 'Calm wind at a marina, rattling at masts and rigging of the yachts.'),
    189524: ('tinga', 'Turdus_merula_00.wav'),
    189549: ('tinga', 'Turdus_merula_19.wav'),
    444479: ('parkersenk', 'Writing with Pencil on Paper'),
    485954: ('aunrea', 'Book Page Flip'),
    565909: ('Fenodyrie', 'keys jingling.wav'),
    205576: ('lucyve', 'bunny sneeze'),
    459402: ('SamuelGremaud', 'CHIMES (KOSHI) - 1'),
    557142: ('CUMCHB6652', 'Handbell F3 - Rung.mp3'),
    583947: ('Fenodyrie', 'Bell rings timidly.wav'),
    350616: ('RP1312', '2016.07.22 Bell Single 01.wav'),
}
wood = 'https://opengameart.org/content/35-wooden-crackshitsdestructions'
tree = 'https://opengameart.org/content/tree-creaking'


def reference(key):
    if key == 'tree':
        return 'Department64 / AntumDeluge', 'Tree Creaking', tree
    if isinstance(key, int) and key < 16:
        return 'Independent.nu', f'impactwood{key:02}.mp3.flac', wood
    author, title = sources[key]
    return author, title, f'https://freesound.org/people/{author}/sounds/{key}/'


def frames(t):
    return round(rate*t)


@lru_cache(maxsize=12)
def samples(key):
    if key == 'tree':
        path = raw/'tree_creak_0.ogg'
    elif isinstance(key, str):
        path = assets/'audio/soundtrack'/(key+'.mp3')
    elif key < 16:
        path = raw/reference(key)[1]
    else:
        path = raw/f'{key}.mp3'
    x, hz = sf.read(path, always_2d=True)
    return signal.resample_poly(x.mean(axis=1), rate, hz)


def fade(x, attack, tail):
    a, b = frames(attack), frames(tail)
    x[:a] *= np.sin(np.linspace(0, np.pi/2, a))**2
    x[-b:] *= np.cos(np.linspace(0, np.pi/2, b))**2
    return x


def take(key, start, length, db, lo=130, hi=4900, attack=.009, tail=.08):
    # Mesurer le passage le plus fort sur 65 ms plutôt que les silences autour.
    x = samples(key)[frames(start):frames(start)+frames(length)]
    assert len(x) == frames(length), (key, start, length)
    x = signal.sosfilt(signal.butter(2, [lo, hi], 'bandpass', fs=rate, output='sos'), x)
    fade(x, attack, tail)
    rms = np.sqrt(uniform_filter1d(x*x, frames(.065)).max())
    return x*(10**(db/20)/rms)


def mix(length, *layers):
    y = np.zeros(frames(length))
    for at, x in layers:
        i = frames(at)
        y[i:i+len(x)] += x
    return y


def write(path, x):
    x = x/max(1, abs(x).max()/.69)
    codec = ['-c:a', 'libvorbis', '-q:a', '5'] if path.suffix == '.ogg' else ['-b:a', '96k']
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(rate),
                    '-ac', '1', '-i', '-', *codec, str(path)], input=x.astype('<f4').tobytes(), check=True)


def effect(key, ids, note, x):
    # Les variantes occupent des plages égales d'un seul fichier, séparées
    # par un silence court. Aucune variation artificielle de hauteur en jeu.
    count = 1
    if isinstance(x, list):
        count = len(x)
        assert len(set(map(len, x))) == 1
        x = np.concatenate(x)
    file = clips.get(key, {}).get('file', f'sfx/{key}.mp3')
    write(assets/'audio'/file, x)
    refs = [reference(i) for i in ids]
    author, title, url = refs[0]
    entry = dict(file=file, duration=len(x)/rate, loop=False, source=title, author=author,
                 license='CC0 1.0', url=url, note=note)
    if count > 1:
        entry['variants'] = count
    if len(refs) > 1:
        entry['additional'] = [dict(author=a, source=t, url=u) for a, t, u in refs[1:]]
    clips[key] = entry


# Eau peu profonde, gouttes dans l'eau et pierres de différents poids.
effect('shoal', [223049], 'Petites gouttes sur le haut-fond',
       [take(223049, t, .31, -22, 240, 3500) for t in (.59, 1.36, 29.57)])
effect('seed_drop', [50623], 'Contact de la graine avec la mer',
       [take(50623, t, .33, -21, 130, 3800) for t in (.10, 5.41, 7.21)])
effect('seed_leaf', [637547], 'Ouverture de la pousse',
       [take(637547, t, .32, -21, 550, 6300, .032, .12) for t in (20.24, 26.1, 35.36)])
effect('sail', [360632, 50623], 'Départ du bateau, gréement et eau',
       mix(1.63, (0, take(360632, 15.58, 1.63, -23, 250, 5100, .08, .68)),
           (.09, take(50623, 12, .68, -24))))
effect('rise', [50623, 637547], 'La terre sort de l’eau',
       mix(.8, (0, take(50623, 1.64, .72, -21, 110, 3400)),
           (.15, take(637547, 31.86, .65, -25, 390, 5000, .11, .26))))

# Des matières distinctes pour le contact final, le rebond et un lien défavorable.
for i, (n, start, high) in enumerate([(7,.086,2300),(10,.016,2650),(11,.048,2250),(12,.09,2000)],1):
    effect('tile_place_'+str(i), [n], 'Bois posé', take(n, start, .32, -19, 110, high, .006, .16))
effect('tile_bounce', [13], 'Petit rebond du bois', take(13, .082, .24, -23, 140, 2800))
effect('point_bad', [14, 444213], 'Lien défavorable, choc de bois mat sur les feuilles',
       mix(.54, (0, take(14, .064, .45, -19, 85, 1250, .007, .2)),
           (.084, take(444213, 22.15, .45, -25, 300, 3600, .05, .24))))
effect('fauna_leave', [444213], 'Deux pas dans les feuilles mortes',
       mix(.79, (0, take(444213, 32.39, .38, -20)), (.34, take(444213, 32.89, .45, -24))))
effect('plume', [444479], 'Tracé de l’île au crayon sur le papier',
       mix(3.2, (0, take(444479, 7.99, 1.16, -25, 500, 6100, .03, .14)),
           (1.22, take(444479, 20.99, 1.98, -26, 500, 6100, .04, .35))))
effect('brinde_page', [485954], 'Nouveau chapitre, page de livre de poche',
       [take(485954, t, .91, -17, 200, 5400, .027, .18) for t in (22.17, 9.37, 29.05)])
bird = take(189549, 0, 1.32, -23, 700, 5100, .014, .19)
effect('brinde_bird', [189549, 189524], 'Réponse du merle',
       [bird, take(189524, 0, 1.32, -23, 700, 5100, .014, .19)])
sneeze = take(205576, .32, .76, -18, 245, 5900)
effect('brinde_sneeze', [205576], 'Éternuement de la cheminée', sneeze)
effect('brinde_key', [565909, 205576], 'La clé qui éternue',
       mix(1.11, (0, take(565909, .54, .49, -19, 220, 4900)), (.35, sneeze)))
hinge = take(367050, .52, .78, -18, 115, 3700, .007, .12)
effect('brinde_chest', [367050, 565909], 'Fermoir et couvercle du coffre',
       mix(.97, (0, take(565909, 3.75, .24, -21)), (.19, hinge)))
effect('brinde_shutter', [367050, 189549], 'Le volet et le merle',
       mix(1.8, (0, hinge), (.48, bird)))
steps = [(at, take(536770, t, .24, -21, 90, 2800)) for at, t in
         [(0, 11.18), (.165, 11.71), (.36, 29.46), (.52, 30.02)]]
effect('brinde_house', [459402, 536770], 'Quatre pas sur le plancher et carillon à vent',
       mix(2.62, *steps, (.63, take(459402, 11.06, 1.99, -17, 180, 2050, .02, .95))))
# L’énigme laisse 640 ms par touche. Chaque attaque provient d’une autre cloche.
for i, (n, t, hi) in enumerate([(557142,.51,1800),(583947,3.44,2040),(350616,.16,2800)]):
    effect('brinde_tone'+str(i), [n], ['Cloche grave','Cloche claire','Cloche aiguë'][i],
           take(n, t, .63, -18-i, 130, hi, .009, .39))
credits.write_text(json.dumps(clips, ensure_ascii=False, indent=2)+'\n')

# Les ondes suivent les deux ronds de l'ouverture. Garder la musique indépendante.
write(assets/'studio/onde.mp3', mix(7,
      (.93, take(223049, .59, .43, -19, 180, 4900)),
      (1.35, take(50623, .10, .45, -24)),
      (1.43, take('lake', 4, 4.93, -31, 130, 3600, .3, 2.4))))
# Le bois soutient le réveil du Grand Arbre dans le film. Aucun craquement aux poses.
roots = mix(2, (0, take('tree', .15, 1.28, -24, 140, 2600, .065, .59)),
            (.48, take(367050, .64, .61, -29, 180, 3400, .11, .22)),
            (.57, take('tree', 1.27, 1.43, -27, 125, 2100, .09, .64)))
write(assets/'audio/storm/roots.ogg', roots)
# Le départ, l'orage et le retour. Le message garde son silence.
write(assets/'studio/greement.mp3', mix(63,
      (0, take('sea', 3, 28, -24, 100, 4400, .64, 3.7)),
      (0, take(360632, 3, 20, -27, 210, 4700, 1.3, 3)),
      (1, take('harbour', 4, 8, -31, 280, 3900, 1.3, 3)),
      (9, take('wind', 5, 20, -26, 100, 4400, 5, 3)),
      (16.7, take('rain', 2, 12, -22, 120, 6000, 4, 3.9)),
      (26, take('lake', 13, 12, -29, 100, 4200, 2, 3)),
      (27.55, roots),
      (31.08, take('tree', 2.81, 1.51, -29, 150, 3000, .22, .58)),
      (36.52, take(485954, 15.01, .94, -26, 160, 5400, .07, .28)),
      (50.23, take(485954, 9.37, .88, -27, 160, 5400, .07, .27)),
      (50.4, take('sea', 31, 12.6, -27, 100, 4800, 1.6, 3.2)),
      (51, take(360632, 26, 11.9, -30, 200, 4500, 1.2, 2.75))))
