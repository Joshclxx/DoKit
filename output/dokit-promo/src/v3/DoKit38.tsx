import {Audio} from '@remotion/media';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {AnticipationScene} from './AnticipationScene';
import {CompressionScene} from './CompressionScene';
import {IntroductionScene} from './IntroductionScene';
import {InvoiceScene} from './InvoiceScene';
import {ProblemScene} from './ProblemScene';
import {QrScene} from './QrScene';
import {ReleaseScene} from './ReleaseScene';
import {ValueScene} from './ValueScene';

/** Eight independently editable scenes. Short overlaps precede each brief boundary. */
export const DoKit38 = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor:'#f6f4e9'}}>
    <Audio name="Friendly English narration" src={staticFile('v3/audio/voiceover.wav')} premountFor={fps}/>
    <Audio name="Original instrumental music, ducked beneath speech" src={staticFile('v3/audio/original-score-ducked.wav')} premountFor={fps}/>
    <Audio name="Original clicks, transitions and completion chimes" src={staticFile('v3/audio/interface-sounds.wav')} premountFor={fps}/>
    <ProblemScene name="0–5 / Too many tasks" from={0} durationInFrames={155} premountFor={fps} headline={'Too many tasks.\nToo many tabs.'}/>
    <IntroductionScene name="5–10 / Meet DoKit" from={145} durationInFrames={160} premountFor={fps} headline="Meet DoKit."/>
    <InvoiceScene name="10–14.5 / Invoice Builder" from={295} durationInFrames={145} premountFor={fps} headline="Invoice Builder"/>
    <CompressionScene name="14.5–18.83 / Image Compressor" from={430} durationInFrames={140} premountFor={fps} headline="Image Compressor"/>
    <QrScene name="18.83–23 / QR Code Builder" from={560} durationInFrames={135} premountFor={fps} headline="QR Code Builder"/>
    <ValueScene name="23–29 / 41 free tools" from={685} durationInFrames={190} premountFor={fps} headline="41 free tools"/>
    <AnticipationScene name="29–35 / Get ready" from={865} durationInFrames={185} premountFor={fps} headline="Get ready for DoKit."/>
    <ReleaseScene name="35–38 / Platform coming soon" from={1040} durationInFrames={100} premountFor={fps} headline="DoKit is coming soon."/>
  </AbsoluteFill>;
};
