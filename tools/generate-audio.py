"""Deterministic original campfire ambience. Python standard library only."""
from array import array
from pathlib import Path
import math
import random
import wave

ROOT = Path(__file__).resolve().parent.parent
rate, seconds = 24000, 48
count = rate * seconds
rng = random.Random(419)
channels = [array('f', [0.0]) * count for _ in range(2)]
for channel in channels:
    low = mid = 0.0
    for i in range(count):
        n = rng.uniform(-1, 1)
        low += .017 * (n - low)
        mid += .18 * (n - mid)
        breathing = .8 + .14 * math.sin(2 * math.pi * i / count * 11)
        channel[i] = (low * .36 + mid * .035) * breathing

# Soft irregular ticks and small clusters of woody crackles; wrap at the seam.
for _ in range(440):
    onset = rng.randrange(count)
    duration = rng.uniform(.009, .095)
    amplitude = rng.uniform(.025, .15)
    pan = rng.uniform(.25, .75)
    filtered = 0.0
    for j in range(int(rate * duration)):
        filtered += .55 * (rng.uniform(-1, 1) - filtered)
        envelope = min(1, j / 12) * math.exp(-j / (rate * duration * .15))
        value = filtered * amplitude * envelope
        channels[0][(onset + j) % count] += value * math.sqrt(pan)
        channels[1][(onset + j) % count] += value * math.sqrt(1 - pan)

# Short overlap crossfade makes the noise bed continuous at the loop boundary.
fade = rate // 8
for channel in channels:
    for i in range(fade):
        f = i / (fade - 1)
        channel[count - fade + i] = channel[count - fade + i] * (1 - f) + channel[i] * f
pcm = array('h')
peak = 0.0
energy = 0.0
for i in range(fade, count):
    for channel in channels:
        sample = channel[i] * 2.6
        peak = max(peak, abs(sample))
        energy += sample * sample
        pcm.append(round(max(-1, min(1, sample)) * 32767))
with wave.open(str(ROOT / 'campfire.wav'), 'wb') as output:
    output.setparams((2, 2, rate, 0, 'NONE', 'not compressed'))
    output.writeframes(pcm.tobytes())
print(f'Original stereo campfire: {len(pcm)/(2*rate):.3f}s; peak={peak:.3f}; RMS={math.sqrt(energy/len(pcm)):.4f}')
