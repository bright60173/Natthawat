"""Clash - cel-shaded 3D anime rendered with GLSL on the CPU (Mesa llvmpipe).
render.py still out_dir t1,t2,... | render.py video out.mp4 [t0 t1] | render.py test out_dir   (env PREVIEW=1 for half size)"""
import os, sys, subprocess, time
os.environ.setdefault("LP_NATIVE_VECTOR_WIDTH","256"); os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE","1")
import moderngl, numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
from rig import *
W,H=(540,960) if os.environ.get("PREVIEW") else (1080,1920); FPS=int(os.environ.get("FPS",24)); NS=int(os.environ.get("NS",1 if os.environ.get("PREVIEW") else 2))
c=moderngl.create_standalone_context(backend="egl",require=330)
vb=c.buffer(np.array([-1,-1,3,-1,-1,3],"f4")); VS="#version 330\nin vec2 v;void main(){gl_Position=vec4(v,0,1);}"
def prog(fs): p=c.program(vertex_shader=VS,fragment_shader=fs); return p,c.vertex_array(p,[(vb,"2f","v")])
def st(p,**k):
    for a,b in k.items():
        if a in p: p[a].value=b
def arr(p,n,a):
    if n in p: p[n].write(np.asarray(a,"f4").tobytes())
def tx(w,h,f="f2",lin=True):
    t=c.texture((w,h),4,dtype=f); t.filter=(moderngl.LINEAR,)*2 if lin else (moderngl.NEAREST,)*2; t.repeat_x=t.repeat_y=False; return t
common=open(D+"/shaders/common.glsl").read(); SC=prog(common+open(D+"/shaders/scene.glsl").read()); CO=prog(common+open(D+"/shaders/comp.glsl").read())
GB_=c.framebuffer([tx(W,H,"f4",False),tx(W,H,"f4",False),tx(W,H,"f2",False)]); acc=c.framebuffer([tx(W,H)])
MIP=[c.framebuffer([tx(max(2,W>>i),max(2,H>>i))]) for i in range(1,7)]; UPS=[c.framebuffer([tx(max(2,W>>i),max(2,H>>i))]) for i in range(1,7)]; out=c.framebuffer([c.texture((W,H),3)])
HD="#version 330\nout vec4 O;uniform sampler2D a,b;uniform vec2 res,px;uniform float k;\n"
dn=prog(HD+"void main(){vec2 u=gl_FragCoord.xy/res;vec3 s=vec3(0);float w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){float g=(x==0||x==1?3.:1.)*(y==0||y==1?3.:1.);vec3 q=min(texture(a,u+(vec2(x,y)-.5)*px).rgb,12.);if(k>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.0,1.9,l);}s+=q*g;w+=g;}O=vec4(s/w,1);}")
up=prog(HD+"void main(){vec2 u=gl_FragCoord.xy/res;vec3 s=texture(a,u).rgb*4.;s+=(texture(a,u+px*vec2(1,0)).rgb+texture(a,u-px*vec2(1,0)).rgb+texture(a,u+px*vec2(0,1)).rgb+texture(a,u-px*vec2(0,1)).rgb)*2.;s+=texture(a,u+px).rgb+texture(a,u-px).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb;O=vec4(texture(b,u).rgb+s/16.*k,1);}")
fin=prog(HD+"""uniform sampler2D t0,t1,t2,t3,t4,t5;uniform vec4 TA[6];uniform vec2 TB[6];uniform float gt,fade,ab,vig,white,grain;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 tm(vec3 x){vec3 y=max(x-.78,0.);return min(x,.78)+.22*(1.-exp(-y/.22*.62));}
void L(sampler2D s,int i,vec2 u,inout vec3 c){if(TB[i].x<=0.)return;vec2 q=(u-TA[i].xy)*vec2(1.,res.y/res.x);float a=TA[i].w;q=mat2(cos(a),sin(a),-sin(a),cos(a))*q/TA[i].z;q=q*vec2(1.,res.x/res.y)+vec2(.5);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return;vec4 t=texture(s,vec2(q.x,1.-q.y));float m=TB[i].x;c=c*(1.-t.a*m)+t.rgb*m*(1.+TB[i].y);}
void main(){vec2 u=gl_FragCoord.xy/res;vec2 d=u-.5;float r2=dot(d*vec2(.8,1.),d*vec2(.8,1.));vec2 o=d*r2*ab;vec3 c=vec3(texture(a,u-o).r,texture(a,u).g,texture(a,u+o).b);c+=texture(b,u).rgb*k;c*=1.-vig*smoothstep(.12,.62,r2*1.6);c=tm(c);c=mix(c,vec3(1),white);c+=(h(gl_FragCoord.xy+fract(gt*7.1)*900.)-.5)*grain;c*=fade;
L(t0,0,u,c);L(t1,1,u,c);L(t2,2,u,c);L(t3,3,u,c);L(t4,4,u,c);L(t5,5,u,c);O=vec4(c,1);}""")
blank=c.texture((4,4),4,bytes(64)); TC={}
def text(n):
    if n not in TC:
        im=np.asarray(Image.open(f"{D}/caps/{n}.png").convert("RGBA")).astype("f4")/255; im=im.copy(); im[...,:3]*=im[...,3:]; t=c.texture((im.shape[1],im.shape[0]),4,(im*255).astype("u1").tobytes()); t.build_mipmaps(); t.filter=(moderngl.LINEAR_MIPMAP_LINEAR,moderngl.LINEAR); t.repeat_x=t.repeat_y=False; TC[n]=t
    return TC[n]
DEF=dict(env=0.,L=(-.55,.62,.45),LC=(1.12,.97,.84),SC=(.50,.36,.54),RC=(1.5,.70,.35),roll=0.,foc=1.1,chars=[None,None],AU=(0,0,0,0),grid=0.,floatK=0.,dmg=0.,lens=0.,lensC=(0,1.2,0),wind=.4,crater=0.,seg=[],ring=[],exp=[],rk=[],
  speed=0.,spc=(0,.1),spCol=(1.6,1.6,1.6),mode=0.,flash=0.,radial=0.,ink=2.1,shake=0.,ab=.004,vig=.35,white=0.,fade=1.,bloom=.075,txt=[],grain=.022)
def frame(s,t,ns=None):
    s={**DEF,**s}; ns=ns or NS; p,v=SC; ro=np.array(s["ro"],float); ta=np.array(s["ta"],float); f=nz(ta-ro); u=nz(np.cross(f,V(0,1,0))); w=np.cross(u,f); r=s["roll"]; cx=u*np.cos(r)+w*np.sin(r); cy=w*np.cos(r)-u*np.sin(r)
    fr=int(t*FPS+.5); sh=s["shake"]*W/1080*26; sx=sh*np.sin(fr*2.4+1)*(1 if fr%2 else -.7); sy=sh*np.cos(fr*3.1)*(1 if fr%2 else -.8)
    JJ=np.zeros((52,3)); HMs=[np.eye(3)]*2; BMs=[np.eye(3)]*2; EXs=np.zeros((2,4)); HTs=[0,0,0,0]; on=[0,0]
    for k in (0,1):
        q=s["chars"][k]
        if q is None: JJ[k*26:k*26+26]=(0,-50,0); continue
        on[k]=1; JJ[k*26:k*26+26]=q["J"]; HMs[k]=q["HM"]; BMs[k]=q["BM"]; EXs[k,:3]=q.get("ex",(1,.5,0)); HTs[k*2:k*2+2]=list(map(float,q["ht"]))
    arr(p,"J",JJ); arr(p,"HM",[m.T for m in HMs]); arr(p,"BM",[m.T for m in BMs]); arr(p,"EX",EXs)
    pad=lambda l,n,z:list(l)[:n]+[z]*(n-len(l[:n]))
    arr(p,"GA",pad([(*a,r1) for a,b,r1,r2,cl in s["seg"]],20,(0,)*4)); arr(p,"GB",pad([(*b,r2) for a,b,r1,r2,cl in s["seg"]],20,(0,)*4)); arr(p,"GC",pad([cl for *_,cl in s["seg"]],20,(0,)*3))
    arr(p,"RA",pad([(*o,R) for o,n,R,w_,cl in s["ring"]],6,(0,)*4)); arr(p,"RB",pad([(*nz(np.array(n,float)),w_) for o,n,R,w_,cl in s["ring"]],6,(0,)*4)); arr(p,"RCo",pad([cl for *_,cl in s["ring"]],6,(0,)*3))
    arr(p,"EA",pad([(*o,R) for o,R,a in s["exp"]],10,(0,)*4)); arr(p,"EB",pad([a for o,R,a in s["exp"]],10,0.))
    arr(p,"KA",pad([(*o,z) for o,d,z in s["rk"]],14,(0,)*4)); arr(p,"KB",pad([nz(np.array(d,float)) for o,d,z in s["rk"]],14,(0,)*3))
    st(p,res=(W,H),t=t,T=1.,gt=t,ft=t,ro=tuple(ro),cx=tuple(cx),cy=tuple(cy),cz=tuple(f),foc=s["foc"],HT=tuple(HTs),ON=tuple(map(float,on)),AU=tuple(map(float,s["AU"])),L=tuple(nz(np.array(s["L"],float))),LC=s["LC"],SC=s["SC"],RC=s["RC"],env=float(s["env"]),gridK=float(s["grid"]),floatK=float(s["floatK"]),dmg=float(s["dmg"]),lens=float(s["lens"]),lensC=tuple(map(float,s["lensC"])),wind=float(s["wind"]),crater=float(s["crater"]),nG=min(20,len(s["seg"])),nR=min(6,len(s["ring"])),nE=min(10,len(s["exp"])),nK=min(14,len(s["rk"])))
    acc.use(); acc.clear(0,0,0,0)
    for q in range(ns):
        jx=((q*.7548776662+.25)%1)-.5; jy=((q*.5698402910+.25)%1)-.5; c.disable(moderngl.BLEND); st(p,seed=float(fr*ns+q),jit=(jx+sx,jy+sy)); GB_.use(); v.render(); c.finish()
        P_,V_=CO; acc.use(); c.enable(moderngl.BLEND); c.blend_func=moderngl.SRC_ALPHA,moderngl.ONE
        for i,n in enumerate(("gC","gG","gF")): GB_.color_attachments[i].use(i); st(P_,**{n:i})
        st(P_,res=(W,H),inkW=s["ink"],speedA=float(s["speed"]),ftc=float(fr//2),mode=float(s["mode"]),flash=float(s["flash"]),radial=float(s["radial"]),spc=tuple(s["spc"]),spCol=s["spCol"],wgt=1./ns); V_.render()
    c.disable(moderngl.BLEND)
    def ps(pr,dst,a,b=None,**k):
        P,V__=pr; dst.use(); a.use(0); st(P,a=0)
        if b is not None: b.use(1); st(P,b=1)
        st(P,res=tuple(map(float,dst.size)),**k); V__.render()
    src=acc.color_attachments[0]
    for m,x in enumerate(MIP): ps(dn,x,src,k=1. if m==0 else 0.,px=(1/src.size[0],1/src.size[1])); src=x.color_attachments[0]
    prev=MIP[-1].color_attachments[0]
    for m in range(len(MIP)-2,-1,-1): ps(up,UPS[m],prev,MIP[m].color_attachments[0],k=1.,px=(1/prev.size[0],1/prev.size[1])); prev=UPS[m].color_attachments[0]
    TA=np.zeros((6,4)); TB=np.zeros((6,2)); P=fin[0]
    for i in range(6):
        if i<len(s["txt"]): n,x,y,z,a,al,*g=s["txt"][i]; TA[i]=(x,y,z,a); TB[i]=(al,g[0] if g else 0); text(n).use(4+i)
        else: blank.use(4+i)
        st(P,**{f"t{i}":4+i})
    arr(P,"TA",TA); arr(P,"TB",TB)
    ps(fin,out,acc.color_attachments[0],prev,k=s["bloom"],gt=t,fade=float(s["fade"]),ab=float(s["ab"]),vig=float(s["vig"]),white=float(s["white"]),grain=s["grain"])
    return out.read(components=3,alignment=1)
def save(b,f): Image.frombytes("RGB",(W,H),b).transpose(Image.FLIP_TOP_BOTTOM).save(f)
if __name__=="__main__":
    m=sys.argv[1]
    if m=="test":
        os.makedirs(sys.argv[2],exist_ok=True)
        def ch(k,pose,pos,yaw,ex=(1,.5,0),**kw): q=solve(pose,pos,yaw,**kw); q["ex"]=ex; return q
        T=[dict(chars=[ch(0,"cross",(0,0,0),0),None],ro=(.5,1.3,3.0),ta=(0,.95,0)),dict(chars=[None,ch(1,"calm",(0,0,0),0,(.8,.1,0))],ro=(-.5,1.3,3.0),ta=(0,.95,0)),
           dict(chars=[ch(0,"cross",(0,0,0),0,(1,.9,1)),None],ro=(.28,1.62,.95),ta=(0,1.56,0),foc=1.4),dict(chars=[None,ch(1,"calm",(0,0,0),0,(.75,.3,0))],ro=(-.25,1.60,.95),ta=(0,1.58,0),foc=1.4),
           dict(chars=[ch(0,"punR",(-.55,0,0),1.57,(1,1,2)),ch(1,"lean",(.55,0,0),-1.57,(.7,.2,0))],ro=(.4,1.2,3.2),ta=(0,1.0,0)),
           dict(chars=[ch(0,"power",(0,0,0),0,(1,1,2)),None],AU=(1,0,1,0),floatK=.8,env=1,LC=(.95,.9,1.),SC=(.34,.28,.46),ro=(.3,.5,2.6),ta=(0,1.0,0)),
           dict(chars=[ch(0,"dash",(0,.2,0),.5,(1,1,1)),None],rk=[((-.8,2.2,-1),(.3,1,.4),.5)],ro=(.9,1.1,2.4),ta=(0,.9,0)),
           dict(chars=[ch(0,"bumpL",(-.45,0,0),0,(.8,0,3)),ch(1,"bumpR",(.45,0,0),0,(.7,0,3))],env=2,dmg=1,crater=1,LC=(.62,.70,.98),SC=(.24,.25,.45),RC=(.5,.7,1.3),ro=(0,.9,2.6),ta=(0,.75,0))]
        sel=[int(x) for x in sys.argv[3].split(",")] if len(sys.argv)>3 else range(len(T))
        for i in sel: a=time.time(); save(frame(T[i],.5),f"{sys.argv[2]}/{i:02d}.png"); print(i,round(time.time()-a,2),flush=True)
        sys.exit()
    from shots import shot, END
    if m=="still":
        os.makedirs(sys.argv[2],exist_ok=True)
        for t in map(float,sys.argv[3].split(",")): t=round(t*FPS)/FPS; a=time.time(); save(frame(shot(t),t),f"{sys.argv[2]}/{t:06.2f}.png"); print(t,round(time.time()-a,2),flush=True)
    else:
        a,b=(float(sys.argv[3]),float(sys.argv[4])) if len(sys.argv)>4 else (0,END); f0,f1=round(a*FPS),round(b*FPS)
        ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-vf","vflip,scale=out_color_matrix=bt709:out_range=tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-preset","fast","-crf","10","-pix_fmt","yuv420p",sys.argv[2]],stdin=subprocess.PIPE); z=time.time()
        for f in range(f0,f1):
            t=f/FPS; ff.stdin.write(frame(shot(t),t))
            if f%24==0: print(f,round(time.time()-z,1),flush=True)
        ff.stdin.close(); ff.wait(); print("done")
