#!/bin/bash
# Final render in resumable segments: render_all.sh <work_dir> <voice.wav> <out.mp4>
set -e; cd "$(dirname "$0")"; W=$1; mkdir -p "$W/seg"
SEG="25.4,27.2 0,4.0666667 27.2,29 4.0666667,8.8666667 29,30.8 8.8666667,15.3666667 30.8,32.5333333 15.3666667,17.6 36.7,40.8 17.6,19.9333333 40.8,45.0333333 19.9333333,25.4 32.5333333,36.7"
echo $SEG | tr ' ' '\n' | xargs -P2 -I{} bash -c 'a=${1%,*};b=${1#*,};n=$(printf "%05.2f" $a);[ -f "$2/seg/$n.ok" ] || { python3 render.py video "$2/seg/$n.mp4" $a $b > "$2/seg/$n.log" 2>&1 && touch "$2/seg/$n.ok"; }' _ {} "$W"
(cd "$W/seg"; for f in $(ls *.mp4|sort); do echo "file '$PWD/$f'"; done > list.txt)
python3 music.py "$2" "$W/mix.wav"
ffmpeg -v error -y -f concat -safe 0 -i "$W/seg/list.txt" -i "$W/mix.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 256k -movflags +faststart -shortest "$3"
echo ALLDONE
