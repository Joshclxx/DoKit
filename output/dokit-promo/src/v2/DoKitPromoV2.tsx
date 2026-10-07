import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HookV2} from './HookV2';
import {MeetV2} from './MeetV2';
import {MobileV2} from './MobileV2';
import {DocumentsV2} from './DocumentsV2';
import {RegexV2} from './RegexV2';
import {InvoiceV2} from './InvoiceV2';
import {BenefitsV2} from './BenefitsV2';
import {OutroV2} from './OutroV2';

/** Eight editable scenes with seven 12-frame overlaps: exactly 42 seconds. */
export const DoKitPromoV2 = () => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor: '#061713'}}>
    <Audio name="Natural English narration / Original DoKit script" premountFor={fps} src={staticFile('v2/audio/voiceover.wav')} durationInFrames={1260} volume={1} />
    <Audio name="Original music / Speech-ducked score" premountFor={fps} src={staticFile('v2/audio/keep-moving-ducked.wav')} durationInFrames={1260} volume={1} />
    <Audio name="Subtle synchronized clicks, swells, and sonic logo" premountFor={fps} src={staticFile('v2/audio/interface-sounds.wav')} durationInFrames={1260} volume={0.60} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Problem / Too many tabs" durationInFrames={132} premountFor={fps}><HookV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Solution / Meet DoKit" durationInFrames={162} premountFor={fps}><MeetV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Mobile / Your phone, your laptop" durationInFrames={192} premountFor={fps}><MobileV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-bottom'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Mobile Markdown to PDF" durationInFrames={222} premountFor={fps}><DocumentsV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Mobile Regex Builder" durationInFrames={192} premountFor={fps}><RegexV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Mobile Invoice Builder" durationInFrames={192} premountFor={fps}><InvoiceV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Benefits / Five mobile app screens" durationInFrames={132} premountFor={fps}><BenefitsV2 premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Outro / Browse All Tools" durationInFrames={120} premountFor={fps}><OutroV2 premountFor={fps} /></TransitionSeries.Sequence>
    </TransitionSeries>
    <Interactive.Div name="Quiet brand progress line" premountFor={fps} style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: interpolate(frame, [0, 1259], [0, 1920]), backgroundColor: '#5dcaa5'}} />
  </AbsoluteFill>;
};
