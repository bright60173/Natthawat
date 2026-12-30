# prorn.sh : render every new frame of the prologue at 1920x1080 into $WORK/prof (pro.js, then prok.js), from a frozen copy
S=${WORK:?}; T=$(cd "$(dirname "$0")" && pwd); Z=$S/frzp; rm -rf $Z; mkdir -p $Z $S/prof; cp -r $T/.. $Z/fight; export THREE=$S/three/package/build/three.min.js; B=cine,kazechar,asurachar,tourchar,kingchar
go(){ export EP=$1; shift; python3 -c "
import sys
L=[i for r in sys.argv[2:] for i in range(*map(int,r.split('-')))]
for g in range(4): open(sys.argv[1]+'/L%d'%g,'w').write(','.join(map(str,L[g::4])))" $Z "$@"; for g in 0 1 2 3; do LIST=$Z/L$g node $Z/fight/film/render2.js $S/prof 0 1 1920 1080 > $S/prof_$g.log 2>&1 & done; wait; }
go $B,arena,flow2,kingfx,sunkit,pro ${R1:-0-2366 3395-4115 4526-4836}; go $B,flow2,kingfx,kingsheet,prok ${R2:-2366-2881 4115-4526}; echo RENDERED
