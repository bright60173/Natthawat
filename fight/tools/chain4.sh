# chain4.sh "done-tag" frozendir min max : starts after the named batch has finished
S=${WORK:?set WORK to your scratch folder}; until grep -q "done $1 " $S/q4.log 2>/dev/null; do sleep 3; done; bash $S/q4.sh $2 $3 $4
