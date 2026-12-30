# voice.py : reads the teaser lines (ElevenLabs, key added by the network proxy) -> voice.mp3, voice.json. Costs about 260 characters of quota.
import json,base64,urllib.request
T='''แปดคน... ที่เคยสู้กันแทบตาย

ไม่มีใคร... ให้อภัยใคร

แต่ศัตรูตัวใหม่ ไม่สนว่าใครแค้นใคร

สิบราชัน... สิบกฎ ที่มนุษย์ฝืนไม่ได้

ห้าตนแรก สอนให้รู้จักความกลัว

อีกห้าตน... สอนว่านั่น ยังไม่ใช่ความกลัว

ถ้าอยากรอด... ต้องฝากหลังไว้ กับคนที่เกลียดที่สุด'''
r=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/nPczCjzI2devNBz1zQrb/with-timestamps?output_format=mp3_44100_128',json.dumps({'text':T,'model_id':'eleven_v4','voice_settings':{'stability':.5,'similarity_boost':.8}}).encode(),{'xi-api-key':'dummy','Content-Type':'application/json'})
d=json.load(urllib.request.urlopen(r)); open('voice.mp3','wb').write(base64.b64decode(d['audio_base64'])); json.dump(d['alignment'],open('voice.json','w'),ensure_ascii=False); a=d['alignment']; print(len(T),a['character_end_times_seconds'][-1])
s=''.join(a['characters']); i=0
for l in T.split('\n\n'): k=s.index(l,i); i=k+len(l); print('%.2f %.2f'%(a['character_start_times_seconds'][k],a['character_end_times_seconds'][i-1]),l)
