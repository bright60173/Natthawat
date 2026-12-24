"""Battle score + sound design, synthesised with numpy/scipy: python3 audio.py voice_dir out.wav"""
import sys,os,json,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
import subprocess
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D); from shots import AT,CUT,END
SR=48000;N=int(END*SR);t=np.arange(N)/SR;rng=np.random.default_rng(3);C=dict(CUT)
def flt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,"hp",fs=SR,output="sos"),x)
    if hi:x=sosfilt(butter(o,hi,"lp",fs=SR,output="sos"),x)
    return x
def ss(a,b,x): k=np.clip((x-a)/(b-a),0,1); return k*k*(3-2*k)
T=lambda d:np.arange(int(d*SR))/SR; hz=lambda m:440*2**((m-69)/12)
mus=np.zeros((2,N));fx=np.zeros((2,N));wet=np.zeros((2,N))
def add(b,x,at,g=1,pan=0,w=.2):
    i=int(max(0,at)*SR)
    if i>=N:return
    x=np.asarray(x)[:N-i]
    for c,p in ((0,np.cos((pan+1)*np.pi/4)*1.41),(1,np.sin((pan+1)*np.pi/4)*1.41)): b[c,i:i+len(x)]+=x*g*p; wet[c,i:i+len(x)]+=x*g*p*w
nz=lambda d:rng.standard_normal(int(d*SR))
# ---- music: 150 bpm rock/orchestral in E minor, stops when time stops
B=60/150
kick_=lambda:(lambda d:np.sin(2*np.pi*np.cumsum(48+150*np.exp(-d*38))/SR)*np.exp(-d*11)+flt(nz(.28),2500)*np.exp(-d*160)*.25)(T(.28))
snr_=lambda:(lambda d:np.sin(2*np.pi*190*d)*np.exp(-d*24)*.6+flt(nz(.22),1200,9000)*np.exp(-d*19)*.7)(T(.22))
hat_=lambda o=0:(lambda d:flt(nz(.12),7000)*np.exp(-d*(20 if o else 70)))(T(.12))
crash=lambda:(lambda d:flt(nz(2.2),3500)*np.exp(-d*2.2))(T(2.2))
taiko=lambda:(lambda d:np.tanh(2*np.sin(2*np.pi*np.cumsum(62+70*np.exp(-d*20))/SR))*np.exp(-d*5.5)+flt(nz(.7),100,900)*np.exp(-d*14)*.5)(T(.7))
def gtr(m,at,d,g=.16,mute=False):
    x=T(d); 
    for pan in (-.8,.8):
        s=sum(((x*hz(n)*(1+rng.uniform(-.0025,.0025))+rng.random())%1)*2-1 for n in (m,m+7,m+12)); s=np.tanh(flt(s,70,2600 if not mute else 1300)*2.6); s=flt(s,90,3600)*np.exp(-x*(9 if mute else .8))*ss(0,.003,x)*(1-ss(d-.02,d,x)); add(mus,s,at,g,pan,.12)
def bass(m,at,d,g=.2): x=T(d); add(mus,np.tanh(1.8*(np.sin(2*np.pi*hz(m)*x)+.4*np.sin(4*np.pi*hz(m)*x)))*np.exp(-x*2)*(1-ss(d-.02,d,x)),at,g,0,.02)
def lead(m,at,d,g=.10): x=T(d); v=1+.006*np.sin(2*np.pi*5.8*x)*ss(.12,.3,x); ph=np.cumsum(hz(m)*v)/SR; s=((ph%1)*2-1)*.6+np.sign(np.sin(2*np.pi*ph*1.003))*.25; add(mus,flt(np.tanh(s*1.6),200,4200)*ss(0,.012,x)*(1-ss(d-.05,d,x)),at,g,.1,.5)
def strg(m,at,d,g=.06,i=.05,o=.15,cut=2600):
    x=T(d)
    for pan in (-.6,.6): add(mus,flt(sum(((x*hz(m)*2**(rng.uniform(-8,8)/1200)+rng.random())%1)*2-1 for _ in range(4)),hz(m)*.6,cut)*ss(0,i,x)*(1-ss(d-o,d,x)),at,g/2.2,pan,.45)
PROG=[40,40,36,38]*8
def groove(a,b,full=1,mel=True,seed=0,p0=0):
    n=int(round((b-a)/B)); M=[76,79,83,81,79,78,76,74,72,76,79,78,79,81,83,86]
    for k in range(n):
        at=a+k*B; r=PROG[(p0+k//4)%len(PROG)]
        add(mus,kick_(),at,.55 if k%2==0 else .3); 
        if full:
            if k%2==1: add(mus,snr_(),at,.42,0,.3)
            add(mus,kick_(),at+B*.75,.35) if k%4==2 else None
            for h in range(4): add(mus,hat_(h==2),at+h*B/4,.09+.05*(h%2==0),.3)
        for h in range(2 if not full else 4):
            q=B/(2 if not full else 4); mu=not(k%4==0 and h==0) ; gtr(r,at+h*q,q*.95 if mu else q*1.6,.11 if mu else .15,mu)
        bass(r-12,at,B*.48); bass(r-12,at+B/2,B*.48)
        for z in (12,19,24): 
            if k%4==0: strg(r+z,at,min(4*B,b-at),.07)
        if mel and k%2==0: lead(M[(k//2+seed)%16],at,B*(1.9 if k%4 else 1.4),.085)
    add(mus,crash(),a,.20,-.3,.3)
hit=.42; groove(.42,1.4,1,False); 
for m in (28,40,47,52,55): strg(m,1.4,3.5,.07,.2,.3,1500)
for k in range(8): add(mus,taiko(),1.4+k*B,.30+.03*k,(-.4,.4)[k%2],.35)
groove(4.9,8.3,1,True,0); groove(8.3,12.1,1,True,4,2); 
for k in range(3): add(mus,snr_(),12.1+k*.1,.3)
groove(12.8,16.52,1,True,8)
# time stop: heartbeat, glass pad, ticking
for m in (64,71,76,78): strg(m,16.7,3.5,.030,.8,.2,3000)
x=T(3.6); add(mus,np.sin(2*np.pi*41.2*x)*ss(0,.3,x)*(1-ss(3.4,3.6,x)),16.65,.22)
for k in range(8): d=T(.05); add(fx,np.sin(2*np.pi*(2300 if k%2 else 1800)*d)*np.exp(-d*110)+flt(nz(.05),3000)*np.exp(-d*200)*.4,16.9+k*.44,.20,(-.3,.3)[k%2],.8)
groove(20.75,24.75,1,True,2,1); groove(24.75,28.0,1,True,6,0)
for k in range(24): add(mus,taiko(),28.2+k*B/2*1.0,.20+.012*k,(-.5,.5)[k%2],.3)
for i,(m,at) in enumerate(((40,28.2),(43,29.1),(45,29.95),(47,31.9))): 
    e=(29.1,29.95,31.9,33.1)[i]; [strg(m+z,at,e-at,.085,.05,.05) for z in (0,7,12,19,24)]; gtr(m,at,e-at,.14)
groove(33.1,35.13,1,True,12,3)
# finale: quiet E major
def pno(m,at,g=.13,dur=4):
    d=T(dur); x=sum(np.sin(2*np.pi*hz(m)*h*np.sqrt(1+.0004*h*h)*d)*np.exp(-d*(.9+.45*h))/h**1.35 for h in range(1,9)); add(mus,x*ss(0,.004,d)*(1-ss(dur-.4,dur,d)),at,g,0,.55)
ch=[(52,59,64,68),(49,56,61,64),(45,52,57,61),(47,54,59,63)]
for k in range(4):
    at=37.3+k*4.0; dd=min(4.4,END-at)
    for m in ch[k]: strg(m,at,dd,.030,.8,1.0,1500)
    for j,m in enumerate((ch[k][0],ch[k][2],ch[k][3],ch[k][2]+12,ch[k][3]+12,ch[k][2]+12)): pno(m+ (12 if j else 0),at+j*.55,.11)
pno(76,51.6,.12);pno(83,51.9,.10);pno(88,52.2,.08)
# ---- sound effects
def whoosh(at,d=.35,g=.4,pan=0,f=900): x=T(d);k=x/d; add(fx,(flt(nz(d),f*.5,f*2)*(1-k)+flt(nz(d),f*2,f*5)*k)*np.sin(np.pi*k)**2,at-d*.5,g,pan,.25)
def punch(at,g=.7,pan=0): x=T(.4); add(fx,np.tanh(3*np.sin(2*np.pi*np.cumsum(55+190*np.exp(-x*30))/SR)*np.exp(-x*12))+flt(nz(.4),500,5000)*np.exp(-x*32)*.9,at,g,pan,.3)
def boom(at,g=1,dur=3.,f=30): x=T(dur); add(fx,np.tanh(2.6*np.sin(2*np.pi*np.cumsum(f+90*np.exp(-x*7))/SR)*np.exp(-x*1.5))*.8+flt(nz(dur),60,1600)*np.exp(-x*2.6)*.7+flt(nz(dur),1500,8000)*np.exp(-x*8)*.35,at,g,0,.35)
def ping(at,f=1800,g=.3,d=1.4): x=T(d); add(fx,sum(np.sin(2*np.pi*f*r*x)*a for r,a in ((1,1),(2.76,.5),(5.4,.25)))*np.exp(-x*4.5),at,g,0,.8)
def jet(a,b,g=.3,pan=0,lo=90,hi=2200): d=b-a;x=T(d); add(fx,(flt(nz(d),lo,hi)*(1+.3*np.sin(2*np.pi*31*x))+.4*np.tanh(3*np.sin(2*np.pi*70*x)))*ss(0,min(.25,d/3),x)*(1-ss(d-min(.3,d/3),d,x)),a,g,pan,.2)
def beam(a,b,f,g=.2,pan=0): d=b-a;x=T(d); add(fx,(np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*23*x)))/SR+2*np.sin(2*np.pi*f*.51*x))+flt(nz(d),400,5000)*.5)*ss(0,.06,x)*(1-ss(d-.1,d,x)),a,g,pan,.3)
whoosh(.25,.5,.9);punch(hit,1.);boom(hit,.75,1.6);ping(hit,900,.18)
boom(4.1,.5,1.2);whoosh(4.95,.4,.6);jet(5.1,6.1,.16);jet(6.05,8.3,.26);boom(6.1,.4,1.6);boom(7.0-.35,.4,1);punch(6.75,.5)
whoosh(8.4,.4,.6);ping(8.95,1400,.22);ping(9.05,2100,.12);beam(9.8,12.1,220,.05);boom(10.5,.35,1)
jet(12.35,13.95,.36);boom(12.8,.6,1.6);whoosh(12.9,.5,.8)
for i,b in enumerate((0,.36,.70,1.0,1.28,1.54,1.80)): whoosh(13.9+b+.08,.22,.75,(-.5,.5)[i%2],1100);punch(13.9+b+.1,.28,(-.4,.4)[i%2])
x=T(.9); add(fx,flt(nz(.9),300,7000)*np.exp(-x*5)*.5+np.sin(2*np.pi*np.cumsum(1400*np.exp(-x*4)+40)/SR)*np.exp(-x*3)*.7,16.55,.5,0,.6)
x=T(.6); add(fx,flt(nz(.6),2000,9000)*(x/.6)**3,19.7,.3)
ping(20.3,1250,.34);punch(20.31,1.);boom(20.31,.85,2);whoosh(20.9,.7,.7);boom(21.17,.6,1.4);jet(21.2,21.9,.22,0,60,700)
jet(22.4,24.7,.36);boom(22.5,.45,2);whoosh(24.2,.9,.6)
for k in range(9): whoosh(24.95+k*.24,.32,.42,np.sin(k*1.9)*.9,1300)
beam(24.85,27.,165,.07);whoosh(27.2,.5,.9);
for i in range(6): boom(27.42+i*.07,.55 if i else 1.,2.2,28+4*i)
boom(28.2,.45,1.4);jet(28.2,29.1,.24);beam(29.1,29.95,330,.10);boom(29.1,.4,1.2);jet(29.95,30.8,.2);boom(30.8,.9,1.6);jet(30.8,31.9,.42);beam(30.8,31.9,120,.12)
beam(31.95,32.45,440,.06);ping(32.45,1000,.2);boom(32.45,.9,1.6);beam(32.45,33.1,480,.14)
jet(33.1,35.15,.34,-.5);beam(33.1,35.15,460,.12,.5)
x=T(1.9); add(fx,np.sin(2*np.pi*np.cumsum(120*2**(x/1.9*2.8))/SR)*(x/1.9)**2,33.25,.22)
boom(35.3,1.5,4.5,24);boom(35.42,.7,4,38);jet(35.3,36.9,.25,0,40,500)
x=T(END-37.1); w=flt(nz(END-37.1),200,900)*(.5+.3*np.sin(2*np.pi*.2*x)); add(fx,w*ss(0,1.5,x)*(1-ss(x[-1]-1.5,x[-1],x)),37.1,.035,0,.1)
punch(38.45,.35)
for k in range(4): 
    for j in range(2): d=T(.09); add(fx,np.sin(2*np.pi*(1500+350*j)*d)*np.sin(np.pi*d/.09),40.3+k*.62+j*.12,.06,.2,.7)
punch(47.27,.55);ping(47.27,1500,.10);jet(50.4,53.2,.10,.3,60,900)
L=int(1.8*SR);d=np.arange(L)/SR
for c in (0,1): ir=flt(np.random.default_rng(9+c).standard_normal(L)*np.exp(-d*3.6),180,7000);ir/=np.sqrt((ir**2).sum());wet[c]=fftconvolve(wet[c],ir)[:N]
# ---- voice
v=np.zeros(N)
for k,a in AT.items():
    r=subprocess.run(["ffmpeg","-v","error","-i",f"{sys.argv[1]}/{k}.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout;y=np.frombuffer(r,"f4").astype(float);y=y/np.sqrt((y[np.abs(y)>.02]**2).mean());i=int(a*SR);y=y[:N-i];v[i:i+len(y)]+=y
v=flt(v,90);v+=.25*flt(v,3000);v=np.tanh(v/3.4)*.62
e=np.sqrt(flt(v**2,None,8).clip(0));dk=np.clip(e/.08,0,1);dk=flt(dk,None,5).clip(0,1)
rms=lambda x:np.sqrt((x**2).mean());mus/=rms(mus);fx/=rms(fx);wet/=rms(wet)
bed=(mus*.125*(1-.52*dk)+fx*.135*(1-.55*dk)+wet*.045*(1-.5*dk))
q=np.ones(N);q[:]=1-ss(16.52,16.56,t)*(1-ss(16.60,16.66,t));q*=1-ss(35.16,35.18,t)*(1-ss(35.27,35.29,t));bed*=q
mix=np.tanh((bed+v)*1.25);mix*=ss(0,.02,t)*(1-ss(END-1,END,t));mix*=.94/np.abs(mix).max();wavfile.write(sys.argv[2],SR,(mix.T*32767).astype("int16"))
for k,a in AT.items():
    i=slice(int(a*SR),int((a+2)*SR));m=np.abs(v[i])>.05;db=lambda x:round(20*np.log10(rms(x)+1e-9),1);print(k,db(v[i][m]),db(bed[0][i][m]))
