# rn4.sh frozendir min max workers
S=${WORK:?set WORK to your scratch folder}; FD=$S/$1; . $S/env6.sh; export MIN=$2 MAX=$3
mkdir -p $S/fr20; for i in $(seq 0 $(($4-1))); do setsid nohup node $S/$1/film/render2.js $S/fr20 $i $4 1920 1080 > $S/r6_$1_$2_$i.log 2>&1 & done
