"""Announcer lines with ElevenLabs (cached): python3 voice.py <dir>. Writes <dir>/lines.json with word timings."""
import json,sys,os
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D+"/../../tools/hyperframes"); from voice import tts,dur
out=sys.argv[1]; os.makedirs(out,exist_ok=True); L=json.load(open(D+"/lines_src.json")); R=[]
for k,x in L.items():
    f=f"{out}/{k}.mp3"; c,s,e=tts(x,"TX3LPaxmHKxFdv7VOQHJ","eleven_v4",f)
    ws=[];cur=None;tag=False
    for ch,a,b in zip(c,s,e):
        if ch=="[": tag=True
        if tag:
            if ch=="]": tag=False
            continue
        if ch==" ": cur=None; continue
        if cur is None: cur=[ch,a,b]; ws.append(cur)
        else: cur[0]+=ch; cur[2]=b
    R.append(dict(id=k,dur=dur(f),words=ws)); print(k,round(dur(f),2),[(w,round(a,2),round(b,2)) for w,a,b in ws])
json.dump(R,open(out+"/lines.json","w"),ensure_ascii=False,indent=1)
