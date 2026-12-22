"""blender -b --factory-startup --python-exit-code 1 -P kit/landmarks.py

Maquettes de la campagne. Les cotes sont celles du jeu (Y vertical, façade +Z).
On assemble les volumes dans Blender, puis on exporte une palette et une liste
indexée de triangles par bâtiment. Un seul maillage par type dans le jeu.
"""
from pathlib import Path
from math import pi, sin, cos, atan2, hypot
import json

import bpy
import bmesh
from mathutils import Vector, Matrix

cream, chalk, stone, slate = 'ffdfa3', 'fff1cd', 'b49880', '334362'
oak, honey, gold, lamp = '613829', 'b16830', 'ffc34b', 'ffd267'
red, teal, dark = 'c63824', '227371', '302939'


def make(color, primitive, center, size=(1, 1, 1), yaw=0, tilt=0):
    piece = bmesh.new()
    primitive(piece)
    transform = Matrix.Translation(Vector(center)) @ Matrix.Rotation(yaw, 4, 'Y')
    transform @= Matrix.Rotation(tilt, 4, 'Z')
    piece.transform(transform @ Matrix.Diagonal(Vector((*size, 1))))
    # Du repère du jeu à celui de Blender.
    piece.transform(Matrix.Rotation(pi/2, 4, 'X'))
    if color not in palette:
        palette.append(color)
    bmesh.ops.triangulate(piece, faces=list(piece.faces))
    vertices = {v: model.verts.new(v.co) for v in piece.verts}
    for face in piece.faces:
        model.faces.new([vertices[v] for v in face.verts]).material_index = palette.index(color)
    piece.free()


def box(color, x, y, z, w, h, d, yaw=0, tilt=0):
    make(color, lambda m: bmesh.ops.create_cube(m, size=1), (x,y,z), (w,h,d), yaw, tilt)


def roundel(color, x, y, z, bottom, top, height, n=10, yaw=0, tilt=0):
    def turn(m):
        bmesh.ops.create_cone(m, cap_ends=True, segments=n, radius1=bottom,
                              radius2=top, depth=height)
        m.transform(Matrix.Rotation(-pi/2, 4, 'X'))
    make(color, turn, (x,y,z), yaw=yaw, tilt=tilt)


def fruit(color, x, y, z, w, h, d):
    make(color, lambda m: bmesh.ops.create_icosphere(m, subdivisions=1, radius=1),
         (x,y,z), (w,h,d))


def gable(x, y, z, width, rise, length, tile):
    # Pignons de chaux, deux versants débordants et leur faîtière.
    def wedge(m):
        rows = [[m.verts.new((u,v,t)) for u,v in [(-width,0),(width,0),(0,rise)]]
                for t in [-length/2,length/2]]
        m.faces.new(rows[0][::-1])
        m.faces.new(rows[1])
        for i in range(3):
            m.faces.new([rows[0][i-1], rows[0][i], rows[1][i], rows[1][i-1]])
    make(cream, wedge, (x,y,z))
    for s in (-1,1):
        box(tile, x+s*width*.55,y+rise*.45+.015,z,hypot(width,rise)*1.13,.034,length+.1,
            tilt=-s*atan2(rise,width))
    box('f09a50',x,y+rise+.03,z,.05,.035,length+.115)


def cidrerie():
    box(stone,0,-.015,-.03,.674,.19,.53)
    box(chalk,0,.233,-.03,.64,.32,.5)
    gable(0,.39,-.03,.32,.28,.5,'b94924')
    for s in (-1,1):
        for x in (-.302,-.119,.119,.302):
            box(oak,x,.238,s*.25-.03,.029,.338,.031)
        box(oak,0,.385,s*.25-.03,.64,.042,.044)
        box(teal,s*.211,.246,.23,.137,.114,.019)
        box(lamp,s*.211,.246,.244,.065,.09,.014)
        box(oak,s*.211,.246,.254,.009,.09,.008)
        for z in (-.135,.038):
            box(oak,s*.322,.223,z,.03,.142,.094)
            box(lamp,s*.34,.223,z,.009,.097,.063)
        box(oak,s*.057,.144,.229,.109,.246,.037)
        box(honey,s*.057,.144,.249,.09,.21,.01)
    box('c8aa86',0,.024,.285,.248,.055,.113)
    # Pomme en relief sur le pignon, cheminée et barriques cerclées.
    for s in (-1,1):
        fruit(red,.031*s,.494,.243,.069,.074,.032)
    box('57843b',.033,.578,.244,.079,.03,.016,tilt=.43)
    box(stone,-.18,.546,-.177,.095,.434,.115)
    box(oak,-.18,.759,-.177,.12,.044,.14)
    for x,z in [(-.287,.33),(-.143,.366),(.289,.31)]:
        roundel(honey,x,.092,z,.071,.071,.186,8)
        for y in (.042,.147):
            roundel(dark,x,y,z,.075,.075,.022,8)
        roundel('e69f4a',x,.184,z,.058,.058,.008,8)


def observatoire():
    roundel(stone,0,-.012,0,.426,.42,.196,12)
    roundel(cream,0,.308,0,.371,.305,.474,12)
    roundel(oak,0,.131,0,.381,.373,.036,12)
    for i in range(12):
        a = (i+.5)*pi/6
        for r,w,h,c in [(.33,.079,.165,oak),(.344,.043,.125,lamp)]:
            box(c,r*sin(a),.378,r*cos(a),w,h,.023,a)
    roundel(slate,0,.551,0,.363,.395,.079,16)
    roundel(gold,0,.591,0,.405,.405,.03,16)
    # Calotte de cuivre patiné. Les marches sur le dôme suivent ses méridiens.
    for y,h,lo,hi,col in [(.605,.101,.368,.35,teal),(.706,.132,.35,.291,'2a8882'),
                           (.838,.092,.291,.18,'37a79b'),(.93,.042,.18,.069,'48b8a3')]:
        roundel(col,0,y+h/2,0,lo,hi,h,16)
    fruit(gold,0,.99,0,.054,.056,.054)
    # Longue-vue orientée vers la droite. Bagues de laiton, lentille bleue.
    for d,r,h,c in [(.283,.091,.389,slate),(.328,.101,.036,gold),
                    (.467,.114,.114,honey),(.516,.122,.042,gold),
                    (.543,.094,.018,dark),(.554,.067,.012,'66e8f4')]:
        a, t = 1.45, .96
        roundel(c,d*sin(a)*sin(t),.724+d*cos(t),d*cos(a)*sin(t),r,r,h,12,a-pi/2,-t)


def chateau():
    box(stone,0,-.01,0,.68,.197,.611)
    box(cream,0,.243,0,.642,.362,.58)
    box(stone,0,.404,0,.69,.041,.604)
    for x in [-.144,0,.144]:
        for s in (-1,1):
            box(chalk,x,.461,.266*s,.083,.086,.084)
    # Herse et porte cintrée.
    for w,c,z in [(.236,stone,.301),(.17,oak,.314)]:
        box(c,0,.126,z,w,.229,.026)
        roundel(c,0,.235,z,w/2,w/2,.026,12,pi/2,-pi/2)
    for i in [-1,0,1]:
        box(honey,.048*i,.158,.332,.019,.24,.009)
    box(dark,0,.191,.339,.17,.025,.014)
    box('c7b09d',0,.019,.385,.24,.05,.156)
    # Donjon et quatre poivrières. Les deux tours avant portent une bannière.
    for x,z,h,r in [(0,-.066,.817,.22)] + [
            (s*.291,b*.246,.536 if b>0 else .646,.122) for b in (-1,1) for s in (-1,1)]:
        main = x == 0
        n = 8 if main else 10
        roundel(chalk,x,h/2-.055,z,r*1.04,r,h+.11,n)
        roundel(stone,x,h-.049,z,r*1.03,r*1.16,.058,n)
        roundel(cream,x,h-.005,z,r*1.16,r*1.16,.042,n)
        for a in (0,-1.57,1.57,pi):
            for d,c,w,y in [(r,slate,.052,.109),(r+.008,lamp,.021,.077)]:
                box(c,x+d*sin(a),h-.148,z+d*cos(a),w,y,.018,a)
        roundel(slate,x,h+.048,z,r*1.31,r,.068,n)
        top = h + (.276 if main else .249)
        roundel('44619a',x,(h+.08+top)/2,z,r*1.04,.012,top-h-.08,n)
        fruit(gold,x,top,z,.029,.038,.029)
        if z>0:
            box(oak,x,top+.077,z,.012,.154,.012)
            box(red,x+.061,top+.109,z,.123,.082,.021,tilt=-.13)
            box(gold,x+.066,top+.109,z,.029,.029,.025,tilt=.78)


def export(name):
    mesh = bpy.data.meshes.new(name)
    model.to_mesh(mesh)
    model.free()
    for c in palette:
        material = bpy.data.materials.get(c) or bpy.data.materials.new(c)
        material.diffuse_color = [pow(v/255,2.2) for v in bytes.fromhex(c)] + [1]
        mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    obj.location.x = len(models)*1.5
    bpy.context.scene.collection.objects.link(obj)
    vertices = {}
    groups = [[] for _ in palette]
    for tri in mesh.polygons:
        assert len(tri.vertices) == 3
        for i in tri.vertices:
            x,y,z = mesh.vertices[i].co
            p = tuple(round(v*1000) for v in (x,z,-y))
            groups[tri.material_index].append(vertices.setdefault(p,len(vertices)))
    print(name,len(vertices),'sommets,',len(mesh.polygons),'triangles')
    return [[v for p in vertices for v in p],list(zip(palette,groups))]


bpy.ops.wm.read_factory_settings(use_empty=True)
models = {}
for build in (cidrerie, observatoire, chateau):
    model = bmesh.new()
    palette = []
    build()
    models[build.__name__.capitalize()] = export(build.__name__.capitalize())

dest = Path(__file__).resolve().parents[1]/'src'/'landmarks.js'
with dest.open('w') as f:
    f.write("""// Généré par kit/landmarks.py dans Blender. Unités en millièmes.
function decode(vertices,groups){
 return groups.map(([color,indices])=>{
  const positions=[]
  for(const i of indices){
   for(let j=0;j<3;j++)positions.push(vertices[3*i+j]/1000)
  }
  return [color,positions]
 })
}
export const landmarks={
""")
    for name,(verts,groups) in models.items():
        f.write(f' {name}:decode({json.dumps(verts,separators=(",",":"))},[\n')
        for group in groups:
            f.write('  '+json.dumps(group,separators=(",",":"))+',\n')
        f.write(' ]),\n')
    f.write('}\n')
