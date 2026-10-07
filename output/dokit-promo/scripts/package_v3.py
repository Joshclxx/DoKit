"""Package only the new production's explicit sources, assets and evidence."""

import hashlib
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = ROOT / "dokit-38s-no-subtitles-editable-source.zip"
PREFIX = "dokit-38s-source/"


def package() -> None:
    included = {
        "package-lock.json", "README-v3.md", "creative-brief-v3.md", "qa-report-no-subtitles.md",
        "dokit-38s-captions.srt", "kit-transparent.png",
        "poster-38s-landscape.png", "poster-38s-vertical.png",
        "src/v2/vendor/basic-captions.tsx",
        "scripts/render-v3.ps1", "scripts/finish-v2.ps1", "scripts/prepare-windows-encoder.ps1",
        "scripts/prepare_assets_v3.py", "scripts/make_audio_v3.py", "scripts/verify_v3.py",
        "scripts/review_exports_v3.py", "scripts/package_v3.py",
        "qa/v3/no-subtitles-verification.json", "qa/v3/no-subtitles-audio-identity.json", "qa/v3/product-claims.txt",
        "qa/v3/landscape-no-subtitles-review.jpg", "qa/v3/vertical-no-subtitles-review.jpg",
    }
    for folder in [ROOT / "src/v3", ROOT / "public/v3"]:
        included.update(path.relative_to(ROOT).as_posix() for path in folder.rglob("*") if path.is_file())
    for name in included:
        if not (ROOT / name).is_file():
            raise RuntimeError(f"Required production file missing: {name}")
    configuration = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    configuration["scripts"] = {
        "studio": "remotion studio src/v3/index.ts --port=3001 --no-open",
        "typecheck": "tsc --noEmit",
        "render:windows": "powershell -NoProfile -File scripts/render-v3.ps1",
    }
    typescript = json.loads((ROOT / "tsconfig.json").read_text(encoding="utf-8"))
    typescript["include"] = ["src/v3", "src/v2/vendor/basic-captions.tsx"]
    manifest = {}
    with zipfile.ZipFile(ARCHIVE, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as output:
        for name in sorted(included):
            payload = (ROOT / name).read_bytes()
            output.writestr(PREFIX + name, payload)
            manifest[name] = hashlib.sha256(payload).hexdigest()
        generated = {"package.json": configuration, "tsconfig.json": typescript}
        for name, content in generated.items():
            payload = (json.dumps(content, indent=2) + "\n").encode("utf-8")
            output.writestr(PREFIX + name, payload)
            manifest[name] = hashlib.sha256(payload).hexdigest()
        output.writestr(PREFIX + "source-manifest.json", json.dumps(manifest, indent=2) + "\n")
    with zipfile.ZipFile(ARCHIVE) as output:
        if output.testzip() is not None:
            raise RuntimeError("Archive integrity check failed")
        for name, expected in manifest.items():
            if hashlib.sha256(output.read(PREFIX + name)).hexdigest() != expected:
                raise RuntimeError(f"Archive hash mismatch: {name}")
    (ROOT / "qa/v3/no-subtitles-source-package.json").write_text(json.dumps({
        "archive": ARCHIVE.name, "bytes": ARCHIVE.stat().st_size,
        "files": len(manifest), "integrity": "passed", "sha256": hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(),
        "sourceHashes": manifest,
    }, indent=2), encoding="utf-8")
    print(f"PASS: {ARCHIVE.name}, {len(manifest)} source files, {ARCHIVE.stat().st_size / 1048576:.1f} MiB.")


if __name__ == "__main__":
    package()
