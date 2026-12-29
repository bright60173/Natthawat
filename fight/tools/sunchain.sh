# sunchain.sh N PREV : freeze the clip of sun king N now, wait for the render of PREV to end, encode PREV, then render N
S=${WORK:?}; T=$(cd "$(dirname "$0")" && pwd); Z=$S/frz$1; rm -rf $Z; mkdir -p $Z $S/sf$1; cp -r $T/.. $Z/fight
until [ $(cat $S/sf$2_*.log 2>/dev/null | grep -c "^worker") = 4 ]; do sleep 5; done
bash $T/sunenc.sh $2 $S/sun$2.mp4 > $S/enc$2.log 2>&1
export THREE=$S/three/package/build/three.min.js EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,sun$1
for i in 0 1 2 3; do setsid nohup node $Z/fight/film/render2.js $S/sf$1 $i 4 1920 1080 > $S/sf$1_$i.log 2>&1 & done
