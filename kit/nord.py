"""Depuis la racine du jeu, blender -b --factory-startup --python-exit-code 1 -P kit/nord.py"""
import bpy, json
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector as V, Matrix

root = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
# Les dessins sont construits en regardant la façade (+Z), Y vertical.
# Les axes sont convertis à l'entrée dans Blender et à l'export.
verts,faces,colors=[],[],[]
models={}
materials={}
brass='d9983c'
gold='ffc859'
light='ffec9d'
wood='884424'
oak='b86a35'
dark='492827'
wine='8c2924'
red='d73930'
rust='ae4832'
tomato='ef5633'
copper='d46b39'
linen='fff5cf'
mint='63d8ca'
teal='137e84'
sea='195567'
ink='193749'
leaf='63852e'
grass='90b536'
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
    if name in ('horn','whistle','bonnet'):
        verts[:]=[V(v)*(.945 if name!='whistle' else .975) for v in verts]
    if name in ('millBase','beacon'):
        verts[:]=[(x,y,max(-.8,z)) for x,y,z in verts]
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

# Cor de brume. La cloche évasée est creuse, avec un fond de bronze patiné.
curve=[(-.78,.38,-.13),(-.68,.37,-.13),(-.47,.26,-.12),(-.38,.03,-.12),(-.30,-.24,-.1),
       (-.15,-.39,-.06),(.07,-.44,-.02),(.31,-.34,.04),(.44,-.17,.09),(.45,.02,.17),(.41,.19,.28),(.35,.34,.40)]
path(curve,[.049,.051,.056,.073,.085,.098,.12,.143,.17,.19,.25,.374],brass,16,False)
pole(curve[0],curve[1],[.104,.061],gold,12)
path([(.46,.025,.17),(.41,.19,.28),(.35,.34,.40)],[.124,.225,.343],oak,16,False)
pole((.46,.04,.18),(.43,.11,.221),.168,dark,16)
# Évider le pavillon, y compris le rebord.
skin_rows=[]
center=V((.35,.34,.40))
normal=V((-.06,.15,.12)).normalized()
tangent=normal.cross(V((0,0,1))).normalized()
bitangent=normal.cross(tangent)
for h,r in [(-.033,.38),(-.001,.398),(.017,.385),(.017,.352),(-.013,.337)]:
    skin_rows.append([center+normal*h+r*(tangent*cos(tau*j/16)+bitangent*sin(tau*j/16)) for j in range(16)])
skin(skin_rows,light,False)
for j in [2,3,7,8]:
    p,q=map(V,curve[j:j+2])
    pole(p.lerp(q,.21),p.lerp(q,.49),[.08,.099,.176,.195][[2,3,7,8].index(j)],gold,10)
for x,y,z in [(-.39,.14,-.095),(.24,-.31,.1)]:arc(x,y,z,.075,.025,gold,n=9)
path([(-.38,.12,-.06),(-.52,-.35,.06),(-.46,-.57,.14),(-.25,-.68,.2),(-.04,-.66,.23),(.22,-.32,.1)],.031,red)
blob((-.4,.11,-.04),.064,.073,.058,red)
for j in range(5):pole((-.4,.11,-.04),(-.51+j*.038,-.135,.011),[.011,.025],red if j%2 else rust)
finish('horn',(-3,1.3,0))

# Bobine de chanvre teint. Un brin se déroule en boucle sous la bobine.
lathe((0,0,0),[(-.77,.12),(.77,.12)],wood)
for s in (-1,1):
    y=.575*s
    lathe((0,y,0),[(-.085,.432),(-.062,.5),(.035,.5),(.083,.43)],oak,16)
    lathe((0,y,0),[(-.024,.507),(.006,.507)],brass,16)
    lathe((0,y+s*.124,0),[(-.031,.15),(.031,.15)],gold,10)
for i in range(13):
    y=-.48+i*.08
    r=.37+.027*cos(i*.56)
    lathe((0,y,0),[(-.048,r-.042),(-.019,r),(.028,r),(.049,r-.04)],[red,'ea4637','b82429'][i%3])
for a in [.3,2.4]:
    path([(.413*sin(a+i*.59),-.45+i*.056,.413*cos(a+i*.59)) for i in range(17)],.032,'ff6452')
path([(.25,.32,.28),(.45,.21,.15),(.62,.07,.07),(.68,-.21,.06),(.59,-.38,.18),(.36,-.44,.36),(.12,-.36,.41),(.07,-.21,.45),(.16,-.075,.45),(.26,-.125,.43),(.28,-.234,.43),(.1,-.38,.44),(-.35,-.46,.42)],.034,'fc5544')
pole((-.38,-.46,.42),(-.27,-.442,.424),.043,gold)
finish('spool',(-1,1.3,0))

# Lanterne de tempête. Les montants protègent le globe de verre ambré.
lathe((0,0,0),[(-.765,.38),(-.723,.433),(-.63,.43),(-.5,.34),(-.465,.26)],teal)
lathe((0,0,0),[(-.73,.442),(-.705,.445)],mint)
lathe((0,0,0),[(-.49,.28),(-.444,.342),(-.405,.34)],gold)
lathe((0,0,0),[(-.405,.27),(-.26,.345),(.16,.263),(.25,.251)],'ffb326')
lathe((0,0,0),[(-.235,.346),(.109,.277)],'ffe471')
for s in (-1,1):
    path([(s*.304,-.59,0),(s*.46,-.36,0),(s*.46,.16,0),(s*.235,.438,0)],.055,teal)
    path([(.22*s,-.42,.25),(.108*s,-.29,.35),(0,-.076,.36),(-s*.204,.217,.234)],.019,sea)
    blob((s*.346,.31,0),.067,.065,.067,gold)
blob((0,-.586,.392),.062,.062,.07,brass)
lathe((0,0,0),[(.178,.32),(.242,.383),(.271,.372),(.412,.213),(.5,.2)],teal)
lathe((0,0,0),[(.219,.383),(.255,.39)],mint)
lathe((0,0,0),[(.491,.234),(.531,.237),(.573,.13)],sea)
arc(0,.525,0,.346,.023,brass,0,pi)
for s in [-1,1]:pole((s*.346,.525,0),(s*.346,.314,0),.023,brass)
arc(0,.525,0,.346,.044,wood,1.1,2.04,6)
finish('lantern',(1,1.3,0))

# Tour à feu sur pilotis avec échelle et passerelle.
for i in range(6):
    a=tau*i/6
    def p(r,y,t=a):return (r*sin(t),y,r*cos(t))
    pole(p(.39,-.8),p(.259,.045),.065,wood)
    pole(p(.39,-.8),p(.384,-.70),.08,sea)
    pole(p(.363,-.565),p(.287,-.1,a+tau/6),.033,oak)
    pole(p(.363,-.565,a+tau/6),p(.287,-.1),.033,wood)
    pole(p(.39,.02),p(.39,.2),.016,red)
    pole(p(.39,.2),p(.39,.2,a+tau/6),.017,oak)
    pole(p(.241,.06),p(.241,.533),.025,sea)
for s in (-1,1):pole((.138*s,-.765,.447),(.138*s,.049,.4),.026,oak)
for i in range(7):pole((-.138,-.74+.118*i,.444-.008*i),(.138,-.74+.118*i,.444-.008*i),.024,'d39b64')
lathe((0,0,0),[(-.085,.405),(-.03,.473),(.032,.473)],oak)
lathe((0,0,0),[(.034,.32),(.09,.32),(.14,.226)],teal)
lathe((0,0,0),[(.133,.176),(.172,.20),(.448,.20),(.49,.158)],gold)
lathe((0,0,0),[(.205,.204),(.397,.204)],'fff7b0')
lathe((0,0,0),[(.465,.284),(.505,.293),(.548,.354)],teal)
lathe((0,0,0),[(.535,.393),(.6,.249),(.78,.057)],copper)
lathe((0,0,0),[(.529,.395),(.551,.401)],brass)
blob((0,.802,0),.061,.077,.061,gold)
finish('beacon',(3,1.3,0))

# Sifflet d'argile émaillée, l'embouchure en queue d'oie.
path([(-.84,.152,0),(-.676,.121,0),(-.45,-.03,0),(-.245,-.205,0),(.066,-.245,0),(.31,-.13,0),(.382,.14,0),(.38,.435,0)],[.073,.089,.125,.259,.305,.211,.115,.11],linen,12)
pole((-.84,.152,0),(-.769,.14,0),.086,teal)
blob((-.527,.026,.067),.072,.026,.05,ink)
blob((.437,.476,0),.201,.171,.172,linen,10)
pole((.535,.453,0),(.835,.372,0),[.113,.047],'ed8c25',9)
for s in [-1,1]:
    blob((.503,.523,.147*s),.037,.041,.032,ink)
    path([(-.55,-.025,.119*s),(-.295,-.196,.25*s),(-.077,-.212,.302*s),(.097,-.25,.25*s)],[.03,.111,.14,.088],mint,8)
    for i in range(3):
        blob((-.27+.107*i,-.202-.023*i,(.338+.025*i)*s),.059,.044,.024,teal)
lathe((.38,0,0),[(.124,.142),(.224,.142)],red)
arc(.362,.105,.148,.066,.017,gold)
blob((.361,.089,.158),.037,.045,.02,gold)
finish('whistle',(-3,-1.3,0))

# Capeline de paille tressée, garnie d'un ruban et de fleurs de pré.
def flower(p,r,c):
    x,y,z=p
    for i in range(5):blob((x+r*.62*cos(tau*i/5),y+r*.62*sin(tau*i/5),z),r*.45,r*.45,r*.26,c,5)
    blob((x,y,z+r*.19),r*.415,r*.415,r*.38,gold,6)
def straw(r,h):
    return [(sin(a)*r,h+.105*sin(a*2+.45)*(r/.85)**3,cos(a)*r) for a in [j*tau/24 for j in range(24)]]
for j in range(7):
    radius=.409+j*.071
    h=-.068-j*.018
    skin([straw(radius,h),straw(radius+.041,h+.017),straw(radius+.075,h-.018)],[gold,'eeb653','edaa39'][j%3],False)
skin([straw(.91,-.185),straw(.91,-.21),straw(.84,-.23)],brass,False)
lathe((0,0,0),[(-.122,.475),(.185,.424),(.34,.393),(.415,.305),(.438,.135)],'f8bf5d',16)
lathe((0,0,0),[(-.051,.484),(.127,.45)],teal,16)
for j in range(3):lathe((0,.166+j*.056,0),[(0,.432-.009*j),(.018,.434-.009*j)],'e1a34b',16)
for a in [.25,.58,1.3,2.4]:
    pole((-.176,.023,.447),(-.176+.36*cos(a),.023+.219*sin(a),.46),[.078,.009],leaf)
flower((-.196,.101,.493),.143,rose)
flower((.029,.056,.535),.093,linen)
flower((-.389,.06,.345),.094,linen)
finish('bonnet',(-1,-1.3,0))

# Tourte inclinée pour voir les rayons torsadés et le soleil au centre.
lathe((0,0,0),[(-.196,.475),(-.055,.671),(.021,.692)],'bc5f29',20)
lathe((0,0,0),[(.022,.672),(.072,.668),(.147,.454),(.191,.29)],'eda33d',24)
for i in range(12):
    a=tau*i/12
    def sun(radius,y,angle=a):return (radius*sin(angle),y,radius*cos(angle))
    path([sun(.248,.171),sun(.405,.159,a+.125),sun(.612,.105,a+.051),sun(.82,.084,a+.218)],[.052,.108,.103,.015],gold,6)
    path([sun(.272,.174,a+.21),sun(.42,.157,a+.349),sun(.56,.119,a+.307)],[.004,.039,.004],wine,6)
    blob(sun(.673,.024,a+.21),.056,.061,.061,copper,5)
lathe((0,0,0),[(.138,.254),(.227,.197),(.263,.104)],'ffce62',16)
for s in (-1,1):blob((.092*s,.27,-.028),.02,.024,.031,wood,5)
path([(.086*cos(i*pi/8),.276,.033+.059*sin(i*pi/8)) for i in range(9)],.012,wood,5)
verts[:]=[Matrix.Rotation(1.0,3,'X')@V(v) for v in verts]
finish('pie',(1,-1.3,0))

# Moulin à blé. Les ailes forment une pièce animée indépendante.
lathe((0,0,0),[(-.8,.384),(-.594,.349),(.204,.226),(.315,.211)],'ffdfaa',12)
lathe((0,0,0),[(-.8,.393),(-.678,.375)],'ad7968')
for y,r in [(-.6,.361),(-.18,.304),(.201,.262)]:lathe((0,0,0),[(y,r),(y+.04,r)],wood)
for i in range(12):
    a=tau*(i+.5)/12
    pole((.275*sin(a),-.19,.275*cos(a)),(.232*sin(a),.211,.232*cos(a)),.016,oak)
lathe((0,0,0),[(.238,.323),(.316,.273),(.44,.232),(.59,.137),(.731,.029)],red)
for y,r in [(.236,.326),(.362,.277),(.483,.217),(.591,.148)]:lathe((0,0,0),[(y,r),(y+.041,r-.018)],rust)
blob((0,.758,0),.046,.072,.046,gold)
path([(0,-.8,.335),(0,-.494,.312),(0,-.44,.307),(0,-.389,.307)],[.126,.115,.109,.035],teal,9)
blob((.051,-.571,.422),.019,.02,.02,gold)
for s in (-1,1):
    for i in range(4):
        x=s*(.151+.062*i)
        blob((x,-.692,.3-i*.036),.096,.076+.03*(i%2),.089,leaf if i%2 else grass,5)
        flower((x,-.63+.06*(i%2),.366-i*.035),.052,linen if i%2 else rose)
    blob((s*.205,-.056,.17),.064,.072,.051,sea)
pole((0,.14,.17),(0,.14,.365),.08,dark)
finish('millBase',(3,-1.3,0))
for i in range(4):
    a=tau*i/4+.63
    def blade(x,y,z=0):return (cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z)
    pole(blade(0,0),blade(.614,0),.023,wood)
    for j in range(4):
        r=.185+j*.106
        skin([[blade(x,y,z-.26*y) for x,y in [(r,.006),(r+.1,.006),(r+.1,.149),(r,.145)]] for z in [-.008,.009]],'fff7d8' if j<3 else 'efa448')
        pole(blade(r,.003),blade(r,.145,-.038),.008,oak,4)
    pole(blade(.185,.144,-.037),blade(.611,.144,-.037),.01,oak,5)
pole((0,0,-.039),(0,0,.033),.077,oak,10)
blob((0,0,.04),.054,.054,.047,gold)
finish('sails',(3,-1.16,.36))
# Le livre illustre le moulin à l'arrêt, le jeu emploie les deux pièces.
a,b=models['millBase']
u,v=models['sails']
models['mill']=[a+[d+(0,140,360)[i%3] for i,d in enumerate(u)],b+[(c,[idx+len(a)//3 for idx in group]) for c,group in v]]
bpy.ops.wm.save_as_mainfile(filepath=str(root/'kit/Nord.blend'),compress=True)
(root/'src/campaign/nord-models.js').write_text('// Généré dans Blender par kit/nord.py. Coordonnées en millièmes.\nexport const northModels='+json.dumps(models,separators=(',',':'))+'\n')
