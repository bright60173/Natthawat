# hf.sh out.png f1 f2 ... : frames by number, split over 4
. /workspace/Natthawat/fight/tools/env8.sh; o=$1; shift; D=$S/pf_$(basename $o .png); rm -rf $D; mkdir -p $D; cd $S; A=("$@"); for g in 0 1 2 3; do L=""; for ((i=g;i<${#A[@]};i+=4)); do L="$L,${A[$i]}"; done; echo ${L#,} > $D/L$g; LIST=$D/L$g timeout 115 node /workspace/Natthawat/fight/film/render2.js $D 0 1 1280 720 > $D/l$g.txt 2>&1 & done; wait; grep -hE "ERR|Error:" $D/l*.txt | cut -c1-400 | sort | uniq -c
python3 - $o $D "$@" <<'P'
import sys
from PIL import Image,ImageDraw
o,D,*fs=sys.argv[1:]
W=Image.new('RGB',(2004,((len(fs)+1)//2)*566))
for i,n in enumerate(fs):
  try: im=Image.open(f'{D}/f{int(n):05d}.jpg').resize((1000,563))
  except Exception: continue
  ImageDraw.Draw(im).text((4,4),n,fill='white'); W.paste(im,(1003*(i%2),566*(i//2)))
W.save(o)
P
