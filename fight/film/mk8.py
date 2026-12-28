# builds lb1.js (lower bracket, match 1): shared lines come out of tour1.js, tour1b.js, tour2_head.js and final_head.js
import re
T1=open('tour1.js').read().split('\n'); T1B=open('tour1b.js').read().split('\n'); T2=open('tour2_head.js').read().split('\n'); F=open('final_head.js').read().split('\n')
def one(L,k):
    r=[l for l in L if l.strip().startswith(k)]; assert len(r)==1,(k,len(r)); return r[0]
def rng(L,a,b):
    i=[n for n,l in enumerate(L) if l.strip().startswith(a)]; assert len(i)>=1,a; i=i[0]; j=[n for n,l in enumerate(L) if n>=i and l.strip().startswith(b)]; assert j,b; return L[i:j[0]+1]
cp=one(T1,'const cp =').replace('LOOKS.sil','LOOKS.night'); key=one(T1,'const key = new THREE'); crowd=one(T1,'const crowdS'); wet=one(T1,'const wet'); live=one(T1,'{ for (const a of FILM.acts)')
put=one(T1,'const put =').replace('PS.set(a, [x, z, y]);','PS.set(a, [x, z, y]); CUTS.push(t);'); assert 'CUTS.push' in put
dm=rng(T1,"dp('guard', { h: [0, .86, 0], r: [6, -38","dp('hurtH'"); dm=['const dp = (n, o, b = \'guard\') => D[n] = mkP(D[b] || base, o);']+dm
i0=[n for n,l in enumerate(T2) if 'W.lib = SW.lib = D;' in l][0]; isl=[]
for l in T2[i0+1:]:
    if l.strip().startswith('const AU4'): break
    isl.append(l)
isl=["const dp = (n, o, b = 'guard') => D[n] = mkP(D[b] || base, o);"]+isl
lu=one(T2,"lu('guard'")
pw=rng(T1B,'const sky = new','const blank = new')
a=[n for n,l in enumerate(F) if l.strip().startswith('const pan = ')][0]; b=[n for n,l in enumerate(F) if l.strip().startswith('const boom = ')][0]
camL=F[a:b]
def cut(k0,k1):
    i=[n for n,l in enumerate(F) if l.strip().startswith(k0)][0]; j=[n for n,l in enumerate(F) if n>i and l.strip().startswith(k1)][0]; return F[i:j]
tools=cut('const warp = ','// weight comes down')+cut('const SL = []','// ---- cameras that watch a point')+cut('// ---- cameras that watch a point','const RD = ')
post=cut('const near2 = ','};')
s=open('lb1_head.js').read()
for k,v in {'//@DM':dm,'//@IS':isl,'//@LU':[lu],'//@CP':[cp],'//@KEY':[key],'//@PW':pw,'//@SND':[crowd,wet,put,live],'//@CAM':camL,'//@TOOLS':tools,'//@POST':post}.items():
    assert s.count(k+'\n')==1,k; s=s.replace(k+'\n','\n'.join(v)+'\n')
open('lb1.js','w').write(s)
