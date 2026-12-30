# assemble.py work out.mp4 : frames (work/calf), captions (work/ccap), sound (work/pro/cmix.wav)
import sys,os,json,subprocess
S,O=sys.argv[1:3]; N=6892; D=S+'/calfinal'; os.makedirs(D,exist_ok=True); BAR=60*240/140; f0=lambda b:int(-(-b*BAR//1)); src=lambda t:f'{S}/calf/f{t:05d}.jpg'
if __name__=='__main__':
    black=S+'/black.jpg'; miss=[]; Bk=[]
    for t in range(N):
        q=f'{D}/f{t:05d}.jpg'
        if os.path.lexists(q): os.remove(q)
        p=black if t>=6860 else src(t)
        if not os.path.exists(p): miss.append(t); continue
        os.symlink(p,q)
    print('missing',len(miss),miss[:12])
    if miss: sys.exit(1)
    R=json.load(open(S+'/ccap/list.json')); cmd=['ffmpeg','-v','error','-y','-framerate','60','-i',D+'/f%05d.jpg']; fc='[0:v]scale=1920:1080:in_range=full:out_range=tv,format=yuv420p[v0]'
    for n,r in enumerate(R):
        d=r['b']-r['a']; cmd+=['-loop','1','-framerate','60','-t',f'{d:.3f}','-i',f"{S}/ccap/c{r['i']:02d}.png"]; o=.35 if r.get('title') else min(.10,d/5)
        fc+=f";[{n+1}:v]format=rgba,fade=t=in:st=0:d={o:.3f}:alpha=1,fade=t=out:st={d-o:.3f}:d={o:.3f}:alpha=1,setpts=PTS+{r['a']:.3f}/TB[c{n}];[v{n}][c{n}]overlay={560 if r.get('title') else 0}:{330 if r.get('title') else 800}:eof_action=pass[v{n+1}]"
    cmd+=['-i',S+'/pro/cmix.wav','-filter_complex',fc,'-map',f'[v{len(R)}]','-map',f'{len(R)+1}:a','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','10M','-bufsize','20M','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(N/60),O]
    subprocess.run(cmd,check=True); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames','-of','csv',O],capture_output=True,text=True).stdout)
