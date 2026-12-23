"""Depuis la racine : blender -b --factory-startup --python-exit-code 1 -P kit/brindelune.py
Modèles en Z vertical, façade vers -Y. Export compact pour le paysage et le livre.
"""
import bpy, math, json
from pathlib import Path
from math import sin,cos,pi
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
mats={}
out={}
gold,honey,cream,ink,blue,turq,wood='ffc04a','c87928','fff2bd','183452','327bc9','73def0','713d39'
def piece(c,bevel=0):
 o=bpy.context.object
 if bevel:
  bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
  m=o.modifiers.new('Chanfrein','BEVEL')
  m.width=bevel
  m.segments=1
  bpy.ops.object.modifier_apply(modifier=m.name)
 if c not in mats:
  m=mats[c]=bpy.data.materials.new(c)
  m.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
 o.data.materials.append(mats[c])
def box(x,y,z,w,d,h,c,a=0,b=.015):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(0,a,0))
 bpy.context.object.scale=(w,d,h)
 piece(c,b)
def gem(x,y,z,w,d,h,c,a=0):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=(x,y,z),rotation=(0,a,0))
 bpy.context.object.scale=(w,d,h)
 piece(c)
def ring(x,y,z,r,d,c):
 bpy.ops.mesh.primitive_torus_add(major_segments=16,minor_segments=6,major_radius=r,minor_radius=d,location=(x,y,z),rotation=(pi/2,0,0))
 piece(c)
def star(x,y,z,r,c):
 points=[(x+sin(i*pi/5)*r*(.46 if i%2 else 1),y,z+cos(i*pi/5)*r*(.46 if i%2 else 1)) for i in range(10)]
 mesh=bpy.data.meshes.new('Astre')
 faces=[(j,i,(i+1)%10) if j==11 else (j,(i+1)%10,i) for i in range(10) for j in [10,11]]
 mesh.from_pydata(points+[(x,y-r*.35,z),(x,y+r*.35,z)],[],faces)
 o=bpy.data.objects.new('Astre',mesh)
 bpy.context.collection.objects.link(o)
 bpy.context.view_layer.objects.active=o
 piece(c)
def finish(name,offset):
 bpy.ops.object.select_all(action='DESELECT')
 for o in bpy.context.scene.objects:
  if o.type=='MESH' and o.name not in out:o.select_set(True)
 bpy.ops.object.join()
 o=bpy.context.object
 o.name=name
 bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
 mesh=o.data
 mesh.calc_loop_triangles()
 verts=[round(a*1000) for v in mesh.vertices for a in (v.co.x,v.co.z,-v.co.y)]
 groups={}
 for tri in mesh.loop_triangles:
  groups.setdefault(mesh.materials[tri.material_index].name,[]).extend(tri.vertices)
 out[name]=[verts,list(groups.items())]
 o.location.x=offset
# Clé de la gare, anneau, deux ailettes et cristal facetté.
box(0,0,-.27,.14,.15,1.18,gold,b=.028)
for i in [-.79,-.56]:box(.16,0,i,.39,.16,.13,honey)
for i in [.13,.23,-.88]:box(0,0,i,.26,.22,.07,cream)
ring(0,0,.54,.32,.067,gold)
for s in [-1,1]:
 gem(s*.34,0,.5,.16,.08,.23,honey,s*.6)
 gem(s*.34,-.065,.51,.1,.047,.16,turq,s*.6)
star(0,0,.55,.24,gold)
gem(0,-.101,.55,.088,.05,.1,blue)
finish('key',-3)
# Volet en cinq lames, barres de renfort et clous de laiton.
for i in range(-2,3):box(i*.247,0,0,.24,.135,1.51-.035*i*i,blue if i%2 else '4b9ce1')
for s in [-1,1]:
 box(0,-.083,s*.48,1.26,.085,.134,ink)
 for i in [-1,1]:gem(i*.48,-.131,s*.48,.053,.038,.053,gold)
 box(-.649,-.05,s*.48,.12,.19,.28,honey)
 box(0,.085,s*.49,1.18,.06,.12,'204975')
ring(0,-.1,0,.299,.024,cream)
star(0,-.108,0,.252,gold)
gem(.50,-.13,-.07,.084,.085,.084,honey)
finish('shutter',0)
# Graine ambrée, calice et pousses vert d'eau.
gem(0,0,-.13,.53,.42,.69,honey)
gem(0,-.06,-.07,.48,.416,.6,gold)
for s in [-1,1]:
 gem(s*.29,-.19,-.45,.138,.18,.475,'1e887e',s*.68)
 gem(s*.24,0,.535,.19,.08,.38,'56cfa7',s*.9)
 gem(s*.21,-.064,.51,.04,.027,.29,cream,s*.9)
box(0,0,.41,.068,.07,.45,'285e52')
star(0,-.463,-.075,.288,cream)
for x,z in [(-.22,.16),(.23,.2),(0,-.44)]:gem(x,-.37,z,.046,.039,.046,cream)
finish('seed',3)
# La petite maison du frontispice.
box(0,0,-.08,1.27,.95,1.03,'ffd699',b=.03)
box(0,0,.275,.84,.91,.84,'ffe8b8',pi/4)
for s in [-1,1]:
 box(s*.4,0,.605,1.14,1.22,.15,'bb5139',s*pi/4)
 box(s*.4,-.608,.587,1.2,.09,.10,wood,s*pi/4)
 for t in [-1,1]:
  box(s*.466,t*.3,-.745,.13,.14,.45,wood,-s*t*.24)
  box(s*.462,t*.31-.05,-.96,.204,.31,.12,wood)
 box(s*.422,-.52,-.054,.256,.1,.56,blue,s*.085)
 for z in [-.24,.13]:box(s*.422,-.58,z,.225,.03,.046,ink)
 box(s*.641,0,-.08,.046,.42,.45,wood)
 box(s*.665,0,-.08,.04,.31,.34,gold)
box(0,-.51,-.08,.55,.07,.63,wood)
box(0,-.55,-.08,.455,.047,.535,gold)
box(0,-.585,-.08,.042,.04,.544,wood)
box(0,-.588,-.08,.46,.045,.042,wood)
box(0,-.59,-.399,.67,.22,.081,wood)
box(-.48,.21,.76,.207,.19,.68,wood)
box(-.48,.21,1.08,.263,.26,.11,'cd7344')
star(0,-.514,.516,.164,honey)
finish('house',6)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Brindelune.blend'),compress=True)
(root/'src/campaign/relics.js').write_text('// Généré dans Blender par kit/brindelune.py. Coordonnées en millièmes.\nexport const relics='+json.dumps(out,separators=(',',':'))+'\n')
