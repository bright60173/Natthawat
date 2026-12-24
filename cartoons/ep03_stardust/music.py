"""Score + sound design synthesised with numpy/scipy (no samples, no AI): python3 music.py voice.wav out.wav"""
import sys, json, os, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
D=os.path.dirname(os.path.abspath(__file__)); TL=json.load(open(D+"/timeline.json")); C=TL["cuts"]; BOOM=TL["boom"]
SR=48000; N=int(C[-1]*SR); t=np.arange(N)/SR; rng=np.random.default_rng(7)
def flt(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo,"hp",fs=SR,output="sos"),x)
    if hi: x=sosfilt(butter(o,hi,"lp",fs=SR,output="sos"),x)
    return x
def ss(a,b,x): k=np.clip((x-a)/(b-a),0,1); return k*k*(3-2*k)
def env(a,b,i,o): return ss(a,a+i,t)*(1-ss(b-o,b,t))
dry=np.zeros((2,N)); wet=np.zeros((2,N))
def add(x,at=0.,g=1.,pan=0.,w=.3):
    i=int(at*SR); 
    if i>=N: return
    x=np.asarray(x)[:N-i]; L,R=np.cos((pan+1)*np.pi/4)*1.414,np.sin((pan+1)*np.pi/4)*1.414
    for c,p in ((0,L),(1,R)): dry[c,i:i+len(x)]+=x*g*p*(1-w); wet[c,i:i+len(x)]+=x*g*p*w
def T(d): return np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def strings(m,a,b,i=1.5,o=1.5,g=.1,cut=1800,w=.55):
    """detuned saw ensemble, slowly breathing"""
    d=T(b-a); 
    for c,pan in ((0,-.6),(1,.6)):
        x=np.zeros_like(d)
        for k in range(5):
            f=hz(m)*2**(rng.uniform(-9,9)/1200); ph=2*np.pi*f*d+rng.uniform(0,6.28)+.6*np.sin(2*np.pi*rng.uniform(4.6,5.6)*d+rng.uniform(0,6))*.35
            for h in range(1,9): x+=np.sin(h*ph)/h**1.25*(1 if h*f<cut*3 else 0)
        x=flt(x,hz(m)*.6,cut)*ss(0,i,d)*(1-ss(b-a-o,b-a,d))*(.88+.12*np.sin(2*np.pi*.23*d+c)); add(x*g/5,a,1,pan,w)
def piano(m,at,g=.2,dur=4.5,pan=0,w=.45):
    d=T(dur); f=hz(m); x=np.zeros_like(d)
    for h in range(1,11):
        fh=f*h*np.sqrt(1+.0004*h*h); x+=np.sin(2*np.pi*fh*d+h)*np.exp(-d*(.9+.45*h+f/900))/h**1.35
    x+=flt(rng.standard_normal(len(d)),800,3000)*np.exp(-d*90)*.08; add(x*ss(0,.004,d)*(1-ss(dur-.5,dur,d)),at,g,pan,w)
def heart(at,g=.6):
    for o,f,k in ((0,62,1.),(.23,50,.7)): 
        d=T(.35); add(np.sin(2*np.pi*(f*d+18*(1-np.exp(-d*22))/22))*np.exp(-d*13)*k*ss(0,.004,d),at+o,g,0,.15)
def riser(a,b,g=.3):
    d=T(b-a); k=d/(b-a); n=rng.standard_normal(len(d)); x=np.zeros_like(d); 
    for j in range(6):
        c=200*2**(j*.9); w=np.exp(-((k*6-j)/1.1)**2); x+=flt(n,c,c*2.2)*w
    s=np.sin(2*np.pi*np.cumsum(90*2**(k*2.6))/SR)*.35; add((x*1.6+s)*k**2.2,a,g,0,.3)
def boom(at,g=1.,f0=95,f1=27,dur=4.5):
    d=T(dur); x=np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-d*7))/SR)*np.exp(-d*1.05); x=np.tanh(x*2.2)
    n=flt(rng.standard_normal(len(d)),40,1800)*np.exp(-d*2.4)*.55+flt(rng.standard_normal(len(d)),1500,9000)*np.exp(-d*9)*.35; add(x*.8+n,at,g,0,.35)
def rumble(a,b,i,o,g,lo=30,hi=160): 
    d=T(b-a)
    for p in (-.7,.7): add(flt(rng.standard_normal(len(d)),lo,hi)*ss(0,i,d)*(1-ss(b-a-o,b-a,d))*(1+.4*np.sin(2*np.pi*.7*d+p*3)),a,g,p,.2)
def shimmer(a,b,dens,g,notes,seed=1):
    r=np.random.default_rng(seed); 
    for k in range(int((b-a)*dens)):
        at=a+r.uniform(0,b-a); m=r.choice(notes); d=T(1.6); add(np.sin(2*np.pi*hz(m)*d+1.2*np.sin(2*np.pi*hz(m)*2.01*d)*np.exp(-d*8))*np.exp(-d*4)*ss(0,.004,d),at,g*r.uniform(.4,1),r.uniform(-.9,.9),.75)
def choir(m,a,b,i,o,g):
    d=T(b-a)
    for pan in (-.7,0,.7):
        f=hz(m)*2**(rng.uniform(-7,7)/1200); ph=2*np.pi*f*d+.25*np.sin(2*np.pi*5.1*d+pan*4)+rng.uniform(0,6); x=np.zeros_like(d)
        for h in range(1,22):
            fh=f*h; a_=sum(A*np.exp(-((fh-F)/B)**2) for F,B,A in ((420,140,1),(820,160,.7),(2600,300,.18))); x+=np.sin(h*ph)*a_/h**.35
        x+=flt(rng.standard_normal(len(d)),900,3000)*.02; add(x*ss(0,i,d)*(1-ss(b-a-o,b-a,d)),a,g,pan,.7)
# 1 blood: heartbeat, wet flow
for k in range(4): heart(.15+k*.92,.75)
rumble(0,C[1]+.2,.4,.5,.5,60,320); strings(38,.2,C[1]+.3,1.5,.4,.16,700); riser(1.9,C[1],.34); shimmer(1.4,C[1],7,.035,[86,89,93,98],3)
# 2 star: big warm brass-like swell in D minor
boom(C[1],.42,80,32,3); rumble(C[1],C[2]+3,.2,.6,.9,28,140)
for m,g in ((26,.34),(38,.30),(45,.20),(50,.17),(53,.15),(57,.12)): strings(m,C[1]-.1,C[2]+.4,.35,1.0,g,1500)
choir(62,C[1]+1.2,C[2]+.6,1.5,1,.05)
# 3 collapse: tension, everything is sucked in, then nothing
c=C[2]
for m,g in ((34,.30),(46,.18),(49,.14),(53,.14),(58,.12)): strings(m,c,c+3.75,.6,.08,g,1700)
for k,at in enumerate(np.cumsum([0]+[max(.14,.72*.84**i) for i in range(12)])):
    if at<3.55: heart(c+.05+at,.35+.03*k)
riser(c+1.6,c+3.72,.75); d=T(.5); add(np.sin(2*np.pi*np.cumsum(900*np.exp(-d*11)+30)/SR)*np.exp(-d*6),c+3.7,.45,0,.5)
d=T(BOOM-c-4.0); add(np.sin(2*np.pi*hz(93)*d)*ss(0,1.2,d)*(1-ss(len(d)/SR-.04,len(d)/SR,d))*.026,c+4.0,1,0,.4)
# 4 supernova
boom(BOOM,1.45,120,26,5); boom(BOOM+.05,.6,60,22,5); boom(BOOM+1.15,.55,90,30,3); rumble(BOOM,C[4]+.8,.02,1.6,1.3,25,300); rumble(BOOM,C[4],.05,2.5,.55,300,2500)
for m,g in ((29,.42),(41,.32),(48,.22),(53,.20),(57,.18),(60,.16),(65,.13)): strings(m,BOOM,C[4]+.5,.08,1.0,g,2600)
for m in (65,69,72): choir(m,BOOM+.1,C[4]+.6,.5,1.2,.10)
# 5 black hole: sub drone, hollow
d=T(C[5]-C[4]+.6); add((np.sin(2*np.pi*36.7*d)+.6*np.sin(2*np.pi*37.3*d)+.3*np.sin(2*np.pi*73.4*d))*ss(0,.6,d)*(1-ss(d[-1]-1,d[-1],d)),C[4],.26,0,.1)
rumble(C[4],C[5]+.5,1,1,.7,30,110)
for m,g in ((38,.18),(45,.13),(51,.09),(57,.08)): strings(m,C[4],C[5]+.5,1,1.2,g,900)
choir(50,C[4]+.4,C[5]+.4,1.5,1.2,.12); choir(57,C[4]+1.4,C[5]+.4,1.5,1.2,.08)
for k in range(3): 
    d=T(1.4); add(np.sin(2*np.pi*(70*d+30*np.sin(2*np.pi*.35*d)))*np.sin(np.pi*d/1.4)**2,C[4]+.6+k*1.5,.25,(-.8,.8,-.4)[k],.5)
# 6 nebula: hope arrives, Bb - F
a=C[5]; ig=a+4.45
for m,g in ((34,.20),(46,.17),(53,.13),(58,.12),(62,.11)): strings(m,a,ig+.2,1.2,.6,g,1500)
for i,m in enumerate([70,74,77,81,79,77,74]): piano(m,a+.35+i*.58,.15,4,-.3+.1*i)
shimmer(a,C[6]+.5,9,.03,[82,86,89,94,98],5); riser(ig-1.6,ig,.4); boom(ig,.6,85,33,3)
for m,g in ((29,.28),(41,.24),(48,.18),(53,.17),(57,.15),(60,.13),(65,.10)): strings(m,ig,C[6]+.4,.12,.9,g,2300)
choir(65,ig,C[6]+.4,.4,.9,.09); choir(69,ig,C[6]+.4,.4,.9,.07)
# 7 earth: C - open and wide
a=C[6]
for m,g in ((36,.24),(43,.20),(48,.17),(55,.15),(60,.13),(64,.11)): strings(m,a-.1,C[7]+.5,.5,1.1,g,2000)
for i,m in enumerate([76,79,84,83,79]): piano(m,a+.15+i*.72,.19,4,.3-.12*i)
rumble(a,C[7]+.5,1,1,.5,150,700); choir(67,a,C[7]+.5,1,1,.05)
# 8 human: D major, heartbeat returns, sea, then rest
a=C[7]; mel=[(74,.1),(78,.75),(81,1.4),(86,2.05),(85,3.3),(81,3.95),(78,4.7),(74,5.4),(81,6.1),(86,6.7)]
for m,o in mel: piano(m,a+o,.21,4.5,.25*np.sin(o))
for m,o in ((38,.1),(45,.12),(38,2.05),(43,3.9),(45,4.7),(38,5.4)): piano(m,a+o,.26,5,-.2)
for m,g in ((38,.18),(45,.14),(50,.13),(54,.11),(57,.10),(62,.08)): strings(m,a,C[8],1.4,2.6,g,1500)
choir(62,a+1.9,C[8],1,2.6,.06); choir(66,a+1.9,C[8],1,2.6,.05); rumble(a,C[8],1.5,2.5,.55,200,900); shimmer(a+3,C[8]-1,6,.022,[86,90,93,98],9)
for k in range(4): heart(a+3.12+k*1.1636,.42)
# space
L=int(3.2*SR); d=np.arange(L)/SR; out=np.zeros((2,N))
for c in range(2):
    ir=flt(np.random.default_rng(40+c).standard_normal(L)*np.exp(-d*1.9),160,6500); ir/=np.sqrt((ir**2).sum()); out[c]=dry[c]+fftconvolve(wet[c],ir)[:N]*.95
# black-out before the blast: hard silence makes the hit land
g=1-ss(BOOM-.62,BOOM-.40,t)*(t<BOOM); out*=np.maximum(g,.0)
sr,v=wavfile.read(sys.argv[1]); assert sr==SR; v=(v.astype(float)/32768).mean(1) if v.ndim>1 else v/32768.; v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=flt(v,80); v+=.18*flt(v,3500); v/=np.abs(v).max(); 
e=np.sqrt(flt(v**2,None,6).clip(0)); duck=1-.70*np.clip(e/.10,0,1); duck=flt(duck,None,4)
out/=np.abs(out).max(); out=np.tanh(out*2.1)/np.tanh(2.1); out=out*duck*.62
ir=flt(np.random.default_rng(5).standard_normal(int(1.2*SR))*np.exp(-np.arange(int(1.2*SR))/SR*5),300,5000); ir/=np.sqrt((ir**2).sum()); vr=fftconvolve(v,ir)[:N]*.05
mix=out+(v*.80+vr); mix*=ss(0,.05,t)*(1-ss(N/SR-1.2,N/SR,t)); mix=np.tanh(mix*1.05); mix*=.93/np.abs(mix).max()
wavfile.write(sys.argv[2],SR,(mix.T*32767).astype("int16")); print("ok",N/SR)
if os.environ.get("DEBUG"):
    for i in range(8):
        m=slice(int(C[i]*SR),int(C[i+1]*SR)); k=np.abs(v[m])>.06; r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print(i,"voice",round(r(v[m][k]*.8),1),"music under voice",round(r(out[0][m][k]),1),"music",round(r(out[0][m]),1))
