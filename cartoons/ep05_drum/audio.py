"""Festival-drum battle score + sound design, all synthesised: python3 audio.py voice_dir out.wav  (120 bpm, E minor -> E major)"""
import sys,re,os,subprocess,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"film.js")).read()
AT={k:float(v) for k,v in re.findall(r"(a\d+):([\d.]+)",re.search(r"AT=\{(.*?)\}",src)[1])};END=120
SR=48000;N=END*SR;t=np.arange(N)/SR;rng=np.random.default_rng(5);B=.5
def flt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,"hp",fs=SR,output="sos"),x)
    if hi:x=sosfilt(butter(o,hi,"lp",fs=SR,output="sos"),x)
    return x
def ss(a,b,x):k=np.clip((x-a)/(b-a),0,1);return k*k*(3-2*k)
T=lambda d:np.arange(int(d*SR))/SR;hz=lambda m:440*2**((m-69)/12);nz=lambda d:rng.standard_normal(int(d*SR))
mus,fx,wet=(np.zeros((2,N)) for _ in range(3))
def add(b,x,at,g=1,pan=0,w=.2):
    i=int(max(0,at)*SR)
    if i>=N:return
    x=np.asarray(x)[:N-i]
    for c,p in ((0,np.cos((pan+1)*np.pi/4)*1.41),(1,np.sin((pan+1)*np.pi/4)*1.41)):b[c,i:i+len(x)]+=x*g*p;wet[c,i:i+len(x)]+=x*g*p*w
_=T(.9);TAI=np.tanh(2*np.sin(2*np.pi*np.cumsum(58+75*np.exp(-_*22))/SR)*np.exp(-_*5))+flt(nz(.9),100,1100)*np.exp(-_*16)*.6
_=T(.3);TOM=np.sin(2*np.pi*np.cumsum(150+120*np.exp(-_*30))/SR)*np.exp(-_*13)+flt(nz(.3),500,4000)*np.exp(-_*50)*.35
_=T(.09);RIM=np.sin(2*np.pi*1250*_)*np.exp(-_*90)*.6+flt(nz(.09),2500)*np.exp(-_*110)*.6
_=T(.5);CYM=flt(nz(2.4),4000)*np.exp(-T(2.4)*2.2)
def strg(m,a,d,g=.06,i=.05,o=.2,cut=2600):
    x=T(d)
    for pan in(-.6,.6):add(mus,flt(sum(((x*hz(m)*2**(rng.uniform(-8,8)/1200)+rng.random())%1)*2-1 for _ in range(4)),hz(m)*.6,cut)*ss(0,i,x)*(1-ss(d-o,d,x)),a,g/2.2,pan,.45)
def stac(m,a,g=.07):strg(m,a,.21,g,.008,.1,3200)
def bass(m,a,d,g=.2):x=T(d);add(mus,np.tanh(2*np.sin(2*np.pi*hz(m)*x)+.7*np.sin(4*np.pi*hz(m)*x))*np.exp(-x*2)*(1-ss(d-.03,d,x)),a,g,0,.03)
def flute(m,a,d,g=.09):x=T(d);v=1+.007*np.sin(2*np.pi*5.2*x)*ss(.15,.4,x);p=2*np.pi*np.cumsum(hz(m)*v*(1-.03*np.exp(-x*30)))/SR;add(mus,(np.sin(p)+.32*np.sin(2*p)+.14*np.sin(3*p)+flt(rng.standard_normal(len(x)),2000,6000)*.05)*ss(0,.05,x)*(1-ss(d-.12,d,x)),a,g,.15,.7)
def bell(m,a,g=.08,d=3.):x=T(d);add(mus,sum(np.sin(2*np.pi*hz(m)*r*x)*q*np.exp(-x*(1.4+r*.6)) for r,q in((1,1),(2.76,.35),(5.4,.12)))*(1-ss(d-.3,d,x)),a,g,-.2,.7)
PAT=[(0,TAI,.5),(.375,TOM,.22),(.5,TAI,.3),(.75,TOM,.26),(1,TAI,.42),(1.25,TOM,.2),(1.5,TOM,.28),(1.625,TOM,.2),(1.75,TOM,.32)]
PROG=[40,43,36,38];MEL=[76,79,78,74,71,74,76,83,81,79,78,74,76,78,79,71]
def groove(a,b,full=1,mel=1,k0=0):
    for k in range(int(round((b-a)/2))):
        s=a+2*k;r=PROG[(k+k0)%4]
        for o,snd,g in PAT:
            if full or snd is TAI:add(mus,snd,s+o,g,.35*np.sin(o*9),.25)
        for h in range(16 if full else 8):add(mus,RIM,s+h*(2/(16 if full else 8)),.05+.05*(h%4==2),.5,.3)
        for h in range(8):stac(r+(24 if h%4 else 12),s+h*.25,.085);stac(r+(31 if h%2 else 28 if r in(36,) else 27 if r in(40,38) and 0 else 31),s+h*.25,.05);bass(r-12,s+h*.25,.24,.17)
        for z in(12,19,24):strg(r+z,s,2,.045)
        if mel:
            for j in range(4):flute(MEL[(k*4+j+k0*4)%16],s+j*.5,.62 if j<3 else .5,.085);strg(MEL[(k*4+j+k0*4)%16]-12,s+j*.5,.52,.035)
    add(mus,CYM,a,.17,-.3,.3)
def pad(ms,a,d,g=.03,cut=1500):[strg(m,a,d,g,.8,.8,cut) for m in ms]
add(mus,TAI,1.0,1.,0,.7);add(mus,CYM,1.,.16)
pad((40,52,59,64),1.2,9,.032);[(flute(m,a,d,.08)) for m,a,d in((71,3.4,.9),(74,4.4,.9),(76,5.4,1.8),(74,7.4,.45),(71,7.9,1.6))];[add(mus,TOM,3+i*.5,.12,(-.4,.4)[i%2]) for i in range(13)]
pad((40,47,52,53),9.7,3.8,.035,900);[add(mus,TAI,x,.35) for x in(10.5,11.2,12.2,12.7)]
groove(13.5,19.5,0,0);pad((40,47,52,55),19.5,1.9,.04);[add(mus,RIM,19.5+i*.25,.16+.02*i) for i in range(6)]
groove(22,30,1,1,0);pad((40,52,59,67),30,5,.035);[bell(m,31.3+i*.25,.05) for i,m in enumerate((64,67,71,74,76,79,83,88))]
for i in range(18):add(mus,TAI,35+i*.15,.10+.018*i)
groove(37.75-.25,45.5,1,1,2);[add(mus,TAI,45.5+i*.1,.2+.02*i) for i in range(11)]
pad((45,52,57,60),48.6,8,.032);[flute(m,a,d,.075) for m,a,d in((69,50,1.4),(67,51.5,1.4),(64,53,2.4),(62,55.5,1.2))]
pad((52,56,59,64),56.6,3.6,.036,1900);pad((45,57,61,64),60,3.6,.036,1900);[bell(m,57+i*.42,.075) for i,m in enumerate((76,71,68,71,76,80,83,80,76,73,69,73,81,83,88))]
for i,a in enumerate((64,65,66,66.8,67.5,68)):add(mus,TAI,a,.42+.05*i,0,.5);add(mus,TAI,a+.3,.25+.04*i,0,.5)
pad((40,47,52,59),63.4,5.2,.03,1200);strg(76,66.6,2,.05,1.8,.1);strg(83,66.6,2,.04,1.8,.1)
groove(68.62,74.62,1,1,1);groove(75.5,83.5,1,1,0);[add(mus,TOM,83.5+i*.125,.12+.01*i,(-.4,.4)[i%2]) for i in range(24)];groove(83.5,87.5,0,0,2)
for m in(40,47,52,59,64,71):strg(m,87.2,2.45,.055,2,.04,3500)
pad((52,59,64,68,71,76),92.4,5,.034,2200)
CH=[(52,59,64,68),(49,56,61,64),(45,52,57,61),(47,54,59,63)]
for k in range(6):
    s=97+k*3.8;c=CH[k%4] if k<5 else CH[0];pad(c,s,min(4.4,END-s),.034,1900)
    for j,m in enumerate((c[0],c[2],c[3],c[1]+12,c[2]+12,c[3]+12)):bell(m+12,s+j*.6,.055)
[flute(m,a,d,.07) for m,a,d in((76,100.8,1),(78,101.8,.5),(80,102.3,1.8),(83,104.8,1.6),(80,106.4,.8),(76,107.2,2),(73,110,1),(76,111,1),(78,112,1),(80,113,2.2),(83,116.2,1),(88,117.2,2.2))]
add(mus,TAI,116,1.,0,.8);[add(mus,TAI if i%2==0 else TOM,117+i*.5,.35*(1-i/7)) for i in range(5)];add(mus,CYM,116,.14)
def whoosh(a,d=.35,g=.35,pan=0,f=900):x=T(d);k=x/d;add(fx,(flt(nz(d),f*.5,f*2)*(1-k)+flt(nz(d),f*2,f*5)*k)*np.sin(np.pi*k)**2,a-d*.5,g,pan,.25)
def hit(a,g=.6,pan=0):x=T(.4);add(fx,np.tanh(3*np.sin(2*np.pi*np.cumsum(55+190*np.exp(-x*30))/SR)*np.exp(-x*12))+flt(nz(.4),500,5000)*np.exp(-x*32)*.8,a,g,pan,.3)
def boom(a,g=1,d=2.6,f=32):x=T(d);add(fx,np.tanh(2.6*np.sin(2*np.pi*np.cumsum(f+90*np.exp(-x*7))/SR)*np.exp(-x*1.7))*.8+flt(nz(d),60,1700)*np.exp(-x*2.8)*.7+flt(nz(d),1500,8000)*np.exp(-x*8)*.3,a,g,0,.35)
def rock(a,d=.8,g=.35,n=14):
    for i in range(n):x=T(.12);add(fx,flt(nz(.12),180,1900)*np.exp(-x*45)+np.sin(2*np.pi*rng.uniform(110,260)*x)*np.exp(-x*40),a+d*rng.random()**1.4,g*rng.uniform(.4,1),rng.uniform(-.6,.6),.3)
def jade(a,g=.25,f=700):x=T(1.6);add(fx,sum(np.sin(2*np.pi*f*r*x)*q for r,q in((1,1),(1.5,.6),(2.76,.4),(4.1,.2)))*np.exp(-x*4),a,g,.2,.7)
def crack(a,g=.6):x=T(.25);add(fx,flt(nz(.25),900,9000)*np.exp(-x*38)+np.sin(2*np.pi*420*x)*np.exp(-x*50),a,g,0,.4)
rn=flt(nz(END),1200,7000)*.5+flt(nz(END),300,900)*.4;add(fx,rn*(ss(2.6,3.4,t)*(1-ss(56,56.8,t))+ss(63.2,64,t)*(1-ss(68.4,69.4,t))+.6*ss(70.4,71,t)*(1-ss(75,75.8,t)))*(1-.5*(ss(23.2,23.6,t)-ss(26.6,27,t))),0,.055,0,0)
whoosh(.85,.35,.6);boom(1,1.1,2.4)
for i in range(16):x=T(.1);add(fx,flt(nz(.1),300,2500)*np.exp(-x*50),3.1+i*.192,.13,0,.2)
whoosh(4.3,.4,.3);jade(11.3,.2,500);rock(11.2,1.,.3);rock(12.2,.9,.4);boom(12.2,.4,1.5);rock(13.2,2.1,.4,34);boom(15.3,.9);jade(15.3,.3)
whoosh(19.8,.5,.35,-.4);whoosh(20.1,.4,.35,-.4);boom(21.95,1.2);[boom(22.15+i*.16,.35,.9,45) for i in range(6)];whoosh(24.7,.9,.45,0,500);whoosh(26.2,.6,.3)
whoosh(27.75,.6,.6);crack(28,.7);boom(28,1.2);rock(28.1,1.4,.45,24);hit(30.1,.35);rock(31.4,1.9,.28,26);jade(33.35,.35);hit(33.35,.6)
x=T(2.7);add(fx,np.sin(2*np.pi*np.cumsum(70*2**(x/2.7*2))/SR)*(x/2.7)**2,35.05,.3);boom(37.75,.9,1.8);whoosh(37.95,.7,1.,-.3,700);boom(37.74,.4,1);[boom(38.55+i*.06,.6,2.2,30+i*5) for i in range(4)];rock(38.6,1.4,.5,34);hit(40.5,.3)
for i in range(8):b=41.5+i*.5;whoosh(b-.05,.25,.45,(-.4,.4)[i%2],1200);boom(b,.55,1.1,46);hit(b,.45);(jade(b,.14,900) if i%2 else None)
whoosh(46.6,.4,.7);boom(46.7,1.1);crack(46.7,1.);crack(46.78,.7);hit(49,.5);[crack(48.95+i*.27,.10) for i in range(5)]
whoosh(68.5,.4,.5);boom(68.62,1.1);jade(72,.25,620);rock(73.2,1.6,.2,18)
for i in range(6):b=76.5+i*.5;whoosh(b-.05,.25,.45,(-.4,.4)[i%2]);boom(b,.7,1.2,44);hit(b,.4);jade(b,.14,820)
for b in(80,80.75,81.5,82.25):whoosh(b-.08,.4,.5);boom(b,.85,1.4,40)
hit(83.55,.5);boom(83.6,.7);x=T(2.9);add(fx,(np.sin(2*np.pi*np.cumsum(60*2**(x/2.9*2.4))/SR)+flt(nz(2.9),200,2500)*.4)*(x/2.9)**2,83.8,.3)
whoosh(89.45,.5,.8);boom(89.75,1.5,3.4,26);boom(89.8,.8,2.6,40);jade(89.75,.35,440);x=T(2.4);add(fx,flt(nz(2.4),100,3000)*ss(0,.1,x)*(1-ss(1.8,2.4,x)),89.9,.18);boom(92.45,1.3,4.6,24)
rock(98.8,1.1,.3,16);hit(99.75,.5);rock(101.5,1.4,.22,18);jade(102.6,.2,660)
for i in range(16):k=T(.1);f0=2400+300*(i%3);add(fx,np.sin(2*np.pi*np.cumsum(f0+500*np.sin(2*np.pi*22*k))/SR)*np.sin(np.pi*k/.1),98+i*1.32+.3*rng.random(),.035,rng.uniform(-.7,.7),.6)
whoosh(115.9,.35,.4)
L=int(2.*SR);d=np.arange(L)/SR
for c in(0,1):ir=flt(np.random.default_rng(9+c).standard_normal(L)*np.exp(-d*3.2),180,7000);ir/=np.sqrt((ir**2).sum());wet[c]=fftconvolve(wet[c],ir)[:N]
v=np.zeros(N)
for k,a in AT.items():
    r=subprocess.run(["ffmpeg","-v","error","-i",f"{sys.argv[1]}/{k}.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout;y=np.frombuffer(r,"f4").astype(float);y=y/np.sqrt((y[np.abs(y)>.02]**2).mean());i=int(a*SR);y=y[:N-i];v[i:i+len(y)]+=y
v=flt(v,90);v+=.25*flt(v,3000);v=np.tanh(v/3.4)*.62
e=np.sqrt(flt(v**2,None,8).clip(0));dk=flt(np.clip(e/.08,0,1),None,5).clip(0,1);rms=lambda x:np.sqrt((x**2).mean())
mus/=rms(mus);fx/=rms(fx);wet/=rms(wet);bed=mus*.115*(1-.66*dk)+fx*.115*(1-.70*dk)+wet*.045*(1-.6*dk)
for p,q,g in((.5,2.7,.8),(21.2,25.2,.66),(28.2,33.3,.8),(13.5,18,.85)):bed*=1-(1-g)*ss(p-.2,p+.1,t)*(1-ss(q,q+.4,t))
mix=np.tanh((bed+v)*1.2)*ss(0,.02,t)*(1-ss(END-.9,END,t));mix*=.94/np.abs(mix).max();wavfile.write(sys.argv[2],SR,(mix.T*32767).astype("int16"))
db=lambda x:20*np.log10(rms(x)+1e-9);print("voice minus bed dB:",{k:round(db(v[int(a*SR):int((a+2)*SR)][np.abs(v[int(a*SR):int((a+2)*SR)])>.05])-db(bed[0][int(a*SR):int((a+2)*SR)]),1) for k,a in AT.items()})
