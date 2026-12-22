"""Montage vertical pour téléphone. Les deux prises sont faites avec le même cadrage."""
from pathlib import Path
import subprocess,sys,os
dest=Path(sys.argv[1] if len(sys.argv)>1 else 'captures/Eaux-et-aurore-V4.1.5.mp4').resolve()
os.chdir(Path(__file__).resolve().parents[1])
def ff(*args):
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*args],check=True)
def caption(t,x,y,size,c='fff3da',serif=False):
 font='DejaVu Serif' if serif else 'DejaVu Sans'
 return f"drawtext=font='{font}':text='{t}':fontsize={size}:fontcolor=0x{c}:x={x}:y={y}"
parts=[]
for i,title in enumerate(['Marais côtier','Du lac aux roseaux','Le cours de la rivière','Sous la pluie','Jusqu’à l’aube']):
 night=i==4
 inputs=[]
 for folder in (['new415'] if night else ['old415','new415']):
  path=Path('captures')/folder
  assert (path/f'{i}-{99 if night else 23}.jpg').exists()
  inputs+=['-framerate','12','-start_number','1','-i',str(path/f'{i}-%02d.jpg')]
 if night:
  layout='[0:v]crop=736:446,format=yuv420p,setsar=1,split[all][zoom];[zoom]crop=368:222:240:106,scale=736:446:flags=lanczos,setsar=1[detail];[all]pad=736:512:0:0:0x0d3036[top];[top][detail]vstack'
 else:
  layout='[0:v]crop=736:446,format=yuv420p,setsar=1,pad=736:512:0:0:0x0d3036[top];[1:v]crop=736:446,format=yuv420p,setsar=1[b];[top][b]vstack,tpad=stop_mode=clone:stop=13'
 layout+=',pad=736:1136:0:146:0x0d3036'
 layout+=','+caption('CENT SAISONS    /    0'+str(i+1),26,22,20,'99d8c6')
 layout+=','+caption(title,25,54,38,serif=True)
 layout+=','+caption('V4.1.5   ·   Le village' if night else 'V4.1   ·   Avant',26,111,22,'ecd3aa')
 layout+=','+caption('V4.1.5   ·   Détail du port' if night else 'V4.1.5   ·   Après',26,613,24,'a5ebd0')
 layout+=',setsar=1,format=yuv420p'
 out=f'captures/compare{i}.mp4'
 ff(*inputs,'-filter_complex_threads','2','-filter_complex',layout,'-frames:v',str(99 if night else 36),'-c:v','libx264','-threads','3','-preset','veryfast','-crf','17',out)
 parts.append(f"file 'compare{i}.mp4'")
Path('captures/comparisons.txt').write_text('\n'.join(parts)+'\n')
duration=12+99/12
credit='Cent Saisons V4.1.5 • Morning, Kevin MacLeod (incompetech.com) • CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ • Extrait mixé avec les ambiances CC0 du jeu.'
inputs=[]
audio=[]
for n,(name,start,length,volume) in enumerate([('spring',0,duration,.27),('birds',.1,5.9,.05),('stream',4.4,4.7,.095),('rain',8.95,3.8,.093),('crickets',12.15,6.6,.062),('birds',18.1,2.2,.096)],1):
 inputs+=['-i',f'assets/audio/soundtrack/{name}.mp3']
 delay=round(1000*start)
 audio.append(f'[{n}:a]volume={volume},atrim=duration={length},afade=t=in:d=0.55,afade=t=out:st={length-.79}:d=0.78,adelay={delay}:all=1[a{n}]')
audio.append(''.join(f'[a{j+1}]' for j in range(len(audio)))+f'amix=inputs={len(audio)}:normalize=0[out]')
ff('-f','concat','-safe','0','-i','captures/comparisons.txt',*inputs,'-filter_complex',';'.join(audio),'-map','0:v','-map','[out]','-c:v','copy','-movflags','+faststart','-c:a','aac','-b:a','160k','-t',str(duration),'-metadata','comment='+credit,str(dest))
