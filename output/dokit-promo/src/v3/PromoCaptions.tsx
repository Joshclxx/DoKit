import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BasicCaptions} from '../v2/vendor/basic-captions';

/** Exact speech boundaries; the literal array remains editable in Studio. */
export const PromoCaptions = () => {
  const {width} = useVideoConfig();
  const frame = useCurrentFrame();
  const portrait = width < 1200;
  // Bound caption pages to spoken intervals; the release headline captions the outro.
  const isSpeechVisible = [[16, 68], [163, 276], [313, 354], [453, 496], [570, 679], [703, 816], [883, 978], [1060, 1137]].some(([start, end]) => frame >= start && frame <= end) && frame < 1040;
  return <BasicCaptions
    width={portrait ? 680 : 1150}
    premountFor={30}
    style={{position:'absolute', bottom:portrait ? 240 : 110, left:'50%', translate:'-50% 0px', scale:portrait ? 0.88 : 0.7, transformOrigin:'bottom center', opacity:isSpeechVisible ? 1 : 0}}
    captions={[
  {
    "text": " Small",
    "startMs": 649.5,
    "endMs": 996.04,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " tasks",
    "startMs": 1008.42,
    "endMs": 1429.21,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " piling",
    "startMs": 1441.58,
    "endMs": 1800.5,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " up?",
    "startMs": 1812.88,
    "endMs": 2072.79,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Meet",
    "startMs": 5549.5,
    "endMs": 5809.42,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " DoKit.",
    "startMs": 5821.79,
    "endMs": 6465.33,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Your",
    "startMs": 7318.79,
    "endMs": 7578.71,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " everyday",
    "startMs": 7591.08,
    "endMs": 7950.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " browser",
    "startMs": 7962.38,
    "endMs": 8346.04,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " toolkit.",
    "startMs": 8358.42,
    "endMs": 8989.62,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Build",
    "startMs": 10549.5,
    "endMs": 10821.79,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " invoices,",
    "startMs": 10834.17,
    "endMs": 11601.5,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " compress",
    "startMs": 15199.5,
    "endMs": 15657.42,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " images,",
    "startMs": 15669.79,
    "endMs": 16325.75,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " and",
    "startMs": 19093.67,
    "endMs": 19256.77,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " create",
    "startMs": 19268.46,
    "endMs": 19594.69,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " QR",
    "startMs": 19606.3,
    "endMs": 19944.19,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " codes.",
    "startMs": 19955.84,
    "endMs": 20491.77,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " All",
    "startMs": 21295.26,
    "endMs": 21516.65,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " in",
    "startMs": 21528.26,
    "endMs": 21644.76,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " one",
    "startMs": 21656.45,
    "endMs": 21854.54,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " place.",
    "startMs": 21866.15,
    "endMs": 22437.03,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Forty-one",
    "startMs": 23549.5,
    "endMs": 24131.17,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " free",
    "startMs": 24143.58,
    "endMs": 24354.0,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " tools.",
    "startMs": 24366.33,
    "endMs": 24960.37,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " No",
    "startMs": 25813.88,
    "endMs": 26036.67,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " account",
    "startMs": 26049.0,
    "endMs": 26383.17,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " required.",
    "startMs": 26395.54,
    "endMs": 27001.96,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Your",
    "startMs": 29549.5,
    "endMs": 29797.04,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " everyday",
    "startMs": 29809.42,
    "endMs": 30180.71,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " tasks,",
    "startMs": 30193.08,
    "endMs": 30836.67,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " together",
    "startMs": 30960.42,
    "endMs": 31393.58,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " in",
    "startMs": 31405.96,
    "endMs": 31529.71,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " one",
    "startMs": 31542.08,
    "endMs": 31740.08,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " toolkit.",
    "startMs": 31752.46,
    "endMs": 32408.42,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " DoKit.",
    "startMs": 35444.84,
    "endMs": 36093.63,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  },
  {
    "text": " Coming",
    "startMs": 36907.08,
    "endMs": 37237.38,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": false
  },
  {
    "text": " soon.",
    "startMs": 37249.18,
    "endMs": 37685.63,
    "timestampMs": null,
    "confidence": null,
    "pageBreakAfter": true
  }
]}
  />;
};
