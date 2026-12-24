"""Miniatures originales de Brindelune. Dépendances NumPy, SciPy et FFmpeg."""
from pathlib import Path
import json,subprocess
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve

root=Path(__file__).resolve().parents[1]/'assets/audio/sfx'
credits=json.loads((root/'credits.json').read_text())
sr=44100
rng=np.random.default_rng(481)
def time(length):
 return np.arange(round(sr*length))/sr
def start(length):
 global track
 track=np.zeros_like(time(length))
def put(at,x):
 i=round(sr*at)
 track[i:i+len(x)]+=x[:len(track)-i]
def band(x,low,high):
 return sosfilt(butter(2,[low,high],btype='bandpass',fs=sr,output='sos'),x)
def air(at,d,lo,hi,level,power=2):
 t=time(d)
 noise=band(rng.standard_normal(len(t)),lo,hi)
 put(at,level*noise/noise.std()*np.sin(np.pi*t/d)**power)
def tone(at,f,v,life=.35,metal=False):
 t=time(life*5)
 # Attaque de feutre, cordes désaccordées de quelques cents et partiels de métal.
 ratios=[1,2.01,2.73,3.98,5.41] if metal else [1,1.003,2.001,3.006,4.012]
 amps=[1,.23,.26,.12,.08] if metal else [1,.37,.27,.11,.06]
 for k,(ratio,a) in enumerate(zip(ratios,amps)):
  phase=2*np.pi*f*ratio*(t+.00004*(1-np.exp(-t*55)))
  put(at,v*a*np.sin(phase)*np.exp(-t*(1+.52*k)/life)*(1-np.exp(-t*(660 if metal else 165))))
def slide(at,d,hz,level):
 t=time(d)
 f=np.interp(t/d,np.linspace(0,1,len(hz)),hz)
 put(at,np.sin(2*np.pi*np.cumsum(f)/sr)*level*np.sin(np.pi*t/d)**1.4)
def page(at,v):
 for i,(l,h) in enumerate([(450,1700),(1300,3600),(720,2400)]):
  air(at+i*.068,.14,l,h,.12*v)
 for k in range(9):air(at+.018*k,.019,430,4800,rng.uniform(.012,.065)*v)
 tone(at+.227,142,.17*v,.034)
def render(key,note):
 # Les autres effets sont désormais montés par bells.py.
 if key not in ("page","shutter"):return
 # Réponses précoces et traîne courte, volontairement mates sur téléphone.
 irtime=time(.62)
 ir=band(rng.standard_normal(len(irtime)),220,5000)*np.exp(-irtime*9)
 ir[:750]=0
 out=track+fftconvolve(track,ir/np.linalg.norm(ir)*.16)[:len(track)]
 out[-2205:]*=np.linspace(1,0,2205)
 out*=.76/np.max(np.abs(out))
 name='brinde_'+key
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','112k',str(root/(name+'.mp3'))],input=out.astype('<f4').tobytes(),check=True)
 credits[name]=dict(file='sfx/'+name+'.mp3',duration=round(len(track)/sr,3),loop=False,source='tools/brindelune-sounds.py',author='Cent Saisons 2',license='MIT',packs=['brindelune'],note=note)
 print(name,round(20*np.log10(np.std(out)),1),'dB RMS')
start(1.38)
page(.01,1)
tone(.09,523.25,.27,.24)
tone(.25,783.99,.23,.29)
render('page','page tournée et deux notes de piano feutré')
start(1.47)
for i,f in enumerate([1568,2349,1174.66]):tone(.012+i*.059,f,.38-i*.06,.135,True)
# Une prise d’air, un « tchi » bref et une petite retombée nasale.
air(.21,.22,720,2400,.05)
slide(.26,.17,[480,650,750],.105)
air(.49,.16,2800,6400,.134)
air(.54,.24,820,3100,.077)
for k in range(1,4):slide(.52,.32,np.array([930,730,410,361,320])*k,.29/k)
tone(.81,2093,.23,.16,True)
render('key','cliquetis de la clé et petit éternuement')
start(1.63)
for i in range(15):
 t=.014+i*.013+i*i*.00087
 tone(t,296+i*13,.16,.012)
 air(t,.018,520,1780,.038)
tone(.412,237,.33,.06)
air(.14,.74,730,3650,.019)
for at,d,hz in [(.48,.22,[1780,2420,2470,2120]),(.74,.132,[1940,1580,2010]),(.888,.29,[1760,2130,1870,1490,1440])]:
 slide(at,d,hz,.29)
 slide(at,d,np.array(hz)*2,.032)
render('shutter','charnière de bois et phrase du merle')
start(1.9)
slide(.018,.19,[390,640,1300],.17)
for i,f in enumerate([987.77,1479.98,1661.22,2489,2217,1479.98]):
 tone(.05+i*.123,f,.28*(1-i*.11),.33,True)
tone(.27,493.88,.18,.38)
render('seed','goutte ascendante et cascade de cristal')
start(2.94)
air(.07,1.64,430,1770,.026)
# Motif commun de collecte, avec une respiration avant la résolution.
for at,f,v in [(0,293.66,.25),(.19,440,.22),(.39,659.26,.24),(.64,739.99,.23),(.86,880,.19),(1.34,587.33,.32),(1.36,880,.21),(1.397,1174.66,.25),(1.48,1479.98,.16)]:
 tone(at,f,v,.38,at>.3 and f>750)
for i in range(7):tone(1.51+i*.076,[1760,2349,2959][i%3],.066*(1-i/9),.21,True)
render('reveal','envol et accord de découverte')
start(.72)
slide(.01,.38,[950,730,420,360],.12)
page(.28,.65)
tone(.397,880,.19,.093,True)
render('shelve','retour de l’objet entre les pages')
# Quatre petits pas de bois, puis la réponse des étoiles.
start(3.12)
air(.02,.84,390,1700,.015)
for j,f in enumerate([176,213,167,220]):
 at=.28+j*.15
 tone(at,f,.32,.052)
 air(at,.064,160,770,.062)
for at,f,v in [(.05,440,.17),(.45,660,.14),(.76,293.66,.25),(.92,587.33,.25),(1.17,880,.16),(1.41,1174.66,.13),(1.71,1479.98,.09)]:
 tone(at,f,v,.42,f>800)
render('house','quatre pas sur le bois et réponse des étoiles')
(root/'credits.json').write_text(json.dumps(credits,indent=2,ensure_ascii=False)+'\n')
