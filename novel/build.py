import json,re,html
def parse(fn):
    ch=[];cur=None
    for line in open(fn,encoding='utf-8').read().split('\n'):
        line=line.rstrip()
        if line.startswith('## '): cur={'t':line[3:].strip(),'p':'','x':[]}; ch.append(cur)
        elif line.startswith('@ ') and cur: cur['p']=line[2:].strip()
        elif line.strip() and cur: cur['x'].append(line.strip())
    return ch
import os
books=[]
meta=[('ภาคที่ 1','เปลวเพลิงไร้นาม','book1.txt'),('ภาคที่ 2','วันที่ฟ้าซ้อน','book2.txt'),('ภาคที่ 3','ผู้ทดสอบโลก','book3.txt')]
for n,(lab,name,fn) in enumerate(meta,1):
    books.append({'n':n,'label':lab,'name':name,'ch':parse(fn) if os.path.exists(fn) else []})
data=json.dumps(books,ensure_ascii=False)
tpl=open('tpl.html',encoding='utf-8').read()
open('novel.html','w',encoding='utf-8').write(tpl.replace('/*DATA*/[]',data))
print([len(b['ch']) for b in books], sum(len(' '.join(c['x'])) for b in books for c in b['ch']))
