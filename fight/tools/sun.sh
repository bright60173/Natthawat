# sun.sh N check | sun.sh N out.png f1 f2 ... : check or look at frames of the clip of sun king N (needs WORK)
S=${WORK:?set WORK to your scratch folder}; R=$(cd "$(dirname "$0")/../film" && pwd); export THREE=$S/three/package/build/three.min.js EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,sun$1; shift
if [ "$1" = check ]; then node --check $R/sunkit.js && cd $S && timeout 118 node $R/render2.js $S/x 0 1 160 90 check 2>&1 | cut -c1-1200; exit; fi
o=$1; shift; W=${SZ:-640}; D=$S/pf_$(basename $o .png); rm -rf $D; mkdir -p $D; A=("$@"); for g in 0 1 2 3; do L=""; for ((i=g;i<${#A[@]};i+=4)); do L="$L,${A[$i]}"; done; [ -z "$L" ] && continue; echo ${L#,} > $D/L$g; LIST=$D/L$g timeout 118 node $R/render2.js $D 0 1 $W $((W*9/16)) > $D/l$g.txt 2>&1 & done; wait; grep -hE "ERR|Error" $D/l*.txt | cut -c1-600 | sort | uniq -c
python3 - $o $D "$@" <<'P'
import sys
from PIL import Image,ImageDraw
o,D,*fs=sys.argv[1:]; n=2 if len(fs)<=4 else 4; w=1640//n; h=w*9//16
W=Image.new('RGB',(n*w,((len(fs)+n-1)//n)*h))
for i,f in enumerate(fs):
  try: im=Image.open(f'{D}/f{int(f):05d}.jpg').resize((w-2,h-2))
  except Exception: continue
  ImageDraw.Draw(im).text((4,4),f,fill='white'); W.paste(im,(w*(i%n),h*(i//n)))
W.save(o)
P
