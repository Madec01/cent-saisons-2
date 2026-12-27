"""Photos du naturaliste, avec une vraie base IndexedDB de navigateur."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

module = Path(__file__).resolve().parents[1] / 'src/campaign/album.js'
page = """
<button id="openAlbum">Album</button><dialog id="photoAlbum"><div id="albumGrid"></div></dialog>
<div id="albumHint" hidden></div><canvas id="photo" width="32" height="32"></canvas>
"""

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':320,'height':568},has_touch=True,is_mobile=True)
 p.set_default_timeout(10000)
 p.route('**/*',lambda r:r.fulfill(content_type='application/javascript',body=module.read_text()) if r.request.url.endswith('album.js') else r.fulfill(content_type='text/html',body=page))
 errors=[]
 p.on('pageerror',lambda e: errors.append(e.stack))
 p.goto('http://localhost/test/')
 # Deux clichés de la même espèce, une autre espèce et une vue sans lien.
 p.evaluate("""()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('cent-album-/test/',1)
  req.onupgradeneeded=()=>{
   const store=req.result.createObjectStore('views',{autoIncrement:true})
   for(const [caption,species] of [['jour','rabbit'],['soir','rabbit'],['vol','kingfisher'],['mer']])
    store.add({caption,blob:new Blob([caption]),species})
  }
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{req.result.close();resolve()}
 })""")
 def load():
  p.evaluate("""async()=>{window.album=await import('./album.js');album.bindAlbum()}""")
 def shoot(species,color):
  p.evaluate("""([species,color])=>{
   const ctx=photo.getContext('2d')
   ctx.fillStyle=color;ctx.fillRect(0,0,32,32)
   albumHint.hidden=true
   album.keepPhoto(photo,color,species)
  }""",[species,color])
  p.wait_for_selector('#albumHint')
  assert 'indisponible' not in p.inner_text('#albumHint')
 def image():
  return p.evaluate("""async()=>Array.from(new Uint8Array(await album.portraitOf('kingfisher').arrayBuffer()))""")
 load()
 p.wait_for_function("!!album.portraitOf('rabbit')")
 assert p.evaluate("album.portraitOf('rabbit').text()")=='soir'
 assert p.evaluate("album.portraitOf('kingfisher').text()")=='vol'
 p.tap('#openAlbum')
 p.wait_for_selector('figure')
 assert p.locator('figure').count()==4
 p.evaluate('photoAlbum.close()')
 # Délier ne doit ni effacer les anciens clichés ni rétablir d’anciens liens au redémarrage.
 p.evaluate("album.detachPortrait('rabbit')")
 p.reload()
 load()
 p.wait_for_function("!!album.portraitOf('kingfisher')")
 assert not p.evaluate("!!album.portraitOf('rabbit')")
 p.tap('#openAlbum')
 p.wait_for_selector('figure')
 assert p.locator('figure').count()==4
 p.evaluate('photoAlbum.close()')
 shoot('kingfisher','red')
 original=image()
 shoot('kingfisher','green')
 replacement=image()
 assert original!=replacement
 assert 'remplacée' in p.inner_text('#albumHint')
 # Retirer le cliché le plus récent ne rétablit pas le portrait précédent.
 p.tap('#openAlbum')
 p.locator('figure button').first.tap()
 p.get_by_text('Confirmer',exact=True).tap()
 p.wait_for_selector('figure img[alt=green]',state='detached')
 assert image()==replacement
 p.evaluate('photoAlbum.close()')
 for _ in range(12):shoot(None,'blue')
 p.reload()
 load()
 p.wait_for_function("!!album.portraitOf('kingfisher')")
 assert image()==replacement
 p.tap('#openAlbum')
 p.wait_for_selector('figure')
 assert p.locator('figure img').count()==12
 assert p.locator('figure img[alt=blue]').count()==12
 # Une installation neuve, comme la démo, a sa propre collection.
 p.goto('http://localhost/test/demo/')
 load()
 shoot('rabbit','white')
 assert p.evaluate("!!album.portraitOf('rabbit')&&!album.portraitOf('kingfisher')")
 p.goto('http://localhost/test/')
 load()
 p.wait_for_function("!!album.portraitOf('kingfisher')")
 assert image()==replacement
 assert not p.evaluate("!!album.portraitOf('rabbit')")
 assert not errors,errors
 b.close()
 print('Portraits · migration, remplacement, déliage, retrait, 12 autres clichés, reprise et démo OK')
