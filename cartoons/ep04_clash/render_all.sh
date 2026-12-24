#!/bin/bash
# Resumable final render: render_all.sh <work_dir> <voice_dir> <out.mp4>
set -e; cd "$(dirname "$0")"; W=$1; mkdir -p "$W/seg"
SEG="0,3.25 27,30 3.25,8.25 30,33 8.25,12.25 33,37 12.25,16.5 37,42 16.5,20.75 42,47 20.75,24 47,53.5 24,27"
echo $SEG | tr ' ' '\n' | xargs -P2 -I{} bash -c 'a=${1%,*};b=${1#*,};n=$(printf "%05.2f" $a);[ -f "$2/seg/$n.ok" ] || { python3 render.py video "$2/seg/$n.mp4" $a $b > "$2/seg/$n.log" 2>&1 && touch "$2/seg/$n.ok"; }' _ {} "$W"
(cd "$W/seg"; for f in $(ls *.mp4|sort); do echo "file '$PWD/$f'"; done > list.txt)
python3 audio.py "$2" "$W/mix.wav"
ffmpeg -v error -y -f concat -safe 0 -i "$W/seg/list.txt" -i "$W/mix.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 17 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 256k -movflags +faststart -shortest "$3"
echo ALLDONE
