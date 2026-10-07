"""Create the original 120 BPM DoKit score and synchronized interface sound stem.

All sounds are synthesized here; no samples, service calls, or licensed tracks
are required. Run with Python 3 and NumPy from the editable project directory.
"""
from pathlib import Path
import wave
import numpy as np

RATE = 48000
DURATION = 40
BEAT = 0.5
RNG = np.random.default_rng(4103)
MUSIC = np.zeros((RATE * DURATION, 2), dtype=np.float64)
SFX = np.zeros_like(MUSIC)


def frequency(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def add(track, mono, start, gain=1, pan=0, echoes=False):
    """Equal-power pan a sound into a stereo stem; truncate its release at 40s."""
    offset = round(start * RATE)
    length = min(len(mono), len(track) - offset)
    if length <= 0:
        return
    angle = (pan + 1) * np.pi / 4
    stereo = mono[:length, None] * np.array([np.cos(angle), np.sin(angle)])
    track[offset:offset + length] += gain * stereo
    if echoes:
        for delay, level in [(0.188, 0.23), (0.375, 0.14), (0.562, 0.075)]:
            add(track, mono, start + delay, gain * level, -pan)


def pluck(note, duration=0.65, soft=False):
    t = np.arange(round(duration * RATE)) / RATE
    freq = frequency(note)
    signal = np.sin(2 * np.pi * freq * t)
    signal += 0.34 * np.sin(2 * np.pi * 2 * freq * t + 0.15)
    signal += 0.1 * np.sin(2 * np.pi * 3 * freq * t)
    envelope = (1 - np.exp(-t / 0.005)) * np.exp(-t / (0.23 if soft else 0.14))
    return signal * envelope


def pad(chord):
    t = np.arange(round(5 * RATE)) / RATE
    signal = np.zeros_like(t)
    for note in chord:
        freq = frequency(note)
        for ratio in [0.997, 1, 1.003]:
            signal += np.sin(2 * np.pi * freq * ratio * t + 0.2)
            signal += 0.14 * np.sin(2 * np.pi * 2 * freq * ratio * t)
    envelope = np.minimum(t / 0.6, 1) * np.minimum((5 - t) / 1.1, 1)
    return signal * envelope / 12


def bass(note):
    t = np.arange(round(0.43 * RATE)) / RATE
    freq = frequency(note - 12)
    signal = np.sin(2 * np.pi * freq * t) + 0.19 * np.sin(4 * np.pi * freq * t)
    return signal * np.minimum(t / 0.012, 1) * np.exp(-t / 0.17)


def kick():
    t = np.arange(round(0.25 * RATE)) / RATE
    phase = 2 * np.pi * (48 * t + 105 * 0.026 * (1 - np.exp(-t / 0.026)))
    return np.sin(phase) * np.exp(-t / 0.065) * np.minimum(t / 0.001, 1)


def hat(open_hat=False):
    duration = 0.12 if open_hat else 0.055
    t = np.arange(round(duration * RATE)) / RATE
    noise = RNG.standard_normal(len(t))
    high = noise - np.roll(noise, 1)
    return high * np.exp(-t / (0.045 if open_hat else 0.013)) * 0.18


def clap():
    t = np.arange(round(0.17 * RATE)) / RATE
    noise = RNG.standard_normal(len(t))
    noise = np.convolve(noise, np.ones(5) / 5, mode="same")
    envelope = sum(np.exp(-np.maximum(t - lag, 0) / 0.025) * (t >= lag)
                   for lag in [0, 0.013, 0.025])
    return noise * envelope * 0.22


CHORDS = [(62, 66, 69, 73), (61, 64, 69, 71), (59, 62, 66, 69), (59, 62, 66, 67)]
ROOTS = [50, 45, 47, 43]
ARPEGGIO = [0, 2, 1, 3, 2, 1, 0, 2, 0, 3, 2, 1, 3, 2, 1, 2]

for phrase in range(10):
    chord = CHORDS[phrase % 4]
    start = phrase * 4
    add(MUSIC, pad(chord), start, 0.16, -0.1)
    add(MUSIC, pad(tuple(note + 12 for note in chord)), start + 0.03, 0.055, 0.3)
    for step, degree in enumerate(ARPEGGIO):
        if phrase == 0 and step % 2:
            continue
        if phrase == 9 and step > 10:
            continue
        add(MUSIC, pluck(chord[degree] + 12, soft=True), start + step * 0.25,
            0.105, -0.35 if step % 2 else 0.35, echoes=True)
    if phrase > 0:
        for beat in range(8):
            if phrase == 9 and beat > 5:
                continue
            add(MUSIC, kick(), start + beat * BEAT, 0.19)
            add(MUSIC, bass(ROOTS[phrase % 4]), start + beat * BEAT, 0.13)
            add(MUSIC, hat(beat % 4 == 3), start + beat * BEAT + 0.25, 0.115, 0.28)
            if beat % 2:
                add(MUSIC, clap(), start + beat * BEAT, 0.12, -0.08)

# Original interface clicks align with captured before/after changes.
t = np.arange(round(0.07 * RATE)) / RATE
click = (np.sin(2 * np.pi * 1900 * t) + 0.2 * RNG.standard_normal(len(t)))
click *= np.exp(-t / 0.009) * np.minimum(t / 0.001, 1)
for cue in [0.25, 0.65, 1.1, 1.6, 10.6, 11.05, 11.3, 18.0, 25.0, 35.3]:
    add(SFX, click, cue, 0.13, 0.12)

# Breath-like transition swells; no harsh risers or borrowed sound effects.
for cue in [3.8, 8.8, 15.8, 21.8, 27.8, 33.8]:
    t = np.arange(round(0.55 * RATE)) / RATE
    noise = RNG.standard_normal(len(t))
    noise = np.convolve(noise, np.ones(24) / 24, mode="same")
    envelope = np.sin(np.pi * t / 0.55) ** 2
    swoosh = noise * envelope + 0.02 * np.sin(2 * np.pi * (150 * t + 260 * t * t)) * envelope
    add(SFX, swoosh, cue, 0.45, -0.25)

for cue, note in [(34.25, 74), (34.45, 78), (34.65, 81), (35.05, 86)]:
    add(SFX, pluck(note, duration=1.2, soft=True), cue, 0.13, 0.2, echoes=True)


def write_stem(name, track, peak):
    timeline = np.arange(len(track)) / RATE
    fade = np.minimum(timeline / 0.15, 1) * np.clip((40 - timeline) / 1.2, 0, 1)
    track *= fade[:, None]
    track = np.tanh(track * 1.3)
    track *= peak / max(np.max(np.abs(track)), 1e-8)
    output = Path("public/audio") / name
    output.parent.mkdir(parents=True, exist_ok=True)
    pcm = (track * 32767).astype("<i2")
    with wave.open(str(output), "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        wav.writeframes(pcm.tobytes())
    print(f"{output}: 40 seconds, stereo, 48 kHz, peak {peak:.2f}")


write_stem("keep-moving-score.wav", MUSIC, 0.58)
write_stem("interface-sounds.wav", SFX, 0.24)
