import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BrowserFrame, Capture} from '../components/Devices';
import {SceneFrame, type SceneProps} from '../components/SceneFrame';

const DeveloperInner = ({style}: SceneProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <SceneFrame light chapter="02 / DEVELOPER WORK" style={style}>
    <Interactive.Div name="Developer benefit headline" premountFor={fps} style={{position: 'absolute', left: 130, top: 288, width: 645, fontSize: 108, fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: -4, lineHeight: 1.06, translate: interpolate(frame, [0, 26], ['0px 60px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Test it.<br /><span style={{color: '#1d9e75'}}>Match it.</span></Interactive.Div>
    <Interactive.Div name="Developer tool name" premountFor={fps} style={{position: 'absolute', left: 137, top: 580, fontSize: 32, fontWeight: 600, color: '#085041'}}>Regex Builder</Interactive.Div>
    <Interactive.Div name="Developer demonstration steps" premountFor={fps} style={{position: 'absolute', left: 137, top: 640, width: 595, fontSize: 33, lineHeight: 1.35, color: '#566d65'}}>Test patterns.<br />See live match highlighting.</Interactive.Div>
    <Interactive.Div name="Regex camera move" premountFor={fps} style={{position: 'absolute', inset: 0, translate: interpolate(frame, [0, 32], ['110px 50px', '0px 0px'], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)}), rotate: interpolate(frame, [0, 192], ['3deg', '0deg']), scale: interpolate(frame, [0, 192], [0.97, 1.03], {output: 'perceptual-scale'}), transformOrigin: '76% 50%'}}>
      <BrowserFrame title="DoKit / Regex Builder" width={994} height={678} style={{left: 796, top: 226}}>
        <Capture name="Test text before choosing a pattern" premountFor={fps} src="screens/regex-before.jpg" imageWidth={1325} x={-295} y={-165} durationInFrames={72} />
        <Capture name="Actual three-match result" premountFor={fps} from={60} src="screens/regex-after.jpg" imageWidth={1325} x={-295} y={-165} style={{opacity: interpolate(frame, [60, 72], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      </BrowserFrame>
    </Interactive.Div>
    <Interactive.Div name="Verified demo result callout" premountFor={fps} from={77} style={{position: 'absolute', left: 1450, top: 740, width: 280, height: 144, borderRadius: 20, backgroundColor: '#085041', color: '#ecf8f4', boxShadow: '0 24px 50px #0003', padding: '20px 30px', boxSizing: 'border-box', scale: interpolate(frame, [77, 98], [0.75, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', output: 'perceptual-scale', easing: Easing.spring({damping: 180})})}}>
      <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1, color: '#9fe1cb'}}>3 <span style={{fontSize: 30}}>matches</span></div><div style={{marginTop: 12, fontSize: 21}}>Found in the real app.</div>
    </Interactive.Div>
    <Interactive.Div name="Capture provenance" premountFor={fps} style={{position: 'absolute', left: 137, bottom: 106, fontSize: 22, color: '#566d65'}}>ACTUAL APP · SAMPLE CONTENT</Interactive.Div>
  </SceneFrame>;
};

export const Developer = Interactive.withSchema({Component: DeveloperInner, componentName: '<Developer>', schema: {}, wrapInSequence: true});
