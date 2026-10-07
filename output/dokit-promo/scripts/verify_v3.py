"""Verify deliverable dimensions, timing, audio, badges and the 90-frame release hold."""

import hashlib
import json
import subprocess
import wave
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ENCODER = ROOT / ".tools/encoder/ffmpeg.exe"
PROBE = ROOT / ".tools/encoder/ffprobe.exe"
REPORT = ROOT / "qa/v3/no-subtitles-verification.json"
RATE = 48000
RESULTS = {}
LOGO_HASHES = {
    "dokit_logo.svg": "7c683bd769752d12a30d68d69f00fe39a3b3f0bd1c17d515be357278be60c167",
    "dokit_logo_title.svg": "e59ec0da74b86984d5f0e36f65de7dd9ababda94009fef6b4799d19e725a00e0",
}


def probe(path: Path) -> dict:
    completed = subprocess.run([str(PROBE), "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)], check=True, capture_output=True, text=True)
    return json.loads(completed.stdout)


def verify_logo(name: str) -> str:
    original = ROOT.parent.parent / "public" / name
    included = ROOT / "public/v3/brand" / name
    expected = LOGO_HASHES[name]
    if original.is_file() and hashlib.sha256(original.read_bytes()).hexdigest() != expected:
        raise RuntimeError(f"Project original differs from the verified production logo: {name}")
    actual = hashlib.sha256(included.read_bytes()).hexdigest()
    if expected != actual:
        raise RuntimeError(f"Original SVG bytes changed: {name}")
    return actual


def verify_audio() -> dict:
    folder = ROOT / "public/v3/audio"
    stems = {}
    for name in ["voiceover", "original-score-ducked", "interface-sounds"]:
        with wave.open(str(folder / f"{name}.wav"), "rb") as source:
            if source.getframerate() != RATE or source.getnframes() != RATE * 38:
                raise RuntimeError(f"Incorrect audio stem length: {name}")
            samples = np.frombuffer(source.readframes(source.getnframes()), dtype="<i2").reshape(-1, source.getnchannels()) / 32768
            if np.max(np.abs(samples)) >= 0.999:
                raise RuntimeError(f"Clipped audio stem: {name}")
            stems[name] = samples
    windows = json.loads((folder / "speech-windows.json").read_text())
    margins = []
    for window in windows:
        start, end = round(window["startSeconds"] * RATE), round(window["endSeconds"] * RATE)
        voice_rms = np.sqrt(np.mean(stems["voiceover"][start:end] ** 2))
        music_rms = np.sqrt(np.mean(stems["original-score-ducked"][start:end] ** 2))
        margin = 20 * np.log10(voice_rms / max(music_rms, 1e-9))
        margins.append({"name": window["name"], "voiceAboveMusicDb": round(float(margin), 2)})
        if margin < 14:
            raise RuntimeError(f"Narration is insufficiently above music: {window['name']}")
    return {"stemDurationSeconds": 38, "speechWindows": windows, "voiceMusicMargins": margins}


def measure_loudness(path: Path) -> dict:
    completed = subprocess.run([str(ENCODER), "-hide_banner", "-i", str(path), "-vn", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], check=True, capture_output=True, text=True)
    start = completed.stderr.rfind('{')
    measurement, _ = json.JSONDecoder().raw_decode(completed.stderr[start:])
    if not -16.8 <= float(measurement["input_i"]) <= -15.2:
        raise RuntimeError(f"Unexpected integrated loudness: {path.name}")
    if float(measurement["input_tp"]) > -1.2:
        raise RuntimeError(f"Unexpected true peak: {path.name}")
    return measurement


def verify_release(path: Path, width: int, height: int) -> dict:
    # Decode every final frame, rather than checking only two endpoint stills.
    decoded = subprocess.run([str(ENCODER), "-v", "error", "-i", str(path), "-vf", "select=gte(n\\,1050)", "-fps_mode", "passthrough", "-frames:v", "90", "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"], check=True, capture_output=True)
    frames = np.frombuffer(decoded.stdout, dtype=np.uint8)
    if frames.size != 90 * width * height * 3:
        raise RuntimeError("The release hold does not contain exactly 90 frames")
    frames = frames.reshape(90, height, width, 3)
    # Cream glyphs on teal are isolated from the moving mascot and logo glow.
    bounds = (160, 540, 1490, 673) if width == 1920 else (84, 795, 996, 1010)
    x1, y1, x2, y2 = bounds
    title = frames[:, y1:y2, x1:x2]
    masks = (title[..., 0] > 220) & (title[..., 1] > 220) & (title[..., 2] > 190)
    count = masks.sum(axis=(1, 2))
    if int(count.min()) < 4000:
        raise RuntimeError("Release headline is missing or faded")
    reference = masks[0]
    similarity = ((masks & reference).sum(axis=(1, 2)) / np.maximum((masks | reference).sum(axis=(1, 2)), 1))
    if float(similarity.min()) < 0.975:
        raise RuntimeError("Release headline changes or fades within the final three seconds")
    poster = ROOT / ("poster-38s-landscape.png" if width == 1920 else "poster-38s-vertical.png")
    Image.fromarray(frames[45]).save(poster)
    return {"startSeconds": 35, "endSeconds": 38, "heldFrames": 90, "minimumHeadlineMaskSimilarity": round(float(similarity.min()), 5)}


def verify_video(name: str, width: int, height: int) -> dict:
    path = ROOT / name
    metadata = probe(path)
    video = next(stream for stream in metadata["streams"] if stream["codec_type"] == "video")
    audio = next(stream for stream in metadata["streams"] if stream["codec_type"] == "audio")
    expected = {"width": width, "height": height, "codec_name": "h264", "pix_fmt": "yuv420p", "avg_frame_rate": "30/1", "nb_frames": "1140"}
    for key, value in expected.items():
        if video.get(key) != value:
            raise RuntimeError(f"Incorrect {key} for {name}: {video.get(key)}")
    if abs(float(video["duration"]) - 38) > 0.002:
        raise RuntimeError(f"Incorrect video duration: {name}")
    if audio["codec_name"] != "aac" or audio["sample_rate"] != "48000" or audio["channels"] != 2:
        raise RuntimeError(f"Incorrect audio format: {name}")
    if abs(float(metadata["format"]["duration"]) - 38) > 0.025:
        raise RuntimeError(f"Incorrect container duration: {name}")
    subprocess.run([str(ENCODER), "-v", "error", "-xerror", "-i", str(path), "-f", "null", "-"], check=True, capture_output=True)
    return {"video": video, "audio": audio, "bytes": path.stat().st_size, "completeDecode": "passed", "loudness": measure_loudness(path), "releaseHold": verify_release(path, width, height)}


def main() -> None:
    RESULTS["logos"] = {name: verify_logo(name) for name in ["dokit_logo.svg", "dokit_logo_title.svg"]}
    RESULTS["audio"] = verify_audio()
    RESULTS["landscape"] = verify_video("dokit-38s-landscape-no-subtitles.mp4", 1920, 1080)
    RESULTS["vertical"] = verify_video("dokit-38s-vertical-no-subtitles.mp4", 1080, 1920)
    with Image.open(ROOT / "kit-transparent.png") as mascot:
        if mascot.mode != "RGBA" or mascot.getextrema()[3] != (0, 255):
            raise RuntimeError("The reusable mascot lacks real transparency")
        RESULTS["mascot"] = {"dimensions": mascot.size, "mode": mascot.mode, "alphaExtrema": mascot.getextrema()[3]}
    REPORT.write_text(json.dumps(RESULTS, indent=2), encoding="utf-8")
    print("PASS: both 38-second MP4s, 90-frame release holds, audio levels, SVG identity and transparent mascot.")
    print(f"Report: {REPORT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
