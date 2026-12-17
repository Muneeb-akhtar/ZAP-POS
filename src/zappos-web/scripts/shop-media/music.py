# Original background music for the shop videos, made from scratch (no samples, no loops from anywhere else):
# a light, upbeat "corporate" track: piano chords, warm pad, bass, soft drums, a bell melody and reverb.
# Usage: python3 music.py <key in semitones> out.wav [seconds]
import sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

KEY = int(sys.argv[1])
OUT = sys.argv[2]
DUR = float(sys.argv[3]) if len(sys.argv) > 3 else 32.5
SR = 44100
N = int(SR * DUR)
BPM = 104
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(11 + KEY)
hz = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)

# vi - IV - I - V in C (Am F C G), one chord per bar.
CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
ROOTS = [45, 41, 48, 43]
MELODY = [[76, None, 74, 72, None, 72, 74, None], [72, None, 69, None, 72, 74, None, None],
          [76, None, 79, 76, None, 74, 72, None], [74, None, 71, None, 74, None, None, None]]

def bus():
    return np.zeros((N, 2))

def place(buf, sig, start, pan=0.0, gain=1.0):
    i = int(start * SR)
    if i >= N:
        return
    j = min(N, i + len(sig))
    s = sig[: j - i] * gain
    buf[i:j, 0] += s * np.sqrt((1 - pan) / 2) * 1.414
    buf[i:j, 1] += s * np.sqrt((1 + pan) / 2) * 1.414

def lp(x, f):
    return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)

def hp(x, f):
    return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)

def env(n, a, d, s, r, hold):
    t = np.arange(n) / SR
    e = np.where(t < a, t / a, np.where(t < a + d, 1 - (1 - s) * (t - a) / d, s))
    rel = np.clip((t - hold) / r, 0, 1)
    return e * (1 - rel)

def piano(m, L=1.6):
    t = np.arange(int(L * SR)) / SR
    f = hz(m)
    x = sum(np.sin(2 * np.pi * f * k * t) * a * np.exp(-t * (2.2 + k * 0.9)) for k, a in [(1, 1), (2, .45), (3, .22), (4, .12), (5, .06)])
    return x * np.minimum(1, t / 0.003)

def pad(ms, L):
    t = np.arange(int(L * SR)) / SR
    x = sum(np.sign(np.sin(2 * np.pi * hz(m) * d * t)) * 0.3 + np.sin(2 * np.pi * hz(m) * d * t) for m in ms for d in (0.997, 1.0, 1.004))
    return lp(x, 1400) * env(len(t), 0.4, 0.3, 0.8, 0.5, L - 0.5)

def bell(m, L=1.2):
    t = np.arange(int(L * SR)) / SR
    f = hz(m)
    return (np.sin(2 * np.pi * f * t + 1.6 * np.sin(2 * np.pi * f * 3.5 * t) * np.exp(-t * 6))) * np.exp(-t * 3.2) * np.minimum(1, t / 0.002)

def bass(m, L):
    t = np.arange(int(L * SR)) / SR
    f = hz(m)
    x = np.tanh(1.8 * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)))
    return lp(x, 600) * env(len(t), 0.005, 0.1, 0.7, 0.05, L - 0.05)

def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 48 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) + 0.15 * rng.standard_normal(len(t)) * np.exp(-t * 200)

def clap():
    t = np.arange(int(0.25 * SR)) / SR
    n = rng.standard_normal(len(t))
    bursts = sum(np.exp(-np.maximum(0, t - d) * 60) * (t >= d) for d in (0, 0.011, 0.022))
    return sosfilt(butter(2, [900, 4500], 'band', fs=SR, output='sos'), n) * bursts * 0.9

def hat(open_=False):
    t = np.arange(int((0.18 if open_ else 0.05) * SR)) / SR
    return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * (18 if open_ else 70))

piano_b, pad_b, bell_b, bass_b, drum_b = bus(), bus(), bus(), bus(), bus()
bars = int(np.ceil(DUR / BAR)) + 1
DRUMS_FROM, BELL_FROM = 1, 2
for b in range(bars):
    st, k = b * BAR, b % 4
    ch = CHORDS[k]
    place(pad_b, pad(ch + [ch[0] + 12], BAR + 0.5), st, 0, 0.05)
    # Piano: on 1, the "and" of 2, and 4, slightly spread.
    for at in (0, 1.5, 3):
        for n_, m in enumerate(ch + [ch[0] + 12]):
            place(piano_b, piano(m + 12), st + at * BEAT + n_ * 0.006, (n_ - 1.5) * 0.25, 0.11)
    # Bass: root on the beat with a push on the "and" of 3.
    for at, L in ((0, 1.4), (1.5, 0.45), (2, 1.4), (3.5, 0.45)):
        place(bass_b, bass(ROOTS[k], L * BEAT), st + at * BEAT, 0, 0.30)
    if b >= DRUMS_FROM:
        for q in range(4):
            if q in (0, 2):
                place(drum_b, kick(), st + q * BEAT, 0, 0.55)
            if q in (1, 3):
                place(drum_b, clap(), st + q * BEAT, 0.1, 0.32)
        for e in range(8):
            place(drum_b, hat(e == 7), st + e * BEAT / 2 + (0.012 if e % 2 else 0), 0.35, 0.10 if e % 2 else 0.14)
    if b >= BELL_FROM:
        for e, m in enumerate(MELODY[k]):
            if m:
                place(bell_b, bell(m), st + e * BEAT / 2, -0.3, 0.10)

# Duck the pad and bass a little on every kick, the usual "pumping" feel of modern background tracks.
t = np.arange(N) / SR
duck = np.where(t >= DRUMS_FROM * BAR, 1 - 0.35 * np.exp(-((t % (2 * BEAT)) / 0.12)), 1.0)
pad_b *= duck[:, None]
bass_b *= (0.5 + 0.5 * duck)[:, None]

# Reverb: convolution with a short decaying noise tail (different per side for width).
def reverb(x, secs=1.8, mix=0.25):
    L = int(secs * SR)
    tt = np.arange(L) / SR
    out = np.empty_like(x)
    for c in range(2):
        ir = rng.standard_normal(L) * np.exp(-tt * 3.4)
        ir = lp(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
        wet = fftconvolve(x[:, c], ir)[:N]
        out[:, c] = x[:, c] + mix * wet
    return out

mix = reverb(piano_b, mix=0.30) + reverb(pad_b, 2.4, 0.35) + reverb(bell_b, 2.2, 0.45) + bass_b + reverb(drum_b, 0.8, 0.10)
for c in range(2):
    mix[:, c] = hp(mix[:, c], 35)

fade = np.minimum(1, t / 0.8) * np.minimum(1, np.maximum(0, DUR - t) / 2.5)
mix *= fade[:, None]
# Gentle bus compression, then a soft limiter.
lvl = np.sqrt(np.convolve(np.mean(mix ** 2, axis=1), np.ones(2205) / 2205, 'same')) + 1e-9
gain = np.minimum(1, (0.12 / lvl) ** 0.4)
mix *= gain[:, None]
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.6) / np.tanh(1.6) * 0.3
pcm = (mix * 32767).astype(np.int16)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
