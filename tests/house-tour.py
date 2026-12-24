"""Mesurer les chemins sur le relief réel de Brindelune et les quatre durées de nuit."""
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

 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.exploreRoutes=async()=>{
  const {obstacles}=await import('./campaign/house-path.js')
  const props=[...posts.map(o=>({...o.position,r:.05})),...fires.map(o=>({...o.glow.position,r:.18}))]
  // L'index spatial doit retrouver exactement la même tuile sur les arêtes.
  for(const t of tileList)for(let k=0;k<60;k++){
   const x=t.x+2*Math.sin(k*Math.PI/30),z=t.z+2*Math.cos(k*Math.PI/30)
   if(groundAt(x,z)!==tileList.find(q=>margin(x-q.x,z-q.z)>=-.00001))throw Error("Bord de tuile incorrect")
  }
  const b=obstacles(tileList,world.children,props)
  const rows=[]
  const {roaming}=await import('./campaign/roaming.js')
  for(const [rise,set] of [[5.5,21.5],[8,17],[6.5,20],[7,18.5]]){
   const house={},seen=new Set(),stops=[],ground=[],hits=[]
   const w=roaming({house,tiles:tileList,meshes:world.children,props,groundAt,rise,set,hour:15,time:0,settle(r){house.rest=r}})
   for(let i=0;i<48;i++){
    w.advance(set,i*20);w.advance(23,i*20+5)
    const r=w.trip?.route
    if(!r)break
    if(w.trip.start+w.trip.walk.hours>=24-set+rise)throw Error("Arrivée trop tardive")
    const {tile:t}=w.trip.to
    stops.push(t.q+','+t.r)
    if(!r.sky)ground.push(i)
    for(const p of r.points){
     const q=groundAt(p.x,p.z)
     if(q)seen.add([q.q,q.r].join(','))
     if(b(p.x,p.z,p.y))hits.push(p)
    }
    w.advance(9,i*20+18)
    if(house.rest.visits.length!==seen.size)throw Error("Liste des visites incomplète")
    if(seen.size===tileList.length)break
   }
   rows.push({set,nights:stops.length,ground:ground.length,visits:seen.size,hits:hits.length,missing:tileList.map(t=>t.q+','+t.r).filter(t=>!seen.has(t)),stops:stops.slice(0,8)})
  }
  return rows
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 for garden in [None,'wood','water','village','rock','meadow']:
  scene='garden' if garden else 'nightWalk'
  p.goto(url)
  p.wait_for_function('window.exploreRoutes!==undefined')
  p.tap('#titleOptions');p.tap('#devMap')
  p.select_option('#devScene',scene)
  if garden:p.select_option('#devGarden',garden)
  p.tap('#devRun')
  p.wait_for_function('document.querySelector("#final[open]")||document.body.classList.contains("trackingHouse")')
  for survey in p.evaluate("exploreRoutes()"):
   print(garden or scene,survey,flush=True)
   assert survey['hits']==0 and not survey['missing']
   assert len(set(survey['stops']))>=5
  assert not errors,errors[:2]
 b.close()
server.shutdown()
