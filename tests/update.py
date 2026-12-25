"""Tester une mise à jour dans le sous-répertoire Pages, sans toucher à une vraie partie."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,shutil,subprocess,tempfile,threading,sys
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
requests=[]
class Server(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  requests.append(self.path)
  super().do_GET()
 def copyfile(self,source,outputfile):
  try:super().copyfile(source,outputfile)
  except (BrokenPipeError,ConnectionResetError):pass

def publish(source):
 for name in ['src','vendor','assets','tools']:
  if (source/name).is_dir():shutil.copytree(source/name,site/name,dirs_exist_ok=True)
 for pattern in ['*.html','*.css','manifest.webmanifest','sw.js']:
  for f in source.glob(pattern):shutil.copy2(f,site/f.name)

def build(label):
 # Utiliser les vrais fichiers de mise à jour dans des éditions de test légères.
 html=(root/'index.html').read_text()
 version=html.split('id="updateGame"',1)[1].split('<small>',1)[1].split('</small>',1)[0]
 html=html.replace(version,label)
 (site/'index.html').write_text(html)
 (site/'src/main.js').write_text("import {Campaign} from './campaign/chapter.js';window.run=new Campaign();run.open(1)")
 subprocess.run(['node','tools/offline.mjs'],cwd=site,check=True)

with tempfile.TemporaryDirectory() as work,sync_playwright() as pw:
 previous=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else None
 os.chdir(work)
 site=Path(work)/'cent-saisons-2'
 site.mkdir()
 publish(previous or root)
 (site/'seed.html').write_text('<!doctype html><title>Test</title>')
 server=ThreadingHTTPServer(('127.0.0.1',0),Server)
 threading.Thread(target=server.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{server.server_port}/cent-saisons-2/'
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 ctx=browser.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,reduced_motion='reduce')
 errors=[]
 t=ctx.new_page()
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.set_default_timeout(45000)
 t.goto(url+'seed.html')
 t.evaluate("""async()=>{
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1);c.place(1,0)
  await navigator.serviceWorker.register('./sw.js')
  await navigator.serviceWorker.ready
 }""")
 t.wait_for_function('!!navigator.serviceWorker.controller')
 saved=t.evaluate('localStorage.getItem("cent-saisons-2.campaign.v1")')
 assert saved and '"moves":[[1,0]]' in saved
 oldAudio={f.relative_to(site).as_posix():f.read_bytes() for f in (site/'assets').rglob('*') if f.suffix in ('.mp3','.ogg')}
 publish(root);build('A')
 requests.clear()
 t.goto(url+'mise-a-jour.html')
 (root/'captures').mkdir(exist_ok=True)
 t.screenshot(path=str(root/'captures/maj.png'))
 t.click('#updateGame')
 t.wait_for_function("document.querySelector('.release small')?.textContent==='A' && window.run")
 assert t.evaluate("run.game.placements===1")
 changed={f.relative_to(site).as_posix() for f in (site/'assets').rglob('*') if f.suffix in ('.mp3','.ogg') and oldAudio.get(f.relative_to(site).as_posix())!=f.read_bytes()}
 fetched={path.split('?')[0].removeprefix('/cent-saisons-2/') for path in requests if path.split('?')[0].endswith(('.ogg','.mp3'))}
 assert changed==fetched,(changed,fetched)
 print('Migration depuis le lien, réutilisation audio et reprise OK')
 t.evaluate("document.querySelector('#atlasMenu').showModal()")
 t.click('#updateGame')
 t.wait_for_function("document.querySelector('#updateStatus').textContent.includes('est à jour')&&!document.querySelector('#updateGame').disabled")
 ctx.set_offline(True)
 t.click('#updateGame')
 t.wait_for_function("document.querySelector('#updateStatus').textContent.includes('Hors connexion')")
 ctx.set_offline(False)
 build('B')
 requests.clear()
 t.click('#updateGame')
 t.wait_for_function("document.querySelector('.release small')?.textContent==='B' && window.run")
 assert t.evaluate('run.game.placements===1')
 assert not any(path.split('?')[0].endswith(('.ogg','.mp3')) for path in requests),requests
 print('Bouton depuis le menu, version identique, hors ligne et mise à jour OK')
 fresh=browser.new_page()
 fresh.goto(url+'mise-a-jour.html')
 fresh.click('#updateGame')
 fresh.wait_for_function("document.querySelector('.release small')?.textContent==='B' && window.run")
 fresh.close()
 print('Première installation depuis le lien OK')
 build('C')
 (site/'index.html').write_text('contenu incomplet')
 t.evaluate("document.querySelector('#atlasMenu').showModal()")
 t.click('#updateGame')
 t.wait_for_function("document.querySelector('#updateStatus').textContent.includes('impossible')")
 ctx.set_offline(True)
 t.reload()
 t.wait_for_function("document.querySelector('.release small')?.textContent==='B' && window.run")
 assert t.evaluate('localStorage.getItem("cent-saisons-2.campaign.v1")')==saved
 assert not errors,errors
 print('Mise à jour incomplète refusée, sauvegarde intacte, démarrage hors ligne OK')
 ctx.set_offline(False)
 def loaded(label):
  t.wait_for_function("""label=>document.querySelector('.release small')?.textContent===label&&
   window.run&&!document.getElementById('updateGame').disabled""",arg=label)
  assert t.evaluate('localStorage.getItem("cent-saisons-2.campaign.v1")')==saved
  assert t.evaluate('run.game.placements===1')
  assert t.evaluate("document.body.dataset.updateStep!==undefined && !document.getElementById('dawn')?.getAttribute('src')")
  t.evaluate("document.getElementById('skipLogo')?.click();document.getElementById('skipLogo')?.click()")
  t.wait_for_selector('#prologue',state='detached')
 def resume():
  t.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
 t.emulate_media(reduced_motion='no-preference')
 build('D')
 requests.clear()
 t.reload()
 loaded('D')
 assert t.evaluate("document.body.dataset.autoUpdated==='1'&&!document.getElementById('prologue')")
 assert not any(path.split('?')[0].endswith(('.ogg','.mp3')) for path in requests),requests
 assert t.evaluate("document.querySelector('#updateStatus').textContent.includes('est à jour')")
 print('Nouvelle version appliquée à l’ouverture sans appui, partie conservée OK')
 # Une île ouverte pendant la copie doit rester sur la même page.
 build('E')
 t.evaluate("""()=>{
  document.dispatchEvent(new Event('visibilitychange'))
  document.body.classList.remove('atlas')
  window.ongoing=true
 }""")
 t.wait_for_function("document.querySelector('#updateStatus').textContent.includes('prête')&&!document.querySelector('#updateGame').disabled")
 loaded('D')
 assert t.evaluate("window.ongoing")
 t.evaluate("document.body.classList.add('atlas');document.querySelector('dialog').showModal()")
 resume()
 assert t.evaluate("!document.getElementById('updateGame').disabled && window.ongoing")
 t.evaluate("document.querySelector('dialog[open]').close()")
 ctx.set_offline(True)
 resume()
 loaded('E')
 assert not t.evaluate("window.ongoing")
 print('Île et dialogue protégés, version en attente activée au retour hors connexion OK')
 ctx.set_offline(False)
 build('F')
 resume()
 loaded('F')
 print('Vérification au retour au premier plan sur la carte OK')
 assert not errors,errors
 browser.close()
 server.shutdown()
