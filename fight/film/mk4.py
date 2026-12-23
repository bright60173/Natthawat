# builds tour4.js: takes the shared set-up lines (light, sounds, helpers) out of tour1.js
s=open('tour1.js').read().split('\n')
def ln(k): 
    r=[l for l in s if l.strip().startswith(k)]; assert len(r)==1,(k,len(r)); return r[0]
key=ln('const key = new THREE'); cp=ln('const cp ='); crowd=ln('const crowdS'); wet=ln('const wet'); live=ln('{ for (const a of FILM.acts)')
put=ln('const put =')
head=open('tour4_head.js').read()
open('tour4.js','w').write(head.replace('//@CP',cp).replace('LOOKS.sil','LOOKS.night').replace('//@KEY',key.replace('ink','ink')).replace('//@SND',crowd+'\n'+wet+'\n'+put+'\n'+live))
