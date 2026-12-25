"""Blender 4.3. Modèle du générique, attributs de croissance et de saison."""
import bpy, math, random, sys
import numpy as np
from mathutils import Vector as V, noise
from math import sin, cos, pi, exp, sqrt
from pathlib import Path
out=Path(sys.argv[sys.argv.index('--')+1])
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(317)
R=random.uniform
pick=random.choice
tau=2*pi
up=V((0,0,1))
def vec(a,z=0):return V((cos(a),sin(a),z))
def ground(x,y):
 r=sqrt((x/2.5)**2+(y/1.94)**2)
 return .56-.72*r**2.6+.16*noise.noise(V((x*.97,y*.93,3)))+.053*noise.noise(V((x*3,y*3,0)))+.027*sin(y*13+x*4)
def col(c,m=1):return tuple(m*b/255 for b in bytes.fromhex(c))
meshes=[]
def start():
 global verts,faces,colors,params
 verts=[];faces=[];colors=[];params=[]
def point(pos,c,p):
 verts.append(tuple(pos));colors.append(c);params.append(p)
def bridge(n):
 b=len(verts)-n*2
 for j in range(n):
  a=b+j;d=b+(j+1)%n
  faces.append((a,d,d+n));faces.append((a,d+n,a+n))
def finish(name,flat=False):
 mesh=bpy.data.meshes.new(name)
 mesh.from_pydata(verts,[],faces)
 mesh.update()
 mesh.polygons.foreach_set('use_smooth',np.full(len(faces),not flat,dtype=bool))
 for label,values in [('Teinte',colors),('Floraison',params)]:
  attr=mesh.attributes.new(label,'FLOAT_VECTOR','POINT')
  attr.data.foreach_set('vector',np.asarray(values,np.float32).ravel())
 obj=bpy.data.objects.new(name,mesh)
 bpy.context.collection.objects.link(obj)
 mat=bpy.data.materials.new(name);mat.use_nodes=True
 nodes=mat.node_tree.nodes
 rgb=nodes.new('ShaderNodeAttribute');rgb.attribute_name='Teinte'
 mat.node_tree.links.new(rgb.outputs['Vector'],nodes.get('Principled BSDF').inputs['Base Color'])
 mesh.materials.append(mat)
 mesh.update()
 normals=np.empty((len(mesh.vertices),3),np.float32)
 mesh.vertices.foreach_get('normal',normals.ravel())
 meshes.append(np.hstack((verts,normals,colors,params)).astype('f')[np.asarray(faces)].reshape(-1,12))
 print(name,len(faces),flush=True)
start()
for i in range(89):
 for j in range(192):
  a=j*tau/192;r=(.001+i)/88
  x,y=2.77*r*cos(a),2.28*r*sin(a)
  h=ground(x,y)
  point(V((x,y,h)),col('89a745' if h>.22 else 'bcb186',R(.84,1.08)),(0,0,0))
 if i:bridge(192)
finish('Terre et mousses')
start()
def stone(x,y,h,size):
 a=R(0,tau);u=vec(a);v=vec(a+pi/2)*R(.6,1)
 base=V((x,y,h))
 c=pick(['83786a','ada59a','878283','a99480','6b777e','746d6a','6a6060'])
 n=8;rad=[R(.78,1.16) for i in range(n)]
 slope=R(-.36,.36)
 for i,(w,z) in enumerate([(0,-.8),(1,-.35),(.91,.32),(.6,.68),(.01,.78)]):
  for j in range(n):
   a=tau*j/n
   p=(cos(a)*u+sin(a)*v)*rad[j]*w*R(.91,1.12)
   p.z=z+slope*p.x+R(-.069,.069)
   point(base+p*size,col(c,R(.91,1.03)),(1,0,0))
  if i:bridge(n)
for i in range(285):
 a=R(0,tau);r=R(.71,1.09)
 x,y=2.54*r*cos(a),1.96*r*sin(a)
 s=R(.06,.32)*(.64+.46*abs(cos(a)))
 h=ground(x,y)
 stone(x,y,max(-.12,h-.12*s),s)
for x,y,s in [(-1.61,-.3,.57),(-1.98,-.25,.36),(1.59,.48,.45),(2.12,.28,.37),(2.48,-.42,.19),(-2.56,.07,.18),(.94,-1.3,.21)]:
 stone(x,y,max(-.04,ground(x,y)),s)
finish('Granite et galets',True)
start()
def leaf(p,axis,width,c,kind,delay,seed):
 # Nervure centrale et deux pans de limbe.
 side=axis.cross(vec(seed*18,R(-1,1))).normalized()*width
 mid=p+axis*.46
 a=len(verts)
 for q in (p,mid+side,p+axis,mid-side,mid+up*width*.42):
  point(q,c,(kind,delay,seed))
 for j in range(4):faces.append((a+j,a+(j+1)%4,a+4))
for i in range(5200):
 x,y=R(-2.22,2.22),R(-1.85,1.85)
 z=ground(x,y)
 if z<.17:continue
 p=V((x,y,z-.025))
 L=R(.065,.19)
 for j in range(3):
  b=len(verts);d=vec(R(0,tau));c=col(pick(['769237','93ad44','c9c35b','638242','617929']))
  for q,m in [(p-d*.014,.63),(p+d*.014,.7),(p+(d*.36+up)*L,1.3)]:
   point(q,tuple(k*m for k in c),(2,0,x))
  faces.append((b,b+1,b+2))
 if random.random()<.094:
  flower=p+up*(L+.067)
  c=col(pick(['fff2cb','ffac66','eeede9','f0a2b6','e68eb2','ffe193']))
  for j in range(5):leaf(flower,vec(j*tau/5,R(.25,.68))*.048,.018,c,3,0,R(0,1))
finish('Herbes et fleurs')
start()
tips=[]
def branch(p,d,length,r,level,t,root=False):
 n=9 if r>.043 else 5
 steps=9 if level>=3 else 5
 tangent=d.normalized()
 u=tangent.cross(V((.16,.85,.18))).normalized()
 c=pick(['634337','704935','74452f','73503c','553d33'])
 strips=[R(.68,1.29) for j in range(n)]
 duration=length*.58
 for i in range(steps+1):
  f=i/steps
  if i:
   tangent=(tangent+V((R(-.18,.18),R(-.18,.18),R(-.07,.06)+(.082 if level<3 and not root else 0)))).normalized()
   p=p+tangent*(length/steps)
   if root:p.z=ground(p.x,p.y)+.015
  u=(u-tangent*tangent.dot(u)).normalized();v=tangent.cross(u)
  w=r*(1-(.52 if level else .96)*f)
  if level==4:w*=1+.52*exp(-f*11)
  for j in range(n):
   a=tau*j/n
   point(p+w*(cos(a)*u+sin(a)*v)*R(.91,1.08),col(c,strips[j]),(4,t+duration*f,f))
  if i:bridge(n)
 if root:return
 if level==0:
  tips.append((p,t+duration));return
 count=[0,3,3,4,8][level]
 for j in range(count):
  a=2.4*j+level*.9+R(-.32,.32)
  if level==4:
   d=vec(a,R(.22,.88)) if j else up
   size=R(.87,1.23)
  else:
   d=(tangent*.88+vec(a,R(-.42,.67))).normalized()
   size=length*R(.54,.79)
  if level==4 and j==0:size=1.36
  branch(p,d,size,r*(.58 if level==4 else .61),level-1,t+duration-.11)
base=V((0,0,ground(0,0)-.055))
for i in range(9):branch(base,vec(tau*i/9),R(.46,1.12),.118,0,0,True)
branch(base,V((-.14,.03,1)),.99,.224,4,0)
finish('Chêne • tronc, racines et ramifications')
start()
for p,t in tips:
 # Petites masses de feuilles aux pointes, avec des jours entre les branches.
 radius=R(.17,.37)
 c=pick(['7fa445','a1b541','658d31','549142','74a943','90ad3c'])
 for k in range(46):
  d=vec(R(0,tau),R(-1.9,1.9)).normalized()
  q=p+radius*R(.14,1)*V((d.x,d.y,d.z*.81))
  axis=(d+vec(R(0,tau),R(-.75,.93))).normalized()*R(.096,.205)
  leaf(q,axis,R(.036,.073),col(c,R(.74,1.25)),5,t+R(-.22,.19),R(0,1))
finish('Canopée • feuilles individuelles',True)
np.vstack(meshes).tofile(out/'tree.bin')
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Le-chene-des-saisons.blend'),compress=True)
