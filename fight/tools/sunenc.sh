# sunenc.sh N out.mp4 : check the frame count and make the video
S=${WORK:?}; N0=$(grep -oh "^frames [0-9]*" $S/sf$1_0.log | cut -d' ' -f2); N=$(ls $S/sf$1/*.jpg | wc -l); echo "frames $N of $N0"; [ "$N" = "$N0" ] || exit 1
ffmpeg -v error -y -framerate 60 -i $S/sf$1/f%05d.jpg -c:v libx264 -preset veryfast -crf 19 -maxrate 14M -bufsize 24M -pix_fmt yuv420p -color_range tv -vf "scale=1920:1080:in_range=full:out_range=tv" -movflags +faststart $2; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames -of csv $2; ls -la $2
