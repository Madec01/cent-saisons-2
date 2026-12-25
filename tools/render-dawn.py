"""Depuis la racine du jeu, avec Playwright, Chromium et FFmpeg."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading,subprocess,base64
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page()
 p.on('console',lambda msg:print(msg.text[:240]) if msg.type=='error' else None)
 p.route('**/favicon.ico',lambda route:route.fulfill(status=204))
 p.goto(f'http://127.0.0.1:{srv.server_port}/manifest.webmanifest')
 p.evaluate("async()=>{await import('./tools/dawn.js')}")
 proc=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-c:v','libx264','-preset','fast','-threads','2','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart','-an','assets/studio/aube.mp4'],stdin=subprocess.PIPE)
 for i in [-1,*range(168)]:
  data=base64.b64decode(p.evaluate('t=>drawLogo(t)',5.1 if i<0 else i/24))
  if i<0:
   subprocess.run(['ffmpeg','-y','-loglevel','error','-i','-','assets/studio/aube.webp'],input=data,check=True)
  else:proc.stdin.write(data)
 proc.stdin.close()
 assert proc.wait()==0
 b.close()
srv.shutdown()
