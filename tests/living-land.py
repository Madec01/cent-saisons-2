"""Vérification des paliers dans le moteur WebGL."""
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
 p=b.new_page(viewport={'width':395,'height':690},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(145000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':
   body=body.replace('function obj(id,x,y,z,k,angle=0,unfold=false){','''function obj(id,x,y,z,k,angle=0,unfold=false){
 if(!lib[id]||![x,y,z,k,angle].every(Number.isFinite))throw Error('Modèle invalide '+id+' '+[x,y,z,k,angle])''')
   body=body.replace('const bridge=last&&action.bridge','''for(const t of tileList){
    t.vital={level:6,from:3,fresh:true,links:[]}
   }
   const bridge=last&&action.bridge''')
   body+='''
import {prepare} from './campaign/scenarios.js'
window.terrains=id=>{
 const trial=prepare({id,scene:'result'})
 Object.assign(campaign,trial)
 openIsland(id,{memory:true})
 chapterUI.clearNews()
 shown=grid.visible=false;autoSun=false;solar=11;paused=false;light()
 const cover=new Set()
 // Une île générée ne contient pas forcément toutes les familles. Vérifier
 // aussi les modèles des familles absentes avec une surface de référence.
 for(let f=0;f<12;f++){
  const probe={f,x:0,z:0,q:0,r:0,vital:{level:6,fresh:true,from:0,links:[]},trunks:[],edges:[{}],geo:{peak:1.9},near37:[],
   H:()=>.136,water:()=>.1,opal:id===5,wind:id===10,gorge:id===17}
  cultivate(probe,{hash:i=>rnd(i,161),crop:()=>false,onPath:()=>false,season:2,obj,view(){}})
  if(!probe.buds?.length)throw Error('Aucun relief au palier 6 pour '+f)
 }
 for(const s of [1]){
  $('season').selectedIndex=s;draw()
  for(const t of tileList)if(t.buds?.length)cover.add(t.f)
  clock=9;light();tick33();moveLife(0);paint()
 }
 return [...cover]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.terrains!==undefined')
 cover=set()
 for id in (1,5,10,17):
  values=p.evaluate('terrains',id)
  print(id,values,flush=True)
  cover.update(values)
 print('Terrains sur les îles',sorted(cover),'et 12 familles sur terrain témoin')
 assert len(cover)>=9
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
