# Score, sounds and voices of the challenge for the second seat: python3 music.py out_dir -> rmusic.wav, rvoice.wav, rmix.wav. Instruments from ../prologue and ../teaser. 140 BPM, 76 bars.
import json,re
from scipy.ndimage import uniform_filter1d
src=open('../prologue/music.py').read(); te=open('../teaser/music.py').read()
exec(src[:src.index('b=lambda x:x*BAR')].replace('END=82.5','END=7818/60')); b=lambda x:x*BAR
F=lambda x,f: b(x)+f/60
exec(src[src.index("CH={'Dm'"):src.index("for x,c in((3,'Dm')")]); exec(src[src.index('def groove('):src.index("put('drums',b(23),boom(),.75)")])
exec(te[te.index('def clang('):te.index('# ---- 0-13')]); exec(te[te.index('def dong('):te.index("sweep(29.25")])
def tick(g=1): t=T(.09); return (np.sin(2*np.pi*2300*t)*np.exp(-t*90)+.6*filt(rng.normal(0,1,len(t)),3500,'high')*np.exp(-t*160))*g
def step(): t=T(.5); return filt(rng.normal(0,1,len(t)),(120,900),'band')*np.exp(-t*16)*1.4+np.sin(2*np.pi*70*t)*np.exp(-t*20)
def pad(ns,d,g): put('choir',b(d[0]),choir(ns,b(d[1]-d[0]),'u',.9,.7),g)
def suck(d=1.0): t=T(d); return filt(rng.normal(0,1,len(t)),(120,2200),'band')*np.exp((t-d)*4)*1.4+np.sin(2*np.pi*np.cumsum(260*2**(-t/d*2.6))/SR)*.5*np.exp((t-d)*2)
def drone(x0,x1,ms,g,cut=150,a=1.5,r=1.0): t=T(b(x1-x0)); put('bass',b(x0),filt(sum(saw(mf(m)*(1+c),t,rng.random()*6) for m in ms for c in(-.003,.004)),cut,'low')*(.75+.25*np.sin(2*np.pi*t/6.3))*env(len(t),a,r),g)
def dash(x,g=.3,p=0): put('fx',x-.06,whoosh(.22),g,p); put('keys',x,clang(88+int(rng.random()*8),.5),g*.35,p)
def die(x,g=.4): put('fx',x,filt(crack(16,.4),2600,'low'),g); put('drums',x,filt(kick(),160,'low'),g*1.2)
# ---- 0-7.6  a chair that is not his
drone(0,7.7,(26,33),.42); put('drums',.05,boom(3),.4)
for i in range(8): put('fx',.35+i*.57,step(),.30,.15)
pad([50,57,62],(1.4,3.0),.18); put('drums',b(2.8),boom(2.5),.55); put('keys',b(2.8),chime(74),.22); pad([62,66,69],(3.0,4.7),.16)
put('drums',b(4.75),boom(3),.6); put('bass',b(4.75),braam(25,2.4),.34); pad([49,50,56],(4.8,7.4),.24)
for x in(5.9,6.02,6.4,6.52,6.9,7.02): put('drums',b(x),filt(kick(),120,'low'),.55)
put('fx',b(7.33)-.5,rev(.5),.45); die(b(7.34),.8); dash(b(7.34),.6)
# ---- 7.6-14.3  light, and a hand
put('fx',b(7.75),riser(b(.84)),.5); put('drums',b(8.6),boom(),.95); put('bass',b(8.6),braam(26,2),.42); groove(8.6,2,1); stabs(8.6,2,.46)
for i in range(15): x=F(8.6,i*17); dash(x,.42,np.sin(i*2.4)*.7); die(x+.07,.42)
put('fx',b(11.1),riser(b(.78)),.4); pad([62,66,69,74],(11.1,11.9),.3); groove(11.9,2,1); stabs(11.9,2,.42)
for i in range(0,120,2): put('fx',F(11.9,i*1.18),zap(.12),.17,np.sin(i*2)*.8); put('drums',F(11.9,i*1.18),taiko(),.10)
put('fx',b(13.6),zap(1.1),.55); hitb(13.6,5,1); put('drums',F(13.6,5),boom(2.5),.9); put('choir',b(13.6),choir([50,57,62,66,69],b(.66),'a',.05,.3,5),.55)
# ---- 14.3-20  pillars, and the floor
put('drums',b(14.3),boom(),.7); groove(14.3,4,1); motif(14.3,4,0,.22); stabs(14.3,4,.40)
for i in range(3): x=F(14.3,26+i*44); die(x,.95); put('fx',x+.3,crack(44,1.3),.62,.4); dash(x-.05,.4,.5)
hitb(14.3,135,1); put('drums',F(14.3,135),boom(2),.8)
for i in range(5): x=F(14.3,26+88+12+50+12+i*17); dash(x,.4,np.sin(i*2)*.6); die(x+.07,.45)
for i in range(8): dash(F(17.55,i*9),.32,(-1)**i*.6)
put('fx',b(18.35)-.5,suck(.5),.4); die(b(18.35),1.2); put('drums',b(18.35),boom(4),1.15); put('bass',b(18.35),braam(25,3),.6); put('fx',b(18.4),crack(60,2.2),.6); put('fx',b(18.9),filt(rng.normal(0,1,int(b(1.1)*SR)),420,'low')*env(int(b(1.1)*SR),.8,.1),.5); put('choir',b(18.5),choir([38,39,45,50],b(1.45),'o',.6,.2,4),.45)
# ---- 20-27.4  stairs
put('fx',b(20),filt(rng.normal(0,1,int(b(.8)*SR)),(250,2600),'band')*env(int(b(.8)*SR),.05,.1),.3); hitb(20.75,0,.9); put('drums',b(20.75),boom(2),.7); hitb(20.95,0,.7); groove(21.2,3,1); stabs(21.2,3,.44); motif(21.2,3,12,.16)
for i in range(9): x=F(21.2,33+i*(b(2.7)*60-34)/9); hitb(0,x*60,.8); put('keys',x,clang([78,74,84,72,76,82,70,79,86][i],.9),.34); die(x,.35)
for i in range(18): put('fx',b(21.7)+i*.14,crack(5,.1),.30,-.3)
put('fx',b(23.9),whoosh(1.4),.6); put('bass',b(23.9),filt(saw(mf(38)*2**(-T(b(.8))/b(.8)),T(b(.8))),400,'low'),.4); put('choir',b(23.95),choir([50,51,57,63],b(.75),'a',.4,.1,4),.36)
for i in range(35): put('keys',b(24.75)+i*b(.55)/35,chime(74+[0,3,7,8,12,15,19][i%7]),.20,np.sin(i*2.1)*.8); put('fx',b(24.75)+i*b(.55)/35,zap(.08),.15,np.sin(i*2.1)*.8)
hitb(25.7,0,.8); put('fx',b(25.85),filt(rev(b(1.1)),1500,'low'),.6); put('choir',b(25.8),choir([37,38,44],b(1.25),'u',.3,.2,4),.4)
for i in range(24): put('drums',b(25.85)+i*b(1.1)/24,filt(taiko(),500,'low'),.16+.02*i)
die(F(27,5),1.0); put('drums',F(27,5),boom(2),.7)
# ---- 27.4-33  in the air
groove(27.4,1,1); put('fx',b(27.5),riser(b(1.24)),.6); 
for i in range(10): put('fx',b(27.5)+i*.2,crack(8,.2),.25,np.sin(i)*.7)
x=b(28.75); put('drums',x,boom(4),1.2); hitb(28.75,0,1.1); put('bass',x,braam(26,2.5),.6); put('fx',x,thunder(),.6); put('choir',x,choir([50,57,62,65,69,74],b(.93),'a',.03,.2,5),.62)
for i in range(24): put('drums',F(28.75,4+i*3.9),taiko(),.30); put('fx',F(28.75,4+i*3.9),zap(.1),.2,np.sin(i*2)*.6)
put('drums',b(29.7),boom(3),1.1); hitb(29.7,0,1); put('fx',b(29.7),thunder(),.6); put('drums',b(30.2),boom(),.6); groove(30.2,2,1); stabs(30.2,2,.5)
for i in range(1,23): x=F(30.2,i*9.5); dash(x,.44,(-1)**i*.7); put('drums',x,taiko(),.42); put('fx',x,crack(5,.06),.28)
put('fx',b(32.1),riser(b(.85)),.55)
# ---- 33-38  one line
drone(33.1,38,(26,33),.34,130,.4,.3); put('fx',b(33.75)-.5,rev(.5),.6); put('keys',b(33.75),clang(94,3),.7); put('drums',b(33.75),boom(3),.8); put('fx',b(33.75),whoosh(.5),.6); put('keys',b(33.8),chime(98),.2)
put('fx',b(35.25),filt(whoosh(.6),1200,'low'),.3); die(b(36.15),.6)
for i in range(4): x=b(36.6+i*.16); put('drums',x,taiko(),.9); put('drums',x,boom(1.4),.6); put('bass',x,braam(26+[0,3,1,6][i],1.2),.42); put('choir',x,choir([[62,66,69],[50,51,57],[49,56,61],[53,57,60]][i],b(1.38-i*.16),'aoua'[i],.03,.2,3),.36)
put('fx',b(37.1),riser(b(.89)),.5)
# ---- 38-46.5  anger, grief, acceptance, denial
put('drums',b(38),boom(),.9); groove(38,8,1); stabs(38,8,.50); motif(38,8,0,.24); motif(38,8,12,.14)
hitb(38.75,0,1.1); put('drums',b(38.75),boom(3),1.1); put('fx',b(38.75),crack(40,.9),.7)
for i in range(11): x=F(39.4,i*11); put('drums',x,taiko(),.62); put('fx',x,crack(7,.08),.42); put('drums',x,kick(),.5)
hitb(39.4,129,1); put('drums',F(39.4,129),boom(2),.9)
G0=b(39.4)*60+157
for i in range(9): put('fx',(G0+14+i*8)/60,whoosh(.25),.32,(-1)**i*.6)
put('fx',(G0+40)/60,zap(1.0),.5); hitb(0,G0+46,1)
for i in range(14): put('keys',(G0+48+i*2)/60,chime(69+[0,2,4,5,7,9,11][i%7]+12*(i>6)),.26,(-1)**i*.7)
GT=G0+104
for i in range(12): x=(GT+12+i*8.5)/60; put('fx',x-.05,whoosh(.2),.40,(-1)**i*.4); put('keys',x,clang(80+i%5,.5),.26); put('drums',x,taiko(),.46)
W0=GT+12+102; put('keys',(W0+30)/60,chime(86),.4)
for i in range(20): put('fx',(W0+36+i)/60,whoosh(.16),.2,np.sin(i*2)*.8)
WT=W0+62; n=int(168/60*SR); put('fx',WT/60,filt(rng.normal(0,1,n),(180,1500),'band')*(.7+.3*np.sin(np.arange(n)/SR*9))*env(n,.25,.6),.42); hitb(0,WT,1)
D1=WT+126; put('fx',D1/60,zap(.6),.5); put('fx',(D1+4)/60,glass(12,.4),.5); hitb(0,D1+4,.9)
Q0=D1+48
for i,d in enumerate((16,34,52,72)): x=(Q0+d)/60; put('drums',x,boom(2),.75+.1*i); put('drums',x,taiko(),1); put('bass',x,braam(26+[0,1,3,6][i],.9),.45); put('fx',x,crack(12+i*6,.3),.5)
hitb(0,Q0+92,1); put('fx',(Q0+92)/60,crack(40,1),.7)
# ---- 46.5-53.2  eight blows; the steps
H0=b(46.55)*60+34; put('fx',b(46.6),rev(.5),.5); put('drums',H0/60,boom(),.9); groove(H0/60/BAR,6,1); stabs(H0/60/BAR,6,.52); motif(H0/60/BAR,6,12,.18); motif(H0/60/BAR,6,0,.2)
for i in range(12): x=(H0+i*12.5)/60; dash(x,.5,np.sin(i*2.7)*.8); put('drums',x+.05,taiko(),.6); put('fx',x+.05,crack(8,.1),.4)
U0=H0+166; dt=(b(52.6)*60-U0-60)/13
for i in range(13): x=(U0+18+i*dt)/60; put('drums',x,taiko(),.72); put('keys',x,clang([78,70,84,72,76,82,70][i%7],.8),.34); put('fx',x,crack(8,.12),.4,np.sin(i*2)*.4)
x=(b(52.6)*60-32)/60; put('drums',x,boom(3),1.15); put('fx',x,crack(40,.9),.7); put('bass',x,braam(25,2.5),.6); hitb(53.1,0,.9)
# ---- 53.2-62.35  everything on
drone(53.2,55.3,(26,38),.36,220,.4,.02); put('choir',b(53.9),choir([50,57,62,66,69,74],b(1.4),'a',1.6,.02,5),.55); put('fx',b(53.9),riser(b(1.38)),.7)
for i in range(20): put('drums',b(54.05)+i*b(1.2)/20,taiko(),.22+.03*i)
x=b(55.3); put('drums',x,boom(4),1.25); put('fx',x,thunder(3),.8); put('bass',x,braam(26,3.5),.6); put('choir',x,choir([50,57,62,66,69,74,78],b(2.0),'a',.02,2,5),.80)
for i in range(4): x=F(55.3,19+i*10); hitb(0,x*60,1.0); put('fx',x,zap(.4),.4,(-1)**i*.5); put('drums',x,boom(1.5),.7)
pad([50,57,62,66,69,74],(56.8,60.7),.62); drone(56.8,60.7,(38,45),.34,300,1,.8); put('keys',b(57.4),bell(74,3),.2); put('keys',b(58.4),bell(78,3),.18); put('keys',b(59.4),bell(81,3),.18)
pad([49,50,56],(60.5,62.2),.34); put('fx',b(60.7),filt(rev(b(1.0)),1800,'low'),.5); put('drums',b(61.72),boom(2),.7); put('keys',b(61.72),chime(69),.25)
# ---- 62.35-67.7  off
x=b(62.35); put('fx',x,filt(clap(),1600,'high'),.9); put('drums',x+.03,boom(4),1.2)
for i in range(12): put('fx',x+.15+i*.055,filt(crack(4,.04),1400,'low'),.30,(-1)**i*.6)
for i in range(9): y=b(63.1)+i*b(.5)*1.0; (put('drums',y,filt(kick(),110,'low'),.62),put('drums',y+.2,filt(kick(),110,'low'),.42)) if y<b(67.4) else None
put('choir',b(63.4),choir([37,38,44],b(2.0),'u',1.6,.4,3),.22); put('fx',b(65.55)-.4,suck(.4),.4); put('drums',b(65.55),boom(3),.8); put('keys',b(65.56),chime(98),.16)
# ---- 67.7-76  the seat
drone(67.7,75.9,(26,33),.40,150,1,1.5); put('drums',b(67.75),boom(4),.8); pad([50,57,62],(67.9,71),.24)
for i in range(13): put('fx',b(69.6)+i*.57,step(),.24,-.2)
put('keys',b(71.2),chime(62),.30); put('keys',b(71.2),chime(63),.16); put('fx',b(71.3),filt(crack(20,1.2),4000,'low'),.25)
for x,m in((69,74),(69.5,69),(70,70),(70.5,65),(73.9,74),(74.2,69),(74.5,70)): put('keys',b(x),bell(m,3),.16)
put('drums',b(74.7),boom(4),.95); put('bass',b(74.7),braam(26,3.4),.55); put('keys',b(74.7),dong(38,6),.5); put('choir',b(74.7),choir([38,50,57,62,65,69],b(.7),'o',.03,1.5,5),.6)
# ---- mix
m=src[src.index("bus['choir']+=.55"):src.index("gap=int(")].replace('((23,10),(40,4))','((8.6,2),(11.9,2),(14.3,4),(21.2,3),(27.4,1),(30.2,2),(38,8),(46.9,6))'); exec(m)
q0,q1=int(b(62.35)*SR)-600,int(b(62.35)*SR); M[q0:q1]*=np.linspace(1,.2,q1-q0)[:,None]
# ---- voices, one file for each line
P=json.load(open('timeline.json'))['voice']; V=np.zeros(N); VERB=np.zeros((N,2))
PAN={'k4':.12,'k2':-.12}
V2=np.zeros((N,2))
for i,x in enumerate(P):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'voice/{i:02d}.mp3','-ar',str(SR),'-ac','1',O+'/rv.wav'],check=True); s=wavfile.read(O+'/rv.wav')[1].astype(float)/32768; k=json.load(open('voice.json'))[i]['k']
    s=filt(s,75,'high'); s+={'k3':.5,'k1':.35,'k5':.2,'k4':.1,'k2':.0}[k]*filt(s,200,'low'); s/=np.sqrt((s[np.abs(s)>.02]**2).mean())/.17; s=np.tanh(s*1.2)*.85; j=int(b(x)*SR); n=min(len(s),N-j); V[j:j+n]+=s[:n]; p=PAN[k]; V2[j:j+n,0]+=s[:n]*min(1,1-p); V2[j:j+n,1]+=s[:n]*min(1,1+p)
    if k=='k5': d=int(.011*SR); V2[j+d:j+d+n,1]+=s[:max(0,min(n,N-j-d))]*.35
V2=V2+.16*verb(V2,2.4,3600)*1.5
a=np.abs(V); w=int(.09*SR); a=uniform_filter1d(a,w,mode='constant'); a=np.clip(a/.07,0,1); w=int(.25*SR); a=uniform_filter1d(a,w,mode='constant')
M/=np.abs(M).max()/1.6; M=np.tanh(M*.95); full=M*.80; mix=full*(1-.62*a)[:,None]+V2*.95; mix=np.tanh(mix*1.05); mix/=np.abs(mix).max()/.93; e=env(N,.01,.6)[:,None]
for n,x in(('rmusic',full),('rvoice',V2),('rmix',mix)): wavfile.write(f'{O}/{n}.wav',SR,(np.clip(x*e,-1,1)*32767).astype(np.int16))
for i in range(0,76,2):
    s=slice(int(b(i)*SR),int(b(i+2)*SR)); rm=lambda x:20*np.log10(np.sqrt((x[s]**2).mean())+1e-6); print(i,'%.1f %.1f %.1f'%(rm(full),rm(V2),rm(mix)))
