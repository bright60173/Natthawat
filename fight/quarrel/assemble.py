# assemble.py work out.mp4 : frames (work/quaf), the fight run backwards while Valdair takes it back (bars 51-54), captions (work/qcap), sound (work/pro/qmix.wav)
import sys,os,json,subprocess
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageFilter
import numpy as np
S,O=sys.argv[1:3]; N=6583; D=S+'/quafinal'; os.makedirs(D,exist_ok=True); BAR=60*240/140; f0=lambda b:int(-(-b*BAR//1)); A,B=f0(51),f0(54); src=lambda t:f'{S}/quaf/f{t:05d}.jpg'
yy,xx=np.mgrid[0:1080,0:1920]; vg=np.clip(1.25-((xx/1920-.5)**2*1.6+(yy/1080-.5)**2*1.9),.35,1)[...,None]
def back(t):   # nine frames of the fight for each frame of film, blended, in his colour
    u=lambda q: q**1.15; q0,q1=(t-A)/(B-A),(t+1-A)/(B-A); a,z=4318-u(q0)*(4318-1652),4318-u(q1)*(4318-1652); n=max(2,min(5,round(abs(a-z)/2.2))); I=sum(np.asarray(Image.open(src(int(round(a+(z-a)*k/n))))).astype(np.float32) for k in range(n))/n
    g=I@np.array([.3,.59,.11],np.float32); g=g[...,None]*np.array([1.10,.90,.58],np.float32); I=(I*.45+g*.62)*vg; Image.fromarray(np.clip(I,0,255).astype(np.uint8)).save(f'{D}/f{t:05d}.jpg',quality=94)
if __name__=='__main__':
    black=S+'/black.jpg'; miss=[]; Bk=[]
    for t in range(N):
        q=f'{D}/f{t:05d}.jpg'
        if os.path.lexists(q): os.remove(q)
        if A<=t<B: Bk.append(t); continue
        p=black if t>=6540 else src(t)
        if not os.path.exists(p): miss.append(t); continue
        os.symlink(p,q)
    print('missing',len(miss),miss[:12])
    for t in(3422,3626): os.remove(f'{D}/f{t:05d}.jpg'); Image.blend(Image.open(src(t-1)),Image.open(src(t+1)),.5).save(f'{D}/f{t:05d}.jpg',quality=95)   # the shell of a blow crosses the lens for one frame
    if miss: sys.exit(1)
    with ProcessPoolExecutor(4) as X: list(X.map(back,Bk,chunksize=8))
    R=json.load(open(S+'/qcap/list.json')); cmd=['ffmpeg','-v','error','-y','-framerate','60','-i',D+'/f%05d.jpg']; fc='[0:v]scale=1920:1080:in_range=full:out_range=tv,format=yuv420p[v0]'
    for n,r in enumerate(R):
        d=r['b']-r['a']; cmd+=['-loop','1','-framerate','60','-t',f'{d:.3f}','-i',f"{S}/qcap/c{r['i']:02d}.png"]; o=min(.10,d/5)
        fc+=f";[{n+1}:v]format=rgba,fade=t=in:st=0:d={o:.3f}:alpha=1,fade=t=out:st={d-o:.3f}:d={o:.3f}:alpha=1,setpts=PTS+{r['a']:.3f}/TB[c{n}];[v{n}][c{n}]overlay=0:800:eof_action=pass[v{n+1}]"
    cmd+=['-i',S+'/pro/qmix.wav','-filter_complex',fc,'-map',f'[v{len(R)}]','-map',f'{len(R)+1}:a','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','10M','-bufsize','20M','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(N/60),O]
    subprocess.run(cmd,check=True); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames','-of','csv',O],capture_output=True,text=True).stdout)
