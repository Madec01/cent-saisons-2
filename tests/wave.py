"""Vague en vue libre et au bilan, dans les deux sens du geste."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from PIL import Image,ImageChops,ImageStat
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
Path('captures').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 # Avancer le temps à la demande et conserver les deux vues WebGL de référence.
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.runWave=()=>{
  window.takeShot=true
  paused=false;autoSun=false
  stamp=performance.now()
  paint()
 }
 window.waveState=()=>[season,wave.active,campaign.export()]
 window.stepWave=t=>{clock+=t;paint()}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url)
 p.wait_for_function('window.runWave!==undefined')
 p.tap('#titleOptions');p.tap('#devMap')
 p.select_option('#devScene','garden')
 p.tap('#devRun')
 p.wait_for_selector('#final')
 p.tap('#houseBack')
 p.emulate_media(reduced_motion='no-preference')
 p.evaluate('runWave()')
 cdp=p.context.new_cdp_session(p)
 def swipe(x,end):
  for kind,pos in [('touchStart',x),('touchMove',(x+end)//2),('touchMove',end),('touchEnd',None)]:
   cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if pos is None else [{'x':pos,'y':305}]})
 def frame(name,dt=0):
  if dt:p.evaluate('stepWave('+str(dt)+')')
  assert not errors,errors[:2]
  p.screenshot(path='captures/'+name+'492.png')
  print(name,p.evaluate('waveState().slice(0,2)'),flush=True)
 def state():return p.evaluate('waveState()')
 saved=state()[2]
 frame('spring')
 swipe(65,280)
 frame('start')
 assert state()==[3,True,saved]
 frame('left',.60)
 frame('winter',1.05)
 assert state()==[3,False,saved]
 swipe(280,65)
 assert state()==[0,True,saved]
 frame('right',.60)
 frame('return',1.05)
 assert state()==[0,False,saved]
 p.tap('#legend')
 frame('house')
 p.tap('#viewSeason')
 assert state()==[1,True,saved]
 frame('summer',.62)
 p.tap('#viewSeason')
 assert state()==[2,True,saved]
 frame('autumn',.68)
 p.tap('#houseBack')
 assert state()==[2,False,saved]
 p.tap('#inspectIsland')
 swipe(280,65)
 assert state()==[3,True,saved]
 frame('explore',.64)
 p.set_viewport_size({'width':740,'height':360})
 p.wait_for_timeout(300)
 assert state()==[3,False,saved]
 p.emulate_media(reduced_motion='reduce')
 p.tap('#exploreSeason')
 assert state()==[0,False,saved]
 assert not errors,errors[:2]
 b.close()
server.shutdown()

# Comparer les rives en dehors de la bande lumineuse. Un fondu global ou
# un balayage inversé doit échouer même si le bon nom de saison apparaît.
def shore(name,box):
 with Image.open('captures/'+name+'492.png') as im:
  return im.crop(box).convert('RGB')
# À mi-parcours l'hiver occupe la gauche dans les deux cas, à l’aller
# quand il arrive par la gauche, au retour quand il recule vers la gauche.
for box,expected in [((47,260,102,390),'winter'),((251,260,310,390),'spring')]:
 for name in ['left','right']:
  part=shore(name,box)
  def difference(ref):
   return sum(ImageStat.Stat(ImageChops.difference(part,shore(ref,box))).mean)
  other='winter' if expected=='spring' else 'spring'
  assert difference(expected)<.55*difference(other),(name,box,expected)
print('Les deux rives changent dans le sens du doigt')
