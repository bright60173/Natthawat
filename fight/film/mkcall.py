# builds call.js (Demius calls his suns) out of castle.js and the other clips: python3 mkcall.py
R=lambda n: open(n).read().split('\n')
s1,pro,te,ca=R('sun1.js'),R('pro.js'),open('tease_src.js').read(),open('castle.js').read()
line=lambda L,a: [x for x in L if a in x][0]
def cut(x,a,z): i=x.index(a); return x[i:x.index(z,i)]
def r(x,a,b): assert x.count(a)==1,(x.count(a),a); return x.replace(a,b)
o="'use strict';\n// Demius calls his four suns (episode 18). Built by mkcall.py from call_src.js, castle.js and the king clips; do not edit.\n// EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,call\nwindow.EPISODE = H => {\n  const BAR = 60 * 240 / 140, b = x => x * BAR, mk = q => Object.assign({}, L0, q);\n"
c=cut(ca,"  const L0 = {","    const D = new Act(")+"  }\n"
c=c.replace(" }), Q = SUNKIT","}), Q = SUNKIT")
c=r(c,"looks: { a: L0,","looks: { pr: Object.assign({}, L0, { sun: .7, hem: .05, back: .9, fog: [.006, .004, .012] }), v0: Object.assign({}, L0, { gs: [1.04, .92, .78], gh: [1.06, 1.02, .90], sa: 1.06, sun: 2.6, hem: .40, back: .3, fog: [.62, .50, .32] }), v1: Object.assign({}, L0, { gs: [.60, .70, 1.16], sun: 1.7, hem: .20, back: 1.7, fog: [.05, .08, .18] }), v2: Object.assign({}, L0, { gs: [.86, .94, .94], gh: [.98, 1.02, 1.0], sa: .55, sun: 1.5, hem: .42, back: .7, fog: [.20, .22, .23] }), v3: Object.assign({}, L0, { gs: [.98, .74, .70], gh: [1.10, .98, .80], sa: 1.12, sun: 2.6, hem: .26, back: .2, fog: [.50, .26, .16] }), hall: Object.assign({}, L0, { sun: 1.1, hem: .10, back: .5, ct: .44, fog: [.022, .010, .048] }), a: L0,")
c=r(c,"{ sun: .75, hem: .08, back: .9,","{ sun: .95, hem: .07, back: .8, key: .40, ct: .47, gs: [.80, .72, 1.04], sa: .98,")
c=r(c,"t => t > 200 ? 1 : 0","t => S3.visible ? 1 : 0")
o+=c
o+="  const { slow, stop, cam3, near, gate, hit, fade, ray, stoneM } = Q, GO = 0xffc24a, o3 = new THREE.Object3D();\n"
qk=open('mkquar.py').read(); a=qk.index('  const mkA = id =>'); o+=qk[a:qk.index('\\n"',a)]+"\n"
p=line(pro,"  const act = (id, x, z, f = 0, y = 0)"); o+="  const "+p[p.index("show = (a, t0, t1)"):]+"\n"
o+=cut(te,"  const to = (x, z, X, Z)","  // ---- the eight and the ten")+line(te.split('\n'),"const follow = (a, c, d")+"\n"+line(te.split('\n'),"const glow = (t0, t1, c, k, pf)")+"\n"+line(te.split('\n'),"const swarm = (g, m, N")+"\n"
o+=line(pro,"const cloakG = (() =>")+"\n"+line(s1,"const dial = (k = 1")+"\n"
e=cut('\n'.join(pro),"  const EY = ","  const T8 ="); e=r(e,"*nt*.8,nn)","*step(mod(floor(an/6.28318*8.+.5)+8.,8.)+.5,nt)*.8,nn)"); o+=e
o+="  { K.k(-1, P({ w: [-.18, .45, .78], h: [0, .97, 0] })); K.r(-1, 0, 0); K.show(true); K.sort(); K.update(-1, 0); K.rig.g.updateMatrixWorld(true); K.show(false); K.K.length = 0; K.R.length = 0; K.jx = null; }\n"
o+=open('call_src.js').read()
open('call.js','w').write(o)
