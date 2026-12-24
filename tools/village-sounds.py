"""Troupeau et archive sonore du village V4.6.3. Python, NumPy, SciPy, FFmpeg."""
from pathlib import Path
import subprocess
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve

root=Path(__file__).resolve().parents[1]/'assets/audio/soundtrack'
rng=np.random.default_rng(463)
hz=24000
length=36
def time(n):
 return np.arange(int(hz*n))/hz
def noise(n,lo,hi):
 wave=sosfilt(butter(2,[lo,hi],fs=hz,btype='bandpass',output='sos'),rng.normal(size=n))
 return wave/wave.std()
def strike(pos,pitch,decay,modes,volume):
 t=time(decay*5)
 pulse=np.zeros_like(t)
 for ratio,amp in modes:
  freq=pitch*ratio
  pulse+=amp*np.cos(2*np.pi*freq*t)*np.exp(-t*ratio**.55/decay)
 pulse+=.15*noise(len(t),1400,6000)*np.exp(-t/.008)
 add(pos,pulse*(1-np.exp(-t/.0025)),volume)
def add(pos,pulse,volume):
 start=int(hz*pos)
 k=min(len(pulse),len(track)-start)
 track[start:start+k]+=pulse[:k]*volume
def write(name,directory=root):
 # Premières réflexions sur la pierre puis courte réverbération extérieure.
 t=time(.7)
 echo=noise(len(t),200,4800)*np.exp(-t/.126)
 echo[:int(hz*.028)]=0
 out=track+fftconvolve(track,echo/np.linalg.norm(echo))[:len(track)]*.38
 out=np.tanh(out*2.7)
 out*=.78/np.max(np.abs(out))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(hz),'-ac','1','-i','-',
                 '-b:a','56k',str(directory/(name+'.mp3'))],input=out.astype('<f4').tobytes(),check=True)

track=np.zeros(hz*length)
# Des pas sur le gravier, quelques coups sur le bois et le timbre du clocher.
for start,count in [(.22,8),(9.8,7),(17.7,10),(28.2,9)]:
 for i in range(count):
  t=time(.38)
  grit=noise(len(t),550,5200)*(.36+.64*abs(noise(len(t),20,50)))
  sole=noise(len(t),90,400)
  step=(grit*.43+sole)*(.65*np.exp(-((t-.05)/.045)**2)+np.exp(-((t-.166)/.064)**2))
  add(start+i*.48+rng.uniform(-.03,.03),step,.064*np.sin(np.pi*(i+1)/(count+1)))
for start,n in [(.72,3),(5.4,4),(12.3,2),(22.7,5),(31,3)]:
 for i in range(n):
  strike(start+i*.435+rng.uniform(-.04,.04),rng.uniform(312,335),.052,
         [(1,1),(1.54,.48),(2.77,.35),(4.1,.22)],rng.uniform(.09,.17))
strike(15.1,294,1.3,[(.5,.36),(1,.72),(1.19,.28),(1.5,.18),(2,.4),(2.68,.17),(3.1,.12)],.103)
# Conserver la séquence aléatoire du troupeau sans écraser la prise de son du village.
archive=Path(__file__).resolve().parents[1]/'captures'
archive.mkdir(exist_ok=True)
write('village-v463',archive)

track.fill(0)
# Cloches irrégulières de trois tailles, avec le rebond du battant.
for start,n,pitch in [(.45,3,683),(3.3,2,508),(6,3,754),(9,2,683),(13,4,508),
                      (17.2,2,754),(20.7,2,508),(23,3,683),(28,3,754),(32,3,508)]:
 pos=start
 for i in range(n):
  strike(pos,pitch*rng.uniform(.997,1.003),rng.uniform(.16,.29),
         [(1,.82),(1.066,.5),(1.68,.48),(2.43,.24),(3.63,.18),(4.75,.09)],rng.uniform(.06,.12))
  pos+=rng.uniform(.19,.62)
write('herd-v463',archive)
