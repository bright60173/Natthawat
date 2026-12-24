"""Fight choreography: shot(t) -> scene description. Characters move on twos (12 fps), camera and effects on ones."""
import json,os
from rig import *
D=os.path.dirname(os.path.abspath(__file__)); LN={x["id"]:x for x in json.load(open(D+"/lines.json"))}
AT=dict(l1=1.45,l2=4.95,l3=8.4,l4=12.4,l5=16.75,l6=22.1,l7=24.9,l8=28.4,l9=37.3,l10=46.4); END=53.5
# phrases: line, first word, last word, png name
PH=[("l1",0,1),("l1",2,2),("l1",3,3),("l2",0,1),("l3",0,1),("l4",0,0),("l4",1,1),("l5",0,0),("l5",1,2),("l6",0,0),("l7",0,0),("l7",1,1),("l8",0,0),("l8",1,1),("l8",2,3),("l9",0,1),("l9",2,2),("l9",3,3),("l9",4,4),("l9",5,5),("l10",0,0),("l10",1,1),("l10",2,3)]
SUB=[]
for i,(l,a,b) in enumerate(PH):
    w=LN[l]["words"]; s=AT[l]+w[a][1]; e=AT[l]+w[b][2]; nx=[AT[l]+w[c][1] for m,c,_ in PH if m==l and c>b]; SUB.append((max(0,s-.08),min([e+.5]+[n-.09 for n in nx]),f"s{i:02d}"," ".join(x[0] for x in w[a:b+1])))
CUT=[("clash",0),("over",1.4),("versus",3.2),("mface",4.9),("mhero",6.05),("eface",8.35),("ehero",9.75),("dash",12.25),("flurry",13.9),("stop",16.55),("flick",19.0),("fly",20.75),("call",22.0),("rain",23.5),("bend",24.75),("back",27.0),("chm",28.2),("che",29.1),("beamm",29.95),("beame",31.9),("strug",33.1),("blast",35.3),("night",37.1),("orbit",39.35),("faces",42.55),("bump",46.2),("last",49.9)]
sm=lambda a,b,x:(lambda k:k*k*(3-2*k))(min(1,max(0,(x-a)/(b-a))))
ez=lambda a,b,x:1-(1-min(1,max(0,(x-a)/(b-a))))**3
ein=lambda a,b,x:min(1,max(0,(x-a)/(b-a)))**3
lp=lambda a,b,k:np.array(a,float)*(1-k)+np.array(b,float)*k
def ch(pose,pos,yaw,ex=(1,.5,0),**kw): q=solve(pose,pos,yaw,**kw); q["ex"]=ex; return q
SUN=dict(env=0.,LC=(1.12,.97,.84),SC=(.50,.36,.54),RC=(1.5,.70,.35)); STORM=dict(env=1.,LC=(.98,.90,1.02),SC=(.36,.29,.48),RC=(.7,.6,1.3),vig=.45); NIGHT=dict(env=2.,LC=(.66,.74,1.0),SC=(.25,.26,.46),RC=(.5,.7,1.3),dmg=1.,crater=1.,L=(-.4,.7,.55))
OR=(1.9,.52,.08); BL=(.10,.55,1.9); WH=(1.6,1.7,1.9); P1=np.pi
def aim(q,b,tgt,k=1.,pole=(0,-1,0)):
    a=q['J'][b]; h=q['J'][b+2]; q['J'][b+1],q['J'][b+2]=ik(a,h+(np.array(tgt,float)-h)*k,.30,.29,np.array(pole,float)); return q
def flame(J,o,k,ln,r=.075,col=OR): # thrust out of a foot
    a=J[o+2]+(J[o+3]-J[o+2])*.2; d=nz(J[o+2]-J[o+1]); return (a+d*.05,a+d*ln*k,r,.012,col)
def pulse(t,a,d): return max(0.,1-(t-a)/d) if t>=a else 0.
def impact(s,t,a):
    f=int((t-a)*24+.5)
    if 0<=f<2: s["mode"]=1.
    elif 2<=f<4: s["mode"]=2.
    s["shake"]=max(s.get("shake",0),1.3*pulse(t,a,.55)); s["ab"]=.004+.07*pulse(t,a,.5); return f
def sparks(o,k,n,R,col,seed=0,r=.02):
    g=np.random.default_rng(seed); L=[]
    for i in range(n): d=nz(g.normal(size=3)); a=R*(.4+g.random()); L.append((o+d*a*k,o+d*(a*k+.35*(1-k)*a),r*(1-k)+.002,.002,col))
    return L
def scene(n,u,t,T):
    ts=np.floor(t*12)/12; us=max(0,ts-(t-u)); s=dict(SUN)
    if n=="clash":
        hit=.42; k=ein(0,hit,u); x=2.0-(2.0-.98)*k; h=1.25; pm=mix("windR","punR",sm(.15,.40,us)); sl=ez(hit,1.4,u)
        m=ch(pm,(-x,h,0),P1/2,(1,1,2),pitch=.25,t=ts,wind=1.2); e=ch(mix("windR","punR",sm(.15,.40,us)),(x,h,.0),-P1/2,(.9,.8,1),pitch=.25,t=ts,wind=1.2)
        s.update(STORM,chars=[m,e],AU=(1,1,.6,.6),ro=lp((.7,1.3,3.7),(-.6,1.6,3.05),ez(0,1.4,u)),ta=(0,2.15,0),roll=.12-.18*sl,foc=1.0,speed=1. if u<hit else .75*pulse(u,hit,1.),spc=(0,.12),wind=1.5,floatK=.3+sl*.8)
        kk=sm(hit-.12,hit,us); aim(m,7,(-.055,h+1.05,.12),kk); aim(e,7,(.055,h+1.05,.12),kk)
        if u>=hit:
            c=(m["J"][9]+e["J"][9])/2; v=u-hit; s.update(ring=[(c,(.3,.1,1),.15+3.2*ez(0,.9,v),.10+.25*v,tuple(np.array(WH)*pulse(v,0,.9))),(c,(1,.25,.3),.1+2.4*ez(0,.8,v),.08+.2*v,tuple(np.array(BL)*pulse(v,0,.8)))],seg=sparks(c,ez(0,.8,v),13,2.0,(1.8,1.3,.6),3)+[(c-V(0,.02,0),c+V(0,.02,0),.16+.03*np.sin(t*60),.16,WH)],radial=.12*pulse(v,0,.5)); impact(s,u,hit)
        s["txt"]=[("disc",.5,.045,1,0,min(1,u*5)*.9)]
        if u>.5: s["txt"]+=[("fx_pang",.5,.80,.9+.5*(1-ez(.5,.62,u)),.10,sm(.5,.56,u))]
    elif n=="over": # over Einstein's shoulder
        k=u/T; m=ch("cross",(0,0,-3.2),0,(.9,.9,0),t=ts,wind=.8); e=ch("calm",(.52,0,.55),P1,(.8,.2,0),t=ts,wind=.8)
        s.update(chars=[m,e],ro=lp((-.20,1.05,2.5),(.05,1.22,2.0),sm(0,1,k)),ta=(.02,1.05,-1.5),foc=1.35,wind=1.)
    elif n=="versus":
        k=ez(0,T,u); m=ch("guard",(-1.15,0,0),P1/2,(1,1,1),t=ts,wind=.8); e=ch("calm",(1.15,0,0),-P1/2,(.8,.3,0),t=ts,wind=.8)
        s.update(chars=[m,e],AU=(.7*sm(.3,.9,u),.7*sm(.3,.9,u),0,0),ro=lp((.5,.55,5.2),(0,.60,3.5),k),ta=(0,1.12,0),foc=1.05,wind=1.)
        s["txt"]=[("vs",.5,.60,1+1.6*(1-ez(.75,.92,u)),-.06,sm(.75,.8,u))]; s["shake"]=.7*pulse(u,.9,.35)
    elif n=="mface":
        k=ez(0,.35,u); m=ch("power",(0,0,0),0,(1,1,1),t=ts,wind=1.); s.update(chars=[m,None],AU=(.55*sm(.4,.7,u),0,sm(.45,.6,u),0),ro=lp((.9,1.0,1.6),(.17,1.30,.92-.10*u),k),ta=lp((0,1.2,0),(0,1.42,.08),k),foc=1.45,roll=-.08,speed=.8*(1-sm(.2,.6,u)),spc=(0,.05),wind=1.2,L=(-.5,.55,.6))
    elif n=="mhero":
        k=u/T; m=ch(mix("power","cross",ez(0,.3,us)),(0,0,0),0,(1,.8,3),t=ts,wind=1.4); rk=[];sg=[];ex=[]
        for i,(x,z,dl) in enumerate(((-1.5,-3.4,0),(1.5,-3.8,.15),(-2.9,-6,.3),(2.9,-6.4,.4),(0,-7,.55))):
            y=1.0+.5*max(0,u-dl)**2.2*2.1; rk.append(((x,y,z),(0,1,0),1.05)); sg.append(((x,y-1.0,z),(x,max(.05,y-3.1),z),.20,.05,OR)); ex.append(((x+.2*np.sin(i),.05,z),.55+.55*min(1.3,u),.75+.25*u))
        s.update(chars=[m,None],rk=rk,seg=sg,exp=ex,ro=lp((-.75,.32,2.5),(.45,.38,2.75),k),ta=lp((0,1.15,0),(0,1.45,0),k),foc=.95,wind=1.4,roll=.07-.10*k,shake=.10); s["txt"]=[("n_musk",.5+.9*(1-ez(.55,.8,u)),.245,1,-.045,sm(.55,.6,u))]
    elif n=="eface":
        k=ez(0,.35,u); op=.02+.75*sm(.55,.75,u); e=ch("calm",(0,0,0),0,(op,.4*sm(.5,.7,u),0),t=ts,wind=.7); s.update(chars=[None,e],AU=(0,.5*sm(.6,.9,u),0,sm(.6,.75,u)),ro=lp((-.8,1.9,1.5),(-.13,1.66,.92-.08*u),k),ta=lp((0,1.5,0),(0,1.665,.05),k),foc=1.45,roll=.07,speed=.8*(1-sm(.2,.6,u)),spCol=(.8,1.2,1.7),wind=.9,L=(.5,.6,.6))
    elif n=="ehero":
        k=u/T; e=ch(mix("calm","raise_",ez(.9,1.25,us)),(0,.12*sm(0,1,u),0),0,(.8,.4,0),t=ts,wind=1.1); s.update(chars=[None,e],env=.6,LC=(.95,.95,1.05),SC=(.38,.34,.58),RC=(.4,.9,1.8),AU=(0,.75,0,1),grid=.85*sm(.2,.8,u),lens=.6,lensC=(0,.9,0),floatK=.8*sm(0,2,u),ro=lp((.85,.40,2.6),(-.55,.55,2.9),k),ta=(0,1.20,0),foc=.95,wind=1.2,roll=-.06+.10*k)
        a=sm(.3,.7,u); s["txt"]=[("n_ein",.5-.9*(1-ez(.6,.85,u)),.245,1,.045,sm(.6,.65,u))]+[(f"f{i}",x+.02*np.sin(t*1.3+i),y+.03*k+.008*np.sin(t*2+i*2),z,r,a*.95,.6) for i,(x,y,z,r) in enumerate(((.24,.83,.62,.12),(.77,.90,.55,-.10),(.20,.60,.5,-.08),(.80,.67,.55,.10)))]
    elif n=="dash":
        go=.55; k=ein(go,T,u); d=ez(go,go+.25,us); m=ch(mix("skid","dash",d),(-3.5+0*k,.05*d,0),P1/2,(1,1,1 if us<go else 2),t=ts,wind=1.6); J=m["J"]; f=sm(.25,.5,u)*(1+1.2*sm(go,go+.1,u))
        sg=[flame(J,o,f*(1+.2*np.sin(t*50+o)),.75 if u>go else .35) for o in (10,14)]
        c=np.array((-3.5,1.0,0)); s.update(chars=[m,None],AU=(.5+.4*d,0,.7,0),seg=sg,ro=c+lp((1.5,-.3,2.0),(2.1,.10,1.05),ez(go,T,u)),ta=c+V(.15,-.1+.0*d,0),foc=1.05,roll=.05-.22*d,wind=2.,speed=.95*sm(go,go+.12,u),spc=(.10,.05),shake=.12+.25*d,exp=[((-3.9-1.4*u,.05,-.3+.5*i),.35+.5*u,.55+.5*u) for i in range(2)] if u<go+.35 else [])
        if u>go: s["txt"]=[("fx_fuu",.30,.82,1,.12,sm(go,go+.08,u))]
    elif n=="flurry":
        B=[(0,"punR","lean"),(.36,"punL","duck"),(.70,"punR","lean"),(1.0,"punL","duck"),(1.28,"punR","lean"),(1.54,"punL","duck"),(1.80,"upper","lean")]; i=max(j for j,b in enumerate(B) if b[0]<=us+1e-6); a,pm,pe=B[i]; q=B[i-1] if i else (0,"dash","calm"); k=ez(0,.17,us-a)
        if us>2.15: m_=mix("upper","windR",ez(2.15,2.35,us)); e_=mix("lean","calm",ez(2.15,2.4,us))
        else: m_=mix(q[1],pm,k); e_=mix(q[2],pe,k)
        ad=.03*i; m=ch(m_,(-.62+ad,0,0),P1/2,(1,1,2 if i%2 else 1),t=ts,wind=1.5); e=ch(e_,(.42+ad,0,0),-P1/2,(.55,.0,0),t=ts,wind=1.5); an=-.5+1.15*u/T*1.4; r=2.7-.35*np.sin(u*2)
        s.update(chars=[m,e],AU=(.55,.0,.4,0),ro=(r*np.sin(an),.95+.35*np.sin(u*1.7),r*np.cos(an)),ta=(0,1.12,0),foc=1.05,roll=.10*np.sin(u*3.),speed=.55*pulse(us,a,.3),wind=1.6,shake=.45*pulse(u,a,.2))
        h=m["J"][9 if pm!="punL" else 6]; o=m["J"][8 if pm!="punL" else 5]; dr=nz(h-o)
        if us<2.15: s.update(ring=[(h+dr*.1,dr,.08+.55*ez(0,.25,u-a),.06,tuple(np.array((1.6,.9,.4))*pulse(u,a,.28)))],seg=[(h-dr*.55,h+dr*.02,.01,.085,tuple(np.array(OR)*.8*pulse(u,a,.16)))])
        s["txt"]=[(("fx_tud","fx_wub","fx_chk")[i%3],(.24,.78,.26)[i%3],(.86,.80,.22)[i%3],.75,(.15,-.12,-.1)[i%3],pulse(u,a,.3)>0)] if us<2.15 else []
    elif n=="stop":
        fr=sm(.05,.35,u); pm=mix("windR","punR",min(1,us/.17)); ex=(1,1,2); m=ch(pm,(-.62,.06,0),P1/2,ex,t=16.6,wind=1.); w=sm(.9,2.3,us); an=-P1/2; e=ch(mix("calm","calm",0),(.62-.10*w,0,.0+.85*w),an-.55*w,(.6,.1,0),t=ts,wind=.3); st=np.abs(np.sin(us*7))*.10*(1 if .9<us<2.3 else 0); 
        for q in (10,11,12,13): e["J"][q]=e["J"][q]
        A=-.30-.75*sm(.2,2.45,u); r=lp(2.6,2.35,sm(0,2.4,u)); s.update(chars=[m,e],mode=2.+fr if u>.04 else 0,flash=.8*pulse(u,.0,.12),grid=1.1*fr,lens=.45*fr,lensC=(e["J"][0][0],1.0,e["J"][0][2]),floatK=.75,ro=(r*np.sin(A),1.25,r*np.cos(A)),ta=(.05,1.12,.30*w),foc=1.0,AU=(0,.35*fr,0,.8),wind=0.,RC=(.5,1.0,1.9),seg=[flame(m["J"],o,1,.4) for o in (10,14)])
        s["ring"]=[((.62,1.0,0),(0,1,0),.2+6*ez(0,.8,u),.25,tuple(np.array(BL)*pulse(u,0,.9)))]
        s["txt"]=[("clock",.5,.60,1+.05*u,-.12*us,.20*fr*(1-sm(2.1,2.45,u)),.5)]
    elif n=="flick":
        go=1.30; m=ch("punR",(-.62,.06,0),P1/2,(1,1,2),t=16.6,wind=1.); H_=m["J"][3]+m["HM"][:,2]*.16+m["HM"][:,1]*.05
        yw=np.arctan2(H_[0]-.55,H_[2]-.30); e=ch(mix("calm","flick",ez(.25,.6,us)),(.55,0,.30),yw+.05,(.7,.1,0 if us<go else 3),t=ts,wind=.2)
        for z in (9,): 
            tgt=H_+nz(V(.55,1.45,.30)-H_)*(.13+.05*sm(.7,1.2,us)-.10*sm(go-.02,go+.04,us)); a_=e["J"][7]; el,hn=ik(a_,a_+(tgt-a_)*ez(.25,.6,us)+(e["J"][9]-a_)*(1-ez(.25,.6,us)),.29,.29,V(.2,-1,.4)); e["J"][8],e["J"][9]=el,hn
        s.update(chars=[m,e],mode=3. if u<go else 0.,grid=1.1 if u<go else 0,lens=.4,lensC=(.4,1.,.6),floatK=.75,ro=lp((.55,1.35,2.45),(.35,1.42,2.0),sm(0,go,u)),ta=lp((.06,1.34,.1),(.04,1.38,.1),sm(0,go,u)),foc=1.25,AU=(0,.3,0,.8),wind=0.)
        if u>=go: v=u-go; c=H_; s.update(ring=[(c,(-1,.1,.6),.1+2.6*ez(0,.4,v),.12,WH),(c,(.4,.1,1),.05+1.9*ez(0,.4,v),.1,BL)],seg=sparks(c,ez(0,.4,v),12,1.4,BL,5),radial=.15,speed=1.,spc=(-.08,.1)); impact(s,u,go); s["txt"]=[("fx_piang",.5,.83,1+.4*(1-ez(0,.1,v)),.1,1)]
    elif n=="fly":
        k=ez(0,.95,u); m_="hit" if us<.45 else mix("hit","skid",ez(.45,.6,us)); y=.55*max(0,1-u/.5)*(1) if u<.5 else 0; pt=-.5*max(0,1-us/.45); x=-.8-4.6*k; m=ch(m_,(x,y,0),P1/2,(1,.6 if us<.5 else 1,2 if us<.5 else 1),pitch=pt,t=ts,wind=1.8)
        ex=[((x+.7+.55*i,.05,(-1)**i*.25),(.25+.18*i)*(1+.6*u),.55+.35*u+.05*i) for i in range(6) if u>.40 and x+.7+.55*i<-1.6]
        s.update(chars=[m,None],exp=ex,dmg=.35,ro=(x+1.7-.5*k,.62,2.5-.3*k),ta=(x+.15,.85,0),foc=1.0,roll=-.12*(1-k),speed=.9*(1-sm(.3,.8,u)),spc=(-.1,0),shake=.5*pulse(u,.42,.5)+.1,wind=1.8,seg=[((x+.2+.4*i,.05,z),(x+.9+.4*i,.05,z),.03,.01,OR) for i,z in ((0,.3),(1,-.3))] if u>.45 else [])
    elif n=="call":
        m=ch(mix("skid","raise_",ez(.15,.45,us)),(0,0,0),0,(1,1,2 if us>.35 else 1),t=ts,wind=1.4); g=np.random.default_rng(4); rk=[];sg=[]
        for i in range(12):
            a=(i/11-.5)*3.0+g.uniform(-.1,.1); z=-4.5-g.uniform(0,4); x=a*(1.0-.22*z*.5); y=-1.5+(5.2+g.uniform(-1,3.2))*ez(.25+.04*i,1.5+.04*i,u); d=V(x*.05,1,.25*sm(.9,1.5,u)); d=nz(d); rk.append(((x,y,z),d,.62)); sg.append((np.array((x,y,z))-d*.6,np.array((x,y,z))-d*2.0,.13,.02,OR))
        s.update(env=.5,dmg=.35,chars=[m,None],AU=(.7*sm(.2,.5,u),0,1,0),rk=rk,seg=sg,ro=lp((.55,.35,2.4),(-.25,.28,2.9),u/T),ta=(0,1.65,0),foc=.92,wind=1.4,shake=.15+.3*pulse(u,.4,.4),roll=.08); 
        if u>.45: s["txt"]=[("fx_krun",.5,.90,1,-.04,sm(.45,.55,u)*(1-sm(1.2,1.4,u)))]
    elif n=="rain":
        e=ch("calm",(0,0,0),P1,(.8,.3,0),t=ts,wind=1.2); g=np.random.default_rng(9); rk=[];sg=[]; k=u/T
        for i in range(12):
            o=V(g.uniform(-3.2,3.2),g.uniform(6,9.5),-9-g.uniform(0,3)); tg=V(g.uniform(-.7,.7),1.2,-.6); d=nz(tg-o); p=o+d*(6.4+3.6*k**1.4+g.uniform(0,1)); rk.append((p,d,.8)); sg.append((p-d*.8,p-d*2.8,.13,.02,OR))
        s.update(env=.5,chars=[None,e],rk=rk,seg=sg,ro=lp((.75,.75,2.0),(.45,.55,1.75),k),ta=(0,2.0,-1.8),foc=.88,roll=-.10,wind=1.5,speed=.35*k,spc=(0,.25),shake=.2*k)
    elif n=="bend":
        e=ch(mix("calm","palm",ez(.05,.35,us)),(0,.10*sm(.2,1,u),0),0,(.85,.8,0),t=ts,wind=1.3); g=np.random.default_rng(9); rk=[];sg=[]
        for i in range(11):
            ph=i/11*2*P1+g.uniform(-.2,.2); w=2.2*u+.5*u*u*.8; R=1.55+.45*g.random()+1.8*(1-ez(0,.7,u))+2.6*ein(1.75,2.25,u); inc=g.uniform(-.45,.45); f=lambda a:V(R*np.cos(a),.95+R*np.sin(a)*inc+.25*np.sin(a*2+i),R*np.sin(a)); p=f(ph+w); d=nz(f(ph+w+.03)-p); q=[f(ph+w-.16*j) for j in (1,3)]; rk.append((p,d,.36)); sg.append((p-d*.33,q[1] if False else f(ph+w-.55),.085,.012,OR))
        s.update(env=.7,LC=(.98,.96,1.05),SC=(.38,.34,.58),RC=(.4,.9,1.8),chars=[None,e],AU=(0,.8,0,1),rk=rk,seg=sg,grid=1.0*sm(0,.4,u),lens=1.,lensC=(0,1.1,0),floatK=.25,ro=lp((.9,.9,3.4),(-.8,1.55,3.1),u/T),ta=(0,1.22,0),foc=.92,roll=.10-.16*u/T,wind=1.5,shake=.12,ring=[((0,1.1,0),(.2,1,.25),(.5+2.6*((u*.9+j/3)%1)),.12,tuple(np.array(BL)*.35*(1-(u*.9+j/3)%1))) for j in range(3)])
        s["txt"]=[("fx_wing",.5,.905,1,.05,sm(.3,.4,u)*(1-sm(1.3,1.5,u)))]
    elif n=="back":
        hit=.42; m=ch("guard" if us<hit else "hit",(0,0 if us<hit else .5,0),0.35,(1.15,-.5,2),pitch=0 if us<hit else -.3,t=ts,wind=1.6); rk=[];sg=[];ex=[]; g=np.random.default_rng(3)
        for i in range(9):
            tg=V(g.uniform(-1.3,1.3),g.uniform(.2,2.0),-.6+g.uniform(-.9,.3)); o=tg+V((-1)**i*g.uniform(2.,4),g.uniform(1.,3.5),g.uniform(.5,2.)); a=hit+.035*i; 
            if u<a: d=nz(tg-o); p=o+(tg-o)*ein(-.4,a,u); rk.append((p,d,.5)); sg.append((p-d*.5,p-d*1.8,.11,.02,OR))
            else: ex.append((tg,.35+.95*ez(0,.4,u-a),(u-a)*1.05))
        s.update(env=.5,dmg=.5,chars=[m,None],rk=rk,seg=sg,exp=ex,AU=(.4,0,0,0),ro=(.5,.95,3.5-.4*u),ta=(0,1.15,0),foc=.95,roll=.1,wind=1.6,speed=.7*pulse(u,hit,.4)); 
        if u>=hit: impact(s,u,hit) if u<hit+.17 else None; s["shake"]=1.2*pulse(u,hit,.8); s["flash"]=.35*pulse(u,hit+.17,.2); s["txt"]=[("fx_tuum",.5,.84,1+.6*(1-ez(hit,hit+.1,u)),.06,1)]
    elif n=="chm":
        m=ch("power",(0,0,0),0,(1.05,1,2),t=ts,wind=1.8); s.update(STORM,dmg=.7,chars=[m,None],AU=(1.*sm(0,.2,u),0,1,0),floatK=1.2,ro=lp((-.5,.9,1.7),(-.28,1.22,1.12),ez(0,T,u)),ta=(0,1.40,0),foc=1.25,roll=.12,speed=.5,spc=(0,.08),wind=2.,shake=.35)
    elif n=="che":
        e=ch("power",(0,0,0),0,(.95,1,1),t=ts,wind=1.8); s.update(STORM,dmg=.4,chars=[None,e],AU=(0,1.,0,1),floatK=1.2,ro=lp((.5,.9,1.7),(.28,1.22,1.12),ez(0,T,u)),ta=(0,1.42,0),foc=1.25,roll=-.12,speed=.5,spCol=(.7,1.2,1.8),spc=(0,.08),wind=2.,shake=.35)
    elif n in("beamm","beame"):
        M_=n=="beamm"; go=.85 if M_ else .55; ps_=mix("windR" if M_ else "palm","beam",ez(go-.18,go,us)); q=ch(ps_,(0,0,0),0,(1.05,1,2 if us>go-.1 else 1),t=ts,wind=2.); h=(q["J"][6]+q["J"][9])/2+q["BM"][:,2]*.16; col=OR if M_ else BL; f=sm(go,go+.08,u); ck=sm(0,go,u)
        d=nz(V(-.42 if M_ else .42,.03,1)); sg=[(h,h+V(0,.001,0),.05+.13*ck+.02*np.sin(t*70),.05+.13*ck,col)]
        if f>0: sg+=[(h,h+d*4.*f,.17+.02*np.sin(t*55),.62,col),(h,h+d*4.*f,.10,.42,col)]
        s.update(STORM,dmg=.7 if M_ else .4,chars=[q,None] if M_ else [None,q],AU=(1,0,1,0) if M_ else (0,1,0,1),floatK=1.3,seg=sg+(sparks(h,(u*2.4)%1,8,1.1,col,int(u*2.4)) if not f else []),ro=lp((.62 if M_ else -.62,.85,2.45),(.42 if M_ else -.42,.95,2.2),u/T),ta=(0,1.18,.0),foc=1.0,roll=.10 if M_ else -.10,speed=.7*f,spc=(-.12 if M_ else .12,-.02),spCol=(1.8,1.2,.6) if M_ else (.7,1.2,1.8),wind=2.2,shake=.25+.6*pulse(u,go,.5),flash=.7*pulse(u,go,.10))
        if not M_: s["txt"]=[("emc2",.5,.80,.55+.55*ez(0,.4,u),-.05,sm(0,.15,u),.9)]
    elif n=="strug":
        push=.35*np.sin(u*3.3)*(1-sm(1.5,2.2,u)); g=1+1.3*sm(.3,2.2,u); m=ch("beam",(-1.75,0,0),P1/2,(1.05,1,2),t=ts,wind=2.2); e=ch("beam",(1.75,0,0),-P1/2,(1.05,1,2),t=ts,wind=2.2); c=V(push,1.22,0); hm=(m["J"][6]+m["J"][9])/2+V(.15,0,0); he=(e["J"][6]+e["J"][9])/2-V(.15,0,0)
        s.update(STORM,dmg=.7,chars=[m,e],AU=(.8,.8,1,1),floatK=1.5,seg=[(hm,c,.14,.24,OR),(he,c,.14,.24,BL),(c,c+V(0,.001,0),.20*g+.02*np.sin(t*70),.20*g,WH)]+sparks(c,(u*3)%1,12,1.9,WH,int(u*3)+40,.018),ring=[(c,(1,.1*j,.15),.3+2.6*((u*1.6+j/3)%1),.12,tuple(np.array(WH)*.9*(1-(u*1.6+j/3)%1))) for j in range(3)],ro=lp((-1.5,.65,4.6),(.9,.95,3.6),sm(0,T,u)),ta=(0,1.20,0),foc=.92,roll=.10*np.sin(u*2.),speed=.45,spc=(0,.06),wind=2.4,shake=.35+.5*u/T,radial=.05)
        if u>T-.17: f=int((u-T+.17)*24+.5); s["mode"]=2. if f<2 else 1.
    elif n=="blast":
        R=.3+5.5*ez(0,1.3,u); c=V(0,.6,-5); s.update(STORM,chars=[None,None],floatK=1.5,seg=[(c,c+V(0,.001,0),R*.62,R*.62,(1.5,1.2,1.1)),(c,c+V(0,9,0),R*.25*ez(.1,.5,u),R*.12,(.5,.9,1.9))],ring=[(c+V(0,-.45,0),(0,1,0),.5+9*ez(0,1.4,u),.6,OR),(c+V(0,1.,0),(.1,1,.12),.4+7*ez(.1,1.5,u),.35,BL),(c,(0,.05,1),.2+5.5*ez(.1,1.2,u),.25,WH)],exp=[(c+V(np.cos(a)*(R*.75),.0,np.sin(a)*R*.55),.45+.7*u,.12+.42*u) for a in np.arange(0,6.28,.7)],ro=(0,.9,3.6+.6*u),ta=(0,1.6,-3),foc=.95,shake=1.3*(1-.5*u),radial=.10,ab=.03,white=sm(1.05,1.55,u),flash=.9*pulse(u,0,.2))
        s["txt"]=[("fx_boom",.5,.82,1+.8*(1-ez(.15,.3,u)),-.05,sm(.15,.2,u)*(1-sm(1.1,1.5,u)))]
    elif n in("night","faces","bump","last"):
        b=0 if n in("night","faces") else ez(.75,1.1,us) if n=="bump" else 1.; lk=-.45 if n=="night" else 0
        def P_(a,b_,sg): 
            q=mix(a,b_,b); q["nr"]=np.array(q["nr"],float)
            if n=="night": q["nr"]=V(-.40-.04*np.sin(us*2),0,0)
            if n=="faces": q["nr"]=V(-.12+.22*sm(.6,.8,us),sg*.95*sm(.6,.9,us),0)
            if n=="last": q["nr"]=lp(q["nr"],V(-.42,0,0),sm(.5,1.,us))
            return q
        ll=dict(night=(.55+.4*np.sin(1.5*us)*0,0,1),faces=(.8,0,0 if us<.7 else 3),bump=(.8,.1,3),last=(.85,0,3))[n]; bl=.05 if (us%2.6)>2.45 else ll[0]; ex=(bl,ll[1],ll[2]); x=.52 if n in("night","faces") else .43
        m=ch(P_("sit","bumpL",1),(-x,0,0),.12,ex,t=ts,wind=.25); e=ch(P_("sit","bumpR",-1),(x,0,0),-.12,(ex[0]*.95,ex[1],ex[2]),t=ts,wind=.25)
        if b>0: # fists really meet
            mid=V(0,.74,.36)
            for q,ia,sg in ((m,4,-1),(e,7,1)):
                a_=q["J"][ia]; el,hn=ik(a_,q["J"][ia+2]*(1-b)+(mid+V(sg*.050,0,0))*b,.27,.26,V(sg*.6,-1,-.6)); q["J"][ia+1],q["J"][ia+2]=el,hn
        s.update(NIGHT,chars=[m,e],wind=.35,vig=.4,ink=1.9)
        if n=="night": s.update(ro=lp((0,2.6,3.4),(0,.62,2.75),sm(0,1.7,u)),ta=lp((0,.35,0),(0,1.05,0),sm(0,1.7,u)),foc=1.05,white=1-sm(0,.8,u),exp=[((sx*(1.6+.3*j),.05,-1.2-j*.8),.35,1.05+.1*u) for j,sx in ((0,-1),(1,1),(2,-1))]); s["txt"]=[("draw",.5,.80,1+.5*(1-ez(1.3,1.45,u)),-.05,sm(1.3,1.36,u)*(1-sm(2.05,2.25,u)))]
        if n=="faces": s.update(ro=lp((-.25,.98,1.9),(.2,.98,1.65),u/T),ta=(0,.84,0),foc=1.1)
        if n=="bump":
            hit=1.05; cu=u<2.0; s.update(ro=lp((.15,.86,1.25),(.0,.86,1.1),u/2) if cu else lp((0,.95,2.3),(0,1.1,2.9),sm(2.0,T,u)),ta=(0,.80,0) if cu else (0,.98,0),foc=1.15 if cu else 1.0); v=u-hit
            if v>0: s.update(ring=[((0,.76,.42),(0,0,1),.05+1.5*ez(0,.6,v),.07,tuple(np.array((1.7,1.2,.6))*pulse(v,0,.7)))],seg=sparks(V(0,.76,.42),ez(0,.6,v),12,.8,(1.7,1.1,.5),8,.012) if v<.6 else [],shake=.5*pulse(v,0,.25))
        if n=="last":
            k=sm(0,2.5,u); z=-7; y=-1.+ein(.2,4.2,u)*16; p=V(1.6-.3*k,y,z); s.update(ro=lp((0,1.1,2.9),(0,.8,3.5),k),ta=lp((0,.98,0),(0,1.55,0),k),foc=1.0,rk=[(p,(0,1,0),.55)],seg=[(p-V(0,.5,0),p-V(0,1.9,0),.12,.02,OR)],fade=1-sm(3.1,3.55,u)); s["txt"]=[("team",.5,.76,1+.12*(1-ez(.6,.9,u)),0,sm(.6,.8,u))]
    elif n=="orbit":
        k=u/T; p=lp((-.45,8.05,.2),(.30,8.25,-.1),k); d=V(.15,-1,.35); s.update(NIGHT,chars=[None,None],dmg=0,crater=0,rk=[(p,d,-.62)],ro=(0,5.6,2.0),ta=(0,8.05,0),foc=1.1,roll=.12-.1*k,L=(-.6,.5,.7),LC=(1.05,1.02,1.0),SC=(.32,.33,.55),ring=[(p+nz(d)*(.35+2.4*((u*.8+j/3)%1)),d,.08+.85*((u*.8+j/3)%1),.05,tuple(np.array(BL)*(1-(u*.8+j/3)%1))) for j in range(3)] if u>.9 else [])
        s["txt"]=[("emc_r",.5,.255,1,0,sm(1.35,1.6,u))] if u>1.3 else []
    return s
def shot(t):
    i=max(j for j,x in enumerate(CUT) if x[1]<=t+1e-6); n,a=CUT[i]; T=(CUT[i+1][1] if i+1<len(CUT) else END)-a; s=scene(n,t-a,t,T); tx=list(s.get("txt",[]))
    for a_,b_,f,_ in SUB:
        if a_<=t<b_:
            k=ez(a_,a_+.13,t); y=.345
            if n in("bump",): y=.30
            if n=="last": y=.255
            if n=="orbit": y=.345
            if n in("mhero","ehero"): y=.36
            tx.append((f,.5,y,.86+.14*k,0,k))
    s["txt"]=tx[-6:]; return s
