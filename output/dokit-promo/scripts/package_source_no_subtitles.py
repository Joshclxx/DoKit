"""Package the subtitle-free cut while preserving previous source archives."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    required = [
        ".gitignore", "package.json", "package-lock.json", "tsconfig.json",
        "README.md", "README-v2.md", "README-no-subtitles.md",
        "creative-brief.md", "creative-brief-v2.md",
        "qa-report.md", "qa-report-v2.md", "qa-report-no-subtitles.md",
    ]
    files = [root / name for name in required]
    for folder in ("src", "public", "scripts"):
        files.extend(path for path in (root / folder).rglob("*")
                     if path.is_file() and "__pycache__" not in path.parts)
    for path in files:
        if not path.is_file():
            raise FileNotFoundError(path)
    target = root / "dokit-promo-no-subtitles-editable-source.zip"
    with ZipFile(target, "w", compression=ZIP_DEFLATED, compresslevel=6) as archive:
        for path in sorted(set(files)):
            archive.write(path, "dokit-promo-no-subtitles/" + path.relative_to(root).as_posix())
    with ZipFile(target) as archive:
        failed = archive.testzip()
        if failed is not None:
            raise RuntimeError(f"ZIP integrity failed: {failed}")
        if any(".tools/" in name or "node_modules/" in name for name in archive.namelist()):
            raise RuntimeError("Unexpected cache or executable in source archive")
        print(f"Verified {len(archive.namelist())} source files")
    print(f"{target} ({target.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
