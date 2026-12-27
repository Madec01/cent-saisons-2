"""Lecture réelle sur écran tactile, avec pistes décodées par le jeu."""
import os,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
Path('captures').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},is_mobile=True,has_touch=True,reduced_motion='reduce',service_workers='block')
 p.set_default_timeout(50000)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.add_init_script('''window.tracks=[];window.regions=[]
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(time,offset){
  if([60,67].includes(Math.round(this.buffer?.duration)))regions.push(Math.round(this.buffer.duration))
  if(this.buffer?.duration>75&&!this.loop){
   const meter=this.context.createAnalyser()
   this.connect(meter)
   tracks.push({node:this,meter,offset})
  }
  return start.apply(this,arguments)
 }
 window.peak=()=>{
  const data=new Float32Array(2048)
  tracks.at(-1).meter.getFloatTimeDomainData(data)
  return Math.max(...data)
 }
 window.el=id=>document.getElementById(id)
 ''')
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0')+'\nwindow.openMapForMusic=()=>showMap(false);window.startForMusic=()=>{openIsland(1);paint();$("lighting").click()}'
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.goto(f'http://127.0.0.1:{server.server_port}/')
 p.wait_for_selector('#prologue',state='detached')
 p.keyboard.press('Shift')
 p.evaluate('startForMusic()')
 p.wait_for_function('tracks.length===1 && peak()>.001')
 first=p.inner_text('#trackTitle')
 p.locator('#nextMusic').scroll_into_view_if_needed()
 p.screenshot(path='captures/airs.png')
 p.tap('#nextMusic')
 p.wait_for_function('tracks.length===2 && peak()>.001')
 assert p.is_disabled('#nextMusic')
 p.wait_for_function('!el("nextMusic").disabled')
 second=p.inner_text('#trackTitle')
 assert first!=second
 print(first,'→',second,flush=True)
 def volume(value):
  p.eval_on_selector('#music','(v,x)=>{v.value=x;v.oninput()}',value)
 volume(0)
 assert p.is_disabled('#nextMusic')
 volume(29)
 p.wait_for_function('tracks.length===3 && peak()>.001')
 assert p.evaluate('tracks[2].offset')>=5 and p.inner_text('#trackTitle')==second
 p.evaluate('tracks[2].node.stop()')
 p.wait_for_function('el("trackTitle").textContent==="Pause musicale"')
 p.wait_for_timeout(3000)
 assert p.evaluate('tracks.length')==3
 p.wait_for_function('tracks.length===4 && peak()>.001',timeout=10000)
 third=p.inner_text('#trackTitle')
 assert third not in (first,second)
 assert not errors,errors
 print('Reprise, respiration et lecture automatique OK',third)
 assert not p.is_checked('#playRegions')
 p.tap('#regionTunes summary')
 p.tap('[data-tune=north]')
 p.wait_for_function('regions.at(-1)===60')
 assert p.inner_text('#trackTitle')=='Le vent dans les haubans'
 p.tap('[data-tune=opal]')
 p.wait_for_function('regions.at(-1)===67')
 assert p.inner_text('#trackTitle')=='Par-delà les brumes'
 p.screenshot(path='captures/regions414.png')
 p.tap('#playRegions')
 p.evaluate('el("settings").close()')
 p.wait_for_function('el("trackTitle").textContent!=="Par-delà les brumes"')
 assert p.evaluate("localStorage.getItem('cent-saisons-2.lab.regionTunes')")== 'true'
 p.evaluate('openMapForMusic()')
 p.evaluate('el("north").click()')
 p.wait_for_function('regions.at(-1)===60')
 assert not errors,errors
 print('Préécoutes et entrée régionale OK')
 b.close()
server.shutdown()
