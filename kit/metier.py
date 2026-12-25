"""Depuis la racine, blender -b --factory-startup --python-exit-code 1 -P kit/metier.py"""
from pathlib import Path
import bpy, json
from math import sin, cos, pi, tau
from mathutils import Vector

root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
models,materials={},{}
vertices,faces,colors={},[],[]
def face(points,c):
    faces.append([vertices.setdefault(tuple(round(d,5) for d in (x,-z,y)),len(vertices)) for x,y,z in points])
    colors.append(c)

def finish(name,x=0,y=0,z=0):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(list(vertices),[],faces)
    mesh.validate()
    obj=bpy.data.objects.new(name,mesh)
    obj.location=(x,-z,y)
    bpy.context.collection.objects.link(obj)
    palette=list(dict.fromkeys(colors))
    for c in palette:
        if c not in materials:
            mat=materials[c]=bpy.data.materials.new(c)
            mat.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
        mesh.materials.append(materials[c])
    for f,c in zip(mesh.polygons,colors): f.material_index=palette.index(c)
    mesh.calc_loop_triangles()
    points=[round(d*1000) for v in mesh.vertices for d in (v.co.x,v.co.z,-v.co.y)]
    groups={}
    for tri in mesh.loop_triangles:
        groups.setdefault(palette[tri.material_index],[]).extend(tri.vertices)
    print(name,len(mesh.loop_triangles),'triangles')
    models[name]=[points,list(groups.items())]
    vertices.clear();faces.clear();colors.clear()

def tube(rows,c):
    face(rows[0][::-1],c)
    face(rows[-1],c)
    for a,b in zip(rows,rows[1:]):
        for i in range(len(a)):face((a[i-1],a[i],b[i],b[i-1]),c)

def pole(a,b,r,c,n=7,end=None):
    v=(Vector(b)-Vector(a)).normalized()
    u=v.orthogonal().normalized()
    w=v.cross(u)
    tube([[Vector(p)+radius*(cos(i*tau/n)*u+sin(i*tau/n)*w) for i in range(n)]
          for p,radius in [(a,r),(b,end or r)]],c)

def turn(x,y,z,profile,c,n=8,depth=1,angle=0):
    tube([[(x+r*sin(tau*i/n+angle),y+h,z+r*depth*cos(tau*i/n+angle)) for i in range(n)] for h,r in profile],c)

def box(x,y,z,w,h,d,c):
    tube([[(x+a*w/2,y+dy,z+b*d/2) for a,b in [(-1,1),(1,1),(1,-1),(-1,-1)]]
          for dy in [-h/2,h/2]],c)

def bead(x,y,z,r,c,k=1):
    turn(x,y,z,[(-r*k,.25*r),(0,r),(r*k,.25*r)],c,6)

walnut='583035';wood='994d2b';honey='cf803c';gold='f4b34e';light='ffec9c';ivory='fff2d6'
ink='26324c';teal='137878';blue='389eab';jade='61ddc1';red='dc4947';pink='ff99a3'
def crest(x,y,z,w,h,c):
    a,b,d,e=(x-w,y,z),(x,y+h,z),(x+w,y,z),(x,y-h,z)
    for p,q in [(a,b),(b,d),(d,e),(e,a)]:face([q,p,(x,y,z+.03)],c)

# Cadre de noyer, pieds, ferrures, guides des navettes, fuseaux et glands.
for s in [-1,1]:
    x=s*1.35
    box(x,-1.25,0,.37,.11,.73,walnut)
    box(x,-1.18,0,.32,.045,.66,gold)
    turn(x,0,0,[(-1.16,.19),(-.98,.16),(-.85,.13),(.85,.13),(1.02,.16),(1.13,.14)],wood,8)
    box(x,0,.118,.12,1.9,.026,teal)
    for side in (-1,1):box(x+.067*side,0,.118,.014,1.88,.03,gold)
    for y in [-.58,0,.58]:
        crest(x,y,.147,.105,.15,gold)
        crest(x,y,.165,.065,.106,light)
    for y in [-1.04,-.9,.9,1.04]:
        turn(x,y,0,[(-.032,.175),(.031,.175)],gold)
    turn(x,1.13,0,[(0,.16),(.05,.16),(.09,.086),(.17,.11),(.34,.018)],gold)
    bead(x,1.294,0,.092,jade)
    pole((-1.62,s*1.02,0),(1.62,s*1.02,0),.094,honey,12)
    for j in range(7):
        a=(j-3)*.338
        pole((a-.13,s*1.02,0),(a+.13,s*1.02,0),.106,teal if j%2 else red,10)
        for dx in [-.104,.104]:
            pole((a+dx-.012,s*1.02,0),(a+dx+.012,s*1.02,0),.112,gold,10)
    bead(s*1.57,1.02,0,.109,gold)
    pole((s*1.55,1.01,0),(s*1.55,.47,0),.017,gold)
    bead(s*1.55,.49,0,.079,jade)
    turn(s*1.55,.42,0,[(-.36,.096),(-.05,.038),(0,.065)],red)
    turn(s*1.55,.32,0,[(-.02,.06),(.02,.06)],gold)
    pole((s*1.3,1.13,0),(0,1.36,0),.069,walnut)
    pole((s*1.24,1.16,.06),(0,1.39,.06),.018,gold)
    for i in range(8):
        x1=s*(.22+i*.13)
        pole((x1,1.13,0),(x1,1.36-abs(x1)*.177,0),.02,honey,5)
for y in [-1.02,1.166]:
    crest(0,y,.14,.196,.181,gold)
    crest(0,y,.16,.149,.143,teal)
    crest(0,y,.182,.087,.112,jade)
finish('loomFrame')

# Bobine du livre, les quinze bains de teinture sont appliqués par le jeu.
for s in [-1,1]:
    turn(0,s*.533,0,[(-.074,.44),(0,.49),(.074,.44)],honey,12)
    turn(0,s*.533,0,[(-.021,.496),(.021,.496)],gold,12)
turn(0,0,0,[(-.764,.147),(-.67,.24),(.67,.24),(.764,.147)],wood)
for j in range(11):
    turn(0,(j-5)*.084,0,[(-.046,.36),(0,.422),(.046,.37)],jade,12)
for side in [-1,1]:
    pole((-.352,.35*side,.289),(.357,-.35*side,.293),.026,gold)
crest(0,0,.429,.113,.153,gold)
finish('bobbin',-2.27,0)

def shrub(x,y,z,r,c):
    turn(x,y,z,[(-.7*r,.36*r),(-.15*r,r),(.34*r,.85*r),(.73*r,.3*r)],c,7)

# Le vieux courrier. Branches ouvertes, liens rouges, lettres cachetées.
turn(0,-.8,0,[(0,.51),(.104,.57),(.18,.48)],'7d994d')
turn(0,-.64,0,[(0,.29),(.22,.122),(.6,.094),(.97,.038)],wood)
for j in range(9):
    a=2.4*j
    r=.66-.041*j
    x,z=r*cos(a),r*sin(a)
    y=.115+.071*j
    pole((0,y-.506,0),(x*.67,y-.312,z*.67),.081,walnut,6,.053)
    pole((x*.67,y-.312,z*.67),(x,y,z),.053,wood,6,.024)
    shrub(x,y,z,.265,['d54444','eb7240','ffad48','eb6557'][j%4])
    shrub(x-.11,y+.08,z+.112,.14,'ffba59')
    pole((x,y,z),(x,y-.373,z),.009,red,4)
    box(x,y-.38,z,.172,.12,.028,ivory)
    bead(x,y-.38,z+.015,.033,red)
shrub(0,.71,0,.24,'f88250')
finish('letterTree',-4,-2.55)

# Pont suspendu avec deux piles de roche brute et marches arquées.
for s in [-1,1]:
    x=.682*s
    turn(x,-.8,0,[(0,.33),(.49,.26),(.67,.244)],'746678',7,1.43)
    turn(x,-.14,0,[(0,.276),(.081,.28)],'a6af66',7,1.43)
    for d in [-1,1]:
        z=.26*d
        turn(x,-.1,z,[(0,.089),(.69,.067),(.73,.096),(.78,.089)],wood,6)
        turn(x,.68,z,[(0,.085),(.16,.01)],gold)
        for i in range(5):
            a=s*i*.137
            b=a+s*.137
            h=.31+.665*a*a
            pole((a,h,z),(b,.31+.665*b*b,z),.019,gold,5)
            pole((a,h,z),(a,.114-.31*a*a,z),.009,wood,4)
for i in range(-7,8):
    x=i*.127
    box(x,.086-.256*x*x,0,.121,.092,.535,wood if i%2 else honey)
finish('giantBridge',-2,-2.55)

# Pavillon octogonal et temple à trois toits. Les avant-toits se relèvent aux pointes.
def canopy(h,r,k,c,n):
    turn(0,h,0,[(0,r*.91),(.05*k,r)],gold,n)
    turn(0,h,0,[(.05*k,r),(.128*k,.68*r),(.32*k,.226*r),(.41*k,.15*r)],c,n)
    for j in range(n):
        a=j*tau/n
        x,z=r*sin(a),r*cos(a)
        pole((x*1.03,h+.12*k,z*1.03),(x*.68,h+.14*k,z*.68),.018,gold,4)
        pole((x*.68,h+.14*k,z*.68),(x*.2,h+.34*k,z*.2),.016,blue,5)
        bead(x*1.03,h+.12*k,z*1.03,.034,light)
for temple in [False,True]:
    n=6 if temple else 8
    turn(0,-.8,0,[(0,.72),(.103,.72),(.11,.61),(.18,.61)],'69536c',n)
    turn(0,-.635,0,[(0,.624),(.074,.624)],gold,n)
    for j in range(n):
        a=tau*(j+.5)/n
        x,z=sin(a)*.5,cos(a)*.5
        turn(x,-.56,z,[(0,.087),(.1,.072),(.16,.049),(.69,.049),(.75,.1)],red if temple else teal,6)
        for y in [-.43,.06]:turn(x,y,z,[(0,.061),(.03,.061)],gold,6)
        if not temple:
            pole((x*1.46,.21,z*1.46),(x*1.46,-.08,z*1.46),.008,red,4)
            turn(x*1.46,-.18,z*1.46,[(0,.064),(.094,.042),(.112,.014)],gold,7)
    if temple:
        canopy(.15,.83,.68,ink,6)
        canopy(.37,.598,.57,teal,6)
        canopy(.56,.41,.526,ink,6)
    else:
        canopy(.15,.868,1.21,'56589a',8)
        turn(0,-.368,0,[(0,.269),(.11,.17),(.4,.13),(.52,.047)],gold,12)
        bead(0,-.378,0,.062,jade)
    turn(0,.65,0,[(0,.117),(.087,.117),(.11,.065),(.29,.012)],gold,8)
    bead(0,.81,0,.076,jade)
    finish('windTemple' if temple else 'whisper',4 if temple else 0,-2.55)

# Deux arbres de saisons contraires, branches enlacées, petit banc au centre.
turn(0,-.797,0,[(0,.799),(.087,.93),(.18,.847)],'729d63',10,.667)
for s in [-1,1]:
    x=.56*s
    pole((x,-.638,0),(x*.85,.087,0),.128,wood,7,.074)
    pole((x,-.1,0),(x*1.12,.34,.094),.07,walnut,6,.035)
    pole((x*.85,.087,0),(x*.37,.52,-.122),.072,wood,7,.032)
    pole((x*.37,.52,-.122),(-.14*s,.632,.076*s),.042,wood,6,.019)
    for j in range(7):
        xx=s*(.66-.099*j)
        shrub(xx,.31+.058*j,.19*cos(j*2.381),.211,(['d84761','ff8381','f49550'] if s<0 else ['62aaa7','88d7da','ffefd2'])[j%3])
    box(.145*s,-.525,.17,.063,.178,.13,walnut)
    for j in range(4):bead(s*(.29+j*.128),-.574,.262,.064,ivory if s<0 else pink)
box(0,-.429,.17,.439,.052,.161,honey)
finish('reunion',2,-2.55)

turn(0,0,0,[(-.25,.214),(-.2,.26),(.2,.26),(.25,.214)],red,12)
for y in [-.22,0,.22]:turn(0,y,0,[(-.026,.272),(.026,.272)],gold,12)
for i in range(12):
    a=i*tau/12
    for y in [-.094,.094]:bead(.25*sin(a),y,.25*cos(a),.04,light,1.73)
finish('prayerWheel',4,-2.76)
bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Metier.blend'),compress=True)
(root/'src/campaign/loom-models.js').write_text('// Généré dans Blender par kit/metier.py. Coordonnées en millièmes.\nexport const loomModels='+json.dumps(models,separators=(',',':'))+'\n')
