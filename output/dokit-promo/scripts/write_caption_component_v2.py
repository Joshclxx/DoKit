"""Write source-editable caption tokens from the synthesized Caption JSON.

Run after assembling narration. Studio can edit each inline token in the
resulting component. Regenerating this file intentionally resets those edits.
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
captions = json.loads((ROOT / "public/v2/captions.json").read_text(encoding="utf-8"))
windows = json.loads((ROOT / "public/v2/audio/speech-windows.json").read_text(encoding="utf-8"))

prefix = """import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BasicCaptions} from './vendor/basic-captions';

// Generated from Caption JSON; tokens stay inline for the Studio caption editor.
export const NarrationCaptions = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const speechWindows = [
"""
window_rows = [f"    {{start: {window['startSeconds']:.6f}, end: {window['endSeconds']:.6f}}}," for window in windows]
middle = """
  ];
  const visible = speechWindows.some(({start, end}) => time >= start && time <= end + 0.14);
  return <div style={{position: 'absolute', inset: 0, opacity: visible ? 1 : 0, pointerEvents: 'none'}}>
    <BasicCaptions name="Narration captions / Exact word timing" premountFor={fps} width={1450} combineTokensWithinMilliseconds={1800} style={{position: 'absolute', left: 235, bottom: 54, scale: 0.63, transformOrigin: 'center bottom'}} captions={[
"""
rows = []
for caption in captions:
    values = ", ".join(f"{key}: {json.dumps(value)}" for key, value in caption.items())
    rows.append("      {" + values + "},")
suffix = """
    ]} />
  </div>;
};
"""
target = ROOT / "src/v2/NarrationCaptions.tsx"
target.write_text(prefix + "\n".join(window_rows) + middle + "\n".join(rows) + suffix, encoding="utf-8")
print(f"Wrote {len(rows)} inline, editable caption tokens.")
