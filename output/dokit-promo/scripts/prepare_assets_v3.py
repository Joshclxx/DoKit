"""Crop authentic interface pixels without reconstructing or changing the UI."""

import json
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SCREENS = ROOT / "public/v3/screens"


def crop(source: str, target: str, bounds: tuple[int, int, int, int]) -> None:
    with Image.open(SCREENS / source) as image:
        if bounds[2] > image.width or bounds[3] > image.height:
            raise RuntimeError(f"Crop exceeds captured pixels: {source}")
        image.crop(bounds).save(SCREENS / target, quality=97, subsampling=0)


def main() -> None:
    crop("home-desktop.jpg", "home-focus.jpg", (288, 90, 850, 580))
    crop("invoice-empty-full.jpg", "invoice-empty-focus.jpg", (309, 655, 837, 874))
    crop("invoice-edit-full.jpg", "invoice-items-focus.jpg", (309, 655, 837, 874))
    crop("invoice-preview-full.jpg", "invoice-result-focus.jpg", (326, 481, 819, 739))
    crop("compress-before.jpg", "compress-before-focus.jpg", (308, 190, 837, 575))
    crop("compress-result.jpg", "compress-result-focus.jpg", (309, 709, 837, 1078))
    crop("qr-before.jpg", "qr-input-empty.jpg", (309, 191, 837, 521))
    crop("qr-result.jpg", "qr-input-filled.jpg", (309, 191, 837, 521))
    crop("qr-result.jpg", "qr-code-focus.jpg", (409, 745, 744, 1077))
    # Full-page screenshots can contain unpainted offscreen cards. Each card was
    # filtered into the visible viewport and captured with its DOM geometry.
    captures = json.loads((SCREENS / "visible-card-geometry.json").read_text())
    for capture in captures:
        match = capture["bounds"]
        bounds = (round(match["x"]), round(match["y"]), round(match["x"] + match["width"]), round(match["y"] + match["height"]))
        crop(capture["file"], f"card-{capture['slug']}.jpg", bounds)
    sample = ROOT / "public/v3/sample-image.png"
    project_sample = ROOT.parent / "marketing/dokit-social-ad-v1.png"
    if project_sample.is_file():
        shutil.copyfile(project_sample, sample)
    elif not sample.is_file():
        raise RuntimeError("The original compression-demo sample image is missing")
    print("Prepared 10 focused UI assets, six real tool cards and the existing sample image.")


if __name__ == "__main__":
    main()
