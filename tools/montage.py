"""Montage des prises de tools/film.py. Les pauses de lecture sont conservées."""
from pathlib import Path
import os,subprocess,sys
dest=Path(sys.argv[1] if len(sys.argv)>1 else 'captures/Campagne-V4.0.mp4').resolve()
os.chdir(Path(__file__).resolve().parents[1])
frames=Path('captures/chapter')
assert all((frames/f'{i:03}.jpg').exists() for i in range(237))
duration=237/12
args=['ffmpeg','-v','error','-y','-framerate','12','-i','captures/chapter/%03d.jpg']
mix=[]
def add(f,when,level,length):
 index=len(mix)+1
 args.extend(['-i','assets/audio/'+f])
 opts=f'volume={level},atrim=duration={length},afade=t=out:st={length*.92}:d={length*.08}'
 mix.append(f'[{index}:a]{opts},adelay={round(1000*when)}:all=1[t{index}]')
add('soundtrack/spring.mp3',0,.33,duration)
add('soundtrack/birds.mp3',.1,.04,9)
add('soundtrack/sea.mp3',8.9,.034,9.3)
add('sfx/tile_place_1.ogg',5.19,.22,.314)
add('sfx/tile_place_3.ogg',8.84,.22,.31)
add('sfx/season_sweep.ogg',9.87,.14,1.24)
mix.append(''.join(f'[t{i+1}]' for i in range(len(mix)))+f'amix=inputs={len(mix)}:normalize=0,alimiter=limit=0.93,apad[out]')
credit='Cent Saisons V4.0 • Morning, Kevin MacLeod (incompetech.com) • CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ • Extrait mixé avec les ambiances et bruitages CC0 du jeu.'
args+=['-filter_complex_threads','2','-filter_complex',';'.join(mix),'-map','0:v','-map','[out]','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac','-b:a','160k','-t',str(duration),'-metadata','comment='+credit,str(dest)]
subprocess.run(args,check=True)
