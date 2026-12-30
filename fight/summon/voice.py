# voice.py : the voices of the summons, one file for each line (ElevenLabs; the network proxy adds the key) -> voice/NN.mp3, voice.json. About 220 characters.
import json,base64,urllib.request,os,sys
V={'k4':'cjVigY5qzO86Huf0OWal','k3':'pNInz6obpgDQGcFmaJgB','k1':'pqHfZKP75CvOlQylNhV4','k0':'onwK4e9ZLuTAKqWW03F9'}
L=[('k3','เซปารัสหายไปไหน'),('k4','ที่นั่งของเขา... ว่างแล้ว'),('k1','เวลา... ไม่ฟังข้า'),('k0','จันทราห้าตนแพ้... ข้าไม่พูดอะไร'),('k0','แต่ตะวันของข้า... แพ้มนุษย์'),('k3','ก็แค่ตัวที่อ่อนที่สุด'),('k0','สิ่งที่ข้าสร้าง... ข้าลบเมื่อไรก็ได้'),('k0','ห้ามแพ้อีก')]
os.makedirs('voice',exist_ok=True); only=set(map(int,sys.argv[1:])); R=json.load(open('voice.json')) if os.path.exists('voice.json') else [None]*len(L)
for i,(k,t) in enumerate(L):
    if only and i not in only: continue
    r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{V[k]}/with-timestamps?output_format=mp3_44100_128',json.dumps({'text':t,'model_id':'eleven_v4','voice_settings':{'stability':.45,'similarity_boost':.8}}).encode(),{'xi-api-key':'dummy','Content-Type':'application/json'})
    d=json.load(urllib.request.urlopen(r)); open(f'voice/{i:02d}.mp3','wb').write(base64.b64decode(d['audio_base64'])); R[i]={'k':k,'t':t,'a':d['alignment']}; print(i,k,d['alignment']['character_end_times_seconds'][-1],t)
json.dump(R,open('voice.json','w'),ensure_ascii=False)
