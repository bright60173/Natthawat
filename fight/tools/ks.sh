# ks.sh out.png w h t1 t2 ... : king sheet ticks, split over 4 workers
S=${WORK:?set WORK to your scratch folder}; export THREE=$S/three/package/build/three.min.js EP=${KEP:-cine,tourchar,kingchar,kingsheet,toursheet}; o=$1; w=$2; h=$3; shift 3; D=$S/ks_$(basename $o .png); rm -rf $D; mkdir -p $D; A=("$@"); n=$(( (${#A[@]}+3)/4 ))
for g in 0 1 2 3; do L=$(IFS=,; echo "${A[*]:$((g*n)):$n}"); [ -n "$L" ] && { timeout 170 node /workspace/Natthawat/fight/film/render2.js $D 0 1 $w $h $L > $D/l$g.txt 2>&1 & }; done; wait; grep -hE "ERR|Error" $D/l*.txt | cut -c1-500 | sort | uniq -c
python3 - $o $D ${COLS:-5} "$@" <<'P'
import sys
from PIL import Image,ImageDraw
o,D,c,*ts=sys.argv[1:]; c=int(c); ims=[]
for t in ts:
  try: ims.append((t,Image.open(f'{D}/t{t}.jpg')))
  except Exception: print('missing',t)
w,h=ims[0][1].size; k=min(1,2000/(w*c)); w=int(w*k);h=int(h*k)
W=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
for i,(t,m) in enumerate(ims): m=m.resize((w,h)); ImageDraw.Draw(m).text((4,4),t,fill='red'); W.paste(m,(w*(i%c),h*(i//c)))
W.save(o)
P
