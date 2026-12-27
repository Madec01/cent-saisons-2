"""Lier chaque indice à sa découverte, dans la partie et dans les collections."""
import os,threading,re
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':320,'height':568},has_touch=True,is_mobile=True,service_workers='block',reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 # Monter le vrai Livre sans lancer le rendu du plateau.
 html=re.sub('<script.*?</script>','',Path('index.html').read_text(),flags=re.S)
 html=re.sub('<link rel="modulepreload".*?>','',html)
 p.route(url,lambda r:r.fulfill(content_type='text/html',body=html))
 p.goto(url)
 p.evaluate("""async()=>{
  document.querySelector('#prologue').remove()
  const {storyBook}=await import('./src/campaign/book.js')
  const {prepare,sandbox}=await import('./src/campaign/scenarios.js')
  const {locks,readLock}=await import('./src/campaign/locks.js')
  const {volumes}=await import('./src/campaign/volumes.js')
  window.bind=c=>{
   window.c=c
   storyBook(c,{collect:id=>c.collect(id),coffer:(id,after,i)=>{
    c.takeChest(id,i)
    if(window.solve)c.recordChest(id,i,locks[id].chests[i].goal)
    after()
   }})
  }
  window.restore=()=>bind(sandbox(c.export()))
  window.library=id=>{
   const book=c.bookFor(id),lock=locks[id]
   book.count=5
   book.items=volumes[id].objects.map(o=>o.id).reverse()
   if(lock)book.lock=readLock(id,undefined,0)
   c.data.port=id
   mapBook.click()
  }
  bind(prepare({id:1,scene:'key'}))
  storyButton.click()
 }""")
 def shot(name):
  if os.getenv('CAPTURES'):
   p.screenshot(path=os.environ['CAPTURES']+'/'+name+'.png')
 def check():
  assert p.evaluate('tale.scrollWidth<=tale.clientWidth+1')
  assert not errors,errors
 row=p.locator('.taleRow').first
 link=p.locator('.chapterFind')
 assert 'Objet à ramasser' in row.inner_text()
 assert p.locator('.sealed .chapterMark').count()==0
 row.tap()
 assert 'Ramasser' in link.inner_text() and 'éternue' not in link.inner_text()
 link.tap()
 assert p.evaluate("c.book.items.includes('key')")
 p.evaluate('restore();mapBook.click()')
 assert 'Objet trouvé' in row.inner_text()
 shot('sommaire')
 row.tap()
 assert 'La clé qui éternue' in link.inner_text()
 link.scroll_into_view_if_needed()
 check();shot('cle')
 link.tap()
 assert p.is_visible('.objectStage canvas')
 p.tap('#contents')
 assert 'La clé qui éternue' in link.inner_text()
 link.tap()
 p.keyboard.press('Escape')
 assert 'La clé qui éternue' in link.inner_text()
 p.tap('#taleClose')
 p.evaluate('library(4)')
 row.tap()
 assert 'Ouvrir' in link.inner_text() and 'coquille' not in link.inner_text()
 link.tap()
 assert 'Reprendre' in link.inner_text()
 p.evaluate('window.solve=true')
 link.tap()
 assert 'Fragment retrouvé' in link.inner_text() and 'coquille' in link.inner_text()
 check();shot('fragment')
 p.tap('#taleClose')
 print('Ramassage, sauvegarde, relecture, coffre et fragment OK')
 for i in range(1,19):
  p.evaluate('library',i)
  assert p.locator('.chapterMark').count()==3
  check()
  row.tap()
  for slot in range(3):
   if i>=8:assert ('Fil retrouvé' if i<=12 else 'Pierre éveillée') in link.inner_text()
   assert link.locator('canvas').count()==1
   check()
   p.locator('.reading .primary').tap()
  assert not link.count()
  p.tap('#taleClose')
 p.evaluate("c.bookFor(1).items=['seed'];c.data.port=1;mapBook.click()")
 assert 'Objet à trouver' in row.inner_text()
 assert 'Objet trouvé' in p.locator('.taleRow').nth(2).inner_text()
 p.locator('.taleRow').nth(1).evaluate("el=>el.scrollIntoView({block:'center'})")
 shot('ordre')
 row.tap()
 assert not link.locator('canvas').count() and not p.is_visible('.chapterFind strong')
 check()
 print('18 îles, ordre libre, aucun nom dévoilé avant la collecte OK')
 b.close()
server.shutdown()
