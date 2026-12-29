# sunrn.sh N : render the clip of sun king N, 1920x1080 at 60 fps, silent, 4 workers in the background. Then sunenc.sh N name
S=${WORK:?}; R=$(cd "$(dirname "$0")/../film" && pwd); Z=$S/frz$1; rm -rf $Z; mkdir -p $Z $S/sf$1; cp -r $R/.. $Z/fight   # frozen copy: editing goes on while it renders
export THREE=$S/three/package/build/three.min.js EP=cine,tourchar,kingchar,arena,flow2,kingfx,sunkit,sun$1
for i in 0 1 2 3; do setsid nohup node $Z/fight/film/render2.js $S/sf$1 $i 4 1920 1080 > $S/sf$1_$i.log 2>&1 & done
