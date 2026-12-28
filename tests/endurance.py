"""Vérifier sur cinq minutes les cinq relevés locaux et l’intégrité de la campagne."""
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
 p.set_default_timeout(780000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('document.getElementById("devBench")!==null')
 saved=p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")
 p.evaluate('devMap.click();devEndurance.click()')
 p.wait_for_function('devPanel.open&&devPanel.querySelector("textarea").value.length>0')
 report=p.evaluate('devPanel.querySelector("textarea").value')
 print(report)
 assert all("Minute "+str(i)+" · " in report for i in range(1,6))
 assert len(report.splitlines())==7 and 'interrompu' not in report and not errors
 assert p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")==saved
 b.close()
srv.shutdown()
