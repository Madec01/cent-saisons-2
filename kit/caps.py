"""Modèles supplémentaires des Brumes d’Opale, chargés par kit/opale.py."""

# Salière de grès émaillé, pieds de crabe et bouchon perforé.
for s in [-1,1]:
    for j in [-1,0,1]:
        path([(.32*s,-.14,.21*j),(.55*s,-.26,.32*j),(.57*s,-.48,.37*j)],[.071,.053,.024],copper)
lathe((0,0,0),[(-.34,.27),(-.21,.43),(.12,.422),(.29,.29),(.34,.245)],linen,14)
for y,r,k in [(-.22,.433,teal),(.04,.439,sky),(.12,.431,teal),(.33,.282,brass)]:
    lathe((0,y,0),[(0,r),(.055,r-.01)],k,14)
lathe((0,.365,0),[(0,.26),(.12,.241),(.2,.14)],brass,12)
for i in range(10):
    a=tau*i/10
    blob((.414*cos(a),-.068,.414*sin(a)),.044,.056,.044,ocean,5)
    blob((.213*cos(a),.512,.213*sin(a)),.025,.026,.025,ink,5)
finish('saltCup',(-4.4,1.3,0))

# Couvercle martelé et poignée de porcelaine, vu de trois quarts.
def turn(angle):
    for i,(x,z,y) in enumerate(verts):
        verts[i]=(x,z*cos(angle)-y*sin(angle),z*sin(angle)+y*cos(angle))
lathe((0,0,0),[(-.07,.72),(.02,.73),(.073,.566),(.14,.37),(.16,.18)],copper,24)
for y,r in [(-.042,.742),(.072,.59),(.169,.192)]:
    lathe((0,y,0),[(0,r),(.028,r-.01)],gold,24)
lathe((0,.146,0),[(0,.113),(.074,.086),(.096,.14)],dark)
blob((0,.308,0),.167,.088,.167,teal)
for i in range(12):
    a=tau*i/12
    blob((.47*sin(a),.124,.47*cos(a)),.034,.024,.034,brass,5)
turn(-.98)
finish('lid',(-4.4,-.23,0))

# Louche, bol creusé et manche sculpté.
skin([loop((-.26,y,0),r,16) for y,r in [(-.36,.1),(-.28,.243),(-.073,.32),(-.045,.287),(-.24,.202),(-.31,.1)]],oak)
path([(-.03,-.125,0),(.18,-.034,0),(.51,.32,0),(.62,.54,0)],[.104,.064,.06,.085],wood)
for i in range(3):
    pole((.353+.052*i,.154+.055*i,0),(.375+.052*i,.179+.055*i,0),.072,brass)
arc(.64,.613,0,.094,.035,teal)
turn(-.56)
finish('ladle',(-4.4,-1.85,0))

# Boussole en laiton et émail.
arc(0,.697,0,.105,.032,brass)
block((0,.584,0),.16,.104,.113,wood)
for z,r,c in [(0,.57,wood),(.051,.539,gold),(.09,.49,sea),(.12,.422,linen)]:
    pole((0,0,z-.071),(0,0,z),r,c,32)
for i in range(16):
    a=tau*i/16
    pole((.433*cos(a),.433*sin(a),.098),(.473*cos(a),.473*sin(a),.098),.013,gold,5)
    if i%2:continue
    for j in [-1,1]:
        def tip(u,v):return (u*cos(a)-v*sin(a),u*sin(a)+v*cos(a),.129)
        face([tip(.02,0),tip(.11,.091*j),tip(.383 if i%4==0 else .282,0)],teal if j==1 else sky)
for s in [-1,1]:
    a=V((.177*s,.397*s,.16))
    for j in [-1,1]:
        face([(.076*j,-.038*j,.155),a,(0,0,.212)],(rose if j==1 else 'bb4234') if s==1 else ink)
blob((0,0,.209),.078,.078,.054,gold)
finish('skyCompass',(4.4,1.46,0))

arc(0,.596,0,.132,.049,brass)
pole((0,.472,0),(0,-.55,0),[.072,.095],sea,8)
pole((-.39,.283,0),(.39,.283,0),.064,oak,8)
for s in [-1,1]:
    blob((s*.378,.283,0),.054,.089,.092,brass)
    path([(0,-.55,0),(.238*s,-.48,0),(.428*s,-.295,0),(.53*s,-.095,0)],[.087,.082,.062,.047],sea)
    skin([[(s*x,y,z) for x,y in [(.343,-.157),(.556,.024),(.661,-.282),(.504,-.205)]] for z in [-.056,.056]],teal)
for i in range(5):pole((0,.033*i,0),(0,.033*i+.029,0),.086,twine)
finish('skyAnchor',(4.4,-.15,0))

# Navette de voilerie, écheveau garance, chas et fil flottant.
for s in [-1,1]:
    path([(0,-.76,0),(.165*s,-.5,0),(.17*s,.42,0),(0,.763,0)],[.054,.072,.062,.036],oak)
block((0,0,0),.303,.83,.104,wood)
for i in range(13):
    y=-.34+i*.052
    pole((-.214,y,0),(.214,y+.046,0),.079,['b83336','ec594a','c43834'][i%3],7)
path([(.088,.21,.076),(.31,.18,.057),(.45,-.03,.099),(.4,-.257,.13),(.295,-.42,.12),(.39,-.581,.12)],.024,rose)
for i in range(2):block((0,.456-i*.928,0),.435,.042,.154,brass)
finish('needle',(4.4,-1.93,0))

def compose(name,parts):
    points,groups=[],[]
    for part,x,y,z,angle in parts:
        ps,gs=models[part]
        start=len(points)//3
        for i in range(0,len(ps),3):
            u,v,w=ps[i:i+3]
            points.extend([round(1000*x+u*cos(angle)-v*sin(angle)),round(1000*y+u*sin(angle)+v*cos(angle)),round(1000*z+w)])
        groups.extend([[c,[j+start for j in ids]] for c,ids in gs])
    models[name]=[points,groups]

# Grenier à sel sur piles de granit. Faîtage surmonté d’un crabe de cuivre.
for s in [-1,1]:
    for t in [-1,1]:
        lathe((.431*s,-.8,.317*t),[(0,.108),(.24,.064),(.26,.102)],grey,7)
block((0,-.534,0),1.22,.092,.936,wood)
block((0,-.31,0),1.068,.43,.774,chalk)
for s in [-1,1]:
    block((.494*s,-.316,0),.096,.463,.81,granite)
    block((s*.122,-.307,.406),.216,.374,.043,teal)
    pole((.019*s,-.46,.442),(.212*s,-.148,.442),.024,mint)
    for i in range(3):
        block((.381*s,-.244-i*.05,.397),.131,.034,.029,ink)
    heather(.463*s,-.55,.429,.85)
roof(0,-.105,0,1.24,.299,.977)
lathe((0,.155,0),[(0,.042),(.304,.03)],brass)
pole((-.41,.323,0),(.41,.323,0),.021,gold)
finish('saltHouse',(-2.2,-4,0))
blob((0,0,0),.261,.146,.114,copper,10)
for s in [-1,1]:
    for i in range(3):
        path([(.134*s,-.024,0),((.21+.068*i)*s,-.074,.015),((.24+.064*i)*s,-.17,.045)],[.031,.02,.012],brass)
    pole((s*.09,.075,0),(s*.127,.173,0),.022,wood)
    blob((s*.127,.177,0),.036,.036,.034,ink,6)
    blob((s*.121,.187,.024),.014,.014,.014,light,5)
finish('crab',(-2.2,-3.46,0))
for s in [-1,1]:
    pole((0,0,0),(.183*s,.068,0),.043,copper)
    blob((.207*s,.1,0),.104,.096,.081,'e75832')
    for j in [-1,1]:
        pole(((.21+j*.056)*s,.145,0),((.19+j*.069)*s,.26+.032*j,0),[.057,.012],copper)
    finish('claw'+str(s),(-2.2+.18*s,-3.46,0))
compose('crabTower',[('saltHouse',0,0,0,0),('crab',0,.54,0,0)]+[('claw'+str(s),s*.18,.54,0,0) for s in [-1,1]])

# Poste de guet, galerie vitrée, bras articulés à bandes rouges.
lathe((0,-.8,0),[(0,.438),(.098,.426),(.11,.366),(.619,.305),(.688,.396)],grey,8)
for j in range(3):
    lathe((0,-.65+.151*j,0),[(0,.375-.015*j),(.039,.371-.015*j)],chalk,8)
block((0,-.563,.339),.184,.38,.037,ocean)
lathe((0,-.16,0),[(0,.447),(.066,.453),(.078,.352)],slate,8)
lathe((0,-.086,0),[(0,.328),(.249,.312)],sea,8)
for i in range(8):
    a=tau*i/8
    pole((.33*cos(a),-.088,.33*sin(a)),(.315*cos(a),.167,.315*sin(a)),.021,white)
    pole((.426*cos(a),-.104,.426*sin(a)),(.426*cos(a),.031,.426*sin(a)),.012,ink)
path(loop((0,.028,0),.426,8)+[(0,.028,.426)],.013,ink)
lathe((0,.168,0),[(0,.403),(.042,.393),(.156,.109)],slateLite,8)
lathe((0,.299,0),[(0,.054),(.595,.031)],wood)
blob((0,.909,0),.061,.061,.061,gold)
finish('signalTower',(1,-4,0))
parts=[('signalTower',0,0,0,0)]
for j in range(2):
    a=[.36,2.52][j]
    block((.294,0,0),.696,.057,.062,ink)
    for i in range(4):block((.223+.124*i,0,0),.125,.129,.072,'b83932' if i%2 else white)
    blob((0,0,.041),.068,.068,.056,brass)
    finish('signalArm'+str(j),(1,-3.446,.089))
    bpy.data.objects['signalArm'+str(j)].rotation_euler.y=-a
    parts.append(('signalArm'+str(j),0,.554,.089,a))
compose('signal',parts)

# Encremer. Encrier en verre soufflé, plume d’oie et motif d’écume.
lathe((0,0,0),[(-.515,.274),(-.49,.403),(-.35,.443),(-.121,.42),(-.028,.24),(.08,.229)],'334575',12)
for y,r,c in [(-.48,.424,brass),(-.161,.441,teal),(.032,.27,brass)]:
    lathe((0,y,0),[(0,r),(.042,r)],c)
lathe((0,.074,0),[(0,.224),(.008,.22)],ink)
for x in [-.222,0,.222]:
    arc(x,-.307,.423-abs(x)*.29,.075,.016,gold,0,pi)
path([(-.08,0,0),(.09,.31,0),(.28,.55,0),(.51,.731,0)],[.017,.02,.018,.006],gold)
for k in range(10):
    t=k/10
    x=.045+.355*t;y=.225+.452*t
    for s in [-1,1]:
        a=(.144 if s<0 else .19)*sin(pi*(t+.08))
        face([(x,y,0),(x+.034,y+.046,0),(x+.117-s*a,y+.142+.64*s*a,.008),(x+.069-s*a,y+.091+.64*s*a,.023)],linen if s>0 else '87bad7')
finish('inkpot',(-2.2,-6.2,0))

# Caractère mobile. La face de plomb porte un J en miroir.
block((0,0,-.076),.81,1.08,.54,ink)
block((0,0,.195),.773,1.047,.082,'9193a2')
for s in [-1,1]:
    block((0,.456*s,.242),.72,.026,.032,brass)
    block((.352*s,0,.242),.021,.916,.029,brass)
block((-.067,.318,.288),.433,.09,.13,linen)
path([(-.086,.31,.29),(-.086,-.191,.29),(-.023,-.302,.29),(.121,-.332,.29),(.217,-.262,.29),(.216,-.155,.29)],.071,linen,8)
turn(.18)
finish('type',(0,-6.2,0))

# Miroir de poche. Reflets bleus biseautés et poignée nervurée.
pole((0,-.287,0),(0,-.767,0),[.064,.083],wood)
for i in range(6):
    pole((0,-.41-i*.066,0),(0,-.431-i*.066,0),.087,gold)
blob((0,-.772,0),.092,.076,.092,brass)
for r,z,c in [(.51,-.04,brass),(.465,.012,ink),(.414,.046,'85c9da')]:
    pole((0,.168,z-.094),(0,.168,z),r,c,24)
arc(0,.168,.026,.441,.027,light,n=24)
for x,y,k in [(-.174,.245,.164),(.15,.16,.134)]:
    face([(x-k,y-k,.05),(x+k,y+k,.05),(x+k+.059,y+k-.025,.05),(x-k+.052,y-k-.028,.05)],'e5fcf6')
for j in range(8):
    a=j*tau/8
    blob((.503*cos(a),.168+.503*sin(a),.008),.049,.049,.043,teal,6)
arc(0,.729,0,.084,.026,brass)
finish('mirror',(2.2,-6.2,0))

# Presse des marées. Les montants, la platine et le cadran sont séparés.
for y,w,d,h,c in [(-.732,1.22,.92,.162,granite),(-.582,1.11,.79,.162,grey),(-.43,1.22,.83,.146,oak),(-.34,.968,.691,.035,linen),(.194,1.218,.624,.153,wood)]:
    block((0,y,0),w,h,d,c)
for s in [-1,1]:
    for z in [-.25,.25]:
        block((.495*s,-.073,z),.133,.739,.146,wood)
        for y in [-.294,.096,.244]:block((.495*s,y,z),.163,.044,.166,brass)
    heather(.51*s,-.79,.396,.88)
    pole((.563*s,.23,0),(.17*s,.575,0),.052,teal)
for j in range(9):block((0,-.481+j*.016,.325),.63,.011,.293,linen if j%2 else 'b2996d')
block((0,-.461,.493),.375,.036,.032,teal)
pole((0,.475,-.084),(0,.475,.072),.361,sea,24)
arc(0,.485,.066,.354,.034,gold,n=24)
finish('press',(-5.4,-5,0))
block((0,-.254,0),.823,.115,.62,teal)
block((0,-.296,0),.849,.046,.64,brass)
pole((0,-.213,0),(0,.153,0),.078,dark)
for j in range(6):pole((0,-.182+.056*j,0),(0,-.16+.056*j,0),.094,oak)
finish('platen',(-5.4,-4.88,0))
for i in range(6):
    a=i*tau/6
    pole((0,0,0),(.228*cos(a),.228*sin(a),0),.012,brass)
    blob((.248*cos(a),.248*sin(a),.037),.031,.031,.038,light,5)
arc(0,0,0,.183,.017,copper)
blob((0,0,.035),.094,.094,.069,gold)
blob((.262,.136,.047),.093,.093,.069,copper)
finish('moonDial',(-5.4,-4.515,.078))
compose('orrery',[('press',0,0,0,0),('platen',0,.12,0,0),('moonDial',0,.485,.078,0)])
