"""Trois arbres du Souvenir. blender -b --factory-startup --python-exit-code 1 -P kit/arbres.py"""
from pathlib import Path
from math import sin, cos, tau
from random import Random
import json
import bpy
from mathutils import Vector

base=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
models=[]
materials={}
def material(h):
    if h not in materials:
        m=bpy.data.materials.new(h)
        m.diffuse_color=[(int(h[i:i+2],16)/255)**2.2 for i in [0,2,4]]+[1.]
        materials[h]=m
    return materials[h]
def wind(angle,lift=0):
    return Vector((cos(angle),sin(angle),lift))
def packed(p):
    return [round(1000*u) for u in (p.x,p.z,-p.y)]

for k,name in enumerate(['Chêne du Nord','Saule des brumes','Cerisier des hauteurs']):
    rng=Random(66011+k)
    r=rng.uniform
    parts=[]
    buds=[]
    bark=[['412c29','624235','79553a','926846','b58353'],['39413f','50493d','716348','8d815c','b29b6e'],['351c28','4c2b33','6b3f42','855044','b66b59']][k]
    points=[]
    faces=[]
    tones=[]
    def limb(path,radii,n=5):
        axis=Vector((0,1,0))
        for j,p in enumerate(path):
            d=(path[min(j+1,len(path)-1)]-path[max(0,j-1)]).normalized()
            tangent=d.cross(axis).normalized()
            axis=tangent.cross(d).normalized()
            start=len(points)
            for i in range(n):
                theta=tau*i/n+j*.125
                normal=axis*cos(theta)+tangent*sin(theta)
                points.append(p+normal*radii[j]*r(.87,1.1))
                if j:
                    u=start+i
                    v=start+(i+1)%n
                    faces.append((u-n,v-n,v,u))
                    h=round(1.7+.9*normal.z-.45*normal.y+.67*sin(i*3.1)+r(-.56,.54))
                    tones.append(max(0,min(4,h)))
    # Le pied évasé et la vieille écorce appartiennent au même maillage.
    trunk=[[0,0,-.055],[-.008,.01,.057],[.042,-.01,.16],[-.021,.001,.293],
           [-.043,.02,.4],[.012,-.02,.52],[-.017,.02,.69],[.01,-.03,.82]]
    tilt=[.035,.112,.267][k]
    stem=[Vector((x+tilt*sin(4*z),y,z)) for x,y,z in trunk]
    limb(stem,[.174,.125,.095,.082,.065,.044,.031,.011],10)
    for i in range(10):
        theta=i*tau/10+r(-.2,.2)
        start=stem[1]
        a=wind(theta);b=wind(theta+1.57)
        root=[start+a*.05+Vector((0,0,.089)),a*.145+b*.012+Vector((0,0,.052)),a*.21+b*.032+Vector((0,0,.026)),a*.31+b*r(-.06,.04)+Vector((0,0,.016)),a*r(.4,.51)+Vector((0,0,-.03))]
        limb(root,[.044,.059,.044,.027,.005],6)
    # Trois ports distincts : dôme massif, voûte retombante, plateaux décalés.
    for i in range(13):
        z=i/12
        o=stem[min(7,3+i//3)]
        yaw=i*2.39+k*1.1
        radius=(.52-.42*z*z)*r(.86,1.07)
        h=.555+.46*z+r(-.043,.043)
        if k==1:h+=.042
        if k==2:h=.50+(i//4)*.154+r(-.039,.039);radius*=1.13
        tip=wind(yaw)*radius+Vector((tilt*.46,0,h))
        elbow=o.lerp(tip,.42)+Vector((0,0,-.056))+wind(yaw+1.57)*r(-.07,.08)
        wrist=o.lerp(tip,.68)+wind(yaw-1.57)*.036
        limb([o,elbow,wrist,tip],[.047-.024*z,.032-.016*z,.021-.008*z,.004],6)
        for j in [-1,1]:
            e=tip+wind(yaw+1.52*j)*r(.07,.17)
            e.z+=r(-.049,.085)
            limb([wrist,wrist.lerp(e,.47)+Vector((0,0,.05)),e],[.014,.011,.002],4)
            buds.append(e)
            # Une seconde fourche reste perceptible à contre-jour, même l'hiver.
            if i%2==0:
                u=elbow.lerp(e,.55)+wind(yaw+j)*.11
                limb([elbow,u,u+Vector((.029,-.023,.085))],[.017,.009,.002],4)
        buds.append(tip)
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(points,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.location.x=(k-1)*1.84
    for h in bark:mesh.materials.append(material(h))
    for poly,tone in zip(mesh.polygons,tones):poly.material_index=tone
    mesh.calc_loop_triangles()
    model={'bark':bark,'points':sum((packed(v.co) for v in mesh.vertices),[]),
           'faces':sum(([tri.material_index,*tri.vertices] for tri in mesh.loop_triangles),[]),
           'buds':list(map(packed,buds))}
    models.append(model)
    # Repères de houppier réutilisés pour les saisons et la floraison en jeu.
    foliage=bpy.data.collections.new('Feuillage · '+name)
    bpy.context.scene.collection.children.link(foliage)
    for n,bud in enumerate(buds):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.164,location=obj.location+bud)
        leaf=bpy.context.object
        leaf.scale.z=[.84,.72,.49][k]
        leaf.data.materials.append(material(['8aa948','98b595','f6b6ac'][k]))
        leaf.name='Bouquet '+str(n)
        bpy.context.collection.objects.unlink(leaf)
        foliage.objects.link(leaf)
bpy.ops.wm.save_as_mainfile(filepath=str(base/'kit/Arbres.blend'),compress=True)
for path,key,data in [('tree-models','treeModels',models[:2]),('wind-tree','windTree',models[2])]:
    (base/'src/campaign'/(path+'.js')).write_text('// Généré par kit/arbres.py\nexport const '+key+'='+json.dumps(data,separators=(',',':'))+'\n')
