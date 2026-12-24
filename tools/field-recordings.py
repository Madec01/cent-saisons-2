"""Recréer le lac avec python3 tools/field-recordings.py /dossier (contenant 573163.mp3)."""
import subprocess as sp
from pathlib import Path
import sys
import numpy as np

source=Path(sys.argv[1])
dest=Path(__file__).resolve().parents[1]/'assets/audio/soundtrack'
rate=24000

def take(ident,start,seconds,lo,hi):
 raw=sp.check_output(['ffmpeg','-loglevel','error','-i',str(source/f'{ident}.mp3'),
                      '-ss',str(start),'-t',str(seconds),'-ac','1','-ar',str(rate),
                      '-af',f'highpass=f={lo},lowpass=f={hi}','-f','f32le','-'])
 x=np.frombuffer(raw,'<f4').astype(float)
 assert len(x)==seconds*rate
 return x/np.std(x)

def join(a,b,seconds):
 n=rate*seconds
 theta=np.linspace(0,np.pi/2,n)
 return np.concatenate([a[:-n],a[-n:]*np.cos(theta)+b[:n]*np.sin(theta),b[n:]])

def write(name,samples):
 # Recouvrement des deux extrémités, puis limitation douce des crêtes.
 x=join(samples,samples[:rate],1)[rate:]
 y=.71*np.tanh(x*.105)
 sp.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(rate),'-ac','1',
         '-i','-','-b:a','64k',str(dest/(name+'.mp3'))],input=y.astype('<f4').tobytes(),check=True)

# Le village est désormais préparé par bells.py.
# Petites vagues d'un lac de l'Ontario. Garder les intervalles calmes entre les vaguelettes.
lap=take(573163,4,54,130,4600)
write('lake',np.tanh(lap*.31)*5.5)
