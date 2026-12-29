S=${WORK:?set WORK to your scratch folder}; cd $S; N0=6099; until grep -q doneaudio aud6.log; do sleep 3; done
while pgrep -f "render2.js $S/fr20 " >/dev/null; do sleep 3; done
N=$(ls fr20/*.jpg | wc -l); echo "frames $N"; [ $N = $N0 ] || { echo BADCOUNT; exit 1; }
D=$(python3 -c "print(round($N0/60,4))"); FO=$(python3 -c "print(round($N0/60-1.4,3))"); cat au20/a???.raw > au20.raw; ls -l au20.raw
ffmpeg -v error -y -framerate 60 -i fr20/f%05d.jpg -f s16le -ar 44100 -ac 2 -i au20.raw -c:v libx264 -preset veryfast -crf 20 -maxrate 12M -bufsize 20M -pix_fmt yuv420p -color_range tv -vf "scale=1920:1080:flags=bicubic:in_range=full:out_range=tv" -af "volume=-2dB,alimiter=limit=0.8:level=false,afade=t=out:st=$FO:d=1.4" -c:a aac -b:a 192k -movflags +faststart -t $D semifinal-2.mp4
date; ls -la semifinal-2.mp4; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames -of csv semifinal-2.mp4
