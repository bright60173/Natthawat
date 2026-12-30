# Score of the teaser: python3 music.py out_dir -> tmusic.wav, tvoice.wav, tmix.wav. Same instruments as ../prologue/music.py, 140 BPM, D minor, 70 bars.
import json
src=open('../prologue/music.py').read(); exec(src[:src.index('b=lambda x:x*BAR')].replace('END=82.5','END=120'))
b=lambda x:x*BAR
F=lambda x,f: b(x)+f/60
exec(src[src.index("CH={'Dm'"):src.index("for x,c in((3,'Dm')")]); exec(src[src.index('def groove('):src.index("put('drums',b(23),boom(),.75)")])
def clang(m=84,d=1.6): t=T(d); return (sum(np.sin(2*np.pi*mf(m)*k*t+k)*np.exp(-t*(3+k*1.3))/k**.6 for k in(1,1.47,2.09,2.56,3.39,4.1))*.35+filt(rng.normal(0,1,len(t)),3000,'high')*np.exp(-t*60)*.8)*env(len(t),.001,.2)
def glass(n=14,d=.6):
    y=np.zeros(int((d+1.2)*SR))
    for i in range(n): a=int(rng.random()**1.7*d*SR); x=T(.9); f=rng.uniform(2200,6200); q=np.sin(2*np.pi*f*x)*np.exp(-x*rng.uniform(7,22)); y[a:a+len(q)]+=q*rng.uniform(.1,.3)
    return y
def thunder(d=2.6): t=T(d); return np.tanh(filt(rng.normal(0,1,len(t)),900,'low')*(np.exp(-t*2.2)*2.5+np.exp(-((t-.5)/.2)**2)))+filt(rng.normal(0,1,len(t)),(1500,7000),'band')*np.exp(-t*34)*1.2
def zap(d=.35): t=T(d); return np.tanh(filt(rng.normal(0,1,len(t)),(900,6500),'band')*(np.sin(2*np.pi*61*t)>0)*np.exp(-t*9)*1.6)
def hitb(x,f=0,g=.6): put('drums',F(x,f),taiko(),g); put('fx',F(x,f),crack(6,.06),g*.5)
def sweep(x,f=0,g=.24,p=0): put('fx',F(x,f)-.2,whoosh(.4),g,p)
# ---- 0-13  eight, then ten
t=T(b(13)); dr=saw(mf(26),t)+saw(mf(26)*1.005,t,1)+.6*saw(mf(33)*.998,t,2); put('bass',0,filt(dr,170,'low')*(.65+.35*np.sin(2*np.pi*t/7))*env(len(t),2.5,.15),.42)
w=filt(rng.normal(0,1,(int(b(12.8)*SR),2)),(180,900),'band')*env(int(b(12.8)*SR),1.5,.3)[:,None]; put('fx',0,w,.05)
put('drums',.05,boom(3),.45)
for x,m in((.25,74),(.75,69),(1.25,70),(1.75,65)): put('keys',b(x),bell(m),.20)
for i in range(4):
    C=2+i*.5; put('fx',F(C,15)-.24,rev(.24),.35); hitb(C,15,.95); put('drums',F(C,15),kick(),.7); put('keys',F(C,15),clang(80+[0,3,-4,7][i]),.42); put('bass',F(C,15),braam(26+[0,1,3,6][i],.7),.4)
for x,m in((4,62),(4.5,65),(5,64),(5.5,57)): put('keys',b(x),bell(m),.18)
put('choir',b(4),choir(CH['Gm'],b(2),'u',.8,.8),.24)
put('fx',b(5.6),rev(b(.9)),.45); put('drums',b(6.5),boom(4),.95); put('fx',b(6.5),crack(40,1.1),.7); put('fx',b(6.5),thunder(),.35); put('bass',b(6.5),braam(25,3),.42)
put('choir',b(6.5),choir([38,50,51,57],b(2.3),'o',.5,.6),.32)
for i in range(5): put('drums',b(7.25+i*.25),boom(1.2),.34); put('keys',b(7.25+i*.25),chime(62-[0,1,5,8,12][i]),.22)
put('choir',b(9),choir([38,45,50,51],b(3.5),'u',1.5,.3),.40)
for x in(9,9.5,10,10.5): put('drums',b(x),taiko(),.42)
for i in range(10): put('drums',b(11+i*.1),taiko(),.34+.035*i); put('bass',b(11+i*.1),braam(26+[0,0,1,1,3,3,5,5,6,7][i],.6),.12+.016*i); put('keys',b(11+i*.1),chime(50+i*2),.12,(i-4.5)/6)
put('fx',b(11),riser(b(1.8)),.46); put('fx',b(12),rev(b(.8)),.42)
for i in range(12): put('drums',b(12.05+i/16),filt(clap(),600,'high'),.06+.02*i)
# ---- 13-19 sky
put('drums',b(13),boom(),.85); put('bass',b(13),braam(26,2),.42); groove(13,6,1); motif(13,6); stabs(13,6,.44)
for f in((13.5,0),(14,4),(14.25,9),(14.5,9),(14.75,9)): put('fx',F(*f),thunder(1.4),.42); put('fx',F(*f),zap(),.35)
put('fx',b(15),riser(b(.5)),.35); hitb(15.5,9,.95); put('drums',F(15.5,9),boom(2),.6); put('keys',b(16.5),clang(86),.6); hitb(16.5,0,.8)
for i in range(8): put('fx',F(16.5,8+i*5),zap(.12),.16)
put('fx',b(17.4),rev(b(.85)),.5); put('drums',b(18.25),boom(3),1.0); put('fx',b(18.25),thunder(3.2),.95); put('fx',b(18.25),zap(.6),.6)
# ---- 19-25 dream: a music box that is slightly wrong
WB=[(0,81),(.66,80),(1.33,77),(2,76),(2.66,73),(3.33,74)]; WC=[(0,77),(.66,76),(1.33,74),(2,73),(2.66,69),(3.33,68)]
for k in range(6):
    for q,m in(WB if k%2==0 else WC): put('keys',b(19+k)+q*B,bell(m,1.6),.24,.4*np.sin(q*3)); put('keys',b(19+k)+q*B+.01,chime(m-12.18),.07,-.4*np.sin(q*3))
    c=[[50,57,62,65],[49,56,61,64]][k%2]; put('choir',b(19+k),choir(c,b(.95),'u' if k%2 else 'o',.08,.4,3),.36)
    if k!=3:
        put('bass',b(19+k),e808([38,37][k%2],B*2.2),.60); put('drums',b(19+k),kick(),.7); put('drums',b(19+k)+2*B,clap(),.5); put('drums',b(19+k)+2.75*B,kick(),.6)
        for j in range(12): put('drums',b(19+k)+j*B/3,hat(),.13 if j%3 else .2,.3*np.sin(j))
for i in range(6): put('fx',b(19.15+i*.125),glass(3,.05),.4,(i-2.5)/3)
put('fx',b(20.5)-.25,whoosh(.7),.55)
for i in range(6): put('fx',F(20.5,6+i/6*26),crack(8,.10),.45,(i-2.5)/3); put('drums',F(20.5,6+i/6*26),taiko(),.36)
put('fx',b(21.1),rev(b(1.1)),.32); put('keys',b(23),clang(83),.42); hitb(23,0,.85); put('fx',b(23),crack(26,.5),.45)
for x in(23.75,24.0,24.25): put('drums',b(x),filt(kick(),120,'low'),.6)
put('keys',b(24.55),clang(90,2.4),.34); put('choir',b(24.5),choir([74,75,81],b(.4),'u',.05,.3,3),.24)
# ---- 25-31 fire
put('drums',b(25),boom(),.6); groove(25,6,1,roll=True); stabs(25,6,.40)
for k in range(6): put('bass',b(25+k),braam(26+[0,0,3,1,0,1][k],1.6),.40); [put('drums',b(25+k)+q*B,taiko(),.42) for q in(0,.5,1.5,2.5,3.25,3.5)]
put('fx',b(25.1),riser(b(.45)),.3); hitb(25.55,0,1); put('drums',b(25.55),boom(3),.95); put('fx',b(25.55),crack(30,.7),.6)
for i in range(9): put('fx',F(26,4+i*5),whoosh(.3),.26,(4-i)/6); put('drums',F(26,4+i*5),taiko(),.24)
put('fx',b(27.2),rev(b(.8)),.42); put('keys',b(28),clang(76),.6); hitb(28,0,1); put('drums',b(28),boom(2),.7)
def dong(m=38,d=6): t=T(d); return sum(np.sin(2*np.pi*mf(m)*k*t)*np.exp(-t*r)*g for k,r,g in((.5,.35,.6),(1,.5,1),(1.19,.7,.6),(1.5,.9,.4),(2,.8,.7),(2.74,1.6,.4),(3,2,.3),(4.07,2.6,.25)))*env(len(t),.002,.5)*.4
sweep(29.25,-6,.6); put('keys',b(29.25),dong(),.95); hitb(29.25,0,1); put('drums',b(29.25),boom(4),.95); put('fx',b(29.8),riser(b(1.15)),.55)
# ---- 31-37 wood
put('drums',b(31),boom(),.7); groove(31,6,0); motif(31,6,-12,.30); 
for k in range(6): put('choir',b(31+k),choir([[38,45,50],[39,46,51]][k%2],b(.95),'o',.05,.4,4),.44)
for x in(31.5,32.05,32.3,36.0,36.1): put('fx',b(x),crack(26,.55),.5); put('fx',b(x),whoosh(.6),.3)
for i in range(12): put('drums',F(33,14+i*BAR*60/12*.98),taiko(),.40+.03*i); put('fx',F(33,14+i*BAR*60/12*.98),crack(3,.03),.4,(-1)**i*.4)
put('fx',b(34.3),riser(b(.95)),.5); hitb(35.25,0,1); put('drums',b(35.25),boom(3),1); put('fx',b(35.25),glass(10,.3),.3); put('choir',b(35.75),choir([62,63,69],b(1.2),'u',.3,.3,3),.2)
# ---- 37-43 steel
put('drums',b(37),boom(),.7); groove(37,6,1); motif(37,6,12,.18); motif(37,6,0,.16); stabs(37,6,.50)
for i in range(22): put('keys',F(37.5,i*2.2),clang(88+(i*5)%12,.7),.075,np.sin(i*2.1)*.8)
for i in range(26): put('fx',F(38.4,i*3),whoosh(.18),.24,np.sin(i*3)*.8); put('drums',F(38.55,i*2.8),filt(taiko(),900,'low'),.16)
for f in((38.75,0),(39.1,0),(39.4,0)): put('fx',F(*f),glass(22,.35),.75); hitb(*f,.6)
for f,m in(((40,6),88),((40.5,19),84),((40.92,19),81),((41.33,19),86)): put('keys',F(*f),clang(m),.5); hitb(*f,.8); put('fx',F(*f),glass(6,.1),.3)
put('fx',b(41.8),rev(b(.75)),.45); put('fx',b(42.55),whoosh(.7),.8)
# ---- 43-48 the suns
put('drums',b(43),boom(),.9); groove(43,5,1); motif(43,5,0,.22); stabs(43,5,.62)
for k in range(5): put('bass',b(43+k),braam(26+[0,3,5,6,8][k],1.6),.42); put('drums',b(43+k),boom(1.4),.4); sweep(43+k,0,.3); put('fx',b(43+k),crack(8,.1),.2); put('choir',b(43+k),choir([62,65,69,74],b(.45),'a',.02,.5,3),.22)
put('fx',b(47),riser(b(.97)),.45)
# ---- 48-54 silence
put('drums',b(48),boom(4),.8); t=T(b(6)); lo=saw(mf(26),t)+saw(mf(26)*1.004,t,1); put('bass',b(48),filt(lo,130,'low')*env(len(t),1.0,.3),.42)
for x,m in((48.5,74),(49,69),(49.5,70),(50,65),(52.6,67),(53,69)): put('keys',b(x),bell(m,3),.17)
for x in(49.25,49.41,50.25,50.41,51.25,51.41,52.0,52.12,52.5,52.62,53,53.12): put('drums',b(x),filt(kick(),120,'low'),.62)
put('choir',b(50.4),choir([50,57,62],b(2.6),'u',1.2,.6),.26); put('choir',b(52.6),choir([50,57,62,65,69],b(1.3),'o',.8,.1),.44)
put('fx',b(52.5),riser(b(1.47)),.50); put('keys',b(53.45),clang(93,2),.3)
for i in range(8): put('drums',b(53.45+i/16),filt(clap(),600,'high'),.10+.04*i)
# ---- 54-62 together
put('drums',b(54),boom(),1.0); put('fx',b(54),crack(20,.3),.4); groove(54,5,1); motif(54,5,12,.20); motif(54,5,0,.22); stabs(54,5,.66)
for k in range(5): put('bass',b(54+k),braam(38+[0,-4,-7,-5,0][k],1.5),.22); put('choir',b(54+k),choir([[74,77,81],[70,74,77],[67,70,74],[69,73,76],[74,77,81]][k],b(.9),'a',.05,.3,3),.26)
for i in range(4): put('fx',b(55.5+i)-.3,rev(.3),.4); hitb(55.5+i,0,1); put('drums',b(55.5+i),boom(1.4),.6); put('keys',b(55.5+i),clang(80+[0,3,5,8][i]),.45)
put('drums',b(59),boom(3),.9); put('bass',b(59),braam(26,2.4),.6); put('choir',b(59),choir([38,50,51,57,63],b(.9),'a',.02,.4),.5)
for i in range(16): put('drums',b(60)+i*B/2*(1-i*.012),taiko(),.34+.03*i)
for i in range(24): put('drums',b(61+i/25),filt(clap(),600,'high'),.05+.016*i)
put('fx',b(60),riser(b(1.98)),.66); put('choir',b(60),choir([50,57,62,65,69,74],b(1.95),'a',1.2,.04),.55); put('fx',b(61.2),rev(b(.79)),.5)
# ---- 63-70 the eye
t=T(b(5)); lo=saw(mf(14),t)+saw(mf(14)*1.007,t,1)+.5*saw(mf(26)*.997,t,2); put('bass',b(63),filt(lo,140,'low')*env(len(t),1,2),.62); put('choir',b(63.5),choir([38,39,45],b(3),'u',1.6,.5,5),.42); put('choir',b(64.2),choir([74,75,81],b(2),'u',1.6,.5,3),.10)
for x in(63.5,63.66,64.5,64.66,65.25,65.41,66.2,66.32): put('drums',b(x),filt(kick(),110,'low'),.62)
put('drums',b(65.25),boom(3),.6); put('fx',b(65.25),chime(39),.25); put('fx',b(66),rev(b(1)),.42)
put('drums',b(67),boom(4),1.0); put('bass',b(67),braam(26,3.2),.6); put('choir',b(67),choir([38,50,57,62,65],.25,'a',.01,2),.6); put('keys',b(67.05),bell(74,3),.2)
# ---- mix
m=src[src.index("bus['choir']+=.55"):src.index("gap=int(")].replace('((23,10),(40,4))','((13,6),(25,6),(31,6),(37,6),(43,5),(54,5))'); exec(m)
for x0,x1 in((12.8,13),(42.93,43.0),(62,63)): i,j=int(b(x0)*SR),int(b(x1)*SR); M[i:j]*=(np.exp(-np.arange(j-i)/SR*(14 if x0<60 else 3.2)))[:,None]
exec(src[src.index('# ---- voice, laid on the bars'):src.index("for n,x in(('music',full)")].replace("O+'/v.wav'","O+'/tv.wav'"))
for n,x in(('tmusic',full),('tvoice',V2),('tmix',mix)): wavfile.write(f'{O}/{n}.wav',SR,(np.clip(x*e,-1,1)*32767).astype(np.int16))
for i in range(0,70,2):
    s=slice(int(b(i)*SR),int(b(i+2)*SR)); rm=lambda x:20*np.log10(np.sqrt((x[s]**2).mean())+1e-6); print(i,'%.1f %.1f %.1f'%(rm(full),rm(V2),rm(mix)),end=' | ')
