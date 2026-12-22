"""Assemble les huit plans du moteur et les pistes sonores locales."""
import os,sys,subprocess as sp
from pathlib import Path
output=Path(sys.argv[1] if len(sys.argv)>1 else 'captures/Quotidien-V3.11.mp4').resolve()
os.chdir(Path(__file__).resolve().parents[1])
fps=13
marks=[0,36,82,114,156,194,242,288,321]
count=marks[-1]
duration=count/fps
for n in range(count):
 if not Path('captures/frames/%03d.jpg'%n).is_file():sys.exit(f'Image manquante {n}')
titles=['Le linge au vent','Jeu de ballon','Sur le banc','À la terrasse','La basse-cour','Livraison au marché','Les volets se ferment','Le bourg de nuit']
font=os.getenv('VIDEO_FONT')
fontopt=f'fontfile={font}' if font else 'font=DejaVu Serif'
labels=[]
for i,title in enumerate(titles):
 a,b=marks[i:i+2]
 labels.append(f"drawtext={fontopt}:text='V3.11   ·   {title}':fontsize=19:fontcolor=0xfffaeb:box=1:boxborderw=10:boxcolor=0x102e2a@0.80:x=23:y=h-42:enable='between(n,{a},{b-1})'")
labels.append(f'fade=t=out:s={count-8}:n=8')
args=['ffmpeg','-loglevel','error','-y','-framerate',str(fps),'-i','captures/frames/%03d.jpg']
mix=[]
def stem(file,start,volume,length,skip=0):
 i=len(mix)+1
 args.extend(['-ss',str(skip),'-i',f'assets/audio/soundtrack/{file}.mp3'])
 effect=f'volume={volume},atrim=duration={length},afade=t=in:st=0:d=0.54,afade=t=out:st={length-.86}:d=0.84'
 mix.append(f'[{i}:a]{effect},adelay={round(start*1000)}:all=1[a{i}]')
stem('spring',0,.37,duration)
stem('birds',.21,.049,5.34,4)
stem('stream',5.65,.039,4.2,9)
stem('birds',11.16,.038,4.5,14)
stem('stream',15.11,.041,3.8,5)
stem('sea',18.7,.039,3.8,14)
stem('crickets',20.14,.043,duration-20.14,4)
mix.append(''.join(f'[a{i+1}]' for i in range(len(mix)))+f'amix=inputs={len(mix)}:normalize=0,alimiter=limit=0.94,apad[out]')
comment='Cent Saisons V3.11 • Extrait de Morning, Kevin MacLeod (incompetech.com) • CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ • Mix avec les ambiances CC0 du jeu.'
args.extend(['-filter_complex_threads','2','-filter_complex',';'.join(mix),'-map','0:v','-map','[out]','-vf',','.join(labels),'-pix_fmt','yuv420p','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-movflags','+faststart','-c:a','aac','-b:a','192k','-t',str(duration),'-metadata','comment='+comment,str(output)])
sp.run(args,check=True)
