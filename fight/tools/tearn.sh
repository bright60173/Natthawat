# tearn.sh : render every new frame of the teaser at 1920x1080 into $WORK/teaf (F=quar: the quarrel of the suns into $WORK/quaf, F=call: the summons into $WORK/calf), from a frozen copy (R="a-b c-d" for a part)
S=${WORK:?}; N=${F:-tease}; case $N in tease) O=teaf; A='0-4423 4937-6378 6480-6892'; X=cine,kazechar,asurachar,tourchar,kingchar,arena,flow2,kingfx,sunkit,kingsheet,tease;; rank) O=ranf; A='0-7800'; X=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,rank;; call) O=calf; A='0-6860'; X=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,call;; quar) O=quaf; A='0-5246 5554-6540'; X=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,quar;; esac; T=$(cd "$(dirname "$0")" && pwd); Z=$S/frzt$$; mkdir -p $Z $S/$O; cp -r $T/.. $Z/fight; export THREE=$S/three/package/build/three.min.js EP=$X
python3 -c "
import sys
L=[i for r in sys.argv[2:] for i in range(*map(int,r.split('-')))]
for g in range(4): open(sys.argv[1]+'/L%d'%g,'w').write(','.join(map(str,L[g::4])))" $Z ${R:-$A}
[ -n "$R" ] && for g in 0 1 2 3; do for f in $(tr , " " < $Z/L$g); do rm -f $S/$O/f$(printf %05d $f).jpg; done; done  # redo a part: old pictures would be kept
for g in 0 1 2 3; do LIST=$Z/L$g node $Z/fight/film/render2.js $S/$O 0 1 1920 1080 > $S/${O}_$g.log 2>&1 & done; wait; echo RENDERED
