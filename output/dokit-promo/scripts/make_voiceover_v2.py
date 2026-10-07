"""Generate DoKit V2's original narration and exact word timing metadata.

Install edge-tts==7.2.8 in .tools/python first. The script sends only the
promotional sentences below to Microsoft's public speech service; no project
files, app data, credentials, or reference audio are transmitted.
"""

import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / ".tools" / "python"))
import edge_tts

VOICE = "en-US-GuyNeural"
SEGMENTS = [
    ("hook", 0.20, 3.70, "Too many tabs. Too many small tasks."),
    ("meet", 4.25, 4.45, "Meet Do Kit. Forty-one free tools, together in your browser."),
    ("mobile", 9.35, 5.30, "On your phone or your laptop. Find your tool. No login required."),
    ("documents", 15.40, 6.20, "Turn Markdown notes into a clear document. Write, preview, and export to PDF."),
    ("regex", 22.35, 5.25, "Test patterns and see exactly what matches, with the Regex Builder."),
    ("invoice", 28.35, 5.25, "Build client paperwork with line items and totals you can preview."),
    ("benefit", 34.25, 3.45, "Less switching. More doing. Wherever you work."),
    ("outro", 38.25, 3.55, "Do Kit. Browse all tools, and keep moving."),
]


async def synthesize(name: str, text: str) -> dict:
    output = ROOT / "public" / "v2" / "narration"
    output.mkdir(parents=True, exist_ok=True)
    communicator = edge_tts.Communicate(
        text, VOICE, rate="+3%", pitch="-2Hz", boundary="WordBoundary"
    )
    words = []
    with (output / f"{name}.mp3").open("wb") as audio_file:
        async for chunk in communicator.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({
                    "text": chunk["text"],
                    "startMs": chunk["offset"] / 10000,
                    "endMs": (chunk["offset"] + chunk["duration"]) / 10000,
                })
    if not words:
        raise RuntimeError(f"No timing data for {name}")
    print(f"{name}: {len(words)} words, speech ends {words[-1]['endMs'] / 1000:.2f}s")
    return {"name": name, "text": text, "voice": VOICE, "words": words}


async def main() -> None:
    results = []
    for name, start, available, text in SEGMENTS:
        metadata = await synthesize(name, text)
        metadata.update({"startSeconds": start, "availableSeconds": available})
        results.append(metadata)
    target = ROOT / "public" / "v2" / "narration" / "timing.json"
    target.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {target.relative_to(ROOT)}")


if __name__ == "__main__":
    asyncio.run(main())
