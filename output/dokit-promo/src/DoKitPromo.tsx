import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {Hook} from './scenes/Hook';
import {Solution} from './scenes/Solution';
import {Documents} from './scenes/Documents';
import {Developer} from './scenes/Developer';
import {Business} from './scenes/Business';
import {Benefits} from './scenes/Benefits';
import {Outro} from './scenes/Outro';

/** Seven individually editable scenes, with 12-frame overlaps: 1,200 frames. */
export const DoKitPromo = () => {
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{backgroundColor: '#061713'}}>
    <Audio name="Original music / Keep Moving / 120 BPM" premountFor={fps} src={staticFile('audio/keep-moving-score.wav')} durationInFrames={1200} volume={0.9} />
    <Audio name="Synchronized clicks, transitions, and sonic logo" premountFor={fps} src={staticFile('audio/interface-sounds.wav')} durationInFrames={1200} volume={0.9} />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Problem / Too many tabs" durationInFrames={132} premountFor={fps}><Hook premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Solution / Meet DoKit" durationInFrames={162} premountFor={fps}><Solution premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Markdown to PDF" durationInFrames={222} premountFor={fps}><Documents premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-bottom'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Regex Builder" durationInFrames={192} premountFor={fps}><Developer premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Demo / Invoice Builder" durationInFrames={192} premountFor={fps}><Business premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Benefits / Less friction" durationInFrames={192} premountFor={fps}><Benefits premountFor={fps} /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 12})} />
      <TransitionSeries.Sequence name="Outro / Turn to-dos into done" durationInFrames={180} premountFor={fps}><Outro premountFor={fps} /></TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>;
};
