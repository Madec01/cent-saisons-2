"""Merveilles, secrets et gestes prioritaires sur un écran tactile simulé."""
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
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare} from './campaign/scenarios.js'

window.batch=()=>campaign.onWonders([1,2],false)
window.testNorth=()=>{
 openIsland(1)
 chapterUI.clearNews()
 hideTreeNotice()
 campaign.setLessons(false)
 for(let i=0;i<8;i++){
  const t=campaign.game.board.legalCells()[0]
  campaign.place(t.q,t.r)
 }
 syncCampaign(false)
 chapterUI.clearNews()
 paused=false
 campaign.onWonders([40],false)
}
window.north=()=>{
 const trial=prepare({id:1,scene:'result'})
 campaign.import(trial.export())
 openIsland(1,{memory:true})
 chapterUI.clearNews()
 openResult()
}
window.closeNorth=()=>{$('inspectIsland').click();showMap(true)}

window.review=()=>{
 const trial=prepare({id:4,scene:'monument'})
 campaign.import(trial.export())
 openIsland(4)
 paused=false;campaign.setLessons(false);ui()
 chapterUI.clearNews()
 return campaign.data.wonders
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.review!==undefined')
 p.tap('#collections')
 p.tap('#firstWonders')
 assert p.locator('.wonderGrid button').count()==53
 p.select_option('#wonderPages select','Secrets')
 assert p.locator('.wonderGrid button').count()==6
 assert p.locator('.wonderGrid img').count()==0
 p.locator('.wonderGrid button').first.tap()
 assert p.inner_text('#wonderTitle')=='Merveille secrète'
 p.tap('#wonderClose')
 p.tap('#emptyCollection form button')
 p.evaluate('testNorth()')
 p.wait_for_timeout(2250)
 assert p.is_hidden('#wonderNotice')
 p.evaluate('north()')
 p.tap('#moreEnd')
 p.wait_for_selector('#islandWonders button')
 p.screenshot(path='captures/north-wonders.png')
 p.locator('#islandWonders button').first.tap()
 p.wait_for_selector('#wonderBook[open] .wonderLeaf')
 assert 'Cachet obtenu' in p.text_content('.wonderLeaf')
 p.tap('#wonderClose')
 p.tap('#moreEnd')
 p.evaluate('closeNorth()')
 assert p.evaluate('review().stamps[1].island')==4
 p.wait_for_timeout(1750)
 assert p.is_hidden('#wonderNotice')
 p.evaluate('batch()')
 p.wait_for_selector('#wonderNotice',timeout=14000)
 assert '2 nouvelles merveilles' in p.inner_text('#wonderNotice')
 p.tap('#wonderNotice')
 p.screenshot(path='captures/register.png')
 p.tap('[data-wonder="1"]')
 p.wait_for_function('document.querySelector(".wonderLeaf img")?.naturalWidth>0')
 p.screenshot(path='captures/echo.png')
 p.tap('#wonderClose')
 p.evaluate('batch()')
 p.wait_for_timeout(2100)
 assert not p.is_visible('#wonderNotice')
 print('Collections, 6 secrets, bilan du Nord, import silencieux et annonce unique à Portécume OK')
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
