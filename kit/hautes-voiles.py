"""Depuis la racine du jeu, blender -b --factory-startup --python-exit-code 1 -P kit/hautes-voiles.py"""
import bpy,json
from pathlib import Path
from math import sin,cos,tau

root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
models,materials={},{}
vertices,polys,colors={},[],[]
wood,dark,copper='925835','492a25','b06b39'
paper,ink,scarlet,gold='f4dba5','263b40','c43722','eda748'
jade,slate,glaze='386962','435162','669585'

def face(points,c):
    ids=[vertices.setdefault((round(x,3),round(-z,3),round(y,3)),len(vertices)) for x,y,z in points]
    ids=list(dict.fromkeys(ids))
    if len(ids)>2:polys.append(ids);colors.append(c)

def skin(rows,c):
    face(rows[0][::-1],c)
    face(rows[-1],c)
    for lower,upper in zip(rows,rows[1:]):
        for i in range(len(lower)):
            face([lower[i-1],lower[i],upper[i],upper[i-1]],c)

def box(x,y,z,w,h,d,c):
    skin([[(x+i*w/2,y+dy*h/2,z+j*d/2) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]]
          for dy in (-1,1)],c)

def rounds(x,y,z,r,h,c,n=6):
    skin([[(x+a*r*sin(i*tau/n),y+dy*h,z+a*r*cos(i*tau/n)) for i in range(n)]
          for dy,a in [(-1,.45),(-.42,1),(.48,.93),(1,.5)]],c)

def finish(name):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(list(vertices),[],polys)
    mesh.validate()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.location=(len(models)%5,-1.35*(len(models)//5),0)
    palette=list(dict.fromkeys(colors))
    for c in palette:
        if c not in materials:
            mat=materials[c]=bpy.data.materials.new(c)
            mat.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
        mesh.materials.append(materials[c])
    for f,c in zip(mesh.polygons,colors):f.material_index=palette.index(c)
    mesh.calc_loop_triangles()
    groups={}
    for tri in mesh.loop_triangles:
        groups.setdefault(palette[tri.material_index],[]).extend(tri.vertices)
    models[name]=[[round(d*1000) for v in mesh.vertices for d in (v.co.x,v.co.z,-v.co.y)],list(groups.items())]
    vertices.clear();polys.clear();colors.clear()

def roof(y,w,d,h,c):
    # Arêtiers retroussés. Deux pentes concaves successives, puis la ligne du faîte.
    rows=[]
    for f,v,lift in [(1,-.12,.39),(1,0,.39),(.73,.18,.11),(.44,.62,.03),(.32,1,0)]:
        row=[]
        for i,j in [(-1,1),(-.57,1),(0,1),(.57,1),(1,1),(1,0),(1,-1),(.57,-1),(0,-1),(-.57,-1),(-1,-1),(-1,0)]:
            row.append((i*w*f*.5,y+h*(v+lift*(i*j)**4),j*d*max(.04,(f-.32)/.68)*.5))
        rows.append(row)
    skin(rows,c)
    box(0,y+h,0,.42*w,.021,.022,ink)
    for s in [-1,1]:
        box(s*.20*w,y+h+.009,0,.019,.027,.02,gold)

def storey(y,w,d,h,c,open_sides=False,paint=dark):
    box(0,y,0,w+.047,.024,d+.059,wood)
    if not open_sides:
        box(0,y+h/2,0,w,h,d,paper)
        box(0,y+h*.43,d/2,.056,h*.86,.015,paint)
    for s in [-1,1]:
        for u in [-1,1]:
            box(w*.49*s,y+h*.48,d*.49*u,.023,h,.023,paint)
            if not open_sides:
                box(w*.293*s,y+h*.56,d*.5*u,w*.21,h*.36,.012,ink)
                box(w*.293*s,y+h*.56,(d*.5+.007)*u,w*.164,h*.271,.004,'f7b252')
                box(w*.293*s,y+h*.56,(d*.5+.009)*u,.008,h*.36,.005,copper)
    box(0,y+h-.014,0,w+.037,.026,d+.044,paint)
    roof(y+h,w*1.41,d*1.55,.105,c)

def stilts(y,w,d):
    for i in [-1,1]:
        for j in [-1,1]:box(i*w*.46,y*.5-.045,j*d*.46,.029,y+.09,.029,dark)

for n,(w,d,y,c) in enumerate([(.303,.222,.041,jade),(.267,.209,.118,slate),(.276,.246,.045,'894338'),(.319,.237,.065,ink)]):
    stilts(y,w,d)
    storey(y,w,d,.149,c)
    if n==3:storey(y+.238,.19,.175,.1,jade,True,scarlet)
    if n==1:
        for i in range(4):box(0,.098-i*.032,.169+i*.028,.084,.032,.029,wood)
    else:box(0,.023,0,.082,.046,d+.101,copper)
    finish('MaisonVent'+str(n) if n<3 else 'AubergeVent')

for name,floors,c in [('Eglise',3,jade),('Phare',3,slate),('Tour',2,ink),('Chateau',3,'88443a'),('Observatoire',2,jade)]:
    w=.48 if name=='Chateau' else .322
    box(0,.021,0,w+.076,.111,w+.076,'79776e')
    for i in range(floors):
        storey(.081+i*.237,w-i*.048,w-i*.048,.16,c,i>0,scarlet)
    y=.081+floors*.237
    box(0,y+.031,0,.019,.156,.019,dark)
    rounds(0,y+.067,0,.037,.041,gold)
    finish(name+'Vent')

for name,w,d in [('Ferme',.38,.29),('Bergerie37',.337,.205),('Moulin',.304,.284),('Hydro',.263,.243),('Cidrerie',.315,.266)]:
    stilts(.059,w,d)
    storey(.059,w,d,.18,slate if name in ['Moulin','Hydro'] else '7c4c3a')
    if name in ['Moulin','Hydro']:box(0,.124,.144,.035,.038,.16,wood)
    else:
        for i in range(3):rounds(.12,.044,.18+i*.033,.041,.046,'d9aa57')
    finish(name+'Vent')

for name,w in [('Lavoir',.266),('Halle310',.258),('Etal',.197),('Puits',.154),('Fontaine',.248),('Chantier',.291)]:
    stilts(.026,w,.167)
    storey(.026,w,.167,.155,jade if w>.23 else 'ae5338',True)
    if name in ['Puits','Fontaine']:rounds(0,.058,0,.069,.042,'848c7f',8)
    else:box(0,.063,.029,w,.066,.082,copper)
    finish(name+'Vent')

for i in range(15):box(0,.03,.075*i,.276,.037,.072,wood if i%3 else copper)
for s in [-1,1]:
    for j in range(4):box(.125*s,0,.345*j,.038,.262,.04,dark)
    box(.243*s,.03,.88,.289,.036,.212,wood)
    box(.35*s,.153,.96,.024,.313,.024,scarlet)
    rounds(.35*s,.303,.96,.043,.063,gold)
finish('PortVent')

# Barque à fond plat, proue relevée et petit toit de nattes.
for s in [-1,1]:
    skin([[(s*x,y,z) for x,y in [(0,-.013),(0,.045),(w,.066),(w*.8,-.012)]]
          for z,w in [(-.29,.009),(-.17,.085),(.16,.085),(.309,.008)]],wood)
    box(.061*s,.08,0,.011,.081,.164,dark)
    face([(.096*s,.122,-.103),(.096*s,.122,.103),(0,.152,.103),(0,.152,-.103)],'c89e5e')
finish('BarqueVent')

rounds(0,-.062,0,.036,.048,'fc5732',8)
box(0,-.065,.033,.014,.027,.014,'ffd264')
box(0,-.012,0,.007,.038,.007,dark)
box(0,-.119,0,.01,.042,.01,gold)
finish('LanterneVent')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Hautes-Voiles.blend'),compress=True)
(root/'src/campaign/wind-models.js').write_text("""// Généré par kit/hautes-voiles.py dans Blender. Coordonnées en millièmes.
const mesh="""+json.dumps(models,separators=(',',':'))+"""
export const windModels=Object.fromEntries(Object.entries(mesh).map(([name,[p,parts]])=>[name,
 parts.map(([color,ids])=>[color,ids.flatMap(i=>[p[i*3]/1000,p[i*3+1]/1000,p[i*3+2]/1000])])
]))
""")
