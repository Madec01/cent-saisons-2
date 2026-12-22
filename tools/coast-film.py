"""Comparer les dossiers captures/before et captures/after issus de coast.py."""
import os,subprocess,sys
from pathlib import Path
dest=Path(sys.argv[1] if len(sys.argv)>1 else 'captures/Relief-V4.1.mp4').resolve()
os.chdir(Path(__file__).resolve().parents[1])
title=['Au pied du massif','Le versant maritime','Trois tuiles de montagne','Avant de poser le hameau','Le hameau se dévoile']
fps=12
frames=[32,32,36,23,34]
def text(caption,x,y,size,color='fff3db'):
 font='DejaVuSerif' if size>30 else 'DejaVuSans'
 return f"drawtext=font='{font}':text='{caption}':fontsize={size}:fontcolor=0x{color}:x={x}:y={y}"
def ff(*args):
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*args],check=True)
segments=[]
for i,count in enumerate(frames):
 sources=[]
 for folder in (['after'] if i==4 else ['before','after']):
  sources+=['-framerate',str(fps),'-i',f'captures/{folder}/{i}-%02d.jpg']
 if i<4:
  layer='[0:v]crop=824:468:0:0[a];[1:v]crop=824:468:0:0[b];[a][b]hstack,pad=1648:680:0:128:0x0b3034,drawbox=x=822:y=127:w=4:h=470:color=0x0b3034:t=fill'
  left,right='V4.0    /    AVANT','V4.1    /    APRÈS'
 else:
  layer='[0:v]scale=1194:680:flags=lanczos,pad=1648:680:227:0:0x0b3034'
  left,right='CENT','SAISONS'
 if i<4:
  layer+=','+text('CENT SAISONS    /    0'+str(i+1),'32','31',24,'8ed7c7')
  layer+=','+text(title[i],'31','67',38)
  layer+=','+text(left,'(824-tw)/2','626',25,'f0d7b4')+','+text(right,'824+(824-tw)/2','626',25,'9cead3')
 else:
  layer+=','+text('V4.1','(227-tw)/2','293',31,'9cead3')+','+text('LA POSE','(227-tw)/2','349',24)
  layer+=','+text('CENT','1421+(227-tw)/2','298',24)+','+text('SAISONS','1421+(227-tw)/2','337',24)
 layer+=',setsar=1,format=yuv420p'
 out=f'captures/part{i}.mp4'
 ff(*sources,'-filter_complex_threads','2','-filter_complex',layer,'-frames:v',str(count),'-c:v','libx264','-preset','veryfast','-threads','3','-crf','15',out)
 segments.append(f"file 'part{i}.mp4'")
Path('captures/parts.txt').write_text('\n'.join(segments)+'\n')
duration=sum(frames)/fps
credit='Cent Saisons V4.1 • Morning, Kevin MacLeod (incompetech.com) • CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ • Extrait mixé avec les ambiances et bruitages CC0 du jeu.'
ff('-f','concat','-safe','0','-i','captures/parts.txt','-i','assets/audio/soundtrack/spring.mp3','-i','assets/audio/soundtrack/sea.mp3','-i','assets/audio/sfx/tile_place_1.ogg',
 '-filter_complex',f'[1:a]volume=.33[m];[2:a]volume=.061[s];[3:a]volume=.21,adelay=10460:all=1[p];[m][s][p]amix=inputs=3:normalize=0,afade=t=out:st={duration-1.1}:d=1.1[out]',
 '-map','0:v','-map','[out]','-c:v','copy','-movflags','+faststart','-c:a','aac','-b:a','160k','-t',str(duration),'-metadata','comment='+credit,str(dest))
