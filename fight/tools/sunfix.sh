# sunfix.sh N out.mp4 a-b a-b ... : render these frame ranges (a up to b-1) of clip N again from its frozen copy, put them in place and encode
S=${WORK:?}; T=$(cd "$(dirname "$0")" && pwd); N=$1; O=$2; shift 2; F=$S/fx$N; rm -rf $F; mkdir -p $F
python3 -c "
import sys
L=[i for r in sys.argv[2:] for i in range(*map(int,r.split('-')))]
open(sys.argv[1],'w').write(','.join(map(str,L)))" $F/list "$@"
export THREE=$S/three/package/build/three.min.js EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,sun$N LIST=$F/list
n=$(tr ',' '\n' < $F/list | grep -c .); for g in 0 1 2 3; do ( tr ',' '\n' < $F/list | awk "NR%4==$g" | paste -sd, > $F/L$g; LIST=$F/L$g node $S/frz$N/fight/film/render2.js $F 0 1 1920 1080 > $F/log$g 2>&1 ) & done; wait
m=$(ls $F/*.jpg | wc -l); echo "clip $N: $m of $n frames"; [ $m = $n ] || exit 1
for f in $F/f*.jpg; do ln -f $f $S/sf$N/$(basename $f) 2>/dev/null || cp -f $f $S/sf$N/; done; bash $T/sunenc.sh $N $O
