"""Démo sur petit écran tactile simulé, sans mesure de performances graphiques."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path('captures').mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (ConnectionResetError,BrokenPipeError):pass
ThreadingHTTPServer.request_queue_size=128
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True,reduced_motion='reduce',permissions=['clipboard-write','clipboard-read'])
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(90000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('demo/src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')


  if source=='main':body+='''
window.altTrial=()=>{
 if(!campaign.open(1))throw Error('Île indisponible')
 campaign.skip()
 while(!campaign.game.ended){
  const {q,r}=campaign.game.board.legalCells()[0]
  if(!campaign.place(q,r))throw Error('Pose refusée')
 }
 if(campaign.pending)campaign.finish()
 chapterUI.cards()
 document.querySelector('[data-island="1"]').click()
}
window.resumeTrial=()=>[campaign.game.placements,campaign.run.branch,campaign.data.memories[1].moves.length]
'''
  p.route('**/demo/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url+'demo/')
 p.wait_for_function('window.altTrial!==undefined')
 p.wait_for_selector('#prologue',state='detached')

 p.tap('#titleOptions')
 p.tap('#giveFeedback')
 assert p.is_visible('#impressions')
 assert p.locator('#feedbackIsland option').count()==8
 assert p.locator('#feedbackIsland option:not(:disabled)').count()==2
 assert p.is_hidden('#letterText')
 p.select_option('#feedbackIsland','')
 p.fill('#stuck','Je cherchais le vœu.')
 p.tap('#prepareLetter')
 p.tap('#copyLetter')
 p.wait_for_function("letterState.innerText.includes('copié')")
 text=p.evaluate('navigator.clipboard.readText()')
 assert 'Démo ' in text and 'Tout le voyage' in text and 'Je cherchais le vœu.' in text,text
 p.tap('#impressions form button:last-child')
 p.evaluate('document.querySelectorAll("dialog[open]").forEach(el=>el.close())')
 print('Journal de bord et copie locale OK',flush=True)

 p.evaluate('altTrial()')
 p.tap('#paths51 .pathLink')
 p.tap('.from51 button:nth-child(4)')
 assert '9 graines' in p.inner_text('.note51'),p.inner_text('.note51')
 assert p.evaluate("opening.scrollWidth<=opening.clientWidth+1")
 p.screenshot(path='captures/chemins.png')
 p.tap('.pick51 button:first-child')
 p.tap('#begin')
 p.wait_for_function("resumeTrial()[1]?.season===3")
 assert p.evaluate('resumeTrial()')==[18,{'season':3,'family':None},27]
 print('Variante depuis l’hiver, neuf poses restantes, souvenir intact OK',flush=True)

 p.tap('#help')
 p.tap('#islandFeedback')
 assert p.input_value('#feedbackIsland')==''
 p.tap('#clearLetter')
 assert not p.input_value('#stuck')
 p.tap('#impressions form button:last-child')
 print('Retour depuis la partie et effacement OK',flush=True)

 assert not errors,errors[:2]
 b.close()
srv.shutdown()
