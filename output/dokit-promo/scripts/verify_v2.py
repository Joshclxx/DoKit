"""Inspect exported media, caption timing, stems, and preserved V1 artifacts."""

import hashlib
import json
import re
import wave
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
QA = ROOT / "qa/v2"


def main() -> None:
    media = json.loads((QA / "media-info.json").read_text(encoding="utf-8-sig"))
    video = next(stream for stream in media["streams"] if stream["codec_type"] == "video")
    audio = next(stream for stream in media["streams"] if stream["codec_type"] == "audio")
    assert (video["width"], video["height"], video["nb_frames"]) == (1920, 1080, "1260")
    assert video["avg_frame_rate"] == "30/1" and float(video["duration"]) == 42
    assert video["codec_name"] == "h264" and video["pix_fmt"] == "yuv420p"
    assert video["color_space"] == "bt709"
    assert audio["codec_name"] == "aac" and audio["channels"] == 2
    assert audio["sample_rate"] == "48000" and float(audio["duration"]) == 42
    captions = json.loads((ROOT / "public/v2/captions.json").read_text(encoding="utf-8"))
    windows = json.loads((ROOT / "public/v2/audio/speech-windows.json").read_text(encoding="utf-8"))
    assert len(captions) == 77 and sum(token["pageBreakAfter"] for token in captions) == 25
    previous_end = 0
    for token in captions:
        assert token["text"].startswith(" ") and previous_end <= token["startMs"] < token["endMs"] <= 42000
        assert token["timestampMs"] is None and token["confidence"] is None
        assert any(window["startSeconds"] * 1000 <= token["startMs"] < token["endMs"] <= window["endSeconds"] * 1000 for window in windows)
        previous_end = token["endMs"]
    for filename, channels in [("voiceover.wav", 1), ("keep-moving-ducked.wav", 2), ("interface-sounds.wav", 2)]:
        with wave.open(str(ROOT / "public/v2/audio" / filename), "rb") as source:
            assert source.getframerate() == 48000 and source.getnchannels() == channels
            assert source.getnframes() == 42 * 48000 and source.getsampwidth() == 2
    expected = {
        "dokit-promo-1080p.mp4": "b405590b2473ffe26bb84a50d51fbddaac621e293bb90fed1aa880d8cf03225c",
        "dokit-promo-editable-source.zip": "85e1bbe334960a5885365aebe9028295cab614a055fd9326223a82fe0be8cfb3",
    }
    for filename, checksum in expected.items():
        assert hashlib.sha256((ROOT / filename).read_bytes()).hexdigest() == checksum
    reference = (ROOT / "build/basic-captions-reference.md").read_text(encoding="utf-8")
    code = re.search(r"```tsx[^\n]*\n(.*?)\n```", reference, re.S).group(1) + "\n"
    assert (ROOT / "src/v2/vendor/basic-captions.tsx").read_text(encoding="utf-8") == code
    frames = [0, 30, 75, 115, 126, 240, 276, 398, 456, 548, 629, 666, 720, 798, 846, 888, 997, 1026, 1073, 1137, 1146, 1230, 1259]
    paths = sorted((QA / "encoded-frames").glob("frame-*.png"))
    assert len(paths) == len(frames)
    sheet = Image.new("RGB", (1920, 6 * 296), "#06251a")
    draw = ImageDraw.Draw(sheet)
    for index, (path, frame) in enumerate(zip(paths, frames)):
        with Image.open(path) as source:
            assert source.size == (1920, 1080)
            thumbnail = source.convert("RGB").resize((480, 270))
        column, row = index % 4, index // 4
        sheet.paste(thumbnail, (column * 480, row * 296))
        draw.text((column * 480 + 12, row * 296 + 277), f"Frame {frame} / {frame / 30:.2f}s", fill="#d2eee0")
    sheet.save(QA / "encoded-contact-sheet.jpg", quality=94)
    # Poster comes from the actual final encoded MP4, without changing its pixels.
    with Image.open(paths[21]) as poster:
        poster.save(ROOT / "poster-v2.png")
    report = {"media": "passed", "captionWords": len(captions), "captionPages": 25,
              "stems": "42s / 48kHz PCM16", "preservedV1": "passed", "officialCaptionsSource": "unchanged",
              "encodedFramesForVisualReview": frames}
    (QA / "data-verification.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
