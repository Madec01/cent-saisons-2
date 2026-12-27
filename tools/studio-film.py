"""Film de neuf secondes et affiche du studio. Le logo reste en SVG dans le jeu."""
from pathlib import Path
import cv2 as cv
import numpy as np
import os,subprocess as sp,sys,tempfile

os.chdir(Path(__file__).resolve().parents[1])
cv.setNumThreads(1)
dest=Path("assets/studio")

def movie(images,pipe):
 # Mouvement dans les deux sens entre deux rendus WebGL. Aucun calcul sur mobile.
 flow=cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)
 grid=np.stack(np.meshgrid(np.arange(480),np.arange(800)),axis=-1).astype('float32')
 def warp(image,velocity,t):
  return cv.remap(image,grid-velocity*t,None,cv.INTER_LINEAR,borderMode=cv.BORDER_REFLECT)
 for n in range(0,541,4):
  path=images/f"{n:03d}.jpg"
  frame=cv.imread(str(path))
  if frame is None:raise FileNotFoundError(path)
  gray=cv.cvtColor(frame,cv.COLOR_BGR2GRAY)
  if n:
   pipe.write(prev.tobytes())
   forward=flow.calc(last,gray,None)
   backward=flow.calc(gray,last,None)
   for u in [.25,.5,.75]:
    a=warp(prev,forward,u)
    b=warp(frame,backward,1-u)
    pipe.write(cv.addWeighted(a,1-u,b,u,0).tobytes())
  prev,last=frame,gray

with tempfile.TemporaryDirectory() as work:
 folder=Path(work)
 if len(sys.argv)>1:
  images=Path(sys.argv[1]).resolve()
 else:
  images=folder/'captures'
  sp.run([sys.executable,'tools/studio-capture.py',images,'480',*map(str,range(0,541,4))],check=True)
 ff=['ffmpeg','-loglevel','error','-y','-filter_threads','1']
 scale='scale=720:1200:flags=lanczos'
 cmd=ff+['-f','rawvideo','-pix_fmt','bgr24','-s','480x800','-framerate','60','-i','-','-vf',scale+',format=yuv420p',
   '-an','-c:v','libx264','-preset','fast','-crf','16','-movflags','+faststart','-threads','2',folder/'aube.mp4']
 with sp.Popen(cmd,stdin=sp.PIPE) as encoder:
  movie(images,encoder.stdin)
 if encoder.returncode:raise sp.CalledProcessError(encoder.returncode,cmd)
 sp.run(ff+['-i',images/'264.jpg','-vf',scale,'-quality','94',folder/'aube.webp'],check=True)
 for path in folder.glob('aube.*'):
  (dest/path.name).write_bytes(path.read_bytes())
