"""blender -b -t 2 -P tools/gorge-models.py -- src/campaign/gorge-relics.js"""
import bpy,json,math,sys
from pathlib import Path
from math import sin,cos,pi
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
models={}
wood='754530'; gold='e1ad4e'; stone='c48156'; white='ffdfa0'; blue='368e91'; deep='315260'; red='ae4636';dark='614239';glow='ffef86'
def obj(c,x,y,z,sx,sy,sz,a=0,tilt=0):
 o=bpy.context.object;o.name=c;o.location=(x,y,z);o.scale=(sx,sy,sz);o.rotation_euler=(tilt,0,a)
 return o
def cyl(c,z,r,h,x=0,y=0,top=None,n=12):
 bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if top is None else top,depth=h)
 return obj(c,x,y,z,1,1,1)
def block(c,x,y,z,sx,sy,sz,a=0):
 bpy.ops.mesh.primitive_cube_add(size=1)
 return obj(c,x,y,z,sx,sy,sz,a)
def ring(c,z,r,t,y=0,tilt=0):
 bpy.ops.mesh.primitive_torus_add(major_segments=24,minor_segments=5,major_radius=r,minor_radius=t)
 return obj(c,0,y,z,1,1,1,tilt=tilt)
def gem(c,x,y,z,r,h):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1)
 return obj(c,x,y,z,r,r,h)
def export(name):
 bpy.context.view_layer.update()
 verts=[];groups={}
 for o in bpy.context.scene.objects:
  m=o.data;m.calc_loop_triangles()
  offset=len(verts)//3
  for v in m.vertices:
   x,y,z=o.matrix_world@v.co;verts.extend(round(n*1000) for n in (x,z,-y))
  for tri in m.loop_triangles:groups.setdefault(o.name[:6],[]).extend(offset+i for i in tri.vertices)
 models[name]=[verts,list(groups.items())]
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete()
for i,c in enumerate([blue,red,deep]):
 cyl(c,-.15,.59,1.22,top=.47,n=6);cyl(gold,.46,.54,.11,n=6)
 cyl(c,.69,.49,.38,top=.15,n=6);cyl(gold,-.7,.64,.15,n=6)
 ring(gold,.04,.32,.045,-.5,pi/2)
 for j in range(i+1):gem(glow,(j-i*.5)*.16,-.54,.04,.065,.14)
 export('stone'+str(i+1))
for id in range(13,19):
 for j,c in enumerate([dark,stone,white,stone]):cyl(c,-.78+j*.091,1.18-j*.081,.11,n=10)
 if id==13:
  for i in range(-4,5):
   h=1.86-abs(i)*.27
   x=i*.213;y=-.13+.035*i*i
   cyl(gold,h/2-.49,.098,h,x,y,n=8)
   cyl(white,h-.51,.11,.08,x,y)
   cyl(dark,h-.46,.08,.008,x,y)
   block(wood,x,y-.092,.04-abs(i)*.068,.064,.03,.16)
   cyl(red,-.42,.12,.17,x,y)
  block(wood,0,-.32,-.32,1.95,.13,.15)
 elif id==14:
  cyl(white,.08,.63,1.18,top=.38);cyl(red,.91,.65,.56,top=.03)
  for j in range(4):
   a=pi*j/2+.38
   for r,w,c in [(.51,.058,wood),(.67,.19,blue)]:
    o=block(c,r*cos(a),-.56,.41+r*sin(a),.92 if c==wood else .61,.05,w);o.rotation_euler.y=-a
  gem(gold,0,-.62,.41,.13,.13)
 elif id==15:
  for h in [-.42,1.03]:
   cyl(gold,h,.81,.11);cyl(deep,h+.06,.74,.1)
  for i in range(4):
   a=(i+.5)*pi/2;cyl(red,.32,.06,1.45,.64*cos(a),.64*sin(a))
  cyl(blue,-.02,.55,.65,top=.045);cyl(white,.65,.045,.65,top=.52)
  ring(gold,.31,.16,.069)
 elif id==16:
  for i in range(-6,7):
   z=.45-.012*i*i
   block(white,i*.2,0,z,.21,.69,.18)
   if abs(i)>3:block(stone,i*.2,0,(z-.5)/2,.23,.62,z+.5)
   for s in [-1,1]:
    block(wood,i*.2,s*.32,z+.27,.22,.05,.05)
    if i%3==0:
     block(red,i*.2,s*.32,z+.25,.055,.055,.5)
     gem(glow,i*.2,s*.32,z+.55,.108,.132)
     cyl(deep,z+.71,.16,.12,i*.2,s*.32,.02,6)
 elif id==17:
  cyl(white,.03,.18,1.16)
  for z,r in [(-.39,.94),(.13,.63),(.65,.38)]:
   cyl(stone,z,r*.55,.23,top=r);cyl(blue,z+.12,r*.98,.03)
   for j in range(6):
    a=j*pi/3;cyl('78d9d5',z+.33,r*.04,.4,r*.5*cos(a),r*.5*sin(a))
  gem(glow,0,0,1.2,.19,.28)
 else:
  cyl(deep,-.15,.78,.67,top=.61)
  for i in range(12):
   a=i*pi/6;cyl(gold,-.14,.055,.63,.69*cos(a),.69*sin(a))
  cyl(white,.2,.77,.1)
  for i in range(3):ring(gold,.89,.67,.031,0,i*pi/4+.2)
  gem(glow,0,0,.89,.32,.32)
 export('gorge'+str(id))
Path(sys.argv[-1]).write_text('export const gorgeRelics='+json.dumps(models,separators=(',',':'))+'\n')
