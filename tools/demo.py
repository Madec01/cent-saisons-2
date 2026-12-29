"""Construit l’édition installable de sept îles, dans un répertoire vide."""
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]).resolve()
out.mkdir(parents=True, exist_ok=True)
if any(out.iterdir()):
    raise SystemExit('Choisir un dossier de sortie vide.')

def cut(text, start, end, replacement=''):
    left = text.index(start)
    return text[:left] + replacement + text[text.index(end, left):]

def worker_files():
    return json.loads((root/'sw.js').read_text().split('revisions=')[1].split('// Runtime')[0])

# Une liste fermée de ressources du jeu, sans modèles de travail ni outils.
exclude = re.compile(r'assets/seals/(wind|gorges)\.webp|src/(campaign/(gorge-.*|wind-.*|loom.*|developer|performance|scenarios)|data/(high-sails|gorge-.*))\.js|assets/audio/soundtrack/(V[1-9ABC]|cimes|voiles|G[0-4])\.mp3')
for name in [*worker_files(), 'sw.js', 'LICENSE', 'CREDITS.md', 'vendor/LICENSE-three.txt',
             'assets/atlas/OFL.txt', 'assets/audio/soundtrack/credits.json']:
    if name=='loom.css' or exclude.fullmatch(name):
        continue
    (out/name).parent.mkdir(exist_ok=True, parents=True)
    shutil.copyfile(root/name, out/name)

def edit(name, transform):
    path = out/name
    path.write_text(transform(path.read_text()))

def html(s):
    s = s.replace('<link rel="stylesheet" href="./loom.css">', '')
    s = re.sub(r'<button id="gorges".*?</button>', '', s, flags=re.S)
    s = re.sub(r'<dialog id="devPanel".*?</dialog>', '', s, flags=re.S)
    s = re.sub(r'<button [^>]*(?:id="(?:devMap|devEnd|devMenu|windSea|gorges)"|data-tune="(?:wind|gorges)")[^>]*>.*?</button>', '', s, flags=re.S)
    s = s.replace('Cent Saisons · Le réveil des îles', 'Cent Saisons · Démo')
    s = s.replace('Installer le jeu', 'Installer la démo').replace('Installer Cent Saisons', 'Installer la démo de Cent Saisons')
    s = s.replace('Le réveil des îles', 'Démo · Sept îles')
    s = s.replace('Exporte tes parties pour les transférer vers une autre adresse ou un autre appareil.',
                  'Exporte ta partie pour la reprendre dans le jeu complet ou sur un autre appareil.')
    return re.sub(r"V[45][.]\d+(?:[.]\d+)?", "Démo 1.91", s)

edit('index.html', html)
manifest = json.loads((out/'manifest.webmanifest').read_text())
manifest.update(name='Cent Saisons · Démo', short_name='Cent · Démo',
                description='Sept îles à réveiller, de Brindelune à Encremer.')
(out/'manifest.webmanifest').write_text(json.dumps(manifest, indent=2, ensure_ascii=False)+'\n')

def main(s):
    s = s.replace("import {developer} from './campaign/developer.js'", '')
    s = cut(s, ' developer(campaign,{', " $('shoals').onclick=")
    s = s.replace("track.area==='gorges'?'Le chant du défilé':", '').replace("area==='gorges'?'G0':",'')
    return s.replace("track.area==='wind'?'Carte des cimes':", '').replace("area==='wind'?'cimes':", '').replace("area==='wind'?'voiles':", '')

edit('src/main.js', main)
for source in ['nature-data','nature-memories','escales']:
    edit('src/campaign/'+source+'.js', lambda s: re.sub(r'// HORS DEMO.*?// FIN HORS DEMO','',s,flags=re.S))
edit('src/campaign/harmony.js', lambda s: cut(cut(cut(s, ' // Hautes-Voiles', '\n]'), ' // Hautes-Voiles', '\n]'), " ['La couronne des facteurs'", '\n]'))
edit('src/campaign/lessons.js', lambda s: cut(cut(s, ' // Hautes-Voiles', '\n]'), 'const wind=', '\n', 'const wind=land'))
edit('src/campaign/cycle-ui.js', lambda s: cut(s, ' if(isWind(c.id))Object.assign(source,', '\n'))
edit('src/campaign/regions.js', lambda s: cut(s, " {id:'wind'", '\n]'))
edit('src/campaign/chart.js', lambda s: cut(s, '  if(regions[3]&&accessible(regions[3]', '  for(const sea of regions)').replace(',[3,684,1196,63,-.09],[4,769,689,49,.028]', ''))
edit('src/campaign/music.js', lambda s: cut(s, 'export const windAlbums=', 'const playlists=', 'export const windAlbums=[],gorgeAlbums=[]\n'))
edit('src/campaign/portraits.js', lambda s: cut(s, '// Les trois voyageurs des Hautes-Voiles', 'export function portrait').replace('island>=8 ? windPortraits[id] : ', ''))
edit('src/campaign/interface.js', lambda s: cut(s, 'const windHand=', '\n', 'const windHand=[]'))
edit('src/campaign/nautical-atlas.js', lambda s: s.replace(",8:'Sur la route des baleines',12:'Le vent tourne les pages'", ''))
edit('src/data/story.js', lambda s: cut(cut(s, "    3: { name: 'Les Hautes-Voiles'", '\n'), '    seliane: {', '    encremer: {'))

edit('src/data/story.js', lambda s: cut(s, "    4: { name: 'Terres des Gorges'", '\n'))
def campaign(s):
    s = cut(s, 'export const CAMPAIGN_SIZE = ', '\n', 'export const CAMPAIGN_SIZE = 7;')
    s = cut(s, "  { id: 3, name: 'Les Hautes-Voiles'", '];')
    s = cut(s, '  if (highSails[n]', '  // Dans les Brumes')
    return re.sub(r"^  if \(k === [23]\) return .*Hautes-Voiles.*$", '', s, flags=re.M)

edit('src/data/campaign.js', campaign)

def journal(s):
    data = subprocess.check_output(['node', '--input-type=module', '-e',
        "import {pages,messages} from './src/campaign/journal.js'; console.log(JSON.stringify([pages.slice(0,8),messages.slice(0,8)]))"], cwd=root)
    pages, messages = json.loads(data)
    lines = s.split('const drawings=[\n')[1].splitlines()[:8]
    return ('export const pages='+json.dumps(pages, ensure_ascii=False)+'\nexport const messages='+
            json.dumps(messages, ensure_ascii=False)+'\n'+s[s.index('export function sheets'):s.index('const drawings=')]+
            'const drawings=[\n'+'\n'.join(lines)+'\n]\n'+s[s.index('export function sketch'):])

edit('src/campaign/journal.js', journal)
def engraving(s):
    s = cut(s, ' function wave(', ' function cradle(')
    s = cut(s, ' function stairs()', ' function landscape()')
    s = cut(s, '   case 8:', '\n  }\n }\n // Encre')
    s = cut(s, '    if(revive)from(', '    break')
    return s.replace('case 12:', '').replace('||id===12', '').replace('const revive=id===12', 'const revive=false')
edit('src/campaign/engraving.js', engraving)
edit('src/campaign/afterword.js', lambda s: cut(cut(s, ' if(id===7)return', '\n}'), 'function convoy()', 'function seed()').replace('id===12?thread():lines[1]?seed():convoy()', 'seed()'))

# Les fonctions spécifiques à la région absente sont inaccessibles. On conserve
# les points d’extension du moteur commun, avec des registres vides.
empty = {name:'{}' for name in 'gorgeRelics echoes gorgeCrops gorgeTales gorgeIslands gorgeCast gorgeRewards gorgeStories gorgeTerrain gorgeNames windTales highSails windModels looms loomModels windCast windRewards windNames windGrass windSoils windForecast'.split()}
empty.update(gorgeFace='()=>null',isGorge='()=>false',registerGorge='()=>{}',gorgeCourses='[]',gorgeGoals='[]',gorgeStars='[]',windCovers='[]', windTree='null', threadDye='()=>null', registerWind='()=>{}')
def without_region(m):
    return 'const '+','.join(name+'='+empty.get(name, 'undefined') for name in map(str.strip, m[1].split(',')))

def runtime(s):
    s = re.sub(r"^import \{([^}]+)\} from '[^']*/(?:gorge-[^']+|wind-[^']+|loom[^']+|high-sails)\.js';?$", without_region, s, flags=re.M)
    return s.replace('cent-saisons-2.', 'cent-saisons-demo.')

# Supprimer aussi les notices des régions hors démo, en gardant les identifiants.
demo_wonders = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    "import {catalogue} from './src/campaign/wonders.js'; console.log(JSON.stringify(catalogue(7).map(w=>String(w.id).padStart(2,'0'))))"
],cwd=root))
edit('src/campaign/wonders.js', lambda s: re.sub(r"^ \[(\d+),'.*$",lambda m: m[0] if m[1].zfill(2) in demo_wonders else '',s,flags=re.M))
for file in (out/'src').rglob('*.js'):
    edit(file, runtime)
    if re.search(r'Hautes-Voiles|cent-saisons-2\.|/developer\.js|/scenarios\.js', file.read_text()):
        raise ValueError(file)
# Les planches suivent les mêmes limites que le catalogue de la démo.
demo_species = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    "import {species} from './src/campaign/nature-data.js'; console.log(JSON.stringify(species.map(s=>s.id)))"
],cwd=out))
for plate in (out/'assets/nature').glob('*.webp'):
    if plate.stem not in demo_species:
        plate.unlink()
for plate in (out/'assets/wonders').glob('*.webp'):
    if plate.stem not in demo_wonders:
        plate.unlink()
edit('sw.js', lambda s: s.replace('cent-saisons-2:', 'cent-saisons-demo:'))
def credits(s):
    s = cut(s, '## Les Hautes-Voiles', 'La [signature', '## Son\n\n')
    s = s.replace('Le chêne, le saule argenté et le cerisier', 'Le chêne et le saule argenté')
    return re.sub(r'\[([^\]]+)\]\((?:tools|kit)/[^)]+\)',r'\1',s).replace('jeanne.py','le script de rendu')
edit('CREDITS.md', credits)
def styles(s):
    s = cut(s, '/* Mode développeur */', '@media(max-width:359px){.release')
    return cut(s, '/* Sur le dernier pli du papier', '.marginSketch{')
edit('campaign.css', styles)
for file in [out/'LICENSE',out/'index.html',*(out/'src').rglob('*.js')]:
    edit(file, lambda s: '\n'.join(line.rstrip() for line in s.split('\n')).rstrip()+'\n')
# Les planches de la démo sont indépendantes des régions jouables.
# Ajouter l’épilogue après le contrôle des modules de la campagne.
def preview_edits(name, pairs):
    def apply(text):
        for before, after in pairs:
            if text.count(before) != 1:
                raise ValueError(f'Raccord de la démo introuvable dans {name} : {before}')
            text = text.replace(before, after)
        return text
    edit(name, apply)

preview_edits('src/main.js', [
    ("import {snowTracks}", "import {previewBeyond} from './campaign/epilogue.js'\nimport {snowTracks}"),
    ("if(graphicsLost||reading){stamp=now;return}", "if(graphicsLost||reading||$('beyond')?.open){stamp=now;return}"),
    ("clearDeparture();ui();openResult()}", "clearDeparture();ui();openResult(true)}"),
    ("function openResult(){\n recapWonders()\n stampResult(campaign,playSound)\n unfollowHouse()\n chapterUI.end()", "function openResult(first=false){\n recapWonders()\n stampResult(campaign,playSound)\n unfollowHouse()\n chapterUI.end()\n previewBeyond(campaign,first)"),
    (" const dawn=complete&&!tour44.replay", " const first=!tour44.replay\n const dawn=complete&&first"),
    (" try{openResult()}finally{preparing=false}", " try{openResult(first)}finally{preparing=false}"),
])
preview_edits('src/campaign/engraving.js', [
    ("export function engraving(canvas,id){", "export function engraving(canvas,id,extra){"),
    ("const tick=still?0:Math.floor(seconds*16)", "const tick=still?0:Math.floor(seconds*(extra?30:16))"),
    ("last=tick;t=still?13:seconds;age=still?22:seconds;rnd=random(932)", "last=tick;t=still&&!extra?13:seconds;age=still&&!extra?22:seconds;rnd=random(932)"),
    ("  from(0,4.43,()=>dry('ciel',0,0,W,491,sky))\n  landscape()", "  from(0,extra?.9:4.43,()=>dry('ciel',0,0,W,491,sky))\n  if(extra)extra({age,pen,oval,fade,group,glow,star,ship,ground,birds,cottage,leaf,hatch,ease,ink,blue,green,paper,gold,rust,sun})\n  else landscape()"),
])
shutil.copyfile(root/'tools/demo-epilogue.js',out/'src/campaign/epilogue.js')

size = round(sum(f.stat().st_size for f in out.rglob('*') if f.is_file())/1e6)
edit('index.html', lambda s: re.sub('Environ [0-9]+ Mo', f'Environ {size} Mo', s))
(out/'tools').mkdir()
shutil.copyfile(root/'tools/offline.mjs', out/'tools/offline.mjs')
subprocess.run(['node',out/'tools/offline.mjs'],check=True)
(out/'tools/offline.mjs').unlink()
(out/'tools').rmdir()
print(f'Démo 1.91 · {size} Mo · {out}')
