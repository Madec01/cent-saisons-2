"""Tester les deux installations sur le même domaine, puis couper le réseau."""
import os
from pathlib import Path
import subprocess
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
slot = subprocess.check_output(['node','--input-type=module','-e',"""
import {prepare} from './src/campaign/scenarios.js'
const data=prepare({id:7,scene:'chart'}).data
for(let n=8;n<=18;n++)delete data.books[n]
console.log(JSON.stringify(data))
"""],text=True)

class Server(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def copyfile(self,source,output):
        try:
            super().copyfile(source,output)
        except (ConnectionResetError,BrokenPipeError):
            pass

ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Server)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=[
        '--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox',
        '--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    ctx=browser.new_context(is_mobile=True,has_touch=True,viewport={'width':360,'height':740})
    page=ctx.new_page()
    page.set_default_timeout(120000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack))
    page.goto(url+'manifest.webmanifest')
    page.evaluate("""async raw=>{
      localStorage.setItem('cent-saisons-2.campaign.v1','test')
      localStorage.setItem('cent-saisons-demo.campaign.v1',raw)
      await navigator.serviceWorker.register('./sw.js')
      await navigator.serviceWorker.ready
    }""",slot)
    page.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{
      skipLogo.click();skipLogo.click()
      new MutationObserver(()=>{
        const n=document.querySelector('#chronicle[open]')
        if(n)window.seen=n.textContent
      }).observe(document.body,{childList:true,subtree:true})
    })""")
    for offline in (False,True):
        ctx.set_offline(offline)
        page.goto(url+'demo/',wait_until='domcontentloaded')
        page.wait_for_function("document.getElementById('offlineStatus').textContent.startsWith('Prêt')")
        page.wait_for_selector('#prologue',state='detached')
        assert page.evaluate('navigator.serviceWorker.controller.scriptURL')==url+'demo/sw.js'
        assert len(page.evaluate('caches.keys()'))==2
        page.evaluate('campaignStart.click()')
        if offline:
            page.wait_for_timeout(4900)
            assert not page.evaluate('window.seen')
        else:
            page.wait_for_function("window.seen?.includes('À suivre')")
            # À la quatrième ligne, « Passer » cède la place au bouton de fin.
            page.locator('#leaveChapter:visible, #leaveChapter[hidden] ~ #advanceChapter:visible').first.tap()
            page.wait_for_selector('#chronicle',state='hidden')
        assert page.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")=='test'
        assert not page.locator('#devPanel,#devMap,#windSea').count()
        assert page.is_visible('#opal')
        page.evaluate('fragments.click()')
        assert page.locator('#leaves h3').count()==8
        assert page.locator('.reread').count()==7
        if offline:
            page.locator('.reread').last.tap()
            page.wait_for_selector('#chronicle[open]')
            if page.locator('#chapterText .legible').count()<4:
                page.tap('#advanceChapter')
            assert page.locator('#chapterText .legible').count()==4
            page.tap('#advanceChapter')
            page.wait_for_selector('#chronicle',state='hidden')
        page.evaluate('logbook.close()')
        assert not errors,errors
    browser.close()
server.shutdown()
print('Démo mobile · caches distincts, feuillets, épilogue unique et reprise hors connexion OK')
