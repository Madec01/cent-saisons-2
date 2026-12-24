"""Depuis la racine du jeu, blender -b --factory-startup --python-exit-code 1 -P kit/opale.py"""
import bpy, json
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector as V

root = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
# Les dessins sont construits en regardant la façade (+Z), Y vertical.
# Les axes sont convertis à l'entrée dans Blender et à l'export.
verts,faces,colors=[],[],[]
models={}
materials={}
brass='e59d3a'
gold='ffc859'
light='ffec9d'
wood='884424'
oak='b86a35'
dark='492827'
copper='d46b39'
linen='fff5cf'
mint='63d8ca'
teal='137e84'
sea='195567'
ink='193749'
leaf='63852e'
rose='f66a83'

def face(points,c):
    i=len(verts)
    verts.extend((x,-z,y) for x,y,z in points)
    faces.append(tuple(range(i,len(verts))))
    colors.append(c)

def skin(rows,c,closed=True):
    n=len(rows[0])
    if closed:
        face(rows[0][::-1],c)
        face(rows[-1],c)
    for a,b in zip(rows,rows[1:]):
        for i in range(n):
            j=(i+1)%n
            face((a[i],a[j],b[j],b[i]),c)

def loop(p,r,n=12,d=1,angle=0):
    x,y,z=p
    return [(x+sin(angle+i*tau/n)*r,y,z+cos(angle+i*tau/n)*r*d) for i in range(n)]

def lathe(p,profile,c,n=12):
    x,y,z=p
    skin([loop((x,y+h,z),r,n) for h,r in profile],c)

def blob(p,w,h,d,c,n=8):
    x,y,z=p
    skin([loop((x,y+h*dy,z),r*w,n,d/w) for dy,r in [(-1,.18),(-.32,1),(.42,.93),(1,.19)]],c)

def path(points,r,c,n=6,closed=True):
    # Sections normales à la courbe, en transportant le repère pour les cordages.
    rows=[]
    pts=list(map(V,points))
    axis=None
    for i,p in enumerate(pts):
        diff=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
        if axis is None:axis=V((0,0,1)) if abs(diff.z)<.92 else V((1,0,0))
        v=diff.cross(axis).normalized()
        axis=v.cross(diff).normalized()
        radius=r[i] if isinstance(r,list) else r
        rows.append([p+radius*(axis*cos(j*tau/n)+v*sin(j*tau/n)) for j in range(n)])
    skin(rows,c,closed)

def pole(a,b,r,c,n=7):
    path([a,b],r,c,n)

def arc(x,y,z,r,w,c,a=0,b=tau,n=16):
    path([(x+r*cos(a+(b-a)*i/n),y+r*sin(a+(b-a)*i/n),z) for i in range(n+1)],w,c)

def finish(name,offset):
    mesh=bpy.data.meshes.new(name)
    # Partager les arêtes contiguës, en gardant les aplats de couleur.
    ids={}
    indices=[ids.setdefault(tuple(round(d,6) for d in v),len(ids)) for v in verts]
    mesh.from_pydata(list(ids),[],[tuple(indices[i] for i in f) for f in faces])
    mesh.validate()
    o=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(o)
    palette=list(dict.fromkeys(colors))
    for c in palette:
        if c not in materials:
            mat=materials[c]=bpy.data.materials.new(c)
            mat.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
        mesh.materials.append(materials[c])
    for f,c in zip(mesh.polygons,colors):f.material_index=palette.index(c)
    mesh.calc_loop_triangles()
    points=[round(d*1000) for v in mesh.vertices for d in (v.co.x,v.co.z,-v.co.y)]
    groups={}
    for tri in mesh.loop_triangles:
        groups.setdefault(palette[tri.material_index],[]).extend(tri.vertices)
    print(name,len(points)//3,'verts',len(mesh.loop_triangles),'tris',max(v.co.length for v in mesh.vertices))
    models[name]=[points,list(groups.items())]
    x,y,z=offset
    o.location=(x,-z,y)
    verts.clear();faces.clear();colors.clear()

slate='404c68'
slateLite='536382'
granite='99928b'
grey='afa999'
chalk='e0d4b8'
sky='78c0d8'
white='fffbe0'
twine='a88057'
ocean='205886'
violet='b65ba8'

def block(p,w,h,d,c):
    x,y,z=p
    skin([[(x+i*w*.5,y+dy,z+j*d*.5) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)]]
          for dy in [-h*.5,h*.5]],c)

def gable(x,y,z,w,h,d,c):
    skin([[(x-w/2,y,z+off),(x+w/2,y,z+off),(x,y+h,z+off)] for off in [-d/2,d/2]],c)

def roof(x,y,z,w,h,d):
    for side in (-1,1):
        for i in range(4):
            def row(t):
                return [(x+dx,y+h*t+dy,z+side*d*(1-t)*.5)
                        for dx,dy in [(-w/2,-.028),(w/2,-.028),(w/2,0),(-w/2,0)]]
            skin([row(i*.25),row((i+1)*.25+.024)],slate if i%2 else slateLite)
    pole((x-w*.52,y+h,z),(x+w*.52,y+h,z),.026,slate,6)

def heather(x,y,z,k):
    blob((x,y+.055*k,z),.124*k,.085*k,.13*k,'59704b',6)
    for i in range(5):
        a=tau*i/5
        end=V((x+.116*k*sin(a),y+k*(.16+.094*sin(i*1.72)**2),z+.072*k*cos(a)))
        b=V((x,y,z))
        pole(b,end,[.024*k,.012*k],leaf,4)
        pole(b.lerp(end,.66),end,[.031*k,.012*k],[violet,'e199c7','a94a9c'][i%3],5)

# Coquille Saint-Jacques, douze côtes légèrement festonnées. Chaque rangée
# se nuance entre la porcelaine, le rose et les irisations vertes de l'intérieur.
def shell(j,k,reverse=False):
    a=1.074*(j/12-1)
    t=k/6
    rib=j%2
    length=.132+t*(1.304+.067*rib-.24*(a*a))
    z=.084+.168*t**2+.053*t*rib-.19*sin(pi*t)*(1-a*a*.54)
    return (sin(a)*length,cos(a)*length-.696,z-(.11+.125*sin(pi*t) if reverse else 0))
for j in range(24):
    for k in range(6):
        outer=['bd8f96','d7a1aa','efb2ab','e8aeac','e6b2b5','f9c4a4']
        inner=['fcb1a3','ffe5d4','ffd2cc','ffc7c8','efbdcd','fff9e2']
        for rev in [False,True]:
            pts=[shell(j+a,k+b,rev) for a,b in [(0,0),(1,0),(1,1),(0,1)]]
            face(pts[::-1] if rev else pts,outer[k] if rev else (inner[k] if j%2 else ['e49893','ffc9bf','ffd6ca','ffaebb','f8c5d9','fce1e3'][k]))
    face([shell(j,6),shell(j+1,6),shell(j+1,6,True),shell(j,6,True)],'eaa99b')
for side in [-1,1]:
    j=0 if side==-1 else 24
    for k in range(6):face([shell(j,k),shell(j,k+1),shell(j,k+1,True),shell(j,k,True)],'ffe4d5')
    skin([[(side*x,y,z) for x,y in [(.008,-.53),(.31,-.592),(.29,-.73),(.04,-.705)]] for z in [-.114,.088]],'eeada6')
    pole((0,-.619,.077),(.282*side,-.655,.077),.024,'ffddd2')
blob((0,-.203,.175),.22,.221,.214,'f7e6ff',12)
blob((-.063,-.111,.342),.086,.072,.054,'fffef0',9)
blob((.083,-.278,.36),.035,.037,.023,'bad3ef')
verts[:]=[V(v)*.84 for v in verts]
finish('nacre',(-2.2,1.4,0))

# Ruban bleu de vareuse à doubles liserés. Une épingle en forme d'ancre
# retient les deux boucles et leurs pans découpés en queue d'hirondelle.
def cloth(points,side,tail=False):
    ts=[-.5,-.4,-.314,0,.314,.4,.5]
    grid=[]
    for j,(x,y,z,w,ang) in enumerate(points):
        row=[]
        for t in ts:
            cut=.119*(1-2*abs(t)) if tail and j==len(points)-1 else 0
            row.append((side*(x+w*t*cos(ang)),y+w*t*sin(ang)+cut,z+.045*(1-4*t*t)))
        grid.append(row)
    for j,(a,b) in enumerate(zip(grid,grid[1:])):
        for i,c in enumerate([ocean,white,('337cb1' if j%3 else ocean),'438fc4',white,ocean]):
            face([a[i],a[i+1],b[i+1],b[i]],c)
for side in [-1,1]:
    h=.12*side
    cloth([(.053,.102,.016,.18,1.57),(.374,.18+h,-.15,.282,1.78),(.648,.318+h,-.13,.34,1.93),
           (.76,.322+h,.008,.372,1.98),(.676,.267+h,.116,.371,1.75),(.462,.18+h,.19,.387,1.62),
           (.301,.108,.122,.255,1.7),(.07,.103,.18,.196,1.62)],side)
    cloth([(.053,.084,.013,.21,.6),(.181,-.126,-.118,.286,.37),(.267,-.289,-.09,.289,.54),
           (.355,-.4+h,.087,.302,.52),(.481,-.566+h,.102,.32,.5)],side,True)
blob((0,.079,.206),.198,.183,.092,brass,12)
arc(0,.079,.281,.167,.019,light,0,tau,18)
blob((0,.079,.258),.157,.152,.04,sea,12)
arc(0,.17,.312,.023,.009,gold,n=9)
pole((0,.151,.315),(0,-.036,.315),.014,gold)
pole((-.065,.113,.316),(.065,.113,.316),.012,gold)
arc(0,.074,.315,.095,.013,gold,pi*1.074,pi*1.928,10)
for x in [-.093,.093]:blob((x,.048,.314),.02,.024,.016,light,5)
# Le nom de Malo, quatre petites broderies bleues sur la boucle droite.
block((.485,.329,.248),.312,.123,.009,linen)
for i,path2d in enumerate([[(0,0),(0,1),(.5,.4),(1,1),(1,0)],[(0,0),(.5,1),(1,0),(.77,.44),(.23,.44)],[(0,1),(0,0),(1,0)],[(.5,0),(0,.3),(0,.75),(.5,1),(1,.75),(1,.31),(.5,0)]]):
    line=[(.352+i*.072+x*.052,.287+y*.084,.259) for x,y in path2d]
    for a,b in zip(line,line[1:]):pole(a,b,.006,ocean,4)
verts[:]=[V(v)*.89 for v in verts]
finish('ribbon',(0,1.4,0))

# Clochette de bronze avec battant, ganse en cuir et jonc vert-de-gris.
def bronze(k,x,y,z,detail=16):
    def profile(rows,c):
        lathe((x,y,z),[(h*k,r*k) for h,r in rows],c,detail)
    profile([(-.73,.54),(-.694,.541),(-.588,.425),(-.489,.364),(-.221,.323),(-.133,.265),(-.084,.178),(-.076,.086)],brass)
    profile([(-.696,.547),(-.671,.532)],light)
    profile([(-.608,.454),(-.569,.424)],gold)
    profile([(-.531,.394),(-.402,.369)],teal)
    profile([(-.527,.409),(-.503,.401)],light)
    profile([(-.422,.383),(-.402,.38)],gold)
    profile([(-.158,.315),(-.126,.285)],gold)
    profile([(-.111,.164),(-.04,.144)],copper)
    profile([(-.731,.48),(-.728,.484)],dark)
    arc(x,y-.05*k,z,.073*k,.028*k,brass,n=min(10,detail))
    if k>1:
        pole((0,-.483,0),(0,-.708,0),.012,twine)
        blob((0,-.731,0),.083,.073,.065,white,6)
        for side in (-1,1):pole((.031*side,-.722,0),(.044*side,-.843,0),[.033,.008],white,5)
    else:blob((x,y-.766*k,z),.095*k,.117*k,.095*k,copper,7)
bronze(1.09,0,.254,0)
arc(0,.478,0,.246,.044,wood,n=18)
arc(0,.478,0,.246,.05,oak,.185*pi,.829*pi,10)
lathe((0,.286,0),[(-.033,.099),(.055,.107)],gold,10)
for side in [-1,1]:
    path([(0,.321,.004),(side*.179,.371,.097),(side*.296,.34,.038),(side*.354,.142,-.045)], [.066,.077,.068,.084],teal,4)
blob((0,.31,.101),.099,.084,.056,mint)
for i in range(12):
    a=tau*i/12
    blob((.423*sin(a),-.25,.423*cos(a)),.03,.047,.03,light,5)
finish('bell',(2.2,1.4,0))

# Le carillon. Les cloches sont suspendues au milieu de chaque travée.
# Leur origine est conservée à l'anneau pour l'animation dans le paysage.
for s in (-1,1):
    for d in (-1,1):
        block((.356*s,-.57,.156*d),.119,.46,.127,grey)
        block((.36*s,-.39,.156*d),.159,.085,.15,chalk)
        block((.352*s,-.74,.156*d),.151,.103,.15,granite)
        block((.351*s,-.051,.15*d),.076,.589,.078,wood)
        pole((.35*s,-.259,.15*d),(.126*s,-.082,.15*d),.034,oak,5)
    block((s*.353,-.6,0),.116,.4,.32,granite)
    block((s*.253,.382,0),.06,.388,.092,wood)
    pole((s*.25,.23,0),(s*.058,.492,0),.026,oak)
block((0,-.766,0),.71,.068,.312,granite)
block((0,-.708,0),.536,.062,.357,grey)
block((0,-.661,0),.409,.049,.309,chalk)
block((0,-.315,0),.887,.062,.449,grey)
block((0,-.28,0),.908,.035,.465,chalk)
block((0,.219,0),.93,.079,.398,oak)
for i in [-1,0,1]:pole((i*.221,.19,.078),(i*.221,.114,.078),.012,twine,5)
pole((0,-.34,.055),(0,-.63,.055),.007,twine,5)
blob((0,-.617,.055),.018,.021,.015,teal,5)
block((0,.273,0),.985,.046,.446,slateLite)
block((0,.493,0),.657,.064,.276,oak)
for i in [-1,1]:
    for j in range(3):heather(i*(.188+.094*j),-.73,.241-.072*j,.689+.148*(j%2))
    heather(i*.299,-.727,-.192,.74)
    for j in [0,1]:
        pole((.126*i,-.268,j*.28-.14),(.126*i,.186,j*.28-.14),.017,wood)

# Couverture à quatre pans en ardoise et girouette de cuivre.
def rect(w,d,y):
    return [(x*w,y,z*d) for x,z in [(-1,1),(1,1),(1,-1),(-1,-1)]]
for j in range(3):
    skin([rect(.416-j*.116,.251-j*.064,.516+j*.074),rect(.284-j*.116,.185-j*.064,.596+j*.074)],slate if j%2 else slateLite)
pole((0,.7,0),(0,.865,0),.015,brass)
face([(-.006,.866,0),(-.164,.832,0),(-.117,.814,0),(-.16,.767,0),(-.006,.791,0)],mint)
blob((0,.751,0),.043,.038,.043,gold)
finish('chimeFrame',(-2.2,-1.05,0))
bronze(.211,0,0,0,8)
verts[:]=[(x,y,z*1.23) for x,y,z in verts]
finish('chimeBell',(-2.2,-1.05-.35,.055))
# La couverture est un assemblage des mêmes pièces au repos.
pts,g=models['chimeFrame']
bells=[(-.221,.121,.078,.764),(0,.121,.078,1),(.221,.121,.078,.764),(0,.454,.045,.58),(0,-.35,.055,.55)]
points=list(pts)
groups=list(g)
for i,(x,y,z,scale) in enumerate(bells):
    vs,gs=models['chimeBell']
    groups.extend([(c,[n+len(points)//3 for n in group]) for c,group in gs])
    points.extend([round(d*scale+(x,y,z)[j%3]*1000) for j,d in enumerate(vs)])
    if i!=len(bells)-1:
        o=bpy.data.objects['chimeBell'].copy()
        bpy.context.collection.objects.link(o)
        o.location=(-2.2+x,-z,y-1.05)
    else:o=bpy.data.objects['chimeBell']
    o.scale=(scale,scale,scale)
models['chime']=[points,groups]

# Longère à pignons de granit, ardoises bleues, appuis blanchis à la chaux.
block((0,.287,0),1.186,.574,.71,grey)
for s in (-1,1):
    skin([[(x,0,-.355),(x,0,.355),(x,.544,.355),(x,1.012,0),(x,.544,-.355)] for x in [.576*s,.619*s]],granite)
    block((s*.533,.921,0),.141,.406,.18,grey)
    block((s*.533,1.126,0),.172,.049,.216,granite)
    for j in range(4):
        block((s*.586,.084+j*.143,0),.072,.125,.731,chalk if j%2 else grey)
    for i in range(4):
        block((s*.104,.071+.132*i,.368),.054,.116,.048,chalk)
    for d in (-1,1):
        x,z=s*.355,d*.365
        block((x,.327,z),.217,.264,.05,chalk)
        block((x,.329,z*1.065),.155,.203,.023,ink)
        block((x,.327,z*1.106),.013,.217,.015,white)
        block((x,.324,z*1.106),.161,.015,.015,white)
        block((x,.19,z*1.079),.249,.035,.08,white)
        for side in (-1,1):
            block((x+.145*side,.327,z*1.06),.078,.257,.038,sky)
            for dy in [-.081,.081]:block((x+.145*side,.327+dy,z*1.117),.079,.019,.016,ocean)
roof(0,.542,0,1.314,.485,.86)
block((0,.24,.373),.178,.47,.045,'558db1')
block((0,.49,.375),.274,.053,.058,chalk)
block((0,.019,.405),.241,.038,.103,granite)
blob((.061,.234,.401),.016,.016,.018,brass,5)
# Lucarne centrale à deux pans.
block((0,.712,.239),.206,.204,.186,chalk)
gable(0,.804,.237,.242,.104,.206,slate)
block((0,.72,.346),.139,.143,.025,sky)
block((0,.724,.357),.101,.103,.024,ink)
block((0,.724,.37),.012,.11,.015,white)
for i in (-1,1):
    pole((i*.137,.796,.359),(0,.911,.359),.023,slate,6)
    for j in range(2):
        blob((i*(.484-.104*j),.069,.393),.102,.067,.088,'537d61',6)
        for k in range(3):
            blob((i*(.5-.104*j-.033*k),.116+.018*(k%2),.413),.036,.038,.044,['7ba0df','8193dc','b8a8e3'][k],5)
finish('bretonHouse',(0,-1.86,0))

# Menhir érodé. Le lichen marque le côté abrité de la pierre.
rows=[]
for j,(x,z,y,r) in enumerate([(0,0,0,.278),(-.022,0,.223,.275),(-.017,.017,.813,.229),(.045,0,1.169,.144),(.089,0,1.308,.061)]):
    rows.append([(x+r*sin(a)*(1+.11*cos(i*24+j)),y+(.021*sin(i*3+j) if j else 0),z+r*.819*cos(a)) for i,a in enumerate((i*tau/9+.15 for i in range(9)))])
for j,(a,b) in enumerate(zip(rows,rows[1:])):
    for i in range(9):
        n=(i+1)%9
        face([a[i],a[n],b[n],b[i]],['919496','9a958e','9fa1a0','7c8282','8b908c'][(i+j*3)%5])
face(rows[-1],grey)
for i in range(7):
    blob((.084+.044*sin(i*1.24),.4+.064*i,.195+.02*cos(i*1.11)),.045,.061,.019,['b3b480','c8c083','96a66c'][i%3],5)
finish('menhir',(2.2,-1.86,0))

exec(compile((root/'kit/caps.py').read_text(), 'caps.py', 'exec'))
exec(compile((root/'kit/coffrets.py').read_text(), 'coffrets.py', 'exec'))

bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Opale.blend'),compress=True)
def packed(data):
    return json.dumps(data,separators=(',',':'))

(root/'src/campaign/opale-models.js').write_text(
    '// Généré dans Blender par kit/opale.py. Coordonnées des maillages en millièmes.\n'
    'export const opaleModels='+packed(models)+'\n'
    'export const bellMounts='+packed(bells)+'\n')
