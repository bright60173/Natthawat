# assemble.py work out.mp4 : new frames (work/teaf), the five sun clips (work/sf5 .. sf1), captions (work/tcap) and sound (work/pro/tmix.wav) into the finished film
import sys,os,json,subprocess
S,O=sys.argv[1:3]; N=7200; D=S+'/teafinal'; os.makedirs(D,exist_ok=True); BAR=60*240/140; f0=lambda b:int(-(-b*BAR//1))
SUN=[(5,385,1183),(4,346,856),(3,978,349),(2,1050,1279),(1,234,1184)]   # clip, first frame of each half bar
src={}
for i,(k,a,b) in enumerate(SUN):
    s,m,e=f0(43+i),f0(43.5+i),f0(44+i)
    for t in range(s,e): src[t]=f'{S}/sf{k}/f{(a+t-s if t<m else b+t-m):05d}.jpg'
black=S+'/black.jpg'; subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','color=black:s=1920x1080','-frames:v','1','-q:v','2',black],check=True); miss=[]
for t in range(N):
    p=src.get(t) or (black if f0(62)<=t<f0(63) or t>=f0(67) else f'{S}/teaf/f{t:05d}.jpg'); q=f'{D}/f{t:05d}.jpg'
    if not os.path.exists(p): miss.append(t); continue
    if os.path.lexists(q): os.remove(q)
    os.symlink(p,q)
print('missing',len(miss),miss[:12]); 
if miss: sys.exit(1)
R=json.load(open(S+'/tcap/list.json')); cmd=['ffmpeg','-v','error','-y','-framerate','60','-i',D+'/f%05d.jpg']; fc='[0:v]scale=1920:1080:in_range=full:out_range=tv,format=yuv420p[v0]'
for n,r in enumerate(R):
    cmd+=['-loop','1','-framerate','60','-t',f"{r['b']-r['a']:.3f}",'-i',f"{S}/tcap/c{r['i']:02d}.png"]; d=r['b']-r['a']; o=min(.14,d/4)
    fc+=f";[{n+1}:v]format=rgba,fade=t=in:st=0:d={o:.3f}:alpha=1,fade=t=out:st={d-o:.3f}:d={o:.3f}:alpha=1,setpts=PTS+{r['a']:.3f}/TB[c{n}];[v{n}][c{n}]overlay=0:{410 if n==len(R)-1 else 760 if r['big'] else 812}:eof_action=pass[v{n+1}]"
cmd+=['-i',S+'/pro/tmix.wav','-filter_complex',fc,'-map',f'[v{len(R)}]','-map',f'{len(R)+1}:a','-c:v','libx264','-preset','veryfast','-crf','21','-maxrate','9M','-bufsize','18M','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(N/60),O]
subprocess.run(cmd,check=True); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration,nb_frames','-of','csv',O],capture_output=True,text=True).stdout)
