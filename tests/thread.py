"""Fil du souvenir et choix de la graine sur un écran tactile simulé."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

const {moves}=await import('../tests/route.mjs')
window.land=()=>{
 openIsland(1);hideTreeNotice();finishLanding();chapterUI.clearNews()
 campaign.skip();campaign.data.guideOff=true
 for(const [q,r] of moves.slice(0,6))if(!campaign.place(q,r))throw Error('Pose impossible')
 syncCampaign(false);fit()
}
window.ghost49=()=>{
 ghost=targets.find(a=>a.userData.q===1&&a.userData.r===1).userData
 refreshPreview()
}
window.next49=()=>{campaign.place(...moves[6]);syncCampaign(false);fit()}
window.flower49=()=>{ghost=targets.find(a=>!a.userData.q&&a.userData.r===-1).userData;refreshPreview()}
window.clear49=()=>{ghost=null;refreshPreview()}
window.held49=()=>[campaign.book.thread,campaign.game.placements]
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 p.tap('#storyButton')
 p.tap('.taleTabs button:nth-child(2)')
 p.tap('[data-thread="clue1"]')
 assert p.evaluate('held49()')==['clue1',6]
 assert p.is_visible('#tip .stirred')
 p.evaluate('ghost49()')
 assert p.is_visible('#cycleHint .stirred')
 assert 'indice' in p.inner_text('#cycleHint')
 p.evaluate('clear49()')
 p.tap('#storyButton')
 p.locator('.taleRow').nth(1).tap()
 p.tap('.reading [data-thread="clue1"]')
 assert p.evaluate('held49()')==[None,6]
 p.evaluate("window.next49()")
 p.tap('#wishes')
 p.tap('[data-thread="story"]')
 assert p.evaluate('held49()')==['story',7]
 assert 'Alba' in p.inner_text('#tip')
 p.evaluate('window.flower49()')
 assert p.is_visible('#tip .wish-portrait')
 assert 'fleurs' in p.inner_text('#tip')
 assert not errors,errors[:2]
 print('Plume du Livre, prévisualisation et retrait sans déplacement OK')
 b.close()
srv.shutdown()
