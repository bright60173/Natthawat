# Score, sounds and voices of the quarrel: python3 music.py out_dir -> qmusic.wav, qvoice.wav, qmix.wav. Instruments from ../prologue and ../teaser. 140 BPM, 64 bars.
import json,re
src=open('../prologue/music.py').read(); te=open('../teaser/music.py').read()
exec(src[:src.index('b=lambda x:x*BAR')].replace('END=82.5','END=6583/60')); b=lambda x:x*BAR
F=lambda x,f: b(x)+f/60
exec(src[src.index("CH={'Dm'"):src.index("for x,c in((3,'Dm')")]); exec(src[src.index('def groove('):src.index("put('drums',b(23),boom(),.75)")])
exec(te[te.index('def clang('):te.index('# ---- 0-13')]); exec(te[te.index('def dong('):te.index("sweep(29.25")])
def tick(g=1): t=T(.09); return (np.sin(2*np.pi*2300*t)*np.exp(-t*90)+.6*filt(rng.normal(0,1,len(t)),3500,'high')*np.exp(-t*160))*g
def step(): t=T(.5); return filt(rng.normal(0,1,len(t)),(120,900),'band')*np.exp(-t*16)*1.4+np.sin(2*np.pi*70*t)*np.exp(-t*20)
def pad(ns,d,g): put('choir',b(d[0]),choir(ns,b(d[1]-d[0]),'u',.9,.7),g)
# ---- 0-16  words
t=T(b(16)); dr=saw(mf(26),t)+saw(mf(26)*1.005,t,1)+.6*saw(mf(33)*.998,t,2); put('bass',0,filt(dr,150,'low')*(.65+.35*np.sin(2*np.pi*t/7))*env(len(t),2.5,.08),.42)
w=filt(rng.normal(0,1,(int(b(16)*SR),2)),(180,900),'band')*env(int(b(16)*SR),2,.1)[:,None]; put('fx',0,w,.045)
put('drums',.05,boom(3),.4)
for x in(1.8,2.475,3.15,3.825): put('drums',b(x),taiko(),.36); put('keys',b(x),chime(50+int((x-1.8)*3)*2),.14)
pad([50,51,57],(5.0,7.0),.24); put('fx',b(5.1),rev(b(.4)),.2); put('drums',b(5.1),boom(2),.45); 
for i in range(14): put('fx',F(5.1,i*3.6),whoosh(.3),.12,np.sin(i*2))
pad([62,66,69],(7.6,10.0),.24); put('fx',b(8.05)-.4,rev(.4),.3); put('keys',b(8.05),chime(74),.35); put('keys',b(8.05),chime(81),.2); put('fx',b(8.05),zap(.5),.22)
pad([46,53,58,62],(10.4,13.1),.30); put('drums',b(11.8),boom(3),.7); [put('keys',b(11.8)+i*.07,chime(74+[0,3,7,10,12,15,19][i%7]),.08,np.sin(i*2)*.8) for i in range(16)]
pad([49,50,56],(13.3,15.6),.26); put('fx',b(14.1),crack(26,1.2),.28); put('drums',b(14.1),filt(boom(2),200,'low'),.5)
for x in(12.2,12.32,13.2,13.32,14.2,14.32,15.0,15.12,15.4,15.5): put('drums',b(x),filt(kick(),120,'low'),.55)
put('fx',b(15.1),rev(b(.78)),.4)
# ---- 16-35.5  the fight
for x,h,o in((16,1,0),(22,1,0),(28.8,1,0)):
    n={16:6,22:3,28.8:0}[x]; put('drums',b(x),boom(),.8); 
    if n: groove(x,n,h); stabs(x,n,.44); motif(x,n,0,.22)
groove(25,4,0); put('bass',b(25),braam(25,2),.4)
for k in range(4): put('choir',b(25+k),choir([[38,45,50],[39,46,51]][k%2],b(.95),'o',.05,.4,4),.42)
groove(29,7,1); stabs(29,7,.50); motif(29,7,12,.16); motif(29,7,0,.16)
sweep(17,0,.5); put('drums',F(17,6),kick(),.9); put('fx',F(17,6),whoosh(.4),.5); hitb(17,14,1); put('drums',F(17,14),boom(2.5),.9); put('fx',b(17.35),crack(40,.8),.7)
for i in range(26): put('drums',F(19.5,22+i*1.7),filt(taiko(),900,'low'),.20); 
put('fx',b(20.3),riser(b(.68)),.45); hitb(21,0,1); put('drums',b(21),boom(3),1); put('fx',b(21),glass(8,.2),.25); put('fx',b(21),crack(20,.4),.45)
put('fx',b(22.1),riser(b(.85)),.3); 
for i in range(6): put('fx',F(23,i*5),zap(.25),.38,(-1)**i*.5); put('drums',F(23,i*5),taiko(),.42)
put('fx',b(23.9),zap(1.0),.42); put('fx',b(24.3),zap(.7),.42); hitb(24.6,0,1); put('drums',b(24.6),boom(2.5),.85); put('fx',b(24.6),crack(34,.7),.6)
for i in range(16): put('fx',F(25.5,i*6),filt(zap(.12),3000,'low'),.12)
hitb(26.95,0,.8); put('fx',b(26.95),crack(22,.5),.4); put('fx',b(26.95),filt(rev(.6),2500,'low'),.2); put('keys',b(27.98),clang(92,1.2),.25); put('fx',b(28.05),crack(30,1.0),.4)
put('fx',b(28.9),riser(b(.84)),.5); 
for i in range(0,34): put('drums',F(29.75,i*6.4),taiko(),.26+.12*(i%3==0)); put('fx',F(29.75,i*6.4),crack(4,.06),.22,np.sin(i*2)*.7)
for i in range(0,34,3): put('fx',F(29.75,i*6.4)-.45,whoosh(.5),.20,np.sin(i))
for x in(30.2,30.9): put('drums',b(x),boom(2),.7); put('fx',b(x),crack(30,.7),.55)
put('fx',b(31.2),whoosh(.5),.5); hitb(31.55,0,.9); put('fx',b(31.55),filt(rng.normal(0,1,(int(1.2*SR),)),1500,'low')*np.exp(-T(1.2)*3),.35)
for i in range(7): hitb(32+i*.5,19,.95); put('drums',F(32+i*.5,19),kick(),.6); put('keys',F(32+i*.5,19),clang([78,74,84,72,76,82,70][i],1),.38); sweep(32+i*.5,19,.3,(-1)**i*.4)
# ---- 35.5-42  four endings
put('drums',b(35.5),boom(),.8)
for i,c in enumerate(([50,51,57,62],[53,57,62,65],[46,53,58,62],[45,49,52,57])): x=35.5+i*.7; put('choir',b(x),choir(c,b(.66),'a',.04,.3,4),.55); put('bass',b(x),braam(26+[0,3,-4,-1][i],1.4),.45); put('drums',b(x),taiko(),.8); put('drums',b(x)+B,taiko(),.5)
put('fx',b(36.5),riser(b(2.45)),.35); put('drums',b(39),boom(),1.0); put('fx',b(39),crack(30,.5),.5)
for i in range(24): put('drums',b(39)+i*B/2,taiko(),.40+.018*i)
for i in range(40): put('drums',b(40.5)+i*B/6.7,filt(clap(),600,'high'),.04+.008*i)
put('choir',b(39),choir([38,50,57,62,65,69],b(2.96),'a',1.2,.02,4),.62); put('fx',b(39),riser(b(2.97)),.75); put('fx',b(41.2),rev(b(.79)),.6); t=T(b(2.98)); put('bass',b(39),filt(saw(mf(26)*2**(t/t[-1]*7/12),t),500,'low')*env(len(t),.3,.01),.5)
# ---- 42-51  no time: one watch, one pair of shoes
put('fx',b(42),chime(38),.10)
for i in range(int((51-42.6)*BAR/1.0)+1): put('keys',b(42.6)+i*1.0,tick(),.20,.25*(-1)**i)
for i in range(13): x=b(42.5)+i*.5714; (put('fx',x,step(),.13+.02*i) if x<b(45.6) else None)
for i in range(7): put('fx',b(45.7)+i*.5714,step(),.32,.4-.1*i)
for i in range(4): put('fx',b(48)+i*.5714,step(),.34)
pad([38,45],(44.0,50.4),.14); put('choir',b(47.6),choir([62,63,69],b(2.6),'u',1.4,1.0,3),.09)
put('fx',b(50.75),filt(clap(),1800,'high'),.8); put('keys',b(50.75),chime(74),.30)
# ---- 51-54  the fight backwards
i0,i1=int(b(16)*SR),int(b(42)*SR)
# ---- 54-64
put('drums',b(54),boom(3),.75); put('keys',b(54),dong(50,5),.35); put('bass',b(54),filt(saw(mf(26),T(b(9.6)))*env(int(b(9.6)*SR),.3,3),140,'low'),.36)
for i in range(int(6.2*BAR)+1): put('keys',b(54)+i*1.0,tick(),.13,.25*(-1)**i)
for i in range(4): put('drums',b(56.1+i*.35),filt(kick(),120,'low'),.6)
put('fx',b(57.6),whoosh(.5),.3); put('fx',b(58.62),zap(.3),.35); put('keys',b(58.62),chime(81),.2); hitb(59.2,0,.8); put('fx',b(59.2),whoosh(.7),.5); put('fx',b(59.7),crack(26,.8),.22)
pad([50,57,62],(60.3,63.4),.26); put('choir',b(60.95),choir([38,50,57,62,65],b(2.0),'o',.6,1.4),.42); put('drums',b(60.95),boom(4),.7); put('bass',b(60.95),braam(26,3.2),.42)
for i in range(7): put('fx',b(61.05)+i*.5714,step(),.34-.04*i)
for x,m in((61,74),(61.5,69),(62,70),(62.5,65)): put('keys',b(x),bell(m,3),.20)
# ---- mix
m=src[src.index("bus['choir']+=.55"):src.index("gap=int(")].replace('((23,10),(40,4))','((16,6),(22,3),(25,4),(29,6))'); exec(m)
f=int(b(42)*SR); M[f:f+int(.012*SR)]*=np.linspace(1,0,int(.012*SR))[:,None]
# everything rings out only until he stops it: the tail of the fight is cut dead, what he does is laid on top
quiet=int(b(42.0)*SR)+int(.012*SR); q1=int(b(42.55)*SR); M[quiet:q1]*=0
R=M[i0:i1][::-1]; L=int(b(3)*SR); idx=(np.linspace(0,1,L)**1.15*(len(R)-1)); RR=np.stack([np.interp(idx,np.arange(len(R)),R[:,c]) for c in(0,1)],1); RR=filt(RR,7000,'low',2); a=int(b(51)*SR); M[a:a+L]+=RR*.75*np.linspace(.6,1,L)[:,None]; r=riser(b(3))[:L]; M[a:a+len(r)]+=r[:,None]*.12
# ---- voices, one file for each line
P=json.load(open('timeline.json'))['voice']; V=np.zeros(N); VERB=np.zeros((N,2))
PAN={'k5':-.25,'k4':.25,'k3':.2,'k2':-.2,'k1':0}
V2=np.zeros((N,2))
for i,x in enumerate(P):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'voice/{i:02d}.mp3','-ar',str(SR),'-ac','1',O+'/qv.wav'],check=True); s=wavfile.read(O+'/qv.wav')[1].astype(float)/32768; k=json.load(open('voice.json'))[i]['k']
    s=filt(s,75,'high'); s+={'k3':.5,'k1':.35,'k5':.2,'k4':.1,'k2':.0}[k]*filt(s,200,'low'); s/=np.sqrt((s[np.abs(s)>.02]**2).mean())/.17; s=np.tanh(s*1.2)*.85; j=int(b(x)*SR); n=min(len(s),N-j); V[j:j+n]+=s[:n]; p=PAN[k]; V2[j:j+n,0]+=s[:n]*min(1,1-p); V2[j:j+n,1]+=s[:n]*min(1,1+p)
    if k=='k5': d=int(.011*SR); V2[j+d:j+d+n,1]+=s[:max(0,min(n,N-j-d))]*.35
V2=V2+.16*verb(V2,2.4,3600)*1.5
a=np.abs(V); w=int(.09*SR); a=np.convolve(a,np.ones(w)/w,'same'); a=np.clip(a/.07,0,1); w=int(.25*SR); a=np.convolve(a,np.ones(w)/w,'same')
M/=np.abs(M).max()/1.6; M=np.tanh(M*.95); full=M*.80; mix=full*(1-.62*a)[:,None]+V2*.95; mix=np.tanh(mix*1.05); mix/=np.abs(mix).max()/.93; e=env(N,.01,.6)[:,None]
for n,x in(('qmusic',full),('qvoice',V2),('qmix',mix)): wavfile.write(f'{O}/{n}.wav',SR,(np.clip(x*e,-1,1)*32767).astype(np.int16))
for i in range(0,64,2):
    s=slice(int(b(i)*SR),int(b(i+2)*SR)); rm=lambda x:20*np.log10(np.sqrt((x[s]**2).mean())+1e-6); print(i,'%.1f %.1f %.1f'%(rm(full),rm(V2),rm(mix)))
