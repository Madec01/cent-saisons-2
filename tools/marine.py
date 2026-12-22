"""Depuis la racine : blender -b --factory-startup -t 2 -P tools/marine.py
Maquettes du large. Blender Z en haut, proue vers -Y. Dimensions en unités du jeu.
"""
from pathlib import Path
from math import pi, sin, cos
import json
import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
models = {}
colors = {}

def begin(name):
    global vertices, faces, paints, model_name
    model_name = name
    vertices, faces, paints = [], [], []

def v(x, y, z):
    vertices.append((x, -z, y))
    return len(vertices)-1

def face(color, *ids):
    faces.append(ids)
    paints.append(color)

def strip(a,b,col):
    for i in range(len(a)):
        face(col[i] if isinstance(col,list) else col,a[i-1],a[i],b[i],b[i-1])

def ring(x,y,z,w,h,n=10):
    return [v(x+w*cos(i*2*pi/n),y+h*sin(i*2*pi/n),z) for i in range(n)]

def rail(c,x,y,z,w,h,d):
    a,b=[[v(x+s*w/2,y+t*h/2,z+u*d/2) for s,t in ((1,1),(-1,1),(-1,-1),(1,-1))] for u in (-1,1)]
    strip(a,b,c)
    face(c,*a)
    face(c,*b)

def finish():
    mesh=bpy.data.meshes.new(model_name)
    mesh.from_pydata(vertices,[],faces)
    obj=bpy.data.objects.new(model_name,mesh)
    bpy.context.collection.objects.link(obj)
    for col in dict.fromkeys(paints):
        if col not in colors:
            mat=bpy.data.materials.new(col)
            mat.diffuse_color=[(c/255)**2.2 for c in bytes.fromhex(col)]+[1]
            colors[col]=mat
        mesh.materials.append(colors[col])
    for tri,col in zip(mesh.polygons,paints):
        tri.material_index=mesh.materials.find(col)
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.triangulate(bm,faces=list(bm.faces))
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    xyz=[round(component*1000) for x,y,z in (p.co for p in mesh.vertices) for component in (x,z,-y)]
    parts={}
    for tri in mesh.polygons:
        parts.setdefault(mesh.materials[tri.material_index].name,[]).extend(tri.vertices)
    models[model_name]=[xyz,parts]

def cetacean(whale):
    begin('Baleine' if whale else 'Dauphin')
    back,side,belly=('294258','4e7388','ccded6') if whale else ('3b6682','72aac3','f5f2d9')
    tones=[side]+[back]*5+[side]+[belly]*3
    # Longitude, axe vertical, demi-largeur, demi-hauteur.
    sections=([(-.57,.026,.032,.024),(-.42,.022,.053,.051),(-.24,.01,.111,.088),(-.055,0,.165,.135),(.16,0,.174,.149),(.35,-.014,.156,.132),(.49,-.02,.101,.092),(.545,-.01,.036,.044)]
              if whale else [(-.261,.009,.012,.014),(-.164,.003,.025,.035),(-.05,0,.053,.061),(.05,0,.062,.07),(.142,0,.05,.058),(.196,-.006,.032,.031),(.202,-.015,.021,.014),(.269,-.012,.013,.008)])
    rows=[ring(0,y,z,w,h) for z,y,w,h in sections]
    for a,b in zip(rows,rows[1:]):
        strip(a,b,tones)
    face(back,*rows[0])
    face(side,*rows[-1])
    # Aileron falciforme.
    scale=1 if whale else .47
    def p(x,y,z):
        return v(scale*x,scale*y,scale*z)
    root=p(0,.068,-.24)
    tip=p(0,.181 if whale else .225,-.204)
    fore=p(0,.117,-.026)
    for s in (-1,1):
        a=p(s*.029,.144,-.142)
        face(back,root,a,tip)
        face(back,fore,a,tip)
        face(back,fore,a,root)
        # Nageoires pectorales, flanc clair et caudale échancrée.
        base=p(s*.09,-.03,.185)
        low=p(s*.117,-.069,.021)
        end=p(s*.317,-.115,-.165)
        arc=p(s*.244,-.073,-.03)
        face(side,base,arc,end,low)
        face(belly,base,p(s*.205,-.097,.005),end,low)
        a,b,c,d,e=[p(s*x,y,z) for x,y,z in ((0,.013,-.558),(.11,.031,-.524),(.254,.066,-.666),(.078,.008,-.622),(0,.018,-.588))]
        face(back,a,b,d,e)
        face(side,b,c,d)
        x,y,z=(.164,-.021,.285) if whale else (.051,.001,.146)
        rail('122533',s*x,y,z,.017*scale,.024*scale,.032*scale)
        rail('ffffff',s*(x+.009*scale),y+.005*scale,z+.004*scale,.004*scale,.008*scale,.007*scale)
        if whale:
            # Tubercules du rostre.
            for j in range(4):
                rail('7098a5',s*(.047-j*.007),.112-.01*j-.003*j*j,.334+.046*j,.016,.018,.016)
    finish()

def cutter():
    begin('Voilier')
    # Coque à clins, liseré doré et pont.
    def profile(y,w):
        return [v(s*w,y+.032*abs(z/.47)**4,z) for s,z in
                 ((-.67,-.418),(-1,-.221),(-.89,.128),(0,.482),(.89,.128),(1,-.221),(.67,-.418))]
    a=profile(-.073,.081)
    for color,y,w in [('763f29',.034,.137),('1a505a',.087,.151),('eaaa49',.099,.154),('17494e',.124,.157)]:
        b=profile(y,w)
        strip(a,b,color)
        a=b
    face('c48547',*a)
    rail('fff3ca',0,.159,-.065,.168,.085,.217)
    rail('aa4a32',0,.207,-.065,.196,.018,.247)
    for s in (-1,1):
        for j in range(3):
            rail('294158',s*.084,.173,-.133+.066*j,.008,.036,.038)
    rail('6b4028',0,.525,.078,.018,.845,.02)
    rail('714126',0,.257,-.176,.016,.017,.527)
    for side in (-1,1):
        def sail(u,t):
            return v(.013+.062*(1-t)*sin(pi*u),(.277+.603*t if side<0 else .19+.573*t),.078+side*(.014+(.478 if side<0 else .324)*u*(1-t)))
        for j in range(7):
            a,b=j/7,(j+1)/7
            c=('c75731' if side<0 else 'df863a') if j in (1,5) else ('ffefc0' if side<0 else 'ffe2a1')
            for k in range(6):
                u,w=k/6,(k+1)/6
                edge=[sail(u,b)] if j==6 else [sail(w,b),sail(u,b)]
                face(c,sail(u,a),sail(w,a),*edge)
    face('cb3830',v(0,.951,.078),v(.033,.93,-.105),v(0,.899,.078))
    finish()

cetacean(True)
cetacean(False)
cutter()
target=Path(__file__).resolve().parents[1]/'src/campaign/marine-models.js'
target.write_text('// Généré par tools/marine.py dans Blender. Coordonnées en millièmes.\nexport const marineModels='+json.dumps(models,separators=(',',':'))+'\n')
