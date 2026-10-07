import {Audio} from '@remotion/media';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {ReleaseScene} from '../v3/ReleaseScene';
import {CompressionScene, InvoiceScene, QrScene, RegexScene} from './DemoScenes';
import {HookScene} from './HookScene';
import {MeetScene} from './MeetScene';
import {ReadyScene} from './ReadyScene';
import {ValueScene} from './ValueScene';

/** Nine independently editable scenes; overlaps precede the spoken scene boundaries. */
export const DoKitAudience38=()=>{
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{backgroundColor:'#085041'}}>
    <Audio name="Catchy friendly English narration" src={staticFile('v4/audio/voiceover.wav')} premountFor={fps}/>
    <Audio name="Original upbeat 124 BPM score" src={staticFile('v4/audio/original-score-ducked.wav')} premountFor={fps}/>
    <Audio name="Beat-led interface and completion sounds" src={staticFile('v4/audio/interface-sounds.wav')} premountFor={fps}/>
    <HookScene name="0–5 / Assignments, clients, code" from={0} durationInFrames={150} premountFor={fps} headline={'Deadline mode: ON.'}/>
    <MeetScene name="5–10 / Less tab chaos, more done" from={140} durationInFrames={160} premountFor={fps} headline="Meet DoKit."/>
    <InvoiceScene name="10–13 / Freelance invoice" from={290} durationInFrames={100} premountFor={fps} headline={'Client work.\nHandled.'}/>
    <CompressionScene name="13–16 / Student uploads" from={380} durationInFrames={100} premountFor={fps} headline={'Uploads.\nLightened.'}/>
    <QrScene name="16–19 / Share your project" from={470} durationInFrames={100} premountFor={fps} headline={'Your project.\nOne scan.'}/>
    <RegexScene name="19–23 / Developer patterns" from={560} durationInFrames={130} premountFor={fps} headline={'Regex.\nLess guesswork.'}/>
    <ValueScene name="23–29 / Tools for all three audiences" from={680} durationInFrames={190} premountFor={fps} headline="41 free tools"/>
    <ReadyScene name="29–35 / Study, create, build" from={860} durationInFrames={190} premountFor={fps} headline={'Study.\nCreate.\nBuild.'}/>
    <ReleaseScene name="35–38 / Coming soon, full hold" from={1040} durationInFrames={100} premountFor={fps} headline="DoKit is coming soon."/>
  </AbsoluteFill>;
};
