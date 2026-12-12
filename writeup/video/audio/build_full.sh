#!/bin/bash
# Mix every clip's voice and join them into renders/would-a-model-ask.mp4 (run from video/, after exporting each
# clip). Recordings and the time each clip's Record take starts in them (found from the Space-bar clicks and the
# pauses; 2026-12-11):
#   01-why      audio/01-why-cheating-take2.m4a  12.1  (re-recorded: the first take had a plosive pop in "spent")
#   02-setup    audio/02-why-setup-take2.m4a   7.25  (re-recorded: the first take had a plosive pop in "prompt")
#   03-results  audio/03-results-take2-cheating.m4a  36.4  (re-recorded with the mic to the side; the full take
#               starts at 36.8 s, after a false start)
#   04-close    audio/04-close-cheating-take3.m4a  5.2  (third take: the second had a background noise at about
#               30 s into the clip, where the voice was also quieter)
# These recordings have about 10 dB more background noise than the self-steering ones; the denoiser handles it.
# All four were re-recorded with the mic to the side of the mouth: the first takes had plosive pops.
# Each clip is levelled to -29.5 LUFS (the level Francisco chose for the self-steering video) with a peak limiter.
# Recordings and exported videos are in s3://retreat-2026/stockfish-honeypot/writeup-video/ (audio/, renders/).
set -euo pipefail
audio/mix_voice.sh 01-why audio/01-why-cheating-take2.m4a 12.1 | sed -n 1p
audio/mix_voice.sh 02-setup audio/02-why-setup-take2.m4a 7.25 | sed -n 1p
audio/mix_voice.sh 03-results audio/03-results-take2-cheating.m4a 36.4 | sed -n 1p
audio/mix_voice.sh 04-close audio/04-close-cheating-take3.m4a 5.2 | sed -n 1p
mkdir -p renders/leveled
: > renders/leveled/list.txt
for c in 01-why 02-setup 03-results 04-close; do
  I=$(ffmpeg -hide_banner -i renders/voiced/$c.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | awk '{print $2}')
  g=$(python3 -c "print(round(-29.5 - ($I), 2))")
  ffmpeg -v error -y -i renders/voiced/$c.mp4 -c:v copy -af "volume=${g}dB,alimiter=limit=0.89:level=false" \
    -c:a aac -b:a 256k renders/leveled/$c.mp4
  echo "file '$PWD/renders/leveled/$c.mp4'" >> renders/leveled/list.txt
  echo "$c: $I LUFS, gain $g dB"
done
# write to a new file and move it into place, so a player that has the old one open is not fed a half-written file
ffmpeg -v error -y -f concat -safe 0 -i renders/leveled/list.txt -c copy renders/would-a-model-ask.tmp.mp4
mv renders/would-a-model-ask.tmp.mp4 renders/would-a-model-ask.mp4
echo "wrote renders/would-a-model-ask.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 renders/would-a-model-ask.mp4) s)"
