# builds tease.js out of pro.js (the world), toursheet.js (what each fighter carries) and tease_src.js (the teaser): python3 mktease.py
p=open('pro.js').read(); t=open('toursheet.js').read(); s=open('tease_src.js').read()
cut=lambda x,a,z: x[x.index(a):x.index(z)]
def r(x,a,b): assert x.count(a)==1,(x.count(a),a); return x.replace(a,b)
w=p[:p.index('  // ==== 0-6.1')]; w=r(w,"// The prologue: nine pillars","// Teaser: eight against ten. Built by mktease.py, do not edit. The world comes from the prologue: nine pillars"); w=r(w,'EP=cine,kazechar,asurachar,tourchar,kingchar,arena,flow2,kingfx,sunkit,pro.','EP=cine,kazechar,asurachar,tourchar,kingchar,arena,flow2,kingfx,sunkit,kingsheet,tease.')
w=r(w,"omen: mk({","storm: mk({ sun: 1.3, hem: .26, back: 1.7, key: .55, fog: [.12, .15, .24], gs: [.74, .82, 1.14], sa: 1.0, ct: .40 }), dream: mk({ sun: 1.5, hem: .34, back: 1.4, key: .6, fog: [.22, .08, .30], gs: [.92, .70, 1.14], gh: [1.06, .94, 1.06], sa: 1.18 }), lava: mk({ sun: .9, hem: .22, back: 1.2, key: .55, fog: [.24, .07, .03], gs: [1.0, .74, .72], gh: [1.1, .98, .86], sa: 1.14 }), forest: mk({ sun: 1.4, hem: .28, back: 1.2, key: .55, fog: [.05, .12, .07], gs: [.74, .96, .80], gh: [1.02, 1.04, .92], sa: 1.06 }), steel: mk({ sun: 1.5, hem: .30, back: 1.7, key: .55, fog: [.20, .26, .36], gs: [.80, .90, 1.10], sa: .84 }), ash: mk({ sun: .9, hem: .20, back: 1.2, key: .5, fog: [.10, .08, .10], gs: [.86, .80, .98], sa: .66 }), omen: mk({")
eye=cut(p,"  const EY =","  const T8 =")
a=t.index("  const CAST = window.SHEETCAST ?"); m=t.index(": [\n",a); z=t.index("\n  ];\n",m); heroes=t[m+2:z+4]
k=open('mkprok.py').read(); own=cut(k,"  HERO.push({ id: 'kala'","'''\ntail")
she="  // ---- what the sheets drew for each king and fighter\n  const S = H.S, SHE = (() => { const { SM, HOTM, ms, bell } = window.TOUR;\n"+cut(t,"  // hard-edged fire sheet","  const S = H.S")+cut(t,"  const S = H.S","  const CAST =").replace("const S = H.S, base","const base")+"  const HERO = "+heroes.lstrip()+"\n"+own+"  return { HERO, KC: window.SHEETCAST({ P, base, fire, tube, chain, R1, stone }) }; })();\n"
open('tease.js','w').write(w+she+eye+s)
