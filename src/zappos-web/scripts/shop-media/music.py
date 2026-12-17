# Calm, original background music for the shop videos (made from scratch, no samples).
import numpy as np, wave, sys
KEY = int(sys.argv[1])  # semitones, so each page's music is in its own key
SR, DUR = 44100, 32.5
t = np.arange(int(SR * DUR)) / SR
out = np.zeros((len(t), 2))
hz = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
BPM = 96; beat = 60 / BPM; bar = 4 * beat
chords = [[48, 55, 64, 71], [45, 52, 60, 67], [41, 48, 57, 64], [43, 50, 59, 62]]  # Cmaj7 Am7 Fmaj7 G6

def add(sig, start, pan=0.0, gain=1.0):
    i = int(start * SR); j = min(len(t), i + len(sig))
    if j <= i: return
    s = sig[: j - i] * gain
    out[i:j, 0] += s * (1 - pan) ** 0.5
    out[i:j, 1] += s * (1 + pan) ** 0.5

n_bars = int(DUR / bar) + 1
for b in range(n_bars):
    ch = chords[(b // 2) % 4]
    st = b * bar
    # Pad: two bars long per chord, slow swell, slightly detuned sines.
    if b % 2 == 0:
        L = 2 * bar + 0.6; tt = np.arange(int(L * SR)) / SR
        env = np.minimum(1, tt / 1.2) * np.minimum(1, (L - tt) / 0.8)
        pad = sum(np.sin(2 * np.pi * hz(m + 12) * tt * d) for m in ch for d in (1, 1.003)) / 8
        add(pad * env, st, 0, 0.16)
        bass_t = np.arange(int(2 * bar * SR)) / SR
        bass = np.sin(2 * np.pi * hz(ch[0] - 12) * bass_t) * np.exp(-bass_t / 1.6) * np.minimum(1, bass_t / 0.02)
        add(bass, st, 0, 0.22)
    # Soft plucked arpeggio, eighth notes.
    for k in range(8):
        m = ch[[0, 1, 2, 3, 2, 1, 3, 2][k]] + 24
        L = 0.9; tt = np.arange(int(L * SR)) / SR
        f = hz(m)
        note = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt / 0.28) * np.minimum(1, tt / 0.004)
        add(note, st + k * beat / 2, [-0.35, 0.35][k % 2], 0.06 * (0.8 + 0.2 * (k % 4 == 0)))

# Soft whoosh at each scene change.
rng = np.random.default_rng(7 + KEY)
for at in (3.0, 9.5, 16.0, 22.5, 29.0):
    L = 0.9; tt = np.arange(int(L * SR)) / SR
    nz = rng.standard_normal(len(tt))
    nz = np.convolve(nz, np.ones(24) / 24, 'same')
    env = np.sin(np.pi * tt / L) ** 2
    add(nz * env, at - 0.5, 0, 0.18)

# Fade in/out, gentle limiter, normalise to a quiet level for background.
fade = np.minimum(1, t / 1.5) * np.minimum(1, (DUR - t) / 2.5)
out *= fade[:, None]
out = np.tanh(out * 1.2)
out *= 0.35 / np.max(np.abs(out))
pcm = (out * 32767).astype(np.int16)
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
