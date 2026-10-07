"""Create the 38-second advertisement's narration, captions and original score.

Only the authored public advertising sentences are sent to Microsoft's speech
service. No app content, credentials or reference media are transmitted.
All other audio is synthesized locally; the prepared stems need no service.
"""

import asyncio
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / ".tools" / "v3-python"))
RATE = 48000
DURATION = 38
ENCODER = ROOT / ".tools" / "encoder" / "ffmpeg.exe"
VOICE = "en-US-JennyNeural"
SEGMENTS = [
    ("problem", 0.55, 3.9, "Small tasks piling up?"),
    ("meet", 5.45, 4.0, "Meet Do Kit. Your everyday browser toolkit."),
    ("invoice", 10.45, 3.4, "Build invoices,"),
    ("compress", 15.10, 2.9, "compress images,"),
    ("qr", 19.0, 3.55, "and create QR codes. All in one place."),
    ("value", 23.45, 5.0, "Forty-one free tools. No account required."),
    ("ready", 29.45, 5.0, "Your everyday tasks, together in one toolkit."),
    ("release", 35.35, 2.45, "Do Kit. Coming soon."),
]


def write_wav(path: Path, samples: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = (np.clip(samples, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as output:
        output.setnchannels(1 if samples.ndim == 1 else samples.shape[1])
        output.setsampwidth(2)
        output.setframerate(RATE)
        output.writeframes(pcm.tobytes())


async def synthesize() -> None:
    import edge_tts

    folder = ROOT / "public" / "v3" / "narration"
    folder.mkdir(parents=True, exist_ok=True)
    metadata = []
    for name, start, available, script in SEGMENTS:
        words = []
        communicator = edge_tts.Communicate(
            script, VOICE, rate="+1%", pitch="+0Hz", boundary="WordBoundary"
        )
        with (folder / f"{name}.mp3").open("wb") as target:
            async for chunk in communicator.stream():
                if chunk["type"] == "audio":
                    target.write(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    words.append({
                        "text": chunk["text"],
                        "startMs": chunk["offset"] / 10000,
                        "endMs": (chunk["offset"] + chunk["duration"]) / 10000,
                    })
        if not words:
            raise RuntimeError(f"No speech boundaries for {name}")
        metadata.append({
            "name": name, "text": script, "startSeconds": start,
            "availableSeconds": available, "voice": VOICE, "words": words,
        })
        print(f"Synthesized {name}: {words[-1]['endMs'] / 1000:.2f}s", flush=True)
    (folder / "timing.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")


def decode(path: Path, speed: float) -> np.ndarray:
    decoded = subprocess.run([
        str(ENCODER), "-hide_banner", "-loglevel", "error", "-i", str(path),
        "-af", f"atempo={speed:.8f}", "-ar", str(RATE), "-ac", "1",
        "-f", "f32le", "pipe:1",
    ], check=True, capture_output=True)
    return np.frombuffer(decoded.stdout, dtype="<f4").astype(np.float64)


def format_time(milliseconds: float) -> str:
    value = round(milliseconds)
    return f"{value // 3600000:02}:{value // 60000 % 60:02}:{value // 1000 % 60:02},{value % 1000:03}"


def assemble() -> tuple[np.ndarray, list[dict]]:
    metadata = json.loads((ROOT / "public/v3/narration/timing.json").read_text())
    voiceover = np.zeros(RATE * DURATION)
    captions = []
    phrases = []
    windows = []
    for segment in metadata:
        end_seconds = segment["words"][-1]["endMs"] / 1000
        speed = max(1.0, (end_seconds + 0.12) / segment["availableSeconds"])
        if speed > 1.18:
            raise RuntimeError(f"Speech requires an excessive time fit: {segment['name']}")
        audio = decode(ROOT / f"public/v3/narration/{segment['name']}.mp3", speed)
        audio = audio[:round((end_seconds + 0.12) / speed * RATE)]
        audio *= min(2.0, 0.65 / max(np.max(np.abs(audio)), 1e-8))
        audio[-480:] *= np.linspace(1, 0, 480)
        offset = round(segment["startSeconds"] * RATE)
        end = offset + len(audio)
        if end > len(voiceover) or (windows and segment["startSeconds"] < windows[-1]["endSeconds"]):
            raise RuntimeError("Speech overlaps or exceeds the timeline")
        voiceover[offset:end] += audio
        tokens = re.findall(r"[\w-]+[.,!?]?", segment["text"])
        if len(tokens) != len(segment["words"]):
            raise RuntimeError(f"Script and speech token count differs: {segment['name']}")
        timed = [dict(word, text=tokens[index]) for index, word in enumerate(segment["words"])]
        for index in range(len(timed) - 2, -1, -1):
            if timed[index]["text"] == "Do" and timed[index + 1]["text"].startswith("Kit"):
                timed[index]["text"] = "DoKit" + timed[index + 1]["text"][3:]
                timed[index]["endMs"] = timed[index + 1]["endMs"]
                del timed[index + 1]
        for index, word in enumerate(timed):
            captions.append({
                "text": " " + word["text"],
                "startMs": round(segment["startSeconds"] * 1000 + word["startMs"] / speed, 2),
                "endMs": round(segment["startSeconds"] * 1000 + word["endMs"] / speed, 2),
                "timestampMs": None, "confidence": None,
                "pageBreakAfter": word["text"].endswith((".", "?", ",")) or index == len(timed) - 1,
            })
        text = segment["text"].replace("Do Kit", "DoKit")
        phrases.append({"startMs": round(segment["startSeconds"] * 1000), "endMs": round(end / RATE * 1000), "text": text})
        windows.append({"name": segment["name"], "startSeconds": segment["startSeconds"], "endSeconds": end / RATE, "timeFit": speed})
        print(f"Aligned {segment['name']}: {segment['startSeconds']:.2f}–{end / RATE:.2f}s ({speed:.3f}x)")
    folder = ROOT / "public/v3/audio"
    write_wav(folder / "voiceover.wav", voiceover)
    (folder / "speech-windows.json").write_text(json.dumps(windows, indent=2))
    (ROOT / "public/v3/captions.json").write_text(json.dumps(captions, indent=2))
    (ROOT / "public/v3/caption-phrases.json").write_text(json.dumps(phrases, indent=2))
    subtitles = "\n\n".join(f"{i + 1}\n{format_time(p['startMs'])} --> {format_time(p['endMs'])}\n{p['text']}" for i, p in enumerate(phrases))
    (ROOT / "dokit-38s-captions.srt").write_text(subtitles + "\n", encoding="utf-8")
    return voiceover, windows


def note(midi: int, duration: float, kind: str) -> np.ndarray:
    time = np.arange(round(duration * RATE)) / RATE
    frequency = 440 * 2 ** ((midi - 69) / 12)
    if kind == "pluck":
        tone = np.sin(2 * np.pi * frequency * time) + 0.27 * np.sin(4 * np.pi * frequency * time)
        envelope = (1 - np.exp(-time * 180)) * np.exp(-time * 4.8)
    elif kind == "bass":
        tone = np.sin(2 * np.pi * frequency * time) + 0.12 * np.sin(4 * np.pi * frequency * time)
        envelope = (1 - np.exp(-time * 70)) * np.exp(-time * 2.9)
    else:
        tone = np.sin(2 * np.pi * frequency * time) + 0.15 * np.sin(6 * np.pi * frequency * time)
        envelope = (1 - np.exp(-time * 8)) * np.exp(-time * 0.8)
    envelope *= np.minimum(1, np.maximum(0, (duration - time) * 12))
    return tone * envelope


def add(target: np.ndarray, start: float, samples: np.ndarray, gain: float, pan: float = 0) -> None:
    offset = max(0, round(start * RATE))
    count = min(len(samples), len(target) - offset)
    if count <= 0:
        return
    gains = np.array([np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)])
    target[offset:offset + count] += samples[:count, None] * gains * gain


def original_score(windows: list[dict]) -> tuple[np.ndarray, np.ndarray]:
    music = np.zeros((RATE * DURATION, 2))
    effects = np.zeros_like(music)
    beat = 60 / 112
    chords = [(52, 56, 59, 64), (49, 52, 56, 61), (45, 49, 52, 57), (47, 51, 54, 59)]
    random = np.random.default_rng(41)
    for step in range(int(35 / beat)):
        start = step * beat
        chord = chords[(step // 8) % 4]
        if step % 4 == 0:
            for pitch in chord:
                add(music, start, note(pitch + 12, beat * 5, "pad"), 0.032)
            add(music, start, note(chord[0] - 12, beat * 1.7, "bass"), 0.10)
        melody = [0, 2, 1, 3, 2, 1, 3, 2][step % 8]
        add(music, start + beat * 0.08, note(chord[melody] + 24, 0.9, "pluck"), 0.075, (-1 if step % 2 else 1) * 0.32)
        if start > 4.8:
            time = np.arange(round(0.15 * RATE)) / RATE
            kick = np.sin(2 * np.pi * (58 * time + 0.8 * (1 - np.exp(-time * 30)))) * np.exp(-time * 29)
            add(music, start, kick, 0.13 if step % 2 == 0 else 0.045)
            hiss = random.normal(0, 1, round(0.055 * RATE)) * np.exp(-np.arange(round(0.055 * RATE)) / RATE * 95)
            add(music, start + beat / 2, hiss, 0.02, 0.35)
    # Original three-note signature resolves into the release card.
    for start, pitch in [(35, 76), (35.28, 80), (35.56, 83)]:
        add(music, start, note(pitch, 2.3, "pluck"), 0.14)
    for start in [0.9, 1.65, 2.35]:
        add(effects, start, note(78, 0.22, "pluck"), 0.025)
    for start in [11.25, 12.05, 15.4, 19.5]:
        time = np.arange(round(0.018 * RATE)) / RATE
        click = random.normal(0, 1, len(time)) * np.exp(-time * 430)
        add(effects, start, click, 0.045)
    for start in [12.6, 16.65, 21.03]:
        add(effects, start, note(83, 0.62, "pluck"), 0.065)
        add(effects, start + 0.09, note(88, 0.56, "pluck"), 0.035)
    for start in [4.82, 9.85, 14.35, 18.68, 22.8, 28.82, 34.78]:
        time = np.arange(round(0.35 * RATE)) / RATE
        whoosh = random.normal(0, 1, len(time))
        whoosh = np.convolve(whoosh, np.ones(32) / 32, mode="same") * np.sin(np.pi * time / 0.35) ** 2
        add(effects, start, whoosh, 0.045)
    timeline = np.arange(len(music)) / RATE
    duck = np.ones(len(music))
    for window in windows:
        attack = np.clip((timeline - (window["startSeconds"] - 0.14)) / 0.14, 0, 1)
        release = np.clip((window["endSeconds"] + 0.22 - timeline) / 0.22, 0, 1)
        duck = np.minimum(duck, 1 - 0.64 * np.minimum(attack, release))
    fade = np.minimum(np.clip(timeline / 0.6, 0, 1), np.clip((DURATION - timeline) / 0.8, 0, 1))
    music *= (duck * fade)[:, None]
    effects *= fade[:, None]
    return music, effects


def prepare() -> None:
    voice, windows = assemble()
    music, effects = original_score(windows)
    folder = ROOT / "public/v3/audio"
    write_wav(folder / "original-score-ducked.wav", music)
    write_wav(folder / "interface-sounds.wav", effects)
    write_wav(folder / "mix-preview.wav", voice[:, None] + music + effects)
    captions = json.loads((ROOT / "public/v3/captions.json").read_text())
    source = '''import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BasicCaptions} from '../v2/vendor/basic-captions';

/** Exact speech boundaries; the literal array remains editable in Studio. */
export const PromoCaptions = () => {
  const {width} = useVideoConfig();
  const frame = useCurrentFrame();
  const portrait = width < 1200;
  // Bound caption pages to spoken intervals; the release headline captions the outro.
  const isSpeechVisible = RANGES.some(([start, end]) => frame >= start && frame <= end) && frame < 1040;
  return <BasicCaptions
    width={portrait ? 680 : 1150}
    premountFor={30}
    style={{position:'absolute', bottom:portrait ? 240 : 110, left:'50%', translate:'-50% 0px', scale:portrait ? 0.88 : 0.7, transformOrigin:'bottom center', opacity:isSpeechVisible ? 1 : 0}}
    captions=CAPTIONS
  />;
};
'''
    source = source.replace("CAPTIONS", "{" + json.dumps(captions, indent=2) + "}")
    ranges = [[int(window["startSeconds"] * 30), int((window["endSeconds"] + 0.10) * 30)] for window in windows]
    source = source.replace("RANGES", json.dumps(ranges))
    (ROOT / "src/v3/PromoCaptions.tsx").write_text(source, encoding="utf-8")
    print(f"Prepared exactly {DURATION}s of separate audio stems and {len(captions)} caption words.")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "speech":
        asyncio.run(synthesize())
    else:
        prepare()
