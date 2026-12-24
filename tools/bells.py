"""Extraits CC0. Usage : python3 tools/bells.py dossier-des-mp3
Fichiers Freesound HQ nommés par numéro (voir CREDITS.md).
Les deux effets de bois et d'éternuement viennent de la V4.19.2.
"""
import json
from pathlib import Path
import subprocess as sp
import sys
import numpy as np
from scipy.ndimage import uniform_filter1d

source = Path(sys.argv[1])
root = Path(__file__).resolve().parents[1]
audio = root/'assets/audio'
credits = audio/'sfx/credits.json'
clips = json.loads(credits.read_text())
rate = 24000
recordings = {
    353233: ('Sojan', 'Ship Bell Single Ring'),
    582523: ('gsparrysound', '6 Bell Ring.WAV'),
    582517: ('gsparrysound', 'Bright Bell.WAV'),
    459402: ('SamuelGremaud', 'CHIMES (KOSHI) - 1'),
    459403: ('SamuelGremaud', 'CHIMES (KOSHI) - 2'),
    583947: ('Fenodyrie', 'Bell rings timidly.wav'),
    565909: ('Fenodyrie', 'keys jingling.wav'),
    749880: ('Beussa', 'Page turned'),
}


def take(number, start, duration, high, low=180):
    # Le filtre s'applique avant la mise à niveau. Garder la vitesse du micro.
    if isinstance(number, str):
        data = sp.check_output(['git', 'show', '4c173ba:assets/audio/sfx/brinde_'+number+'.mp3'], cwd=root)
        path = 'pipe:0'
    else:
        data = None
        path = number if isinstance(number, Path) else source/f'{number}.mp3'
    raw = sp.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-ss', str(start),
                           '-t', str(duration), '-ac', '1', '-ar', str(rate),
                           '-af', f'highpass=f={low},lowpass=f={high}', '-f', 'f32le', '-'], input=data)
    x = np.frombuffer(raw, '<f4').astype(float)
    assert abs(len(x)-round(rate*duration)) < 48, (number, len(x)/rate)
    return x


def fade(x, attack, tail):
    a, b = round(attack*rate), round(tail*rate)
    x[:a] *= np.sin(np.linspace(0, np.pi/2, a))**2
    x[-b:] *= np.cos(np.linspace(0, np.pi/2, b))**2
    return x


def level(x, db, window=.075):
    loud = np.sqrt(uniform_filter1d(x*x, round(rate*window)).max())
    return x * min(10**(db/20)/loud, .81/np.abs(x).max())


def write(file, x):
    codec = ['-c:a', 'libvorbis', '-q:a', '4'] if file.endswith('.ogg') else ['-b:a', '80k']
    sp.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1',
            '-i', '-', *codec, str(audio/file)], input=x.astype('<f4').tobytes(), check=True)
    print(file, round(len(x)/rate, 3), round(20*np.log10(x.std()), 1), 'dB RMS')


def effect(name, number, start, duration, high, tail, db, note):
    x = level(fade(take(number, start, duration, high), .014, tail), db)
    if name == 'brinde_key':
        sneeze = level(fade(take('key', .23, .57, 2750), .065, .04), -16)
        x = np.concatenate([x, sneeze])
    if name == 'brinde_house':
        steps = level(fade(take('house', .23, .59, 315, 80), .02, .055), -15)
        x = np.concatenate([steps, x])
    file = 'sfx/'+name+('.mp3' if name.startswith('brinde_') else '.ogg')
    write(file, x)
    author, title = recordings[number]
    clips[name] = dict(file=file, duration=round(len(x)/rate, 3), loop=False,
                       source=title, author=author, license='CC0 1.0', packs=['freesound'],
                       url=f'https://freesound.org/people/{author}/sounds/{number}/', note=note)
    if name in ('brinde_key', 'brinde_house'):
        clips[name]['additional'] = 'Cent Saisons 2, V4.19.2 (MIT)'


effect('point_1', 582517, .226, .87, 1900, .48, -17, 'petite cloche ancienne')
effect('point_2', 459402, 1.47, 1.05, 1600, .58, -17, 'carillon à vent')
effect('point_3', 583947, 3.44, 1.13, 1850, .65, -17, 'petite cloche de bronze')
effect('point_4', 459402, 3.88, 1.29, 1800, .74, -17, 'carillon à vent')
effect('point_5', 582523, 2.62, 1.54, 2200, .95, -17, 'dernier coup de la cloche de bord')
effect('region_close', 459403, 11.88, 1.30, 2000, .52, -15, 'région fermée')
effect('region_big', 459402, 9.02, 3.96, 2000, 1.4, -15, 'grande région')
effect('fauna_arrive', 583947, .22, 1.13, 1900, .75, -18, 'arrivée d’un animal')
effect('brinde_bell', 353233, .075, 1.93, 2300, .92, -15, 'cloche du petit mousse')
effect('brinde_chime', 582523, .43, 4.9, 2500, 1.45, -15, 'pose du carillon des brumes')
effect('brinde_seed', 459403, 10.64, 2.32, 2150, .86, -16, 'graine')
effect('brinde_reveal', 459403, 2.27, 3.99, 2150, 1.3, -16, 'découverte')
effect('brinde_shelve', 749880, 0, .66, 5400, .08, -16, 'retour au Livre')
effect('brinde_key', 565909, .54, .55, 3900, .13, -17, 'clé et éternuement de Brindelune')
effect('brinde_house', 459402, 11.06, 1.99, 2050, .95, -16, 'pas de bois et carillon à vent')
credits.write_text(json.dumps(clips, ensure_ascii=False, indent=2)+'\n')

# Modérer les rafales, en préservant les silences du carillon.
chimes = take(222893, 43.8, 31.1, 3500)
envelope = np.sqrt(np.maximum(0, uniform_filter1d(chimes**2, rate)))
chimes /= np.sqrt(1 + (envelope/chimes.std())**2)
write('soundtrack/carillon.mp3', level(fade(chimes, .55, 1.9), -17, .35))
herd = take(162666, 3, 42, 4000, 200)
write('soundtrack/herd.mp3', level(fade(herd, .7, 1.3), -18, .35))

# La place reste calme après les quelques coups du clocher.
square = level(take(audio/'soundtrack/birds.mp3', 0, 36, 6700), -22, .35)
for offset, start in [(1, 32), (21, 43)]:
    voices = take(648483, start, 12, 1950, 190)
    square[offset*rate:(offset+12)*rate] += level(fade(voices, 3, 4), -26, .35)
tower = take(611469, 0, 12, 1400, 130)
square[:len(tower)] += level(fade(tower, .5, 2.45), -19, .35)
write('soundtrack/village.mp3', level(fade(square, .6, 1.05), -16, .35))
