"""Package the self-contained editable video without caches or dependencies."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    required = [
        ".gitignore", "package.json", "package-lock.json", "tsconfig.json",
        "README.md", "creative-brief.md", "qa-report.md",
    ]
    files = [root / name for name in required]
    for folder in ("src", "public", "scripts"):
        files.extend(
            path for path in (root / folder).rglob("*")
            if path.is_file() and "__pycache__" not in path.parts
        )
    for path in files:
        if not path.is_file():
            raise FileNotFoundError(path)

    target = root / "dokit-promo-editable-source.zip"
    with ZipFile(target, "w", compression=ZIP_DEFLATED, compresslevel=6) as archive:
        for path in sorted(set(files)):
            archive.write(path, "dokit-promo/" + path.relative_to(root).as_posix())
    with ZipFile(target) as archive:
        failed = archive.testzip()
        if failed is not None:
            raise RuntimeError(f"ZIP integrity failed: {failed}")
        print(f"Verified {len(archive.namelist())} source files")
    print(f"{target} ({target.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
