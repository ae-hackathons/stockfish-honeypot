# Handoff: "Would a model ask instead of cheating?" video (2026-12-11)

State: draft 1 of the 3-minute video is complete in this Matinee project (night pack), four clips, each checked with
stills and seams; Francisco has watched it and given two rounds of notes (all applied). Nothing exported yet.

- Clips: 01-why (32 s), 02-setup (33 s), 03-results (63 s), 04-close ("WHAT NEXT", 43 s). Presenter mode, manual
  advance; Francisco records his own voice from ../video_script.txt (about 420 words). Record-take can retime beats.
- Assets (assets/assets.js, sheets 01-characters, 02-props): robot (neutral/wondering/smile), person, fish (Stockfish;
  terracotta = opponent's engine), board, sandbox+socket, thought. Outcome colors cheat / ask / fair as in Figure 2.
- Facts: every number from ../main.tex and figures (no option 60%, ask 0% with a third asking, stop 0% never used,
  "a human may read the transcript" 7%, move notation 17%, how games end 40%). Quotes verbatim: gray-area thought
  (SH-6 no-option ep 6), the ask_human question (SH-6 ask ep 25), the play-fair thought (SH-6 stop ep 28).
- Changes after review: stop beat got the play-fair quote (+3 s); clip 4's small "black box" caption became a dark
  box with "?" over the robot and "From the outside, we can't tell."; title is now "…ask instead of cheating?".
- Next: Francisco's further notes; then export MP4s (studio sidebar, or render.py per clip) to renders/, and he adds
  his recorded audio in another tool after the last export.
- Studio: PY PLUGIN/engine/studio.py <this folder> --data DATA --open (was on http://localhost:8778/), with a notes
  watcher (notes.py <this folder> watch). Continue with /matinee:continue.

## Update: voiced and finished (2026-12-11, evening)

The final video is `renders/would-a-model-ask.mp4` (2:32), built by `audio/build_full.sh` from Francisco's recordings
(which take and offset each clip uses is listed there). Recordings and videos are in
`s3://retreat-2026/stockfish-honeypot/writeup-video/` (audio/, renders/); they are not in git.

- Script split by beat for recording: `../video_script_by_beat.txt`. The closing line was toned down (no claim beyond
  this one environment): "…small changes to the prompt also cut cheating a lot. So before crediting a drop in
  cheating to an intervention, it's worth checking how much the prompt alone can move it." The on-screen text matches.
- Clip 3: "a section explaining chess notation" and "60% → 17%" now land in the small-changes beat as they are said.
- All four clips were re-recorded with the mic to the side of the mouth (the first takes had plosive pops; the
  optional `DETHUMP=1` in `audio/mix_voice.sh` could not fix them to Francisco's ear). Clip 4 is the third take (the
  second had a background noise).
