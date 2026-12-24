"""L’atelier des serruriers, chargé par opale.py. Façade +Z et couvercle monté sur charnière."""
walnut='663428'
cherry='96452e'
gilt='dda354'
edge='8a512c'
enamel='0f414a'
indigo='172939'
offset=(6,0,0)
def case(y,w,h,d,c,cut=.16):
    x,z=w/2,d/2
    pts=[(-x+cut,z),(x-cut,z),(x,z-cut),(x,-z+cut),(x-cut,-z),(-x+cut,-z),(-x,-z+cut),(-x,z-cut)]
    skin([[(a*f,b,j*f) for a,j in pts] for f,b in [(.978,y-h/2),(1,y-h*.28),(1,y+h*.28),(.978,y+h/2)]],c)

# Chêne, écoinçons rivetés, plinthe en bronze et poignées de portage.
for y,w,h,d,c in [(-.60,3.28,.19,2.85,walnut),(-.51,3.32,.08,2.9,gilt),(-.17,3.19,.66,2.76,cherry),(.17,3.3,.09,2.85,edge),(.226,3.3,.034,2.85,gold),(.25,3.09,.035,2.69,indigo)]:
    case(y,w,h,d,c)
for side in [-1,1]:
    for j in range(3):
        block((0,-.418+j*.202,1.386*side),2.85,.185,.028,[wood,cherry,oak][j])
        for i in range(4):
            block((sin(i*7+j)*.9,-.38+j*.198-.032*i,1.403*side),.25+.32*cos(i+j)**2,.009,.009,walnut)
    block((0,-.16,1.422*side),2.8,.34,.036,enamel)
    for y in [-.337,.017]:block((0,y,1.45*side),2.82,.029,.035,gilt)
    for x in [-1.22,1.22]:
        block((x,-.15,1.44*side),.206,.68,.069,edge)
        block((x,-.15,1.48*side),.139,.68,.017,gilt)
        for y in [-.403,.101]:blob((x,y,1.502*side),.048,.048,.032,gold,6)
        for i in range(3):
            s=.53+i*.218
            blob((s*(1 if x>0 else -1),-.157,1.456*side),.041,.079 if i==1 else .043,.037,light if i==1 else mint,5)
        lathe((x,-.82,1.13*side),[(0,.135),(.048,.177),(.14,.125),(.175,.161)],gilt)
        pole((x-.22,.249,-1.396),(x+.22,.249,-1.396),.088,gold)
    for z in [-1.15,1.15]:
        block((side*1.59,-.163,z),.07,.675,.184,gilt)
    path([(side*1.59,.01,-.33),(side*1.766,.01,-.31),(side*1.83,-.25,-.23),(side*1.83,-.28,.23),(side*1.766,.01,.31),(side*1.59,.01,.33)],.051,gilt)
    for z in [-.33,.33]:blob((side*1.63,.01,z),.1,.105,.106,gold,7)
pole((0,-.146,1.38),(0,-.146,1.497),.348,edge,24)
pole((0,-.146,1.497),(0,-.146,1.505),.319,indigo,24)
arc(0,-.146,1.508,.316,.025,gold,n=24)
finish('cofferBody',offset)

# Le dessous reste visible quand la machine s’ouvre.
for y,w,h,d,c in [(.295,3.32,.068,2.88,gilt),(.415,3.29,.19,2.86,walnut),(.524,3.32,.058,2.88,gold),(.57,3.225,.07,2.78,enamel),(.613,3.103,.04,2.666,indigo)]:
    case(y,w,h,d,c)
for s in [-1,1]:
    for t in [-1,1]:
        pole((1.358*s,.603,1.15*t),(1.358*s,.663,1.15*t),.112,gilt,8)
        blob((1.358*s,.675,1.15*t),.066,.026,.066,mint,7)
        for i in range(3):
            x=1.36*s
            z=(.86-i*.143)*t
            blob((x,.65,z),.025,.018,.036,brass)
        block((s*1.22,.415,t*1.445),.143,.21,.062,gilt)
    block((s*1.488,.639,0),.018,.021,2.02,gilt)
    block((0,.639,s*1.292),2.63,.021,.015,gilt)
    block((0,.254,s*1.108),2.49,.018,.071,teal)
    block((1.232*s,.254,0),.07,.018,2.26,teal)
finish('cofferLid',offset)
# Médaillons sculptés sur la serrure.
for i in range(9):
    a=pi*(.12+i*.095)
    path([(0,-.281,1.55),(.198*cos(a),-.166+.188*sin(a),1.645),(.242*cos(a),-.164+.242*sin(a),1.584)],[.016,.043,.039],linen if i%2 else mint)
blob((0,-.271,1.628),.071,.068,.071,gold)
finish('crest4',offset)
for s in [-1,1]:
    for i in range(3):pole((.054*s,-.14,1.54),((.23-.04*i)*s,-.194-.055*i,1.565),.018,brass)
    blob((.168*s,-.076,1.569),.075,.07,.058,copper)
    for j in [1,-1]:pole(((.17+.035*j)*s,-.06,1.58),((.18+.04*j)*s,.032,1.58),.024,gold)
    blob((s*.062,-.064,1.577),.026,.028,.026,light)
blob((0,-.164,1.555),.137,.085,.089,'ed6346')
finish('crest5',(6,-2,0))
for s in [-1,1]:
    for j in range(4):
        path([(0,-.145,1.575),(.132*s,-.091-.043*j,1.583),((.237-.024*j)*s,-.012-.058*j,1.576)],[.025,.038,.007],gold if j%2 else linen)
blob((0,-.168,1.602),.057,.128,.048,'78c4a4')
blob((0,-.04,1.62),.062,.055,.047,linen)
pole((0,-.044,1.642),(0,-.098,1.699),.035,brass)
finish('crest6',(6,-3,0))
blob((-.041,-.168,1.59),.188,.121,.084,'8c9adc',10)
for j in [-1,1]:pole((.114,-.143,1.56),(.176+.055*j,.009-.017*j,1.583),.042,'89ace5')
blob((-.144,-.142,1.666),.023,.022,.016,light)
for j in [-1,1]:pole((-.087,-.049,1.559),(-.077+.062*j,.053,1.572),.013,mint)
finish('crest7',(6,-4,0))
# Miniature de terrain allégée.
case(-.14,1.48,.61,1.184,wood,.11)
case(.247,1.55,.18,1.23,enamel,.11)
for y in [-.403,.14,.345]:case(y,1.55,.049,1.253,gold,.12)
for x in [-.51,0,.51]:
    block((x,-.14,.596),.11,.58,.048,gilt)
    block((x,.375,0),.104,.038,1.204,gilt)
pole((0,-.093,.611),(0,-.093,.66),.174,teal,12)
arc(0,-.093,.668,.17,.028,gold,n=12)
finish('casket',(6,2,0))
