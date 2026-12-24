#!/bin/bash
# Resumable final render, 1080x1920 at 60 fps: NC=<node_modules with @napi-rs/canvas> ./render_all.sh <work_dir> <voice_dir> <out.mp4>
set -e; cd "$(dirname "$0")"; W=$1; mkdir -p "$W/seg"
seq 0 5 115 | xargs -P4 -I{} bash -c 'n=$(printf "%03d" $1);[ -f "$2/seg/$n.ok" ] || { node render.js video "$2/seg/$n.mp4" $1 $(($1+5)) > "$2/seg/$n.log" 2>&1 && touch "$2/seg/$n.ok"; }' _ {} "$W"
for f in $(ls "$W"/seg/*.mp4 | sort); do echo "file '$f'"; done > "$W/list.txt"
python3 audio.py "$2" "$W/mix.wav"
ffmpeg -v error -y -f concat -safe 0 -i "$W/list.txt" -i "$W/mix.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart -shortest "$3"
echo ALLDONE
