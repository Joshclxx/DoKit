"""Extract actual delivered MP4 frames for the final visual review."""

import subprocess
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ENCODER = ROOT / ".tools/encoder/ffmpeg.exe"
FRAMES = [0, 90, 230, 320, 340, 390, 476, 517, 601, 650, 775, 953, 1050, 1117, 1139]


def review(slug: str, thumbnail: tuple[int, int], columns: int) -> None:
    folder = ROOT / f"qa/v3/{slug}-no-subtitles-export"
    folder.mkdir(parents=True, exist_ok=True)
    selected = "+".join(f"eq(n\\,{frame})" for frame in FRAMES)
    subprocess.run([
        str(ENCODER), "-v", "error", "-i", str(ROOT / f"dokit-38s-{slug}-no-subtitles.mp4"),
        "-vf", f"select={selected}", "-fps_mode", "passthrough", "-y",
        str(folder / "checkpoint-%02d.png"),
    ], check=True)
    rows = (len(FRAMES) + columns - 1) // columns
    sheet = Image.new("RGB", (thumbnail[0] * columns, (thumbnail[1] + 30) * rows), "#eeeeee")
    labels = ImageDraw.Draw(sheet)
    for index, frame in enumerate(FRAMES):
        x = index % columns * thumbnail[0]
        y = index // columns * (thumbnail[1] + 30)
        with Image.open(folder / f"checkpoint-{index + 1:02d}.png") as source:
            sheet.paste(source.resize(thumbnail, Image.Resampling.LANCZOS), (x, y + 30))
        labels.text((x + 8, y + 8), f"Frame {frame} / {frame / 30:.2f}s", fill="black")
    sheet.save(ROOT / f"qa/v3/{slug}-no-subtitles-review.jpg", quality=95)
    print(f"Saved {slug} final-export review sheet.")


if __name__ == "__main__":
    review("landscape", (480, 270), 4)
    review("vertical", (270, 480), 5)
