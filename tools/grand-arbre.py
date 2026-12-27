"""Grand Arbre du prologue. Blender 4.3 --background --python tools/grand-arbre.py
    Ajouter « -- chemin.blend » pour conserver aussi la scène de travail.
    Le personnage regarde vers -Z dans le repère du jeu, vers +Y dans Blender.
"""
from pathlib import Path
import bpy, math, random, sys, struct, base64
from mathutils import Vector as V
from math import sin, cos, pi, tau
rng=random.Random(468)
U=rng.uniform
pos=[]; faces=[]; traits=[]; tips=[]
bpy.ops.wm.read_factory_settings(use_empty=True)
def add(p,s,h,shade,kind):
    pos.append(p.copy()); traits.append((s,h,shade,kind))
def join(a,n):
    for i in range(n):
        b=a+i;c=a+(i+1)%n
        faces.extend([(b,c,c+n),(b,c+n,b+n)])
def spline(pts,n):
    knots=[V(p) for p in pts]
    for i in range(len(pts)-1):
        p,q=knots[i:i+2]
        u=(q-knots[max(i-1,0)])*.5;v=(knots[min(i+2,len(pts)-1)]-p)*.5
        for j in range(n):
            t=j/n
            yield p+(q-p)*((3-2*t)*t*t)+u*t*(1-t)**2-v*t*t*(1-t)
    yield knots[-1]
# Un petit nombre de sections, sans cassure entre elles. Le repère parallèle
# emporte le fil du bois et les veines ambrées jusque dans chaque bifurcation.
up=V((0,1,0))
def limb(knots,n=10,samples=3,*,kind=0,broken=False):
    at=len(pos);path=list(spline(knots,samples))
    m=max(1,round(n*.47));u=V((0,0,-1));phase=U(0,tau);h=0
    for i,k in enumerate(path):
        p=k.xyz
        r=max(.002,k.w)
        d=(path[min(len(path)-1,i+1)].xyz-path[max(0,i-1)].xyz).normalized()
        if abs(u.dot(d))>.985:u=up if abs(d.y)<.8 else V((1,0,0))
        v=d.cross(u).normalized();u=v.cross(d).normalized()
        if i:h+=(p-path[i-1].xyz).length
        for j in range(n):
            a=tau*j/n
            w=a+.23*sin(h*1.35+phase)+.42*h
            lobe=sin(4*a+phase+h)+.54*sin(7*a-.86*h)+.48*cos(2*a+.5*h)
            rib=.83+.12*cos(a*m)+.05*lobe
            off=(u*cos(w)+v*sin(w))*r*(1+lobe*.119)
            add(p+off,m*a/tau,h,rib,kind)
        if i:join(len(pos)-2*n,n)
    # La coupe dévoile l'aubier, le bois de cœur et quelques cernes.
    if broken:
        rim=len(pos)-n
        for t,shade in [(1,.55),(.85,.94),(.8,.62),(.7,.82),(.67,.52),(.42,.78),(.37,.45),(.02,.61)]:
            for j in range(n):add(p+(pos[rim+j]-p)*t,t,h,shade,2)
            if t<1:join(len(pos)-n*2,n)
    return path

# Tronc vrillé et trois charpentières anciennes. L'une a été débitée.
limb([(0,-.24,0,.96),(0,.44,0,.93),(.18,.95,.08,.72),(.09,1.42,.09,.63),
      (-.18,1.98,.12,.57),(-.21,2.38,.12,.55),(-.13,2.73,.12,.54),(.14,3.18,.03,.43),
      (.22,3.47,.07,.35),(.11,3.84,.13,.29),(-.23,4.27,.14,.21),(-.37,4.75,.15,.13),
      (-.74,5.08,.22,.077),(-.93,5.6,.03,.029),(-1.32,5.97,.1,.004)],28,5)
limb([(-.05,1.5,.1,.39),(.25,1.81,-.14,.28),(.78,2.29,-.25,.25)],18,5,broken=True)
limb([(-.27,2.23,-.04,.18),(-.72,2.61,-.27,.21),(-.79,2.88,-.43,.17)],14,4,broken=True)
limb([(.04,3.06,0,.13),(.49,3.31,-.29,.17),(.69,3.58,-.34,.12)],14,4,broken=True)
# Vrilles au pied de la souche, contreforts et arcades à fleur d’eau.
for i in range(12):
    a=tau*(i+.22)/12+U(-.065,.065)
    side=(-1)**i
    def root(r,y,w,drift):
        b=a+drift*side
        return (r*sin(b),y,-r*cos(b),w)
    length=U(3.43,4.35)
    k=U(.56,1.04)
    knots=[root(.12,U(1.13,1.97),.115,.5),root(.54,1.02,.405,.16),
           root(1,.79,.34,.05),root(1.56,.60,.28,-.04),root(2.21,k,.207,.007),
           root(2.78,k*.68,.151,.093),root(3.08,.13,.113,.113),
           root(length,-.19,.052,.04),root(length+.2,-.6,.017,-.09)]
    limb(knots,14,4,kind=1)
    limb([knots[2],root(1.23,.87,.13,-.04),root(1.57,.79,.117,-.16),
          root(2.14,.52,.085,-.23),root(2.61,.3,.042,-.16),root(3.45,-.08,.008,-.25)],7,3,kind=1)
    limb([knots[4][:3]+(.103,),root(2.55,k-.11,.068,-.06),
          root(2.79,.31,.05,-.08),root(3.28,-.05,.011,-.09)],6,3,kind=1)
# Ramures, frêles radicelles aériennes, rameaux fouettés par le vent.
def leaf(p,ang):
    t=V((cos(ang),0,sin(ang)))
    end=p+t*U(.042,.083)+up*U(-.091,.066)
    w=t.cross(up)*U(.014,.028)+up*U(-.02,.02)
    a=len(pos)
    mid=p.lerp(end,.43)
    l=U(.45,.94)
    for v in [p,mid+w,end,mid-w]: add(v,0,0,l,3)
    faces.extend([(a,a+1,a+2),(a,a+2,a+3)])
def branch(knots,depth):
    path=limb(knots,10 if depth==2 else 6 if depth==1 else 4,3 if depth else 2)
    if depth==0:
        if rng.random()<.14:
            for i in range(10):leaf(rng.choice(path[-4:]).xyz,U(0,tau))
        return
    tips.append(path[-1].xyz)
    side=rng.choice([-1,1])
    for i,t in enumerate([.31,.53,.74,.9] if depth==2 else [.42,.78]):
        j=int(t*(len(path)-1))
        p=path[j].xyz;d=(path[j+1].xyz-path[j-1].xyz).normalized()
        side*=-1
        e=V((side*U(.54,1.05),U(.31,1.2),U(-.74,.74)))
        d=(d*.55+e).normalized()
        size=(1.03 if depth==2 else .48)*U(.66,1.38)
        w=min(.081 if depth==2 else .03,max(.012,path[j].w*.69))
        child=[(*p,w)]
        for k in range(4):
            p=p+d*size*.268
            child.append((*p,w*[.82,.55,.31,.062][k]))
            d=(d+V((U(-.52,.52),U(-.39,.45),U(-.35,.35)))).normalized()
        branch(child,depth-1)
for knots in [
 [(0,2.24,0,.35),(-.46,2.8,.21,.33),(-.96,3.11,.03,.235),(-1.49,3.26,-.1,.17),(-1.83,3.62,-.13,.124),(-2.39,3.77,-.28,.074),(-2.71,4.1,-.19,.021),(-2.74,4.39,-.06,.006)],
 [(0,2.71,.1,.33),(.62,2.95,.32,.26),(1.05,3.36,.1,.17),(1.41,3.51,-.14,.135),(1.82,3.42,-.33,.097),(2.34,3.54,-.27,.049),(2.57,3.84,-.23,.029),(2.91,3.99,-.23,.005)],
 [(.06,3.48,.07,.26),(.63,3.99,.16,.22),(.79,4.47,.24,.14),(1.19,4.71,.32,.121),(1.74,4.72,.32,.081),(2.31,5.27,.26,.036),(2.81,5.45,.46,.006)],
 [(-.12,3.97,.15,.21),(-.79,4.33,.13,.17),(-1.46,4.46,.17,.13),(-1.75,4.92,.17,.09),(-2.11,5.19,.36,.065),(-2.49,5.3,.51,.025),(-2.87,5.63,.43,.005)],
 [(-.37,4.49,.12,.16),(-.26,4.98,0,.135),(-.04,5.4,.15,.104),(.4,5.64,.15,.063),(.58,5.95,.14,.041),(.94,6.12,.02,.025),(1.25,6.06,-.04,.003)],
 [(-.39,4.7,.1,.12),(-.71,5.34,-.24,.081),(-1.14,5.52,-.32,.055),(-1.49,5.97,-.38,.022),(-1.42,6.2,-.37,.004)],
 [(-.17,2.3,.13,.33),(-.71,2.79,1.08,.24),(-1.06,3.44,1.48,.16),(-1.47,3.68,1.48,.11),(-1.88,3.75,1.68,.083),(-2.51,4.39,1.41,.006)],
 [(.17,3.17,.23,.26),(.38,3.21,1,.20),(.88,3.36,1.71,.14),(1.41,3.81,1.74,.106),(1.53,4.24,1.77,.061),(1.71,4.46,1.71,.037),(1.7,4.93,1.71,.005)],
 [(.15,3.4,.07,.19),(.03,3.78,-.57,.132),(-.2,4.05,-1.03,.095),(-.16,4.27,-1.53,.063),(.11,4.48,-1.62,.043),(.38,4.84,-1.83,.003)],
 [(.72,4.34,.19,.146),(.64,4.9,.26,.12),(.85,5.23,.47,.074),(1.24,5.49,.47,.058),(1.8,5.48,.39,.029),(2.11,5.72,.51,.005)]
]:branch(knots,2)
# Blender calcule les normales et triangule le maillage qui sera exporté.
mesh=bpy.data.meshes.new("Grand Arbre")
mesh.from_pydata([(x,-z,y) for x,y,z in pos],[],faces);mesh.update()
obj=bpy.data.objects.new(mesh.name,mesh);bpy.context.collection.objects.link(obj)
for i,col in enumerate(['744736','64402e','c78d57','bf9d52']):
    mat=bpy.data.materials.new(['Écorce','Racines','Cernes','Feuilles'][i])
    mat.diffuse_color=tuple((b/255)**2.2 for b in bytes.fromhex(col))+(1,)
    mesh.materials.append(mat)
for p in mesh.polygons:
    p.use_smooth=True;p.material_index=traits[p.vertices[0]][3]
attr=mesh.attributes.new('Veines','FLOAT_VECTOR','POINT')
for v,t in zip(attr.data,traits):v.vector=t[:3]
mesh.calc_loop_triangles()
assert len(pos)<65536
raw=bytearray()
for v,k in zip(mesh.vertices,traits):
    x,z,y=v.co;s,h,shade,kind=k
    raw.extend(struct.pack('<hhhHHBB',round(x*2000),round(y*2000),-round(z*2000),round(s*2048),round(h*2048),round(255*min(shade,1)),kind))
for face in mesh.loop_triangles:raw.extend(struct.pack('<HHH',*face.vertices))
target=Path(__file__).resolve().parents[1]/'src/campaign/ancient-oak.js'
with target.open('w') as f:
    f.write('// Blender 4.3 · tools/grand-arbre.py\n')
    f.write('export const count='+str(len(pos))+'\n')
    f.write('export const buds='+str([[round(c,3) for c in tips[j]] for j in [17,1,12,22,6,42,39,26,10]])+'\n')
    f.write("export const packed='"+base64.b64encode(raw).decode()+"'\n")
print(len(mesh.vertices),len(mesh.loop_triangles),target.stat().st_size)
if '--' in sys.argv:bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1])
