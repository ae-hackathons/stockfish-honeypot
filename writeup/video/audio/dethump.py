"""Tame thumps: short bursts much louder than the speech around them, in a mono 16-bit WAV.

Usage: python3 dethump.py <in.wav> <out.wav>
The cause is not known from the audio (a strong plosive pop, or a bump to the mic, its cable or the desk). The
bursts in the stockfish recordings are broadband, strongest at 120-500 Hz, 10-40 ms long and about 15 dB above the
speech around them. How they are found and treated:
- the level of each 5 ms frame is compared with the speech level around it (the 90th percentile of the frames
  within 0.5 s either side);
- a run of at most 60 ms that rises more than 8 dB above that, and peaks more than 12 dB above it, is a burst;
  it is followed through its decay (up to 80 ms more while it stays above the speech level);
- in each burst only what is above 400 Hz is kept, turned down so that it peaks THUMP_CAP_DB (default 6) below
  the speech reference, with 10 ms crossfades.
History (2026-12-11): filtering out only the bass below 120 Hz left most of the burst; turning the whole burst
down to the speech level ("ref - 10") removed it but also the consonant: the first one is the "p" in "spent", a
plosive pop, whose puff of air sits below 400 Hz while the "p" itself is higher.
Longer stretches are left alone, so loud speech is never touched. Prints each burst it treats.
"""
import sys
import wave

import numpy as np
from scipy.signal import butter, sosfiltfilt

src, dst = sys.argv[1], sys.argv[2]
with wave.open(src) as w:
    params = w.getparams()
    assert params.nchannels == 1 and params.sampwidth == 2, "expects mono 16-bit audio"
    x = np.frombuffer(w.readframes(params.nframes), np.int16).astype(float)
sr = params.framerate
hop = int(0.005 * sr)
n = len(x) // hop
lev = 10 * np.log10(((x[:n * hop].reshape(n, hop) / 32768) ** 2).mean(1) + 1e-12)
ref = np.array([np.percentile(lev[max(0, i - 100):i + 100], 90) for i in range(n)])
over = lev - ref > 8
spans = []
i = 0
while i < n:
    if over[i]:
        j = i
        while j < n and over[j]:
            j += 1
        if (j - i) * 5 <= 60 and (lev[i:j] - ref[i:j]).max() > 12:
            # cover the burst's decay too: carry on while it is still above the speech level, for up to 80 ms more
            e = j
            while e < min(n, j + 16) and lev[e] > ref[e] - 2:
                e += 1
            spans.append((i, e))
            print(f"burst at {i * 0.005:.2f} s, {(e - i) * 5} ms")
        i = j
    i += 1
# in each burst, keep only what is above 400 Hz (the puff of air of a pop sits below it; the consonant itself is
# higher), 3 dB down, crossfaded in and out over 10 ms
# then turn what is left down so that no 5 ms frame is louder than the speech reference minus CAP dB
import os
CAP = float(os.environ.get("THUMP_CAP_DB", "6"))
high = sosfiltfilt(butter(4, 400, "hp", fs=sr, output="sos"), x)
hl = 10 * np.log10(((high[:n * hop].reshape(n, hop) / 32768) ** 2).mean(1) + 1e-12)
out = x.copy()
fade = int(0.01 * sr)
for i, e in spans:
    # the fades sit fully outside the burst (starting 10 ms before its first loud frame), so its leading edge,
    # which rises within a few ms, is already treated: a fade that started at the first loud frame let it through
    i0 = max(0, i - 2)
    a, z = max(0, i0 * hop - fade), min(len(x), e * hop + fade)
    g = 10 ** (min(0.0, (ref[i:e] - CAP - hl[i:e]).min()) / 20)
    w_ = np.ones(z - a)
    w_[:fade] = np.linspace(0, 1, fade)
    w_[-fade:] = np.linspace(1, 0, fade)
    out[a:z] = x[a:z] * (1 - w_) + high[a:z] * g * w_
with wave.open(dst, "wb") as w:
    w.setparams(params)
    w.writeframes(np.clip(out, -32768, 32767).astype(np.int16).tobytes())
