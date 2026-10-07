"""Align narration and Caption JSON to the 42-second editable timeline.

FFmpeg decodes and gently time-fits the generated speech, without changing its
pitch. Exact synthesizer word boundaries receive the same time scaling.
"""

import json
import re
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RATE = 48000
ENCODER = ROOT / ".tools" / "encoder" / "ffmpeg.exe"
PHRASE_LENGTHS = {
    "hook": [3, 4], "meet": [2, 3, 4], "mobile": [3, 3, 3, 3],
    "documents": [3, 4, 2, 4], "regex": [2, 5, 4],
    "invoice": [3, 3, 5], "benefit": [2, 2, 3], "outro": [1, 3, 3],
}


def read_audio(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as source:
        if source.getframerate() != RATE or source.getnchannels() != 1:
            raise RuntimeError("Unexpected narration format")
        return np.frombuffer(source.readframes(source.getnframes()), dtype="<i2") / 32768


def punctuation(tokens: list[dict], text: str) -> list[dict]:
    script_words = re.findall(r"[\w-]+[.,!?]?", text)
    if len(script_words) != len(tokens):
        raise RuntimeError(f"Script/timing token count differs: {text}")
    output = []
    for index, token in enumerate(tokens):
        output.append({**token, "text": script_words[index]})
    # The narrator pronounces the brand as two words; the caption uses its logo spelling.
    for index in range(len(output) - 2, -1, -1):
        if output[index]["text"] == "Do" and output[index + 1]["text"].startswith("Kit"):
            output[index]["text"] = "DoKit" + output[index + 1]["text"][3:]
            output[index]["endMs"] = output[index + 1]["endMs"]
            del output[index + 1]
    return output


def srt_time(milliseconds: float) -> str:
    total = round(milliseconds)
    return f"{total // 3600000:02}:{total // 60000 % 60:02}:{total // 1000 % 60:02},{total % 1000:03}"


def main() -> None:
    narration = ROOT / "public" / "v2" / "narration"
    metadata = json.loads((narration / "timing.json").read_text(encoding="utf-8"))
    timeline = np.zeros(RATE * 42)
    captions = []
    windows = []
    pages = []
    for segment in metadata:
        name = segment["name"]
        speech_end = segment["words"][-1]["endMs"] / 1000
        speed = max(1.0, (speech_end + 0.10) / segment["availableSeconds"])
        decoded = ROOT / "build" / f"voice-v2-{name}.wav"
        subprocess.run([
            str(ENCODER), "-hide_banner", "-loglevel", "error", "-y", "-i",
            str(narration / f"{name}.mp3"), "-af", f"atempo={speed:.8f}",
            "-ar", str(RATE), "-ac", "1", str(decoded),
        ], check=True)
        audio = read_audio(decoded)
        # Only retain the measured speech plus a short release, not service trailing silence.
        length = min(len(audio), round((speech_end + 0.09) / speed * RATE))
        audio = audio[:length]
        audio *= min(1.6, 0.71 / max(np.max(np.abs(audio)), 1e-8))
        audio[-min(len(audio), 480):] *= np.linspace(1, 0, min(len(audio), 480))
        offset = round(segment["startSeconds"] * RATE)
        if offset + length > len(timeline):
            raise RuntimeError(f"Narration {name} overruns the video")
        if windows and segment["startSeconds"] < windows[-1]["endSeconds"]:
            raise RuntimeError("Narration segments overlap")
        timeline[offset:offset + length] += audio
        words = punctuation(segment["words"], segment["text"])
        phrase_ends = set(np.cumsum(PHRASE_LENGTHS[name]).tolist())
        if sum(PHRASE_LENGTHS[name]) != len(words):
            raise RuntimeError(f"Caption phrase lengths differ for {name}")
        page_words = []
        for index, word in enumerate(words):
            start = segment["startSeconds"] * 1000 + word["startMs"] / speed
            end = segment["startSeconds"] * 1000 + word["endMs"] / speed
            page_words.append(word["text"])
            page_break = index + 1 in phrase_ends
            captions.append({
                "text": " " + word["text"], "startMs": round(start, 2),
                "endMs": round(end, 2), "timestampMs": None,
                "confidence": None, "pageBreakAfter": page_break,
            })
            if len(page_words) == 1:
                page_start = start
            if page_break:
                pages.append({"startMs": page_start, "endMs": end + 110, "text": " ".join(page_words)})
                page_words = []
        windows.append({
            "name": name, "startSeconds": segment["startSeconds"],
            "endSeconds": segment["startSeconds"] + length / RATE,
            "timeFit": round(speed, 6),
        })
        print(f"{name}: starts {segment['startSeconds']:.2f}s, ends {windows[-1]['endSeconds']:.2f}s, time fit {speed:.3f}x")
    output = ROOT / "public" / "v2" / "audio"
    output.mkdir(parents=True, exist_ok=True)
    pcm = (np.clip(timeline, -1, 1) * 32767).astype("<i2")
    with wave.open(str(output / "voiceover.wav"), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        wav.writeframes(pcm.tobytes())
    captions_file = ROOT / "public" / "v2" / "captions.json"
    captions_file.write_text(json.dumps(captions, indent=2) + "\n", encoding="utf-8")
    (output / "speech-windows.json").write_text(json.dumps(windows, indent=2) + "\n", encoding="utf-8")
    for index, page in enumerate(pages[:-1]):
        page["endMs"] = min(page["endMs"], pages[index + 1]["startMs"] - 1)
    subtitles = "\n\n".join(
        f"{index + 1}\n{srt_time(page['startMs'])} --> {srt_time(page['endMs'])}\n{page['text']}"
        for index, page in enumerate(pages)
    )
    (ROOT / "dokit-promo-v2-captions.srt").write_text(subtitles + "\n", encoding="utf-8")
    print(f"Validated {len(captions)} word boundaries and {len(pages)} caption pages.")


if __name__ == "__main__":
    main()
