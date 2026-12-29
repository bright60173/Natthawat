# rn40.sh name : one worker that takes whatever frame nobody has taken yet (frozen copy s8a)
S=${WORK:?set WORK to your scratch folder}; export FD=$S/s8a; . $S/env7.sh; export MIN=${MIN:-0} MAX=${MAX:-99999} LK=$S/lk80
cd $S; setsid nohup node $S/s8a/film/render2.js $S/fr80 0 1 1920 1080 > $S/r80_$1.log 2>&1 &
