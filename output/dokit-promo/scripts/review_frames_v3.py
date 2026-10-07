"""Assemble full-resolution render checkpoints into visual review sheets."""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
FRAMES = [90, 230, 340, 390, 476, 517, 601, 650, 775, 953, 1050, 1117, 1139]
CONFIGURATIONS = [
    ("landscape-fixed", (480, 270), (4, 4), "landscape-fixed-review.jpg"),
    ("vertical", (270, 480), (7, 2), "vertical-review.jpg"),
]

for folder, size, grid, name in CONFIGURATIONS:
    sheet = Image.new("RGB", (size[0] * grid[0], (size[1] + 35) * grid[1]), "#eeeeee")
    labels = ImageDraw.Draw(sheet)
    for index, frame in enumerate(FRAMES):
        source = ROOT / "qa/v3" / folder / f"element-{frame:04d}.png"
        if not source.exists():
            raise RuntimeError(f"Missing review frame: {source}")
        x = index % grid[0] * size[0]
        y = index // grid[0] * (size[1] + 35)
        with Image.open(source) as image:
            sheet.paste(image.resize(size), (x, y + 30))
        labels.text((x + 8, y + 8), str(frame), fill="black")
    sheet.save(ROOT / "qa/v3" / name, quality=95)
