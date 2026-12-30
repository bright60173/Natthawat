# Score of the prologue, made only of numbers: python3 music.py out_dir -> music.wav, voice.wav, mix.wav. 140 BPM, D minor, 48 bars.
import numpy as np, sys, subprocess, json
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=44100; O=sys.argv[1]; BPM=140; B=60/BPM; BAR=4*B; END=82.5; N=int(END*SR); rng=np.random.default_rng(7)
bus={k:np.zeros((N,2)) for k in('drums','bass','choir','keys','fx')}
def put(b,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    if x.ndim==1: x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    n=min(len(x),N-i)
    if n>0: bus[b][i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def filt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
def env(n,a,r): e=np.ones(n); A=max(1,int(a*SR)); R=max(1,int(r*SR)); e[:A]=np.linspace(0,1,A)**1.5 if A<n else 1; R=min(R,n); e[-R:]*=np.linspace(1,0,R)**1.5; return e
mf=lambda m:440*2**((m-69)/12)
def saw(f,t,ph=0): # band-limited
    y=np.zeros(len(t)); k=1
    fm=f.max() if np.ndim(f) else f; p=np.cumsum(np.broadcast_to(f,t.shape))/SR*2*np.pi+ph
    while k*fm<9000 and k<60: y+=np.sin(k*p+ph*k*.37)/k; k+=1
    return y*.55
# ---- choir: many slightly different singers, vowel by formants
FORM={'a':[(730,90,1),(1090,110,.6),(2440,160,.28),(3400,250,.10)],'o':[(450,80,1),(800,90,.45),(2600,170,.10),(3400,250,.05)],'u':[(320,70,1),(760,90,.25),(2300,170,.04)]}
def vowel(x,v):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); H=np.zeros(len(f))+.012
    for c,w,g in FORM[v]: H+=g/(1+((f-c)/w)**2)
    return np.fft.irfft(F*H,len(x))
def choir(notes,d,v='a',a=.5,r=1.2,n=4):
    t=T(d+r); L=np.zeros((len(t),2))
    for m in notes:
        for s in range(n):
            f=mf(m)*2**((rng.normal(0,5)+14*(1-np.exp(-t*3))*np.sin(2*np.pi*(4.7+rng.random()*.9)*t+rng.random()*6)*.6)/1200); y=saw(f,t,rng.random()*6)
            y=vowel(y,v)+vowel(filt(rng.normal(0,.05,len(t)),(300,6000),'band'),v)*.5; p=rng.uniform(-.9,.9); L[:,0]+=y*np.cos((p+1)*np.pi/4); L[:,1]+=y*np.sin((p+1)*np.pi/4)
    return L*env(len(t),a,r)[:,None]/(np.sqrt(len(notes)*n)*1.4)
# ---- reverb
def verb(x,d,damp=4200,pre=.02):
    n=int(d*SR); t=np.arange(n)/SR; ir=rng.normal(0,1,(n,2))*np.exp(-t*6.9/d)[:,None]; ir=filt(ir,damp,'low',1); ir=filt(ir,140,'high',1); ir/=np.sqrt((ir**2).sum(0)); return np.pad(np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1),((int(pre*SR),0),(0,0)))[:N]
# ---- instruments
def kick(g=1): t=T(.42); f=46+170*np.exp(-t*42); return np.tanh((np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)+rng.normal(0,.5,len(t))*np.exp(-t*420))*2.2)*g
def clap(): t=T(.45); n=filt(rng.normal(0,1,len(t)),(900,7500),'band'); e=sum(np.where(t>=o,np.exp(-(t-o)*q),0) for o,q in((0,190),(.011,170),(.023,17))); return np.tanh(n*e*1.6)+.5*np.sin(2*np.pi*190*t)*np.exp(-t*28)
def hat(o=0): t=T(.30 if o else .07); return filt(rng.normal(0,1,len(t)),7800,'high')*np.exp(-t*(13 if o else 75))
def e808(m,d,to=None,gl=.12):
    t=T(d); f=np.full(len(t),mf(m)); 
    if to is not None: k=np.clip((t-(d-gl))/gl,0,1); f=mf(m)*2**((to-m)/12*k)
    f=f*(1+1.6*np.exp(-t*55)); y=np.sin(2*np.pi*np.cumsum(f)/SR); return (np.tanh(y*2.6)*.8+.12*np.tanh(filt(np.tanh(y*9),(90,900),'band')*2))*np.exp(-t*.85)*env(len(t),.002,.05)
def bell(m,d=2.2): t=T(d); f=mf(m); return (np.sin(2*np.pi*f*t+2.2*np.exp(-t*3)*np.sin(2*np.pi*f*3.51*t))*np.exp(-t*2.4)+.4*np.sin(2*np.pi*2.003*f*t)*np.exp(-t*5))*env(len(t),.002,.2)*.5
def pluck(m,d=.5): t=T(d); f=mf(m); y=saw(f*1.004,t)+saw(f*.996,t,1); a=filt(y,1500,'low'); b=filt(y,5200,'low'); k=np.exp(-t*16); return (b*k+a*(1-k))*np.exp(-t*6)*env(len(t),.002,.05)*.6
def braam(m,d=2.6,g=1): t=T(d); y=sum(saw(mf(m+o)*(1+c),t,rng.random()*6) for o in(0,12,7) for c in(-.004,.003)); s=np.clip(t/.25,0,1)*np.exp(-t*.9); a=filt(y,420,'low'); b=filt(y,2600,'low'); return np.tanh((a*(1-s)+b*s)*.9)*np.exp(-t*1.1)*env(len(t),.02,.6)*g
def taiko(g=1): t=T(1.3); f=62+80*np.exp(-t*26); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4.4)+filt(rng.normal(0,1,len(t)),(120,1400),'band')*np.exp(-t*26)*.9)*g
def boom(d=3.5): t=T(d); f=30+66*np.exp(-t*7); return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*1.4)*2)+filt(rng.normal(0,1,len(t)),500,'low')*np.exp(-t*3)*1.2
def riser(d):
    t=T(d); u=t/d; n=rng.normal(0,1,len(t)); y=np.zeros(len(t)); K=24
    # noise opened in steps
    for k in range(K): a,b=int(k*len(t)/K),int((k+1)*len(t)/K); y[a:b]=filt(n[max(0,a-3000):b],min(12000,300*1.17**k),'high')[-(b-a):]
    s=np.sin(2*np.pi*np.cumsum(180*2**(u*2.5))/SR)*.25; return (y*.5+s)*u**2.6
def rev(d): x=filt(rng.normal(0,1,int(d*SR)),3500,'high'); t=T(d)[:len(x)]; return x*np.exp((t-d)*4.2)
def whoosh(d=.5): t=T(d); u=t/d; return filt(rng.normal(0,1,len(t)),(300,3800),'band')*np.sin(np.pi*u)**2
def crack(n=9,d=.5): 
    y=np.zeros(int((d+.2)*SR))
    for i in range(n): a=int(rng.random()**1.5*d*SR); x=T(.09); q=filt(rng.normal(0,1,len(x)),(700,6500),'band')*np.exp(-x*rng.uniform(40,110)); y[a:a+len(q)]+=q*rng.uniform(.4,1)
    return y
def chime(m): t=T(3); return sum(np.sin(2*np.pi*mf(m)*k*t)*np.exp(-t*(1.2+k*.8))/k for k in(1,2.76,5.4))*env(len(t),.003,.3)*.4
b=lambda x:x*BAR
D=50 # D3
# ---- 0-3 empty world
t=T(b(14)); dr=(saw(mf(26),t)+saw(mf(26)*1.005,t,1)+.6*saw(mf(33)*.998,t,2)); dr=filt(dr,170,'low')*(.65+.35*np.sin(2*np.pi*t/7))*env(len(t),3,3); put('bass',0,dr,.42)
w=filt(rng.normal(0,1,(int(b(23)*SR),2)),(180,900),'band'); tw=np.arange(len(w))/SR; w*=(.4+.35*np.sin(tw*.7)+.25*np.sin(tw*1.9+1))[:,None]*env(len(w),2,1.5)[:,None]; put('fx',0,w,.10)
for x in(1.5,2.0): put('fx',b(x),filt(kick(),160,'low'),.35)
# ---- 3-10 the pillars, one power
CH={'Dm':[50,57,62,65],'Bb':[46,53,58,62],'Gm':[43,50,58,62],'A':[45,52,57,61],'F':[41,53,57,60],'C':[48,52,55,60],'Edim':[40,52,55,58]}
for x,c in((3,'Dm'),(5,'Bb'),(7,'Gm'),(8.5,'A')): put('choir',b(x),choir(CH[c],b(2 if x<7 else 1.5),'u' if x<5 else 'o',1.0,1.6),.34)
for i in range(9): put('keys',b(3.5+i*.25),chime(62+[0,3,7,8,12,15,19,20,24][i]),.16,(-1)**i*.6)   # nine stones wake
mel=[(6.25,74),(6.75,69),(7.25,70),(7.75,65),(8.25,67),(8.75,64),(9.25,69),(9.5,70),(9.75,69)]
for x,m in mel: put('keys',b(x),bell(m),.20)
for i in range(6): put('fx',b(6.5+i*.5),whoosh(.35),.10,(-1)**i*.5)
# ---- 10-14 the nine sages
for x,c in((10,'Bb'),(11,'F'),(12,'C'),(13,'Dm')): put('choir',b(x),choir(CH[c]+[CH[c][-1]+5],b(1),'o' if x<13 else 'a',.35,1.2),.42)
for x in(10,10.75,11,11.75,12,12.5,12.75,13): put('drums',b(x),taiko(),.5)
for i in range(9): put('keys',b(10+i*.33),chime(50+[0,7,12,15,19,24,27,31,36][i]),.12,(i-4)/5)
put('drums',b(13.31),boom(2.5),.45); put('fx',b(13.31),chime(62),.4)
# ---- 14-19 the ones who took it
t=T(b(5)); dk=sum(saw(mf(m)*(1+c),t,rng.random()*6) for m in(26,27,33) for c in(-.003,.004)); put('bass',b(14),filt(dk,240,'low')*env(len(t),1.5,.4),.34)
put('choir',b(14.25),choir([50,51,57],b(2),'u',1.2,1),.30); put('choir',b(16.25),choir([50,51,56,62],b(2),'o',.8,.8),.38)
for i in range(16): put('drums',b(14.25+i*.25),filt(kick(),200,'low'),.18+.018*i)
put('fx',b(15.4),crack(14,.9),.35); put('fx',b(16.8),rev(b(1.48)),.32); put('fx',b(16.6),riser(b(1.68)),.22)
put('drums',b(18.28),boom(),.7); put('bass',b(18.28),braam(26),.55); put('choir',b(18.28),choir([38,50,51,57,63],1.0,'a',.03,1.4),.5)
# ---- 19.75-23 ten lights, ten blows
for i in range(10):
    x=19.75+i*.25; put('drums',b(x),taiko(),.42+.03*i); put('bass',b(x),braam(26+[0,0,1,1,3,3,5,5,6,7][i],.9),.18+.02*i); put('fx',b(x),filt(crack(4,.1),2500,'high'),.2)
put('fx',b(20.5),riser(b(2.45)),.40); put('choir',b(20),choir([50,57,62,63],b(2),'o',2.5,.4),.36); put('fx',b(22),rev(b(1)),.4)
# ---- trap
def groove(x0,n,hard=0,roll=True):
    bl=[(0,26,1.35,None),(1.5,26,.45,None),(2.0,22,1.0,None),(3.25,24,.75,26)]; bl2=[(0,19,1.4,None),(1.5,19,.4,None),(2.0,21,.95,None),(3.0,21,1.0,14)]
    for k in range(n):
        x=x0+k; L=bl if k%2==0 else bl2
        for q,m,d,to in L: put('bass',b(x)+q*B,e808(m+12,d*B*1.05,None if to is None else to+12),.62)
        for q in([0,1.5,2.75] if k%2==0 else [0,.75,2.5,3.5])+([3.75] if hard else []): put('drums',b(x)+q*B,kick(),.72)
        put('drums',b(x)+2*B,clap(),.55)
        if hard: put('drums',b(x)+3.5*B,clap(),.22)
        s=0
        while s<4:
            r=4 if roll and ((k%2==1 and 3<=s<4) or (hard and k%2==0 and 1<=s<1.5)) else 2
            if roll and k%4==2 and 2.5<=s<3.5: r=3
            for j in range(r//1): put('drums',b(x)+(s+j*.5/(r/2 if r!=3 else 1.5))*B,hat(),(.17 if j%2==0 else .11)*(1.15 if r>2 else 1),.25*np.sin(k+s))
            s+=.5 if r==2 else (.5 if r==4 else 1); 
            if r==2: continue
        put('drums',b(x)+1.5*B,hat(1),.10,-.3)
def motif(x0,n,oct=0,g=.26):
    P=[(0,74),(.75,75),(1.5,74),(2,69),(2.75,70),(3.5,65)]; Q=[(0,67),(.75,70),(1.5,69),(2,64),(2.75,73),(3.5,69)]
    for k in range(n):
        for q,m in(P if k%2==0 else Q): put('keys',b(x0+k)+q*B,pluck(m+oct),g,.35*np.sin(q*2+k)); put('keys',b(x0+k)+q*B,bell(m+oct,1.2),g*.45,-.3*np.sin(q*2+k))
def stabs(x0,n,g=.5):
    for k in range(n): c=[[50,57,62,65,69],[43,55,58,62,67],[46,53,58,62,70],[45,57,61,64,69]][k%4]; put('choir',b(x0+k),choir(c,B*1.1,'a',.02,.5,3),g); put('choir',b(x0+k)+2.75*B,choir(c,B*.4,'a',.02,.35,3),g*.8)
put('drums',b(23),boom(),.75); put('bass',b(23),braam(26,2),.4)
groove(23,5); motif(23,5); stabs(23,5,.42); put('fx',b(27),riser(b(1)),.3); put('fx',b(27.5),rev(b(.5)),.3)
put('drums',b(28),boom(),.7); groove(28,5,1); motif(28,5,0,.24); stabs(28,5,.52)
for k in range(10): put('fx',b(23+k),crack(3,.05),.12); put('fx',b(23+k)-.16,whoosh(.32),.16)
for k in range(5): put('keys',b(28+k),braam(50,1.2),.16)
put('fx',b(32),riser(b(1)),.42)
put('drums',b(33),boom(),.8); put('fx',b(33),crack(40,1.2),.7); put('fx',b(33.75),crack(18,.3),.6); put('bass',b(33),braam(25,3),.5)
# ---- 34-38 the one above
t=T(b(4.2)); lo=(saw(mf(14),t)+saw(mf(14)*1.007,t,1)+.5*saw(mf(26)*.997,t,2)); put('bass',b(34),filt(lo,140,'low')*env(len(t),1.2,1.2),.62)
put('choir',b(34.2),choir([38,39,45],b(3.4),'u',2.4,1.4,5),.42); put('choir',b(35.5),choir([74,75,81],b(2),'u',2.0,1.4,3),.10)
for x in(34.5,34.66,35.5,35.66,36.5,36.66,37.5,37.66): put('drums',b(x),filt(kick(),110,'low'),.62)
put('fx',b(36.2),rev(b(1)),.18); put('fx',b(37.2),chime(39),.22); put('drums',b(37.2),boom(4),.5)
# ---- 38-40 build, 40-44 eight
for i in range(8): put('drums',b(38+i*.25),taiko(),.30+.045*i)
for i in range(16): put('drums',b(39+i/16),filt(clap(),600,'high'),.05+.018*i)
put('choir',b(38),choir([50,57,62],b(2),'o',1.6,.3),.40); put('fx',b(38),riser(b(1.97)),.5); put('fx',b(39.4),rev(b(.6)),.4)
put('drums',b(40),boom(),.8); groove(40,4,1); motif(40,4,12,.17); motif(40,4,0,.18); stabs(40,4,.60)
for k in range(8): put('fx',b(40+k*.5)-.14,whoosh(.28),.22,(-1)**k*.4); put('fx',b(40+k*.5),crack(3,.04),.16)
# ---- 44-48 they look at each other
put('drums',b(44),boom(3),.7); put('choir',b(44),choir([38,50],b(2.2),'u',.6,.6),.30)
for x in(44.5,44.66,45.25,45.41,45.9,46.02,46.25,46.35): put('drums',b(x),filt(kick(),130,'low'),.65)
t=T(b(2.4)); put('keys',b(44.1),(saw(mf(86),t)+saw(mf(87),t,1))*.5*np.linspace(0,1,len(t))**2,.035)
put('fx',b(45.9),riser(b(.98)),.4); put('fx',b(46.4),whoosh(.6),.5)
put('drums',b(47),boom(4),1.0); put('bass',b(47),braam(26,3.2),.6); put('choir',b(47),choir([38,50,57,62,65],.25,'a',.01,2.0),.6); put('fx',b(47),chime(50),.3)
# ---- mix
bus['choir']+=.55*verb(bus['choir'],3.6)*1.6; bus['keys']+=.45*verb(bus['keys'],2.6)*1.6; bus['fx']+=.5*verb(bus['fx'],3.0)*1.5; bus['drums']+=.13*verb(filt(bus['drums'],250,'high'),1.6)*1.5
sc=np.ones(N); e=np.exp(-np.arange(int(.22*SR))/SR*11)
kt=[]; 
for x0,n in((23,10),(40,4)):
    for k in range(n): kt+=[b(x0+k)+q*B for q in([0,1.5,2.75] if k%2==0 else [0,.75,2.5,3.5])]
for q in kt: i=int(q*SR); sc[i:i+len(e)]=np.minimum(sc[i:i+len(e)],1-.62*e[:N-i])
for k in('choir','keys','bass'): bus[k]*=(sc if k!='bass' else .35+.65*sc)[:,None]
M=sum(bus.values()); M=filt(M,28,'high'); M-=.45*filt(M,7500,'high',1)
gap=int(b(22.72)*SR),int(b(23)*SR); M[gap[0]:gap[1]]*=np.linspace(1,0,gap[1]-gap[0])[:,None]**.4*.5
# ---- voice, laid on the bars
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.mp3','-ar',str(SR),'-ac','1',O+'/v.wav'],check=True); v=wavfile.read(O+'/v.wav')[1].astype(float)/32768
L=json.load(open('timeline.json'))['voice']; V=np.zeros(N)
for a,z,x in L: s=v[int(a*SR):int(z*SR)].copy(); f=int(.02*SR); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); i=int(b(x)*SR); V[i:i+len(s)]+=s
V=filt(V,75,'high'); V+=.28*filt(V,190,'low'); V=np.tanh(V/np.abs(V).max()*1.5)*.8; V2=np.stack([V,V],1); V2=V2+.10*verb(V2,1.9,3500)*1.5
a=np.abs(V); w=int(.09*SR); a=np.convolve(a,np.ones(w)/w,'same'); a=np.clip(a/.07,0,1); w=int(.25*SR); a=np.convolve(a,np.ones(w)/w,'same')
M/=np.abs(M).max()/1.6; M=np.tanh(M*.95); full=M*.80; mix=full*(1-.60*a)[:,None]+V2*.95; mix=np.tanh(mix*1.05); mix/=np.abs(mix).max()/.93; e=env(N,.01,.9)[:,None]
for n,x in(('music',full),('voice',V2),('mix',mix)): wavfile.write(f'{O}/{n}.wav',SR,(np.clip(x*e,-1,1)*32767).astype(np.int16))
for i in range(0,48,2): 
    s=slice(int(b(i)*SR),int(b(i+2)*SR)); rm=lambda x:20*np.log10(np.sqrt((x[s]**2).mean())+1e-6); print(i,'music %.1f voice %.1f mix %.1f'%(rm(full),rm(V2),rm(mix)))
