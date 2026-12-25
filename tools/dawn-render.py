"""Plan 3D du studio. Le maillage Blender est animé et éclairé hors ligne en OpenGL."""
from pathlib import Path
import math,sys,subprocess,os,time
import numpy as np
from PIL import Image
import moderngl as gl
out=Path(sys.argv[1])
W=int(os.environ.get('SIZE',792))
H=W*5//3
ctx=gl.create_standalone_context(backend='egl')
header='''#version 330
uniform float t;
uniform vec3 eye,rightV,upV,front;
uniform vec3 light;
uniform float lens;

vec2 fit(vec2 p){return vec2(p.x,p.y*.60+.122);}
uniform sampler2D grain;
float ramp(float a,float b){return smoothstep(a,b,t);}
float noise(vec2 p){return texture(grain,p/256.).x;}
float fbm(vec2 p){
 return .55*noise(p)+.255*noise(p*2.15)+.132*noise(p*4.45)+.063*noise(p*9.);
}
float winter(){return ramp(6.78,7.77);}
float dawn(){return ramp(.3,3.8);}
vec3 local(vec3 p){return vec3(dot(p,rightV),dot(p,upV),dot(p,front));}
vec3 sunDir(){return normalize(front+rightV*(.19-.018*t)+upV*(.05+.19*dawn()));}
vec3 sunColor(){return mix(vec3(1.,.616,.26),vec3(1.,.845,.62),winter());}
vec3 shadowCoord(vec3 p){
 vec3 x=normalize(cross(light,vec3(0,0,1)));
 return vec3(dot(p,x),dot(p,cross(x,light)),-dot(p,light))*.174;
}
'''
modelV=header+'''
in vec3 pos,norm,color,info;
out vec3 p,n,c,k;
uniform int pass;
void main(){
 float h=info.x,seed=info.z;
 p=pos;n=norm;c=color;k=info;
 float land=ramp(1.05,2.52);
 if(h==3.)p.z-=.18*(1.-ramp(2.32,3.54))+.14*ramp(5.6,6.36);
 if(h>=4.){
  float grow=ramp(1.70,3.82);
  vec3 root=vec3(0,0,.51);
  float g=smoothstep(.03,1.,grow);
  p=root+(p-root)*vec3(g*g,g*g,g);
  float sway=sin(p.x*1.6+p.z+t*2.4)+.43*sin(p.y*3.1+t*4.);
  p.x+=.014*sway*pow(max(p.z-.6,0.),1.32);
  if(h>4.5){
   float birth=smoothstep(2.35+info.y*.58,2.79+info.y*.58,t);
   if(birth<seed || (seed<.92 && seed<ramp(6.22,7.57)*.92)){
    gl_Position=vec4(3,3,3,1);return;
   }
   p+=.021*vec3(sin(18.*seed+t*4.5),0,cos(14.*seed+t*3.9));
  }
 }
 p.z-=(1.-land)*1.10;
 if(pass==1)gl_Position=vec4(shadowCoord(p),1.);
 else{
  vec3 world=p;
  if(pass==2)world.z=-world.z;
  vec3 v=local(world-eye);
  gl_Position=vec4(fit(v.xy*lens/v.z)*v.z,v.z*.64-.86,v.z);
 }
}
'''
modelF=header+'''
in vec3 p,n,c,k;
out vec4 frag;
uniform int pass;
uniform sampler2DShadow shadows;
void main(){
 if(p.z<-.018)discard;
 if(pass==1){frag=vec4(1);return;}
 vec3 normal=normalize(n);
 float kind=k.x,seed=k.z;
 vec3 q=.5+.5*shadowCoord(p);
 float s=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
  s+=texture(shadows,vec3(q.xy+vec2(i,j)*.00096,q.z-.0017))/9.;
 float facing=max(0.,dot(normal,light)),soil=fbm(p.xy*6.+p.z*11.);
 float day=dawn(),frost=winter(),autumn=ramp(5.18,6.12);
 vec3 base=c;
 float snow=smoothstep(.4,.96,frost+.45*(soil-.5)+.19*normal.z);
 if(kind<.5){
  base*=.62+.63*soil+.18*noise(87.*p.xy);
  base=mix(base,vec3(.69,.46,.17),autumn*.6);
 }else if(kind<1.5){
  base*=.68+.46*soil+.1*noise(p.xy*74.);
  snow*=smoothstep(.42,1.08,normal.z+soil-.28)*.88;
 }else if(kind<3.5){
  if(kind<2.5)base=mix(c,vec3(.77,.48,.12),autumn*.74);
  facing=.64;
 }else if(kind<4.5){
  base*=.69+.38*soil+.24*noise(vec2(p.x*121.+p.y*155.,p.z*14.));
  snow*=smoothstep(.13,.75,normal.z+soil-.31);
 }else{
  float a=smoothstep(5.05,6.05,t+.23*sin(p.z*3.+seed*4.));
  vec3 petal=mix(vec3(.98,.13,.42),vec3(1.,.91,.92),seed);
  base=mix(petal,c*vec3(.79,1.14,1.12),smoothstep(3.66,4.78,t-.27*sin(p.x*2.+p.z)));
  base=mix(base,mix(vec3(.96,.078,.034),vec3(1.,.82,.044),seed),a);
  facing=.46+.54*abs(dot(normal,light));
  snow=frost;
 }
 base=mix(base,vec3(.715,.803,.94),snow);
 vec3 ambient=mix(vec3(.28,.42,.49),vec3(.57,.64,.65),day);
 vec3 direct=s*(.19+facing)*sunColor()*(1.07-.43*frost);
 vec3 col=base*(ambient+direct);
 col+=vec3(.055,.078,.115)*(.32+.5*frost);
 if(kind>4.5)col+=sunColor()*(.04+s*.11)*day;
 if(kind<4.)col*=.67+.33*smoothstep(-.05,.26,p.z);
 frag=vec4(col,1.);
}
'''
quadV='''#version 330
out vec2 uv;
void main(){
 uv=vec2(gl_VertexID==1?2:0,gl_VertexID==2?2:0);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}'''
seaF=header+'''
in vec2 uv;
out vec4 frag;
uniform sampler2D island,mirror;
float shore(vec2 x){return length(x*vec2(.424,.522))+.086*(noise(6.*x)-.5);}
float ripple(float r,float time){
 if(time<0.)return 0.;
 float wave=r-3.07*time;
 return sin(14.*wave)*exp(-1.48*abs(wave))+.42*sin(wave*22.)*exp(-abs(wave+.78)*2.);
}
float height(vec2 p){
 float r=length(p);
 vec2 d=p*vec2(2.6,8.);
 float h=fbm(d+vec2(t*.66,t*1.52))+.38*fbm(2.47*d-t*1.62);
 h+=.59*ripple(r,t-.97)*(1.-ramp(1.8,3.5));
 h+=.26*ripple(r,t-1.42)*(1.-ramp(2.5,4.6));
 h+=.18*sin(12.*r-t*3.25)*exp(-abs(r-2.6));
 return h;
}
vec3 sky(vec3 d){
 vec2 a=vec2(dot(d,rightV),d.z);
 float f=dawn(),w=winter();
 vec3 low=mix(vec3(1.,.517,.422),vec3(1.,.755,.461),f);
 vec3 high=mix(vec3(.14,.143,.44),vec3(.036,.55,.88),f);
 low=mix(low,vec3(1.,.666,.74),w);
 high=mix(high,vec3(.167,.375,.807),w);
 vec3 c=mix(low,high,smoothstep(.0,.44,d.z));
 vec2 u=(a+vec2(t*.004,0))*vec2(5.,17.);
 float cloudy=fbm(u*1.47+fbm(u*.89)*2.);
 float veil=smoothstep(.43,.72,cloudy)*smoothstep(.04,.25,d.z);
 c=mix(c,mix(vec3(1.,.55,.61),vec3(1.,.879,.752),f),veil*.67);
 vec3 sun=sunDir();
 float ds=length(d-sun);
 c+=vec3(1.,.76,.46)*(.33*exp(-5.*ds)+.35*exp(-14.*ds)+.55*(1.-smoothstep(.059,.061,ds)))*f;
 float rays=sin(atan(a.y-sun.z,a.x-dot(sun,rightV))*22.);
 c+=.028*rays*exp(-4.2*ds)*f;
 for(int i=0;i<3;i++){
  float fi=float(i);
  float ridge=fbm(vec2(a.x*6.+fi*39.+t*.21,fi*5.))*.21-.048-fi*.018;
  ridge-=.081*exp(-a.x*a.x*28.);
  c=mix(c,mix(vec3(.15,.256,.502),low,.52-.15*fi),smoothstep(ridge-.008,ridge+.001,-d.z+2.*ridge)*.81);
 }
 return mix(c,mix(vec3(.95,.573,.53),vec3(1.,.79,.59),f),.88*exp(-abs(d.z)*46.));
}
void main(){
 vec2 screen=(uv*2.-vec2(1.,1.122))*vec2(1.,1.66667);
 vec3 d=normalize(front+(rightV*screen.x+upV*screen.y)/lens);
 vec3 col;
 float day=dawn(),win=winter();
 float ds=length(d-sunDir());
 if(d.z>=-.00001)col=sky(d);
 else{
  vec3 point=eye-d*eye.z/d.z;
  vec2 p=point.xy;
  float dist=length(point-eye),r=length(p);
  float a=height(p);
  vec2 slope=(vec2(height(p+vec2(.018,0)),height(p+vec2(0,.018)))-a);
  float h=(a-.68);
  vec2 offset=vec2(slope.x*1.1+h*.094,slope.y*.77+h*.128);
  offset*=1.-.78*smoothstep(12.,37.,dist);
  float shoreD=shore(p)-ramp(1.1,2.49);
  float shallow=exp(-max(0.,shoreD)*2.9)*ramp(1.21,2.33);
  float fog=smoothstep(13.,62.,dist);
  vec3 water=mix(vec3(.027,.237,.435),vec3(.012,.43,.574),day);
  water=mix(water,vec3(.04,.88,.737),shallow*.91);
  water=mix(water,vec3(.036,.329,.647),win*.61);
  vec3 refl=normalize(vec3(d.xy+offset.x*rightV.xy,-d.z+offset.y));
  float power=clamp(.17+pow(1.+d.z,3.)*.92+.43*h,0.,1.);
  vec3 reflected=mix(vec3(.077,.508,.68),mix(vec3(.967,.53,.515),vec3(1.,.796,.56),day),(1.-smoothstep(0.,.33,refl.z)));
  float streak=abs(dot(refl-sunDir(),rightV));
  float flare=exp(-streak*14.)*smoothstep(.08,.51,.51-abs(refl.z-sunDir().z));
  reflected+=sunColor()*flare*(.32+smoothstep(.009,.058,offset.y)*1.12)*day;
  vec4 tree=texture(mirror,uv+offset*.105);
  reflected=mix(reflected,tree.rgb*.75,tree.a*.95);
  col=mix(water,reflected,power)+vec3(.11,.24,.25)*h;
  float foam=1.-smoothstep(.012,.115,abs(shoreD-.026-.047*sin(t*3.2+r*6.)+.069*h));
  col=mix(col,vec3(.92,.93,.84),foam*smoothstep(.33,1.,a)*ramp(1.16,2.32));
  float ring=abs(ripple(r,t-.97))*(1.-ramp(1.77,3.18));
  col+=ring*vec3(.29,.215,.132);
  col+=vec3(.87,.64,.34)*exp(-1.78*r)*(1.94*ramp(.70,.99))*(1.-ramp(.97,1.97));
  col=mix(col,mix(vec3(.95,.573,.53),vec3(1.,.79,.59),day),fog*.74);
 }
 vec4 obj=texture(island,uv);
 col=mix(col,obj.rgb,obj.a);
 col+=vec3(1.,.57,.22)*(.28*exp(-5.4*ds)+.16*exp(-22.*ds))*day;
 float mist=exp(-abs(d.z)*24.);
 col+=mist*(1.-obj.a)*(.08+.17*fbm(8.*d.xy+t*.12))*mix(vec3(.94,.43,.56),vec3(1.,.80,.61),day);
 col*=max(.47,1.-.135*screen.x*screen.x-.10*screen.y*screen.y);
 col=mix(vec3(dot(col,vec3(.23,.66,.11))),col,1.095);
 col=mix(vec3(.016,.09,.16),col,smoothstep(.0,.32,uv.y)*(1.-smoothstep(.92,1.,uv.y)));
 col*=.58+.42*smoothstep(.19,.42,uv.y);
 frag=vec4(col,1.);
}
'''
def unit(v):return v/np.linalg.norm(v)
def ease(x):
 x=min(1,max(0,x))
 return x*x*(3-2*x)
rng=np.random.default_rng(42)
grain=ctx.texture((256,256),1,rng.integers(0,256,(256,256),dtype='u1').tobytes());grain.use(0)
shadow=ctx.depth_texture((1024,1024));shadow.use(1);shadow.repeat_x=shadow.repeat_y=False
sf=ctx.framebuffer([],shadow)
def target(n):
 tex=ctx.texture((n,n*5//3),4)
 tex.repeat_x=tex.repeat_y=False
 return ctx.framebuffer(tex,ctx.depth_renderbuffer((n,n*5//3)))
island=target(W);mirror=target(W//2);final=target(W)
island.color_attachments[0].use(2);mirror.color_attachments[0].use(3)
model=ctx.program(vertex_shader=modelV,fragment_shader=modelF)
geo=ctx.vertex_array(model,[(ctx.buffer((out/'tree.bin').read_bytes()),'3f 3f 3f 3f','pos','norm','color','info')])
water=ctx.program(vertex_shader=quadV,fragment_shader=seaF)
quad=ctx.vertex_array(water,[])
for prog in [water,model]:
 for key,val in dict(grain=0,shadows=1,island=2,mirror=3).items():
  if key in prog:prog[key].value=val
# Vol des oiseaux, goutte et dernière feuille, dans le repère de la caméra.
sprites=ctx.program(vertex_shader=header+"""
in vec3 pos;
in vec4 color;
out vec4 tint;
void main(){
 vec3 v=local(pos-eye);
 gl_Position=vec4(fit(v.xy*lens/v.z),0.,1.);
 tint=color;
}
""",fragment_shader="""#version 330
in vec4 tint;
out vec4 frag;
void main(){frag=tint;}""")
buffer=ctx.buffer(reserve=1048576)
batch=ctx.vertex_array(sprites,[(buffer,'3f 4f','pos','color')])
dots=rng.random((410,6))
def particles(t,eye,front,right,up):
 data=[]
 for name,val in dict(t=t,lens=2.13,eye=tuple(eye),rightV=tuple(right),upV=tuple(up),front=tuple(front)).items():
  if name in sprites:sprites[name].value=val
 def tri(a,b,c,color):
  data.extend([(*a,*color),(*b,*color),(*c,*color)])
 def disc(p,r,c,aspect=1.,segments=6,tip=0):
  a=p+r*right
  for i in range(1,segments+1):
   angle=math.tau*i/segments
   y=math.sin(angle)
   b=p+r*(right*math.cos(angle)*(1.-tip*y)+up*y*aspect)
   tri(p,a,b,c);a=b
 if t<.974:
  z=3.35*(1.-(t/.974)**2)
  p=np.array([0,0,z])
  for i in range(18,1,-1):disc(p,.016*i,(1.,.68,.22,.038),1,24)
  disc(p,.079,(1.,.73,.27,1),1.48,30,.47)
  disc(p,.068,(1.,.97,.71,1),1.49,30,.47)
  disc(p+right*.016-up*.014,.049,(1.,.78,.30,1),1.26,20,.43)
  disc(p+right*.033-up*.039,.023,(1.,1.,.90,1),1,12)
 for i,(a,b,c,d,e,f) in enumerate(dots):
  if i<58:
   h=t-.973-a*.092
   z=h*(1.85+1.29*b)-4.9*h*h
   if h>0 and z>0:
    p=(right*math.cos(44*d)+front*math.sin(44*d))*h*(.8+1.1*e)+np.array([0.,0.,z])
    disc(p,.018*c,(1.,.85,.56,.91))
  if i<65 and 2.43<t<7.7:
   life=ease((t-2.43)/1.2)*(1.-ease(t-6.7))
   p=right*(a-.5)*7.4+front*(b-.5)*1.5+np.array([0.,0.,.4+(d*3.1+t*.35)%3.1])
   p+=right*.12*math.sin(t*2.7+24*d)
   size=(.006+.012*c)*(.53+.47*math.sin(21*d+t*4))*life
   disc(p,size*2.62,(1.,.69,.13,.115));disc(p,size,(1.,.89,.43,.97))
  if i<48 and 5.61<t<8.7:
   h=t-5.61-d*1.12
   if h>0:
    p=right*((a-.5)*3.94+h*.62+math.sin(6*h+b*8)*.21)+np.array([0.,0.,1.75+1.49*e-1.49*h])
    if p[2]>.45:disc(p,.046*min(1,h*4),(.96,.39+.4*b,.02,.94),.34+.42*math.sin(t*11+32*f),5)
  if t>6.69:
   h=t-6.69
   p=right*((a-.5)*9+math.sin(h*2+9*b)*.23)+np.array([0.,0.,((b*9.-h*(.74+.59*e))%9.)-1.4])
   disc(p,(.006+.021*c)*ease(h/1.26),(.93,.975,1.,.31+.56*f))
 for i in range(5):
  h=t-3.43-i*.19
  if 0<h<3.36:
   p=right*(.94+h*2.48)+front*4+np.array([0.,0.,3.16+h*1.04+.154*math.sin(h*2.2+i)+.42*i])
   for sign in (-1,1):
    w=math.cos(h*10.4+i*.7)
    a=p+right*.126*sign+up*(.09*w+.038)
    b=p+right*.275*sign+up*(.20*w-.025)
    col=(.13,.124,.12,ease(h/.37))
    tri(p-up*.035,a,p+up*.022,col)
    tri(a-up*.042,b,a,col)
    tri(p-up*.035,a-up*.042,a,col)
 # Une feuille de cuivre se détache, virevolte et s'approche de l'objectif.
 if 6.09<t<8.98:
  h=(t-6.09)/2.89
  p=right*(1.61*math.cos(h*4.9)+.25*math.sin(13*h))-front*(.78+3.46*h)+np.array([0.,0.,2.83-3.55*h])
  u=right*math.cos(9*h)+up*math.sin(9*h)
  v=(right*math.sin(9*h)-up*math.cos(9*h))*(.2+.8*math.cos(h*14))
  s=(.117+.121*h)*ease(h*6);alpha=1.-ease((h-.82)/.17)
  for sign in [-1,1]:
   tri(p-s*u,p+s*u,p+sign*s*.55*v,(1.,.69+.17*sign,.11,alpha))
  tri(p-u*s*1.5,p+u*s,p+up*.008,(1.,.92,.49,alpha))
 if data:
  buffer.write(np.asarray(data,'f').tobytes())
  ctx.enable(gl.BLEND);ctx.blend_func=gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA
  batch.render(vertices=len(data));ctx.disable(gl.BLEND)
def draw(t):
 lift=ease((t-.97)/2.75)
 yaw=-.44+.109*t
 dist=5.1+4.92*lift+.52*ease((t-3.71)/4.3)
 z=1.84+1.41*lift
 eye=np.array([math.sin(yaw)*dist,-math.cos(yaw)*dist,z])
 front=unit(np.array([0.,0.,.04+1.28*lift])-eye)
 right=unit(np.cross(front,[0,0,1]))
 up=np.cross(right,front)
 for prog in [water,model]:
  for key,val in dict(eye=tuple(eye),rightV=tuple(right),upV=tuple(up),front=tuple(front),lens=2.13,light=tuple(unit(np.array([.88,-.25,1.14]))),t=t).items():
   if key in prog:prog[key].value=val
 ctx.enable(gl.DEPTH_TEST)
 for i,fbo in [(1,sf),(2,mirror),(0,island)]:
  fbo.use();fbo.clear()
  model['pass'].value=i
  if t>1.18:geo.render()
 ctx.disable(gl.DEPTH_TEST)
 final.use();quad.render(vertices=3)
 particles(t,eye,front,right,up)
 return Image.frombytes('RGB',(W,H),final.read(components=3)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
if __name__=='__main__':
 if len(sys.argv)==2:
  stamp=time.time()
  destination=Path('assets/studio')
  fps=60
  cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-vf','scale=720:1200:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','fast','-threads','2','-crf','18','-movflags','+faststart','-an',str(out/'master.mp4')]
  writer=subprocess.Popen(cmd,stdin=subprocess.PIPE)
  for i in range(9*fps):
   frame=draw(i/fps)
   if i==round(4.875*fps):frame.save(out/'aube.webp',quality=93)
   writer.stdin.write(frame.tobytes())
   if i%12==0:print(i,round(time.time()-stamp,1),flush=True)
  writer.stdin.close()
  if writer.wait():raise RuntimeError('Encodage interrompu')
  # Garder le master séparé pour le montage sonore. Alléger la copie mobile.
  subprocess.run(['ffmpeg','-v','error','-y','-i',str(out/'master.mp4'),'-an','-c:v','libx264',
                  '-preset','medium','-threads','3','-crf','23','-maxrate','8M','-bufsize','12M','-movflags','+faststart',str(out/'aube.mp4')],check=True)
  for name in ['aube.mp4','aube.webp']:(destination/name).write_bytes((out/name).read_bytes())
 for arg in sys.argv[2:]:
  stamp=time.time()
  draw(float(arg)).save(out/(arg+'.jpg'),quality=96)
  print(arg,time.time()-stamp,flush=True)
