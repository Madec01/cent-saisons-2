"""Promenade nocturne, découverte au matin et reprise d’un repère."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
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
 # Avancer la vraie horloge du jeu avec un pas fixe et rendre les images témoins.
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.runNight=seconds=>{
  for(let i=0;i<Math.round(seconds*20);i++)animate(stamp+50)
  const p=wanderer.pose
  return {x:p.x,y:p.y,z:p.z,walk:p.walk,steps:p.steps,day:p.day,h:solar,stationary:p.stationary,
   trip:!!wanderer.trip,trackingHouse,paused,stop:campaign.run.house.rest,
   tap:p.tap,child:theatre.getObjectByName('Nila au matin').visible,
   bird:theatre.getObjectByName('Le merle au bouton').visible,score:campaign.game.score}
 }
 window.walkInfo=()=>({remaining:dawn415?.duration-dawn415?.age,sky:wanderer.trip?.route.sky,watch:!!dawn415?.walk,duration:dawn415?.duration})
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.checkpoint=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url)
 p.wait_for_function('window.runNight!==undefined')
 before=p.evaluate('checkpoint()')
 p.emulate_media(reduced_motion='no-preference')
 p.tap('#devMap')
 p.select_option('#devScene','nightWalk')
 p.tap('#devRun')
 def step(t=0):
  s=p.evaluate('runNight('+str(t)+')')
  print(s,flush=True)
  assert not errors,errors[:2]
  return s
 def frame(name):
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'494.png')
  assert not errors,errors[:2]
 s=step()
 assert s['trackingHouse'] and not s['paused']
 frame('jardin')
 a=step(6.6)
 assert a['trip'] and a['walk'] and a['bird']
 frame('promenade')
 b1=step(3.2)
 assert b1['trip'] and b1['x']!=a['x']
 frame('merle')
 d=step(p.evaluate('walkInfo().remaining')+.2)
 assert d['stationary'] and d['day']==1 and d['child']
 assert d['stop'] and d['score']==s['score'] and (s['x'],s['z'])!=(d['x'],d['z'])
 frame('reveil')
 p.tap('section canvas',position={'x':180,'y':260})
 assert step(.31)['tap']>=0
 frame('toucher')
 p.tap('#rover')
 assert not step()['trackingHouse']
 frame('ensemble')
 assert p.evaluate('checkpoint()')==before
 p.tap('#help');p.tap('#devMenu');p.tap('#devMark')
 p.select_option('#devScene','house')
 p.tap('#devRun')
 p.tap('#help');p.tap('#devMenu');p.tap('#devRestore')
 r=step()
 assert r['stop']==d['stop'] and r['x']==d['x'] and r['z']==d['z']
 assert p.evaluate('checkpoint()')==before
 # Enchaîner la nuit suivante depuis la sauvegarde, sans rejouer la partie.
 p.tap('#rover')
 p.tap('#dawn415')
 assert p.evaluate('walkInfo().watch')
 assert p.evaluate('walkInfo().sky')
 step(p.evaluate('walkInfo().duration*.47'))
 frame('marches')
 e=step(p.evaluate('walkInfo().remaining')+.2)
 assert e['day']==2 and e['stationary']
 assert (e['x'],e['z']) not in [(s['x'],s['z']),(d['x'],d['z'])]
 assert len(e['stop']['visits'])>len(d['stop']['visits'])
 assert p.evaluate('checkpoint()')==before
 print('Deux nuits, réveil, visite, toucher et repère OK')
 b.close()
server.shutdown()
