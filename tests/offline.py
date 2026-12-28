"""Contrôler la coexistence des deux éditions et leurs modules hors connexion."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
ThreadingHTTPServer.request_queue_size=64
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 context=b.new_context()
 pages=[]
 # D'abord la démo, pour que chaque page soit contrôlée par son propre scope.
 for folder in ('demo/',''):
  page=context.new_page()
  page.goto(url+folder+'manifest.webmanifest')
  page.evaluate("""async()=>{
    await navigator.serviceWorker.register('./sw.js')
    await navigator.serviceWorker.ready
    if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.oncontrollerchange=r)
  }""")
  pages.append(page)
 context.set_offline(True)
 for page,count in zip(pages,(7,18)):
  result=page.evaluate("""async()=>{
   const r=await fetch('./index.html')
   if(!r.ok||!(await r.text()).includes('recoverLocal'))throw Error('Écran périmé')
   const {chapter,SAVE_KEY}=await import('./src/campaign/chapter.js')
   const {crop}=await import('./src/campaign/photography.js')
   if(crop(320,568,'square').h!==320)throw Error('Cadre invalide')
   const css=await fetch('./campaign.css')
   if(!css.ok)throw Error('CSS absent')
   return [chapter.length,SAVE_KEY]
  }""")
  assert result==[count,'cent-saisons-'+('demo' if count==7 else '2')+'.campaign.v1'],result
  print('Hors connexion',result)
 b.close()
srv.shutdown()
