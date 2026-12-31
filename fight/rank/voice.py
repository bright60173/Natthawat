# voice.py : two voices, one file for each line (ElevenLabs; the network proxy adds the key) -> voice/NN.mp3, voice.json. About 100 characters of quota.
import json,base64,urllib.request,os,sys
V={'k5':'N2lVS1w4EtoT3dr4eOWO','k4':'cjVigY5qzO86Huf0OWal','k3':'pNInz6obpgDQGcFmaJgB','k2':'bIHbv24MWmeRgasZH58o','k1':'pqHfZKP75CvOlQylNhV4'}
L=[('k4','ที่นั่งนี้... ควรเป็นของข้า'),('k2','เจ้ากำลังนั่ง... บนหลุมศพตัวเอง'),('k4','จบแล้ว'),('k2','แสง... ก็ตายได้'),('k4','ครั้งหน้า... ข้าจะไม่ขอ')]
os.makedirs('voice',exist_ok=True); only=set(map(int,sys.argv[1:])); R=json.load(open('voice.json')) if os.path.exists('voice.json') else [None]*len(L)
for i,(k,t) in enumerate(L):
    if only and i not in only: continue
    r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V[k]}/with-timestamps?output_format=mp3_44100_128',json.dumps({'text':t,'model_id':'eleven_v4','voice_settings':{'stability':.45,'similarity_boost':.8}}).encode(),{'xi-api-key':'dummy','Content-Type':'application/json'})
    d=json.load(urllib.request.urlopen(r)); open(f'voice/{i:02d}.mp3','wb').write(base64.b64decode(d['audio_base64'])); R[i]={'k':k,'t':t,'a':d['alignment']}; print(i,k,d['alignment']['character_end_times_seconds'][-1],t)
json.dump(R,open('voice.json','w'),ensure_ascii=False)
