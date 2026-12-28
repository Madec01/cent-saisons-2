"""Comparer les positions, normales et teintes avec et sans optimisations."""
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
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body=body.replace('const reuse=cached?.ready','const reuse=cached?.ready;if(reuse)window.kept++').replace('geometry(p,c,true)','geometry(p,c,!window.fullScan)').replace('t.coastBins=indexShore(t)','t.coastBins=window.fullScan?null:indexShore(t)')+'''
window.islandTrial=(id,n)=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion',id<=3?'north':id<=7?'opal':id<=12?'wind':'gorges');choose('devIsland',id);choose('devScene',n===60?'result':'turn')
 choose('devTurn',n)
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game.placements,campaign.target?.[0]]
}
window.verify=(place=false)=>{
 const faces=()=>tileList.map(t=>{
  const {start,end,geo}=t.bank
  return ['position','color','normal','uv'].map(id=>{
   const a=geo.attributes[id]
   return a?.array.slice(start/3*a.itemSize,end/3*a.itemSize)||[]
  })
 })
 paused=true;window.fullScan=false;draw(false,true)
 if(place){
  const spot=board.legalCells().find(v=>campaign.allowed(v.q,v.r))
  campaign.place(spot.q,spot.r)
  board=campaign.game.board
  $('season').selectedIndex=SEASONS.indexOf(campaign.game.season)
 }
 window.kept=0
 let a=performance.now();draw(false,true);const hot=faces(),elapsed=performance.now()-a
 window.fullScan=true;dryGround.clear()
 a=performance.now();draw(false,true);const cold=faces(),base=performance.now()-a
 for(const [i,tile] of hot.entries())for(const [j,array] of tile.entries()){
  const other=cold[i][j]
  if(other.length!==array.length||!array.every((n,k)=>n===other[k]))throw Error('Écart au sol '+i+' '+j)
 }
 return [tileList.length,Math.round(elapsed),Math.round(base),window.kept]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.islandTrial!==undefined')
 for id,n in [(1,19),(5,30),(12,42),(13,31)]:
  print(p.evaluate('([id,n])=>islandTrial(id,n)',[id,n]),flush=True)
  print('Sols identiques, durées avec/sans réemploi et index côtier (ms)',p.evaluate('verify()'),flush=True)
  # Le scénario des Gorges démarre à une seule pose de la fin.
  if id in (5,12,13):
   for _ in range(1 if id==13 else 2):
    print('Après pose, géométrie et UV identiques',p.evaluate('verify(true)'),flush=True)
  assert not errors,errors[:2]
 b.close()
srv.shutdown()
