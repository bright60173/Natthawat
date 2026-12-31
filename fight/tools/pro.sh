# pro.sh check | pro.sh out.png f1 f2 ... : the prologue scenes (F=pro default, F=prok for kings and heroes)
S=${WORK:?}; R=$(cd "$(dirname "$0")/../film" && pwd); F=${F:-pro}; export THREE=$S/three/package/build/three.min.js; if [ $F = rank ]; then export EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,rank; elif [ $F = call ]; then export EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,call; elif [ $F = castle ]; then export EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,castle; elif [ $F = quar ]; then export EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,quar; elif [ $F = tease ]; then export EP=cine,kazechar,asurachar,tourchar,kingchar,arena,flow2,kingfx,sunkit,kingsheet,tease; elif [ $F = pro ]; then export EP=cine,kazechar,asurachar,tourchar,kingchar,arena,flow2,kingfx,sunkit,pro; else export EP=cine,kazechar,asurachar,tourchar,kingchar,flow2,kingfx,kingsheet,prok; fi
if [ "$1" = check ]; then node --check $R/$F.js && cd $S && timeout 118 node $R/render2.js $S/x 0 1 160 90 check 2>&1 | cut -c1-900; exit; fi
o=$1; shift; W=${SZ:-480}; D=$S/pf_$(basename $o .png); rm -rf $D; mkdir -p $D; A=("$@"); for g in 0 1 2 3; do L=""; for ((i=g;i<${#A[@]};i+=4)); do L="$L,${A[$i]}"; done; [ -z "$L" ] && continue; echo ${L#,} > $D/L$g; LIST=$D/L$g timeout 170 node $R/render2.js $D 0 1 $W $((W*9/16)) > $D/l$g.txt 2>&1 & done; wait; grep -hE "ERR|Error" $D/l*.txt | cut -c1-700 | sort | uniq -c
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
