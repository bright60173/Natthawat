"""Stardust - every frame is ray-marched GLSL on the CPU (Mesa llvmpipe), HDR post in GL.
render.py still out_dir t1,t2,...      full-size PNG stills
render.py video out.mp4 [t0 t1]        silent video"""
import os, sys, subprocess, time, json
os.environ.setdefault("LP_NATIVE_VECTOR_WIDTH","256"); os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE","1")
import moderngl, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
D=os.path.dirname(os.path.abspath(__file__)); W,H=(540,960) if os.environ.get("PREVIEW") else (1080,1920); FPS=int(os.environ.get("FPS",30))
TL=json.load(open(D+"/timeline.json"))
CUT=TL["cuts"]; END=CUT[-1]
# name, shader, uniforms, temporal/AA samples, resolution scale, shutter (fraction of a frame)
SH=[("blood",{},4,1,.6),("star",{"mode":0},3,1,.5),("star",{"mode":1},3,1,.5),("nova",{},2,1,.5),("hole",{},2,1,.4),("nebula",{},2,1,.5),("earth",{},3,1,.4),("human",{},4,1,.38)]
c=moderngl.create_standalone_context(backend="egl",require=330)
vb=c.buffer(np.array([-1,-1,3,-1,-1,3],"f4")); VS="#version 330\nin vec2 v;void main(){gl_Position=vec4(v,0,1);}"
def prog(fs): p=c.program(vertex_shader=VS,fragment_shader=fs); return p,c.vertex_array(p,[(vb,"2f","v")])
def st(p,**k):
    for a,b in k.items():
        if a in p: p[a].value=b
common=open(D+"/shaders/common.glsl").read(); cache={}
def shot(n):
    if n not in cache: cache[n]=prog(common+open(f"{D}/shaders/{n}.glsl").read())
    return cache[n]
def fb(w,h,f="f2"):
    t=c.texture((w,h),4,dtype=f); t.filter=(moderngl.LINEAR,moderngl.LINEAR); t.repeat_x=t.repeat_y=False; return c.framebuffer([t])
acc=fb(W,H); MIP=[fb(max(2,W>>i),max(2,H>>i)) for i in range(1,8)]; UPS=[fb(max(2,W>>i),max(2,H>>i)) for i in range(1,8)]; STK=[fb(W//4,H//8) for _ in range(2)]; out=c.framebuffer([c.texture((W,H),3)])
HD="#version 330\nout vec4 O;uniform sampler2D a,b,cap;uniform vec2 res,px;uniform float k,gt,gain,sat_,fade,ab,capA,capB,capY,vig,capSc;uniform vec3 lift,tint,wht;\n"
dn=prog(HD+"""void main(){vec2 u=gl_FragCoord.xy/res;vec3 s=vec3(0);float w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){float g=(x==0||x==1?3.:1.)*(y==0||y==1?3.:1.);vec3 c=texture(a,u+(vec2(x,y)-.5)*px).rgb;c=clamp(c,0.,60.);if(k>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.8,l);g/=1.+l*.15;}s+=c*g;w+=g;}O=vec4(s/w,1);}""")
up=prog(HD+"""void main(){vec2 u=gl_FragCoord.xy/res;vec3 s=texture(a,u).rgb*4.;s+=(texture(a,u+px*vec2(1,0)).rgb+texture(a,u-px*vec2(1,0)).rgb+texture(a,u+px*vec2(0,1)).rgb+texture(a,u-px*vec2(0,1)).rgb)*2.;s+=texture(a,u+px).rgb+texture(a,u-px).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb;O=vec4(texture(b,u).rgb+s/16.*k,1);}""")
sk=prog(HD+"""void main(){vec2 u=gl_FragCoord.xy/res;vec3 s=vec3(0);float w=0.;for(int i=-14;i<=14;i++){float g=exp(-abs(float(i))*.16);vec3 c=texture(a,u+vec2(float(i)*k/res.x,0)).rgb;s+=max(c-(k<3.?2.2:0.),0.)*g;w+=g;}O=vec4(s/w,1);}""")
fin=prog(HD+"""
uniform sampler2D stk,capt2;uniform float skg;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 x){x*=mat3(.59719,.35458,.04823,.07600,.90834,.01566,.02840,.13383,.83777);vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp((a/b)*mat3(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),0.,1.);}
vec4 cp(sampler2D s,vec2 u,float A){if(A<=0.)return vec4(0);vec2 q=u;q.y+=(1.-A)*.006;float bl=(1.-A)*5.;vec4 c=vec4(0);if(bl<.05)return texture(s,q);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++)c+=texture(s,q+vec2(x,y)*bl*px);return c/25.*A;}
void main(){vec2 u=gl_FragCoord.xy/res;vec2 d=u-.5;float r2=dot(d*vec2(.8,1.),d*vec2(.8,1.));vec3 c;vec2 o=d*r2*ab;c.r=texture(a,u-o).r;c.g=texture(a,u).g;c.b=texture(a,u+o).b;
 vec3 bl=texture(b,u).rgb;c+=bl*k;c+=texture(stk,u).rgb*vec3(.35,.55,1.)*skg;
 // soft ghosts
 vec3 gh=vec3(0);for(int i=1;i<4;i++){vec2 g=.5-d*(.35+.42*float(i));gh+=texture(b,g).rgb*smoothstep(.6,.1,length(g-.5))*vec3(i==1?.5:.2,.35,i==3?.7:.4);}c+=gh*.006;
 c*=gain*tint;c*=1.-vig*smoothstep(.10,.62,r2*1.6);c=aces(c*.92);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat_);c=pow(max(c,0.),vec3(1./2.2));c=c+lift*(1.-c)*(1.-c);
 float g=h(gl_FragCoord.xy+fract(gt*7.13)*911.)+h(gl_FragCoord.xy+fract(gt*3.7)*517.)-1.;c+=g*.020*(1.-.6*l);
 c=mix(vec3(0),c,fade);c=mix(c,vec3(1),wht);
 vec4 q=cp(cap,vec2(u.x,1.-u.y),capA);c=c*(1.-q.a)+q.rgb;q=cp(capt2,vec2(u.x,1.-u.y),capB);c=c*(1.-q.a)+q.rgb;O=vec4(c,1);}""")
def tex(p,name,u,wrap=True,l=False):
    im=Image.open(p); im=im.convert("L" if l else "RGB").transpose(Image.FLIP_TOP_BOTTOM); t=c.texture(im.size,1 if l else 3,im.tobytes(),alignment=1); t.repeat_x=wrap;t.repeat_y=False; t.use(u); return t
KEEP=[]
def bind_earth(p):
    if not KEEP:
        for i,(f,l) in enumerate([("earth-blue-marble.jpg",0),("earth-night.jpg",0),("earth-water.png",1),("earth-topology.png",1)]): KEEP.append(tex(D+"/tex/"+f,f,8+i,l=l))
    for i,n in enumerate(["tday","tnight","twater","ttopo"]):
        KEEP[i].use(8+i); p[n].value=8+i
CAPS=TL["captions"]; ct={}
blank=c.texture((4,4),4,bytes(64))
def captex(i):
    if i not in ct:
        im=Image.open(f"{D}/caps/{i:02d}.png").convert("RGBA"); a=np.asarray(im).astype("f4")/255; a[...,:3]*=a[...,3:]; t=c.texture(im.size,4,(a*255).astype("u1").tobytes()); t.repeat_x=t.repeat_y=False; ct[i]=t
    return ct[i]
sm=lambda a,b,x:(lambda k:k*k*(3-2*k))(min(1,max(0,(x-a)/(b-a))))
GR=[dict(tint=(1.02,1,.98),sat_=1.05,k=.075,gain=1.0),dict(tint=(1,1,1),sat_=1.02,k=.085,gain=.95),dict(tint=(1,1,1),sat_=1.0,k=.10,gain=.95),dict(tint=(1,1,1),sat_=1.08,k=.085,gain=.95),
    dict(tint=(1,.98,.95),sat_=1.05,k=.055,gain=.95),dict(tint=(1,1,1.02),sat_=1.08,k=.08,gain=1.1),dict(tint=(1,1,1),sat_=1.08,k=.07,gain=1.05),dict(tint=(1,1,1),sat_=1.08,k=.07,gain=1.25)]
def shake(g):
    b=TL["boom"]; a=0
    if g>b: a=26*W/1080*np.exp(-(g-b)*1.7)
    return a*np.sin(g*61)+a*.5*np.sin(g*97+1),a*np.cos(g*53)+a*.5*np.sin(g*83)
def frame(g,textOn=True,ns=None):
    i=max(j for j in range(len(SH)) if CUT[j]<=g+1e-6); n,uni,s,_,shut=SH[i]; s=ns or s; p,v=shot(n); T=CUT[i+1]-CUT[i]
    acc.use(); acc.clear(0,0,0,0); c.enable(moderngl.BLEND); c.blend_func=moderngl.ONE,moderngl.ONE
    # additive accumulation through blend constant is unavailable: average with per-sample alpha weights
    c.blend_func=moderngl.SRC_ALPHA,moderngl.ONE
    if n=="earth": bind_earth(p)
    fi=round(g*FPS); sx,sy=shake(g)
    for q in range(s):
        jx=((q*.7548776662+.5)%1)-.5; jy=((q*.5698402910+.5)%1)-.5; ts=min(CUT[i+1]-1e-3,g+(q/s)*shut/FPS)
        st(p,res=(W,H),t=ts-CUT[i],T=T,gt=ts,seed=float((fi*s+q)%4096),jit=(jx+sx,jy+sy),**{k:float(x) for k,x in uni.items()}); c.blend_equation=moderngl.FUNC_ADD
        v.render(); c.finish()
    c.disable(moderngl.BLEND)
    def ps(pr,dst,a=None,b=None,**k):
        P,V=pr; dst.use()
        if a is not None: a.use(0); st(P,a=0)
        if b is not None: b.use(1); st(P,b=1)
        st(P,res=tuple(map(float,dst.size)),**k); V.render()
    # accumulation wrote colour*alpha(=1/s handled by gain)
    src=acc.color_attachments[0]
    for m,f in enumerate(MIP): ps(dn,f,src,k=1. if m==0 else 0.,px=(1/src.size[0],1/src.size[1])); src=f.color_attachments[0]
    prev=MIP[-1].color_attachments[0]
    for m in range(len(MIP)-2,-1,-1): ps(up,UPS[m],prev,MIP[m].color_attachments[0],k=1.05,px=(1/prev.size[0],1/prev.size[1])); prev=UPS[m].color_attachments[0]
    ps(sk,STK[0],MIP[1].color_attachments[0],k=2.); ps(sk,STK[1],STK[0].color_attachments[0],k=9.)
    e=GR[i]; lo=g-CUT[i]; rem=CUT[i+1]-g
    fade=1.; wh=0.
    if i==0: fade=sm(0,.25,lo)*.6+.4; wh=.0
    if i==4: fade=sm(0,.7,lo)
    if i==3: wh=.0 
    if i==5: fade=sm(0,.6,lo)
    if i==4: fade*=sm(0,.35,rem)
    if i==7: fade=sm(0,1.0,rem)
    if i==6: fade=sm(0,.5,lo)
    xg=1.
    if i==5: xg=1+14*(1-sm(0,.42,rem))**2; wh=(1-sm(0,.12,rem))*.9
    if i==6: wh=(1-sm(0,.22,lo))*.9; xg=1+3*(1-sm(0,.7,lo)); fade=1.
    wc=(wh,wh,wh)
    if i==1: wh=(1-sm(0,.45,lo))*.85; wc=(wh,wh*.72,wh*.40)
    A=[blank,0,blank,0]
    if textOn:
        act=[(j,x) for j,x in enumerate(CAPS) if x["a"]<=g<x["b"]][:2]
        for z,(j,x) in enumerate(act): A[z*2]=captex(j); A[z*2+1]=sm(0,.28,g-x["a"])*sm(0,.18,x["b"]-g)
    P=fin[0]; A[0].use(2); A[2].use(3); STK[1].color_attachments[0].use(4); st(P,cap=2,capt2=3,stk=4,skg=.10 if i==4 else .30)
    ps(fin,out,acc.color_attachments[0],prev,k=e["k"],gain=e["gain"]*xg,gt=g,sat_=e["sat_"],tint=e["tint"],fade=fade,wht=wc,ab=.005+(.05*np.exp(-(g-TL["boom"])*2) if g>TL["boom"] else 0),vig=.55,capA=A[1],capB=A[3],lift=(.006,.008,.016),px=(1/W,1/H))
    return out.read(components=3,alignment=1)
if __name__=="__main__":
    # shaders output alpha=1; scale by sample count
    _s=st
    common=common.replace("out vec4 O;","out vec4 O;uniform float wgt;")
    def shot(n):
        if n not in cache:
            src=open(f"{D}/shaders/{n}.glsl").read(); k=src.rfind("O=vec4("); src=src[:k]+src[k:].replace(",1);}",",1);if(!(O.r<1e4&&O.g<1e4&&O.b<1e4))O.rgb=vec3(0);O.rgb=clamp(O.rgb,0.,60.);O.a=wgt;}"); cache[n]=prog(common+src)
        return cache[n]
    _shot=shot
    m=sys.argv[1]
    def F(g,**k):
        i=max(j for j in range(len(SH)) if CUT[j]<=g+1e-6); p,_=_shot(SH[i][0]); p["wgt"].value=1./(k.get("ns") or SH[i][2]); return frame(g,**k)
    if m=="still":
        os.makedirs(sys.argv[2],exist_ok=True)
        for g in map(float,sys.argv[3].split(",")):
            a=time.time(); b=F(g,textOn="notext" not in sys.argv); print(g,round(time.time()-a,2),flush=True); Image.frombytes("RGB",(W,H),b).transpose(Image.FLIP_TOP_BOTTOM).save(f"{sys.argv[2]}/{g:06.2f}.png")
    else:
        a,b=(float(sys.argv[3]),float(sys.argv[4])) if len(sys.argv)>4 else (0,END)
        f0,f1=round(a*FPS),round(b*FPS)
        ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-vf","vflip,scale=out_color_matrix=bt709:out_range=tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-preset","fast","-crf","10","-pix_fmt","yuv420p",sys.argv[2]],stdin=subprocess.PIPE)
        z=time.time()
        for f in range(f0,f1):
            ff.stdin.write(F(f/FPS,**({"ns":1} if os.environ.get("PREVIEW") else {})))
            if f%30==0: print(f,round(time.time()-z,1),flush=True)
        ff.stdin.close(); ff.wait(); print("done")
