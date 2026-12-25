"""Décor de la lettre, vu à la verticale. blender -b -t 4 -P tools/jeanne.py"""
import bpy as b, math, random as r
from mathutils import Vector
from math import sin,cos,pi
from pathlib import Path
r.seed(72)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.world=b.data.worlds.new("Nuit");s.world.color=(.055,.084,.14)
s.render.engine='CYCLES';s.cycles.samples=26;s.cycles.use_denoising=False;s.cycles.max_bounces=4
s.render.resolution_x=s.render.resolution_y=1560
s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.render.image_settings.file_format='WEBP';s.render.image_settings.quality=93
s.render.filepath=str(Path(__file__).resolve().parents[1]/'assets/studio/cabine.webp')
def mat(name,c,rough=.52,metal=0,grain=None):
 m=b.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes;L=m.node_tree.links.new
 p=n['Principled BSDF']
 p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 p.inputs['Base Color'].default_value=(*c,1)
 if grain:
  noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=grain[0]
  noise.inputs['Detail'].default_value=6;noise.inputs['Distortion'].default_value=.31
  v=n.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=grain[1]
  L(n.new('ShaderNodeTexCoord').outputs['Generated'],v.inputs[0]);L(v.outputs[0],noise.inputs[0])
  ramp=n.new('ShaderNodeValToRGB')
  for el,k,w in zip(ramp.color_ramp.elements,[.38,.68],[grain[2],1.3]):
   el.position=k;el.color=(*[x*w for x in c],1)
  L(noise.outputs[0],ramp.inputs[0]);L(ramp.outputs[0],p.inputs['Base Color'])
  bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.24;bump.inputs['Distance'].default_value=.019
  L(noise.outputs[0],bump.inputs['Height']);L(bump.outputs[0],p.inputs['Normal'])
 return m
def finish(m,e=0):
 o=b.context.object;o.data.materials.append(m)
 if e:
  be=o.modifiers.new('Usure','BEVEL');be.width=e;be.segments=3
 return o
def box(x,y,z,w,h,d,m,e=0,a=0):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
 o=b.context.object
 for p in o.data.vertices:
  p.co.x*=w;p.co.y*=h;p.co.z*=d
 o.rotation_euler.z=a
 return finish(m,e)
def disk(x,y,z,R,h,m,e=.008,N=64):
 b.ops.mesh.primitive_cylinder_add(vertices=N,radius=R,depth=h,location=(x,y,z))
 return finish(m,e)
def ring(x,y,z,R,d,m):
 b.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=d,location=(x,y,z))
 return finish(m)
def thread(pts,d,m):
 cu=b.data.curves.new('Fil','CURVE');cu.dimensions='3D';cu.bevel_depth=d;cu.bevel_resolution=2
 path=cu.splines.new('POLY');path.points.add(len(pts)-1)
 for p,a in zip(path.points,pts):p.co=(*a,1)
 cu.materials.append(m);o=b.data.objects.new('Fil',cu);s.collection.objects.link(o)
def face(pts,m):
 mesh=b.data.meshes.new('Détail');mesh.from_pydata(pts,[],[list(range(len(pts)))])
 mesh.materials.append(m);o=b.data.objects.new('Détail',mesh);s.collection.objects.link(o)
gold=mat('Laiton',(.76,.42,.13),.26,.78,(7,(1,1,1),.6))
edge=mat('Or patiné',(.93,.58,.21),.28,.6)
dark=mat('Bronze',(.12,.066,.037),.28,.7)
ink=mat('Encre',(.016,.052,.059))
red=mat('Cire',(.47,.032,.015),.35)
vellum=mat('Vélin',(.9,.72,.44),.73,0,(24,(2,2,1),.73))
old=mat('Carte',(.54,.39,.2),.75,0,(12,(3,3,1),.58))
for i in range(-5,6):
 w=mat('Pont',(.14+r.random()*.06,.062,.032),.42,0,(9,(1,8,2),.24))
 box(0,1.14*i,-.107,12,1.133,.2,w,.017)
 for j in [-1,1]:
  disk(j*3.7,1.14*i+.28,.001,.04,.01,dark)
def paper(x,y,z,w,h,a,m):
 N=78;pts=[];faces=[]
 for j in range(N+1):
  for i in range(N+1):
   u=i/N-.5;v=j/N-.5
   X=w*u+r.uniform(-.012,.012);Y=h*v+r.uniform(-.011,.011)
   Z=z+.009*sin(u*19+v*7)+.09*(2*u)**10*(.7+v)+.03*(2*v)**12+.014*math.exp(-abs(v)*60)
   pts.append((x+X*cos(a)-Y*sin(a),y+Y*cos(a)+X*sin(a),Z))
   k=len(pts)-1
   if i*j:faces.append((k-N-2,k-N-1,k,k-1))
 mesh=b.data.meshes.new('Parchemin');mesh.from_pydata(pts,[],faces);mesh.materials.append(m)
 o=b.data.objects.new('Vélin',mesh);s.collection.objects.link(o)
 o.modifiers.new('Rives','SOLIDIFY').thickness=.009
paper(-1.3,-1.2,.044,5.3,5.05,.29,old)
for i in range(24):
 a=i*pi/12;x,y=-2.7,-2.36
 thread([(x,y,.063),(x+1.7*cos(a),y+1.7*sin(a),.063)],.003,dark)
for h in [.26,.53,.78,1.47]:ring(-2.7,-2.36,.063,h,.006,dark)
paper(0,0,.138,4.52,4.92,.075,vellum)
# Rose des vents sertie dans un boîtier de laiton
x,y=1.99,2.77
disk(x,y,.228,.77,.31,dark,.05);disk(x,y,.375,.764,.06,gold)
disk(x,y,.41,.69,.04,ink)
for rad,d,m in [(.72,.038,edge),(.66,.014,gold),(.529,.006,edge),(.35,.008,edge),(.29,.006,edge)]:ring(x,y,.438,rad,d,m)
ring(x+.42,y+.75,.32,.164,.038,gold)
for i in range(72):
 a=i*pi/36+.12;R=.582 if i%3 else .544
 thread([(x+f*cos(a),y+f*sin(a),.44) for f in [R,.642]],.006,edge)
for i in range(8):
 a=i*pi/4+.12
 for j,m in [(-1,edge),(1,old)]:
  face([(x,y,.45),(x+(.51 if i%2==0 else .32)*cos(a),y+(.51 if i%2==0 else .32)*sin(a),.45),(x+.104*cos(a+j*.64),y+.104*sin(a+j*.64),.45)],m)
for a,m in [(1.13,red),(1.13+pi,vellum)]:
 face([(x+.59*cos(a),y+.59*sin(a),.49),(x-.068*sin(a),y+.068*cos(a),.49),(x+.068*sin(a),y-.068*cos(a),.49)],m)
disk(x,y,.51,.077,.068,gold)
# Couteau de poche ouvert et rivets
wood=mat('If',(.31,.1,.036),.31,0,(6,(1,7,2),.3))
steel=mat('Acier',(.55,.64,.7),.29,.85)
x,y=-.48,-2.77;a=-.26
def pt(X,Y,z):return x+X*cos(a)-Y*sin(a),y+X*sin(a)+Y*cos(a),z
for h,m in [(.196,gold),(.249,wood)]:
 box(x,y,h,1.53,.32,.115,m,.056,a)
for X in [-.69,.67]:
 box(*pt(X,0,.31),.167,.33,.06,gold,.024,a)
 ring(*pt(X,0,.344),.033,.008,dark)
for X in [-.42,.4]:disk(*pt(X,0,.313),.027,.023,edge)
face([pt(X,Y,.204) for X,Y in [(.73,.125),(1.46,.11),(2.14,.24),(1.78,-.056),(1.42,-.124),(.73,-.124)]],steel)
thread([pt(X,Y,.21) for X,Y in [(.74,-.11),(1.42,-.11),(1.78,-.047),(2.115,.223)]],.016,vellum)
# Lanterne ajourée, en haut à gauche
x,y=-2.28,2.98
for z,R,h,m in [(.148,.65,.25,dark),(.256,.66,.08,gold),(.342,.51,.145,gold),(.42,.55,.06,edge),(1.26,.53,.11,gold),(1.37,.43,.115,dark),(1.48,.29,.12,gold),(1.56,.31,.05,edge)]:
 disk(x,y,z,R,h,m,.024)
for i in range(8):
 a=pi*i/4
 disk(x+.49*cos(a),y+.49*sin(a),.84,.026,.87,gold)
for i in range(12):
 a=pi*i/6
 disk(x+.21*cos(a),y+.21*sin(a),1.586,.039,.01,ink)
ring(x,y,1.62,.137,.025,gold)
# Cordage torsadé
line=mat('Chanvre',(.55,.34,.14),.84,0,(55,(1,1,1),.51))
for i in range(3):
 pts=[]
 for j in range(820):
  u=j*.01;q=46*u+i*2*pi/3
  pts.append((3.31-.93*sin(u)+.04*cos(q),.48-u*.64+.56*cos(u),.14+.04*sin(q)))
 thread(pts,.043,line)
# Une grappe de deux cerises dans l'ombre du verre
for X,Y in [(1.38,-2.39),(1.78,-2.59)]:
 b.ops.mesh.primitive_uv_sphere_add(radius=.203,location=(X,Y,.332))
 finish(red)
 thread([(X,Y,.5),(X+.12,Y+.21,.61),(1.98,-1.73,.47)],.014,ink)
def light(x,y,z,power,color,size):
 b.ops.object.light_add(type='POINT',location=(x,y,z))
 l=b.context.object.data;l.energy=power;l.color=color;l.shadow_soft_size=size
light(-2.28,2.98,.84,114,(1,.46,.115),.34)
light(-1.55,2.04,2.5,158,(1,.64,.32),1.1)
light(1,-1.2,3.8,194,(1,.81,.56),1.4)
light(3.2,3.4,2.5,108,(.34,.65,1),.81)
b.ops.object.camera_add(location=(0,0,13))
s.camera=b.context.object;s.camera.data.type='ORTHO';s.camera.data.ortho_scale=10
b.ops.render.render(write_still=True)
