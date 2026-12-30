# Score, sounds and voices of the summons: python3 music.py out_dir -> cmusic.wav, cvoice.wav, cmix.wav. 140 BPM, 67 bars. No beat until he is alone: he does not need one.
import json
from scipy.ndimage import uniform_filter1d
src=open('../prologue/music.py').read(); te=open('../teaser/music.py').read(); qu=open('../quarrel/music.py').read()
exec(src[:src.index('b=lambda x:x*BAR')].replace('END=82.5','END=6892/60')); b=lambda x:x*BAR
F=lambda x,f: b(x)+f/60
exec(src[src.index("CH={'Dm'"):src.index("for x,c in((3,'Dm')")]); exec(te[te.index('def clang('):te.index('# ---- 0-13')]); exec(te[te.index('def dong('):te.index("sweep(29.25")]); exec(qu[qu.index('def tick('):qu.index('# ---- 0-16')])
def drone(x0,x1,ms,g,cut=150,a=1.5,r=1.0): t=T(b(x1-x0)); put('bass',b(x0),filt(sum(saw(mf(m)*(1+c),t,rng.random()*6) for m in ms for c in(-.003,.004)),cut,'low')*(.75+.25*np.sin(2*np.pi*t/6.3))*env(len(t),a,r),g)
def organ(ns,d,a=.3,r=1.2):
    t=T(d+r); y=np.zeros((len(t),2))
    for m in ns:
        for h,g in((.5,.5),(1,1),(2,.55),(3,.25),(4,.22),(6,.10),(8,.07)):
            f=mf(m)*h
            for p,det in((-.5,.9985),(.5,1.0015)): s=np.sin(2*np.pi*f*det*t+rng.random()*6)*g; y[:,0]+=s*(1-p*.6); y[:,1]+=s*(1+p*.6)
    return y*env(len(t),a,r)[:,None]/(len(ns)*3.2)
def suck(d=1.0): t=T(d); return filt(rng.normal(0,1,len(t)),(120,2200),'band')*np.exp((t-d)*4)*1.4+np.sin(2*np.pi*np.cumsum(260*2**(-t/d*2.6))/SR)*.5*np.exp((t-d)*2)
# ---- 0-3 the shard
put('fx',0,filt(rng.normal(0,1,(int(b(3)*SR),2)),(180,900),'band')*env(int(b(3)*SR),1,.4)[:,None],.05); drone(0,3.1,(26,),.30,120)
put('keys',F(0,142),clang(96,1.6),.34); put('keys',F(0,150),chime(86),.10); put('keys',F(0,196),chime(81),.07); put('fx',b(1.7),glass(9,1.0),.20)
# ---- 3-7.8 four worlds, four openings
CC=[[62,66,69,74],[50,57,62,65],[49,56,60],[53,57,60,64]]
for i in range(4):
    x=3+i*1.2; put('choir',b(x),choir(CC[i],b(.62),['o','a','u','o'][i],.12,.10,4),[.34,.42,.30,.34][i]); put('drums',b(x),taiko(),.38); g=F(x,66)-.05
    put('fx',g-.35,suck(.5),.35); put('drums',g,boom(1.4),.62); put('bass',g,braam(26+i,1.0),.42); put('fx',g,zap(.4),.26); put('fx',g+.12,whoosh(.55),.42)
for i in range(6): put('keys',b(5.4)+i*.33,tick(),.10)
# ---- 7.8-13 falling
put('fx',b(7.8),filt(rng.normal(0,1,(int(b(5.1)*SR),2)),(250,2600),'band')*(np.linspace(.35,1,int(b(5.1)*SR))**1.4)[:,None]*env(int(b(5.1)*SR),.2,.06)[:,None],.20)
drone(7.8,13,(26,27,33),.42,260,.1,.1)
for i in range(20): put('keys',b(7.8)+i*b(5)/20,bell([74,75,81,70,69,63,62,68][i%8]-12*(i%3==0),1.4),.16,np.sin(i*2.3)*.8)
for i in range(14): put('fx',b(7.9)+i*b(5)/14,whoosh(.45),.26,np.sin(i*1.9)*.8)
put('choir',b(7.9),choir([50,51,57,63],b(4.9),'a',2.5,.05,4),.40); put('fx',b(10.6),riser(b(2.35)),.5)
# ---- 13-20.4 the hall
for i in range(4): put('drums',F(13,16+i*7),taiko(),.9); put('fx',F(13,16+i*7),crack(14,.2),.4)
put('drums',b(13),boom(3),.7); drone(13.2,20.7,(26,33),.36,140,1.5,.05); put('keys',b(14),organ([38,50,57,62,65],b(1.4)),.30); put('keys',b(15.5),organ([37,49,56,61,64],b(1.6)),.24); put('choir',b(17.0),choir([50,57,62],b(3.2),'u',1.2,.4),.16)
for x in(15.5,15.925,16.35,16.775): put('drums',b(x),filt(kick(),130,'low'),.55)
# ---- one step; the weight
put('drums',b(20.62),boom(4),1.0); put('keys',b(20.62),dong(26,6),.55); W=F(21,9); put('fx',W-.30,rev(.3),.6); put('drums',W,boom(4),1.15); put('drums',W,taiko(),1.0); put('bass',W,braam(25,3.4),.75); put('fx',W,crack(46,1.1),.85); put('choir',W,choir([38,39,45,51],.5,'a',.01,2.0,5),.5)
drone(21,34,(25,26,32),.44,150,.3,1.5)
for i in range(20): put('fx',F(21,18+i*13),crack(2,.03),.26,np.sin(i))
# ---- the clock that will not
for i in range(6): put('keys',b(23.05)+i*.115,tick(),.34)
for i in range(9): put('keys',b(23.45)+i*.09+.03*(i%2),tick(),.30)
put('fx',b(23.95),glass(22,.5),.65); put('keys',b(23.95),clang(79,1.0),.3)
# ---- 25.5-31.4 he comes down: organ, and a step on every second beat
SP=[F(25.5,20+i*48) for i in range(9)]
for i,x in enumerate(SP): put('drums',x,boom(1.6),.62); put('drums',x,taiko(),.42); put('fx',x,step(),.35)
for x,c,l in((25.5,[38,50,53,57],1),(26.5,[34,46,53,58],1),(27.5,[31,43,50,58],1),(28.5,[33,45,52,57,61],1)): put('keys',b(x),organ([n+12 for n in c],b(l*.96),.08,.6),.42); put('choir',b(x),choir(c,b(.95),'o',.1,.5,4),.36)
put('fx',b(28.3),riser(b(1.65)),.42); put('drums',b(29.95),boom(4),1.1); put('bass',b(29.95),braam(26,3.2),.62); put('keys',b(29.95),organ([50,57,62,65,69,74],b(1.35),.02,1.4),.62); put('choir',b(29.95),choir([50,57,62,65,69,74],b(1.35),'a',.03,1.6,5),.70); put('keys',b(29.95),dong(38,6),.45)
for i in range(10): put('keys',b(27.3)+i*.19,chime([62,65,69,70,74,77,81,82,86,89][i]),.12,(i-4.5)/6)
# ---- he speaks: almost nothing
put('choir',b(31.6),choir([38,45,50],b(4.4),'u',1.2,1.0,4),.18); put('drums',F(36.05,0),boom(3),.95); put('fx',b(36.05),crack(30,.8),.6); put('bass',b(36.05),braam(25,2.2),.42); drone(34,47,(26,27),.30,130,1,1)
for x in(36.6,36.75,37.6,37.75,38.6,38.75,39.2,39.32,39.6,39.7): put('drums',b(x),filt(kick(),120,'low'),.62)
Z=b(39.95); put('fx',Z-.7,suck(.7),.45); put('fx',Z,glass(26,.9),.55); put('keys',Z,chime(98),.30); put('keys',Z,chime(91),.22); put('drums',Z,boom(2.5),.55)
t=T(b(1.7)); put('keys',Z+.1,(np.sin(2*np.pi*3150*t)+.5*np.sin(2*np.pi*3163*t))*env(len(t),.4,1.2),.045); put('choir',b(42.2),choir([49,50,56],b(2.6),'u',.8,.9,4),.18)
R=b(45.7); put('fx',R-.5,rev(.5),.35); put('fx',R,zap(.7),.35); put('keys',R,clang(74,1.4),.30); put('drums',R,kick(),.8); put('choir',R,choir([62,66,69],.5,'a',.02,1.2,3),.24)
# ---- six chairs
for i in range(6): x=b(47.9+i*.36); put('fx',x,glass(12,.4),.42,(-1)**i*.5); put('keys',x,organ([[50,57],[49,56],[48,55],[46,53],[45,52],[43,50]][i],.45,.02,.35),.40); put('drums',x,taiko(),.5)
put('drums',b(50.9)+1.55,boom(4),1.0); put('keys',b(50.9)+1.55,dong(26,6),.5)
for j in range(4): g=F(52.3+j*.6,12); put('fx',g-.2,suck(.35),.35); put('drums',g,boom(1.2),.6); put('fx',g,zap(.35),.25); put('fx',g+.15,whoosh(.5),.4)
# ---- 54.7-67 alone with it. now there is a pulse
drone(54.7,66.5,(26,33),.42,150,1.5,2); put('choir',b(55),choir([50,57,62],b(1.6),'u',1,.8),.18); put('drums',b(56.2),boom(4),.9); put('fx',b(56.2),crack(30,1.0),.45); put('choir',b(56.6),choir([38,39,45,50],b(5.6),'o',2.4,.5,5),.42)
for i in range(8): x=b(58.9+i*.36); put('keys',x,chime([62,63,69,70,74,75,81,86][i]),.40,(-1)**i*.5); put('drums',x,taiko(),.40+.06*i); put('keys',x,organ([38+[0,1,3,5,7,8,11,12][i],50+[0,1,3,5,7,8,11,12][i]],b(.33),.02,.2),.24+.02*i)
put('fx',b(60.2),riser(b(2.1)),.50); put('drums',b(62.35),kick(),.9); put('keys',b(62.7),organ([50,51,57,62],b(1.5),.4,.8),.26)
put('drums',b(64.4),boom(4),1.1); put('bass',b(64.4),braam(26,3.4),.62); put('choir',b(64.4),choir([38,50,57,62,65,69],b(1.3),'a',.03,2.2,5),.66); put('keys',b(64.4),organ([38,50,57,62,65,74],b(1.3),.03,2.2),.58); put('keys',b(64.4),dong(38,6),.45)
# ---- mix
m=src[src.index("bus['choir']+=.55"):src.index("gap=int(")].replace('((23,10),(40,4))','()').replace("verb(bus['keys'],2.6)","verb(bus['keys'],4.2)"); exec(m)
i,j=int(b(20.66)*SR),int((F(21,9)-.30)*SR); M[int(b(20.35)*SR):int(b(20.6)*SR)]*=.15; j=int(b(20.6)*SR)
P=json.load(open('timeline.json'))['voice']; VJ=json.load(open('voice.json')); V=np.zeros(N); V2=np.zeros((N,2)); PAN={'k4':-.3,'k3':.3,'k1':-.2,'k0':0}
def shift(x,semi): # change of pitch, same length: overlapping grains
    r=2**(semi/12); g=int(.075*SR); h=g//4; w=np.hanning(g); y=np.zeros(len(x)+g); q=np.arange(g)*r
    for s in range(0,len(x)-g,h):
        k=np.arange(-h//2,h//2,16); seg=np.interp(s+q,np.arange(len(x)),x,right=0); 
        if s>0: # line the grain up with what is already there
            ref=y[s:s+g-h]; best=max(range(0,h,24),key=lambda d:float(np.dot(np.interp(s+d+q[:g-h:8],np.arange(len(x)),x,right=0),ref[::8]))); seg=np.interp(s+best+q,np.arange(len(x)),x,right=0)
        y[s:s+g]+=seg*w
    return y[:len(x)]*.5
for i,x in enumerate(P):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'voice/{i:02d}.mp3','-ar',str(SR),'-ac','1',O+'/cv.wav'],check=True); s=wavfile.read(O+'/cv.wav')[1].astype(float)/32768; k=VJ[i]['k']; s=np.pad(s,(0,int(.6*SR))); s=filt(s,75,'high'); nrm=lambda s,l: s/(np.sqrt((s[np.abs(s)>.02]**2).mean())+1e-9)*l; s=nrm(s,.17); j=int(b(x)*SR); n=min(len(s),N-j); p=PAN[k]
    if k!='k0':
        s+={'k3':.5,'k1':.35,'k4':.1}[k]*filt(s,200,'low'); s=np.tanh(s*1.2)*.85; V[j:j+n]+=s[:n]; V2[j:j+n,0]+=s[:n]*min(1,1-p); V2[j:j+n,1]+=s[:n]*min(1,1+p); continue
    # Demius: a quiet voice in front, a heavy one under it, and the ten behind them
    lo=shift(s,-5); de=shift(s,-12); front=np.tanh(filt(s,2,'high')*1.0)*.80; heavy=nrm(lo,.17)*.75+nrm(filt(de,420,'low'),.12)*.65; L=front+np.tanh(heavy*1.3)*.50; Rr=L.copy()
    for c,(sm,dl,g) in enumerate(((-7.1,.021,.20),(-4.8,.034,.18),(-2.2,.047,.15),(3.1,.058,.09),(5.0,.071,.07),(-9.0,.083,.17))): y=np.roll(shift(s,sm),int(dl*SR)); y[:int(dl*SR)]=0; (L.__iadd__(y*g*.8*(1.5 if c%2 else .5)),Rr.__iadd__(y*g*.8*(.5 if c%2 else 1.5)))
    V[j:j+n]+=(L+Rr)[:n]*.5; V2[j:j+n,0]+=L[:n]; V2[j:j+n,1]+=Rr[:n]; sb=filt(np.abs(s),9,'low')*np.sin(2*np.pi*37*np.arange(len(s))/SR); V2[j:j+n]+=(sb[:n]*2.0)[:,None]
V2=V2+.24*verb(V2,3.6,3400)*1.5
box=lambda a,w: uniform_filter1d(a,w,mode='constant')
a=np.abs(V); w=int(.09*SR); a=box(a,w); a=np.clip(a/.07,0,1); w=int(.25*SR); a=box(a,w)
M/=np.abs(M).max()/1.6; M=np.tanh(M*.95); full=M*.80; mix=full*(1-.62*a)[:,None]+V2*.95; mix=np.tanh(mix*1.05); mix/=np.abs(mix).max()/.93; e=env(N,.01,.8)[:,None]
for n,x in(('cmusic',full),('cvoice',V2),('cmix',mix)): wavfile.write(f'{O}/{n}.wav',SR,(np.clip(x*e,-1,1)*32767).astype(np.int16))
for i in range(0,67,2):
    s=slice(int(b(i)*SR),int(b(i+2)*SR)); rm=lambda x:20*np.log10(np.sqrt((x[s]**2).mean())+1e-6); print(i,'%.1f %.1f %.1f'%(rm(full),rm(V2),rm(mix)),end=' | ')
