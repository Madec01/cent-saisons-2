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
joint=None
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
 if joint:
  # Conserver les groupes après la réunion des pièces et dans le .blend.
  o.vertex_groups.new(name=joint).add(list(range(len(o.data.vertices))),1,'REPLACE')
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
 if o.vertex_groups:
  groups={g.name:[] for g in o.vertex_groups}
  for v in mesh.vertices:
   for link in v.groups:groups[o.vertex_groups[link.group].name].append(v.index)
  out[name].append(groups)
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
# La maison prend la forme de la graine. Les bords de toit remontent
# au-dessus de la porte et la pointe se penche vers le levant.
def surface(name,points,faces,color):
 m=bpy.data.meshes.new(name)
 m.from_pydata(points,[],faces)
 o=bpy.data.objects.new(name,m)
 bpy.context.collection.objects.link(o)
 bpy.context.view_layer.objects.active=o
 piece(color)
def beam(a,b,w,c):
 a,b=Vector(a),Vector(b)
 bpy.ops.mesh.primitive_cylinder_add(vertices=8,radius=w,depth=(b-a).length,location=(a+b)/2)
 bpy.context.object.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
 piece(c)
def shell(name,rows,c):
 n=len(rows[0])
 faces=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(rows)-1) for j in range(n)]
 faces.extend([tuple(reversed(range(n))),tuple(range((len(rows)-1)*n,len(rows)*n))])
 surface(name,sum(rows,[]),faces,c)
def loop(x,y,z,r,depth=1,n=20):
 return [(x+sin(2*pi*i/n)*r,y-cos(2*pi*i/n)*r*depth,z) for i in range(n)]
def turn(a):
 o=bpy.context.object
 x,y,z=o.location
 o.location=(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z)
 o.rotation_euler.rotate_axis('Z',a)
def arch(x,y,z,w,h,depth,c):
 r=w/2
 face=[(x-r,z),(x+r,z)]+[(x+r*cos(i*pi/12),z+h-r+r*sin(i*pi/12)) for i in range(13)]
 n=len(face)
 surface("Porte",[(u,v,t) for v in [y-depth/2,y+depth/2] for u,t in face],
  [tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],c)
shell('Enduit', [loop(0,0,z,r,.95) for z,r in [(-.59,.61),(-.49,.72),(-.16,.81),(.31,.76),(.50,.66)]],'ffe6b4')
for z,r in [(-.56,.69),(-.45,.748),(.36,.761)]:
 shell('Ceinture',[loop(0,0,z-.032,r,.95),loop(0,0,z+.032,r,.95)],'83402d')
for i in [-2,-1,1,2]:
 a=i*.56 if abs(i)==1 else i*.73
 beam((sin(a)*.69,-cos(a)*.66,-.49),(sin(a)*.81,-cos(a)*.77,-.08),.038,wood)
 beam((sin(a)*.81,-cos(a)*.77,-.08),(sin(a)*.75,-cos(a)*.72,.29),.038,wood)
# Les quatre pattes en racines et les bottines recourbées.
for side in [-1,1]:
 for t in [-1,1]:
  x,y=side*.45,t*.37
  leg=[(x,y,-.52),(x*1.17,y*1.12,-.694),(x*1.07,y*1.35,-.84),(x*1.25,y*1.38-.12,-.95)]
  for i in range(3):
   joint=f'leg.{side}.{-t}.{i}'
   beam(leg[i],leg[i+1],.091-i*.01,'86452b')
   if i==0:gem(*leg[1],.114,.105,.105,'9b512e')
   elif i==1:gem(*leg[2],.109,.115,.067,'b77a3b')
   else:
    gem(*leg[3],.15,.22,.088,wood)
    gem(x*1.27,y*1.38-.266,-.899,.115,.112,.088,wood)
joint=None
# Porte cintrée, planches bleues et heurtoir de laiton.
arch(0,-.741,-.552,.557,.881,.166,wood)
arch(0,-.836,-.536,.46,.79,.073,'164771')
for i in range(-2,3):
 box(i*.086,-.878,-.213,.081,.013,.59-.047*abs(i),['3486b6','286d9b'][i%2],b=0)
ring(0,-.897,.038,.115,.024,'f0b251')
gem(0,-.91,.039,.096,.014,.096,'ffcf64')
gem(.132,-.921,-.321,.041,.039,.042,gold)
joint='steps'
for side in [-1,1]:
 beam((side*.223,-.721,-.565),(side*.223,-1.167,-.981),.049,wood)
for i in range(3):
 box(0,-.846-.138*i,-.609-.154*i,.594+.08*i,.212,.077,'ab653b',b=.03)
joint=None
for side in [-1,1]:
 a=side*.93
 for r,depth,c in [(.238,.75,wood),(.191,.786,gold)]:
  gem(0,-depth,-.082,r,.06,r,c);turn(a)
 ring(0,-.825,-.082,.204,.027,'a65d2e');turn(a)
 for u,v in [(.026,.38),(.38,.026)]:
  box(0,-.866,-.082,u,.032,v,wood,b=0);turn(a)
 for sign in [-1,1]:
  joint=f'shutter.{side}.{sign}'
  for j in range(3):
   box(sign*(.258+j*.060),-.78,-.083,.057,.064,.439-.016*j,['318aca','489fda','2276b6'][j],b=.006);turn(a)
  for z in [-.22,.058]:
   box(sign*.318,-.82,z,.172,.017,.024,ink,b=0);turn(a)
 joint=None
 box(0,-.805,-.342,.487,.187,.106,'bc5634');turn(a)
 for j in range(8):
  x=(j-3.5)*.064
  gem(x,-.865,-.266,.072,.062,.059,'478440');turn(a)
  gem(x,-.906,-.224+.032*sin(4*j),.043,.044,.044,['fff3a0','ef7793','fff5cf'][j%3]);turn(a)
# Profil évasé, tuiles en écailles, flèche inclinée et lucarne.
profile=[(1.075,.193,0),(.897,.374,.006),(.68,.535,.026),(.49,.715,.062),(.347,.918,.132),(.206,1.098,.214),(.104,1.269,.302),(.045,1.36,.388)]
def roof(i,a,d=0):
 r,z,x=profile[i]
 return (x+(r+d)*sin(a),-(r+d)*cos(a)*.94,z+.109+(.127*cos(a*3)+.043*sin(5*a))*(r/1.075)**3)
shell('Corniche', [[(x,y,z-.067) for x,y,z in [roof(0,j*pi/16) for j in range(32)]],
 [roof(0,j*pi/16) for j in range(32)]],wood)
shell('Toiture',[[roof(i,j*pi/16) for j in range(32)] for i in range(len(profile))],'98392b')
clays=['cc5438','c94732','e27642','ae3932','d46037','de6432']
for i,n in enumerate([26,23,20,16,13,10,8]):
 for j in range(n):
  a=2*pi*(j+i*.49)/n
  lo=[roof(i,a+u*pi/n,.022 if u else .066) for u in [-1,0,1]]
  hi=[roof(i+1,a+u*pi/n,.01) for u in [-1,0,1]]
  surface('Écaille',lo+hi+[(x,y,z-.043) for x,y,z in lo],[(0,1,4,3),(1,2,5,4),(0,6,7,1),(1,7,8,2)],clays[(i*3+j*5+j//4)%6])
beam((.385,0,1.37),(.42,0,1.68),.028,honey)
star(.42,-.01,1.692,.171,gold)
gem(.409,0,1.49,.08,.08,.077,'ffc05e')
# Lucarne ronde au-dessus de la porte, deux sourcils en cuivre.
gem(0,-.696,.657,.241,.232,.251,'87432a')
gem(0,-.921,.678,.174,.039,.174,'254574')
ring(0,-.95,.678,.178,.028,'ffce72')
star(0,-.977,.678,.133,cream)
for s in [-1,1]:
 beam((0,-.941,.932),(s*.261,-.897,.71),.05,'9e3828')
# Cheminée inclinée, couronne en briques.
shell('Cheminée',[loop(x,.13,z,r,1,9) for x,z,r in [(-.43,.46,.154),(-.65,.91,.128),(-.63,1.213,.15)]],'a55037')
for z in [1.01,1.205]:
 shell('Briques',[loop(-.63,.13,z-.042,.177,1,9),loop(-.63,.13,z+.043,.17,1,9)],'d08451')
gem(-.63,.13,1.245,.121,.121,.016,'482834')
finish('house',6)
# Vitrages pour les lumières nocturnes et manteau de neige détachables.
for a in [-.93,.93]:
 gem(0,-.815,-.082,.189,.04,.189,gold);turn(a)
gem(0,-.916,.039,.095,.01,.095,gold)
finish('panes',9)
shell('Neige',[[(x,y,z+.065) for x,y,z in [roof(i,j*pi/16,.054) for j in range(32)]] for i in range(len(profile))],'fffaff')
for j in range(22):
 x,y,z=roof(0,j*pi/11)
 gem(x,y,z+.046,.146,.125,.048+.036*sin(j*2.7),'fffaff')
finish('snowcap',12)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Brindelune.blend'),compress=True)
(root/'src/campaign/relics.js').write_text('// Généré dans Blender par kit/brindelune.py. Coordonnées en millièmes.\nexport const relics='+json.dumps(out,separators=(',',':'))+'\n')
